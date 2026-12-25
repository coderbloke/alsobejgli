# Mindenki Karácsonya / Everybody's Christmas — Design Summary

*A sincere title for an ironic game.* It's a point-and-click comedy adventure about the Hungarian holiday season, from the first Christmas ads in mid-November to midnight on New Year's Eve.

## Core
| Area | Decision |
|---|---|
| Genre | Point-and-click adventure in a semi-open world, with puzzles, items, and branching dialogue |
| Players | Single player in the browser, with a shareable image result card (the phone's share menu or a download) |
| Devices | Phone first, also good on desktop |
| Languages | Hungarian and English, with a language switch. The setting is Hungarian in both; the English version explains things to foreigners, which is part of the joke. |
| Length | 14 heroes at about 10–15 minutes each, around 3 hours in total. All 14 ship in version 1. |
| Spice slider | Cute / Sarcastic / Savage. All text is written by hand ahead of time: 14 heroes × 3 levels × 2 languages. |
| Tech | Phaser 3 + TypeScript + Vite, with all story content in data files. Hosted on Cloud Run in a new free Starter Tier project, at a free `.cloud.run` subdomain (for example `alsobejgli.cloud.run`). |
| Save | Auto-save in the browser plus an export/import code. Optional Google sign-in syncs saves through Firebase Auth and Firestore. |

## World
- **Alsóbejgli**: the cozy, shabby home town, with the panel block (staircase, elevator, laundry room), family houses, church, post office, Christmas tree market, and pub.
- **Felsőbejgli**: the posh rival town, with the mall and its parking lot, the supermarket, the office, the big Christmas market, and the bank. A tram connects the two towns. Running feud: *who has the bigger tree?*
- **Countryside**: the parents' and grandparents' village house. The street becomes the New Year's Eve fireworks location.
- **Map screen**: tap a location to travel there.
- **Time**: depends on difficulty. In Relaxed mode time only moves when you complete goals. In Hard mode each day has strict morning, afternoon, and evening action slots. Fixed dates trigger key events.

## Systems
- **Meters** (visible on screen): Budget, Stress, Family Harmony, Christmas Spirit. There is also a Grinch ↔ Saint karma score and a set of silly achievements.
- **Endings**: each hero has 3–4 (Disaster / Survived / Heart-warming / Secret), flavored by karma.
- **Unlocks**: 4 heroes are available at the start. Each ending hints at who comes next, and the true ending opens after all 14.
- **Neighborhood Secrets board**: a corkboard with red string. Clues found in one hero's story unlock dialogue, shortcuts, and hidden scenes in other heroes' stories.
- **Difficulty**: presets (Relaxed / Normal / Hard / "Hungarian Family Christmas") plus a Custom panel with 6 separate settings: hints, puzzle complexity, time pressure, how fast meters drain, how hard characters are to please, and how often random disasters happen.
- **Settings**:
  - Controls: smart tap with long-press to Look, a verb bar, or a verb coin.
  - Naming style: realistic Hungarian names, pun names, roles only, or names adapted for English.
  - Text size, text speed, and skip.
  - A hotspot highlighter and a reduced-motion option.
- **Inventory**: tap an item, then tap where to use it or another item to combine (drag-and-drop also works).
- **Audio**: synthesized chiptune or jazzy arrangements of public-domain carols, ambient sounds per location, sound effects, and an optional mode where the browser's text-to-speech does robotic "voice acting".

## The 14 Heroes (One Interlocking Neighborhood)
1. The first-time "Christmas Manager" (thirty-something)
2. The exhausted parent
3. The single person ("So, when are you getting married?")
4. The family cat
5. Jézuska's angel intern from the Celestial Gift Logistics Department
6. The sentient Christmas tree
7. The grandma who secretly runs everything
8. The teen who "hates Christmas"
9. The workaholic boss organizing the office party
10. The broke student with a 30-euro budget
11. The LED-fanatic neighbor (Alsóbejgli's champion in the tree feud)
12. The newly-weds splitting the holidays between two families
13. The retail worker on the other side of the rush
14. The grumpy uncle who discovers his heart

**True ending (all of these combined):**
- A New Year's Eve power outage traps all 14 heroes together in the panel block staircase.
- It is revealed that the uncle secretly did good deeds all season.
- The cursed beigli finally comes home and is eaten with love.
- The angel intern files an audit report on humans that turns out to be unexpectedly warm.

## Humor
- **Narrator**: the cursed, endlessly re-gifted beigli, sarcastic and secretly longing to be eaten and loved.
- **Running devices**:
  - Fourth-wall breaks.
  - *Home Alone (Reszkessetek, betörők!)* is always on TV somewhere.
  - Parody TV and radio ads between days.
  - Absurd Look At descriptions.
  - Hidden kindness rewards for being nice to minor characters.
  - Sudden sincere moments right after a joke.
- **Traditions**:
  - Mikulás and the Krampusz, the Advent wreath, szaloncukor and its empty wrappers.
  - Jézuska and distracting the kids on the 24th.
  - Fish soup and the stuffed cabbage war.
  - The Dec 25–26 relatives marathon and the dead week between the holidays.
  - Szilveszter: lentils, wieners, champagne, paper trumpets, the TV comedy show, the anthem, and the Szózat.
  - The January 1 hangover and resolutions.
  - The pig slaughter appears only as off-screen sausage-making.

## Content Boundaries
- **Allowed**:
  - Swearing in Sarcastic (bleeped) and in Savage (not bleeped).
  - Light bodily humor in Sarcastic and Savage.
  - Alcohol jokes in Sarcastic and Savage only.
- **Not allowed**:
  - Real politics or politicians.
  - Mocking religion (gentle jokes in a church setting are OK).
  - Animal harm.
  - Sad themes. The game is heart-warming through kindness, reconciliation, and togetherness, never through grief or loneliness.
- **Regional humor & stereotypes**: regional jokes (Alsóbejgli vs. Felsőbejgli, Budapest vs. the village, Pest vs. Buda) and Hungarian self-irony (such as national pessimism and the "whose stuffed cabbage is right" war) are in; jokes that demean ethnic groups are out.

## Production Order
1. Create the Starter Tier project (needs user acceptance of the Terms of Service).
2. Make art style mockups (a location scene, a hero sprite, the UI with meters). Pick one and lock that style.
3. Build the engine and systems, then write the content for all 14 heroes in 3 spice levels and 2 languages, then generate the art and audio.
4. Set up Firebase Auth and Firestore for the optional cloud save, write the security rules, and have them audited.
5. Deploy to Cloud Run and map the `.cloud.run` domain.
