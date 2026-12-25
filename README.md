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

## Phase 1 Highlights

- **Core Headless Engine**: Localization (`hu`/`en`) × Spice (`cute`/`sarcastic`/`savage`) × 4 Naming Styles, 4 live Meters + Grinch↔Saint Karma, Relaxed vs. slot-based Hard calendar, 4 Difficulty Presets + 6-axis Custom Difficulty, Neighborhood Secrets corkboard, Achievements, Parody Ads, and checksummed Export/Import save codes.
- **Playable Vertical Slice (Hero 1 — First-Time "Christmas Manager")**: Playable end-to-end across Alsóbejgli, Felsőbejgli, and the Countryside with puzzles, item combining, hidden kindness rewards, *Reszkessetek, betörők!* TV ritual, and all 4 endings (Disaster / Survived / Heart-warming / Secret) across all 6 language×spice variants.
- **Phone-First Phaser 3 UI & Audio**: Procedural Hungarian holiday backdrops, all 3 control modes (Smart Tap + long-press Look, Verb Bar, Verb Coin), hotspot highlighter, reduced-motion mode, Web Audio chiptune/jazzy carols + ambience + robotic TTS, and Canvas PNG shareable result cards.