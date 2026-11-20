import subprocess
import os

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
out_dir = r"f:\Clients Projects\Nov\chanda Jain\screenshots_recreated"
os.makedirs(out_dir, exist_ok=True)

targets = [
    ("recreated_desktop_full.png", 1440, 5200, "http://localhost:4173/?opened=true"),
    ("recreated_mobile_full.png", 390, 5600, "http://localhost:4173/?opened=true"),
    ("recreated_tablet_full.png", 768, 4800, "http://localhost:4173/?opened=true"),
    ("recreated_hero_desktop.png", 1440, 950, "http://localhost:4173/?opened=true"),
    ("recreated_hero_mobile.png", 390, 844, "http://localhost:4173/?opened=true"),
]

for fname, w, h, url in targets:
    out_file = os.path.join(out_dir, fname)
    cmd = [
        chrome_path,
        "--headless=new",
        f"--screenshot={out_file}",
        f"--window-size={w},{h}",
        "--virtual-time-budget=5000",
        "--hide-scrollbars",
        url
    ]
    print(f"Capturing {fname}...")
    subprocess.run(cmd, check=True)
    if os.path.exists(out_file):
        print(f"Captured {fname}: {os.path.getsize(out_file)} bytes")
