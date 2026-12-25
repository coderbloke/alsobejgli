import { describe, expect, it } from 'vitest';
import { PARODY_ADS } from '../src/data/ads';
import { DEFAULT_UNLOCKED_HERO_IDS, HERO_MAP } from '../src/data/heroes';
import { HERO_01_STORY } from '../src/data/stories/hero01_christmas_manager';
import { GameEngine } from '../src/engine/gameEngine';
import { createInitialSave } from '../src/engine/saveSystem';

function makeEngine() {
  const save = createInitialSave(DEFAULT_UNLOCKED_HERO_IDS);
  // Keep deterministic RNG so random disasters never flake tests unless tested explicitly
  return new GameEngine(save, {
    heroes: HERO_MAP,
    stories: { [HERO_01_STORY.heroId]: HERO_01_STORY },
    ads: PARODY_ADS,
    rng: () => 0.99,
  });
}

describe('GameEngine Hero 1 complete playthroughs', () => {
  it('completes Hero 1 Secret Ending with clues, hidden kindness, item combination, and hero unlocks', () => {
    const engine = makeEngine();
    const start = engine.startHero('hero_01_christmas_manager');
    expect(start.ok).toBe(true);
    expect(start.introEntry?.kind).toBe('beigli');

    // 1. Panel Staircase: double-look Beigli, pick it up (discovers clue_beigli_tag)
    const look1 = engine.performVerb('hs_cursed_beigli', 'look');
    const look2 = engine.performVerb('hs_cursed_beigli', 'look');
    expect(look1.handled).toBe(true);
    expect(look2.entries[0].kind).toBe('beigli');

    const takeBeigli = engine.performVerb('hs_cursed_beigli', 'interact');
    expect(takeBeigli.handled).toBe(true);
    expect(engine.getActiveRun()?.inventory).toContain('cursed_beigli');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_beigli_tag');

    // Help Aunt Piroska (hidden kindness #1 -> gets warm_tea_thermos)
    const helpPiroska = engine.selectDialogueChoice('dlg_piroska', 'root', 'help_piroska');
    expect(helpPiroska.handled).toBe(true);
    expect(engine.getActiveRun()?.inventory).toContain('warm_tea_thermos');

    // 2. Travel to Tree Market: give warm tea to vendor -> VIP Nordmann Tree + hidden kindness #2 -> secret_saint achievement!
    engine.travelTo('ab_tree_market');
    const tradeTree = engine.performVerb('hs_tree_vendor', 'use', 'warm_tea_thermos');
    expect(tradeTree.handled).toBe(true);
    expect(engine.getActiveRun()?.inventory).toContain('nordmann_tree');
    expect(engine.getSave().meta.unlockedAchievements).toContain('secret_saint');

    // Inspect crumpled receipt -> clue_uncle_receipt
    engine.performVerb('hs_uncle_receipt', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_uncle_receipt');

    // Pet Cirmi -> kindness #3
    engine.performVerb('hs_market_cat', 'interact');
    expect(engine.getActiveRun()?.kindnessCount).toBe(3);

    // 3. Felsőbejgli Grand Market: expose tree fraud + buy Kalocsa paprika
    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_rival_tree', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_tree_platform');

    engine.performVerb('hs_spice_stall', 'interact');
    expect(engine.getActiveRun()?.inventory).toContain('paprika_spice');

    // 4. Felsőbejgli Supermarket: grab carp & sauerkraut + combine with paprika -> peace_cabbage_kit
    engine.travelTo('fb_supermarket');
    engine.performVerb('hs_last_cabbage', 'interact');
    const combine = engine.combineItems('cabbage_ingredients', 'paprika_spice');
    expect(combine.handled).toBe(true);
    expect(engine.getActiveRun()?.inventory).toContain('peace_cabbage_kit');
    expect(engine.getActiveRun()?.inventory).not.toContain('paprika_spice');

    // 5. Countryside Grandparents' House: watch Home Alone, mount tree, give peace kit, plate cursed beigli!
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_home_alone_tv', 'interact');
    expect(engine.getSave().meta.unlockedAchievements).toContain('home_alone_ritual');

    engine.performVerb('hs_tree_stand', 'use', 'nordmann_tree');
    engine.performVerb('hs_grandma_stove', 'use', 'peace_cabbage_kit');
    expect(engine.getSave().meta.unlockedAchievements).toContain('cabbage_diplomat');

    engine.performVerb('hs_festive_table', 'use', 'cursed_beigli');
    expect(engine.getActiveRun()?.flags).toContain('flag_beigli_loved');

    // Trigger finale via Grandma dialogue
    engine.selectDialogueChoice('dlg_grandma', 'root', 'start_christmas_eve_ready');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('secret');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_05_angel_intern');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_07_grandma');
    expect(engine.getSave().meta.unlockedAchievements).toContain('beigli_whisperer');
  });

  it('unlocks clue-gated dialogue choice at the Tree Vendor after uncovering Felsőbejgli tree fraud', () => {
    const engine = makeEngine();
    engine.startHero('hero_01_christmas_manager');

    // Before finding clue, show_feud_clue is hidden
    const nodeBefore = engine.getDialogueNode('dlg_tree_vendor')!;
    expect(
      engine.getAvailableDialogueChoices(nodeBefore).some((c) => c.id === 'show_feud_clue'),
    ).toBe(false);

    // Uncover tree fraud in Felsőbejgli
    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_rival_tree', 'interact');

    // Back at Tree Market, the secret clue choice is now unlocked!
    engine.travelTo('ab_tree_market');
    const nodeAfter = engine.getDialogueNode('dlg_tree_vendor')!;
    expect(
      engine.getAvailableDialogueChoices(nodeAfter).some((c) => c.id === 'show_feud_clue'),
    ).toBe(true);

    engine.selectDialogueChoice('dlg_tree_vendor', 'root', 'show_feud_clue');
    expect(engine.getActiveRun()?.inventory).toContain('nordmann_tree');
  });

  it('reaches Disaster ending when rushing Christmas Eve without preparation', () => {
    const engine = makeEngine();
    engine.startHero('hero_01_christmas_manager');
    engine.travelTo('cs_village_house');
    engine.selectDialogueChoice('dlg_grandma', 'root', 'rush_dinner_early');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('disaster');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_05_angel_intern');
  });

  it('reaches Heart-warming ending when tree and feast are ready without plating the cursed beigli', () => {
    const engine = makeEngine();
    engine.startHero('hero_01_christmas_manager');
    engine.selectDialogueChoice('dlg_piroska', 'root', 'help_piroska');
    engine.travelTo('ab_tree_market');
    engine.performVerb('hs_tree_vendor', 'use', 'warm_tea_thermos');
    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_spice_stall', 'interact');
    engine.travelTo('fb_supermarket');
    engine.performVerb('hs_last_cabbage', 'interact');
    engine.combineItems('cabbage_ingredients', 'paprika_spice');
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_tree_stand', 'use', 'nordmann_tree');
    engine.performVerb('hs_grandma_stove', 'use', 'peace_cabbage_kit');
    engine.selectDialogueChoice('dlg_grandma', 'root', 'start_christmas_eve_ready');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('heartwarming');
  });
});
