import type { SecretClueDef } from '../types/game';

export const NEIGHBORHOOD_SECRETS: SecretClueDef[] = [
  {
    id: 'clue_beigli_tag',
    sourceHeroId: 'hero_01_christmas_manager',
    targetHeroIds: ['hero_03_single_person', 'hero_04_family_cat', 'hero_07_grandma', 'hero_14_grumpy_uncle'],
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
    boardPos: { x: 16, y: 24 },
    connectedClueIds: ['clue_uncle_receipt', 'clue_tree_platform', 'clue_laundry_stash'],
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
    boardPos: { x: 50, y: 18 },
    connectedClueIds: ['clue_beigli_tag', 'clue_fusebox_key', 'clue_sentient_pine'],
  },
  {
    id: 'clue_uncle_receipt',
    sourceHeroId: 'hero_01_christmas_manager',
    targetHeroIds: ['hero_02_exhausted_parent', 'hero_14_grumpy_uncle', 'hero_05_angel_intern'],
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
    boardPos: { x: 26, y: 72 },
    connectedClueIds: ['clue_beigli_tag', 'clue_pub_tab', 'clue_post_office_parcel'],
  },
  {
    id: 'clue_laundry_stash',
    sourceHeroId: 'hero_02_exhausted_parent',
    targetHeroIds: ['hero_07_grandma', 'hero_08_teen'],
    title: { hu: 'A mosókonyhai titkos készlet', en: 'The Laundry Room Secret Stash' },
    summary: {
      hu: {
        cute: 'Irénke néni tartalék csomagolópapírt, szalagot és mézeskalácsot rejtett a polcra a megfáradt szülőknek!',
        sarcastic: 'A mosókonyha felső polcán Irénke néni teljes vészhelyzeti Jézuska-készletet tart fenn — tényleg ő irányít mindent!',
        savage: 'A nagymama titkos logisztikai bázisa a pincében: extra csomagolópapír, ragasztószalag és mentő-ajándékok!',
      },
      en: {
        cute: 'Grandma Irénke tucked spare wrapping paper, ribbon, and cookies on the shelf for tired parents!',
        sarcastic: 'Top shelf of the laundry room holds Grandma’s emergency Jézuska rescue kit — proving she secretly runs the whole block.',
        savage: 'Grandma’s covert basement supply depot: backup gift wrap, tape, and emergency toys for desperate parents!',
      },
    },
    boardPos: { x: 18, y: 48 },
    connectedClueIds: ['clue_beigli_tag', 'clue_post_office_parcel'],
  },
  {
    id: 'clue_post_office_parcel',
    sourceHeroId: 'hero_02_exhausted_parent',
    targetHeroIds: ['hero_05_angel_intern', 'hero_13_retail_worker'],
    title: { hu: 'Mennyei Ajándéklogisztikai Csomag', en: 'Celestial Logistics Parcel' },
    summary: {
      hu: {
        cute: 'A postán egy arany pecsétes csomag fekszik: „Feladó: Mennyei Ajándéklogisztikai Osztály — Gyakornok”.',
        sarcastic: 'Arany tollpihékkel teli csomag a postán — úgy látszik, Jézuska angyal-gyakornoka már megérkezett Alsóbejglire!',
        savage: 'Egy gyanúsan ragyogó csomag a posta pultján, „Mennyei Logisztika” pecséttel — még az angyalok is sorban állnak!',
      },
      en: {
        cute: 'A gold-sealed parcel at the post office reads: "From: Celestial Gift Logistics Dept. — Intern."',
        sarcastic: 'A glowing parcel with a stray feather sits behind the counter — Jézuska’s Angel Intern has landed in Alsóbejgli!',
        savage: 'Even Heaven’s Gift Logistics Intern got trapped in the Hungarian post-office ticket queue!',
      },
    },
    boardPos: { x: 46, y: 48 },
    connectedClueIds: ['clue_laundry_stash', 'clue_uncle_receipt', 'clue_office_kpi'],
  },
  {
    id: 'clue_pub_tab',
    sourceHeroId: 'hero_03_single_person',
    targetHeroIds: ['hero_14_grumpy_uncle', 'hero_10_broke_student'],
    title: { hu: 'A kocsma titkos forrótea-kerete', en: 'The Pub’s Secret Hot-Tea Fund' },
    summary: {
      hu: {
        cute: 'Béla bácsi minden decemberben előre kifizet húsz bögre meleg teát a diákoknak és szomszédoknak!',
        sarcastic: 'A pultos elszólta magát: a mogorva Béla bácsi titokban fenntart egy „ingyen meleg ital” számlát a környéknek.',
        savage: 'Még egy bizonyíték Béla bácsi ellen: a vén morgó minden télen kifizeti a kocsma forró tea keretét a környéknek!',
      },
      en: {
        cute: 'Every December, Uncle Béla quietly pre-pays twenty mugs of hot tea for students and neighbors!',
        sarcastic: 'The bartender slipped up: grumpy Uncle Béla secretly funds a free winter warm-drink tab for the neighborhood.',
        savage: 'Another damning piece of kindness evidence: Uncle Béla secretly bankrolls hot tea for broke students all December!',
      },
    },
    boardPos: { x: 54, y: 78 },
    connectedClueIds: ['clue_uncle_receipt', 'clue_office_kpi'],
  },
  {
    id: 'clue_office_kpi',
    sourceHeroId: 'hero_03_single_person',
    targetHeroIds: ['hero_09_workaholic_boss', 'hero_13_retail_worker'],
    title: { hu: 'A főnök titkos köszönőlevele', en: 'The Boss’s Hidden Thank-You Draft' },
    summary: {
      hu: {
        cute: 'A munkamániás főnök íróasztalán egy szívből jövő, kézzel írt köszönőlevél piszkozata lapul a csapatnak!',
        sarcastic: 'KPI Károly füzetében a grafikonok mögött egy meglepően őszinte, kézzel írt karácsonyi köszönet bújik meg.',
        savage: 'A táblázat-mániás főnök titokban kézzel írt köszönőlapokat rejteget a fiókjában — van még remény!',
      },
      en: {
        cute: 'On the workaholic boss’s desk hides a heartfelt handwritten thank-you note for the team!',
        sarcastic: 'Behind the Q4 synergy charts sits a surprisingly sincere handwritten holiday thank-you draft.',
        savage: 'The corporate KPI robot secretly wrote genuine thank-you cards by hand — plot twist of December!',
      },
    },
    boardPos: { x: 78, y: 42 },
    connectedClueIds: ['clue_post_office_parcel', 'clue_pub_tab'],
  },
  {
    id: 'clue_fusebox_key',
    sourceHeroId: 'hero_04_family_cat',
    targetHeroIds: ['hero_11_led_neighbor', 'hero_01_christmas_manager', 'hero_05_angel_intern'],
    title: { hu: 'A lépcsőházi biztosítéktábla', en: 'The Staircase Fusebox' },
    summary: {
      hu: {
        cute: 'László bácsi 40 000 LED-jétől zümmög a panelház főbiztosítéka — szilveszterre érdemes gyertyát készíteni!',
        sarcastic: 'Cirmi kiszúrta: a panelház biztosítéktáblája pont 40 000 LED-nél kezd füstölni. Szilveszter éjjel még izgalmas lesz!',
        savage: 'Az 1979-es biztosítéktábla zümmög a 40 000 LED alatt — szilveszterkor tutira elsötétül az egész lépcsőház!',
      },
      en: {
        cute: 'Uncle László’s 40,000 LEDs make the block fusebox hum — spare candles for NYE will be handy!',
        sarcastic: 'Cirmi noticed the panel block’s main breaker maxes out right at 40,000 LEDs. Foreshadowing for New Year’s Eve!',
        savage: 'The 1979 fusebox is sweating sparks under 40,000 LEDs — NYE is 100% blowing the staircase lights out!',
      },
    },
    boardPos: { x: 82, y: 74 },
    connectedClueIds: ['clue_tree_platform', 'clue_sentient_pine'],
  },
  {
    id: 'clue_sentient_pine',
    sourceHeroId: 'hero_04_family_cat',
    targetHeroIds: ['hero_06_sentient_tree', 'hero_04_family_cat'],
    title: { hu: 'A suttogó nordmann fenyő', en: 'The Whispering Nordmann Fir' },
    summary: {
      hu: {
        cute: 'A fenyőpiacon az egyik különleges nordmann fenyő halkan visszasuttogott Cirminek!',
        sarcastic: 'Cirmi esküszik rá, hogy a piac legszebb nordmann fenyője megszólalt és diplomatikus tűzszünetet kért a díszekre.',
        savage: 'Egy fenyőfa konkrétan tárgyalni kezdett a macskával a piacon — Alsóbejgli hivatalosan is varázslatos hely!',
      },
      en: {
        cute: 'One special Nordmann fir at the tree market whispered warmly right back to Cirmi!',
        sarcastic: 'Cirmi swears the finest Nordmann at the market spoke up and negotiated a bauble non-aggression pact.',
        savage: 'A literal sentient spruce cut a peace treaty with the neighborhood cat — Alsóbejgli is peak weird.',
      },
    },
    boardPos: { x: 80, y: 18 },
    connectedClueIds: ['clue_tree_platform', 'clue_fusebox_key'],
  },
];

export const SECRET_CLUE_MAP: Record<string, SecretClueDef> = Object.fromEntries(
  NEIGHBORHOOD_SECRETS.map((c) => [c.id, c]),
);
