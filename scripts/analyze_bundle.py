import re
import json

with open('scraped_assets/index.js', 'r', encoding='utf-8', errors='ignore') as f:
    js_text = f.read()

with open('scraped_assets/index.css', 'r', encoding='utf-8', errors='ignore') as f:
    css_text = f.read()

print("JS size:", len(js_text))
print("CSS size:", len(css_text))

# Search for fonts in CSS
fonts = re.findall(r'@import\s+url\([\'\"]?([^\'\"\)]+)[\'\"]?\)', css_text)
font_faces = re.findall(r'@font-face\s*\{([^}]+)\}', css_text)
font_families = re.findall(r'font-family:\s*([^;]+);', css_text)

print("\n--- FONT IMPORTS ---")
for fi in set(fonts):
    print("Font import:", fi)

print("\n--- FONT FAMILIES IN CSS ---")
for ff in set(font_families):
    print("Font family:", ff.strip())

# Search for color variables in CSS
root_vars = re.findall(r'--([a-zA-Z0-9_\-]+)\s*:\s*([^;]+);', css_text)
print("\n--- CSS VARIABLES ---")
for var_name, var_val in root_vars:
    print(f"--{var_name}: {var_val.strip()}")

# Let's search for interesting text snippets in JS
# Event names, venues, dates, couple names, etc.
keywords = ['Shruti', 'Karan', 'Haldi', 'Mehndi', 'Sangeet', 'Wedding', 'Reception', 'Cocktail', 'Save the Date', 'countdown', 'RSVP', 'venue', 'maps', 'location', 'timeline', 'gallery', 'love story']

print("\n--- TEXT SNIPPETS IN JS ---")
for kw in keywords:
    pos = 0
    found = 0
    while True:
        idx = js_text.lower().find(kw.lower(), pos)
        if idx == -1 or found > 3:
            break
        start = max(0, idx - 100)
        end = min(len(js_text), idx + 200)
        print(f"[{kw}] ...{js_text[start:end]}...")
        pos = idx + len(kw) + 20
        found += 1

# Check if there are any other image paths or URLs in JS
urls = re.findall(r'https?://[^\s"\'`<>]+', js_text)
print("\n--- EXTERNAL URLS IN JS ---")
for u in set(urls):
    if not u.endswith(('.js', '.css')) and 'w3.org' not in u:
        print("URL:", u)
