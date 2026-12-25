import type { CalendarState, CustomDifficultySettings, HolidayDateEvent, TimeSlot } from '../types/game';
import { getActionsPerSlot } from './difficulty';

export const FIXED_HOLIDAY_EVENTS: HolidayDateEvent[] = [
  {
    day: 1,
    month: 11,
    date: 15,
    id: 'first_ads',
    title: { hu: 'Az első karácsonyi reklámok', en: 'The First Christmas Ads' },
    description: {
      hu: {
        cute: 'Még csak november közepe van, de a plázában már szól a csilingelés és kint van a mézeskalács!',
        sarcastic: 'November 15. A rádió már bevetette a csengős rémuralmat, a boltokban pedig karácsonyi csokimikulás bámul a Halloween-tök mellől.',
        savage: 'November közepe van, bazdmeg, a rádió máris elindította a csengős agymosást, és a pláza már teljes gőzzel üvölti a műhavat.',
      },
      en: {
        cute: 'It is only mid-November, yet the mall is already twinkling with bells and gingerbread!',
        sarcastic: 'November 15. In Hungary, Christmas ads hit right after pumpkin season, and chocolate Santas silently judge you from the checkout.',
        savage: 'It is damn mid-November and the mall speakers are already blasting sleigh-bell psyops while foil Santas ambush the register.',
      },
    },
  },
  {
    day: 22,
    month: 12,
    date: 6,
    id: 'mikulas',
    title: { hu: 'Mikulás és a Krampusz', en: 'Mikulás & Krampusz Day' },
    description: {
      hu: {
        cute: 'Fényesre pucolt csizmák az ablakban! Vajon csoki vagy virgács lesz bennük?',
        sarcastic: 'A csizmák az ablakban sorakoznak. A jók mogyorót és szaloncukrot kapnak, a többiek aranyra fújt virgácsot a Krampusztól.',
        savage: 'Csizmapucolás az ablakba, mert jön a Mikulás, a háta mögött meg a Krampusz, akinek a virgácsa komolyabb fenyegetés, mint a közös képviselő.',
      },
      en: {
        cute: 'Polished boots line every windowsill! Chocolate or a shiny birch switch awaits.',
        sarcastic: 'Dec 6 is Mikulás Day: Hungarians polish boots for the windowsill to get chocolate—or a golden birch bundle (virgács) from the horned Krampusz.',
        savage: 'Polish your boots for Dec 6 Mikulás, foreigners—because here Santa brings a horned devil helper with a literal spanking twig.',
      },
    },
  },
  {
    day: 40,
    month: 12,
    date: 24,
    id: 'szenteste',
    title: { hu: 'Szenteste — Jön a Jézuska', en: 'Christmas Eve — Jézuska Arrives' },
    description: {
      hu: {
        cute: 'A fenyőillat betölti a lakást, a halászlé rotyog, és lassan megszólal a kis csengő!',
        sarcastic: 'December 24. A gyerekeket el kell terelni, a halászlé felett forr a vita, és a TV-ben természetesen már megy a Reszkessetek, betörők!.',
        savage: 'Szenteste: négy óra pánik-faállítás, passzív-agresszív halászlé-háború, és Kevin már tizenötödször veri szét a betörőket a nappaliban.',
      },
      en: {
        cute: 'Pine scent fills the flat, fish soup simmers, and soon the little bell rings for Jézuska!',
        sarcastic: 'Dec 24 is the main event in Hungary: kids are distracted so Baby Jesus (Jézuska) can magically deliver the tree while Home Alone plays on TV.',
        savage: 'Christmas Eve in Hungary means frantic tree-sawing, fish-soup warfare, distracting kids from the Jézuska logistics, and mandatory Home Alone on TV.',
      },
    },
  },
  {
    day: 41,
    month: 12,
    date: 25,
    id: 'rokonjaras',
    title: { hu: 'Rokonjárás maraton', en: 'The Relatives Marathon' },
    description: {
      hu: {
        cute: 'Kezdődik a vendégség: töltött káposzta, bejgli és nagy ölelések mindenütt.',
        sarcastic: 'December 25–26: két nap alatt hat adag töltött káposzta, három „Mikor házasodsz?” kérdés és egy gyanúsan ismerős bejgli.',
        savage: 'Két nap kőkemény rokon-maraton: hat tál töltött káposzta, passzív-agresszív magánéleti kihallgatás, és a továbbajándékozott bejgli újabb köre.',
      },
      en: {
        cute: 'Time to visit family for stuffed cabbage, walnut beigli, and warm hugs.',
        sarcastic: 'Dec 25–26: visiting every relative in a 40 km radius to eat six bowls of stuffed cabbage and dodge marriage questions.',
        savage: 'Two brutal days of relative-hopping: forced stuffed-cabbage overeating, unsolicited life audits, and the cursed re-gifted beigli making rounds.',
      },
    },
  },
  {
    day: 47,
    month: 12,
    date: 31,
    id: 'szilveszter',
    title: { hu: 'Szilveszter éjjel', en: 'New Year’s Eve (Szilveszter)' },
    description: {
      hu: {
        cute: 'Virsli, lencse, trombita és éjfélkor a Himnusz — búcsúztatjuk az óévet!',
        sarcastic: 'Szilveszter: főtt virsli mustárral, a tévében kabaré, a panel előtt trombitaszó, éjfélkor meg vigyázzállás a Himnuszra és a Szózatra.',
        savage: 'Szilveszter: szétrepedt virsli, bömbölő papírtrombita, félrehangolt kabaré, és éjfélkor a kötelező ünnepélyes Himnusz a pezsgősdugók közepette.',
      },
      en: {
        cute: 'Wieners, lentils for luck, paper trumpets, and the anthem at midnight!',
        sarcastic: 'Szilveszter: boiled wieners, luck lentils, TV sketch comedy, noisy paper trumpets, and standing solemnly for the anthem at midnight.',
        savage: 'Hungarian NYE: split hot dogs, ear-splitting paper horns, chaotic TV comedy, and snapping straight to solemn anthem mode at 00:00.',
      },
    },
  },
  {
    day: 48,
    month: 1,
    date: 1,
    id: 'ujev',
    title: { hu: 'Január 1. — Lencse és fogadalmak', en: 'Jan 1 — Lentils & Resolutions' },
    description: {
      hu: {
        cute: 'Boldog új évet! Egy tál lencsefőzelék a szerencséért és friss tervek az évre.',
        sarcastic: 'Január 1. Mindenki lencsét kanalaz a vagyon reményében, és megfogadja, hogy jövőre időben elkezdi a karácsonyi készülődést.',
        savage: 'Másnapos lencsekanalazás és az éves hazugság, hogy „jövő karácsonykor már novemberben kész leszünk mindennel”.',
      },
      en: {
        cute: 'Happy New Year! A warm bowl of lentils for fortune and fresh resolutions.',
        sarcastic: 'Jan 1: eating lentil stew so you get rich this year, while swearing you will start Christmas prep earlier next time.',
        savage: 'Hungover lentil-shoveling for financial luck while repeating the sacred annual lie that next December will be totally chill.',
      },
    },
  },
];

