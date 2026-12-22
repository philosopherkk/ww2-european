import {
  arabSiege717,
  abuMuslim,
  athelstan,
  arnulfOfCarinthia,
  battleOfAndernach,
  battleOfBachDang,
  battleOfBrunanburh,
  battleOfDyle891,
  battleOfFontenoy,
  battleOfGuadalete,
  battleOfHingstonDown,
  battleOfLechfeld,
  battleOfMaldon991,
  battleOfQadisiyyah636,
  vouille507,
  siegeOfAmorium838,
  synodOfWhitby664,
  pavia774,
  battleOfNahavand642,
  numanIbnMuqarrin,
  battleOfPoson863,
  petronas,
  umarAlAqta,
  battleOfAchelous917,
  simeonI,
  siegeOfConstantinople626,
  battleOfKarbala680,
  husaynIbnAli,
  avignonNarbonne737,
  battleOfCovadonga722,
  pelayo,
  battleOfAkroinon740,
  battleOfNineveh627,
  battleOfCarthage698,
  siegeOfConstantinople860,
  battleOfUhud625,
  muhammad,
  battleOfToulouse721,
  battleOfTheCamel656,
  battleOfTaginae552,
  aliIbnAbiTalib,
  aisha,
  talha,
  zubayr,
  narses,
  totila,
  battleOfRiade,
  battleOfRoncevauxPass778,
  battleOfSpercheios997,
  battleOfTheZab750,
  battleOfTalas,
  battleOfTertry,
  battleOfYarmouk,
  charlesTheBald,
  gaoXianzhi,
  constantineIi,
  ecgberht,
  edmund,
  henryTheFowler,
  heraclius,
  khalidIbnAlWalid,
  leoIii,
  lothairI,
  louisTheGerman,
  louisTheYounger,
  marwanIi,
  ngoQuyen,
  odoOfParis,
  odoTheGreat,
  olafOfDublin,
  ottoI,
  owainOfStrathclyde,
  pepinIi,
  roderic,
  siegeOfJerusalem637,
  siegeParis885886,
  tariqIbnZiyad,
  verdun843,
  ziyadIbnSalih,
  battleOfDara530,
  belisarius,
  siegeOfSyracuse878,
  battleOfGarigliano915,
  johnX,
  albericOfSpoleto,
  battleOfCallinicum531,
  siegeOfConstantinople674,
  battleOfSoissons923,
  robertI,
  charlesTheSimple,
  battleOfSimancas939,
  ramiroIi,
  abdAlRahmanIii,
  siegeOfChandax961,
  nikephorosIi,
  abdAlAzizCrete,
  ottoRome962,
  strasbourgOaths842,
  barcelona801,
  ravenna751,
  conquestOfMecca630,
  saintClair911,
  rollo,
  hughCapet987,
  hughCapet,
  siegeOfParis845,
  siegeOfConstantinople941,
  igorOfKiev,
  arnulfRome896,
  battleOfSiffin657,
  muawiya,
  sackOfRome846,
  anLushanChangan755,
  anLushan,
  battleOfArdabil730,
  councilOfNicaea787,
  irene,
  alfredLondon886,
  battleOfEllendun825,
  cluny910,
  williamIAquitaine,
  luoyang762,
  battleOfHafrsfjord872,
  haroldI,
  kiev882,
  olegOfKiev,
  hamburg808,
  battleOfOstia849,
  treatyOfOrihuela713,
  alexandria646,
  amrIbnAlAs,
  hijrah622,
  baghdadBuyid945,
  nara710,
  nagaoka784,
  kammu,
  heian794,
  cairo969,
  muawiyaDamascus661,
  constansSyracuse668,
  constansIi,
  olegConstantinople907,
  battleOfTheMasts655,
  massacreOfVerden782,
  widukind,
  siegeOfDorostolon971,
  johnITzimiskes,
  sviatoslavI,
  sackOfThessaloniki904,
  leoOfTripoli,
  battleOfSaucourt881,
  louisIii,
  baghdad762,
  alMansur,
  antioch969,
  seville913,
  justinianConstantinople705,
  justinianIi,
  theodoreCanterbury669,
  theodoreOfTarsus,
  pepinKing751,
  pepinTheShort,
  sicilyConquest902,
  domeOfTheRock691,
  abdAlMalik,
  lateran649,
  martinI,
  olgaConstantinople957,
  olgaOfKiev,
  quinisext692,
  ottoItaly982,
  ottoIi,
  erikGreenland982,
  erikTheRed,
  battleOfBaekgang663,
  vladimirCherson988,
  vladimirI,
  donationOfPepin756,
  ganjinNara753,
  ganjin,
  councilConstantinople869,
  photius,
  asparukhTreaty681,
  asparukh,
  martinConstantinople653,
  leoIconoclasm815,
  leoV,
  photiusPatriarch858,
  orsoVeniceDoge,
  orsoIpato,
  bedeJarrow703,
  bede,
  battleOfAmbleve716,
  chilpericIi,
  secondCouncilSeville619,
  isidoreOfSeville,
  councilOfCharroux989,
  althing930,
  nestorianChangan635,
  edictRothari643,
  rothari,
  paulinusNorthumbria627,
  paulinus,
  edwinOfNorthumbria,
} from '@/lib/eras/fill-early-medieval';
import { EARLY_MEDIEVAL_FIGURES } from '@/lib/eras/people';
import {
  alfredOfWessex,
  charlemagne,
  charlemagneEmperor800,
  edington878,
  guthrum,
  lindisfarne793,
} from '@/lib/eras/sourced-batch';
import type { EraEpisode, EraEvent, EraLine, EraLink } from '@/lib/eras/types';

