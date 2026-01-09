# Project File Tree

```
diyu/
├── app/
│   ├── layout.tsx              # Root layout with Inter font
│   ├── page.tsx                # Main page with state management
│   └── globals.css             # Global styles + Tailwind directives
│
├── components/
│   ├── StoryShell.tsx          # Story page container with animations
│   ├── Progress.tsx            # Progress indicator (PAGE X of 7)
│   ├── NavButtons.tsx          # Navigation buttons (Next/Prev/Restart)
│   ├── ConfettiController.tsx  # Confetti effect manager
│   └── TributeCard.tsx         # Card component for NANI & SIMRAN
│
├── lib/
│   ├── data/
│   │   └── storyData.tsx       # 7-step story content data
│   ├── hooks/
│   │   └── useLocalStorage.ts  # LocalStorage persistence hook
│   └── types/
│       └── story.ts            # TypeScript type definitions
│
├── public/
│   └── photos/                 # Image assets directory
│       └── README.md           # Image placement instructions
│
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies and scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── README.md                   # Project documentation
└── FILE_TREE.md                # This file
```

## Key Files Explained

### `app/page.tsx`
- Main component managing the 7-step story flow
- Handles keyboard navigation (←/→)
- Manages confetti triggers
- Persists progress via localStorage
- Controls navigation and restart functionality

### `lib/data/storyData.tsx`
- Contains all 7 story pages with:
  - Titles and emojis
  - Background image paths
  - Content (JSX)
  - CTA buttons (for final page)

### `components/StoryShell.tsx`
- Renders individual story pages
- Handles page transitions (fade + slide)
- Applies glassmorphism effects
- Manages background images with overlays
- Adds floating decorative elements

### `components/ConfettiController.tsx`
- Manages confetti effects via canvas-confetti
- Supports 'small' (landing) and 'large' (celebration) modes
- Performance-optimized with cleanup

### `components/Progress.tsx`
- Shows "PAGE X of 7" indicator
- Animated progress bar
- Fixed top position with safe-area support

### `components/NavButtons.tsx`
- Next/Previous navigation
- Restart button (on final page)
- CTA button ("CELEBRATE NOW")
- Responsive and touch-friendly

### `components/TributeCard.tsx`
- Glassmorphism card for NANI and SIMRAN
- Hover animations
- Staggered reveal on scroll

## Image Assets Required

Place these files in `/public/photos/`:
- `image.jpg` (landing page)
- `Screenshot-2026-01-08-at-8.11.52-PM.jpg`
- `Screenshot-2026-01-08-at-8.12.25-PM.jpg`
- `Screenshot-2026-01-08-at-8.13.29-PM.jpg`
- `Screenshot-2026-01-08-at-8.12.47-PM.jpg`
- `Screenshot-2026-01-08-at-8.13.16-PM.jpg`
- `Screenshot-2026-01-08-at-8.12.18-PM.jpg`

