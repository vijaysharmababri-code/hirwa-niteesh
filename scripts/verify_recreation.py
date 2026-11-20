import subprocess
import os
import time

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
out_dir = r"f:\Clients Projects\Nov\chanda Jain\screenshots_recreated"
os.makedirs(out_dir, exist_ok=True)

targets = [
    ("recreated_opening_desktop.png", 1440, 900),
    ("recreated_opening_mobile.png", 390, 844),
    ("recreated_opening_tablet.png", 768, 1024),
]

for fname, w, h in targets:
    out_file = os.path.join(out_dir, fname)
    cmd = [
        chrome_path,
        "--headless=new",
        f"--screenshot={out_file}",
        f"--window-size={w},{h}",
        "--virtual-time-budget=4000",
        "--hide-scrollbars",
        "http://localhost:4173/"
    ]
    print(f"Capturing {fname}...")
    subprocess.run(cmd, check=True)
    if os.path.exists(out_file):
        print(f"Captured {fname}: {os.path.getsize(out_file)} bytes")
