import type { HeroStory } from '../../types/game';

export const HERO_14_STORY: HeroStory = {
  heroId: 'hero_14_grumpy_uncle',
  introNarrator: {
    hu: {
      cute: 'Szia, Béla bácsi! A bejgli egész decemberben látta a titkos jócselekedeteidet — fejezd be a csendes ajándékozást a lépcsőházban, és készülj szilveszterre!',
      sarcastic: 'Üdv, Morcos Misi! A megátkozott bejgli leleplezett: egész szezonban fenyőket, teákat és postai csomagokat fizettél névtelenül, miközben mindenre legyintettél!',
      savage: 'Na végre a 14. hős! Üdv, Béla bácsi — kívül mogorva medve, belül Alsóbejgli titkos Mikulása! Csempéssz ki még pár szilveszteri gyertyát, mielőtt rájönnek, milyen jó ember vagy!',
    },
    en: {
      cute: 'Hello, Uncle Béla! The beigli saw all your quiet good deeds this December — finish your gentle secret errands and get ready for New Year’s Eve!',
      sarcastic: 'Caught red-handed, Grumble Gus! Your cursed pastry narrator knows everything: anonymous trees, prepaid student teas, express post pickups — all while claiming to hate fuss!',
      savage: 'Hero #14 at last! Welcome, Uncle Béla — gruff exterior, undercover Santa of Alsóbejgli! Drop off those spare NYE candles before anyone catches you being kind!',
    },
  },
  startingItems: ['grumpy_scarf'],
  goals: [
    {
      id: 'goal_h14_pack',
      title: { hu: 'Állítsd össze a Titkos Szilveszteri Mentőcsomagot', en: 'Assemble the Secret NYE Care Package' },
      hint: {
        hu: {
          cute: 'Vegyél vastag gyertyákat a Fenyőfa Piacon és írj névtelen borítékot a Kocsmában, majd kombináld őket!',
          sarcastic: 'Arany Bejgli Kocsma („B.B.” boríték) + Fenyőfa Piac (tartalék szilveszteri gyertyák) → kombináld a táskádban!',
          savage: 'Kocsmai boríték + piaci gyertyák = Béla bácsi titkos szilveszteri csomagja!',
        },
        en: {
          cute: 'Pick up thick candles at the Tree Market and an anonymous envelope at the Pub, then combine them!',
          sarcastic: 'Golden Beigli Pub ("B.B." envelope) + Tree Market (spare NYE candles) → combine in inventory!',
          savage: 'Combine the anonymous pub envelope with market candles for stealth generosity!',
        },
      },
      completedWhen: { hasFlags: ['flag_h14_care_pack'] },
    },
    {
      id: 'goal_h14_staircase',
      title: { hu: 'Tedd le a csomagot a Panel Lépcsőházban (lebukás nélkül!)', en: 'Leave the care package in the Panel Staircase' },
      hint: {
        hu: {
          cute: 'Menj a Panel Lépcsőházba, tedd a gyertyákat a biztosíték mellé, és találkozz a szomszédokkal!',
          sarcastic: 'Irány a Panel Lépcsőház — hagyj gyertyát szilveszterre, és próbálj továbbra is morcosnak tűnni!',
          savage: 'Lépj be a Panel Lépcsőházba, dobd le a gyertyákat, és nézz szembe a hálás szomszédokkal!',
        },
        en: {
          cute: 'Head to the Panel Staircase, place the candles by the fusebox, and meet your neighbors!',
          sarcastic: 'Travel to the Panel Staircase — stash the NYE candles and try to keep your grumpy poker face!',
          savage: 'Drop the candles in the Panel Staircase and brace for gratitude!',
        },
      },
      completedWhen: { hasFlags: ['flag_h14_finale_done'] },
    },
  ],
  items: {
    grumpy_scarf: {
      id: 'grumpy_scarf',
      icon: '🧣',
      name: { hu: 'Béla bácsi Morcos Gyapjúsálja', en: 'Uncle Béla’s Gruff Wool Scarf' },
      description: {
        hu: { cute: 'Vastag, meleg sál — tökéletes a titkos karácsonyi sétákhoz.', sarcastic: 'Jól elrejti a mosolyodat, ha véletlenül valaki megköszön valamit.', savage: 'Taktikai mogorvaság-álca: senki nem sejti, hogy aranyból van a szíved!' },
        en: { cute: 'Thick warm wool scarf — ideal for quiet winter errands.', sarcastic: 'Conveniently hides your smile whenever a neighbor beams at you.', savage: 'Tactical grump disguise hiding a heart of pure gold!' },
      },
      lookText: {
        hu: { cute: 'Jó meleg a decemberi szélben!', sarcastic: 'Egyetlen szálon sem látszik, hogy titkos jótevőé.', savage: '100% morcos aura!' },
        en: { cute: 'Toasty in the December breeze!', sarcastic: 'Zero visible trace of secret sainthood.', savage: '100% grumpy armor!' },
      },
    },
    bb_envelope: {
      id: 'bb_envelope',
      icon: '✉️',
      name: { hu: 'Névtelen „B.B.” Boríték', en: 'Anonymous "B.B." Envelope' },
      description: {
        hu: { cute: 'Kis boríték a környék szilveszteri forró teájára és virslijére!', sarcastic: 'Szigorúan csak „B.B.” van rajta — senki ne merje megköszönni!', savage: 'Még egy névtelen jó cselekedet a mogorva nagybácsitól!' },
        en: { cute: 'A quiet contribution for the neighborhood’s NYE hot tea and wieners!', sarcastic: 'Signed strictly "B.B." — nobody is allowed to make a fuss!', savage: 'Another undercover generosity strike from Grumble Gus!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a tartalék szilveszteri gyertyákkal!', sarcastic: 'Kombináld a piaci gyertyákkal a táskádban!', savage: 'Kombináld a gyertyákkal!' },
        en: { cute: 'Combine with spare NYE candles!', sarcastic: 'Combine with the market candles in your bag!', savage: 'Combine with the candles now!' },
      },
    },
    nye_candles: {
      id: 'nye_candles',
      icon: '🕯️',
      name: { hu: 'Vastag Szilveszteri Tartalék Gyertyák', en: 'Thick Spare NYE Candles' },
      description: {
        hu: { cute: 'Méhviasz gyertyák és gyufa — ha szilveszterkor elmenne az áram a lépcsőházban!', sarcastic: 'Láttad László bácsi 40 000 LED-jét, és pontosan tudtad, hogy kelleni fognak szilveszter éjjel!', savage: 'Előrelátó öreg róka: tudod, hogy az 1979-es biztosíték meg fogja adni magát dec. 31-én!' },
        en: { cute: 'Warm beeswax candles and matches — just in case the block lights blow on NYE!', sarcastic: 'You saw Uncle László’s 40,000 LEDs and knew the staircase would need candlelight on Dec 31!', savage: 'Veteran foresight: you know the 1979 fusebox won’t survive New Year’s Eve!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a névtelen borítékkal!', sarcastic: 'Kombináld a „B.B.” borítékkal!', savage: 'Kombináld a borítékkal!' },
        en: { cute: 'Combine with the anonymous envelope!', sarcastic: 'Combine with the "B.B." envelope!', savage: 'Merge with the envelope now!' },
      },
    },
    bela_care_package: {
      id: 'bela_care_package',
      icon: '🎁',
      name: { hu: 'Béla bácsi Titkos Szilveszteri Csomagja', en: 'Uncle Béla’s Secret NYE Care Package' },
      description: {
        hu: { cute: 'Gyertyák, gyufa, forró tea-utalvány és csendes szeretet az egész háznak!', sarcastic: 'Ha dec. 31-én lecsap a biztosíték, ez a csomag varázsolja ünneppé a lépcsőházat!', savage: 'A szilveszteri áramszünet megmentője egyetlen szerény dobozban!' },
        en: { cute: 'Candles, matches, warm tea vouchers, and quiet love for the whole block!', sarcastic: 'When the Dec 31 fuse blows, this humble box turns darkness into pure magic!', savage: 'The secret savior of the New Year’s Eve blackout!' },
      },
      lookText: {
        hu: { cute: 'Tedd le a Panel Lépcsőházban!', sarcastic: 'Használd a Panel Lépcsőház közös asztalán!', savage: 'Dobd le a Panel Lépcsőházban!' },
        en: { cute: 'Place it quietly in the Panel Staircase!', sarcastic: 'Use this at the Panel Staircase landing!', savage: 'Drop it in the Panel Staircase!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'bb_envelope',
      itemB: 'nye_candles',
      resultItemId: 'bela_care_package',
      consumeInputs: true,
      message: {
        hu: { cute: 'Összeállítottad a Titkos Szilveszteri Csomagot — meleg fény a sötét estékre!', sarcastic: 'Gyertyák + névtelen boríték kész — senki ne merjen gyanakodni!', savage: 'Bumm! Béla bácsi titkos mentőcsomagja készen áll szilveszterre!' },
        en: { cute: 'You prepared the Secret NYE Care Package — warm light for winter nights!', sarcastic: 'Candles + anonymous envelope ready — zero credit accepted!', savage: 'Boom! Uncle Béla’s stealth NYE rescue kit is locked and loaded!' },
      },
      effects: {
        setFlags: ['flag_h14_care_pack'],
        discoverClues: ['clue_bela_heart'],
        meterDelta: { spirit: 14, harmony: 12, stress: -8 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h14_pub_envelope',
      locationId: 'ab_pub',
      label: { hu: 'Pult Sarok (Titkos Keret)', en: 'Bar Corner (Secret Fund)' },
      bounds: { x: 0.36, y: 0.42, w: 0.28, h: 0.32 },
      visualType: 'item',
      icon: '✉️',
      visibleWhen: { missingFlags: ['flag_h14_got_env'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Csendben feltöltöd az Arany Bejgli forrótea-keretét szilveszterre is!', sarcastic: '„Nem kell semmi hűhó, csak legyen meleg tea a fiataloknak!” — mormolod.', savage: 'Leteszed a pénzt a pultra, morogsz egyet, és már kész is a „B.B.” boríték!' },
        en: { cute: 'You quietly top up the Golden Beigli hot-tea fund for New Year’s Eve too!', sarcastic: '"No fuss, just keep the kids warm!" you grumble while slipping cash across the bar.', savage: 'Slam the cash down, grumble loudly, pocket the "B.B." envelope!' },
      },
      interactText: {
        hu: { cute: 'Feltöltötted a teakeretet és elkészítetted a „B.B.” borítékot! Szerezz gyertyát a Fenyőfa Piacon!', sarcastic: 'Boríték a zsebben — irány a Fenyőfa Piac gyertyáért!', savage: 'Boríték megvan — most gyertyák a Fenyőfa Piacról!' },
        en: { cute: 'Topped up the tea fund and prepped the "B.B." envelope! Grab candles at the Tree Market!', sarcastic: 'Envelope pocketed — head to the Tree Market for candles!', savage: 'Envelope set — hit the Tree Market for candles!' },
      },
      interactEffects: {
        addItems: ['bb_envelope'],
        setFlags: ['flag_h14_got_env'],
        meterDelta: { budget: -10, spirit: 10, karma: 14 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h14_market_candles',
      locationId: 'ab_tree_market',
      label: { hu: 'Méhviasz Gyertya Stand', en: 'Beeswax Candle Stall' },
      bounds: { x: 0.64, y: 0.44, w: 0.26, h: 0.32 },
      visualType: 'stall',
      icon: '🕯️',
      visibleWhen: { missingFlags: ['flag_h14_got_candles'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Illatos méhviasz gyertyák — és a fenyőárus hálásan integet a múlt heti névtelen fenyők miatt!', sarcastic: '„Jó napot, B.B.!” — kacsint az árus. „Pszt, ne kiabálja!” — morgod.', savage: 'Vegyél egy marék vastag gyertyát a szilveszteri biztosíték-katasztrófára!' },
        en: { cute: 'Fragrant beeswax candles — and the tree vendor waves warmly remembering last week’s paid trees!', sarcastic: '"Morning, B.B.!" winks the vendor. "Shh, keep it down!" you grumble.', savage: 'Grab thick candles before the 1979 fusebox explodes on NYE!' },
      },
      interactText: {
        hu: { cute: 'Megvetted a vastag méhviasz gyertyákat! Kombináld a borítékkal a táskádban!', sarcastic: 'Gyertyák a kabátban — kombináld a „B.B.” borítékkal!', savage: 'Gyertyák bezsákolva — kombináld a borítékkal!' },
        en: { cute: 'Picked up thick beeswax candles! Combine them with the envelope in your bag!', sarcastic: 'Candles tucked away — combine with your "B.B." envelope!', savage: 'Candles secured — combine with the envelope!' },
      },
      interactEffects: {
        addItems: ['nye_candles'],
        setFlags: ['flag_h14_got_candles'],
        meterDelta: { budget: -8, spirit: 10, karma: 10 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h14_staircase_landing',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Lépcsőházi Asztal & Szomszédok', en: 'Staircase Landing & Neighbors' },
      bounds: { x: 0.42, y: 0.4, w: 0.28, h: 0.36 },
      visualType: 'npc',
      icon: '🏠',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'A lépcsőház csendes, csak pár szomszéd pakol szilveszterre — és ott vár a kis asztal!', sarcastic: 'Tedd le a gyertyacsomagot csendben, mielőtt Piroska néni megölel!', savage: 'Utolsó lopakodó akció: gyertyák az asztalra, aztán taktikai morgás!' },
        en: { cute: 'The stairwell glows softly as neighbors prep for NYE — the landing table awaits!', sarcastic: 'Plant the candle package quietly before Aunt Piroska catches you with a hug!', savage: 'Final stealth drop: candles on the table, grumble, vanish!' },
      },
      talkDialogueId: 'dlg_h14_neighbors',
      itemUses: [
        {
          itemId: 'bela_care_package',
          condition: { missingFlags: ['flag_h14_placed_pack'] },
          message: {
            hu: { cute: 'Gondosan letetted a gyertyacsomagot a lépcsőházban — de a szomszédok észrevettek és mosolyogva köréd gyűltek!', sarcastic: 'Lebuktál! Piroska néni és Gábor meglátták a „B.B.” borítékot — végre nem bújhatsz el a hála elől!', savage: 'Stealth küldetés... KUDARC a legjobb értelemben! Az egész lépcsőház rájött, hogy te vagy a titkos jótevő!' },
            en: { cute: 'You placed the candle box carefully — and neighbors caught you with the warmest smiles!', sarcastic: 'Busted! Neighbors spotted the "B.B." envelope — no escaping their gratitude now!', savage: 'Stealth failed in the best possible way! The whole block caught you being an angel!' },
          },
          effects: {
            removeItems: ['bela_care_package'],
            setFlags: ['flag_h14_placed_pack'],
            meterDelta: { harmony: 20, spirit: 20, stress: -14 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h14_neighbors: {
      id: 'dlg_h14_neighbors',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'neighbors',
          portrait: '🏠',
          text: {
            hu: { cute: 'Béla bácsi! Te fizetted a fenyőfákat, a teát és a gyertyákat is?! Nagyon köszönjük!', sarcastic: 'Aha! Megvan „B.B.”! Morcos nagybácsi, mi?! Beismered végre, hogy szereted a karácsonyt?', savage: 'Lebuktál, Béla bácsi! Az egész lépcsőház tudja, hogy te voltál a titkos Mikulás!' },
            en: { cute: 'Uncle Béla! You paid for the trees, the hot tea, AND these candles?! Thank you so much!', sarcastic: 'Aha! We caught "B.B."! Grumpy uncle, huh?! Admit you actually love this neighborhood!', savage: 'Busted, Uncle Béla! The whole panel block knows you’ve been undercover Santa!' },
          },
          choices: [
            {
              id: 'admit_warm_heart',
              condition: { hasFlags: ['flag_h14_placed_pack'] },
              text: {
                hu: { cute: 'Jól van na... jó itt élni köztetek. Boldog új évet mindenkinek!', sarcastic: 'Hagyjatok már a hűhóval! ...De azért szilveszterkor maradjatok itt, jó társaság vagytok.', savage: 'Pofa be, nem csináltam semmi különöset! ...És igen, én is bírlak titeket, na!' },
                en: { cute: 'Alright, alright... it’s good living among all of you. Happy New Year!', sarcastic: 'Quit the fuss! ...Though stick around for New Year’s Eve, you’re good company.', savage: 'Knock it off, wasn’t a big deal! ...And yeah, I’m fond of you loud idiots too!' },
              },
              response: {
                hu: { cute: 'Az egész lépcsőház boldogan átöleli Béla bácsit — és a Bejgli is büszkén mosolyog!', sarcastic: 'Béla bácsi elpirul a sálja mögött — a szíve két számmal nagyobbra nőtt!', savage: 'Történelmi megolvadás! És most már készen áll az egész ház a Nagy Szilveszteri Fináléra!' },
                en: { cute: 'The whole staircase hugs Uncle Béla warmly — and the Beigli beams with pride!', sarcastic: 'Uncle Béla blushes behind his wool scarf — his heart just grew three sizes!', savage: 'Historic thaw! Now all 14 heroes are ready for the New Year’s Eve True Ending!' },
              },
              effects: {
                setFlags: ['flag_h14_heart_revealed', 'flag_h14_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'grumble_off',
              condition: { missingFlags: ['flag_h14_placed_pack'] },
              text: {
                hu: { cute: 'Csak erre sétáltam — szép estét!', sarcastic: 'Semmi közöm hozzá, csak ellenőriztem a fűtést!', savage: 'Hagyjatok békén, csak a szemetet vittem le!' },
                en: { cute: 'Just passing through — lovely evening!', sarcastic: 'Nothing to do with me, just checking the radiator!', savage: 'Leave me alone, just taking out the recycling!' },
              },
              response: {
                hu: { cute: 'Mindenki összenéz és hálásan mosolyog utánad!', sarcastic: 'Mosolyognak utánad — úgyis tudják, ki vagy, Béla bácsi!', savage: 'Taktikai visszavonulás elfogadva — de átlátnak rajtad!' },
                en: { cute: 'Everyone exchanges fond smiles as you stroll off!', sarcastic: 'They all smile knowing the truth anyway, Uncle Béla!', savage: 'Tactical grumble retreat respected — they still know!' },
              },
              effects: {
                setFlags: ['flag_h14_grumbled_away', 'flag_h14_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '❤️',
      title: { hu: 'Titkos Befejezés: A Morgós Nagybácsi Arany Szíve', en: 'Secret Ending: The Grumpy Uncle’s Heart of Gold' },
      summary: {
        hu: { cute: 'Kiderült minden névtelen jócselekedeted, a gyertyák készen állnak szilveszterre, és az egész lépcsőház a szívébe zárt!', sarcastic: 'Hivatalosan is lebuktál, mint Alsóbejgli legkedvesebb embere — moroghatsz bármennyit, már senki sem hiszi el!', savage: 'Béla bácsi teljes dicsősége! Mind a 14 szál összeért — jöhet az Igazi Szilveszteri Befejezés!' },
        en: { cute: 'Every anonymous kindness came to light, the NYE candles are set, and the whole panel block embraced you!', sarcastic: 'Officially exposed as the kindest soul in Alsóbejgli — grumble all you want, nobody buys it anymore!', savage: 'Peak Uncle Béla glory! All 14 threads converge — brace for the New Year’s Eve True Ending!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Kívül morcos, belül arany!', sarcastic: 'Tökéletes álca!', savage: 'Profi ál-Grincs!' }, en: { cute: 'Gruff outside, gold inside!', sarcastic: 'Flawless disguise!', savage: 'Master fake-Grinch!' } },
        balanced: { hu: { cute: 'Csodás szomszéd!', sarcastic: 'Igazi legenda!', savage: '10/10 nagybácsi!' }, en: { cute: 'Wonderful neighbor!', sarcastic: 'True legend!', savage: '10/10 uncle!' } },
        saint: { hu: { cute: 'Alsóbejgli őrangyala!', sarcastic: 'Szent Béla bácsi!', savage: 'Szent gyapjúsál!' }, en: { cute: 'Guardian angel of Alsóbejgli!', sarcastic: 'Saint Uncle Béla!', savage: 'Saintly wool scarf!' } },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Ha mind a 14 hőst befejezted, megnyílik a Szilveszteri Igazi Befejezés!', sarcastic: 'Minden szál készen áll — irány a Szilveszteri Igazi Befejezés (mind a 14 hős után)!', savage: '14/14 hős esetén nyílik az Igazi Szilveszteri Finálé!' },
        en: { cute: 'Complete all 14 heroes to unlock the New Year’s Eve True Ending!', sarcastic: 'All threads align — unlock the NYE True Ending once all 14 heroes are done!', savage: 'Finish all 14 heroes to unleash the NYE True Ending!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🕯️',
      title: { hu: 'Szívhez Szóló: Csendes Jótevő', en: 'Heart-Warming: Quiet Benefactor' },
      summary: {
        hu: { cute: 'Gyertyák és meleg szívek a lépcsőházban!', sarcastic: 'Még egy morcos mosoly is belefért!', savage: 'Szilveszteri mentőakció pipa!' },
        en: { cute: 'Candles and warm hearts across the block!', sarcastic: 'Even cracked a gruff smile!', savage: 'NYE care mission complete!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Kedves morcos!', sarcastic: 'Ügyes!', savage: 'Sima!' }, en: { cute: 'Sweet grump!', sarcastic: 'Slick!', savage: 'Smooth!' } },
        balanced: { hu: { cute: 'Meghitt!', sarcastic: 'Szuper!', savage: 'Profi!' }, en: { cute: 'Cozy!', sarcastic: 'Great!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Arany szív!', sarcastic: 'Szent!', savage: 'Arany!' }, en: { cute: 'Gold heart!', sarcastic: 'Saint!', savage: 'Gold!' } },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Mind a 14 hős után nyílik az Igazi Befejezés!', sarcastic: 'Fejezd be mind a 14 hőst az Igazi Befejezéshez!', savage: '14/14 → Igazi Befejezés!' },
        en: { cute: 'Finish all 14 heroes for the True Ending!', sarcastic: 'Complete all 14 heroes to unlock the True Ending!', savage: '14/14 → True Ending!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🧣',
      title: { hu: 'Túlélve: A Sál Mögött Mosolyogva', en: 'Survived: Smiling Behind the Scarf' },
      summary: {
        hu: { cute: 'Csendben, feltűnés nélkül tettél jót mindenkivel!', sarcastic: 'Megmaradt a mogorva hírneved — legalábbis szerinted!', savage: 'Taktikai morgás teljesítve!' },
        en: { cute: 'Quietly spread warmth without a hint of fuss!', sarcastic: 'Preserved your grumpy reputation — or so you think!', savage: 'Stealth grump complete!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Békés este!', sarcastic: 'Megvolt!', savage: 'Kész!' }, en: { cute: 'Peaceful night!', sarcastic: 'Done!', savage: 'Set!' } },
        balanced: { hu: { cute: 'Szép ünnep!', sarcastic: 'Stabil!', savage: 'Oké!' }, en: { cute: 'Nice holiday!', sarcastic: 'Solid!', savage: 'Clean!' } },
        saint: { hu: { cute: 'Titkos jótevő!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Secret angel!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Mind a 14 hős után nyílik az Igazi Befejezés!', sarcastic: '14/14 hős → Igazi Befejezés!', savage: 'Irány a 14/14 Igazi Befejezés!' },
        en: { cute: 'All 14 heroes unlock the True Ending!', sarcastic: '14/14 heroes → True Ending!', savage: 'Unlock the True Ending at 14/14!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: Kiszakadt Ajándékzacskó', en: 'Disaster: Ripped Secret Bag' },
      summary: {
        hu: { cute: 'Kigurult az összes gyertya a lépcsőházban, és mindenki nevetve segített felszedni!', sarcastic: 'Teljes lebukás a harmadikon — de legalább mindenki megölelt!', savage: 'Stealth 0%, szomszédi szeretet 1000%!' },
        en: { cute: 'Every candle rolled down the stairs while neighbors laughed helping gather them!', sarcastic: 'Total cover blown on Floor 3 — rewarded with group hugs!', savage: 'Stealth 0%, neighbor love 1000%!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás baki!', sarcastic: 'Vicces!', savage: 'Káosz!' }, en: { cute: 'Funny slip!', sarcastic: 'Funny!', savage: 'Chaos!' } },
        balanced: { hu: { cute: 'Szép emlék!', sarcastic: 'Jót nevettetek!', savage: 'Legendás!' }, en: { cute: 'Sweet memory!', sarcastic: 'Good laughs!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Mindenki szeret!', sarcastic: 'Karma-ölelés!', savage: 'Szent!' }, en: { cute: 'Everyone loves you!', sarcastic: 'Karma hug!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Mind a 14 hős után nyílik az Igazi Befejezés!', sarcastic: '14/14 hős → Igazi Befejezés!', savage: '14/14 → Igazi Befejezés!' },
        en: { cute: 'All 14 heroes unlock the True Ending!', sarcastic: '14/14 heroes → True Ending!', savage: '14/14 → True Ending!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.stress >= 90) return 'disaster';
    if (flags.includes('flag_h14_heart_revealed') && flags.includes('flag_h14_got_env')) return 'secret';
    if (flags.includes('flag_h14_heart_revealed')) return 'heartwarming';
    return 'survived';
  },
};
