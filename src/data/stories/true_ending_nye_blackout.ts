import type { HeroMetadata, HeroStory } from '../../types/game';

export const TRUE_ENDING_HERO_ID = 'true_ending_nye_blackout';

export const TRUE_ENDING_META: HeroMetadata = {
  id: TRUE_ENDING_HERO_ID,
  number: 15,
  portrait: '🎆',
  unlockedByDefault: false,
  playableInCurrentBuild: true,
  names: {
    realistic_hu: { hu: 'Mind a 14 Hős — Szilveszter Éjjel', en: 'All 14 Heroes — New Year’s Eve' },
    pun: { hu: 'Az Alsóbejgli Összes Hőse', en: 'The Full Alsóbejgli Ensemble' },
    roles_only: { hu: 'Igazi Befejezés: Szilveszteri Áramszünet', en: 'True Ending: NYE Staircase Blackout' },
    en_adapted: { hu: 'All 14 Heroes — Midnight Finale', en: 'All 14 Heroes — Midnight Finale' },
  },
  tagline: {
    hu: {
      cute: 'December 31., 23:45 — áramszünet a panelházban! Mind a 14 hős, Béla bácsi titka, a megátkozott bejgli és az angyal jelentése egyetlen varázslatos éjszakában!',
      sarcastic: '23:45: az 1979-es biztosíték végre megadta magát! Mind a 14 hős együtt rekedt a lépcsőházban — gyertyafény, leleplezett Béla bácsi, felszeletelt Bejgli és éjféli Himnusz!',
      savage: 'BUMM! December 31., 23:45 — elment az áram az egész panelházban! Mind a 14 hős egyetlen sötét lépcsőházban: itt ér össze minden poén, minden titok és minden szív!',
    },
    en: {
      cute: 'Dec 31, 11:45 PM — a power outage brings all 14 heroes together by candlelight! Uncle Béla’s good deeds, the cursed beigli’s homecoming, and Heaven’s warm audit in one magical night!',
      sarcastic: '11:45 PM: the 1979 fusebox finally quit! All 14 heroes trapped in the panel staircase together — candlelight, Uncle Béla exposed, the Beigli eaten with love, and midnight anthem!',
      savage: 'BOOM! Dec 31, 11:45 PM — blackout hits the entire panel block! All 14 heroes stuck in one staircase for the grand finale of kindness, pastry redemption, and midnight lentils!',
    },
  },
  unlockHint: { hu: 'Mind a 14 hős befejezése után nyílik meg!', en: 'Unlocks after completing all 14 heroes!' },
  startLocation: 'ab_panel_staircase',
  startDay: 47, // Dec 31
  initialMeters: { budget: 80, stress: 20, harmony: 85, spirit: 90 },
};

