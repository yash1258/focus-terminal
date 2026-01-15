# Focus Terminal ⏱️

A cyberpunk-themed focus timer built with Next.js, Tailwind CSS, and Framer Motion.

![Focus Terminal Screenshot](https://raw.githubusercontent.com/YOUR_USERNAME/focus-terminal/main/preview.png)

## ✨ Features

- **Cyberpunk Aesthetic** — Deep black background with neon green (#39ff14) accents
- **Scanline Overlay** — Retro CRT monitor effect
- **Glitch Animations** — Timer digits glitch when they change
- **Focus Mode** — Fullscreen distraction-free mode (press `F`)
- **Custom Timer** — Set any duration from 1-999 minutes
- **Time Presets** — Quick select: 5m, 15m, 25m, 45m, 60m
- **Audio Alert** — Beep notification when timer completes
- **Keyboard Shortcuts** — `F` for focus mode, `Escape` to exit

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- [Next.js 14+](https://nextjs.org/) — React framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) — Animations
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) — Monospace font

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Cyberpunk design system
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Timer logic & UI
└── components/
    ├── GlitchText.tsx   # Animated digit component
    ├── TimerDisplay.tsx # Terminal-styled display
    ├── TimerControls.tsx# Start/Pause/Reset buttons
    └── TimeInput.tsx    # Duration presets + custom input
```

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F` | Toggle focus mode |
| `Escape` | Exit focus mode |
| `Enter` | Confirm custom time input |

## 🎨 Design Tokens

```css
--bg-deep-black: #0a0a0a
--neon-green: #39ff14
--neon-green-dim: rgba(57, 255, 20, 0.5)
```

## 📄 License

MIT
