export type Language = 'hu' | 'en';
export type SpiceLevel = 'cute' | 'sarcastic' | 'savage';
export type ControlScheme = 'smart_tap' | 'verb_bar' | 'verb_coin';
export type NamingStyle = 'realistic_hu' | 'pun' | 'roles_only' | 'en_adapted';
export type TextSize = 'small' | 'medium' | 'large';
export type TextSpeed = 'slow' | 'normal' | 'fast' | 'instant';
export type MusicStyle = 'chiptune' | 'jazzy' | 'off';

export type Verb = 'look' | 'interact' | 'talk' | 'use';

/**
 * Hand-written localized text across all 2 languages × 3 spice levels.
 */
export interface SpiceText {
  cute: string;
  sarcastic: string;
  savage: string;
}

export interface LocalizedText {
  hu: SpiceText;
  en: SpiceText;
}

/**
 * Simple bilingual label for UI chrome that does not vary by spice.
 */
export interface BilingualText {
  hu: string;
  en: string;
}

/**
 * Character naming variants supporting all 4 naming styles from DESIGN.md.
 */
export interface CharacterNameVariants {
  realistic_hu: BilingualText;
  pun: BilingualText;
  roles_only: BilingualText;
  en_adapted: BilingualText;
}

export type MeterKey = 'budget' | 'stress' | 'harmony' | 'spirit';

export interface Meters {
  /** 0 = broke, 100 = comfortable holiday budget */
  budget: number;
  /** 0 = zen, 100 = meltdown */
  stress: number;
  /** 0 = stuffed cabbage civil war, 100 = warm peace */
  harmony: number;
  /** 0 = pure cynicism, 100 = glowing Advent magic */
  spirit: number;
}

export type MeterDelta = Partial<Meters> & {
  /** Negative leans Grinch (-100), positive leans Saint (+100) */
  karma?: number;
};

export type DifficultyPreset =
  | 'relaxed'
  | 'normal'
  | 'hard'
  | 'hungarian_family_christmas'
  | 'custom';

export interface CustomDifficultySettings {
  /** 0 = none, 1 = gentle, 2 = generous */
  hints: 0 | 1 | 2;
  /** 0 = streamlined, 1 = standard, 2 = intricate */
  puzzleComplexity: 0 | 1 | 2;
  /** 0 = goal-driven only (Relaxed), 1 = flexible day slots, 2 = strict morning/afternoon/evening slots */
  timePressure: 0 | 1 | 2;
  /** 0 = mild (0.65x), 1 = normal (1.0x), 2 = harsh (1.45x) */
  meterDrain: 0 | 1 | 2;
  /** 0 = forgiving, 1 = normal, 2 = picky relatives */
  npcStrictness: 0 | 1 | 2;
  /** 0 = off, 1 = occasional, 2 = frequent holiday chaos */
  disasterFrequency: 0 | 1 | 2;
}

export interface GameSettings {
  language: Language;
  spice: SpiceLevel;
  controls: ControlScheme;
  namingStyle: NamingStyle;
  textSize: TextSize;
  textSpeed: TextSpeed;
  skipDialogue: boolean;
  hotspotHighlighter: boolean;
  reducedMotion: boolean;
  musicStyle: MusicStyle;
  ambienceEnabled: boolean;
  sfxEnabled: boolean;
  ttsEnabled: boolean;
  difficultyPreset: DifficultyPreset;
  customDifficulty: CustomDifficultySettings;
}

export type RegionId = 'alsobejgli' | 'felsobejgli' | 'countryside';

export type LocationId =
  | 'ab_panel_staircase'
  | 'ab_panel_elevator'
  | 'ab_panel_laundry'
  | 'ab_family_houses'
  | 'ab_church'
  | 'ab_post_office'
  | 'ab_tree_market'
  | 'ab_pub'
  | 'fb_tram_stop'
  | 'fb_mall_parking'
  | 'fb_supermarket'
  | 'fb_office'
  | 'fb_christmas_market'
  | 'fb_bank'
  | 'cs_village_house'
  | 'cs_village_street';

