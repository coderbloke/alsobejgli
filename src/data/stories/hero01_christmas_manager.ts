import type { HeroStory } from '../../types/game';

export const HERO_01_STORY: HeroStory = {
  heroId: 'hero_01_christmas_manager',
  introNarrator: {
    hu: {
      cute: 'Szia! Én vagyok a családi bejgli a lépcsőházból. Idén te szervezed először a nagy karácsonyt — szerezz fenyőfát, békítsd ki a konyhát, és gyűjts össze mindenkit a nagyszülőknél!',
      sarcastic: 'Üdv, játékos! Igen, hozzád beszélek. Egy háromszor továbbajándékozott diós bejgli vagyok, te pedig egy harmincas „Karácsonymenedzser” Excel-táblával. Hajrá: fenyőfa, halászlé-béke, szenteste. Ne hagyd, hogy megint visszacsomagoljanak.',
      savage: 'Na szevasz! Igen, egy megátkozott, hatodkézből továbbpasszolt bejgli narrálja az életedet. Szóval azt hitted, egy rohadt táblázattal levezényled a magyar karácsonyt? Mutasd meg: fa, töltött káposzta, szenteste — és eszedbe ne jusson megint továbbajándékozni!',
    },
    en: {
      cute: 'Hello! I am the family beigli (Hungarian walnut roll) from the stairwell. This year you are hosting Christmas for the first time — fetch a tree, unite the kitchen, and gather everyone at Grandma’s!',
      sarcastic: 'Hey player — yes, you staring at the screen. I am a thrice-regifted Hungarian walnut roll (beigli), and you are a thirty-something trying to project-manage Christmas with a spreadsheet. Get a tree, survive the stuffed-cabbage politics, and please actually eat me.',
      savage: 'Alright, listen up: you are being narrated by a cursed, endlessly regifted Hungarian pastry roll. You really brought a damn spreadsheet to a Hungarian family Christmas? Fine. Grab a tree, survive the fish-soup civil war, and break my regifting curse.',
    },
  },
  startingItems: ['christmas_spreadsheet', 'tram_pass'],
  goals: [
    {
      id: 'goal_tree',
      title: { hu: 'Szerezz karácsonyfát Alsóbejgli piacán', en: 'Get a Christmas tree at Alsóbejgli Market' },
      hint: {
        hu: {
          cute: 'Menj el a Fenyőfa Piacra, és beszélj az árussal egy szép fáról!',
          sarcastic: 'Ugorj át a Fenyőfa Piacra — és ne dőlj be az első banán alakú lucfenyőnek.',
          savage: 'Irány a Fenyőfa Piac! Szerezz egy fát, ami legalább nagyjából megáll a talpában.',
        },
        en: {
          cute: 'Head to the Christmas Tree Market in Alsóbejgli and chat with the vendor!',
          sarcastic: 'Visit the Alsóbejgli Tree Market and negotiate a fir that isn’t shaped like a boomerang.',
          savage: 'Hit the Tree Market and hustle a spruce that won’t topple onto the TV.',
        },
      },
      completedWhen: { hasFlags: ['flag_tree_acquired'] },
    },
    {
      id: 'goal_feast',
      title: { hu: 'Készítsd el az Ünnepi Béke-csomagot', en: 'Assemble the Holiday Feast Peace Kit' },
      hint: {
        hu: {
          cute: 'Vegyél fűszert a Felsőbejgli Vásárban és alapanyagot a Hipermarketben, majd kombináld őket a táskádban!',
          sarcastic: 'Felsőbejgli Vásár (paprika) + Hipermarket (ponty & káposzta) → kombináld a kettőt a táskádban a konyhai békéért!',
          savage: 'Rabolj paprikát Felsőbejgli sznob vásárából és káposztát a hiperből, aztán gyúrd össze őket a táskádban!',
        },
        en: {
          cute: 'Pick up paprika at Felsőbejgli Market and dinner ingredients at the Supermarket, then combine them in your bag!',
          sarcastic: 'Grab artisanal paprika at Felsőbejgli Market + carp & cabbage at the Supermarket, then combine them in your inventory.',
          savage: 'Loot overpriced paprika at posh Felsőbejgli Market and cabbage at the Supermarket, then combine them for kitchen peace.',
        },
      },
      completedWhen: { hasFlags: ['flag_feast_ready'] },
    },
    {
      id: 'goal_christmas_eve',
      title: { hu: 'Állítsd fel a fát és indítsd a Szentestét vidéken', en: 'Set up the tree & host Christmas Eve in the Countryside' },
      hint: {
        hu: {
          cute: 'Utazz a Nagyszülők Házába, tedd be a fát a tartóba, add oda a csomagot a nagyinak, és indítsd a vacsorát!',
          sarcastic: 'Irány a Vidék: fa a talpba, béke-csomag Irénke néninek — és ha kedves vagy, talán nekem is jut egy tányér!',
          savage: 'Húzz ki vidékre a nagyszülőkhöz, dobd talpba a fát, békítsd ki a nagyit, és mentsd meg a Szentestét!',
        },
        en: {
          cute: 'Travel to the Grandparents’ House, place the tree in the stand, hand Grandma the feast kit, and start dinner!',
          sarcastic: 'Head to the Countryside: mount the tree, deliver the peace kit to Grandma, and maybe slice a certain cursed pastry.',
          savage: 'Get out to the village house, jam the tree into the stand, appease Grandma, and survive Christmas Eve!',
        },
      },
      completedWhen: { hasFlags: ['flag_tree_placed', 'flag_feast_ready'] },
    },
  ],
  items: {
    christmas_spreadsheet: {
      id: 'christmas_spreadsheet',
      icon: '📊',
      name: { hu: 'Karácsonyi Excel-tábla', en: 'Christmas Spreadsheet' },
      description: {
        hu: {
          cute: 'Szépen színkódolt teendőlista minden ünnepi aprósághoz.',
          sarcastic: '47 soros, színkódolt vészterv percre pontos halászlé-tálalással.',
          savage: 'Egy harmincas túlélő fegyvere: Gantt-diagram a rokonok ellen. Kár, hogy a család nem olvas Excelt.',
        },
        en: {
          cute: 'A neatly color-coded checklist for every festive detail.',
          sarcastic: 'A 47-row color-coded master plan scheduling fish soup to the exact minute.',
          savage: 'A thirty-something’s delusional shield: a Gantt chart meant to control Hungarian relatives.',
        },
      },
      lookText: {
        hu: {
          cute: 'A lista elején ott díszeleg: „1. Mosolyogni. 2. Fenyőfa. 3. Káposzta-béke.”',
          sarcastic: 'A B14-es cellában pirossal villog: „NE engedd össze a bajai és a szegedi halászlé-tábort.”',
          savage: 'Minden cella piros, a költségvetés képlete #REF! hibát dob, de a remény hal meg utoljára.',
        },
        en: {
          cute: 'Line 1 reads: "1. Smile. 2. Pine tree. 3. Kitchen harmony."',
          sarcastic: 'Cell B14 flashes red: "Do NOT let two aunts debate Baja vs. Szeged fish soup recipes."',
          savage: 'Half the budget formulas show #REF!, yet your spreadsheet optimism refuses to die.',
        },
      },
    },
    tram_pass: {
      id: 'tram_pass',
      icon: '🚋',
      name: { hu: 'Sárga Villamosbérlet', en: 'Yellow Tram Pass' },
      description: {
        hu: {
          cute: 'Érvényes bérlet Alsóbejgli és Felsőbejgli között.',
          sarcastic: 'Bérlet a sárga villamosra — az ellenőr legnagyobb bánatára teljesen érvényes.',
          savage: 'Havi bérlet, amivel bármikor átszökhetsz a sznob Felsőbejglire anélkül, hogy megbüntetnének.',
        },
        en: {
          cute: 'Valid pass between Alsóbejgli and Felsőbejgli.',
          sarcastic: 'A valid pass for the iconic yellow tram — disappointing ticket inspectors since November.',
          savage: 'Your golden ticket across the class divide into posh Felsőbejgli without a fine.',
        },
      },
      lookText: {
        hu: {
          cute: 'A szélén kis hópehely-pecsét van a decemberi utazáshoz.',
          sarcastic: 'A hátuljára tollal felírtad a régi diákigazolványod számát, megszokásból.',
          savage: 'Kicsit gyűrött, de még bírja a decemberi tömörülést.',
        },
        en: {
          cute: 'Stamped with a cheerful little December snowflake.',
          sarcastic: 'Slightly crumpled from frantic pocket-checking every time someone in a vest boards.',
          savage: 'Battered by winter commuting, still cheaper than Felsőbejgli parking.',
        },
      },
    },
    cursed_beigli: {
      id: 'cursed_beigli',
      icon: '🥨',
      name: { hu: 'A Megátkozott Bejgli', en: 'The Cursed Beigli' },
      description: {
        hu: {
          cute: 'Egy szép, masnis diós bejgli, amelyik nagyon szeretne már valaki ünnepi asztalára kerülni.',
          sarcastic: 'A narrátorod celofánban. Gyanúsan friss marad, és csendben reméli, hogy végre felvágod.',
          savage: 'Én vagyok az, celofánba tekerve! Vigyázz rám, különben egész úton szurkálódni fogok.',
        },
        en: {
          cute: 'A ribboned walnut beigli roll hoping to finally grace a loving holiday table.',
          sarcastic: 'Your sarcastic narrator in cellophane. Defies expiration dates out of sheer longing to be eaten.',
          savage: 'Yes, you stuffed your own narrator into your backpack. Don’t squash my crust.',
        },
      },
      lookText: {
        hu: {
          cute: 'A masni alatt apró üzenet áll: „Szeretettel!” — több különböző kézírással.',
          sarcastic: '„Kérlek, ne ajándékozz tovább a szomszédnak” — esküszöm, ezt most tényleg a bejgli suttogta.',
          savage: 'Hat áthúzott név a szalagon. Ha még egyszer továbbadsz, kísérteni foglak januárig.',
        },
        en: {
          cute: 'Under the ribbon is a tiny note reading "With love!" in several cozy handwritings.',
          sarcastic: 'Six crossed-out gift tags. Did this pastry just sigh audibly in your coat pocket?',
          savage: 'Re-gifted across six households since 2023. Eat me with love or face eternal pastry guilt.',
        },
      },
    },
    warm_tea_thermos: {
      id: 'warm_tea_thermos',
      icon: '🫖',
      name: { hu: 'Piroska néni csipkebogyó-teája', en: 'Aunt Piroska’s Rosehip Tea' },
      description: {
        hu: {
          cute: 'Gőzölgő, mézes csipkebogyótea — felmelegíti bárki szívét!',
          sarcastic: 'Termosz tele forró mézes teával. Jobb tárgyalási alap a piacon, mint bármelyik kupon.',
          savage: 'Forró házi csipkebogyótea, amitől még a legfagyosabb fenyőárus is ellágyul.',
        },
        en: {
          cute: 'Steaming honey rosehip tea — warms any chilly winter heart!',
          sarcastic: 'A thermos of piping-hot Hungarian rosehip tea. Stronger bargaining power than cash.',
          savage: 'Liquid winter diplomacy that melts frozen market vendors on contact.',
        },
      },
      lookText: {
        hu: {
          cute: 'Kellemesen melegíti a kezedet a téli hidegben.',
          sarcastic: 'Piroska néni kockás termosza 1988 óta nem veszített egy fokot sem.',
          savage: 'Retro termosz: kívül virágmintás, belül folyékony túlélés.',
        },
        en: {
          cute: 'Feels lovely and toasty through your mittens.',
          sarcastic: 'A 1988 floral thermos engineered to hold lava-temperature tea for 48 hours.',
          savage: 'Vintage floral armor filled with scalding grandma-grade hydration.',
        },
      },
    },
    nordmann_tree: {
      id: 'nordmann_tree',
      icon: '🎄',
      name: { hu: 'Alsóbejgli Nordmann Fenyő', en: 'Alsóbejgli Nordmann Fir' },
      description: {
        hu: {
          cute: 'Illatos, dús ágú fenyőfa hálóba csomagolva!',
          sarcastic: 'Egy egész tisztességes nordmann fenyő — csak az egyik oldala kicsit lapos, majd a fal felé fordítjuk.',
          savage: 'Kétméteres tűlevél-rakéta hálóban. A villamoson mindenki utálni fog érte, de legalább egyenes!',
        },
        en: {
          cute: 'A fragrant, lush Nordmann fir wrapped neatly in mesh!',
          sarcastic: 'A surprisingly noble spruce — one side is slightly bald, which is what corners are for.',
          savage: 'Two meters of sap-dripping glory wrapped in netting. Everybody on the tram will fear you.',
        },
      },
      lookText: {
        hu: {
          cute: 'Már most friss fenyőillata van az egész táskádnak!',
          sarcastic: 'Ne kérdezd, hogyan fér el a zsebedben egy kétméteres fenyő: point-and-click fizika.',
          savage: 'Hogy fér a kabátzsebedbe egy kétméteres fa? Ugyanúgy, ahogy egy beszélő bejgli: ne firtasd.',
        },
        en: {
          cute: 'Everything in your bag smells wonderfully of pine needles!',
          sarcastic: 'Don’t ask how a 2-meter pine fits in your pocket — classic adventure-game physics.',
          savage: 'Yes, you pocketed an entire evergreen. Classic point-and-click hammerspace, baby.',
        },
      },
    },
    paprika_spice: {
      id: 'paprika_spice',
      icon: '🌶️',
      name: { hu: 'Kalocsai Paprika & Mák', en: 'Kalocsa Paprika & Poppy Seeds' },
      description: {
        hu: {
          cute: 'Illatos pirospaprika és frissen darált mák a vásárból!',
          sarcastic: 'Valódi kalocsai paprika — a felsőbejgli árcédulát inkább gyorsan letépted róla.',
          savage: 'Aranyárú fűszerpaprika, amivel meg lehet nyerni bármelyik magyar konyhai békecsúcsot.',
        },
        en: {
          cute: 'Fragrant sweet Hungarian paprika and fresh ground poppy seeds!',
          sarcastic: 'Authentic Kalocsa paprika — essential currency in Hungarian holiday cooking (ripped the price tag off fast).',
          savage: 'Luxury-priced red gold capable of ending multi-generational soup feuds.',
        },
      },
      lookText: {
        hu: {
          cute: 'Hímzett kis vászonzacskóban illatozik.',
          sarcastic: 'Kombináld a hipermarketes alapanyagokkal, mielőtt a nagyi elkezd kérdezősködni!',
          savage: 'Ha ezt kombinálod a káposzta-csomaggal, talán nem lesz családi polgárháború.',
        },
        en: {
          cute: 'Packed in a cute embroidered linen pouch.',
          sarcastic: 'Combine this with the supermarket dinner bundle to forge culinary peace.',
          savage: 'Mix this with the cabbage pack before Grandma starts interrogating your spice rack.',
        },
      },
    },
    cabbage_ingredients: {
      id: 'cabbage_ingredients',
      icon: '🥬',
      name: { hu: 'Ponty és Savanyú Káposzta', en: 'Carp & Sauerkraut Bundle' },
      description: {
        hu: {
          cute: 'Az utolsó szép adag friss ponty és ropogós savanyú káposzta!',
          sarcastic: 'Az utolsó csomag a polcról — két kosár közötti elegáns szlalommal szerezted meg.',
          savage: 'Hősiesen kimentett ponty és savanyú káposzta a hipermarket frontvonalából.',
        },
        en: {
          cute: 'The last lovely batch of fresh carp and tangy sauerkraut for holiday dinner!',
          sarcastic: 'Snatched from the last supermarket shelf — Hungarian Christmas Eve means fish soup and stuffed cabbage.',
          savage: 'Looted from the supermarket cart-wars: raw carp and sauerkraut ready for seasoning.',
        },
      },
      lookText: {
        hu: {
          cute: 'Már csak egy kis igazi paprika hiányzik hozzá!',
          sarcastic: 'Fűszer nélkül ez csak szomorú káposzta — kombináld kalocsai paprikával!',
          savage: 'Paprika nélkül a nagyi ki fog röhögni. Kombináld fűszerrel!',
        },
        en: {
          cute: 'Just needs a pinch of authentic paprika to become magic!',
          sarcastic: 'Needs real paprika before Grandma inspects it — combine them in your inventory!',
          savage: 'Do not dare present unseasoned cabbage to a Hungarian grandma. Combine it with paprika!',
        },
      },
    },
    peace_cabbage_kit: {
      id: 'peace_cabbage_kit',
      icon: '🍲',
      name: { hu: 'Ünnepi Béke-csomag', en: 'Holiday Feast Peace Kit' },
      description: {
        hu: {
          cute: 'Tökéletesen összeállított halászlé- és töltöttkáposzta-alapanyagok!',
          sarcastic: 'Diplomáciai mestermű: tészta külön, fűszer tökéletes — mindkét családi tábor elégedett lesz.',
          savage: 'A nagy gasztro-békeszerződés: bajai, szegedi és nagymama-kompatibilis szupercsomag!',
        },
        en: {
          cute: 'A lovingly balanced fish-soup and stuffed-cabbage kit for everyone!',
          sarcastic: 'A culinary peace treaty satisfying every competing Hungarian regional recipe at once.',
          savage: 'Weaponized culinary diplomacy engineered to neutralize every relative’s food opinion.',
        },
      },
      lookText: {
        hu: {
          cute: 'Ez biztosan mosolyt csal Irénke néni arcára!',
          sarcastic: 'Vidd el a Nagyszülők Házába, és add oda a nagyinak!',
          savage: 'Irány vidékre a nagyihoz, mielőtt elolvad a hó!',
        },
        en: {
          cute: 'Grandma Irénke is going to beam when she sees this!',
          sarcastic: 'Take this straight to Grandma at the Countryside house.',
          savage: 'Deliver this culinary olive branch to Grandma before anyone gets hangry.',
        },
      },
    },
  },
  combineRules: [
    {
      itemA: 'cabbage_ingredients',
      itemB: 'paprika_spice',
      resultItemId: 'peace_cabbage_kit',
      consumeInputs: true,
      message: {
        hu: {
          cute: 'Összekészítetted a paprikát, a mákot, a pontyot és a káposztát — elkészült az Ünnepi Béke-csomag!',
          sarcastic: 'Zseniális kombináció! A ponty, a káposzta és a kalocsai paprika összeállt az Ünnepi Béke-csomaggá. A konyhai háború elkerülhető!',
          savage: 'Bumm! Összeraktad a legendás Ünnepi Béke-csomagot — még a legkritikusabb nagybácsi is el fog hallgatni az első kanál után!',
        },
        en: {
          cute: 'You combined the paprika, poppy seeds, carp, and sauerkraut into the Holiday Feast Peace Kit!',
          sarcastic: 'Brilliant craft! Paprika meets carp and sauerkraut to forge the Holiday Feast Peace Kit. Culinary diplomacy achieved.',
          savage: 'Boom! You forged the legendary Holiday Feast Peace Kit — even the pickiest uncle won’t dare complain.',
        },
      },
      effects: {
        meterDelta: { harmony: 10, spirit: 8, stress: -6 },
        setFlags: ['flag_feast_kit_crafted'],
      },
    },
  ],
  hotspots: [
    // === ALSÓBEJGLI: PANEL STAIRCASE ===
    {
      id: 'hs_cursed_beigli',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Masnis Bejgli a radiátoron', en: 'Ribboned Beigli on Radiator' },
      bounds: { x: 0.14, y: 0.56, w: 0.18, h: 0.2 },
      visualType: 'beigli',
      icon: '🥨',
      visibleWhen: { missingFlags: ['flag_took_beigli'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Egy szép piros szalagos bejgli pihen a folyosói asztalkán. A kártyán több ismerős név is szerepel!',
          sarcastic: 'Egy celofános diós bejgli. A szalag alatt hat áthúzott név látszik — valaki megint „véletlenül” itt felejtette.',
          savage: 'Igen, én vagyok az, bámulj csak! Hat család passzolt már tovább, mint egy forró krumplit. Legalább nézd meg a kártyámat!',
        },
        en: {
          cute: 'A pretty red-ribboned walnut beigli resting on the hall table. Several neighbor names peek from the tag!',
          sarcastic: 'A cellophane-wrapped Hungarian beigli roll with six crossed-out names on the gift tag — peak re-gifting heritage.',
          savage: 'Yes, it’s me, your narrator! Passed around six apartments since 2023. Quit staring and pick me up!',
        },
      },
      absurdLookText: {
        hu: {
          cute: 'Ha nagyon közel hajolsz, finom fahéj- és dióillatot érzel — mintha mosolyogna rád!',
          sarcastic: 'A bejgli határozottan visszanéz rád a celofánon át. „Még egy kattintás és felolvasom a kalóriatáblázatomat.”',
          savage: 'Kétszer nézel meg egy sütit? Micsoda kalandjáték-veterán! Vedd már fel, mielőtt a macska lecsap rám!',
        },
        en: {
          cute: 'Lean in close and you catch warm cinnamon and walnut — almost like it is smiling back!',
          sarcastic: 'The beigli stares back through the cellophane. "Click me one more time and I’ll critique your posture."',
          savage: 'Double-examining a pastry? True point-and-click nerd behavior. Pocket me already!',
        },
      },
      interactText: {
        hu: {
          cute: 'Felvetted a bejglit, és a szalagon észrevetted a szomszédok neveit — milyen érdekes nyom!',
          sarcastic: 'Elraktad a megátkozott bejglit a táskádba, és lefényképezted a hat áthúzott nevet a Szomszédsági Titkok táblához.',
          savage: 'Bepattintottál a táskádba! Megszerezted a Bejgli-nyomot is — ha végre szeretettel esztek meg, még hálás is leszek.',
        },
        en: {
          cute: 'You picked up the beigli and noticed all the neighbors’ names on its ribbon — a cozy clue!',
          sarcastic: 'You pocketed the cursed beigli and pinned its six re-gifted tags to your Neighborhood Secrets board.',
          savage: 'You stuffed your own narrator into your bag and logged the re-gifting trail on the corkboard. Don’t sit on me.',
        },
      },
      interactEffects: {
        addItems: ['cursed_beigli'],
        setFlags: ['flag_took_beigli'],
        discoverClues: ['clue_beigli_tag'],
        meterDelta: { spirit: 5, karma: 6 },
      },
    },
    {
      id: 'hs_piroska_neighbor',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Piroska néni (Földszint)', en: 'Aunt Piroska (Ground Floor)' },
      bounds: { x: 0.45, y: 0.46, w: 0.2, h: 0.34 },
      visualType: 'npc',
      icon: '🧣',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Piroska néni két nehéz szatyorral és egy barátságos mosollyal áll a lépcső alján.',
          sarcastic: 'Piroska néni, a panelház élő térfigyelő kamerája — ma két hatalmas bevásárlószatyorral küzd.',
          savage: 'Piroska néni pontosan tudja, ki mikor jött haza kedden, de most épp majdnem felborul a szatyraival.',
        },
        en: {
          cute: 'Aunt Piroska stands by the stairs with two heavy bags and a warm winter smile.',
          sarcastic: 'Aunt Piroska, the apartment block’s beloved human CCTV — currently losing a wrestling match with two grocery bags.',
          savage: 'Aunt Piroska tracks every tenant’s life with CIA accuracy, yet right now two shopping bags are defeating her.',
        },
      },
      absurdLookText: {
        hu: {
          cute: 'A szatyrából egy kockás termosz és friss narancs kandikál ki.',
          sarcastic: 'A szatyorban legalább négy kiló mandarin és a kerület összes pletykája lapul.',
          savage: 'Ha segítesz neki, lehet, hogy nem adja ki a közös képviselőnek, hogy múltkor hangosan fúrtál.',
        },
        en: {
          cute: 'A checkered thermos and bright winter tangerines peek out of her tote.',
          sarcastic: 'Her bag holds four kilos of tangerines and every secret in the postal code.',
          savage: 'Help her out and maybe she won’t report your loud Sunday vacuuming to the building manager.',
        },
      },
      talkDialogueId: 'dlg_piroska',
    },
    {
      id: 'hs_staircase_exit',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Kijárat a Fenyőfa Piacra', en: 'Exit to Tree Market' },
      bounds: { x: 0.78, y: 0.42, w: 0.18, h: 0.38 },
      visualType: 'door',
      icon: '🚪',
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A havas utcára nyíló kapu — innen gyorsan elérhető a Fenyőfa Piac!',
          sarcastic: 'A nehéz panelkapu. A térképpel bármikor utazhatsz, de itt is kisétálhatsz a fenyőpiacra.',
          savage: 'Ki a mínusz öt fokba! Vagy használd a Térképet fent, mint egy modern ember.',
        },
        en: {
          cute: 'The front door out to the snowy street — quick walk to the Tree Market!',
          sarcastic: 'The heavy block door leading toward the Tree Market (or just tap Map anytime).',
          savage: 'Step into the freezing breeze toward the Tree Market, or tap Map to teleport like royalty.',
        },
      },
      interactText: {
        hu: {
          cute: 'Kilépsz a ropogós hóba a Fenyőfa Piac felé!',
          sarcastic: 'Kinyomod a nehéz kaput, és már csap is meg a friss fenyőillat.',
          savage: 'Kivágod a panelkaput, és belépsz az alsóbejgli télbe.',
        },
        en: {
          cute: 'You step out into crisp snow toward the Christmas Tree Market!',
          sarcastic: 'You shove open the heavy block door and head for the pine-scented square.',
          savage: 'You brave the icy air and march straight toward the Tree Market.',
        },
      },
      interactEffects: { travelTo: 'ab_tree_market' },
    },

    // === ALSÓBEJGLI: TREE MARKET ===
    {
      id: 'hs_tree_vendor',
      locationId: 'ab_tree_market',
      label: { hu: 'Fenyőfa-árus', en: 'Christmas Tree Vendor' },
      bounds: { x: 0.24, y: 0.42, w: 0.22, h: 0.36 },
      visualType: 'npc',
      icon: '🪓',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Mosolygós fenyőárus vastag kesztyűben, gyönyörű fenyők között!',
          sarcastic: 'Kesztyűs fenyőárus, aki minden görbe lucfenyőre esküszik, hogy „a szobában kiegyenesedik”.',
          savage: 'Átfagyott fenyő-nepper, aki fél órája veri össze a kesztyűit a mínuszban — ráférne valami meleg.',
        },
        en: {
          cute: 'A cheerful tree vendor in thick mittens surrounded by lovely pines!',
          sarcastic: 'A bundled-up vendor who swears every leaning spruce will "straighten right out indoors."',
          savage: 'A shivering pine hustler slapping his mittens together — a hot drink would instantly melt his prices.',
        },
      },
      talkDialogueId: 'dlg_tree_vendor',
      itemUses: [
        {
          itemId: 'warm_tea_thermos',
          condition: { missingFlags: ['flag_tree_acquired'] },
          message: {
            hu: {
              cute: 'Megkínáltad az árust Piroska néni forró csipkebogyó-teájával! Meghatódva a legszebb nordmann fát adta féláron!',
              sarcastic: 'Egy bögre forró tea csodát tesz: az árus elsírta magát az örömtől, előhúzta a titkos VIP-nordmann fát, és alig kért érte pénzt!',
              savage: 'A forró csipkebogyótea azonnal lefegyverezte a fenyőmaffiát: megkaptad a legmenőbb, nyílegyenes VIP nordmann fát baráti áron!',
            },
            en: {
              cute: 'You shared Aunt Piroska’s hot rosehip tea! Touched, the vendor gave you his loveliest Nordmann fir at half price!',
              sarcastic: 'One cup of steaming tea worked magic: the vendor pulled out his secret VIP straight Nordmann fir for a steal!',
              savage: 'Hot tea broke the pine cartel wide open: he handed over the secret ruler-straight VIP fir at a huge discount!',
            },
          },
          narratorComment: {
            hu: {
              cute: 'Milyen kedves gesztus! Ilyenkor még nekem is melegszik a diótöltelékem.',
              sarcastic: 'Látod? Néha a kedvesség jobb valuta, mint az Excel-táblád.',
              savage: 'Na tessék, egyszer nem spórolós főnökösködtél, és máris dől a jó karma.',
            },
            en: {
              cute: 'Such a warm gesture! Even my walnut filling feels cozy now.',
              sarcastic: 'See? Kindness beats your spreadsheet negotiating tactics every single time.',
              savage: 'Look at that — basic human decency actually beat your budget formula.',
            },
          },
          effects: {
            removeItems: ['warm_tea_thermos'],
            addItems: ['nordmann_tree'],
            setFlags: ['flag_tree_acquired', 'flag_vip_tree'],
            meterDelta: { budget: -8, stress: -8, spirit: 12, karma: 14 },
            kindnessPoints: 1,
            advanceGoal: true,
          },
        },
      ],
    },
    {
      id: 'hs_uncle_receipt',
      locationId: 'ab_tree_market',
      label: { hu: 'Gyűrött nyugta a hóban', en: 'Crumpled Receipt in Snow' },
      bounds: { x: 0.56, y: 0.72, w: 0.14, h: 0.14 },
      visualType: 'item',
      icon: '🧾',
      visibleWhen: { missingFlags: ['flag_found_uncle_receipt'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Egy kis papírfecni kandikál ki a hóból a fenyőstand mellett.',
          sarcastic: 'Egy gyűrött nyugta. Ki fizetett készpénzben három fenyőfát előre?',
          savage: 'Valami nyugta a hóban — tuti nem egy szegény egyetemista hagyta el.',
        },
        en: {
          cute: 'A little paper slip peeking out of the snow by the tree stand.',
          sarcastic: 'A crumpled market receipt. Who pre-paid cash for three whole Christmas trees?',
          savage: 'A soggy receipt in the slush — somebody went full secret-benefactor here.',
        },
      },
      interactText: {
        hu: {
          cute: 'Elolvastad a nyugtát: „3 db fenyőfa a lépcsőházi családoknak — B.B.” Milyen szép titok!',
          sarcastic: '„Három fenyőfa és két zsák szaloncukor a panelházba, névtelenül — B.B.” Úgy tűnik, a morgós Béla bácsi titokban jótevő! Nyom rögzítve.',
          savage: 'Aha! A mindig morcos Béla bácsi („B.B.”) titokban kifizetett három fenyőfát a szomszédoknak! Fel is tűzted a parafatáblára.',
        },
        en: {
          cute: 'The receipt says: "3 pine trees for families in the panel block — B.B." What a heartwarming secret!',
          sarcastic: '"Three trees & candy bags for the apartment block, anonymous — B.B." Seems grumpy Uncle Béla has a secret heart of gold! Clue pinned.',
          savage: 'Busted! Grumpy Uncle Béla ("B.B.") secretly bought trees for half the building while pretending to hate Christmas. Pinned to the corkboard!',
        },
      },
      interactEffects: {
        setFlags: ['flag_found_uncle_receipt'],
        discoverClues: ['clue_uncle_receipt'],
        meterDelta: { spirit: 8, karma: 5 },
      },
    },
    {
      id: 'hs_market_cat',
      locationId: 'ab_tree_market',
      label: { hu: 'Cirmi, a környék macskája', en: 'Cirmi the Neighborhood Cat' },
      bounds: { x: 0.76, y: 0.66, w: 0.14, h: 0.18 },
      visualType: 'cat',
      icon: '🐱',
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Egy puha bundájú cirmos cica nézegeti kíváncsian a fenyőágakat.',
          sarcastic: 'Cirmi stratégiailag felméri, melyik karácsonyfát a legkönnyebb felborítani dec. 24-én.',
          savage: 'A környék igazi főnöke: Cirmi szúrós szemmel méregeti a díszeket és a méltóságodat.',
        },
        en: {
          cute: 'A fluffy tabby cat curiously sniffing the snowy pine boughs.',
          sarcastic: 'Cirmi is running structural calculations on which spruce will topple fastest on Dec 24.',
          savage: 'The real ruler of Alsóbejgli: Cirmi sizing up trees and silently judging every human.',
        },
      },
      interactCondition: { missingFlags: ['flag_petted_cirmi'] },
      interactBlockedText: {
        hu: {
          cute: 'Cirmi elégedetten dorombol egy meleg ládán.',
          sarcastic: 'Cirmi már megkapta a napi simit — most tovább tervezi a karácsonyfa-hadműveletet.',
          savage: 'Elég volt a simiből, ember — Cirmi most fontos macskadolgain töpreng.',
        },
        en: {
          cute: 'Cirmi is purring happily on a warm wooden crate.',
          sarcastic: 'Cirmi has accepted your tribute and resumed plotting against shiny baubles.',
          savage: 'Quota met, human. Cirmi is busy supervising the pine supply chain.',
        },
      },
      interactText: {
        hu: {
          cute: 'Megsimogattad Cirmit és igazítottál neki egy kis meleg szalmát a láda mellé — hangosan dorombol!',
          sarcastic: 'Álltál fél percet a fagyban csak azért, hogy megsimogasd a cicát és betakard a ládáját. Rejtett kedvesség-jutalom!',
          savage: 'Puhaszívű vagy! Kuckót igazítottál Cirminek a hidegben — a stresszed zuhan, a karma pedig szárnyal!',
        },
        en: {
          cute: 'You petted Cirmi and tucked warm straw beside the crate — instant loud purring!',
          sarcastic: 'You paused your frantic holiday schedule to warm up a cat’s perch. Hidden kindness rewarded!',
          savage: 'Softie alert! You built Cirmi a cozy windbreak — stress plummets, good karma rockets up.',
        },
      },
      interactEffects: {
        setFlags: ['flag_petted_cirmi'],
        meterDelta: { stress: -10, spirit: 8, karma: 10 },
        kindnessPoints: 1,
      },
    },

    // === FELSŐBEJGLI: GRAND CHRISTMAS MARKET ===
    {
      id: 'hs_rival_tree',
      locationId: 'fb_christmas_market',
      label: { hu: 'Felsőbejgli Óriás Karácsonyfája', en: 'Felsőbejgli’s Giant Rival Tree' },
      bounds: { x: 0.38, y: 0.18, w: 0.24, h: 0.56 },
      visualType: 'tree',
      icon: '🌲',
      defaultVerb: 'look',
      lookText: {
        hu: {
          cute: 'Hatalmas, arany gömbökkel díszített fenyő — de várj csak, mi van a szoknyája alatt?',
          sarcastic: 'Felsőbejgli büszkesége... várjunk csak! Az ágak alól egy 60 centis faláda kandikál ki! Hát így „magasabb”!',
          savage: 'Botrány! Felsőbejgli dicsekvő fája egy 60 centis rejtett dobogón áll! Ezt azonnal rögzíteni kell a Szomszédsági Titkok táblán!',
        },
        en: {
          cute: 'A towering golden-decorated fir — wait a second, what is hiding under its tree skirt?',
          sarcastic: 'Posh Felsőbejgli’s pride and joy... hang on! There is a 60 cm wooden booster box hidden under the branches!',
          savage: 'Scandal! Felsőbejgli’s smug giant tree is standing on a secret 60 cm crate! Pure holiday height fraud!',
        },
      },
      absurdLookText: {
        hu: {
          cute: 'László bácsi Alsóbejglin biztosan nagyot nevet majd ezen!',
          sarcastic: 'Még a csúcsdíszt is két centivel magasabbra csavarozták. Szomszédháború 10/10.',
          savage: 'Alsóbejgli becsülete meg van mentve — ez a bizonyíték aranyat ér a fa-viszályban.',
        },
        en: {
          cute: 'Uncle László back in Alsóbejgli will chuckle when he hears about this!',
          sarcastic: 'They even stretched the star topper an extra inch. Peak Hungarian town rivalry.',
          savage: 'Alsóbejgli’s honor is vindicated — this photographic evidence will shake the district.',
        },
      },
      interactCondition: { missingFlags: ['flag_discovered_tree_fraud'] },
      interactBlockedText: {
        hu: {
          cute: 'Már feljegyezted a kis titkot a tábládra!',
          sarcastic: 'A fa-dopping már a parafatáblán pihen — haladjunk a fűszerekhez!',
          savage: 'A fotó megvan, a botrány biztosítva. Ne bukj le a biztonsági őrnél!',
        },
        en: {
          cute: 'You already jotted this fun discovery onto your Secrets board!',
          sarcastic: 'Tree-gate is already pinned to your corkboard — move along before the posh guards notice.',
          savage: 'Evidence logged. Walk away casually before the artisanal security shows up.',
        },
      },
      interactText: {
        hu: {
          cute: 'Lefotóztad a rejtett faládát — új nyom került a Szomszédsági Titkok táblára!',
          sarcastic: 'Klikk! Felsőbejgli fenyő-csalása hivatalosan is dokumentálva. Alsóbejgli hálás lesz!',
          savage: 'Lebuktak! A 60 centis emelvény fotója felkerült a parafatáblára — ez a hét híre!',
        },
        en: {
          cute: 'You snapped a quick photo of the hidden wooden crate — new clue pinned to the Secrets board!',
          sarcastic: 'Snap! Felsőbejgli’s height-rigged tree is officially documented. Alsóbejgli rises again!',
          savage: 'Caught in 4K! The 60 cm riser crate is pinned to the corkboard. Sweet Alsóbejgli justice!',
        },
      },
      interactEffects: {
        setFlags: ['flag_discovered_tree_fraud'],
        discoverClues: ['clue_tree_platform'],
        meterDelta: { spirit: 8, stress: -4 },
      },
    },
    {
      id: 'hs_spice_stall',
      locationId: 'fb_christmas_market',
      label: { hu: 'Fűszer- és Kürtőskalács Stand', en: 'Spice & Chimney Cake Stall' },
      bounds: { x: 0.72, y: 0.44, w: 0.22, h: 0.34 },
      visualType: 'stall',
      icon: '🌶️',
      visibleWhen: { missingFlags: ['flag_bought_paprika'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Illatos kalocsai paprika, friss mák és fahéjas kürtőskalács csábít a pulton!',
          sarcastic: '„Kézműves bio kalocsai paprika” — itt Felsőbejglin minden kétszer annyiba kerül, ha ráírják, hogy kézműves.',
          savage: 'Hétköznapi paprika selyemmasnival, háromezerért — de legalább tényleg jó minőségű.',
        },
        en: {
          cute: 'Sweet Kalocsa paprika, fresh poppy seeds, and warm cinnamon chimney cake!',
          sarcastic: '"Artisanal Heritage Paprika" — in posh Felsőbejgli, adding a bow doubles the price.',
          savage: 'Regular paprika wearing a tiny scarf for luxury prices — still, Grandma demands the real deal.',
        },
      },
      interactText: {
        hu: {
          cute: 'Megvetted a csodás kalocsai paprikát és a friss mákot! A büdzséd kicsit csökkent, de megérte.',
          sarcastic: 'Kifizetted a felsőbejgli luxus-felárat a kalocsai paprikáért. A tárcád felszisszent, de a konyha hálás lesz.',
          savage: 'Leperkáltad a sznob felárat az igazi paprikáért — most irány a hipermarket a káposztáért!',
        },
        en: {
          cute: 'You bought the fragrant Kalocsa paprika and poppy seeds! Your budget dipped slightly, totally worth it.',
          sarcastic: 'You paid the Felsőbejgli prestige tax for top-tier paprika. Your wallet winced, Grandma will approve.',
          savage: 'You coughed up posh-town cash for the red gold. Now hit the supermarket for the cabbage!',
        },
      },
      interactEffects: {
        addItems: ['paprika_spice'],
        setFlags: ['flag_bought_paprika'],
        meterDelta: { budget: -14, spirit: 4 },
      },
    },

    // === FELSŐBEJGLI: SUPERMARKET ===
    {
      id: 'hs_last_cabbage',
      locationId: 'fb_supermarket',
      label: { hu: 'Utolsó Ponty & Káposzta Polc', en: 'Last Carp & Sauerkraut Shelf' },
      bounds: { x: 0.3, y: 0.44, w: 0.28, h: 0.34 },
      visualType: 'stall',
      icon: '🥬',
      visibleWhen: { missingFlags: ['flag_bought_cabbage'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Pont az utolsó szép csomag friss ponty és savanyú káposzta vár itt!',
          sarcastic: 'Az utolsó adag savanyú káposzta és ponty — két bevásárlókocsi között már látszik a feszültség.',
          savage: 'Az ünnepi szupermarket Szent Grálja: az utolsó csomag káposzta és ponty. Kapd el, mielőtt elviszik!',
        },
        en: {
          cute: 'The very last fresh bundle of carp and sauerkraut waiting right here!',
          sarcastic: 'The last carp and sauerkraut pack on earth — two shoppers with carts are eyeing it intensely.',
          savage: 'The Holy Grail of December 23: the final carp-and-cabbage bundle. Grab it fast!',
        },
      },
      interactText: {
        hu: {
          cute: 'Sikerült! Megszerezted a pontyot és a savanyú káposztát. Kombináld a táskádban a paprikával!',
          sarcastic: 'Megvan a zsákmány! Kicsit megizzadtál a kasszasorban, de most már összerakhatod a paprikával a Béke-csomagot.',
          savage: 'Elegáns kosár-csellel bezsákoltad a káposztát és a pontyot! Kombináld a táskádban a paprikával!',
        },
        en: {
          cute: 'Got it! You picked up the carp and sauerkraut. Combine it with paprika in your inventory!',
          sarcastic: 'Secured the goods! The checkout queue raised your pulse, now combine it with paprika for the Peace Kit.',
          savage: 'Flawless cart-juke! You snagged the carp and sauerkraut — combine it with paprika in your bag!',
        },
      },
      interactEffects: {
        addItems: ['cabbage_ingredients'],
        setFlags: ['flag_bought_cabbage'],
        meterDelta: { budget: -12, stress: 8 },
      },
    },
    {
      id: 'hs_retail_nori',
      locationId: 'fb_supermarket',
      label: { hu: 'Nóri, a fáradt kasszás', en: 'Nóri, Tired Cashier' },
      bounds: { x: 0.68, y: 0.44, w: 0.2, h: 0.34 },
      visualType: 'npc',
      icon: '🛍️',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Nóri fáradt, de még mindig kedvesen mosolyog a kassza mögött.',
          sarcastic: 'Nóri hatszázadszor hallja ugyanazt a plázás karácsonyi slágert — látszik rajta, hogy hős.',
          savage: 'Nóri szemében benne van a decemberi kiskereskedelem teljes történelme.',
        },
        en: {
          cute: 'Nóri looks tired yet still greets shoppers with a gentle smile.',
          sarcastic: 'Nóri is on her 600th loop of the same mall Christmas track — a true unsung hero.',
          savage: 'Nóri has the thousand-yard stare of someone surviving December 23 retail.',
        },
      },
      talkDialogueId: 'dlg_nori',
    },

    // === COUNTRYSIDE: GRANDPARENTS' HOUSE ===
    {
      id: 'hs_home_alone_tv',
      locationId: 'cs_village_house',
      label: { hu: 'Nappali TV (Reszkessetek, betörők!)', en: 'Living Room TV (Home Alone)' },
      bounds: { x: 0.1, y: 0.42, w: 0.19, h: 0.24 },
      visualType: 'tv',
      icon: '📺',
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A tévében természetesen a Reszkessetek, betörők! megy — nélküle nincs is igazi karácsony!',
          sarcastic: 'Micsoda meglepetés: a tévében megint Kevin dobálja festékesdobozzal a betörőket. Magyar törvény írja elő.',
          savage: 'Reszkessetek, betörők! — 1990 óta minden egyes magyar karácsony kötelező háttérzaja.',
        },
        en: {
          cute: 'Home Alone (Reszkessetek, betörők!) is playing on TV — true Hungarian holiday tradition!',
          sarcastic: 'Of course Home Alone is on TV. In Hungary it is practically a constitutional holiday requirement.',
          savage: 'Kevin McCallister torturing burglars on loop — the sacred soundtrack of every Hungarian living room.',
        },
      },
      interactText: {
        hu: {
          cute: 'Leültél két percre nevetni Kevin csínyjein — egyből jobb lett a kedved!',
          sarcastic: 'Megnéztél két percet a Reszkessetek, betörők!-ből. Senki nem kérte, de valahogy tényleg lement tőle a stressz.',
          savage: 'Pár perc nosztalgikus Kevin-káosz a kanapén, és máris elviselhetőbb a világ.',
        },
        en: {
          cute: 'You paused for two minutes to chuckle at Kevin’s traps — instant holiday warmth!',
          sarcastic: 'Watched two minutes of Home Alone dubbed in Hungarian. Weirdly effective stress relief.',
          savage: 'Two minutes of nostalgic paint-can slapstick drops your blood pressure immediately.',
        },
      },
      interactEffects: {
        setFlags: ['flag_watched_home_alone'],
        unlockAchievements: ['home_alone_ritual'],
        meterDelta: { stress: -6, spirit: 6 },
      },
    },
    {
      id: 'hs_tree_stand',
      locationId: 'cs_village_house',
      label: { hu: 'Üres Karácsonyfa-talp', en: 'Empty Christmas Tree Stand' },
      bounds: { x: 0.36, y: 0.56, w: 0.18, h: 0.26 },
      visualType: 'tree',
      icon: '🪵',
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A régi családi fenyőtalp már várja az idei fát — mellette egy doboz csillogó dísz!',
          sarcastic: 'Az 1978-as öntöttvas karácsonyfatalp. Eddig minden apa megküzdött vele — most rajtad a sor.',
          savage: 'Az ősi háromcsavaros öntöttvas talp: a magyar karácsony végső főellensége.',
        },
        en: {
          cute: 'The classic family tree stand is ready, with a box of sparkly baubles beside it!',
          sarcastic: 'A 1978 cast-iron tree stand that has humbled three generations of hosts.',
          savage: 'The ancient three-screw cast-iron stand: the true final boss of Christmas Eve.',
        },
      },
      interactCondition: { hasFlags: ['flag_tree_placed'] },
      interactBlockedText: {
        hu: {
          cute: 'Még üres! Használd rajta a megszerzett fenyőfát a táskádból.',
          sarcastic: 'Üresen áll. Válaszd ki a fenyőfát a táskádból és tedd bele!',
          savage: 'Láthatatlan fát még nem találtak fel — használd rajta a fenyőfát a táskádból!',
        },
        en: {
          cute: 'Still empty! Select your Christmas tree from your bag and use it here.',
          sarcastic: 'Empty stand. Tap your tree in the inventory and place it here.',
          savage: 'Invisible pine trees aren’t a thing yet — use your tree from inventory on the stand!',
        },
      },
      interactText: {
        hu: {
          cute: 'Gyönyörűen csillog a feldíszített fa a szoba sarkában!',
          sarcastic: 'Meglepően egyenesen áll a fa! (A lapos oldalát ügyesen a falhoz fordítottad.)',
          savage: 'Áll a fa, ég az égősor, és még a biztosíték sem ment le — csoda!',
        },
        en: {
          cute: 'The decorated tree twinkles warmly in the corner!',
          sarcastic: 'Surprisingly upright! (You masterfully hid the flat side against the wall.)',
          savage: 'Tree is up, lights are on, and nobody tripped the breaker — pure miracle.',
        },
      },
      itemUses: [
        {
          itemId: 'nordmann_tree',
          condition: { missingFlags: ['flag_tree_placed'] },
          message: {
            hu: {
              cute: 'Bepattant a fa a talpba, felkerültek a díszek és a csillagszórók — varázslatos!',
              sarcastic: 'Csak két apró káromkodás (na jó, sóhaj) kellett a csavarokhoz, és máris büszkén áll a nordmann fenyő!',
              savage: 'Harcba szálltál a háromcsavaros öntöttvas talppal és GYŐZTÉL! A fa áll, a díszek csillognak!',
            },
            en: {
              cute: 'The fir snapped right into the stand, trimmed with baubles and sparklers — magical!',
              sarcastic: 'Only minimal wrestling with the 1978 screws and the Nordmann fir stands tall and festive!',
              savage: 'You battled the cast-iron screw monster and WON! The tree stands proud and glittering!',
            },
          },
          effects: {
            removeItems: ['nordmann_tree'],
            setFlags: ['flag_tree_placed'],
            meterDelta: { spirit: 14, harmony: 8, stress: -5 },
            advanceGoal: true,
          },
        },
      ],
    },
    {
      id: 'hs_festive_table',
      locationId: 'cs_village_house',
      label: { hu: 'Ünnepi Terített Asztal', en: 'Festive Dinner Table' },
      bounds: { x: 0.56, y: 0.62, w: 0.2, h: 0.2 },
      visualType: 'beigli',
      icon: '🍽️',
      defaultVerb: 'look',
      lookText: {
        hu: {
          cute: 'Hímzett abrosz, gyertyák és egy üres süteményes tál — mintha pont egy finom bejglit várna!',
          sarcastic: 'Szépen megterített asztal. A közepén egy üres süteményes tál szinte könyörög egy bizonyos diós tekercsért...',
          savage: 'Nézd azt az üres porcelántálat középen! Ha nálad vagyok, tegyél oda végre — könyörgök!',
        },
        en: {
          cute: 'Embroidered cloth, candles, and an empty pastry platter — waiting for a special beigli!',
          sarcastic: 'A lovely holiday table with an empty cake platter practically begging for a certain walnut roll...',
          savage: 'Look at that empty china platter right in the center! If you have me in your bag, put me there!',
        },
      },
      itemUses: [
        {
          itemId: 'cursed_beigli',
          condition: { missingFlags: ['flag_beigli_loved'] },
          message: {
            hu: {
              cute: 'Kibontottad a masnis bejglit, szépen felszeletelted és az asztal díszhelyére tetted — mindenki dicséri az illatát!',
              sarcastic: 'Levetted rólam a hatrétegű szalagot, porcelántálra tettél, és valóban meg fogtok enni szeretettel! Várj... mi ez a melegség?!',
              savage: 'Megtörtént! Nem ajándékoztál tovább, hanem felszeleteltél az ünnepi asztal közepén! A megátkozott bejgli hivatalosan is meghatódott!',
            },
            en: {
              cute: 'You unwrapped the ribboned beigli, sliced it neatly onto the centerpiece platter, and everyone admired its cozy aroma!',
              sarcastic: 'You peeled off all six re-gifted tags, plated me on fine china, and actually shared me with love... hold on, am I crying walnut glaze?',
              savage: 'You actually did it! No re-gifting — you sliced me up at the centerpiece with real love. The cursed beigli is genuinely choked up!',
            },
          },
          narratorComment: {
            hu: {
              cute: 'Köszönöm... erre vártam évek óta. Boldog karácsonyt!',
              sarcastic: 'Oké, félre a szarkazmussal egy másodpercre: köszönöm. Tényleg finom voltam, ugye?',
              savage: 'Bocs a sok beszólásért... őszintén, ez volt a legjobb karácsonyom. Egyél még egy szeletet!',
            },
            en: {
              cute: 'Thank you... I have waited years for this moment. Merry Christmas!',
              sarcastic: 'Dropping the sarcasm for one honest second: thank you. I really was delicious, wasn’t I?',
              savage: 'Sorry for all the snark... honestly, best Christmas ever. Go on, grab a second slice.',
            },
          },
          effects: {
            removeItems: ['cursed_beigli'],
            setFlags: ['flag_beigli_loved'],
            meterDelta: { spirit: 18, harmony: 12, karma: 15 },
          },
        },
      ],
    },
    {
      id: 'hs_grandma_stove',
      locationId: 'cs_village_house',
      label: { hu: 'Irénke néni (Nagymama)', en: 'Grandma Irénke' },
      bounds: { x: 0.76, y: 0.36, w: 0.2, h: 0.38 },
      visualType: 'stove',
      icon: '👵',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Irénke néni kötényben kevergeti a fazekat — innen árad az egész ház melege!',
          sarcastic: 'Irénke néni, a család valódi vezérigazgatója. Egyetlen pillantással felméri, ettél-e rendesen kedden.',
          savage: 'Irénke néni a tűzhely mellett: két fakanál, nulla kegyelem az „én nem vagyok éhes” kifogásokkal szemben.',
        },
        en: {
          cute: 'Grandma Irénke stirs the pot in her apron — radiating warmth across the whole house!',
          sarcastic: 'Grandma Irénke, secret CEO of the entire neighborhood. Can tell from one glance you look "too skinny."',
          savage: 'Grandma at the stove: dual wooden spoons, zero tolerance for "I am full."',
        },
      },
      talkDialogueId: 'dlg_grandma',
      itemUses: [
        {
          itemId: 'peace_cabbage_kit',
          condition: { missingFlags: ['flag_feast_ready'] },
          message: {
            hu: {
              cute: 'Irénke néni szeme felcsillant! A kalocsai paprika és a friss alapanyagok együtt tökéletes békét teremtettek a konyhában!',
              sarcastic: 'Irénke néni elismerően bólintott a Béke-csomagra: „Na látod, nem is kell ide Excel, csak jó paprika és szív!” A káposzta-háború elmarad!',
              savage: 'Nagymama-pecsét megszerezve! A Béke-csomag azonnal lezárta a halászlé-töltöttkáposzta háborút — csoda történt a konyhában!',
            },
            en: {
              cute: 'Grandma Irénke’s eyes lit up! The Kalocsa paprika and fresh ingredients brought total kitchen harmony!',
              sarcastic: 'Grandma nodded approvingly at your Peace Kit: "See? You don’t need a spreadsheet when you have proper paprika and heart!"',
              savage: 'Grandma seal of approval achieved! The stuffed-cabbage civil war has been averted without a single casualty!',
            },
          },
          effects: {
            removeItems: ['peace_cabbage_kit'],
            setFlags: ['flag_feast_ready'],
            unlockAchievements: ['cabbage_diplomat'],
            meterDelta: { harmony: 16, spirit: 12, stress: -10, karma: 8 },
            advanceGoal: true,
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_piroska: {
      id: 'dlg_piroska',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'piroska',
          portrait: '🧣',
          text: {
            hu: {
              cute: 'Jaj, szia drágám! Te szervezed idén a nagy családi karácsonyt? Alig bírom felvinni ezeket a nehéz szatyrokat a lépcsőn!',
              sarcastic: 'Nahát, a főnök a nagy Excel-táblával! Ne haragudj, aranyom, segítesz a szatyrokkal, vagy csak elrohansz, mint mindenki decemberben?',
              savage: 'Jaj, hát megjött a nagy karácsonymenedzser! Nehéz ez a két szatyor, mint a bűn — belefér a szoros ütemtervedbe két lépcsőfok?',
            },
            en: {
              cute: 'Oh, hello dear! Hosting the big family Christmas this year? These winter bags are a bit heavy for the stairs!',
              sarcastic: 'Well hello, Chief Christmas Officer! Could you spare thirty seconds for these heavy bags, or does your spreadsheet forbid kindness?',
              savage: 'Look who’s running around with a clipboard! These bags weigh a ton — can your precious timeline survive helping an old neighbor?',
            },
          },
          choices: [
            {
              id: 'help_piroska',
              condition: { missingFlags: ['flag_helped_piroska'] },
              text: {
                hu: {
                  cute: 'Persze, Piroska néni, máris felviszem a szatyrokat!',
                  sarcastic: 'Félre az Excellel — adja ide, felviszem az ajtóig!',
                  savage: 'Ide vele, Piroska néni, majd a táblázat kibír két perc csúszást!',
                },
                en: {
                  cute: 'Of course, Aunt Piroska, let me carry those right up for you!',
                  sarcastic: 'Pause the spreadsheet — hand them over, I’ve got them!',
                  savage: 'Give ’em here, Aunt Piroska — the schedule can survive two minutes of decency!',
                },
              },
              response: {
                hu: {
                  cute: 'De aranyos vagy! Tessék, vidd el ezt a termosz forró csipkebogyó-teát — a fenyőpiacon nagy hasznát veszed!',
                  sarcastic: 'Köszönöm, kincsem! Nesze a termoszom forró csipkebogyó-teával. A fenyőárus fagyoskodik a téren — egy bögre csodát tesz az árakkal!',
                  savage: 'Na végre egy rendes lélek a házban! Fogd ezt a forró csipkebogyó-teát — add oda a fenyőárusnak, és nem fog átverni!',
                },
                en: {
                  cute: 'How sweet of you! Please take this thermos of hot rosehip tea — it will come in handy at the tree market!',
                  sarcastic: 'Bless you, dear! Take my thermos of steaming rosehip tea — the tree vendor is freezing out there and it’ll work wonders on his prices.',
                  savage: 'Finally a decent soul in this block! Take this scalding tea thermos — bribe the shivering tree guy with it!',
                },
              },
              narratorAside: {
                hu: {
                  cute: 'Milyen szép kezdés! A kedvesség mindig megtérül.',
                  sarcastic: 'Rejtett kedvesség-pont! Talán mégsem csak egy táblázat van a szíved helyén.',
                  savage: 'Na nézd csak — néha a szív tényleg gyorsabb, mint a kapkodás.',
                },
                en: {
                  cute: 'What a lovely start! Kindness always circles back.',
                  sarcastic: 'Hidden kindness bonus! Maybe you do have a heart under that clipboard.',
                  savage: 'Whoa, genuine empathy in December — keep that up and you might actually win.',
                },
              },
              effects: {
                addItems: ['warm_tea_thermos'],
                setFlags: ['flag_helped_piroska'],
                meterDelta: { stress: -6, spirit: 8, harmony: 6, karma: 12 },
                kindnessPoints: 1,
              },
            },
            {
              id: 'rush_past',
              text: {
                hu: {
                  cute: 'Bocsánat, Piroska néni, nagyon sietek, de boldog ünnepeket!',
                  sarcastic: 'Elnézést, szoros a menetrendem — két perc múlva indul a villamos!',
                  savage: 'Nincs időm, Piroska néni, ég a karácsonyi határidőm!',
                },
                en: {
                  cute: 'Sorry Aunt Piroska, I am in a tiny rush — happy holidays!',
                  sarcastic: 'Apologies, tight schedule — my holiday Gantt chart is glaring at me!',
                  savage: 'Gotta dash, Aunt Piroska, Christmas deadlines wait for no one!',
                },
              },
              response: {
                hu: {
                  cute: 'Semmi gond, aranyom, vigyázz a csúszós járdán!',
                  sarcastic: 'Jól van, rohanj csak — de azért meleg teát igyál útközben!',
                  savage: 'Aha, persze, rohanj csak — aztán ne csodálkozz, ha drága lesz a fenyő!',
                },
                en: {
                  cute: 'No worries at all, dear, mind the icy steps!',
                  sarcastic: 'Go on then — just don’t blame me when the tree vendor charges full tourist rates!',
                  savage: 'Sure, sprint away — good luck paying full price at the pine lot!',
                },
              },
              effects: {
                meterDelta: { stress: 4, karma: -6 },
              },
            },
          ],
        },
      },
    },
    dlg_tree_vendor: {
      id: 'dlg_tree_vendor',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'vendor',
          portrait: '🪓',
          text: {
            hu: {
              cute: 'Üdv a Fenyőfa Piacon! Milyen szép nordmann fenyőt keresel az ünnepre?',
              sarcastic: 'Jó napot! Friss nordmann, teljesen egyenes... jó, kicsit balra dől, de karácsonykor az adja a karaktert! Kéred teljes áron?',
              savage: 'Hú, de hideg van! Kell egy fa? Húsz rugó a normális, vagy ha van valami forró innivalód, megbeszélhetjük...',
            },
            en: {
              cute: 'Welcome to the Tree Market! Looking for a lovely Nordmann fir for the holidays?',
              sarcastic: 'Step right up! Fresh Nordmann fir, totally straight... well, charmingly diagonal. Full price, or got something warm to trade?',
              savage: 'Man, it’s freezing! Normal tree is pricey unless you magically produce a hot drink for my frozen fingers...',
            },
          },
          choices: [
            {
              id: 'buy_full_price',
              condition: { missingFlags: ['flag_tree_acquired'] },
              text: {
                hu: {
                  cute: 'Kérek egy szép nordmann fát teljes áron!',
                  sarcastic: 'Megveszem teljes áron — csak hálózza be jól, kérem!',
                  savage: 'Nesze a pénz, adj egy rendes fát és ne alkudozzunk!',
                },
                en: {
                  cute: 'I’ll take a lovely Nordmann fir at regular price!',
                  sarcastic: 'Fine, full price — just wrap it tight enough to survive the tram!',
                  savage: 'Take my money and hand over the least crooked spruce you own!',
                },
              },
              response: {
                hu: {
                  cute: 'Tessék, gyönyörű darab! Boldog karácsonyt kívánok!',
                  sarcastic: 'Már hálózom is! A lapos oldalát tedd a sarokba, senki nem veszi észre.',
                  savage: 'Kész is! Ha megkérdezik, mondd, hogy kézműves aszimmetrikus dizájn.',
                },
                en: {
                  cute: 'Here you go, a real beauty! Merry Christmas!',
                  sarcastic: 'Wrapped and ready! Put the flat side facing the corner, classic move.',
                  savage: 'All yours! Tell anyone who stares that it’s avant-garde asymmetrical pine.',
                },
              },
              effects: {
                addItems: ['nordmann_tree'],
                setFlags: ['flag_tree_acquired'],
                meterDelta: { budget: -22, stress: 4, spirit: 6 },
                advanceGoal: true,
              },
            },
            {
              id: 'show_feud_clue',
              condition: {
                hasClues: ['clue_tree_platform'],
                missingFlags: ['flag_tree_acquired'],
              },
              unlockedByClueId: 'clue_tree_platform',
              text: {
                hu: {
                  cute: 'Tudta, hogy Felsőbejgli óriásfája egy 60 centis faládán áll? Mutatom a fotót!',
                  sarcastic: 'Nézze csak ezt a képet: Felsőbejgli 60 centis ládával csal a fa-versenyben!',
                  savage: 'Bomba hír, főnök: lebuktattam Felsőbejglit! Egy 60 centis dobogón áll a híres fájuk!',
                },
                en: {
                  cute: 'Did you know Felsőbejgli’s giant tree stands on a hidden 60 cm crate? Look!',
                  sarcastic: 'Check this photo: posh Felsőbejgli cheated in the town tree feud with a 60 cm riser box!',
                  savage: 'Scoop of the century: I caught Felsőbejgli putting their giant tree on a 60 cm booster crate!',
                },
              },
              response: {
                hu: {
                  cute: 'Jaj, de vicces! Ezért az infóért féláron adom a legszebb alsóbejgli fenyőt!',
                  sarcastic: 'Micsoda botrány! Alsóbejgli hősének jár a kedvezmény — vidd a legjobb nordmann fát féláron!',
                  savage: 'Hahaha, tudtam, hogy csalnak a sznobok! Nesze a legjobb fa féláron, igazi alsóbejgli bajnok vagy!',
                },
                en: {
                  cute: 'Haha, what a scoop! For that tip, take Alsóbejgli’s prettiest fir at half price!',
                  sarcastic: 'What a scandal! A hero of Alsóbejgli deserves a discount — take my best Nordmann half off!',
                  savage: 'Ha! I knew those posh snobs were cheating! Half price on my finest fir, champion of Alsóbejgli!',
                },
              },
              effects: {
                addItems: ['nordmann_tree'],
                setFlags: ['flag_tree_acquired', 'flag_vip_tree'],
                meterDelta: { budget: -10, spirit: 12, stress: -6 },
                advanceGoal: true,
              },
            },
            {
              id: 'leave_vendor',
              text: {
                hu: {
                  cute: 'Köszönöm, még körülnézek egy kicsit!',
                  sarcastic: 'Mindjárt visszajövök — hátha találok valamit a táskámban.',
                  savage: 'Később jövök, ne adja el az egyetlen egyenes fát!',
                },
                en: {
                  cute: 'Thanks, I’ll browse for just a moment!',
                  sarcastic: 'Be right back — let me check if I have something warm in my bag.',
                  savage: 'Hold that thought — don’t sell the only straight pine while I’m gone!',
                },
              },
              response: {
                hu: {
                  cute: 'Nyugodtan, itt várlak!',
                  sarcastic: 'Itt fagyoskodom, nem megyek sehova.',
                  savage: 'Nyugi, a fák nem szaladnak el.',
                },
                en: {
                  cute: 'Take your time, I’ll be right here!',
                  sarcastic: 'I’ll just keep turning into a snowman right here.',
                  savage: 'Sure, these pines aren’t sprinting away.',
                },
              },
            },
          ],
        },
      },
    },
    dlg_nori: {
      id: 'dlg_nori',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'nori',
          portrait: '🛍️',
          text: {
            hu: {
              cute: 'Szia! Ugye sikerült mindent megtalálni az ünnepi vacsorához?',
              sarcastic: 'Szia! Már hatszázszor hallottam ma a Last Christmas-t. Kérsz zacskót, vagy túlélési tanácsot?',
              savage: 'Pitty. Pitty. Ha még egyszer megszólal a hangszóróból a csilingelés, elköltözöm az Antarktiszra.',
            },
            en: {
              cute: 'Hi there! Did you manage to find everything for Christmas dinner?',
              sarcastic: 'Hi! Heard Last Christmas 600 times today. Need a bag or emotional support?',
              savage: 'Beep. Beep. One more loop of jingle-pop and I am moving to Antarctica.',
            },
          },
          choices: [
            {
              id: 'encourage_nori',
              condition: { missingFlags: ['flag_cheered_nori'] },
              text: {
                hu: {
                  cute: 'Nagyon ügyesen bírod a rohamot, Nóri — köszönjük a munkádat és boldog ünnepeket!',
                  sarcastic: 'Őszintén le a kalappal előtted, Nóri — te tartod egyben a fél város karácsonyát!',
                  savage: 'Hős vagy, Nóri, esküszöm! Tartsd ki, hamarosan vége a decemberi őrületnek!',
                },
                en: {
                  cute: 'You are handling the rush so wonderfully, Nóri — thank you and happy holidays!',
                  sarcastic: 'Honestly hats off to you, Nóri — you’re single-handedly holding half the town’s Christmas together!',
                  savage: 'You are an absolute legend for holding this register line, Nóri — almost through the madness!',
                },
              },
              response: {
                hu: {
                  cute: 'Jaj, de jólesett ezt hallani! Tessék, adok egy kedvezménykupont a pénztárnál!',
                  sarcastic: 'Várj... egy kedves vásárló december 23-án?! Megmentetted a napomat — itt egy dolgozói kupon!',
                  savage: 'Komolyan? Első ember ma, aki nem kiabált az élesztő miatt! Nesze egy kis kassza-kedvezmény!',
                },
                en: {
                  cute: 'Oh, that made my whole shift! Here, let me apply a little holiday discount for you!',
                  sarcastic: 'Wait... a polite shopper on Dec 23?! You just saved my sanity — here’s a discount voucher!',
                  savage: 'First person all day who didn’t yell about yeast! Take this register discount, you saint!',
                },
              },
              effects: {
                setFlags: ['flag_cheered_nori'],
                meterDelta: { budget: 10, stress: -6, spirit: 10, karma: 14 },
                kindnessPoints: 1,
              },
            },
            {
              id: 'bye_nori',
              text: {
                hu: {
                  cute: 'Minden megvan, kitartást!',
                  sarcastic: 'Kitartást a műszak végéig!',
                  savage: 'Sok sikert a következő rohamhoz!',
                },
                en: {
                  cute: 'All set, hang in there!',
                  sarcastic: 'Stay strong till closing time!',
                  savage: 'Godspeed against the next shopping wave!',
                },
              },
              response: {
                hu: {
                  cute: 'Köszi, boldog karácsonyt!',
                  sarcastic: 'Köszi — ne felejtsd el a paprikát!',
                  savage: 'Köszi, vigyázz a káposztára!',
                },
                en: {
                  cute: 'Thanks, Merry Christmas!',
                  sarcastic: 'Thanks — don’t forget real paprika!',
                  savage: 'Cheers — guard that sauerkraut!',
                },
              },
            },
          ],
        },
      },
    },
    dlg_grandma: {
      id: 'dlg_grandma',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'grandma',
          portrait: '👵',
          text: {
            hu: {
              cute: 'Megjöttél, drágám! De vékony lettél — egyél gyorsan valamit! Készen állunk a szentestére?',
              sarcastic: 'Szervusz, kincsem! Olyan sovány vagy, szinte átlátni rajtad. Áll már a fa és megvan a káposzta-béke?',
              savage: 'Na végre! Remélem hoztál normális paprikát, és ne merd mondani, hogy „nem vagy éhes”, mert hárman halnak bele!',
            },
            en: {
              cute: 'You’re here, darling! You look so thin — have a bite! Are we all set for Christmas Eve?',
              sarcastic: 'Welcome home, dear! You look positively famished. Is the tree up and the cabbage peace kit ready?',
              savage: 'About time! Better have brought real paprika, and don’t you dare claim you aren’t hungry!',
            },
          },
          choices: [
            {
              id: 'start_christmas_eve_ready',
              condition: { hasFlags: ['flag_tree_placed', 'flag_feast_ready'] },
              text: {
                hu: {
                  cute: 'Minden kész, Nagyi! Csengessünk Jézuskának és üljünk az asztalhoz!',
                  sarcastic: 'A fa áll, a halászlé békés, Kevin a tévében — indítsuk a Szentestét!',
                  savage: 'Fa áll, káposzta kész, Excel eltéve — hadd szóljon a szenteste!',
                },
                en: {
                  cute: 'Everything is ready, Grandma! Let’s ring the Jézuska bell and gather at the table!',
                  sarcastic: 'Tree’s up, cabbage truce signed, Home Alone’s rolling — let’s launch Christmas Eve!',
                  savage: 'Tree’s up, kitchen’s safe, spreadsheet closed — bring on Christmas Eve dinner!',
                },
              },
              response: {
                hu: {
                  cute: 'Megszólal a kis csengő, a gyertyák felragyognak, és az egész család együtt mosolyog!',
                  sarcastic: 'Csilingel a kis csengő, a rokonok leteszik a fakanalat, és egy pillanatra tényleg béke borul a házra.',
                  savage: 'Csilingel a csengő, mindenki elhallgat egy pillanatra — és bevalljuk, ennél jobb érzés tényleg nincs.',
                },
                en: {
                  cute: 'The little bell chimes, candles glow, and the whole family gathers with warm smiles!',
                  sarcastic: 'The Christmas Eve bell chimes, relatives pause their debates, and genuine warmth fills the room.',
                  savage: 'The bell rings, everybody drops the drama for a second — and yeah, nothing really beats this.',
                },
              },
              effects: {
                setFlags: ['flag_finale_triggered'],
              },
            },
            {
              id: 'rush_dinner_early',
              condition: { missingFlags: ['flag_tree_placed'] },
              text: {
                hu: {
                  cute: 'Még hiányzik ez-az, de kezdjük el a vacsorát így is!',
                  sarcastic: 'Felejtsük el a fát meg a menetrendet — tálaljuk, amink van, lesz, ami lesz!',
                  savage: 'Kész, feladom a tökéletességet — indítsuk el a káosz-szentestét most rögtön!',
                },
                en: {
                  cute: 'A few things are still missing, let’s start dinner anyway!',
                  sarcastic: 'Forget the checklist — let’s serve whatever we have and embrace chaos!',
                  savage: 'Screw perfection — let’s trigger Christmas Eve right now and watch the fireworks!',
                },
              },
              response: {
                hu: {
                  cute: 'Hát jó, szívem — improvizálunk egy kicsit!',
                  sarcastic: 'Ó, ez emlékezetes este lesz... a szó minden értelmében!',
                  savage: 'Bátor húzás, karácsonymenedzser — kapaszkodj!',
                },
                en: {
                  cute: 'Alright then, dear — let’s improvise together!',
                  sarcastic: 'Oh, this will certainly be an unforgettable evening...',
                  savage: 'Bold move, Christmas Manager — brace for impact!',
                },
              },
              effects: {
                meterDelta: { stress: 20, harmony: -15 },
                setFlags: ['flag_rushed_finale', 'flag_finale_triggered'],
              },
            },
            {
              id: 'grandma_hint',
              text: {
                hu: {
                  cute: 'Mindjárt kész vagyok, Nagyi — csak még elrendezek mindent!',
                  sarcastic: 'Adj még pár percet, Nagyi — előbb befejezem a terepmunkát!',
                  savage: 'Tartsd melegen a levest, Nagyi, mindjárt jövök!',
                },
                en: {
                  cute: 'Almost ready, Grandma — just finishing the last touches!',
                  sarcastic: 'Give me two minutes, Grandma — finishing my errands first!',
                  savage: 'Keep the soup simmering, Grandma — I’ll be right back!',
                },
              },
              response: {
                hu: {
                  cute: 'Jól van, szívem! Ha nálad van a fa vagy a Béke-csomag, használd bátran itt a szobában!',
                  sarcastic: 'Ne feledd: a fát a talpba, a Béke-csomagot nekem — és ha találtál egy masnis bejglit, az asztalon van helye!',
                  savage: 'Fa a talpba, Béke-csomag a kezembe — aztán mehet a csengőszó!',
                },
                en: {
                  cute: 'Take your time, dear! Use the tree on the stand and hand me the Peace Kit when ready!',
                  sarcastic: 'Tree goes in the stand, Peace Kit comes to me — and that empty platter on the table is hinting at a certain beigli.',
                  savage: 'Tree in stand, Peace Kit in my hands — then we ring the bell!',
                },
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
      badgeIcon: '🥨',
      title: {
        hu: 'Titkos Befejezés: A Bejgli Hazatalál',
        en: 'Secret Ending: The Cursed Beigli Comes Home',
      },
      summary: {
        hu: {
          cute: 'A fa ragyog, a halászlé békés, és te szeretettel felszeletelted a megátkozott bejglit! Az átok megtört — mindenki repetát kért, a narrátorod pedig életében először boldog!',
          sarcastic: 'Elképesztő: túlélted az első karácsony-menedzsmentet, békét kötöttél a konyhában, és megtörted a továbbajándékozott bejgli átkát. Még a szarkasztikus narrátorod is elmorzsolt egy diós könnycseppet.',
          savage: 'Legenda! Félredobtad a görcsös Excelt, megmentetted a Szentestét, és végre szeretettel megetted a megátkozott bejglit. Történelmi győzelem Alsóbejgli felett!',
        },
        en: {
          cute: 'The tree glows, the kitchen is at peace, and you sliced the cursed beigli with genuine love! The re-gifting curse is broken and everyone asked for seconds!',
          sarcastic: 'Against all odds, you survived hosting Christmas, ended the stuffed-cabbage feud, and actually ate your sarcastic pastry narrator with love. A tear of walnut glaze rolls down.',
          savage: 'Absolute legend! You ditched the spreadsheet panic, nailed Christmas Eve, and broke the 3-year beigli re-gifting curse. Iconic Hungarian holiday triumph!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: {
            cute: 'Kicsit morcosan indultál, de a végére teljesen megenyhült a szíved.',
            sarcastic: 'Grincs-stílusban kezdtél, de a bejgli-szeretet végül meglágyított.',
            savage: 'Kívül szúrós Grincs voltál, belül viszont megleptél mindenkit.',
          },
          en: {
            cute: 'You started a tiny bit grumpy, yet ended with a glowing heart.',
            sarcastic: 'Started in Grinch mode, finished with warm pastry diplomacy.',
            savage: 'Cynical Grinch exterior, surprisingly soft holiday core.',
          },
        },
        balanced: {
          hu: {
            cute: 'Tökéletes egyensúly humor és melegség között!',
            sarcastic: 'Pont elég irónia, pont elég szív — igazi magyar karácsonyi egyensúly.',
            savage: 'Zseniális arány: 50% csípős humor, 50% őszinte szeretet.',
          },
          en: {
            cute: 'A lovely balance of laughter and warmth!',
            sarcastic: 'Equal parts dry humor and real heart — peak Hungarian balance.',
            savage: '50% snark, 50% genuine warmth — chef’s kiss.',
          },
        },
        saint: {
          hu: {
            cute: 'Igazi karácsonyi angyal voltál mindenkivel útközben!',
            sarcastic: 'Szent-szintű kedvesség: a Mennyei Ajándéklogisztikai Osztály külön dicséretet írt rólad!',
            savage: 'Konkrétan szentté avatnak Alsóbejglin — még a macska és a kasszás is a nevedet élteti!',
          },
          en: {
            cute: 'You were a true Christmas angel to everyone along the way!',
            sarcastic: 'Certified Holiday Saint: the Celestial Gift Logistics Dept. just bumped you to the top of the nice list.',
            savage: 'Pure Saint energy — even the cat and the retail cashier are singing your praises!',
          },
        },
      },
      unlocksHeroIds: ['hero_05_angel_intern', 'hero_07_grandma'],
      nextHeroHint: {
        hu: {
          cute: 'Új hősök nyíltak meg: Jézuska angyal-gyakornoka és Irénke néni!',
          sarcastic: 'A Mennyei Ajándéklogisztikai Osztály angyal-gyakornoka és Irénke néni is felkerült a listádra!',
          savage: 'Feloldva: az Angyal-gyakornok és a Nagymama — nézzük, ki mozgatja valójában a szálakat!',
        },
        en: {
          cute: 'Unlocked: Jézuska’s Angel Intern and Grandma Irénke!',
          sarcastic: 'You caught the eye of the Celestial Gift Logistics Dept. — Angel Intern and Grandma unlocked!',
          savage: 'Unlocked: the Angel Intern and Mastermind Grandma — time to see who really runs this block!',
        },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🌟',
      title: {
        hu: 'Szívhez Szóló: Tökéletlenül Tökéletes Szenteste',
        en: 'Heart-Warming: Imperfectly Perfect Christmas Eve',
      },
      summary: {
        hu: {
          cute: 'A fenyőfa csillog, a töltött káposzta mindenkit kibékített, és a nevetés betölti a házat. Megcsináltad!',
          sarcastic: 'Az Excel-tábládból semmi nem valósult meg percre pontosan — mégis ez lett a család legmelegebb karácsonya.',
          savage: 'Félredobtad a kontrollmániát, megmentetted a konyhát, és egy olyan szentestét hoztál össze, amitől még a legmorcosabb rokon is elmosolyodott.',
        },
        en: {
          cute: 'The tree sparkles, the stuffed cabbage united everyone, and laughter fills the village house. You did it!',
          sarcastic: 'Not a single line of your spreadsheet ran on schedule — yet somehow it became the warmest family Christmas in years.',
          savage: 'You survived the tree hunt, brokered cabbage peace, and pulled off a Christmas Eve even the tough relatives loved.',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: {
            cute: 'A végére minden feszültség elolvadt a meleg szobában.',
            sarcastic: 'Kicsit morogtál közben, de az eredményért megérte!',
            savage: 'Káromkodtál kettőt a parkolóban, de a vacsoránál már szent voltál.',
          },
          en: {
            cute: 'All the rush melted away once the candles were lit.',
            sarcastic: 'Grumbled the whole way there, still nailed the landing!',
            savage: 'Salty on the commute, pure gold at the dinner table.',
          },
        },
        balanced: {
          hu: {
            cute: 'Igazi, szeretetteljes családi ünnep lett belőle!',
            sarcastic: 'Egy kis káosz, sok szeretet — pont, ahogy a nagy könyvben meg van írva.',
            savage: 'Tökéletes magyar karácsony: enyhe feszültség után hatalmas ölelés.',
          },
          en: {
            cute: 'A truly loving, joyful family celebration!',
            sarcastic: 'Light chaos, heavy warmth — the authentic holiday recipe.',
            savage: 'Authentic Hungarian Christmas: mild panic followed by giant hugs.',
          },
        },
        saint: {
          hu: {
            cute: 'Minden apró kedvességed visszasugárzott az asztal körül!',
            sarcastic: 'Túl jó ember vagy ehhez a káoszhoz — Piroska néni már dicsér az egész házban!',
            savage: 'Maximalizáltad a jó karmát: Alsóbejgli hivatalosan is megkoronázott!',
          },
          en: {
            cute: 'Every little kindness you showed shone right back around the table!',
            sarcastic: 'Way too sweet for December chaos — Aunt Piroska is singing your praises.',
            savage: 'Saint-tier karma achieved: Alsóbejgli officially crowns you Holiday MVP!',
          },
        },
      },
      unlocksHeroIds: ['hero_05_angel_intern', 'hero_07_grandma'],
      nextHeroHint: {
        hu: {
          cute: 'Tipp: próbáld ki a masnis bejglit az asztalon a titkos befejezésért! Feloldva: Angyal-gyakornok és Nagymama.',
          sarcastic: 'Tipp: legközelebb nézz rá a lépcsőházi bejglire is! Feloldva: Angyal-gyakornok és Nagymama.',
          savage: 'Hé, engem meg sem ettél?! Legközelebb tedd ki a bejglit is az asztalra! Feloldva: Angyal és Nagymama.',
        },
        en: {
          cute: 'Tip: try placing the ribboned beigli on the table for a secret ending! Unlocked: Angel Intern & Grandma.',
          sarcastic: 'Hint: next time check that ribboned beigli in the stairwell! Unlocked: Angel Intern & Grandma.',
          savage: 'Hey, you didn’t even eat me?! Put the beigli on the table next run! Unlocked: Angel Intern & Grandma.',
        },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '☕',
      title: {
        hu: 'Túlélve: Jövőre Novemberben Kezdjük',
        en: 'Survived: We’ll Start in November Next Year',
      },
      summary: {
        hu: {
          cute: 'Kicsit kapkodós volt, de mindenki együtt van, finom a vacsora és szól a csengő!',
          sarcastic: 'A fa kicsit ferde, a büdzsé megizzadt, de mindenki jóllakott és senki nem sértődött meg — hivatalos győzelem!',
          savage: 'Fogcsikorgatva, de behúztad! A fa áll, a rokonok esznek, és már mindenki mondja: „jövőre hamarabb kezdjük”.',
        },
        en: {
          cute: 'A little hectic along the way, yet everyone is together, well-fed, and smiling!',
          sarcastic: 'The tree leans three degrees left and your budget is sweating, yet nobody cried — certified holiday victory!',
          savage: 'Scraped across the finish line! Tree stands, plates are full, and everyone swears next year will be chill.',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: {
            cute: 'Legközelebb próbálj meg egy kicsit lassítani és segíteni a szomszédoknak is!',
            sarcastic: 'Kicsit Grincs-tempóban rohantál végig, de azért célba értél.',
            savage: 'Tiszta stressz-sprint volt, de legalább túlélted!',
          },
          en: {
            cute: 'Next time, slow down and chat with the neighbors too!',
            sarcastic: 'Bit of a Grinch speedrun, yet you made it to dinner.',
            savage: 'Pure adrenaline Grinch-sprint, still crossed the line!',
          },
        },
        balanced: {
          hu: {
            cute: 'Szép, őszinte első karácsonyszervezés!',
            sarcastic: 'Tisztes első karácsonymenedzsment — 4-es alá, jövőre jöhet az 5-ös!',
            savage: 'Középen maradtál: se szent, se rémálom — stabil magyar átlag!',
          },
          en: {
            cute: 'A heartfelt, honest first turn hosting Christmas!',
            sarcastic: 'Respectable rookie hosting — solid B+ with room for extra magic.',
            savage: 'Neither saint nor menace — dead center of Hungarian holiday survival.',
          },
        },
        saint: {
          hu: {
            cute: 'A kedvességed átsegített minden apró gubanon!',
            sarcastic: 'A szívélyességed mentette meg a feszült pillanatokat.',
            savage: 'Csak a jó karmád mentett meg a teljes összeomlástól!',
          },
          en: {
            cute: 'Your kindness carried the whole evening through every hiccup!',
            sarcastic: 'Your good karma smoothed over every stressful bump.',
            savage: 'Pure good-karma armor saved you from total December meltdown!',
          },
        },
      },
      unlocksHeroIds: ['hero_05_angel_intern'],
      nextHeroHint: {
        hu: {
          cute: 'Feloldva: Jézuska angyal-gyakornoka — kíváncsian figyelte az estét!',
          sarcastic: 'Feloldva: az Angyal-gyakornok — már írja is a jegyzőkönyvet az estéről.',
          savage: 'Feloldva: az Angyal-gyakornok! Ideje fentről is megnézni ezt a káoszt.',
        },
        en: {
          cute: 'Unlocked: Jézuska’s Angel Intern — watching warmly from above!',
          sarcastic: 'Unlocked: the Angel Intern — already drafting a heavenly audit on your evening.',
          savage: 'Unlocked: the Angel Intern! Time to inspect this holiday chaos from celestial HQ.',
        },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: {
        hu: 'Katasztrófa: Excel-Összeomlás a Halászlé Felett',
        en: 'Disaster: Spreadsheet Meltdown Over Fish Soup',
      },
      summary: {
        hu: {
          cute: 'Hoppá, elszabadult a kapkodás és felborult a terv — de végül mindenki jót nevetett rajta, és együtt rendeltetek meleg vacsorát!',
          sarcastic: 'A költségvetés elszállt, a stressz az egekben, a terv darabokban — de a végén mindenki könnyesre nevette magát, és közösen ettetek vajas kenyeret Kevin mellett.',
          savage: 'Teljes karácsonyi üzemzavar! Az Excel lángra kapott, a fa elmaradt, de a család végül sírva röhögött az egészen — legalább lesz mit mesélni tíz év múlva!',
        },
        en: {
          cute: 'Oops, the schedule tumbled into chaos — yet everyone laughed it off together over warm toast and cocoa!',
          sarcastic: 'Budget gone, stress maxed, plan shredded — yet somehow the whole family ended up laughing hysterically in front of Home Alone.',
          savage: 'Total holiday meltdown! The spreadsheet imploded, dinner went rogue, and yet everyone bonded laughing at the glorious wreckage.',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: {
            cute: 'Semmi baj — holnap új nap, próbáld meg kicsit nyugodtabban!',
            sarcastic: 'A kapkodós Grincs-taktika visszaütött — de legalább vicces sztori lett!',
            savage: 'Túl sok pánik, kevés lazítás — de legendás blama volt!',
          },
          en: {
            cute: 'No worries — take a deep breath and try a gentler pace next time!',
            sarcastic: 'High-speed Grinch tactics backfired spectacularly — great story though!',
            savage: 'Maximum panic, minimum chill — iconic holiday trainwreck!',
          },
        },
        balanced: {
          hu: {
            cute: 'Néha a legviccesebb ünnepek azok, amik nem a terv szerint mennek!',
            sarcastic: 'Magyar karácsonyi klasszikus: semmi nem sikerült, mégis együtt röhögtünk.',
            savage: 'Káosz 100%, emlékérték 1000%!',
          },
          en: {
            cute: 'Sometimes the funniest holidays are the ones that go off-script!',
            sarcastic: 'Nothing went right, everyone laughed anyway — deeply Hungarian.',
            savage: 'Chaos 100%, future family-anecdote value 1000%!',
          },
        },
        saint: {
          hu: {
            cute: 'Minden gubanc ellenére mindenki érezte, mennyire igyekeztél!',
            sarcastic: 'A szervezés elúszott, de a jó szíved miatt senki nem haragudott.',
            savage: 'Tönkrement a menetrend, de a szent karmád miatt még tapsoltak is neked!',
          },
          en: {
            cute: 'Despite every mishap, everyone felt how much love you put in!',
            sarcastic: 'Logistics crashed, yet your kind heart won everybody over anyway.',
            savage: 'Zero logistical survival, 100% affection from the room!',
          },
        },
      },
      unlocksHeroIds: ['hero_05_angel_intern'],
      nextHeroHint: {
        hu: {
          cute: 'Ne csüggedj! Feloldva: az Angyal-gyakornok — próbáld újra a tökéletes befejezésért is!',
          sarcastic: 'A Mennyei Logisztika vészjelzést kapott — feloldva az Angyal-gyakornok!',
          savage: 'Akkora káoszt csináltál, hogy leküldték az Angyal-gyakornokot kivizsgálni — feloldva!',
        },
        en: {
          cute: 'Cheer up! Unlocked: the Angel Intern — try another run for the heart-warming or secret ending!',
          sarcastic: 'Your meltdown triggered an alert at Celestial HQ — Angel Intern unlocked!',
          savage: 'Your chaos was loud enough to summon an audit from Heaven — Angel Intern unlocked!',
        },
      },
    },
  },
  resolveEnding({ meters, flags }) {
    if (
      flags.includes('flag_rushed_finale') ||
      meters.stress >= 90 ||
      meters.harmony <= 20 ||
      meters.budget <= 0
    ) {
      return 'disaster';
    }
    if (
      flags.includes('flag_tree_placed') &&
      flags.includes('flag_feast_ready') &&
      flags.includes('flag_beigli_loved')
    ) {
      return 'secret';
    }
    if (
      flags.includes('flag_tree_placed') &&
      flags.includes('flag_feast_ready') &&
      meters.harmony >= 70 &&
      meters.spirit >= 70
    ) {
      return 'heartwarming';
    }
    return 'survived';
  },
};
