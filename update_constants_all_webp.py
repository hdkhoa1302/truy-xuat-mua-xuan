import os
import re

# Configuration
PROJECT_ROOT = os.getcwd()
ACTIVITY_IMG_DIR = os.path.join(PROJECT_ROOT, 'public', 'activity-img')
CONSTANTS_FILE = os.path.join(PROJECT_ROOT, 'constants.ts')

# Tet wishes for generating descriptions
TET_TITLES = [
    "Mã Đáo Thành Công", "An Khang Thịnh Vượng", "Vạn Sự Như Ý", 
    "Tấn Tài Tấn Lộc", "Cung Chúc Tân Xuân", "Phát Tài Phát Lộc", 
    "Sức Khỏe Dồi Dào", "Gia Đình Hạnh Phúc", "Sự Nghiệp Thăng Tiến",
    "Khai Xuân Đón Lộc", "Nông Nghiệp Số", "Công Nghệ Cao",
    "Mùa Xuân Hy Vọng", "Vươn Tầm Thế Giới", "Hạnh Phúc Bình An",
    "Xuân Gieo Lộc Biếc", "Tết Đón Vận May", "Phúc Lộc Thọ Toàn",
    "Gia Đạo Bình An", "Sức Sống Mới", "Tương Lai Rạng Rỡ",
    "Đoàn Viên Sum Họp", "Thành Công Mỹ Mãn", "Như Ý Cát Tường",
    "Phú Quý Vinh Hoa", "Đại Cát Đại Lợi", "Bách Niên Giai Lão",
    "Tình Duyên Phơi Phới", "Tiền Vô Như Nước", "Sự Nghiệp Vững Bền"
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
    "Một năm mới bình an, hạnh phúc và may mắn.",
    "Mùa xuân mang đến những chồi non lộc biếc.",
    "Năm mới đón nhận nhiều vận may và cơ hội mới.",
    "Phúc Lộc Thọ vẹn toàn, cuộc sống viên mãn.",
    "Gia đạo bình an, mọi người hòa thuận vui vẻ.",
    "Tràn đầy sức sống mới cho những dự định tương lai.",
    "Tương lai rạng rỡ, hứa hẹn nhiều thành công.",
    "Tết là dịp để gia đình đoàn viên, sum họp.",
    "Mọi việc đều thành công mỹ mãn, như ý muốn.",
    "Vạn sự như ý, cát tường, may mắn.",
    "Cuộc sống giàu sang, phú quý, vinh hoa.",
    "Gặp nhiều may mắn, đại cát đại lợi.",
    "Sống lâu trăm tuổi, bách niên giai lão.",
    "Tình duyên phơi phới, hạnh phúc lứa đôi.",
    "Tiền vào như nước, kinh tế vững vàng.",
    "Sự nghiệp phát triển vững bền, ngày càng thăng tiến."
]

def update_constants_all_webp():
    print(f"Scanning {ACTIVITY_IMG_DIR} for ALL WebP files...")
    
    # 1. Find all WebP files
    all_files = os.listdir(ACTIVITY_IMG_DIR)
    webp_files = [f for f in all_files if f.lower().endswith('.webp')]
    webp_files.sort()
    
    print(f"Found {len(webp_files)} WebP images.")

    # 2. Update constants.ts
    print(f"Updating {CONSTANTS_FILE}...")
    
    with open(CONSTANTS_FILE, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Construct the new array content
    new_slides_content = "\n"
    
    for i, filename in enumerate(webp_files):
        title = TET_TITLES[i % len(TET_TITLES)]
        desc = TET_DESCRIPTIONS[i % len(TET_DESCRIPTIONS)]
        
        # Escape double quotes if any (unlikely in filenames, but good practice)
        safe_filename = filename.replace('"', '\\"')
        
        slide_entry = f"""  {{
    id: {i + 1},
    url: "/activity-img/{safe_filename}",
    title: "{title}",
    description: "{desc}"
  }}"""
        if i < len(webp_files) - 1:
            slide_entry += ","
        
        new_slides_content += slide_entry + "\n"
    
    new_slides_content += "];"
    
    # Replace the old array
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
    update_constants_all_webp()
