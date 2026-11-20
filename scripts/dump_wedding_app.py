with open('scraped_assets/app_code_beautified.js', 'r', encoding='utf-8', errors='ignore') as f:
    lines = f.readlines()

wedding_code = "".join(lines[195:])
with open('scraped_assets/wedding_app.js', 'w', encoding='utf-8') as f:
    f.write(wedding_code)

print(f"Saved {len(wedding_code)} chars ({len(lines[195:])} lines) to scraped_assets/wedding_app.js")
