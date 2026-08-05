import os
import re

base_dir = "G:\\ZKTeco\\Dashboard"
html_file = os.path.join(base_dir, "Employees Attandance summary July.html")
js_file = os.path.join(base_dir, "app.js")

# Modify HTML
with open(html_file, "r", encoding="utf-8") as f:
    html_content = f.read()

html_content = html_content.replace('<th>Badge ID</th>', '<th>Photo</th>\n                              <th>Badge ID</th>')

with open(html_file, "w", encoding="utf-8") as f:
    f.write(html_content)

# Modify JS
with open(js_file, "r", encoding="utf-8") as f:
    js_content = f.read()

# For perfectTr
pTr_old = """
            const pTr = document.createElement('tr');
            pTr.innerHTML = `
                <td>${perfectCount}</td>
                <td><strong>#${emp.Badge}</strong></td>
"""
pTr_new = """
            const pTr = document.createElement('tr');
            pTr.innerHTML = `
                <td>${perfectCount}</td>
                <td><img src="../photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'%23ccc\\'%3E%3Cpath d=\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\'/%3E%3C/svg%3E';" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>
                <td><strong>#${emp.Badge}</strong></td>
"""

# For above80Tr
aTr_old = """
            const aTr = document.createElement('tr');
            aTr.innerHTML = `
                <td>${above80Count}</td>
                <td><strong>#${emp.Badge}</strong></td>
"""
aTr_new = """
            const aTr = document.createElement('tr');
            aTr.innerHTML = `
                <td>${above80Count}</td>
                <td><img src="../photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'%23ccc\\'%3E%3Cpath d=\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\'/%3E%3C/svg%3E';" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>
                <td><strong>#${emp.Badge}</strong></td>
"""

# For main rosterTr
mTr_old = """
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>#${emp.Badge}</strong></td>
"""
mTr_new = """
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td><img src="../photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'%23ccc\\'%3E%3Cpath d=\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\'/%3E%3C/svg%3E';" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>
            <td><strong>#${emp.Badge}</strong></td>
"""

if "<td><strong>#${emp.Badge}</strong></td>" in js_content:
    js_content = js_content.replace(pTr_old, pTr_new)
    js_content = js_content.replace(aTr_old, aTr_new)
    js_content = js_content.replace(mTr_old, mTr_new)
    
    # Just in case the exact spacing differs
    js_content = re.sub(r'(<td>\$\{(index \+ 1|perfectCount|above80Count)\}<\/td>\s*)(<td><strong>\#\$\{emp\.Badge\}<\/strong><\/td>)', 
                        r'\1<td><img src="../photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=\\\'http://www.w3.org/2000/svg\\\' viewBox=\\\'0 0 24 24\\\' fill=\\\'%23ccc\\\'%3E%3Cpath d=\\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\\'/%3E%3C/svg%3E\';" style="width:40px; height:40px; border-radius:50%; object-fit:cover;"></td>\n            \3', js_content)


with open(js_file, "w", encoding="utf-8") as f:
    f.write(js_content)

print("HTML and JS updated with photos.")
