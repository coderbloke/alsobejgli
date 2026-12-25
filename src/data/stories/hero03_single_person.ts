import type { HeroStory } from '../../types/game';

export const HERO_03_STORY: HeroStory = {
  heroId: 'hero_03_single_person',
  introNarrator: {
    hu: {
      cute: 'Szia! Én vagyok a családi bejgli. December 25. van, indul a nagy rokonjárás! Készülj fel vidáman a „Na, van már valaki?” kérdésekre, segíts egy kedves szomszédnak, és élvezd a családi vacsorát!',
      sarcastic: 'Üdv az Arany Bejgli Kocsmában! Ma a szingli rokon szerepében indulsz a december 25-i rokonjárás-maratonra. Gyűjts túlélő-kellékeket, mielőtt Magdi néni rákezd a „Mikor házasodsz már?” kihallgatásra!',
      savage: 'December 25., a szinglik végítélete! Fél óra múlva nyolc nagynéni kérdezi egyszerre, mikor lesz már esküvő. A megátkozott bejgli veled van — fegyverkezz fel humorral, mielőtt kimész vidékre!',
    },
    en: {
      cute: 'Hello! Family beigli here. It is Dec 25 — time for the Relatives Marathon! Prep a warm smile for the "So, seeing anyone?" questions, spread a little kindness, and enjoy family dinner!',
      sarcastic: 'Welcome to the Golden Beigli Pub! Today you play the Single Relative entering Hungary’s Dec 25–26 Relatives Marathon. Prep your verbal armor before Aunt Magdi launches the "So, when are you getting married?" tribunal!',
      savage: 'Dec 25: peak interrogation season for every unmarried adult in Hungary! Your cursed pastry narrator has your back — gather comedic defense gear before heading to the Countryside dinner!',
    },
  },
  startingItems: ['single_survival_notes'],
  goals: [
    {
      id: 'goal_h3_kit',
      title: { hu: 'Állítsd össze a Rokon-Terelő Kártyát', en: 'Craft the Relative Deflection Card' },
      hint: {
        hu: {
          cute: 'Beszélj a pultossal a Kocsmában a söralátétért, nézz be az Irodaházba a bögréért, majd kombináld őket!',
          sarcastic: 'Arany Bejgli Kocsma (söralátét) + Felsőbejgli Irodaház (céges bögre) → kombináld a táskádban!',
          savage: 'Szerezd meg a pultos bölcs söralátétét és a céges Secret Santa bögrét, aztán gyúrd össze őket!',
        },
        en: {
          cute: 'Chat with the bartender for a witty coaster, grab the Secret Santa mug at the Office, then combine them!',
          sarcastic: 'Pub coaster + Office Secret Santa mug → combine in your bag for the ultimate Aunt-deflection weapon.',
          savage: 'Grab pub wisdom and corporate mug nonsense, then combine them into a dinner-table shield!',
        },
      },
      completedWhen: { hasFlags: ['flag_h3_kit_ready'] },
    },
    {
      id: 'goal_h3_church',
      title: { hu: 'Látogass el a Templom térre egy kis békéért (opcionális kedvesség)', en: 'Visit Church Square for peace (optional kindness)' },
      hint: {
        hu: {
          cute: 'A Templom téren a kántor meleg teát oszt — egy kis segítség csodás hangulatot ad!',
          sarcastic: 'Ugorj be a Templom térre levegőt venni a rokonjárás előtt — a kántornak jól jön egy segítő kéz!',
          savage: 'Mielőtt beleveted magad a rokon-arénába, ugorj be a Templom térre jó karmát gyűjteni!',
        },
        en: {
          cute: 'The choir leader at Church Square is serving warm tea — lending a hand brings real warmth!',
          sarcastic: 'Catch your breath at Church Square before the family marathon — helping out pays off!',
          savage: 'Stock up on good karma at Church Square before facing Aunt Magdi!',
        },
      },
      completedWhen: { hasFlags: ['flag_h3_helped_church'] },
    },
    {
      id: 'goal_h3_dinner',
      title: { hu: 'Tükrözd Magdi néni kérdéseit a Nagyszülők Házában', en: 'Survive Aunt Magdi’s dinner at the Grandparents’ House' },
      hint: {
        hu: {
          cute: 'Utazz a Nagyszülők Házába, és beszélgess Magdi nénivel az ünnepi asztalnál!',
          sarcastic: 'Irány a Vidék! Használd a Terelő Kártyát vagy a tiszta őszinteséget Magdi néninél!',
          savage: 'Menj ki vidékre és nézz szembe Magdi néni párkapcsolati kihallgatásával!',
        },
        en: {
          cute: 'Head to the Grandparents’ House and chat with Aunt Magdi at the holiday table!',
          sarcastic: 'Travel to the Countryside and face Aunt Magdi with your deflection kit or honest heart!',
          savage: 'March into the village house and survive Aunt Magdi’s marriage interrogation!',
        },
      },
      completedWhen: { hasFlags: ['flag_h3_finale_done'] },
    },
  ],
  items: {
    single_survival_notes: {
      id: 'single_survival_notes',
      icon: '📝',
      name: { hu: 'Rokonjárás Túlélő-jegyzet', en: 'Relatives Marathon Notes' },
      description: {
        hu: {
          cute: 'Kedves témák listája, ha elakadna a beszélgetés az asztalnál.',
          sarcastic: 'Vész-témaváltók listája: 1. Időjárás. 2. Töltött káposzta. 3. Melyik csatornán megy Kevin?',
          savage: 'Hadi terv december 25-re: hogyan tereld el a szót a magánéletedről három másodperc alatt.',
        },
        en: {
          cute: 'A cheerful list of cozy conversation topics for family dinner.',
          sarcastic: 'Emergency pivot topics: 1. Snowfall. 2. Stuffed cabbage. 3. Which channel has Home Alone?',
          savage: 'Tactical playbook for dodging "So why are you still single?" in under three seconds.',
        },
      },
      lookText: {
        hu: {
          cute: '„Mindig dicsérd meg a káposztát — az mindenkit boldoggá tesz!”',
          sarcastic: '„Soha ne mondd, hogy jól vagy egyedül, mert azt kihívásnak veszik.”',
          savage: '„Aranyszabály: ha kérdeznek a házasságról, kérdezz vissza a halászlé-tésztáról!”',
        },
        en: {
          cute: '"Always compliment the stuffed cabbage — instant smiles all around!"',
          sarcastic: '"Never say you’re happy single unless you want six surprise blind-date proposals."',
          savage: '"Golden rule: answer every wedding question by asking about fish-soup noodles."',
        },
      },
    },
    pub_coaster: {
      id: 'pub_coaster',
      icon: '🍺',
      name: { hu: 'Arany Bejgli Söralátét-Bölcsesség', en: 'Golden Beigli Coaster Wisdom' },
      description: {
        hu: {
          cute: 'Vidám karácsonyi poénok a pultos legjobb gyűjteményéből.',
          sarcastic: 'A pultos hátoldalra firkantott tuti visszavágásai minden nagynéni-kérdésre.',
          savage: 'Évtizedes kocsmai bölcsesség egy söralátéten — garantáltan lefegyverzi a rokonokat.',
        },
        en: {
          cute: 'Cheerful holiday comebacks from the pub’s favorite bartender.',
          sarcastic: 'Hand-scribbled bartender zingers guaranteed to pivot any awkward dinner question.',
          savage: 'Decades of neighborhood pub diplomacy compressed onto one cardboard coaster.',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld a céges bögrével egy vicces beszélgetős kártyává!',
          sarcastic: 'Társítsd a felsőbejgli irodai Secret Santa bögrével a táskádban!',
          savage: 'Kombináld a céges bögrével a táskádban a végső rokon-pajzsért!',
        },
        en: {
          cute: 'Combine this with the office mug for a fun dinner conversation prop!',
          sarcastic: 'Combine with the Felsőbejgli Secret Santa mug in your bag.',
          savage: 'Combine with the corporate mug to forge the ultimate relative shield!',
        },
      },
    },
    office_mug: {
      id: 'office_mug',
      icon: '🍵',
      name: { hu: '„A Csapat Hőse” Céges Bögre', en: '"Team Synergy Hero" Office Mug' },
      description: {
        hu: {
          cute: 'Vidám ünnepi bögre a céges ajándékhúzásról!',
          sarcastic: 'A 3000 forintos kötelező Secret Santa bögre, amin hatalmas betűkkel áll: „SYNERGY”.',
          savage: 'Tipikus céges ajándék: gagyi szlogen, de nagyszerű kellék a „nagyon elfoglalt vagyok a karrieremmel” sztorihoz!',
        },
        en: {
          cute: 'A cheerful festive mug from the office Secret Santa exchange!',
          sarcastic: 'A 10-euro mandatory Secret Santa mug screaming "Q4 SYNERGY" in Comic Sans.',
          savage: 'Peak corporate gift junk — perfect prop for claiming you’re "married to your thriving career."',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld a kocsmai söralátéttel a táskádban!',
          sarcastic: 'Kombináld a söralátéttel — a kettő együtt verhetetlen alibi!',
          savage: 'Gyúrd össze a söralátéttel a táskádban!',
        },
        en: {
          cute: 'Combine this with the pub coaster in your inventory!',
          sarcastic: 'Combine with the pub coaster for unstoppable dinner-table alchemy.',
          savage: 'Combine with the coaster right now!',
        },
      },
    },
    deflection_kit: {
      id: 'deflection_kit',
      icon: '🛡️',
      name: { hu: 'Rokon-Terelő Készlet', en: 'Relative Deflection Kit' },
      description: {
        hu: {
          cute: 'Kedves humor és frappáns témaváltók, amiken az egész asztal jót nevet!',
          sarcastic: 'A szingli diplomácia csúcsa: bögre + bölcsesség = azonnali békés témaváltás a káposztára.',
          savage: 'Tökéletes humor-pajzs: egyetlen mosollyal hatástalanítja a „mikor házasodsz?” támadást!',
        },
        en: {
          cute: 'Warm humor and witty topic-switchers that get the whole table laughing!',
          sarcastic: 'Peak solo diplomacy: corporate mug + pub wisdom = instant pivot to stuffed cabbage.',
          savage: 'Anti-interrogation armor forged from pure Hungarian irony!',
        },
      },
      lookText: {
        hu: {
          cute: 'Használd bátran Magdi néninél a Nagyszülők Házában!',
          sarcastic: 'Vidd el a Nagyszülők Házába, és mutasd meg Magdi néninek!',
          savage: 'Irány vidékre — használd Magdi nénin a vacsoránál!',
        },
        en: {
          cute: 'Use this warmly when chatting with Aunt Magdi at the Grandparents’ House!',
          sarcastic: 'Bring this to the Countryside house and deploy it on Aunt Magdi!',
          savage: 'Head to the village house and flash this at Aunt Magdi!',
        },
      },
    },
  },
  combineRules: [
    {
      itemA: 'pub_coaster',
      itemB: 'office_mug',
      resultItemId: 'deflection_kit',
      consumeInputs: true,
      message: {
        hu: {
          cute: 'Összeraktad a vicces söralátétet és a bögrét — kész a jókedvű Rokon-Terelő Készlet!',
          sarcastic: 'Mestermű! A céges bögre és a kocsmai bölcsesség egyesült a Rokon-Terelő Készletben. Most már jöhet Magdi néni!',
          savage: 'Kész a legendás Rokon-Terelő Pajzs! Egyetlen nagynéni sem tud majd meglepni a leves fölött!',
        },
        en: {
          cute: 'You paired the witty coaster and festive mug into a cheerful Relative Deflection Kit!',
          sarcastic: 'Masterstroke! Corporate mug meets pub wisdom to forge the Relative Deflection Kit. Bring on Aunt Magdi!',
          savage: 'Boom! Anti-Aunt Shield forged! No marital interrogation stands a chance!',
        },
      },
      effects: {
        setFlags: ['flag_h3_kit_ready'],
        meterDelta: { stress: -10, spirit: 10 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    // === GOLDEN BEIGLI PUB ===
    {
      id: 'hs_h3_bartender',
      locationId: 'ab_pub',
      label: { hu: 'Pultos (Arany Bejgli Kocsma)', en: 'Bartender (Golden Beigli Pub)' },
      bounds: { x: 0.34, y: 0.4, w: 0.28, h: 0.34 },
      visualType: 'npc',
      icon: '🍻',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'A pultos fahéjas forró teát főz, és mindenkinek van egy jó sztorija!',
          sarcastic: 'A kerület nem hivatalos terapeutája: több családi karácsonyi drámát hallott, mint bárki más.',
          savage: 'Szakértő pultos, aki pontosan tudja, hogyan kell túlélni december 25-ét.',
        },
        en: {
          cute: 'The bartender brews cinnamon tea and greets everyone with a warm chuckle!',
          sarcastic: 'Alsóbejgli’s unofficial therapist — has heard every holiday family saga since 1998.',
          savage: 'Veteran bartender armed with spiced tea and elite relative-dodging tactics.',
        },
      },
      talkDialogueId: 'dlg_h3_bartender',
    },
    {
      id: 'hs_h3_tea_ledger',
      locationId: 'ab_pub',
      label: { hu: '„Közösségi Tea” Füzet', en: '"Community Hot Tea" Ledger' },
      bounds: { x: 0.72, y: 0.52, w: 0.18, h: 0.2 },
      visualType: 'item',
      icon: '📒',
      visibleWhen: { missingFlags: ['flag_h3_read_ledger'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Egy kedves kis füzet a pult szélén: „Ingyen forró tea diákoknak és szomszédoknak”.',
          sarcastic: 'Valaki húsz bögre meleg teát fizetett előre névtelenül — a sarokban apró monogram: „B.B.”',
          savage: 'Na nézd csak: megint „B.B.”! A morgós Béla bácsi titokban a fél város teáját fizeti!',
        },
        en: {
          cute: 'A sweet little ledger on the bar: "Prepaid hot tea for students and neighbors."',
          sarcastic: 'Twenty mugs of hot winter tea prepaid anonymously — signed in tiny ink: "B.B."',
          savage: 'Caught again! Grumpy Uncle Béla ("B.B.") quietly pays the pub’s hot-tea tab every December!',
        },
      },
      interactText: {
        hu: {
          cute: 'Feljegyezted a kedves titkot a Szomszédsági Titkok táblára — milyen szép gesztus!',
          sarcastic: 'Újabb bizonyíték Béla bácsi titkos jóságáról! Felkerült a parafatáblára.',
          savage: 'Béla bácsi jótékonykodási aktája bővült! Nyom rögzítve a táblán!',
        },
        en: {
          cute: 'Pinned this heartwarming community secret to your Neighborhood Secrets board!',
          sarcastic: 'More proof of Uncle Béla’s undercover generosity — pinned to the corkboard!',
          savage: 'Another secret good deed by Uncle Béla logged on the red-string board!',
        },
      },
      interactEffects: {
        setFlags: ['flag_h3_read_ledger'],
        discoverClues: ['clue_pub_tab'],
        meterDelta: { spirit: 8, karma: 6 },
      },
    },

    // === FELSŐBEJGLI OFFICE ===
    {
      id: 'hs_h3_secret_santa_desk',
      locationId: 'fb_office',
      label: { hu: 'Céges Secret Santa Asztal', en: 'Office Secret Santa Table' },
      bounds: { x: 0.58, y: 0.44, w: 0.26, h: 0.3 },
      visualType: 'item',
      icon: '🍵',
      visibleWhen: { missingFlags: ['flag_h3_took_mug'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Az irodai karácsonyi asztalon még ott vár az ajándék bögréd és egy kis pogácsa!',
          sarcastic: 'Langyos pogácsa és a kötelező Secret Santa bögre: „A Csapat Hőse”.',
          savage: 'Az egyetlen szép dolog a céges buliból: egy bögre, amivel lenyűgözheted a rokonokat.',
        },
        en: {
          cute: 'Your festive office mug and a plate of warm scones are waiting on the table!',
          sarcastic: 'Lukewarm corporate scones beside a mandatory "Team Synergy Hero" mug.',
          savage: 'Peak office Christmas loot — grab the mug before HR schedules another slide deck.',
        },
      },
      interactText: {
        hu: {
          cute: 'Felvetted a vidám céges bögrét! Kombináld a kocsmai söralátéttel a táskádban.',
          sarcastic: 'Begyűjtötted a „SYNERGY” bögrét! Most már kombinálhatod a söralátéttel.',
          savage: 'Bögre bezsákolva! Kombináld a söralátéttel a táskádban!',
        },
        en: {
          cute: 'You picked up the cheerful office mug! Combine it with the pub coaster in your bag.',
          sarcastic: 'Snagged the "SYNERGY" mug — combine it with the pub coaster in inventory!',
          savage: 'Mug acquired! Combine it with the coaster to forge dinner armor!',
        },
      },
      interactEffects: {
        addItems: ['office_mug'],
        setFlags: ['flag_h3_took_mug'],
        meterDelta: { spirit: 4 },
      },
    },
    {
      id: 'hs_h3_boss_notebook',
      locationId: 'fb_office',
      label: { hu: 'A Főnök Nyitott Füzete', en: 'The Boss’s Open Notebook' },
      bounds: { x: 0.16, y: 0.46, w: 0.24, h: 0.24 },
      visualType: 'sign',
      icon: '📓',
      visibleWhen: { missingFlags: ['flag_h3_boss_clue'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A munkamániás főnök asztalán kézzel írt köszönőkártyák lapulnak minden kollégának!',
          sarcastic: 'A KPI-grafikonok mögött a főnök kézzel írt egy megható köszönőbeszédet. Micsoda fordulat!',
          savage: 'Ki hitte volna: a táblázat-robot főnöknek valójában szíve van — tele kézzel írt dicséretekkel!',
        },
        en: {
          cute: 'Handwritten thank-you cards for every teammate peek out of the workaholic boss’s notebook!',
          sarcastic: 'Behind the quarterly synergy charts hides a genuinely sweet handwritten thank-you speech!',
          savage: 'Plot twist: the KPI-obsessed boss secretly wrote warm thank-you cards for the whole staff!',
        },
      },
      interactText: {
        hu: {
          cute: 'Rögzítetted a szívmelengető felfedezést a Szomszédsági Titkok táblán!',
          sarcastic: 'Új nyom a parafatáblán — a munkamániás főnök története még tartogat meglepetéseket!',
          savage: 'Főnök-titok feltűzve a táblára — meglepően cuki fordulat!',
        },
        en: {
          cute: 'Pinned this heartwarming discovery onto the Neighborhood Secrets board!',
          sarcastic: 'New corkboard clue — turns out the workaholic boss has a hidden soft side!',
          savage: 'Boss secret pinned! Even corporate towers have a pulse in December!',
        },
      },
      interactEffects: {
        setFlags: ['flag_h3_boss_clue'],
        discoverClues: ['clue_office_kpi'],
        meterDelta: { spirit: 6, karma: 6 },
      },
    },

    // === CHURCH SQUARE ===
    {
      id: 'hs_h3_choir_tea',
      locationId: 'ab_church',
      label: { hu: 'Adventi Forró Tea Stand', en: 'Advent Warm Tea Stand' },
      bounds: { x: 0.36, y: 0.5, w: 0.28, h: 0.26 },
      visualType: 'stall',
      icon: '🕯️',
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A templom előtti adventi koszorú mellett gőzölgő gyümölcsteát osztanak a járókelőknek.',
          sarcastic: 'Békés harangszó, nulla párkapcsolati kérdés — és a kórusnak pont elkélne egy kis segítség a bögrékkel.',
          savage: 'A város egyetlen csendes pontja december 25-én — segíts a kórusnak egy jó karma-löketért!',
        },
        en: {
          cute: 'Beside the glowing Advent wreath, volunteers pour steaming fruit tea for passersby.',
          sarcastic: 'Peaceful bells, zero marriage questions — and the choir could use an extra hand pouring mugs.',
          savage: 'The sole oasis of calm on Dec 25 — help pour tea for a huge karma boost!',
        },
      },
      interactCondition: { missingFlags: ['flag_h3_helped_church'] },
      interactBlockedText: {
        hu: {
          cute: 'A harangok békésen szólnak, minden bögre tele van meleg teával.',
          sarcastic: 'Már segítettél a kórusnak — most nyugodt szívvel mehetsz a rokonjárásra!',
          savage: 'Jó cselekedet pipa — irány vidékre!',
        },
        en: {
          cute: 'Church bells chime gently and every winter mug is brimming with warm tea.',
          sarcastic: 'Already helped the choir — you’re glowing with calm holiday energy!',
          savage: 'Good deed logged — now go conquer family dinner!',
        },
      },
      interactText: {
        hu: {
          cute: 'Segítettél meleg teát osztani a harangszó alatt — csendes békesség töltötte el a szívedet!',
          sarcastic: 'Tíz perc teaosztás a hóesésben, és hirtelen már egyáltalán nem idegesít a rokonjárás. Rejtett kedvesség!',
          savage: 'Tiszta nyugalom és óriási jó karma: segítettél a kórusnak, a stresszed a felére zuhant!',
        },
        en: {
          cute: 'You helped pour steaming fruit tea under the ringing bells — calm warmth fills your heart!',
          sarcastic: 'Ten minutes pouring winter tea in the snow, and suddenly Aunt Magdi doesn’t seem scary at all.',
          savage: 'Stress cut in half, karma skyrocketing — hidden kindness at Church Square paid off big!',
        },
      },
      interactEffects: {
        setFlags: ['flag_h3_helped_church'],
        meterDelta: { stress: -14, spirit: 14, harmony: 8, karma: 16 },
        kindnessPoints: 2,
      },
    },

    // === COUNTRYSIDE: GRANDPARENTS' HOUSE ===
    {
      id: 'hs_h3_aunt_magdi',
      locationId: 'cs_village_house',
      label: { hu: 'Magdi néni az Ünnepi Asztalnál', en: 'Aunt Magdi at the Dinner Table' },
      bounds: { x: 0.56, y: 0.42, w: 0.28, h: 0.36 },
      visualType: 'npc',
      icon: '💍',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Magdi néni szeretettel kínál töltött káposztával — és már csillog a szemében a nagy kérdés!',
          sarcastic: 'Magdi néni már mély levegőt vett: három másodperc múlva elhangzik a „Na, és mikor házasodsz?”',
          savage: 'A december 25-i főellenség: Magdi néni egy tál töltött káposztával és negyven párkapcsolati kérdéssel.',
        },
        en: {
          cute: 'Aunt Magdi warmly offers stuffed cabbage — and that classic curious sparkle is in her eyes!',
          sarcastic: 'Aunt Magdi just inhaled deeply: T-minus 3 seconds to "So, when are you getting married?"',
          savage: 'Final boss of Dec 25: Aunt Magdi wielding stuffed cabbage and forty unsolicited matchmaking questions.',
        },
      },
      talkDialogueId: 'dlg_h3_magdi',
      itemUses: [
        {
          itemId: 'deflection_kit',
          condition: { missingFlags: ['flag_h3_deflected_magdi'] },
          message: {
            hu: {
              cute: 'Megmutattad a vicces kártyát és a bögrét — Magdi néni jót nevetett, és büszkén dicsérte a humorodat!',
              sarcastic: 'Tökéletes hárítás! A bögre és a kocsmai poén úgy megnevettette Magdi nénit, hogy teljesen megfeledkezett a vőlegény-keresésről!',
              savage: 'KO a vacsoraasztalnál! Az egész család dőlt a nevetéstől, a kihallgatás hivatalosan is lefújva!',
            },
            en: {
              cute: 'You shared your witty coaster and mug — Aunt Magdi burst out laughing and beamed with pride!',
              sarcastic: 'Flawless deflection! The synergy mug and pub zinger had Aunt Magdi laughing so hard she forgot all about weddings!',
              savage: 'Critical comedy hit! The whole table roared with laughter and the marriage tribunal collapsed!',
            },
          },
          effects: {
            removeItems: ['deflection_kit'],
            setFlags: ['flag_h3_deflected_magdi'],
            unlockAchievements: ['marriage_dodger'],
            meterDelta: { stress: -14, harmony: 16, spirit: 12 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h3_bartender: {
      id: 'dlg_h3_bartender',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'bartender',
          portrait: '🍻',
          text: {
            hu: {
              cute: 'Üdv az Arany Bejgliben! Indul a nagy rokonjárás? Adjak egy jókedvű söralátétet útravalónak?',
              sarcastic: 'Na mi az, szingli túlélő? Hallom, Magdi néni már bemelegített a „mikor házasodsz?” kérdésre!',
              savage: 'Jó estét a bátor katonának! Kérsz egy kis kocsmai bölcsességet a rokonjárás-maratonhoz?',
            },
            en: {
              cute: 'Welcome to the Golden Beigli! Off to the Relatives Marathon? Want a cheerful coaster for the road?',
              sarcastic: 'Ah, a brave solo survivor! Heard Aunt Magdi is warming up her wedding questions already!',
              savage: 'Welcome to crisis HQ! Need some battle-tested pub wisdom before facing the relatives?',
            },
          },
          choices: [
            {
              id: 'take_coaster',
              condition: { missingFlags: ['flag_h3_got_coaster'] },
              text: {
                hu: {
                  cute: 'Igen, nagyon köszönöm — jól jön egy kis humor!',
                  sarcastic: 'Ide vele! Minden védőfelszerelésre szükségem van!',
                  savage: 'Adj két adag bölcsességet, főnök — nagy lesz a csata!',
                },
                en: {
                  cute: 'Yes please, thank you — a little humor is always welcome!',
                  sarcastic: 'Hand it over! I need every piece of verbal armor I can get!',
                  savage: 'Load me up, boss — dinner is gonna be intense!',
                },
              },
              response: {
                hu: {
                  cute: 'Tessék a szerencse-söralátét! És ha még egy vicces ajándékot kombinálsz hozzá, mindenki mosolyogni fog!',
                  sarcastic: 'Nesze a söralátét! Kombináld a céges bögréddel az irodából, és garantált a nevetés!',
                  savage: 'Itt a söralátét! Ugorj el az irodai bögréért, kombináld a kettőt, és legyőzhetetlen leszel!',
                },
                en: {
                  cute: 'Here is your lucky coaster! Combine it with something fun from the office for guaranteed smiles!',
                  sarcastic: 'Take the coaster! Combine it with your office Secret Santa mug for unstoppable dinner charm.',
                  savage: 'Grab the coaster, grab the corporate mug at the Office, combine them, and win Christmas!',
                },
              },
              effects: {
                addItems: ['pub_coaster'],
                setFlags: ['flag_h3_got_coaster'],
                meterDelta: { spirit: 8, stress: -4 },
              },
            },
            {
              id: 'just_visiting',
              text: {
                hu: { cute: 'Köszönöm, csak benéztem egy mosolyra!', sarcastic: 'Köszi, már indulok is!', savage: 'Köszi, megyek a csatába!' },
                en: { cute: 'Thanks, just popped in for a warm hello!', sarcastic: 'Cheers, heading out now!', savage: 'Cheers, off to the frontlines!' },
              },
              response: {
                hu: { cute: 'Boldog ünnepeket!', sarcastic: 'Sok sikert Magdi nénivel!', savage: 'Tartsd a frontot!' },
                en: { cute: 'Happy holidays!', sarcastic: 'Good luck with Aunt Magdi!', savage: 'Stay strong out there!' },
              },
            },
          ],
        },
      },
    },
    dlg_h3_magdi: {
      id: 'dlg_h3_magdi',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'aunt_magdi',
          portrait: '💍',
          text: {
            hu: {
              cute: 'Jaj, drágám, de jó, hogy itt vagy! Egyél még töltött káposztát! És mondd csak... van már valaki az életedben?',
              sarcastic: 'Szervusz, szívem! Tessék, még két gombóc káposzta. Na, és mondd csak őszintén: mikor táncolunk már az esküvődön?',
              savage: 'Ülj le, egyél, mert elfogysz! Na bökd ki: a szomszéd Zoli már másodszor nősül, te mikor szánod már rá magad?!',
            },
            en: {
              cute: 'Oh sweetheart, so lovely to see you! Have more stuffed cabbage! And tell me... is there someone special in your life?',
              sarcastic: 'Welcome dear! Here’s two more scoops of stuffed cabbage. Now tell Auntie: when are we dancing at your wedding?',
              savage: 'Sit down and eat! The neighbor’s kid is already on marriage number two — what are you waiting for?!',
            },
          },
          choices: [
            {
              id: 'sincere_heart_talk',
              condition: { hasFlags: ['flag_h3_deflected_magdi'] },
              text: {
                hu: {
                  cute: 'Magdi néni, köszönöm, hogy ennyire szeretsz — most tényleg boldog vagyok, és jó itt lenni veletek!',
                  sarcastic: 'Tudod mit, Magdi néni? A poén félretéve: tényleg jól vagyok, és hálás vagyok, hogy aggódsz értem — jöhet még egy káposzta!',
                  savage: 'Na jó, félre az iróniát egy másodpercre: jól vagyok egyedül is, de baromi jó, hogy ilyen család vár haza!',
                },
                en: {
                  cute: 'Aunt Magdi, thank you for caring so much — I’m genuinely happy right now, and so glad to be here with all of you!',
                  sarcastic: 'Jokes aside, Aunt Magdi: I’m truly happy right now, and I know you only ask because you care — pass the stuffed cabbage!',
                  savage: 'Dropping the sarcasm for a second: I’m genuinely thriving solo, and I’m lucky to have a family this loud and loving!',
                },
              },
              response: {
                hu: {
                  cute: 'Magdi néni elérzékenyülve megölel: „Igazad van, kincsem — csak azt akarom, hogy boldog légy!” Mindenki koccint!',
                  sarcastic: 'Csend lesz egy másodpercre — aztán Magdi néni elmosolyodik és megölel: „Jól van, szívem. Nem kérdezem többet. Na, még egy kis bejglit!”',
                  savage: 'Hirtelen őszinte pillanat! Magdi néni szeme megcsillan, átölel, és kijelenti: „Tényleg boldognak látszol — erre igyunk!”',
                },
                en: {
                  cute: 'Aunt Magdi wraps you in a big hug: "You’re right, sweetheart — I just want you happy!" Everyone raises a glass!',
                  sarcastic: 'A beat of silence — then Aunt Magdi smiles warmly and hugs you: "Fair enough, dear. No more wedding questions. Now have more beigli!"',
                  savage: 'Sudden sincere moment! Aunt Magdi actually listens, hugs you tight, and toasts your happiness with the whole table!',
                },
              },
              effects: {
                setFlags: ['flag_h3_sincere_breakthrough', 'flag_h3_finale_done', 'flag_finale_triggered'],
                meterDelta: { harmony: 18, spirit: 18, stress: -12, karma: 14 },
              },
            },
            {
              id: 'use_beigli_clue_pivot',
              condition: { hasClues: ['clue_beigli_tag'] },
              unlockedByClueId: 'clue_beigli_tag',
              text: {
                hu: {
                  cute: 'Nézze csak, Magdi néni — hallotta már a lépcsőházi masnis bejgli legendáját?',
                  sarcastic: 'Esküvő helyett itt egy nagyobb rejtély: tudta, hogy az a diós bejgli már hat lakást megjárt 2023 óta?!',
                  savage: 'Hagyjuk a szerelmi életemet — inkább beszéljünk arról, hogy a sarokban lévő bejglin HAT áthúzott név van!',
                },
                en: {
                  cute: 'Wait, Aunt Magdi — have you heard the adorable legend of the stairwell ribboned beigli?',
                  sarcastic: 'Forget weddings — did you know that walnut beigli has been re-gifted through SIX apartments since 2023?!',
                  savage: 'Skip my dating life — let’s investigate the SIX crossed-out names on that cursed beigli roll!',
                },
              },
              response: {
                hu: {
                  cute: 'Az egész asztal nevetve kezdi találgatni a bejgli útját — csodás, felszabadult este lett belőle!',
                  sarcastic: 'Zseniális elterelés! Az egész család fél órán át a vándorló bejglin nevet, a házasság témát örökre elfelejtve!',
                  savage: 'Mesteri pletyka-bomba! A bejgli-nyomozás azonnal átvette az estét — még a Bejgli is pirul a sarokban!',
                },
                en: {
                  cute: 'The whole table bursts into delighted detective chatter about the traveling beigli — total joy!',
                  sarcastic: 'Genius pivot! The family spends an hour tracing the re-gifted pastry’s journey and forgets all about weddings!',
                  savage: 'Weaponized neighborhood gossip! The beigli mystery hijacks dinner and saves your sanity!',
                },
              },
              effects: {
                setFlags: ['flag_h3_beigli_pivot', 'flag_h3_finale_done', 'flag_finale_triggered'],
                unlockAchievements: ['marriage_dodger'],
                meterDelta: { harmony: 16, spirit: 16, stress: -14 },
              },
            },
            {
              id: 'awkward_stumble',
              condition: { missingFlags: ['flag_h3_deflected_magdi'] },
              text: {
                hu: {
                  cute: 'Ööö... még nem, de majd egyszer! (Hoppá, elfelejtettem a kis készletemet...)',
                  sarcastic: 'Hát, izé... a macska számít? (Jaj, ebből háromórás kihallgatás lesz!)',
                  savage: '„Ööö, én és a hűtőm nagyon boldogok vagyunk!” — na, erre biztosan lecsapnak!',
                },
                en: {
                  cute: 'Um... not yet, someday! (Oops, forgot my conversation prop...)',
                  sarcastic: 'Er... does adopting a cat count? (Uh-oh, incoming three-hour matchmaking seminar!)',
                  savage: '"Me and my microwave are very happy together!" — brace for maximum aunt panic!',
                },
              },
              response: {
                hu: {
                  cute: 'Magdi néni lelkesen elkezd bemutatni három ismerős unokaöcsöt, de végül együtt nevettek rajta!',
                  sarcastic: 'Hoppá! Magdi néni előhúzta a családi fotóalbumot és négy telefonszámot — hosszú este lesz!',
                  savage: 'Azonnal beindult a nagy családi társkereső bizottság — de legalább a káposzta isteni!',
                },
                en: {
                  cute: 'Aunt Magdi eagerly lists three nice cousins’ friends, though everyone ends up chuckling warmly!',
                  sarcastic: 'Uh-oh! Aunt Magdi whipped out four phone numbers and a family photo album — buckle up!',
                  savage: 'Emergency Family Matchmaking Committee convened immediately — at least the cabbage rocks!',
                },
              },
              effects: {
                meterDelta: { stress: 22, harmony: -10 },
                setFlags: ['flag_h3_awkward', 'flag_h3_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '🥂',
      title: {
        hu: 'Titkos Befejezés: A Rokonok Tényleg Meghallgatnak',
        en: 'Secret Ending: The Relatives Actually Listen',
      },
      summary: {
        hu: {
          cute: 'A humor, a templom téri kedvességed és az őszinte szavaid csodát tettek: az egész asztal rád emelte a poharát, és Magdi néni megígérte, hogy jövőre csak a boldogságodról kérdez!',
          sarcastic: 'Történelmi áttörés a magyar rokonjárás történetében: nemcsak túlélted a „mikor házasodsz?” támadást, hanem őszinte, meleg beszélgetéssé fordítottad!',
          savage: 'Lehetetlen küldetés teljesítve! Egyetlen nagynéni sem akar már összehozni a szomszéd unokaöccsével — ehelyett mindenki téged ünnepel!',
        },
        en: {
          cute: 'Your humor, Church Square kindness, and honest words worked pure magic: everyone toasted your happiness and Aunt Magdi promised zero wedding pressure next year!',
          sarcastic: 'Historic milestone in Hungarian family dinners: you turned the marriage tribunal into genuine laughter, warmth, and mutual respect!',
          savage: 'Mission Impossible cleared! Zero blind-date setups, maximum stuffed cabbage, and the entire table genuinely cheering for you!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Kicsit tartottál tőle, de csodásan alakult!', sarcastic: 'Félve indultál, bajnokként zártál.', savage: 'Cinikus indítás, megható győzelem!' },
          en: { cute: 'Started hesitant, ended glowing!', sarcastic: 'Entered braced for combat, left a hero.', savage: 'Snarky entry, heartfelt crown!' },
        },
        balanced: {
          hu: { cute: 'Tökéletes humor és őszinteség!', sarcastic: 'Pont elég irónia, pont elég szív.', savage: 'Aranymetszésű családi diplomácia!' },
          en: { cute: 'Perfect blend of humor and heart!', sarcastic: 'Ideal mix of wit and warmth.', savage: 'Golden-ratio dinner diplomacy!' },
        },
        saint: {
          hu: { cute: 'A kedvességed mindenkit megérintett az ünnepen!', sarcastic: 'A templom téri karma ragyogott körülötted egész este!', savage: 'Szent-szintű szingli aura — megállíthatatlan!' },
          en: { cute: 'Your warmth touched everyone this Christmas!', sarcastic: 'That Church Square karma shone all evening!', savage: 'Unstoppable Saint-tier solo aura!' },
        },
      },
      unlocksHeroIds: ['hero_09_workaholic_boss'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Munkamániás Főnök — kíváncsi vagy a titkos füzetére?', sarcastic: 'Feloldva: a Munkamániás Főnök (KPI Károly)!', savage: 'Feloldva: a Munkamániás Főnök — ideje megnézni a céges karácsonyt!' },
        en: { cute: 'Unlocked: The Workaholic Boss — curious about that hidden notebook?', sarcastic: 'Unlocked: The Workaholic Boss!', savage: 'Unlocked: The Workaholic Boss — time to audit the office party!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🍲',
      title: {
        hu: 'Szívhez Szóló: Nevetés a Káposzta Felett',
        en: 'Heart-Warming: Laughter Over Stuffed Cabbage',
      },
      summary: {
        hu: {
          cute: 'Remekül sikerült a családi ebéd — sok nevetés, finom káposzta és meleg ölelések!',
          sarcastic: 'Elegánsan hárítottad a kérdéseket, megtömted a hasad káposztával, és tényleg jól érezted magad!',
          savage: 'Szingli győzelem: nulla sértődés, maximális röhögés, két adag töltött káposzta!',
        },
        en: {
          cute: 'A wonderfully joyful dinner filled with warm laughter, great cabbage, and big hugs!',
          sarcastic: 'Smoothly deflected the tough questions, ate royal portions of cabbage, and genuinely had a blast!',
          savage: 'Solo victory: zero drama, peak laughter, double helpings of stuffed cabbage!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'A végére nagyon jó kedved lett!', sarcastic: 'Becsületes hárítás!', savage: 'Kemény védekezés, jó eredmény!' },
          en: { cute: 'Ended up smiling ear to ear!', sarcastic: 'Clean defensive play!', savage: 'Stiff defense, sweet win!' },
        },
        balanced: {
          hu: { cute: 'Igazi szép családi ünnep!', sarcastic: 'Klasszikus győzelem!', savage: 'Profi rokonjárás!' },
          en: { cute: 'A truly lovely family holiday!', sarcastic: 'Textbook solo win!', savage: 'Pro-level relative navigation!' },
        },
        saint: {
          hu: { cute: 'Mindenki érezte a melegségedet!', sarcastic: 'A jó karmád minden vitát megelőzött.', savage: 'Szent nyugalom az asztalnál!' },
          en: { cute: 'Everyone felt your warmth!', sarcastic: 'Good karma neutralized every ambush.', savage: 'Pure zen at the table!' },
        },
      },
      unlocksHeroIds: ['hero_09_workaholic_boss'],
      nextHeroHint: {
        hu: { cute: 'Tipp: segíts a Templom téren is a titkos befejezésért! Feloldva: a Főnök.', sarcastic: 'Tipp: Templom tér + Rokon-Terelő Készlet = titkos befejezés! Feloldva: a Főnök.', savage: 'Kombináld a Templom teret a Terelő Készlettel a titkos végért! Feloldva: a Főnök.' },
        en: { cute: 'Tip: help out at Church Square too for the secret ending! Unlocked: The Boss.', sarcastic: 'Hint: Church Square + Deflection Kit unlocks the secret ending! Unlocked: The Boss.', savage: 'Hit Church Square + Deflection Kit next run for the secret ending! Unlocked: The Boss.' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🥂',
      title: {
        hu: 'Túlélve: Jövőre Is Megkérdezik',
        en: 'Survived: See You Next December',
      },
      summary: {
        hu: {
          cute: 'Kicsit izgultál, de mosolyogva végigcsináltad a rokonjárást és jóllaktál bejglivel!',
          sarcastic: 'Túlélted december 25–26-át minimális karcolással — egy év szünet a következő kihallgatásig!',
          savage: 'Kijöttél élve a rokon-maratonból, tele a hasad, szabad az életed — győzelem!',
        },
        en: {
          cute: 'A couple awkward chuckles, yet you smiled through the marathon and ate plenty of beigli!',
          sarcastic: 'Survived Dec 25–26 intact — 364 days until the next wedding inquiry!',
          savage: 'Escaped the relatives marathon alive with a full stomach and intact dignity!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Jövőre még könnyebb lesz!', sarcastic: 'Gyors menekülés, stabil túlélés.', savage: 'Taktikai visszavonulás teljesítve!' },
          en: { cute: 'Even smoother next year!', sarcastic: 'Clean escape, solid survival.', savage: 'Tactical retreat successful!' },
        },
        balanced: {
          hu: { cute: 'Szép, nyugodt karácsony!', sarcastic: 'Stabil magyar átlag!', savage: 'Korrekt túlélés!' },
          en: { cute: 'A nice, cozy Christmas!', sarcastic: 'Solid survival score!', savage: 'Respectable marathon finish!' },
        },
        saint: {
          hu: { cute: 'Kedvességeddel békét vittél a napba!', sarcastic: 'A jó szíved átvitt mindenen.', savage: 'Karma-pajzs működött!' },
          en: { cute: 'Your kindness brightened the day!', sarcastic: 'Good heart carried you through.', savage: 'Karma shield held strong!' },
        },
      },
      unlocksHeroIds: ['hero_09_workaholic_boss'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Munkamániás Főnök!', sarcastic: 'Feloldva: a Munkamániás Főnök!', savage: 'Feloldva: a Munkamániás Főnök!' },
        en: { cute: 'Unlocked: The Workaholic Boss!', sarcastic: 'Unlocked: The Workaholic Boss!', savage: 'Unlocked: The Workaholic Boss!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: {
        hu: 'Katasztrófa: Négy Vakrandi Januárra',
        en: 'Disaster: Four Blind Dates Booked for January',
      },
      summary: {
        hu: {
          cute: 'Hoppá, Magdi néni lelkesen leszervezett négy ismerős bemutatást — de legalább nagyon jót nevettetek a kanapén!',
          sarcastic: 'Elfogyott a védekezésed: januárra már négy „nagyon rendes mérnök unokaöcs” vár rád kávéra — de a töltött káposzta kárpótolt!',
          savage: 'Teljes diplomáciai összeomlás! A családi társkereső bizottság átvette az irányítást — viszont közben sírva röhögött az egész szoba!',
        },
        en: {
          cute: 'Oops, Aunt Magdi enthusiastically lined up four friendly introductions — though everyone ended up giggling together on the couch!',
          sarcastic: 'Defenses breached: you now have four January coffee dates with "very nice engineer second-cousins" — at least the cabbage slapped!',
          savage: 'Diplomatic wipeout! The Family Matchmaking Tribunal seized power — yet the whole room bonded laughing over beigli!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Legközelebb készülj a kis kártyával!', sarcastic: 'Készületlenül mentél a csatába!', savage: 'Pajzs nélkül ugrottál a mélyvízbe!' },
          en: { cute: 'Next time bring your fun conversation prop!', sarcastic: 'Entered the boss fight unequipped!', savage: 'Walked into dinner with zero armor!' },
        },
        balanced: {
          hu: { cute: 'Mindenki szeretettel gondolt rád!', sarcastic: 'Vicces emlék lett belőle!', savage: 'Káosz 100%, szeretet 100%!' },
          en: { cute: 'Everyone meant it with love!', sarcastic: 'Instant family comedy classic!', savage: 'Chaos 100%, family love 100%!' },
        },
        saint: {
          hu: { cute: 'Még így is bearanyoztad az estét!', sarcastic: 'A jó karmád miatt még kedvesek is lesznek azok a kávék!', savage: 'Szent karma — lehet, hogy még jó is sül ki belőle!' },
          en: { cute: 'You still warmed up the whole room!', sarcastic: 'With your karma, those coffees might actually be fun!', savage: 'Saint karma — watch one of those blind dates turn out great!' },
        },
      },
      unlocksHeroIds: ['hero_09_workaholic_boss'],
      nextHeroHint: {
        hu: { cute: 'Próbáld újra a Kocsma + Iroda kombinációval! Feloldva: a Főnök.', sarcastic: 'Legközelebb szerezd meg a söralátétet és a bögrét! Feloldva: a Főnök.', savage: 'Visszavágó a Rokon-Terelő Készlettel! Feloldva: a Főnök.' },
        en: { cute: 'Try again with the Pub + Office combo! Unlocked: The Boss.', sarcastic: 'Grab the coaster + mug next run! Unlocked: The Boss.', savage: 'Rematch with the Deflection Kit! Unlocked: The Boss.' },
      },
    },
  },
  resolveEnding({ meters, flags }) {
    if (flags.includes('flag_h3_awkward') || meters.stress >= 90) {
      return 'disaster';
    }
    if (
      (flags.includes('flag_h3_sincere_breakthrough') && flags.includes('flag_h3_helped_church')) ||
      (flags.includes('flag_h3_beigli_pivot') && flags.includes('flag_h3_helped_church'))
    ) {
      return 'secret';
    }
    if (
      flags.includes('flag_h3_sincere_breakthrough') ||
      flags.includes('flag_h3_beigli_pivot') ||
      (flags.includes('flag_h3_deflected_magdi') && meters.harmony >= 70)
    ) {
      return 'heartwarming';
    }
    return 'survived';
  },
};
