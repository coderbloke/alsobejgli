import type { HeroStory } from '../../types/game';

export const HERO_05_STORY: HeroStory = {
  heroId: 'hero_05_angel_intern',
  introNarrator: {
    hu: {
      cute: 'Szia, kis angyal-gyakornok! A masnis bejgli üdvözöl Alsóbejglin! Gyűjtsd be az elveszett mennyei csomagot a postáról, figyeld meg az emberek kedvességét, és add le az év végi jelentésedet!',
      sarcastic: 'Nahát, megérkezett a Mennyei Ajándéklogisztikai Osztály gyakornoka! A megátkozott bejgli köszönt a terepmunkán. Hajrá: posta, lépcsőház, audit — próbálj meg nem elájulni a magyar decemberi káosztól!',
      savage: 'Üdv a Földön, fizetetlen mennyei gyakornok! Itt lent a bejgli beszél, a posta lassú, a rokonok hangosak — szedd össze a csomagod és írd meg az auditot az emberiségről!',
    },
    en: {
      cute: 'Welcome, Angel Intern! The ribboned beigli greets you in Alsóbejgli! Claim your stray celestial parcel at the post office, witness human kindness, and file your year-end report!',
      sarcastic: 'Look who flew in from the Celestial Gift Logistics Department! Your cursed pastry narrator welcomes you to field work: retrieve your parcel from the Hungarian post office and audit these chaotic mortals.',
      savage: 'Welcome to Earth, unpaid celestial intern! Down here pastries talk, post-office queues bend space-time, and relatives fight over soup — grab your parcel and file Heaven’s audit!',
    },
  },
  startingItems: ['celestial_clipboard'],
  goals: [
    {
      id: 'goal_h5_parcel',
      title: { hu: 'Vedd át a mennyei csomagot a Postán', en: 'Claim the celestial parcel at the Post Office' },
      hint: {
        hu: {
          cute: 'Menj a Postára, és vedd fel az arany pecsétes csomagot!',
          sarcastic: 'Ugorj át a Postára — még a mennyei posta is sorszámot húz Alsóbejglin!',
          savage: 'Irány a Posta, és mentsd ki az arany csomagot a sorszámok karmaiból!',
        },
        en: {
          cute: 'Head to the Post Office and pick up the gold-sealed parcel!',
          sarcastic: 'Visit the Post Office — even Heaven’s express mail gets stuck behind ticket #184.',
          savage: 'Hit the Post Office and extract your glowing parcel!',
        },
      },
      completedWhen: { hasFlags: ['flag_h5_got_parcel'] },
    },
    {
      id: 'goal_h5_dossier',
      title: { hu: 'Állítsd össze a Mennyei Audit-dossziét', en: 'Assemble the Celestial Audit Dossier' },
      hint: {
        hu: {
          cute: 'Gyűjts jószívű példát a Panel Lépcsőházban, és kombináld a mennyei jegyzettömböddel!',
          sarcastic: 'Nézz szét a Panel Lépcsőházban emberi kedvesség után, majd kombináld a táskádban a jegyzettömbbel!',
          savage: 'Keress bizonyítékot arra, hogy az emberek nem menthetetlenek a Lépcsőházban, és kombináld a tábláddal!',
        },
        en: {
          cute: 'Gather an example of human warmth in the Panel Staircase, then combine it with your clipboard!',
          sarcastic: 'Find proof of mortal kindness in the Panel Staircase and combine it with your celestial clipboard.',
          savage: 'Collect hard evidence of human decency in the Panel Staircase and combine it with your clipboard!',
        },
      },
      completedWhen: { hasFlags: ['flag_h5_dossier_ready'] },
    },
    {
      id: 'goal_h5_submit',
      title: { hu: 'Add le a jelentést a Templom téren', en: 'File the audit report at Church Square' },
      hint: {
        hu: {
          cute: 'Térj vissza a Templom térre, és küldd fel a meleg szívű jelentésedet!',
          sarcastic: 'Vissza a Templom térre a mennyei felhő-kapcsolathoz!',
          savage: 'Irány a Templom tér — zárd le a gyakorlatodat egy legendás jelentéssel!',
        },
        en: {
          cute: 'Return to Church Square and send up your warm audit report!',
          sarcastic: 'Head back to Church Square to upload your celestial audit to the cloud.',
          savage: 'Return to Church Square and submit Heaven’s verdict on Alsóbejgli!',
        },
      },
      completedWhen: { hasFlags: ['flag_h5_finale_done'] },
    },
  ],
  items: {
    celestial_clipboard: {
      id: 'celestial_clipboard',
      icon: '📋',
      name: { hu: 'Mennyei Audit-tábla', en: 'Celestial Audit Clipboard' },
      description: {
        hu: {
          cute: 'Arany szegélyű gyakornoki tábla a karácsonyi jó cselekedetek feljegyzéséhez.',
          sarcastic: '„Mennyei Ajándéklogisztika — 4-es számú űrlap: Emberiség Karácsonyi Értékelése.”',
          savage: 'Égi bürokrácia csúcsa: még a felhők felett is van KPI-űrlap!',
        },
        en: {
          cute: 'A gold-trimmed intern clipboard for recording heartwarming holiday deeds.',
          sarcastic: '"Celestial Gift Logistics Form 4B: Annual Mortal Holiday Spirit Audit."',
          savage: 'Peak heavenly bureaucracy — even angels have quarterly audit forms!',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld egy szép emberi kedvesség-jegyzettel!',
          sarcastic: 'Még üres az „Emberi melegség” rovat — kombináld egy igazi bizonyítékkal!',
          savage: 'Töltsd meg valódi alsóbejgli bizonyítékkal — kombináld a táskádban!',
        },
        en: {
          cute: 'Combine this with a note of genuine human kindness!',
          sarcastic: 'The "Human Warmth" column is blank — combine with real field evidence!',
          savage: 'Combine with actual mortal kindness notes in your bag!',
        },
      },
    },
    celestial_parcel: {
      id: 'celestial_parcel',
      icon: '📦',
      name: { hu: 'Elveszett Mennyei Ajándékcsomag', en: 'Lost Celestial Gift Parcel' },
      description: {
        hu: {
          cute: 'Arany pecsétes csomag tele szikrázó csillagporral és ajándékcímkékkel!',
          sarcastic: 'Három hétig pihent a magyar postán, de még mindig enyhén világít.',
          savage: 'Megmentve a földi posta karmaiból — főnököd végre nem rúg ki a felhőről!',
        },
        en: {
          cute: 'Gold-sealed parcel brimming with starlight dust and gift tags!',
          sarcastic: 'Spent three weeks in a Hungarian post office and somehow still glows softly.',
          savage: 'Rescued from mortal bureaucracy — your celestial internship is saved!',
        },
      },
      lookText: {
        hu: {
          cute: 'Milyen szép meleg fényt áraszt!',
          sarcastic: 'Az egyik sarkán pecsét: „Kézbesítési kísérlet: senki nem volt a felhőn.”',
          savage: 'Még egy angyalnak is dobtak sárga értesítőt!',
        },
        en: {
          cute: 'It radiates a lovely golden glow!',
          sarcastic: 'Stamped: "Delivery attempted — nobody home on Cloud 7."',
          savage: 'They literally left a yellow pickup slip for Heaven!',
        },
      },
    },
    warmth_evidence: {
      id: 'warmth_evidence',
      icon: '💌',
      name: { hu: 'Szomszédi Kedvesség-Feljegyzés', en: 'Neighbor Kindness Notes' },
      description: {
        hu: {
          cute: 'Apró, névtelen jó cselekedetek listája a panelházból!',
          sarcastic: 'Titkos fenyőfa-vásárlások, forró teák és megosztott bejgli — ezek az emberek mégis jófejek.',
          savage: 'Kemény bizonyíték arra, hogy a káosz mögött hatalmas szíve van Alsóbejgli lakóinak.',
        },
        en: {
          cute: 'A list of tiny anonymous good deeds spotted across the apartment block!',
          sarcastic: 'Secret tree donations, shared thermoses, kind neighbors — mortals are surprisingly sweet.',
          savage: 'Irrefutable proof that beneath all the shouting, Alsóbejgli has a heart of pure gold.',
        },
      },
      lookText: {
        hu: {
          cute: 'Kombináld a Mennyei Audit-táblával!',
          sarcastic: 'Kombináld az audit-táblával a táskádban!',
          savage: 'Csapj rá a tábláddal a táskádban!',
        },
        en: {
          cute: 'Combine this with your Celestial Audit Clipboard!',
          sarcastic: 'Combine with your clipboard in inventory!',
          savage: 'Merge with the clipboard right now!',
        },
      },
    },
    blessed_audit_dossier: {
      id: 'blessed_audit_dossier',
      icon: '🌟',
      name: { hu: 'Meleg Szívű Mennyei Jelentés', en: 'Warm-Hearted Celestial Report' },
      description: {
        hu: {
          cute: 'Tökéletesen elkészült év végi jelentés: „Alsóbejgli megérdemli a csodát!”',
          sarcastic: 'Váratlanul megható auditjelentés: „Kicsit hangosak, sokat vitáznak a levesen, de nagyon szeretik egymást.”',
          savage: 'Mennyei 5-ös alá: „Teljes káosz, 100% szeretet — javasolt a szilveszteri csoda jóváhagyása!”',
        },
        en: {
          cute: 'Completed year-end report: "Alsóbejgli truly deserves a holiday miracle!"',
          sarcastic: 'Unexpectedly touching audit: "Loud, stubborn about soup, deeply loving — strongly recommended."',
          savage: 'Heavenly A+: "Absolute logistical circus, 100% real heart — approve New Year’s miracle!"',
        },
      },
      lookText: {
        hu: {
          cute: 'Add le a Templom téren a mennyei fénysugárnál!',
          sarcastic: 'Vidd el a Templom térre, és küldd fel a főhadiszállásra!',
          savage: 'Használd a Templom téri fénysugáron!',
        },
        en: {
          cute: 'Deliver this at the glowing Advent spire in Church Square!',
          sarcastic: 'Bring this to Church Square to transmit to Celestial HQ!',
          savage: 'Upload this at Church Square right now!',
        },
      },
    },
  },
  combineRules: [
    {
      itemA: 'celestial_clipboard',
      itemB: 'warmth_evidence',
      resultItemId: 'blessed_audit_dossier',
      consumeInputs: true,
      message: {
        hu: {
          cute: 'Összeállítottad a Meleg Szívű Mennyei Jelentést — aranyló fénnyel ragyog!',
          sarcastic: 'A száraz táblázatból őszinte, meleg dicséret lett az emberekről. A főnökeid meg fognak lepődni!',
          savage: 'Kész a legendás égi jelentés — még a mennyei Excel-osztály is elérzékenyül tőle!',
        },
        en: {
          cute: 'You compiled the Warm-Hearted Celestial Report — it shimmers with golden light!',
          sarcastic: 'Your dry bureaucratic audit turned into a genuinely moving tribute to messy humans!',
          savage: 'Celestial dossier complete — even Heaven’s compliance officers will wipe away a tear!',
        },
      },
      effects: {
        setFlags: ['flag_h5_dossier_ready'],
        meterDelta: { spirit: 14, harmony: 10, stress: -8 },
        advanceGoal: true,
      },
    },
  ],
  hotspots: [
    {
      id: 'hs_h5_uplink',
      locationId: 'ab_church',
      label: { hu: 'Mennyei Jelentés-Fénysugár', en: 'Celestial Report Uplink' },
      bounds: { x: 0.4, y: 0.34, w: 0.24, h: 0.38 },
      visualType: 'sign',
      icon: '👼',
      defaultVerb: 'talk',
      lookText: {
        hu: {
          cute: 'A templomtorony felett puha csillagfény csillan — innen küldheted fel a jelentésedet!',
          sarcastic: 'A Mennyei Ajándéklogisztikai Osztály közvetlen Wi-Fi pontja. Öt pálcika térerő!',
          savage: 'Égi felhő-feltöltő pont: add le az auditot, és végre megkapod a végleges szárnyakat!',
        },
        en: {
          cute: 'Soft starlight gleams beside the church spire — your direct link to send up your report!',
          sarcastic: 'Celestial Gift Logistics Wi-Fi hotspot — five full bars of heavenly signal.',
          savage: 'Heavenly cloud uplink: submit your dossier and graduate from unpaid intern!',
        },
      },
      talkDialogueId: 'dlg_h5_hq',
      itemUses: [
        {
          itemId: 'blessed_audit_dossier',
          condition: { missingFlags: ['flag_h5_submitted_dossier'] },
          message: {
            hu: {
              cute: 'Feltöltötted a meleg szívű jelentést — a csillagok lágyan felragyogtak válaszként!',
              sarcastic: 'Jelentés elküldve! A Mennyei Osztály azonnal visszaírt: „Váratlanul megható — szép munka, gyakornok!”',
              savage: 'Feltöltés 100%! A főhadiszállás rányomta a zöld pecsétet Alsóbejglire!',
            },
            en: {
              cute: 'You uploaded your warm-hearted report — the winter stars twinkled back in approval!',
              sarcastic: 'Report transmitted! Celestial HQ replied instantly: "Unexpectedly touching — gold star, intern!"',
              savage: 'Upload complete! Heaven’s compliance desk stamped Alsóbejgli APPROVED!',
            },
          },
          effects: {
            removeItems: ['blessed_audit_dossier'],
            setFlags: ['flag_h5_submitted_dossier'],
            discoverClues: ['clue_heaven_audit'],
            meterDelta: { spirit: 16, harmony: 12 },
          },
        },
      ],
    },
    {
      id: 'hs_h5_post_desk',
      locationId: 'ab_post_office',
      label: { hu: 'Arany Pecsétes Csomag', en: 'Gold-Sealed Celestial Parcel' },
      bounds: { x: 0.56, y: 0.44, w: 0.26, h: 0.3 },
      visualType: 'item',
      icon: '📦',
      visibleWhen: { missingFlags: ['flag_h5_got_parcel'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'Itt vár a csillogó mennyei ajándékcsomag, gondosan megőrizve!',
          sarcastic: 'A csomagod békésen pihen két kaparós sorsjegy között.',
          savage: 'Megvan az elveszett csomag — kapd fel gyorsan, mielőtt új sorszámot kell húznod!',
        },
        en: {
          cute: 'Your sparkling celestial gift parcel is waiting safely right on the counter!',
          sarcastic: 'Your glowing parcel sits calmly between a stack of holiday lottery tickets.',
          savage: 'There’s the missing cargo — snag it before the queue resets!',
        },
      },
      interactText: {
        hu: {
          cute: 'Átvetted a mennyei csomagot és megköszönted a postásnéni egész éves munkáját!',
          sarcastic: 'Csomag visszaszerezve! Egy kedves mosolyért cserébe még sorban sem kellett állnod.',
          savage: 'Mennyei rakomány visszaszerezve — plusz megdicsérted a postásnénit a karácsonyi rohamért!',
        },
        en: {
          cute: 'You claimed the celestial parcel and warmly thanked the postal clerk for her hard work!',
          sarcastic: 'Parcel retrieved! One sincere compliment bypassed the entire queue.',
          savage: 'Celestial cargo secured — and you made the clerk’s whole shift brighter!',
        },
      },
      interactEffects: {
        addItems: ['celestial_parcel'],
        setFlags: ['flag_h5_got_parcel'],
        meterDelta: { spirit: 10, karma: 10 },
        kindnessPoints: 1,
        advanceGoal: true,
      },
    },
    {
      id: 'hs_h5_staircase_board',
      locationId: 'ab_panel_staircase',
      label: { hu: 'Lépcsőházi Faliújság & Titkok', en: 'Staircase Noticeboard & Deeds' },
      bounds: { x: 0.4, y: 0.26, w: 0.26, h: 0.32 },
      visualType: 'sign',
      icon: '💌',
      visibleWhen: { missingFlags: ['flag_h5_got_evidence'] },
      defaultVerb: 'interact',
      lookText: {
        hu: {
          cute: 'A faliújságon apró hálás cetlik sorakoznak: megosztott tea, titokban kifizetett fák, kölcsönadott szánkók!',
          sarcastic: 'A szigorú „Tilos a kerékpárt tárolni” tábla alatt tele van titkos szomszédi köszönőcetlikkel!',
          savage: 'A mogorva panelház valójában egy hatalmas titkos jótevő-hálózat — minden cetli aranyat ér!',
        },
        en: {
          cute: 'Tiny thank-you notes cover the noticeboard: shared tea, anonymous trees, lent sleds!',
          sarcastic: 'Right underneath a stern "NO BICYCLES" sign sit a dozen secret neighbor thank-you notes!',
          savage: 'This grumpy concrete block is actually an undercover kindness syndicate!',
        },
      },
      interactText: {
        hu: {
          cute: 'Lejegyezted a panelház összes apró csodáját! Kombináld a Mennyei Audit-táblával!',
          sarcastic: 'Ez aztán az audit-anyag! Kombináld a jegyzettömböddel a táskádban!',
          savage: 'Emberi melegség dokumentálva — kombináld a tábláddal a táskádban!',
        },
        en: {
          cute: 'You recorded all the block’s tiny miracles! Combine with your Celestial Clipboard!',
          sarcastic: 'Prime field data! Combine these notes with your clipboard in inventory!',
          savage: 'Human warmth logged — combine with your clipboard right now!',
        },
      },
      interactEffects: {
        addItems: ['warmth_evidence'],
        setFlags: ['flag_h5_got_evidence'],
        meterDelta: { spirit: 10, harmony: 8, karma: 10 },
        kindnessPoints: 1,
      },
    },
  ],
  dialogues: {
    dlg_h5_hq: {
      id: 'dlg_h5_hq',
      entryNodeId: 'root',
      nodes: {
        root: {
          id: 'root',
          speakerId: 'celestial_hq',
          portrait: '☁️',
          text: {
            hu: {
              cute: 'Itt a Mennyei Ajándéklogisztikai Osztály! Készen áll az idei jelentés Alsóbejgliről?',
              sarcastic: 'Felhő-7 jelentkezik! Megvan az elveszett csomag és a jelentés ezekről a zajos, de szeretnivaló emberekről?',
              savage: 'Mennyei Főhadiszállás a vonalban! Add le a verdiktet: kapjon Alsóbejgli karácsonyi csodát vagy csak még egy adag havat?',
            },
            en: {
              cute: 'Celestial Gift Logistics Dept. speaking! Is your year-end report on Alsóbejgli ready?',
              sarcastic: 'Cloud 7 calling! Got your lost parcel and audit on these noisy yet lovable mortals?',
              savage: 'Celestial HQ online! Give us the verdict: does Alsóbejgli earn a holiday miracle?',
            },
          },
          choices: [
            {
              id: 'finalize_warm_audit',
              condition: { hasFlags: ['flag_h5_submitted_dossier', 'flag_h5_got_parcel'] },
              text: {
                hu: {
                  cute: 'Igen! Az emberek itt csetlenek-botlanak, de hatalmas a szívük — teljes szívből ajánlom őket!',
                  sarcastic: 'Csomag megvan, audit leadva: káosz 90%, szeretet 110% — megérdemlik a legszebb csodát!',
                  savage: 'Verdikt: hangosak, makacsak, de egymásért bármit megtesznek — szavazok a szilveszteri csodára!',
                },
                en: {
                  cute: 'Yes! Humans stumble a little, yet their hearts are enormous — wholeheartedly recommended!',
                  sarcastic: 'Parcel recovered, audit filed: 90% chaos, 110% real love — approve full holiday magic!',
                  savage: 'Verdict: stubborn, chaotic, endlessly caring — greenlight the New Year’s miracle!',
                },
              },
              response: {
                hu: {
                  cute: '„Csodás jelentés! Előléptetünk vezető csillag-logisztikussá!” — meleg arany fény árad szét!',
                  sarcastic: '„Meghatódtunk idefent! Vége a gyakornoki kornak — és jöhet a szilveszteri csoda!”',
                  savage: '„Teljes előléptetés jóváhagyva! Alsóbejgli bekerült a Mennyei VIP-listára!”',
                },
                en: {
                  cute: '"Wonderful report! Promoted to Senior Starlight Logistics!" — golden snow sparkles overhead!',
                  sarcastic: '"You actually made Compliance tear up! Internship passed — miracle approved!"',
                  savage: '"Full promotion granted! Alsóbejgli just made Heaven’s VIP nice list!"',
                },
              },
              effects: {
                setFlags: ['flag_h5_promoted', 'flag_h5_finale_done', 'flag_finale_triggered'],
                meterDelta: { spirit: 14, harmony: 12 },
              },
            },
            {
              id: 'file_incomplete_audit',
              condition: { missingFlags: ['flag_h5_submitted_dossier'] },
              text: {
                hu: {
                  cute: 'Még nem teljes a dossziém, de elküldöm gyorsan, amim van!',
                  sarcastic: 'Adjuk le félig készen, majd a főnök kitalálja a végét!',
                  savage: 'Pánik-feltöltés! Küldjük fel az üres űrlapot, lesz, ami lesz!',
                },
                en: {
                  cute: 'My dossier isn’t quite finished, sending a quick summary anyway!',
                  sarcastic: 'Let’s file it half-baked and hope Heaven doesn’t check the footnotes!',
                  savage: 'Panic submit! Upload the blank form and brace for heavenly HR!',
                },
              },
              response: {
                hu: {
                  cute: '„Hoppá, kicsit rövid lett — de kedves próbálkozás!”',
                  sarcastic: '„Üres a 4B rovat, gyakornok! Maradsz még egy évet próbaidőn — de legalább van forró csoki!”',
                  savage: '„Gyakornok! Ezen csak egy kávéfolt van! Na jó, jövőre javíthatsz!”',
                },
                en: {
                  cute: '"Oops, a bit brief — still a sweet effort!"',
                  sarcastic: '"Section 4B is blank, intern! Extra year of probation — with complimentary cocoa!"',
                  savage: '"Intern, this is just a coffee ring! Good thing Heaven believes in second chances!"',
                },
              },
              effects: {
                setFlags: ['flag_h5_rushed', 'flag_h5_finale_done', 'flag_finale_triggered'],
                meterDelta: { stress: 20, spirit: -10 },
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
      badgeIcon: '👼',
      title: { hu: 'Titkos Befejezés: A Legmelegebb Mennyei Jelentés', en: 'Secret Ending: Heaven’s Warmest Audit Report' },
      summary: {
        hu: {
          cute: 'Nemcsak a csomagot mentetted meg, hanem Béla bácsi titkos jóságát is beleírtad a jelentésbe — a Mennyei Osztály külön csillagot gyújtott Alsóbejgli felett!',
          sarcastic: 'Előléptettek vezető angyallá, a jelentésedet aranykeretbe tették, és már készül is a nagy szilveszteri összefogás!',
          savage: 'Történelmi mennyei audit! Főállású szárnyak megszerezve, Alsóbejgli örök védelmet kapott!',
        },
        en: {
          cute: 'You rescued the parcel and spotlighted the neighborhood’s secret kindness — Celestial HQ lit an extra star above Alsóbejgli!',
          sarcastic: 'Promoted to Senior Angel, report framed in gold, and the grand NYE finale is officially greenlit!',
          savage: 'Historic celestial audit! Full-time wings earned and Alsóbejgli locked into eternal holiday favor!',
        },
      },
      karmaFlavor: {
        grinch: {
          hu: { cute: 'A végére nagyon megszeretted a földi karácsonyt!', sarcastic: 'Szigorú auditorból nagy rajongó lettél.', savage: 'Bürokrata angyalból szív-bajnok!' },
          en: { cute: 'You grew to adore earthly Christmas!', sarcastic: 'Strict auditor turned huge fan.', savage: 'Bureaucrat angel turned heart champion!' },
        },
        balanced: {
          hu: { cute: 'Csodás, igazságos jelentés!', sarcastic: 'Tökéletes mennyei egyensúly.', savage: 'Profi angyali munka!' },
          en: { cute: 'A wonderfully fair report!', sarcastic: 'Ideal celestial balance.', savage: 'Top-tier angelic work!' },
        },
        saint: {
          hu: { cute: 'Szárnyas szentként ragyogtál egész decemberben!', sarcastic: 'A főnökeid könnyekig hatódtak!', savage: 'Maximális glória-fényerő!' },
          en: { cute: 'You shone like a winged saint all December!', sarcastic: 'Even Heaven’s bosses teared up!', savage: 'Maximum halo brightness!' },
        },
      },
      unlocksHeroIds: ['hero_10_broke_student', 'hero_12_newlyweds'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Csóró Egyetemista és az Ifjú Pár!', sarcastic: 'Feloldva: a 30 eurós Egyetemista és az Ifjú Pár!', savage: 'Feloldva: a Csóró Egyetemista és az Ifjú Pár!' },
        en: { cute: 'Unlocked: The Broke Student and the Newly-Weds!', sarcastic: 'Unlocked: Broke Student (€30 Budget) & Newly-Weds!', savage: 'Unlocked: Broke Student and Newly-Weds!' },
      },
    },
    heartwarming: {
      id: 'heartwarming',
      type: 'heartwarming',
      badgeIcon: '🌟',
      title: { hu: 'Szívhez Szóló: Előléptetett Angyal', en: 'Heart-Warming: Promoted Angel' },
      summary: {
        hu: { cute: 'Megmentetted a csomagot és szívből jövő jelentést adtál le — boldog karácsonyt!', sarcastic: 'Gyakornokság letudva, emberek felmentve, forró csoki kiutalva!', savage: 'Siker! Teljes jogú angyali jelvény megszerezve!' },
        en: { cute: 'Parcel saved, heartfelt report delivered — Merry Christmas!', sarcastic: 'Internship cleared, mortals praised, heavenly cocoa unlocked!', savage: 'Win! Full angel badge earned!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Szép zárás!', sarcastic: 'Korrekt audit!', savage: 'Jól zártad!' }, en: { cute: 'Lovely finish!', sarcastic: 'Solid audit!', savage: 'Clean finish!' } },
        balanced: { hu: { cute: 'Meghitt mennyei siker!', sarcastic: 'Tisztes munka!', savage: 'Stabil 10/10!' }, en: { cute: 'Warm heavenly win!', sarcastic: 'Great work!', savage: 'Solid 10/10!' } },
        saint: { hu: { cute: 'Ragyogó jóság!', sarcastic: 'Szent gyakornok!', savage: 'Arany glória!' }, en: { cute: 'Radiant kindness!', sarcastic: 'Saintly intern!', savage: 'Gold halo!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Csóró Egyetemista!', sarcastic: 'Feloldva: a 30 eurós Egyetemista!', savage: 'Feloldva: a Csóró Egyetemista!' },
        en: { cute: 'Unlocked: The Broke Student!', sarcastic: 'Unlocked: The Broke Student!', savage: 'Unlocked: The Broke Student!' },
      },
    },
    survived: {
      id: 'survived',
      type: 'survived',
      badgeIcon: '📋',
      title: { hu: 'Túlélve: Első Földi Terepmunka', en: 'Survived: First Earth Field Shift' },
      summary: {
        hu: { cute: 'Rengeteget tanultál a földi karácsonyról!', sarcastic: 'Túlélted a magyar postát szárnyakkal — ez már önmagában csoda!', savage: 'Terepmunka kipipálva!' },
        en: { cute: 'You learned so much about earthly Christmas!', sarcastic: 'Survived a Hungarian post office with wings — instant legend!', savage: 'Field shift survived!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Jövőre még jobb lesz!', sarcastic: 'Megvolt!', savage: 'Túlélve!' }, en: { cute: 'Even better next year!', sarcastic: 'Done!', savage: 'Survived!' } },
        balanced: { hu: { cute: 'Szép kezdés!', sarcastic: 'Korrekt gyakorlat!', savage: 'Rendben volt!' }, en: { cute: 'Nice start!', sarcastic: 'Solid internship!', savage: 'Good run!' } },
        saint: { hu: { cute: 'Nagyon kedves voltál!', sarcastic: 'Szép karma!', savage: 'Szent karma!' }, en: { cute: 'So kind!', sarcastic: 'Great karma!', savage: 'Saint karma!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Feloldva: a Csóró Egyetemista!', sarcastic: 'Feloldva: a Csóró Egyetemista!', savage: 'Feloldva: a Csóró Egyetemista!' },
        en: { cute: 'Unlocked: The Broke Student!', sarcastic: 'Unlocked: The Broke Student!', savage: 'Unlocked: The Broke Student!' },
      },
    },
    disaster: {
      id: 'disaster',
      type: 'disaster',
      badgeIcon: '💥',
      title: { hu: 'Katasztrófa: Üres Audit-Űrlap', en: 'Disaster: Blank Audit Form' },
      summary: {
        hu: { cute: 'Hoppá, elmaradt a dosszié — de a Mennyei Osztály mosolyogva adott még egy esélyt!', sarcastic: 'Üres űrlapot küldtél a felhőbe — egy extra év próbaidő, de ingyen mézeskaláccsal!', savage: 'Káosz-feltöltés! Még jó, hogy odafent van humorérzékük!' },
        en: { cute: 'Oops, missed the dossier — yet Celestial HQ smiled and offered a cheerful redo!', sarcastic: 'Uploaded a blank form to Cloud 7 — extra year as intern, plus free gingerbread!', savage: 'Blank upload chaos! Good thing Heaven has a sense of humor!' },
      },
      karmaFlavor: {
        grinch: { hu: { cute: 'Legközelebb sikerül!', sarcastic: 'Kapkodós volt!', savage: 'Túl gyors volt!' }, en: { cute: 'Next time!', sarcastic: 'Bit rushed!', savage: 'Too fast!' } },
        balanced: { hu: { cute: 'Mindenki tanul!', sarcastic: 'Vicces baklövés!', savage: 'Legendás baki!' }, en: { cute: 'We all learn!', sarcastic: 'Funny slip-up!', savage: 'Iconic blunder!' } },
        saint: { hu: { cute: 'A szíved a helyén van!', sarcastic: 'Jó szívvel bocsánatos!', savage: 'Szent baki!' }, en: { cute: 'Your heart is pure!', sarcastic: 'Forgiven via kindness!', savage: 'Saintly blunder!' } },
      },
      unlocksHeroIds: ['hero_10_broke_student'],
      nextHeroHint: {
        hu: { cute: 'Próbáld újra a Postával és a Lépcsőházzal! Feloldva: Egyetemista.', sarcastic: 'Posta + Lépcsőház kombó legközelebb! Feloldva: Egyetemista.', savage: 'Próbáld újra! Feloldva: Egyetemista.' },
        en: { cute: 'Try again via Post Office + Staircase! Unlocked: Broke Student.', sarcastic: 'Post Office + Staircase combo next run! Unlocked: Broke Student.', savage: 'Run it back! Unlocked: Broke Student.' },
      },
    },
  },
  resolveEnding({ flags, clues }) {
    if (flags.includes('flag_h5_rushed')) return 'disaster';
    if (flags.includes('flag_h5_promoted') && (clues.includes('clue_uncle_receipt') || flags.includes('flag_h5_got_evidence'))) {
      return 'secret';
    }
    if (flags.includes('flag_h5_promoted')) return 'heartwarming';
    return 'survived';
  },
};
