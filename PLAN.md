# Mindenki Karácsonya / Everybody's Christmas — Implementation Plan

This document translates [DESIGN.md](./DESIGN.md) into a concrete 5-phase engineering plan, architecture, and verification strategy.

## Architectural Overview

- **Runtime & Frontend**: Phaser 3 + TypeScript + Vite (phone-first responsive viewport, desktop-ready).
- **Production Server**: Lightweight Node.js static server (`server.js`) listening on `process.env.PORT` (default `8080`) for zero-Dockerfile Cloud Run compatibility.
- **Data-Driven Narrative**: All story content, locations, hotspots, puzzles, branching dialogues, parody ads, neighborhood secrets, and achievements live in typed data modules under `src/data/`, completely decoupled from the engine (`src/engine/`).
- **Localization & Spice Matrix**: Every narrative string supports 2 languages (`hu`, `en`) × 3 spice levels (`cute`, `sarcastic`, `savage`) = 6 hand-written variants, plus 4 character naming styles (`realistic_hu`, `pun`, `roles_only`, `en_adapted`).
- **Persistence Boundary**: Local auto-save (`localStorage`) + versioned, checksummed Export/Import save codes behind a `SaveStorageAdapter` interface so optional Firebase Auth + Firestore cloud sync plugs in cleanly in Phase 4 without rewriting game state logic.

## Directory Layout

```text
src/
├── types/game.ts          # Domain schemas (world, heroes, puzzles, dialogue, meters, settings, saves)
├── engine/                # Pure, headless TypeScript game systems (100% unit-testable)
│   ├── i18n.ts            # Language/spice text resolver & naming-style formatter
│   ├── difficulty.ts      # 4 presets + 6-axis custom difficulty engine & disaster rolls
│   ├── timeSystem.ts      # Nov 15 – Jan 1 calendar, Relaxed vs Hard slots, fixed holidays
│   ├── meters.ts          # Budget, Stress, Harmony, Spirit + Grinch↔Saint karma
│   ├── saveSystem.ts      # Auto-save + checksummed compact Export/Import codes
│   ├── gameEngine.ts      # Point-and-click state machine, inventory combine, dialogue, endings
│   └── contentValidator.ts# Structural & content-boundary validator for all story data
├── data/                  # All game content in structured data modules
│   ├── world.ts           # Alsóbejgli, Felsőbejgli, Countryside & tram network
│   ├── heroes.ts          # Roster metadata, unlock graph & True Ending definition
│   ├── secrets.ts         # Neighborhood Secrets corkboard clues & red-string links
│   ├── achievements.ts    # Silly achievements & hidden kindness registry
│   ├── ads.ts             # Between-day parody TV/radio holiday commercials
│   ├── uiStrings.ts       # Bilingual UI strings
│   └── stories/           # Per-hero adventure modules (Hero 1 in Phase 1; Heroes 2–14 in Phases 2–3)
├── audio/soundEngine.ts   # Web Audio chiptune/jazzy public-domain carols, ambience, SFX, TTS
├── share/resultCard.ts    # Shareable Canvas PNG result card (Web Share API + download)
├── phaser/                # Phaser 3 canvas renderer & procedural cozy scene visuals
└── ui/                    # Phone-first HUD, map, corkboard, dialogue, settings, endings
```

---

## Phased Roadmap

### Phase 1: Foundation, Core Engine, Systems & Playable Vertical Slice *(Completed — `gemini-v1-phase1`)*
- **Project Scaffold**: Vite + TypeScript + Phaser 3 + Vitest + Cloud Run-ready `server.js`, `.gitignore`, `.gcloudignore`.
- **Core Headless Engine**:
  - Localization (`hu`/`en`) × Spice (`cute`/`sarcastic`/`savage`) × Naming style (`realistic_hu`/`pun`/`roles_only`/`en_adapted`).
  - Full World Map data across **Alsóbejgli** (panel block staircase/elevator/laundry, family houses, church, post office, tree market, pub), **Felsőbejgli** (mall & parking lot, supermarket, office, big Christmas market, bank), **Countryside** (village house & NYE street), and the **tram** link.
  - Time & Calendar engine (Nov 15 – Jan 1): Relaxed goal-driven time vs. Hard morning/afternoon/evening slots, fixed holiday event triggers, between-day parody ads.
  - Meters (`budget`, `stress`, `harmony`, `spirit`) + hidden Grinch ↔ Saint `karma`, silly achievements, hidden kindness rewards.
  - Difficulty presets (`relaxed`, `normal`, `hard`, `hungarian_family_christmas`) + Custom 6-axis panel (`hints`, `puzzleComplexity`, `timePressure`, `meterDrain`, `npcStrictness`, `disasterFrequency`).
  - Point-and-click interaction engine: hotspots, inventory tap-to-use, item-to-item combining, drag-and-drop support, branching dialogue, Neighborhood Secrets corkboard with red-string links.
  - Settings: 3 control modes (`smart_tap` with long-press Look, `verb_bar`, `verb_coin`), naming style, text size/speed/skip, hotspot highlighter, reduced motion, audio/TTS toggles.
  - Local auto-save + versioned, checksummed Export/Import save codes.
  - Procedural Web Audio synthesizer (chiptune & jazzy arrangements of public-domain carols, location ambience, SFX, robotic Web Speech TTS).
  - Shareable PNG Result Card generator (Web Share API + PNG download).
