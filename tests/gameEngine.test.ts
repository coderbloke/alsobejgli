import { describe, expect, it } from 'vitest';
import { PARODY_ADS } from '../src/data/ads';
import { DEFAULT_UNLOCKED_HERO_IDS, HERO_MAP } from '../src/data/heroes';
import { ALL_STORIES } from '../src/data/stories';
import { GameEngine } from '../src/engine/gameEngine';
import { createInitialSave } from '../src/engine/saveSystem';

function makeEngine() {
  const save = createInitialSave(DEFAULT_UNLOCKED_HERO_IDS);
  return new GameEngine(save, {
    heroes: HERO_MAP,
    stories: ALL_STORIES,
    ads: PARODY_ADS,
    rng: () => 0.99,
  });
}

describe('GameEngine Hero 1–4 complete playthroughs & cross-hero secrets', () => {
  it('completes Hero 1 Secret Ending with clues, hidden kindness, item combination, and hero unlocks', () => {
    const engine = makeEngine();
    const start = engine.startHero('hero_01_christmas_manager');
    expect(start.ok).toBe(true);
    expect(start.introEntry?.kind).toBe('beigli');

    const look1 = engine.performVerb('hs_cursed_beigli', 'look');
    const look2 = engine.performVerb('hs_cursed_beigli', 'look');
    expect(look1.handled).toBe(true);
    expect(look2.entries[0].kind).toBe('beigli');

    engine.performVerb('hs_cursed_beigli', 'interact');
    expect(engine.getActiveRun()?.inventory).toContain('cursed_beigli');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_beigli_tag');

    engine.selectDialogueChoice('dlg_piroska', 'root', 'help_piroska');
    expect(engine.getActiveRun()?.inventory).toContain('warm_tea_thermos');

    engine.travelTo('ab_tree_market');
    engine.performVerb('hs_tree_vendor', 'use', 'warm_tea_thermos');
    expect(engine.getActiveRun()?.inventory).toContain('nordmann_tree');
    expect(engine.getSave().meta.unlockedAchievements).toContain('secret_saint');

    engine.performVerb('hs_uncle_receipt', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_uncle_receipt');

    engine.performVerb('hs_market_cat', 'interact');
    expect(engine.getActiveRun()?.kindnessCount).toBe(3);

    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_rival_tree', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_tree_platform');

    engine.performVerb('hs_spice_stall', 'interact');
    engine.travelTo('fb_supermarket');
    engine.performVerb('hs_last_cabbage', 'interact');
    engine.combineItems('cabbage_ingredients', 'paprika_spice');
    expect(engine.getActiveRun()?.inventory).toContain('peace_cabbage_kit');

    engine.travelTo('cs_village_house');
    engine.performVerb('hs_home_alone_tv', 'interact');
    expect(engine.getSave().meta.unlockedAchievements).toContain('home_alone_ritual');

    engine.performVerb('hs_tree_stand', 'use', 'nordmann_tree');
    engine.performVerb('hs_grandma_stove', 'use', 'peace_cabbage_kit');
    expect(engine.getSave().meta.unlockedAchievements).toContain('cabbage_diplomat');

    engine.performVerb('hs_festive_table', 'use', 'cursed_beigli');
    engine.selectDialogueChoice('dlg_grandma', 'root', 'start_christmas_eve_ready');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('secret');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_05_angel_intern');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_07_grandma');
  });

  it('completes Hero 2 (Exhausted Parent) Secret Ending and uses cross-hero clue shortcut', () => {
    const engine = makeEngine();
    // Seed Hero 1's clue_uncle_receipt to verify cross-hero shortcut in Hero 2
    engine.getSave().meta.discoveredClues.push('clue_uncle_receipt');

    expect(engine.startHero('hero_02_exhausted_parent').ok).toBe(true);

    // Post Office: use Uncle Béla clue shortcut + inspect celestial parcel
    engine.travelTo('ab_post_office');
    const postNode = engine.getDialogueNode('dlg_h2_post_clerk')!;
    expect(
      engine.getAvailableDialogueChoices(postNode).some((c) => c.id === 'use_uncle_clue_shortcut'),
    ).toBe(true);
    engine.selectDialogueChoice('dlg_h2_post_clerk', 'root', 'use_uncle_clue_shortcut');
    expect(engine.getActiveRun()?.inventory).toContain('lego_parcel');
    expect(engine.getSave().meta.unlockedAchievements).toContain('queue_survivor');

    engine.performVerb('hs_h2_celestial_parcel', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_post_office_parcel');

    // Laundry room: grab Grandma wrap + extra Mikulás chocolate, combine with LEGO parcel
    engine.travelTo('ab_panel_laundry');
    engine.performVerb('hs_h2_laundry_shelf', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_laundry_stash');

    engine.combineItems('lego_parcel', 'grandma_wrap');
    expect(engine.getActiveRun()?.inventory).toContain('wrapped_jezuska_gift');

    // Mall parking: share espresso with fellow exhausted parent -> silver bell!
    engine.travelTo('fb_mall_parking');
    engine.performVerb('hs_h2_fellow_parent', 'use', 'espresso_mug');

    // Staircase: fill neighbor kid's Mikulás boot + deliver wrapped gift + ring Jézuska bell!
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h2_mikulas_boot', 'use', 'mikulas_choco');
    engine.performVerb('hs_h2_flat_door', 'use', 'wrapped_jezuska_gift');
    engine.selectDialogueChoice('dlg_h2_family_door', 'root', 'ring_bell_ready');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('secret');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_08_teen');
  });

  it('completes Hero 3 (Single Person) Secret Ending with deflection kit, church kindness, and clues', () => {
    const engine = makeEngine();
    expect(engine.startHero('hero_03_single_person').ok).toBe(true);

    // Pub: grab coaster + read Uncle Béla's community tea ledger
    engine.selectDialogueChoice('dlg_h3_bartender', 'root', 'take_coaster');
    engine.performVerb('hs_h3_tea_ledger', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_pub_tab');

    // Office: grab Secret Santa mug + discover boss thank-you draft -> combine into deflection_kit
    engine.travelTo('fb_office');
    engine.performVerb('hs_h3_secret_santa_desk', 'interact');
    engine.performVerb('hs_h3_boss_notebook', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_office_kpi');

    engine.combineItems('pub_coaster', 'office_mug');
    expect(engine.getActiveRun()?.inventory).toContain('deflection_kit');

    // Church Square: hidden kindness helping pour tea
    engine.travelTo('ab_church');
    engine.performVerb('hs_h3_choir_tea', 'interact');

    // Countryside: deflect Aunt Magdi + sincere heart talk -> Secret Ending!
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_h3_aunt_magdi', 'use', 'deflection_kit');
    expect(engine.getSave().meta.unlockedAchievements).toContain('marriage_dodger');

    engine.selectDialogueChoice('dlg_h3_magdi', 'root', 'sincere_heart_talk');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('secret');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_09_workaholic_boss');
  });

  it('completes Hero 4 (Family Cat) Secret Ending and Disaster ending cleanly', () => {
    const engine = makeEngine();
    engine.getSave().meta.discoveredClues.push('clue_beigli_tag');
    expect(engine.startHero('hero_04_family_cat').ok).toBe(true);

    // Staircase: use Hero 1 clue to comfort the Beigli
    engine.selectDialogueChoice('dlg_h4_beigli', 'root', 'cat_beigli_clue_purr');

    // Elevator: grab shiny ribbon
    engine.travelTo('ab_panel_elevator');
    engine.performVerb('hs_h4_elevator_ribbon', 'interact');

    // Family houses: inspect 40,000-LED fusebox + grab catnip -> combine into royal_decoy_toy
    engine.travelTo('ab_family_houses');
    engine.performVerb('hs_h4_led_fusebox', 'interact');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_fusebox_key');
    engine.performVerb('hs_h4_catnip_planter', 'interact');

    engine.combineItems('shiny_ribbon', 'catnip_sprig');
    expect(engine.getActiveRun()?.inventory).toContain('royal_decoy_toy');

    // Tree Market: sign pine truce with the Whispering Nordmann Fir
    engine.travelTo('ab_tree_market');
    engine.selectDialogueChoice('dlg_h4_sentient_pine', 'root', 'sign_pine_truce');
    expect(engine.getSave().meta.discoveredClues).toContain('clue_sentient_pine');

    // Staircase: use royal decoy toy + choose peaceful monarch -> Secret Ending!
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h4_holiday_tree', 'use', 'royal_decoy_toy');
    expect(engine.getSave().meta.unlockedAchievements).toContain('gravity_scientist');

    engine.selectDialogueChoice('dlg_h4_tree_verdict', 'root', 'cozy_lap_truce');
    const finale = engine.triggerHeroFinale();
    expect(finale.triggeredEndingId).toBe('secret');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_06_sentient_tree');
    expect(engine.getSave().meta.unlockedHeroIds).toContain('hero_11_led_neighbor');

    // Also test Chaos Gravity Test -> Disaster Ending
    engine.startHero('hero_04_family_cat');
    engine.selectDialogueChoice('dlg_h4_tree_verdict', 'root', 'gravity_test_chaos');
    const chaosFinale = engine.triggerHeroFinale();
    expect(chaosFinale.triggeredEndingId).toBe('disaster');
  });

  it('reaches Hero 1 Disaster and Heart-warming endings cleanly', () => {
    const engine = makeEngine();
    engine.startHero('hero_01_christmas_manager');
    engine.travelTo('cs_village_house');
    engine.selectDialogueChoice('dlg_grandma', 'root', 'rush_dinner_early');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('disaster');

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
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('heartwarming');
  });
});
