import { describe, expect, it } from 'vitest';
import {
  DIFFICULTY_PRESETS,
  getActionsPerSlot,
  getDisasterProbability,
  resolveDifficultySettings,
  shouldTriggerDisaster,
} from '../src/engine/difficulty';
import { applyMeterDelta, isDisasterState } from '../src/engine/meters';
import { advanceActionTime, advanceGoalTime, createInitialCalendar } from '../src/engine/timeSystem';

describe('difficulty, meters, and calendar systems', () => {
  it('applies presets and custom 6-axis overrides accurately', () => {
    const relaxed = resolveDifficultySettings('relaxed', DIFFICULTY_PRESETS.hard);
    expect(relaxed.timePressure).toBe(0);
    expect(getActionsPerSlot(relaxed)).toBeNull();
    expect(getDisasterProbability(relaxed)).toBe(0);

    const hfc = resolveDifficultySettings('hungarian_family_christmas', DIFFICULTY_PRESETS.relaxed);
    expect(hfc.disasterFrequency).toBe(2);
    expect(getActionsPerSlot(hfc)).toBe(2);
    expect(shouldTriggerDisaster(hfc, () => 0.1)).toBe(true);
    expect(shouldTriggerDisaster(relaxed, () => 0.0)).toBe(false);

    const custom = resolveDifficultySettings('custom', {
      hints: 2,
      puzzleComplexity: 1,
      timePressure: 2,
      meterDrain: 0,
      npcStrictness: 2,
      disasterFrequency: 1,
    });
    expect(custom.hints).toBe(2);
    expect(custom.meterDrain).toBe(0);
  });

  it('scales meter drain and gain according to difficulty and clamps 0..100', () => {
    const base = { budget: 50, stress: 50, harmony: 50, spirit: 50 };
    const relaxedRes = applyMeterDelta(
      base,
      0,
      { budget: -20, stress: 20, harmony: 10, karma: 15 },
      DIFFICULTY_PRESETS.relaxed,
    );
    const hardRes = applyMeterDelta(
      base,
      0,
      { budget: -20, stress: 20, harmony: 10, karma: 15 },
      DIFFICULTY_PRESETS.hard,
    );

    expect(relaxedRes.meters.budget).toBeGreaterThan(hardRes.meters.budget);
    expect(relaxedRes.meters.stress).toBeLessThan(hardRes.meters.stress);
    expect(relaxedRes.meters.harmony).toBeGreaterThan(hardRes.meters.harmony);
    expect(relaxedRes.karma).toBe(15);

    const crashed = applyMeterDelta(base, 0, { stress: 90 }, DIFFICULTY_PRESETS.normal);
    expect(crashed.meters.stress).toBe(100);
    expect(isDisasterState(crashed.meters)).toBe(true);
  });

  it('keeps time static on actions in Relaxed mode, and advances slots/days in Hard mode', () => {
    let cal = createInitialCalendar(39); // Dec 23
    const relaxedStep = advanceActionTime(cal, DIFFICULTY_PRESETS.relaxed);
    expect(relaxedStep.calendar.day).toBe(39);
    expect(relaxedStep.calendar.slot).toBe('morning');
    expect(relaxedStep.dayChanged).toBe(false);

    // Hard mode: 2 actions per slot × 3 slots = 6 actions advances to Dec 24 (Szenteste!)
    let triggeredSzenteste = false;
    for (let i = 0; i < 6; i += 1) {
      const step = advanceActionTime(cal, DIFFICULTY_PRESETS.hard);
      cal = step.calendar;
      if (step.newlyTriggeredEvents.some((e) => e.id === 'szenteste')) {
        triggeredSzenteste = true;
      }
    }
    expect(cal.day).toBe(40);
    expect(cal.slot).toBe('morning');
    expect(triggeredSzenteste).toBe(true);

    // Goal-driven time advance works in any mode
    const goalStep = advanceGoalTime(cal, 47);
    expect(goalStep.calendar.day).toBe(47);
    expect(goalStep.newlyTriggeredEvents.some((e) => e.id === 'szilveszter')).toBe(true);
  });
});
