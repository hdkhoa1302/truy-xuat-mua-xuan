import os
from PIL import Image
import shutil

# Configuration
PROJECT_ROOT = os.getcwd()
PUBLIC_DIR = os.path.join(PROJECT_ROOT, 'public')
EXTENSIONS_TO_CONVERT = {'.png', '.jpg', '.jpeg', '.PNG', '.JPG', '.JPEG'}
EXCLUDE_DIRS = {'node_modules', '.git', 'dist', '.vercel', '.gemini'}

def convert_images(public_dir):
    converted_files = {} # Map original filename -> new filename
    
    print(f"Scanning {public_dir} for images...")
    
    for root, dirs, files in os.walk(public_dir):
        for file in files:
            name, ext = os.path.splitext(file)
            if ext in EXTENSIONS_TO_CONVERT:
                original_path = os.path.join(root, file)
                new_file = name + ".webp"
                new_path = os.path.join(root, new_file)
                
                # Convert to WebP
                try:
                    with Image.open(original_path) as img:
                        img.save(new_path, "WEBP")
                    print(f"Converted: {original_path} -> {new_path}")
                    converted_files[file] = new_file
                except Exception as e:
                    print(f"Error converting {original_path}: {e}")

    return converted_files

def update_references(project_root, conversion_map):
    print("\nUpdating references in code...")
    
    for root, dirs, files in os.walk(project_root):
        # Skip excluded dirs
        dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
        
        for file in files:
            file_path = os.path.join(root, file)
            
            # Skip the script itself and binary files (basic check)
            if file == os.path.basename(__file__):
                continue
            
            # Read file content
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
            except UnicodeDecodeError:
                continue # Skip binary files
            
            new_content = content
            modified = False
            
            for original_name, new_name in conversion_map.items():
                if original_name in new_content:
                    print(f"  Replacing {original_name} with {new_name} in {file_path}")
                    new_content = new_content.replace(original_name, new_name)
                    modified = True
            
            if modified:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)

def cleanup_old_images(public_dir):
    # Optional: Removing old images? User asked to "convert" and "change suffix".
    # Usually safer to keep them or ask. The prompt said "convert... and change suffix". 
    # It didn't explicitly say delete. I'll leave them for now or delete them?
    # "dùng python convert tất cả ảnh sử dụng trong public sang webp và đổi lại đuôi này ở các nơi sử dụng ảnh"
    # Doesn't explicitly say delete. I will NOT delete for safety.
    pass

if __name__ == "__main__":
    print("Starting migration to WebP...")
    
    # 1. Convert images
    conversion_map = convert_images(PUBLIC_DIR)
    
    if not conversion_map:
        print("No images found to convert.")
    else:
        # 2. Update references
        update_references(PROJECT_ROOT, conversion_map)
        
    print("\nMigration completed.")
