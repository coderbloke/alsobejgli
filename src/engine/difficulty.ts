import type { CustomDifficultySettings, DifficultyPreset, GameSettings } from '../types/game';

export const DIFFICULTY_PRESETS: Record<
  Exclude<DifficultyPreset, 'custom'>,
  CustomDifficultySettings
> = {
  relaxed: {
    hints: 2,
    puzzleComplexity: 0,
    timePressure: 0,
    meterDrain: 0,
    npcStrictness: 0,
    disasterFrequency: 0,
  },
  normal: {
    hints: 1,
    puzzleComplexity: 1,
    timePressure: 1,
    meterDrain: 1,
    npcStrictness: 1,
    disasterFrequency: 1,
  },
  hard: {
    hints: 0,
    puzzleComplexity: 2,
    timePressure: 2,
    meterDrain: 2,
    npcStrictness: 2,
    disasterFrequency: 1,
  },
  hungarian_family_christmas: {
    hints: 0,
    puzzleComplexity: 2,
    timePressure: 2,
    meterDrain: 2,
    npcStrictness: 2,
    disasterFrequency: 2,
  },
};

export function resolveDifficultySettings(
  preset: DifficultyPreset,
  custom: CustomDifficultySettings,
): CustomDifficultySettings {
  if (preset === 'custom') {
    return { ...custom };
  }
  return { ...DIFFICULTY_PRESETS[preset] };
}

export function getMeterDrainMultiplier(settings: CustomDifficultySettings): number {
  if (settings.meterDrain === 0) return 0.65;
  if (settings.meterDrain === 2) return 1.45;
  return 1.0;
}

export function getMeterGainMultiplier(settings: CustomDifficultySettings): number {
  if (settings.npcStrictness === 0) return 1.2;
  if (settings.npcStrictness === 2) return 0.85;
  return 1.0;
}

export function getActionsPerSlot(settings: CustomDifficultySettings): number | null {
  if (settings.timePressure === 0) return null; // Relaxed: goal-driven only
  if (settings.timePressure === 1) return 4;
  return 2; // Hard: strict slots
}

export function getDisasterProbability(settings: CustomDifficultySettings): number {
  if (settings.disasterFrequency === 0) return 0;
  if (settings.disasterFrequency === 1) return 0.14;
  return 0.3;
}

export function shouldTriggerDisaster(
  settings: CustomDifficultySettings,
  rng: () => number = Math.random,
): boolean {
  const prob = getDisasterProbability(settings);
  if (prob <= 0) return false;
  return rng() < prob;
}

export function createDefaultSettings(): GameSettings {
  return {
    language: 'hu',
    spice: 'sarcastic',
    controls: 'smart_tap',
    namingStyle: 'realistic_hu',
    textSize: 'medium',
    textSpeed: 'normal',
    skipDialogue: false,
    hotspotHighlighter: false,
    reducedMotion: false,
    musicStyle: 'chiptune',
    ambienceEnabled: true,
    sfxEnabled: true,
    ttsEnabled: false,
    difficultyPreset: 'normal',
    customDifficulty: { ...DIFFICULTY_PRESETS.normal },
  };
}
