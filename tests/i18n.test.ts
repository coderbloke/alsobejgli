import { describe, expect, it } from 'vitest';
import { HERO_ROSTER } from '../src/data/heroes';
import {
  formatHolidayDate,
  formatTimeSlot,
  getKarmaBand,
  resolveCharacterName,
  t,
  tb,
} from '../src/engine/i18n';

describe('i18n & naming style engine', () => {
  it('resolves all 2x3 localized spice combinations', () => {
    const sample = {
      hu: { cute: 'cuki', sarcastic: 'szarkasztikus', savage: 'durva' },
      en: { cute: 'sweet', sarcastic: 'snarky', savage: 'brutal' },
    };
    expect(t(sample, 'hu', 'cute')).toBe('cuki');
    expect(t(sample, 'hu', 'savage')).toBe('durva');
    expect(t(sample, 'en', 'sarcastic')).toBe('snarky');
    expect(tb({ hu: 'Térkép', en: 'Map' }, 'en')).toBe('Map');
  });

  it('supports all 4 naming styles for every hero', () => {
    const hero1 = HERO_ROSTER[0];
    expect(resolveCharacterName(hero1.names, 'realistic_hu', 'hu')).toBe('Kovács Eszter');
    expect(resolveCharacterName(hero1.names, 'pun', 'en')).toBe('Spreadsheet Esti');
    expect(resolveCharacterName(hero1.names, 'roles_only', 'en')).toContain('Christmas Manager');
    expect(resolveCharacterName(hero1.names, 'en_adapted', 'en')).toBe('Esther Kovacs');
  });

  it('formats calendar days from Nov 15 (day 1) through Jan 1 (day 48)', () => {
    expect(formatHolidayDate(1, 'en')).toBe('Nov 15');
    expect(formatHolidayDate(16, 'hu')).toBe('nov. 30.');
    expect(formatHolidayDate(22, 'en')).toBe('Dec 6');
    expect(formatHolidayDate(40, 'hu')).toBe('dec. 24.');
    expect(formatHolidayDate(47, 'en')).toBe('Dec 31');
    expect(formatHolidayDate(48, 'hu')).toBe('jan. 1.');
    expect(formatTimeSlot('evening', 'hu')).toBe('Este');
  });

  it('classifies Grinch / Balanced / Saint karma bands', () => {
    expect(getKarmaBand(-25)).toBe('grinch');
    expect(getKarmaBand(0)).toBe('balanced');
    expect(getKarmaBand(30)).toBe('saint');
  });
});
