import os
import glob
import re

files = glob.glob(r"c:\Users\LIGHT\.gemini\antigravity\scratch\check-it\frontend\src\pages\*.jsx")

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove the footer logo image
    content = re.sub(
        r'\s*<img src="/logo\.png" alt="Check It Logo" className="h-8" />\s*',
        r'\n          ',
        content
    )
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("Done removing footer logo.")
