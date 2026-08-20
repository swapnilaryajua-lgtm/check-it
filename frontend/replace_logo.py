import os
import glob
import re

files = glob.glob(r"c:\Users\LIGHT\.gemini\antigravity\scratch\check-it\frontend\src\pages\*.jsx")

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace Nav Link completely
    content = re.sub(
        r'<Link to="/" className="text-2xl font-headline-md font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">\s*Check It\s*</Link>',
        r'<Link to="/" className="flex items-center"><img src="/logo.png" alt="Check It" className="h-10" /></Link>',
        content
    )
    
    # There is also one in DashboardPage.jsx without gradients
    content = re.sub(
        r'<Link to="/" className="text-2xl font-headline-md font-bold text-white">\s*Check It\s*</Link>',
        r'<Link to="/" className="flex items-center"><img src="/logo.png" alt="Check It" className="h-10" /></Link>',
        content
    )

    # Replace Footer Logo
    content = re.sub(
        r'<div className="font-headline-sm text-xl font-bold">Check It</div>',
        r'<img src="/logo.png" alt="Check It Logo" className="h-8" />',
        content
    )

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("Done replacing logos.")
