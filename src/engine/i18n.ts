import type {
  BilingualText,
  CharacterNameVariants,
  Language,
  LocalizedText,
  NamingStyle,
  SpiceLevel,
} from '../types/game';

/**
 * Resolves a 2×3 localized spice text entry cleanly.
 */
export function t(text: LocalizedText, language: Language, spice: SpiceLevel): string {
  return text[language][spice];
}

/**
 * Resolves a simple bilingual label (UI chrome, place names, item names).
 */
export function tb(text: BilingualText, language: Language): string {
  return text[language];
}

/**
 * Resolves a character's display name according to the active naming style and language.
 */
export function resolveCharacterName(
  variants: CharacterNameVariants,
  namingStyle: NamingStyle,
  language: Language,
): string {
  return variants[namingStyle][language];
}

/**
 * Formats a calendar day index (1 = Nov 15 .. 48 = Jan 1) in Hungarian or English.
 */
export function formatHolidayDate(dayIndex: number, language: Language): string {
  const clamped = Math.max(1, Math.min(48, Math.floor(dayIndex)));
  // Day 1 = Nov 15; Nov has 30 days (1..16 = Nov 15..30), Dec has 31 days (17..47 = Dec 1..31), 48 = Jan 1
  if (clamped <= 16) {
    const d = 14 + clamped;
    return language === 'hu' ? `nov. ${d}.` : `Nov ${d}`;
  }
  if (clamped <= 47) {
    const d = clamped - 16;
    return language === 'hu' ? `dec. ${d}.` : `Dec ${d}`;
  }
  return language === 'hu' ? 'jan. 1.' : 'Jan 1';
}

export function formatTimeSlot(
  slot: 'morning' | 'afternoon' | 'evening',
  language: Language,
): string {
  const labels = {
    morning: { hu: 'Reggel', en: 'Morning' },
    afternoon: { hu: 'Délután', en: 'Afternoon' },
    evening: { hu: 'Este', en: 'Evening' },
  } as const;
  return labels[slot][language];
}

export function getKarmaBand(karma: number): 'grinch' | 'balanced' | 'saint' {
  if (karma <= -15) return 'grinch';
  if (karma >= 15) return 'saint';
  return 'balanced';
}
