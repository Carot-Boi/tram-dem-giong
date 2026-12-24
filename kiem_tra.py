"""Nghe lại từng file giọng, chép ra chữ rồi so với lời gốc. Chỉ chạy trên GitHub Actions (kiem-tra.yml)."""
import difflib
import json
import os
import re
import subprocess
from pathlib import Path

import numpy as np

from faster_whisper import WhisperModel

chuan = lambda s: re.sub(r"[^\w\s]", " ", s.lower()).split()
may = WhisperModel("medium", device="cpu", compute_type="int8")
ra = {}
phan, tong = int(os.environ.get("PHAN", 0)), int(os.environ.get("TONG", 1))
for f in sorted(Path("giong").rglob("*.mp3"))[phan::tong]:
    ma = f.relative_to("giong").with_suffix("").as_posix()
    goc = Path("loi-doc", ma + ".txt").read_text(encoding="utf-8").strip()
    seg, info = may.transcribe(np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32), language="vi", beam_size=5, condition_on_previous_text=False)
    nghe = " ".join(s.text.strip() for s in seg)
    a, b = chuan(goc), chuan(nghe)
    khac = [f"{' '.join(a[i1:i2])} -> {' '.join(b[j1:j2])}" for t, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes() if t != "equal"]
    vol = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "volumedetect,silencedetect=n=-45dB:d=0.7", "-f", "null", "-"], capture_output=True, text=True).stderr
    db = re.search(r"mean_volume: (\S+)", vol), re.search(r"max_volume: (\S+)", vol)
    ra[ma] = {"giay": round(info.duration, 2), "khop": round(difflib.SequenceMatcher(None, a, b).ratio(), 3), "tb_db": float(db[0][1]), "dinh_db": float(db[1][1]), "lang": re.findall(r"silence_duration: (\S+)", vol), "khac": khac}
    print(ma, ra[ma], flush=True)
Path("giong/kiem-tra.json").write_text(json.dumps(ra, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
