import type { HeroStory } from '../../types/game';

export const HERO_11_STORY: HeroStory = {
  heroId: 'hero_11_led_neighbor',
  introNarrator: {
    hu: {
      cute: 'Szia, László bácsi! A bejgli csodálja a gyönyörű kertedet — segíts megnyerni Alsóbejgli becsületét a fa-versenyben úgy, hogy közben a panelház biztosítéka is biztonságban maradjon!',
      sarcastic: 'Üdv, Wattos Vili! A megátkozott bejgli napszemüveget vett fel a 40 000 LED-ed miatt. Nyerd meg a fa-viszályt Felsőbejgli ellen, mielőtt lecsapod az egész utca áramát!',
      savage: 'Napszemüveg fel, 40 000 lumen izzik! Mutasd meg a sznob Felsőbejgli fának, ki a bajnok — csak kérlek, szerezz tartalék biztosítékot szilveszterre!',
    },
    en: {
      cute: 'Hello, Uncle László! The beigli admires your glowing yard — champion Alsóbejgli in the holiday tree rivalry while keeping the block’s fusebox safe!',
      sarcastic: 'Greetings, Megawatt Mike! Your cursed pastry narrator had to put on sunglasses for your 40,000 LEDs. Beat posh Felsőbejgli without blacking out the district!',
      savage: 'Welding goggles on, 40,000 lumens humming! Crush Felsőbejgli in the tree feud — just grab spare fuses before New Year’s Eve!',
    },
  },
  startingItems: ['warm_led_strand'],
  goals: [
    {
      id: 'goal_h11_rig',
      title: { hu: 'Építsd meg a Biztonságos Bajnok-Fényfüzért', en: 'Build the Safe Champion Light Rig' },
      hint: {
        hu: {
          cute: 'Szerezz tartalék biztosítékot a Panel Lépcsőházból, és kombináld a meleg fényű LED-sorral!',
          sarcastic: 'Panel Lépcsőház (tartalék biztosíték) + meleg eco-LED → kombináld, hogy ne sötétüljön el a ház!',
          savage: 'Húzz be egy tartalék biztosítékot a Lépcsőházból, és kombináld a LED-sorral!',
        },
        en: {
          cute: 'Pick up a spare fuse in the Panel Staircase and combine it with your warm LED strand!',
          sarcastic: 'Panel Staircase (spare fuse) + eco-warm LEDs → combine so you don’t blow the block!',
          savage: 'Grab a spare fuse from the Staircase and combine it with the LEDs!',
        },
      },
      completedWhen: { hasFlags: ['flag_h11_rig_ready'] },
    },
    {
      id: 'goal_h11_switch',
      title: { hu: 'Kapcsold fel a bajnok díszkivilágítást a Családi Házas Utcán', en: 'Switch on the champion display on Family Houses Street' },
      hint: {
        hu: {
          cute: 'Térj vissza a Családi Házas Utcára, és ragyogtasd fel Alsóbejgli büszkeségét!',
          sarcastic: 'Vissza a kertedbe a nagy felkapcsoláshoz!',
          savage: 'Irány vissza a kerti főkapcsolóhoz!',
        },
        en: {
          cute: 'Return to Family Houses Street and light up Alsóbejgli’s pride!',
          sarcastic: 'Head back to your front yard for the grand switch-on!',
          savage: 'Back to the master switch in your yard!',
        },
      },
      completedWhen: { hasFlags: ['flag_h11_finale_done'] },
    },
  ],
  items: {
    warm_led_strand: {
      id: 'warm_led_strand',
      icon: '💡',
      name: { hu: 'Takarékos Meleg LED-Füzér', en: 'Eco-Warm LED Strand' },
      description: {
        hu: { cute: 'Csodás, aranyló karácsonyi fények tizedannyi áramfogyasztással!', sarcastic: 'Nem vakítja el a repülőket, mégis szebb, mint Felsőbejgli egész főtere.', savage: 'Modern LED-technológia: maximális csillogás, minimális biztosíték-füst!' },
        en: { cute: 'Golden cozy fairy lights using one-tenth the electricity!', sarcastic: 'Won’t blind commercial airliners yet still outshines posh Felsőbejgli.', savage: 'Next-gen warm LEDs: maximum glory, minimal breaker meltdown!' },
      },
      lookText: {
        hu: { cute: 'Kombináld egy tartalék biztosítékkal!', sarcastic: 'Kombináld a lépcsőházi biztosítékkal!', savage: 'Kombináld a biztosítékkal!' },
        en: { cute: 'Combine with a spare fuse!', sarcastic: 'Combine with the staircase fuse!', savage: 'Combine with the fuse now!' },
      },
    },
    spare_fuse: {
      id: 'spare_fuse',
      icon: '⚡',
      name: { hu: '1979-es Tartalék Biztosíték', en: '1979 Spare Breaker Fuse' },
      description: {
        hu: { cute: 'Megbízható tartalék biztosíték a lépcsőházi szekrényből.', sarcastic: 'Felső felirat: „Szilveszterkor különösen vigyázni vele!”', savage: 'Az utolsó mentsvár a szilveszteri nagy áramszünet előtt!' },
        en: { cute: 'A trusty spare fuse from the block’s utility cabinet.', sarcastic: 'Labeled: "Extra fragile on New Year’s Eve!"', savage: 'Last line of defense for the 1979 panel-block power grid!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a meleg LED-füzérrel!', sarcastic: 'Kombináld a LED-sorral a Bajnok-kivilágításért!', savage: 'Kombináld a LED-sorral!' },
        en: { cute: 'Combine with the warm LED strand!', sarcastic: 'Combine with the LEDs for the Champion Rig!', savage: 'Combine with the LEDs now!' },
      },
    },
    champion_light_rig: {
      id: 'champion_light_rig',
      icon: '🌟',
      name: { hu: 'Alsóbejgli Bajnok Fényrendszere', en: 'Alsóbejgli Champion Light Rig' },
      description: {
        hu: { cute: 'Biztonságos, csillogó arany fények, amiket az egész város csodál!', sarcastic: 'Szebb, okosabb és biztosítékbarát — Felsőbejgli elmehet aludni!', savage: 'Verhetetlen alsóbejgli mérnöki diadal!' },
        en: { cute: 'Safe, radiant golden lights admired across both towns!', sarcastic: 'Brighter, smarter, breaker-safe — Felsőbejgli is officially cooked!', savage: 'Unbeatable Alsóbejgli engineering triumph!' },
      },
      lookText: {
        hu: { cute: 'Szereld fel a kerti kapcsolóra a Családi Házas Utcán!', sarcastic: 'Használd a kerti főkapcsolón!', savage: 'Kapcsold rá a kertedben!' },
        en: { cute: 'Mount on your yard switch on Family Houses Street!', sarcastic: 'Use on your yard power switch!', savage: 'Hook it up on Family Houses Street!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'warm_led_strand',
      itemB: 'spare_fuse',
      resultItemId: 'champion_light_rig',
      consumeInputs: true,
      message: {
        hu: { cute: 'Összeszerelted a biztonságos, aranyfényű Bajnok Fényrendszert!', sarcastic: 'Bajnok Fényrendszer kész — egyetlen szomszéd hűtője sem fog leolvadni!', savage: 'Bumm! Csúcsfényerő biztosíték-barát kivitelben!' },
        en: { cute: 'You assembled the safe, golden Champion Light Rig!', sarcastic: 'Champion Rig built — zero neighborhood fridges harmed!', savage: 'Boom! Peak holiday glow, breaker-approved!' },
      },
      effects: {
        setFlags: ['flag_h11_rig_ready'],
        meterDelta: { spirit: 14, stress: -8 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h11_fuse_cabinet',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Lépcsőházi Biztosítékszekrény', en: 'Staircase Fuse Cabinet' },
      bounds: { x: 0.16, y: 0.44, w: 0.24, h: 0.28 },
      visualType: 'item',
      icon: '⚡',
      visibleWhen: { missingFlags: ['flag_h11_got_fuse'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'A régi szekrényben találsz egy tartalék biztosítékot — és látod, mennyire meg van terhelve szilveszterre!', sarcastic: 'Halkan zümmög az 1979-es biztosítéktábla — szilveszter éjjel biztosan történik itt valami!', savage: 'Ez a tábla 45 éve hősiesen tartja a frontot — vegyél egy tartalék biztosítékot!' },
        en: { cute: 'A spare fuse sits inside — and you notice the block grid runs near peak on NYE!', sarcastic: 'The 1979 breaker hums softly — classic NYE blackout foreshadowing!', savage: 'This heroic 1979 fusebox is running hot — snag a spare fuse!' },
      },
      interactText: {
        hu: { cute: 'Elvetted a tartalék biztosítékot és figyelmeztető cetlit tettél szilveszterre! Új nyom a táblán!', sarcastic: 'Biztosíték megvan + szilveszteri áram-figyelmeztetés a parafatáblán! Kombináld a LED-sorral!', savage: 'Tartalék biztosíték bezsákolva — kombináld a LED-sorral!' },
        en: { cute: 'Took the spare fuse and left a helpful NYE note! New clue pinned!', sarcastic: 'Spare fuse acquired + NYE grid warning pinned! Combine with your LED strand!', savage: 'Fuse grabbed — combine with the LEDs!' },
      },
      interactEffects: {
        addItems: ['spare_fuse'],
        setFlags: ['flag_h11_got_fuse'],
        discoverClues: ['clue_ny_eve_grid_warning'],
        meterDelta: { spirit: 8, karma: 8 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h11_felso_feud',
      locationId: 'fb_christmas_market',
      label: { hu: 'Felsőbejgli Főtér (Fa-Szemle)', en: 'Felsőbejgli Square (Tree Inspection)' },
      bounds: { x: 0.36, y: 0.22, w: 0.28, h: 0.48 },
      visualType: 'tree',
      icon: '🌲',
      visibleWhen: { missingFlags: ['flag_h11_inspected_rival'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Felsőbejgli fája szép — de Alsóbejgli közösségi melegsége még szebb!', sarcastic: 'Kiszúrtad a 60 centis faládát! De ahelyett, hogy balhéznál, meghívhatod őket egy közös szilveszterre!', savage: 'Lebuktak a 60 centis emelvénnyel — de te stílusosan, szép fényekkel győzöl!' },
        en: { cute: 'Felsőbejgli’s tree is pretty — yet Alsóbejgli’s community warmth shines brighter!', sarcastic: 'Spotted the 60 cm booster crate! Time to win with class instead of wattage warfare!', savage: 'Caught their crate trick — beat ’em with heart and warm gold LEDs!' },
      },
      interactText: {
        hu: { cute: 'Mosolyogva integettél Felsőbejgli díszítőinek, és meghívtad őket Alsóbejglire forralt teára!', sarcastic: 'Sportszerű győzelem: nem buktattad le a ládát hangosan, csak átadtál egy meghívót a közös ünnepre!', savage: 'Stílusos alsóbejgli fölény — megmutattad, mi az igazi ünnepi szellem!' },
        en: { cute: 'You waved warmly at Felsőbejgli’s decorators and invited them over for hot spiced tea!', sarcastic: 'Classy victory: skipped the scandal and invited the rival town to celebrate together!', savage: 'Pure Alsóbejgli class — won the feud with kindness!' },
      },
      interactEffects: {
        setFlags: ['flag_h11_inspected_rival'],
        meterDelta: { harmony: 14, spirit: 12, karma: 16 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h11_yard_switch',
      locationId: 'ab_family_houses',
      label: { hu: 'Kerti Díszkivilágítás Főkapcsoló', en: 'Yard Display Master Switch' },
      bounds: { x: 0.56, y: 0.42, w: 0.28, h: 0.34 },
      visualType: 'sign',
      icon: '💡',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'A nagy ünnepi kapcsoló — az egész utca kíváncsian várja a fényeket!', sarcastic: 'A piros főkapcsoló: vagy arany karácsonyi csoda, vagy teljes utca-sötétség!', savage: 'A 40 000 lumenes főkapcsoló — okosan szereld be a Bajnok-rendszert!' },
        en: { cute: 'The big festive switch — the whole street waits eagerly for the glow!', sarcastic: 'The big red breaker: either cozy winter magic or instant neighborhood blackout!', savage: 'Master switch for 40,000 lumens — install the Champion Rig first!' },
      },
      talkDialogueId: 'dlg_h11_switch',
      itemUses: [
        {
          itemId: 'champion_light_rig',
          condition: { missingFlags: ['flag_h11_installed_rig'] },
          message: {
            hu: { cute: 'Beszerelted a Bajnok Fényrendszert — minden vezeték tökéletesen és biztonságosan áll!', sarcastic: 'Mérnöki tökély: maximális szépség, nulla biztosíték-lecsapás!', savage: 'Rendszer élesítve — jöhet a visszaszámlálás!' },
            en: { cute: 'Champion Light Rig installed — every wire neat and safe!', sarcastic: 'Engineering perfection: peak beauty, zero blown breakers!', savage: 'Rig armed — begin the countdown!' },
          },
          effects: {
            removeItems: ['champion_light_rig'],
            setFlags: ['flag_h11_installed_rig'],
            meterDelta: { spirit: 16, harmony: 12 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h11_switch: {
      id: 'dlg_h11_switch',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'neighbors',
          portrait: '💡',
          text: {
            hu: { cute: 'László bácsi! Készen áll Alsóbejgli karácsonyi fényjátéka? Visszaszámolunk!', sarcastic: 'Három... kettő... egy... ugye nem vered le a biztosítékot a Reszkessetek, betörők! közben?!', savage: 'Az egész utca kint áll a hóban — felkapcsoljuk a fényeket?' },
            en: { cute: 'Uncle László! Ready for Alsóbejgli’s holiday lights? Counting down!', sarcastic: 'Three... two... one... promise you won’t kill the TV during Home Alone?!', savage: 'Whole street is watching in the snow — flip the master switch?' },
          },
          choices: [
            {
              id: 'flip_champion_lights',
              condition: { hasFlags: ['flag_h11_installed_rig'] },
              text: {
                hu: { cute: 'Három, kettő, egy — ragyogjon Alsóbejgli!', sarcastic: 'Kapcsolás! Meleg arany fények, nulla áramszünet — csodáljátok!', savage: 'BUMM! Tökéletes fényjáték, és még a hűtők is mennek!' },
                en: { cute: 'Three, two, one — shine bright, Alsóbejgli!', sarcastic: 'Switch ON! Warm golden magic, zero tripped breakers — behold!', savage: 'BOOM! Flawless light show and every TV stays alive!' },
              },
              response: {
                hu: { cute: 'Meleg, lélegzetelállító arany fény borítja be az utcát — az egész környék tapsol!', sarcastic: 'Még a felsőbejgli villamosvezető is megállt tapsolni!', savage: 'Történelmi alsóbejgli győzelem!' },
                en: { cute: 'Breathtaking warm gold illuminates the snowy street — the whole block cheers!', sarcastic: 'Even the yellow tram driver stopped to applaud!', savage: 'Historic Alsóbejgli victory!' },
              },
              effects: {
                setFlags: ['flag_h11_champion_win', 'flag_h11_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'flip_raw_40k',
              condition: { missingFlags: ['flag_h11_installed_rig'] },
              text: {
                hu: { cute: 'Kapcsoljuk fel a régi 40 000 LED-et, biztosan bírja!', sarcastic: 'Kinek kell tartalék biztosíték? TELJES GŐZ!', savage: 'MAXIMÁLIS WATT! HADD LÁSSÁK A HOLDRÓL!' },
                en: { cute: 'Let’s flip the old 40,000 LEDs, it’ll probably hold!', sarcastic: 'Who needs spare fuses? FULL POWER!', savage: 'MAXIMUM WATTAGE! LIGHT UP THE MOON!' },
              },
              response: {
                hu: { cute: 'Puff! Egy másodpercig ragyogott, aztán lement a biztosíték — de mindenki nevetve hozott gyertyát!', sarcastic: 'BZAP! Három másodperc napfény, majd teljes sötétség — legalább látszanak a csillagok!', savage: 'KATT! Elment az áram, de a szomszédok röhögve hoztak forró teát a sötétbe!' },
                en: { cute: 'Pop! One blazing second, then darkness — so neighbors laughed and brought out candles!', sarcastic: 'BZAP! Three seconds of noon daylight, then instant stargazing!', savage: 'CLICK! Total blackout — and everyone laughed bringing hot tea into the snow!' },
              },
              effects: {
                setFlags: ['flag_h11_blackout', 'flag_h11_finale_done', 'flag_finale_triggered'],
                meterDelta: { stress: 18, harmony: -10 },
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
      badgeIcon: '💡',
      title: { hu: 'Titkos Befejezés: A Két Város Közös Fénye', en: 'Secret Ending: One Warm Glow for Both Towns' },
      summary: {
        hu: { cute: 'Biztonságos, aranyfényű díszkivilágításod elvarázsolta Alsóbejglit, és még Felsőbejgli lakói is átjöttek veletek ünnepelni!', sarcastic: 'Megnyerted a nagy fa-viszályt, megkímélted az 1979-es biztosítéktáblát, és kibékítetted a két várost!', savage: 'Wattos Vili csúcsformában: maximális ragyogás, nulla áramszünet, örök alsóbejgli dicsőség!' },
        en: { cute: 'Your safe golden display enchanted Alsóbejgli, and even Felsőbejgli neighbors rode the tram over to celebrate together!', sarcastic: 'Won the town rivalry with grace, spared the 1979 fusebox, and united both districts!', savage: 'Peak Megawatt Mike: blindingly wholesome glow, zero blown fuses, eternal Alsóbejgli glory!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Büszke bajnok!', sarcastic: 'Okos villanyszerelő!', savage: 'Feszültség-mester!' }, en: { cute: 'Proud champion!', sarcastic: 'Clever electrician!', savage: 'Voltage master!' } },
        balanced: { hu: { cute: 'Ragyogó karácsony!', sarcastic: 'Tökéletes fények!', savage: '10/10 lumen!' }, en: { cute: 'Radiant Christmas!', sarcastic: 'Perfect lights!', savage: '10/10 lumens!' } },
        saint: { hu: { cute: 'Meleg fényt vittél mindenhová!', sarcastic: 'Szent László bácsi!', savage: 'Arany biztosíték!' }, en: { cute: 'Brought warm light to all!', sarcastic: 'Saint Megawatt!', savage: 'Golden fuse!' } },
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
      badgeIcon: '🌟',
      title: { hu: 'Szívhez Szóló: Alsóbejgli Bajnoka', en: 'Heart-Warming: Champion of Alsóbejgli' },
      summary: {
        hu: { cute: 'Csodás fények és tapsoló szomszédok a hóesésben!', sarcastic: 'Felsőbejgli elismerően bólintott — tiszta győzelem!', savage: 'Tökéletes alsóbejgli fényjáték!' },
        en: { cute: 'Lovely lights and cheering neighbors in the snowfall!', sarcastic: 'Even Felsőbejgli nodded in respect — clean win!', savage: 'Flawless Alsóbejgli glow!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép!', sarcastic: 'Jó!', savage: 'Menő!' }, en: { cute: 'Nice!', sarcastic: 'Good!', savage: 'Cool!' } },
        balanced: { hu: { cute: 'Meghitt!', sarcastic: 'Szuper!', savage: 'Profi!' }, en: { cute: 'Cozy!', sarcastic: 'Great!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Ragyogó!', sarcastic: 'Szent!', savage: 'Arany!' }, en: { cute: 'Radiant!', sarcastic: 'Saint!', savage: 'Gold!' } },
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
      badgeIcon: '⚡',
      title: { hu: 'Túlélve: Tartja Magát a Biztosíték', en: 'Survived: The Breaker Holds' },
      summary: {
        hu: { cute: 'Szép fények világítják az utcát!', sarcastic: 'A biztosíték még kitart karácsonyra!', savage: 'Áram van, fények égnek!' },
        en: { cute: 'Warm lights glow down the street!', sarcastic: 'Breaker held out through Christmas!', savage: 'Power on, lights shining!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Rendben!', sarcastic: 'Megvolt!', savage: 'Kész!' }, en: { cute: 'Fine!', sarcastic: 'Done!', savage: 'Set!' } },
        balanced: { hu: { cute: 'Szép!', sarcastic: 'Stabil!', savage: 'Oké!' }, en: { cute: 'Nice!', sarcastic: 'Solid!', savage: 'Good!' } },
        saint: { hu: { cute: 'Kedves!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Sweet!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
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
      title: { hu: 'Katasztrófa: Próbariadó a Biztosítékon', en: 'Disaster: Neighborhood Blackout Rehearsal' },
      summary: {
        hu: { cute: 'Egy pillanatra elment az áram, de a szomszédok gyertyával és nevetéssel gyűltek össze!', sarcastic: 'Lecsapott a főbiztosíték — főpróba szilveszterre! De gyönyörű volt a csillagos ég!', savage: '40 000 LED-es biztosíték-robbanás — legendás utca-buli gyertyafénynél!' },
        en: { cute: 'Lights flickered out for a bit, bringing neighbors together with candles and laughter!', sarcastic: 'Blew the main breaker — dress rehearsal for NYE! Gorgeous starry sky though!', savage: '40,000-LED breaker blowout turned into an impromptu candlelit block party!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás este!', sarcastic: 'Tanulságos!', savage: 'Káosz!' }, en: { cute: 'Fun night!', sarcastic: 'Lesson learned!', savage: 'Chaos!' } },
        balanced: { hu: { cute: 'Jó hangulat!', sarcastic: 'Vicces emlék!', savage: 'Legendás!' }, en: { cute: 'Great vibes!', sarcastic: 'Funny memory!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Meleg gyertyafény!', sarcastic: 'Karma-gyertya!', savage: 'Szent fény!' }, en: { cute: 'Warm candlelight!', sarcastic: 'Karma candles!', savage: 'Saint light!' } },
      },
      unlocksHeroIds: ['hero_12_newlyweds'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Ifjú Pár!', sarcastic: 'Feloldva: az Ifjú Pár!', savage: 'Feloldva: az Ifjú Pár!' },
        en: { cute: 'Unlocked: The Newly-Weds!', sarcastic: 'Unlocked: The Newly-Weds!', savage: 'Unlocked: The Newly-Weds!' },
      },
    },
  },
  resolveEnding({ flags }) {
    if (flags.includes('flag_h11_blackout')) return 'disaster';
    if (flags.includes('flag_h11_champion_win') && flags.includes('flag_h11_inspected_rival')) return 'secret';
    if (flags.includes('flag_h11_champion_win')) return 'heartwarming';
    return 'survived';
  },
};
