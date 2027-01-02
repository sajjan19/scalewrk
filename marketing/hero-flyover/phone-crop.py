# Prints the ffmpeg crop for the phone version: a tall window (624 of 1920 wide) that slides to follow the subject.
# Each pair is (second, where the middle of the window sits, 0 to 1). Run: python3 phone-crop.py
keys = [(0, .66), (2.6, .66), (4.0, .28), (5.4, .30), (7.2, .50), (8.2, .50), (9.4, .42), (11.2, .46), (12.0, .52),
        (13.4, .55), (14.7, .50), (15.6, .50), (16.8, .56), (19.0, .56), (19.8, .66), (21.2, .66), (22.0, .50),
        (23.6, .50), (24.4, .60), (26.4, .56), (27.2, .56), (28.6, .54), (29.4, .54), (30.1, .62), (33.8, .62), (34.5, .66), (99, .66)]
e = str(keys[-1][1])
for (t0, a), (t1, b) in reversed(list(zip(keys, keys[1:]))):
    u = f"((t-{t0})/{t1 - t0:.4f})"
    e = f"if(lt(t,{t1}),{a}+({b - a:.4f})*{u}*{u}*(3-2*{u}),{e})"
print(f"crop=624:1080:'1920*({e})-312':0")
