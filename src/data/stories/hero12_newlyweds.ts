import type { HeroStory } from '../../types/game';

export const HERO_12_STORY: HeroStory = {
  heroId: 'hero_12_newlyweds',
  introNarrator: {
    hu: {
      cute: 'Sok boldogságot, Anna és Máté! A bejgli segít az első közös karácsonyotokon: látogassátok meg mindkét szerető családot, és hívjátok össze őket együtt szilveszterre!',
      sarcastic: 'Üdv a két család közti diplomáciai aknamezőn, ifjú pár! A megátkozott bejgli drukkol: két halászlé-tábor, egyetlen naptár, nulla sértődés a cél!',
      savage: 'Első házas karácsony: két anyós, két teljesen eltérő halászlé-vallás, egy villamosbérlet! A bejgli segít összehozni a két családot polgárháború nélkül!',
    },
    en: {
      cute: 'Congrats, Anna & Máté! The beigli is here for your first married Christmas: visit both loving families and bring everyone together for New Year’s Eve!',
      sarcastic: 'Welcome to holiday diplomacy hard mode, newly-weds! Your cursed pastry narrator cheers you on: two families, two opposing fish-soup doctrines, zero hurt feelings!',
      savage: 'First married Christmas: two mothers-in-law, two competing soup recipes, one tight schedule! Unite both clans without sparking a culinary war!',
    },
  },
  startingItems: ['matching_scarves'],
  goals: [
    {
      id: 'goal_h12_toast',
      title: { hu: 'Állítsátok össze a Két Család Béke-csomagját', en: 'Assemble the Two-Family Unity Package' },
      hint: {
        hu: {
          cute: 'Szerezzetek halászlé-tésztát a Panel Lépcsőházban és házi fűszert a Nagyszülők Házában, majd kombináljátok őket!',
          sarcastic: 'Panel Lépcsőház (bajai tészta) + Nagyszülők Háza (szegedi passzírozó) → kombináljátok a táskátokban!',
          savage: 'Egyesítsétek a bajai és a szegedi tábort a táskátokban!',
        },
        en: {
          cute: 'Collect Baja soup noodles at the Panel Staircase and Szeged paprika at the Village House, then combine them!',
          sarcastic: 'Panel Staircase (Baja noodles) + Village House (Szeged spice) → combine for two-family peace!',
          savage: 'Fuse Baja and Szeged soup traditions in your bag!',
        },
      },
      completedWhen: { hasFlags: ['flag_h12_unity_ready'] },
    },
    {
      id: 'goal_h12_nye',
      title: { hu: 'Hívjátok össze a két családot a Falusi Főutcán', en: 'Unite both families on the Village Street' },
      hint: {
        hu: {
          cute: 'Menjetek a Falusi Főutcára szilveszteri csillagszóróval és nagy közös öleléssel!',
          sarcastic: 'Irány a Falusi Főutca a nagy kétcsaládos szilveszteri békecsúcsra!',
          savage: 'Találkozó a Falusi Főutcán: egyesítsétek a két családot!',
        },
        en: {
          cute: 'Head to the Village Street for sparklers and a joyful joint celebration!',
          sarcastic: 'Travel to the Village Street for the grand two-family New Year’s summit!',
          savage: 'Meet on the Village Street and merge both holiday clans!',
        },
      },
      completedWhen: { hasFlags: ['flag_h12_finale_done'] },
    },
  ],
  items: {
    matching_scarves: {
      id: 'matching_scarves',
      icon: '💍',
      name: { hu: 'Összeillő Téli Sálak', en: 'Matching Winter Scarves' },
      description: {
        hu: { cute: 'Meleg, egyforma sálak — együtt minden utazás szebb!', sarcastic: 'Cuki ifjú házas sálak, amiktől minden rokon elérzékenyül.', savage: 'Taktikai cukiság-pajzs két család között!' },
        en: { cute: 'Cozy matching scarves — every holiday journey is sweeter together!', sarcastic: 'Adorable newly-wed scarves engineered to melt strict in-laws.', savage: 'Weaponized couple cuteness!' },
      },
      lookText: {
        hu: { cute: 'Milyen meleg és puha!', sarcastic: 'Egy csapat vagytok!', savage: 'Összhang 100%!' },
        en: { cute: 'So soft and warm!', sarcastic: 'Teamwork makes the dream work!', savage: 'Couple synergy 100%!' },
      },
    },
    baja_noodles: {
      id: 'baja_noodles',
      icon: '🍜',
      name: { hu: 'Házi Gyufatészta (A-Család)', en: 'Homemade Matchstick Noodles (Family A)' },
      description: {
        hu: { cute: 'Anna családjának büszkesége a karácsonyi halászléhez!', sarcastic: 'A bajai iskola szent ereklyéje — tészta nélkül nem halászlé!', savage: 'A-család gasztro-zászlója: házi gyufatészta!' },
        en: { cute: 'Anna’s family pride for traditional Baja-style Hungarian fish soup!', sarcastic: 'Sacred Baja doctrine: Hungarian fish soup MUST have matchstick noodles!', savage: 'Family A’s culinary banner: homemade soup noodles!' },
      },
      lookText: {
        hu: { cute: 'Kombináld Máté családjának paprikájával!', sarcastic: 'Kombináld a szegedi fűszerrel a táskában!', savage: 'Kombináld a szegedi paprikával!' },
        en: { cute: 'Combine with Máté’s family paprika!', sarcastic: 'Combine with Szeged paprika in inventory!', savage: 'Merge with the Szeged spice!' },
      },
    },
    szeged_spice: {
      id: 'szeged_spice',
      icon: '🌶️',
      name: { hu: 'Passzírozott Fűszer-Alap (B-Család)', en: 'Sieved Paprika Base (Family B)' },
      description: {
        hu: { cute: 'Máté nagyszüleinek illatos, gazdag fűszer-alapja!', sarcastic: 'A szegedi iskola kincse — sűrű, bársonyos, szigorúan tészta nélkül (eddig)!', savage: 'B-család szent ereklyéje: bársonyos szegedi alap!' },
        en: { cute: 'Máté’s grandparents’ rich, velvety Szeged-style soup base!', sarcastic: 'Sacred Szeged doctrine: silky sieved soup, zero noodles (until now)!', savage: 'Family B’s prized Szeged paprika base!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a házi gyufatésztával!', sarcastic: 'Kombináld a gyufatésztával a nagy békekötéshez!', savage: 'Kombináld a tésztával!' },
        en: { cute: 'Combine with the matchstick noodles!', sarcastic: 'Combine with the noodles for historic unity!', savage: 'Combine with the noodles now!' },
      },
    },
    two_family_feast: {
      id: 'two_family_feast',
      icon: '🥂',
      name: { hu: 'Két Család Közös Ünnepi Csodája', en: 'Two-Family Unity Feast Kit' },
      description: {
        hu: { cute: 'Közös szilveszteri lencse, mindkét halászlé-hagyomány tisztelettel és sok szeretet!', sarcastic: 'Diplomáciai Nobel-díj: külön tálban a tészta, mindenki boldog!', savage: 'A bajai és a szegedi tábor történelmi kézfogása!' },
        en: { cute: 'Shared NYE lentils honoring both family soup traditions with love!', sarcastic: 'Nobel Peace Prize worthy: noodles served on the side, both in-laws thrilled!', savage: 'Historic truce uniting Baja and Szeged camps forever!' },
      },
      lookText: {
        hu: { cute: 'Vigyetek örömöt a Falusi Főutcára!', sarcastic: 'Használjátok a két családnál a Falusi Főutcán!', savage: 'Tálaljátok a Falusi Főutcán!' },
        en: { cute: 'Bring this to both families on the Village Street!', sarcastic: 'Use on the gathered families on the Village Street!', savage: 'Serve on the Village Street!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'baja_noodles',
      itemB: 'szeged_spice',
      resultItemId: 'two_family_feast',
      consumeInputs: true,
      message: {
        hu: { cute: 'Összeállt a Két Család Közös Ünnepi Csodája — mindenki hagyománya helyet kapott!', sarcastic: 'Zseniális kompromisszum: külön tálka tészta, közös fazék, nulla vita!', savage: 'Bumm! Megoldottátok az ezeréves magyar halászlé-kérdést!' },
        en: { cute: 'You created the Two-Family Unity Feast honoring both traditions!', sarcastic: 'Genius diplomacy: shared pot, noodles on the side, zero arguments!', savage: 'Boom! Solved Hungary’s eternal fish-soup civil war in one move!' },
      },
      effects: {
        setFlags: ['flag_h12_unity_ready'],
        discoverClues: ['clue_nye_invitation'],
        meterDelta: { harmony: 16, spirit: 14, stress: -10 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h12_family_a',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Anna Családja (Gyufatészta)', en: 'Anna’s Family (Soup Noodles)' },
      bounds: { x: 0.44, y: 0.42, w: 0.26, h: 0.34 },
      visualType: 'npc',
      icon: '🍜',
      visibleWhen: { missingFlags: ['flag_h12_visited_a'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Anna szülei szeretettel várnak házi gyufatésztával és nagy öleléssel!', sarcastic: 'Első megálló: 45 perc vendégség, egy csomag házi tészta és „Ugye nálunk lesztek jövőre 24-én?”', savage: 'A-család bázis: begyűjtjük az ölelést és a házi gyufatésztát!' },
        en: { cute: 'Anna’s parents greet you with hugs and homemade soup noodles!', sarcastic: 'Stop 1: 45-minute speed visit, homemade noodles, and "You’re spending next Dec 24 here, right?"', savage: 'Family A checkpoint: collect hugs and matchstick noodles!' },
      },
      interactText: {
        hu: { cute: 'Kaptatok egy csomag házi gyufatésztát és szeretettel meghívtátok őket közös szilveszterre!', sarcastic: 'Tészta megvan, első család boldog! Most irány a Nagyszülők Háza!', savage: 'A-család pipa! Irány vidékre B-családhoz!' },
        en: { cute: 'You received homemade noodles and warmly invited them to join everyone for NYE!', sarcastic: 'Noodles secured, Family A beaming! Next stop: the Village House!', savage: 'Family A cleared! Sprint to the Countryside!' },
      },
      interactEffects: {
        addItems: ['baja_noodles'],
        setFlags: ['flag_h12_visited_a'],
        meterDelta: { harmony: 10, spirit: 8, karma: 8 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h12_family_b',
      locationId: 'cs_village_house',
      label: { hu: 'Máté Családja (Fűszer-Alap)', en: 'Máté’s Family (Paprika Base)' },
      bounds: { x: 0.64, y: 0.44, w: 0.26, h: 0.34 },
      visualType: 'npc',
      icon: '🌶️',
      visibleWhen: { missingFlags: ['flag_h12_visited_b'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Máté szülei és nagyszülei friss fűszer-alappal és meleg konyhával fogadnak!', sarcastic: 'Második megálló: két tál töltött káposzta és „Persze, hogy a mi receptünk az igazi!”', savage: 'B-család bázis: szerezd meg a szegedi alapot, aztán kombináld a tésztával!' },
        en: { cute: 'Máté’s family welcomes you with rich paprika soup base and cozy smiles!', sarcastic: 'Stop 2: two bowls of stuffed cabbage and "Obviously our soup recipe is the real one!"', savage: 'Family B checkpoint: snag the Szeged base and combine it with the noodles!' },
      },
      interactText: {
        hu: { cute: 'Kaptatok a legendás fűszer-alapból, és őket is meghívtátok a nagy közös szilveszterre! Kombináljátok a tésztával!', sarcastic: 'Fűszer-alap megvan! Kombináljátok a gyufatésztával a táskában!', savage: 'B-család pipa — kombináljátok a tésztával!' },
        en: { cute: 'Received the legendary spice base and invited them to the joint NYE party! Combine with the noodles!', sarcastic: 'Spice base secured! Combine with the noodles in inventory!', savage: 'Family B cleared — merge with the noodles!' },
      },
      interactEffects: {
        addItems: ['szeged_spice'],
        setFlags: ['flag_h12_visited_b'],
        meterDelta: { harmony: 10, spirit: 8, karma: 8 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h12_nye_street',
      locationId: 'cs_village_street',
      label: { hu: 'Két Család Szilveszteri Találkozója', en: 'Two-Family NYE Gathering' },
      bounds: { x: 0.34, y: 0.42, w: 0.32, h: 0.36 },
      visualType: 'npc',
      icon: '🎆',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'Mindkét család kint áll a csillagos téli utcán csillagszórókkal és meleg mosollyal!', sarcastic: 'Két család, két papírtrombita, egyetlen békecsúcs a hóesésben!', savage: 'A nagy egyesítés helyszíne — szóljon a trombita!' },
        en: { cute: 'Both families gather under starry snow holding sparklers and warm mugs!', sarcastic: 'Two families, noisy paper trumpets, one historic holiday summit!', savage: 'Grand unification venue — cue the paper horns!' },
      },
      talkDialogueId: 'dlg_h12_nye',
      itemUses: [
        {
          itemId: 'two_family_feast',
          condition: { missingFlags: ['flag_h12_united'] },
          message: {
            hu: { cute: 'Mindkét anyós megkóstolta a másik receptjét, és nevetve megölelték egymást — csoda a hóesésben!', sarcastic: 'Történelmi pillanat: a bajai és a szegedi tábor együtt koccintott pezsgővel!', savage: 'Két család egyetlen nagy családdá olvadt — békedíjat nektek!' },
            en: { cute: 'Both moms tasted each other’s recipes and hugged laughing — magic in the snow!', sarcastic: 'Historic moment: Baja and Szeged soup fans clinked champagne glasses!', savage: 'Two families fused into one unstoppable clan — give these newly-weds a medal!' },
          },
          effects: {
            removeItems: ['two_family_feast'],
            setFlags: ['flag_h12_united'],
            meterDelta: { harmony: 20, spirit: 18 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h12_nye: {
      id: 'dlg_h12_nye',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'both_families',
          portrait: '🎆',
          text: {
            hu: { cute: 'Anna, Máté! Milyen csodás ötlet volt összehozni mindkét családot!', sarcastic: 'Na, ifjú pár — megkötjük a kétcsaládos karácsonyi békeszerződést?', savage: 'Mindenki itt van a csillagszórókkal — emeljük a poharakat?' },
            en: { cute: 'Anna, Máté! What a wonderful idea bringing both families together!', sarcastic: 'Alright newly-weds — ready to ratify the Two-Family Holiday Peace Treaty?', savage: 'Both clans assembled with sparklers — raise the glasses?' },
          },
          choices: [
            {
              id: 'toast_unity',
              condition: { hasFlags: ['flag_h12_united'] },
              text: {
                hu: { cute: 'Egészségünkre — mostantól egyetlen nagy, boldog család vagyunk!', sarcastic: 'Külön tálban a tészta, együtt a szív — Boldog Új Évet mindenkinek!', savage: 'Vége a kétfelé rohanásnak: jövőre már együtt ünneplünk!' },
                en: { cute: 'Cheers — from tonight on, we’re one big joyful family!', sarcastic: 'Noodles on the side, hearts united — Happy New Year!', savage: 'No more splitting Dec 24 in half — united family forever!' },
              },
              response: {
                hu: { cute: 'Csillagszórók szikráznak, a két család nevetve koccint — tökéletes első év!', sarcastic: 'Még az utolsó szkeptikus nagybácsi is tapsolt!', savage: 'Diplomáciai 100/100!' },
                en: { cute: 'Sparklers glow as both families toast together — unforgettable first year!', sarcastic: 'Even the toughest uncle cheered!', savage: 'Diplomacy score 100/100!' },
              },
              effects: {
                setFlags: ['flag_h12_perfect_unity', 'flag_h12_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'quick_toast',
              condition: { missingFlags: ['flag_h12_united'] },
              text: {
                hu: { cute: 'Boldog új évet mindenkinek — jövőre is megoldjuk!', sarcastic: 'Kicsit rohanós volt kétfelé, de túléltük!', savage: 'Éjfél van, igyunk és felejtsük el a rohanást!' },
                en: { cute: 'Happy New Year everyone — we’ll keep balancing with love!', sarcastic: 'Hectic splitting two houses, still survived!', savage: 'It’s midnight, toast and breathe!' },
              },
              response: {
                hu: { cute: 'Sok boldogságot az ifjú párnak!', sarcastic: 'Legalább senki nem sértődött meg!', savage: 'Koccintás pipa!' },
                en: { cute: 'Cheers to the newly-weds!', sarcastic: 'Zero offended in-laws — count it!', savage: 'Toast complete!' },
              },
              effects: {
                setFlags: ['flag_h12_quick_toast', 'flag_h12_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '💍',
      title: { hu: 'Titkos Befejezés: Egy Nagy Család a Hóesésben', en: 'Secret Ending: One Big Family in the Snow' },
      summary: {
        hu: { cute: 'Mindkét család hagyományát tisztelettel ötvöztétek, és közösen ünnepeltetek a csillagos éjszakában!', sarcastic: 'Megszüntettétek a kétfelé rohanást ÉS kibékítettétek a bajai és szegedi halászlétábort — történelmi tett!', savage: 'Házassági diplomácia max szinten! Két család, egyetlen boldog szilveszter!' },
        en: { cute: 'You honored both families’ traditions and celebrated together beneath starry winter skies!', sarcastic: 'Ended holiday splitting AND brokered Baja–Szeged fish-soup peace — historic feat!', savage: 'Marriage diplomacy maxed out! Two clans, one joyful New Year’s Eve!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Ügyes páros!', sarcastic: 'Profi csapat!', savage: 'Kiváló taktika!' }, en: { cute: 'Clever duo!', sarcastic: 'Pro team!', savage: 'Smart tactics!' } },
        balanced: { hu: { cute: 'Sok boldogságot!', sarcastic: 'Tökéletes összhang!', savage: '10/10 pár!' }, en: { cute: 'Endless joy!', sarcastic: 'Perfect harmony!', savage: '10/10 couple!' } },
        saint: { hu: { cute: 'Igazi béketeremtők!', sarcastic: 'Szent ifjú pár!', savage: 'Arany gyűrű!' }, en: { cute: 'True peacemakers!', sarcastic: 'Saintly couple!', savage: 'Golden rings!' } },
      },
      unlocksHeroIds: ['hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Béla bácsi, a Morgós Nagybácsi!', sarcastic: 'Feloldva: Béla bácsi — végre kiderül a teljes titka!', savage: 'Feloldva: Béla bácsi!' },
        en: { cute: 'Unlocked: Uncle Béla, the Grumpy Uncle!', sarcastic: 'Unlocked: Grumpy Uncle — time to reveal his full secret!', savage: 'Unlocked: The Grumpy Uncle!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🥂',
      title: { hu: 'Szívhez Szóló: Két Család, Egy Szív', en: 'Heart-Warming: Two Families, One Heart' },
      summary: {
        hu: { cute: 'Meghitt, vidám első közös karácsony!', sarcastic: 'Minden rokon elégedett — szép munka!', savage: 'Sikerült a kétcsaládos zsonglőrködés!' },
        en: { cute: 'A warm, joyful first married Christmas!', sarcastic: 'Every relative thrilled — great job!', savage: 'Nailed the two-family juggle!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép!', sarcastic: 'Ügyes!', savage: 'Sima!' }, en: { cute: 'Nice!', sarcastic: 'Slick!', savage: 'Smooth!' } },
        balanced: { hu: { cute: 'Boldog ünnep!', sarcastic: 'Szuper!', savage: 'Profi!' }, en: { cute: 'Happy holiday!', sarcastic: 'Great!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Csupa szeretet!', sarcastic: 'Szent karma!', savage: 'Arany!' }, en: { cute: 'Full of love!', sarcastic: 'Saint karma!', savage: 'Gold!' } },
      },
      unlocksHeroIds: ['hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Béla bácsi!', sarcastic: 'Feloldva: Béla bácsi!', savage: 'Feloldva: Béla bácsi!' },
        en: { cute: 'Unlocked: Uncle Béla!', sarcastic: 'Unlocked: Uncle Béla!', savage: 'Unlocked: Uncle Béla!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🚗',
      title: { hu: 'Túlélve: Két Vacsora Egy Nap Alatt', en: 'Survived: Two Dinners in One Day' },
      summary: {
        hu: { cute: 'Mindkét helyre odaértetek és mindenki szeretettel ölelt meg!', sarcastic: 'Hat fogás egy délután alatt — hősies gyomor!', savage: 'Túlélve a kétcsaládos maraton!' },
        en: { cute: 'Made it to both houses and felt the love everywhere!', sarcastic: 'Six courses in one afternoon — heroic digestion!', savage: 'Survived the two-house holiday sprint!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Megvolt!', sarcastic: 'Kész!', savage: 'Sima!' }, en: { cute: 'Made it!', sarcastic: 'Done!', savage: 'Cleared!' } },
        balanced: { hu: { cute: 'Szép első év!', sarcastic: 'Stabil!', savage: 'Korrekt!' }, en: { cute: 'Sweet first year!', sarcastic: 'Solid!', savage: 'Clean!' } },
        saint: { hu: { cute: 'Sok szeretet!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Warm love!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: ['hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Béla bácsi!', sarcastic: 'Feloldva: Béla bácsi!', savage: 'Feloldva: Béla bácsi!' },
        en: { cute: 'Unlocked: Uncle Béla!', sarcastic: 'Unlocked: Uncle Béla!', savage: 'Unlocked: Uncle Béla!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: Elkésett Villamos', en: 'Disaster: Missed the Holiday Tram' },
      summary: {
        hu: { cute: 'Kicsit késtetek, de mindkét család melegen várta a vacsorát!', sarcastic: 'Fél órát késtetek, de legalább együtt nevettetek a havas megállóban!', savage: 'Közlekedési blama, 100% romantika a hóban!' },
        en: { cute: 'Ran a little late, yet both families kept dinner warm with big smiles!', sarcastic: 'Half an hour late, still shared a sweet snowy laugh at the tram stop!', savage: 'Transit chaos turned into snowy rom-com energy!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás kaland!', sarcastic: 'Tanulságos!', savage: 'Káosz!' }, en: { cute: 'Fun detour!', sarcastic: 'Lesson learned!', savage: 'Chaos!' } },
        balanced: { hu: { cute: 'Együtt jó!', sarcastic: 'Vicces emlék!', savage: 'Legendás!' }, en: { cute: 'Good together!', sarcastic: 'Fun memory!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Szeretettel vártak!', sarcastic: 'Karma-meleg!', savage: 'Szent este!' }, en: { cute: 'Waited with love!', sarcastic: 'Karma warmth!', savage: 'Saintly night!' } },
      },
      unlocksHeroIds: ['hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Béla bácsi!', sarcastic: 'Feloldva: Béla bácsi!', savage: 'Feloldva: Béla bácsi!' },
        en: { cute: 'Unlocked: Uncle Béla!', sarcastic: 'Unlocked: Uncle Béla!', savage: 'Unlocked: Uncle Béla!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.stress >= 90) return 'disaster';
    if (flags.includes('flag_h12_perfect_unity') && flags.includes('flag_h12_visited_a') && flags.includes('flag_h12_visited_b')) {
      return 'secret';
    }
    if (flags.includes('flag_h12_perfect_unity')) return 'heartwarming';
    return 'survived';
  },
};
