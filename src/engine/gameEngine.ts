import type {
  ActionEffect,
  ActiveHeroRun,
  DialogueChoice,
  DialogueNode,
  GameLogEntry,
  GameSettings,
  HeroMetadata,
  HeroStory,
  HotspotDef,
  InteractionResult,
  LocationId,
  ParodyAdDef,
  SaveFileV1,
  StateCondition,
  Verb,
} from '../types/game';
import { resolveDifficultySettings, shouldTriggerDisaster } from './difficulty';
import { t, tb } from './i18n';
import { applyMeterDelta, isDisasterState } from './meters';
import { advanceActionTime, advanceGoalTime, createInitialCalendar } from './timeSystem';

export interface RandomDisasterDef {
  id: string;
  text: {
    hu: { cute: string; sarcastic: string; savage: string };
    en: { cute: string; sarcastic: string; savage: string };
  };
  delta: { budget?: number; stress?: number; harmony?: number; spirit?: number };
}

export const RANDOM_DISASTERS: RandomDisasterDef[] = [
  {
    id: 'burnt_szaloncukor',
    text: {
      hu: {
        cute: 'Valaki megette a szaloncukrot, és gondosan visszacsavarta az üres papírokat a fára!',
        sarcastic: 'Klasszikus magyar rejtély: valaki kipucolta a szaloncukrokat, és mérnöki pontossággal visszatekerte az üres sztaniolokat.',
        savage: 'Melyik pofátlan rokon falta fel az összes zselés szaloncukrot és tekerte vissza az üres papírt, mint valami pszichopata?!',
      },
      en: {
        cute: 'Someone ate the szaloncukor candies and neatly twisted the empty wrappers back on the tree!',
        sarcastic: 'A classic Hungarian holiday crime: all the szaloncukor chocolates were eaten, and the empty shiny wrappers were carefully re-twisted on the branches.',
        savage: 'Someone gutted every szaloncukor candy off the tree and re-twisted the empty foil wrappers like a goddamn holiday supervillain.',
      },
    },
    delta: { stress: 8, spirit: -4 },
  },
  {
    id: 'tangled_leds',
    text: {
      hu: {
        cute: 'Az égősor valahogy három csomót kötött magára a dobozban!',
        sarcastic: 'Az égősor magától gordiuszi csomóba fonódott, és természetesen csak a középső izzó nem ég.',
        savage: 'A kib*szott kínai fényfüzér megint kvantum-összegabalyodásba lépett a szekrényben, és egyetlen kiégett izzó miatt az egész halott.',
      },
      en: {
        cute: 'The string of fairy lights somehow tied itself into three knots inside the box!',
        sarcastic: 'The Christmas lights formed a self-assembling Gordian knot in storage, and one dead bulb killed the whole strand.',
        savage: 'The damn fairy lights achieved quantum entanglement in the closet, and one dead bulb took the entire string to hell with it.',
      },
    },
    delta: { stress: 10, budget: -4 },
  },
  {
    id: 'parking_lot_jam',
    text: {
      hu: {
        cute: 'A felsőbejgli pláza parkolójában mindenki egyszerre keres helyet — kicsit csúszunk!',
        sarcastic: 'Felsőbejgli parkoló-apokalipszis: tizenkét autó köröz egyetlen szabad helyre, miközben a rádióból tizedszer szól a Last Christmas.',
        savage: 'A felsőbejgli parkolóban teljes a közlekedési összeomlás, a kocsik dudálnak, a rádió meg tizedjére tolja a Last Christmas-t.',
      },
      en: {
        cute: 'Everyone in the Felsőbejgli mall parking lot is hunting for a spot at once — slight delay!',
        sarcastic: 'Felsőbejgli mall parking mayhem: twelve cars orbiting one open space while the radio plays Last Christmas for the tenth time.',
        savage: 'Absolute parking-lot anarchy in posh Felsőbejgli, horns blaring while Last Christmas rots your brain on repeat.',
      },
    },
    delta: { stress: 9, budget: -5 },
  },
];

let logCounter = 1;
function nextLogId(): string {
  logCounter += 1;
  return `log_${logCounter}`;
}

export interface GameEngineContext {
  heroes: Record<string, HeroMetadata>;
  stories: Record<string, HeroStory>;
  ads: ParodyAdDef[];
  rng?: () => number;
}

