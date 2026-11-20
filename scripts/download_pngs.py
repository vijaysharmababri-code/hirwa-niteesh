import urllib.request
import ssl
import os
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

base_url = 'https://beach.invitation-media.in'

with open('scraped_assets/index.js', 'r', encoding='utf-8', errors='ignore') as f:
    js = f.read()

# Case-insensitive search for assets
matches = set(re.findall(r'[/a-zA-Z0-9_\-\.]+\.(?:png|jpg|jpeg|webp|svg|gif|mp3|wav|ogg|ico)', js, re.IGNORECASE))
print("Found case-insensitive assets:", matches)

for m in sorted(matches):
    if m.startswith('http'):
        url = m
        fname = os.path.basename(m)
    elif m.startswith('/'):
        url = base_url + m
        fname = m.lstrip('/')
    else:
        url = base_url + '/' + m
        fname = m

    target = os.path.join('downloaded_assets', fname)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, context=ctx) as r:
            data = r.read()
            with open(target, 'wb') as out_f:
                out_f.write(data)
            print(f"SUCCESS ({len(data)} bytes): {url} -> {target}")
    except Exception as e:
        print(f"FAIL {url}: {e}")
