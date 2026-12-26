/**
 * Locked Phase 2–3 Visual Style Specification:
 * "Cozy Storybook Hungarian Winter" — warm pine shadows, golden lantern highlights,
 * paprika red accents, soft parchment cards, and expressive chibi-storybook sprites
 * for all 14 heroes + the New Year's Eve True Ending ensemble.
 */
export interface HeroSpritePalette {
  coat: number;
  scarf: number;
  accent: number;
  skin: number;
  isCat?: boolean;
  isTree?: boolean;
  hasHalo?: boolean;
}

export const LOCKED_STYLE_PALETTE = {
  outlineDark: 0x16110e,
  warmLantern: 0xffd778,
  snowTint: 0xebf3fa,
  paprikaRed: 0xc94130,
  pineDeep: 0x173c2d,
  brassGold: 0xeab34b,
  windowGlow: 0xffe494,
} as const;

export const HERO_SPRITE_PALETTES: Record<string, HeroSpritePalette> = {
  hero_01_christmas_manager: { coat: 0xa83232, scarf: 0xf4d58d, accent: 0xffe6a7, skin: 0xf5cfb3 },
  hero_02_exhausted_parent: { coat: 0x2c4a6b, scarf: 0xd96b43, accent: 0xf2e8cf, skin: 0xf0c7a8 },
  hero_03_single_person: { coat: 0x2a6f5b, scarf: 0xe63946, accent: 0xf7d070, skin: 0xf3cab0 },
  hero_04_family_cat: { coat: 0xd9822b, scarf: 0xc9302c, accent: 0xffe5b4, skin: 0xe89c4c, isCat: true },
  hero_05_angel_intern: { coat: 0xeef5fc, scarf: 0xffd166, accent: 0xffe699, skin: 0xf8d8c0, hasHalo: true },
  hero_06_sentient_tree: { coat: 0x1f6b47, scarf: 0xc94130, accent: 0xffd449, skin: 0x5c3d28, isTree: true },
  hero_07_grandma: { coat: 0x7b3f5e, scarf: 0xf5e6cc, accent: 0xeab34b, skin: 0xf2ccb0 },
  hero_08_teen: { coat: 0x262936, scarf: 0x9b5de5, accent: 0xf15bb5, skin: 0xf5d0b5 },
  hero_09_workaholic_boss: { coat: 0x24344d, scarf: 0xb88424, accent: 0xe2e8f0, skin: 0xf0c8aa },
  hero_10_broke_student: { coat: 0x5a7352, scarf: 0xe9c46a, accent: 0xf4a261, skin: 0xf3ccb0 },
  hero_11_led_neighbor: { coat: 0x3b4f7a, scarf: 0x00f5d4, accent: 0xffd166, skin: 0xf0c6a6 },
  hero_12_newlyweds: { coat: 0x9e3b4c, scarf: 0xfff1d0, accent: 0xffd166, skin: 0xf6d2b6 },
  hero_13_retail_worker: { coat: 0x236477, scarf: 0xe76f51, accent: 0xf4d35e, skin: 0xf5ceb2 },
  hero_14_grumpy_uncle: { coat: 0x5c4738, scarf: 0xb9382c, accent: 0xeab34b, skin: 0xebc1a2 },
  true_ending_nye_blackout: { coat: 0x1d3557, scarf: 0xffd166, accent: 0xffb703, skin: 0xf5cfb3 },
};

export function getHeroSpritePalette(heroId: string): HeroSpritePalette {
  return (
    HERO_SPRITE_PALETTES[heroId] ?? {
      coat: 0x456990,
      scarf: 0xf4c553,
      accent: 0xfff3d6,
      skin: 0xf3cab0,
    }
  );
}
