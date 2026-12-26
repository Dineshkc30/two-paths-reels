import sys, os
from specs import BY_ID, ORDER
import tpl
ids = sys.argv[1].split(",") if len(sys.argv) > 1 else ORDER
os.makedirs("out", exist_ok=True)
for i in ids:
    n = ORDER.index(i) + 1
    tpl.build(BY_ID[i], f"out/{n:02d}_{i}.mp4")
