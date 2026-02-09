import os
import glob
from PIL import Image

# Configuration
PROJECT_ROOT = os.getcwd()
ACTIVITY_IMG_DIR = os.path.join(PROJECT_ROOT, 'public', 'activity-img')
CONSTANTS_FILE = os.path.join(PROJECT_ROOT, 'constants.ts')

EXTENSIONS_TO_CONVERT = {'.png', '.jpg', '.jpeg', '.PNG', '.JPG', '.JPEG'}

# Tet wishes for generating descriptions
TET_TITLES = [
    "Mã Đáo Thành Công", "An Khang Thịnh Vượng", "Vạn Sự Như Ý", 
    "Tấn Tài Tấn Lộc", "Cung Chúc Tân Xuân", "Phát Tài Phát Lộc", 
    "Sức Khỏe Dồi Dào", "Gia Đình Hạnh Phúc", "Sự Nghiệp Thăng Tiến",
    "Khai Xuân Đón Lộc", "Nông Nghiệp Số", "Công Nghệ Cao",
    "Mùa Xuân Hy Vọng", "Vươn Tầm Thế Giới", "Hạnh Phúc Bình An"
]
TET_DESCRIPTIONS = [
    "Chúc năm mới mọi việc suôn sẻ, thành công rực rỡ.",
    "Sức khỏe dồi dào, an khang, thịnh vượng.",
    "Cầu được ước thấy, mọi điều như mong đợi.",
    "Tiền tài vào như nước, lộc đến đầy nhà.",
    "Chào đón mùa xuân mới với nhiều niềm vui.",
    "Kinh doanh phát đạt, tài lộc hanh thông.",
    "Chúc ông bà, cha mẹ sống lâu trăm tuổi.",
    "Gia đình ấm êm, hòa thuận, yêu thương.",
    "Công danh rộng mở, thăng quan tiến chức.",
    "Khởi đầu năm mới với nhiều may mắn và tài lộc.",
    "Ứng dụng công nghệ cao vào sản xuất nông nghiệp.",
    "Đột phá công nghệ, nâng tầm giá trị nông sản.",
    "Gieo mầm hy vọng cho một năm mùa màng bội thu.",
    "Đưa nông sản Việt Nam vươn xa trên trường quốc tế.",
    "Một năm mới bình an, hạnh phúc và may mắn."
]

def sync_images():
    print(f"Scanning {ACTIVITY_IMG_DIR}...")
    
    # 1. Convert new images and identify valid sources
    source_files = []
    all_files = os.listdir(ACTIVITY_IMG_DIR)
    
    for file in all_files:
        name, ext = os.path.splitext(file)
        if ext in EXTENSIONS_TO_CONVERT:
            source_files.append(name)
            
            # Convert if webp doesn't exist or is older? 
            # For simplicity, always ensure webp exists.
            original_path = os.path.join(ACTIVITY_IMG_DIR, file)
            webp_path = os.path.join(ACTIVITY_IMG_DIR, name + ".webp")
            
            if not os.path.exists(webp_path):
                try:
                    with Image.open(original_path) as img:
                        # Handle rotation for phone photos (EXIF)
                        from PIL import ImageOps
                        img = ImageOps.exif_transpose(img)
                        img.save(webp_path, "WEBP")
                    print(f"Converted: {file} -> {name}.webp")
                except Exception as e:
                    print(f"Error converting {file}: {e}")

    # 2. Cleanup orphaned WebP files
    # Only keep WebP files that have a corresponding source file in the `source_files` list
    # OR if they were manually placed there?
    # Given the user instruction, we assume "current images" means "images with sources".
    
    valid_webps = []
    
    # scan for all webps now
    all_files_now = os.listdir(ACTIVITY_IMG_DIR)
    for file in all_files_now:
        name, ext = os.path.splitext(file)
        if ext == '.webp':
            if name in source_files:
                valid_webps.append(file)
            else:
                # Orphaned
                print(f"Removing orphaned file: {file}")
                os.remove(os.path.join(ACTIVITY_IMG_DIR, file))

    valid_webps.sort() # Ensure consistent order
    return valid_webps

def update_constants(valid_webps):
    print(f"Updating {CONSTANTS_FILE} with {len(valid_webps)} images...")
    
    # Read the file to find where SLIDES starts
    with open(CONSTANTS_FILE, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We will reconstruct the SLIDES array
    # Find the start of SLIDES
    import re
    
    # Match everything before "export const SLIDES"
    pre_match = re.search(r'(.*export const SLIDES: SlideImage\[\] = \[)(.*)', content, re.DOTALL)
    if not pre_match:
        print("Could not find SLIDES definition in constants.ts")
        return

    prefix = pre_match.group(1)
    
    # Construct the new array content
    new_slides_content = "\n"
    
    for i, filename in enumerate(valid_webps):
        title = TET_TITLES[i % len(TET_TITLES)]
        desc = TET_DESCRIPTIONS[i % len(TET_DESCRIPTIONS)]
        
        slide_entry = f"""  {{
    id: {i + 1},
    url: "/activity-img/{filename}",
    title: "{title}",
    description: "{desc}"
  }}"""
        if i < len(valid_webps) - 1:
            slide_entry += ","
        
        new_slides_content += slide_entry + "\n"
    
    new_slides_content += "];"
    
    # Replace the old array
    # We assuming the file ends with the SLIDES array or we can regex replace the array
    # Regex to capture the array block: `export const SLIDES: SlideImage[] = \[.*?\];` with DOTALL
    
    new_content = re.sub(
        r'export const SLIDES: SlideImage\[\] = \[.*?\];',
        f'export const SLIDES: SlideImage[] = [{new_slides_content}',
        content,
        flags=re.DOTALL
    )
    
    with open(CONSTANTS_FILE, 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("constants.ts updated.")

if __name__ == "__main__":
    valid_webps = sync_images()
    update_constants(valid_webps)
