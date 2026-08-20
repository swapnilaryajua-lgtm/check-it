import os
import re
import json
import glob

# Convert HTML to JSX
def html_to_jsx(html_str):
    # Basic replacements
    jsx = html_str.replace('class="', 'className="')
    jsx = jsx.replace('for="', 'htmlFor="')
    
    # Fix inline styles (e.g., style="font-variation-settings: 'FILL' 1;")
    def style_replacer(match):
        style_str = match.group(1)
        # Very basic conversion for the few styles in the HTML
        rules = style_str.split(';')
        jsx_style = []
        for rule in rules:
            if not rule.strip(): continue
            key, val = rule.split(':', 1)
            key = key.strip()
            # Convert kebab-case to camelCase
            parts = key.split('-')
            key = parts[0] + ''.join(x.title() for x in parts[1:])
            jsx_style.append(f"'{key}': '{val.strip()}'")
        return "style={{" + ", ".join(jsx_style) + "}}"
    jsx = re.sub(r'style="([^"]*)"', style_replacer, jsx)
    
    # Fix self-closing tags
    for tag in ['input', 'img', 'hr', 'br']:
        # This is a naive regex but works for the formatted HTML
        jsx = re.sub(rf'<{tag}([^>]*?)(?<!/)>', rf'<{tag}\1 />', jsx)
        
    return jsx

html_dir = r"C:\Users\LIGHT\.gemini\antigravity\brain\75bf8df0-7a01-4416-afe4-fcb41b347c80\scratch\stitch_screens"
out_dir = r"C:\Users\LIGHT\.gemini\antigravity\scratch\check-it\frontend\src\pages"

files = {
    '01_sign_in.html': 'LoginPage.jsx',
    '10_create_account.html': 'RegisterPage.jsx',
    '02_home.html': 'HomePage.jsx',
    '08_upload_analysis.html': 'UploadPage.jsx',
    '04_dashboard.html': 'DashboardPage.jsx',
    '07_analysis_results.html': 'ResultsPage.jsx',
    '09_how_it_works.html': 'HowItWorksPage.jsx',
}

for html_file, jsx_file in files.items():
    path = os.path.join(html_dir, html_file)
    if not os.path.exists(path):
        continue
        
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Extract body content inside <body ...> ... </body>
    body_match = re.search(r'<body[^>]*>(.*?)</body>', content, re.DOTALL)
    if not body_match:
        continue
        
    body_html = body_match.group(1).strip()
    
    # Remove script tags that might be in body
    body_html = re.sub(r'<script.*?</script>', '', body_html, flags=re.DOTALL)
    
    jsx = html_to_jsx(body_html)
    
    # Generate the basic React component
    comp_name = jsx_file.replace('.jsx', '')
    
    react_code = f"""import React from 'react';
import {{ Link, useNavigate }} from 'react-router-dom';

export default function {comp_name}() {{
  return (
    <>
      {jsx}
    </>
  );
}}
"""
    # Write to a temp directory to let me manually merge logic later
    out_path = os.path.join(out_dir, f"{comp_name}_UI.jsx")
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(react_code)
        
print("HTML converted to basic JSX UI components!")
