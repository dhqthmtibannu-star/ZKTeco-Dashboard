import os
import glob

base_dir = "G:\\ZKTeco\\Dashboard"

# Update all JS files that generate tables
js_files = ["app.js", "dept_app.js"]
for js_name in js_files:
    js_path = os.path.join(base_dir, js_name)
    if not os.path.exists(js_path):
        continue
    
    with open(js_path, "r", encoding="utf-8") as f:
        js_content = f.read()

    # Replace width:40px; height:40px; with width:65px; height:65px;
    new_content = js_content.replace('width:40px; height:40px;', 'width:65px; height:65px;')
    
    with open(js_path, "w", encoding="utf-8") as f:
        f.write(new_content)

print("JS image sizes updated.")
