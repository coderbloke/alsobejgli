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

## Highlights (Phases 1–3 Complete)

- **Core Headless Engine**: Localization (`hu`/`en`) × Spice (`cute`/`sarcastic`/`savage`) × 4 Naming Styles, 4 live Meters + Grinch↔Saint Karma, Relaxed vs. slot-based Hard calendar, 4 Difficulty Presets + 6-axis Custom Difficulty, 19-clue 14-hero Neighborhood Secrets red-string corkboard, Achievements, Parody Ads, and checksummed Export/Import save codes.
- **All 14 Interlocking Heroes + Playable New Year’s Eve True Ending (3 Spice × 2 Languages)**:
  - Starting 4 unlocked immediately (Christmas Manager, Exhausted Parent, Single Person, Family Cat) unlocking Heroes 5–14 (Angel Intern, Sentient Tree, Grandma, Teen, Workaholic Boss, Broke Student, LED-Fanatic Neighbor, Newly-Weds, Retail Worker, Grumpy Uncle).
  - Completing all 14 unlocks the **True Ending**: NYE power outage in the panel staircase, Uncle Béla’s secret good deeds revealed, the Cursed Beigli eaten with love, and the Angel Intern’s warm midnight audit report.
- **Locked "Cozy Storybook Hungarian Winter" Art, Audio & UI**: Custom procedural backdrops for all 16 locations, animated hero sprites for all 14 heroes + True Ending, 3 control modes (`smart_tap` + long-press Look, `verb_bar`, `verb_coin`), hotspot highlighter, reduced-motion mode, Web Audio chiptune/jazzy carols + ambience + robotic TTS, and Canvas PNG shareable result cards.