export class GameEngine {
  private save: SaveFileV1;
  private readonly ctx: GameEngineContext;
  private readonly rng: () => number;
  private listeners = new Set<() => void>();

  constructor(initialSave: SaveFileV1, ctx: GameEngineContext) {
    this.save = structuredClone(initialSave);
    this.ctx = ctx;
    this.rng = ctx.rng ?? Math.random;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  getSave(): SaveFileV1 {
    return this.save;
  }

  replaceSave(next: SaveFileV1): void {
    this.save = structuredClone(next);
    this.emit();
  }

  getSettings(): GameSettings {
    return this.save.settings;
  }

  updateSettings(patch: Partial<GameSettings>): void {
    this.save.settings = {
      ...this.save.settings,
      ...patch,
      customDifficulty: patch.customDifficulty
        ? { ...this.save.settings.customDifficulty, ...patch.customDifficulty }
        : this.save.settings.customDifficulty,
    };
    this.emit();
  }

  getActiveRun(): ActiveHeroRun | null {
    return this.save.activeRun;
  }

  getActiveStory(): HeroStory | null {
    const run = this.save.activeRun;
    if (!run) return null;
    return this.ctx.stories[run.heroId] ?? null;
  }

  startHero(heroId: string): { ok: boolean; introEntry?: GameLogEntry } {
    const meta = this.ctx.heroes[heroId];
    const story = this.ctx.stories[heroId];
    if (!meta || !story) return { ok: false };
    const isTrueEnding = heroId === 'true_ending_nye_blackout';
    if (!isTrueEnding && !this.save.meta.unlockedHeroIds.includes(heroId)) return { ok: false };
    if (isTrueEnding && !this.save.meta.trueEndingUnlocked) return { ok: false };

    this.save.activeRun = {
      heroId,
      locationId: meta.startLocation,
      meters: { ...meta.initialMeters },
      karma: 0,
      calendar: createInitialCalendar(meta.startDay),
      inventory: [...story.startingItems],
      flags: [],
      inspectedCounts: {},
      kindnessCount: 0,
    };

    const { language, spice } = this.save.settings;
    const introEntry: GameLogEntry = {
      id: nextLogId(),
      kind: 'beigli',
      title: language === 'hu' ? 'A Megátkozott Bejgli' : 'The Cursed Beigli',
      text: t(story.introNarrator, language, spice),
    };
    this.emit();
    return { ok: true, introEntry };
  }

  evaluateCondition(cond?: StateCondition): boolean {
    if (!cond) return true;
    const run = this.save.activeRun;
    if (!run) return false;

    if (cond.hasFlags && !cond.hasFlags.every((f) => run.flags.includes(f))) return false;
    if (cond.missingFlags && cond.missingFlags.some((f) => run.flags.includes(f))) return false;
    if (cond.hasItems && !cond.hasItems.every((i) => run.inventory.includes(i))) return false;
    if (cond.missingItems && cond.missingItems.some((i) => run.inventory.includes(i))) return false;
    if (
      cond.hasClues &&
      !cond.hasClues.every((c) => this.save.meta.discoveredClues.includes(c))
    ) {
      return false;
    }

    if (cond.minMeters) {
      for (const [k, minVal] of Object.entries(cond.minMeters) as Array<
        [keyof ActiveHeroRun['meters'], number]
      >) {
        if (run.meters[k] < minVal) return false;
      }
    }
    if (cond.maxMeters) {
      for (const [k, maxVal] of Object.entries(cond.maxMeters) as Array<
        [keyof ActiveHeroRun['meters'], number]
      >) {
        if (run.meters[k] > maxVal) return false;
      }
    }
    if (cond.minKarma !== undefined && run.karma < cond.minKarma) return false;
    if (cond.maxKarma !== undefined && run.karma > cond.maxKarma) return false;

    return true;
  }

  getVisibleHotspots(locationId?: LocationId): HotspotDef[] {
    const run = this.save.activeRun;
    const story = this.getActiveStory();
    if (!run || !story) return [];
    const loc = locationId ?? run.locationId;
    return story.hotspots.filter(
      (h) => h.locationId === loc && this.evaluateCondition(h.visibleWhen),
    );
  }

  travelTo(locationId: LocationId): InteractionResult {
    const run = this.save.activeRun;
    if (!run) return { handled: false, entries: [] };
    if (run.locationId === locationId) {
      return { handled: true, entries: [], traveledTo: locationId };
    }

    run.locationId = locationId;
    const entries: GameLogEntry[] = [];
    const ad = this.tickActionAndDisasters(entries);
    this.emit();
    return {
      handled: true,
      entries,
      traveledTo: locationId,
      triggeredAd: ad,
    };
  }

  performVerb(hotspotId: string, verb: Verb, selectedItemId?: string): InteractionResult {
    const run = this.save.activeRun;
    const story = this.getActiveStory();
    if (!run || !story) return { handled: false, entries: [] };

    const hotspot = story.hotspots.find(
      (h) => h.id === hotspotId && h.locationId === run.locationId,
    );
    if (!hotspot || !this.evaluateCondition(hotspot.visibleWhen)) {
      return { handled: false, entries: [] };
    }

    const { language, spice } = this.save.settings;
    const entries: GameLogEntry[] = [];

    if (verb === 'use' && selectedItemId) {
      return this.useItemOnHotspot(hotspot, selectedItemId);
    }

    if (verb === 'look') {
      const count = (run.inspectedCounts[hotspot.id] ?? 0) + 1;
      run.inspectedCounts[hotspot.id] = count;
      const text =
        count >= 2 && hotspot.absurdLookText
          ? t(hotspot.absurdLookText, language, spice)
          : t(hotspot.lookText, language, spice);
      entries.push({
        id: nextLogId(),
        kind: count >= 2 && hotspot.absurdLookText ? 'beigli' : 'narration',
        title: tb(hotspot.label, language),
        text,
      });

      // Achievement for inspecting absurd descriptions 3 times
      const absurdTotal = Object.values(run.inspectedCounts).filter((c) => c >= 2).length;
      if (absurdTotal >= 2 && !this.save.meta.unlockedAchievements.includes('nosy_neighbor')) {
        this.unlockAchievement('nosy_neighbor', entries);
      }

      this.emit();
      return { handled: true, entries };
    }

    if (verb === 'talk') {
      if (hotspot.talkDialogueId && story.dialogues[hotspot.talkDialogueId]) {
        this.emit();
        return { handled: true, entries, openedDialogueId: hotspot.talkDialogueId };
      }
      entries.push({
        id: nextLogId(),
        kind: 'beigli',
        text:
          language === 'hu'
            ? 'Ez nem fog válaszolni, még karácsonykor sem.'
            : 'That is not going to talk back, not even for Christmas.',
      });
      this.emit();
      return { handled: true, entries };
    }

    // Default: interact
    if (!this.evaluateCondition(hotspot.interactCondition)) {
      entries.push({
        id: nextLogId(),
        kind: 'narration',
        title: tb(hotspot.label, language),
        text: hotspot.interactBlockedText
          ? t(hotspot.interactBlockedText, language, spice)
          : language === 'hu'
            ? 'Még hiányzik valami ehhez.'
            : 'You are still missing something for this.',
      });
      this.emit();
      return { handled: true, entries };
    }

    if (hotspot.interactText) {
      entries.push({
        id: nextLogId(),
        kind: 'narration',
        title: tb(hotspot.label, language),
        text: t(hotspot.interactText, language, spice),
      });
    }

    const effectOutcome = this.applyEffect(hotspot.interactEffects, entries);
    const ad = this.tickActionAndDisasters(entries);
    this.emit();

    return {
      handled: true,
      entries,
      openedDialogueId: effectOutcome.openedDialogueId ?? hotspot.talkDialogueId,
      traveledTo: effectOutcome.traveledTo,
      triggeredEndingId: effectOutcome.triggeredEndingId,
      triggeredAd: ad ?? effectOutcome.triggeredAd,
    };
  }

  private useItemOnHotspot(hotspot: HotspotDef, itemId: string): InteractionResult {
    const run = this.save.activeRun;
    if (!run || !run.inventory.includes(itemId)) {
      return { handled: false, entries: [] };
    }

    const { language, spice } = this.save.settings;
    const entries: GameLogEntry[] = [];

    const match = (hotspot.itemUses ?? []).find(
      (rule) => rule.itemId === itemId && this.evaluateCondition(rule.condition),
    );

    if (!match) {
      entries.push({
        id: nextLogId(),
        kind: 'beigli',
        text:
          language === 'hu'
            ? 'Ötletes próbálkozás, de ettől csak én repedek meg jobban a fóliában.'
            : 'Creative attempt, though the only thing cracking from that is my pastry glaze.',
      });
      this.emit();
      return { handled: true, entries };
    }

    entries.push({
      id: nextLogId(),
      kind: 'narration',
      title: tb(hotspot.label, language),
      text: t(match.message, language, spice),
    });

    if (match.narratorComment) {
      entries.push({
        id: nextLogId(),
        kind: 'beigli',
        title: language === 'hu' ? 'Bejgli' : 'Beigli',
        text: t(match.narratorComment, language, spice),
      });
    }

    const effectOutcome = this.applyEffect(match.effects, entries);
    const ad = this.tickActionAndDisasters(entries);
    this.emit();

    return {
      handled: true,
      entries,
      openedDialogueId: effectOutcome.openedDialogueId,
      traveledTo: effectOutcome.traveledTo,
      triggeredEndingId: effectOutcome.triggeredEndingId,
      triggeredAd: ad ?? effectOutcome.triggeredAd,
    };
  }

  combineItems(itemA: string, itemB: string): InteractionResult {
    const run = this.save.activeRun;
    const story = this.getActiveStory();
    if (!run || !story || itemA === itemB) return { handled: false, entries: [] };
    if (!run.inventory.includes(itemA) || !run.inventory.includes(itemB)) {
      return { handled: false, entries: [] };
    }

    const { language, spice } = this.save.settings;
    const rule = story.combineRules.find(
      (r) =>
        ((r.itemA === itemA && r.itemB === itemB) || (r.itemA === itemB && r.itemB === itemA)) &&
        (!r.requiredFlags || r.requiredFlags.every((f) => run.flags.includes(f))),
    );

    if (!rule) {
      return {
        handled: true,
        entries: [
          {
            id: nextLogId(),
            kind: 'beigli',
            text:
              language === 'hu'
                ? 'Ezt a kettőt még a nagyi konyhájában sem szabadna összekeverni.'
                : 'Even Grandma’s kitchen laws forbid combining those two.',
          },
        ],
      };
    }

    if (rule.consumeInputs) {
      run.inventory = run.inventory.filter((id) => id !== itemA && id !== itemB);
    }
    if (!run.inventory.includes(rule.resultItemId)) {
      run.inventory.push(rule.resultItemId);
    }

    const entries: GameLogEntry[] = [
      {
        id: nextLogId(),
        kind: 'narration',
        text: t(rule.message, language, spice),
      },
    ];

    const effectOutcome = this.applyEffect(rule.effects, entries);
    this.emit();

    return {
      handled: true,
      entries,
      triggeredEndingId: effectOutcome.triggeredEndingId,
      triggeredAd: effectOutcome.triggeredAd,
    };
  }

  getDialogueNode(dialogueId: string, nodeId?: string): DialogueNode | null {
    const story = this.getActiveStory();
    if (!story) return null;
    const tree = story.dialogues[dialogueId];
    if (!tree) return null;
    return tree.nodes[nodeId ?? tree.entryNodeId] ?? null;
  }

  getAvailableDialogueChoices(node: DialogueNode): DialogueChoice[] {
    return node.choices.filter((c) => this.evaluateCondition(c.condition));
  }

  selectDialogueChoice(
    dialogueId: string,
    nodeId: string,
    choiceId: string,
  ): InteractionResult & { nextNodeId?: string } {
    const node = this.getDialogueNode(dialogueId, nodeId);
    if (!node) return { handled: false, entries: [] };

    const choice = node.choices.find(
      (c) => c.id === choiceId && this.evaluateCondition(c.condition),
    );
    if (!choice) return { handled: false, entries: [] };

    const { language, spice } = this.save.settings;
    const entries: GameLogEntry[] = [
      {
        id: nextLogId(),
        kind: 'narration',
        text: t(choice.response, language, spice),
      },
    ];

    if (choice.narratorAside) {
      entries.push({
        id: nextLogId(),
        kind: 'beigli',
        title: language === 'hu' ? 'Bejgli' : 'Beigli',
        text: t(choice.narratorAside, language, spice),
      });
    }

    const effectOutcome = this.applyEffect(choice.effects, entries);
    this.emit();

    return {
      handled: true,
      entries,
      nextNodeId: choice.nextNodeId,
      traveledTo: effectOutcome.traveledTo,
      triggeredEndingId: effectOutcome.triggeredEndingId,
      triggeredAd: effectOutcome.triggeredAd,
    };
  }

  triggerHeroFinale(): InteractionResult {
    const run = this.save.activeRun;
    const story = this.getActiveStory();
    if (!run || !story) return { handled: false, entries: [] };

    const endingId = story.resolveEnding({
      meters: run.meters,
      karma: run.karma,
      flags: run.flags,
      kindnessCount: run.kindnessCount,
      clues: this.save.meta.discoveredClues,
    });

    const entries: GameLogEntry[] = [];
    this.recordEnding(run.heroId, endingId, entries);
    this.emit();
    return {
      handled: true,
      entries,
      triggeredEndingId: endingId,
    };
  }

  getActiveGoalsStatus(): Array<{ id: string; title: string; hint: string; done: boolean }> {
    const story = this.getActiveStory();
    if (!story) return [];
    const { language, spice } = this.save.settings;
    return story.goals.map((g) => ({
      id: g.id,
      title: tb(g.title, language),
      hint: t(g.hint, language, spice),
      done: this.evaluateCondition(g.completedWhen),
    }));
  }

  private applyEffect(
    effect: ActionEffect | undefined,
    entries: GameLogEntry[],
  ): {
    openedDialogueId?: string;
    traveledTo?: LocationId;
    triggeredEndingId?: string;
    triggeredAd?: ParodyAdDef;
  } {
    const run = this.save.activeRun;
    if (!run || !effect) return {};

    const difficulty = resolveDifficultySettings(
      this.save.settings.difficultyPreset,
      this.save.settings.customDifficulty,
    );

    if (effect.meterDelta) {
      const res = applyMeterDelta(run.meters, run.karma, effect.meterDelta, difficulty);
      run.meters = res.meters;
      run.karma = res.karma;
      if (entries.length > 0) {
        entries[entries.length - 1].meterDelta = res.applied;
      }
    }

    if (effect.addItems) {
      for (const id of effect.addItems) {
        if (!run.inventory.includes(id)) run.inventory.push(id);
      }
    }
    if (effect.removeItems) {
      run.inventory = run.inventory.filter((id) => !effect.removeItems!.includes(id));
    }
    if (effect.setFlags) {
      for (const f of effect.setFlags) {
        if (!run.flags.includes(f)) run.flags.push(f);
      }
    }
    if (effect.clearFlags) {
      run.flags = run.flags.filter((f) => !effect.clearFlags!.includes(f));
    }
    if (effect.discoverClues) {
      for (const clueId of effect.discoverClues) {
        if (!this.save.meta.discoveredClues.includes(clueId)) {
          this.save.meta.discoveredClues.push(clueId);
          entries.push({
            id: nextLogId(),
            kind: 'clue',
            text:
              this.save.settings.language === 'hu'
                ? 'Új szomszédsági titok került a parafatáblára!'
                : 'New Neighborhood Secret pinned to the corkboard!',
          });
        }
      }
    }
    if (effect.kindnessPoints && effect.kindnessPoints > 0) {
      run.kindnessCount += effect.kindnessPoints;
      if (run.kindnessCount >= 2 && !this.save.meta.unlockedAchievements.includes('secret_saint')) {
        this.unlockAchievement('secret_saint', entries);
      }
    }
    if (effect.unlockAchievements) {
      for (const achId of effect.unlockAchievements) {
        this.unlockAchievement(achId, entries);
      }
    }

    let triggeredAd: ParodyAdDef | undefined;
    if (effect.advanceGoal) {
      const timeRes = advanceGoalTime(run.calendar);
      run.calendar = timeRes.calendar;
      this.appendHolidayEvents(timeRes.newlyTriggeredEvents, entries);
      if (timeRes.dayChanged) {
        triggeredAd = this.pickNextParodyAd();
      }
    }

    if (effect.travelTo) {
      run.locationId = effect.travelTo;
    }

    let triggeredEndingId = effect.triggerEndingId;
    if (!triggeredEndingId && isDisasterState(run.meters)) {
      const story = this.getActiveStory();
      if (story && story.endings['disaster']) {
        triggeredEndingId = 'disaster';
      }
    }

    if (triggeredEndingId) {
      this.recordEnding(run.heroId, triggeredEndingId, entries);
    }

    return {
      openedDialogueId: effect.startDialogueId,
      traveledTo: effect.travelTo,
      triggeredEndingId,
      triggeredAd,
    };
  }

  private tickActionAndDisasters(entries: GameLogEntry[]): ParodyAdDef | undefined {
    const run = this.save.activeRun;
    if (!run || run.completedEndingId) return undefined;

    const difficulty = resolveDifficultySettings(
      this.save.settings.difficultyPreset,
      this.save.settings.customDifficulty,
    );

    const timeRes = advanceActionTime(run.calendar, difficulty);
    run.calendar = timeRes.calendar;
    this.appendHolidayEvents(timeRes.newlyTriggeredEvents, entries);

    if (shouldTriggerDisaster(difficulty, this.rng)) {
      const idx = Math.floor(this.rng() * RANDOM_DISASTERS.length) % RANDOM_DISASTERS.length;
      const disaster = RANDOM_DISASTERS[idx];
      const applied = applyMeterDelta(run.meters, run.karma, disaster.delta, difficulty);
      run.meters = applied.meters;
      run.karma = applied.karma;
      entries.push({
        id: nextLogId(),
        kind: 'disaster',
        title: this.save.settings.language === 'hu' ? 'Ünnepi Katasztrófa!' : 'Holiday Mishap!',
        text: t(disaster.text, this.save.settings.language, this.save.settings.spice),
        meterDelta: applied.applied,
      });
    }

    return timeRes.dayChanged ? this.pickNextParodyAd() : undefined;
  }

  private appendHolidayEvents(
    events: Array<{ title: { hu: string; en: string }; description: { hu: { cute: string; sarcastic: string; savage: string }; en: { cute: string; sarcastic: string; savage: string } } }>,
    entries: GameLogEntry[],
  ): void {
    const { language, spice } = this.save.settings;
    for (const evt of events) {
      entries.push({
        id: nextLogId(),
        kind: 'system',
        title: tb(evt.title, language),
        text: t(evt.description, language, spice),
      });
    }
  }

  private pickNextParodyAd(): ParodyAdDef | undefined {
    if (this.ctx.ads.length === 0) return undefined;
    const unseen = this.ctx.ads.filter((ad) => !this.save.meta.seenAdIds.includes(ad.id));
    const pool = unseen.length > 0 ? unseen : this.ctx.ads;
    const chosen = pool[Math.floor(this.rng() * pool.length) % pool.length];
    if (!this.save.meta.seenAdIds.includes(chosen.id)) {
      this.save.meta.seenAdIds.push(chosen.id);
    }
    return chosen;
  }

  private unlockAchievement(id: string, entries: GameLogEntry[]): void {
    if (this.save.meta.unlockedAchievements.includes(id)) return;
    this.save.meta.unlockedAchievements.push(id);
    entries.push({
      id: nextLogId(),
      kind: 'achievement',
      text:
        this.save.settings.language === 'hu'
          ? `Új trófea feloldva: ${id}`
          : `Achievement unlocked: ${id}`,
    });
  }

  private recordEnding(heroId: string, endingId: string, entries: GameLogEntry[]): void {
    const run = this.save.activeRun;
    const story = this.ctx.stories[heroId];
    if (!run || !story) return;

    run.completedEndingId = endingId;
    const existing = this.save.meta.completedEndings[heroId] ?? [];
    if (!existing.includes(endingId)) {
      this.save.meta.completedEndings[heroId] = [...existing, endingId];
    }

    const ending = story.endings[endingId];
    if (ending) {
      for (const nextHero of ending.unlocksHeroIds) {
        if (!this.save.meta.unlockedHeroIds.includes(nextHero)) {
          this.save.meta.unlockedHeroIds.push(nextHero);
        }
      }
      if (ending.type === 'secret') {
        this.unlockAchievement('beigli_whisperer', entries);
      }
    }

    const coreHeroIds = Object.keys(this.ctx.heroes).filter(
      (id) => id !== 'true_ending_nye_blackout',
    );
    const completedCoreHeroes = coreHeroIds.filter(
      (id) => (this.save.meta.completedEndings[id]?.length ?? 0) > 0,
    );
    if (coreHeroIds.length >= 14 && completedCoreHeroes.length >= 14) {
      if (!this.save.meta.trueEndingUnlocked) {
        this.save.meta.trueEndingUnlocked = true;
        this.unlockAchievement('all_fourteen_heroes', entries);
      }
    }
  }
}
