import type { HeroStory } from '../../types/game';

export const HERO_04_STORY: HeroStory = {
  heroId: 'hero_04_family_cat',
  introNarrator: {
    hu: {
      cute: 'Miaú! Szia Cirmi — én vagyok a masnis bejgli a radiátoron! Ma macskaszemmel fedezed fel az ünnepi Alsóbejglit: keress biztonságos játékot, nézz körül a fenyőpiacon, és döntsd el, barátkozol-e a karácsonyfával!',
      sarcastic: 'Hűha, most tényleg egy macska a főszereplő?! A megátkozott bejgli szól hozzád, Cirmi. Előtted egy egész szoba csillogó dísz: levered a nagyi üveggömbjeit, vagy méltóságteljes karácsonyi uralkodó leszel?',
      savage: 'Na végre egy intelligens főhős! Üdv, Gróf Karmolszky — a megátkozott bejgli jelentkezik! Ideje járőrözni Alsóbejglin, felmérni a szomszéd 40 000 LED-es erőművét, és eldönteni a karácsonyfa sorsát!',
    },
    en: {
      cute: 'Meow! Hello Cirmi — the ribboned beigli here! Today you explore festive Alsóbejgli from cat height: craft a safe ribbon toy, sniff out the tree market, and decide how to celebrate under the tree!',
      sarcastic: 'Whoa, we’re playing as the family cat now?! Your cursed walnut-roll narrator greets you, Cirmi. Before you stands a room full of fragile glass baubles — chaos physicist or cozy lap royalty?',
      savage: 'Finally, a protagonist with standards! Welcome, Count Clawdius — cursed beigli reporting in. Patrol Alsóbejgli, inspect the blinding 40,000-LED lawn next door, and decide the Christmas tree’s fate!',
    },
  },
  startingItems: ['velvet_paws'],
  goals: [
    {
      id: 'goal_h4_decoy',
      title: { hu: 'Készíts Királyi Játék-Csalit (szalag + macskamenta)', en: 'Craft a Royal Ribbon Toy (ribbon + catnip)' },
      hint: {
        hu: {
          cute: 'Találj fényes szalagot a Panel Liftben és macskamentát a Családi Házas Utcán, majd kombináld őket!',
          sarcastic: 'Panel Lift (fényes masni) + Családi Házas Utca (illatos macskamenta) → kombináld a mancskészletben!',
          savage: 'Szerezz szalagot a Liftből és macskamentát a LED-es utcáról, aztán kombináld őket!',
        },
        en: {
          cute: 'Find a shiny ribbon in the Panel Elevator and catnip on Family Houses Street, then combine them!',
          sarcastic: 'Panel Elevator (ribbon) + Family Houses Street (catnip) → combine in inventory for safe feline bliss!',
          savage: 'Snag ribbon from the Elevator and catnip from LED-Street, then combine them!',
        },
      },
      completedWhen: { hasFlags: ['flag_h4_decoy_crafted'] },
    },
    {
      id: 'goal_h4_tree_pact',
      title: { hu: 'Tárgyalj a különleges Nordmann Fenyővel a Piacon', en: 'Parley with the special Nordmann Fir at the Tree Market' },
      hint: {
        hu: {
          cute: 'Sétálj ki a Fenyőfa Piacra és hallgasd meg a legszebb nordmann fenyőt!',
          sarcastic: 'Ugorj ki a Fenyőfa Piacra — az egyik fenyő gyanúsan okosnak tűnik!',
          savage: 'Irány a Fenyőfa Piac: nézd meg közelebbről azt a fát, amelyik visszanéz rád!',
        },
        en: {
          cute: 'Stroll to the Christmas Tree Market and listen closely to the loveliest Nordmann fir!',
          sarcastic: 'Visit the Tree Market — one particular pine seems strangely conversational.',
          savage: 'Hit the Tree Market and negotiate with the fir tree that whispers back!',
        },
      },
      completedWhen: { hasFlags: ['flag_h4_pine_pact'] },
    },
    {
      id: 'goal_h4_midnight',
      title: { hu: 'Döntsd el az Éjféli Karácsonyfa-Tesztet a Lépcsőházban', en: 'Decide the Midnight Tree Test back in the Panel Block' },
      hint: {
        hu: {
          cute: 'Térj vissza a Panel Lépcsőházba, és mutasd meg, milyen kedves karácsonyi cica vagy!',
          sarcastic: 'Vissza a Panel Lépcsőházba a feldíszített fához: békés dorombolás vagy hajnali 3-as gravitációs kísérlet?',
          savage: 'Térj vissza a fához a Panel Lépcsőházban a végső macska-ítélethez!',
        },
        en: {
          cute: 'Return to the Panel Staircase and show everyone what a cozy holiday kitty you are!',
          sarcastic: 'Head back to the decorated tree in the Panel Staircase: royal purr truce or 3 AM gravity test?',
          savage: 'Return to the tree in the Panel Staircase and deliver your feline verdict!',
        },
      },
      completedWhen: { hasFlags: ['flag_h4_finale_done'] },
    },
  ],
  items: {
    velvet_paws: {
      id: 'velvet_paws',
      icon: '🐾',
      name: { hu: 'Bársonytalp & Dorombolás', en: 'Velvet Paws & Purr Engine' },
      description: {
        hu: {
          cute: 'Puha mancsok és nyugtató dorombolás — minden ember szíve elolvad tőle!',
          sarcastic: 'Szuperfegyver: két perc hangos dorombolás, és bármelyik ember elfelejti, hogy ledobtad a tollat.',
          savage: 'Diplomatikus immunitás szőrbundában: ha dorombolsz, minden bűnöd meg van bocsátva.',
        },
        en: {
          cute: 'Soft paws and a soothing purr motor that melts every human heart!',
          sarcastic: 'Supreme superpower: two seconds of purring erases all human memory of knocked-over pens.',
          savage: 'Diplomatic immunity in fur form — purr once and get away with anything.',
        },
      },
      lookText: {
        hu: {
          cute: 'Milyen tiszta, ápolt cica-mancsok!',
          sarcastic: 'Készen állnak a karácsonyi csodára (vagy egy kis csínytevésre).',
          savage: 'Tökéletesre élesítve — de ma inkább a békés dorombolást is kipróbálhatod!',
        },
        en: {
          cute: 'Spotless, freshly groomed holiday paws!',
          sarcastic: 'Primed for festive cuddles (or mild mischief).',
          savage: 'Precision instruments — though peace might earn extra treats!',
        },
      },
    },
    shiny_ribbon: {
      id: 'shiny_ribbon',
      icon: '🎗️',
      name: { hu: 'Arany Csillogó Szalag', en: 'Shimmering Gold Ribbon' },
      description: {
        hu: {
          cute: 'Egy elhagyott, gyönyörűen suhogó arany masni a liftből!',
          sarcastic: 'Sokkal izgalmasabb bármelyik drága macskajátéknál — susog és fénylik!',
          savage: 'Prémium macskazsákmány a panel lift padlójáról.',
        },
        en: {
          cute: 'A sparkling gold gift ribbon dropped in the elevator!',
          sarcastic: 'Scientifically proven to be 10x more exciting than any store-bought cat toy.',
          savage: 'Shiny fluttery loot rescued from the 1982 elevator floor.',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld illatos macskamentával a tökéletes játékért!',
          sarcastic: 'Kombináld macskamentával a Családi Házas Utcáról!',
          savage: 'Gyúrd össze macskamentával a táskádban!',
        },
        en: {
          cute: 'Combine this with fragrant catnip for the coziest holiday toy!',
          sarcastic: 'Combine with catnip from Family Houses Street in your bag.',
          savage: 'Combine with catnip for peak safe zoomies!',
        },
      },
    },
    catnip_sprig: {
      id: 'catnip_sprig',
      icon: '🌿',
      name: { hu: 'Téli Macskamenta-ágacska', en: 'Winter Catnip Sprig' },
      description: {
        hu: {
          cute: 'Illatos, szárított macskamenta a kiskert ablakpárkányáról!',
          sarcastic: 'A kerti ablakládából — a legtisztább karácsonyi öröm négy lábon!',
          savage: 'Prémium alsóbejgli macskamenta — tiszta boldogság!',
        },
        en: {
          cute: 'Fragrant dried catnip tucked on a sunny garden sill!',
          sarcastic: 'Organic Alsóbejgli catnip — pure festive bliss on four paws.',
          savage: 'Top-grade winter catnip guaranteed to distract you from glass ornaments!',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld az arany szalaggal a táskádban!',
          sarcastic: 'Tökéletes párja az arany szalagnak — kombináld őket!',
          savage: 'Kombináld a szalaggal, és kész a királyi játék!',
        },
        en: {
          cute: 'Combine with the shimmering gold ribbon in your inventory!',
          sarcastic: 'Combine with the gold ribbon for ultimate safe playtime.',
          savage: 'Mix with the gold ribbon right now!',
        },
      },
    },
    royal_decoy_toy: {
      id: 'royal_decoy_toy',
      icon: '🪀',
      name: { hu: 'Királyi Masnis Játék-Csali', en: 'Royal Catnip Ribbon Toy' },
      description: {
        hu: {
          cute: 'Suhogó arany szalag macskamentával — sokkal mókásabb, mint a törékeny gömbök!',
          sarcastic: 'Tökéletes önkontroll-eszköz: ezzel játszva egyetlen régi üvegdísz sem esik áldozatul!',
          savage: 'A nagyi üveggömbjeinek megmentője: szórakoztató, biztonságos, királyi!',
        },
        en: {
          cute: 'Fluttery gold ribbon infused with catnip — way more fun than fragile glass balls!',
          sarcastic: 'Peak feline self-control: keeps you happily pouncing while Grandma’s heirloom ornaments survive!',
          savage: 'The ultimate bauble-saving decoy — pure cat joy, zero shattered glass!',
        },
      },
      lookText: {
        hu: {
          cute: 'Használd a feldíszített karácsonyfánál a Panel Lépcsőházban!',
          sarcastic: 'Vidd vissza a karácsonyfához a békés macska-ünnepért!',
          savage: 'Használd a karácsonyfán a Panel Lépcsőházban!',
        },
        en: {
          cute: 'Use this by the decorated tree back in the Panel Staircase!',
          sarcastic: 'Bring this to the tree in the Panel Staircase for a peaceful truce.',
          savage: 'Deploy this at the Christmas tree to prove feline nobility!',
        },
      },
    },
  },
  combineRules: [
    {
      itemA: 'shiny_ribbon',
      itemB: 'catnip_sprig',
      resultItemId: 'royal_decoy_toy',
      consumeInputs: true,
      message: {
        hu: {
          cute: 'Ügyesen összegöngyölted az arany szalagot a macskamentával — kész a Királyi Játék-Csali!',
          sarcastic: 'Mancs-mérnöki csoda! Kész a Királyi Játék-Csali — a nagyi üveggömbjei fellélegezhetnek!',
          savage: 'Bumm! Összeraktad a Királyi Játékot — most már nem is kell szétverni a karácsonyfát!',
        },
        en: {
          cute: 'You deftly rolled the gold ribbon with the catnip — Royal Catnip Ribbon Toy crafted!',
          sarcastic: 'Paw-engineered perfection! Grandma’s antique glass ornaments just breathed a sigh of relief.',
          savage: 'Boom! Royal Ribbon Toy forged — zero glass baubles need to perish tonight!',
        },
      },
      effects: {
        setFlags: ['flag_h4_decoy_crafted'],
        meterDelta: { spirit: 12, harmony: 10, stress: -6 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    // === PANEL STAIRCASE ===
    {
      id: 'hs_h4_beigli_chat',
      locationId: 'ab_panel_staircase',
      label: { hu: 'A Masnis Bejgli (Szimat-teszt)', en: 'The Ribboned Beigli (Sniff Test)' },
      bounds: { x: 0.14, y: 0.56, w: 0.2, h: 0.2 },
      visualType: 'beigli',
      icon: '🥨',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'A radiátoron pihenő bejgli jó meleg és finom fahéjillatú — udvariasan megszagolod!',
          sarcastic: 'A narrátorod celofánban. Macskaként pontosan tudod, hogy az emberek sosem értékelik eléggé a jó sütit.',
          savage: 'Két legenda találkozása: a környék macskája és a megátkozott bejgli.',
        },
        en: {
          cute: 'The ribboned beigli on the radiator smells warm and cinnamon-sweet — you give it a polite sniff!',
          sarcastic: 'Your cellophane-wrapped narrator. As a cat, you naturally respect another unappreciated household deity.',
          savage: 'Two icons lock eyes: the neighborhood cat and the cursed re-gifted pastry.',
        },
      },
      talkDialogueId: 'dlg_h4_beigli',
    },
    {
      id: 'hs_h4_holiday_tree',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Feldíszített Karácsonyfa (Éjféli Próba)', en: 'Decorated Christmas Tree (Midnight Test)' },
      bounds: { x: 0.68, y: 0.34, w: 0.24, h: 0.42 },
      visualType: 'tree',
      icon: '🎄',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Csillogó díszek, meleg fények és puha takaró a fa alatt — milyen hívogató!',
          sarcastic: 'Harminc fényes üveggömb csábító magasságban... a gravitáció ma este próbára teszi a jellemedet!',
          savage: 'A végső macska-kísértés: 30 csillogó célpont, egy puha takaró és a család bizalma!',
        },
        en: {
          cute: 'Sparkling baubles, warm fairy lights, and a soft blanket beneath — so cozy!',
          sarcastic: 'Thirty shiny glass orbs hovering at prime swatting altitude... gravity is whispering your name!',
          savage: 'The ultimate feline temptation: thirty glistening targets versus being a total holiday angel!',
        },
      },
      talkDialogueId: 'dlg_h4_tree_verdict',
      itemUses: [
        {
          itemId: 'royal_decoy_toy',
          condition: { missingFlags: ['flag_h4_played_safely'] },
          message: {
            hu: {
              cute: 'Boldogan hempergtél a Királyi Játék-Csalival a fa alatt — egyetlen gömb sem mozdult meg, a család pedig elolvadt!',
              sarcastic: 'Tudományos áttörés! Megpofoztad a saját szalagodat a gömbök helyett — a fizika és a nagyi díszei is megmenekültek!',
              savage: 'Maximális macska-önuralom! A királyi csali lekötött, nulla törött dísz, a család konkrétan tapsol!',
            },
            en: {
              cute: 'You tumbled joyfully with your Royal Ribbon Toy under the tree — not a single ornament wobbled!',
              sarcastic: 'Scientific miracle! You batted your decoy toy instead of the heirloom glass — everyone is amazed!',
              savage: 'Peak feline nobility! Decoy deployed, zero shattered baubles, maximum extra treats inbound!',
            },
          },
          effects: {
            removeItems: ['royal_decoy_toy'],
            setFlags: ['flag_h4_played_safely'],
            unlockAchievements: ['gravity_scientist'],
            meterDelta: { harmony: 16, spirit: 16, stress: -8, karma: 14 },
          },
        },
      ],
    },

    // === PANEL ELEVATOR ===
    {
      id: 'hs_h4_elevator_ribbon',
      locationId: 'ab_panel_elevator',
      label: { hu: 'Fényes Arany Szalag a Padlón', en: 'Shiny Gold Ribbon on Floor' },
      bounds: { x: 0.34, y: 0.54, w: 0.24, h: 0.22 },
      visualType: 'item',
      icon: '🎗️',
      visibleWhen: { missingFlags: ['flag_h4_got_ribbon'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Valaki elejtett egy csillogó arany ajándékszalagot a liftben — pont cica-méret!',
          sarcastic: 'Egy gyönyörű, suhogó arany szalag az 1982-es lift sarkában. Ellenállhatatlan!',
          savage: 'Ingyen csillogó zsákmány! Kapd el, mielőtt kinyílik a harmadikon az ajtó!',
        },
        en: {
          cute: 'Someone dropped a shimmering gold ribbon in the elevator — just the right paw size!',
          sarcastic: 'A glorious crinkly gold ribbon glittering in the 1982 elevator corner. Irresistible!',
          savage: 'Prime shiny loot! Grab it before the brass gate rattles open on Floor 3!',
        },
      },
      interactText: {
        hu: {
          cute: 'Ügyesen felkaptad a fényes arany szalagot! Ha találsz macskamentát, kombinálhatod vele.',
          sarcastic: 'Szalag megszerezve! Irány a Családi Házas Utca egy kis macskamentáért!',
          savage: 'Arany szalag a mancskészletben — most vadássz egy kis macskamentát!',
        },
        en: {
          cute: 'You deftly scooped up the gold ribbon! Pair it with catnip for a wonderful toy.',
          sarcastic: 'Ribbon acquired! Head to Family Houses Street to hunt down some catnip.',
          savage: 'Gold ribbon pocketed — now go forage some catnip!',
        },
      },
      interactEffects: {
        addItems: ['shiny_ribbon'],
        setFlags: ['flag_h4_got_ribbon'],
        meterDelta: { spirit: 6 },
      },
    },

    // === FAMILY HOUSES STREET ===
    {
      id: 'hs_h4_led_fusebox',
      locationId: 'ab_family_houses',
      label: { hu: '40 000 LED-es Kert & Biztosíték', en: '40,000-LED Lawn & Fusebox' },
      bounds: { x: 0.62, y: 0.38, w: 0.26, h: 0.36 },
      visualType: 'sign',
      icon: '💡',
      visibleWhen: { missingFlags: ['flag_h4_checked_leds'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'László bácsi kertje olyan fényesen ragyog, mint egy egész karácsonyi csillagkép — és a főbiztosíték halkan zümmög!',
          sarcastic: 'Negyvenezer LED villog egyszerre! A macskafüled azonnal hallja, hogy a panelház biztosítéktáblája szilveszterkor le fog csapni!',
          savage: 'Ez a kert konkrétan vakítja a műholdakat — és a biztosíték olyan hangon zümmög, hogy szilveszter éjjel tutira áramszünet lesz!',
        },
        en: {
          cute: 'Uncle László’s lawn sparkles like a whole galaxy — and the main fusebox hums softly nearby!',
          sarcastic: '40,000 LEDs blazing at once! Your sharp cat ears hear the block breaker groaning — clear NYE blackout foreshadowing!',
          savage: 'This yard is visible from Mars — and the 1979 fusebox is humming a doom ballad for New Year’s Eve!',
        },
      },
      interactText: {
        hu: {
          cute: 'Füleddel és bajszoddal megjegyezted a zümmögő biztosítékot — új nyom került a parafatáblára!',
          sarcastic: 'Bölcs macska-észlelés! A lépcsőházi biztosítéktábla nyoma felkerült a Szomszédsági Titkok táblára!',
          savage: 'Szilveszteri áramszünet-előrejelzés feltűzve a parafatáblára — az emberek majd hálásak lesznek!',
        },
        en: {
          cute: 'With keen feline ears you logged the humming fusebox — new clue pinned to the Secrets board!',
          sarcastic: 'Elite cat detective work! The staircase fusebox clue is pinned to the Neighborhood Secrets board!',
          savage: 'NYE blackout prophecy pinned to the corkboard — humans never notice these things!',
        },
      },
      interactEffects: {
        setFlags: ['flag_h4_checked_leds'],
        discoverClues: ['clue_fusebox_key'],
        meterDelta: { spirit: 8 },
      },
    },
    {
      id: 'hs_h4_catnip_planter',
      locationId: 'ab_family_houses',
      label: { hu: 'Ablakpárkányi Macskamenta', en: 'Windowsill Catnip Planter' },
      bounds: { x: 0.14, y: 0.48, w: 0.24, h: 0.24 },
      visualType: 'item',
      icon: '🌿',
      visibleWhen: { missingFlags: ['flag_h4_got_catnip'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Egy kedves szomszéd kifejezetten a környék cicáinak tett ki illatos macskamentát!',
          sarcastic: 'Friss szárított macskamenta egy kis cserépben — mennyei illat!',
          savage: 'Aranyat érő zöld kincs a kerti párkányon!',
        },
        en: {
          cute: 'A kind neighbor set out fragrant catnip especially for the neighborhood kitties!',
          sarcastic: 'Sun-dried Alsóbejgli catnip sitting right at paw level — heaven!',
          savage: 'Pure feline treasure waiting on the sill!',
        },
      },
      interactText: {
        hu: {
          cute: 'Finoman lecsippentettél egy illatos ágacskát és egy kis hálás dorombolást hagytál érte! Kombináld a szalaggal!',
          sarcastic: 'Megvan a macskamenta! Kombináld az arany szalaggal a táskádban!',
          savage: 'Macskamenta bezsákolva! Kombináld a szalaggal a királyi játékért!',
        },
        en: {
          cute: 'You gently took a fragrant sprig and left a grateful purr by the window! Combine it with the ribbon!',
          sarcastic: 'Catnip secured! Combine it with the gold ribbon in your bag.',
          savage: 'Catnip acquired! Combine with the ribbon right now!',
        },
      },
      interactEffects: {
        addItems: ['catnip_sprig'],
        setFlags: ['flag_h4_got_catnip'],
        meterDelta: { spirit: 8, karma: 6 },
        kindnessPoints: 1,
      },
    },

    // === TREE MARKET ===
    {
      id: 'hs_h4_whispering_pine',
      locationId: 'ab_tree_market',
      label: { hu: 'Különleges Suttogó Nordmann Fenyő', en: 'Special Whispering Nordmann Fir' },
      bounds: { x: 0.36, y: 0.32, w: 0.26, h: 0.42 },
      visualType: 'tree',
      icon: '🌲',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Ez a gyönyörű nordmann fenyő finoman megrezzenti az ágait, mintha üdvözölne téged!',
          sarcastic: 'Várjunk csak... ez a fenyőfa tényleg most suttogta azt, hogy „Kérlek, ne mássz rám”?!',
          savage: 'Egy öntudatra ébredt karácsonyfa a piacon — és csak a macskák hallják meg!',
        },
        en: {
          cute: 'This gorgeous Nordmann fir rustles its boughs warmly as if saying hello to you!',
          sarcastic: 'Hold everything... did that pine tree just whisper "Please don’t climb my branches"?!',
          savage: 'A literal sentient Christmas tree at the market — and only cats are smart enough to hear it!',
        },
      },
      talkDialogueId: 'dlg_h4_sentient_pine',
    },
  ],
  dialogues: {
    dlg_h4_beigli: {
      id: 'dlg_h4_beigli',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'cursed_beigli',
          portrait: '🥨',
          text: {
            hu: {
              cute: 'Szia, Cirmi! Te vagy az egyetlen a házban, aki észrevette, hogy én tényleg hallak benneteket. Vigyázz a díszekre ma este, jó?',
              sarcastic: 'Na szevasz, szőrgombóc! Két meg nem értett zseni egy lépcsőházban. Ugye ma este nem borítod rám a karácsonyfát?',
              savage: 'Állj meg, Karmolszky! Én egy megátkozott bejgli vagyok, te egy káoszgép — kössünk békét karácsonyra!',
            },
            en: {
              cute: 'Hi Cirmi! You’re the only one in the building who noticed I can talk back. Be gentle with the ornaments tonight, okay?',
              sarcastic: 'Well hello, furball! Two misunderstood geniuses in one panel block. Promise not to topple the tree onto my crust tonight?',
              savage: 'Hold it, Count Clawdius! One cursed pastry to one chaos monarch — let’s sign a holiday truce!',
            },
          },
          choices: [
            {
              id: 'cat_beigli_clue_purr',
              condition: { hasClues: ['clue_beigli_tag'] },
              unlockedByClueId: 'clue_beigli_tag',
              text: {
                hu: {
                  cute: '*Bátorítóan hozzádörgölőzöl a bejglihez — tudod, mennyit utazott már a szalagjával!*',
                  sarcastic: '*Tudóan dorombolsz: olvastad a hat áthúzott nevet a szalagon, és együttérzel vele!*',
                  savage: '*Felségesen rábólintasz: hat továbbajándékozás után te vagy az első, aki tiszteli a Bejglit!*',
                },
                en: {
                  cute: '*You nuzzle warmly beside the beigli — you know how many homes its ribbon has traveled!*',
                  sarcastic: '*Knowing purr: you read all six crossed-out tags and offer solid feline solidarity!*',
                  savage: '*Royal head-bonk of respect: after six re-giftings, a cat finally treats the Beigli like royalty!*',
                },
              },
              response: {
                hu: {
                  cute: 'A bejgli egészen ellágyult: „Köszönöm, Cirmi! Te vagy a legjobb barátom az egész panelban!”',
                  sarcastic: '„Várj... egy macska tényleg megvigasztalt?! Köszönöm, Cirmi — aranyból van a mancsod!”',
                  savage: '„Oké, hivatalos: a macska rendesebb nálatok, emberek! Kösz, Cirmi!”',
                },
                en: {
                  cute: 'The beigli practically glows: "Thank you, Cirmi! You’re my best friend in the entire block!"',
                  sarcastic: '"Wait... a cat just comforted me?! Thank you, Cirmi — paws of pure gold!"',
                  savage: '"Officially declaring cats superior to humans. Thanks for the head-bonk, Cirmi!"',
                },
              },
              effects: {
                setFlags: ['flag_h4_befriended_beigli'],
                meterDelta: { spirit: 14, karma: 14 },
                kindnessPoints: 1,
              },
            },
            {
              id: 'polite_meow',
              text: {
                hu: { cute: '*Kedves, rövid miaú!*', sarcastic: '*Rejtélyes macska-pislogás.*', savage: '*Fenséges farokcsóválás.*' },
                en: { cute: '*Sweet little holiday meow!*', sarcastic: '*Mysterious slow cat blink.*', savage: '*Regal tail flick.*' },
              },
              response: {
                hu: { cute: 'Boldog karácsonyt, kis cica!', sarcastic: 'Ezt igennek veszem. Maradj távol a gömböktől!', savage: 'Jól van, főnök, jó járőrözést!' },
                en: { cute: 'Merry Christmas, sweet kitty!', sarcastic: 'Taking that as a maybe. Spare the baubles!', savage: 'Fair enough, boss — happy patrolling!' },
              },
            },
          ],
        },
      },
    },
    dlg_h4_sentient_pine: {
      id: 'dlg_h4_sentient_pine',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'sentient_tree',
          portrait: '🎄',
          text: {
            hu: {
              cute: 'Pszt, kis cica! Örülök, hogy hallasz engem! Hamarosan egy meleg nappaliba költözöm — megígéred, hogy barátok leszünk?',
              sarcastic: 'Hé, bundás! Én vagyok Nordmann Feri. Kérlek, kössünk meg nem támadási egyezményt: te nem mászol rám, én meg hagyom, hogy a puha takarómon szundíts!',
              savage: 'Állj, Karmolszky! Érző fenyő vagyok, és ismerem a híredet. Békét ajánlok: puha szőnyeg alul, nulla üveggömb-háború felül!',
            },
            en: {
              cute: 'Psst, little kitty! So glad you can hear me! I’m moving into a cozy living room soon — promise we’ll be friends?',
              sarcastic: 'Hey fuzzball! Name’s Spruce Willis. Let’s sign a peace treaty: you don’t scale my trunk, and you get prime heated nap rights under my boughs!',
              savage: 'Halt, Count Clawdius! Sentient fir here, and I know your reputation. Truce offer: VIP nap blanket downstairs, zero bauble warfare upstairs!',
            },
          },
          choices: [
            {
              id: 'sign_pine_truce',
              text: {
                hu: {
                  cute: '*Meleg dorombolással elfogadod a barátságot!*',
                  sarcastic: '*Lassú pislogással ratifikálod a Fenyő-Macska Békeszerződést!*',
                  savage: '*Áll az alku, fa — VIP szundihelyért békén hagyom az ágaidat!*',
                },
                en: {
                  cute: '*Warm purring! Friendship gladly accepted!*',
                  sarcastic: '*Slow blink ratifying the Historic Pine–Feline Non-Aggression Pact!*',
                  savage: '*Deal, evergreen — prime nap spot secured, branches spared!*',
                },
              },
              response: {
                hu: {
                  cute: 'A fenyő ágai boldogan megcsillannak a hóban — új szomszédsági titok került a táblára!',
                  sarcastic: 'Történelmi diploma: a Suttogó Fenyő nyoma felkerült a parafatáblára!',
                  savage: 'Békekötés aláírva manccsal és tűlevéllel — irány haza a fenyőfához!',
                },
                en: {
                  cute: 'The pine needles sparkle joyfully in the snow — new Neighborhood Secret pinned!',
                  sarcastic: 'Historic treaty signed! The Whispering Fir clue is pinned to the corkboard!',
                  savage: 'Pact sealed in purrs and pine sap — head home to claim your throne!',
                },
              },
              effects: {
                setFlags: ['flag_h4_pine_pact'],
                discoverClues: ['clue_sentient_pine'],
                meterDelta: { harmony: 12, spirit: 12, karma: 12 },
                kindnessPoints: 1,
                advanceGoal: true,
              },
            },
          ],
        },
      },
    },
    dlg_h4_tree_verdict: {
      id: 'dlg_h4_tree_verdict',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'holiday_tree',
          portrait: '🎄',
          text: {
            hu: {
              cute: 'Elérkezett Szenteste éjjele! A csillogó fa alatt puha párna vár, a díszek pedig halkan fénylenek. Mit választasz, Cirmi?',
              sarcastic: '03:14. A ház csendes. A karácsonyfa csillog. Eljött a nagy macska-döntés pillanata!',
              savage: 'Hajnali három óra! Minden ember alszik, a karácsonyfa előtted áll — béke vagy legendás gravitációs teszt?!',
            },
            en: {
              cute: 'Christmas Eve night has arrived! A soft cushion glows beneath the sparkling tree. What do you choose, Cirmi?',
              sarcastic: '03:14 AM. The apartment sleeps. The Christmas tree twinkles. Time for the ultimate feline choice!',
              savage: '3 AM! Humans asleep, glistening tree wide open — cozy monarch or legendary gravity experiment?!',
            },
          },
          choices: [
            {
              id: 'cozy_lap_truce',
              condition: { hasFlags: ['flag_h4_played_safely'] },
              text: {
                hu: {
                  cute: '*Összegömbölyödsz a fa alatt a csillogó szalagoddal, és békésen dorombolsz a családnak!*',
                  sarcastic: '*Kegyesen megkíméled a fát, elhelyezkedsz a legszebb ajándékdobozon, és királyi dorombolásba kezdesz!*',
                  savage: '*Fenséges uralkodóként az ölébe ugrasz a gazdinak — a fa áll, a becsületed makulátlan, a jutalomfalat garantált!*',
                },
                en: {
                  cute: '*Curl up peacefully beneath the tree with your ribbon toy and purr the family to sleep!*',
                  sarcastic: '*Graciously spare every ornament, claim the fanciest gift box as your throne, and purr like royalty!*',
                  savage: '*Leap regally onto the nearest warm lap — tree intact, dignity maximal, gourmet holiday fish guaranteed!*',
                },
              },
              response: {
                hu: {
                  cute: 'Reggel a család elérzékenyülve talál rád a sértetlen fa alatt — mindenki extra simivel és finomsággal ünnepel!',
                  sarcastic: 'Csoda Alsóbejglin: egy macska, egy karácsonyfa és ZERO törött dísz! Megérdemelted a karácsonyi lazacot!',
                  savage: 'Történelmi karácsonyi béke! A fa áll, mindenki téged imád, és megkaptad a legnagyobb adag halat!',
                },
                en: {
                  cute: 'In the morning the family finds you purring beneath an untouched tree — extra cuddles and treats for all!',
                  sarcastic: 'Miracle in Alsóbejgli: one cat, one tree, ZERO broken baubles! Enjoy your VIP holiday salmon!',
                  savage: 'Historic holiday peace! Tree standing tall, humans adoring you, maximum fish feast unlocked!',
                },
              },
              effects: {
                setFlags: ['flag_h4_peaceful_monarch', 'flag_h4_finale_done', 'flag_finale_triggered'],
                meterDelta: { harmony: 16, spirit: 16 },
              },
            },
            {
              id: 'gravity_test_chaos',
              text: {
                hu: {
                  cute: '*Óvatosan megböksz egy kis műanyag gömböt — jaj, gurul végig a szobán, micsoda móka!*',
                  sarcastic: '*Tudományos okokból megpofozol egy alsó díszt... aztán még kettőt... na jó, egy egész lavina gurul!*',
                  savage: '*TUDOMÁNY IDŐ! Egyetlen elegáns mancsmozdulattal elindítod a 03:14-es gömb-bajnokságot!*',
                },
                en: {
                  cute: '*Give one low plastic bauble a playful boop — whoops, it rolls across the rug like a tiny comet!*',
                  sarcastic: '*For purely scientific gravity research, you bat one ornament... then three more... rolling symphony!*',
                  savage: '*SCIENCE TIME! One regal paw-swipe launches the 03:14 AM Holiday Bauble Grand Prix!*',
                },
              },
              response: {
                hu: {
                  cute: 'Hoppá, kis zörgés lett belőle, de senki nem bántódott, a család pedig nevetve szedte össze a guruló díszeket!',
                  sarcastic: 'A gravitáció 100%-osan működik! Kicsit ferde lett a fa, de egyetlen ártatlan pislogásoddal mindent megbocsátottak!',
                  savage: 'Tudományos kísérlet igazolva: minden gömb gurul! A család először felsóhajtott, aztán nevetve megsimogatott!',
                },
                en: {
                  cute: 'Oops, a cheerful clatter of rolling baubles — nobody hurt, and the family laughed gathering them up!',
                  sarcastic: 'Gravity confirmed 100% operational! The tree leans slightly, yet one innocent meow secured full pardon!',
                  savage: 'Hypothesis proven: spheres roll! Humans sighed for three seconds, then melted at your giant cute eyes!',
                },
              },
              effects: {
                setFlags: ['flag_h4_gravity_chaos', 'flag_h4_finale_done', 'flag_finale_triggered'],
                meterDelta: { stress: 22, harmony: -16 },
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
      badgeIcon: '👑',
      title: {
        hu: 'Titkos Befejezés: Karácsony Felséges Uralkodója',
        en: 'Secret Ending: Supreme Holiday Monarch',
      },
      summary: {
        hu: {
          cute: 'Békét kötöttél a Suttogó Fenyővel, megvigasztaltad a Bejglit, megkímélted az összes díszt, és boldogan dorombolsz a család szívében! Igazi karácsonyi tündérmese!',
          sarcastic: 'Történelmi macska-diplomácia: barátság a fenyőfával, tisztelet a Bejglinek, nulla törött gömb — és az egész család téged szolgál ki halászlével!',
          savage: 'Gróf Karmolszky tökéletes uralma! Minden gömb ép, a fenyő hálás, a Bejgli rajong érted, és tiéd a legmelegebb radiátorhely örökre!',
        },
        en: {
          cute: 'You befriended the Whispering Fir, comforted the Cursed Beigli, spared every bauble, and purred warmth into the entire home — a true winter fairy tale!',
          sarcastic: 'Peak feline diplomacy: pine truce signed, pastry narrator adored, zero ornaments harmed, and gourmet fish served on silver!',
          savage: 'Total benevolent reign of Count Clawdius! Every bauble intact, tree grateful, Beigli charmed, eternal prime radiator seat secured!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Kis csibészség után tiszta dorombolás!', sarcastic: 'Kicsit macskásan morcos, mégis imádnivaló.', savage: 'Fenséges közönyből tiszta szeretet!' },
          en: { cute: 'Tiny mischief turned into pure purrs!', sarcastic: 'Slightly aloof, completely beloved.', savage: 'Regal sass turned warm perfection!' },
        },
        balanced: {
          hu: { cute: 'A legkedvesebb karácsonyi cica!', sarcastic: 'Tökéletes macska-egyensúly.', savage: '10/10 macska-felsőbbrendűség!' },
          en: { cute: 'The sweetest holiday kitty ever!', sarcastic: 'Purr-fect feline balance.', savage: '10/10 feline majesty!' },
        },
        saint: {
          hu: { cute: 'Igazi szent kis doromboló angyal!', sarcastic: 'Olyan jó cica voltál, hogy a fenyőfa is meghajolt előtted!', savage: 'Szent Cirmi, Alsóbejgli védőszentje!' },
          en: { cute: 'A true purring little Christmas angel!', sarcastic: 'So noble even the Christmas tree bowed in respect!', savage: 'Saint Cirmi, Patron Kitty of Alsóbejgli!' },
        },
      },
      unlocksHeroIds: ['hero_06_sentient_tree', 'hero_11_led_neighbor'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Öntudatos Karácsonyfa és a LED-fanatikus szomszéd!', sarcastic: 'Feloldva: Nordmann Feri (a Fa) és Wattos Vili (a LED-szomszéd)!', savage: 'Feloldva: az Öntudatos Fa és a 40 000 LED-es szomszéd!' },
        en: { cute: 'Unlocked: The Sentient Christmas Tree and the LED-Fanatic Neighbor!', sarcastic: 'Unlocked: The Sentient Tree and the 40,000-LED Neighbor!', savage: 'Unlocked: Sentient Tree and Megawatt Neighbor!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🐾',
      title: {
        hu: 'Szívhez Szóló: Békés Dorombolás a Fa Alatt',
        en: 'Heart-Warming: Peaceful Purrs Beneath the Tree',
      },
      summary: {
        hu: {
          cute: 'A saját szalagoddal játszva egyetlen dísz sem sérült, és boldogan szundikáltál a meleg takarón!',
          sarcastic: 'Meglepő önuralom: minden üveggömb megúszta, te meg bezsebelted az összes karácsonyi simit!',
          savage: 'Békés macska-győzelem: nulla törött dísz, maximális jutalomfalat!',
        },
        en: {
          cute: 'Playing safely with your ribbon toy kept every bauble shining while you napped on the cozy blanket!',
          sarcastic: 'Shocking feline restraint: every heirloom bauble survived and you collected nonstop chin scratches!',
          savage: 'Peaceful kitty victory: zero casualties, maximum holiday treats!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Cuki kis karácsonyi cica!', sarcastic: 'Becsületes béke!', savage: 'Méltóságteljes fegyverszünet!' },
          en: { cute: 'Adorable holiday kitty!', sarcastic: 'Honorable truce!', savage: 'Dignified ceasefire!' },
        },
        balanced: {
          hu: { cute: 'Meghitt, meleg ünnep!', sarcastic: 'Szép munka, Cirmi!', savage: 'Királyi teljesítmény!' },
          en: { cute: 'Warm, cozy holiday!', sarcastic: 'Nice work, Cirmi!', savage: 'Regal performance!' },
        },
        saint: {
          hu: { cute: 'Mindenki rajong a kedvességedért!', sarcastic: 'A legcukibb cica a kerületben!', savage: 'Szent-szintű dorombolás!' },
          en: { cute: 'Everyone adores your sweetness!', sarcastic: 'Sweetest cat in the district!', savage: 'Saint-tier purring!' },
        },
      },
      unlocksHeroIds: ['hero_06_sentient_tree'],
      nextHeroHint: {
        hu: { cute: 'Tipp: köss békét a Suttogó Fenyővel és a Bejglivel a titkos befejezésért! Feloldva: a Fa.', sarcastic: 'Tipp: Suttogó Fenyő + LED-nyom = titkos befejezés! Feloldva: a Fa.', savage: 'Pacsizz a Suttogó Fenyővel és a LED-ekkel a titkos végért! Feloldva: a Fa.' },
        en: { cute: 'Tip: sign the truce with the Whispering Fir & check the LEDs for the secret ending! Unlocked: The Tree.', sarcastic: 'Hint: Whispering Fir pact + LED fusebox clue unlocks the secret ending! Unlocked: The Tree.', savage: 'Parley with the pine & inspect the LEDs next run for the secret ending! Unlocked: The Tree.' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🎗️',
      title: {
        hu: 'Túlélve: Meleg Radiátor, Teli Pocak',
        en: 'Survived: Warm Radiator, Full Tummy',
      },
      summary: {
        hu: {
          cute: 'Kellemes kis ünnepi séta volt, most pedig jöhet egy nagy szundi a meleg radiátor mellett!',
          sarcastic: 'Megvolt a karácsonyi járőrözés, a díszek nagyjából túlélték, és vár a délutáni szundi.',
          savage: 'Szilárd macska-karácsony: meleg radiátor, puha fotel, nulla stressz.',
        },
        en: {
          cute: 'A lovely snowy patrol, and now time for a long cozy nap beside the warm radiator!',
          sarcastic: 'Holiday patrol complete, ornaments mostly intact, afternoon nap scheduled.',
          savage: 'Solid feline holiday: warm radiator, soft armchair, zero regrets.',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Nyugis cica-ünnep!', sarcastic: 'Kényelmes macska-üzemmód.', savage: 'Független macska-stílus!' },
          en: { cute: 'Chill kitty holiday!', sarcastic: 'Classic cat cruise control.', savage: 'Independent feline energy!' },
        },
        balanced: {
          hu: { cute: 'Boldog, békés ünnep!', sarcastic: 'Kellemes dorombolás!', savage: 'Stabil macska-győzelem!' },
          en: { cute: 'Happy, peaceful holiday!', sarcastic: 'Cozy purr vibes!', savage: 'Solid kitty win!' },
        },
        saint: {
          hu: { cute: 'Igazi kis angyal-cica!', sarcastic: 'Nagyon jó cica voltál!', savage: 'Szent-szintű szundi!' },
          en: { cute: 'A true little angel kitty!', sarcastic: 'Very good kitty!', savage: 'Saint-tier snoozing!' },
        },
      },
      unlocksHeroIds: ['hero_06_sentient_tree'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: az Öntudatos Karácsonyfa!', sarcastic: 'Feloldva: az Öntudatos Karácsonyfa!', savage: 'Feloldva: az Öntudatos Karácsonyfa!' },
        en: { cute: 'Unlocked: The Sentient Christmas Tree!', sarcastic: 'Unlocked: The Sentient Christmas Tree!', savage: 'Unlocked: The Sentient Christmas Tree!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: {
        hu: 'Katasztrófa: 03:14-es Gömb-Bajnokság',
        en: 'Disaster: The 03:14 AM Bauble Grand Prix',
      },
      summary: {
        hu: {
          cute: 'Gurultak a kis műanyag gömbök a szőnyegen — nagy móka volt, és egy cuki dorombolással mindenki nevetve megbocsátott!',
          sarcastic: 'A hajnali 3-as gravitációs teszt maradéktalanul sikerült! A fa kicsit megbillent, de olyan aranyosan néztél, hogy végül jutalomfalatot kaptál!',
          savage: 'Legendás 03:14-es gömb-káosz! Két perc alatt megdöntötted a panelház rekordját, aztán egyetlen bűnbánó miaúval megúsztad!',
        },
        en: {
          cute: 'Plastic baubles rolled across the carpet in a silly parade — and one sweet purr got everyone laughing!',
          sarcastic: 'The 3 AM gravity experiment succeeded wildly! Tree slightly tilted, yet one giant-eyed meow earned instant forgiveness!',
          savage: 'Legendary 03:14 AM Bauble Grand Prix! Shattered zero hearts, tilted one spruce, got pardoned via weaponized cuteness!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'Kis csibész cica!', sarcastic: 'Tiszta macska-káosz!', savage: 'Gróf Karmolszky lecsapott!' },
          en: { cute: 'Playful little rascal!', sarcastic: 'Pure chaotic cat energy!', savage: 'Count Clawdius strikes!' },
        },
        balanced: {
          hu: { cute: 'Senki sem tud haragudni rád!', sarcastic: 'Mindenki nevetett rajta reggel!', savage: 'Káosz 100%, cukiság 1000%!' },
          en: { cute: 'Nobody can stay mad at that face!', sarcastic: 'Everyone laughed by morning!', savage: 'Chaos 100%, cuteness 1000%!' },
        },
        saint: {
          hu: { cute: 'Még így is te vagy a család kedvence!', sarcastic: 'A jó karmád miatt még extra halat is kaptál!', savage: 'Szent cukiság-immunitás!' },
          en: { cute: 'Still the family’s #1 darling!', sarcastic: 'Good karma still earned you extra salmon!', savage: 'Saint-tier cuteness immunity!' },
        },
      },
      unlocksHeroIds: ['hero_06_sentient_tree'],
      nextHeroHint: {
        hu: { cute: 'Legközelebb készítsd el a Királyi Játékot a Lift + Utca tárgyakból! Feloldva: a Fa.', sarcastic: 'Próbáld ki a szalag + macskamenta kombinációt! Feloldva: a Fa.', savage: 'Készítsd el a Királyi Csalit a békés végért! Feloldva: a Fa.' },
        en: { cute: 'Next time craft the Royal Toy from Elevator + Street items! Unlocked: The Tree.', sarcastic: 'Try combining ribbon + catnip next run! Unlocked: The Tree.', savage: 'Craft the Royal Decoy next run for peak monarch status! Unlocked: The Tree.' },
      },
    },
  },
  resolveEnding({ flags }) {
    if (flags.includes('flag_h4_gravity_chaos')) {
      return 'disaster';
    }
    if (
      flags.includes('flag_h4_peaceful_monarch') &&
      flags.includes('flag_h4_pine_pact') &&
      flags.includes('flag_h4_checked_leds')
    ) {
      return 'secret';
    }
    if (flags.includes('flag_h4_peaceful_monarch') || flags.includes('flag_h4_played_safely')) {
      return 'heartwarming';
    }
    return 'survived';
  },
};
