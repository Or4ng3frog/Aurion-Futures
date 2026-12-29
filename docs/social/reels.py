"""Three reels: picture above, words on paper below. Run after taeglich.mjs.
MUSIC names a video or audio file of our own whose sound is used (16 seconds)."""
import json, os, subprocess, cv2, numpy as np
W, H, FPS, FIRST, EACH, END, X, PH = 1080, 1920, 30, 2.6, 2.7, 2.6, .4, 1000
TMP = os.environ.get("TMP_DIR", "/tmp/aurion-taeglich/"); OUT = "public/social/taeglich/"; MUSIC = os.environ["MUSIC"].split(",")
PAPER = (0xE6, 0xEF, 0xF4)
ease = lambda x: (lambda v: v * v * (3 - 2 * v))(min(max(x, 0), 1))
def layer(f):
    m = cv2.imread(f, -1); a = cv2.merge([m[..., 3]] * 3); return cv2.multiply(m[..., :3], a, scale=1 / 255), 255 - a
for k, (rid, names) in enumerate(json.load(open(TMP + "reels.json")).items()):
    imgs = [cv2.imread(f"public/images/{n}.webp") for n in names]; L = [layer(f"{TMP}{rid}-{i}.png") for i in range(5)]; end = cv2.imread(f"{TMP}{rid}-5.png")
    lens = [FIRST] + [EACH] * 4; start = [sum(lens[:i]) for i in range(5)]; total = sum(lens) + END
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", MUSIC[k % len(MUSIC)], "-map", "0:v", "-map", "1:a", "-shortest", "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", f"{OUT}{rid}.mp4"], stdin=subprocess.PIPE)
    def pic(j, t):
        im = imgs[max(j - 1, 0)]; h, w = im.shape[:2]; first = j <= 1
        u = t / (FIRST + EACH + X) if first else (t - start[j]) / (EACH + X); sc = max(W / w, PH / h) * (1 + .07 * (u if first or j % 2 == 0 else 1 - u))
        fr = np.full((H, W, 3), PAPER, np.uint8)
        fr[:PH] = cv2.warpAffine(im, np.float32([[sc, 0, W / 2 - w / 2 * sc], [0, sc, PH / 2 - h / 2 * sc]]), (W, PH), flags=cv2.INTER_LINEAR); return fr
    for f in range(round(total * FPS)):
        t = f / FPS; j = max(q for q in range(5) if start[q] <= t)
        if t >= total - END:
            a = ease((t - total + END) / X); fr = end if a >= 1 else cv2.addWeighted(end, a, pic(4, t), 1 - a, 0)
        else:
            fr = pic(j, t); loc = t - start[j]
            if j > 1 and loc < X: a = ease(loc / X); fr = cv2.addWeighted(fr, a, pic(j - 1, t), 1 - a, 0)
            a = (1 if j == 0 else ease((loc - .1) / .35)) * ease((lens[j] - loc) / .22)
            if a > 0:
                c, inv = L[j]; full = cv2.add(cv2.multiply(fr, inv, scale=1 / 255), c); fr = full if a >= 1 else cv2.addWeighted(full, a, fr, 1 - a, 0)
        if f == 20: cv2.imwrite(f"{OUT}{rid}-cover.jpg", fr, [1, 90])
        p.stdin.write(fr.tobytes())
    p.stdin.close(); assert p.wait() == 0; print(rid, round(total, 1))
