import type { ParodyAdDef } from '../types/game';

export const PARODY_ADS: ParodyAdDef[] = [
  {
    id: 'ad_szaloncukor_vault',
    station: { hu: 'Rádió Alsóbejgli 99.4', en: 'Radio Alsóbejgli 99.4 FM' },
    headline: { hu: 'Sztaniol-Őr 3000!', en: 'Wrapper-Guard 3000!' },
    copy: {
      hu: {
        cute: 'Félted a kedvenc szaloncukraidat? A Sztaniol-Őr finoman csilingel, ha valaki édességet keres a fán!',
        sarcastic: 'Unod az üresre csavart szaloncukorpapírokat? A Sztaniol-Őr 3000 riasztja az egész lépcsőházat, ha valaki kieszik egy zseléset!',
        savage: 'Megint csak üres sztaniol lóg a fán?! A Sztaniol-Őr 3000 szirénázva buktatja le a hajnali szaloncukor-rablót!',
      },
      en: {
        cute: 'Want to keep your favorite tree candies safe? Wrapper-Guard chimes sweetly whenever someone sneaks a treat!',
        sarcastic: 'Tired of finding empty re-twisted szaloncukor wrappers on your tree? Wrapper-Guard 3000 exposes midnight snackers instantly.',
        savage: 'Sick of hollow foil wrappers mocking you from the branches? Wrapper-Guard 3000 sounds a foghorn on jelly-candy thieves!',
      },
    },
  },
  {
    id: 'ad_felsobejgli_mall',
    station: { hu: 'Felsőbejgli TV', en: 'Felsőbejgli TV' },
    headline: { hu: 'Kézműves Levegő a Vásárban!', en: 'Artisanal Winter Air at the Market!' },
    copy: {
      hu: {
        cute: 'Látogass el a Felsőbejgli Nagy Vásárba fahéjas forró csokiért és mesés fényekért!',
        sarcastic: 'Felsőbejgli Vásár: ahol a forralt bor kézműves, a kürtőskalács bio, és a blokkot csak ülve szabad megnézni.',
        savage: 'Felsőbejgli Karácsonyi Vásár: most egyetlen lángos áráért két percig nézheted a gyanúsan magas karácsonyfánkat!',
      },
      en: {
        cute: 'Visit the Felsőbejgli Grand Market for cinnamon cocoa and sparkling holiday cheer!',
        sarcastic: 'Felsőbejgli Market: artisanal mulled wine, heirloom chimney cake, and prices that come with a complimentary fainting couch.',
        savage: 'Felsőbejgli Holiday Market: pay a week’s rent for garlic flatbread while admiring our totally-not-boosted giant tree!',
      },
    },
  },
  {
    id: 'ad_beigli_insurance',
    station: { hu: 'Konyha FM', en: 'Kitchen FM' },
    headline: { hu: 'Bejgli-Repedés Garancia!', en: 'Anti-Crack Beigli Insurance!' },
    copy: {
      hu: {
        cute: 'Akár diós, akár mákos — minden bejgli szép, ha szeretettel sütik!',
        sarcastic: 'Megrepedt a bejgli a sütőben? Semmi gond: mondd azt a rokonoknak, hogy „rusztikus kézműves dizájn”!',
        savage: 'Szétrobbant a mákos bejgli a tepsiben? Ne sírj — takard le három kiló porcukorral és hívd modern művészetnek!',
      },
      en: {
        cute: 'Walnut or poppy seed — every beigli is lovely when baked with love!',
        sarcastic: 'Did your Hungarian beigli pastry crack in the oven? Simply call it "rustic artisanal texture" before Grandma sees!',
        savage: 'Did your poppy-seed roll split like the Grand Canyon? Bury it in powdered sugar and bluff your relatives!',
      },
    },
  },
];
