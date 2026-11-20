with open('scraped_assets/app_code_beautified.js', 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

# Let's find all function or const definitions
import re
comps = re.findall(r'(?:function\s+([A-Za-z0-9_]+)|const\s+([A-Za-z0-9_]+)\s*=\s*(?:\([^)]*\)|[A-Za-z0-9_]+)?\s*=>)', text)
names = [c[0] or c[1] for c in comps]
print("Component/function candidates:", names)

# Let's find all JSX blocks or returns
# Let's dump the full file into chunks or print with line numbers
lines = text.split('\n')
for i, l in enumerate(lines[:100]):
    print(f"{i+1:4d}: {l}")