- **Playable Content (Hero 1 Vertical Slice + Full 14-Hero Roster Shell)**:
  - Complete 14-hero roster with unlock structure (Heroes 1–4 unlocked at start, unlock hints, True Ending gate).
  - **Hero 1 — The First-Time "Christmas Manager"** fully playable start-to-finish across Alsóbejgli, Felsőbejgli (via tram), and Countryside: multi-step puzzles, item combination, Beigli narrator fourth-wall breaks, *Reszkessetek, betörők!* on TV, hidden kindness reward, Neighborhood Secrets clues, parody ad interlude, and all 4 endings (Disaster / Survived / Heart-warming / Secret) written in **all 6 variants** (3 spice × 2 languages).
- **Verification**:
  - Unit & integration tests (Vitest) covering every engine module, save/load round-trips, difficulty scaling, playthroughs to all 4 endings, and automated content-integrity checks (6-variant completeness & content boundary guardrails).
  - Production TypeScript + Vite build check and live headless browser smoke test.

### Phase 2: Visual Style Lock & Starting Heroes (Heroes 2–4) *(Completed — `gemini-v1-phase2`)*
- Locked the **"Cozy Storybook Hungarian Winter"** visual style (`src/phaser/styleGuide.ts`) with bespoke procedural backdrops across all 16 locations (panel elevator, laundry room, 40,000-LED family houses, church Advent square, green/yellow Hungarian post office, Golden Beigli Pub, corporate office, mall atrium) and animated, walking storybook sprites for Heroes 1–4.
- Authored and tested full stories (3 spice × 2 languages, 4 endings each, cross-hero clue shortcuts) for the remaining 3 starting heroes:
  - **Hero 2**: The Exhausted Parent (`hero_02_exhausted_parent`)
  - **Hero 3**: The Single Person (`hero_03_single_person`)
  - **Hero 4**: The Family Cat (`hero_04_family_cat`)
- Expanded the Neighborhood Secrets red-string corkboard to 9 interconnected clues, added Phase 2 achievements (`queue_survivor`, `marriage_dodger`, `gravity_scientist`) and additional parody holiday commercials.

### Phase 3: Unlockable Heroes (Heroes 5–14) & True Ending *(Completed — `gemini-v1-phase3`)*
- Authored and tested all 10 unlockable heroes (Heroes 5–14) across all 3 spice levels × 2 languages with 4 endings each: Angel Intern, Sentient Tree, Grandma, Teen, Workaholic Boss, Broke Student, LED-Fanatic Neighbor, Newly-Weds, Retail Worker, and Grumpy Uncle.
- Completed the full 14-hero, 19-clue Neighborhood Secrets red-string corkboard web, custom storybook hero sprites for every hero (including angel wings/halo and potted sentient pine), and campaign completion achievements.
- Implemented the fully playable **True Ending** (`true_ending_nye_blackout`: NYE power outage in the panel block staircase trapping all 14 heroes, Uncle Béla's secret good deeds revealed, cursed beigli eaten with love, and the Angel Intern's warm audit report at midnight).

### Phase 4: Starter Tier Project & Optional Cloud Save (Firebase Auth + Firestore)
- Create the Google Cloud Starter Tier project (after explicit Terms of Service acceptance).
- Provision Firebase Web App, Google Sign-In (`Firebase Auth`), and named Firestore Enterprise database (`--free-tier-limited`).
- Plug `FirestoreSaveAdapter` into the Phase 1 `SaveStorageAdapter` interface for optional cloud sync alongside local save & export codes.
- Write `firestore.rules`, run independent `firebase-rules-auditor` scoring until >= 4/5, and release rules.

### Phase 5: Final Polish, Cloud Run Deployment & `.cloud.run` Domain
- Final mobile touch/gesture QA across viewports, audio mixing, accessibility review.
- Deploy to Google Cloud Run (Starter Tier) via `cloud-run-deploy`, authorize deployed domains in Firebase Auth, and map the free `.cloud.run` custom domain (e.g., `alsobejgli.cloud.run`).
