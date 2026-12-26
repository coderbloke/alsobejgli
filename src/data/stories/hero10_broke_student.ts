import type { HeroStory } from '../../types/game';

export const HERO_10_STORY: HeroStory = {
  heroId: 'hero_10_broke_student',
  introNarrator: {
    hu: {
      cute: 'Szia, Bence! A bejgli drukkol neked — harminc euróval és hatalmas kreativitással indulsz haza! Mutasd meg, hogy a legkedvesebb ajándékok szívből készülnek!',
      sarcastic: 'Üdv a 12 000 forintos kihívásban, Tízezres Tomi! A megátkozott bejgli veled van: hat ajándék, egy vonatjegy és egy tál meleg vacsora 30 euróból — induljon a túlélőjáték!',
      savage: 'Harminc euró, egy zacskó instant tészta és végtelen magyar leleményesség! Ne hagyd, hogy a bankautomata sírva fakadjon — hozz össze legendás karácsonyt aprópénzből!',
    },
    en: {
      cute: 'Hey Bence! The beigli is cheering for you — heading home with €30 and boundless creativity! Show everyone the warmest gifts come from the heart!',
      sarcastic: 'Welcome to the €30 Challenge, Thirty-Euro Theo! Your cursed pastry narrator salutes you: six gifts, a train ticket, and dinner on 12,000 forints — game on!',
      savage: 'Thirty euros, instant ramen grit, and world-class student improvisation! Outsmart the December price tags and win Christmas on pocket change!',
    },
  },
  startingItems: ['thirty_euro_note'],
  goals: [
    {
      id: 'goal_h10_bag',
      title: { hu: 'Készítsd el a 30 Eurós Csoda-ajándékcsomagot', en: 'Craft the €30 Miracle Gift Bag' },
      hint: {
        hu: {
          cute: 'Szerezz papírcsillagokat az Arany Bejgli Kocsmában és kedvezményes diákjegyet a Villamosmegállóban, majd kombináld őket!',
          sarcastic: 'Kocsma (kézzel hajtogatott csillagok) + Villamosmegálló (diákjegy-kupon) → kombináld a táskádban!',
          savage: 'Kocsmai ingyen tea + kézműves csillagok + diák-kupon a Megállóból = 30 eurós győzelem!',
        },
        en: {
          cute: 'Gather origami stars at the Golden Beigli Pub and a student discount ticket at the Tram Stop, then combine them!',
          sarcastic: 'Pub (paper stars) + Tram Stop (student travel coupon) → combine in your bag!',
          savage: 'Score free pub tea, handmade paper stars, and a student coupon, then combine!',
        },
      },
      completedWhen: { hasFlags: ['flag_h10_miracle_bag'] },
    },
    {
      id: 'goal_h10_home',
      title: { hu: 'Érj haza a Nagyszülők Házába karácsonyra', en: 'Arrive home at the Grandparents’ House for Christmas' },
      hint: {
        hu: {
          cute: 'Utazz a Nagyszülők Házába, és add át a szívből készült ajándékaidat!',
          sarcastic: 'Irány vidékre a nagyszülőkhöz — végre ingyen meleg étel és ölelés!',
          savage: 'Húzz ki vidékre: nulla kiadás, végtelen töltött káposzta!',
        },
        en: {
          cute: 'Head to the Grandparents’ House and share your handmade gifts!',
          sarcastic: 'Travel to the Countryside — home-cooked feast and warm hugs await!',
          savage: 'Make it to Grandma’s house: €0 spent on dinner, infinite stuffed cabbage!',
        },
      },
      completedWhen: { hasFlags: ['flag_h10_finale_done'] },
    },
  ],
  items: {
    thirty_euro_note: {
      id: 'thirty_euro_note',
      icon: '💶',
      name: { hu: 'A Szent 30 Eurós Büdzsé', en: 'The Sacred €30 Budget' },
      description: {
        hu: { cute: 'Gondosan beosztott ünnepi keret minden apró meglepetéshez.', sarcastic: 'Tizenkétezer forint: Felsőbejglin egyetlen forralt bor, Alsóbejglin egy egész karácsony!', savage: 'Harminc euró — vigyázz rá úgy, mint a szemed fényére!' },
        en: { cute: 'Carefully stretched holiday cash for thoughtful surprises.', sarcastic: 'Twelve thousand forints: buys one posh candle in Felsőbejgli, or an entire Christmas in Alsóbejgli!', savage: 'Thirty crisp euros standing between you and instant-noodle Christmas Eve!' },
      },
      lookText: {
        hu: { cute: 'Ügyes tervezéssel mindenre elég lesz!', sarcastic: 'Csak nehogy ránézz egy felsőbejgli árcédulára!', savage: 'Minden forint számít!' },
        en: { cute: 'With clever heart, it will cover everything!', sarcastic: 'Just don’t make eye contact with Felsőbejgli prices!', savage: 'Guard every single forint!' },
      },
    },
    origami_stars: {
      id: 'origami_stars',
      icon: '✨',
      name: { hu: 'Kézzel Hajtogatott Papírcsillagok', en: 'Handmade Origami Christmas Stars' },
      description: {
        hu: { cute: 'Gyönyörű, szívből készített karácsonyi csillagok minden családtag nevével!', sarcastic: 'Költség: 0 Ft. Érzelmi érték: felbecsülhetetlen — a nagyi elsírja magát tőle!', savage: 'Ingyen van, szebb a bolti díszeknél, és garantálja a legnagyobb adag bejglit!' },
        en: { cute: 'Lovely hand-folded winter stars personalized for every family member!', sarcastic: 'Cost: €0. Emotional value: priceless — guaranteed Grandma tears!', savage: 'Zero cost, prettier than mall ornaments, unlocks VIP beigli portions!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a diák-utazási kuponnal!', sarcastic: 'Kombináld a diákkuponnal a táskádban!', savage: 'Kombináld a kuponnal!' },
        en: { cute: 'Combine with the student travel voucher!', sarcastic: 'Combine with the student voucher in your bag!', savage: 'Combine with the coupon now!' },
      },
    },
    student_voucher: {
      id: 'student_voucher',
      icon: '🎟️',
      name: { hu: '90%-os Diák Ünnepi Jegy', en: '90% Student Holiday Pass' },
      description: {
        hu: { cute: 'Kedvezményes diákjegy, amivel szinte ingyen hazajutsz vidékre!', sarcastic: 'A magyar diákkedvezmény igazi csodája: 350 forintért elvisz a világ végére!', savage: 'A csóró egyetemista legnagyobb szövetségese: a 90%-os diákjegy!' },
        en: { cute: 'Hungary’s famous student transit discount — takes you home for pocket change!', sarcastic: 'Hungarian student travel magic: crosses the whole region for one euro!', savage: 'Broke student superpower: 90% off transit straight to free grandma food!' },
      },
      lookText: {
        hu: { cute: 'Kombináld a kézműves csillagokkal!', sarcastic: 'Kombináld a csillagokkal a Csoda-csomaghoz!', savage: 'Kombináld a csillagokkal!' },
        en: { cute: 'Combine with the origami stars!', sarcastic: 'Combine with the stars for the €30 Miracle Bag!', savage: 'Combine with the stars now!' },
      },
    },
    miracle_bag: {
      id: 'miracle_bag',
      icon: '🎒',
      name: { hu: 'A 30 Eurós Csoda-Hátizsák', en: 'The €30 Miracle Backpack' },
      description: {
        hu: { cute: 'Kézműves csillagok, diákjegy, egy kis fűszeres tea és végtelen szeretet — és még pénzed is maradt!', sarcastic: 'Megcsináltad: teljes karácsony 30 euróból, adósság nélkül!', savage: 'Pénzügyi mestermű: 30 euróból teljes ünnepi győzelem!' },
        en: { cute: 'Handmade stars, student ticket, spiced tea, and boundless love — with change to spare!', sarcastic: 'Impossible achieved: full Hungarian Christmas under €30 with zero debt!', savage: 'Financial wizardry: conquered December on €30 flat!' },
      },
      lookText: {
        hu: { cute: 'Add át a családnak a Nagyszülők Házában!', sarcastic: 'Irány a Nagyszülők Háza!', savage: 'Tálald a Nagyszülők Házában!' },
        en: { cute: 'Share this with family at the Grandparents’ House!', sarcastic: 'Bring this straight to the Village House!', savage: 'Present it at the Village House!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'origami_stars',
      itemB: 'student_voucher',
      resultItemId: 'miracle_bag',
      consumeInputs: true,
      message: {
        hu: { cute: 'Összeállt a 30 Eurós Csoda-Hátizsák — indulhatsz haza vidékre!', sarcastic: 'Nulla mínusz a számlán, száz százalék kreativitás — irány a nagyi!', savage: 'Bumm! Harminc eurós karácsonyi csoda összepakolva!' },
        en: { cute: 'The €30 Miracle Backpack is packed — ready to head home to the countryside!', sarcastic: 'Zero overdraft fees, 100% ingenuity — off to Grandma’s!', savage: 'Boom! €30 holiday miracle packed and ready!' },
      },
      effects: {
        setFlags: ['flag_h10_miracle_bag'],
        meterDelta: { spirit: 14, stress: -10 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h10_tram_booth',
      locationId: 'fb_tram_stop',
      label: { hu: 'Jegypénztár (Diákkedvezmény)', en: 'Ticket Booth (Student Discount)' },
      bounds: { x: 0.24, y: 0.42, w: 0.28, h: 0.34 },
      visualType: 'tram',
      icon: '🎟️',
      visibleWhen: { missingFlags: ['flag_h10_got_voucher'] },
      defaultVerb: 'interact',
      lookText: {
        hu: { cute: 'A sárga villamos megállójában kedvesen adják a 90%-os diákjegyet!', sarcastic: 'Elő a diákigazolvánnyal — 350 forintért hazajutsz!', savage: 'Itt a 90%-os diákjegy — szinte ingyen utazás!' },
        en: { cute: 'The cheerful yellow tram booth issues the 90% student holiday discount!', sarcastic: 'Flash that student ID — whole trip home for pocket change!', savage: 'Grab the 90% student pass before the last tram leaves!' },
      },
      interactText: {
        hu: { cute: 'Megvetted a kedvezményes diákjegyet — alig került valamibe! Új nyom a táblán!', sarcastic: 'Diákjegy a zsebben, a 30 euród még szinte érintetlen!', savage: '90%-os diákjegy megszerezve — pénztárca mosolyog!' },
        en: { cute: 'Picked up the discounted student ticket — barely dented your €30! New clue pinned!', sarcastic: 'Student pass secured, €30 still practically untouched!', savage: 'Student ticket locked in — budget intact!' },
      },
      interactEffects: {
        addItems: ['student_voucher'],
        setFlags: ['flag_h10_got_voucher'],
        discoverClues: ['clue_student_train_ticket'],
        meterDelta: { budget: -3, spirit: 8 },
      },
    },
    {
      id: 'hs_h10_pub_free_tea',
      locationId: 'ab_pub',
      label: { hu: 'Arany Bejgli — Ingyen Diák-Tea & Papír', en: 'Golden Beigli — Free Student Tea & Paper' },
      bounds: { x: 0.36, y: 0.4, w: 0.28, h: 0.34 },
      visualType: 'npc',
      icon: '🫖',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'A pultnál gőzölgő forró tea és színes karácsonyi papírlapok várják a diákokat!', sarcastic: 'Valaki („B.B.”) kifizette az összes diák meleg teáját decemberben!', savage: 'Ingyen meleg tea Béla bácsi titkos keretéből plusz origami-papír!' },
        en: { cute: 'Steaming free tea and festive colored paper await students at the bar!', sarcastic: 'Someone ("B.B.") prepaid hot tea for every broke student all December!', savage: 'Free hot tea courtesy of Uncle Béla’s secret tab plus craft paper!' },
      },
      talkDialogueId: 'dlg_h10_pub',
    },
    {
      id: 'hs_h10_family_welcome',
      locationId: 'cs_village_house',
      label: { hu: 'Családi Asztal (Hazatérés)', en: 'Family Table (Homecoming)' },
      bounds: { x: 0.54, y: 0.44, w: 0.28, h: 0.34 },
      visualType: 'npc',
      icon: '🏠',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'Meleg szoba, friss töltött káposzta és a család tárt karjai várnak!', sarcastic: 'Végre valódi meleg étel az instant tészta után!', savage: 'Ingyen svédasztal a nagyszülőknél — hazaértél!' },
        en: { cute: 'Warm hearth, steaming stuffed cabbage, and open arms await!', sarcastic: 'Real home cooking after three weeks of instant ramen!', savage: 'Homecoming paradise: infinite free food and warm hugs!' },
      },
      talkDialogueId: 'dlg_h10_home',
      itemUses: [
        {
          itemId: 'miracle_bag',
          condition: { missingFlags: ['flag_h10_gifted_stars'] },
          message: {
            hu: { cute: 'Kiosztottad a kézzel hajtogatott csillagokat mindenki nevével — megható öröm töltötte be a szobát!', sarcastic: 'Mindenki a te 0 forintos papírcsillagaidat csodálta a legjobban — még pénzed is maradt!', savage: 'Kézműves kiütéses győzelem! Minden drága plázás ajándékot lemostál a pályáról!' },
            en: { cute: 'You handed out your personalized origami stars — tears of joy all around the room!', sarcastic: 'Your €0 handmade stars stole the entire show — and you still have cash left!', savage: 'Handmade knockout! Crushed every overpriced mall gadget on pure heart!' },
          },
          effects: {
            removeItems: ['miracle_bag'],
            setFlags: ['flag_h10_gifted_stars'],
            meterDelta: { harmony: 18, spirit: 18, stress: -12 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h10_pub: {
      id: 'dlg_h10_pub',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'bartender',
          portrait: '🍻',
          text: {
            hu: { cute: 'Szia, Bence! Egy titokzatos szomszéd kifizette ma a forró teádat — kérsz színes papírt is a csillagokhoz?', sarcastic: 'Üdv, diák! Egy bizonyos „B.B.” előre állta a teádat. Hajtogatnál pár ajándék-csillagot mellé?', savage: 'Ingyen forró tea a ház vendégeként (köszi, Béla bácsi!) — viszed a díszpapírt is?' },
            en: { cute: 'Hey Bence! A mystery neighbor prepaid your hot tea today — want festive paper for origami stars too?', sarcastic: 'Welcome, scholar! A certain "B.B." covered your tea tab. Need craft paper for gifts?', savage: 'Free hot tea on Uncle Béla’s secret tab — grab some star paper while you’re warm!' },
          },
          choices: [
            {
              id: 'fold_stars_kindly',
              condition: { missingFlags: ['flag_h10_got_stars'] },
              text: {
                hu: { cute: 'Nagyon köszönöm! Hajtogatok egy plusz csillagot a pult mellé is hálából!', sarcastic: 'Hatalmas segítség! Csinálok egy arany csillagot a kocsmának is köszönetképp!', savage: 'Király vagy! Kapsz egy bónusz csillagot a pultra köszönetből!' },
                en: { cute: 'Thank you so much! I’ll fold an extra star for the bar counter too!', sarcastic: 'Lifesaver! Folding a bonus gold star for the pub in return!', savage: 'Legend! Leaving a bonus origami star on the bar as thanks!' },
              },
              response: {
                hu: { cute: 'Csodás csillagok születtek — kombináld a diákjeggyel a táskádban!', sarcastic: 'Kész a szett — kombináld a diákjeggyel!', savage: 'Papírcsillagok kész — kombináld a diákjeggyel!' },
                en: { cute: 'Lovely stars folded — combine them with your student pass in inventory!', sarcastic: 'Stars crafted — combine with your student ticket!', savage: 'Stars ready — combine with your pass!' },
              },
              effects: {
                addItems: ['origami_stars'],
                setFlags: ['flag_h10_got_stars'],
                meterDelta: { spirit: 12, karma: 14, stress: -6 },
                kindnessPoints: 2,
              },
            },
          ],
        },
      },
    },
    dlg_h10_home: {
      id: 'dlg_h10_home',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'family',
          portrait: '🏠',
          text: {
            hu: { cute: 'Hazaértél, Bence! Nem számít semmi drága ajándék — csak az, hogy itt vagy velünk!', sarcastic: 'Végre itthon! Ülj le, egyél három tányér levest, olyan sovány vagy a kollégiumtól!', savage: 'A csóró egyetemista hazaért! Jöhet a karácsonyi lakoma?' },
            en: { cute: 'You’re home, Bence! No expensive gift matters — just having you here!', sarcastic: 'Finally home! Sit down and eat three bowls of soup, dorm food shrunk you!', savage: 'The broke student made it home! Ready for infinite free holiday food?' },
          },
          choices: [
            {
              id: 'celebrate_homecoming',
              condition: { hasFlags: ['flag_h10_gifted_stars'] },
              text: {
                hu: { cute: 'Boldog karácsonyt mindenkinek! Nagyon hiányoztatok!', sarcastic: '30 euróból megoldva, zéró adósság, teli asztal — boldog karácsonyt!', savage: 'Harminc euró, száz százalék szeretet — jöhet a töltött káposzta!' },
                en: { cute: 'Merry Christmas everyone! I missed you all so much!', sarcastic: 'Done under €30, zero debt, full table — Merry Christmas!', savage: 'Thirty euros, 100% heart — pass the stuffed cabbage!' },
              },
              response: {
                hu: { cute: 'Meleg ölelés, csillogó papírcsillagok a fán, és a legnagyobb adag bejgli!', sarcastic: 'Még 15 euród is megmaradt januárra — legendás diák-diadal!', savage: 'Pénzügyi és érzelmi győzelem egyszerre!' },
                en: { cute: 'Big hugs, handmade stars twinkling on the tree, and giant slices of beigli!', sarcastic: 'You even kept €15 for January — legendary student triumph!', savage: 'Financial and emotional victory in one sweep!' },
              },
              effects: {
                setFlags: ['flag_h10_miracle_done', 'flag_h10_finale_done', 'flag_finale_triggered'],
              },
            },
            {
              id: 'arrive_empty',
              condition: { missingFlags: ['flag_h10_gifted_stars'] },
              text: {
                hu: { cute: 'Csak magamat hoztam — de teljes szívvel!', sarcastic: 'Ajándékra nem futotta, de itt vagyok én!', savage: 'Üres kézzel, teli szívvel — bocs, 30 euróm volt!' },
                en: { cute: 'Just brought myself — with all my heart!', sarcastic: 'Couldn’t swing gifts, so I’m the gift!', savage: 'Empty hands, huge appetite — €30 life!' },
              },
              response: {
                hu: { cute: '„Te vagy a legszebb ajándék!” — és máris eléd tettek egy hatalmas tál vacsorát!', sarcastic: 'A család nevetve megölelt — senkit nem érdekelt a pénz!', savage: 'Megúsztad! Sőt, még zsebpénzt is csúsztattak a kabátodba!' },
                en: { cute: '"You’re the best gift!" — and a giant warm plate appeared immediately!', sarcastic: 'Everyone hugged you laughing — nobody cared about the price tag!', savage: 'Not only forgiven — Grandma slipped extra cash into your coat!' },
              },
              effects: {
                setFlags: ['flag_h10_simple_home', 'flag_h10_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '🍜',
      title: { hu: 'Titkos Befejezés: A 30 Eurós Karácsonyi Csoda', en: 'Secret Ending: The €30 Christmas Miracle' },
      summary: {
        hu: { cute: 'Kézműves csillagok, kedves borravaló-csillag a kocsmában, 90%-os diákjegy — és még maradt is pénzed, miközben mindenki könnyekig meghatódott!', sarcastic: 'Bebizonyítottad, hogy a legjobb karácsonyhoz nem pláza kell, hanem szív, papír és Béla bácsi ingyen teája!', savage: 'Tízezres Tomi legendája! Zéró adósság, maximális családi szeretet, tele ételhordó dobozok vissza a koliba!' },
        en: { cute: 'Handmade stars, a thank-you star for the pub, a 90% student ticket — cash left over and joyful tears all around!', sarcastic: 'Proved the warmest Christmas takes heart, folded paper, and Uncle Béla’s secret tea tab — not a mall!', savage: 'Legend of Thirty-Euro Theo! Zero debt, peak family warmth, and ten Tupperware boxes packed for the dorm!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Ügyes spórolás, meleg szív!', sarcastic: 'Okos diák!', savage: 'Pénzügyi nindzsa!' }, en: { cute: 'Clever budgeting, warm heart!', sarcastic: 'Smart student!', savage: 'Budget ninja!' } },
        balanced: { hu: { cute: 'Csodás hazatérés!', sarcastic: 'Tökéletes diák-karácsony!', savage: '10/10!' }, en: { cute: 'Wonderful homecoming!', sarcastic: 'Peak student Christmas!', savage: '10/10!' } },
        saint: { hu: { cute: 'Igazi arany szív!', sarcastic: 'Szent egyetemista!', savage: 'Arany karma!' }, en: { cute: 'Heart of gold!', sarcastic: 'Saint student!', savage: 'Gold karma!' } },
      },
      unlocksHeroIds: ['hero_13_retail_worker', 'hero_14_grumpy_uncle'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Bolti Eladó és Béla bácsi!', sarcastic: 'Feloldva: Nóri és a Morgós Nagybácsi!', savage: 'Feloldva: a Bolti Eladó és Béla bácsi!' },
        en: { cute: 'Unlocked: The Retail Worker and Uncle Béla!', sarcastic: 'Unlocked: Retail Worker and Grumpy Uncle!', savage: 'Unlocked: Retail Worker and Grumpy Uncle!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '✨',
      title: { hu: 'Szívhez Szóló: Kézzel Készült Szeretet', en: 'Heart-Warming: Handmade With Love' },
      summary: {
        hu: { cute: 'A papírcsillagok a fa legszebb díszei lettek!', sarcastic: 'Teli has, nulla adósság, boldog család!', savage: 'Diák-győzelem!' },
        en: { cute: 'Your origami stars became the prettiest ornaments on the tree!', sarcastic: 'Full stomach, zero debt, beaming family!', savage: 'Student victory!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép zárás!', sarcastic: 'Ügyes!', savage: 'Sima!' }, en: { cute: 'Nice finish!', sarcastic: 'Slick!', savage: 'Smooth!' } },
        balanced: { hu: { cute: 'Meghitt ünnep!', sarcastic: 'Szuper!', savage: 'Profi!' }, en: { cute: 'Cozy holiday!', sarcastic: 'Great!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Csupa szív!', sarcastic: 'Szent karma!', savage: 'Arany!' }, en: { cute: 'All heart!', sarcastic: 'Saint karma!', savage: 'Gold!' } },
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
      badgeIcon: '🎒',
      title: { hu: 'Túlélve: Koli-Kaja Szüneteltetve', en: 'Survived: Dorm Ramen Paused' },
      summary: {
        hu: { cute: 'Otthon vagy, finom a vacsora és mindenki örül neked!', sarcastic: 'Túlélted 30 euróból, és hat doboz káposztával térsz vissza!', savage: 'Ingyen lakoma biztosítva!' },
        en: { cute: 'Home safe, delicious dinner, and joyful hugs!', sarcastic: 'Survived on €30 and leaving with six Tupperwares of cabbage!', savage: 'Free feast secured!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Jó pihenést!', sarcastic: 'Megvolt!', savage: 'Kész!' }, en: { cute: 'Rest up!', sarcastic: 'Done!', savage: 'Win!' } },
        balanced: { hu: { cute: 'Szép ünnep!', sarcastic: 'Stabil!', savage: 'Oké!' }, en: { cute: 'Nice holiday!', sarcastic: 'Solid!', savage: 'Clean!' } },
        saint: { hu: { cute: 'Sok szeretet!', sarcastic: 'Jó karma!', savage: 'Szent!' }, en: { cute: 'Lots of love!', sarcastic: 'Good karma!', savage: 'Saintly!' } },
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
      title: { hu: 'Katasztrófa: Elfogyott a 30 Euró a Büfében', en: 'Disaster: Blew the €30 at the Snack Stand' },
      summary: {
        hu: { cute: 'Hoppá, elment a keret — de a család örömmel kifizette a jegyedet és jót nevettetek!', sarcastic: 'Elszállt a 30 euró, de a nagyi azonnal kisegített!', savage: 'Nulla forint, 100% családi mentőöv!' },
        en: { cute: 'Oops, the budget vanished — yet family gladly covered your ride and laughed it off!', sarcastic: 'Budget hit zero, Grandma instantly wired rescue funds!', savage: 'Zero euros left, 100% family bailout!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Jövőre jobban megy!', sarcastic: 'Drága tanulság!', savage: 'Káosz!' }, en: { cute: 'Next year!', sarcastic: 'Pricey lesson!', savage: 'Chaos!' } },
        balanced: { hu: { cute: 'Mindenki szeret!', sarcastic: 'Vicces sztori!', savage: 'Legendás!' }, en: { cute: 'Everyone loves you!', sarcastic: 'Fun story!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Jó szívvel segítettek!', sarcastic: 'Karma mentés!', savage: 'Szent mentés!' }, en: { cute: 'Helped with love!', sarcastic: 'Karma rescue!', savage: 'Saint save!' } },
      },
      unlocksHeroIds: ['hero_13_retail_worker'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Bolti Eladó!', sarcastic: 'Feloldva: a Bolti Eladó!', savage: 'Feloldva: a Bolti Eladó!' },
        en: { cute: 'Unlocked: The Retail Worker!', sarcastic: 'Unlocked: The Retail Worker!', savage: 'Unlocked: The Retail Worker!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.budget <= 0) return 'disaster';
    if (flags.includes('flag_h10_miracle_done') && flags.includes('flag_h10_got_stars')) return 'secret';
    if (flags.includes('flag_h10_miracle_done')) return 'heartwarming';
    return 'survived';
  },
};
