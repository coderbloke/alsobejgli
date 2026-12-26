import type { HeroStory } from '../../types/game';

export const HERO_13_STORY: HeroStory = {
  heroId: 'hero_13_retail_worker',
  introNarrator: {
    hu: {
      cute: 'Szia, Nóri! A bejgli nagyon büszke rád — a decemberi roham hőse vagy! Zárd be mosolyogva az utolsó kasszát december 24-én, és indulj a meglepetés ünneplésre!',
      sarcastic: 'Üdv a pult túloldalán, Pittyegős Petra! A megátkozott bejgli tiszteleg előtted: hatszáz Last Christmas után végre itt a műszak vége. Zárd le a kasszát és élvezd az ünnepet!',
      savage: 'Pitty. Pitty. December 24., 11:55 — öt perc múlva zár a hipermarket! Túlélted a nagy karácsonyi élesztő-hordát — zárd be az utolsó kasszát és húzz haza hősiesen!',
    },
    en: {
      cute: 'Hey Nóri! The beigli salutes you — hero of the December shopping rush! Close the last checkout on Dec 24 with a smile and head to your surprise celebration!',
      sarcastic: 'Welcome to the other side of the counter, Barcode Bea! Your cursed pastry narrator bows: after 600 loops of Last Christmas, your shift is finally ending!',
      savage: 'Beep. Beep. Dec 24, 11:55 AM — five minutes until closing! You held the line against the last-minute yeast horde — lock the register and claim your hero’s rest!',
    },
  },
  startingItems: ['scanner_holster'],
  goals: [
    {
      id: 'goal_h13_close',
      title: { hu: 'Zárd le az utolsó karácsonyi műszakot', en: 'Close the final Christmas shift' },
      hint: {
        hu: {
          cute: 'Vedd fel a zárókulcsot a Hipermarketben és a kedves köszönőlapot a Villamosmegállóban, majd kombináld őket!',
          sarcastic: 'Hipermarket (zárókulcs) + Villamosmegálló (vevői köszönőlap) → kombináld a táskádban!',
          savage: 'Szerezd meg a zárókulcsot és a hálás köszönőlapot, aztán kombináld őket!',
        },
        en: {
          cute: 'Pick up the closing key at the Supermarket and a customer thank-you note at the Tram Stop, then combine them!',
          sarcastic: 'Supermarket (closing key) + Tram Stop (customer thank-you card) → combine in inventory!',
          savage: 'Grab the register key and the thank-you card, then combine them!',
        },
      },
      completedWhen: { hasFlags: ['flag_h13_shift_closed'] },
    },
    {
      id: 'goal_h13_party',
      title: { hu: 'Ünnepeld a szabadságot az Arany Bejgli Kocsmában', en: 'Celebrate off-duty at the Golden Beigli Pub' },
      hint: {
        hu: {
          cute: 'Menj az Arany Bejgli Kocsmába, ahol a szomszédok meleg teával és tapssal várnak!',
          sarcastic: 'Irány az Arany Bejgli Kocsma — végre senki sem kérdezi meg, hol van az élesztő!',
          savage: 'Száguldj az Arany Bejgli Kocsmába a megérdemelt hősi fogadtatásra!',
        },
        en: {
          cute: 'Head to the Golden Beigli Pub where the neighborhood awaits with warm tea and cheers!',
          sarcastic: 'Off to the Golden Beigli Pub — zero mall pop carols guaranteed!',
          savage: 'Head to the Golden Beigli Pub for your well-earned hero welcome!',
        },
      },
      completedWhen: { hasFlags: ['flag_h13_finale_done'] },
    },
  ],
  items: {
    scanner_holster: {
      id: 'scanner_holster',
      icon: '🛍️',
      name: { hu: 'Vonalkód-leolvasó', en: 'Checkout Barcode Scanner' },
      description: {
        hu: { cute: 'Hűséges munkaeszköz — ma végre pihenhet három napot!', sarcastic: 'Decemberben nyolcezerszer pittyent — ideje kikapcsolni!', savage: 'Fénykard a karácsonyi roham ellen — műszak végén letéve!' },
        en: { cute: 'Faithful shift companion — finally resting for three cozy days!', sarcastic: 'Beeped eight thousand times since Nov 15 — time to power down!', savage: 'Lightsaber of the December checkout trenches!' },
      },
      lookText: {
        hu: { cute: 'Szépen megtisztítva várja januárt.', sarcastic: 'Még most is hallod a pittyegést a füledben.', savage: 'Végre csend lesz!' },
        en: { cute: 'Wiped clean and ready for January.', sarcastic: 'You can still hear phantom beeps.', savage: 'Blessed silence incoming!' },
      },
    },
    register_key: {
      id: 'register_key',
      icon: '🗝️',
      name: { hu: '14-es Kassza Zárókulcsa', en: 'Register #14 Closing Key' },
      description: {
        hu: { cute: 'A megérdemelt ünnepi pihenés kulcsa!', sarcastic: 'Egyetlen elfordítás, és három napig nem hallod a plázás csilingelést!', savage: 'A szabadság aranykulcsa — zárva a bolt!' },
        en: { cute: 'The key to well-deserved holiday rest!', sarcastic: 'One twist silences the mall speakers for 72 glorious hours!', savage: 'Golden key to freedom — doors locked!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a kedves vásárlói üzenettel!', sarcastic: 'Kombináld a köszönőlappal a táskádban!', savage: 'Kombináld a köszönőlappal!' },
        en: { cute: 'Combine with the customer thank-you note!', sarcastic: 'Combine with the thank-you card in your bag!', savage: 'Merge with the thank-you card now!' },
      },
    },
    customer_thanks: {
      id: 'customer_thanks',
      icon: '💌',
      name: { hu: 'Vásárlói Köszönőkártya', en: 'Polite Shopper’s Thank-You Card' },
      description: {
        hu: { cute: '„Köszönjük a mosolyodat egész decemberben, Nóri!” — sok szomszéd aláírásával!', sarcastic: 'Ritkább, mint a fehér holló: egy egész csomag hálás vásárlói aláírás!', savage: 'Bizonyíték arra, hogy az emberek igenis értékelik a munkádat!' },
        en: { cute: '"Thank you for smiling through December, Nóri!" — signed by neighbors across town!', sarcastic: 'Rarer than a unicorn: genuinely grateful holiday shoppers!', savage: 'Proof that your December grit mattered to the whole district!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a kassza zárókulcsával!', sarcastic: 'Kombináld a zárókulccsal a táskádban!', savage: 'Kombináld a zárókulccsal!' },
        en: { cute: 'Combine with the register closing key!', sarcastic: 'Combine with the closing key in inventory!', savage: 'Merge with the key now!' },
      },
    },
    closing_crown: {
      id: 'closing_crown',
      icon: '👑',
      name: { hu: 'A Műszakzárás Koronája', en: 'Crown of the Closing Shift' },
      description: {
        hu: { cute: 'Kikapcsolt kassza, hálás szívek és induló karácsonyi pihenés!', sarcastic: 'Túlélted decembert a pult mögött — jár a korona és a forró tea!', savage: 'Kiskereskedelmi Legenda státusz feloldva!' },
        en: { cute: 'Register closed, grateful hearts, holiday rest officially started!', sarcastic: 'Survived December retail intact — crown and hot tea earned!', savage: 'Retail Legend status unlocked!' },
      },
      lookText: {
        hu: { cute: 'Vidd el az Arany Bejgli Kocsmába!', sarcastic: 'Irány az Arany Bejgli Kocsma ünnepelni!', savage: 'Mutasd be az Arany Bejgli Kocsmában!' },
        en: { cute: 'Bring this to the Golden Beigli Pub!', sarcastic: 'Head to the Golden Beigli Pub to celebrate!', savage: 'Flash it at the Golden Beigli Pub!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'register_key',
      itemB: 'customer_thanks',
      resultItemId: 'closing_crown',
      consumeInputs: true,
      message: {
        hu: { cute: 'Kész a Műszakzárás Koronája — hivatalosan is elkezdődött a karácsonyod!', sarcastic: 'Kassza bezárva, zene elhallgatott, szíved megmelegedett — irány a kocsma!', savage: 'Bumm! Zárva a hipermarket, szabad vagy — irány ünnepelni!' },
        en: { cute: 'Crown of the Closing Shift complete — your Christmas has officially begun!', sarcastic: 'Register locked, mall music muted, heart warmed — off to the pub!', savage: 'Boom! Store closed, freedom unlocked — time to celebrate!' },
      },
      effects: {
        setFlags: ['flag_h13_shift_closed'],
        discoverClues: ['clue_retail_hero_note'],
        meterDelta: { stress: -18, spirit: 16 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h13_last_shopper',
      locationId: 'fb_supermarket',
      label: { hu: '14-es Kassza & Utolsó Vásárló', en: 'Register #14 & Last Shopper' },
      bounds: { x: 0.62, y: 0.42, w: 0.28, h: 0.34 },
      visualType: 'npc',
      icon: '🗝️',
      visibleWhen: { missingFlags: ['flag_h13_got_key'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Egy kedves, lihegő utolsó vásárló csak egy csomag csillagszórót keres 11:58-kor!', sarcastic: '11:58 — az utolsó pánikvásárló egy doboz csillagszóróval és bűnbánó mosollyal!', savage: 'Két perc zárásig, de látszik, hogy tényleg nagyon hálás lesz, ha még kiszolgálod!' },
        en: { cute: 'A breathless last shopper just needs one pack of sparklers at 11:58 AM!', sarcastic: '11:58 AM — one frantic shopper clutching sparklers with an apologetic grin!', savage: 'Two minutes to closing — show mercy and earn instant holiday karma!' },
      },
      interactText: {
        hu: { cute: 'Kedvesen beütötted az utolsó csillagszórót, boldog ünnepeket kívántatok, majd elfordítottad a zárókulcsot!', sarcastic: 'Utolsó vevő megmentve, kassza lezárva, kulcs a zsebben — plusz hatalmas adag jó karma!', savage: 'Hősies utolsó pittyentés, aztán KATT — a zárókulcs a tiéd!' },
        en: { cute: 'You kindly scanned the last sparklers, traded warm wishes, and turned the closing key!', sarcastic: 'Last shopper rescued, register closed, closing key secured + huge karma boost!', savage: 'Heroic final beep, then CLICK — closing key acquired!' },
      },
      interactEffects: {
        addItems: ['register_key'],
        setFlags: ['flag_h13_got_key'],
        meterDelta: { stress: -10, spirit: 12, karma: 16 },
        kindnessPoints: 2,
      },
    },
    {
      id: 'hs_h13_tram_card',
      locationId: 'fb_tram_stop',
      label: { hu: 'Sárga Villamos Megálló (Üzenet)', en: 'Yellow Tram Stop (Thank-You Note)' },
      bounds: { x: 0.28, y: 0.44, w: 0.28, h: 0.32 },
      visualType: 'tram',
      icon: '💌',
      visibleWhen: { missingFlags: ['flag_h13_got_thanks'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'A villamosvezető mosolyogva átnyújt egy közös alsóbejgli köszönőkártyát neked!', sarcastic: 'Kiderült, hogy fél Alsóbejgli aláírt neked egy köszönőkártyát a decemberi kitartásodért!', savage: 'VIP üdvözlőlap a sárga villamoson — ennyire bír a környék!' },
        en: { cute: 'The tram driver smiles and hands you a thank-you card signed by half of Alsóbejgli!', sarcastic: 'Turns out half the town signed a card thanking you for surviving December!', savage: 'VIP fan mail delivered on the yellow tram!' },
      },
      interactText: {
        hu: { cute: 'Átvetted a megható köszönőkártyát! Kombináld a zárókulccsal a táskádban!', sarcastic: 'Köszönőkártya megvan — kombináld a zárókulccsal!', savage: 'Kártya bezsákolva — kombináld a zárókulccsal!' },
        en: { cute: 'You accepted the touching thank-you card! Combine it with your closing key!', sarcastic: 'Card secured — combine with your closing key!', savage: 'Card acquired — merge with the closing key!' },
      },
      interactEffects: {
        addItems: ['customer_thanks'],
        setFlags: ['flag_h13_got_thanks'],
        meterDelta: { spirit: 12, harmony: 10 },
      },
    },
    {
      id: 'hs_h13_pub_welcome',
      locationId: 'ab_pub',
      label: { hu: 'Arany Bejgli — Szomszédok Fogadtatása', en: 'Golden Beigli — Neighbors’ Welcome' },
      bounds: { x: 0.36, y: 0.4, w: 0.3, h: 0.34 },
      visualType: 'npc',
      icon: '🫖',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'Meleg puncs, csendes karácsonyi zene és tapsoló szomszédok várnak rád!', sarcastic: 'Nulla plázás popzene, forró tea és egy egész asztalnyi ember, aki végre TÉGED szolgál ki!', savage: 'A megérdemelt hősi fogadtatás: ma nem te pittyegsz, hanem téged ünnepelnek!' },
        en: { cute: 'Steaming spiced punch, gentle music, and cheering neighbors welcome you!', sarcastic: 'Zero mall pop music, hot tea, and a whole table waiting to serve YOU!', savage: 'Hero’s welcome: tonight everybody serves you!' },
      },
      talkDialogueId: 'dlg_h13_pub',
      itemUses: [
        {
          itemId: 'closing_crown',
          condition: { missingFlags: ['flag_h13_crowned'] },
          message: {
            hu: { cute: 'Letetted a zárókulcsot a pultra — az egész kocsma felállva tapsolt a decemberi hősnek!', sarcastic: 'Hivatalos műszakzárás! A pultos máris hozta a legmelegebb teát és friss bejglit!', savage: 'Álló ováció az Arany Bejgliben — a karácsony hivatalosan is a tiéd!' },
            en: { cute: 'You set your closing key on the bar — the entire pub stood and cheered for December’s hero!', sarcastic: 'Official clock-out! Hot tea and warm beigli landed in front of you instantly!', savage: 'Standing ovation at the Golden Beigli — Christmas is officially yours!' },
          },
          effects: {
            removeItems: ['closing_crown'],
            setFlags: ['flag_h13_crowned'],
            meterDelta: { stress: -16, spirit: 18, harmony: 16 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h13_pub: {
      id: 'dlg_h13_pub',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'pub_crowd',
          portrait: '🥂',
          text: {
            hu: { cute: 'Isten hozott, Nóri! Köszönjük, hogy egész decemberben mosolyogva segítettél mindenkinek!', sarcastic: 'Ülj le azonnal, hősünk! Tilos állni, tilos pittyegni — koccintsunk!', savage: 'Megjött a kiskereskedelem bajnoka! Emeljük a poharakat Nóriért!' },
            en: { cute: 'Welcome, Nóri! Thank you for helping the whole town with a smile all December!', sarcastic: 'Sit down immediately, hero! No standing, no scanning — let’s toast!', savage: 'The retail champion has arrived! Raise a glass to Nóri!' },
          },
          choices: [
            {
              id: 'toast_retail_hero',
              condition: { hasFlags: ['flag_h13_crowned'] },
              text: {
                hu: { cute: 'Köszönöm mindenkinek — ennél szebb karácsonyi ajándékot el sem tudtam volna képzelni!', sarcastic: 'Egészségünkre — és fogadjuk meg, hogy januárig senki nem dúdolja a Last Christmas-t!', savage: 'Koccintsunk a csendre, a meleg teára és a legjobb szomszédokra!' },
                en: { cute: 'Thank you all — I couldn’t imagine a sweeter Christmas gift!', sarcastic: 'Cheers — and nobody hum Last Christmas until January!', savage: 'Cheers to blessed silence, hot tea, and the best town ever!' },
              },
              response: {
                hu: { cute: 'Boldog karácsonyt, Nóri — végre kipihenheted magad!', sarcastic: 'Tökéletes zárás, maximális nyugalom!', savage: 'Legendás győzelem!' },
                en: { cute: 'Merry Christmas, Nóri — finally time to rest!', sarcastic: 'Perfect finish, peak relaxation!', savage: 'Legendary victory!' },
              },
              effects: {
                setFlags: ['flag_h13_hero_toast', 'flag_h13_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'quick_rest',
              condition: { missingFlags: ['flag_h13_crowned'] },
              text: {
                hu: { cute: 'Köszi, csak gyorsan megiszom egy teát és megyek pihenni!', sarcastic: 'Előbb egy forró tea, aztán tizenkét óra alvás!', savage: 'Adj egy bögrét és hadd aludjak!' },
                en: { cute: 'Thanks, just grabbing a quick warm tea before resting!', sarcastic: 'One hot tea, then twelve hours of uninterrupted sleep!', savage: 'Pass the mug and let me hibernate!' },
              },
              response: {
                hu: { cute: 'Jó pihenést és boldog karácsonyt!', sarcastic: 'Megérdemled!', savage: 'Szép álmokat, bajnok!' },
                en: { cute: 'Rest well and Merry Christmas!', sarcastic: 'You earned it!', savage: 'Sweet dreams, champ!' },
              },
              effects: {
                setFlags: ['flag_h13_quick_rest', 'flag_h13_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '🛍️',
      title: { hu: 'Titkos Befejezés: A Roham Csendes Hőse', en: 'Secret Ending: Quiet Hero of the Holiday Rush' },
      summary: {
        hu: { cute: 'Kiszolgáltad az utolsó vásárlót, megkaptad a környék közös köszönőkártyáját, és az egész kocsma téged ünnepelt!', sarcastic: 'Túlélted december 24-ét, elnyerted a bónuszt és a környék örök háláját — csend, bejgli és nyugalom!', savage: 'Kiskereskedelmi Halhatatlanság! Hatszáz Last Christmas sem tört meg — igazi alsóbejgli legenda!' },
        en: { cute: 'You helped the final shopper, received the whole town’s signed card, and walked into a standing ovation!', sarcastic: 'Survived Dec 24 retail, earned your peace, and won the eternal gratitude of Alsóbejgli!', savage: 'Retail Immortality achieved! 600 mall-carol loops couldn’t break you — true town legend!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Fáradtan is csodás!', sarcastic: 'Kemény hős!', savage: 'Acél idegek!' }, en: { cute: 'Wonderful even tired!', sarcastic: 'Tough hero!', savage: 'Nerves of steel!' } },
        balanced: { hu: { cute: 'Megérdemelt pihenés!', sarcastic: 'Tökéletes zárás!', savage: '10/10 hős!' }, en: { cute: 'Well-earned rest!', sarcastic: 'Perfect clock-out!', savage: '10/10 hero!' } },
        saint: { hu: { cute: 'Szent türelem!', sarcastic: 'A kasszák védőszentje!', savage: 'Arany vonalkód!' }, en: { cute: 'Saintly patience!', sarcastic: 'Patron saint of checkout!', savage: 'Gold barcode!' } },
      },
      unlocksHeroIds: ['hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Béla bácsi, az utolsó hős a nagy finálé előtt!', sarcastic: 'Feloldva: Béla bácsi — már csak ő hiányzik a teljes képhez!', savage: 'Feloldva: Béla bácsi — irány a 14. hős!' },
        en: { cute: 'Unlocked: Uncle Béla, the final hero before the True Ending!', sarcastic: 'Unlocked: Grumpy Uncle — the final piece of the puzzle!', savage: 'Unlocked: Uncle Béla — on to Hero #14!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🫖',
      title: { hu: 'Szívhez Szóló: Csendes Ünnepi Pihenés', en: 'Heart-Warming: Peaceful Off-Duty Christmas' },
      summary: {
        hu: { cute: 'Végre csend, meleg tea és hálás mosolyok!', sarcastic: 'Műszak zárva, fül pihen, karácsony elkezdve!', savage: 'Megérdemelt szabadság!' },
        en: { cute: 'Finally quiet snow, hot tea, and grateful smiles!', sarcastic: 'Shift closed, ears resting, Christmas unlocked!', savage: 'Well-earned holiday freedom!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép pihenés!', sarcastic: 'Megérdemled!', savage: 'Sima!' }, en: { cute: 'Nice rest!', sarcastic: 'Earned it!', savage: 'Smooth!' } },
        balanced: { hu: { cute: 'Meghitt este!', sarcastic: 'Szuper!', savage: 'Profi!' }, en: { cute: 'Cozy night!', sarcastic: 'Great!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Nagyon kedves!', sarcastic: 'Szent türelem!', savage: 'Arany!' }, en: { cute: 'So kind!', sarcastic: 'Saint patience!', savage: 'Gold!' } },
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
      badgeIcon: '🛋️',
      title: { hu: 'Túlélve: December 24. Kipipálva', en: 'Survived: Dec 24 Cleared' },
      summary: {
        hu: { cute: 'Hazaértél és végre felteheted a lábadat!', sarcastic: 'Kibírtad a decemberi őrületet — jár a 12 óra alvás!', savage: 'Túlélve a roham!' },
        en: { cute: 'Made it home and kicked up your feet!', sarcastic: 'Outlasted the December rush — 12 hours of sleep unlocked!', savage: 'Survived the rush!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Jó alvást!', sarcastic: 'Megvolt!', savage: 'Kész!' }, en: { cute: 'Sleep well!', sarcastic: 'Done!', savage: 'Cleared!' } },
        balanced: { hu: { cute: 'Békés ünnep!', sarcastic: 'Stabil!', savage: 'Oké!' }, en: { cute: 'Peaceful holiday!', sarcastic: 'Solid!', savage: 'Clean!' } },
        saint: { hu: { cute: 'Jó szív!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Kind heart!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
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
      title: { hu: 'Katasztrófa: Elakadt Pénztárszalag', en: 'Disaster: Jammed Checkout Belt' },
      summary: {
        hu: { cute: 'Az utolsó percben megállt a szalag, de mindenki segített kézzel pakolni és nagyot nevettetek!', sarcastic: 'Elakadt a kassza 11:59-kor — a vásárlók emberi láncban adogatták a csillagszórókat!', savage: 'Kassza-krach megoldva közösségi nevetéssel!' },
        en: { cute: 'The belt jammed at 11:59, so shoppers formed a cheerful bucket brigade laughing all the way!', sarcastic: 'Register froze right at closing — customers cheered you on anyway!', savage: 'Checkout glitch turned into spontaneous holiday teamwork!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás zárás!', sarcastic: 'Vicces!', savage: 'Káosz!' }, en: { cute: 'Fun finish!', sarcastic: 'Funny!', savage: 'Chaos!' } },
        balanced: { hu: { cute: 'Jó csapat!', sarcastic: 'Remek emlék!', savage: 'Legendás!' }, en: { cute: 'Great crowd!', sarcastic: 'Good memory!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Mindenki szeret!', sarcastic: 'Karma-taps!', savage: 'Szent!' }, en: { cute: 'Everyone loves you!', sarcastic: 'Karma cheers!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: ['hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Béla bácsi!', sarcastic: 'Feloldva: Béla bácsi!', savage: 'Feloldva: Béla bácsi!' },
        en: { cute: 'Unlocked: Uncle Béla!', sarcastic: 'Unlocked: Uncle Béla!', savage: 'Unlocked: Uncle Béla!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.stress >= 92) return 'disaster';
    if (flags.includes('flag_h13_hero_toast') && flags.includes('flag_h13_got_key')) return 'secret';
    if (flags.includes('flag_h13_hero_toast')) return 'heartwarming';
    return 'survived';
  },
};
