import os
import glob
import re

base_dir = "G:\\ZKTeco\\Dashboard"

# Update all HTML files
html_files = glob.glob(os.path.join(base_dir, "*.html"))
for f_path in html_files:
    with open(f_path, "r", encoding="utf-8") as f:
        html_content = f.read()
    
    # Avoid duplicate replacement
    if '<th>Photo</th>' not in html_content:
        html_content = html_content.replace('<th>Badge ID</th>', '<th>Photo</th>\n                              <th>Badge ID</th>')
        
        with open(f_path, "w", encoding="utf-8") as f:
            f.write(html_content)

# Update all JS files that generate tables
js_files = ["app.js", "dept_app.js"]
for js_name in js_files:
    js_path = os.path.join(base_dir, js_name)
    if not os.path.exists(js_path):
        continue
    
    with open(js_path, "r", encoding="utf-8") as f:
        js_content = f.read()

    # If already modified, skip
    if '<img src=' not in js_content:
        # Regex to find table row generation and insert image column before Badge ID
        # Looking for something like:
        # <td>${index + 1}</td>
        # <td><strong>#${emp.Badge}</strong></td>
        
        pattern = r'(<td>\$\{(?:[a-zA-Z0-9_\s\+\-]+)\}<\/td>\s*)(<td><strong(?:[^>]*)>\#\$\{emp\.Badge\}<\/strong><\/td>)'
        
        # The replacement creates a new td with an img tag
        img_td = r'\1<td><img src="../photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=\\\'http://www.w3.org/2000/svg\\\' viewBox=\\\'0 0 24 24\\\' fill=\\\'%23ccc\\\'%3E%3Cpath d=\\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\\'/%3E%3C/svg%3E\';" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>\n                \2'
        
        new_content = re.sub(pattern, img_td, js_content)
        
        with open(js_path, "w", encoding="utf-8") as f:
            f.write(new_content)

print("All HTML and JS updated.")
