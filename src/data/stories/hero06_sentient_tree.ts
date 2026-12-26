import type { HeroStory } from '../../types/game';

export const HERO_06_STORY: HeroStory = {
  heroId: 'hero_06_sentient_tree',
  introNarrator: {
    hu: {
      cute: 'Szia, Nordmann Feri! A bejgli üdvözöl — ma egy büszke, beszélő karácsonyfa szemével játszol! Bizonyítsd be, hogy Alsóbejgli fája a legszebb, és találj egy szerető családot!',
      sarcastic: 'És most egy öntudatra ébredt fenyőfa vagy — mert miért ne?! A megátkozott bejgli szurkol neked: leplezd le Felsőbejgli csalását, és kerüld el a rozsdás fűrészt!',
      savage: 'Na végre egy egyenes gerincű főhős! Üdv, Fenyő Frici! Állíts elégtételt Alsóbejgli becsületének a nagy fa-viszályban, és ne hagyd, hogy szétfaragják a törzsed!',
    },
    en: {
      cute: 'Hello, Nordmann Feri! The beigli welcomes you — today you play as a proud sentient Christmas tree! Shine for Alsóbejgli and find a loving home!',
      sarcastic: 'Now you are a conscious spruce tree — because why not?! Your cursed pastry narrator cheers you on: expose Felsőbejgli’s height fraud and avoid a crooked tree stand!',
      savage: 'Finally, a protagonist with actual backbone! Welcome, Spruce Willis! Settle the Alsóbejgli vs. Felsőbejgli tree feud and protect your trunk from 1978 iron stands!',
    },
  },
  startingItems: ['pine_pride'],
  goals: [
    {
      id: 'goal_h6_crown',
      title: { hu: 'Készítsd el Alsóbejgli Fenyőkoronáját', en: 'Craft the Crown of Alsóbejgli' },
      hint: {
        hu: {
          cute: 'Szerezz csillagot a Felsőbejgli Vásárban és fényes díszt a Családi Házas Utcán, majd kombináld őket!',
          sarcastic: 'Felsőbejgli Vásár (csillag) + Családi Házas Utca (László bácsi LED-dísze) → kombináld a táskádban!',
          savage: 'Zsákolj be egy csillagot Felsőbejgliről és egy LED-díszt László bácsitól, aztán kombináld őket!',
        },
        en: {
          cute: 'Collect a golden star at Felsőbejgli Market and a glowing ornament on Family Houses Street, then combine them!',
          sarcastic: 'Felsőbejgli Market (star) + Family Houses Street (LED ornament) → combine in inventory!',
          savage: 'Grab the star topper and Uncle László’s LED badge, then combine them!',
        },
      },
      completedWhen: { hasFlags: ['flag_h6_crown_ready'] },
    },
    {
      id: 'goal_h6_home',
      title: { hu: 'Válassz otthont a Fenyőfa Piacon', en: 'Choose your holiday home at the Tree Market' },
      hint: {
        hu: {
          cute: 'Térj vissza a Fenyőfa Piacra a szép koronáddal, és találkozz a leendő családoddal!',
          sarcastic: 'Irány vissza a Fenyőfa Piacra a nagy karácsonyi örökbefogadásra!',
          savage: 'Vissza a Fenyőfa Piacra — mutasd meg, ki Alsóbejgli igazi királya!',
        },
        en: {
          cute: 'Return to the Tree Market wearing your crown and meet your new holiday family!',
          sarcastic: 'Back to the Tree Market for your grand holiday adoption!',
          savage: 'Head back to the Tree Market and claim your rightful festive throne!',
        },
      },
      completedWhen: { hasFlags: ['flag_h6_finale_done'] },
    },
  ],
  items: {
    pine_pride: {
      id: 'pine_pride',
      icon: '🌲',
      name: { hu: 'Illatos Nordmann Tartás', en: 'Fragrant Nordmann Poise' },
      description: {
        hu: { cute: 'Friss fenyőillat és ragyogó zöld ágak!', sarcastic: 'Nem hullatod a tűleveleidet január 2-án — elit genetika!', savage: '100% szimmetrikus, nulla kopasz oldal — a fenyőpiac arisztokratája!' },
        en: { cute: 'Fresh pine aroma and lush green boughs!', sarcastic: 'Zero premature needle drop — elite evergreen genetics!', savage: '100% symmetrical, zero bald sides — aristocracy of the pine lot!' },
      },
      lookText: {
        hu: { cute: 'Minden ágad büszkén áll!', sarcastic: 'A sárga villamosról is látszik a tartásod.', savage: 'Felsőbejgli fája sírva fakadna ettől a formától!' },
        en: { cute: 'Every bough stands proud!', sarcastic: 'Visible even from the yellow tram.', savage: 'Felsőbejgli’s booster-box tree could never!' },
      },
    },
    golden_star: {
      id: 'golden_star',
      icon: '⭐',
      name: { hu: 'Elszabadult Csúcsdísz', en: 'Stray Golden Star Topper' },
      description: {
        hu: { cute: 'Ragyogó arany csillag, amelyik egy barátságos fát keres!', sarcastic: 'Lepattant Felsőbejgli dobogós fájáról — nálad sokkal szebb helye lesz!', savage: 'Felsőbejgli hálátlanul elejtette ezt az arany csillagot — most a tiéd!' },
        en: { cute: 'A gleaming gold star looking for a worthy tree!', sarcastic: 'Tumbled off Felsőbejgli’s boosted tree — belongs on an honest evergreen!', savage: 'Rescued from posh Felsőbejgli’s snowbank — pure topper royalty!' },
      },
      lookText: {
        hu: { cute: 'Kombináld egy szép LED-dísszel!', sarcastic: 'Kombináld László bácsi LED-díszével a táskádban!', savage: 'Gyúrd össze a LED-dísszel!' },
        en: { cute: 'Combine with a warm LED ornament!', sarcastic: 'Combine with Uncle László’s LED ornament in your bag!', savage: 'Combine with the LED ornament right now!' },
      },
    },
    led_ornament: {
      id: 'led_ornament',
      icon: '💡',
      name: { hu: 'László bácsi Meleg LED-dísze', en: 'Uncle László’s Warm LED Bauble' },
      description: {
        hu: { cute: 'Kellemes, meleg fényű karácsonyi gömb — szemkímélő és varázslatos!', sarcastic: 'László bácsi egyetlen olyan dísze, amihez nem kell napszemüveg!', savage: 'Csak 400 lumen, de tiszta alsóbejgli szív dobog benne!' },
        en: { cute: 'A warm, gentle glowing holiday bauble — magical without blinding anyone!', sarcastic: 'The one ornament Uncle László owns that doesn’t require welding goggles.', savage: 'Only 400 lumens, yet forged with pure Alsóbejgli pride!' },
      },
      lookText: {
        hu: { cute: 'Kombináld az arany csillaggal!', sarcastic: 'Kombináld az arany csúcsdísszel!', savage: 'Csapj rá az arany csillaggal!' },
        en: { cute: 'Combine with the golden star topper!', sarcastic: 'Combine with the golden star in inventory!', savage: 'Combine with the star now!' },
      },
    },
    crown_of_alsobejgli: {
      id: 'crown_of_alsobejgli',
      icon: '👑',
      name: { hu: 'Alsóbejgli Fenyőkoronája', en: 'Crown of Alsóbejgli' },
      description: {
        hu: { cute: 'Arany csillag és meleg fény — mindenki csodálattal nézi!', sarcastic: 'Tökéletes díszítés, nulla csaló dobogó!', savage: 'Hivatalosan is szebb, mint Felsőbejgli egész főtere!' },
        en: { cute: 'Golden star and warm lantern glow — breathtaking!', sarcastic: 'Pure honest evergreen glory, zero wooden riser crates!', savage: 'Officially outshines every posh square in Felsőbejgli!' },
      },
      lookText: {
        hu: { cute: 'Vidd vissza a Fenyőfa Piacra!', sarcastic: 'Mutasd meg a Fenyőfa Piacon!', savage: 'Irány vissza a Fenyőfa Piacra!' },
        en: { cute: 'Bring this back to the Tree Market!', sarcastic: 'Show off back at the Tree Market!', savage: 'Return to the Tree Market in glory!' },
      },
    },
  },
  combineRules: [
    {
      itemA: 'golden_star',
      itemB: 'led_ornament',
      resultItemId: 'crown_of_alsobejgli',
      consumeInputs: true,
      message: {
        hu: {
          cute: 'Összeállt Alsóbejgli Fenyőkoronája — lágyan fénylik az ágaidon!',
          sarcastic: 'Ragyogsz, mint egy karácsonyi legenda — Felsőbejgli fája reszkethet!',
          savage: 'Bumm! Korona a csúcson, nulla csalás, 100% nordmann dominancia!',
        },
        en: {
          cute: 'The Crown of Alsóbejgli gleams softly atop your boughs!',
          sarcastic: 'Radiating pure festive majesty — Felsőbejgli’s boosted pine is shaking!',
          savage: 'Boom! Crown secured, zero riser crates, 100% Nordmann dominance!',
        },
      },
      effects: {
        setFlags: ['flag_h6_crown_ready'],
        meterDelta: { spirit: 14, harmony: 10 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h6_rival_chat',
      locationId: 'fb_christmas_market',
      label: { hu: 'Felsőbejgli Óriásfája (Rivális)', en: 'Felsőbejgli’s Giant Tree (Rival)' },
      bounds: { x: 0.36, y: 0.22, w: 0.28, h: 0.5 },
      visualType: 'tree',
      icon: '⭐',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Felsőbejgli nagy fája kicsit szomorúan áll a faládán — valójában csak barátkozni szeretne!',
          sarcastic: 'Közelről látszik, hogy a híres felsőbejgli fa is csak egy félénk fenyő, akit ráállítottak egy ládára.',
          savage: 'A nagy rivális közelebbről! Beszélj vele fenyőről fenyőre!',
        },
        en: {
          cute: 'Felsőbejgli’s tall tree looks a little shy on its wooden crate — maybe it just wants a friend!',
          sarcastic: 'Up close, the rival tree is actually embarrassed about the 60 cm booster crate.',
          savage: 'Face to face with the rival evergreen — talk pine to pine!',
        },
      },
      talkDialogueId: 'dlg_h6_rival_tree',
    },
    {
      id: 'hs_h6_led_yard',
      locationId: 'ab_family_houses',
      label: { hu: 'László bácsi Fényes Kertje', en: 'Uncle László’s Glowing Yard' },
      bounds: { x: 0.6, y: 0.38, w: 0.28, h: 0.34 },
      visualType: 'sign',
      icon: '💡',
      visibleWhen: { missingFlags: ['flag_h6_got_led'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'László bácsi mosolyogva ajándékoz egy meleg fényű LED-gömböt a szép nordmann fenyőnek!',
          sarcastic: 'László bácsi meglátott téged, és máris elmorzsolt egy büszke könnycseppet: „Így győzzük le Felsőbejglit!”',
          savage: 'László bácsi azonnal megáldott egy prémium alsóbejgli LED-gömbbel!',
        },
        en: {
          cute: 'Uncle László smiles warmly and gifts a gentle glowing LED bauble for your branches!',
          sarcastic: 'Uncle László wiped a proud tear: "With poise like yours, Alsóbejgli wins the feud!"',
          savage: 'Uncle László instantly knighted you with a gleaming Alsóbejgli LED bauble!',
        },
      },
      interactText: {
        hu: {
          cute: 'Megkaptad a meleg LED-gömböt! Kombináld a csillaggal a táskádban!',
          sarcastic: 'LED-dísz a zsebedben (vagy ágaid között) — kombináld a csillaggal!',
          savage: 'LED-gömb bezsákolva — kombináld a csillaggal!',
        },
        en: {
          cute: 'You received the warm LED ornament! Combine it with the golden star!',
          sarcastic: 'LED bauble tucked in your boughs — combine it with the golden star!',
          savage: 'LED bauble acquired — combine with the star now!',
        },
      },
      interactEffects: {
        addItems: ['led_ornament'],
        setFlags: ['flag_h6_got_led'],
        meterDelta: { spirit: 8 },
      },
    },
    {
      id: 'hs_h6_adoption',
      locationId: 'ab_tree_market',
      label: { hu: 'Ünnepi Család a Piacon', en: 'Holiday Family at Market' },
      bounds: { x: 0.28, y: 0.44, w: 0.3, h: 0.34 },
      visualType: 'npc',
      icon: '👨‍👩‍👧',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'Egy kedves család pont olyan meleg szívű karácsonyfát keres, mint te!',
          sarcastic: 'Végre egy család, amelyik nem akarja elferdíteni a törzsedet egy rozsdás baltával!',
          savage: 'A tökéletes gazdik — és még a szaloncukrot is jó fajtából veszik!',
        },
        en: {
          cute: 'A loving family looking for a proud evergreen just like you!',
          sarcastic: 'Finally, a family that won’t butcher your trunk with a dull saw!',
          savage: 'VIP adoptive family spotted — and they buy real chocolate szaloncukor!',
        },
      },
      talkDialogueId: 'dlg_h6_family',
      itemUses: [
        {
          itemId: 'crown_of_alsobejgli',
          condition: { missingFlags: ['flag_h6_crowned'] },
          message: {
            hu: {
              cute: 'Felragyogott rajtad Alsóbejgli Koronája — az egész piac tapsolva csodált!',
              sarcastic: 'Minden árus megállt a hóban: ilyen gyönyörű fát még nem látott a tér!',
              savage: 'Totális vizuális fölény — mindenki téged akar hazavinni!',
            },
            en: {
              cute: 'The Crown of Alsóbejgli lit up your needles — the entire square applauded!',
              sarcastic: 'Every vendor froze in awe — finest evergreen in town history!',
              savage: 'Total pine dominance — the whole market is cheering your name!',
            },
          },
          effects: {
            removeItems: ['crown_of_alsobejgli'],
            setFlags: ['flag_h6_crowned'],
            meterDelta: { spirit: 16, harmony: 14 },
          },
        },
      ],
    },
  ],
  dialogues: {
    dlg_h6_rival_tree: {
      id: 'dlg_h6_rival_tree',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'rival_tree',
          portrait: '🌲',
          text: {
            hu: {
              cute: 'Szia, alsóbejgli fenyő! Ne haragudj a ládára... a polgármester tett rá, én csak boldog karácsonyt szeretnék mindenkinek!',
              sarcastic: 'Kérlek, ne nevess ki a 60 centis faládám miatt! Nem én kértem, hogy dicsekedjenek velem...',
              savage: 'Oké, lebuktam a dobogóval — de őszintén, én utálom ezt a városrész-viszályt!',
            },
            en: {
              cute: 'Hello, Alsóbejgli fir! Sorry about the wooden crate... they put me up here, I just wish everyone a happy Christmas!',
              sarcastic: 'Please don’t mock my 60 cm booster crate! I never asked to be a status symbol...',
              savage: 'Alright, busted on the riser crate — honestly, I’m sick of this town feud too!',
            },
          },
          choices: [
            {
              id: 'make_tree_peace',
              condition: { missingFlags: ['flag_h6_tree_truce'] },
              text: {
                hu: {
                  cute: 'Nem baj! Legyünk barátok — mindkét városrész megérdemli a szép ünnepet!',
                  sarcastic: 'Fenyő-szolidaritás! Felejtsük el a viszályt — adsz cserébe egy leesett csillagot?',
                  savage: 'Békét kötünk, pajtás! Nem a centiméter számít, hanem a tűlevél-szív!',
                },
                en: {
                  cute: 'No hard feelings! Let’s be friends — both towns deserve a warm Christmas!',
                  sarcastic: 'Evergreen solidarity! Truce signed — mind if I borrow that stray golden star?',
                  savage: 'Peace pact, pal! It’s not about height, it’s about pine heart!',
                },
              },
              response: {
                hu: {
                  cute: 'Hálásan megrezzenti az ágait, és átadja a csillogó arany csillagot — új szomszédsági titok!',
                  sarcastic: 'Békekötés két fa között! Megkaptad a csillagot, és a nagy fa-viszály titka a táblára került!',
                  savage: 'Történelmi fenyő-béke! Csillag a tiéd, nyom a parafatáblán!',
                },
                en: {
                  cute: 'It rustles gratefully and hands you the gleaming golden star — new Neighborhood Secret!',
                  sarcastic: 'Historic pine peace treaty! Golden star acquired and clue pinned to the corkboard!',
                  savage: 'Feud truce signed in sap! Star secured and clue pinned!',
                },
              },
              effects: {
                addItems: ['golden_star'],
                setFlags: ['flag_h6_tree_truce'],
                discoverClues: ['clue_feud_truce'],
                meterDelta: { harmony: 14, spirit: 12, karma: 16 },
                kindnessPoints: 2,
              },
            },
          ],
        },
      },
    },
    dlg_h6_family: {
      id: 'dlg_h6_family',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'family',
          portrait: '👨‍👩‍👧',
          text: {
            hu: {
              cute: 'Nézd, milyen csodás, illatos nordmann fenyő! Vigyük haza az ünnepre?',
              sarcastic: 'Végre egy egyenes fa! És ígérjük, nem vágjuk le a felét a fűrésszel!',
              savage: 'Megtaláltuk a Tökéletes Fát! Készen állsz a nappali főhelyére?',
            },
            en: {
              cute: 'Look at this gorgeous, fragrant Nordmann fir! Shall we bring it home for Christmas?',
              sarcastic: 'Finally a straight tree! And we promise to use a proper modern stand!',
              savage: 'We found The One! Ready to claim the living room spotlight?',
            },
          },
          choices: [
            {
              id: 'go_home_proud',
              condition: { hasFlags: ['flag_h6_crowned'] },
              text: {
                hu: { cute: '*Illatos fenyőágakkal boldogan bólintasz!*', sarcastic: '*Fenséges tűlevél-suhogással elfogadod a VIP-talpat!*', savage: '*Irány a meleg nappali — csak jó szaloncukrot tegyetek rám!*' },
                en: { cute: '*Rustle your fragrant boughs in joyful agreement!*', sarcastic: '*Majestic needle shimmer accepting the VIP tree stand!*', savage: '*To the warm living room — hang only top-shelf candies on me!*' },
              },
              response: {
                hu: { cute: 'Szeretettel hazavittek, és te lettél az egész utca legszebb karácsonyfája!', sarcastic: 'Nulla fűrészelés, teli szaloncukor, barátságos macska — mennyország!', savage: 'Fenyő-diadal! A nappali királya lettél!' },
                en: { cute: 'They carried you home with love — the brightest Christmas tree on the street!', sarcastic: 'Zero trunk hacking, full candy wrappers, polite cat — evergreen paradise!', savage: 'Pine victory! Undisputed king of the living room!' },
              },
              effects: {
                setFlags: ['flag_h6_home_happy', 'flag_h6_finale_done', 'flag_finale_triggered'],
                meterDelta: { spirit: 14, harmony: 12 },
              },
            },
            {
              id: 'go_home_plain',
              condition: { missingFlags: ['flag_h6_crowned'] },
              text: {
                hu: { cute: '*Még díszek nélkül is szívesen mész velük!*', sarcastic: '*Elég volt a fagyoskodásból — vigyetek be a melegbe!*', savage: '*Mindegy, csak ne maradjunk kint a hóban!*' },
                en: { cute: '*Even unadorned, you’re happy to come home!*', sarcastic: '*Enough freezing in the lot — take me indoors!*', savage: '*Whatever, just get my roots out of the slush!*' },
              },
              response: {
                hu: { cute: 'Kicsit egyszerűbben, de nagy szeretettel díszítettek fel otthon!', sarcastic: 'Bekerültél a nappaliba — és még csak nem is lettél nagyon ferde!', savage: 'Bent vagy a melegben, győzelem!' },
                en: { cute: 'Simply dressed, yet wrapped in warmth and love at home!', sarcastic: 'Made it indoors — and only leaning two degrees left!', savage: 'Indoors and cozy, count it!' },
              },
              effects: {
                setFlags: ['flag_h6_plain_home', 'flag_h6_finale_done', 'flag_finale_triggered'],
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
      badgeIcon: '🎄',
      title: { hu: 'Titkos Befejezés: A Két Városrész Békefája', en: 'Secret Ending: Peace Tree of Both Towns' },
      summary: {
        hu: { cute: 'Békét kötöttél Felsőbejgli fájával, megkoronáztak Alsóbejglin, és a meleg nappaliban Cirmi is békésen dorombol alattad!', sarcastic: 'Történelmi fenyő-diplomácia: vége a fa-viszálynak, nulla törött gömb, egyetlen üres szaloncukorpapír sem maradt rajtad!', savage: 'Nordmann Feri legendája! Kibékítetted a két várost és meghódítottad az egész környék szívét!' },
        en: { cute: 'You made peace with Felsőbejgli’s tree, wore Alsóbejgli’s crown, and even Cirmi purrs safely beneath your boughs!', sarcastic: 'Historic evergreen diplomacy: town feud healed, zero broken baubles, zero empty foil wrappers!', savage: 'Legend of Spruce Willis! United both rival towns and conquered Christmas!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Büszke, de meleg szívű fenyő!', sarcastic: 'Kicsit szúrós, mégis imádnivaló.', savage: 'Tüskés stílus, arany gyanta!' }, en: { cute: 'Proud yet warm evergreen!', sarcastic: 'Prickly outside, sweet inside.', savage: 'Sharp needles, gold sap!' } },
        balanced: { hu: { cute: 'Tökéletes karácsonyfa!', sarcastic: 'Kiegyensúlyozott nordmann!', savage: '10/10 fenyő!' }, en: { cute: 'Perfect Christmas tree!', sarcastic: 'Balanced Nordmann!', savage: '10/10 spruce!' } },
        saint: { hu: { cute: 'A béke szimbóluma lettél!', sarcastic: 'Szent Nordmann Feri!', savage: 'Szent fenyő-aura!' }, en: { cute: 'A true symbol of peace!', sarcastic: 'Saint Spruce Willis!', savage: 'Saintly pine aura!' } },
      },
      unlocksHeroIds: ['hero_11_led_neighbor'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a LED-fanatikus szomszéd!', sarcastic: 'Feloldva: László bácsi, a 40 000 LED bajnoka!', savage: 'Feloldva: a LED-fanatikus szomszéd!' },
        en: { cute: 'Unlocked: The LED-Fanatic Neighbor!', sarcastic: 'Unlocked: Uncle László, 40,000-LED Champion!', savage: 'Unlocked: The LED-Fanatic Neighbor!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '⭐',
      title: { hu: 'Szívhez Szóló: A Nappali Csillaga', en: 'Heart-Warming: Star of the Living Room' },
      summary: {
        hu: { cute: 'Gyönyörűen csillogsz a családi nappali közepén!', sarcastic: 'Megúsztad a fűrészt és ragyogsz, mint egy fődíj!', savage: 'Igazi karácsonyi csúcsforma!' },
        en: { cute: 'You sparkle lovingly at the heart of the living room!', sarcastic: 'Dodged the saw and shining like a trophy!', savage: 'Peak festive evergreen form!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép zárás!', sarcastic: 'Nem rossz!', savage: 'Korrekt!' }, en: { cute: 'Nice finish!', sarcastic: 'Not bad!', savage: 'Solid!' } },
        balanced: { hu: { cute: 'Meghitt karácsony!', sarcastic: 'Tiszta siker!', savage: 'Szuper!' }, en: { cute: 'Cozy Christmas!', sarcastic: 'Clean win!', savage: 'Awesome!' } },
        saint: { hu: { cute: 'Csodás fenyő-szív!', sarcastic: 'Szent fenyő!', savage: 'Arany korona!' }, en: { cute: 'Sweet pine heart!', sarcastic: 'Saint spruce!', savage: 'Golden crown!' } },
      },
      unlocksHeroIds: ['hero_11_led_neighbor'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a LED-fanatikus szomszéd!', sarcastic: 'Feloldva: a LED-fanatikus szomszéd!', savage: 'Feloldva: a LED-fanatikus szomszéd!' },
        en: { cute: 'Unlocked: The LED-Fanatic Neighbor!', sarcastic: 'Unlocked: The LED-Fanatic Neighbor!', savage: 'Unlocked: The LED-Fanatic Neighbor!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🌲',
      title: { hu: 'Túlélve: Meleg Szoba, Kevés Tűlevél', en: 'Survived: Warm Room, Minimal Needle Drop' },
      summary: {
        hu: { cute: 'Kellemes otthonra találtál az ünnepre!', sarcastic: 'Kibírtad januárig zölden — ez már győzelem!', savage: 'Meleg nappali kipipálva!' },
        en: { cute: 'You found a cozy holiday home!', sarcastic: 'Stayed green past New Year’s — solid victory!', savage: 'Indoors and proud!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Jövőre még szebb!', sarcastic: 'Túlélted!', savage: 'Megvan!' }, en: { cute: 'Even brighter next year!', sarcastic: 'Made it!', savage: 'Done!' } },
        balanced: { hu: { cute: 'Békés ünnep!', sarcastic: 'Korrekt fa-élet!', savage: 'Stabil!' }, en: { cute: 'Peaceful holiday!', sarcastic: 'Decent tree life!', savage: 'Solid!' } },
        saint: { hu: { cute: 'Jó szívű fenyő!', sarcastic: 'Kedves fa!', savage: 'Szent fa!' }, en: { cute: 'Kind evergreen!', sarcastic: 'Sweet pine!', savage: 'Saint pine!' } },
      },
      unlocksHeroIds: ['hero_11_led_neighbor'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a LED-fanatikus szomszéd!', sarcastic: 'Feloldva: a LED-fanatikus szomszéd!', savage: 'Feloldva: a LED-fanatikus szomszéd!' },
        en: { cute: 'Unlocked: The LED-Fanatic Neighbor!', sarcastic: 'Unlocked: The LED-Fanatic Neighbor!', savage: 'Unlocked: The LED-Fanatic Neighbor!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: Ferde Talp Kaland', en: 'Disaster: Crooked Stand Adventure' },
      summary: {
        hu: { cute: 'Kicsit megdőltél a talpban, de a család vidáman megtámasztott egy szép szalaggal!', sarcastic: 'A Pisai ferde fenyő — de mindenki imádta a karakteredet!', savage: '45 fokos dőlésszög, 100% karácsonyi humor!' },
        en: { cute: 'You leaned a tiny bit in the stand, so the family tied a cheerful festive ribbon support!', sarcastic: 'The Leaning Fir of Alsóbejgli — everyone loved your quirky charm!', savage: '45-degree lean, 100% unforgettable holiday character!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Mókás este!', sarcastic: 'Ferde, de a miénk!', savage: 'Káosz-fenyő!' }, en: { cute: 'Silly evening!', sarcastic: 'Crooked but loved!', savage: 'Chaos pine!' } },
        balanced: { hu: { cute: 'Mindenki mosolygott!', sarcastic: 'Vicces emlék!', savage: 'Legendás!' }, en: { cute: 'Everyone smiled!', sarcastic: 'Funny memory!', savage: 'Iconic!' } },
        saint: { hu: { cute: 'Szeretettel támasztottak meg!', sarcastic: 'Jó karma tartott meg!', savage: 'Szent egyensúly!' }, en: { cute: 'Held up with love!', sarcastic: 'Karma kept you standing!', savage: 'Saint balance!' } },
      },
      unlocksHeroIds: ['hero_11_led_neighbor'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a LED-fanatikus szomszéd!', sarcastic: 'Feloldva: a LED-fanatikus szomszéd!', savage: 'Feloldva: a LED-fanatikus szomszéd!' },
        en: { cute: 'Unlocked: The LED-Fanatic Neighbor!', sarcastic: 'Unlocked: The LED-Fanatic Neighbor!', savage: 'Unlocked: The LED-Fanatic Neighbor!' },
      },
    },
  },
  resolveEnding({ flags, meters }) {
    if (meters.stress >= 90) return 'disaster';
    if (flags.includes('flag_h6_home_happy') && flags.includes('flag_h6_tree_truce')) return 'secret';
    if (flags.includes('flag_h6_home_happy')) return 'heartwarming';
    return 'survived';
  },
};
