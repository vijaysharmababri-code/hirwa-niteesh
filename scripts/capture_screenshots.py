import subprocess
import os
import time

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
out_dir = r"f:\Clients Projects\Nov\chanda Jain\screenshots"
os.makedirs(out_dir, exist_ok=True)

targets = [
    ("desktop_cover.png", 1440, 900),
    ("desktop_full.png", 1440, 3500),
    ("mobile_cover.png", 390, 844),
    ("mobile_full.png", 390, 3500),
    ("tablet_full.png", 768, 2000),
]

for fname, w, h in targets:
    out_file = os.path.join(out_dir, fname)
    cmd = [
        chrome_path,
        "--headless=new",
        f"--screenshot={out_file}",
        f"--window-size={w},{h}",
        "--virtual-time-budget=8000",
        "--hide-scrollbars",
        "https://beach.invitation-media.in/"
    ]
    print(f"Capturing {fname}...")
    subprocess.run(cmd, check=True)
    if os.path.exists(out_file):
        print(f"Captured {fname}: {os.path.getsize(out_file)} bytes")
    else:
        print(f"Failed to capture {fname}")
