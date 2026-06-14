import os
from rembg import remove
from PIL import Image

input_dir = r"d:\Projects\VYBE\frontend\assets\images\outfits"
output_dir = r"d:\Projects\VYBE\frontend\assets\images\outfits"

# We only want to process outfit-01 through outfit-05 for the style cards
for i in range(1, 6):
    in_name = f"outfit-0{i}.jpg"
    out_name = f"outfit-0{i}.png"
    
    in_path = os.path.join(input_dir, in_name)
    out_path = os.path.join(output_dir, out_name)
    
    if os.path.exists(in_path):
        print(f"Processing {in_name}...")
        try:
            input_image = Image.open(in_path)
            output_image = remove(input_image)
            output_image.save(out_path, format="PNG")
            print(f"Saved to {out_name}")
        except Exception as e:
            print(f"Error processing {in_name}: {e}")
    else:
        print(f"File {in_name} not found.")

print("Done!")
