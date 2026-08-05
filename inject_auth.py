import os
import glob

base_dir = "G:\\ZKTeco\\Dashboard"

html_files = glob.glob(os.path.join(base_dir, "*.html"))
for f_path in html_files:
    if os.path.basename(f_path) == "login.html":
        continue

    with open(f_path, "r", encoding="utf-8") as f:
        html_content = f.read()

    # Prevent duplicate injection
    if 'sessionStorage.getItem("auth_token")' not in html_content:
        auth_script = """
    <script>
        if (sessionStorage.getItem("auth_token") !== "authenticated") {
            window.location.href = "login.html";
        }
    </script>
"""
        # Inject right after <head> or at the beginning of the file if no <head> exists
        if '<head>' in html_content:
            html_content = html_content.replace('<head>', '<head>' + auth_script)
        else:
            html_content = auth_script + html_content
            
        with open(f_path, "w", encoding="utf-8") as f:
            f.write(html_content)

print("Authentication check added to dashboards.")
