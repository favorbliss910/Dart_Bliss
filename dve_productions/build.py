#!/usr/bin/env python3
"""Compile a Dynamic Visual Engine production package from a story's source.yaml.

    python3 build.py                 # build every story folder
    python3 build.py chicago_river_1900

For each story folder this writes:
    PRODUCTION.md  - the 8-part package from the style bible's output contract (pp. 34-35)
    records.json   - machine-friendly scene and asset records with fully expanded prompts

It also checks that the scene narration excerpts, joined in order, reproduce
01_SCRIPT/script.txt word for word, and that every referenced asset ID exists.
"""
import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent

# Canonical DVE-INK-01 style block (style bible p. 9), pasted in full into every prompt.
STYLE = (
    "Original hand-drawn premium 2D editorial cartoon illustration for an animated "
    "documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic "
    "rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour "
    "blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle "
    "surface detail, convincing perspective and graphic depth. Clean commercial illustration "
    "finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as "
    "stylized illustration, never photography or plastic 3D."
)
NEG = (
    "No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, "
    "duplicated anatomy, extra fingers, incoherent perspective or excessive texture."
)
TOKENS = {
    "{STYLE}": STYLE,
    "{NEG}": NEG,
    "{CAST_STYLE}": (
        "Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner "
        "interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight "
        "streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized "
        "expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and "
        "oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable "
        "from pose and expression alone. If a cast sheet image is attached, match that character's design, outline "
        "weight and colouring exactly."
    ),
    "{CHAR_FMT}": (
        "Single character only, full body from head to both feet, relaxed natural standing pose, "
        "front three-quarter view, generous empty margin on all sides, flat even solid background "
        "in the stated key colour with no floor, shadow-free background, so it can be keyed out."
    ),
    "{PROP_FMT}": (
        "Single isolated object, entire object visible with margin on all sides, flat solid "
        "background in the stated key colour, no ground shadow, no other objects."
    ),
    "{PLATE_FMT}": (
        "Clean background plate with no people, vertical 9:16 portrait composition at the highest "
        "resolution available, extra scenery bleed around all edges for camera moves, open "
        "midground action space for characters to be composited later."
    ),
    "{SCENE_FMT}": (
        "Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe "
        "area, upper fifth kept calm and uncluttered for editor-added titles."
    ),
    "{DIAG_FMT}": (
        "Clean educational diagram art, vertical 9:16, generous empty space for editor-added "
        "labels and arrows, no generated words or numbers."
    ),
}

REQUIRED_SCENE = [
    "scene_id", "narration_excerpt", "scene_type", "location_id", "character_ids", "prop_ids",
    "visual_goal", "composition", "lighting", "image_prompt", "animation_action",
    "camera_motion", "layers", "transition", "continuity_notes", "factual_checks",
]
WORDS_PER_SECOND = 2.6  # rough narration pace, only used for a labelled estimate


def expand(text):
    text = " ".join(str(text).split())
    for k, v in TOKENS.items():
        text = text.replace(k, v)
    leftover = re.findall(r"\{[A-Z_]+\}", text)
    if leftover:
        raise SystemExit(f"Unknown prompt token(s): {leftover}")
    return text


def norm(text):
    return " ".join(text.replace("\u201c", '"').replace("\u201d", '"').split())


def md_cell(v):
    if isinstance(v, list):
        v = ", ".join(str(x) for x in v) if v else "-"
    return str(v).replace("|", "\\|").replace("\n", " ")


def table(headers, rows):
    out = ["| " + " | ".join(headers) + " |", "|" + "---|" * len(headers)]
    out += ["| " + " | ".join(md_cell(c) for c in r) + " |" for r in rows]
    return "\n".join(out)


