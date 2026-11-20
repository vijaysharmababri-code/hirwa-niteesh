# Shruti & Karan — Beach Wedding Invitation Website

A luxury, interactive beach wedding invitation website faithfully recreated in **React + TypeScript + Vite + Tailwind CSS**, featuring authentic original artwork, tropical color enhancements, interactive scratch-to-reveal Save the Date card, real-time wedding countdown timer, dual-direction flying dove animations, floating falling flower petals & sparkles, background music controls, Google Maps directions, and interactive RSVP submission with celebration confetti.

---

## 🌟 Highlights & Features

- **Accurate Reference Recreation**: Faithfully reproduces every section, typographic rhythm, and artwork from the reference website (`https://beach.invitation-media.in/`).
- **Original High-Resolution Assets**:
  - Original couple beach watercolor illustration (`IMG_1107`) with Ken Burns zoom, shimmering sunlight, and animated water ripples.
  - Complete suite of 5 custom event stage illustrations: Haldi, Sundowner Sangeet, Baarat Swagat & Varmala, Phera, and Reception.
  - Authentic `S & K` wedding monogram logo.
  - Authentic flying dove/pigeon sprite.
  - Original tropical ocean beach background and shoreline textures.
  - Original background music audio track (`/audio/background.mp3`).
- **Main Color & Readability Enhancements**:
  - Implements the requested tropical wedding palette: Ocean Teal (`#087E8B`), Tropical Turquoise (`#12A6B2`), Coral Pink (`#E76F79`), Sunset Orange (`#E98A49`), Warm Gold (`#C58B2E`), Sand Cream (`#FFF7EA`), and Deep Charcoal (`#25323B`).
  - Strict WCAG AA contrast compliance: text against photos uses high-contrast translucent gradient scrims, ensuring all headings, dates, times, and venues are immediately legible.
- **Micro-Interactions & Animations**:
  - **Cover Opening Sequence**: Monogram logo with slow reveal zoom; tap to open invitation with smooth 2.2s opening transition.
  - **Flying Pigeons**: Dual-directional crossing flight animations with natural wing-swaying CSS keyframes.
  - **Drifting Petals & Sparkles**: Continuous canvas of falling gradient flower petals and 4-point star sparkles.
  - **Interactive HTML5 Scratch Card**: "Scratch to Reveal" Save the Date with cursor/touch drawing; triggers canvas confetti explosion upon revealing >30%.
  - **Live Wedding Countdown**: Real-time ticker counting down Days, Hours, Minutes, and Seconds.
  - **Audio Controls**: Floating sound button at the bottom-right for mute/unmute.
  - **RSVP Form**: Interactive attendance toggle, guest count, contact details, blessings note, and celebration confetti with response state editing.
  - **Google Maps Integration**: Live Google Maps iframe embed plus direct 1-click "Open in Google Maps" navigation.
- **Centralized Wedding Configuration**:
  - All names, dates, parents, venues, dress codes, hashtags, and media assets are centralized in `src/data/weddingData.ts` for quick re-theming for new clients.

---

## 📁 Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── backgrounds/          # Beach background textures (beach-bg-long, beach-bg)
│   │   ├── illustrations/        # Couple hero art & 5 event cards (haldi, sangeet, etc.)
│   │   ├── decorations/          # Monogram logo & pigeon sprite
│   │   └── audio/                # Background wedding music track
│   └── audio/
│       └── background.mp3
├── src/
│   ├── components/
│   │   ├── animations/
│   │   │   ├── PetalsOverlay.tsx     # 36 falling petals & sparkling stars
│   │   │   └── PigeonAnimation.tsx   # Dual crossing pigeons with wing sway
│   │   ├── common/
│   │   │   ├── Button.tsx            # CVA button with gold, tropical & outline styles
│   │   │   └── Divider.tsx           # Golden line & floral divider
│   │   └── interactive/
│   │       ├── MusicPlayer.tsx       # Floating audio player & mute toggle
│   │       └── ScratchCard.tsx       # HTML5 canvas scratch card with confetti
│   ├── data/
│   │   └── weddingData.ts        # Central configuration for couple, events, venue
│   ├── hooks/
│   │   ├── useAudio.ts           # Audio playback & mute state hook
│   │   └── useCountdown.ts       # Real-time countdown timer hook
│   ├── sections/
│   │   ├── CountdownSection.tsx  # Scratch card + Countdown timer
│   │   ├── EventCard.tsx         # Individual illustrated event card
│   │   ├── EventsSection.tsx     # 2-column responsive events schedule
│   │   ├── FamilyBlessingsSection.tsx # Elders, parents & family greetings
│   │   ├── FooterSection.tsx     # Shoreline footer with hashtag & blessing
│   │   ├── HeroSection.tsx       # Couple illustration, Ganesh blessing & names
│   │   ├── OpeningScreen.tsx     # Interactive monogram opening envelope
│   │   └── VenueSection.tsx      # Veerdency resort details & Google Map embed
│   ├── styles/
│   │   └── globals.css           # Tailwind base, CSS variables, keyframe animations
│   ├── App.tsx                   # Main page layout & opening orchestrator
│   └── main.tsx                  # React DOM root entry
├── index.html                    # Typography preconnects (Great Vibes, Cormorant Garamond, Cinzel)
├── tailwind.config.js            # Extended typography, tropical palette & keyframes
├── tsconfig.json                 # TypeScript strict compiler configuration
└── package.json                  # Dependencies: React 18, Tailwind CSS, Lucide React, Canvas Confetti
```

---

## 🚀 Running the Project

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Visit `http://localhost:5173/` in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```
Visit `http://localhost:4173/` in your browser.

> **Tip for Testing**: Append `?opened=true` to any URL (e.g. `http://localhost:5173/?opened=true`) to bypass the opening screen and inspect the full invitation immediately.
