# Mindenki Karácsonya / Everybody's Christmas (`alsobejgli`)

*A sincere title for an ironic game.* A phone-first, bilingual (HU/EN) point-and-click comedy adventure about the Hungarian holiday season, built with **Phaser 3 + TypeScript + Vite**.

See [DESIGN.md](./DESIGN.md) for the game design summary and [PLAN.md](./PLAN.md) for the 5-phase engineering roadmap.

## Quick Start

```bash
# Install dependencies (bun or npm)
bun install

# Start development server
bun run dev

# Run unit, integration, and content-integrity tests
bun run test

# Typecheck and build production bundle
bun run build

# Run production static server (defaults to PORT=8080)
npm start
```

## Phase 1 & Phase 2 Highlights

- **Core Headless Engine**: Localization (`hu`/`en`) × Spice (`cute`/`sarcastic`/`savage`) × 4 Naming Styles, 4 live Meters + Grinch↔Saint Karma, Relaxed vs. slot-based Hard calendar, 4 Difficulty Presets + 6-axis Custom Difficulty, 9-clue Neighborhood Secrets red-string corkboard, Achievements, Parody Ads, and checksummed Export/Import save codes.
- **All 4 Starting Heroes Fully Playable (3 Spice × 2 Languages, 4 Endings Each)**:
  1. **First-Time "Christmas Manager"** — Alsóbejgli ↔ Felsőbejgli ↔ Countryside feast & tree rescue.
  2. **The Exhausted Parent** — Post Office ticket `#184`, hidden laundry stash, mall parking solidarity, and Jézuska bell stealth.
  3. **The Single Person** — Golden Beigli Pub, corporate Secret Santa mug, Church Square kindness, and Aunt Magdi’s dinner interrogation.
  4. **The Family Cat (Cirmi)** — Elevator ribbon, 40,000-LED fusebox foreshadowing, Whispering Nordmann Fir truce, and 03:14 AM ornament gravity test.
- **Locked "Cozy Storybook Hungarian Winter" Art, Audio & UI**: Custom procedural backdrops for all 16 locations, animated walking hero sprites, 3 control modes (`smart_tap` + long-press Look, `verb_bar`, `verb_coin`), hotspot highlighter, reduced-motion mode, Web Audio chiptune/jazzy carols + ambience + robotic TTS, and Canvas PNG shareable result cards.