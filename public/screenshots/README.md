# Screenshots

Add your OphVox product screenshots here.

## Required Screenshots

### 1. Dashboard Screenshot
- **Filename**: `dashboard.png`
- **Recommended size**: 1200x800px (or 1920x1280px for retina)
- **What to capture**: OphVox dashboard showing appointments, patients, overview
- **Location in site**: Hero section (right side)

### 2. Recording Screen Screenshot
- **Filename**: `recording.png`
- **Recommended size**: 1200x800px (or 1920x1280px for retina)
- **What to capture**: Recording interface with waveform, transcript, controls
- **Location in site**: Benefits section (right side)

## How to Add Screenshots

1. **Take screenshots** of your OphVox app at https://ophvox.premnetgroup.com
   - Use browser developer tools to set viewport to 1920x1280 for best quality
   - Make sure to hide any sensitive patient data

2. **Save files** in this folder:
   ```
   /public/screenshots/dashboard.png
   /public/screenshots/recording.png
   ```

3. **Update the code** - The screenshots will automatically appear (code is already set up)
   - Or manually uncomment the `<Image>` tags in `app/page.tsx` if needed

## Tips for Great Screenshots

- Use a clean, populated dashboard (not empty state)
- Show real-looking data (but use test/demo data, not real patient info)
- Take screenshots in light mode for consistency
- Ensure text is readable
- Capture active states (e.g., recording in progress, SOAP note generated)
- Use full browser width for better quality

## Image Optimization

Next.js will automatically optimize these images for performance. Just save them as PNG or JPG files.
