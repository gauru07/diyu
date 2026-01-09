# 📸 How to Add Your Photos

## The Problem
The photos directory is currently empty, which is why you're seeing 404 errors. You need to add your actual image files here.

## Step-by-Step Instructions

### Option 1: Using Finder (Mac)
1. Open Finder
2. Navigate to: `/Users/gauravs/diyu/public/photos/`
3. Copy your photo files into this folder
4. Make sure the filenames match exactly (see list below)

### Option 2: Using Terminal
```bash
# Copy your photos to the photos directory
cp /path/to/your/photos/*.jpg /Users/gauravs/diyu/public/photos/
```

### Option 3: Drag and Drop
1. Open the folder: `/Users/gauravs/diyu/public/photos/` in Finder
2. Drag your photo files from wherever they are stored
3. Drop them into the photos folder

## Required Photo Files

Copy these files with EXACT names (case-sensitive):

1. `image.jpg` - Landing page photo
2. `Screenshot-2026-01-08-at-8.11.52-PM.jpg` - "To My Strongest Girl"
3. `Screenshot-2026-01-08-at-8.13.29-PM.jpg` - "You Overcame Everything" (Temple photo)
4. `Screenshot-2026-01-08-at-8.12.25-PM.jpg` - "Your Valued People" (Daytime selfie)
5. `Screenshot-2026-01-08-at-8.12.18-PM.jpg` - "Punjab ❤️ Maharashtra" (India Gate)
6. `Screenshot-2026-01-08-at-8.12.47-PM.jpg` - "My Happiness Is You"
7. `Screenshot-2026-01-08-at-8.13.16-PM.jpg` - "You're My Buggu" (Final page)

## After Adding Photos

1. The server should automatically detect the new files
2. Refresh your browser at http://localhost:3001
3. The photos should now load!

## Quick Check

Run this command to verify photos are added:
```bash
ls -la /Users/gauravs/diyu/public/photos/*.jpg
```

You should see all 7 photo files listed.

