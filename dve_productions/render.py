#!/usr/bin/env python3
"""Render a story to a 1080x1920 MP4 from its approved reference images, shot plan and voiceover.

    python3 render.py chicago_river_1900 sheet 3 20 45 70     # contact sheet at given seconds -> 06_EXPORT/sheet.jpg
    python3 render.py chicago_river_1900 full                  # full video -> 06_EXPORT/<story>_v01.mp4

A lightweight take on the card_saas.py approach (layers in depth, eased camera with parallax, constant life,
whoosh transitions between chapters), using OpenCV warps on the illustrated PNGs instead of Skia vectors.
Inputs: <story>/shots.yaml, <story>/02_REFERENCE/*.png, <story>/05_ANIMATION/voiceover/{timings.json,narration.wav}.
"""
import json
import math
import subprocess
import sys
from functools import lru_cache
from multiprocessing import Pool
from pathlib import Path

import cv2
import numpy as np
import yaml

W, H, FPS = 1080, 1920, 30
C = np.array([W / 2, H / 2])
ROOT = Path(__file__).resolve().parent
STORY = None  # set in main / worker init
PLAN = None


# ---------------------------------------------------------------- easing
def ease(p, kind="cubic"):
    p = min(max(p, 0.0), 1.0)
    if kind == "linear":
        return p
    if kind == "smooth":
        return p * p * (3 - 2 * p)
    return 1 - (1 - p) ** 3


def back(p, s=1.6):
    p = min(max(p, 0.0), 1.0) - 1
    return 1 + p * p * ((s + 1) * p + s)


def lerp(a, b, t):
    return a + (b - a) * t


def lerp_v(v, t, kind="cubic"):
    """v is a scalar or [start, end]."""
    if isinstance(v, (list, tuple)) and len(v) == 2 and not isinstance(v[0], (list, tuple)):
        return lerp(v[0], v[1], ease(t, kind))
    if isinstance(v, (list, tuple)) and len(v) == 2:
        e = ease(t, kind)
        return np.array([lerp(v[0][0], v[1][0], e), lerp(v[0][1], v[1][1], e)])
    return v


# ---------------------------------------------------------------- assets
def ref_path(aid):
    files = sorted((STORY / "02_REFERENCE").glob(f"*_{aid.replace('-', '')}_*.png"))
    if not files:
        raise SystemExit(f"missing approved image for {aid}")
    return files[-1]


