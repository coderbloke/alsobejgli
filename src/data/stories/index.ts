import type { HeroStory } from '../../types/game';
import { HERO_01_STORY } from './hero01_christmas_manager';
import { HERO_02_STORY } from './hero02_exhausted_parent';
import { HERO_03_STORY } from './hero03_single_person';
import { HERO_04_STORY } from './hero04_family_cat';
import { HERO_05_STORY } from './hero05_angel_intern';
import { HERO_06_STORY } from './hero06_sentient_tree';
import { HERO_07_STORY } from './hero07_grandma';
import { HERO_08_STORY } from './hero08_teen';
import { HERO_09_STORY } from './hero09_workaholic_boss';
import { HERO_10_STORY } from './hero10_broke_student';
import { HERO_11_STORY } from './hero11_led_neighbor';
import { HERO_12_STORY } from './hero12_newlyweds';
import { HERO_13_STORY } from './hero13_retail_worker';
import { HERO_14_STORY } from './hero14_grumpy_uncle';
import { TRUE_ENDING_STORY } from './true_ending_nye_blackout';

export const ALL_STORIES: Record<string, HeroStory> = {
  [HERO_01_STORY.heroId]: HERO_01_STORY,
  [HERO_02_STORY.heroId]: HERO_02_STORY,
  [HERO_03_STORY.heroId]: HERO_03_STORY,
  [HERO_04_STORY.heroId]: HERO_04_STORY,
  [HERO_05_STORY.heroId]: HERO_05_STORY,
  [HERO_06_STORY.heroId]: HERO_06_STORY,
  [HERO_07_STORY.heroId]: HERO_07_STORY,
  [HERO_08_STORY.heroId]: HERO_08_STORY,
  [HERO_09_STORY.heroId]: HERO_09_STORY,
  [HERO_10_STORY.heroId]: HERO_10_STORY,
  [HERO_11_STORY.heroId]: HERO_11_STORY,
  [HERO_12_STORY.heroId]: HERO_12_STORY,
  [HERO_13_STORY.heroId]: HERO_13_STORY,
  [HERO_14_STORY.heroId]: HERO_14_STORY,
  [TRUE_ENDING_STORY.heroId]: TRUE_ENDING_STORY,
};

export const PLAYABLE_STORY_LIST: HeroStory[] = Object.values(ALL_STORIES);
