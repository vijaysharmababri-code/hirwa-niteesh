with open('scraped_assets/wedding_app.js', 'r', encoding='utf-8', errors='ignore') as f:
    lines = f.readlines()

# Let's inspect in chunks:
# chunk 1: lines 1-380
# chunk 2: lines 1175-1500
# chunk 3: lines 1500-2000
# chunk 4: lines 2000-2621

def save_chunk(start, end, filename):
    with open(filename, 'w', encoding='utf-8') as f:
        f.writelines(lines[start:end])
    print(f"Saved {filename} (lines {start+1} to {end})")

save_chunk(8, 380, 'scraped_assets/section_pigeon_and_hero.js')
save_chunk(1175, 1500, 'scraped_assets/section_events_and_rsvp.js')
save_chunk(1500, 2000, 'scraped_assets/section_rsvp_and_data.js')
save_chunk(2000, 2621, 'scraped_assets/section_page_and_footer.js')
