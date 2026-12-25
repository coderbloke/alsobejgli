import type { AchievementDef } from '../types/game';

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'home_alone_ritual',
    icon: '📺',
    title: { hu: 'Kevin megint otthon maradt', en: 'Kevin Left Home Again' },
    description: {
      hu: {
        cute: 'Megnézted a Reszkessetek, betörők!-et, ahogy az ünnephez illik!',
        sarcastic: 'Igazoltad, hogy a Reszkessetek, betörők! valóban minden magyar tévében megy egyszerre.',
        savage: 'Teljesítetted az alkotmányos kötelességedet: megnézted Kevint tizennyolcadszor is.',
      },
      en: {
        cute: 'Watched Home Alone just as Hungarian holiday tradition demands!',
        sarcastic: 'Confirmed that Reszkessetek, betörők! (Home Alone) airs on every Hungarian TV in December.',
        savage: 'Fulfilled your sacred Hungarian duty by watching Kevin wreck burglars for the eighteenth time.',
      },
    },
  },
  {
    id: 'nosy_neighbor',
    icon: '🔍',
    title: { hu: 'Kíváncsi szomszéd', en: 'Nosy Panel Neighbor' },
    description: {
      hu: {
        cute: 'Több tárgyat is alaposan megvizsgáltál!',
        sarcastic: 'Kétszer is megnéztél több dolgot, csak hogy halld a Bejgli csípős megjegyzéseit.',
        savage: 'Olyan alaposan bámulsz minden sarkot, mint a földszinti néni a kukucskálóból.',
      },
      en: {
        cute: 'Inspected several objects extra closely!',
        sarcastic: 'Double-examined objects just to trigger the Beigli narrator’s absurd remarks.',
        savage: 'Snooping harder than the ground-floor neighbor glued to her peephole.',
      },
    },
  },
  {
    id: 'secret_saint',
    icon: '✨',
    title: { hu: 'Titkos jótevő', en: 'Secret Holiday Saint' },
    description: {
      hu: {
        cute: 'Kedves voltál a mellékszereplőkkel is — és ez megérte!',
        sarcastic: 'Akkor is kedves voltál, amikor senki nem adott volna érte plusz pontot.',
        savage: 'Meglepően rendes embernek bizonyultál a karácsonyi káosz közepén.',
      },
      en: {
        cute: 'You were kind to minor characters — and warmth came right back!',
        sarcastic: 'Showed hidden kindness to side characters when you could have rushed past.',
        savage: 'Shockingly decent human behavior detected in the middle of December madness.',
      },
    },
    hidden: true,
  },
  {
    id: 'cabbage_diplomat',
    icon: '🍲',
    title: { hu: 'Töltöttkáposzta-diplomata', en: 'Stuffed Cabbage Diplomat' },
    description: {
      hu: {
        cute: 'Békét teremtettél a halászlé és a töltött káposzta körül!',
        sarcastic: 'Sikeresen lezártad a családi gasztro-polgárháborút áldozatok nélkül.',
        savage: 'Túlélted a halászlé-töltöttkáposzta csatát anélkül, hogy bárki megsértődött volna.',
      },
      en: {
        cute: 'Brought harmony to the fish soup and stuffed cabbage debate!',
        sarcastic: 'Ended the great Hungarian stuffed-cabbage recipe war without flipping the table.',
        savage: 'Negotiated a ceasefire in the sacred fish-soup-and-cabbage civil war.',
      },
    },
  },
  {
    id: 'beigli_whisperer',
    icon: '🥨',
    title: { hu: 'Bejgli-suttogó', en: 'Beigli Whisperer' },
    description: {
      hu: {
        cute: 'Felfedeztél egy titkos befejezést — a Bejgli nagyon boldog!',
        sarcastic: 'Elértél egy titkos befejezést, és a megátkozott bejgli először elérzékenyült.',
        savage: 'Megtörted a karácsonyi átkot egy titkos befejezéssel — a bejgli konkrétan könnyezik.',
      },
      en: {
        cute: 'Unlocked a secret ending — the Beigli is glowing with joy!',
        sarcastic: 'Found a secret ending and made a sarcastic walnut pastry genuinely emotional.',
        savage: 'Cracked open a secret ending and brought a jaded cursed beigli to tears.',
      },
    },
    hidden: true,
  },
  {
    id: 'queue_survivor',
    icon: '🎫',
    title: { hu: 'Sorszám #184 Túlélője', en: 'Queue Ticket #184 Survivor' },
    description: {
      hu: {
        cute: 'Türelemmel és mosollyal kivártad a decemberi postai sort!',
        sarcastic: 'Túlélted a magyar postát decemberben anélkül, hogy kaparós sorsjegyet vettél volna.',
        savage: 'Kibírtad a 184-es sorszámot — a jellemed mostantól gyémántkeménységű.',
      },
      en: {
        cute: 'Waited through the December post-office queue with patience and grace!',
        sarcastic: 'Survived a Hungarian post office in December without even buying a lottery ticket.',
        savage: 'Outlasted queue ticket #184 — your patience is now legally indestructible.',
      },
    },
  },
  {
    id: 'marriage_dodger',
    icon: '💍',
    title: { hu: '„Mikor házasodsz?” Mester', en: '"When Are You Marrying?" Master' },
    description: {
      hu: {
        cute: 'Bájosan és szívből válaszoltál a kíváncsi rokonok kérdéseire!',
        sarcastic: 'Mesterien elhárítottad a karácsonyi párkapcsolati kihallgatást két kanál leves között.',
        savage: 'Fekete öves rokon-terelő: minden „na és van már valaki?” kérdést elegánsan kivédtél!',
      },
      en: {
        cute: 'Answered curious relatives’ marriage questions with warmth and charm!',
        sarcastic: 'Expertly deflected every "So when are you settling down?" ambush over dinner.',
        savage: 'Black-belt relative dodger: deflected every marital interrogation without spilling soup.',
      },
    },
  },
  {
    id: 'gravity_scientist',
    icon: '🐾',
    title: { hu: 'Macska-Gravitációs Kutató', en: 'Feline Gravity Scientist' },
    description: {
      hu: {
        cute: 'Cirmi biztonságos játékkal ünnepelt, egyetlen gömb sem tört össze!',
        sarcastic: 'Kísérletileg igazoltad a gravitációt, majd kegyesen megkímélted a nagyi üvegdíszeit.',
        savage: 'Tudományos macska-diadal: minden dísz túlélte Cirmi hajnali 3-as tesztüzemét!',
      },
      en: {
        cute: 'Cirmi played with a cozy decoy ribbon and left every glass bauble intact!',
        sarcastic: 'Verified gravity scientifically, then graciously spared Grandma’s vintage ornaments.',
        savage: 'Peak feline mercy: not a single heirloom bauble was sacrificed to the 3 AM zoomies!',
      },
    },
  },
];

export const ACHIEVEMENT_MAP: Record<string, AchievementDef> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a]),
);
