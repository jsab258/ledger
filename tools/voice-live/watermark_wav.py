#!/usr/bin/env python3
"""Marks generated speech with the Perth watermark and reads it back (RULINGS 24 Sep: the watermark stays on generated speech).

    F:\\LedgerTools\\voice-env-export\\Scripts\\python.exe -I tools/voice-live/watermark_wav.py IN.wav OUT.wav
    prints one JSON line: {"in", "out", "seconds", "marked", "plain"}; exit 1 when the mark does not read back

WHY, 7 December (order n07-5, BUILD-METHOD 4.13). Pocket TTS has no watermark of its own (blueprint 8.12.3: the means
was open). Perth (Resemble AI, MIT, shipped with Chatterbox, allowlist item 1 "keep watermark") marks a WAV
inaudibly; get_watermark reads 1.0 on a marked file and 0.0 on a plain one (tested on a Pocket line of Ron's,
6.9 s, 7 Dec 21:18). Its package imports pkg_resources, which this environment lacks; a small stand-in for that one
call (resource_filename) is set before the import, so nothing is installed.
"""
import importlib.util
import json
import os
import sys
import types


def _stand_in():
    pr = types.ModuleType("pkg_resources")

    def resource_filename(pkg, name):
        spec = importlib.util.find_spec(pkg)
        return os.path.join(os.path.dirname(spec.origin), name)
    pr.resource_filename = resource_filename
    sys.modules.setdefault("pkg_resources", pr)


def main(src, dst):
    _stand_in()
    import soundfile as sf
    import perth
    wav, sr = sf.read(src, dtype="float32")
    if wav.ndim > 1:
        wav = wav.mean(axis=1)
    w = perth.PerthImplicitWatermarker()
    sf.write(dst, w.apply_watermark(wav, sample_rate=sr), sr, subtype="PCM_16")
    back, _ = sf.read(dst, dtype="float32")
    row = {"in": src, "out": dst, "seconds": round(len(wav) / sr, 2),
           "marked": round(float(w.get_watermark(back, sample_rate=sr)), 3),
           "plain": round(float(w.get_watermark(wav, sample_rate=sr)), 3)}
    print(json.dumps(row), flush=True)
    return 0 if row["marked"] >= 0.5 else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