const tours: EraEvent = {
  id: 'battle_of_tours',
  date: '0732-10',
  precision: 'month',
  title: 'Battle of Tours',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Umayyad'],
  figures: ['charles_martel', 'abd_al_rahman', 'odo_the_great'],
  levels: {
    primary: {
      cause: "In October 732 an Umayyad army moving through western Francia met Charles Martel between the towns of Tours and Poitiers.",
      what: "Charles and Duke Odo led Frankish and Aquitanian men in the Duchy of Aquitaine. Their side won the battle, and the invasion of that autumn failed.",
      consequence: "The Umayyad army drew off. No later attack of the same size reached so far into western Europe, and Charles’s power among the Franks was strengthened.",
    },
    secondary: {
      cause: "Aquitaine under Odo was still a duchy on the Frankish border, not a county of the mayor’s palace. Umayyad columns had pushed north out of Iberia. Charles, illegitimate son of Pepin of Herstal and already the real ruler of the Franks, joined the duke between the two cities in October 732.",
      what: "The meadow lay somewhere between Poitiers and Tours. Frankish infantry, apparently without heavy cavalry, held against a larger invading host that suffered the heavier loss. Abd al-Rahman al-Ghafiqi was killed in the fighting. The survivors withdrew, and Charles left the field stronger than Odo, whose independent duchy was diminished by needing Frankish help.",
      consequence: "Supply lines that far north had reached their limit. The caliphate, already stretched from east to west, never mounted another western offensive of this magnitude. Frankish power, rather than Aquitaine alone, stood as the Christian counterweight, and Charles afterwards extended his own authority further south.",
    },
    university: {
      cause: "Tours, or Poitiers, is the collision of two political facts: an Umayyad governorate in al-Andalus still able to raid across the mountains, and a Frankish mayor who could assemble a coalition that included Odo’s Aquitanians and Gascons. Charles’s illegitimacy and his inheritance from Pepin II matter because the army was the mayor’s, not a Merovingian king’s. Hisham ibn Abd al-Malik is the caliph named over al-Ghafiqi. The operational question was whether a host living off a long Iberian corridor could force a decision north of the Loire before its supplies failed.",
      what: "Shared ground is the month, October 732, the corridor between Tours and Poitiers, and the commanders Charles Martel and Odo. El-Hajji’s day, 10 October, and a modern identification with Moussais-la-Bataille, tighten a location the narrative itself leaves as somewhere between the cities. David Nicolle’s range of about 15,000 to 30,000 does not settle which side was which. The campaign account is sure of three things only: the Umayyads were larger, their losses were heavier, and they fought a Frankish force that apparently had no heavy cavalry. Al-Ghafiqi’s death in combat, and a withdrawal south over the Pyrenees, are part of that account. Grandes Chroniques de France later painted Charles on the field. That picture is dynastic memory, not a muster.",
      consequence: "Two interpretations remain alive. One, voiced as a judgement that few battles are still named a thousand years on, holds that Charles turned back a raid which, had it continued, might have conquered Gaul. The other holds that the caliphate had hit the limit of distance and thereafter could not repeat an offensive of that magnitude in the west, while internal strain began to tell. Both can be true of different scales: a real defeat, and a strategic pause. Charles’s gain and Odo’s loss are the local political result, and they lead toward Frankish expansion south in later years, including further fighting in Septimania, rather than toward an immediate march on Córdoba.",
    },
  },
  note: "October 732, the ground between Tours and Poitiers, and the leadership of Charles Martel and Odo the Great are in both accounts, as is a Frankish and Aquitanian victory over an Umayyad army at the limit of its supply lines. The campaign narrative adds 10 October from El-Hajji, a possible site at Moussais-la-Bataille, the death of Abd al-Rahman al-Ghafiqi, a retreat south over the Pyrenees, Frankish infantry apparently without heavy cavalry, and Nicolle’s range of about 15,000 to 30,000. The shorter essay does not narrate the governor’s death. It stresses that no later western offensive matched this one.",
  sources: [
    {
      url: "https://www.thecollector.com/battle-of-tours/",
      publisher: "TheCollector",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tours",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "An invading host faced Frankish and Aquitanian fighters in western France.",
    what: "A palace strongman led the Franks in that autumn clash.",
    consequence: "The Franks won. The invaders’ leader died, and his host fell back.",
  },
};

const toursPoitiers732: EraLine = {
  id: 'tours_poitiers_732',
  name: 'Tours and Poitiers',
  from: '0732-10',
  to: '0732-10',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Franks',
  summary: 'In October 732 Charles Martel’s army defeated the Umayyad force between Tours and Poitiers.',
  waypoints: [
    { name: 'Tours', lat: 47.3900474, lng: 0.6889268 },
    { name: 'Poitiers', lat: 46.5802596, lng: 0.340196 },
  ],
  sources: [
    { url: 'https://www.thecollector.com/battle-of-tours/', publisher: 'TheCollector' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tours', publisher: 'Wikipedia' },
  ],
};

const toursPoitiers732Links: EraLink[] = [
  { lineId: 'tours_poitiers_732', eventId: 'battle_of_tours', at: 0 },
  { lineId: 'tours_poitiers_732', eventId: 'battle_of_tours', at: 1 },
];

const lindisfarne793Place: EraLine = {
  id: 'lindisfarne_793_place',
  name: 'Lindisfarne',
  from: '0793-06',
  to: '0793-06',
  domain: 'land',
  mover: 'Vikings',
  summary: 'In June 793 Viking raiders came ashore at the abbey of Lindisfarne and attacked it.',
  waypoints: [{ name: 'Lindisfarne', lat: 55.6785261, lng: -1.7936781 }],
  sources: [
    {
      "url": "https://www.english-heritage.org.uk/visit/places/lindisfarne-priory/history/",
      "publisher": "English Heritage"
    },
    {
      "url": "https://www.worldhistory.org/article/1197/viking-raids-in-britain/",
      "publisher": "World History Encyclopedia"
    }
  ],
};

const charlemagneRome800: EraLine = {
  id: 'charlemagne_rome_800',
  name: 'Rome',
  from: '0800',
  to: '0800',
  domain: 'land',
  mover: 'Franks',
  summary: 'In 800 Charlemagne was crowned emperor of the Romans in Rome.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: [
    {
      "url": "https://www.history.com/articles/charlemagne",
      "publisher": "History.com"
    },
    {
      "url": "https://web.archive.org/web/20150627101705/http://www.britannica.com/biography/Charlemagne",
      "publisher": "Britannica"
    }
  ],
};

const edington878Place: EraLine = {
  id: 'edington_878_place',
  name: 'Edington',
  from: '0878',
  to: '0878',
  domain: 'land',
  mover: 'Wessex',
  summary: 'In 878 Alfred defeated Guthrum’s army at Edington in Wiltshire.',
  waypoints: [{ name: 'Edington', lat: 51.2780799, lng: -2.1046764 }],
  sources: [
    {
      "url": "https://www.english-heritage.org.uk/learn/story-of-england/early-medieval/introduction",
      "publisher": "English Heritage"
    },
    {
      "url": "https://web.archive.org/web/20160117025628/http://www.britannica.com/topic/Battle-of-Edington",
      "publisher": "Britannica"
    }
  ],
};

const episode: EraEpisode = {
  id: 'tours-732',
  title: 'Tours to Edington',
  monthLabel: 'October 732 – 878',
  events: [tours, lindisfarne793, charlemagneEmperor800, edington878],
  lines: [toursPoitiers732, lindisfarne793Place, charlemagneRome800, edington878Place],
  figures: [...EARLY_MEDIEVAL_FIGURES, alfredOfWessex, guthrum, charlemagne, odoTheGreat],
  links: [
    ...toursPoitiers732Links,
    { lineId: 'lindisfarne_793_place', eventId: 'lindisfarne_793', at: 0 },
    { lineId: 'charlemagne_rome_800', eventId: 'charlemagne_emperor_800', at: 0 },
    { lineId: 'edington_878_place', eventId: 'edington_878', at: 0 },
  ],
};

const lechfeld955: EraLine = {
  id: 'lechfeld_955',
  name: 'Lechfeld',
  from: '0955-08',
  to: '0955-08',
  domain: 'land',
  mover: 'Germany',
  summary: 'In August 955 King Otto I defeated the Magyars on the Lechfeld.',
  waypoints: [{ name: 'Lechfeld', lat: 48.1643014, lng: 10.8229467 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lechfeld', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/forgotten-military-leaders', publisher: 'History.com' },
  ],
};

const constantinople717Place: EraLine = {
  id: 'constantinople_717_place',
  name: 'Constantinople',
  from: '0717',
  to: '0717',
  domain: 'land',
  mover: 'Byzantine Empire',
  summary: 'In 717 an Arab army besieged Constantinople and failed to take the city.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(717%E2%80%93718)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/people/history/ancient-history-late-roman-and-byzantine-biographies/leo-iii',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const talas751Place: EraLine = {
  id: 'talas_751_place',
  name: 'Taraz',
  from: '0751-07',
  to: '0751-07',
  domain: 'land',
  mover: 'Abbasid Caliphate',
  summary: 'In July 751 an Abbasid army defeated a Tang force near Taraz on the Talas.',
  waypoints: [{ name: 'Taraz', lat: 42.8778381, lng: 71.3519903 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Talas', publisher: 'Wikipedia' },
    { url: 'https://www.thoughtco.com/the-battle-of-talas-195186', publisher: 'ThoughtCo' },
  ],
};

const wider: EraEpisode = {
  id: 'constantinople-talas-lechfeld',
  title: 'Constantinople, Talas, and Lechfeld',
  monthLabel: '717 – August 955',
  events: [arabSiege717, battleOfTalas, battleOfLechfeld],
  lines: [lechfeld955, constantinople717Place, talas751Place],
  figures: [leoIii, gaoXianzhi, ziyadIbnSalih, ottoI],
  links: [
    { lineId: 'lechfeld_955', eventId: 'battle_of_lechfeld_955', at: 0 },
    { lineId: 'constantinople_717_place', eventId: 'arab_siege_constantinople_717', at: 0 },
    { lineId: 'talas_751_place', eventId: 'battle_of_talas_751', at: 0 },
  ],
};

const yarmouk636Place: EraLine = {
  id: 'yarmouk_636_place',
  name: 'Yarmouk',
  from: '0636-08-15',
  to: '0636-08-15',
  domain: 'land',
  mover: 'Arabs',
  summary: 'On 15 August 636 an Arab army defeated the Byzantines by the Yarmouk, where Syria and Jordan meet.',
  waypoints: [{ name: 'Yarmouk', lat: 32.7184645, lng: 35.8871734 }],
  sources: battleOfYarmouk.sources,
};

const bachDang938Place: EraLine = {
  id: 'bach_dang_938_place',
  name: 'Bạch Đằng',
  from: '0938-12',
  to: '0938-12',
  domain: 'sea',
  mover: 'Vietnam',
  summary: 'In December 938 Ngô Quyền defeated a Southern Han fleet on the Bạch Đằng River in Vietnam.',
  waypoints: [{ name: 'Bạch Đằng', lat: 20.8851717, lng: 106.7535106 }],
  sources: battleOfBachDang.sources,
};

const jerusalem637Place: EraLine = {
  id: 'jerusalem_637_place',
  name: 'Jerusalem',
  from: '0637',
  to: '0637',
  domain: 'land',
  mover: 'Arabs',
  summary: 'In 637 the patriarch Sophronius surrendered Jerusalem to the caliph Umar after a siege of about six months.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(636%E2%80%93637)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/places/asia/israeli-political-geography/jerusalem', publisher: 'Encyclopedia.com' },
  ],
};

const brunanburh937Place: EraLine = {
  id: 'battle_of_brunanburh_937_place',
  name: 'Bromborough',
  from: '0937',
  to: '0937',
  domain: 'land',
  mover: 'Wessex',
  routeKind: 'site',
  summary: 'In 937 Æthelstan defeated the coalition at Bromborough on the Wirral, the place-name identification used for the battle.',
  waypoints: [{ name: 'Bromborough', lat: 53.3333672, lng: -2.9774612 }],
  sources: battleOfBrunanburh.sources,
};

const roundTwo: EraEpisode = {
  id: 'yarmouk-brunanburh-bach-dang',
  title: 'Yarmouk, Brunanburh, and Bạch Đằng',
  monthLabel: '15 August 636 – 938',
  events: [battleOfYarmouk, siegeOfJerusalem637, battleOfBrunanburh, battleOfBachDang],
  lines: [yarmouk636Place, jerusalem637Place, brunanburh937Place, bachDang938Place],
  figures: [khalidIbnAlWalid, heraclius, athelstan, edmund, constantineIi, owainOfStrathclyde, olafOfDublin, ngoQuyen],
  links: [
    { lineId: 'yarmouk_636_place', eventId: 'battle_of_yarmouk_636', at: 0 },
    { lineId: 'jerusalem_637_place', eventId: 'siege_of_jerusalem_637', at: 0 },
    { lineId: 'battle_of_brunanburh_937_place', eventId: 'battle_of_brunanburh_937', at: 0 },
    { lineId: 'bach_dang_938_place', eventId: 'battle_of_bach_dang_938', at: 0 },
  ],
};

const andernach876: EraLine = {
  id: 'andernach_876',
  name: 'Andernach',
  from: '0876-10-08',
  to: '0876-10-08',
  domain: 'land',
  mover: 'Franks',
  summary: 'On 8 October 876 Louis the Younger defeated his uncle Charles the Bald at Andernach.',
  waypoints: [{ name: 'Andernach', lat: 50.4391924, lng: 7.4023145 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Andernach_(876)', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const fontenoy841Place: EraLine = {
  id: 'fontenoy_841_place',
  name: 'Fontenoy-en-Puisaye',
  from: '0841',
  to: '0841',
  domain: 'land',
  mover: 'Franks',
  summary: 'In 841 Charles the Bald and Louis the German defeated Lothair at Fontenoy-en-Puisaye.',
  waypoints: [{ name: 'Fontenoy-en-Puisaye', lat: 47.6483800, lng: 3.3063600 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy_(841)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const guadalete711Place: EraLine = {
  id: 'guadalete_711_place',
  name: 'Guadalete',
  from: '0711-07',
  to: '0711-07',
  domain: 'land',
  mover: 'Berbers',
  summary: 'In July 711 Tariq ibn Ziyad defeated Roderic and the Visigoths at the Guadalete in Spain.',
  waypoints: [{ name: 'Guadalete', lat: 36.7695335, lng: -5.7710556 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Guadalete', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const roundThree: EraEpisode = {
  id: 'guadalete-fontenoy-andernach',
  title: 'Guadalete, Fontenoy, and Andernach',
  monthLabel: 'July 711 – 8 October 876',
  events: [battleOfGuadalete, battleOfFontenoy, battleOfAndernach],
  lines: [guadalete711Place, andernach876, fontenoy841Place],
  figures: [tariqIbnZiyad, roderic, lothairI, charlesTheBald, louisTheGerman, louisTheYounger],
  links: [
    { lineId: 'guadalete_711_place', eventId: 'battle_of_guadalete_711', at: 0 },
    { lineId: 'andernach_876', eventId: 'battle_of_andernach_876', at: 0 },
    { lineId: 'fontenoy_841_place', eventId: 'battle_of_fontenoy_841', at: 0 },
  ],
};

const tertry687: EraLine = {
  id: 'tertry_687',
  name: 'Tertry',
  from: '0687',
  to: '0687',
  domain: 'land',
  mover: 'Franks',
  summary: 'In 687 Pepin II defeated the Neustrians at Tertry, also spelled Tetry.',
  waypoints: [{ name: 'Tertry', lat: 49.8618663, lng: 3.0692378 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tertry', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const riade933Place: EraLine = {
  id: 'riade_933_place',
  name: 'Unstrut',
  from: '0933',
  to: '0933',
  domain: 'land',
  mover: 'Germany',
  summary: 'In 933 King Henry the Fowler defeated the Magyars at Riade on the Unstrut.',
  waypoints: [{ name: 'Unstrut', lat: 51.2347211, lng: 11.1127292 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Riade', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const hingstonDown838Place: EraLine = {
  id: 'battle_of_hingston_down_838_place',
  name: 'Hingston Down',
  from: '0838',
  to: '0838',
  domain: 'land',
  mover: 'Wessex',
  summary: 'In 838 Ecgberht of Wessex met the combined Cornish and Viking force on Hingston Down in Cornwall and won the battle.',
  waypoints: [{ name: 'Hingston Down', lat: 50.5242847, lng: -4.2428741 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hingston_Down', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const roundFour: EraEpisode = {
  id: 'tertry-hingston-riade',
  title: 'Tertry, Hingston Down, and Riade',
  monthLabel: '687 – 933',
  events: [battleOfTertry, battleOfHingstonDown, battleOfRiade],
  lines: [tertry687, riade933Place, hingstonDown838Place],
  figures: [pepinIi, ecgberht, henryTheFowler],
  links: [
    { lineId: 'tertry_687', eventId: 'battle_of_tertry_687', at: 0 },
    { lineId: 'riade_933_place', eventId: 'battle_of_riade_933', at: 0 },
    { lineId: 'battle_of_hingston_down_838_place', eventId: 'battle_of_hingston_down_838', at: 0 },
  ],
};

const paris885886Place: EraLine = {
  id: 'paris_885_886_place',
  name: 'Paris',
  from: '0885',
  to: '0886',
  domain: 'land',
  mover: 'Franks',
  summary: 'From 885 to 886 Count Odo held Paris against a Viking siege on the Seine.',
  waypoints: [{ name: 'Paris', lat: 48.8534951, lng: 2.3483915 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Paris_(885%E2%80%93886)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const maldon991Place: EraLine = {
  id: 'maldon_991_place',
  name: 'Maldon',
  from: '0991-08',
  to: '0991-08',
  domain: 'land',
  mover: 'England',
  summary: 'In August 991 Viking raiders defeated the English near Maldon in Essex.',
  waypoints: [{ name: 'Maldon', lat: 51.731198, lng: 0.6791849 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maldon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20201030174844/https://www.britannica.com/event/Battle-of-Maldon', publisher: 'Britannica' },
  ],
};

const dyle891Place: EraLine = {
  id: 'dyle_891_place',
  name: 'Leuven',
  from: '0891-09',
  to: '0891-09',
  domain: 'land',
  mover: 'East Francia',
  summary: 'In September 891 Arnulf defeated Vikings at the Battle of the Dyle near Leuven.',
  waypoints: [{ name: 'Leuven', lat: 50.879202, lng: 4.7011675 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leuven_(891)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const roundFive: EraEpisode = {
  id: 'dyle-paris-maldon',
  title: 'Dyle, Paris, and Maldon',
  monthLabel: 'September 891 – August 991',
  events: [battleOfDyle891, siegeParis885886, battleOfMaldon991],
  lines: [dyle891Place, paris885886Place, maldon991Place],
  figures: [arnulfOfCarinthia, odoOfParis],
  links: [
    { lineId: 'dyle_891_place', eventId: 'battle_of_dyle_891', at: 0 },
    { lineId: 'paris_885_886_place', eventId: 'siege_of_paris_885_886', at: 0 },
    { lineId: 'maldon_991_place', eventId: 'battle_of_maldon_991', at: 0 },
  ],
};

const roncevaux778Place: EraLine = {
  id: 'roncevaux_pass_778_place',
  name: 'Roncesvalles',
  from: '0778',
  to: '0778',
  domain: 'land',
  mover: 'Frankish Empire',
  summary: 'In 778 a Basque attack in the pass destroyed the rearguard of Charlemagne’s army as it withdrew across the Pyrenees from Pamplona.',
  waypoints: [{ name: 'Roncesvalles', lat: 43.0091669, lng: -1.3201731 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Roncevaux_Pass', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const spercheios997Place: EraLine = {
  id: 'spercheios_997_place',
  name: 'Spercheios',
  from: '0997',
  to: '0997',
  domain: 'land',
  mover: 'Byzantine Empire',
  summary: 'In 997 Nikephoros Ouranos found a ford over the Spercheios, crossed at night, and broke the army of Tsar Samuil at dawn.',
  waypoints: [{ name: 'Spercheios', lat: 38.9306934, lng: 22.2232274 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spercheios', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const roundSix: EraEpisode = {
  id: 'roncevaux-spercheios',
  title: 'Roncevaux Pass and the Spercheios',
  monthLabel: 'Year 778 – 997',
  events: [battleOfRoncevauxPass778, battleOfSpercheios997],
  lines: [roncevaux778Place, spercheios997Place],
  figures: [],
  links: [
    { lineId: 'roncevaux_pass_778_place', eventId: 'battle_of_roncevaux_pass_778', at: 0 },
    { lineId: 'spercheios_997_place', eventId: 'battle_of_spercheios_997', at: 0 },
  ],
};

const verdun843Place: EraLine = {
  id: 'verdun_843_place',
  name: 'Verdun',
  from: '0843-08',
  to: '0843-08',
  domain: 'land',
  mover: 'Franks',
  summary: 'In August 843 the sons of Louis I divided the Carolingian empire at Verdun on the Meuse.',
  waypoints: [{ name: 'Verdun', lat: 49.1589278, lng: 5.3867277 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Treaty_of_Verdun', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Treaty-of-Verdun', publisher: 'Britannica' },
  ],
};

const roundSeven: EraEpisode = {
  id: 'verdun-843',
  title: 'The Division at Verdun',
  monthLabel: 'August 843',
  events: [verdun843],
  lines: [verdun843Place],
  figures: [lothairI, louisTheGerman, charlesTheBald],
  links: [{ lineId: 'verdun_843_place', eventId: 'verdun_843', at: 0 }],
};

const zab750Place: EraLine = {
  id: 'zab_750_place',
  name: 'Great Zab',
  from: '0750-01-25',
  to: '0750-01-25',
  domain: 'land',
  mover: 'Abbasid Caliphate',
  summary: 'On 25 January 750 the Umayyad army crossed the Great Zab to attack, broke, and was cut off by its own destroyed bridge.',
  waypoints: [{ name: 'Great Zab', lat: 35.99111, lng: 43.34361 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Zab', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/topic/Abbasid-caliphate', publisher: 'Britannica' },
  ],
};

const roundEight: EraEpisode = {
  id: 'abbasid-zab-750',
  title: 'The Abbasid Revolt and the Great Zab',
  monthLabel: 'Year 750',
  events: [battleOfTheZab750],
  lines: [zab750Place],
  figures: [abuMuslim, marwanIi],
  links: [{ lineId: 'zab_750_place', eventId: 'battle_of_the_zab_750', at: 0 }],
};

export const pliska811: EraEvent = {
  id: 'pliska_811',
  date: '0811-07-26',
  precision: 'day',
  title: 'Pliska burned, the Byzantine army destroyed',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Byzantine Empire', 'First Bulgarian Empire'],
  figures: [],
  note: "The two accounts agree that the capital was burned in 811 and that the emperor died on 26 July, and they differ on the ground of the last fight, which one places at a pass in the eastern Balkans and the other leaves unnamed.",
  mapNote: "The mark sits on the plain at Pliska, the earthwork capital of Khan Krum north-east of the Balkan Mountains, which Nicephorus I burned in July 811 and from which his army retired into the passes where it was destroyed.",
  levels: {
    primary: {
      cause: "The emperor Nicephorus I wanted Bulgarian territory back inside the empire, so in the summer of 811 he led a great army north across the Balkan Mountains onto the plain where the Bulgar capital stood.",
      what: "His troops burned Pliska and seized its treasury, then turned for home. Khan Krum blocked the mountain passes, and on 26 July the retreating army was trapped in a valley and cut down, the emperor with it.",
      consequence: "The army was gone, the emperor’s skull was made into a drinking cup, and for more than a century Byzantine emperors kept their troops south of the Balkans.",
    },
    secondary: {
      cause: "Nicephorus I had come to the throne in 802 with a program of taxation and rearmament, and he treated the Bulgars as a border question to be settled once. A campaign in 807 stopped at Adrianople, and in the spring of 811 he advanced again, this time with the field armies of Thrace and Asia Minor under his own command and his son Staurakios associated as co-emperor. Krum sent envoys offering terms; the emperor refused and pressed into the plains of northeastern Bulgaria, where the Bulgar capital stood undefended.",
      what: "The sack of Pliska was thorough: the treasury was locked under imperial guard while the army dispersed over the countryside after plunder. That delay proved fatal. Krum called up his forces and closed the passes through the eastern Balkans, and for several days the Romans were struck in the defiles by night and by day. On 26 July the army in the valley was destroyed. Accounts differ about how the emperor died, but his body was identified afterwards.",
      consequence: "The defeat emptied the treasury and left the frontier bare. Staurakios was carried off crippled and ruled only weeks before Alexios took his place, and Krum raided Thrace for years, dying in April 814 while preparing to invest Constantinople itself.",
    },
    university: {
      cause: "The campaign must be read against the fiscal program of Nicephorus I, whose church policy and new land registers had already made him enemies in Constantinople, and against the Bulgar state under Krum, which had absorbed the Avar remnant after 805. The emperor rejected Krum’s terms, as the Bulgar tradition preserved by later Byzantine writers reports, and marched on the capital without securing the exits. Advancing into an open plain and retiring through defiles with a large unarmed following and heavy loot is the operational core of what followed.",
      what: "The sources divide between a court tradition that stresses the burning of the capital and a monastic tradition hostile to Nicephorus that reads the disaster as divine judgement. The topography is contested: the fighting is placed at the capital itself and at a pass in the eastern Balkans, most often identified with the Varbitza, and no excavation has fixed the field. What the accounts agree on is the sequence, the sack, the blocked exits, days of attacks in the defile, and the death of the emperor with almost his whole army on 26 July 811.",
      consequence: "The consequences were structural rather than dynastic. Byzantine campaigning north of the Balkans was suspended for more than a century, the Bulgars filled the vacuum westward and south into Macedonia and Thessaly, and the memory of 811 conditioned later Byzantine strategy on the peninsula. The episode entered Bulgarian memory as a founding victory, while in Byzantine writing it served as a cautionary tale about imperial greed and the peril of retiring through closed ground.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Pliska",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Krum",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Nicephorus wished to pull the northern realm under his dominion. He crossed the high ridges with a huge column.",
    what: "Pliska went up in flames and its hoard was grabbed. The march back became a slaughter in a closed gorge.",
    consequence: "Krum’s foes lost their sovereign and their host. Successor rulers long refused to send men beyond the ridges.",
  },
};

const pliska811Place: EraLine = {
  id: 'pliska_811_place',
  name: 'Pliska',
  from: '0811-07-26',
  to: '0811-07-26',
  domain: 'land',
  mover: 'Byzantine Empire',
  summary:
    'In July 811 Nicephorus I burned the earthwork capital of Pliska and retired through the eastern Balkan passes, where Khan Krum destroyed his army.',
  waypoints: [{ name: 'Pliska', lat: 43.3620649, lng: 27.1248256 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pliska', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Krum', publisher: 'Britannica' },
  ],
};

const roundNine: EraEpisode = {
  id: 'pliska-811',
  title: 'The Burning of Pliska',
  monthLabel: 'Year 811',
  events: [pliska811],
  lines: [pliska811Place],
  figures: [],
  links: [{ lineId: 'pliska_811_place', eventId: 'pliska_811', at: 0 }],
};

const qadisiyyah636Place: EraLine = {
  id: 'qadisiyyah_636_place',
  name: 'Al-Hirah',
  from: '0636',
  to: '0636',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rashidun Caliphate',
  summary: 'The battle of al-Qadisiyyah is anchored at Al-Hirah, the ancient capital, while the exact field remains uncertain.',
  waypoints: [{ name: 'Al-Hirah', lat: 31.8899330, lng: 44.4867450 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_al-Qadisiyyah', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2024/https://www.britannica.com/event/Battle-of-al-Qadisiyyah',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const roundTen: EraEpisode = {
  id: 'qadisiyyah-636',
  title: 'The Battle of al-Qadisiyyah',
  monthLabel: 'Year 636',
  events: [battleOfQadisiyyah636],
  lines: [qadisiyyah636Place],
  figures: [],
  links: [{ lineId: 'qadisiyyah_636_place', eventId: 'battle_of_qadisiyyah_636', at: 0 }],
};

const vouille507Place: EraLine = {
  id: 'vouille_507_place',
  name: 'Vouillé–Poitiers',
  from: '0507',
  to: '0507',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Franks',
  summary: 'The corridor links Vouillé and Poitiers; Vouillé and Voulon remain alternative sites near Poitiers.',
  waypoints: [
    { name: 'Vouillé', lat: 46.6390289, lng: 0.1658769 },
    { name: 'Poitiers', lat: 46.5802596, lng: 0.3401960 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vouille', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2024/https://www.britannica.com/biography/Clovis-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const roundEleven: EraEpisode = {
  id: 'vouille-507',
  title: 'The Fall of the Visigoths of Toulouse',
  monthLabel: 'Year 507',
  events: [vouille507],
  lines: [vouille507Place],
  figures: [],
  links: [
    { lineId: 'vouille_507_place', eventId: 'vouille_507', at: 0 },
    { lineId: 'vouille_507_place', eventId: 'vouille_507', at: 1 },
  ],
};

const siegeOfAmorium838Place: EraLine = {
  id: 'siege_of_amorium_838_place',
  name: 'Ancyra to Amorium',
  from: '0838',
  to: '0838',
  domain: 'land',
  mover: 'Abbasid Caliphate',
  summary: 'In 838 an Abbasid army took Ancyra and afterwards captured Amorium.',
  waypoints: [
    { name: 'Ancyra', lat: 39.9207759, lng: 32.8540497 },
    { name: 'Amorium', lat: 39.0225, lng: 31.295 },
  ],
  sources: siegeOfAmorium838.sources,
};

const roundTwelve: EraEpisode = {
  id: 'amorium-838',
  title: 'The Sack of Amorium',
  monthLabel: 'Year 838',
  events: [siegeOfAmorium838],
  lines: [siegeOfAmorium838Place],
  figures: [],
  links: [
    { lineId: 'siege_of_amorium_838_place', eventId: 'siege_of_amorium_838', at: 0 },
    { lineId: 'siege_of_amorium_838_place', eventId: 'siege_of_amorium_838', at: 1 },
  ],
};

const synodOfWhitby664Place: EraLine = {
  id: 'synod_of_whitby_664_place',
  name: 'Whitby',
  from: '0664',
  to: '0664',
  domain: 'land',
  mover: 'Northumbria',
  summary: 'The coastal monastery of Streanæshalch, later Whitby in Yorkshire, where the Northumbrian assembly of 664 settled the kingdom’s Easter reckoning and clerical tonsure.',
  waypoints: [{ name: 'Whitby', lat: 54.4866202, lng: -0.6135859 }],
  sources: synodOfWhitby664.sources,
};

const roundThirteen: EraEpisode = {
  id: 'whitby-664',
  title: 'The Synod of Whitby',
  monthLabel: 'Year 664',
  events: [synodOfWhitby664],
  lines: [synodOfWhitby664Place],
  figures: [],
  links: [{ lineId: 'synod_of_whitby_664_place', eventId: 'synod_of_whitby_664', at: 0 }],
};


const pavia774Place: EraLine = {
  id: 'pavia_774_place',
  name: 'Pavia',
  from: '0774',
  to: '0774',
  domain: 'land',
  mover: 'Franks',
  summary: 'The Lombard capital on the Ticino, called Ticinum in the older name, encircled by the Frankish army from September 773 and surrendered in June 774 after a year of siege; the royal refuge of Verona lay east across the plain.',
  waypoints: [{ name: 'Pavia', lat: 45.1860043, lng: 9.1546375 }],
  sources: pavia774.sources,
};

const roundFourteen: EraEpisode = {
  id: 'pavia-774',
  title: 'The Fall of the Lombard Kingdom',
  monthLabel: 'Year 774',
  events: [pavia774],
  lines: [pavia774Place],
  figures: [],
  links: [{ lineId: 'pavia_774_place', eventId: 'pavia_774', at: 0 }],
};

const nahavand642Place: EraLine = {
  id: 'nahavand_642_place',
  name: 'Nahavand',
  from: '0642',
  to: '0642',
  domain: 'land',
  mover: 'Rashidun Caliphate',
  summary: 'In 642 an Arab army under Numan destroyed a Sasanian host at Nahavand in Iran.',
  waypoints: [{ name: 'Nahavand', lat: 34.1896877, lng: 48.3716218 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nahavand', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Nahavand', publisher: 'Britannica' },
  ],
};

const roundFifteen: EraEpisode = {
  id: 'nahavand-642',
  title: 'The Battle of Nahavand',
  monthLabel: 'Year 642',
  events: [battleOfNahavand642],
  lines: [nahavand642Place],
  figures: [numanIbnMuqarrin],
  links: [{ lineId: 'nahavand_642_place', eventId: 'battle_of_nahavand_642', at: 0 }],
};

const poson863Place: EraLine = {
  id: 'poson_863_place',
  name: 'Kizilirmak',
  from: '0863-09-03',
  to: '0863-09-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'Byzantine Empire',
  summary: 'Petronas destroyed the army of Melitene near the Halys (Kızıl) river in 863; the point marks the river, not a town.',
  waypoints: [{ name: 'Kizilirmak', lat: 40.6908116, lng: 34.7207926 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lalakaon', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Poson',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const roundSixteen: EraEpisode = {
  id: 'poson-863',
  title: 'The Battle of Poson',
  monthLabel: '3 September 863',
  events: [battleOfPoson863],
  lines: [poson863Place],
  figures: [petronas, umarAlAqta],
  links: [{ lineId: 'poson_863_place', eventId: 'battle_of_poson_863', at: 0 }],
};

const achelous917Place: EraLine = {
  id: 'achelous_917_place',
  name: 'Pomorie',
  from: '0917',
  to: '0917',
  domain: 'land',
  mover: 'Bulgarian Empire',
  routeKind: 'site',
  summary: 'In 917 Simeon’s Bulgarians defeated a Byzantine army near Pomorie on the Black Sea.',
  waypoints: [{ name: 'Pomorie', lat: 42.5684133, lng: 27.6167754 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Achelous_(917)', publisher: 'Wikipedia' },
    { url: 'https://www.balkanhistory.org/anchialos-917.html', publisher: 'Balkan Military History' },
  ],
};

const roundSeventeen: EraEpisode = {
  id: 'achelous-917',
  title: 'The Battle of Achelous',
  monthLabel: 'Year 917',
  events: [battleOfAchelous917],
  lines: [achelous917Place],
  figures: [simeonI],
  links: [{ lineId: 'achelous_917_place', eventId: 'battle_of_achelous_917', at: 0 }],
};

const siegeOfConstantinople626Place: EraLine = {
  id: 'siege_of_constantinople_626_place',
  name: 'Constantinople',
  from: '0626',
  to: '0626',
  domain: 'land',
  mover: 'Avars',
  summary: 'In 626 an Avar army attacked Constantinople and failed to take the city.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(626)', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roundEighteen: EraEpisode = {
  id: 'constantinople-626',
  title: 'The Avar Siege of Constantinople',
  monthLabel: 'Year 626',
  events: [siegeOfConstantinople626],
  lines: [siegeOfConstantinople626Place],
  figures: [],
  links: [{ lineId: 'siege_of_constantinople_626_place', eventId: 'siege_of_constantinople_626', at: 0 }],
};

const karbala680Place: EraLine = {
  id: 'karbala_680_place',
  name: 'Kufa to Karbala',
  from: '0680-10-10',
  to: '0680-10-10',
  domain: 'land',
  mover: 'Husayn',
  routeKind: 'march',
  summary: 'In 680 Husayn marched toward Kufa, but Umayyad forces intercepted him at Karbala.',
  waypoints: [
    { name: 'Kufa', lat: 32.0344400, lng: 44.4031125 },
    { name: 'Karbala', lat: 32.5984057, lng: 44.0157931 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Karbala', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roundNineteen: EraEpisode = {
  id: 'karbala-680',
  title: 'The Battle of Karbala',
  monthLabel: '10 October 680',
  events: [battleOfKarbala680],
  lines: [karbala680Place],
  figures: [husaynIbnAli],
  links: [
    { lineId: 'karbala_680_place', eventId: 'battle_of_karbala_680', at: 0 },
    { lineId: 'karbala_680_place', eventId: 'battle_of_karbala_680', at: 1 },
  ],
};

const avignonNarbonne737Line: EraLine = {
  id: 'avignon_narbonne_737_line',
  name: 'Avignon to Narbonne',
  from: '0737',
  to: '0737',
  domain: 'land',
  mover: 'Franks',
  summary: 'In 737 Charles Martel took Avignon and then defeated Muslim armies at Narbonne.',
  waypoints: [
    { name: 'Avignon', lat: 43.9492493, lng: 4.8059012 },
    { name: 'Narbonne', lat: 43.1837757, lng: 3.0041906 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Narbonne_(737)', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roundTwenty: EraEpisode = {
  id: 'avignon-narbonne-737',
  title: 'From Avignon to Narbonne',
  monthLabel: 'Year 737',
  events: [avignonNarbonne737],
  lines: [avignonNarbonne737Line],
  figures: [],
  links: [
    { lineId: 'avignon_narbonne_737_line', eventId: 'avignon_narbonne_737', at: 0 },
    { lineId: 'avignon_narbonne_737_line', eventId: 'avignon_narbonne_737', at: 1 },
  ],
};


const covadonga722Place: EraLine = {
  id: 'covadonga_722_place',
  name: 'Covadonga',
  from: '0722',
  to: '0722',
  domain: 'land',
  mover: 'Asturias',
  summary: 'In 722 Pelayo’s Asturians defeated a Moorish force at Covadonga, in the mountains of northern Spain.',
  waypoints: [{ name: 'Covadonga', lat: 43.3079850, lng: -5.0518003 }],
  sources: battleOfCovadonga722.sources,
};

const roundTwentyOne: EraEpisode = {
  id: 'covadonga-722',
  title: 'Pelayo at Covadonga',
  monthLabel: 'Year 722',
  events: [battleOfCovadonga722],
  lines: [covadonga722Place],
  figures: [pelayo],
  links: [{ lineId: 'covadonga_722_place', eventId: 'battle_of_covadonga_722', at: 0 }],
};

const akroinon740Place: EraLine = {
  id: 'akroinon_740_place',
  name: 'Akroinon',
  from: '0740',
  to: '0740',
  domain: 'land',
  mover: 'Byzantine Empire',
  summary: 'In 740 Leo III defeated an Arab army at Akroinon, the place now called Afyonkarahisar.',
  waypoints: [{ name: 'Afyonkarahisar', lat: 38.7568597, lng: 30.5387044 }],
  sources: battleOfAkroinon740.sources,
};

const roundTwentyTwo: EraEpisode = {
  id: 'akroinon-740',
  title: 'The Battle of Akroinon',
  monthLabel: 'Year 740',
  events: [battleOfAkroinon740],
  lines: [akroinon740Place],
  figures: [],
  links: [{ lineId: 'akroinon_740_place', eventId: 'battle_of_akroinon_740', at: 0 }],
};

const nineveh627Place: EraLine = {
  id: 'nineveh_627_place',
  name: 'Nineveh',
  from: '0627-12',
  to: '0627-12',
  domain: 'land',
  mover: 'Byzantine Empire',
  summary: 'In December 627 Heraclius defeated a Persian army near the ruins of Nineveh, and the Persian commander was killed.',
  waypoints: [{ name: 'Nineveh', lat: 36.3564339, lng: 43.1621647 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nineveh_(627)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Heraclius-Byzantine-emperor', publisher: 'Britannica' },
  ],
};

const roundTwentyThree: EraEpisode = {
  id: 'nineveh-627',
  title: 'Heraclius at Nineveh',
  monthLabel: 'December 627',
  events: [battleOfNineveh627],
  lines: [nineveh627Place],
  figures: [],
  links: [{ lineId: 'nineveh_627_place', eventId: 'battle_of_nineveh_627', at: 0 }],
};


const carthage698Place: EraLine = {
  id: 'carthage_698_place',
  name: 'Carthage',
  from: '0698',
  to: '0698',
  domain: 'land',
  mover: 'Muslims',
  summary: 'In 698 Muslim forces captured Carthage, the last major Byzantine stronghold in North Africa.',
  waypoints: [{ name: 'Carthage', lat: 36.8548083, lng: 10.3309924 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carthage_(698)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const roundTwentyFour: EraEpisode = {
  id: 'carthage-698',
  title: 'The Fall of Carthage',
  monthLabel: 'Year 698',
  events: [battleOfCarthage698],
  lines: [carthage698Place],
  figures: [],
  links: [{ lineId: 'carthage_698_place', eventId: 'battle_of_carthage_698', at: 0 }],
};

const siegeOfConstantinople860Place: EraLine = {
  id: 'siege_of_constantinople_860_place',
  name: 'Constantinople',
  from: '0860',
  to: '0860',
  domain: 'sea',
  mover: 'Rus',
  summary: 'In 860 a Russian fleet attacked Constantinople from the sea and failed to take the city.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(860)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

const roundTwentyFive: EraEpisode = {
  id: 'constantinople-860',
  title: 'The Rus at Constantinople',
  monthLabel: 'Year 860',
  events: [siegeOfConstantinople860],
  lines: [siegeOfConstantinople860Place],
  figures: [],
  links: [{ lineId: 'siege_of_constantinople_860_place', eventId: 'siege_of_constantinople_860', at: 0 }],
};

const uhud625Place: EraLine = {
  id: 'uhud_625_place',
  name: 'Medina to Uhud',
  from: '0625',
  to: '0625',
  domain: 'land',
  mover: 'Medina',
  summary: 'In 625 Muhammad led his army from Medina to Mount Uhud, where Khalid ibn al-Walid’s counterattack defeated the Muslims.',
  waypoints: [
    { name: 'Medina', lat: 24.4711530, lng: 39.6111216 },
    { name: 'Mount Uhud', lat: 24.5227316, lng: 39.6182613 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Uhud', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};

const roundTwentySix: EraEpisode = {
  id: 'uhud-625',
  title: 'The Battle of Uhud',
  monthLabel: 'Year 625',
  events: [battleOfUhud625],
  lines: [uhud625Place],
  figures: [muhammad],
  links: [
    { lineId: 'uhud_625_place', eventId: 'battle_of_uhud_625', at: 0 },
    { lineId: 'uhud_625_place', eventId: 'battle_of_uhud_625', at: 1 },
  ],
};

const toulouse721Place: EraLine = {
  id: 'toulouse_721_place',
  name: 'Toulouse',
  from: '0721',
  to: '0721',
  domain: 'land',
  mover: 'Umayyad Caliphate',
  summary: 'In 721 a Muslim army was defeated at Toulouse, in the south of France.',
  waypoints: [{ name: 'Toulouse', lat: 43.6044638, lng: 1.4442433 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Toulouse_(721)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};

const roundTwentySeven: EraEpisode = {
  id: 'toulouse-721',
  title: 'The Defeat at Toulouse',
  monthLabel: 'Year 721',
  events: [battleOfToulouse721],
  lines: [toulouse721Place],
  figures: [],
  links: [{ lineId: 'toulouse_721_place', eventId: 'battle_of_toulouse_721', at: 0 }],
};

const camel656Line: EraLine = {
  id: 'camel_656_line',
  name: 'Mecca to Basra',
  from: '0656',
  to: '0656',
  domain: 'land',
  mover: 'Mecca',
  summary: 'In 656 rebels left Mecca and marched on Basra, where Ali defeated them near the city at the Battle of the Camel.',
  waypoints: [
    { name: 'Mecca', lat: 21.4208470, lng: 39.8268690 },
    { name: 'Basra', lat: 30.4952371, lng: 47.8090981 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Camel', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};

const roundTwentyEight: EraEpisode = {
  id: 'camel-656',
  title: 'The Battle of the Camel',
  monthLabel: 'Year 656',
  events: [battleOfTheCamel656],
  lines: [camel656Line],
  figures: [aliIbnAbiTalib, aisha, talha, zubayr],
  links: [
    { lineId: 'camel_656_line', eventId: 'battle_of_the_camel_656', at: 0 },
    { lineId: 'camel_656_line', eventId: 'battle_of_the_camel_656', at: 1 },
  ],
};

const taginae552Corridor: EraLine = {
  id: 'taginae_552_corridor',
  name: 'Fabriano–Gualdo Tadino',
  from: '0552',
  to: '0552',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Byzantine Empire',
  summary: 'Fabriano and Gualdo Tadino bracket the disputed Taginae battlefield of 552, with Narses defeating Totila.',
  waypoints: [
    { name: 'Fabriano', lat: 43.3358407, lng: 12.9046187 },
    { name: 'Gualdo Tadino', lat: 43.2316518, lng: 12.7809617 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Taginae', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Totila',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const roundTwentyNine: EraEpisode = {
  id: 'taginae-552',
  title: 'Narses at Taginae',
  monthLabel: 'Year 552',
  events: [battleOfTaginae552],
  lines: [taginae552Corridor],
  figures: [narses, totila],
  links: [
    { lineId: 'taginae_552_corridor', eventId: 'battle_of_taginae_552', at: 0 },
    { lineId: 'taginae_552_corridor', eventId: 'battle_of_taginae_552', at: 1 },
  ],
};

const dara530Place: EraLine = {
  id: 'dara_530_place',
  name: 'Dara',
  from: '0530',
  to: '0530',
  domain: 'land',
  mover: 'Byzantine Empire',
  summary: 'In 530 Belisarius defeated a Sasanian army at Dara.',
  waypoints: [{ name: 'Dara', lat: 37.1779497, lng: 40.9528942 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dara', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Belisarius', publisher: 'Britannica' },
  ],
};

const roundThirty: EraEpisode = {
  id: 'dara-530',
  title: 'Belisarius at Dara',
  monthLabel: 'Year 530',
  events: [battleOfDara530],
  lines: [dara530Place],
  figures: [belisarius],
  links: [{ lineId: 'dara_530_place', eventId: 'battle_of_dara_530', at: 0 }],
};

const syracuse878Place: EraLine = {
  id: 'syracuse_878_place',
  name: 'Syracuse',
  from: '0878',
  to: '0878',
  domain: 'land',
  mover: 'Arabs',
  summary: 'In 878 the Arabs captured Syracuse, on the east coast of Sicily.',
  waypoints: [{ name: 'Syracuse', lat: 37.0315752, lng: 15.2124277 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Syracuse_(877%E2%80%93878)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Syracuse-Italy', publisher: 'Britannica' },
  ],
};

const roundThirtyOne: EraEpisode = {
  id: 'syracuse-878',
  title: 'The Fall of Syracuse',
  monthLabel: 'Year 878',
  events: [siegeOfSyracuse878],
  lines: [syracuse878Place],
  figures: [],
  links: [{ lineId: 'syracuse_878_place', eventId: 'siege_of_syracuse_878', at: 0 }],
};

const roundThirtyTwo: EraEpisode = {
  id: 'garigliano-915',
  title: 'The Garigliano',
  monthLabel: 'August 915',
  events: [battleOfGarigliano915],
  lines: [],
  figures: [johnX, albericOfSpoleto],
  links: [],
};

const callinicum531Place: EraLine = {
  id: 'callinicum_531_place',
  name: 'Dara to Callinicum',
  from: '0530',
  to: '0531',
  domain: 'land',
  mover: 'Belisarius',
  routeKind: 'march',
  summary: 'Belisarius’s campaign ran from Dara, where he won in 530, to Callinicum, where he was defeated in 531.',
  waypoints: [
    { name: 'Dara', lat: 37.1779497, lng: 40.9528942 },
    { name: 'Raqqa', lat: 35.9496780, lng: 39.0089212 },
  ],
  sources: battleOfCallinicum531.sources,
};

const roundThirtyThree: EraEpisode = {
  id: 'callinicum-531',
  title: 'Belisarius at Callinicum',
  monthLabel: 'Year 531',
  events: [battleOfCallinicum531],
  lines: [callinicum531Place],
  figures: [belisarius],
  links: [
    { lineId: 'callinicum_531_place', eventId: 'battle_of_callinicum_531', at: 0 },
    { lineId: 'callinicum_531_place', eventId: 'battle_of_callinicum_531', at: 1 },
  ],
};

const siegeOfConstantinople674Place: EraLine = {
  id: 'siege_of_constantinople_674_place',
  name: 'Constantinople',
  from: '0674',
  to: '0678',
  domain: 'sea',
  mover: 'Arabs',
  routeKind: 'site',
  summary: 'From 674 to 678 Arab naval forces besieged Constantinople, and the attack ended in a peace.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: siegeOfConstantinople674.sources,
};

const roundThirtyFour: EraEpisode = {
  id: 'constantinople-674',
  title: 'The Arab Siege of Constantinople',
  monthLabel: '674–678',
  events: [siegeOfConstantinople674],
  lines: [siegeOfConstantinople674Place],
  figures: [],
  links: [{ lineId: 'siege_of_constantinople_674_place', eventId: 'siege_of_constantinople_674', at: 0 }],
};

const soissons923Place: EraLine = {
  id: 'soissons_923_place',
  name: 'Soissons',
  from: '0923-06-15',
  to: '0923-06-15',
  domain: 'land',
  mover: 'West Francia',
  routeKind: 'site',
  summary: 'On 15 June 923 Robert I was killed at Soissons, and Charles III’s army was routed.',
  waypoints: [{ name: 'Soissons', lat: 49.3837621, lng: 3.3276130 }],
  sources: battleOfSoissons923.sources,
};

const roundThirtyFive: EraEpisode = {
  id: 'soissons-923',
  title: 'Robert at Soissons',
  monthLabel: '15 June 923',
  events: [battleOfSoissons923],
  lines: [soissons923Place],
  figures: [robertI, charlesTheSimple],
  links: [{ lineId: 'soissons_923_place', eventId: 'battle_of_soissons_923', at: 0 }],
};

const simancas939Place: EraLine = {
  id: 'simancas_939_place',
  name: 'Simancas',
  from: '0939',
  to: '0939',
  domain: 'land',
  mover: 'León',
  routeKind: 'site',
  summary: 'In 939 Ramiro II defeated Abd al-Rahman III at Simancas in León.',
  waypoints: [{ name: 'Simancas', lat: 41.5902895, lng: -4.8268115 }],
  sources: battleOfSimancas939.sources,
};

const roundThirtySix: EraEpisode = {
  id: 'simancas-939',
  title: 'Ramiro at Simancas',
  monthLabel: 'Year 939',
  events: [battleOfSimancas939],
  lines: [simancas939Place],
  figures: [ramiroIi, abdAlRahmanIii],
  links: [{ lineId: 'simancas_939_place', eventId: 'battle_of_simancas_939', at: 0 }],
};

const chandax961Place: EraLine = {
  id: 'chandax_961_place',
  name: 'Heraklion',
  from: '0961-03',
  to: '0961-03',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In March 961 Nikephoros Phokas captured Chandax, the Cretan city now called Heraklion.',
  waypoints: [{ name: 'Heraklion', lat: 35.3390800, lng: 25.1332843 }],
  sources: siegeOfChandax961.sources,
};

const roundThirtySeven: EraEpisode = {
  id: 'chandax-961',
  title: 'The Fall of Chandax',
  monthLabel: 'March 961',
  events: [siegeOfChandax961],
  lines: [chandax961Place],
  figures: [nikephorosIi, abdAlAzizCrete],
  links: [{ lineId: 'chandax_961_place', eventId: 'siege_of_chandax_961', at: 0 }],
};

const ottoRome962Place: EraLine = {
  id: 'otto_rome_962_place',
  name: 'Rome',
  from: '0962-02-02',
  to: '0962-02-02',
  domain: 'land',
  mover: 'Germany',
  routeKind: 'site',
  summary: 'On 2 February 962 Otto I was crowned emperor in Rome.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: ottoRome962.sources,
};

const roundThirtyEight: EraEpisode = {
  id: 'otto-rome-962',
  title: 'Otto Crowned in Rome',
  monthLabel: '2 February 962',
  events: [ottoRome962],
  lines: [ottoRome962Place],
  figures: [ottoI],
  links: [{ lineId: 'otto_rome_962_place', eventId: 'otto_rome_962', at: 0 }],
};

const strasbourgOaths842Place: EraLine = {
  id: 'strasbourg_oaths_842_place',
  name: 'Strasbourg',
  from: '0842',
  to: '0842',
  domain: 'land',
  mover: 'Franks',
  routeKind: 'site',
  summary: 'In 842 Charles the Bald and Louis the German swore their alliance against Lothair at Strasbourg.',
  waypoints: [{ name: 'Strasbourg', lat: 48.584614, lng: 7.7507127 }],
  sources: strasbourgOaths842.sources,
};

const roundThirtyNine: EraEpisode = {
  id: 'strasbourg-842',
  title: 'The Strasbourg Oaths',
  monthLabel: 'Year 842',
  events: [strasbourgOaths842],
  lines: [strasbourgOaths842Place],
  figures: [charlesTheBald, louisTheGerman, lothairI],
  links: [{ lineId: 'strasbourg_oaths_842_place', eventId: 'strasbourg_oaths_842', at: 0 }],
};

const barcelona801Place: EraLine = {
  id: 'barcelona_801_place',
  name: 'Barcelona',
  from: '0801',
  to: '0801',
  domain: 'land',
  mover: 'Franks',
  routeKind: 'site',
  summary: 'In 801 Charlemagne’s forces took Barcelona from Muslim Spain.',
  waypoints: [{ name: 'Barcelona', lat: 41.3825802, lng: 2.1770730 }],
  sources: barcelona801.sources,
};

const roundForty: EraEpisode = {
  id: 'barcelona-801',
  title: 'The Fall of Barcelona',
  monthLabel: 'Year 801',
  events: [barcelona801],
  lines: [barcelona801Place],
  figures: [charlemagne],
  links: [{ lineId: 'barcelona_801_place', eventId: 'barcelona_801', at: 0 }],
};

const ravenna751Place: EraLine = {
  id: 'ravenna_751_place',
  name: 'Ravenna',
  from: '0751',
  to: '0751',
  domain: 'land',
  mover: 'Lombards',
  routeKind: 'site',
  summary: 'In 751 the Lombards took Ravenna and ended the Byzantine exarchate.',
  waypoints: [{ name: 'Ravenna', lat: 44.4161414, lng: 12.2017617 }],
  sources: ravenna751.sources,
};

const roundFortyOne: EraEpisode = {
  id: 'ravenna-751',
  title: 'The Lombards Take Ravenna',
  monthLabel: 'Year 751',
  events: [ravenna751],
  lines: [ravenna751Place],
  figures: [],
  links: [{ lineId: 'ravenna_751_place', eventId: 'ravenna_751', at: 0 }],
};

const mecca630Place: EraLine = {
  id: 'mecca_630_place',
  name: 'Mecca',
  from: '0630',
  to: '0630',
  domain: 'land',
  mover: 'Muslims',
  routeKind: 'site',
  summary: 'In 630 Muhammad marched on Mecca, and the city passed into his hands.',
  waypoints: [{ name: 'Mecca', lat: 21.4208470, lng: 39.8268690 }],
  sources: conquestOfMecca630.sources,
};

const roundFortyTwo: EraEpisode = {
  id: 'mecca-630',
  title: 'Muhammad Takes Mecca',
  monthLabel: 'Year 630',
  events: [conquestOfMecca630],
  lines: [mecca630Place],
  figures: [muhammad],
  links: [{ lineId: 'mecca_630_place', eventId: 'conquest_of_mecca_630', at: 0 }],
};

const saintClair911Place: EraLine = {
  id: 'saint_clair_911_place',
  name: 'Saint-Clair-sur-Epte',
  from: '0911',
  to: '0911',
  domain: 'land',
  mover: 'Vikings',
  routeKind: 'site',
  summary: 'In 911 Rollo and Charles the Simple made their treaty at Saint-Clair-sur-Epte.',
  waypoints: [{ name: 'Saint-Clair-sur-Epte', lat: 49.2063895, lng: 1.6789660 }],
  sources: saintClair911.sources,
};

const roundFortyThree: EraEpisode = {
  id: 'saint-clair-911',
  title: 'The Treaty of Saint-Clair-sur-Epte',
  monthLabel: 'Year 911',
  events: [saintClair911],
  lines: [saintClair911Place],
  figures: [rollo, charlesTheSimple],
  links: [{ lineId: 'saint_clair_911_place', eventId: 'saint_clair_911', at: 0 }],
};

const hughCapet987Place: EraLine = {
  id: 'hugh_capet_987_place',
  name: 'Noyon',
  from: '0987',
  to: '0987',
  domain: 'land',
  mover: 'France',
  routeKind: 'site',
  summary: 'In 987 Hugh Capet was crowned king of the Franks at Noyon.',
  waypoints: [{ name: 'Noyon', lat: 49.5805561, lng: 3.0000288 }],
  sources: hughCapet987.sources,
};

const roundFortyFour: EraEpisode = {
  id: 'hugh-capet-987',
  title: 'Hugh Capet Becomes King',
  monthLabel: 'Year 987',
  events: [hughCapet987],
  lines: [hughCapet987Place],
  figures: [hughCapet],
  links: [{ lineId: 'hugh_capet_987_place', eventId: 'hugh_capet_987', at: 0 }],
};

const paris845Place: EraLine = {
  id: 'paris_845_place',
  name: 'Paris',
  from: '0845',
  to: '0845',
  domain: 'land',
  mover: 'Vikings',
  routeKind: 'site',
  summary: 'In 845 Vikings, also called Norsemen, sacked the city of Paris.',
  waypoints: [{ name: 'Paris', lat: 48.8534951, lng: 2.3483915 }],
  sources: siegeOfParis845.sources,
};

const roundFortyFive: EraEpisode = {
  id: 'paris-845',
  title: 'The Viking Sack of Paris',
  monthLabel: 'Year 845',
  events: [siegeOfParis845],
  lines: [paris845Place],
  figures: [],
  links: [{ lineId: 'paris_845_place', eventId: 'siege_of_paris_845', at: 0 }],
};

const constantinople941Place: EraLine = {
  id: 'constantinople_941_place',
  name: 'Constantinople',
  from: '0941',
  to: '0941',
  domain: 'sea',
  mover: 'Rus',
  routeKind: 'site',
  summary: 'In 941 Igor’s fleet attacked Constantinople and the Greeks drove it off.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: siegeOfConstantinople941.sources,
};

const roundFortySix: EraEpisode = {
  id: 'constantinople-941',
  title: 'Igor at Constantinople',
  monthLabel: 'Year 941',
  events: [siegeOfConstantinople941],
  lines: [constantinople941Place],
  figures: [igorOfKiev],
  links: [{ lineId: 'constantinople_941_place', eventId: 'siege_of_constantinople_941', at: 0 }],
};

const rome896Place: EraLine = {
  id: 'rome_896_place',
  name: 'Rome',
  from: '0896',
  to: '0896',
  domain: 'land',
  mover: 'East Francia',
  routeKind: 'site',
  summary: 'In 896 Pope Formosus crowned Arnulf emperor in Rome.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: arnulfRome896.sources,
};

const roundFortySeven: EraEpisode = {
  id: 'rome-896',
  title: 'Arnulf Crowned in Rome',
  monthLabel: 'Year 896',
  events: [arnulfRome896],
  lines: [rome896Place],
  figures: [arnulfOfCarinthia],
  links: [{ lineId: 'rome_896_place', eventId: 'arnulf_rome_896', at: 0 }],
};

const siffin657Place: EraLine = {
  id: 'siffin_657_place',
  name: 'Siffin',
  from: '0657',
  to: '0657',
  domain: 'land',
  mover: 'Syria',
  routeKind: 'site',
  summary: 'In 657 Ali and Mu’awiya fought at Siffin, near Raqqa, until the battle passed to arbitration.',
  waypoints: [{ name: 'Raqqa', lat: 35.9496780, lng: 39.0089212 }],
  sources: battleOfSiffin657.sources,
};

const roundFortyEight: EraEpisode = {
  id: 'siffin-657',
  title: 'Ali and Mu’awiya at Siffin',
  monthLabel: 'Year 657',
  events: [battleOfSiffin657],
  lines: [siffin657Place],
  figures: [aliIbnAbiTalib, muawiya],
  links: [{ lineId: 'siffin_657_place', eventId: 'battle_of_siffin_657', at: 0 }],
};

const rome846Place: EraLine = {
  id: 'rome_846_place',
  name: 'Rome',
  from: '0846',
  to: '0846',
  domain: 'land',
  mover: 'Saracens',
  routeKind: 'site',
  summary: 'In 846 Saracen raiders sacked the Basilica of St Peter during their attack on Rome.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: sackOfRome846.sources,
};

const roundFortyNine: EraEpisode = {
  id: 'rome-846',
  title: 'The Saracen Raid on Rome',
  monthLabel: 'Year 846',
  events: [sackOfRome846],
  lines: [rome846Place],
  figures: [],
  links: [{ lineId: 'rome_846_place', eventId: 'sack_of_rome_846', at: 0 }],
};

const changan755Place: EraLine = {
  id: 'changan_755_place',
  name: 'Chang’an',
  from: '0755',
  to: '0756',
  domain: 'land',
  mover: 'An Lushan',
  routeKind: 'site',
  summary: 'In 755 An Lushan marched on Chang’an, the Tang capital now called Xi’an, and the emperor fled.',
  waypoints: [{ name: 'Xi’an', lat: 34.2610040, lng: 108.9423363 }],
  sources: anLushanChangan755.sources,
};

const roundFifty: EraEpisode = {
  id: 'changan-755',
  title: 'An Lushan Marches on Chang’an',
  monthLabel: '755–756',
  events: [anLushanChangan755],
  lines: [changan755Place],
  figures: [anLushan],
  links: [{ lineId: 'changan_755_place', eventId: 'an_lushan_changan_755', at: 0 }],
};

const ardabil730Place: EraLine = {
  id: 'ardabil_730_place',
  name: 'Ardabil',
  from: '0730',
  to: '0730',
  domain: 'land',
  mover: 'Khazars',
  routeKind: 'site',
  summary: 'In 730 a Khazar host defeated an Arab army at Ardabil after three days of fighting.',
  waypoints: [{ name: 'Ardabil', lat: 38.2402188, lng: 48.2907724 }],
  sources: battleOfArdabil730.sources,
};

const roundFiftyOne: EraEpisode = {
  id: 'ardabil-730',
  title: 'The Khazars at Ardabil',
  monthLabel: 'Year 730',
  events: [battleOfArdabil730],
  lines: [ardabil730Place],
  figures: [],
  links: [{ lineId: 'ardabil_730_place', eventId: 'battle_of_ardabil_730', at: 0 }],
};

const nicaea787Place: EraLine = {
  id: 'nicaea_787_place',
  name: 'Nicaea',
  from: '0787',
  to: '0787',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 787 Empress Irene’s council met at Nicaea, the city now called İznik, and restored the veneration of icons.',
  waypoints: [{ name: 'İznik', lat: 40.4303445, lng: 29.7223732 }],
  sources: councilOfNicaea787.sources,
};

const roundFiftyTwo: EraEpisode = {
  id: 'nicaea-787',
  title: 'The Council of Nicaea',
  monthLabel: 'Year 787',
  events: [councilOfNicaea787],
  lines: [nicaea787Place],
  figures: [irene],
  links: [{ lineId: 'nicaea_787_place', eventId: 'council_of_nicaea_787', at: 0 }],
};

const london886Place: EraLine = {
  id: 'london_886_place',
  name: 'London',
  from: '0886',
  to: '0886',
  domain: 'land',
  mover: 'Wessex',
  routeKind: 'site',
  summary: 'In 886 Alfred captured London.',
  waypoints: [{ name: 'London', lat: 51.5156177, lng: -0.0919983 }],
  sources: alfredLondon886.sources,
};

const roundFiftyThree: EraEpisode = {
  id: 'london-886',
  title: 'Alfred Takes London',
  monthLabel: 'Year 886',
  events: [alfredLondon886],
  lines: [london886Place],
  figures: [alfredOfWessex],
  links: [{ lineId: 'london_886_place', eventId: 'alfred_london_886', at: 0 }],
};

const ellendun825Place: EraLine = {
  id: 'ellendun_825_place',
  name: 'Wroughton',
  from: '0825',
  to: '0825',
  domain: 'land',
  mover: 'Wessex',
  routeKind: 'site',
  summary: 'In 825 Ecgberht defeated the Mercian king at the traditional site of Wroughton, south of Swindon.',
  waypoints: [{ name: 'Wroughton', lat: 51.5252185, lng: -1.7910777 }],
  sources: battleOfEllendun825.sources,
};

const roundFiftyFour: EraEpisode = {
  id: 'ellendun-825',
  title: 'Ecgberht at Ellendun',
  monthLabel: 'Year 825',
  events: [battleOfEllendun825],
  lines: [ellendun825Place],
  figures: [ecgberht],
  links: [{ lineId: 'ellendun_825_place', eventId: 'battle_of_ellendun_825', at: 0 }],
};

const cluny910Place: EraLine = {
  id: 'cluny_910_place',
  name: 'Cluny',
  from: '0910',
  to: '0910',
  domain: 'land',
  mover: 'Aquitaine',
  routeKind: 'site',
  summary: 'In 910 Duke William I of Aquitaine founded a Benedictine abbey at Cluny in France.',
  waypoints: [{ name: 'Cluny', lat: 46.4339446, lng: 4.6576358 }],
  sources: cluny910.sources,
};

const roundFiftyFive: EraEpisode = {
  id: 'cluny-910',
  title: 'The Abbey of Cluny',
  monthLabel: 'Year 910',
  events: [cluny910],
  lines: [cluny910Place],
  figures: [williamIAquitaine],
  links: [{ lineId: 'cluny_910_place', eventId: 'cluny_910', at: 0 }],
};

const luoyang762Place: EraLine = {
  id: 'luoyang_762_place',
  name: 'Luoyang',
  from: '0762',
  to: '0762',
  domain: 'land',
  mover: 'China',
  routeKind: 'site',
  summary: 'In 762 the eastern capital Luoyang, also called Loyang, was taken by force.',
  waypoints: [{ name: 'Luoyang', lat: 34.6196539, lng: 112.4477046 }],
  sources: luoyang762.sources,
};

const roundFiftySix: EraEpisode = {
  id: 'luoyang-762',
  title: 'The Taking of Luoyang',
  monthLabel: 'Year 762',
  events: [luoyang762],
  lines: [luoyang762Place],
  figures: [],
  links: [{ lineId: 'luoyang_762_place', eventId: 'luoyang_762', at: 0 }],
};

const hafrsfjord872Place: EraLine = {
  id: 'hafrsfjord_872_place',
  name: 'Hafrsfjord',
  from: '0872',
  to: '0872',
  domain: 'sea',
  mover: 'Norway',
  routeKind: 'site',
  summary: 'In 872 Harold I, also called Harald, defeated his rivals at Hafrsfjord.',
  waypoints: [{ name: 'Hafrsfjord', lat: 58.9239676, lng: 5.6534956 }],
  sources: battleOfHafrsfjord872.sources,
};

const roundFiftySeven: EraEpisode = {
  id: 'hafrsfjord-872',
  title: 'Harold at Hafrsfjord',
  monthLabel: 'Year 872',
  events: [battleOfHafrsfjord872],
  lines: [hafrsfjord872Place],
  figures: [haroldI],
  links: [{ lineId: 'hafrsfjord_872_place', eventId: 'battle_of_hafrsfjord_872', at: 0 }],
};

const kiev882Place: EraLine = {
  id: 'kiev_882_place',
  name: 'Kiev',
  from: '0882',
  to: '0882',
  domain: 'land',
  mover: 'Rus',
  routeKind: 'site',
  summary: 'In 882 Oleg captured Kiev and made the town his capital.',
  waypoints: [{ name: 'Kiev', lat: 50.4500336, lng: 30.5241361 }],
  sources: kiev882.sources,
};

const roundFiftyEight: EraEpisode = {
  id: 'kiev-882',
  title: 'Oleg Takes Kiev',
  monthLabel: 'Year 882',
  events: [kiev882],
  lines: [kiev882Place],
  figures: [olegOfKiev],
  links: [{ lineId: 'kiev_882_place', eventId: 'kiev_882', at: 0 }],
};

const hamburg808Place: EraLine = {
  id: 'hamburg_808_place',
  name: 'Hamburg',
  from: '0808',
  to: '0808',
  domain: 'land',
  mover: 'Franks',
  routeKind: 'site',
  summary: 'In 808 Charlemagne had a fortress raised at Hamburg against the Slavs.',
  waypoints: [{ name: 'Hamburg', lat: 53.5501721, lng: 10.0013165 }],
  sources: hamburg808.sources,
};

const roundFiftyNine: EraEpisode = {
  id: 'hamburg-808',
  title: 'The Fortress at Hamburg',
  monthLabel: 'Year 808',
  events: [hamburg808],
  lines: [hamburg808Place],
  figures: [charlemagne],
  links: [{ lineId: 'hamburg_808_place', eventId: 'hamburg_808', at: 0 }],
};

const ostia849Place: EraLine = {
  id: 'ostia_849_place',
  name: 'Ostia',
  from: '0849',
  to: '0849',
  domain: 'sea',
  mover: 'Naples',
  routeKind: 'site',
  summary: 'In 849 an Italian force, with Naples at its head, defeated Muslim raiders at Ostia.',
  waypoints: [{ name: 'Ostia', lat: 41.7318483, lng: 12.2779645 }],
  sources: battleOfOstia849.sources,
};

const roundSixty: EraEpisode = {
  id: 'ostia-849',
  title: 'The Battle of Ostia',
  monthLabel: 'Year 849',
  events: [battleOfOstia849],
  lines: [ostia849Place],
  figures: [],
  links: [{ lineId: 'ostia_849_place', eventId: 'battle_of_ostia_849', at: 0 }],
};

const orihuela713Place: EraLine = {
  id: 'orihuela_713_place',
  name: 'Orihuela',
  from: '0713',
  to: '0713',
  domain: 'land',
  mover: 'Muslims',
  routeKind: 'site',
  summary: 'In 713 Muslim invaders and Visigoth defenders signed a treaty at Orihuela in Spain.',
  waypoints: [{ name: 'Orihuela', lat: 38.0856891, lng: -0.9448805 }],
  sources: treatyOfOrihuela713.sources,
};

const roundSixtyOne: EraEpisode = {
  id: 'orihuela-713',
  title: 'The Treaty of Orihuela',
  monthLabel: 'Year 713',
  events: [treatyOfOrihuela713],
  lines: [orihuela713Place],
  figures: [],
  links: [{ lineId: 'orihuela_713_place', eventId: 'treaty_of_orihuela_713', at: 0 }],
};

const alexandria646Place: EraLine = {
  id: 'alexandria_646_place',
  name: 'Alexandria',
  from: '0646',
  to: '0646',
  domain: 'land',
  mover: 'Arabs',
  routeKind: 'site',
  summary: 'In 646 the Arab Amr ibn al-As defeated the force opposed to him at Alexandria.',
  waypoints: [{ name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 }],
  sources: alexandria646.sources,
};

const roundSixtyTwo: EraEpisode = {
  id: 'alexandria-646',
  title: 'Amr at Alexandria',
  monthLabel: 'Year 646',
  events: [alexandria646],
  lines: [alexandria646Place],
  figures: [amrIbnAlAs],
  links: [{ lineId: 'alexandria_646_place', eventId: 'alexandria_646', at: 0 }],
};

const hijrah622Line: EraLine = {
  id: 'hijrah_622_line',
  name: 'Mecca to Medina',
  from: '0622',
  to: '0622',
  domain: 'land',
  mover: 'Muhammad',
  routeKind: 'march',
  summary: 'In 622 Muhammad and his followers left Mecca and settled at Medina.',
  waypoints: [
    { name: 'Mecca', lat: 21.4208470, lng: 39.8268690 },
    { name: 'Medina', lat: 24.4711530, lng: 39.6111216 },
  ],
  sources: hijrah622.sources,
};

const roundSixtyThree: EraEpisode = {
  id: 'hijrah-622',
  title: 'Muhammad’s journey to Medina',
  monthLabel: 'Year 622',
  events: [hijrah622],
  lines: [hijrah622Line],
  figures: [muhammad],
  links: [
    { lineId: 'hijrah_622_line', eventId: 'hijrah_622', at: 0 },
    { lineId: 'hijrah_622_line', eventId: 'hijrah_622', at: 1 },
  ],
};

const baghdad945Place: EraLine = {
  id: 'baghdad_945_place',
  name: 'Baghdad',
  from: '0945',
  to: '0945',
  domain: 'land',
  mover: 'Buyids',
  routeKind: 'site',
  summary: 'In 945 the Buyids seized Baghdad.',
  waypoints: [{ name: 'Baghdad', lat: 33.3061701, lng: 44.3872213 }],
  sources: baghdadBuyid945.sources,
};

const roundSixtyFour: EraEpisode = {
  id: 'baghdad-945',
  title: 'The Buyids take Baghdad',
  monthLabel: 'Year 945',
  events: [baghdadBuyid945],
  lines: [baghdad945Place],
  figures: [],
  links: [{ lineId: 'baghdad_945_place', eventId: 'baghdad_buyid_945', at: 0 }],
};

const nara710Place: EraLine = {
  id: 'nara_710_place',
  name: 'Nara',
  from: '0710',
  to: '0710',
  domain: 'land',
  mover: 'Japan',
  routeKind: 'site',
  summary: 'In 710 Nara was made the capital of Japan.',
  waypoints: [{ name: 'Nara', lat: 34.6845445, lng: 135.8048359 }],
  sources: nara710.sources,
};

const roundSixtyFive: EraEpisode = {
  id: 'nara-710',
  title: 'Nara becomes Japan’s capital',
  monthLabel: 'Year 710',
  events: [nara710],
  lines: [nara710Place],
  figures: [],
  links: [{ lineId: 'nara_710_place', eventId: 'nara_710', at: 0 }],
};

const nagaoka784Line: EraLine = {
  id: 'nagaoka_784_line',
  name: 'Nara to Nagaoka',
  from: '0784',
  to: '0784',
  domain: 'land',
  mover: 'Japan',
  routeKind: 'march',
  summary: 'In 784 Emperor Kammu moved Japan’s capital from Nara to Nagaoka.',
  waypoints: [
    { name: 'Nara', lat: 34.6845445, lng: 135.8048359 },
    { name: 'Nagaoka', lat: 34.9265292, lng: 135.6953718 },
  ],
  sources: nagaoka784.sources,
};

const roundSixtySix: EraEpisode = {
  id: 'nagaoka-784',
  title: 'Kammu moves the capital to Nagaoka',
  monthLabel: 'Year 784',
  events: [nagaoka784],
  lines: [nagaoka784Line],
  figures: [kammu],
  links: [
    { lineId: 'nagaoka_784_line', eventId: 'nagaoka_784', at: 0 },
    { lineId: 'nagaoka_784_line', eventId: 'nagaoka_784', at: 1 },
  ],
};

const heian794Place: EraLine = {
  id: 'heian_794_place',
  name: 'Nagaoka to Kyoto',
  from: '0794',
  to: '0794',
  domain: 'land',
  mover: 'Japan',
  routeKind: 'march',
  summary: 'In 794 the Japanese court moved from Nagaoka to Kyoto, and the Heian period began.',
  waypoints: [
    { name: 'Nagaoka', lat: 34.9265292, lng: 135.6953718 },
    { name: 'Kyoto', lat: 35.0115754, lng: 135.7681441 },
  ],
  sources: heian794.sources,
};

const roundSixtySeven: EraEpisode = {
  id: 'heian-794',
  title: 'The court settles at Kyoto',
  monthLabel: 'Year 794',
  events: [heian794],
  lines: [heian794Place],
  figures: [],
  links: [
    { lineId: 'heian_794_place', eventId: 'heian_794', at: 0 },
    { lineId: 'heian_794_place', eventId: 'heian_794', at: 1 },
  ],
};

const cairo969Place: EraLine = {
  id: 'cairo_969_place',
  name: 'Cairo',
  from: '0969',
  to: '0969',
  domain: 'land',
  mover: 'Fatimids',
  routeKind: 'site',
  summary: 'In 969 the Fatimids conquered Egypt and made Cairo their capital.',
  waypoints: [{ name: 'Cairo', lat: 30.044388, lng: 31.235726 }],
  sources: cairo969.sources,
};

const roundSixtyEight: EraEpisode = {
  id: 'cairo-969',
  title: 'The Fatimids take Egypt',
  monthLabel: 'Year 969',
  events: [cairo969],
  lines: [cairo969Place],
  figures: [],
  links: [{ lineId: 'cairo_969_place', eventId: 'cairo_969', at: 0 }],
};

const damascus661Place: EraLine = {
  id: 'damascus_661_place',
  name: 'Damascus',
  from: '0661',
  to: '0661',
  domain: 'land',
  mover: 'Umayyad Caliphate',
  routeKind: 'site',
  summary: 'In 661 Mu’awiyah became caliph and made Damascus the capital of the Umayyad dynasty.',
  waypoints: [{ name: 'Damascus', lat: 33.5130695, lng: 36.3095814 }],
  sources: muawiyaDamascus661.sources,
};

const roundSixtyNine: EraEpisode = {
  id: 'damascus-661',
  title: 'Damascus becomes the Umayyad capital',
  monthLabel: 'Year 661',
  events: [muawiyaDamascus661],
  lines: [damascus661Place],
  figures: [muawiya],
  links: [{ lineId: 'damascus_661_place', eventId: 'muawiya_damascus_661', at: 0 }],
};

const syracuse668Place: EraLine = {
  id: 'syracuse_668_place',
  name: 'Syracuse',
  from: '0668',
  to: '0668',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 668 the emperor Constans II was killed at Syracuse, and his son Constantine IV succeeded him.',
  waypoints: [{ name: 'Syracuse', lat: 37.0315752, lng: 15.2124277 }],
  sources: constansSyracuse668.sources,
};

const roundSeventy: EraEpisode = {
  id: 'syracuse-668',
  title: 'Constans II killed at Syracuse',
  monthLabel: 'Year 668',
  events: [constansSyracuse668],
  lines: [syracuse668Place],
  figures: [constansIi],
  links: [{ lineId: 'syracuse_668_place', eventId: 'constans_syracuse_668', at: 0 }],
};

const olegConstantinople907Place: EraLine = {
  id: 'oleg_constantinople_907_place',
  name: 'Constantinople',
  from: '0907',
  to: '0907',
  domain: 'land',
  mover: 'Rus',
  routeKind: 'site',
  summary: 'In 907 Oleg of Kiev led a Kievan attack on Constantinople that is counted a success.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: olegConstantinople907.sources,
};

const roundSeventyOne: EraEpisode = {
  id: 'oleg-constantinople-907',
  title: 'Oleg at Constantinople',
  monthLabel: 'Year 907',
  events: [olegConstantinople907],
  lines: [olegConstantinople907Place],
  figures: [olegOfKiev],
  links: [{ lineId: 'oleg_constantinople_907_place', eventId: 'oleg_constantinople_907', at: 0 }],
};

const battleOfTheMasts655Place: EraLine = {
  id: 'battle_of_the_masts_655_place',
  name: 'Finike',
  from: '0655',
  to: '0655',
  domain: 'sea',
  mover: 'Rashidun Caliphate',
  routeKind: 'site',
  summary: 'In 655 the Arab fleet defeated the Byzantine fleet off Phoenix, near modern Finike.',
  waypoints: [{ name: 'Finike', lat: 36.3046148, lng: 30.1445334 }],
  sources: battleOfTheMasts655.sources,
};

const roundSeventyTwo: EraEpisode = {
  id: 'masts-655',
  title: 'The Battle of the Masts',
  monthLabel: 'Year 655',
  events: [battleOfTheMasts655],
  lines: [battleOfTheMasts655Place],
  figures: [],
  links: [{ lineId: 'battle_of_the_masts_655_place', eventId: 'battle_of_the_masts_655', at: 0 }],
};

const verden782Place: EraLine = {
  id: 'verden_782_place',
  name: 'Verden',
  from: '0782',
  to: '0782',
  domain: 'land',
  mover: 'Franks',
  routeKind: 'site',
  summary: 'In 782 Charlemagne ordered the death of 4,500 Saxons at Verden.',
  waypoints: [{ name: 'Verden', lat: 52.9405218, lng: 9.2359776 }],
  sources: massacreOfVerden782.sources,
};

const roundSeventyThree: EraEpisode = {
  id: 'verden-782',
  title: 'The killing at Verden',
  monthLabel: 'Year 782',
  events: [massacreOfVerden782],
  lines: [verden782Place],
  figures: [charlemagne, widukind],
  links: [{ lineId: 'verden_782_place', eventId: 'massacre_of_verden_782', at: 0 }],
};

const dorostolon971Place: EraLine = {
  id: 'dorostolon_971_place',
  name: 'Silistra',
  from: '0971',
  to: '0971',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 971 John Tzimiskes besieged Svyatoslav at Silistra and took the city.',
  waypoints: [{ name: 'Silistra', lat: 44.1183080, lng: 27.2600031 }],
  sources: siegeOfDorostolon971.sources,
};

const roundSeventyFour: EraEpisode = {
  id: 'dorostolon-971',
  title: 'The siege of Silistra',
  monthLabel: 'Year 971',
  events: [siegeOfDorostolon971],
  lines: [dorostolon971Place],
  figures: [johnITzimiskes, sviatoslavI],
  links: [{ lineId: 'dorostolon_971_place', eventId: 'siege_of_dorostolon_971', at: 0 }],
};

const sackOfThessaloniki904Place: EraLine = {
  id: 'thessaloniki_904_place',
  name: 'Thessaloniki',
  from: '0904',
  to: '0904',
  domain: 'sea',
  mover: 'Leo of Tripoli',
  routeKind: 'site',
  summary: 'In 904 Leo of Tripoli’s fleet sacked Thessaloniki and took 22,000 captives.',
  waypoints: [{ name: 'Thessaloniki', lat: 40.64, lng: 22.94 }],
  sources: sackOfThessaloniki904.sources,
};

const roundSeventyFive: EraEpisode = {
  id: 'thessaloniki-904',
  title: 'The sack of Thessaloniki',
  monthLabel: 'Year 904',
  events: [sackOfThessaloniki904],
  lines: [sackOfThessaloniki904Place],
  figures: [leoOfTripoli],
  links: [{ lineId: 'thessaloniki_904_place', eventId: 'sack_of_thessaloniki_904', at: 0 }],
};

const saucourt881Place: EraLine = {
  id: 'saucourt_881_place',
  name: 'Nibas',
  from: '0881-08',
  to: '0881-08',
  domain: 'land',
  routeKind: 'site',
  mover: 'West Francia',
  summary: 'Louis III defeated the Vikings at Saucourt in August 881; the point marks Nibas, the commune named by the Annales de Normandie.',
  waypoints: [{ name: 'Nibas', lat: 50.0992257, lng: 1.5881335 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Saucourt-en-Vimeu', publisher: 'Wikipedia' },
    {
      url: 'https://www.persee.fr/doc/annor_0003-4134_2003_num_53_4_1453',
      publisher: 'Annales de Normandie',
    },
  ],
};

const roundSeventySix: EraEpisode = {
  id: 'saucourt-881',
  title: 'Louis III at Saucourt',
  monthLabel: 'August 881',
  events: [battleOfSaucourt881],
  lines: [saucourt881Place],
  figures: [louisIii],
  links: [{ lineId: 'saucourt_881_place', eventId: 'battle_of_saucourt_881', at: 0 }],
};

const baghdad762Place: EraLine = {
  id: 'baghdad_762_place',
  name: 'Baghdad',
  from: '0762',
  to: '0762',
  domain: 'land',
  mover: 'Abbasid Caliphate',
  routeKind: 'site',
  summary: 'In 762 the Abbasid caliph al-Mansur founded Baghdad as his capital.',
  waypoints: [{ name: 'Baghdad', lat: 33.3061701, lng: 44.3872213 }],
  sources: baghdad762.sources,
};

const roundSeventySeven: EraEpisode = {
  id: 'baghdad-762',
  title: 'The founding of Baghdad',
  monthLabel: 'Year 762',
  events: [baghdad762],
  lines: [baghdad762Place],
  figures: [alMansur],
  links: [{ lineId: 'baghdad_762_place', eventId: 'baghdad_762', at: 0 }],
};

const antioch969Place: EraLine = {
  id: 'antioch_969_place',
  name: 'Antioch',
  from: '0969',
  to: '0969',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 969 Byzantine forces took Antioch back from Arab rule.',
  waypoints: [{ name: 'Antioch', lat: 36.2036546, lng: 36.1637648 }],
  sources: antioch969.sources,
};

const roundSeventyEight: EraEpisode = {
  id: 'antioch-969',
  title: 'The recovery of Antioch',
  monthLabel: 'Year 969',
  events: [antioch969],
  lines: [antioch969Place],
  figures: [],
  links: [{ lineId: 'antioch_969_place', eventId: 'antioch_969', at: 0 }],
};

const seville913Place: EraLine = {
  id: 'seville_913_place',
  name: 'Seville',
  from: '0913',
  to: '0913',
  domain: 'land',
  mover: 'Córdoba',
  routeKind: 'site',
  summary: 'In 913 Abd al-Rahman III received the capitulation of Seville.',
  waypoints: [{ name: 'Seville', lat: 37.3886303, lng: -5.9953403 }],
  sources: seville913.sources,
};

const roundSeventyNine: EraEpisode = {
  id: 'seville-913',
  title: 'The taking of Seville',
  monthLabel: 'Year 913',
  events: [seville913],
  lines: [seville913Place],
  figures: [abdAlRahmanIii],
  links: [{ lineId: 'seville_913_place', eventId: 'seville_913', at: 0 }],
};

const justinianConstantinople705Place: EraLine = {
  id: 'justinian_constantinople_705_place',
  name: 'Constantinople',
  from: '0705',
  to: '0705',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 705 Justinian II seized Constantinople with the help of a Bulgarian army.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: justinianConstantinople705.sources,
};

const roundEighty: EraEpisode = {
  id: 'justinian-constantinople-705',
  title: 'Justinian returns to Constantinople',
  monthLabel: 'Year 705',
  events: [justinianConstantinople705],
  lines: [justinianConstantinople705Place],
  figures: [justinianIi],
  links: [{ lineId: 'justinian_constantinople_705_place', eventId: 'justinian_constantinople_705', at: 0 }],
};


const theodoreCanterbury669Place: EraLine = {
  id: 'theodore_canterbury_669_place',
  name: 'Canterbury',
  from: '0669',
  to: '0669',
  domain: 'land',
  mover: 'Rome',
  routeKind: 'site',
  summary: 'In 669 Pope Vitalian made Theodore of Tarsus archbishop of Canterbury.',
  waypoints: [{ name: 'Canterbury', lat: 51.2800275, lng: 1.0802533 }],
  sources: theodoreCanterbury669.sources,
};

const roundEightyOne: EraEpisode = {
  id: 'theodore-canterbury-669',
  title: 'Theodore at Canterbury',
  monthLabel: 'Year 669',
  events: [theodoreCanterbury669],
  lines: [theodoreCanterbury669Place],
  figures: [theodoreOfTarsus],
  links: [{ lineId: 'theodore_canterbury_669_place', eventId: 'theodore_canterbury_669', at: 0 }],
};

const pepinKing751Place: EraLine = {
  id: 'pepin_king_751_place',
  name: 'Soissons',
  from: '0751',
  to: '0751',
  domain: 'land',
  mover: 'Franks',
  routeKind: 'site',
  summary: 'In 751 Pepin the Short was anointed king of the Franks at Soissons.',
  waypoints: [{ name: 'Soissons', lat: 49.3837621, lng: 3.3276130 }],
  sources: pepinKing751.sources,
};

const roundEightyTwo: EraEpisode = {
  id: 'pepin-king-751',
  title: 'Pepin becomes king of the Franks',
  monthLabel: 'Year 751',
  events: [pepinKing751],
  lines: [pepinKing751Place],
  figures: [pepinTheShort],
  links: [{ lineId: 'pepin_king_751_place', eventId: 'pepin_king_751', at: 0 }],
};

const sicilyConquest902Place: EraLine = {
  id: 'sicily_conquest_902_place',
  name: 'Sicily',
  from: '0902',
  to: '0902',
  domain: 'land',
  routeKind: 'site',
  mover: 'Muslims',
  summary: 'Muslim forces completed the conquest of Sicily in 902; the point marks the island rather than a single town.',
  waypoints: [{ name: 'Sicily', lat: 37.4742763, lng: 14.1385298 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Muslim_conquest_of_Sicily', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roundEightyThree: EraEpisode = {
  id: 'sicily-902',
  title: 'The conquest of Sicily',
  monthLabel: 'Year 902',
  events: [sicilyConquest902],
  lines: [sicilyConquest902Place],
  figures: [],
  links: [{ lineId: 'sicily_conquest_902_place', eventId: 'sicily_conquest_902', at: 0 }],
};

const domeOfTheRock691Place: EraLine = {
  id: 'dome_of_the_rock_691_place',
  name: 'Jerusalem',
  from: '0691',
  to: '0691',
  domain: 'land',
  mover: 'Jerusalem',
  routeKind: 'site',
  summary: 'In 691 the Dome of the Rock was completed in Jerusalem for Abd al-Malik.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: domeOfTheRock691.sources,
};

const roundEightyFour: EraEpisode = {
  id: 'dome-691',
  title: 'The Dome of the Rock',
  monthLabel: 'Year 691',
  events: [domeOfTheRock691],
  lines: [domeOfTheRock691Place],
  figures: [abdAlMalik],
  links: [{ lineId: 'dome_of_the_rock_691_place', eventId: 'dome_of_the_rock_691', at: 0 }],
};

const lateran649Place: EraLine = {
  id: 'lateran_649_place',
  name: 'Rome',
  from: '0649',
  to: '0649',
  domain: 'land',
  mover: 'Rome',
  routeKind: 'site',
  summary: 'In 649 Pope Martin I condemned Monothelitism at the Lateran synod in Rome.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: lateran649.sources,
};

const roundEightyFive: EraEpisode = {
  id: 'lateran-649',
  title: 'The Lateran synod',
  monthLabel: 'Year 649',
  events: [lateran649],
  lines: [lateran649Place],
  figures: [martinI],
  links: [{ lineId: 'lateran_649_place', eventId: 'lateran_649', at: 0 }],
};

const olgaConstantinople957Place: EraLine = {
  id: 'olga_constantinople_957_place',
  name: 'Constantinople',
  from: '0957',
  to: '0957',
  domain: 'land',
  mover: 'Kiev',
  routeKind: 'site',
  summary: 'In 957 Olga of Kiev was baptised in Constantinople.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: olgaConstantinople957.sources,
};

const roundEightySix: EraEpisode = {
  id: 'olga-constantinople-957',
  title: 'Olga is baptised in Constantinople',
  monthLabel: 'Year 957',
  events: [olgaConstantinople957],
  lines: [olgaConstantinople957Place],
  figures: [olgaOfKiev],
  links: [{ lineId: 'olga_constantinople_957_place', eventId: 'olga_constantinople_957', at: 0 }],
};


const quinisext692Place: EraLine = {
  id: 'quinisext_692_place',
  name: 'Constantinople',
  from: '0692',
  to: '0692',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 692 Justinian II held the Quinisext Council at Constantinople.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: quinisext692.sources,
};

const roundEightySeven: EraEpisode = {
  id: 'quinisext-692',
  title: 'The Quinisext Council',
  monthLabel: 'Year 692',
  events: [quinisext692],
  lines: [quinisext692Place],
  figures: [justinianIi],
  links: [{ lineId: 'quinisext_692_place', eventId: 'quinisext_692', at: 0 }],
};

const ottoItaly982Place: EraLine = {
  id: 'otto_italy_982_place',
  name: 'Capo Colonna',
  from: '0982',
  to: '0982',
  domain: 'land',
  mover: 'Fatimid-Sicilian',
  routeKind: 'site',
  summary: 'In July 982 Otto II’s army was defeated at Capo Colonna near Crotone.',
  waypoints: [{ name: 'Capo Colonna', lat: 39.0295652, lng: 17.2052527 }],
  sources: ottoItaly982.sources,
};

const roundEightyEight: EraEpisode = {
  id: 'otto-italy-982',
  title: 'Otto II is defeated in Italy',
  monthLabel: 'Year 982',
  events: [ottoItaly982],
  lines: [ottoItaly982Place],
  figures: [ottoIi],
  links: [{ lineId: 'otto_italy_982_place', eventId: 'otto_italy_982', at: 0 }],
};

const erikGreenland982Place: EraLine = {
  id: 'erik_greenland_982_place',
  name: 'Qassiarsuk',
  from: '0982',
  to: '0982',
  domain: 'land',
  mover: 'Norse settlers',
  routeKind: 'site',
  summary: 'In 982 Erik the Red began his Greenland expedition, and Brattahlíð later stood at Qassiarsuk.',
  waypoints: [{ name: 'Qassiarsuk', lat: 61.1549259, lng: -45.5168084 }],
  sources: erikGreenland982.sources,
};

const roundEightyNine: EraEpisode = {
  id: 'erik-greenland-982',
  title: 'Erik the Red settles Greenland',
  monthLabel: 'Year 982',
  events: [erikGreenland982],
  lines: [erikGreenland982Place],
  figures: [erikTheRed],
  links: [{ lineId: 'erik_greenland_982_place', eventId: 'erik_greenland_982', at: 0 }],
};

const baekgang663Place: EraLine = {
  id: 'baekgang_663_place',
  name: 'Geum River',
  from: '0663',
  to: '0663',
  domain: 'sea',
  mover: 'Tang China',
  routeKind: 'site',
  summary: 'In 663 Tang China defeated Yamato Japan on the Geum River in Korea.',
  waypoints: [{ name: 'Geum River', lat: 36.1171852, lng: 127.5645240 }],
  sources: battleOfBaekgang663.sources,
};

const roundNinety: EraEpisode = {
  id: 'baekgang-663',
  title: 'Tang China on the Geum',
  monthLabel: 'Year 663',
  events: [battleOfBaekgang663],
  lines: [baekgang663Place],
  figures: [],
  links: [{ lineId: 'baekgang_663_place', eventId: 'battle_of_baekgang_663', at: 0 }],
};

const vladimirCherson988Place: EraLine = {
  id: 'vladimir_cherson_988_place',
  name: 'Chersonesus',
  from: '0988',
  to: '0988',
  domain: 'land',
  mover: 'Kievan Rus',
  routeKind: 'site',
  summary: 'In 988 Vladimir was baptised at Cherson.',
  waypoints: [{ name: 'Chersonesus', lat: 44.6108465, lng: 33.4903691 }],
  sources: vladimirCherson988.sources,
};

const roundNinetyOne: EraEpisode = {
  id: 'vladimir-cherson-988',
  title: 'Vladimir is baptised at Cherson',
  monthLabel: 'Year 988',
  events: [vladimirCherson988],
  lines: [vladimirCherson988Place],
  figures: [vladimirI],
  links: [{ lineId: 'vladimir_cherson_988_place', eventId: 'vladimir_cherson_988', at: 0 }],
};

const donationPepin756Place: EraLine = {
  id: 'donation_pepin_756_place',
  name: 'Ravenna',
  from: '0756',
  to: '0756',
  domain: 'land',
  routeKind: 'site',
  mover: 'Franks',
  summary: 'Pepin the Short gave the pope control of Ravenna in 756; the point marks that city.',
  waypoints: [{ name: 'Ravenna', lat: 44.4161414, lng: 12.2017617 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Donation_of_Pepin', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roundNinetyTwo: EraEpisode = {
  id: 'donation-pepin-756',
  title: 'Pepin endows the pope',
  monthLabel: 'Year 756',
  events: [donationOfPepin756],
  lines: [donationPepin756Place],
  figures: [pepinTheShort],
  links: [{ lineId: 'donation_pepin_756_place', eventId: 'donation_of_pepin_756', at: 0 }],
};

const ganjinNara753Place: EraLine = {
  id: 'ganjin_nara_753_place',
  name: 'Nara',
  from: '0753',
  to: '0753',
  domain: 'land',
  mover: 'Tang China',
  routeKind: 'site',
  summary: 'In 753 the Chinese monk Ganjin reached Nara and established the Ritsu sect of Buddhism at the Japanese court.',
  waypoints: [{ name: 'Nara', lat: 34.6845445, lng: 135.8048359 }],
  sources: ganjinNara753.sources,
};

const roundNinetyThree: EraEpisode = {
  id: 'ganjin-nara-753',
  title: 'Ganjin reaches Nara',
  monthLabel: 'Year 753',
  events: [ganjinNara753],
  lines: [ganjinNara753Place],
  figures: [ganjin],
  links: [{ lineId: 'ganjin_nara_753_place', eventId: 'ganjin_nara_753', at: 0 }],
};

const councilConstantinople869Place: EraLine = {
  id: 'council_constantinople_869_place',
  name: 'Constantinople',
  from: '0869',
  to: '0870',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'From 869 to 870 a council at Constantinople sat against the patriarch Photius.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: councilConstantinople869.sources,
};

const roundNinetyFour: EraEpisode = {
  id: 'council-constantinople-869',
  title: 'A council sits against Photius',
  monthLabel: 'Years 869–870',
  events: [councilConstantinople869],
  lines: [councilConstantinople869Place],
  figures: [photius],
  links: [{ lineId: 'council_constantinople_869_place', eventId: 'council_constantinople_869', at: 0 }],
};

const asparukhTreaty681Place: EraLine = {
  id: 'asparukh_treaty_681_place',
  name: 'Pliska',
  from: '0681',
  to: '0681',
  domain: 'land',
  mover: 'Bulgars',
  routeKind: 'site',
  summary: 'In 681 Byzantium recognised Asparukh’s Bulgarian state; Pliska was its first capital.',
  waypoints: [{ name: 'Pliska', lat: 43.3620649, lng: 27.1248256 }],
  sources: asparukhTreaty681.sources,
};

const roundNinetyFive: EraEpisode = {
  id: 'asparukh-681',
  title: 'The empire recognises Asparukh',
  monthLabel: 'Year 681',
  events: [asparukhTreaty681],
  lines: [asparukhTreaty681Place],
  figures: [asparukh],
  links: [{ lineId: 'asparukh_treaty_681_place', eventId: 'asparukh_treaty_681', at: 0 }],
};

const martinConstantinople653Place: EraLine = {
  id: 'martin_constantinople_653_place',
  name: 'Constantinople',
  from: '0653',
  to: '0653',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 653 Pope Martin I was arrested and carried off to Constantinople.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: martinConstantinople653.sources,
};

const roundNinetySix: EraEpisode = {
  id: 'martin-constantinople-653',
  title: 'Martin is taken to Constantinople',
  monthLabel: 'Year 653',
  events: [martinConstantinople653],
  lines: [martinConstantinople653Place],
  figures: [martinI],
  links: [{ lineId: 'martin_constantinople_653_place', eventId: 'martin_constantinople_653', at: 0 }],
};

const leoIconoclasm815Place: EraLine = {
  id: 'leo_iconoclasm_815_place',
  name: 'Constantinople',
  from: '0815',
  to: '0815',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 815 Leo V’s iconoclast synod met in the Hagia Sophia at Constantinople.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: leoIconoclasm815.sources,
};

const roundNinetySeven: EraEpisode = {
  id: 'leo-iconoclasm-815',
  title: 'Leo V revives Iconoclasm',
  monthLabel: 'Year 815',
  events: [leoIconoclasm815],
  lines: [leoIconoclasm815Place],
  figures: [leoV],
  links: [{ lineId: 'leo_iconoclasm_815_place', eventId: 'leo_iconoclasm_815', at: 0 }],
};

const photiusPatriarch858Place: EraLine = {
  id: 'photius_patriarch_858_place',
  name: 'Constantinople',
  from: '0858',
  to: '0858',
  domain: 'land',
  mover: 'Byzantine Empire',
  routeKind: 'site',
  summary: 'In 858 Photius was named patriarch of Constantinople.',
  waypoints: [{ name: 'Constantinople', lat: 41.0063810, lng: 28.9758715 }],
  sources: photiusPatriarch858.sources,
};

const roundNinetyEight: EraEpisode = {
  id: 'photius-patriarch-858',
  title: 'Photius becomes patriarch',
  monthLabel: 'Year 858',
  events: [photiusPatriarch858],
  lines: [photiusPatriarch858Place],
  figures: [photius],
  links: [{ lineId: 'photius_patriarch_858_place', eventId: 'photius_patriarch_858', at: 0 }],
};

const orsoVeniceDogePlace: EraLine = {
  id: 'orso_venice_doge_place',
  name: 'Venice',
  from: '0727',
  to: '0727',
  domain: 'land',
  mover: 'Venice',
  routeKind: 'site',
  summary: 'Orso Ipato was elected doge of Venice.',
  waypoints: [{ name: 'Venice', lat: 45.4371908, lng: 12.3345898 }],
  sources: orsoVeniceDoge.sources,
};

const roundNinetyNine: EraEpisode = {
  id: 'orso-venice-doge',
  title: 'Orso Ipato is elected doge',
  monthLabel: 'Year 727',
  events: [orsoVeniceDoge],
  lines: [orsoVeniceDogePlace],
  figures: [orsoIpato],
  links: [{ lineId: 'orso_venice_doge_place', eventId: 'orso_venice_doge', at: 0 }],
};

const bedeJarrow703Place: EraLine = {
  id: 'bede_jarrow_703_place',
  name: 'Jarrow',
  from: '0703',
  to: '0703',
  domain: 'land',
  mover: 'Northumbria',
  routeKind: 'site',
  summary: 'In 703 Bede wrote a book on time at the monastery of Jarrow.',
  waypoints: [{ name: 'Jarrow', lat: 54.9812514, lng: -1.4908447 }],
  sources: bedeJarrow703.sources,
};

const roundOneHundred: EraEpisode = {
  id: 'bede-jarrow-703',
  title: 'Bede writes on time at Jarrow',
  monthLabel: 'Year 703',
  events: [bedeJarrow703],
  lines: [bedeJarrow703Place],
  figures: [bede],
  links: [{ lineId: 'bede_jarrow_703_place', eventId: 'bede_jarrow_703', at: 0 }],
};

const ambleve716Place: EraLine = {
  id: 'ambleve_716_place',
  name: 'Amblève',
  from: '0716',
  to: '0716',
  domain: 'land',
  routeKind: 'site',
  mover: 'Franks',
  summary: 'Charles Martel defeated Chilperic II at the Amblève river in 716; the point marks the river rather than a village.',
  waypoints: [{ name: 'Amblève', lat: 50.3833079, lng: 5.9041361 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ambl%C3%A8ve', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roundOneHundredOne: EraEpisode = {
  id: 'ambleve-716',
  title: 'Charles Martel at Amblève',
  monthLabel: 'Year 716',
  events: [battleOfAmbleve716],
  lines: [ambleve716Place],
  figures: [chilpericIi],
  links: [{ lineId: 'ambleve_716_place', eventId: 'battle_of_ambleve_716', at: 0 }],
};

const seville619Place: EraLine = {
  id: 'seville_619_place',
  name: 'Seville',
  from: '0619',
  to: '0619',
  domain: 'land',
  mover: 'Spain',
  routeKind: 'site',
  summary: 'In 619 Isidore of Seville presided at the second council in that city.',
  waypoints: [{ name: 'Seville', lat: 37.3886303, lng: -5.9953403 }],
  sources: secondCouncilSeville619.sources,
};

const roundOneHundredTwo: EraEpisode = {
  id: 'seville-619',
  title: 'The second council of Seville',
  monthLabel: 'Year 619',
  events: [secondCouncilSeville619],
  lines: [seville619Place],
  figures: [isidoreOfSeville],
  links: [{ lineId: 'seville_619_place', eventId: 'second_council_seville_619', at: 0 }],
};

const councilOfCharroux989Place: EraLine = {
  id: 'council_of_charroux_989_place',
  name: 'Charroux',
  from: '0989',
  to: '0989',
  domain: 'land',
  mover: 'France',
  routeKind: 'site',
  summary: 'In 989 the Council of Charroux proclaimed the Peace of God at Charroux in Vienne.',
  waypoints: [{ name: 'Charroux', lat: 46.1435684, lng: 0.4047570 }],
  sources: councilOfCharroux989.sources,
};

const roundOneHundredThree: EraEpisode = {
  id: 'charroux-989',
  title: 'The Peace of God at Charroux',
  monthLabel: 'Year 989',
  events: [councilOfCharroux989],
  lines: [councilOfCharroux989Place],
  figures: [],
  links: [{ lineId: 'council_of_charroux_989_place', eventId: 'council_of_charroux_989', at: 0 }],
};

const althing930Place: EraLine = {
  id: 'althing_930_place',
  name: 'Þingvellir',
  from: '0930',
  to: '0930',
  domain: 'land',
  mover: 'Iceland',
  routeKind: 'site',
  summary: 'In 930 the original Althing was founded at Þingvellir in Iceland.',
  waypoints: [{ name: 'Þingvellir', lat: 64.2590998, lng: -21.1212537 }],
  sources: althing930.sources,
};

const roundOneHundredFour: EraEpisode = {
  id: 'althing-930',
  title: 'The Althing is established',
  monthLabel: 'Year 930',
  events: [althing930],
  lines: [althing930Place],
  figures: [],
  links: [{ lineId: 'althing_930_place', eventId: 'althing_930', at: 0 }],
};

const changan635Place: EraLine = {
  id: 'changan_635_place',
  name: 'Chang’an',
  from: '0635',
  to: '0635',
  domain: 'land',
  mover: 'Tang dynasty',
  routeKind: 'site',
  summary: 'In 635 a Christian missionary was received at Chang’an and allowed to preach.',
  waypoints: [{ name: 'Xi’an', lat: 34.2610040, lng: 108.9423363 }],
  sources: nestorianChangan635.sources,
};

const roundOneHundredFive: EraEpisode = {
  id: 'nestorian-changan-635',
  title: 'A missionary is received at Chang’an',
  monthLabel: 'Year 635',
  events: [nestorianChangan635],
  lines: [changan635Place],
  figures: [],
  links: [{ lineId: 'changan_635_place', eventId: 'nestorian_changan_635', at: 0 }],
};

const edictRothari643Place: EraLine = {
  id: 'edict_rothari_643_place',
  name: 'Pavia',
  from: '0643',
  to: '0643',
  domain: 'land',
  mover: 'Lombards',
  routeKind: 'site',
  summary: 'In 643 Rothari’s Lombard law code was accepted at Pavia by an assembly of the army.',
  waypoints: [{ name: 'Pavia', lat: 45.1860043, lng: 9.1546375 }],
  sources: edictRothari643.sources,
};

const roundOneHundredSix: EraEpisode = {
  id: 'rothari-643',
  title: 'Rothari codifies the Lombard laws',
  monthLabel: 'Year 643',
  events: [edictRothari643],
  lines: [edictRothari643Place],
  figures: [rothari],
  links: [{ lineId: 'edict_rothari_643_place', eventId: 'edict_rothari_643', at: 0 }],
};

const paulinusNorthumbria627Place: EraLine = {
  id: 'paulinus_northumbria_627_place',
  name: 'York',
  from: '0627',
  to: '0627',
  domain: 'land',
  mover: 'Northumbria',
  routeKind: 'site',
  summary: 'In 627 Paulinus baptised King Edwin at York in Northumbria.',
  waypoints: [{ name: 'York', lat: 53.9590555, lng: -1.0815361 }],
  sources: paulinusNorthumbria627.sources,
};

const roundOneHundredSeven: EraEpisode = {
  id: 'paulinus-northumbria-627',
  title: 'Paulinus converts Edwin',
  monthLabel: 'Year 627',
  events: [paulinusNorthumbria627],
  lines: [paulinusNorthumbria627Place],
  figures: [paulinus, edwinOfNorthumbria],
  links: [{ lineId: 'paulinus_northumbria_627_place', eventId: 'paulinus_northumbria_627', at: 0 }],
};

export const EARLY_MEDIEVAL = {
  episodes: [episode, wider, roundTwo, roundThree, roundFour, roundFive, roundSix, roundSeven, roundEight, roundNine, roundTen, roundEleven, roundTwelve, roundThirteen, roundFourteen, roundFifteen, roundSixteen, roundSeventeen, roundEighteen, roundNineteen, roundTwenty, roundTwentyOne, roundTwentyTwo, roundTwentyThree, roundTwentyFour, roundTwentyFive, roundTwentySix, roundTwentySeven, roundTwentyEight, roundTwentyNine, roundThirty, roundThirtyOne, roundThirtyTwo, roundThirtyThree, roundThirtyFour, roundThirtyFive, roundThirtySix, roundThirtySeven, roundThirtyEight, roundThirtyNine, roundForty, roundFortyOne, roundFortyTwo, roundFortyThree, roundFortyFour, roundFortyFive, roundFortySix, roundFortySeven, roundFortyEight, roundFortyNine, roundFifty, roundFiftyOne, roundFiftyTwo, roundFiftyThree, roundFiftyFour, roundFiftyFive, roundFiftySix, roundFiftySeven, roundFiftyEight, roundFiftyNine, roundSixty, roundSixtyOne, roundSixtyTwo, roundSixtyThree, roundSixtyFour, roundSixtyFive, roundSixtySix, roundSixtySeven, roundSixtyEight, roundSixtyNine, roundSeventy, roundSeventyOne, roundSeventyTwo, roundSeventyThree, roundSeventyFour, roundSeventyFive, roundSeventySix, roundSeventySeven, roundSeventyEight, roundSeventyNine, roundEighty, roundEightyOne, roundEightyTwo, roundEightyThree, roundEightyFour, roundEightyFive, roundEightySix, roundEightySeven, roundEightyEight, roundEightyNine, roundNinety, roundNinetyOne, roundNinetyTwo, roundNinetyThree, roundNinetyFour, roundNinetyFive, roundNinetySix, roundNinetySeven, roundNinetyEight, roundNinetyNine, roundOneHundred, roundOneHundredOne, roundOneHundredTwo, roundOneHundredThree, roundOneHundredFour, roundOneHundredFive, roundOneHundredSix, roundOneHundredSeven] as EraEpisode[],
};
