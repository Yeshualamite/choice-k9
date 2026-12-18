# Gallery Images

This folder contains images that will be displayed on the Gallery page.

## How to Add Images

1. Place your image files in this folder (`assets/gallery/`)
2. Run the gallery update script:
   ```bash
   npm run gallery
   ```
   Or directly:
   ```bash
   node scripts/generate-gallery-list.js
   ```
3. The script will automatically generate `images.json` with all image files
4. Refresh the gallery page to see your new images!

## Supported Formats

- JPG/JPEG
- PNG
- WebP (recommended for best performance)
- GIF

## Recommended Image Specifications

- **Aspect Ratio**: Square (1:1) works best
- **Resolution**: 800x800px minimum
- **File Size**: Under 500KB for optimal loading speed
- **Format**: WebP for best compression and quality

## Image Optimization

For best performance, optimize your images before uploading:
- Use WebP format when possible
- Compress images to reduce file size
- Use descriptive filenames (e.g., `golden-retriever-training.jpg`)

The gallery will automatically:
- Display images in a responsive grid
- Enable lazy loading for better performance
- Allow users to click images for full-size view
