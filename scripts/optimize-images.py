"""Re-encode existing photos without changing their content (requires Pillow).

Generated variants are committed, so production builds do not require Python.
"""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
for source, widths, quality in [
    ('public/reserve-operations-story.jpg', (640, 1024, 1774), 76),
    ('src/assets/registerImage.jpg', (720, 1440), 72),
    ('src/assets/registerImage2.jpg', (720, 1440), 72),
]:
    source = root / source
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert('RGB')
        for width in widths:
            height = round(image.height * width / image.width)
            output = source.with_name(f'{source.stem}-{width}.webp')
            image.resize((width, height), Image.Resampling.LANCZOS).save(output, 'WEBP', quality=quality, method=6)
            print(f'{output.relative_to(root)}: {output.stat().st_size} bytes ({width} x {height})')