export type AmbientProfile =
  | 'panel_hum'
  | 'snow_street'
  | 'market_bustle'
  | 'pub_chatter'
  | 'church_bells'
  | 'mall_muzak'
  | 'tram_clatter'
  | 'village_hearth';

export interface LocationDefinition {
  id: LocationId;
  region: RegionId;
  name: BilingualText;
  subtitle: LocalizedText;
  connectedTo: LocationId[];
  mapPos: { x: number; y: number };
  palette: {
    skyTop: string;
    skyBottom: string;
    accent: string;
    ground: string;
    building: string;
  };
  ambient: AmbientProfile;
  /** Visual scene archetype used by procedural Phaser art renderer */
  backdrop:
    | 'panel_staircase'
    | 'panel_elevator'
    | 'panel_laundry'
    | 'street_houses'
    | 'church'
    | 'post_office'
    | 'tree_market'
    | 'pub'
    | 'tram'
    | 'mall'
    | 'supermarket'
    | 'office'
    | 'big_market'
    | 'bank'
    | 'village_house'
    | 'village_street';
}

export type TimeSlot = 'morning' | 'afternoon' | 'evening';

export interface HolidayDateEvent {
  /** Day index from Nov 15 (day 1) through Jan 1 (day 48) */
  day: number;
  month: number;
  date: number;
  id: string;
  title: BilingualText;
  description: LocalizedText;
}

export interface CalendarState {
  /** 1 = Nov 15 ... 40 = Dec 24 ... 47 = Dec 31 ... 48 = Jan 1 */
  day: number;
  slot: TimeSlot;
  actionsInSlot: number;
  triggeredHolidayIds: string[];
}

export interface InventoryItemDef {
  id: string;
  icon: string;
  name: BilingualText;
  description: LocalizedText;
  lookText: LocalizedText;
}

export interface ItemCombineRule {
  itemA: string;
  itemB: string;
  resultItemId: string;
  consumeInputs: boolean;
  requiredFlags?: string[];
  message: LocalizedText;
  effects?: ActionEffect;
}

export interface StateCondition {
  hasFlags?: string[];
  missingFlags?: string[];
  hasItems?: string[];
  missingItems?: string[];
  hasClues?: string[];
  minMeters?: Partial<Meters>;
  maxMeters?: Partial<Meters>;
  minKarma?: number;
  maxKarma?: number;
}

export interface ActionEffect {
  meterDelta?: MeterDelta;
  addItems?: string[];
  removeItems?: string[];
  setFlags?: string[];
  clearFlags?: string[];
  discoverClues?: string[];
  unlockAchievements?: string[];
  kindnessPoints?: number;
  advanceGoal?: boolean;
  startDialogueId?: string;
  travelTo?: LocationId;
  triggerEndingId?: string;
}

export interface HotspotItemInteraction {
  itemId: string;
  condition?: StateCondition;
  message: LocalizedText;
  narratorComment?: LocalizedText;
  effects?: ActionEffect;
}

export interface HotspotDef {
  id: string;
  locationId: LocationId;
  label: BilingualText;
  /** Normalized stage rect (0..1) so phone and desktop align cleanly */
  bounds: { x: number; y: number; w: number; h: number };
  visualType:
    | 'npc'
    | 'tv'
    | 'beigli'
    | 'door'
    | 'item'
    | 'tree'
    | 'tram'
    | 'sign'
    | 'cat'
    | 'stove'
    | 'stall';
  icon: string;
  characterId?: string;
  visibleWhen?: StateCondition;
  defaultVerb?: Verb;
  lookText: LocalizedText;
  /** Optional absurd secondary look text when inspecting repeatedly */
  absurdLookText?: LocalizedText;
  interactCondition?: StateCondition;
  interactBlockedText?: LocalizedText;
  interactText?: LocalizedText;
  interactEffects?: ActionEffect;
  talkDialogueId?: string;
  itemUses?: HotspotItemInteraction[];
}

