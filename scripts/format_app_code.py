import jsbeautifier

with open('scraped_assets/index.js', 'r', encoding='utf-8') as f:
    js = f.read()

app_code = js[305000:]
try:
    opts = jsbeautifier.default_options()
    opts.indent_size = 2
    formatted = jsbeautifier.beautify(app_code, opts)
except Exception:
    # simple formatting
    formatted = app_code.replace(';', ';\n').replace('{', '{\n').replace('}', '\n}')

with open('scraped_assets/app_code_beautified.js', 'w', encoding='utf-8') as f:
    f.write(formatted)

print(f"Extracted {len(app_code)} bytes, saved formatted to scraped_assets/app_code_beautified.js")
