import type { HeroStory } from '../../types/game';

export const HERO_08_STORY: HeroStory = {
  heroId: 'hero_08_teen',
  introNarrator: {
    hu: {
      cute: 'Szia, Lili! A bejgli tudja ám, hogy a nagy fejhallgató mögött hatalmas szív dobog! Süss titokban egy doboz mézeskalácsot a családnak, és lepd meg őket!',
      sarcastic: 'Ó, megérkezett a tini, aki „totál utálja a karácsonyt”! A megátkozott bejgli átlát a fekete kapucnin: csináljuk meg titokban azt a mézeskalácsot, mielőtt bárki észreveszi, hogy cuki vagy!',
      savage: 'Fekete kapucni fel, szemforgatás 200%! De a bejgli tudja a titkodat, Lili: valójában szívből készíted az ajándékot a családnak — csak meg ne tudják, hogy érzelmeid vannak!',
    },
    en: {
      cute: 'Hey Lili! The beigli knows a huge warm heart beats behind those oversized headphones! Secretly bake a box of gingerbread cookies and surprise your family!',
      sarcastic: 'Oh look, the teen who thinks Christmas is "so cringe"! Your cursed pastry narrator sees right through the black hoodie — let’s craft that secret gingerbread gift without blowing your cool cover!',
      savage: 'Hoodie up, eye-rolls at 200%! Yet the cursed beigli knows your secret: you’re secretly crafting the sweetest gift in the block while pretending to be allergic to tinsel!',
    },
  },
  startingItems: ['oversized_headphones'],
  goals: [
    {
      id: 'goal_h8_box',
      title: { hu: 'Készítsd el a Titkos Mézeskalács-dobozt', en: 'Craft the Secret Gingerbread Box' },
      hint: {
        hu: {
          cute: 'Szerezz fűszeres cukormázat a Hipermarketben és szép dobozt a Mosókonyhában, majd kombináld őket!',
          sarcastic: 'Hipermarket (cukormáz) + Mosókonyha (díszdoboz) → kombináld a táskádban, szigorúan „ironikusan”!',
          savage: 'Zsákolj cukormázat a Hipermarketből és dobozt a Mosókonyhából, aztán kombináld őket!',
        },
        en: {
          cute: 'Grab gingerbread icing at the Supermarket and a gift tin in the Laundry Room, then combine them!',
          sarcastic: 'Supermarket (icing) + Laundry Room (tin box) → combine "purely ironically" in inventory!',
          savage: 'Grab icing from the Supermarket and a tin from the Laundry Room, then combine!',
        },
      },
      completedWhen: { hasFlags: ['flag_h8_cookie_box'] },
    },
    {
      id: 'goal_h8_drop',
      title: { hu: 'Tedd le titokban a dobozt a Panel Lépcsőházban', en: 'Leave the surprise gift in the Panel Staircase' },
      hint: {
        hu: {
          cute: 'Térj vissza a Panel Lépcsőházba, és hagyd az ajtónál a meleg szívű meglepetést!',
          sarcastic: 'Vissza a Panel Lépcsőházba: dobd le a mézeskalácsot, és tegyél úgy, mintha csak arra jártál volna!',
          savage: 'Vissza a Lépcsőházba — hagyd ott a sütit és menekülj megőrzött tini-méltósággal!',
        },
        en: {
          cute: 'Return to the Panel Staircase and leave your heartfelt surprise by the family door!',
          sarcastic: 'Back to the Panel Staircase: drop the cookies and pretend you barely care!',
          savage: 'Sneak back to the Panel Staircase, drop the cookies, and defend your edgy reputation!',
        },
      },
      completedWhen: { hasFlags: ['flag_h8_finale_done'] },
    },
  ],
  items: {
    oversized_headphones: {
      id: 'oversized_headphones',
      icon: '🎧',
      name: { hu: 'Zajszűrős Fejhallgató', en: 'Noise-Canceling Headphones' },
      description: {
        hu: { cute: 'Titokban egy meghitt téli akusztikus lejátszási lista szól benne!', sarcastic: 'Kívülről kemény rocknak tűnik — belül titokban karácsonyi indie dalok szólnak rajta.', savage: 'Páncél a plázás csilingelés ellen (és egy titkos karácsonyi playlist van rajta).' },
        en: { cute: 'Secretly playing a cozy acoustic winter playlist!', sarcastic: 'Looks edgy from outside — secretly streaming cozy acoustic carols.', savage: 'Shield against mall pop carols (hiding an unironically sweet winter playlist).' },
      },
      lookText: {
        hu: { cute: 'Melegen tartja a füledet a téli szélben!', sarcastic: 'A „ciki karácsony” álca alapfelszerelése.', savage: 'Elit tini-védelem!' },
        en: { cute: 'Keeps your ears cozy in the snow!', sarcastic: 'Essential gear for pretending not to care.', savage: 'Elite teen armor!' },
      },
    },
    gingerbread_icing: {
      id: 'gingerbread_icing',
      icon: '🍪',
      name: { hu: 'Fahéjas Mézeskalács & Cukormáz', en: 'Spiced Gingerbread & Icing' },
      description: {
        hu: { cute: 'Frissen sült, szív alakú mézeskalácsok és hófehér cukormáz!', sarcastic: '„Csak unatkoztam, azért díszítettem ki mind a húszat tökéletesre!”', savage: 'Profi cukrász-szintű mézeskalács — szigorúan „véletlenül” lett ennyire cuki.' },
        en: { cute: 'Freshly baked heart-shaped gingerbread and snow-white icing!', sarcastic: '"I was just bored, that’s why all twenty cookies have perfect lace piping!"', savage: 'Bakery-grade gingerbread — purely accidental perfection, obviously.' },
      },
      lookText: {
        hu: { cute: 'Kombináld a mosókonyhai díszdobozzal!', sarcastic: 'Kombináld a fémdobozzal a táskádban!', savage: 'Kombináld a dobozzal!' },
        en: { cute: 'Combine with the gift tin from the Laundry Room!', sarcastic: 'Combine with the cookie tin in your bag!', savage: 'Combine with the tin now!' },
      },
    },
    vintage_tin: {
      id: 'vintage_tin',
      icon: '🎁',
      name: { hu: 'Retro Süteményes Fémdoboz', en: 'Vintage Cookie Tin' },
      description: {
        hu: { cute: 'Igazi klasszikus fémdoboz — ezúttal tényleg süti lesz benne, nem varrókészlet!', sarcastic: 'Történelmi csavar: a magyar fémdobozban most kivételesen NEM tű és cérna lesz, hanem valódi süti!', savage: 'Megtöröd az ősi átkot: ebbe a fémdobozba valódi mézeskalács kerül, nem gombok!' },
        en: { cute: 'A classic decorative tin — for once holding actual cookies, not sewing thread!', sarcastic: 'Historic plot twist: a Hungarian cookie tin that actually contains cookies instead of needles!', savage: 'Breaking generational trauma by putting actual cookies inside the sewing-kit tin!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a mézeskaláccsal!', sarcastic: 'Kombináld a mézeskaláccsal a táskádban!', savage: 'Töltsd meg mézeskaláccsal!' },
        en: { cute: 'Combine with the gingerbread!', sarcastic: 'Combine with the gingerbread in inventory!', savage: 'Fill with gingerbread now!' },
      },
    },
    secret_cookie_box: {
      id: 'secret_cookie_box',
      icon: '💝',
      name: { hu: 'Titkos „Nem-Is-Érdekel” Sütidoboz', en: 'Secret "Totally-Not-Caring" Cookie Box' },
      description: {
        hu: { cute: 'Szeretettel díszített mézeskalácsok egy kis üzenettel: „Boldog karácsonyt, Anyu és Apu!”', sarcastic: 'Gondosan becsomagolt, gyönyörű mézeskalács — a tetején menő fekete szalaggal, hogy ne legyen túl giccses.', savage: 'A legédesebb titkos ajándék Alsóbejglin — maximális szív, nulla lebukás!' },
        en: { cute: 'Lovingly iced gingerbread with a tiny note: "Merry Christmas, Mom & Dad!"', sarcastic: 'Exquisite homemade cookies tied with cool black ribbon to protect your edgy cred.', savage: 'Sweetest stealth gift in town — maximum heart, intact teen dignity!' },
      },
      lookText: {
        hu: { cute: 'Tedd le a családi ajtó elé a Panel Lépcsőházban!', sarcastic: 'Használd a családi ajtón a Panel Lépcsőházban!', savage: 'Dobd le a Lépcsőházban és fuss!' },
        en: { cute: 'Leave it at your family door in the Panel Staircase!', sarcastic: 'Use this on your door in the Panel Staircase!', savage: 'Drop it in the Staircase and vanish!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'gingerbread_icing',
      itemB: 'vintage_tin',
      resultItemId: 'secret_cookie_box',
      consumeInputs: true,
      message: {
        hu: { cute: 'Gondosan elrendezted a mézeskalácsokat a fémdobozban — gyönyörű lett!', sarcastic: 'Kész a tökéletes „én egyáltalán nem készültem” ajándékdoboz!', savage: 'Bumm! A retro varródoboz végre valódi sütit rejt — zseniális!' },
        en: { cute: 'You arranged the iced gingerbread neatly inside the tin — gorgeous!', sarcastic: 'Crafted the ultimate "I totally didn’t try hard" handmade gift!', savage: 'Boom! Actual cookies inside the vintage tin — instant legend!' },
      },
      effects: {
        setFlags: ['flag_h8_cookie_box'],
        meterDelta: { spirit: 14, harmony: 12, stress: -6 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h8_icing_aisle',
      locationId: 'fb_supermarket',
      label: { hu: 'Sütés-Polc (Mézeskalács & Máz)', en: 'Baking Aisle (Gingerbread & Icing)' },
      bounds: { x: 0.28, y: 0.44, w: 0.28, h: 0.3 },
      visualType: 'stall',
      icon: '🍪',
      visibleWhen: { missingFlags: ['flag_h8_got_icing'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Fahéj, szegfűszeg és színes cukormáz — máris ünnepi illata van!', sarcastic: 'Gyorsan tedd a kosárba, mielőtt meglát valamelyik osztálytársad!', savage: 'Sütés-alapanyagok titkos akcióhoz — senki nem látta!' },
        en: { cute: 'Cinnamon, cloves, and snowy icing — smells like pure holiday warmth!', sarcastic: 'Grab it fast before a classmate spots you buying festive sprinkles!', savage: 'Stealth baking supplies — zero witnesses!' },
      },
      interactText: {
        hu: { cute: 'Megvetted a mézeskalács-csomagot! Keress hozzá egy szép dobozt a Mosókonyhában!', sarcastic: 'Cukormáz bezsákolva! Irány a Mosókonyha a fémdobozért!', savage: 'Máz megvan — irány a Mosókonyha!' },
        en: { cute: 'You picked up the gingerbread & icing! Find a nice tin in the Laundry Room!', sarcastic: 'Icing acquired! Head to the Laundry Room for a vintage tin!', savage: 'Icing looted — hit the Laundry Room!' },
      },
      interactEffects: {
        addItems: ['gingerbread_icing'],
        setFlags: ['flag_h8_got_icing'],
        meterDelta: { budget: -8, spirit: 8 },
      },
    },
    {
      id: 'hs_h8_tin_shelf',
      locationId: 'ab_panel_laundry',
      label: { hu: 'Régi Süteményes Doboz', en: 'Vintage Cookie Tin' },
      bounds: { x: 0.64, y: 0.36, w: 0.26, h: 0.32 },
      visualType: 'item',
      icon: '🎁',
      visibleWhen: { missingFlags: ['flag_h8_got_tin'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Egy szép havas mintás fémdoboz Irénke néni polcán!', sarcastic: 'Kinyitod... és ezúttal tényleg üres, nincs benne varrókészlet!', savage: 'Tiszta fémdoboz, nulla tű és cérna — karácsonyi csoda!' },
        en: { cute: 'A pretty snow-painted tin on Grandma’s shelf!', sarcastic: 'You pop the lid... miracle! No sewing needles inside!', savage: 'Empty vintage tin with zero buttons inside — holiday miracle!' },
      },
      interactText: {
        hu: { cute: 'Elvitted a fémdobozt! Kombináld a mézeskaláccsal a táskádban!', sarcastic: 'Doboz megvan! Kombináld a mézeskaláccsal!', savage: 'Doboz a táskában — kombináld a mézeskaláccsal!' },
        en: { cute: 'Took the vintage tin! Combine it with the gingerbread in your bag!', sarcastic: 'Tin secured! Combine with the gingerbread!', savage: 'Tin grabbed — combine with the gingerbread!' },
      },
      interactEffects: {
        addItems: ['vintage_tin'],
        setFlags: ['flag_h8_got_tin'],
        discoverClues: ['clue_teen_playlist'],
        meterDelta: { spirit: 8 },
      },
    },
    {
      id: 'hs_h8_broke_student',
      locationId: 'ab_pub',
      label: { hu: 'Bence, a Fáradt Egyetemista', en: 'Bence, Broke Student' },
      bounds: { x: 0.4, y: 0.42, w: 0.24, h: 0.32 },
      visualType: 'npc',
      icon: '🍜',
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Bence számolgatja a 30 eurós ünnepi keretét egy bögre forró tea mellett.', sarcastic: 'Egy egyetemista, aki épp azt számolja, hány ajándék jön ki tizenkétezer forintból.', savage: 'Bence láthatóan bajban van a költségvetéssel — egy apró kedvesség sokat jelentene!' },
        en: { cute: 'Bence is carefully planning his 30-euro holiday budget over warm tea.', sarcastic: 'A broke university student trying to divide €30 across six relatives.', savage: 'Bence looks stressed over his tiny budget — drop some stealth kindness!' },
      },
      interactCondition: { missingFlags: ['flag_h8_helped_student'] },
      interactBlockedText: {
        hu: { cute: 'Bence mosolyogva hajtogatja a papírcsillagokat, amiket mutattál neki!', sarcastic: 'Már segítettél Bencének — ne aggódj, nem árulja el, hogy kedves vagy!', savage: 'Bence már hálásan mosolyog — titkod biztonságban!' },
        en: { cute: 'Bence is happily folding the paper stars you showed him!', sarcastic: 'Already helped Bence — your edgy reputation stays safe!', savage: 'Bence is grinning — secret kindness intact!' },
      },
      interactText: {
        hu: { cute: 'Megosztottál Bencével pár kreatív kézműves ajándékötletet — teljesen felderült! (És megígérte, nem mondja el senkinek, hogy kedves vagy!)', sarcastic: 'Tíz perc alatt megtanítottad origami csillagot hajtogatni. Rejtett kedvesség — de maradjon köztünk!', savage: 'Stealth jófejség! Kisegítetted a csóró egyetemistát, a karmád az egekben!' },
        en: { cute: 'You shared creative handmade gift tips with Bence — his whole face lit up!', sarcastic: 'Taught him origami stars in five minutes. Hidden kindness — sworn to secrecy!', savage: 'Stealth decency! Helped the broke student out and rocketed your karma!' },
      },
      interactEffects: {
        setFlags: ['flag_h8_helped_student'],
        meterDelta: { spirit: 12, karma: 16, stress: -8 },
        kindnessPoints: 2,
      },
    },
    {
      id: 'hs_h8_home_door',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Családi Lakásajtó', en: 'Family Apartment Door' },
      bounds: { x: 0.44, y: 0.36, w: 0.24, h: 0.38 },
      visualType: 'door',
      icon: '💝',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'Bentről meleg fenyőillat és a szüleid nevetése hallatszik.', sarcastic: 'Az ajtó, ahol leteheted a titkos sütidobozt — vagy végre be is ölelheted őket.', savage: 'Itt az igazság pillanata: titkos letétel vagy nyílt ölelés?' },
        en: { cute: 'Warm pine scent and your parents’ laughter drift from inside.', sarcastic: 'Drop the secret cookie tin here — or dare to actually hug your parents!', savage: 'Moment of truth: stealth drop or actual heartfelt hug?' },
      },
      talkDialogueId: 'dlg_h8_parents',
      itemUses: [
        {
          itemId: 'secret_cookie_box',
          condition: { missingFlags: ['flag_h8_delivered_box'] },
          message: {
            hu: { cute: 'Odatetted a gyönyörű süteményes dobozt a küszöbre, és csengettél — a szüleid szeme azonnal felcsillant!', sarcastic: 'Csöngettél, a kezedben a fémdoboz — „Csak megmaradt egy kis tészta, ne csináljatok belőle ügyet!”', savage: 'Átadtad a mesterművet — a szüleid konkrétan elérzékenyültek!' },
            en: { cute: 'You presented the lovely cookie tin — your parents’ eyes immediately lit up!', sarcastic: 'Handed over the tin with a casual shrug: "Just leftover dough, no big deal!"', savage: 'Delivered the masterpiece — your parents are genuinely beaming!' },
          },
          effects: {
            removeItems: ['secret_cookie_box'],
            setFlags: ['flag_h8_delivered_box'],
            meterDelta: { harmony: 18, spirit: 18, stress: -10 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h8_parents: {
      id: 'dlg_h8_parents',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'parents',
          portrait: '🏠',
          text: {
            hu: { cute: 'Szia, Lili! Bejössz egy forró kakaóra és egy közös filmre?', sarcastic: 'Szia, kincsem! Tudjuk, hogy „ciki” a karácsony, de ugye leülsz mellénk egy kicsit?', savage: 'Anyu és Apu mosolyogva néz rád a nappaliból — lekerül a fejhallgató?' },
            en: { cute: 'Hey Lili! Want to come in for hot cocoa and a holiday movie together?', sarcastic: 'Hi kiddo! We know Christmas is "so cringe," yet we saved you the best couch spot.', savage: 'Mom and Dad grin from the couch — time to lower the headphones?' },
          },
          choices: [
            {
              id: 'drop_cool_act',
              condition: { hasFlags: ['flag_h8_delivered_box'] },
              text: {
                hu: { cute: 'Persze! Levettem a fejhallgatót — boldog karácsonyt, nagyon szeretlek titeket!', sarcastic: 'Na jó, csak mert finom a kakaó... boldog karácsonyt, ti ciki szülők! *ölelés*', savage: 'Oké, beismerem: nem is utálom a karácsonyt. Kóstoljátok meg a mézeskalácsot!' },
                en: { cute: 'Of course! Headphones off — Merry Christmas, I love you both!', sarcastic: 'Fine, only because the cocoa smells good... Merry Christmas, you dorks! *hug*', savage: 'Okay fine, I don’t hate Christmas. Now eat my damn-good gingerbread!' },
              },
              response: {
                hu: { cute: 'Hatalmas családi ölelés és ropogós mézeskalács — a legszebb pillanat az évben!', sarcastic: 'Hirtelen őszinte pillanat! Még a megátkozott bejgli is elmorzsolt egy könnycseppet!', savage: 'Páncél le, szeretet 1000% — az év legmelegebb karácsonya!' },
                en: { cute: 'Giant family hug and warm gingerbread — best moment of the year!', sarcastic: 'Sudden sincere moment! Even your sarcastic pastry narrator is beaming!', savage: 'Armor dropped, warmth 1000% — warmest Christmas Eve on the block!' },
              },
              effects: {
                setFlags: ['flag_h8_warm_hug', 'flag_h8_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'stay_edgy',
              condition: { missingFlags: ['flag_h8_delivered_box'] },
              text: {
                hu: { cute: 'Köszi, mindjárt jövök — csak még hallgatok egy dalt!', sarcastic: '„Totál ciki ez a fa” — mormolod, de azért elveszel egy szaloncukrot.', savage: 'Fejhallgató marad, szemforgatás csúcsra járatva!' },
                en: { cute: 'Thanks, be right there — just finishing one song!', sarcastic: '"So cringe," you mutter while sneaking two szaloncukor candies.', savage: 'Headphones stay on, maximum teen mystique preserved!' },
              },
              response: {
                hu: { cute: 'Nevetve megkínálnak kakaóval — úgyis tudják, hogy szereted őket!', sarcastic: 'Szüleid összenéznek és mosolyognak — úgyis átlátnak rajtad!', savage: 'Megmaradt a menő imidzs — és a kakaó is!' },
                en: { cute: 'They laugh and hand you cocoa anyway — they know you love them!', sarcastic: 'Your parents exchange knowing smiles — they see right through you!', savage: 'Edgy mystique preserved — cocoa still acquired!' },
              },
              effects: {
                setFlags: ['flag_h8_edgy_done', 'flag_h8_finale_done', 'flag_finale_triggered'],
              },
            },
          ],
        },
      },
    },
  },
  endings: {
    secret: {
      id: 'secret',
      type: 'secret',
      badgeIcon: '🎧',
      title: { hu: 'Titkos Befejezés: A Fekete Kapucni Arany Szíve', en: 'Secret Ending: Gold Heart Under the Black Hoodie' },
      summary: {
        hu: { cute: 'Segítettél Bencének, tökéletes mézeskalácsot sütöttél, és levetted a fejhallgatót egy igazi családi ölelésre!', sarcastic: 'Elbukott a „utálom a karácsonyt” álca — de soha nem volt még ilyen jó érzés lebukni!', savage: '100%-os szív-győzelem! Még a bejgli is elismerte, hogy te vagy a legmenőbb tini Alsóbejglin!' },
        en: { cute: 'You helped Bence, baked gorgeous gingerbread, and took off your headphones for a giant family hug!', sarcastic: 'Your "I hate Christmas" cover is completely blown — and you’ve never been happier!', savage: '100% heart triumph! Even the cursed beigli crowned you coolest teen in town!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Kívül zord, belül csupa cukormáz!', sarcastic: 'Csípős tini, édes szív.', savage: 'Edgy páncél, puha belső!' }, en: { cute: 'Cool outside, pure icing inside!', sarcastic: 'Snarky teen, sweet heart.', savage: 'Edgy shell, soft core!' } },
        balanced: { hu: { cute: 'Tökéletes karácsony!', sarcastic: 'Menő és meghitt!', savage: '10/10!' }, en: { cute: 'Perfect Christmas!', sarcastic: 'Cool and cozy!', savage: '10/10!' } },
        saint: { hu: { cute: 'Igazi titkos jótevő!', sarcastic: 'Szent tini!', savage: 'Szent kapucni!' }, en: { cute: 'True stealth saint!', sarcastic: 'Saint teen!', savage: 'Saint hoodie!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Bence, a Csóró Egyetemista!', sarcastic: 'Feloldva: a 30 eurós Egyetemista!', savage: 'Feloldva: a Csóró Egyetemista!' },
        en: { cute: 'Unlocked: Bence, the Broke Student!', sarcastic: 'Unlocked: The Broke Student (€30 Budget)!', savage: 'Unlocked: The Broke Student!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '💝',
      title: { hu: 'Szívhez Szóló: Mézeskalács-Ölelés', en: 'Heart-Warming: Gingerbread Hug' },
      summary: {
        hu: { cute: 'A sütidoboz mindenkinek mosolyt csalt az arcára!', sarcastic: 'Valódi süti a fémdobozban — a szüleid örökre emlegetni fogják!', savage: 'Tini-győzelem: finom süti, meleg kanapé!' },
        en: { cute: 'Your cookie tin lit up everyone’s faces!', sarcastic: 'Real cookies in the sewing tin — your parents will tell this story forever!', savage: 'Teen win: killer cookies, cozy couch!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép este!', sarcastic: 'Cuki!', savage: 'Jó volt!' }, en: { cute: 'Sweet evening!', sarcastic: 'Cute!', savage: 'Nice!' } },
        balanced: { hu: { cute: 'Meghitt ünnep!', sarcastic: 'Klasszikus!', savage: 'Szuper!' }, en: { cute: 'Cozy holiday!', sarcastic: 'Classic!', savage: 'Great!' } },
        saint: { hu: { cute: 'Nagyon kedves!', sarcastic: 'Szent karma!', savage: 'Arany szív!' }, en: { cute: 'So sweet!', sarcastic: 'Saint karma!', savage: 'Gold heart!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Csóró Egyetemista!', sarcastic: 'Feloldva: a Csóró Egyetemista!', savage: 'Feloldva: a Csóró Egyetemista!' },
        en: { cute: 'Unlocked: The Broke Student!', sarcastic: 'Unlocked: The Broke Student!', savage: 'Unlocked: The Broke Student!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🎵',
      title: { hu: 'Túlélve: Menő Imidzs Megőrizve', en: 'Survived: Cool Cred Preserved' },
      summary: {
        hu: { cute: 'Kakaóval és zenével nyugisan telt az este!', sarcastic: 'Megmaradt a kemény tini-imidzs, és azért a szaloncukor is elfogyott!', savage: 'Zéró giccs, teli pohár kakaó!' },
        en: { cute: 'Cocoa and good music made for a chill night!', sarcastic: 'Kept your edgy rep intact while sneaking all the tree candies!', savage: 'Zero cringe, full mug of cocoa!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Nyugis este!', sarcastic: 'Menő!', savage: 'Kemény!' }, en: { cute: 'Chill night!', sarcastic: 'Cool!', savage: 'Edgy!' } },
        balanced: { hu: { cute: 'Szép karácsony!', sarcastic: 'Stabil!', savage: 'Korrekt!' }, en: { cute: 'Nice Christmas!', sarcastic: 'Solid!', savage: 'Clean!' } },
        saint: { hu: { cute: 'Titkos jó szív!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Secret warm heart!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Csóró Egyetemista!', sarcastic: 'Feloldva: a Csóró Egyetemista!', savage: 'Feloldva: a Csóró Egyetemista!' },
        en: { cute: 'Unlocked: The Broke Student!', sarcastic: 'Unlocked: The Broke Student!', savage: 'Unlocked: The Broke Student!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: Kiszórt Cukormáz', en: 'Disaster: Icing Explosion' },
      summary: {
        hu: { cute: 'Cukormázas lett az egész konyha, de közösen nevetve sütöttetek újat!', sarcastic: 'Porcukor-hóvihar a konyhában — legalább vicces fotó lett!', savage: 'Konyhai porcukor-apokalipszis, 100% röhögés!' },
        en: { cute: 'Icing dusted the whole kitchen, so everyone laughed and baked another batch together!', sarcastic: 'Powdered-sugar blizzard in the flat — iconic holiday photo!', savage: 'Kitchen frosting chaos, 100% wholesome laughs!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás baki!', sarcastic: 'Cuki káosz!', savage: 'Vad sütés!' }, en: { cute: 'Funny mishap!', sarcastic: 'Cute chaos!', savage: 'Wild baking!' } },
        balanced: { hu: { cute: 'Jót nevettetek!', sarcastic: 'Vicces emlék!', savage: 'Legendás!' }, en: { cute: 'Great laughs!', sarcastic: 'Fun memory!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Szeretettel takarítottatok!', sarcastic: 'Karma-süti!', savage: 'Szent máz!' }, en: { cute: 'Cleaned up with hugs!', sarcastic: 'Karma cookies!', savage: 'Saint icing!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Csóró Egyetemista!', sarcastic: 'Feloldva: a Csóró Egyetemista!', savage: 'Feloldva: a Csóró Egyetemista!' },
        en: { cute: 'Unlocked: The Broke Student!', sarcastic: 'Unlocked: The Broke Student!', savage: 'Unlocked: The Broke Student!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.stress >= 90) return 'disaster';
    if (flags.includes('flag_h8_warm_hug') && flags.includes('flag_h8_helped_student')) return 'secret';
    if (flags.includes('flag_h8_warm_hug')) return 'heartwarming';
    return 'survived';
  },
};
