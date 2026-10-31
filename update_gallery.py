import re

# Read the gallery.html file
with open('e:\\\\laragon\\\\www\\\\afartgit\\\\gallery.html', 'r', encoding='utf-8') as f:
    content = f.read()

# The old image array end - find and replace the ImageObject entries
old_pattern = '''{ \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/ganpati-pencil-sketch.jpg\", \"name\": \"Ganpati Sketch\", \"width\": 520, \"height\": 1156 }, { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/Ma%20Durga.jpg\", \"name\": \"Ma Durga Sketch\", \"width\": 867, \"height\": 1156 }, { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/Sir%20Mokshagundam%20Visvesvaraya.jpeg\", \"name\": \"Sir Mokshagundam Visvesvaraya Sketch\", \"width\": 867, \"height\": 1156 }\n      \]'''

new_pattern = '''{ \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/ganpati-pencil-sketch.jpg\", \"name\": \"Ganpati Sketch\", \"width\": 520, \"height\": 1156 }, { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/Ma%20Durga.jpg\", \"name\": \"Ma Durga Sketch\", \"width\": 867, \"height\": 1156 }, { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/Sir%20Mokshagundam%20Visvesvaraya.jpeg\", \"name\": \"Sir Mokshagundam Visvesvaraya Sketch\", \"width\": 867, \"height\": 1156 },
        { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/elephant-sketch.jpg\", \"name\": \"Elephant Sketch\", \"width\": 867, \"height\": 1156 },
        { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/lion-sketch.jpg\", \"name\": \"Lion Sketch\", \"width\": 867, \"height\": 1156 },
        { \"@type\": \"ImageObject\", \"url\": \"https://avinash29asf.github.io/AFArt/night-view-sketch.jpg\", \"name\": \"Night View Sketch\", \"width\": 867, \"height\": 1156 }
      \]'''

if old_pattern in content:
    content = content.replace(old_pattern, new_pattern)
    with open('e:\\\\laragon\\\\www\\\\afartgit\\\\gallery.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print('Gallery HTML updated successfully')
else:
    print('Pattern not found - checking what\\'s there...')
    # Try to find the image section
    import re
    match = re.search(r'\"image\": \[(.*?)\]', content, re.DOTALL)
    if match:
        print('Found image section, length:', len(match.group(1)))