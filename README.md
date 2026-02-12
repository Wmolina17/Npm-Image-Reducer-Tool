# Image Reducer Tool

CLI tool for optimizing image file sizes while maintaining quality.

## Installation
```bash
npm install -g img-reducer-tool
```

## Usage
```bash
img-reducer-tool -i <input> -q <quality> -s <size> [options]
```

## Parameters

### `-i <file | folder | all>` (Required)
Input source for image optimization:
- **Single image file**: Path to a specific image
- **Folder**: Directory containing images to process
- **"all"**: Process all images in current directory

### `-q <1-100>` (Required)
Initial compression quality:
- Higher values preserve more quality
- Lower values reduce file size more aggressively
- Minimum value is 1

### `-s <size>` (Required)
Maximum target size in KB:
- Example: `1000` = 1 MB
- Tool will attempt to reach closest possible size if target cannot be met

### `-format <jpg|jpeg|png|webp|avif>` (Optional)
Convert image to different format during optimization

### `-overwrite` (Optional)
Replace original file:
- **Default behavior**: Creates new file with "-reduced" suffix
- **With flag**: Removes original and keeps optimized version only

## Supported Formats

- JPG / JPEG
- PNG
- WebP
- AVIF

## Examples

**Optimize single image:**
```bash
img-reducer-tool -i photo.png -q 80 -s 800
```

**Convert format:**
```bash
img-reducer-tool -i photo.png -q 80 -s 500 -format webp
```

**Process folder:**
```bash
img-reducer-tool -i ./images -q 70 -s 600
```

**Process all images in current directory:**
```bash
img-reducer-tool -i all -q 75 -s 700
```

**Overwrite original file:**
```bash
img-reducer-tool -i photo.jpg -q 70 -s 500 -overwrite
```

## Important Notes

- Minimum quality value is 1
- Closest possible size will be used if target cannot be met
- Files with "-reduced" suffix are automatically skipped
- Overwrite mode removes the original file permanently

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.