def build(folder: Path):
    src = yaml.safe_load((folder / "source.yaml").read_text())
    script = (folder / "01_SCRIPT" / "script.txt").read_text()
    story = src["story"]
    assets = {a["id"]: a for a in src["assets"]}
    chapters = {c["id"]: c for c in src["chapters"]}
    errors = []

    # ---- validation -------------------------------------------------------
    joined = " ".join(s["narration_excerpt"] for s in src["scenes"])
    if norm(joined) != norm(script):
        a, b = norm(joined), norm(script)
        i = next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), min(len(a), len(b)))
        errors.append(f"narration mismatch at char {i}: scenes '{a[i-40:i+40]}' vs script '{b[i-40:i+40]}'")
    for s in src["scenes"]:
        for f in REQUIRED_SCENE:
            if f not in s:
                errors.append(f"{s.get('scene_id')}: missing field {f}")
        ids = [s["location_id"]] + s["character_ids"] + s["prop_ids"]
        for i in ids:
            if i and i not in assets:
                errors.append(f"{s['scene_id']}: unknown asset {i}")
        if s.get("chapter") not in chapters:
            errors.append(f"{s['scene_id']}: unknown chapter {s.get('chapter')}")
    if errors:
        raise SystemExit("\n".join(f"[{folder.name}] {e}" for e in errors))

    # ---- derived fields ---------------------------------------------------
    used_in = {k: [] for k in assets}
    for s in src["scenes"]:
        for i in [s["location_id"]] + s["character_ids"] + s["prop_ids"]:
            if i:
                used_in[i].append(s["scene_id"])
    prefix = story["prefix"]

    def ref_name(aid, view="FRONT"):
        a = assets[aid]
        view = a.get("view", view)
        return f"{prefix}_{aid.replace('-', '')}_{view}_v{a.get('version', 1):02d}.png"

    vo_path = folder / "05_ANIMATION" / "voiceover" / "timings.json"
    vo = json.loads(vo_path.read_text()) if vo_path.exists() else None
    vo_times = {x["scene_id"]: x for x in vo["scenes"]} if vo else {}

    records = []
    for s in src["scenes"]:
        ids = [x for x in [s["location_id"]] + s["character_ids"] + s["prop_ids"] if x]
        words = len(s["narration_excerpt"].split())
        rec = {
            "scene_id": s["scene_id"],
            "narration_excerpt": s["narration_excerpt"],
            "timecode_in": vo_times.get(s["scene_id"], {}).get("timecode_in"),
            "timecode_out": vo_times.get(s["scene_id"], {}).get("timecode_out"),
            "est_duration_s_unverified": round(max(1.5, words / WORDS_PER_SECOND), 1),
            "scene_type": s["scene_type"],
            "era": story["era"],
            "location_id": s["location_id"],
            "character_ids": s["character_ids"],
            "prop_ids": s["prop_ids"],
            "visual_goal": s["visual_goal"],
            "composition": s["composition"],
            "lighting": s["lighting"],
            "image_prompt": expand(s["image_prompt"]),
            "references_to_attach": [ref_name(i) for i in ids],
            "animation_action": s["animation_action"],
            "camera_motion": s["camera_motion"],
            "layers": s["layers"],
            "transition": s["transition"],
            "engine_chapter": s["chapter"],
            "engine_chapter_z": chapters[s["chapter"]]["z"],
            "continuity_notes": s["continuity_notes"],
            "factual_checks": s["factual_checks"],
            "approval_status": "PENDING",
        }
        records.append(rec)

    asset_records = []
    for aid, a in assets.items():
        asset_records.append({
            "asset_id": aid,
            "category": a["category"],
            "role": a["role"],
            "description": a.get("description", ""),
            "identity_lock": a.get("identity_lock"),
            "wardrobe_lock": a.get("wardrobe_lock"),
            "reference": ref_name(aid),
            "allowed_changes": a.get("allowed_changes", "Pose, expression, camera, lighting; no design changes unless requested."),
            "status": a.get("status", "PROPOSED / v01 - awaiting approval"),
            "used_in": used_in[aid],
            "prompt": expand(a["prompt"]),
        })

    (folder / "records.json").write_text(json.dumps(
        {"story": story, "assets": asset_records, "scenes": records}, indent=2, ensure_ascii=False) + "\n")

    # ---- markdown ---------------------------------------------------------
    an, ad = src["analysis"], src["art_direction"]
    total_est = vo["total_s"] if vo else sum(r["est_duration_s_unverified"] for r in records)
    L = []
    L.append(f"# {story['title']}\n")
    L.append(f"**Dynamic Visual Engine production package** · style `DVE-INK-01` · story prefix `{prefix}` · "
             f"{len(records)} scenes · {len(assets)} assets · narration ≈ {len(norm(script).split())} words "
             + (f"(voiceover: {total_est:.1f} s, {vo['engine']} {vo['style']}; `05_ANIMATION/voiceover/`).\n" if vo else
                f"(≈ {total_est/60:.1f} min at a typical pace; real timing comes from the voiceover).\n"))
    L.append("> Generated from `source.yaml` by `../build.py`. Edit the YAML, then rebuild; do not hand-edit this file.\n")

    L.append("## 1. Script analysis and uncertainties\n")
    L.append(f"**Narrative purpose.** {an['purpose']}\n")
    L.append(f"**Genre / tone.** {an['tone']}\n")
    L.append(f"**Era and setting.** {story['era']}\n")
    L.append("**Story beats.**\n")
    L += [f"{i}. {b}" for i, b in enumerate(an["beats"], 1)]
    L.append("\n**Fact check.** These notes come from general historical knowledge and have not been checked against "
             "sources. Verify every row before you publish.\n")
    L.append(table(["Script claim", "Status", "Note"], [[f["claim"], f["status"], f["note"]] for f in an["facts"]]))
    L.append("\n**Labelled creative assumptions.**\n")
    L += [f"- {x}" for x in an["assumptions"]]
    L.append("")

    L.append("## 2. Art direction and era palette\n")
    L.append(f"{ad['summary']}\n")
    L.append(table(["Swatch", "Hex", "Use"], [[p["name"], f"`{p['hex']}`", p["use"]] for p in ad["palette"]]))
    L.append("")
    for k in ("light", "wardrobe", "world", "tone_rules"):
        if k in ad:
            L.append(f"- **{k.replace('_', ' ').capitalize()}.** {ad[k]}")
    L.append("\n**Canonical style block (DVE-INK-01)**, pasted in full into every prompt below:\n")
    L.append(f"> {STYLE}\n")

    L.append("## 3. Asset manifest\n")
    L.append("Status for every asset: **PROPOSED / v01**. Generate it, review it against section 8, then mark it APPROVED and lock it. "
             "References follow `[STORY]_[ASSETID]_[VIEW]_[VERSION].png`.\n")
    L.append(table(["ID", "Category", "Role", "Identity lock", "Wardrobe / material lock", "Reference file", "Used in"],
                   [[a["asset_id"], a["category"], a["role"], a["identity_lock"] or "-", a["wardrobe_lock"] or "-",
                     f"`{a['reference']}`", a["used_in"]] for a in asset_records]))
    L.append("")

    L.append("## 4. Gemini-ready asset prompts\n")
    L.append("Generate these first, in this order: characters, then locations, then props, diagrams and effects. "
             "Each prompt is complete by itself. For characters, approve the full-body front plate first, then ask for "
             "turnarounds and expressions while attaching that approved image.\n")
    for a in asset_records:
        L.append(f"#### {a['asset_id']} · {a['role']}\n")
        if a["description"]:
            L.append(f"*{a['description']}*\n")
        L.append("```text\n" + a["prompt"] + "\n```\n")

    L.append("## 5. Storyboard in narration order\n")
    L.append(table(["Scene", "Narration", "Type", "Cast", "Location", "Visual goal"],
                   [[r["scene_id"], r["narration_excerpt"], r["scene_type"], r["character_ids"], r["location_id"] or "-",
                     r["visual_goal"]] for r in records]))
    L.append("")

    L.append("## 6. Scene prompts and layer lists\n")
    L.append("Attach every listed reference image to Gemini along with the prompt. An asset ID on its own is only a label. "
             "Use the scene prompt for a composed key frame or animatic still. For the final animation, composite the "
             "approved individual assets in the layers listed.\n")
    for r in records:
        L.append(f"### {r['scene_id']} · {r['scene_type']}\n")
        L.append(f"> {r['narration_excerpt']}\n")
        L.append(f"- **Composition:** {r['composition']}")
        L.append(f"- **Lighting:** {r['lighting']}")
        L.append(f"- **Attach:** " + (", ".join(f"`{x}`" for x in r["references_to_attach"]) or "none"))
        L.append(f"- **Layers (far → near):** " + " → ".join(r["layers"]))
        L.append("")
        L.append("```text\n" + r["image_prompt"] + "\n```\n")

    L.append("## 7. Animation directions and continuity\n")
    L.append("These directions are written for the Skia 3D-layer engine from the *SaaS explainer technical guide*. Each "
             "illustrated asset is a flat layer placed in a 3D world. An orbit camera moves through Hermite-spline "
             "keyframes, and chapters sit 3000 units apart along z so each chapter change is a fly-through whoosh. "
             "See `../README.md` for the layer-depth table and the changes from the card video.\n")
    L.append(table(["Chapter", "z", "Scenes", "Purpose"],
                   [[c["id"], c["z"], ", ".join(r["scene_id"] for r in records if r["engine_chapter"] == c["id"]), c["purpose"]]
                    for c in src["chapters"]]))
    L.append("")
    for r in records:
        if r["timecode_in"] is not None:
            when = f"`{r['timecode_in']:.2f}–{r['timecode_out']:.2f} s` ({r['timecode_out'] - r['timecode_in']:.1f} s)"
        else:
            when = f"duration `[TIMECODES FROM VO]` (rough estimate {r['est_duration_s_unverified']} s)"
        L.append(f"**{r['scene_id']}** · {when} · chapter {r['engine_chapter']} (z = {r['engine_chapter_z']})")
        L.append(f"- *Action:* {r['animation_action']}")
        L.append(f"- *Camera:* {r['camera_motion']}")
        L.append(f"- *Transition:* {r['transition']}")
        L.append(f"- *Continuity:* {r['continuity_notes']}")
        L.append(f"- *Fact check:* {r['factual_checks']}")
        L.append("")

    L.append("## 8. Quality assurance and revision instructions\n")
    L.append("Before animation, run the style bible's page 33 checks on every asset and scene: style, identity, story fit, "
             "anatomy, world, composition, production and continuity. Checks specific to this story:\n")
    L += [f"- [ ] {q}" for q in src["qa"]]
    L.append("\n**Repair prompt template** (style bible p. 36, #05):\n")
    L.append("```text\nCompare the attached candidate with the attached approved reference [ASSET ID]. Change only "
             "[FAILED ATTRIBUTE]. Keep the identity, era, wardrobe, palette, composition and every other approved detail "
             f"unchanged. {STYLE} {NEG}\n```\n")
    L.append("**Unresolved limitations.** No images were generated in this session because Gemini is not connected. "
             "Every asset is a proposal until you generate and approve it. "
             + ("Timecodes come from the generated voiceover; regenerate it if the narration changes. " if vo else
                "Timecodes are `null` until the voiceover is recorded. ")
             + "The fact-check rows in section 1 still need to be checked against sources.\n")

    (folder / "PRODUCTION.md").write_text("\n".join(L))
    write_generation_sheet(folder, story, asset_records)
    write_keyframe_sheet(folder, story, records, asset_records, src)
    unused = [k for k, v in used_in.items() if not v]
    print(f"{folder.name}: {len(records)} scenes, {len(assets)} assets, est {total_est/60:.1f} min"
          + (f"  (unused assets: {unused})" if unused else ""))


