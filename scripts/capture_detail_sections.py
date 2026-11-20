import subprocess
import os

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
out_dir = r"f:\Clients Projects\Nov\chanda Jain\screenshots_recreated"
os.makedirs(out_dir, exist_ok=True)

# Using a script that scrolls to each section and takes screenshot
# Let's take screenshots with different viewport heights or full long scroll
targets = [
    ("recreated_events_grid.png", 1440, 2000),
    ("recreated_venue_rsvp.png", 1440, 2000),
]

# Let's capture desktop full page slices
cmd = [
    chrome_path,
    "--headless=new",
    f"--screenshot={os.path.join(out_dir, 'recreated_desktop_full_2.png')}",
    "--window-size=1440,6400",
    "--virtual-time-budget=6000",
    "--hide-scrollbars",
    "http://localhost:4173/?opened=true"
]
subprocess.run(cmd, check=True)
print("Captured full recreation!")
