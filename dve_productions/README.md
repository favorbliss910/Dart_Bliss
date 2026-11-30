# Dynamic Visual Engine productions

These are production packages for three narrated history shorts. They follow the **Dynamic Visual Engine style
bible** (style `DVE-INK-01`, output contract on pp. 34-35), and the animation plan is written for the **3D-layer
camera engine** from the *SaaS explainer technical guide* (`card_saas.py`).

| Story | Folder | Scenes | Assets | Narration |
|---|---|---|---|---|
| Chicago river reversal, 1900 | [`chicago_river_1900/`](chicago_river_1900/PRODUCTION.md) | 27 | 30 | about 2.9 min |
| The salad oil swindle, 1963 | [`salad_oil_1963/`](salad_oil_1963/PRODUCTION.md) | 26 | 21 | about 3.1 min |
| The rubber army, 1944-45 | [`ghost_army_1944/`](ghost_army_1944/PRODUCTION.md) | 27 | 31 | about 3.4 min |

Durations are estimated from word count at about 2.6 words/s. Real timecodes come from the recorded voiceover and stay
`null` in the records until then.

## What each folder contains

```
<story>/
  01_SCRIPT/script.txt   the narration, exactly as supplied
  source.yaml            the single source of truth: analysis, palette, assets, scenes, QA
  PRODUCTION.md          the 8-part package (generated, do not hand-edit)
  records.json           machine-friendly asset and scene records with fully expanded prompts
```

`PRODUCTION.md` follows the style bible's output order:
1. script analysis and uncertainties (fact-check table plus labelled creative assumptions)
2. art direction and era palette
3. asset manifest with IDs, identity and wardrobe locks, and reference filenames
4. Gemini-ready asset prompts (each one complete, with the full DVE-INK-01 block)
5. storyboard in narration order
6. scene prompts and layer lists, with the reference images to attach
7. animation directions and continuity, mapped to engine chapters
8. QA checklist and a repair prompt

Every scene record in `records.json` has the required fields from p. 35 (`scene_id`, `narration_excerpt`,
`timecode_in/out`, `scene_type`, `era`, `location_id`, `character_ids`, `prop_ids`, `visual_goal`, `composition`,
`lighting`, `image_prompt`, `references_to_attach`, `animation_action`, `camera_motion`, `layers`, `transition`,
`continuity_notes`, `factual_checks`, `approval_status`), plus `engine_chapter` and `engine_chapter_z`.

## Rebuilding

```bash
pip install pyyaml
python3 build.py              # all stories
python3 build.py salad_oil_1963
```

The build fails if the scene excerpts, joined in order, don't reproduce `01_SCRIPT/script.txt` word for word, or if a
scene references an asset ID that doesn't exist. Edit `source.yaml` and rebuild. Never edit `PRODUCTION.md` directly.

## Voiceover (free, local)

