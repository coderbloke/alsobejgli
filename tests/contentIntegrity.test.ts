import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { PARODY_ADS } from '../src/data/ads';
import { HERO_ROSTER } from '../src/data/heroes';
import { NEIGHBORHOOD_SECRETS } from '../src/data/secrets';
import { PLAYABLE_STORY_LIST } from '../src/data/stories';
import { TRUE_ENDING_META } from '../src/data/stories/true_ending_nye_blackout';
import { ALL_LOCATION_IDS, WORLD_LOCATIONS } from '../src/data/world';
import {
  type ContentValidationIssue,
  validateHeroStory,
  validateLocalizedText,
} from '../src/engine/contentValidator';
import { RANDOM_DISASTERS } from '../src/engine/gameEngine';
import { FIXED_HOLIDAY_EVENTS } from '../src/engine/timeSystem';

describe('content integrity & DESIGN.md compliance (all 14 heroes + True Ending)', () => {
  it('defines all 14 heroes with 4 unlocked by default and all 14 + True Ending playable', () => {
    expect(HERO_ROSTER).toHaveLength(14);
    const unlocked = HERO_ROSTER.filter((h) => h.unlockedByDefault);
    expect(unlocked).toHaveLength(4);
    const playable = HERO_ROSTER.filter((h) => h.playableInCurrentBuild);
    expect(playable).toHaveLength(14);
    // 14 main heroes + 1 playable True Ending finale = 15 stories
    expect(PLAYABLE_STORY_LIST).toHaveLength(15);
  });

  it('covers Alsóbejgli, Felsőbejgli, Countryside, and all DESIGN.md locations', () => {
    const regions = new Set(Object.values(WORLD_LOCATIONS).map((l) => l.region));
    expect(regions).toEqual(new Set(['alsobejgli', 'felsobejgli', 'countryside']));
    expect(ALL_LOCATION_IDS.length).toBeGreaterThanOrEqual(15);
  });

  it('validates all 14 hero stories and the True Ending across all 6 (2 languages × 3 spice) variants and content boundaries', () => {
    const validLocs = new Set(ALL_LOCATION_IDS);
    for (const story of PLAYABLE_STORY_LIST) {
      const issues = validateHeroStory(story, validLocs);
      expect(issues, `Validation issues in ${story.heroId}`).toEqual([]);
    }
  });

  it('validates every world subtitle, hero tagline, True Ending tagline, secret clue, achievement, ad, holiday event, and disaster', () => {
    const issues: ContentValidationIssue[] = [];

    for (const loc of Object.values(WORLD_LOCATIONS)) {
      validateLocalizedText(loc.subtitle, `world.${loc.id}.subtitle`, issues);
    }
    for (const hero of [...HERO_ROSTER, TRUE_ENDING_META]) {
      validateLocalizedText(hero.tagline, `hero.${hero.id}.tagline`, issues);
    }
    for (const clue of NEIGHBORHOOD_SECRETS) {
      validateLocalizedText(clue.summary, `secret.${clue.id}.summary`, issues);
    }
    for (const ach of ACHIEVEMENTS) {
      validateLocalizedText(ach.description, `achievement.${ach.id}.description`, issues);
    }
    for (const ad of PARODY_ADS) {
      validateLocalizedText(ad.copy, `ad.${ad.id}.copy`, issues);
    }
    for (const evt of FIXED_HOLIDAY_EVENTS) {
      validateLocalizedText(evt.description, `holiday.${evt.id}.description`, issues);
    }
    for (const dis of RANDOM_DISASTERS) {
      validateLocalizedText(dis.text, `disaster.${dis.id}.text`, issues);
    }

    expect(issues).toEqual([]);
  });
});