GEN_ORDER = [
    ("0. Cast sheet (do this first)", ("cast sheet",)),
    ("1. Characters", ("human",)),
    ("2. Creatures", ("creature",)),
    ("3. Locations (background plates)", ("location",)),
    ("4. Props", ("prop",)),
    ("5. In-world cartoons", ("in-world cartoon",)),
    ("6. Diagrams", ("diagram",)),
    ("7. Effects", ("effect",)),
]


def write_generation_sheet(folder, story, asset_records):
    """Numbered copy-paste checklist for generating every asset in the free Gemini app."""
    ref_dir = folder / "02_REFERENCE"
    ref_dir.mkdir(exist_ok=True)
    L = [f"# Gemini generation checklist: {story['title']}\n",
         "> Generated by `../build.py` from `source.yaml`. Do not hand-edit.\n",
         "## How to use it\n",
         "1. Open the free Gemini app (gemini.google.com) and start a **new chat for each asset**, so earlier images "
         "don't bleed into the design.",
         "2. Paste the prompt exactly as given, starting with \"Generate an image:\".",
         "3. If the result fails a check, reply in the same chat with one targeted fix (for example \"Same image, but "
         "remove the text on the sign\"). Change one thing at a time.",
         "4. Download the image and upload it to Claude with its **save-as name**. Claude checks it against the "
         "style bible, files it in `02_REFERENCE/` and marks it approved once you agree.",
         "5. Work in order. Characters come first, because later scene prompts attach the approved character images "
         "(the Anchor Rule).",
         "",
         "Every prompt asks for a vertical image. If Gemini returns a square one, add \"Make it a tall vertical 9:16 "
         "image\" as a follow-up. A solid key-colour background on characters and props is intentional: it gets "
         "removed later.\n"]
    done = {p.name for p in ref_dir.glob("*.png")}
    todo = [a for a in asset_records if a["reference"] not in done and not a["status"].startswith("SKIPPED")]
    if todo:
        L.append(f"## Still needed ({len(todo)})\n")
        L += [f"- `{a['reference']}`: {a['role']} (scenes {', '.join(x.split('-')[1] for x in a['used_in'])})" for a in todo]
        L.append("")
    n = 0
    for title, cats in GEN_ORDER:
        group = [a for a in asset_records if a["category"] in cats]
        if not group:
            continue
        L.append(f"## {title}\n")
        for a in group:
            n += 1
            box = "x" if a["reference"] in done else " "
            L.append(f"### {n}. [{box}] {a['asset_id']} · {a['role']}\n")
            L.append(f"- **Save as:** `{a['reference']}`")
            if a["status"] and not a["status"].startswith("PROPOSED"):
                L.append(f"- **Status:** {a['status']}")
            if a["identity_lock"]:
                L.append(f"- **Must match:** {a['identity_lock']}")
            if a["wardrobe_lock"]:
                L.append(f"- **Wardrobe / material:** {a['wardrobe_lock']}")
            L.append(f"- **Used in:** {', '.join(a['used_in']) or 'reference for every character'}\n")
            L.append("```text\nGenerate an image: " + a["prompt"] + "\n```\n")
    L.append("## Reject and redo if you see\n")
    L += ["- Any words, letters, numbers or logos in the image.",
          "- Photorealism, a glossy 3D or plastic look, or a generic clipart style.",
          "- Cropped feet or hands, extra fingers or limbs, or a malformed face.",
          "- Modern objects in a historical scene.",
          "- A character that doesn't match its 'Must match' line (hair, eyes, build or signature prop)."]
    (folder / "GENERATION.md").write_text("\n".join(L) + "\n")


