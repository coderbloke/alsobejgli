import type { HeroStory } from '../../types/game';

export const HERO_02_STORY: HeroStory = {
  heroId: 'hero_02_exhausted_parent',
  introNarrator: {
    hu: {
      cute: 'Szia! Én vagyok a családi bejgli. Ma Gábor, a fáradt, de végtelenül szerető szülő bőrébe bújsz: mentsd ki a csomagot a postáról, csomagolj titokban a mosókonyhában, és szólaltasd meg a Jézuska-csengőt!',
      sarcastic: 'Jó reggelt, kialvatlan szülő! Igen, megint a megátkozott bejgli beszél. A küldetésed: túlélni a 184-es postai sorszámot, elterelni két túlpörgött gyereket december 24-én, és úgy tenni, mintha Jézuska hozta volna a LEGO-t.',
      savage: 'Három óra alvás, hideg kávé és egy eltűnt LEGO-csomag a postán — üdv a magyar szülők decemberében! A megátkozott bejgli drukkol neked, csak ne ébreszd fel a gyerekeket fűrészelés közben!',
    },
    en: {
      cute: 'Hello! It’s the family beigli again. Today you step into the boots of an exhausted, loving parent: rescue the toy parcel from the post office, wrap gifts secretly in the laundry room, and ring the Jézuska bell!',
      sarcastic: 'Morning, sleep-deprived parent! Your cursed pastry narrator is back. Mission: survive ticket #184 at the Hungarian post office, distract two sugar-fueled kids on Dec 24, and deliver the Jézuska miracle.',
      savage: 'Three hours of sleep, lukewarm espresso, and a missing LEGO parcel trapped at the post office — welcome to Hungarian parenting in December! Keep the saw quiet or the Jézuska cover is blown!',
    },
  },
  startingItems: ['espresso_mug', 'post_slip'],
  goals: [
    {
      id: 'goal_h2_parcel',
      title: { hu: 'Mentsd ki a LEGO-csomagot a Postáról', en: 'Rescue the toy parcel from the Post Office' },
      hint: {
        hu: {
          cute: 'Menj a Postára, add oda az értesítőt a kedves postásnéninek, és nézz körül!',
          sarcastic: 'Irány a Posta! Használd a sárga értesítőt a pulton — és ne vegyél húsz kaparós sorsjegyet!',
          savage: 'Vágj neki a Postának az értesítővel, és éld túl a sorszám-apokalipszist!',
        },
        en: {
          cute: 'Head to the Post Office, hand your yellow slip to the clerk, and look around!',
          sarcastic: 'Visit the Post Office and use your yellow pickup slip at the counter — resist the lottery upsell.',
          savage: 'Brave the Post Office queue with your slip and extract the toy box alive!',
        },
      },
      completedWhen: { hasFlags: ['flag_h2_parcel_claimed'] },
    },
    {
      id: 'goal_h2_wrap',
      title: { hu: 'Csomagold be titokban az ajándékot a Mosókonyhában', en: 'Secretly wrap the gift in the Shared Laundry Room' },
      hint: {
        hu: {
          cute: 'Nézz szét a Közös Mosókonyha polcán csomagolópapírért, majd kombináld a LEGO-dobozzal!',
          sarcastic: 'A Mosókonyha felső polcán Irénke néni vész-csomagolópapírt rejtett el. Kombináld a játékkal a táskádban!',
          savage: 'Lépj le a Mosókonyhába csomagolópapírért, aztán kombináld a LEGO-val, mielőtt a gyerekek meglátják!',
        },
        en: {
          cute: 'Check the Shared Laundry Room shelf for spare wrapping paper, then combine it with the toy box!',
          sarcastic: 'Grab Grandma’s emergency gift wrap in the Laundry Room and combine it with the LEGO box in your bag.',
          savage: 'Raid the basement Laundry Room for wrap and combine it with the toy box before the kids bust you!',
        },
      },
      completedWhen: { hasFlags: ['flag_h2_gift_wrapped'] },
    },
    {
      id: 'goal_h2_bell',
      title: { hu: 'Tedd a csomagot a fa alá és csengess Jézuskának', en: 'Place the gift & ring the Jézuska bell at home' },
      hint: {
        hu: {
          cute: 'Menj vissza a Panel Lépcsőházba, tedd le a becsomagolt ajándékot és indítsd a szentestét!',
          sarcastic: 'Vissza a Panel Lépcsőházba: ajándék a nappali ajtajához, gyerekek elterelve, csengőszó!',
          savage: 'Sprint vissza a panelba: dobd be a csomagot és rázd meg azt a kis csengőt!',
        },
        en: {
          cute: 'Return to the Panel Staircase, deliver the wrapped gift, and ring the Christmas Eve bell!',
          sarcastic: 'Back to the Panel Staircase: stash the wrapped gift, distract the kids, and cue the Jézuska bell.',
          savage: 'Hustle back to the panel block, drop the gift, and pull off the Jézuska illusion!',
        },
      },
      completedWhen: { hasFlags: ['flag_h2_finale_done'] },
    },
  ],
  items: {
    espresso_mug: {
      id: 'espresso_mug',
      icon: '☕',
      name: { hu: 'Dupla Eszpresszó Termoszban', en: 'Double Espresso Thermos' },
      description: {
        hu: {
          cute: 'Finom, illatos kávé, ami frissen tart a decemberi rohanásban.',
          sarcastic: 'Az egyetlen ok, amiért még tudod a saját nevedet december 24-én.',
          savage: 'Kőkemény fekete életelixír — három óra alvás után ez tartja benned a lelket.',
        },
        en: {
          cute: 'Warm, fragrant coffee keeping you bright through December errands.',
          sarcastic: 'The sole chemical barrier between you and napping on the post office floor.',
          savage: 'Industrial-strength dark roast keeping a three-hours-sleep parent upright.',
        },
      },
      lookText: {
        hu: {
          cute: 'Még jó meleg — talán egy másik fáradt szülőnek is jól jönne belőle!',
          sarcastic: 'Ha megosztod valakivel a pláza parkolójában, az biztosan jó karmát hoz.',
          savage: 'Fél termosz még maradt — megőrizheted magadnak, vagy megmenthetsz vele egy bajtársat.',
        },
        en: {
          cute: 'Still steaming warm — another tired parent might really appreciate a cup!',
          sarcastic: 'Still half full — sharing caffeine in December is practically sainthood.',
          savage: 'Liquid gold. Hoard it or rescue another zombie parent in the mall lot.',
        },
      },
    },
    post_slip: {
      id: 'post_slip',
      icon: '📄',
      name: { hu: 'Sárga Postai Értesítő', en: 'Yellow Post Notice Slip' },
      description: {
        hu: {
          cute: 'Értesítő a gyerekek áhított építőkocka-csomagjáról!',
          sarcastic: 'A híres sárga cetli: „Nem találtuk otthon” — pedig egész délelőtt otthon ültél.',
          savage: 'A klasszikus sárga papír, amit a postás nindzsa-módban dobott be csöngetés nélkül.',
        },
        en: {
          cute: 'Pickup notice for the kids’ dream building-block parcel!',
          sarcastic: 'Hungary’s famous yellow post slip: "Recipient not home" — dropped silently while you sat two meters from the door.',
          savage: 'The cursed yellow slip: zero doorbell ring, instant mandatory quest to the post-office queue.',
        },
      },
      lookText: {
        hu: {
          cute: 'Vidd el a Postára, hogy átvehesd a csomagot!',
          sarcastic: 'Csak ma 16:00-ig vehető át — irány a Posta!',
          savage: 'Add le a Postán, mielőtt visszaküldik az Északi-sarkra!',
        },
        en: {
          cute: 'Bring this to the Post Office counter to claim the parcel!',
          sarcastic: 'Take it to the Post Office before they ship it back to Lapland.',
          savage: 'Hand this over at the Post Office before closing time!',
        },
      },
    },
    lego_parcel: {
      id: 'lego_parcel',
      icon: '🧱',
      name: { hu: 'Űrhajós Építőkocka-szett', en: 'Spaceship Brick Set' },
      description: {
        hu: {
          cute: 'A gyerekek álomajándéka — még be kell csomagolni, mielőtt meglátják!',
          sarcastic: 'Ezerkétszáz apró műanyag tégla, amire biztosan mezítláb lépsz majd januárban.',
          savage: 'Szent Grál megszerezve! Csak csomagold be a mosókonyhában, különben oda a Jézuska-varázs!',
        },
        en: {
          cute: 'The kids’ dream holiday gift — just needs festive wrapping before they peek!',
          sarcastic: 'Twelve hundred tiny bricks destined to ambush your bare heels in January.',
          savage: 'Mission cargo secured! Wrap it secretly in the laundry room before the kids spot the box!',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld csomagolópapírral a táskádban!',
          sarcastic: 'Meztelen dobozzal nem mehetsz haza — szerezz csomagolópapírt a mosókonyhából!',
          savage: 'Csomagolás nélkül lebuksz két másodperc alatt. Kombináld csomagolópapírral!',
        },
        en: {
          cute: 'Combine this with wrapping paper in your bag!',
          sarcastic: 'Needs wrapping paper from the Laundry Room — combine them in your inventory.',
          savage: 'Don’t carry an unwrapped toy box past two eagle-eyed kids! Combine with wrapping paper!',
        },
      },
    },
    grandma_wrap: {
      id: 'grandma_wrap',
      icon: '🎀',
      name: { hu: 'Irénke néni Arany Csomagolópapírja', en: 'Grandma’s Gold Gift Wrap' },
      description: {
        hu: {
          cute: 'Csillogó arany papír és piros szalag — még ragasztószalag is van hozzá!',
          sarcastic: 'A nagymama titkos mosókonyhai tartalékából: csillogó papír és olyan erős cellux, amit csak fűrésszel lehet nyitni.',
          savage: 'Vészhelyzeti arany csomagolópapír egy kis cetlivel: „Tudtam, hogy elfelejted, Gábor! — Irénke néni.”',
        },
        en: {
          cute: 'Sparkling gold paper, red ribbon, and tape — everything you need!',
          sarcastic: 'From Grandma’s hidden basement depot, complete with industrial-strength ribbon.',
          savage: 'Emergency gold wrap tagged: "Knew you’d run out, Gabe! — Grandma Irénke."',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld az űrhajós dobozzal a táskádban!',
          sarcastic: 'Tökéletes a LEGO-dobozhoz — kombináld őket!',
          savage: 'Csapj rá a LEGO-dobozzal a táskádban, és megvan a tökéletes álca!',
        },
        en: {
          cute: 'Combine with the spaceship box in your bag!',
          sarcastic: 'Combine with the brick box in inventory for instant Jézuska magic.',
          savage: 'Combine with the toy box right now and seal the deal!',
        },
      },
    },
    wrapped_jezuska_gift: {
      id: 'wrapped_jezuska_gift',
      icon: '🎁',
      name: { hu: 'Jézuska-kész Ajándékcsomag', en: 'Jézuska-Ready Gift Parcel' },
      description: {
        hu: {
          cute: 'Gyönyörűen becsomagolt ajándék, masnival a tetején!',
          sarcastic: 'Csak kicsit gyűrött a sarka, de a gyerekek három másodperc alatt széttépik úgyis.',
          savage: 'Tökéletes szülői bűvésztrükk — irány a panel, csengőszóra fel!',
        },
        en: {
          cute: 'Lovingly wrapped with a gleaming red bow on top!',
          sarcastic: 'Slightly crooked tape on one corner, yet guaranteed to spark pure joy.',
          savage: 'Certified parental stealth masterpiece — bring it home for the Jézuska bell!',
        },
      },
      lookText: {
        hu: {
          cute: 'Vidd vissza a Panel Lépcsőházba, és tedd az ajtó elé a meglepetéshez!',
          sarcastic: 'Már csak haza kell csempészni a lépcsőházba!',
          savage: 'Használd a lakásajtón a Panel Lépcsőházban!',
        },
        en: {
          cute: 'Bring it back to the Panel Staircase for the big Christmas Eve surprise!',
          sarcastic: 'Smuggle this back to your apartment door in the Panel Staircase.',
          savage: 'Use this on your flat door in the Panel Staircase!',
        },
      },
    },
    mikulas_choco: {
      id: 'mikulas_choco',
      icon: '🍫',
      name: { hu: 'Extra Csokimikulás', en: 'Extra Chocolate Mikulás' },
      description: {
        hu: {
          cute: 'Fényes fóliás csokimikulás — tökéletes meglepetés egy kis csizmába!',
          sarcastic: 'Valódi tejcsoki, nem a régi kakaós masszás fajta — igazi kincs!',
          savage: 'Prémium csokimikulás, amivel garantáltan elnyered a gyerekek és a karma áldását.',
        },
        en: {
          cute: 'Foil-wrapped chocolate Santa — perfect surprise for a polished windowsill boot!',
          sarcastic: 'Actual milk chocolate, not the waxy 1994 knockoff — pure December gold.',
          savage: 'Top-shelf chocolate Mikulás ready to make a kid’s entire week.',
        },
      },
      lookText: {
        hu: {
          cute: 'Tedd a szomszéd kislány ablakpárkányán álló kis csizmába!',
          sarcastic: 'Ha bedobod a lépcsőházi ablakban lévő kis csizmába, tuti mosolyt csalsz valaki arcára.',
          savage: 'Rejtett kedvesség-lehetőség a lépcsőházi ablak csizmájánál!',
        },
        en: {
          cute: 'Tuck it into the little boot on the stairwell windowsill!',
          sarcastic: 'Drop this into the neighbor kid’s Mikulás boot in the staircase for warm karma.',
          savage: 'Hidden kindness play: slip it into the polished boot back in the stairwell!',
        },
      },
    },
  },
  combineRules: [
    {
      itemA: 'lego_parcel',
      itemB: 'grandma_wrap',
      resultItemId: 'wrapped_jezuska_gift',
      consumeInputs: true,
      message: {
        hu: {
          cute: 'Ügyesen becsomagoltad az űrhajót arany papírba — igazi Jézuska-varázslat!',
          sarcastic: 'Hat méter cellux és egy hősies ollócsata után elkészült a Jézuska-kompatibilis ajándék!',
          savage: 'Bumm! Becsomagolva, megmasnizva, nulla gyanús ujjlenyomat — a Jézuska-fedősztori biztonságban!',
        },
        en: {
          cute: 'You neatly wrapped the spaceship in gold paper — pure Jézuska magic!',
          sarcastic: 'Six meters of tape later, the Jézuska-ready parcel looks genuinely miraculous!',
          savage: 'Boom! Wrapped, bowed, zero parental fingerprints — operation Jézuska is a go!',
        },
      },
      effects: {
        setFlags: ['flag_h2_gift_wrapped'],
        meterDelta: { stress: -10, spirit: 12, harmony: 8 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    // === PANEL STAIRCASE ===
    {
      id: 'hs_h2_flat_door',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Saját Lakásajtó (Gyerekek bent!)', en: 'Your Flat Door (Kids Inside!)' },
      bounds: { x: 0.44, y: 0.36, w: 0.22, h: 0.38 },
      visualType: 'door',
      icon: '🔔',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Bent izgatott kuncogás hallatszik — alig várják a kis csengő hangját!',
          sarcastic: 'Az ajtó mögül hallatszik: „Apa, mikor jön már a Jézuska?!” — ne nyiss be üres kézzel!',
          savage: 'Két túlpörgött gyerek lesi a kulcslyukat — csak becsomagolt ajándékkal közelíts!',
        },
        en: {
          cute: 'Excited giggles echo from inside — they are eagerly awaiting the little Jézuska bell!',
          sarcastic: 'Behind the door: "Dad, did Jézuska bring the tree yet?!" Do not go in empty-handed.',
          savage: 'Two hyper kids on high alert behind the peephole — approach only with wrapped loot!',
        },
      },
      talkDialogueId: 'dlg_h2_family_door',
      itemUses: [
        {
          itemId: 'wrapped_jezuska_gift',
          condition: { missingFlags: ['flag_h2_gift_delivered'] },
          message: {
            hu: {
              cute: 'Hangtalanul becsempészted az arany csomagot a fa alá, amíg a gyerekek a hóesést nézték az ablakból!',
              sarcastic: 'Nindzsa-szülő hadművelet sikeres! A csomag a fa alatt van, a gyerekek semmit sem vettek észre!',
              savage: 'Kommandós-szintű lopakodás: az ajándék a fa alatt, zéró lebukás — most már csöngethetsz!',
            },
            en: {
              cute: 'You quietly slipped the gold parcel under the tree while the kids watched snowflakes at the window!',
              sarcastic: 'Stealth parenting rank S! Parcel planted under the tree with zero detection!',
              savage: 'Spec-ops dad maneuver complete: gift deployed, cover intact — talk to the door to ring the bell!',
            },
          },
          effects: {
            removeItems: ['wrapped_jezuska_gift'],
            setFlags: ['flag_h2_gift_delivered'],
            meterDelta: { spirit: 14, harmony: 12, stress: -12 },
          },
        },
      ],
    },
    {
      id: 'hs_h2_mikulas_boot',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Fényesre pucolt kis csizma', en: 'Polished Little Mikulás Boot' },
      bounds: { x: 0.14, y: 0.56, w: 0.18, h: 0.18 },
      visualType: 'item',
      icon: '👢',
      defaultVerb: 'look',
      lookText: {
        hu: {
          cute: 'A szomszéd kisgyerek ragyogóra pucolta a csizmáját az ablakban Mikulásra!',
          sarcastic: 'A szomszéd kislány tükörfényesre pucolta a csizmáját — egy kis extra csoki csodát tenne vele!',
          savage: 'Olyan fényesre van pucolva ez a kis csizma, hogy még a Krampusz is megsajnálná.',
        },
        en: {
          cute: 'The neighbor child polished this little boot spotless for Dec 6 Mikulás!',
          sarcastic: 'Shined to mirror perfection for Hungarian Mikulás Day — an extra chocolate would make their morning.',
          savage: 'Polished so hard you can see your tired eye-bags in the leather. Prime kindness target!',
        },
      },
      itemUses: [
        {
          itemId: 'mikulas_choco',
          condition: { missingFlags: ['flag_h2_filled_boot'] },
          message: {
            hu: {
              cute: 'Finoman becsúsztattad az extra csokimikulást a kis csizmába — milyen öröm lesz reggel!',
              sarcastic: 'Titkos Mikulás-akció! Egy plusz csoki a szomszéd csizmájába — a Bejgli büszke rád!',
              savage: 'Bedobtad a prémium csokit a kis csizmába, és a saját stresszedből is leolvadt tíz pont!',
            },
            en: {
              cute: 'You gently tucked the extra chocolate Mikulás into the little boot — pure morning joy ahead!',
              sarcastic: 'Secret Mikulás boost! Hidden kindness rewarded with a big wave of holiday warmth.',
              savage: 'Stealth chocolate drop executed — stress drops and your karma meter beams!',
            },
          },
          effects: {
            removeItems: ['mikulas_choco'],
            setFlags: ['flag_h2_filled_boot'],
            meterDelta: { stress: -10, spirit: 12, karma: 16 },
            kindnessPoints: 1,
          },
        },
      ],
    },

    // === POST OFFICE ===
    {
      id: 'hs_h2_post_counter',
      locationId: 'ab_post_office',
      label: { hu: 'Postai Csomagpult (#184)', en: 'Post Office Counter (#184)' },
      bounds: { x: 0.24, y: 0.42, w: 0.26, h: 0.34 },
      visualType: 'npc',
      icon: '📮',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'A sorszámkijelző lassan halad, de a postásnéni mindenkinek kedvesen segít!',
          sarcastic: 'Sorszám: 184. Most hívják: 012. A pulton karácsonyi bélyegek és háromféle kaparós sorsjegy sorakozik.',
          savage: 'A magyar posta decemberben: ahol az idő megáll, a sorszám lassú, de a sorsjegy-ajánlat villámgyors.',
        },
        en: {
          cute: 'The queue ticks steadily while the postal clerk helps everyone warmly!',
          sarcastic: 'Ticket #184, now serving #012. Yes, Hungarian post offices really do sell scratch-off lottery tickets.',
          savage: 'December post-office boss fight: queue ticket #184 versus your dwindling sanity.',
        },
      },
      talkDialogueId: 'dlg_h2_post_clerk',
      itemUses: [
        {
          itemId: 'post_slip',
          condition: { missingFlags: ['flag_h2_parcel_claimed'] },
          message: {
            hu: {
              cute: 'Átadtad a sárga értesítőt — a postásnéni mosolyogva kihozta az űrhajós építőkocka-dobozt!',
              sarcastic: 'Kivártad a sort, ellenálltál a kaparós sorsjegynek, és megkaptad a hőn áhított LEGO-dobozt!',
              savage: 'Túlélted a #184-es sort! Az űrhajós doboz a kezedben — győzelem!',
            },
            en: {
              cute: 'You handed over the yellow slip and received the coveted spaceship brick box with a smile!',
              sarcastic: 'You survived queue #184, declined three lottery tickets, and claimed the LEGO box!',
              savage: 'Queue boss defeated! Spaceship brick box secured without losing your mind!',
            },
          },
          effects: {
            removeItems: ['post_slip'],
            addItems: ['lego_parcel'],
            setFlags: ['flag_h2_parcel_claimed'],
            unlockAchievements: ['queue_survivor'],
            meterDelta: { stress: 6, spirit: 8 },
            advanceGoal: true,
          },
        },
      ],
    },
    {
      id: 'hs_h2_celestial_parcel',
      locationId: 'ab_post_office',
      label: { hu: 'Arany Pecsétes Különös Csomag', en: 'Glowing Gold-Sealed Parcel' },
      bounds: { x: 0.62, y: 0.48, w: 0.22, h: 0.26 },
      visualType: 'item',
      icon: '✨',
      visibleWhen: { missingFlags: ['flag_h2_inspected_celestial'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Egy halványan fénylő csomag hever a polcon: „Feladó: Mennyei Ajándéklogisztikai Osztály”.',
          sarcastic: 'Egy hófehér tollpihe lóg ki a pecsét alól. Úgy tűnik, Jézuska angyal-gyakornoka is a postán akadt el!',
          savage: 'Még az égiek csomagja is beszorult az alsóbejgli postára! Ezt tűzd fel a parafatáblára!',
        },
        en: {
          cute: 'A softly glowing parcel sits on the counter: "From: Celestial Gift Logistics Dept."',
          sarcastic: 'A glowing feather peeks under the wax seal — even Jézuska’s Angel Intern got stuck in this queue!',
          savage: 'Heaven’s own express parcel trapped behind ticket #184 — pin this to the Secrets board!',
        },
      },
      interactText: {
        hu: {
          cute: 'Feljegyezted a különös mennyei csomagot a Szomszédsági Titkok táblára!',
          sarcastic: 'Új nyom a parafatáblán! Úgy látszik, valaki odafentről is figyeli Alsóbejglit.',
          savage: 'Mennyei Logisztika lebukva a postán — nyom rögzítve a parafatáblán!',
        },
        en: {
          cute: 'You pinned the mysterious celestial parcel note to your Neighborhood Secrets board!',
          sarcastic: 'New corkboard clue! Looks like Celestial Gift Logistics is auditing Alsóbejgli.',
          savage: 'Celestial parcel logged on the corkboard — the neighborhood plot thickens!',
        },
      },
      interactEffects: {
        setFlags: ['flag_h2_inspected_celestial'],
        discoverClues: ['clue_post_office_parcel'],
        meterDelta: { spirit: 8 },
      },
    },

    // === SHARED LAUNDRY ROOM ===
    {
      id: 'hs_h2_laundry_shelf',
      locationId: 'ab_panel_laundry',
      label: { hu: 'Felső Polc (Titkos Készlet)', en: 'Top Shelf (Secret Stash)' },
      bounds: { x: 0.64, y: 0.34, w: 0.26, h: 0.36 },
      visualType: 'item',
      icon: '🎀',
      visibleWhen: { missingFlags: ['flag_h2_found_wrap'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A régi szánkók mögött csillogó arany csomagolópapír és egy kedves üzenet bújik meg!',
          sarcastic: 'Irénke néni titkos vészhelyzeti szülő-mentő készlete a mosópor mögött!',
          savage: 'A panelház árnyék-parancsnoksága: tartalék csomagolópapír, szalag és egy extra csokimikulás!',
        },
        en: {
          cute: 'Behind the vintage sleds sits sparkling gold wrapping paper and a sweet note!',
          sarcastic: 'Grandma Irénke’s secret basement parent-rescue kit hidden behind the detergent!',
          savage: 'Grandma’s covert logistics stash: gold wrap, tape, AND a bonus chocolate Mikulás!',
        },
      },
      interactText: {
        hu: {
          cute: 'Megtaláltad Irénke néni tartalék arany csomagolópapírját és egy extra csokimikulást! Új nyom a táblán!',
          sarcastic: 'Elvetted a vész-csomagolópapírt és a plusz csokimikulást — Irénke néni tényleg mindent előre lát!',
          savage: 'Kifosztottad a nagymama titkos bázisát (engedéllyel!): csomagolópapír + extra csoki + új nyom!',
        },
        en: {
          cute: 'You found Grandma’s gold wrapping paper and a spare chocolate Mikulás! New clue pinned!',
          sarcastic: 'Scored emergency gift wrap plus a bonus chocolate Mikulás — Grandma truly runs this block!',
          savage: 'Looted Grandma’s secret bunker: gold wrap + chocolate Mikulás + corkboard clue!',
        },
      },
      interactEffects: {
        addItems: ['grandma_wrap', 'mikulas_choco'],
        setFlags: ['flag_h2_found_wrap'],
        discoverClues: ['clue_laundry_stash'],
        meterDelta: { stress: -6, spirit: 6 },
      },
    },

    // === FELSŐBEJGLI MALL PARKING ===
    {
      id: 'hs_h2_fellow_parent',
      locationId: 'fb_mall_parking',
      label: { hu: 'Kimerült Apuka a Parkolóban', en: 'Exhausted Dad in Parking Lot' },
      bounds: { x: 0.34, y: 0.48, w: 0.24, h: 0.32 },
      visualType: 'npc',
      icon: '🚗',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Egy másik fáradt szülő nézi a parkolóórát és a hóesést — jól jönne neki egy kedves szó vagy meleg kávé!',
          sarcastic: 'Bajtárs a december 23-i lövészárokból: üres szemmel bámulja a befagyott csomagtartót.',
          savage: 'Teljesen kiégett apuka-kolléga, aki már negyven perce keresi, hová parkolt.',
        },
        en: {
          cute: 'Another tired parent stands by the snowy cars — a warm coffee or kind word would brighten their day!',
          sarcastic: 'A fellow soldier from the Dec 23 shopping trenches staring blankly at a frozen trunk.',
          savage: 'A shell-shocked dad who has spent 40 minutes forgetting which level he parked on.',
        },
      },
      talkDialogueId: 'dlg_h2_mall_dad',
      itemUses: [
        {
          itemId: 'espresso_mug',
          condition: { missingFlags: ['flag_h2_shared_coffee'] },
          message: {
            hu: {
              cute: 'Megosztottad vele a meleg kávédat! Hálából átadta neked a tökéletes parkolóhelyét és egy tartalék kis csengőt!',
              sarcastic: 'A szülői szolidaritás csodája: egy csésze kávéért megkaptad a legjobb kijárati helyet és egy ezüst Jézuska-csengőt!',
              savage: 'Koffein-diplomácia 10/10! Azonnal visszatért belé az élet, és megosztotta veled a titkos kijáratot!',
            },
            en: {
              cute: 'You shared your warm espresso! Gratefully, he gave you his front-row exit spot and a spare silver Jézuska bell!',
              sarcastic: 'Parental solidarity unlocked! One cup of espresso earned you an instant parking shortcut and a silver Jézuska bell!',
              savage: 'Caffeine brotherhood! He snapped back to life and hooked you up with the golden Jézuska bell!',
            },
          },
          effects: {
            removeItems: ['espresso_mug'],
            setFlags: ['flag_h2_shared_coffee', 'flag_h2_silver_bell'],
            meterDelta: { stress: -14, spirit: 14, karma: 18 },
            kindnessPoints: 1,
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h2_post_clerk: {
      id: 'dlg_h2_post_clerk',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'post_clerk',
          portrait: '📮',
          text: {
            hu: {
              cute: 'Jó napot! Csomagért jött? Adja csak ide a sárga értesítőt a táskájából!',
              sarcastic: 'Száznyolcvannégyes! Csomag lesz, vagy kér mellé egy ünnepi kaparós sorsjegyet is?',
              savage: 'Következő! Értesítőt kérem — és mielőtt megkérdezi: igen, akciós a karácsonyi kaparós!',
            },
            en: {
              cute: 'Hello! Picking up a holiday parcel? Just hand me the yellow slip from your bag!',
              sarcastic: 'Ticket 184! Hand over your yellow slip — and can I interest you in a festive scratch-off ticket?',
              savage: 'Next! Show me the yellow slip — and yes, by Hungarian law I must offer you a lottery ticket!',
            },
          },
          choices: [
            {
              id: 'use_uncle_clue_shortcut',
              condition: {
                hasClues: ['clue_uncle_receipt'],
                missingFlags: ['flag_h2_parcel_claimed'],
              },
              unlockedByClueId: 'clue_uncle_receipt',
              text: {
                hu: {
                  cute: 'Béla bácsi említette, hogy már félretették a lépcsőházi csomagokat!',
                  sarcastic: 'Láttam Béla bácsi nyugtáját a piacon — ő tényleg elintézte a ház csomagjait is?',
                  savage: 'B.B. küldött a panelházból! Előre kifizette az expressz kiadást, igaz?',
                },
                en: {
                  cute: 'Uncle Béla mentioned the panel block parcels were already set aside!',
                  sarcastic: 'I saw Uncle Béla’s secret receipt — did he prepay the express shelf for our block too?',
                  savage: 'Sent by "B.B." from the panel block — heard he secretly handled our express pickup!',
                },
              },
              response: {
                hu: {
                  cute: 'Jaj, tényleg! Béla bácsi csendben kifizette az elsőbbségi kiadást — itt is van a csomagja sorban állás nélkül!',
                  sarcastic: 'Pszt, ne áruld el neki, hogy elmondtam! A morcos Béla bácsi tényleg kifizette a soron kívüli kiadást — tessék a csomag!',
                  savage: 'Az öreg Béla bácsi megint titokban jótékonykodott! Tessék a LEGO-doboz nulla stresszel!',
                },
                en: {
                  cute: 'Oh yes! Uncle Béla quietly paid for express handling — here is your parcel right away!',
                  sarcastic: 'Shh, don’t tell him I spilled it! Grumpy Uncle Béla prepaid priority pickup for your block — here’s your box!',
                  savage: 'Uncle Béla strikes again with stealth generosity! Here’s your LEGO box with zero stress!',
                },
              },
              effects: {
                removeItems: ['post_slip'],
                addItems: ['lego_parcel'],
                setFlags: ['flag_h2_parcel_claimed'],
                unlockAchievements: ['queue_survivor'],
                meterDelta: { stress: -10, spirit: 14, karma: 8 },
                advanceGoal: true,
              },
            },
            {
              id: 'polite_wait',
              text: {
                hu: {
                  cute: 'Köszönöm, sorsjegyet most nem kérek — máris odaadom a sárga értesítőt!',
                  sarcastic: 'Köszönöm, ma elég szerencsejáték a szenteste is! Mindjárt átadom a cetlit a táskámból.',
                  savage: 'Nincs sorsjegy, csak a LEGO-t akarom — mindjárt ráhúzom a cetlit a pultra!',
                },
                en: {
                  cute: 'No lottery ticket today, thank you — I’ll hand over my yellow slip right now!',
                  sarcastic: 'Hosting Christmas is enough gambling for one week! I’ll use the yellow slip from my bag.',
                  savage: 'Pass on the scratch-off — let me use the yellow slip from my inventory!',
                },
              },
              response: {
                hu: {
                  cute: 'Rendben, válaszd ki a sárga értesítőt a táskádból és add ide a pultra!',
                  sarcastic: 'Szuper — koppints a sárga értesítőre lent, aztán a pultra!',
                  savage: 'Jöhet a cetli a táskádból!',
                },
                en: {
                  cute: 'Lovely — tap the yellow slip in your bag and use it on the counter!',
                  sarcastic: 'Tap the yellow slip below, then tap the counter.',
                  savage: 'Hand over that slip from your pockets!',
                },
              },
            },
          ],
        },
      },
    },
    dlg_h2_mall_dad: {
      id: 'dlg_h2_mall_dad',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'fellow_dad',
          portrait: '🚗',
          text: {
            hu: {
              cute: 'Hű, de hosszú nap volt ez a plázában... bárcsak lenne nálam egy kis meleg kávé!',
              sarcastic: 'Mondd, hogy te sem emlékszel, hová parkoltál... ölnék egy korty eszpresszóért!',
              savage: 'Három kör a parkolóházban és nulla kávé — ha van nálad termosz, esküszöm, szobrot állítok neked!',
            },
            en: {
              cute: 'Phew, what a busy day at the mall... I’d love a warm sip of coffee!',
              sarcastic: 'Tell me you also forgot where you parked... I’d trade my soul for a cup of espresso.',
              savage: 'Forty minutes orbiting this mall garage with zero caffeine — got a thermos on you, hero?',
            },
          },
          choices: [
            {
              id: 'cheer_dad',
              text: {
                hu: {
                  cute: 'Kitartást, már majdnem kész vagyunk — mindjárt megnézem a termoszomat!',
                  sarcastic: 'Bírd ki, bajtárs — megnézem, mennyi eszpresszó maradt a táskámban!',
                  savage: 'Nyugi, megcsináljuk — mindjárt előkapom a kávét a táskámból!',
                },
                en: {
                  cute: 'Hang in there, we’ve almost got this — let me check my thermos!',
                  sarcastic: 'Stay strong, comrade — checking my espresso reserves in inventory!',
                  savage: 'Hold the line, buddy — I’ll check my bag for caffeine!',
                },
              },
              response: {
                hu: {
                  cute: 'Köszönöm, már ettől is jobb lett a kedvem!',
                  sarcastic: 'Ha rám használod a termoszt a táskádból, esküszöm, viszonzom!',
                  savage: 'Használd rajtam a termoszt a táskádból, és kapsz egy ajándékot!',
                },
                en: {
                  cute: 'Thank you — even that kind word helps!',
                  sarcastic: 'Use that thermos on me from your bag and I’ll pay it right back!',
                  savage: 'Share that thermos from your bag and I’ll make it worth your while!',
                },
              },
            },
          ],
        },
      },
    },
    dlg_h2_family_door: {
      id: 'dlg_h2_family_door',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'kids',
          portrait: '🔔',
          text: {
            hu: {
              cute: 'Anya, Apa! Hallottunk valami csilingelést? Megérkezett már a Jézuska?',
              sarcastic: '„Apa, miért voltál olyan sokáig a mosókonyhában? Jön már a Jézuska?!”',
              savage: 'Két pár csillogó szempár az ajtó mögött — készen áll a nagy Szenteste-varázslat?',
            },
            en: {
              cute: 'Mom, Dad! Did we hear a tiny bell? Has Jézuska arrived yet?',
              sarcastic: '"Why were you in the laundry room for twenty minutes? Is Jézuska here?!"',
              savage: 'Two pairs of wide eyes pressing against the door — ready to ring the Christmas Eve bell?',
            },
          },
          choices: [
            {
              id: 'ring_bell_ready',
              condition: { hasFlags: ['flag_h2_gift_delivered'] },
              text: {
                hu: {
                  cute: 'Csing-ling! Gyertek be, gyerekek — járt itt a Jézuska!',
                  sarcastic: 'Csing-ling! Gyorsan, mielőtt rájönnek, honnan van a fűrészpor a cipőmön!',
                  savage: 'Csing-ling! Nyitjuk az ajtót — a szülői varázslat győzött!',
                },
                en: {
                  cute: 'Ting-a-ling! Come on in, kids — Jézuska has visited!',
                  sarcastic: 'Ting-a-ling! Quick, before they notice the sawdust on my boots!',
                  savage: 'Ting-a-ling! Open the doors — parental illusion level 100!',
                },
              },
              response: {
                hu: {
                  cute: 'A két gyerek ujjongva rohan a csillogó fa felé — minden fáradtság egy csapásra eltűnt!',
                  sarcastic: 'Ahogy felragyog az arcuk az arany csomag láttán, esküszöm, még a három óra alvást is megbocsátod.',
                  savage: 'Két másodperc múlva már szakad az arany papír, és az a nevetés minden decemberi őrületet megér!',
                },
                en: {
                  cute: 'Both kids dash toward the sparkling tree — every ounce of exhaustion vanishes instantly!',
                  sarcastic: 'Seeing their faces light up at that gold box makes even three hours of sleep totally worth it.',
                  savage: 'Gold paper flies everywhere, pure joy erupts, and suddenly every crazy December errand feels magical!',
                },
              },
              effects: {
                setFlags: ['flag_h2_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'open_door_unprepared',
              condition: { missingFlags: ['flag_h2_gift_delivered'] },
              text: {
                hu: {
                  cute: 'Jaj, még nincs meg a csomag, de nyissuk ki együtt az ajtót és improvizáljunk!',
                  sarcastic: 'Elfogyott a kávém — mondjuk azt, hogy Jézuska dugóban ragadt a villamoson!',
                  savage: 'Feladom a tökéletes szülő szerepet — gyerünk, káosz-szenteste indul!',
                },
                en: {
                  cute: 'Oops, the gift isn’t ready yet, let’s open the door and improvise together!',
                  sarcastic: 'Out of coffee — let’s claim Jézuska got stuck on the yellow tram!',
                  savage: 'Throwing in the towel — embrace chaotic Christmas Eve right now!',
                },
              },
              response: {
                hu: {
                  cute: 'A gyerekek kíváncsian néznek körbe — egy kicsit váratlan este lesz!',
                  sarcastic: 'Hoppá — egy fa ajándék nélkül... na ebből legendás családi sztori lesz!',
                  savage: 'Káosz aktiválva — de legalább együtt nevetünk rajta!',
                },
                en: {
                  cute: 'The kids blink in surprise — time for heartfelt holiday improvisation!',
                  sarcastic: 'Uh-oh — an empty tree skirt... this is going straight into family lore!',
                  savage: 'Chaos mode engaged — brace for maximum improv!',
                },
              },
              effects: {
                meterDelta: { stress: 22, harmony: -14 },
                setFlags: ['flag_h2_rushed', 'flag_finale_triggered'],
              },
            },
            {
              id: 'wait_outside',
              text: {
                hu: {
                  cute: 'Még egy perc, gyerekek, nézzétek a hópelyheket az ablakban!',
                  sarcastic: 'Még kettő perc! Előbb be kell szereznem és be kell csomagolnom a csomagot!',
                  savage: 'Maradjatok az ablaknál, mindjárt csilingel!',
                },
                en: {
                  cute: 'Just one more minute, kids — count the snowflakes outside!',
                  sarcastic: 'Two more minutes! Still need to wrap and plant that parcel first.',
                  savage: 'Keep watching the snow, tiny spies — almost ready!',
                },
              },
              response: {
                hu: {
                  cute: '„Jóóóó!” — hallatszik vidáman bentről.',
                  sarcastic: 'Nyertél még öt percet. Használd ki okosan!',
                  savage: 'Ketyeg az óra, apuka — hajrá!',
                },
                en: {
                  cute: '"Okaaaay!" they chime happily from inside.',
                  sarcastic: 'Bought yourself five more minutes. Make them count!',
                  savage: 'Clock is ticking, super-parent — go!',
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
      badgeIcon: '🔔',
      title: {
        hu: 'Titkos Befejezés: Az Ezüst Csengő Csodája',
        en: 'Secret Ending: Miracle of the Silver Bell',
      },
      summary: {
        hu: {
          cute: 'Az ezüst Jézuska-csengő tisztán csengett, a szomszéd kislány csizmája megtelt csokival, és a gyerekek boldogan öleltek meg! Még te is aludhatsz végre nyolc órát!',
          sarcastic: 'Megmentettél egy bajtárs apukát, megtöltötted a szomszéd csizmáját, túlélted a postát, és tökéletesen kivitelezted a Jézuska-varázslatot. A Bejgli állva tapsol!',
          savage: 'Mester-szülő szint feloldva! Nulla lebukás, maximális jó karma, ragyogó gyerekszemek — és végre egy átaludt éjszaka!',
        },
        en: {
          cute: 'The silver Jézuska bell chimed clear, the neighbor’s boot overflowed with chocolate, and your kids beamed with pure wonder — and you finally get a full night’s sleep!',
          sarcastic: 'You rescued a fellow mall dad, stuffed the neighbor’s Mikulás boot, beat queue #184, and pulled off flawless Jézuska stealth. Your pastry narrator salutes you!',
          savage: 'Grandmaster Parent unlocked! Zero blown cover, saint-level kindness, ecstatic kids, and eight glorious uninterrupted hours of sleep!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Fáradtan indultál, de arany szíved volt.', sarcastic: 'Kicsit morogtál a sorban, mégis varázslatot adtál.', savage: 'Koffeinhiányos morgásból tiszta csoda!' },
          en: { cute: 'Started tired, finished with a golden heart.', sarcastic: 'Grumbled in the queue, still delivered magic.', savage: 'From sleep-deprived grump to holiday legend!' },
        },
        balanced: {
          hu: { cute: 'Csodás, meleg családi szenteste!', sarcastic: 'Tökéletes arány: kávé, humor és végtelen szeretet.', savage: 'Profi szülői egyensúly!' },
          en: { cute: 'A wonderfully warm Christmas Eve!', sarcastic: 'Equal parts espresso, stealth, and love.', savage: 'Peak balanced parenting!' },
        },
        saint: {
          hu: { cute: 'Az egész lépcsőház hálás a kedvességedért!', sarcastic: 'Igazi szent szülő: még a szomszédok karácsonyát is megmentetted!', savage: 'Szentté avatnak a panelházban — az Égiek is jegyzetelnek!' },
          en: { cute: 'The entire apartment block glows from your kindness!', sarcastic: 'Certified Holiday Saint — you upgraded the whole neighborhood’s Christmas!', savage: 'Panel-block sainthood achieved — Celestial HQ is taking notes!' },
        },
      },
      unlocksHeroIds: ['hero_07_grandma', 'hero_08_teen'],
      nextHeroHint: {
        hu: {
          cute: 'Feloldva: a Tini és Irénke néni (a következő fejezetben játszhatók)!',
          sarcastic: 'Feloldva a rosteren: a Tini és Irénke néni!',
          savage: 'Feloldva: a Tini és a Nagymama — a család története tovább szövődik!',
        },
        en: {
          cute: 'Unlocked on roster: The Teen and Grandma Irénke!',
          sarcastic: 'Unlocked: The Teen and Mastermind Grandma!',
          savage: 'Unlocked: The Teen and Grandma — see who really pulls the strings!',
        },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🎁',
      title: {
        hu: 'Szívhez Szóló: Csillogó Gyerekszemek',
        en: 'Heart-Warming: Sparkling Christmas Eyes',
      },
      summary: {
        hu: {
          cute: 'A becsomagolt űrhajó óriási sikert aratott, a lakásban fenyőillat és nevetés száll — megérte minden lépés!',
          sarcastic: 'Kivártad a postát, megtaláltad a nagyi csomagolópapírját, és a gyerekek egy pillanatig sem kételkedtek a Jézuskában!',
          savage: 'Behúztad a szülői karácsonyt! Az űrhajó repül, a gyerekek boldogok, te meg végre leülhetsz egy szelet bejglivel!',
        },
        en: {
          cute: 'The wrapped spaceship was a massive hit, pine scent fills the flat, and laughter echoes everywhere!',
          sarcastic: 'Survived the post office, scored Grandma’s wrap, and kept the Jézuska magic 100% alive!',
          savage: 'Parenting victory! Spaceship launched, kids thrilled, and you finally get to sit down with beigli!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'A végére minden fáradtság elszállt!', sarcastic: 'Morcos volt a reggel, mesés lett az este.', savage: 'Kimerült sprint, csodás célba érés!' },
          en: { cute: 'Every bit of tiredness melted by evening!', sarcastic: 'Rough morning, magical evening.', savage: 'Tired sprint, sweet finish!' },
        },
        balanced: {
          hu: { cute: 'Igazi meghitt szenteste!', sarcastic: 'Tiszta szülői diadal!', savage: 'Szilárd 10/10 szülői teljesítmény!' },
          en: { cute: 'A genuinely cozy Christmas Eve!', sarcastic: 'Pure parental triumph!', savage: 'Solid 10/10 holiday hustle!' },
        },
        saint: {
          hu: { cute: 'Minden kedvességed visszatért az este melegében!', sarcastic: 'Annyi jó karmát gyűjtöttél, hogy jövőre a fa magától befaragódik!', savage: 'Szent-szintű szülői karma!' },
          en: { cute: 'Every kind act shone back around the tree!', sarcastic: 'So much good karma the tree might trim itself next year!', savage: 'Saint-tier parental karma!' },
        },
      },
      unlocksHeroIds: ['hero_08_teen'],
      nextHeroHint: {
        hu: {
          cute: 'Tipp: oszd meg a kávét a plázában és töltsd meg a kis csizmát a titkos befejezésért! Feloldva: a Tini.',
          sarcastic: 'Tipp: segíts a plázás apukának és a csizmának a titkos befejezéshez! Feloldva: a Tini.',
          savage: 'Legközelebb dobd meg kávéval a plázás apukát a titkos befejezésért! Feloldva: a Tini.',
        },
        en: {
          cute: 'Tip: share your coffee at the mall and fill the Mikulás boot for the secret ending! Unlocked: The Teen.',
          sarcastic: 'Hint: rescue the mall dad with coffee and fill the boot for the secret ending! Unlocked: The Teen.',
          savage: 'Share that espresso at the mall next time for the secret ending! Unlocked: The Teen.',
        },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '☕',
      title: {
        hu: 'Túlélve: Kávéval és Szeretettel',
        en: 'Survived: Powered by Coffee and Love',
      },
      summary: {
        hu: {
          cute: 'Kicsit zűrös volt a hajrá, de a csomag időben odaért és a gyerekek boldogan játszanak!',
          sarcastic: 'Félrecsúszott a masni, elfogyott a kávé, de a Jézuska-fedősztori túlélte 2026-ot is!',
          savage: 'Utolsó másodpercben behúzva — jövőre biztosan novemberben rendeled meg a LEGO-t (persze, biztos).',
        },
        en: {
          cute: 'A hectic final stretch, yet the gift arrived in time and the kids are grinning ear to ear!',
          sarcastic: 'Crooked ribbon, zero espresso left, yet Operation Jézuska survived another year!',
          savage: 'Scraped by at the buzzer — surely you’ll order the toys in October next year (sure you will).',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Jövőre nyugisabb lesz!', sarcastic: 'Kicsit kapkodós volt, de meglett.', savage: 'Tiszta pánik-futam, de célba értél!' },
          en: { cute: 'Next year will be even calmer!', sarcastic: 'A bit frantic, still made it.', savage: 'Pure panic sprint, still crossed the line!' },
        },
        balanced: {
          hu: { cute: 'Szép munka, szuper szülő!', sarcastic: 'Klasszikus magyar szülői túlélés!', savage: 'Hiteles decemberi túlélés!' },
          en: { cute: 'Great job, wonderful parent!', sarcastic: 'Classic December parent survival!', savage: 'Authentic exhausted-parent victory!' },
        },
        saint: {
          hu: { cute: 'A kedvességed átsegített mindenen!', sarcastic: 'A jó szíved megmentette a hajrát.', savage: 'Jó karma mentette meg a napot!' },
          en: { cute: 'Your kindness carried the night!', sarcastic: 'Good heart saved the rush.', savage: 'Karma carried you across!' },
        },
      },
      unlocksHeroIds: ['hero_08_teen'],
      nextHeroHint: {
        hu: { cute: 'Feloldva a rosteren: a Tini!', sarcastic: 'Feloldva: a Tini — lássuk, ő hogyan látja a karácsonyt!', savage: 'Feloldva: a Tini!' },
        en: { cute: 'Unlocked on roster: The Teen!', sarcastic: 'Unlocked: The Teen — let’s hear their side of Christmas!', savage: 'Unlocked: The Teen!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: {
        hu: 'Katasztrófa: Jézuska Dugóban Ragadt',
        en: 'Disaster: Jézuska Stuck in Tram Traffic',
      },
      summary: {
        hu: {
          cute: 'Hoppá, elmaradt a csomag, de közösen építettetek párnavárat és forró kakaóval nevettetek — a gyerekek imádták!',
          sarcastic: 'A csomag elmaradt, a kávé elfogyott, de a rögtönzött papírdoboz-űrhajóval a gyerekek jobban szórakoztak, mint bármilyen bolti játékkal!',
          savage: 'Teljes logisztikai csőd — mire kiderült, hogy a gyerekek egy üres kartondobozzal és veled együtt nevetve is boldogok! Meglepően megható blama!',
        },
        en: {
          cute: 'Oops, the parcel didn’t make it, yet building a blanket fort over hot cocoa became everyone’s favorite memory!',
          sarcastic: 'Logistics imploded — yet the kids had more fun building a cardboard spaceship with you than with any store toy!',
          savage: 'Complete logistical wipeout — and yet the kids loved your improvised pillow-fort chaos anyway. Wholesome plot twist!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'A közös nevetés mindent megoldott!', sarcastic: 'Káosz volt, de cuki káosz.', savage: 'Szétcsúszott, mégis megnevettetted őket!' },
          en: { cute: 'Laughing together fixed everything!', sarcastic: 'Chaotic, yet weirdly adorable.', savage: 'Total mess, still a lovable night!' },
        },
        balanced: {
          hu: { cute: 'A gyerekeknek az a legfontosabb, hogy együtt vagytok!', sarcastic: 'Kiderült: nem a doboz számít, hanem te.', savage: 'Logisztika 0%, szeretet 100%!' },
          en: { cute: 'Being together mattered most of all!', sarcastic: 'Turns out it was never about the box.', savage: 'Logistics 0%, love 100%!' },
        },
        saint: {
          hu: { cute: 'A szíved melege ragyogta be az estét!', sarcastic: 'A jó szíved minden bakit felülírt.', savage: 'Szent karma megmentette a blamát!' },
          en: { cute: 'Your warm heart lit up the whole flat!', sarcastic: 'Kindness outshone every mishap.', savage: 'Saint karma turned chaos into gold!' },
        },
      },
      unlocksHeroIds: ['hero_08_teen'],
      nextHeroHint: {
        hu: { cute: 'Próbáld újra a postával és a mosókonyhával! Feloldva: a Tini.', sarcastic: 'Legközelebb irány a Posta és a Mosókonyha! Feloldva: a Tini.', savage: 'Próbáld újra, bajnok! Feloldva: a Tini.' },
        en: { cute: 'Try again via the Post Office and Laundry Room! Unlocked: The Teen.', sarcastic: 'Next run hit the Post Office and Laundry Room! Unlocked: The Teen.', savage: 'Run it back, champ! Unlocked: The Teen.' },
      },
    },
  },
  resolveEnding({ meters, flags }) {
    if (flags.includes('flag_h2_rushed') || meters.stress >= 92 || meters.budget <= 0) {
      return 'disaster';
    }
    if (
      flags.includes('flag_h2_gift_delivered') &&
      flags.includes('flag_h2_silver_bell') &&
      flags.includes('flag_h2_filled_boot')
    ) {
      return 'secret';
    }
    if (flags.includes('flag_h2_gift_delivered') && meters.harmony >= 70 && meters.spirit >= 70) {
      return 'heartwarming';
    }
    return 'survived';
  },
};
