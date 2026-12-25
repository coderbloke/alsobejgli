import type { SecretClueDef } from '../types/game';

export const NEIGHBORHOOD_SECRETS: SecretClueDef[] = [
  {
    id: 'clue_beigli_tag',
    sourceHeroId: 'hero_01_christmas_manager',
    targetHeroIds: ['hero_07_grandma', 'hero_14_grumpy_uncle'],
    title: { hu: 'A megátkozott bejgli útvonala', en: 'Trail of the Cursed Beigli' },
    summary: {
      hu: {
        cute: 'A szalagon három különböző család neve áll — ez a bejgli már az egész házat bejárta!',
        sarcastic: 'A masni alatt hat áthúzott név sorakozik. Ez a bejgli 2023 óta kering Alsóbejgli lakásai között.',
        savage: 'Hat réteg áthúzott ajándékkártya! Ez a bejgli több családnál járt, mint a közös képviselő.',
      },
      en: {
        cute: 'Three family names are tucked under the ribbon — this beigli has toured the whole block!',
        sarcastic: 'Six crossed-out gift tags under the ribbon prove this walnut roll has been re-gifted around the building since 2023.',
        savage: 'Six layers of crossed-out gift tags! This cursed pastry has bounced through more apartments than the landlord.',
      },
    },
    boardPos: { x: 22, y: 28 },
    connectedClueIds: ['clue_uncle_receipt', 'clue_tree_platform'],
  },
  {
    id: 'clue_tree_platform',
    sourceHeroId: 'hero_01_christmas_manager',
    targetHeroIds: ['hero_11_led_neighbor', 'hero_06_sentient_tree'],
    title: { hu: 'Felsőbejgli fa-csalása', en: 'Felsőbejgli’s Tree Trick' },
    summary: {
      hu: {
        cute: 'Felsőbejgli főtéri fája egy 60 centis faládán áll, hogy magasabbnak tűnjön!',
        sarcastic: 'Felsőbejgli óriásfája alatt egy elrejtett 60 cm-es emelvény bújik meg. A nagy fa-viszály új fordulatot vesz!',
        savage: 'Lebuktak a sznobok! Felsőbejgli fája egy 60 centis rejtett dobogón áll — tiszta fenyő-dopping!',
      },
      en: {
        cute: 'Felsőbejgli’s town tree stands on a hidden 60 cm wooden crate to look taller!',
        sarcastic: 'Posh Felsőbejgli cheated in the town tree feud by hiding a 60 cm riser box under the pine skirts.',
        savage: 'Caught red-handed! Felsőbejgli’s giant tree is standing on a secret 60 cm booster crate—pure evergreen doping!',
      },
    },
    boardPos: { x: 64, y: 24 },
    connectedClueIds: ['clue_beigli_tag', 'clue_fusebox_key'],
  },
  {
    id: 'clue_uncle_receipt',
    sourceHeroId: 'hero_01_christmas_manager',
    targetHeroIds: ['hero_14_grumpy_uncle', 'hero_05_angel_intern'],
    title: { hu: 'Titokzatos fenyőfa-számla', en: 'Anonymous Tree Receipt' },
    summary: {
      hu: {
        cute: 'Valaki titokban kifizette a szomszéd kis család fenyőfáját — a monogram: B.B.',
        sarcastic: 'Egy gyűrött nyugta szerint „B.B.” névtelenül kifizetett három fenyőfát és két zsák szaloncukrot a háznak.',
        savage: 'A morgós Béla bácsi („B.B.”) titokban kifizette fél lépcsőház karácsonyfáját, aztán elmorogta, hogy ő utálja az ünnepet.',
      },
      en: {
        cute: 'Someone anonymously paid for a neighbor family’s Christmas tree — signed only "B.B."',
        sarcastic: 'A crumpled receipt reveals "B.B." secretly paid for three spruce trees and candy bags for the panel block.',
        savage: 'Grumpy Uncle Béla ("B.B.") quietly paid for half the building’s trees while pretending to hate Christmas.',
      },
    },
    boardPos: { x: 42, y: 66 },
    connectedClueIds: ['clue_beigli_tag', 'clue_fusebox_key'],
  },
  {
    id: 'clue_fusebox_key',
    sourceHeroId: 'hero_11_led_neighbor',
    targetHeroIds: ['hero_01_christmas_manager', 'hero_05_angel_intern'],
    title: { hu: 'A lépcsőházi biztosítéktábla', en: 'The Staircase Fusebox' },
    summary: {
      hu: {
        cute: 'Szilveszterkor az egész ház egyszerre süt és villogtat — érdemes tartalék gyertyát tartani!',
        sarcastic: 'A panelház főbiztosítéka pont 40 000 LED-et bír. Szilveszter éjjel biztosan történik még valami.',
        savage: 'A 1979-es biztosítéktábla már füstöl a 40 000 LED-től — szilveszterkor tutira elsötétül az egész lépcsőház.',
      },
      en: {
        cute: 'When everyone bakes and lights up on NYE, spare candles come in handy!',
        sarcastic: 'The panel block’s main breaker maxes out right around 40,000 LEDs. Foreshadowing for New Year’s Eve.',
        savage: 'The 1979 fusebox is sweating bullets under 40,000 LEDs—NYE is guaranteed to blow the whole staircase dark.',
      },
    },
    boardPos: { x: 78, y: 68 },
    connectedClueIds: ['clue_tree_platform', 'clue_uncle_receipt'],
  },
];

export const SECRET_CLUE_MAP: Record<string, SecretClueDef> = Object.fromEntries(
  NEIGHBORHOOD_SECRETS.map((c) => [c.id, c]),
);
