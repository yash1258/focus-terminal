# Focus Terminal ⏱️

A cyberpunk-themed Pomodoro timer built with Next.js, Tailwind CSS, and Framer Motion.

![Focus Terminal](https://raw.githubusercontent.com/YOUR_USERNAME/focus-terminal/main/preview.png)

## ✨ Features

### Core Timer
- **Cyberpunk Aesthetic** — Deep black background with neon green (#39ff14) accents
- **Scanline Overlay** — Retro CRT monitor effect
- **Glitch Animations** — Timer digits glitch when they change
- **Progress Ring** — Animated SVG ring shows time remaining
- **Custom Timer** — Set any duration from 1-999 minutes
- **Time Presets** — Quick select: 5m, 15m, 25m, 45m, 60m

### Pomodoro Mode 🍅
- **Work/Break Cycles** — 25min work → 5min break (auto-advance)
- **Long Breaks** — 15min break every 4 sessions
- **Session Tracking** — Counter shows completed sessions
- **Visual Theming** — Cyan color scheme during breaks

### Productivity Features
- **Session History** — Track daily work/break sessions (persisted to localStorage)
- **Desktop Notifications** — Browser alerts when timer completes
- **Focus Mode** — Fullscreen distraction-free mode (press `F`)
- **PWA Support** — Install as a standalone app

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Start/Pause timer |
| `R` | Reset timer |
| `F` | Toggle focus mode |
| `Escape` | Exit focus mode |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- [Next.js 14+](https://nextjs.org/) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) — Animations
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) — Completion sounds
- [Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API) — Desktop alerts
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) — PWA/Offline support

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Cyberpunk design system
│   ├── layout.tsx           # Root layout, PWA metadata
│   └── page.tsx             # Main timer + Pomodoro logic
└── components/
    ├── GlitchText.tsx       # Animated digit component
    ├── ProgressRing.tsx     # SVG progress indicator
    ├── TimerDisplay.tsx     # Terminal-styled display
    ├── TimerControls.tsx    # Start/Pause/Reset/Skip
    ├── TimeInput.tsx        # Presets + custom input
    ├── PomodoroToggle.tsx   # Work/break mode toggle
    ├── SessionHistory.tsx   # Daily stats & history
    └── ServiceWorkerRegistration.tsx
public/
├── manifest.json            # PWA manifest
└── sw.js                    # Service worker
```

## 🎨 Design Tokens

```css
/* Work mode */
--neon-green: #39ff14
--neon-green-dim: rgba(57, 255, 20, 0.5)

/* Break mode */
--break-cyan: #00ffff
--break-cyan-dim: rgba(0, 255, 255, 0.5)

/* Background */
--bg-deep-black: #0a0a0a
```

## 📱 PWA Installation

1. Open the app in Chrome/Edge
2. Click the install icon in the address bar (or menu → "Install app")
3. The timer will run as a standalone desktop/mobile app

## 📄 License

MIT
