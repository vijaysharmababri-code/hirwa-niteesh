import subprocess
import os
from PIL import Image

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
out_dir = r"f:\Clients Projects\Nov\chanda Jain\screenshots_recreated"
os.makedirs(out_dir, exist_ok=True)

full_path = os.path.join(out_dir, "recreated_desktop_full_rendered.png")
cmd = [
    chrome_path,
    "--headless=new",
    f"--screenshot={full_path}",
    "--window-size=1440,6600",
    "--virtual-time-budget=6000",
    "--hide-scrollbars",
    "http://localhost:4173/?opened=true"
]
subprocess.run(cmd, check=True)

im = Image.open(full_path)
width, height = im.size
print(f"Captured full image: {width} x {height}")

# Define section crops
crops = [
    ("01_hero.png", 0, 950),
    ("02_countdown_scratch.png", 950, 1450),
    ("03_events_schedule.png", 1450, 3400),
    ("04_family_elders.png", 3400, 4200),
    ("05_venue_map.png", 4200, 5050),
    ("06_rsvp_form.png", 5050, 5950),
    ("07_footer.png", 5950, height),
]

for name, y1, y2 in crops:
    if y1 < height:
        c = im.crop((0, y1, width, min(height, y2)))
        slice_path = os.path.join(out_dir, name)
        c.save(slice_path)
        print(f"Saved slice {name} ({c.size[0]}x{c.size[1]})")
