import type { CustomDifficultySettings, MeterDelta, Meters } from '../types/game';
import { getMeterDrainMultiplier, getMeterGainMultiplier } from './difficulty';

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

/**
 * Applies a meter & karma delta scaled by difficulty settings:
 * - Negative effects (spending budget, gaining stress, losing harmony/spirit) scale with `meterDrain`.
 * - Positive effects (saving budget, reducing stress, gaining harmony/spirit) scale with `npcStrictness`.
 */
export function applyMeterDelta(
  current: Meters,
  currentKarma: number,
  delta: MeterDelta | undefined,
  difficulty: CustomDifficultySettings,
): { meters: Meters; karma: number; applied: MeterDelta } {
  if (!delta) {
    return { meters: { ...current }, karma: currentKarma, applied: {} };
  }

  const drainMult = getMeterDrainMultiplier(difficulty);
  const gainMult = getMeterGainMultiplier(difficulty);

  const scaleGoodBad = (raw: number | undefined, invert = false): number => {
    if (raw === undefined || raw === 0) return 0;
    const isBad = invert ? raw > 0 : raw < 0;
    const mult = isBad ? drainMult : gainMult;
    const scaled = Math.round(raw * mult);
    return scaled === 0 ? Math.sign(raw) : scaled;
  };

  const dBudget = scaleGoodBad(delta.budget, false);
  const dStress = scaleGoodBad(delta.stress, true); // Higher stress is bad
  const dHarmony = scaleGoodBad(delta.harmony, false);
  const dSpirit = scaleGoodBad(delta.spirit, false);
  const dKarma = delta.karma ? Math.round(delta.karma) : 0;

  const nextMeters: Meters = {
    budget: clamp(current.budget + dBudget, 0, 100),
    stress: clamp(current.stress + dStress, 0, 100),
    harmony: clamp(current.harmony + dHarmony, 0, 100),
    spirit: clamp(current.spirit + dSpirit, 0, 100),
  };

  const nextKarma = clamp(currentKarma + dKarma, -100, 100);

  return {
    meters: nextMeters,
    karma: nextKarma,
    applied: {
      ...(dBudget ? { budget: dBudget } : {}),
      ...(dStress ? { stress: dStress } : {}),
      ...(dHarmony ? { harmony: dHarmony } : {}),
      ...(dSpirit ? { spirit: dSpirit } : {}),
      ...(dKarma ? { karma: dKarma } : {}),
    },
  };
}

export function isDisasterState(meters: Meters): boolean {
  return meters.stress >= 95 || meters.harmony <= 5 || meters.budget <= 0;
}
