import os
import re
import urllib.request
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

base_url = 'https://beach.invitation-media.in'

with open('scraped_assets/index.js', 'r', encoding='utf-8', errors='ignore') as f:
    js_text = f.read()

with open('scraped_assets/index.css', 'r', encoding='utf-8', errors='ignore') as f:
    css_text = f.read()

# Look for asset patterns
asset_pattern = re.compile(r'[/a-zA-Z0-9_\-\.]+\.(?:png|jpg|jpeg|webp|svg|gif|mp3|wav|ogg|woff|woff2|ttf|mp4)')

matches = set(asset_pattern.findall(js_text) + asset_pattern.findall(css_text))

print(f'Total regex matches: {len(matches)}')

# Filter out unlikely strings
clean_assets = set()
for m in matches:
    if m.endswith(('.png', '.jpg', '.jpeg', '.webp', '.svg', '.mp3', '.woff2', '.woff')):
        # clean any leading quotes or garbage
        cleaned = re.sub(r'^[^\w/]+', '', m)
        if len(cleaned) > 4:
            clean_assets.add(cleaned)

print('Filtered clean assets:')
for a in sorted(clean_assets):
    print(' ', a)

os.makedirs('downloaded_assets', exist_ok=True)
downloaded = []
for rel in sorted(clean_assets):
    if rel.startswith('http'):
        url = rel
        fname = os.path.basename(rel.split('?')[0])
    elif rel.startswith('/'):
        url = base_url + rel
        fname = rel.lstrip('/')
    else:
        url = base_url + '/' + rel
        fname = rel
    
    target = os.path.join('downloaded_assets', fname)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        with urllib.request.urlopen(req, context=ctx) as r:
            data = r.read()
            with open(target, 'wb') as out_f:
                out_f.write(data)
            print(f'SUCCESS ({len(data)}B): {url} -> {target}')
            downloaded.append((url, target, len(data)))
    except Exception as e:
        # print(f'FAIL {url}: {e}')
        pass

print(f'\nTotal downloaded: {len(downloaded)}')