export interface DialogueChoice {
  id: string;
  text: LocalizedText;
  condition?: StateCondition;
  /** Optional hint badge when unlocked by a Neighborhood Secrets clue */
  unlockedByClueId?: string;
  response: LocalizedText;
  narratorAside?: LocalizedText;
  effects?: ActionEffect;
  nextNodeId?: string;
}

export interface DialogueNode {
  id: string;
  speakerId: string;
  portrait: string;
  text: LocalizedText;
  narratorAside?: LocalizedText;
  choices: DialogueChoice[];
}

export interface DialogueTree {
  id: string;
  entryNodeId: string;
  nodes: Record<string, DialogueNode>;
}

export type EndingType = 'disaster' | 'survived' | 'heartwarming' | 'secret';

export interface EndingDef {
  id: string;
  type: EndingType;
  title: BilingualText;
  summary: LocalizedText;
  karmaFlavor: {
    grinch: LocalizedText;
    balanced: LocalizedText;
    saint: LocalizedText;
  };
  unlocksHeroIds: string[];
  nextHeroHint: LocalizedText;
  badgeIcon: string;
}

export interface GoalDef {
  id: string;
  title: BilingualText;
  hint: LocalizedText;
  completedWhen: StateCondition;
}

export interface HeroMetadata {
  id: string;
  number: number;
  portrait: string;
  unlockedByDefault: boolean;
  /** Whether full playable content ships in current milestone */
  playableInCurrentBuild: boolean;
  names: CharacterNameVariants;
  tagline: LocalizedText;
  unlockHint: BilingualText;
  startLocation: LocationId;
  startDay: number;
  initialMeters: Meters;
}

export interface HeroStory {
  heroId: string;
  introNarrator: LocalizedText;
  startingItems: string[];
  goals: GoalDef[];
  items: Record<string, InventoryItemDef>;
  combineRules: ItemCombineRule[];
  hotspots: HotspotDef[];
  dialogues: Record<string, DialogueTree>;
  endings: Record<string, EndingDef>;
  /** Evaluates which ending id triggers when the hero reaches the finale */
  resolveEnding: (ctx: {
    meters: Meters;
    karma: number;
    flags: string[];
    kindnessCount: number;
    clues: string[];
  }) => string;
}

export interface SecretClueDef {
  id: string;
  sourceHeroId: string;
  targetHeroIds: string[];
  title: BilingualText;
  summary: LocalizedText;
  boardPos: { x: number; y: number };
  connectedClueIds: string[];
}

export interface AchievementDef {
  id: string;
  icon: string;
  title: BilingualText;
  description: LocalizedText;
  hidden?: boolean;
}

export interface ParodyAdDef {
  id: string;
  station: BilingualText;
  headline: BilingualText;
  copy: LocalizedText;
}

export interface ActiveHeroRun {
  heroId: string;
  locationId: LocationId;
  meters: Meters;
  karma: number;
  calendar: CalendarState;
  inventory: string[];
  flags: string[];
  inspectedCounts: Record<string, number>;
  kindnessCount: number;
  completedEndingId?: string;
}

export interface MetaProgress {
  unlockedHeroIds: string[];
  completedEndings: Record<string, string[]>;
  discoveredClues: string[];
  unlockedAchievements: string[];
  trueEndingUnlocked: boolean;
  seenAdIds: string[];
}

export interface SaveFileV1 {
  version: 1;
  updatedAt: string;
  settings: GameSettings;
  meta: MetaProgress;
  activeRun: ActiveHeroRun | null;
}

export interface GameLogEntry {
  id: string;
  kind: 'narration' | 'beigli' | 'system' | 'disaster' | 'clue' | 'achievement' | 'ad';
  title?: string;
  text: string;
  meterDelta?: MeterDelta;
}

export interface InteractionResult {
  handled: boolean;
  entries: GameLogEntry[];
  openedDialogueId?: string;
  traveledTo?: LocationId;
  triggeredEndingId?: string;
  triggeredAd?: ParodyAdDef;
}
