import type { HeroStory } from '../../types/game';

export const HERO_09_STORY: HeroStory = {
  heroId: 'hero_09_workaholic_boss',
  introNarrator: {
    hu: {
      cute: 'Üdv az Irodaházban, Zoltán! A bejgli súg egyet: idén tedd félre a grafikonokat, szerezz igazi kürtőskalácsot, és lepd meg a csapatot egy valóban szívhez szóló karácsonyi bulival!',
      sarcastic: 'Jó estét, KPI Károly! A megátkozott bejgli szól hozzád: ha még egyszer kivetíted a Q4-es szinergia-diát a pogácsa mellé, a csapat fellázad. Ideje emberi karácsonyi bulit tartani!',
      savage: 'Tedd le a lézermutatót, főnök! A bejgli segít megmenteni a céges karácsonyt a PowerPoint-haláltól: hozz rendes kürtőskalácsot, dobd ki a szinergia-süketelést, és mutasd meg, hogy van szíved!',
    },
    en: {
      cute: 'Welcome to the Office Tower, Zoltán! The beigli whispers: set aside the charts this year, bring real chimney cake, and throw a genuinely warm team Christmas party!',
      sarcastic: 'Evening, Synergy Chad! Your cursed pastry narrator advises: one more Q4 slide deck next to lukewarm scones and HR won’t save you. Time to throw an actually human holiday party!',
      savage: 'Drop the laser pointer, boss! The cursed beigli is staging an intervention: ditch corporate buzzwords, fetch real chimney cake, and show your team you’re human!',
    },
  },
  startingItems: ['q4_slide_deck'],
  goals: [
    {
      id: 'goal_h9_party',
      title: { hu: 'Állítsd össze az Emberi Céges Buli csomagot', en: 'Assemble the Human Office Party Kit' },
      hint: {
        hu: {
          cute: 'Vegyél friss kürtőskalácsot a Felsőbejgli Vásárban, vedd elő a kézzel írt kártyákat az Irodában, és kombináld őket!',
          sarcastic: 'Felsőbejgli Vásár (kürtőskalács) + Irodaház (kézzel írt köszönőlapok) → kombináld a táskádban!',
          savage: 'Dobj össze friss kürtőskalácsot és a titkos köszönőlapjaidat a táskádban!',
        },
        en: {
          cute: 'Buy warm chimney cake at Felsőbejgli Market, grab your handwritten cards at the Office, and combine them!',
          sarcastic: 'Felsőbejgli Market (chimney cake) + Office (handwritten thank-you cards) → combine in inventory!',
          savage: 'Combine warm chimney cake with your secret handwritten cards in your bag!',
        },
      },
      completedWhen: { hasFlags: ['flag_h9_party_kit'] },
    },
    {
      id: 'goal_h9_toast',
      title: { hu: 'Indítsd el a céges karácsonyi bulit az Irodaházban', en: 'Host the office holiday party at the Office Tower' },
      hint: {
        hu: {
          cute: 'Add át a csomagot a csapatnak az Irodaházban, és mondj egy őszinte köszönetet!',
          sarcastic: 'Vissza az Irodaházba: semmi PowerPoint, csak kürtőskalács és őszinte köszönet!',
          savage: 'Térj vissza az Irodaházba és zárd le a Q4-et valódi ünnepléssel!',
        },
        en: {
          cute: 'Deliver the party kit to your team at the Office Tower and give a sincere thank-you!',
          sarcastic: 'Back to the Office Tower: zero PowerPoint, pure chimney cake and heartfelt gratitude!',
          savage: 'Return to the Office Tower and launch a party people actually enjoy!',
        },
      },
      completedWhen: { hasFlags: ['flag_h9_finale_done'] },
    },
  ],
  items: {
    q4_slide_deck: {
      id: 'q4_slide_deck',
      icon: '📊',
      name: { hu: '68 Diás Q4 Szinergia-Prezentáció', en: '68-Slide Q4 Synergy Deck' },
      description: {
        hu: { cute: 'Sok szép táblázat — de ma este inkább pihenjen a fiókban!', sarcastic: '68 dia arról, hogyan lehet 14%-kal növelni a karácsonyi boldogság-mutatót.', savage: 'Tömegpusztító unalom-fegyver — a csapat könyörög, hogy ne indítsd el!' },
        en: { cute: 'Lots of tidy charts — better left tucked away tonight!', sarcastic: '68 slides explaining how to optimize holiday joy by 14% YoY.', savage: 'Weapon of mass boredom — please keep it far from the projector!' },
      },
      lookText: {
        hu: { cute: 'Talán az őszinte köszönőlapok sokkal jobbak lesznek ennél!', sarcastic: 'Még a kivetítő is elfáradt tőle.', savage: 'Dobd a kukába és légy ember!' },
        en: { cute: 'Handwritten thank-you cards will feel so much warmer!', sarcastic: 'Even the projector is begging for mercy.', savage: 'Delete this deck and bring snacks!' },
      },
    },
    handwritten_cards: {
      id: 'handwritten_cards',
      icon: '✉️',
      name: { hu: 'Kézzel Írt Köszönőkártyák', en: 'Handwritten Thank-You Cards' },
      description: {
        hu: { cute: 'Minden kollégának személyes, szívből jövő köszönet!', sarcastic: 'Kiderült, hogy a kemény főnök minden csapattagról tudja, miért fontos!', savage: 'Őszinte hála, nulla HR-süketelés — aranyat ér!' },
        en: { cute: 'Personal, heartfelt gratitude written for every single teammate!', sarcastic: 'Turns out the tough boss actually noticed everyone’s hard work all year!', savage: 'Real human gratitude, zero corporate jargon — pure gold!' },
      },
      lookText: {
        hu: { cute: 'Kombináld friss kürtőskaláccsal!', sarcastic: 'Kombináld a vásári kürtőskaláccsal a táskádban!', savage: 'Kombináld a kürtőskaláccsal!' },
        en: { cute: 'Combine with warm chimney cake!', sarcastic: 'Combine with the market chimney cake in your bag!', savage: 'Combine with chimney cake now!' },
      },
    },
    chimney_cake_tray: {
      id: 'chimney_cake_tray',
      icon: '🥨',
      name: { hu: 'Fahéjas Kürtőskalács-Tál', en: 'Warm Cinnamon Chimney Cake Tray' },
      description: {
        hu: { cute: 'Illatos, frissen sült diós és fahéjas kürtőskalácsok az egész csapatnak!', sarcastic: 'Felsőbejgli áron, céges kártyára — végre valami jobb a száraz pogácsánál!', savage: 'Igazi forró kürtőskalács, amitől az egész iroda tapsolni fog!' },
        en: { cute: 'Steaming walnut and cinnamon Hungarian chimney cakes for the whole team!', sarcastic: 'Paid on the company card — infinitely better than stale conference scones!', savage: 'Piping-hot chimney cake guaranteed to boost morale by 500%!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a kézzel írt kártyákkal!', sarcastic: 'Kombináld a köszönőkártyákkal!', savage: 'Kombináld a kártyákkal!' },
        en: { cute: 'Combine with the handwritten cards!', sarcastic: 'Combine with the thank-you cards in inventory!', savage: 'Combine with the cards now!' },
      },
    },
    human_party_kit: {
      id: 'human_party_kit',
      icon: '🎉',
      name: { hu: 'Valódi Emberi Karácsonyi Buli', en: 'Genuinely Human Holiday Party Kit' },
      description: {
        hu: { cute: 'Meleg kürtőskalács, őszinte kártyák és plusz egy szabadnap minden kollégának!', sarcastic: 'Zéró prezentáció, friss kürtőskalács és valódi köszönet — a csapat nem fog hinni a szemének!', savage: 'A cég történetének legjobb karácsonyi bulija egyetlen dobozban!' },
        en: { cute: 'Warm chimney cakes, heartfelt cards, and an extra paid day off!', sarcastic: 'Zero slides, hot chimney cake, genuine thanks — the office will think it’s a miracle!', savage: 'Greatest corporate Christmas party in Hungarian history!' },
      },
      lookText: {
        hu: { cute: 'Használd a csapatnál az Irodaházban!', sarcastic: 'Vidd vissza a kollégákhoz az Irodaházba!', savage: 'Tálald az Irodaházban!' },
        en: { cute: 'Present this to your team at the Office Tower!', sarcastic: 'Bring this back to the team at the Office Tower!', savage: 'Deploy at the Office Tower!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'handwritten_cards',
      itemB: 'chimney_cake_tray',
      resultItemId: 'human_party_kit',
      consumeInputs: true,
      message: {
        hu: { cute: 'Elkészült a szívhez szóló ünnepi meglepetés az egész csapatnak!', sarcastic: 'Kürtőskalács + őszinte kártyák = igazi főnök-fejlődés!', savage: 'Bumm! PowerPoint félredobva, emberi karácsonyi buli betöltve!' },
        en: { cute: 'A truly heartwarming surprise is ready for the entire team!', sarcastic: 'Chimney cake + real gratitude = peak boss character development!', savage: 'Boom! Slide deck trashed, legendary human office party ready!' },
      },
      effects: {
        setFlags: ['flag_h9_party_kit'],
        meterDelta: { spirit: 14, harmony: 14, stress: -10 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h9_desk_drawer',
      locationId: 'fb_office',
      label: { hu: 'Íróasztal Fiók (Titkos Kártyák)', en: 'Desk Drawer (Hidden Cards)' },
      bounds: { x: 0.14, y: 0.48, w: 0.24, h: 0.26 },
      visualType: 'item',
      icon: '✉️',
      visibleWhen: { missingFlags: ['flag_h9_got_cards'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'A fiókodban ott lapulnak a kézzel írt köszönőlapok, amiket tegnap este írtál!', sarcastic: 'Kicsit szégyellted megmutatni, de tényleg szívből írtad mindegyiket.', savage: 'Vedd elő a kártyákat, főnök — mutasd meg, hogy nem csak Excelből állsz!' },
        en: { cute: 'Your handwritten thank-you cards from last night are tucked inside!', sarcastic: 'You were shy to hand them out, yet every line is genuinely sweet.', savage: 'Grab those cards, boss — prove you’re not a spreadsheet android!' },
      },
      interactText: {
        hu: { cute: 'Elővetted a kézzel írt köszönőlapokat! Szerezz melléjük kürtőskalácsot a Vásárban!', sarcastic: 'Kártyák a zakózsebben! Irány a Felsőbejgli Vásár kürtőskalácsért!', savage: 'Kártyák megvannak — most irány a Vásár kürtőskalácsért!' },
        en: { cute: 'You pulled out the handwritten cards! Grab warm chimney cake at the Market to pair with them!', sarcastic: 'Cards pocketed! Head to Felsőbejgli Market for chimney cake!', savage: 'Cards ready — hit the Christmas Market for chimney cakes!' },
      },
      interactEffects: {
        addItems: ['handwritten_cards'],
        setFlags: ['flag_h9_got_cards'],
        meterDelta: { spirit: 8 },
      },
    },
    {
      id: 'hs_h9_market_cake',
      locationId: 'fb_christmas_market',
      label: { hu: 'Forró Kürtőskalács Sütöde', en: 'Hot Chimney Cake Bakery' },
      bounds: { x: 0.68, y: 0.44, w: 0.24, h: 0.34 },
      visualType: 'stall',
      icon: '🥨',
      visibleWhen: { missingFlags: ['flag_h9_got_cake'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Faszénen sült, gőzölgő fahéjas kürtőskalácsok sorakoznak!', sarcastic: 'Drága, de most egyszer tényleg jó helyre megy a céges keret!', savage: 'Vedd meg az egész tálcát a csapatnak — megérdemlik!' },
        en: { cute: 'Charcoal-baked cinnamon chimney cakes steaming in the winter air!', sarcastic: 'Expensive, yet finally a worthy use of the corporate card!', savage: 'Buy the whole tray for your staff — they survived Q4!' },
      },
      interactText: {
        hu: { cute: 'Megvetted a friss kürtőskalácsokat, és még extra borravalót is adtál a hidegben dolgozó árusnak!', sarcastic: 'Kürtőskalács megvan + kedves borravaló! Kombináld a kártyákkal a táskádban!', savage: 'Tálca kürtőskalács bezsákolva — kombináld a kártyákkal!' },
        en: { cute: 'You bought the fresh chimney cakes and left a generous tip for the freezing baker!', sarcastic: 'Chimney cake secured + warm tip! Combine with your cards in inventory!', savage: 'Chimney cake tray acquired — combine with the thank-you cards!' },
      },
      interactEffects: {
        addItems: ['chimney_cake_tray'],
        setFlags: ['flag_h9_got_cake'],
        meterDelta: { budget: -14, spirit: 10, karma: 12 },
        kindnessPoints: 1,
      },
    },
    {
      id: 'hs_h9_bank_bonus',
      locationId: 'fb_bank',
      label: { hu: 'Banki Pult (Karácsonyi Bónusz)', en: 'Bank Counter (Holiday Bonus)' },
      bounds: { x: 0.36, y: 0.44, w: 0.28, h: 0.3 },
      visualType: 'npc',
      icon: '🏦',
      visibleWhen: { missingFlags: ['flag_h9_approved_bonus'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'Itt hagyhatsz jóvá egy kis extra ünnepi bónuszt és szabadságot a kollégáknak és a bolti eladóknak!', sarcastic: 'Végre egy jó döntés a bankban: karácsonyi bónusz és korai zárás dec. 24-én!', savage: 'Aláírhatod a legendás karácsonyi bónuszt — ettől még a Bejgli is tapsolni fog!' },
        en: { cute: 'Approve a surprise holiday bonus and early Dec 24 finish for your staff and local retail partners!', sarcastic: 'Finally a cheerful trip to the bank: holiday bonuses and closing early on Christmas Eve!', savage: 'Sign the holiday bonus voucher — instant Legend Boss status!' },
      },
      interactText: {
        hu: { cute: 'Jóváhagytad a meglepetés ünnepi bónuszt és a déli zárást dec. 24-én! Új nyom a táblán!', sarcastic: 'Aláírva! A kollégák és még Nóri a hipermarketben is örülni fog a korai zárásnak!', savage: 'Bónusz jóváhagyva! Hivatalosan is te lettél Felsőbejgli legkedveltebb főnöke!' },
        en: { cute: 'You approved the surprise holiday bonus and early Dec 24 closing! New clue pinned!', sarcastic: 'Signed! Both your office team and Nóri at the supermarket benefit from the early closing deal!', savage: 'Bonus approved! Officially crowned Best Boss in Felsőbejgli!' },
      },
      interactEffects: {
        setFlags: ['flag_h9_approved_bonus'],
        discoverClues: ['clue_boss_bonus'],
        meterDelta: { budget: -12, harmony: 14, spirit: 14, karma: 18 },
        kindnessPoints: 2,
      },
    },
    {
      id: 'hs_h9_team_room',
      locationId: 'fb_office',
      label: { hu: 'A Csapat a Tárgyalóban', en: 'The Team in the Conference Room' },
      bounds: { x: 0.56, y: 0.4, w: 0.28, h: 0.36 },
      visualType: 'npc',
      icon: '👥',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'A kollégák mosolyogva várják a karácsonyi koccintást!', sarcastic: 'Tizenkét kolléga félve nézi a kivetítőt, hátha elindítod a 68 diás prezentációt.', savage: 'A csapat retteg a PowerPointtól — lepd meg őket inkább emberi bulival!' },
        en: { cute: 'Your teammates gather warmly for the holiday toast!', sarcastic: 'Twelve coworkers nervously eye the projector hoping you won’t open a 68-slide deck.', savage: 'The staff braces for corporate slides — blow their minds with real warmth!' },
      },
      talkDialogueId: 'dlg_h9_team',
      itemUses: [
        {
          itemId: 'human_party_kit',
          condition: { missingFlags: ['flag_h9_served_party'] },
          message: {
            hu: { cute: 'Kikapcsoltad a kivetítőt, letetted a forró kürtőskalácsot, és kiosztottad a kézzel írt kártyákat — hatalmas ováció!', sarcastic: '„Nincs PowerPoint, van kürtőskalács és plusz szabadnap!” — az egész emelet ujjongott!', savage: 'Álló taps a tárgyalóban! Egyetlen kivetítő sem sérült, mindenki boldog!' },
            en: { cute: 'You switched off the projector, set down hot chimney cakes, and handed out handwritten cards — huge cheers!', sarcastic: '"Zero slides, hot chimney cakes, extra day off!" — the whole floor cheered!', savage: 'Standing ovation in the conference room! Zero corporate cringe, 100% joy!' },
          },
          effects: {
            removeItems: ['human_party_kit'],
            setFlags: ['flag_h9_served_party'],
            meterDelta: { harmony: 18, spirit: 18, stress: -14 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h9_team: {
      id: 'dlg_h9_team',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'team',
          portrait: '👥',
          text: {
            hu: { cute: 'Boldog karácsonyt, főnök! Kezdhetjük az ünnepi összejövetelt?', sarcastic: 'Ööö... főnök, ugye nem lesz hosszú prezentáció a karácsonyi bulin?', savage: 'Mindenki lélegzet-visszafojtva néz rád — PowerPoint vagy valódi buli?' },
            en: { cute: 'Merry Christmas, boss! Ready to start the holiday gathering?', sarcastic: 'Uh... boss, please tell us there isn’t a 68-slide deck before the snacks?', savage: 'Everyone holds their breath — Q4 slides or actual Christmas cheer?' },
          },
          choices: [
            {
              id: 'human_speech',
              condition: { hasFlags: ['flag_h9_served_party'] },
              text: {
                hu: { cute: 'Köszönöm az egész éves munkátokat — most kapcsoljunk ki és ünnepeljünk együtt!', sarcastic: 'Felejtsük el a KPI-okat januárig! Köszönök mindent, csapjunk bele a kürtőskalácsba!', savage: 'Szinergia szünetel! Igazi hősök vagytok, menjetek haza időben a családhoz!' },
                en: { cute: 'Thank you for all your heart this year — let’s unwind and celebrate together!', sarcastic: 'Forget KPIs until January! Thank you for everything — dig into the chimney cake!', savage: 'Synergy canceled! You’re all legends — go enjoy the holidays with your families!' },
              },
              response: {
                hu: { cute: 'Őszinte taps és meleg koccintás — idén te is megtanultál lelassítani!', sarcastic: 'Még a legcinikusabb fejlesztő is elmosolyodott — a legjobb céges karácsony!', savage: 'Teljes irodai diadal! A stresszed nullára zuhant!' },
                en: { cute: 'Warm applause and clinking mugs — you finally learned to slow down too!', sarcastic: 'Even the most jaded engineer grinned — best office party ever!', savage: 'Total office victory! Stress drops to zero!' },
              },
              effects: {
                setFlags: ['flag_h9_human_victory', 'flag_h9_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'launch_slides',
              condition: { missingFlags: ['flag_h9_served_party'] },
              text: {
                hu: { cute: 'Előbb nézzünk meg pár szép éves grafikont!', sarcastic: 'Indítom a 68 diás Q4 Szinergia-prezentációt!', savage: 'Mindenki üljön le: jön a 68 diás Excel-maraton!' },
                en: { cute: 'First let’s review a few tidy annual charts!', sarcastic: 'Launching the 68-slide Q4 Synergy Deck!', savage: 'Buckle up, team: 68 slides of pure Q4 optimization!' },
              },
              response: {
                hu: { cute: 'A harmadik diánál nevetve elaludt valaki, úgyhogy gyorsan átváltottatok teázásra!', sarcastic: 'Hoppá — a 14. diánál megolvadt a kivetítő, és végül mindenki jót nevetett!', savage: 'A kivetítő önként felmondott a 12. diánál — szerencsére volt pogácsa!' },
                en: { cute: 'By slide 3 everyone chuckled and gently steered you toward the warm tea!', sarcastic: 'Oops — the projector mercy-crashed on slide 14 and saved the night!', savage: 'Projector heroically died on slide 12 — everyone laughed it off!' },
              },
              effects: {
                setFlags: ['flag_h9_slide_disaster', 'flag_h9_finale_done', 'flag_finale_triggered'],
                meterDelta: { stress: 18, harmony: -14 },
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
      badgeIcon: '💼',
      title: { hu: 'Titkos Befejezés: A Főnök, Aki Ember Maradt', en: 'Secret Ending: The Boss Who Found His Heart' },
      summary: {
        hu: { cute: 'Kürtőskalács, kézzel írt köszönet és meglepetés karácsonyi bónusz — az egész cég szívből ünnepelt, és még te is időben hazaértél!', sarcastic: 'Kidobtad a PowerPointot, jóváhagytad a bónuszt, és életében először mindenki őszintén szeretett egy céges karácsonyt!', savage: 'KPI Károly legendás megváltása! Zéró túlóra, maximális tisztelet, forró kürtőskalács!' },
        en: { cute: 'Warm chimney cake, handwritten thanks, and a surprise holiday bonus — the whole company cheered and you even made it home early!', sarcastic: 'Trashed the slide deck, approved the bonus, and threw the first corporate party in history people actually loved!', savage: 'Iconic redemption arc! Zero overtime, maximum respect, steaming chimney cakes!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Munkahelyi Grincsből kedves vezető!', sarcastic: 'Szép pálfordulás!', savage: 'Profi megváltás!' }, en: { cute: 'Office Grinch turned warm leader!', sarcastic: 'Great turnaround!', savage: 'Elite redemption!' } },
        balanced: { hu: { cute: 'Igazi csapat-ünnep!', sarcastic: 'Tökéletes egyensúly!', savage: '10/10 főnök!' }, en: { cute: 'True team celebration!', sarcastic: 'Ideal balance!', savage: '10/10 Boss!' } },
        saint: { hu: { cute: 'Szent szívű főnök!', sarcastic: 'A dolgozók védőszentje!', savage: 'Arany főnök!' }, en: { cute: 'Saintly boss!', sarcastic: 'Patron saint of bonuses!', savage: 'Gold-star boss!' } },
      },
      unlocksHeroIds: ['hero_13_retail_worker'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: Nóri, a Bolti Eladó!', sarcastic: 'Feloldva: Nóri, a kiskereskedelem hőse!', savage: 'Feloldva: a Bolti Eladó!' },
        en: { cute: 'Unlocked: Nóri, the Retail Worker!', sarcastic: 'Unlocked: Nóri on the other side of the rush!', savage: 'Unlocked: The Retail Worker!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🎉',
      title: { hu: 'Szívhez Szóló: Buli Prezentáció Nélkül', en: 'Heart-Warming: Party Without Slides' },
      summary: {
        hu: { cute: 'A kürtőskalács és a kézzel írt kártyák bearanyozták az estét!', sarcastic: 'Nulla diavetítés, sok nevetés — győzelem!', savage: 'Kiváló céges karácsony!' },
        en: { cute: 'Chimney cakes and handwritten cards made everyone’s night!', sarcastic: 'Zero slides, endless laughs — huge win!', savage: 'Top-tier office Christmas!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép este!', sarcastic: 'Jó húzás!', savage: 'Megvan!' }, en: { cute: 'Warm evening!', sarcastic: 'Good call!', savage: 'Nice!' } },
        balanced: { hu: { cute: 'Remek hangulat!', sarcastic: 'Klasszikus győzelem!', savage: 'Profi!' }, en: { cute: 'Great vibes!', sarcastic: 'Classic win!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Nagyon figyelmes!', sarcastic: 'Szent vezető!', savage: 'Arany karma!' }, en: { cute: 'So thoughtful!', sarcastic: 'Saint leader!', savage: 'Gold karma!' } },
      },
      unlocksHeroIds: ['hero_13_retail_worker'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Bolti Eladó!', sarcastic: 'Feloldva: a Bolti Eladó!', savage: 'Feloldva: a Bolti Eladó!' },
        en: { cute: 'Unlocked: The Retail Worker!', sarcastic: 'Unlocked: The Retail Worker!', savage: 'Unlocked: The Retail Worker!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '📊',
      title: { hu: 'Túlélve: Céges Koccintás Kipipálva', en: 'Survived: Office Toast Complete' },
      summary: {
        hu: { cute: 'Kellemes ünnepi koccintás volt a kollégákkal!', sarcastic: 'A céges karácsony lezajlott, mindenki hazaért!', savage: 'Q4 lezárva!' },
        en: { cute: 'A pleasant holiday toast with the team!', sarcastic: 'Office party completed, everyone made it home!', savage: 'Q4 closed!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Korrekt!', sarcastic: 'Megvolt!', savage: 'Kész!' }, en: { cute: 'Tidy!', sarcastic: 'Done!', savage: 'Closed!' } },
        balanced: { hu: { cute: 'Szép ünnep!', sarcastic: 'Stabil!', savage: 'Oké!' }, en: { cute: 'Nice holiday!', sarcastic: 'Solid!', savage: 'Good!' } },
        saint: { hu: { cute: 'Jó szív!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Kind heart!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: ['hero_13_retail_worker'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Bolti Eladó!', sarcastic: 'Feloldva: a Bolti Eladó!', savage: 'Feloldva: a Bolti Eladó!' },
        en: { cute: 'Unlocked: The Retail Worker!', sarcastic: 'Unlocked: The Retail Worker!', savage: 'Unlocked: The Retail Worker!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: 68 Diás Kivetítő-Olvadás', en: 'Disaster: 68-Slide Projector Meltdown' },
      summary: {
        hu: { cute: 'A kivetítő megadta magát, de legalább együtt nevettetek és rendeltetek forró teát!', sarcastic: 'A 14. diánál füstölni kezdett a kivetítő — a csapat hősként ünnepelte a gépet!', savage: 'PowerPoint-katasztrófa, 100% irodai röhögés!' },
        en: { cute: 'The projector gave up, so everyone laughed and shared warm tea instead!', sarcastic: 'Projector heroically gave out on slide 14 — team cheered louder than ever!', savage: 'PowerPoint meltdown turned into peak office comedy!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Jövőre kürtőskalács!', sarcastic: 'Tanulságos!', savage: 'Káosz!' }, en: { cute: 'Chimney cake next year!', sarcastic: 'Lesson learned!', savage: 'Chaos!' } },
        balanced: { hu: { cute: 'Jót nevettetek!', sarcastic: 'Vicces emlék!', savage: 'Legendás!' }, en: { cute: 'Great laughs!', sarcastic: 'Funny memory!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Jó szívvel vették!', sarcastic: 'Karma mentette!', savage: 'Szent baki!' }, en: { cute: 'Taken with love!', sarcastic: 'Karma saved it!', savage: 'Saintly slip!' } },
      },
      unlocksHeroIds: ['hero_13_retail_worker'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Bolti Eladó!', sarcastic: 'Feloldva: a Bolti Eladó!', savage: 'Feloldva: a Bolti Eladó!' },
        en: { cute: 'Unlocked: The Retail Worker!', sarcastic: 'Unlocked: The Retail Worker!', savage: 'Unlocked: The Retail Worker!' },
      },
    },
  },
  resolveEnding({ flags }) {
    if (flags.includes('flag_h9_slide_disaster')) return 'disaster';
    if (flags.includes('flag_h9_human_victory') && flags.includes('flag_h9_approved_bonus')) return 'secret';
    if (flags.includes('flag_h9_human_victory')) return 'heartwarming';
    return 'survived';
  },
};
