import { describe, expect, it } from 'vitest';
import { DEFAULT_UNLOCKED_HERO_IDS } from '../src/data/heroes';
import {
  createInitialSave,
  exportSaveCode,
  importSaveCode,
  validateSaveFile,
} from '../src/engine/saveSystem';

describe('saveSystem export/import and integrity checks', () => {
  it('round-trips a populated SaveFileV1 cleanly via checksummed code', () => {
    const save = createInitialSave(DEFAULT_UNLOCKED_HERO_IDS);
    save.settings.language = 'en';
    save.settings.spice = 'savage';
    save.meta.discoveredClues.push('clue_beigli_tag', 'clue_tree_platform');
    save.meta.unlockedAchievements.push('home_alone_ritual');
    save.meta.completedEndings['hero_01_christmas_manager'] = ['secret'];

    const code = exportSaveCode(save);
    expect(code.startsWith('BEIGLI1-')).toBe(true);

    const imported = importSaveCode(code);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.save.settings.language).toBe('en');
      expect(imported.save.settings.spice).toBe('savage');
      expect(imported.save.meta.discoveredClues).toEqual(['clue_beigli_tag', 'clue_tree_platform']);
      expect(imported.save.meta.completedEndings['hero_01_christmas_manager']).toEqual(['secret']);
    }
  });

  it('rejects tampered, truncated, or malformed save codes', () => {
    const save = createInitialSave(DEFAULT_UNLOCKED_HERO_IDS);
    const code = exportSaveCode(save);
    const tampered = `${code.slice(0, -2)}XX`;

    expect(importSaveCode(tampered)).toEqual({ ok: false, error: 'CHECKSUM_MISMATCH' });
    expect(importSaveCode('NOTACODE')).toEqual({ ok: false, error: 'INVALID_PREFIX' });
    expect(validateSaveFile({ version: 2 })).toBe(false);
  });
});