@lru_cache(maxsize=None)
def plate(aid):
    img = cv2.cvtColor(cv2.imread(str(ref_path(aid))), cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    return img


@lru_cache(maxsize=None)
def cutout(aid):
    """Key a flat-colour background out (distance ramp 45-95, un-mix the edge colour, crop to bbox)."""
    rgb = cv2.cvtColor(cv2.imread(str(ref_path(aid))), cv2.COLOR_BGR2RGB).astype(np.float32)
    border = np.concatenate([rgb[:8].reshape(-1, 3), rgb[-8:].reshape(-1, 3), rgb[:, :8].reshape(-1, 3), rgb[:, -8:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    dist = np.linalg.norm(rgb - bg, axis=2)
    # background = key-coloured pixels connected to the image border (skin close to the key colour stays opaque)
    n, lab = cv2.connectedComponents((dist < 60).astype(np.uint8), connectivity=4)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bgmask = np.isin(lab, edge[edge > 0]) & (dist < 60)
    # enclosed holes (between legs, inside a handle): large, near-exact key colour
    n2, lab2, stats, _ = cv2.connectedComponentsWithStats((dist < 30).astype(np.uint8), connectivity=4)
    holes = [i for i in range(1, n2) if stats[i, cv2.CC_STAT_AREA] > 600]
    bgmask |= np.isin(lab2, holes)
    a = (~bgmask).astype(np.float32)
    a = cv2.erode(a, np.ones((3, 3), np.uint8))
    a = cv2.GaussianBlur(a, (0, 0), 1.0)
    fg = rgb
    ys, xs = np.where(a > 0.05)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    out = np.dstack([fg[y0:y1, x0:x1] / 255, a[y0:y1, x0:x1]]).astype(np.float32)
    return out


@lru_cache(maxsize=None)
def card(aid):
    """A framed illustration (cartoon panel) kept whole, with a white border."""
    rgb = cv2.cvtColor(cv2.imread(str(ref_path(aid))), cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    b = 18
    rgb = cv2.copyMakeBorder(rgb, b, b, b, b, cv2.BORDER_CONSTANT, value=(1, 1, 1))
    return np.dstack([rgb, np.ones(rgb.shape[:2], np.float32)])


# ---------------------------------------------------------------- matrices
def T(x, y):
    return np.array([[1, 0, x], [0, 1, y], [0, 0, 1]], np.float64)


def S(sx, sy=None):
    return np.diag([sx, sx if sy is None else sy, 1.0])


def R(deg):
    r = math.radians(deg)
    c, s = math.cos(r), math.sin(r)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


def camera(zoom, pan, roll, k):
    """Camera transform for a layer at parallax factor k (plate ~0.6, characters 1.0, foreground 1.2)."""
    z = zoom ** k
    return T(*C) @ R(roll) @ S(z) @ T(-C[0] - pan[0] * k, -C[1] - pan[1] * k)


def over(dst, src_rgba, M):
    h, w = src_rgba.shape[:2]
    warped = cv2.warpPerspective(src_rgba, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    a = warped[..., 3:4]
    dst *= 1 - a
    dst += warped[..., :3] * a
    return dst


# ---------------------------------------------------------------- grading and effects
def grade(img, tint, p):
    if not tint:
        return img
    if tint == "cold":
        img = img * np.array([0.86, 0.95, 1.12], np.float32)
        g = img.mean(axis=2, keepdims=True)
        img = lerp(img, g, 0.2)
    elif tint == "dark":
        g = img.mean(axis=2, keepdims=True)
        img = lerp(img, g, 0.5) * 0.8
    elif tint == "gold":
        img = img * np.array([1.12, 1.0, 0.8], np.float32)
    elif tint == "clean":  # murky olive river turns river blue (#2F7FBF) as p goes 0 -> 1
        hsv = cv2.cvtColor(np.clip(img, 0, 1), cv2.COLOR_RGB2HSV)
        h = hsv[..., 0]
        m = ((h > 40) & (h < 95) & (hsv[..., 1] > 0.15)).astype(np.float32)
        m = cv2.GaussianBlur(m, (0, 0), 3)[..., None] * ease(min(1, p / 0.45), "smooth")
        blue = np.array([0.184, 0.498, 0.749], np.float32)
        lum = img.mean(axis=2, keepdims=True)
        target = np.clip(blue * (lum / blue.mean()) * 1.05, 0, 1)
        img = img * (1 - m) + target * m
    return np.clip(img, 0, 1)


@lru_cache(maxsize=1)
def vignette():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.75)) ** 2)
    return (1 - 0.35 * np.clip(d - 0.35, 0, 1) ** 1.5)[..., None]


def streaks(img, spec, t, dur):
    """Procedural white flow streaks; spec: {y: [y0, y1], dir: 1|-1, reverse_at: frac|None, speed}."""
    ov = np.zeros((H, W), np.float32)
    rng = np.random.default_rng(3)
    y0, y1 = spec["y"]
    speed = spec.get("speed", 60)
    rev = spec.get("reverse_at")
    # position integrates velocity so the reversal is smooth: full speed, slow to a stop, then flow the other way
    def vel(u):
        if rev is None:
            return 1.0
        tr = rev * dur
        if u < tr * 0.6:
            return 1.0
        if u < tr:
            return 1 - (u - tr * 0.6) / (tr * 0.4)
        return -1.2 * min(1.0, (u - tr) / 0.8)
    us = np.linspace(0, t, 80)
    travel = spec["dir"] * speed * float(np.trapezoid([vel(u) for u in us], us)) if t > 0 else 0.0
    for i in range(int(spec.get("count", 14))):
        y = rng.uniform(y0, y1)
        x = (rng.uniform(0, W + 400) + travel * (0.6 + 0.8 * (y - y0) / max(1, y1 - y0))) % (W + 400) - 200
        ln = rng.uniform(90, 200) * (0.6 + (y - y0) / max(1, y1 - y0))
        pts = np.array([[x + s * ln, y + 6 * math.sin(s * 3 + i)] for s in np.linspace(-0.5, 0.5, 12)], np.int32)
        cv2.polylines(ov, [pts], False, 1.0, thickness=int(3 + 3 * (y - y0) / max(1, y1 - y0)), lineType=cv2.LINE_AA)
    ov = cv2.GaussianBlur(ov, (0, 0), 1.2)[..., None] * spec.get("alpha", 0.55)
    return img * (1 - ov) + ov


def snow(img, t):
    rng = np.random.default_rng(11)
    ov = np.zeros((H, W), np.float32)
    for _ in range(140):
        x0, y0, sp, r = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(40, 120), rng.uniform(2, 6)
        x = (x0 + 25 * math.sin(t * 0.8 + y0)) % W
        y = (y0 + sp * t) % H
        cv2.circle(ov, (int(x), int(y)), int(r), 1.0, -1, cv2.LINE_AA)
    ov = cv2.GaussianBlur(ov, (0, 0), 1.0)[..., None] * 0.8
    return img * (1 - ov) + ov


# ---------------------------------------------------------------- shot rendering
def render_shot(shot, t, dur):
    """t = seconds since shot start; dur = shot length."""
    p = t / max(dur, 1e-6)
    cam = shot.get("cam", {})
    kind = cam.get("ease", "smooth")
    zoom = lerp_v(cam.get("zoom", 1.0), p, kind)
    pan_v = cam.get("pan", [0, 0])
    pan = lerp_v(pan_v, p, kind) if isinstance(pan_v[0], (list, tuple)) else np.array(pan_v, np.float64)
    roll = lerp_v(cam.get("roll", 0.0), p, kind)
    sh = shot.get("shake", 0)
    if sh:
        pan = pan + np.array([sh * math.sin(t * 37), sh * math.cos(t * 29)])
    img = np.empty((H, W, 3), np.float32)
    img[:] = np.array(shot.get("bg", [0.95, 0.92, 0.86]), np.float32)

    if shot.get("plate"):
        pl = plate(shot["plate"])
        ph, pw = pl.shape[:2]
        cover = max(W / pw, H / ph) * shot.get("plate_margin", 1.12)
        # keep the plate covering the frame
        k = 0.6
        z = zoom ** k
        mx = max(0.0, (pw * cover * z - W) / (2 * z) - 6) / k
        my = max(0.0, (ph * cover * z - H) / (2 * z) - 6) / k
        ppan = np.array([np.clip(pan[0], -mx, mx), np.clip(pan[1], -my, my)])
        M = camera(zoom, ppan, roll, k) @ T(*C) @ S(cover) @ T(-pw / 2, -ph / 2)
        img = cv2.warpPerspective(pl, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

    if shot.get("tint") == "clean":
        img = grade(img, "clean", p)
    if shot.get("streaks"):
        img = streaks(img, shot["streaks"], t, dur)

    for L in shot.get("layers", []):
        t_in = L.get("t_in", 0.0)
        if t < t_in:
            continue
        src = card(L["asset"]) if L.get("type") == "card" else cutout(L["asset"])
        sh_, sw_ = src.shape[:2]
        scale = L["h"] / sh_ if "h" in L else L["w"] / sw_
        x = lerp_v(L.get("x", 540), p, "linear" if L.get("walk") else "smooth")
        y = lerp_v(L.get("y", 1800), p, "smooth")
        rot = 0.0
        if L.get("keys"):  # [[frac, x, y, rot], ...] eased between keys
            ks = L["keys"]
            j = max(0, min(len(ks) - 2, next((n for n in range(len(ks) - 1) if p < ks[n + 1][0]), len(ks) - 2)))
            k0, k1 = ks[j], ks[j + 1]
            e = ease((p - k0[0]) / max(1e-6, k1[0] - k0[0]), "smooth")
            x, y, rot = lerp(k0[1], k1[1], e), lerp(k0[2], k1[2], e), lerp(k0[3], k1[3], e)
        if L.get("arc"):  # leap: parabola between x endpoints
            a = ease(min(1, (t - t_in) / L["arc"]["time"]), "linear")
            x = lerp(L["arc"]["x"][0], L["arc"]["x"][1], a)
            y = L["arc"]["y"] - L["arc"]["height"] * 4 * a * (1 - a)
            rot = lerp(-25, 25, a)
        pop = back((t - t_in) / 0.45) if L.get("pop", True) else 1.0
        life = 1.0
        sway = 0.0
        if L.get("life", True):
            ph_ = hash(L["asset"]) % 7
            life = 1 + 0.012 * math.sin(2 * math.pi * 0.85 * t + ph_)
            sway = 1.6 * math.sin(2 * math.pi * 0.35 * t + ph_)
        bob = 10 * abs(math.sin(math.pi * 2.2 * t)) if L.get("walk") else 0
        flip = -1 if L.get("flip") else 1
        anchor = (sw_ / 2, sh_) if L.get("anchor", "feet") == "feet" else (sw_ / 2, sh_ / 2)
        Ml = (T(x, y - bob) @ R(sway + rot + L.get("rot", 0)) @ S(scale * pop * flip, scale * pop * life)
              @ T(-anchor[0], -anchor[1]))
        Mc = camera(zoom, pan, roll, L.get("k", 1.0))
        if L.get("shadow", L.get("anchor", "feet") == "feet") and not L.get("arc"):
            sm = np.zeros((H, W), np.float32)
            fx, fy = (Mc @ np.array([x, y, 1]))[:2]
            cv2.ellipse(sm, (int(fx), int(fy)), (int(sw_ * scale * 0.32 * zoom), int(26 * zoom)), 0, 0, 360, 1.0, -1, cv2.LINE_AA)
            sm = cv2.GaussianBlur(sm, (0, 0), 12)[..., None] * 0.28 * min(1, pop)
            img = img * (1 - sm)
        if L.get("type") == "card":  # drop shadow
            shadow = np.zeros((sh_, sw_, 4), np.float32)
            shadow[..., 3] = 0.35
            img = over(img, shadow, Mc @ T(18, 26) @ Ml)
        if L.get("alpha_in"):
            src = src.copy()
            src[..., 3] *= min(1, (t - t_in) / L["alpha_in"])
        img = over(img, src, Mc @ Ml)

    if shot.get("snow"):
        img = snow(img, t)
    if shot.get("tint") != "clean":
        img = grade(img, shot.get("tint"), p)
    if shot.get("fade_out"):
        f = shot["fade_out"]
        img = img * (1 - ease(max(0, (t - (dur - f)) / f), "smooth"))
    return img * vignette()


# ---------------------------------------------------------------- timeline
def build_timeline(story):
    plan = yaml.safe_load((story / "shots.yaml").read_text())
    vo = json.loads((story / "05_ANIMATION" / "voiceover" / "timings.json").read_text())
    times = {s["scene_id"]: s for s in vo["scenes"]}
    order = [s["scene_id"] for s in vo["scenes"]]
    src = yaml.safe_load((story / "source.yaml").read_text())
    chapter = {s["scene_id"]: s["chapter"] for s in src["scenes"]}
    total = vo["total_s"]
    shots = []
    for i, sid in enumerate(order):
        start = times[sid]["timecode_in"]
        end = times[order[i + 1]]["timecode_in"] if i + 1 < len(order) else total
        parts = [s for s in plan["shots"] if s["scene"] == sid]
        if not parts:
            raise SystemExit(f"no shot for {sid}")
        for s in parts:
            a, b = s.get("part", [0, 1])
            s = dict(s, start=lerp(start, end, a), end=lerp(start, end, b), chapter=chapter[sid])
            shots.append(s)
    return shots, total


def frame_at(t):
    shots, _ = PLAN
    i = next(j for j, s in enumerate(shots) if s["start"] <= t < s["end"] or j == len(shots) - 1)
    cur = shots[i]
    img = render_shot(cur, t - cur["start"], cur["end"] - cur["start"])
    # transition into this shot from the previous one
    if i > 0:
        prev = shots[i - 1]
        whoosh = prev["chapter"] != cur["chapter"]
        td = 0.45 if whoosh else 0.22
        q = (t - cur["start"]) / td
        if q < 1:
            pdur = prev["end"] - prev["start"]
            old = render_shot(prev, pdur + (t - cur["start"]), pdur + td)
            if whoosh:  # outgoing rushes past the lens, incoming grows out of the distance
                e = ease(q, "smooth")
                old = cv2.warpAffine(old, cv2.getRotationMatrix2D((W / 2, H / 2), -8 * e, 1 + 0.8 * e), (W, H), borderMode=cv2.BORDER_REFLECT)
                new = cv2.warpAffine(img, cv2.getRotationMatrix2D((W / 2, H / 2), 8 * (1 - e), 0.75 + 0.25 * e), (W, H), borderMode=cv2.BORDER_REFLECT)
                blur = int(1 + 30 * math.sin(math.pi * q))
                img = cv2.blur(lerp(old, new, e), (1, blur) if blur > 1 else (1, 1))
            else:
                img = lerp(old, img, ease(q, "smooth"))
    return np.clip(img * 255, 0, 255).astype(np.uint8)


def init(story_name):
    global STORY, PLAN
    STORY = ROOT / story_name
    PLAN = build_timeline(STORY)


def main():
    story_name, mode = sys.argv[1], sys.argv[2]
    init(story_name)
    out = STORY / "06_EXPORT"
    out.mkdir(exist_ok=True)
    if mode == "sheet":
        ts = [float(x) for x in sys.argv[3:]]
        with Pool(4, initializer=init, initargs=(story_name,)) as pool:
            frames = pool.map(frame_at, ts)
        thumbs = [cv2.resize(f, (270, 480), interpolation=cv2.INTER_AREA) for f in frames]
        for f, t in zip(thumbs, ts):
            cv2.putText(f, f"{t:.1f}s", (8, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 0), 2)
        cols = 6
        while len(thumbs) % cols:
            thumbs.append(np.zeros_like(thumbs[0]))
        rows = [np.hstack(thumbs[r:r + cols]) for r in range(0, len(thumbs), cols)]
        cv2.imwrite(str(out / "sheet.jpg"), cv2.cvtColor(np.vstack(rows), cv2.COLOR_RGB2BGR))
        print(out / "sheet.jpg")
        return
    _, total = PLAN
    n = int(total * FPS)
    silent = out / "_silent.mp4"
    ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                           "-pix_fmt", "yuv420p", str(silent)], stdin=subprocess.PIPE)
    with Pool(4, initializer=init, initargs=(story_name,)) as pool:
        for k, f in enumerate(pool.imap(frame_at, [i / FPS for i in range(n)], chunksize=4)):
            ff.stdin.write(f.tobytes())
            if k % 300 == 0:
                print(f"frame {k}/{n}", flush=True)
    ff.stdin.close()
    ff.wait()
    final = out / f"{story_name}_v01.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(silent), "-i",
                    str(STORY / "05_ANIMATION" / "voiceover" / "narration.wav"), "-c:v", "copy", "-c:a", "aac",
                    "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(final)], check=True)
    silent.unlink()
    print(final)


if __name__ == "__main__":
    main()
