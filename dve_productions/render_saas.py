#!/usr/bin/env python3
"""SaaS-explainer renderer (after the 'SaaS explainer animation technical guide').

Every element is a flat 2D layer placed in a 3D world and projected through an orbit camera with one 3x3
homography per layer; scenes sit 3000 units apart along z and the camera flies through them. Silk royal-blue
background, sentence-case headline with a yellow accent word and a squiggle underline that draws on, white
rounded image cards, keyed cartoon cut-outs with constant life, pills and sparkles.

    python3 render_saas.py chicago_river_1900 sheet 3 20 40 ...   # contact sheet -> 06_EXPORT/saas_sheet.jpg
    python3 render_saas.py chicago_river_1900 full                # -> 06_EXPORT/<story>_saas_v01.mp4

Inputs: <story>/saas.yaml (scene plan), 02_REFERENCE/*.png, 05_ANIMATION/voiceover/{timings.json,narration.wav}.
"""
import json
import os
import math
import subprocess
import sys
from functools import lru_cache
from multiprocessing import Pool
from pathlib import Path

import cv2
import numpy as np
import yaml
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920                       # layout (design) space
SS = float(os.environ.get("DVE_SCALE", "1"))   # output supersampling: 1.3333 -> 1440x2560 (2K vertical)
FPS = int(os.environ.get("DVE_FPS", "30"))
OW, OH = int(round(W * SS)), int(round(H * SS))
F = 1600.0
CX, CY = W / 2, H / 2
ZSTEP = 3000.0
FLIGHT = 0.55          # seconds the camera spends flying into each scene
END_HOLD = 3.6         # seconds of end card after the narration
ROOT = Path(__file__).resolve().parent
FONT_HEAD = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FONT_PILL = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
YELLOW = (255, 194, 26)
INK = (11, 27, 77)
NAVY = np.array([7, 30, 122], np.float32) / 255
STORY = None
PLAN = None


# ------------------------------------------------------------------ easing
def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def out_cubic(p):
    p = clamp(p)
    return 1 - (1 - p) ** 3


def out_quint(p):
    p = clamp(p)
    return 1 - (1 - p) ** 5


def smooth(p):
    p = clamp(p)
    return p * p * (3 - 2 * p)


def out_back(p, s=1.55):
    p = clamp(p) - 1
    return 1 + p * p * ((s + 1) * p + s)


def lerp(a, b, t):
    return a + (b - a) * t


def path(v, p, ease=smooth):
    return lerp(v[0], v[1], ease(p)) if isinstance(v, (list, tuple)) else v


# ------------------------------------------------------------------ 3D maths (guide sections 2.2-2.3)
def Rx(d):
    r = math.radians(d); c, s = math.cos(r), math.sin(r)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


def Ry(d):
    r = math.radians(d); c, s = math.cos(r), math.sin(r)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])


def Rz(d):
    r = math.radians(d); c, s = math.cos(r), math.sin(r)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


K = np.array([[F * SS, 0, CX * SS], [0, F * SS, CY * SS], [0, 0, 1]])


def homography(cam, pos, rot, sx, sy, anchor):
    R, campos = cam
    Rc = R.T
    Rl = Ry(rot[1]) @ Rx(rot[0]) @ Rz(rot[2])
    a = Rc @ (Rl[:, 0] * sx)
    b = Rc @ (Rl[:, 1] * sy)
    c = Rc @ (np.asarray(pos, float) - campos)
    Hm = K @ np.column_stack([a, b, c])
    T = np.array([[1, 0, -anchor[0]], [0, 1, -anchor[1]], [0, 0, 1]], float)
    return Hm @ T, c[2]


