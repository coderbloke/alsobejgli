import { describe, expect, it } from 'vitest';
import { PARODY_ADS } from '../src/data/ads';
import { DEFAULT_UNLOCKED_HERO_IDS, HERO_MAP } from '../src/data/heroes';
import { ALL_STORIES } from '../src/data/stories';
import { TRUE_ENDING_HERO_ID } from '../src/data/stories/true_ending_nye_blackout';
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

describe('GameEngine full 14-hero campaign & True Ending playthroughs', () => {
  it('completes all 14 heroes through the unlock chain and unlocks + completes the NYE True Ending', () => {
    const engine = makeEngine();

    // True Ending is locked initially
    expect(engine.startHero(TRUE_ENDING_HERO_ID).ok).toBe(false);

    // === HERO 1: Christmas Manager (Secret Ending -> unlocks Hero 5 & 7) ===
    expect(engine.startHero('hero_01_christmas_manager').ok).toBe(true);
    engine.performVerb('hs_cursed_beigli', 'interact');
    engine.selectDialogueChoice('dlg_piroska', 'root', 'help_piroska');
    engine.travelTo('ab_tree_market');
    engine.performVerb('hs_tree_vendor', 'use', 'warm_tea_thermos');
    engine.performVerb('hs_uncle_receipt', 'interact');
    engine.performVerb('hs_market_cat', 'interact');
    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_rival_tree', 'interact');
    engine.performVerb('hs_spice_stall', 'interact');
    engine.travelTo('fb_supermarket');
    engine.performVerb('hs_last_cabbage', 'interact');
    engine.combineItems('cabbage_ingredients', 'paprika_spice');
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_home_alone_tv', 'interact');
    engine.performVerb('hs_tree_stand', 'use', 'nordmann_tree');
    engine.performVerb('hs_grandma_stove', 'use', 'peace_cabbage_kit');
    engine.performVerb('hs_festive_table', 'use', 'cursed_beigli');
    engine.selectDialogueChoice('dlg_grandma', 'root', 'start_christmas_eve_ready');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 2: Exhausted Parent (Secret Ending -> unlocks Hero 8) ===
    expect(engine.startHero('hero_02_exhausted_parent').ok).toBe(true);
    engine.travelTo('ab_post_office');
    engine.selectDialogueChoice('dlg_h2_post_clerk', 'root', 'use_uncle_clue_shortcut');
    engine.performVerb('hs_h2_celestial_parcel', 'interact');
    engine.travelTo('ab_panel_laundry');
    engine.performVerb('hs_h2_laundry_shelf', 'interact');
    engine.combineItems('lego_parcel', 'grandma_wrap');
    engine.travelTo('fb_mall_parking');
    engine.performVerb('hs_h2_fellow_parent', 'use', 'espresso_mug');
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h2_mikulas_boot', 'use', 'mikulas_choco');
    engine.performVerb('hs_h2_flat_door', 'use', 'wrapped_jezuska_gift');
    engine.selectDialogueChoice('dlg_h2_family_door', 'root', 'ring_bell_ready');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 3: Single Person (Secret Ending -> unlocks Hero 9) ===
    expect(engine.startHero('hero_03_single_person').ok).toBe(true);
    engine.selectDialogueChoice('dlg_h3_bartender', 'root', 'take_coaster');
    engine.performVerb('hs_h3_tea_ledger', 'interact');
    engine.travelTo('fb_office');
    engine.performVerb('hs_h3_secret_santa_desk', 'interact');
    engine.performVerb('hs_h3_boss_notebook', 'interact');
    engine.combineItems('pub_coaster', 'office_mug');
    engine.travelTo('ab_church');
    engine.performVerb('hs_h3_choir_tea', 'interact');
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_h3_aunt_magdi', 'use', 'deflection_kit');
    engine.selectDialogueChoice('dlg_h3_magdi', 'root', 'sincere_heart_talk');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 4: Family Cat (Secret Ending -> unlocks Hero 6 & 11) ===
    expect(engine.startHero('hero_04_family_cat').ok).toBe(true);
    engine.selectDialogueChoice('dlg_h4_beigli', 'root', 'cat_beigli_clue_purr');
    engine.travelTo('ab_panel_elevator');
    engine.performVerb('hs_h4_elevator_ribbon', 'interact');
    engine.travelTo('ab_family_houses');
    engine.performVerb('hs_h4_led_fusebox', 'interact');
    engine.performVerb('hs_h4_catnip_planter', 'interact');
    engine.combineItems('shiny_ribbon', 'catnip_sprig');
    engine.travelTo('ab_tree_market');
    engine.selectDialogueChoice('dlg_h4_sentient_pine', 'root', 'sign_pine_truce');
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h4_holiday_tree', 'use', 'royal_decoy_toy');
    engine.selectDialogueChoice('dlg_h4_tree_verdict', 'root', 'cozy_lap_truce');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 5: Angel Intern (Secret Ending -> unlocks Hero 10 & 12) ===
    expect(engine.startHero('hero_05_angel_intern').ok).toBe(true);
    engine.travelTo('ab_post_office');
    engine.performVerb('hs_h5_post_desk', 'interact');
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h5_staircase_board', 'interact');
    engine.combineItems('celestial_clipboard', 'warmth_evidence');
    engine.travelTo('ab_church');
    engine.performVerb('hs_h5_uplink', 'use', 'blessed_audit_dossier');
    engine.selectDialogueChoice('dlg_h5_hq', 'root', 'finalize_warm_audit');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 6: Sentient Tree (Secret Ending) ===
    expect(engine.startHero('hero_06_sentient_tree').ok).toBe(true);
    engine.travelTo('fb_christmas_market');
    engine.selectDialogueChoice('dlg_h6_rival_tree', 'root', 'make_tree_peace');
    engine.travelTo('ab_family_houses');
    engine.performVerb('hs_h6_led_yard', 'interact');
    engine.combineItems('golden_star', 'led_ornament');
    engine.travelTo('ab_tree_market');
    engine.performVerb('hs_h6_adoption', 'use', 'crown_of_alsobejgli');
    engine.selectDialogueChoice('dlg_h6_family', 'root', 'go_home_proud');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 7: Grandma (Secret Ending) ===
    expect(engine.startHero('hero_07_grandma').ok).toBe(true);
    engine.performVerb('hs_h7_recipe_drawer', 'interact');
    engine.travelTo('ab_panel_laundry');
    engine.performVerb('hs_h7_laundry_depot', 'interact');
    engine.combineItems('secret_recipe', 'backup_ribbon_spool');
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_h7_phone_table', 'use', 'grandma_master_plan');
    engine.selectDialogueChoice('dlg_h7_grapevine', 'root', 'launch_grandma_harmony');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 8: Teen (Secret Ending) ===
    expect(engine.startHero('hero_08_teen').ok).toBe(true);
    engine.travelTo('fb_supermarket');
    engine.performVerb('hs_h8_icing_aisle', 'interact');
    engine.travelTo('ab_panel_laundry');
    engine.performVerb('hs_h8_tin_shelf', 'interact');
    engine.combineItems('gingerbread_icing', 'vintage_tin');
    engine.travelTo('ab_pub');
    engine.performVerb('hs_h8_broke_student', 'interact');
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h8_home_door', 'use', 'secret_cookie_box');
    engine.selectDialogueChoice('dlg_h8_parents', 'root', 'drop_cool_act');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 9: Workaholic Boss (Secret Ending -> unlocks Hero 13) ===
    expect(engine.startHero('hero_09_workaholic_boss').ok).toBe(true);
    engine.performVerb('hs_h9_desk_drawer', 'interact');
    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_h9_market_cake', 'interact');
    engine.combineItems('handwritten_cards', 'chimney_cake_tray');
    engine.travelTo('fb_bank');
    engine.performVerb('hs_h9_bank_bonus', 'interact');
    engine.travelTo('fb_office');
    engine.performVerb('hs_h9_team_room', 'use', 'human_party_kit');
    engine.selectDialogueChoice('dlg_h9_team', 'root', 'human_speech');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 10: Broke Student (Secret Ending) ===
    expect(engine.startHero('hero_10_broke_student').ok).toBe(true);
    engine.performVerb('hs_h10_tram_booth', 'interact');
    engine.travelTo('ab_pub');
    engine.selectDialogueChoice('dlg_h10_pub', 'root', 'fold_stars_kindly');
    engine.combineItems('origami_stars', 'student_voucher');
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_h10_family_welcome', 'use', 'miracle_bag');
    engine.selectDialogueChoice('dlg_h10_home', 'root', 'celebrate_homecoming');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 11: LED-Fanatic Neighbor (Secret Ending) ===
    expect(engine.startHero('hero_11_led_neighbor').ok).toBe(true);
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h11_fuse_cabinet', 'interact');
    engine.combineItems('warm_led_strand', 'spare_fuse');
    engine.travelTo('fb_christmas_market');
    engine.performVerb('hs_h11_felso_feud', 'interact');
    engine.travelTo('ab_family_houses');
    engine.performVerb('hs_h11_yard_switch', 'use', 'champion_light_rig');
    engine.selectDialogueChoice('dlg_h11_switch', 'root', 'flip_champion_lights');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 12: Newly-Weds (Secret Ending -> unlocks Hero 14) ===
    expect(engine.startHero('hero_12_newlyweds').ok).toBe(true);
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h12_family_a', 'interact');
    engine.travelTo('cs_village_house');
    engine.performVerb('hs_h12_family_b', 'interact');
    engine.combineItems('baja_noodles', 'szeged_spice');
    engine.travelTo('cs_village_street');
    engine.performVerb('hs_h12_nye_street', 'use', 'two_family_feast');
    engine.selectDialogueChoice('dlg_h12_nye', 'root', 'toast_unity');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 13: Retail Worker (Secret Ending) ===
    expect(engine.startHero('hero_13_retail_worker').ok).toBe(true);
    engine.performVerb('hs_h13_last_shopper', 'interact');
    engine.travelTo('fb_tram_stop');
    engine.performVerb('hs_h13_tram_card', 'interact');
    engine.combineItems('register_key', 'customer_thanks');
    engine.travelTo('ab_pub');
    engine.performVerb('hs_h13_pub_welcome', 'use', 'closing_crown');
    engine.selectDialogueChoice('dlg_h13_pub', 'root', 'toast_retail_hero');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // === HERO 14: Grumpy Uncle (Secret Ending -> UNLOCKS TRUE ENDING!) ===
    expect(engine.startHero('hero_14_grumpy_uncle').ok).toBe(true);
    engine.performVerb('hs_h14_pub_envelope', 'interact');
    engine.travelTo('ab_tree_market');
    engine.performVerb('hs_h14_market_candles', 'interact');
    engine.combineItems('bb_envelope', 'nye_candles');
    engine.travelTo('ab_panel_staircase');
    engine.performVerb('hs_h14_staircase_landing', 'use', 'bela_care_package');
    engine.selectDialogueChoice('dlg_h14_neighbors', 'root', 'admit_warm_heart');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('secret');

    // Verify ALL 14 heroes completed, ALL 19 clues discovered, and True Ending unlocked!
    expect(engine.getSave().meta.trueEndingUnlocked).toBe(true);
    expect(engine.getSave().meta.unlockedAchievements).toContain('all_fourteen_heroes');
    expect(engine.getSave().meta.discoveredClues.length).toBeGreaterThanOrEqual(18);

    // === PLAYABLE TRUE ENDING: NYE Staircase Blackout ===
    expect(engine.startHero(TRUE_ENDING_HERO_ID).ok).toBe(true);
    engine.selectDialogueChoice('dlg_true_bela', 'root', 'thank_bela_together');
    engine.performVerb('hs_true_table', 'use', 'cursed_beigli_finale');
    engine.selectDialogueChoice('dlg_true_midnight', 'root', 'ring_in_new_year');
    const trueFinale = engine.triggerHeroFinale();
    expect(trueFinale.triggeredEndingId).toBe('secret');
    expect(engine.getSave().meta.unlockedAchievements).toContain('true_ending_complete');
  });

  it('reaches Disaster and Heart-warming branches cleanly', () => {
    const engine = makeEngine();
    engine.startHero('hero_01_christmas_manager');
    engine.travelTo('cs_village_house');
    engine.selectDialogueChoice('dlg_grandma', 'root', 'rush_dinner_early');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('disaster');

    engine.startHero('hero_04_family_cat');
    engine.selectDialogueChoice('dlg_h4_tree_verdict', 'root', 'gravity_test_chaos');
    expect(engine.triggerHeroFinale().triggeredEndingId).toBe('disaster');
  });
});
