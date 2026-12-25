/**
 * Locked Phase 2 Visual Style Specification:
 * "Cozy Storybook Hungarian Winter" — warm pine shadows, golden lantern highlights,
 * paprika red accents, soft parchment cards, and expressive chibi-storybook hero sprites.
 */
export interface HeroSpritePalette {
  coat: number;
  scarf: number;
  accent: number;
  skin: number;
  isCat?: boolean;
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
  hero_01_christmas_manager: {
    coat: 0xa83232,
    scarf: 0xf4d58d,
    accent: 0xffe6a7,
    skin: 0xf5cfb3,
  },
  hero_02_exhausted_parent: {
    coat: 0x2c4a6b,
    scarf: 0xd96b43,
    accent: 0xf2e8cf,
    skin: 0xf0c7a8,
  },
  hero_03_single_person: {
    coat: 0x2a6f5b,
    scarf: 0xe63946,
    accent: 0xf7d070,
    skin: 0xf3cab0,
  },
  hero_04_family_cat: {
    coat: 0xd9822b,
    scarf: 0xc9302c,
    accent: 0xffe5b4,
    skin: 0xe89c4c,
    isCat: true,
  },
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