`voiceover.py` narrates a story with [Chatterbox](https://github.com/resemble-ai/chatterbox), an MIT-licensed
model that runs on your own machine at no cost. It makes one clip per scene, joins them with pauses (longer at
chapter changes, to leave room for the camera fly-through) and writes real timecodes that `build.py` merges into
`records.json` and `PRODUCTION.md`.

```bash
pip install chatterbox-tts "setuptools<81" pyyaml
```

```bash
HF_HUB_DISABLE_XET=1 python3 voiceover.py chicago_river_1900 --style expressive
```

```bash
python3 build.py chicago_river_1900
```

- **Output:** `<story>/05_ANIMATION/voiceover/` (`<SCENE_ID>.wav`, `narration.wav`, `narration.mp3`, `timings.json`).
- **Voice:** the built-in voice by default. Add `--voice my_voice.wav` (about 10 s of clean speech) to narrate in
  another voice. Only use your own voice or one you have permission to use.
- **Speed:** about 4-5 s of processing per second of audio on a 4-core CPU, and much faster on an NVIDIA GPU.
- **Watermark:** Chatterbox adds an inaudible watermark that marks the audio as AI-generated.
- **If you edit a scene's narration:** regenerate the voiceover, then rebuild.

## Workflow per story (style bible p. 2)

1. **Analyse.** Read section 1 and resolve every row marked *NEEDS RESEARCH*, *Unverified* or *Simplified* before
   locking the voiceover.
2. **Lock.** Generate the section 4 prompts in Gemini: characters first, then locations, props, diagrams and effects.
   Review each one against section 8 and save the approved file under the listed reference name
   (`[STORY]_[ASSETID]_[VIEW]_v01.png`). Then change its status in `source.yaml` to `APPROVED / v01`.
3. **Produce.** For each scene, attach the listed reference images and run the scene prompt. That gives you an animatic
   still. For final animation, keep the approved individual assets as separate layers.
4. **Record the voiceover**, then fill in `timecode_in/out`.
5. **Animate** with the engine (see below), add verified typography and numbers in editing, and run the QA list.

The Ghost Army cast reuses the approved R03 sheet as concept approval. Each character still needs its own full-body
plate (the Anchor Rule, p. 6).

## Using the `card_saas.py` engine with illustrated assets

**What carries over unchanged:** the orbit camera (target, dist, yaw, pitch, roll), the per-layer 3x3 homography,
painter's-algorithm depth sorting, the Hermite KEYS table with per-key tension, chapters 3000 units apart along z with
fly-through whooshes, near and far depth fades, culling under 220, motion-blur sub-frames on fast moves, DOF blur on
off-plane props, `RGBA_8888` surfaces, the 8-worker pool piped into FFmpeg, and the contact-sheet preview loop.

**What changes:**

| Topic | Card video | These stories |
|---|---|---|
| Layer art | Vector drawing callbacks | Keyed PNG illustrations drawn with `canvas.drawImage` through the same matrix. Generate them at about 2x display size (characters about 2000 px tall) and sample with linear filtering and mipmaps so edges stay clean in perspective. |
| Background | Procedural blue silk | The scene's location plate (`LOC-*`) as the farthest layer of each chapter. Generate plates with extra bleed, because the camera orbits. |
| Length | 15 s, 4 scenes | About 3 min, 26-27 scenes in 6-7 chapters (z = 0, 3000, 6000 ...). The KEYS table is built from voiceover timecodes. |
| Audio | None | Narrated. Render silent, then mux: `ffmpeg -i video.mp4 -i <story>/05_ANIMATION/voiceover/narration.wav -c:v copy -c:a aac -shortest out.mp4`. |
| Text | Headline plus yellow accent word | No generated text in the art. Add labels, numbers and captions as editor overlays. The guide's masked word-rise and squiggle underline work well for chapter titles. |
| Character motion | One cut-out with breathe and sway | Same breathe and sway "constant life", plus simple rigs (separate head, arms, mouth shapes) for the gestures listed in each scene. Ask Gemini for rigging parts per style bible p. 15. |
| Render time | About 4 min | Roughly 45-60 min per story at 60 fps (about 10,800 frames). 30 fps halves that if you need to. |

**Suggested layer depths inside a chapter** (relative to the chapter's z, with the camera resting at `dist = 1600`):

| Layer | z offset | Scale to fill frame | Notes |
|---|---|---|---|
| Location plate | +1200 | 1.75 | Farthest. Moves least during orbits. |
| Midground structures and vehicles | +400 | 1.25 | Separate anything that moves or gets occluded. |
| Characters | 0 | 1.0 | Laid out in 1080x1920 pixel coordinates (1:1 at this depth). |
| Foreground (reeds, desk edges, railings) | -250 | 0.84 | Gives parallax. Apply DOF blur. |
| FX and diagram overlays | -100 | 0.94 | Smoke, ripples, sound rings, flow streaks. |

Keep the guide's rules: start the next chapter's entrance animations 0.3-0.45 s before the camera arrives, keep 60 px
side margins during big yaw moves, and never cover a character's face.

## Limits of this package

- **No images or video were generated.** Gemini is not connected and `card_saas.py` isn't in this repository. Every
  asset is `PROPOSED / v01` until you generate and approve it.
- **Fact checks are not sourced.** They come from general historical knowledge and are not independently verified.
  The scripts contain several dramatised or simplified claims, which are flagged in each section 1. Verify them before
  publishing.
- **Real people are not depicted.** Engineers, businessmen, unit members and officers are fictional stand-ins. No real
  company names, logos or military insignia appear, and German personnel and aircraft carry no insignia at all.