def write_keyframe_sheet(folder, story, records, asset_records, src):
    """One composed key-frame image per scene, cut against the layered shot so the picture keeps changing."""
    ref_dir = folder / "02_REFERENCE"
    have = {p.name for p in ref_dir.glob("*.png")}
    status = {a["asset_id"]: a["status"] for a in asset_records}
    ref = {a["asset_id"]: a["reference"] for a in asset_records}
    hot = set(src.get("keyframe_priority", []))
    pfx = story["prefix"]
    L = [f"# Scene key frames: {story['title']}\n",
         "> Generated by `../build.py`. Do not hand-edit.\n",
         "Each scene gets a second, fully composed picture of the moment. The video cuts between this key frame and "
         "the layered shot, so the image changes every few seconds instead of holding one plate.\n",
         "**How:** open a new Gemini chat, **attach the listed reference images first** (they keep the characters and "
         "places consistent), then paste the prompt. Upload the result here with its save-as name.\n",
         "⭐ = high priority: these scenes currently hold a single image the longest or have no image of their own.\n"]
    todo = [r for r in records if f"{pfx}_{r['scene_id'].split('-')[1]}_KEY_v01.png" not in have]
    L.append(f"Still to make: **{len(todo)} of {len(records)}**.\n")
    for r in records:
        sid = r["scene_id"].split("-")[1]
        name = f"{pfx}_{sid}_KEY_v01.png"
        box = "x" if name in have else " "
        star = " ⭐" if r["scene_id"] in hot else ""
        ids = [x for x in [r["location_id"]] + r["character_ids"] + r["prop_ids"] if x]
        def newest(aid):
            fs = sorted(ref_dir.glob(f"{pfx}_{aid.replace('-', '')}_*.png"))
            return fs[-1].name if fs else None
        att = [f"`{newest(i)}`" for i in ids if status.get(i, "").startswith("APPROVED") and newest(i)]
        L.append(f"## [{box}] {r['scene_id']}{star} · {r['scene_type']}\n")
        L.append(f"> {r['narration_excerpt']}\n")
        L.append(f"- **Save as:** `{name}`")
        L.append(f"- **Attach first:** {', '.join(att) if att else 'nothing (no approved references in this shot yet)'}")
        L.append(f"- **Shows:** {r['composition']}\n")
        L.append("```text\nGenerate an image: " + r["image_prompt"] + "\n```\n")
    (folder / "KEYFRAMES.md").write_text("\n".join(L) + "\n")


def main():
    names = sys.argv[1:] or sorted(p.name for p in ROOT.iterdir() if (p / "source.yaml").exists())
    for n in names:
        build(ROOT / n)


if __name__ == "__main__":
    main()