const SLOT_ORDER: TimeSlot[] = ['morning', 'afternoon', 'evening'];

export function createInitialCalendar(startDay: number): CalendarState {
  const day = Math.max(1, Math.min(48, startDay));
  return {
    day,
    slot: 'morning',
    actionsInSlot: 0,
    triggeredHolidayIds: FIXED_HOLIDAY_EVENTS.filter((e) => e.day < day).map((e) => e.id),
  };
}

export interface TimeAdvanceResult {
  calendar: CalendarState;
  dayChanged: boolean;
  newlyTriggeredEvents: HolidayDateEvent[];
}

function collectHolidayEvents(calendar: CalendarState): HolidayDateEvent[] {
  const triggered: HolidayDateEvent[] = [];
  for (const evt of FIXED_HOLIDAY_EVENTS) {
    if (evt.day <= calendar.day && !calendar.triggeredHolidayIds.includes(evt.id)) {
      triggered.push(evt);
    }
  }
  return triggered;
}

/**
 * Advances time when the player performs an action (only moves slots when timePressure > 0).
 */
export function advanceActionTime(
  current: CalendarState,
  difficulty: CustomDifficultySettings,
): TimeAdvanceResult {
  const actionsPerSlot = getActionsPerSlot(difficulty);
  if (actionsPerSlot === null) {
    // Relaxed mode: actions do not tick the clock; only goals advance time.
    return { calendar: { ...current }, dayChanged: false, newlyTriggeredEvents: [] };
  }

  let day = current.day;
  let slotIndex = SLOT_ORDER.indexOf(current.slot);
  let actionsInSlot = current.actionsInSlot + 1;
  let dayChanged = false;

  if (actionsInSlot >= actionsPerSlot) {
    actionsInSlot = 0;
    slotIndex += 1;
    if (slotIndex >= SLOT_ORDER.length) {
      slotIndex = 0;
      if (day < 48) {
        day += 1;
        dayChanged = true;
      }
    }
  }

  const next: CalendarState = {
    day,
    slot: SLOT_ORDER[slotIndex],
    actionsInSlot,
    triggeredHolidayIds: [...current.triggeredHolidayIds],
  };

  const newlyTriggeredEvents = collectHolidayEvents(next);
  for (const evt of newlyTriggeredEvents) {
    next.triggeredHolidayIds.push(evt.id);
  }

  return { calendar: next, dayChanged, newlyTriggeredEvents };
}

/**
 * Advances time on goal completion (moves to the next narrative milestone day in Relaxed or +1 day otherwise).
 */
export function advanceGoalTime(
  current: CalendarState,
  targetDay?: number,
): TimeAdvanceResult {
  const nextDay = targetDay
    ? Math.max(current.day, Math.min(48, targetDay))
    : Math.min(48, current.day + 1);
  const dayChanged = nextDay !== current.day;

  const next: CalendarState = {
    day: nextDay,
    slot: dayChanged ? 'morning' : current.slot,
    actionsInSlot: 0,
    triggeredHolidayIds: [...current.triggeredHolidayIds],
  };

  const newlyTriggeredEvents = collectHolidayEvents(next);
  for (const evt of newlyTriggeredEvents) {
    next.triggeredHolidayIds.push(evt.id);
  }

  return { calendar: next, dayChanged, newlyTriggeredEvents };
}
