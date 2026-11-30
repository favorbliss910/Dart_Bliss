#!/usr/bin/env python3
"""Generate a story's narration with Chatterbox (free, local, MIT licence), one clip per scene.

    HF_HUB_DISABLE_XET=1 python voiceover.py chicago_river_1900 [--style expressive] [--voice my_voice.wav]

Writes to <story>/05_ANIMATION/voiceover/:
    <SCENE_ID>.wav     one clip per scene (16-bit, 24 kHz)
    narration.wav/mp3  all clips joined, with pauses (longer at chapter changes)
    timings.json       real timecode_in / timecode_out per scene; build.py merges these into records.json

Needs: chatterbox-tts, setuptools<81 (for the Perth watermarker), and ffmpeg for the mp3.
Each clip is checked for a plausible speaking rate; clips that look cut off or garbled are regenerated
with a new seed (up to 3 tries) and reported if they still look wrong.
"""
import argparse
import json
import subprocess
import time
from pathlib import Path

import torch
import torchaudio as ta
import yaml
from chatterbox.tts import ChatterboxTTS

ROOT = Path(__file__).resolve().parent
STYLES = {
    "default": dict(exaggeration=0.5, cfg_weight=0.5),
    "expressive": dict(exaggeration=0.7, cfg_weight=0.35),
}
GAP_SCENE = 0.35     # seconds of silence between scenes
GAP_CHAPTER = 0.8    # between chapters (room for the camera fly-through)
TAIL = 1.0           # silence at the end
WPS_OK = (1.8, 5.5)  # plausible words per second (this voice is brisk; real failures fall far outside)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("story")
    ap.add_argument("--style", default="expressive", choices=STYLES)
    ap.add_argument("--voice", help="optional ~10 s reference clip of a voice you have the right to use")
    ap.add_argument("--seed", type=int, default=7)
    args = ap.parse_args()

    folder = ROOT / args.story
    scenes = yaml.safe_load((folder / "source.yaml").read_text())["scenes"]
    out = folder / "05_ANIMATION" / "voiceover"
    out.mkdir(parents=True, exist_ok=True)

    model = ChatterboxTTS.from_pretrained(device="cuda" if torch.cuda.is_available() else "cpu")
    sr = model.sr
    kw = dict(STYLES[args.style])
    if args.voice:
        kw["audio_prompt_path"] = args.voice

    pieces, timings, t, warnings = [], [], 0.0, []
    for i, s in enumerate(scenes):
        text, words = s["narration_excerpt"], len(s["narration_excerpt"].split())
        for attempt in range(3):
            torch.manual_seed(args.seed + 1000 * attempt + i)
            start = time.time()
            wav = model.generate(text, **kw)
            dur = wav.shape[1] / sr
            wps = words / dur
            if WPS_OK[0] <= wps <= WPS_OK[1]:
                break
            print(f"  {s['scene_id']}: {wps:.1f} words/s looks off, retrying", flush=True)
        else:
            warnings.append(f"{s['scene_id']}: {wps:.1f} words/s after 3 tries - listen to this clip")
        ta.save(str(out / f"{s['scene_id']}.wav"), wav, sr, bits_per_sample=16)
        timings.append({"scene_id": s["scene_id"], "timecode_in": round(t, 2),
                        "timecode_out": round(t + dur, 2), "words_per_second": round(wps, 2)})
        last = i == len(scenes) - 1
        gap = TAIL if last else (GAP_CHAPTER if scenes[i + 1]["chapter"] != s["chapter"] else GAP_SCENE)
        pieces += [wav, torch.zeros(1, int(sr * gap))]
        t += dur + gap
        print(f"{s['scene_id']}: {dur:.1f}s ({wps:.1f} w/s) in {time.time() - start:.0f}s", flush=True)

    full = torch.cat(pieces, dim=1)
    ta.save(str(out / "narration.wav"), full, sr, bits_per_sample=16)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(out / "narration.wav"),
                    "-b:a", "192k", str(out / "narration.mp3")], check=False)
    (out / "timings.json").write_text(json.dumps({
        "engine": "Chatterbox", "style": args.style, "settings": STYLES[args.style],
        "voice": "custom reference" if args.voice else "built-in default",
        "total_s": round(full.shape[1] / sr, 2), "scenes": timings, "warnings": warnings}, indent=2) + "\n")
    print(f"done: {full.shape[1] / sr:.1f}s total" + (f"; check: {warnings}" if warnings else ""))


if __name__ == "__main__":
    main()