def composite(frame, rgba, M, alpha):
    h, w = rgba.shape[:2]
    pts = np.array([[0, 0, 1], [w, 0, 1], [0, h, 1], [w, h, 1]], float).T
    pr = M @ pts
    if np.any(pr[2] <= 1e-3):
        return
    xs, ys = pr[0] / pr[2], pr[1] / pr[2]
    x0, x1 = int(max(0, math.floor(xs.min()))), int(min(OW, math.ceil(xs.max())))
    y0, y1 = int(max(0, math.floor(ys.min()))), int(min(OH, math.ceil(ys.max())))
    if x1 <= x0 or y1 <= y0:
        return
    Mr = np.array([[1, 0, -x0], [0, 1, -y0], [0, 0, 1]], float) @ M
    warped = cv2.warpPerspective(rgba, Mr, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR,
                                 borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    a = warped[..., 3:4] * alpha
    roi = frame[y0:y1, x0:x1]
    roi *= 1 - a
    roi += warped[..., :3] * a


# ------------------------------------------------------------------ assets
def ref_file(spec):
    """spec: asset id ('CHAR-201') -> newest FRONT/PLATE/DIAG file; or an explicit file name."""
    d = STORY / "02_REFERENCE"
    if spec.endswith(".png"):
        return d / spec
    key = spec.replace("-", "")
    fs = sorted([p for p in d.glob(f"*_{key}_*.png") if "_ALT_" not in p.name])
    if not fs:
        raise SystemExit(f"no image for {spec}")
    return fs[-1]


@lru_cache(maxsize=None)
def load_rgb(spec):
    return cv2.cvtColor(cv2.imread(str(ref_file(spec))), cv2.COLOR_BGR2RGB).astype(np.float32) / 255


@lru_cache(maxsize=None)
def cutout(spec, crop=None):
    rgb = load_rgb(spec) * 255
    if crop:
        x0, y0, x1, y1 = crop
        rgb = rgb[y0:y1, x0:x1]
    border = np.concatenate([rgb[:6].reshape(-1, 3), rgb[-6:].reshape(-1, 3), rgb[:, :6].reshape(-1, 3), rgb[:, -6:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    dist = np.linalg.norm(rgb - bg, axis=2)
    n, lab = cv2.connectedComponents((dist < 60).astype(np.uint8), connectivity=4)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bgmask = np.isin(lab, edge[edge > 0]) & (dist < 60)
    if bg.max() - bg.min() > 60:  # vivid key colour: also clear enclosed holes of near-exact key colour
        n2, lab2, st, _ = cv2.connectedComponentsWithStats((dist < 30).astype(np.uint8), connectivity=4)
        bgmask |= np.isin(lab2, [i for i in range(1, n2) if st[i, cv2.CC_STAT_AREA] > 600])
    a = cv2.GaussianBlur(cv2.erode((~bgmask).astype(np.float32), np.ones((3, 3), np.uint8)), (0, 0), 1.0)
    ys, xs = np.where(a > 0.05)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    return np.dstack([rgb[y0:y1, x0:x1] / 255, a[y0:y1, x0:x1]]).astype(np.float32)


@lru_cache(maxsize=None)
def card_frame(w, h, r=46, border=10, pad=70):
    """Shadow + white rounded border frame and the inner content mask for a card of w x h content pixels."""
    cw, ch = w + 2 * border + 2 * pad, h + 2 * border + 2 * pad
    out = np.zeros((ch, cw, 4), np.float32)
    sh = np.zeros((ch, cw), np.float32)
    cv2.rectangle(sh, (pad + 6, pad + 26), (cw - pad + 6, ch - pad + 26), 1.0, -1)
    sh = cv2.GaussianBlur(sh, (0, 0), 26) * 0.34
    out[..., :3] = NAVY
    out[..., 3] = sh
    outer = np.zeros((ch, cw), np.uint8)
    rr = r + border
    cv2.rectangle(outer, (pad + rr, pad), (cw - pad - rr, ch - pad), 255, -1)
    cv2.rectangle(outer, (pad, pad + rr), (cw - pad, ch - pad - rr), 255, -1)
    for cx_, cy_ in [(pad + rr, pad + rr), (cw - pad - rr, pad + rr), (pad + rr, ch - pad - rr), (cw - pad - rr, ch - pad - rr)]:
        cv2.circle(outer, (cx_, cy_), rr, 255, -1, cv2.LINE_AA)
    om = outer.astype(np.float32)[..., None] / 255
    out[..., :3] = out[..., :3] * (1 - om) + om
    out[..., 3:4] = np.maximum(out[..., 3:4], om)
    inner = np.zeros((h, w), np.uint8)
    cv2.rectangle(inner, (r, 0), (w - r, h), 255, -1)
    cv2.rectangle(inner, (0, r), (w, h - r), 255, -1)
    for cx_, cy_ in [(r, r), (w - r, r), (r, h - r), (w - r, h - r)]:
        cv2.circle(inner, (cx_, cy_), r, 255, -1, cv2.LINE_AA)
    return out, inner.astype(np.float32)[..., None] / 255, pad + border


def grade(img, tint, p):
    if tint == "dark":
        g = img.mean(axis=2, keepdims=True)
        return lerp(img, g, 0.45) * 0.8
    if tint == "gold":
        return np.clip(img * np.array([1.12, 1.0, 0.8], np.float32), 0, 1)
    if tint == "cold":
        return np.clip(img * np.array([0.88, 0.96, 1.1], np.float32), 0, 1)
    if tint == "clean":
        hsv = cv2.cvtColor(np.clip(img, 0, 1), cv2.COLOR_RGB2HSV)
        m = ((hsv[..., 0] > 40) & (hsv[..., 0] < 95) & (hsv[..., 1] > 0.15)).astype(np.float32)
        m = cv2.GaussianBlur(m, (0, 0), 3)[..., None] * smooth(p / 0.5)
        blue = np.array([0.184, 0.498, 0.749], np.float32)
        lum = img.mean(axis=2, keepdims=True)
        return img * (1 - m) + np.clip(blue * (lum / blue.mean()) * 1.05, 0, 1) * m
    return img


def streak_overlay(img, t, spec):
    h, w = img.shape[:2]
    ov = np.zeros((h, w), np.float32)
    rng = np.random.default_rng(5)
    rev = spec.get("reverse_at")
    def vel(u):
        if rev is None:
            return 1.0
        if u < rev * 0.6:
            return 1.0
        if u < rev:
            return 1 - (u - rev * 0.6) / (rev * 0.4)
        return -1.2 * min(1.0, (u - rev) / 0.8)
    us = np.linspace(0, max(t, 0), 60)
    travel = spec.get("dir", 1) * spec.get("speed", 60) * (float(np.trapezoid([vel(u) for u in us], us)) if t > 0 else 0)
    y0, y1 = [v * h for v in spec.get("y", [0.55, 1.0])]
    for i in range(spec.get("count", 12)):
        y = rng.uniform(y0, y1)
        x = (rng.uniform(0, w + 300) + travel) % (w + 300) - 150
        ln = rng.uniform(70, 160)
        pts = np.array([[x + s * ln, y + 5 * math.sin(s * 3 + i)] for s in np.linspace(-0.5, 0.5, 10)], np.int32)
        cv2.polylines(ov, [pts], False, 1.0, 4, cv2.LINE_AA)
    ov = cv2.GaussianBlur(ov, (0, 0), 1.0)[..., None] * spec.get("alpha", 0.55)
    return img * (1 - ov) + ov


def card_image(spec, t, p):
    w, h = int(spec.get("w", 900) * SS), int(spec.get("h", 1060) * SS)
    frame, inner, off = card_frame(w, h, int(46 * SS), int(10 * SS), int(70 * SS))
    src = load_rgb(spec["img"])
    sh, sw = src.shape[:2]
    zoom = path(spec.get("zoom", [1.0, 1.08]), p)
    fx, fy = spec.get("focus", [0.5, 0.5])
    base = max(w / sw, h / sh)
    s = base * zoom
    cx = clamp(fx * sw, w / (2 * s), sw - w / (2 * s))
    cy = clamp(fy * sh, h / (2 * s), sh - h / (2 * s))
    if spec.get("fit"):  # show the whole image (letterboxed on white)
        s = min(w / sw, h / sh) * zoom
        cx, cy = sw / 2, sh / 2
    A = np.array([[s, 0, w / 2 - s * cx], [0, s, h / 2 - s * cy]], np.float32)
    content = cv2.warpAffine(src, A, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(1, 1, 1))
    if spec.get("tint"):
        content = grade(content, spec["tint"], p)
    if spec.get("streaks"):
        content = streak_overlay(content, t, spec["streaks"])
    out = frame.copy()
    reg = out[off:off + h, off:off + w]
    reg[..., :3] = reg[..., :3] * (1 - inner) + content * inner
    return out, off


# ------------------------------------------------------------------ text, pills, sparkles
@lru_cache(maxsize=None)
def font(path_, size):
    return ImageFont.truetype(path_, size)


@lru_cache(maxsize=None)
def word_img(word, size, color):
    f = font(FONT_HEAD, size)
    l, t_, r, b = f.getbbox(word)
    im = Image.new("RGBA", (r + 8, int(size * 1.25)), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((0, 0), word, font=f, fill=color + (255,))
    return np.asarray(im, np.float32) / 255


@lru_cache(maxsize=None)
def headline_layout(text, size, maxw):
    f = font(FONT_HEAD, size)
    words, acc = [], False
    for tok in text.split(" "):
        start = tok.startswith("*") or (tok.startswith("“*"))
        if "*" in tok and start:
            acc = True
        clean = tok.replace("*", "")
        words.append((clean, acc))
        if tok.endswith("*") or tok.rstrip(".,!?”").endswith("*"):
            acc = False
    space = f.getlength(" ")
    lines, cur, x = [], [], 0
    for wd, a in words:
        wl = f.getlength(wd)
        if cur and x + wl > maxw:
            lines.append(cur); cur, x = [], 0
        cur.append((wd, a, x)); x += wl + space
    if cur:
        lines.append(cur)
    return lines


def headline_image(text, t, size=98, maxw=920):
    lines = headline_layout(text, size, maxw)
    lh = int(size * 1.24)
    u = size / 98.0
    out = np.zeros((lh * len(lines) + int(70 * u), maxw + int(40 * u), 4), np.float32)
    k = 0
    for li, line in enumerate(lines):
        top = li * lh
        for wd, acc, x in line:
            e = out_quint((t - 0.12 * li - 0.08 * k) / 0.65)
            k += 1
            if e <= 0:
                continue
            img = word_img(wd, size, YELLOW if acc else (255, 255, 255))
            dy = int((1 - e) * size * 1.3)
            h_, w_ = img.shape[:2]
            y0 = top + dy
            y1 = min(top + lh + 4, y0 + h_)
            if y1 <= y0:
                continue
            seg = img[: y1 - y0]
            x0 = int(x)
            dst = out[y0:y1, x0:x0 + w_]
            a = seg[..., 3:4]
            dst[..., :3] = dst[..., :3] * (1 - a) + seg[..., :3] * a
            dst[..., 3:4] = np.maximum(dst[..., 3:4], a)
    # squiggle under the accent word(s): a zig-zag that draws on 0.6 s after its line
    f = font(FONT_HEAD, size)
    for li, line in enumerate(lines):
        acc = [(x, f.getlength(wd)) for wd, a, x in line if a]
        if not acc:
            continue
        xa, xb = acc[0][0], acc[-1][0] + acc[-1][1]
        q = smooth((t - 0.6 - 0.12 * li) / 0.5)
        if q <= 0:
            continue
        yb = li * lh + int(size * 1.17)
        n = max(6, int((xb - xa) / (34 * u)))
        pts = [(xa + (xb - xa) * i / n, yb + (8 * u if i % 2 else -8 * u)) for i in range(n + 1)]
        fine = []
        for i in range(n):
            for s in np.linspace(0, 1, 8, endpoint=False):
                (xA, yA), (xB, yB) = pts[i], pts[i + 1]
                xm, ym = (xA + xB) / 2, (yA + yB) / 2 + (6 * u if i % 2 else -6 * u)
                fine.append(((1 - s) ** 2 * xA + 2 * (1 - s) * s * xm + s * s * xB, (1 - s) ** 2 * yA + 2 * (1 - s) * s * ym + s * s * yB))
        fine = fine[: max(2, int(len(fine) * q))]
        m = np.zeros(out.shape[:2], np.uint8)
        cv2.polylines(m, [np.array(fine, np.int32)], False, 255, int(round(11 * u)), cv2.LINE_AA)
        a = m.astype(np.float32)[..., None] / 255
        out[..., :3] = out[..., :3] * (1 - a) + np.array(YELLOW, np.float32) / 255 * a
        out[..., 3:4] = np.maximum(out[..., 3:4], a)
    return out


def draw_icon(img, kind, cx, cy, r):
    c = (255, 255, 255)
    if kind == "cal":
        cv2.rectangle(img, (cx - r // 2, cy - r // 2 + 4), (cx + r // 2, cy + r // 2), c, 4, cv2.LINE_AA)
        cv2.line(img, (cx - r // 2, cy - r // 6 + 4), (cx + r // 2, cy - r // 6 + 4), c, 4, cv2.LINE_AA)
    elif kind == "pin":
        cv2.circle(img, (cx, cy - 6), r // 3, c, 4, cv2.LINE_AA)
        cv2.line(img, (cx - r // 4, cy + 2), (cx, cy + r // 2), c, 4, cv2.LINE_AA)
        cv2.line(img, (cx + r // 4, cy + 2), (cx, cy + r // 2), c, 4, cv2.LINE_AA)
    elif kind == "drop":
        pts = np.array([[cx, cy - r // 2], [cx + r // 3, cy + 2], [cx, cy + r // 2 - 2], [cx - r // 3, cy + 2]], np.int32)
        cv2.polylines(img, [pts], True, c, 4, cv2.LINE_AA)
    elif kind == "zap":
        pts = np.array([[cx + 4, cy - r // 2], [cx - r // 4, cy + 4], [cx + 2, cy + 4], [cx - 4, cy + r // 2], [cx + r // 4, cy - 4], [cx - 2, cy - 4]], np.int32)
        cv2.fillPoly(img, [pts], c, cv2.LINE_AA)
    elif kind == "ruler":
        cv2.rectangle(img, (cx - r // 2, cy - r // 5), (cx + r // 2, cy + r // 5), c, 4, cv2.LINE_AA)
        for i in range(-2, 3):
            cv2.line(img, (cx + i * r // 6, cy - r // 5), (cx + i * r // 6, cy), c, 3, cv2.LINE_AA)
    elif kind == "clock":
        cv2.circle(img, (cx, cy), r // 2 - 2, c, 4, cv2.LINE_AA)
        cv2.line(img, (cx, cy), (cx, cy - r // 4), c, 4, cv2.LINE_AA)
        cv2.line(img, (cx, cy), (cx + r // 5, cy), c, 4, cv2.LINE_AA)
    else:  # arrow
        cv2.arrowedLine(img, (cx - r // 3, cy), (cx + r // 3, cy), c, 4, cv2.LINE_AA, tipLength=0.45)


@lru_cache(maxsize=None)
def pill_img(text, icon, ss=1.0):
    f = font(FONT_PILL, int(round(42 * ss)))
    tw = int(f.getlength(text))
    h, chip, pad = int(100 * ss), int(72 * ss), int(70 * ss)
    g1, g2, g3 = int(14 * ss), int(22 * ss), int(40 * ss)
    w = g1 + chip + g2 + tw + g3
    im = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    arr = np.zeros((h + 2 * pad, w + 2 * pad, 4), np.float32)
    sh = np.zeros(arr.shape[:2], np.float32)
    o = int(18 * ss)
    cv2.rectangle(sh, (pad + h // 2, pad + o), (pad + w - h // 2, pad + h + o), 1.0, -1)
    cv2.circle(sh, (pad + h // 2, pad + h // 2 + o), h // 2, 1.0, -1)
    cv2.circle(sh, (pad + w - h // 2, pad + h // 2 + o), h // 2, 1.0, -1)
    arr[..., :3] = NAVY
    arr[..., 3] = cv2.GaussianBlur(sh, (0, 0), 18 * ss) * 0.3
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((pad, pad, pad + w, pad + h), radius=h // 2, fill=(255, 255, 255, 255))
    d.ellipse((pad + g1, pad + g1, pad + g1 + chip, pad + g1 + chip), fill=(22, 92, 255, 255))
    d.text((pad + g1 + chip + g2, pad + h / 2), text, font=f, fill=INK + (255,), anchor="lm")
    top = np.asarray(im, np.float32) / 255
    icon_layer = np.zeros(top.shape[:2] + (3,), np.uint8)
    draw_icon(icon_layer, icon, pad + g1 + chip // 2, pad + g1 + chip // 2, chip)
    ic = icon_layer.astype(np.float32)[..., :1] / 255
    top[..., :3] = top[..., :3] * (1 - ic) + ic
    a = top[..., 3:4]
    arr[..., :3] = arr[..., :3] * (1 - a) + top[..., :3] * a
    arr[..., 3:4] = a + arr[..., 3:4] * (1 - a)
    return arr, (pad + w / 2, pad + h / 2)


@lru_cache(maxsize=None)
def sparkle_img(size, color):
    s = size * 2
    m = np.zeros((s, s), np.float32)
    c = s / 2
    pts = []
    for i in range(8):
        ang = i * math.pi / 4
        r = c * (0.95 if i % 2 == 0 else 0.22)
        pts.append([c + r * math.cos(ang), c + r * math.sin(ang)])
    cv2.fillPoly(m, [np.array(pts, np.int32)], 1.0, cv2.LINE_AA)
    out = np.zeros((s, s, 4), np.float32)
    out[..., :3] = np.array(color, np.float32) / 255
    out[..., 3] = m
    return out


# ------------------------------------------------------------------ silk background (guide 3.1)
def silk(t, yaw, pitch, roll, z):
    gw, gh = 180, 320
    yy, xx = np.mgrid[0:gh, 0:gw].astype(np.float32)
    x = xx / gw * 2 - 1 + yaw * 0.012 + z * 0.00004
    y = (yy / gh * 2 - 1) * (gh / gw) + pitch * 0.012
    ang = math.radians(-38 + roll)
    xr = x * math.cos(ang) - y * math.sin(ang)
    yr = x * math.sin(ang) + y * math.cos(ang)
    u = xr * 2.0 + 0.35 * np.sin(yr * 1.8 + t * 0.22) + 0.15 * np.sin(yr * 3.1 - t * 0.17)
    f = 0.5 + 0.5 * np.sin(u * 1.9 + 0.5 * np.sin(yr * 1.2 + t * 0.15))
    f = f * 0.82 + 0.18 * (0.5 + 0.5 * np.sin(yr * 4.2 + xr + t * 0.25))
    dark = np.array([12, 48, 205], np.float32) / 255
    base = np.array([22, 92, 255], np.float32) / 255
    light = np.array([130, 190, 255], np.float32) / 255
    col = dark + (base - dark) * np.clip(f * 1.7, 0, 1)[..., None]
    col = col + (light - base) * 0.55 * (np.clip((f - 0.7) / 0.3, 0, 1) ** 2.2)[..., None]
    vig = 1 - 0.28 * np.clip(np.sqrt((xx / gw - 0.5) ** 2 + (yy / gh - 0.5) ** 2) * 1.6 - 0.25, 0, 1)
    col *= vig[..., None]
    return cv2.resize(col, (OW, OH), interpolation=cv2.INTER_LINEAR)


# ------------------------------------------------------------------ timeline and camera
def build(story):
    plan = yaml.safe_load((story / "saas.yaml").read_text())
    vo = json.loads((story / "05_ANIMATION" / "voiceover" / "timings.json").read_text())
    tc = {s["scene_id"]: s for s in vo["scenes"]}
    order = [s["scene_id"] for s in vo["scenes"]]
    src = yaml.safe_load((story / "source.yaml").read_text())
    chapter = {s["scene_id"]: s["chapter"] for s in src["scenes"]}
    total = vo["total_s"]
    scenes = []
    for i, sid in enumerate(order):
        a = tc[sid]["timecode_in"]
        b = tc[order[i + 1]]["timecode_in"] if i + 1 < len(order) else total
        parts = [p for p in plan["scenes"] if p["scene"] == sid]
        if not parts:
            raise SystemExit(f"no plan for {sid}")
        for p in parts:
            f0, f1 = p.get("part", [0, 1])
            scenes.append(dict(p, start=lerp(a, b, f0), end=lerp(a, b, f1), chapter=chapter[sid]))
    end = plan.get("end")
    if end:
        scenes.append(dict(end, scene="END", start=total, end=total + END_HOLD, chapter="END"))
    for i, s in enumerate(scenes):
        s["z"] = i * ZSTEP
        s["i"] = i
        s["orbit"] = 1 if i % 2 == 0 else -1
    return scenes, scenes[-1]["end"]


def scene_at(scenes, t):
    for s in scenes:
        if t < s["end"]:
            return s
    return scenes[-1]


def camera_at(scenes, t):
    s = scene_at(scenes, t)
    i = s["i"]
    dur = s["end"] - s["start"]
    p = clamp((t - s["start"]) / max(dur, 1e-6))
    o = s["orbit"]
    yaw = lerp(-5 * o, 5 * o, smooth(p))
    pitch = lerp(3, -1.5, smooth(p))
    dist = lerp(1720, 1560, out_cubic(p))
    z = s["z"]
    roll = 0.0
    tx, ty = CX, CY
    sh = s.get("shake", 0)
    if sh:
        tx += sh * math.sin(t * 37)
        ty += sh * math.cos(t * 29)
    # flight into the next scene during the last FLIGHT seconds
    if i + 1 < len(scenes) and t > s["end"] - FLIGHT:
        n = scenes[i + 1]
        q = smooth((t - (s["end"] - FLIGHT)) / FLIGHT)
        big = n["chapter"] != s["chapter"]
        z = lerp(z, n["z"], q)
        yaw = lerp(5 * o, -5 * n["orbit"], q) + (14 if big else 6) * math.sin(math.pi * q) * o
        roll = (11 if big else 5) * math.sin(math.pi * q) * -o
        dist = lerp(1560, 1720, q)
        pitch = lerp(-1.5, 3, q)
    R = Ry(yaw) @ Rx(pitch) @ Rz(roll)
    target = np.array([tx, ty, z])
    campos = target + R @ np.array([0, 0, -dist])
    return (R, campos), (yaw, pitch, roll, z)


# ------------------------------------------------------------------ layers of one scene
def place(s, x, y, dz):
    k = (F + dz) / F
    return np.array([CX + (x - CX) * k, CY + (y - CY) * k, s["z"] + dz]), k


def scene_layers(s, t):
    """Return a list of (rgba, pos, rot, sx, sy, anchor, alpha) for scene s at absolute time t."""
    L = []
    rt = t - s["start"] + FLIGHT * 0.65         # entrance clock: starts before the camera arrives
    dur = s["end"] - s["start"]
    p = clamp((t - s["start"]) / max(dur, 1e-6))
    seed = s["i"] * 7 + 3

    if s.get("card"):
        c = s["card"]
        img, off = card_image(c, t - s["start"], p)
        e = out_cubic((rt - 0.05) / 0.8)
        if e > 0:
            dz = c.get("dz", 260)
            pos, k = place(s, c.get("x", 540), c.get("y", 1120) + (1 - e) * 120, dz)
            sc = k * (0.9 + 0.1 * e) / SS
            hh, ww = img.shape[:2]
            ry = c.get("ry", 6 * s["orbit"]) + (1 - e) * 22
            fl = math.sin(t * 1.2 + seed) * 1.2
            L.append((img, pos, (fl, ry, c.get("rz", 0)), sc, sc, (ww / 2, hh / 2), e))

    if s.get("head"):
        img = headline_image(s["head"], rt - 0.15, size=int(round(98 * SS)), maxw=int(920 * SS))
        pos, k = place(s, 80, s.get("head_y", 150), -120)
        L.append((img, pos, (0, 0, 0), k / SS, k / SS, (0, 0), 1.0))

    for j, ch in enumerate(s.get("chars", [])):
        t_in = ch.get("t_in", 0.35 + 0.25 * j)
        lt = rt - t_in
        if lt <= 0:
            continue
        crop = tuple(ch["crop"]) if ch.get("crop") else None
        img = cutout(ch["img"], crop)
        hh, ww = img.shape[:2]
        size = ch.get("h", 900) / hh if "h" in ch else ch["w"] / ww
        x = path(ch.get("x", 540), p, smooth if not ch.get("walk") else (lambda q: q))
        y = path(ch.get("y", 1860), p)
        rz = 0.0
        if ch.get("keys"):
            ks = ch["keys"]
            jj = next((n for n in range(len(ks) - 1) if p < ks[n + 1][0]), len(ks) - 2)
            k0, k1 = ks[jj], ks[jj + 1]
            q = smooth((p - k0[0]) / max(1e-6, k1[0] - k0[0]))
            x, y, rz = lerp(k0[1], k1[1], q), lerp(k0[2], k1[2], q), lerp(k0[3], k1[3], q)
        if ch.get("arc"):
            a = clamp(lt / ch["arc"]["time"])
            x = lerp(ch["arc"]["x"][0], ch["arc"]["x"][1], a)
            y = ch["arc"]["y"] - ch["arc"]["height"] * 4 * a * (1 - a)
            rz = lerp(-28, 28, a)
        if ch.get("walk"):
            y -= 12 * abs(math.sin(math.pi * 2.2 * t))
        pop = out_back(lt / 0.5) if ch.get("pop", True) else 1.0
        alpha = clamp(lt / 0.25)
        ph = j * 1.7 + seed
        life = 0.0 if ch.get("still") else 1.0
        sy = 1 + 0.02 * math.sin(2 * math.pi * 0.85 * t + ph) * life
        sx = 1 - 0.012 * math.sin(2 * math.pi * 0.85 * t + ph) * life
        sway = 1.8 * math.sin(2 * math.pi * 0.33 * t + ph) * life
        ryaw = 7 * math.sin(2 * math.pi * 0.21 * t + ph) * life
        flip = -1 if ch.get("flip") else 1
        anchor = (ww / 2, hh) if ch.get("anchor", "feet") == "feet" else (ww / 2, hh / 2)
        pos, k = place(s, x, y, ch.get("dz", -140))
        L.append((img, pos, (0, ryaw, sway + rz + ch.get("rot", 0)), size * k * pop * sx * flip, size * k * pop * sy, anchor, alpha))

    for j, pl in enumerate(s.get("pills", [])):
        lt = rt - pl.get("t_in", 0.9 + 0.35 * j)
        if lt <= 0:
            continue
        img, anc = pill_img(pl["text"], pl.get("icon", "arrow"), SS)
        pop = out_back(lt / 0.45)
        fy = 10 * math.sin(t * 1.5 + j * 2 + seed)
        pos, k = place(s, pl["x"], pl["y"] + fy, pl.get("dz", -240))
        L.append((img, pos, (0, 0, 2.5 * math.sin(t * 1.1 + j + seed)), k * pop / SS, k * pop / SS, anc, clamp(lt / 0.22)))

    rng = np.random.default_rng(seed)
    for j in range(s.get("sparkles", 5)):
        x, y = rng.uniform(80, 1000), rng.uniform(520, 1800)
        dz = rng.uniform(-350, 300)
        sz = int(rng.uniform(18, 34))
        col = YELLOW if j % 2 == 0 else (255, 255, 255)
        tw = 0.55 + 0.45 * math.sin(t * rng.uniform(2, 4) + j)
        lt = rt - 0.8 - 0.1 * j
        if lt <= 0:
            continue
        szs = int(sz * SS)
        img = sparkle_img(szs, col)
        pos, k = place(s, x, y, dz)
        sc = k * tw * out_back(lt / 0.4) / SS
        L.append((img, pos, (0, 0, t * 25 + j * 40), sc, sc, (szs, szs), clamp(tw * 1.3)))
    return L


def render_frame(t):
    scenes, _ = PLAN
    cam, (yaw, pitch, roll, zc) = camera_at(scenes, t)
    frame = silk(t, yaw, pitch, roll, zc)
    cur = scene_at(scenes, t)
    items = []
    for s in scenes[max(0, cur["i"] - 1): cur["i"] + 2]:
        for (img, pos, rot, sx, sy, anchor, alpha) in scene_layers(s, t):
            M, depth = homography(cam, pos, rot, sx, sy, anchor)
            if depth < 220:
                continue
            a = alpha * clamp((depth - 260) / 520) * clamp((4300 - depth) / 1300)
            if a <= 0.01:
                continue
            items.append((depth, img, M, a))
    for depth, img, M, a in sorted(items, key=lambda z: -z[0]):
        composite(frame, img, M, a)
    if t > PLAN[1] - 0.6:  # fade out at the very end
        frame *= clamp((PLAN[1] - t) / 0.6)
    return frame


def frame_at(t):
    scenes, _ = PLAN
    s = scene_at(scenes, t)
    flying = s["i"] + 1 < len(scenes) and t > s["end"] - FLIGHT * 0.85 and t < s["end"] - FLIGHT * 0.1
    if flying:  # motion blur on the whoosh: average sub-frames across a half-frame shutter
        img = sum(render_frame(t + d) for d in (-0.25 / FPS, 0, 0.25 / FPS)) / 3
    else:
        img = render_frame(t)
    return np.clip(img * 255, 0, 255).astype(np.uint8)


def init(name):
    global STORY, PLAN
    STORY = ROOT / name
    PLAN = build(STORY)


def main():
    name, mode = sys.argv[1], sys.argv[2]
    init(name)
    out = STORY / "06_EXPORT"
    out.mkdir(exist_ok=True)
    if mode == "sheet":
        ts = [float(x) for x in sys.argv[3:]]
        with Pool(4, initializer=init, initargs=(name,)) as pool:
            frames = pool.map(frame_at, ts)
        th = [cv2.resize(f, (270, 480), interpolation=cv2.INTER_AREA) for f in frames]
        for f, t in zip(th, ts):
            cv2.putText(f, f"{t:.1f}s", (8, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 0), 2)
        while len(th) % 6:
            th.append(np.zeros_like(th[0]))
        grid = np.vstack([np.hstack(th[r:r + 6]) for r in range(0, len(th), 6)])
        cv2.imwrite(str(out / "saas_sheet.jpg"), cv2.cvtColor(grid, cv2.COLOR_RGB2BGR))
        print(out / "saas_sheet.jpg")
        return
    total = PLAN[1]
    n = int(total * FPS)
    silent = out / f"_saas_silent_{OW}x{OH}_{FPS}.mp4"
    ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{OW}x{OH}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                           "-pix_fmt", "yuv420p", str(silent)], stdin=subprocess.PIPE)
    with Pool(4, initializer=init, initargs=(name,)) as pool:
        for k, f in enumerate(pool.imap(frame_at, [i / FPS for i in range(n)], chunksize=4)):
            ff.stdin.write(f.tobytes())
            if k % 300 == 0:
                print(f"frame {k}/{n}", flush=True)
    ff.stdin.close()
    ff.wait()
    final = out / f"{name}_saas_{OW}x{OH}_{FPS}fps.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(silent), "-i",
                    str(STORY / "05_ANIMATION" / "voiceover" / "narration.wav"), "-filter_complex", "[1:a]apad[a]",
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", f"{n / FPS:.3f}",
                    "-movflags", "+faststart", str(final)], check=True)
    silent.unlink()
    print(final)


if __name__ == "__main__":
    main()
