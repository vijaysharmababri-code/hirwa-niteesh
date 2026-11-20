import re

with open('scraped_assets/index.css', 'r', encoding='utf-8', errors='ignore') as f:
    css = f.read()

keyframes = re.findall(r'@keyframes\s+([a-zA-Z0-9_\-]+)\s*\{([^}]+(?:\{[^}]+\}[^}]+)*)\}', css)
print(f"Found {len(keyframes)} keyframes in CSS:")
for name, body in keyframes:
    print(f"\n@keyframes {name}:")
    print(body.strip()[:300])

# Also check for custom utility classes
custom_classes = re.findall(r'\.(bg-beach-[a-zA-Z0-9_\-]+|gradient-[a-zA-Z0-9_\-]+|shadow-[a-zA-Z0-9_\-]+|animate-[a-zA-Z0-9_\-]+|font-[a-zA-Z0-9_\-]+)', css)
print("\nCustom utility classes in CSS:", set(custom_classes))
