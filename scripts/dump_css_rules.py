import re

with open('scraped_assets/index.css', 'r', encoding='utf-8', errors='ignore') as f:
    css = f.read()

# Let's search for keyframes details
for kf in ['float-petal', 'logo-slow-zoom', 'logo-reveal', 'hero-video-zoom', 'hero-sunlight', 'hero-water-ripple', 'drift', 'shimmer', 'fade-up', 'bg-beach-vertical', 'gradient-gold']:
    idx = 0
    while True:
        pos = css.find(kf, idx)
        if pos == -1:
            break
        start = max(0, pos - 150)
        end = min(len(css), pos + 300)
        print(f"=== {kf} ===\n{css[start:end]}\n")
        idx = pos + len(kf) + 50
        if idx > len(css) or css.count(kf) > 5:
            break
