# Prints the ffmpeg crop for the phone version: a tall window (624 of 1920 wide) that slides to follow the subject.
# Each pair is (second, where the middle of the window sits, 0 to 1). Run: python3 phone-crop.py
keys = [(0, .66), (2.6, .66), (4.0, .28), (5.4, .30), (7.2, .50), (8.2, .50), (9.4, .42), (11.2, .46), (12.0, .52),
        (13.4, .55), (14.7, .50), (15.6, .50), (16.8, .56), (19.0, .56), (19.8, .66), (21.7, .66), (22.1, .58),
        (24.6, .58), (25.6, .50), (26.0, .56), (26.5, .74), (27.1, .74), (28.2, .58), (29.5, .54), (30.3, .66), (99, .66)]
e = str(keys[-1][1])
for (t0, a), (t1, b) in reversed(list(zip(keys, keys[1:]))):
    u = f"((t-{t0})/{t1 - t0:.4f})"
    e = f"if(lt(t,{t1}),{a}+({b - a:.4f})*{u}*{u}*(3-2*{u}),{e})"
print(f"crop=624:1080:'1920*({e})-312':0")
