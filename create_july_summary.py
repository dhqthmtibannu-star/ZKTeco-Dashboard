import os

def replace_in_file(src, dst, replacements):
    with open(src, "r", encoding="utf-8") as f:
        content = f.read()
    
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    with open(dst, "w", encoding="utf-8") as f:
        f.write(content)

base_dir = "G:\\ZKTeco\\Dashboard"

# Generate ps1
replace_in_file(
    os.path.join(base_dir, "generate_data_june.ps1"),
    os.path.join(base_dir, "generate_data_july.ps1"),
    {
        "#6/1/2026#": "#7/1/2026#",
        "#6/16/2026#": "#8/1/2026#",
        "expectedDays = 11": "expectedDays = 23",
        "data_june.js": "data_july.js",
        "for the month of June (1st to 15th)": "for the month of July",
        "June": "July"
    }
)

# Generate html
replace_in_file(
    os.path.join(base_dir, "Employees Attandance summary June.html"),
    os.path.join(base_dir, "Employees Attandance summary July.html"),
    {
        "data_june.js": "data_july.js",
        "for the month of June (1st to 15th)": "for the month of July",
        "Total working days: 11": "Total working days: 23",
        "June 1-15": "July"
    }
)

print("Summary files created.")
