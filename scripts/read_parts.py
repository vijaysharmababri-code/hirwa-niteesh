with open('scraped_assets/wedding_app.js', 'r', encoding='utf-8', errors='ignore') as f:
    lines = f.readlines()

def show_range(start, end, max_lines=40):
    for i in range(start, min(end, start + max_lines)):
        print(f"{i+1}: {lines[i].rstrip()}")

print("--- PART 1 (lines 1 to 100) ---")
show_range(0, 100)
