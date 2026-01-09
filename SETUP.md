# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your photos:**
   - Copy all your birthday photos to `/public/photos/`
   - Ensure filenames match exactly (see `/public/photos/README.md`)

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   - Navigate to `http://localhost:3000`

## Verification Checklist

Before running, ensure:
- ✅ All image files are in `/public/photos/` with correct names
- ✅ Node.js 18+ is installed
- ✅ All dependencies are installed (`npm install`)

## Troubleshooting

### Images not loading?
- Check that images are in `/public/photos/` (not `/public/`)
- Verify filenames match exactly (case-sensitive)
- Ensure images are valid JPG/PNG files

### Build errors?
- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`
- Check Node.js version: `node --version` (should be 18+)

### Confetti not working?
- Ensure `canvas-confetti` is installed: `npm install canvas-confetti`
- Check browser console for errors
- Try a different browser (Chrome/Firefox recommended)

## Production Build

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel dashboard
3. Deploy (automatic)

### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Deploy

### Static Export (GitHub Pages)
If you need static export, modify `next.config.js`:
```js
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```
Then run: `npm run build` (outputs to `/out`)

