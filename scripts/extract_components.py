import re
import os

with open('scraped_assets/index.js', 'r', encoding='utf-8', errors='ignore') as f:
    js_text = f.read()

# Let's find where the application components start.
# In Vite builds, React/vendor libs are first, then user code is at the end!
# Let's search for "Shruti" or "Veerdency"
idx = js_text.find("Veerdency")
print("Veerdency index in JS:", idx)

# Let's dump the code around Veerdency and from the start of user components to the end
user_code_start = js_text.rfind("function ", 0, idx - 10000)
if user_code_start == -1:
    user_code_start = max(0, idx - 15000)

print(f"Dumping from {user_code_start} to end of file...")

user_code = js_text[user_code_start:]

with open('scraped_assets/user_code.js', 'w', encoding='utf-8') as f:
    f.write(user_code)

print(f"Wrote {len(user_code)} bytes to scraped_assets/user_code.js")
