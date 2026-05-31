import os
import re

files = [
    "src/pages/TeacherProfileSetup/components/StepOneBasicInfo.tsx",
    "src/pages/TeacherProfileSetup/components/StepTwoProfileInfo.tsx",
    "src/pages/TeacherProfileSetup/components/ApplicationSubmitted.tsx",
    "src/pages/TeacherProfileSetup/components/AccountApproved.tsx"
]

for file in files:
    path = file
    if not os.path.exists(path):
        continue
    with open(path, 'r') as f:
        content = f.read()
    
    # Find all <button tags and add cursor-pointer to their className if it exists
    def replacer(match):
        prefix = match.group(1)
        classes = match.group(2)
        suffix = match.group(3)
        if 'cursor-pointer' not in classes:
            classes = classes.strip() + ' cursor-pointer'
        return f'{prefix}{classes}{suffix}'

    new_content = re.sub(r'(<button[^>]*?className=")([^"]*)(")', replacer, content)
    
    with open(path, 'w') as f:
        f.write(new_content)

print("Done")
