import type { HeroStory } from '../../types/game';
import { HERO_01_STORY } from './hero01_christmas_manager';
import { HERO_02_STORY } from './hero02_exhausted_parent';
import { HERO_03_STORY } from './hero03_single_person';
import { HERO_04_STORY } from './hero04_family_cat';

export const ALL_STORIES: Record<string, HeroStory> = {
  [HERO_01_STORY.heroId]: HERO_01_STORY,
  [HERO_02_STORY.heroId]: HERO_02_STORY,
  [HERO_03_STORY.heroId]: HERO_03_STORY,
  [HERO_04_STORY.heroId]: HERO_04_STORY,
};

export const PLAYABLE_STORY_LIST: HeroStory[] = Object.values(ALL_STORIES);
