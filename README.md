# Diya's Birthday Surprise 💕

A premium, dynamic, and classy birthday microsite built with Next.js, featuring a 7-step interactive story with smooth animations, cinematic backgrounds, and confetti effects.

## 🎨 Features

- **7-Step Interactive Story**: Navigate through personalized chapters with smooth transitions
- **Cinematic Design**: Deep purple theme with pink/gold accents, glassmorphism effects
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Confetti Effects**: Canvas-confetti integration for celebration moments
- **Mobile-First**: Optimized for all devices with safe-area support
- **Accessibility**: Reduced motion support and proper contrast
- **Progress Tracking**: Visual progress indicator and localStorage persistence
- **Keyboard Navigation**: Arrow keys (←/→) for desktop navigation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your photos:**
   Place your birthday photos in `/public/photos/` directory. See `/public/photos/README.md` for the required filenames.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
diyu/
├── app/
│   ├── layout.tsx          # Root layout with font configuration
│   ├── page.tsx            # Main page component with state management
│   └── globals.css         # Global styles and Tailwind directives
├── components/
│   ├── StoryShell.tsx      # Story page container with animations
│   ├── Progress.tsx        # Progress indicator component
│   ├── NavButtons.tsx     # Navigation buttons (Next/Prev/Restart)
│   ├── ConfettiController.tsx  # Confetti effect controller
│   └── TributeCard.tsx    # Card component for tribute pages
├── lib/
│   ├── data/
│   │   └── storyData.tsx  # Story content data model
│   ├── hooks/
│   │   └── useLocalStorage.ts  # LocalStorage hook for persistence
│   └── types/
│       └── story.ts       # TypeScript types
├── public/
│   └── photos/            # Place your images here
└── package.json
```

## 🎯 Story Pages

1. **Landing**: "HAPPY BIRTHDAY DIYA 💕"
2. **To My Strongest Girl**: Strength and resilience
3. **You Overcame Everything**: Family and health struggles
4. **Your Pillars Of Strength**: Tribute to NANI and SIMRAN
5. **Punjab ❤️ Maharashtra**: Distance and connection
6. **My Happiness Is You**: Unconditional support
7. **You're My Buggu**: Final celebration with confetti

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Confetti**: canvas-confetti
- **Fonts**: Inter (via next/font)

## 📦 Build & Deploy

### Build for production:
```bash
npm run build
npm start
```

### Deploy to Vercel:
1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy (automatic)

### Deploy to Netlify:
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Or use Netlify CLI: `netlify deploy`

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:
- Deep purple: `deep-purple-*`
- Pink accents: `pink-*`
- Gold accents: `gold-*`

### Story Content
Edit `/lib/data/storyData.tsx` to modify the story pages, content, and background images.

### Animations
Adjust animation timings and effects in:
- `components/StoryShell.tsx` - Page transitions
- `components/Progress.tsx` - Progress bar animation
- `tailwind.config.ts` - CSS animations

## 📱 Mobile Optimization

- Large tap targets (minimum 44x44px)
- Safe-area padding for notched devices
- Touch-friendly navigation
- Responsive typography and spacing

## ♿ Accessibility

- Reduced motion support (`prefers-reduced-motion`)
- Proper ARIA labels
- Keyboard navigation
- High contrast text
- Semantic HTML

## 📝 Notes

- Images should be optimized before adding to `/public/photos/`
- Recommended image format: JPG/WebP
- Recommended image size: 1920x1080 or larger
- The app uses localStorage to remember the last visited page

## 🎉 Enjoy!

This is a special birthday gift built with love. Happy Birthday, Diya! 💕

