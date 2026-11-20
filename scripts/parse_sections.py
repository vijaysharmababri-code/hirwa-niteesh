import re

with open('scraped_assets/wedding_app.js', 'r', encoding='utf-8') as f:
    code = f.read()

# Let's search for top-level component / variable definitions
# In JSX transpiled by Vite/esbuild/swc:
# Components often look like: const X = ({ ... }) => v.jsx(...) or function X(...) { ... }
# Or const X = ...
lines = code.split('\n')
blocks = []
current_name = None
current_start = 0

for i, l in enumerate(lines):
    # Match patterns like: const aS = ... or function bS ...
    m = re.match(r'^(?:const|var|let|function)\s+([a-zA-Z0-9_$]+)', l)
    if m:
        name = m.group(1)
        print(f"Line {i+1:4d}: {l[:100]}")
