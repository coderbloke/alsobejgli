import type { HeroStory } from '../../types/game';

export const HERO_07_STORY: HeroStory = {
  heroId: 'hero_07_grandma',
  introNarrator: {
    hu: {
      cute: 'Kezicsókolom, Irénke néni! A bejgli tisztelettel jelentkezik! Ma végre a kulisszák mögé nézünk: hogyan fogod össze szeretettel az egész környék karácsonyát?',
      sarcastic: 'Tiszteletem, Káposzta Keresztanya! A megátkozott bejgli jelentkezik szolgálatra. Irány a mosókonyhai bázis és a falu — mutasd meg, ki mozgatja valójában a szálakat!',
      savage: 'Végre a valódi Főnök kezébe került az irányítás! Üdv, Irénke néni — három fazék káposzta, nulla ellenállás, teljes kerületi logisztika indul!',
    },
    en: {
      cute: 'Good day, Grandma Irénke! The beigli bows respectfully! Today we peek behind the curtain to see how you lovingly hold the entire neighborhood’s Christmas together!',
      sarcastic: 'At your service, Cabbage Godfather! Your cursed pastry narrator reports for duty. Let’s inspect your secret basement depot and run this whole district!',
      savage: 'Finally the true CEO of Christmas takes the wheel! Three cauldrons of stuffed cabbage, zero mercy for skinny grandkids — operation Grandma begins!',
    },
  },
  startingItems: ['grandma_apron_keys'],
  goals: [
    {
      id: 'goal_h7_plan',
      title: { hu: 'Állítsd össze a Nagymama Mestertervét', en: 'Assemble Grandma’s Master Plan' },
      hint: {
        hu: {
          cute: 'Töltsd fel a mosókonyhai vész-polcot és szerezd meg a fűszeres receptet a faluban, majd kombináld őket!',
          sarcastic: 'Mosókonyha (tartalék szalag) + Vidék konyha (titkos káposzta-recept) → kombináld a táskádban!',
          savage: 'Pince-bázis + konyhai titkos recept = legyőzhetetlen Nagymama Mesterterv!',
        },
        en: {
          cute: 'Restock the Laundry Room shelf and grab the family recipe at the Village House, then combine them!',
          sarcastic: 'Laundry Room (spare ribbon) + Village House (secret cabbage recipe) → combine in inventory!',
          savage: 'Basement supply depot + secret recipe = unstoppable Grandma Master Plan!',
        },
      },
      completedWhen: { hasFlags: ['flag_h7_master_plan'] },
    },
    {
      id: 'goal_h7_network',
      title: { hu: 'Küldj meghívót az egész környéknek', en: 'Rally the entire neighborhood network' },
      hint: {
        hu: {
          cute: 'Térj vissza a Nagyszülők Házába, és aktiváld a nagy családi összefogást!',
          sarcastic: 'Vissza a Nagyszülők Házába — egyetlen telefonhívásodra mindenki mosolyogva érkezik!',
          savage: 'Irány a falusi konyha: indítsd el a Nagymama-protokollt!',
        },
        en: {
          cute: 'Return to the Grandparents’ House and launch the grand family gathering!',
          sarcastic: 'Head back to the Village House and rally the whole district with one warm smile!',
          savage: 'Back to the stove — execute Protocol Grandma!',
        },
      },
      completedWhen: { hasFlags: ['flag_h7_finale_done'] },
    },
  ],
  items: {
    grandma_apron_keys: {
      id: 'grandma_apron_keys',
      icon: '🔑',
      name: { hu: 'Irénke néni Köténykulcsai', en: 'Grandma’s Apron Keys' },
      description: {
        hu: { cute: 'Minden kamrába és mosókonyhai polchoz nyitó kedves kulcscsomó.', sarcastic: 'Nyitja a kamrát, a pincét, a szomszéd szívét és két titkos süteményes dobozt.', savage: 'A panelház mesterkulcsa — még a közös képviselő is irigyli!' },
        en: { cute: 'A cozy ring of keys opening every pantry and basement shelf.', sarcastic: 'Unlocks the pantry, the basement depot, and two hidden cookie tins.', savage: 'Master key to the entire district — even the building manager bows!' },
      },
      lookText: {
        hu: { cute: 'Csilingel, mint egy kis karácsonyi csengő!', sarcastic: 'Rajta van a 1974-es kamrakulcs is.', savage: 'Tiszta hatalom rézből!' },
        en: { cute: 'Jingles like a sweet holiday bell!', sarcastic: 'Still has the 1974 pantry key.', savage: 'Pure brass authority!' },
      },
    },
    secret_recipe: {
      id: 'secret_recipe',
      icon: '📜',
      name: { hu: 'A Káposzta-Béke Titkos Receptje', en: 'Secret Cabbage-Peace Recipe' },
      description: {
        hu: { cute: 'Sárgult, szeretettel teli receptfüzet — mindenki imádja!', sarcastic: 'Egyetlen csipet füstölt paprika, amitől Pest és Buda is kezet fog.', savage: 'A legendás kézirat, amely véget vet minden magyar konyhai vitának.' },
        en: { cute: 'A lovingly worn recipe card cherished by everyone!', sarcastic: 'One pinch of smoked paprika that makes rival aunts hug instantly.', savage: 'The sacred culinary scroll that ends every regional recipe war!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a mosókonyhai szalagkészlettel!', sarcastic: 'Kombináld a mosókonyhai készlettel a táskádban!', savage: 'Kombináld a szalagkészlettel!' },
        en: { cute: 'Combine with the basement ribbon kit!', sarcastic: 'Combine with the laundry ribbon spool in inventory!', savage: 'Combine with the ribbon kit right now!' },
      },
    },
    backup_ribbon_spool: {
      id: 'backup_ribbon_spool',
      icon: '🧵',
      name: { hu: 'Vészhelyzeti Szalagtekercs', en: 'Emergency Ribbon Spool' },
      description: {
        hu: { cute: 'Bőséges piros és arany szalag az egész háznak!', sarcastic: 'Minden elfelejtett ajándék megmentője december 24-én éjjel.', savage: 'Taktikai ajándékcsomagoló tartalék az egész panelháznak.' },
        en: { cute: 'Plentiful red and gold ribbon for the entire block!', sarcastic: 'Saves panicked parents every Dec 24 at midnight.', savage: 'Tactical holiday ribbon supply for the whole apartment block.' },
      },
      lookText: {
        hu: { cute: 'Kombináld a titkos recepttel!', sarcastic: 'Kombináld a recepttel a Mestertervért!', savage: 'Kombináld a recepttel!' },
        en: { cute: 'Combine with the secret recipe!', sarcastic: 'Combine with the recipe for the Master Plan!', savage: 'Merge with the recipe now!' },
      },
    },
    grandma_master_plan: {
      id: 'grandma_master_plan',
      icon: '👑',
      name: { hu: 'Irénke néni Ünnepi Mesterterve', en: 'Grandma’s Holiday Master Plan' },
      description: {
        hu: { cute: 'Receptek, tartalék ajándékok és meleg ölelések — mindenkire gondoltál!', sarcastic: 'Olyan tökéletes logisztika, amiről az Excel-táblás unoka csak álmodhat!', savage: 'Abszolút nagymama-fölény: az egész környék ünnepe biztosítva!' },
        en: { cute: 'Recipes, backup ribbons, and warm hugs — nobody left behind!', sarcastic: 'Logistics so smooth your spreadsheet-loving grandkid weeps with envy!', savage: 'Absolute Grandma supremacy: the entire neighborhood’s holiday is locked in!' },
      },
      lookText: {
        hu: { cute: 'Indítsd el a családi összefogást a konyhában!', sarcastic: 'Vidd vissza a Nagyszülők Házába a konyhapulthoz!', savage: 'Aktiváld a Nagyszülők Házában!' },
        en: { cute: 'Launch the grand gathering back at the Village House!', sarcastic: 'Return to the Village House kitchen to activate!', savage: 'Deploy back at the Village House!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'secret_recipe',
      itemB: 'backup_ribbon_spool',
      resultItemId: 'grandma_master_plan',
      consumeInputs: true,
      message: {
        hu: { cute: 'Összeállt Irénke néni Ünnepi Mesterterve — minden családra jut melegség!', sarcastic: 'Tökéletes árnyék-irányítás: recept + tartalék szalag = békés kerület!', savage: 'Kész a Nagymama Mesterterv — az egész utca jóllakik és mosolyog!' },
        en: { cute: 'Grandma’s Holiday Master Plan is ready — warmth for every household!', sarcastic: 'Flawless shadow operations: recipe + backup ribbon = district-wide harmony!', savage: 'Protocol Grandma compiled — nobody goes hungry on your watch!' },
      },
      effects: {
        setFlags: ['flag_h7_master_plan'],
        discoverClues: ['clue_grandma_network'],
        meterDelta: { harmony: 14, spirit: 12 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h7_recipe_drawer',
      locationId: 'cs_village_house',
      label: { hu: 'Titkos Receptes Fiók', en: 'Secret Recipe Drawer' },
      bounds: { x: 0.14, y: 0.46, w: 0.24, h: 0.26 },
      visualType: 'item',
      icon: '📜',
      visibleWhen: { missingFlags: ['flag_h7_got_recipe'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'A régi családi receptfüzet piros szalaggal átkötve!', sarcastic: 'A szent káposzta-recept, amit mindenki el akar kérni.', savage: 'A gasztro-hatalom forrása!' },
        en: { cute: 'The beloved family recipe book tied with red twine!', sarcastic: 'The sacred stuffed-cabbage scroll coveted across two towns.', savage: 'Source of supreme culinary power!' },
      },
      interactText: {
        hu: { cute: 'Elővetted a családi békereceptet — kombináld a mosókonyhai szalaggal!', sarcastic: 'Recept a kötényzsebben! Irány a mosókonyhai bázis!', savage: 'Recept megvan — ugorj be a Mosókonyhába a tartalék szalagért!' },
        en: { cute: 'You picked up the peace recipe — pair it with the Laundry Room ribbon!', sarcastic: 'Recipe pocketed! Time to inspect your Laundry Room depot!', savage: 'Scroll acquired — hit the Laundry Room for the ribbon spool!' },
      },
      interactEffects: {
        addItems: ['secret_recipe'],
        setFlags: ['flag_h7_got_recipe'],
        meterDelta: { spirit: 8 },
      },
    },
    {
      id: 'hs_h7_laundry_depot',
      locationId: 'ab_panel_laundry',
      label: { hu: 'Nagymama Titkos Bázis-Polca', en: 'Grandma’s Secret Supply Shelf' },
      bounds: { x: 0.62, y: 0.34, w: 0.28, h: 0.34 },
      visualType: 'item',
      icon: '🧵',
      visibleWhen: { missingFlags: ['flag_h7_restocked'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Gondosan feltöltött polc csomagolópapírral és mézeskaláccsal a fáradt szülőknek!', sarcastic: 'A panelház titkos logisztikai központja — még Gábor sem tudja, ki tölti újra minden évben!', savage: 'Az árnyék-parancsnokság készlete: friss szalagok és titkos süti!' },
        en: { cute: 'A lovingly stocked shelf of wrap and cookies for tired parents!', sarcastic: 'The block’s secret support hub — exhausted parents think it’s magic!', savage: 'Shadow HQ depot: fresh ribbon spools and emergency cookies!' },
      },
      interactText: {
        hu: { cute: 'Feltöltötted a polcot és elhoztál egy tartalék szalagtekercset! Kombináld a recepttel!', sarcastic: 'Készlet feltöltve, szalagtekercs a zsebben — kombináld a recepttel!', savage: 'Bázis feltöltve! Kombináld a szalagot a recepttel!' },
        en: { cute: 'You restocked the shelf and took a spare ribbon spool! Combine it with the recipe!', sarcastic: 'Depot restocked, ribbon secured — combine with your recipe!', savage: 'Bunker restocked! Combine the ribbon with the recipe!' },
      },
      interactEffects: {
        addItems: ['backup_ribbon_spool'],
        setFlags: ['flag_h7_restocked'],
        meterDelta: { harmony: 10, karma: 14 },
        kindnessPoints: 2,
      },
    },
    {
      id: 'hs_h7_phone_table',
      locationId: 'cs_village_house',
      label: { hu: 'Családi Telefon & Hírlánc', en: 'Family Phone & Grapevine' },
      bounds: { x: 0.64, y: 0.44, w: 0.26, h: 0.32 },
      visualType: 'npc',
      icon: '☎️',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'A régi családi telefon — két perc alatt mindenkihez eljut a jó szó!', sarcastic: 'Gyorsabb bármelyik üzenetküldőnél: ha Irénke néni hív, az egész utca tudja!', savage: 'A kerület valódi irányítópultja!' },
        en: { cute: 'The classic landline phone — spreads warm cheer across town in two minutes!', sarcastic: 'Faster than fiber internet: one call from Grandma mobilizes three streets!', savage: 'The true command console of Alsóbejgli!' },
      },
      talkDialogueId: 'dlg_h7_grapevine',
      itemUses: [
        {
          itemId: 'grandma_master_plan',
          condition: { missingFlags: ['flag_h7_activated'] },
          message: {
            hu: { cute: 'Körbetelefonáltad a családot és a szomszédokat — mindenki mosolyogva fogott össze!', sarcastic: 'Három telefonhívás, és két generáció békült ki a töltött káposzta felett!', savage: 'Irénke néni két perc alatt leszervezte az egész decembert!' },
            en: { cute: 'You rang family and neighbors — everyone happily pitched in together!', sarcastic: 'Three phone calls and two generations made peace over stuffed cabbage!', savage: 'Grandma solved the entire district’s holiday in two minutes flat!' },
          },
          effects: {
            removeItems: ['grandma_master_plan'],
            setFlags: ['flag_h7_activated'],
            meterDelta: { harmony: 18, spirit: 16 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h7_grapevine: {
      id: 'dlg_h7_grapevine',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'family_chain',
          portrait: '☎️',
          text: {
            hu: { cute: 'Halló, Irénke néni! Mit javasolsz, hogyan tegyük széppé idén az ünnepet?', sarcastic: 'Vezérigazgató asszony, várjuk az utasításokat a szentestéhez!', savage: 'Irénke néni, az egész kerület a parancsodra vár!' },
            en: { cute: 'Hello Grandma Irénke! How should we make this Christmas extra warm?', sarcastic: 'Chief Holiday Officer, awaiting your orders for Christmas Eve!', savage: 'Grandma, the whole neighborhood awaits your decree!' },
          },
          choices: [
            {
              id: 'launch_grandma_harmony',
              condition: { hasFlags: ['flag_h7_activated'] },
              text: {
                hu: { cute: 'Mindenki hozzon csak egy mosolyt — a káposztát és a meleg szívet én állom!', sarcastic: 'Tegyétek le az Excelt, egyetek két tál káposztát, és öleljétek meg egymást!', savage: 'Parancs: nulla stressz, dupla töltött káposzta, és senki nem mehet haza éhesen!' },
                en: { cute: 'Just bring a smile — I’ve got the cabbage and warm hugs covered!', sarcastic: 'Close the spreadsheets, eat two bowls of cabbage, and hug your neighbors!', savage: 'Orders: zero panic, double stuffed cabbage, nobody leaves unfed!' },
              },
              response: {
                hu: { cute: 'Boldog nevetés a vonal túlsó végén — a nagymama varázsa ismét győzött!', sarcastic: 'Egyetlen hívásod többet ért tíz projekttervnél!', savage: 'Totális nagymama-győzelem!' },
                en: { cute: 'Warm laughter echoes down the line — Grandma magic triumphs again!', sarcastic: 'One warm call achieved more than ten spreadsheets!', savage: 'Total Grandma victory!' },
              },
              effects: {
                setFlags: ['flag_h7_harmony_won', 'flag_h7_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'call_early',
              condition: { missingFlags: ['flag_h7_activated'] },
              text: {
                hu: { cute: 'Csak gyorsan bejelentkeztem, szép ünnepeket!', sarcastic: 'Mesterterv nélkül is megoldjuk fél kézzel!', savage: 'Improvizálunk, mint 1979-ben!' },
                en: { cute: 'Just ringing in quickly — happy holidays!', sarcastic: 'We can wing it even without the master plan!', savage: 'Improvising like it’s 1979!' },
              },
              response: {
                hu: { cute: 'Mindig jó hallani a hangodat, Irénke néni!', sarcastic: 'Még rögtönözve is te vagy a főnök!', savage: 'Fél kézzel is működik!' },
                en: { cute: 'Always lovely hearing your voice, Grandma!', sarcastic: 'Even improvising, you still run the show!', savage: 'Effortless boss energy!' },
              },
              effects: {
                setFlags: ['flag_h7_casual_done', 'flag_h7_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '👵',
      title: { hu: 'Titkos Befejezés: A Káposzta-Keresztanya Csodája', en: 'Secret Ending: The Cabbage Godfather’s Miracle' },
      summary: {
        hu: { cute: 'Titokban mindenkin segítettél a pincepolctól a falusi konyháig — az egész környék hálásan ölelt át!', sarcastic: 'Minden szál a kezedben futott össze, mindenki jóllakott, és senki nem jött rá, hogy valójában te szervezted az egész decembert!', savage: 'Árnyék-vezérigazgatói tökély: nulla háború, száz százalék szeretet, végtelen repeta!' },
        en: { cute: 'You quietly helped everyone from the basement shelf to the village kitchen — the whole town hugged you tight!', sarcastic: 'Every thread ran through your apron pockets, everyone left stuffed, and nobody realized you orchestrated all of December!', savage: 'Shadow-CEO perfection: zero feuds, 100% warmth, mandatory thirds for all!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Határozott, de végtelenül szerető!', sarcastic: 'Szigorú fakanál, arany szív.', savage: 'Vasmarok kötényben!' }, en: { cute: 'Firm yet endlessly loving!', sarcastic: 'Strict wooden spoon, gold heart.', savage: 'Iron fist in a floral apron!' } },
        balanced: { hu: { cute: 'A világ legjobb nagymamája!', sarcastic: 'Tökéletes nagymama-diplomácia.', savage: '10/10 nagyi!' }, en: { cute: 'Best grandma in the world!', sarcastic: 'Peak grandma diplomacy.', savage: '10/10 Grandma!' } },
        saint: { hu: { cute: 'Igazi szent szíve van Irénke néninek!', sarcastic: 'Szent Irénke, a konyha őrangyala!', savage: 'Szent káposzta-aura!' }, en: { cute: 'Pure saintly warmth!', sarcastic: 'Saint Irénke of the Kitchen!', savage: 'Saintly cabbage aura!' } },
      },
      unlocksHeroIds: ['hero_12_newlyweds', 'hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Ifjú Pár és Béla bácsi!', sarcastic: 'Feloldva: az Ifjú Pár és a Morgós Nagybácsi!', savage: 'Feloldva: az Ifjú Pár és Béla bácsi!' },
        en: { cute: 'Unlocked: The Newly-Weds and Uncle Béla!', sarcastic: 'Unlocked: Newly-Weds and Grumpy Uncle!', savage: 'Unlocked: Newly-Weds and Grumpy Uncle!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🍲',
      title: { hu: 'Szívhez Szóló: Senki Sem Maradt Éhes', en: 'Heart-Warming: Nobody Left Hungry' },
      summary: {
        hu: { cute: 'Meleg konyha, tele tányérok és vidám család!', sarcastic: 'Minden unoka háromszor szedett — teljes siker!', savage: 'Konyhai győzelem!' },
        en: { cute: 'Warm kitchen, full plates, and smiling family!', sarcastic: 'Every grandkid took thirds — mission accomplished!', savage: 'Culinary triumph!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép ünnep!', sarcastic: 'Szuper!', savage: 'Megvan!' }, en: { cute: 'Lovely holiday!', sarcastic: 'Great!', savage: 'Done!' } },
        balanced: { hu: { cute: 'Meghitt este!', sarcastic: 'Klasszikus nagyi-siker!', savage: 'Profi!' }, en: { cute: 'Cozy night!', sarcastic: 'Classic Grandma win!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Csodás szeretet!', sarcastic: 'Szent nagyi!', savage: 'Arany fakanál!' }, en: { cute: 'Pure love!', sarcastic: 'Saint Grandma!', savage: 'Gold spoon!' } },
      },
      unlocksHeroIds: ['hero_12_newlyweds'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Ifjú Pár!', sarcastic: 'Feloldva: az Ifjú Pár!', savage: 'Feloldva: az Ifjú Pár!' },
        en: { cute: 'Unlocked: The Newly-Weds!', sarcastic: 'Unlocked: The Newly-Weds!', savage: 'Unlocked: The Newly-Weds!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '☎️',
      title: { hu: 'Túlélve: Egy Gyors Telefon Elintézte', en: 'Survived: Handled in One Call' },
      summary: {
        hu: { cute: 'Még rögtönözve is összetartottad a családot!', sarcastic: 'Irénke néni fél kézzel is lehozza decembert!', savage: 'Könnyed nagymama-győzelem!' },
        en: { cute: 'Even improvising, you kept the whole family glowing!', sarcastic: 'Grandma clears December one-handed!', savage: 'Effortless Grandma win!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép munka!', sarcastic: 'Ügyes!', savage: 'Sima!' }, en: { cute: 'Nice work!', sarcastic: 'Slick!', savage: 'Smooth!' } },
        balanced: { hu: { cute: 'Békés ünnep!', sarcastic: 'Stabil!', savage: 'Korrekt!' }, en: { cute: 'Peaceful holiday!', sarcastic: 'Solid!', savage: 'Clean!' } },
        saint: { hu: { cute: 'Sok szeretet!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Lots of love!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: ['hero_12_newlyweds'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Ifjú Pár!', sarcastic: 'Feloldva: az Ifjú Pár!', savage: 'Feloldva: az Ifjú Pár!' },
        en: { cute: 'Unlocked: The Newly-Weds!', sarcastic: 'Unlocked: The Newly-Weds!', savage: 'Unlocked: The Newly-Weds!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: Elfogyott a Savanyú Káposzta', en: 'Disaster: Out of Sauerkraut' },
      summary: {
        hu: { cute: 'Hoppá, elfogyott a káposzta — hát sütöttetek palacsintát, és mindenki imádta!', sarcastic: 'Történelmi válság: nulla káposzta, de a vész-palacsinta megmentette a napot!', savage: 'Káposzta-krízis megoldva palacsintával!' },
        en: { cute: 'Oops, out of sauerkraut — so everyone flipped crepes together and laughed all night!', sarcastic: 'Historic crisis solved by emergency Hungarian palacsinta!', savage: 'Cabbage shortage conquered by pancake improv!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás este!', sarcastic: 'Becsületes mentés!', savage: 'Vad improv!' }, en: { cute: 'Fun night!', sarcastic: 'Solid save!', savage: 'Wild improv!' } },
        balanced: { hu: { cute: 'Finom lett így is!', sarcastic: 'Mindenki jóllakott!', savage: 'Palacsinta-diadal!' }, en: { cute: 'Delicious anyway!', sarcastic: 'Everyone ate well!', savage: 'Crepe triumph!' } },
        saint: { hu: { cute: 'Cupa szív!', sarcastic: 'Szent palacsinta!', savage: 'Karma-mentés!' }, en: { cute: 'All heart!', sarcastic: 'Saintly crepes!', savage: 'Karma save!' } },
      },
      unlocksHeroIds: ['hero_12_newlyweds'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Ifjú Pár!', sarcastic: 'Feloldva: az Ifjú Pár!', savage: 'Feloldva: az Ifjú Pár!' },
        en: { cute: 'Unlocked: The Newly-Weds!', sarcastic: 'Unlocked: The Newly-Weds!', savage: 'Unlocked: The Newly-Weds!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.stress >= 90) return 'disaster';
    if (flags.includes('flag_h7_harmony_won') && flags.includes('flag_h7_restocked')) return 'secret';
    if (flags.includes('flag_h7_harmony_won')) return 'heartwarming';
    return 'survived';
  },
};