export const TRUE_ENDING_STORY: HeroStory = {
  heroId: TRUE_ENDING_HERO_ID,
  introNarrator: {
    hu: {
      cute: 'December 31., 23:45! Katt — elment az áram a panelházban, és mind a 14 hős együtt gyűlt össze a lépcsőházban! Gyújtsátok meg Béla bácsi gyertyáit, szeleteljetek fel engem szeretettel, és hallgassátok meg az angyal jelentését éjfél előtt!',
      sarcastic: 'BUMM! 23:45-kor lecsapott az 1979-es biztosítéktábla — László bácsi 40 000 LED-je és tizennégy sütő egyszerre sok volt! Mind a 14 hős itt van a lépcsőházban. Ideje lezárni ezt a csodás évadot — és végre megenni a Bejglit!',
      savage: 'Szilveszter, 23:45 — TELJES ÁRAMSZÜNET! Mind a 14 hős (és még a macska meg a fenyőfa is!) összezárva a lépcsőházban. Gyújts gyertyát, buktasd le Béla bácsit, egyél meg engem szeretettel, és szóljon éjfélkor a Himnusz!',
    },
    en: {
      cute: 'Dec 31, 11:45 PM! Click — a power outage gathered all 14 heroes together in the panel staircase! Light Uncle Béla’s candles, slice me with love, and hear the Angel Intern’s report before midnight!',
      sarcastic: 'BOOM! At 11:45 PM the 1979 fusebox finally surrendered to 40,000 LEDs and fourteen ovens! All 14 heroes are trapped in the staircase together. Time for candles, Uncle Béla’s secret, pastry redemption, and midnight!',
      savage: 'New Year’s Eve, 11:45 PM — TOTAL BLACKOUT! All 14 heroes (cat and sentient spruce included!) trapped in one staircase. Light the candles, expose Uncle Béla’s kindness, eat your narrator with love, and ring in Jan 1!',
    },
  },
  startingItems: ['nye_sparklers', 'cursed_beigli_finale'],
  goals: [
    {
      id: 'goal_true_candles',
      title: { hu: 'Gyújtsd meg Béla bácsi gyertyáit és leplezd le jócselekedeteit', en: 'Light Uncle Béla’s candles & reveal his secret good deeds' },
      hint: {
        hu: {
          cute: 'Koppints Béla bácsira a lépcsőházban, hogy fényt gyújtsatok és megköszönjétek egész decemberi jóságát!',
          sarcastic: 'Beszélj Béla bácsival a lépcsőházban — itt az idő, hogy mind a 14 hős megtudja, ki volt „B.B.”!',
          savage: 'Leplezd le Béla bácsit mind a 14 hős előtt a lépcsőházban!',
        },
        en: {
          cute: 'Talk to Uncle Béla in the staircase to light the candles and celebrate his hidden kindness!',
          sarcastic: 'Speak with Uncle Béla in the staircase so all 14 heroes learn who "B.B." really was!',
          savage: 'Expose Uncle Béla’s secret generosity in front of the entire staircase!',
        },
      },
      completedWhen: { hasFlags: ['flag_true_bela_revealed'] },
    },
    {
      id: 'goal_true_beigli',
      title: { hu: 'Szeleteld fel és oszd meg szeretettel a Megátkozott Bejglit', en: 'Slice & share the Cursed Beigli with genuine love' },
      hint: {
        hu: {
          cute: 'Használd a Megátkozott Bejglit a közös lépcsőházi asztalon!',
          sarcastic: 'Válaszd ki a Bejglit a táskádból, és tedd a közös asztalra — végre hazatalál!',
          savage: 'Tedd le a Bejglit a lépcsőházi asztalra és törd meg a 2023-as átkot!',
        },
        en: {
          cute: 'Use the Cursed Beigli on the shared staircase table!',
          sarcastic: 'Select the Cursed Beigli from inventory and plate it on the shared landing table!',
          savage: 'Serve the Cursed Beigli at the staircase table and break the re-gifting curse forever!',
        },
      },
      completedWhen: { hasFlags: ['flag_true_beigli_eaten'] },
    },
    {
      id: 'goal_true_midnight',
      title: { hu: 'Hallgasd meg az Angyal jelentését és köszöntsd az Újévet', en: 'Hear the Angel’s audit report & ring in Midnight' },
      hint: {
        hu: {
          cute: 'Beszélj az Angyal-gyakornokkal a lépcsőházban — jön az éjfél, a Himnusz, a Szózat és a lencse!',
          sarcastic: 'Koppints az Angyal-gyakornokra a váratlanul meleg emberiség-audit és az éjféli koccintás indításához!',
          savage: 'Beszélj az Angyal-gyakornokkal: éjféli harangszó, Himnusz, virsli és lencse indul!',
        },
        en: {
          cute: 'Talk to the Angel Intern in the staircase — midnight, the anthem, and New Year’s lentils await!',
          sarcastic: 'Speak with the Angel Intern for Heaven’s unexpectedly warm report on humanity and midnight!',
          savage: 'Talk to the Angel Intern to file the audit and launch the midnight celebration!',
        },
      },
      completedWhen: { hasFlags: ['flag_true_finale_done'] },
    },
  ],
  items: {
    nye_sparklers: {
      id: 'nye_sparklers',
      icon: '🎇',
      name: { hu: 'Szilveszteri Csillagszórók & Papírtrombita', en: 'NYE Sparklers & Paper Trumpet' },
      description: {
        hu: { cute: 'Fényes csillagszórók és vidám papírtrombita éjfélre!', sarcastic: 'Kötelező magyar szilveszteri kellékek: egy szikrázó bot és egy fülhasogató papírtrombita.', savage: 'Tökéletes éjféli zajkeltő és szikragyár!' },
        en: { cute: 'Bright sparklers and a cheerful paper horn for midnight!', sarcastic: 'Mandatory Hungarian Szilveszter gear: sparklers plus a hilariously loud paper trumpet.', savage: 'Midnight noise-maker and indoor sparkler joy!' },
      },
      lookText: {
        hu: { cute: 'Már csak pár perc éjfélig!', sarcastic: 'Virsli és lencse már rotyog a gáztűzhelyen!', savage: 'Készülj a visszaszámlálásra!' },
        en: { cute: 'Only minutes left until midnight!', sarcastic: 'Wieners and luck lentils already simmering on the gas stove!', savage: 'Countdown imminent!' },
      },
    },
    cursed_beigli_finale: {
      id: 'cursed_beigli_finale',
      icon: '🥨',
      name: { hu: 'A Megátkozott Bejgli (Utolsó Utazása)', en: 'The Cursed Beigli (Final Journey)' },
      description: {
        hu: { cute: 'Annyi év után ma végre tizennégy szerető szív között, örömmel fogy el!', sarcastic: 'A narrátorod az utolsó fejezetben. Szarkasztikus maradtam a végéig — de most tényleg meg vagyok hatódva.', savage: 'Hat áthúzott név, tizennégy hős, egyetlen sötét lépcsőház — szeletelj fel végre szeretettel!' },
        en: { cute: 'After years of being re-gifted, tonight it is finally shared among fourteen loving hearts!', sarcastic: 'Your narrator in the final act. Kept the snark up all month — now genuinely tearing up.', savage: 'Six crossed-out tags, fourteen heroes, one candlelit staircase — slice me up with love!' },
      },
      lookText: {
        hu: { cute: 'Használd a Közös Lépcsőházi Asztalon!', sarcastic: 'Tedd a Közös Asztalra, hadd záruljon le az átok!', savage: 'Tálald a Közös Asztalon!' },
        en: { cute: 'Use on the Shared Staircase Table!', sarcastic: 'Serve on the Shared Table to break the curse forever!', savage: 'Plate me on the Shared Table!' },
      },
    },
  },
  combineRules: [],
  hotspots: [
    {
      id: 'hs_true_bela',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Béla bácsi & A 14 Hős Gyertyafénynél', en: 'Uncle Béla & All 14 Heroes by Candlelight' },
      bounds: { x: 0.14, y: 0.42, w: 0.24, h: 0.36 },
      visualType: 'npc',
      icon: '🕯️',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'Mind a 14 hős gyertyák fényében áll a lépcsőházban: Eszter, Gábor, Dani, Cirmi, az Angyal, a Fenyő, Irénke néni, Lili, Zoltán, Bence, László bácsi, Anna & Máté, Nóri és Béla bácsi!', sarcastic: 'A teljes szereplőgárda összezárva a negyediken — még a macska és a beszélő fenyőfa is befér!', savage: 'Mind a 14 hős gyertyafénynél! Ideje felfedni Béla bácsi egész decemberi titkát!' },
        en: { cute: 'All 14 heroes gather by candlelight on the landing — neighbors, family, cat, sentient tree, and angel alike!', sarcastic: 'The entire 14-hero cast crammed onto the 4th-floor landing — even the cat and talking fir tree!', savage: 'Full 14-hero ensemble in the dark! Time to reveal Uncle Béla’s season-long secret!' },
      },
      talkDialogueId: 'dlg_true_bela',
    },
    {
      id: 'hs_true_table',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Közös Lépcsőházi Szilveszteri Asztal', en: 'Shared Staircase NYE Table' },
      bounds: { x: 0.42, y: 0.52, w: 0.22, h: 0.26 },
      visualType: 'beigli',
      icon: '🍽️',
      defaultVerb: 'look',
      lookText: {
        hu: { cute: 'Főtt virsli, mustár, lencsefőzelék, forró tea — és középen hely a Megátkozott Bejglinek!', sarcastic: 'Szilveszteri svédasztal a linóleumon: virsli, szerencselencse, és egy üres tál a narrátorodnak!', savage: 'Tálald ide a Megátkozott Bejglit a táskádból!' },
        en: { cute: 'Boiled wieners, mustard, luck lentils, hot tea — and a spot of honor right in the center for the Beigli!', sarcastic: 'Improvised Hungarian NYE buffet on panel linoleum: wieners, lentils, and a spot for your narrator!', savage: 'Serve the Cursed Beigli from your inventory right here!' },
      },
      itemUses: [
        {
          itemId: 'cursed_beigli_finale',
          condition: { missingFlags: ['flag_true_beigli_eaten'] },
          message: {
            hu: { cute: 'Felszeleteltétek a Megátkozott Bejglit gyertyafénynél — mindenki kapott egy szeletet, és olyan finom volt, hogy az utolsó morzsáig elfogyott szeretettel!', sarcastic: 'Levettétek a hatrétegű masnit, felszeleteltetek tizennégy felé, és őszinte mosollyal megettétek! „Köszönöm... végre hazataláltam.” — suttogta boldogan a Bejgli.', savage: 'A 2023-as átok hivatalosan is MEGTÖRT! Az utolsó diós morzsáig elfogyott a Bejgli — és életében először tiszta boldogsággal búcsúzott!' },
            en: { cute: 'You sliced the Cursed Beigli by candlelight — all 14 heroes shared a slice with genuine love until the very last crumb!', sarcastic: 'Six re-gifted tags peeled away, fourteen slices shared in candlelight. "Thank you... I finally came home," whispered the Beigli warmly.', savage: 'The 2023 re-gifting curse is BROKEN forever! Eaten down to the last walnut crumb with pure love!' },
          },
          effects: {
            removeItems: ['cursed_beigli_finale'],
            setFlags: ['flag_true_beigli_eaten', 'flag_beigli_loved'],
            meterDelta: { spirit: 20, harmony: 20, karma: 20 },
            advanceGoal: true,
          },
        },
      ],
    },
    {
      id: 'hs_true_angel',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Jézuska Angyal-Gyakornoka (Éjfél!)', en: 'Jézuska’s Angel Intern (Midnight!)' },
      bounds: { x: 0.7, y: 0.36, w: 0.24, h: 0.38 },
      visualType: 'npc',
      icon: '👼',
      defaultVerb: 'talk',
      lookText: {
        hu: { cute: 'Az angyal-gyakornok arany jegyzettömbje lágyan világít a sötét lépcsőházban — 23:58 van!', sarcastic: 'Az angyal-gyakornok mosolyogva írja az utolsó sorokat az emberiségről szóló jelentésébe.', savage: '23:58 — az angyal készen áll leadni a végső auditot, aztán jön az éjfél!' },
        en: { cute: 'The Angel Intern’s golden clipboard glows softly in the dark staircase — it is 11:58 PM!', sarcastic: 'The Angel Intern smiles writing the final lines of Heaven’s report on humanity.', savage: '11:58 PM — talk to the Angel Intern for the final audit and midnight countdown!' },
      },
      talkDialogueId: 'dlg_true_midnight',
    },
  ],
  dialogues: {
    dlg_true_bela: {
      id: 'dlg_true_bela',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'uncle_bela',
          portrait: '🕯️',
          text: {
            hu: { cute: '„Tessék, itt a gyertya, megmondtam, hogy lecsap a biztosíték!” — morogja Béla bácsi, miközben Eszter, Gábor és Bence előveszik a „B.B.” nyugtákat!', sarcastic: '„Csak néhány gyertya volt a zsebemben, semmi ügy!” — de a 14 hős összerakta a parafatábla összes piros fonalát!', savage: 'Béla bácsi gyertyát gyújt — és mindenki egyszerre mutat rá a piros fonalas nyomokkal: „B.B. TE VOLTÁL!”' },
            en: { cute: '"Here are the candles, told you the breaker would blow!" grumbles Uncle Béla as everyone holds up the "B.B." receipts!', sarcastic: '"Just had spare candles lying around, no big deal!" — too late, all 14 heroes connected every red string on the corkboard!', savage: 'Uncle Béla lights the beeswax candles — and all 14 heroes point together: "YOU WERE B.B. ALL SEASON!"' },
          },
          choices: [
            {
              id: 'thank_bela_together',
              condition: { missingFlags: ['flag_true_bela_revealed'] },
              text: {
                hu: { cute: 'Köszönjük a fenyőfákat, a meleg teát, a postai segítséget és ezeket a gyertyákat, Béla bácsi!', sarcastic: 'Lebuktál, te hatalmas szívű mogorva zseni — köszönjük az egész decembert!', savage: 'Alsóbejgli titkos Mikulása leleplezve — ide egy hatalmas csoportos öleléssel!' },
                en: { cute: 'Thank you for the Christmas trees, the hot tea, the post-office rescue, and these candles, Uncle Béla!', sarcastic: 'Busted, you giant-hearted grumpy genius — thank you for saving everyone’s December!', savage: 'Alsóbejgli’s undercover Santa exposed — bring it in for a 14-hero group hug!' },
              },
              response: {
                hu: { cute: 'Béla bácsi megtörli a szemét a sáljával: „Na jó... jó, hogy itt vagytok mindannyian.” A gyertyafény melegen ragyog!', sarcastic: 'Még a legkeményebb magyar nagybácsi is elmosolyodott egy pillanatra — aztán gyorsan megkínált mindenkit virslivel!', savage: 'Hirtelen őszinte pillanat: Béla bácsi halkan elmosolyodik, és a lépcsőház megtelik valódi melegséggel!' },
                en: { cute: 'Uncle Béla dabs his eye with his scarf: "Well... I’m glad you’re all here." Candlelight glows warm across every face!', sarcastic: 'Even Hungary’s gruffest uncle broke into a real grin — then quickly shoved wieners and mustard at everyone!', savage: 'Sudden sincere moment: Uncle Béla smiles for real, and the whole dark stairwell shines!' },
              },
              effects: {
                setFlags: ['flag_true_bela_revealed'],
                meterDelta: { harmony: 20, spirit: 20, karma: 20 },
                advanceGoal: true,
              },
            },
          ],
        },
      },
    },
    dlg_true_midnight: {
      id: 'dlg_true_midnight',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'angel_intern',
          portrait: '👼',
          text: {
            hu: { cute: 'Mindjárt éjfél! Felolvashatom a Mennyei Ajándéklogisztikai Osztály végső jelentését rólatok, emberekről?', sarcastic: '23:59! Mindenki kész? Felolvasom a Mennyei Audit végső bekezdését az emberiségről!', savage: '23:59 — hallgassátok meg az égi audit verdiktjét, mielőtt üt az óra!' },
            en: { cute: 'Almost midnight! May I read the Celestial Gift Logistics Dept.’s final report on humanity?', sarcastic: '11:59 PM! Ready to hear Heaven’s unexpectedly warm final audit on you chaotic mortals?', savage: '11:59 PM — time for the official celestial verdict before the clock strikes twelve!' },
          },
          choices: [
            {
              id: 'ring_in_new_year',
              condition: { hasFlags: ['flag_true_bela_revealed', 'flag_true_beigli_eaten'] },
              text: {
                hu: { cute: 'Hallgassuk meg — és aztán koccintsunk együtt éjfélkor!', sarcastic: 'Olvasd, angyalkám — aztán jöhet a Himnusz, a Szózat, a lencse és a Boldog Új Évet!', savage: 'Jöhet a jelentés, a visszaszámlálás, a Himnusz és a szilveszteri lencse!' },
                en: { cute: 'Please read it — and let’s welcome midnight together!', sarcastic: 'Read it, intern — then cue the Anthem, the Szózat, luck lentils, and Happy New Year!', savage: 'Read the verdict, count down to zero, stand for the Anthem, and bring on January 1!' },
              },
              response: {
                hu: { cute: '„Az emberek zajosak, kapkodnak és vitáznak a töltött káposztán — mégis, amikor kialszik a fény, gyertyát gyújtanak, megosztják a bejglit, és szeretettel tartják egymást. Értékelés: 10/10.” 00:00 — felcsendül a Himnusz, a Szózat, majd a vidám Boldog Új Évet!', sarcastic: '„Jelentés az emberiségről: szervezés 4/10, humor 10/10, egymás iránti szeretet sötétben 100/10.” ÉJFÉL! A zsebrádióból felcsendül a Himnusz és a Szózat, mindenki vigyázzban áll, majd jön a csillagszóró és a lencse!', savage: '„Mennyei Audit: totális decemberi káosz, mégis a legmelegebb szívű banda az univerzumban.” 00:00! Feláll az egész lépcsőház a Himnuszra és a Szózatra, aztán papírtrombita, virsli, lencse és visszakapcsolódó fények — BOLDOG ÚJ ÉVET, ALSÓBEJGLI!' },
                en: { cute: '"Humans are noisy, frantic, and argue over stuffed cabbage — yet when the lights go out, they light candles, share the beigli, and hold each other close. Rating: 10/10." 00:00 — the Anthem and Szózat play softly on a pocket radio, followed by cheers and New Year’s lentils!', sarcastic: '"Audit on Humanity: logistics 4/10, sarcasm 10/10, loving each other in a blackout 100/10." MIDNIGHT! Everyone stands solemnly for the Hungarian Anthem and Szózat, then erupts into paper trumpets, sparklers, wieners, and luck lentils!', savage: '"Celestial Audit: absolute holiday mayhem, yet the warmest-hearted crew in the galaxy." 00:00! All 14 heroes snap respectfully upright for the Anthem and Szózat, then explode into paper horns, lentils, and Happy New Year!' },
              },
              effects: {
                setFlags: ['flag_true_finale_done', 'flag_finale_triggered'],
                unlockAchievements: ['true_ending_complete'],
                meterDelta: { spirit: 20, harmony: 20, stress: -20, karma: 20 },
              },
            },
            {
              id: 'wait_for_checklist',
              condition: { missingFlags: ['flag_true_beigli_eaten'] },
              text: {
                hu: { cute: 'Várj egy pillanatot — előbb gyújtsuk meg Béla bácsi gyertyáit és szeleteljük fel a Bejglit!', sarcastic: 'Még ne! Előbb leplezzük le Béla bácsit és együk meg szeretettel a Bejglit!', savage: 'Állj — a Bejgli még a táskámban van, tálaljuk fel előbb!' },
                en: { cute: 'Hold on a second — let’s light Uncle Béla’s candles and share the Beigli first!', sarcastic: 'Wait! We still need to expose Uncle Béla and eat the Beigli with love!', savage: 'Hold midnight — the Beigli is still in my bag, let’s serve it first!' },
              },
              response: {
                hu: { cute: 'Természetesen — megvárom, amíg mindenki megkapja a szeletét!', sarcastic: 'Még két perc éjfélig — siess a gyertyával és a Bejglivel!', savage: 'Tartom az órát 23:59-en — intézd Béla bácsit és a Bejglit!' },
                en: { cute: 'Of course — I’ll wait until everyone has a slice!', sarcastic: 'Holding the clock at 11:59 — go handle Uncle Béla and the Beigli!', savage: 'Pausing midnight — finish Uncle Béla and plate that Beigli!' },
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
      badgeIcon: '🎆',
      title: {
        hu: 'IGAZI BEFEJEZÉS: Mindenki Karácsonya — Boldog Új Évet!',
        en: 'TRUE ENDING: Everybody’s Christmas — Happy New Year!',
      },
      summary: {
        hu: {
          cute: 'Az áramszünet összehozta mind a 14 hőst a gyertyafényes lépcsőházban. Béla bácsi titkos jócselekedetei napvilágra kerültek, a megátkozott bejgli végre szeretettel elfogyott, az angyal jelentése pedig ragyogó lett. Január 1-jén lencse, nevetés és közös békesség köszöntött Alsóbejglire és Felsőbejglire!',
          sarcastic: 'Mind a 14 hős gyertyafénynél, lebukott a titkos jótevő nagybácsi, a megátkozott bejgli békében hazatalált, a mennyei audit 100/10 lett, és éjfélkor még a papírtrombita is elhallgatott a Himnuszra. Köszönjük, hogy végigjátszottad a Mindenki Karácsonyát!',
          savage: 'TELJES KAMPÁNY KIPIRÍTVA! Mind a 14 hős együtt a sötét lépcsőházban, Béla bácsi elpirult, a Bejgli-átok örökre megtört, az Angyal jelentése aranykeretbe került, és január 1-jén mindenki lencsét kanalazva esküszik: „jövőre novemberben kezdjük!”',
        },
        en: {
          cute: 'The NYE blackout gathered all 14 heroes in the candlelit panel staircase. Uncle Béla’s secret kindness shone bright, the cursed beigli was finally eaten with love, and Heaven’s audit report glowed with warmth. On Jan 1, lentils, laughter, and togetherness blessed both Alsóbejgli and Felsőbejgli!',
          sarcastic: 'All 14 heroes united by candlelight, grumpy Uncle Béla exposed as town Santa, the cursed beigli redeemed to the last crumb, Heaven’s audit scoring 100/10, and midnight solemnity for the Anthem before lentils and paper horns. Thank you for playing Everybody’s Christmas!',
          savage: '100% TRUE ENDING CONQUERED! All 14 heroes packed into one dark panel staircase, Uncle Béla blushing, Beigli curse shattered forever, Celestial Audit framed in gold, and Jan 1 lentil-shoveling underway as everyone repeats: "Next year we’re starting in November!"',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'A végére minden szív melegen ragyogott!', sarcastic: 'Még a legironikusabb Grincs is meghatódott éjfélkor.', savage: 'Tökéletes keserédes-őszinte győzelem!' },
          en: { cute: 'By midnight, every single heart glowed warm!', sarcastic: 'Even the snarkiest Grinch teared up at 00:00.', savage: 'Iconic ironic-to-sincere victory!' },
        },
        balanced: {
          hu: { cute: 'Tökéletes egyensúly nevetés és szeretet között!', sarcastic: 'Pont ilyen a magyar karácsony: hangos, kaotikus és csodálatosan szívhez szóló.', savage: '100% magyar ünnepi tökéletesség!' },
          en: { cute: 'A wonderful balance of laughter and warmth!', sarcastic: 'Authentic Hungarian holidays: loud, chaotic, and unexpectedly heartwarming.', savage: '100% authentic holiday perfection!' },
        },
        saint: {
          hu: { cute: 'Igazi karácsonyi csodát teremtettél mind a 14 történetben!', sarcastic: 'Szent-szintű végigjátszás: a Mennyei Osztály külön szobrot állít neked!', savage: 'Abszolút Szent-státusz Alsóbejglitől Felsőbejgliig!' },
          en: { cute: 'You wove pure holiday magic across all 14 stories!', sarcastic: 'Saint-tier completion: Celestial Gift Logistics just named a star after you!', savage: 'Supreme Saint legend from Alsóbejgli to Felsőbejgli!' },
        },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Boldog Új Évet! Oszd meg az eredménykártyádat és játszd újra más csípősséggel vagy nehézséggel!', sarcastic: 'Boldog Új Évet! Próbáld ki a „Magyar Családi Karácsony” nehézséget vagy a másik nyelvet is!', savage: 'BOLDOG ÚJ ÉVET! Oszd meg a kártyát és gyere vissza Savage + Magyar Családi Karácsony módra!' },
        en: { cute: 'Happy New Year! Share your result card or replay on a new spice or difficulty setting!', sarcastic: 'Happy New Year! Try "Hungarian Family Christmas" difficulty or switch languages for extra jokes!', savage: 'HAPPY NEW YEAR! Share your card and dare a Savage + Hungarian Family Christmas run!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🎆',
      title: { hu: 'IGAZI BEFEJEZÉS: Boldog Új Évet, Alsóbejgli!', en: 'TRUE ENDING: Happy New Year, Alsóbejgli!' },
      summary: {
        hu: { cute: 'Mind a 14 hős együtt köszöntötte az új évet gyertyafénynél!', sarcastic: 'Közös koccintás, lencse, Himnusz és béke!', savage: 'Teljes kampány teljesítve!' },
        en: { cute: 'All 14 heroes welcomed the New Year together by candlelight!', sarcastic: 'Group toast, lentils, Anthem, and peace!', savage: 'Full campaign conquered!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Boldog új évet!', sarcastic: 'Szép volt!', savage: 'Megvan!' }, en: { cute: 'Happy New Year!', sarcastic: 'Nice!', savage: 'Done!' } },
        balanced: { hu: { cute: 'Csodás finálé!', sarcastic: 'Tökéletes!', savage: '10/10!' }, en: { cute: 'Wonderful finale!', sarcastic: 'Perfect!', savage: '10/10!' } },
        saint: { hu: { cute: 'Igazi csoda!', sarcastic: 'Szent finálé!', savage: 'Arany!' }, en: { cute: 'True miracle!', sarcastic: 'Saint finale!', savage: 'Gold!' } },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Köszönjük a játékot!', sarcastic: 'Köszönjük, hogy játszottál!', savage: 'Köszönjük, legenda!' },
        en: { cute: 'Thank you for playing!', sarcastic: 'Thanks for playing!', savage: 'Thanks for playing, legend!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '🥂',
      title: { hu: 'IGAZI BEFEJEZÉS: Január 1. Reggel', en: 'TRUE ENDING: Jan 1 Morning' },
      summary: {
        hu: { cute: 'Boldog, békés új év köszöntött mindenkire!', sarcastic: 'Túlélted november 15-től január 1-ig!', savage: 'Szezon kipipálva!' },
        en: { cute: 'A bright, peaceful New Year dawned on everyone!', sarcastic: 'Survived Nov 15 through Jan 1!', savage: 'Season conquered!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Boldog új évet!', sarcastic: 'Megvolt!', savage: 'Kész!' }, en: { cute: 'Happy New Year!', sarcastic: 'Done!', savage: 'Set!' } },
        balanced: { hu: { cute: 'Békés új évet!', sarcastic: 'Szép menet!', savage: 'Profi!' }, en: { cute: 'Peaceful New Year!', sarcastic: 'Great run!', savage: 'Pro!' } },
        saint: { hu: { cute: 'Szent évkezdés!', sarcastic: 'Arany karma!', savage: 'Szent!' }, en: { cute: 'Saintly start!', sarcastic: 'Gold karma!', savage: 'Saintly!' } },
      },
      unlocksHeroIds: [],
      nextHeroHint: {
        hu: { cute: 'Boldog új évet!', sarcastic: 'Boldog új évet!', savage: 'Boldog új évet!' },
        en: { cute: 'Happy New Year!', sarcastic: 'Happy New Year!', savage: 'Happy New Year!' },
      },
    },
  },
  resolveEnding() {
    return 'secret';
  },
};
