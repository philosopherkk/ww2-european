import {
  acre1191,
  ainJalut1260,
  alKamil,
  alfonsoIAragon,
  alfonsoVi,
  alfonsoViii,
  alnwick1174,
  alpArslan,
  antioch1098,
  arsuf1191,
  askalon1099,
  baldwinIv,
  baybars,
  benevento1266,
  charlesOfAnjou,
  conradIii,
  conradin,
  clermont1095,
  constantinople1204,
  damascus1148,
  damietta1221,
  davidIScotland,
  edessa1144,
  enricoDandolo,
  evesham1265,
  frederickBarbarossa,
  frederickIi,
  godfreyOfBouillon,
  guyOfLusignan,
  hattin1187,
  henryIEngland,
  henryIi,
  henryIii,
  hulagu,
  jerusalem1099,
  jerusalem1229,
  jerusalem1244,
  kitbuqa,
  kublaiKhan,
  lasNavas1212,
  lincoln1141,
  lincoln1217,
  louisVii,
  legnano1176,
  lewes1264,
  manfredOfSicily,
  matildaEngland,
  manzikert1071,
  montgisard1177,
  muret1213,
  ottoIv,
  palermo1072,
  philipIiAugustus,
  princeEdward,
  peterIiAragon,
  qutuz,
  richardI,
  robertCurthose,
  romanusIv,
  saladin,
  sandwich1217,
  simonDeMontfort,
  simonDeMontfortElder,
  stephenOfEngland,
  standard1138,
  tagliacozzo1268,
  thurstanOfYork,
  tinchebray1106,
  toledo1085,
  urbanIi,
  williamTheLion,
  yamen1279,
  sagrajas1086,
  yusufIbnTashfin,
  zaragoza1118,
  zengi,
  kiev1240,
  batuKhan,
  baghdad1258,
  antoku,
  bremule1119,
  danNoUra1185,
  kirina1235,
  louisVi,
  sumanguru,
  sundiata,
  yoritomo,
  acre1104,
  alexanderNevsky,
  baldwinI,
  constantinople1261,
  michaelViii,
  peipus1242,
  milan1162,
  kalka1223,
  tunisia1270,
  louisIx,
  worms1096,
  cairo1171,
  damietta1250,
  brianBoru,
  clontarf1014,
  civitate1053,
  dandanaqan1040,
  leoIx,
  masud,
  kleidion1014,
  samuelOfBulgaria,
  cannae1018,
  melus,
  rome1084,
  henryIvEmperor,
  gregoryVii,
  messina1061,
  rogerI,
  lyrskov1043,
  magnusTheGood,
  assandun1016,
  cnut,
  edmundIronside,
  harran1104,
  acre1291,
  dunbar1296,
  johnBalliol,
  qalawun,
  stirlingBridge1297,
  tripoli1289,
  williamWallace,
  zara1202,
  bari1071,
  falkirk1298,
  robertGuiscard,
  rodrigoDiaz,
  valencia1094,
  ani1064,
  muizzAlDin,
  rugen1169,
  skyHill1079,
  tarain1191,
  valdemarI,
  olafIi1030,
  olafIi,
  macbeth1040,
  macbethKing,
  duncanI,
  rajput1192,
  afonsoIPortugal,
  lisbon1147,
  ourique1139,
  santarem1147,
  antioch1268,
  gaza1244,
  iconium1190,
  sicilianVespers1282,
  naplesGulf1284,
  campaldino1289,
  tyre1124,
  ferdinandIii,
  cordoba1236,
  seville1248,
  salerno1076,
  sidon1110,
  sigurd,
  meloria1284,
  ascalon1153,
  baldwinIii,
  durnkrut1278,
  montaperti1260,
  ottokarIi,
  rudolphI,
  balat1119,
  ilghazi,
  jaffa1192,
  rogerOfAntioch,
  ucles1108,
} from '@/lib/eras/fill-high-medieval';
import { HIGH_MEDIEVAL_FIGURES } from '@/lib/eras/people';
import { bouvines1214, johnOfEngland } from '@/lib/eras/sourced-batch-2';
import type { EraEpisode, EraEvent, EraLine, EraLink } from '@/lib/eras/types';

const stamford: EraEvent = {
  id: 'stamford_bridge_1066',
  date: '1066-09-25',
  precision: 'day',
  title: 'Battle of Stamford Bridge',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Norway'],
  figures: ['harold_hardrada', 'tostig'],
  levels: {
    primary: {
      cause: "Harold Hardrada sailed from Norway to claim the English crown, and the king’s brother Tostig joined that Viking host.",
      what: "On 25 September 1066 King Harold met that host at Stamford Bridge in northern England and crushed the bid.",
      consequence: "Hardrada’s grab for the throne ended in the north, and the Viking landing failed with it.",
    },
    secondary: {
      cause: "Renegade Tostig brought Flemings, Scots and local recruits to a Norwegian fleet of longships. Hardrada meant to seize the kingship. During the rapid approach from London, messengers went ahead so Yorkshire magnates would gather men against the incursion.",
      what: "Housecarls formed the kernel of the royal array, while the fyrd levied by district supplied its main body. Soon after Hardrada reached the rendezvous he was caught on the far bank of the River Derwent. Troops assembled on the approach closed before those crews could finish forming.",
      consequence: "The longship invasion lost its chance at the kingship beside the Derwent. No Norwegian ruler remained in the field to press that challenge, and the descent on Yorkshire ceased to threaten the realm.",
    },
    university: {
      cause: "Legitimacy, not plunder, set the Monday clash of 1066 in motion. A crowned Norwegian, paired with an estranged Godwinson sibling, was trying to unseat the man already accepted in the realm. Charles Jones’s work on Fulford treats the shipping that carried the invaders as a major transport effort, while the Anglo-Saxon Chronicle’s remark on how little tonnage was needed to take the remnant home implies ruin. Those two scales refuse to match, yet both mark a gamble large enough to drag household troops and shire levies the length of the kingdom. Delay would have left the region around York in foreign hands, so the political clock, rather than a plan matured over months, dictated the march.",
      what: "Contact came as a meeting engagement, not as a duel fixed by heralds. The invaders had scarcely reached their assembly point when the royal column showed itself. Later rolls place Harald Hardrada, Tostig Godwinson and Eystein Orre among the slain, and they set Morcar of Northumbria and Edwin of Mercia beside the Godwinson ruler. A trailing contingent entered only after the first shock. Once the leaders were down, that reserve had little chance to reverse the day. The ground lesson is tempo: a forced march turned at once into close combat, with almost no pause in which ranks could be dressed.",
      consequence: "With the Norwegian leadership dead, a rival kingship collapsed into a wreck. Chronicle memory, set beside Jones, pictures a remnant small enough to need only a sliver of the original shipping. That picture may swell the killing, and later counts of dead or missing still swing widely, so no single butcher’s bill should be treated as secure. The strategic result is clearer than the arithmetic. The ruler had spent his freshest strength removing one crowned challenger. The Norman Conquest sequence places Hastings immediately afterwards, which shows what this success actually bought: a brief reprieve, not a quiet reign. The ground ended the seaborne pursuit. It did not end the year.",
    },
  },
  sources: [
    {
      url: "https://www.britishbattles.com/norman-conquest/battle-of-stamford-bridge/",
      publisher: "British Battles",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Stamford_Bridge",
      publisher: "Wikipedia",
    },
  ],
  note: "British Battles dates the fight to 25 September 1066, eight miles east of York, and gives Harold about 2,000 housecarls, a fyrd of about 8,000 and Hardrada 200 longships, with the royal array surprising the invaders on the Derwent after a rapid journey from London. The battle notice agrees the day and the leaders, marks Harald Hardrada, Tostig and Eystein Orre as killed, and cites Charles Jones for 300 ships and about 10,000 men against a Chronicle remnant of 24 ships, with English strength 10,500 to 15,000, Norwegian strength 9,000 to 11,000 and Norwegian losses 6,000 to 8,000.",
  story: {
    cause: "A tall sea-raider wanted the island throne. His brother sailed beside him.",
    what: "Beside a wooden river crossing, the island ruler smashed the raiders.",
    consequence: "The sea-raid stopped. Almost every longship stayed behind, empty of fighters.",
  },
};

const hastings: EraEvent = {
  id: 'hastings_1066',
  date: '1066-10-14',
  precision: 'day',
  title: 'Battle of Hastings',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Normandy', 'England'],
  figures: ['william_of_normandy', 'harold_of_england'],
  levels: {
    primary: {
      cause: 'William, Duke of Normandy, invaded England and brought a Norman army against King Harold, who held the English crown.',
      what: 'On 14 October 1066 the armies fought at Hastings, and Harold’s Saxon force was defeated by the Norman army.',
      consequence: 'Harold was killed in the defeat. William’s army held the field, and he ordered an abbey on the ground now called Battle in Sussex.',
    },
    secondary: {
      cause: 'After the English crown had passed to Harold, the duke of Normandy crossed the sea with a Norman host to dispute it. Harold is also called the Anglo-Saxon king Harold II. The two hosts met because William had invaded and Harold had come to face him, and the meeting place was Hastings.',
      what: 'Combat fell on 14 October 1066. Writers locate it at Hastings, on the ground now called Battle in Sussex. The Norman soldiers overcame Harold’s men. Saxon and Anglo-Saxon are both used for his side. The dated defeat of that English army by the invaders is the report the pages share.',
      consequence: 'Harold died in the fighting. Possession of the field passed to William. To mark the win he ordered an abbey built on the spot, at what is now Battle in Sussex. His victory at Hastings left the Norman army in command of the ground where the English king had fallen.',
    },
    university: {
      cause: 'The invader is William, named Duke of Normandy, and the defender is Harold, named king of the English and, in a longer telling, the Anglo-Saxon king Harold II. A Norman army came because William had invaded. Harold’s march to meet that army is the step that brought the hosts together. Nothing here depends on a quarrel inside either camp. The cause these pages will bear is an invasion from Normandy answered by the English king at Hastings.',
      what: 'The day is 14 October 1066. The place is Hastings, which the same pages also identify as the ground now called Battle in Sussex. There the Norman army defeated Harold’s force. One wording prefers Saxon for his soldiers, and another prefers Anglo-Saxon. Those are labels for one side, not two battles. No count of men is used. What stands is a Norman victory on that October day, at Hastings, over the army Harold had brought to the field.',
      consequence: 'Harold’s death and William’s victory are in the accounts together. The Norman army held the field. William ordered an abbey on the spot to commemorate the win, at the place now called Battle in Sussex. Later crowning and later castles are not required to state the result of the day. The consequence the pages support is a slain English king, a Norman army left in possession, and an abbey raised to mark that possession.',
    },
  },
  sources: [
    { url: 'https://www.britishbattles.com/norman-conquest/battle-of-hastings/', publisher: 'British Battles' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/wars-and-battles/battle-hastings', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hastings', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "A bold count crossed the sea. He wanted another ruler’s land.",
    what: "Shields met on a hill. The island chief’s men lost the clash.",
    consequence: "The chief died. The winner built a church where the clash happened.",
  },
};

const bouvines: EraEvent = {
  ...bouvines1214,
  figures: [...bouvines1214.figures, 'philip_ii_augustus', 'otto_iv'],
};

const pevenseyToHastings: EraLine = {
  id: 'pevensey_hastings_1066',
  name: 'Norman march from Pevensey to Hastings',
  from: '1066-09-28',
  to: '1066-10-14',
  domain: 'land',
  mover: 'Normandy',
  summary:
    'William seized Pevensey and then marched east to Hastings before the armies fought on 14 October 1066.',
  waypoints: [
    { name: 'Pevensey', lat: 50.8318124, lng: 0.3415459 },
    { name: 'Hastings', lat: 50.8550976, lng: 0.5821779 },
  ],
  sources: [
    { url: 'https://www.history.com/articles/battle-of-hastings', publisher: 'History.com' },
    { url: 'https://www.britishbattles.com/norman-conquest/battle-of-hastings/', publisher: 'British Battles' },
  ],
};

const stamfordToHastings: EraLine = {
  id: 'stamford_hastings_1066',
  name: 'English march from Stamford Bridge to Hastings',
  from: '1066-09-25',
  to: '1066-10-14',
  domain: 'land',
  mover: 'England',
  summary:
    'After his victory at Stamford Bridge on 25 September 1066, King Harold marched south and fought William at Hastings on 14 October.',
  waypoints: [
    { name: 'Stamford Bridge', lat: 53.9891083, lng: -0.8988821 },
    { name: 'Hastings', lat: 50.8550976, lng: 0.5821779 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stamford_Bridge', publisher: 'Wikipedia' },
    {
      url: 'https://www.britishbattles.com/norman-conquest/battle-of-stamford-bridge/',
      publisher: 'British Battles',
    },
  ],
};

function battlePoint(
  id: string,
  name: string,
  eventId: string,
  date: string,
  mover: string,
  summary: string,
  lat: number,
  lng: number,
  domain: EraLine['domain'],
  sources: EraLine['sources'],
): { line: EraLine; links: EraEpisode['links'] } {
  return {
    line: {
      id,
      name,
      from: date,
      to: date,
      domain,
      mover,
      summary,
      waypoints: [{ name, lat, lng }],
      sources,
    },
    links: [{ lineId: id, eventId, at: 0 }],
  };
}

const cannae1018Place: EraLine = {
  id: 'cannae_1018_place',
  name: 'Cannae',
  from: '1018',
  to: '1018',
  domain: 'land',
  routeKind: 'site',
  mover: 'Byzantine Empire',
  summary:
    'In 1018 Byzantine troops and the Varangian Guard defeated Melus and his Norman mercenaries at Cannae.',
  waypoints: [{ name: 'Cannae', lat: 41.2966070, lng: 16.1512848 }],
  sources: cannae1018.sources,
};

const cannae1018Links: EraLink[] = [
  { lineId: 'cannae_1018_place', eventId: 'cannae_1018', at: 0 },
];

const manzikertPoint = battlePoint(
  'manzikert_1071_place',
  'Manzikert',
  'manzikert_1071',
  '1071-08-26',
  'Seljuk Empire',
  'On 26 August 1071 Alp Arslan’s Seljuks defeated Romanus at Manzikert, the town also called Malazgirt.',
  39.1461406,
  42.5409459,
  'land',
  [
    {
      url: "https://web.archive.org/web/20150905093715/http://www.britannica.com/event/Battle-of-Manzikert",
      publisher: "Britannica",
    },
    {
      url: "https://www.encyclopedia.com/people/history/iranian-history-biographies/sultan-seljuks-alp-arslan",
      publisher: "Encyclopedia.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Manzikert",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/manzikert",
      publisher: "Encyclopedia.com",
    },
  ],
);

const tinchebrayPoint = battlePoint(
  'tinchebray_1106_place',
  'Tinchebray',
  'tinchebray_1106',
  '1106-09-28',
  'England',
  'On 28 September 1106 Henry I defeated Robert at Tinchebray in Normandy and took him prisoner.',
  48.7636321,
  -0.7329038,
  'land',
  tinchebray1106.sources,
);

const legnanoPoint: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'legnano_1176_place',
    name: 'Legnano',
    from: '1176-05',
    to: '1176-05-29',
    domain: 'land',
    mover: 'Lombard League',
    summary:
      'In May 1176 the League army, most of it Milanese infantry, left Milan and met Frederick Barbarossa on the road to Como. On 29 May the Lombard League defeated him at Legnano.',
    waypoints: [
      { name: 'Milan', lat: 45.4641943, lng: 9.1896346 },
      { name: 'Legnano', lat: 45.5946464, lng: 8.9181625 },
    ],
    sources: legnano1176.sources,
  },
  links: [{ lineId: 'legnano_1176_place', eventId: 'legnano_1176', at: 1 }],
};

const bouvinesPoint = battlePoint(
  'bouvines_1214_place',
  'Bouvines',
  'bouvines_1214',
  '1214',
  'France',
  'In 1214 the French won the Battle of Bouvines.',
  50.5794211,
  3.1871973,
  'land',
  [
    {
      "url": "https://web.archive.org/web/20150831181529/http://www.britannica.com/event/Battle-of-Bouvines",
      "publisher": "Britannica"
    },
    {
      "url": "https://web.archive.org/web/20210507073610/https://www.worldhistory.org/King_John_of_England/",
      "publisher": "World History Encyclopedia"
    }
  ],
);

const hattinPoint = battlePoint(
  'hattin_1187_place',
  'Hattin',
  'hattin_1187',
  '1187-07-04',
  'Ayyubid Sultanate',
  'On 4 July 1187 Saladin defeated Guy’s Christian army at Hattin.',
  32.7982445,
  35.4595528,
  'land',
  [
    {
      url: "https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/hattin-battle",
      publisher: "Encyclopedia.com",
    },
    {
      url: "https://www.history.com/articles/saladin",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Hattin",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/saladin-1137-or-1138-1193",
      publisher: "Encyclopedia.com",
    },
  ],
);

const lewesPoint: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'lewes_1264_place',
    name: 'Montfort’s march from Fletching to Lewes',
    from: '1264-05-14',
    to: '1264-05-14',
    domain: 'land',
    routeKind: 'march',
    mover: 'England',
    summary:
      'On 14 May 1264 Simon de Montfort moved his men from Fletching to Lewes and there defeated Henry III.',
    waypoints: [
      { name: 'Fletching', lat: 50.9927116, lng: 0.0337855 },
      { name: 'Lewes', lat: 50.8741265, lng: 0.0121129 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Lewes', publisher: 'Wikipedia' },
      {
        url: 'https://historynet.com/the-barons-wars-battle-of-lewes/',
        publisher: 'HistoryNet',
      },
    ],
  },
  links: [
    { lineId: 'lewes_1264_place', eventId: 'lewes_1264', at: 0 },
    { lineId: 'lewes_1264_place', eventId: 'lewes_1264', at: 1 },
  ],
};

const eveshamPoint: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'evesham_1265_place',
    name: 'Royal march from Kenilworth to Evesham',
    from: '1265-08',
    to: '1265-08-04',
    domain: 'land',
    mover: 'England',
    summary:
      'Prince Edward broke the army that had come to rescue Simon de Montfort at Kenilworth, then moved south and trapped the earl at Evesham on 4 August 1265.',
    waypoints: [
      { name: 'Kenilworth', lat: 52.3450526, lng: -1.5816028 },
      { name: 'Evesham', lat: 52.0940158, lng: -1.9483083 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Evesham', publisher: 'Wikipedia' },
      {
        url: 'https://www.britannica.com/biography/Simon-de-Montfort-earl-of-Leicester',
        publisher: 'Britannica',
      },
    ],
  },
  links: [
    { lineId: 'evesham_1265_place', eventId: 'evesham_1265', at: 0 },
    { lineId: 'evesham_1265_place', eventId: 'evesham_1265', at: 1 },
  ],
};

const beneventoPoint: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'benevento_1266_place',
    name: 'Capua to Benevento',
    from: '1266-02',
    to: '1266-02-26',
    domain: 'land',
    routeKind: 'march',
    mover: 'Anjou',
    summary:
      'In February 1266 Charles of Anjou turned Manfred’s position at Capua and defeated him at Benevento.',
    waypoints: [
      { name: 'Capua', lat: 41.1079984, lng: 14.2097176 },
      { name: 'Benevento', lat: 41.1295587, lng: 14.7824639 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Benevento', publisher: 'Wikipedia' },
      {
        url: 'https://www.treccani.it/enciclopedia/benevento_(Enciclopedia-Dantesca)/',
        publisher: 'Treccani',
      },
    ],
  },
  links: [
    { lineId: 'benevento_1266_place', eventId: 'benevento_1266', at: 0 },
    { lineId: 'benevento_1266_place', eventId: 'benevento_1266', at: 1 },
  ],
};

const yamenPoint = battlePoint(
  'yamen_1279_place',
  'Yamen',
  'yamen_1279',
  '1279-03-19',
  'Mongols',
  'On 19 March 1279 a Mongol fleet defeated a Song fleet at Yamen.',
  22.301708,
  113.051007,
  'sea',
  [
    {
      url: "https://blog.oup.com/2012/03/song-dynasty-mongols-conquest-china/",
      publisher: "Oxford University Press",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Yamen",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kublai_Khan",
      publisher: "Wikipedia",
    },
  ],
);

const cowtonMoorPoint = battlePoint(
  'cowton_moor_1138_place',
  'Cowton Moor',
  'standard_1138',
  '1138-08-22',
  'England',
  'On 22 August 1138 an English force defeated David’s Scots at Cowton Moor.',
  54.4426174,
  -1.5352139,
  'land',
  standard1138.sources,
);

const acreArsufJaffa1191: EraLine = {
  id: 'acre_arsuf_jaffa_1191',
  name: 'Richard’s coast road from Acre to Jaffa',
  from: '1191-08',
  to: '1191-09',
  domain: 'land',
  mover: 'England',
  summary:
    'In August 1191 Richard I led the crusader army south from Acre along the shore road toward Jaffa, and beat Saladin at Arsuf on 7 September.',
  waypoints: [
    { name: 'Acre', lat: 32.9281731, lng: 35.0756378 },
    { name: 'Arsuf', lat: 32.2141274, lng: 34.8168147 },
    { name: 'Jaffa', lat: 32.0443395, lng: 34.7509908 },
  ],
  sources: arsuf1191.sources,
};

const arsuf1191Links: EraEpisode['links'] = [
  { lineId: 'acre_arsuf_jaffa_1191', eventId: 'arsuf_1191', at: 1 },
];

const lasNavasPoint: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'las_navas_1212_place',
    name: 'Toledo to Las Navas',
    from: '1212-06',
    to: '1212-07',
    domain: 'land',
    routeKind: 'march',
    mover: 'Castile',
    summary:
      'In June 1212 Alfonso VIII’s army left Toledo, passed Malagón, and in July fought at Las Navas de Tolosa.',
    waypoints: [
      { name: 'Toledo', lat: 39.8558913, lng: -4.0242650 },
      { name: 'Malagón', lat: 39.1689143, lng: -3.8514542 },
      { name: 'Santa Elena', lat: 38.3402351, lng: -3.5395811 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Las_Navas_de_Tolosa', publisher: 'Wikipedia' },
      {
        url: 'https://www.unav.es/biblioteca/fondoantiguo/hufaexp24/02a.html',
        publisher: 'Universidad de Navarra',
      },
    ],
  },
  links: [
    { lineId: 'las_navas_1212_place', eventId: 'las_navas_1212', at: 0 },
    { lineId: 'las_navas_1212_place', eventId: 'las_navas_1212', at: 1 },
    { lineId: 'las_navas_1212_place', eventId: 'las_navas_1212', at: 2 },
  ],
};

const jerusalem1099Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'jerusalem_1099_place',
    name: 'Ma’arrat al-Numan to Jerusalem',
    from: '1099-01',
    to: '1099-07-15',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary:
      'In January 1099 the crusaders left Ma’arrat al-Numan, came to Tripoli, passed Beirut and Tyre, turned inland at Jaffa, reached Ramla, and took Jerusalem on 15 July.',
    waypoints: [
      { name: 'Ma’arrat al-Numan', lat: 35.6470788, lng: 36.6777062 },
      { name: 'Tripoli', lat: 34.4373616, lng: 35.8348551 },
      { name: 'Beirut', lat: 33.8959203, lng: 35.4784300 },
      { name: 'Tyre', lat: 33.2721211, lng: 35.1964023 },
      { name: 'Jaffa', lat: 32.0443395, lng: 34.7509908 },
      { name: 'Ramla', lat: 31.9261285, lng: 34.8613250 },
      { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/First_Crusade', publisher: 'Wikipedia' },
      {
        url: 'https://www.newworldencyclopedia.org/entry/First_Crusade',
        publisher: 'New World Encyclopedia',
      },
    ],
  },
  links: [
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 0 },
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 1 },
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 2 },
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 3 },
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 4 },
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 5 },
    { lineId: 'jerusalem_1099_place', eventId: 'jerusalem_1099', at: 6 },
  ],
};

const clermont1095Point = battlePoint(
  'clermont_1095_place',
  'Clermont-Ferrand',
  'clermont_1095',
  '1095-11-27',
  'Papacy',
  'On 27 November 1095, at the Council of Clermont, Pope Urban II called the First Crusade.',
  45.7774551,
  3.0819427,
  'land',
  [
    {
      url: "https://en.wikipedia.org/wiki/Council_of_Clermont",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.newworldencyclopedia.org/entry/First_Crusade",
      publisher: "New World Encyclopedia",
    },
  ],
);

const zaraToConstantinople1204: EraLine = {
  id: 'zara_constantinople_1204',
  name: 'Crusader fleet from Zara to Constantinople',
  from: '1204',
  to: '1204',
  domain: 'sea',
  mover: 'Crusaders',
  summary:
    'Enrico Dandolo turned the Fourth Crusade against Zara, then on to Constantinople, which the crusaders sacked in 1204.',
  waypoints: [
    { name: 'Zadar', lat: 44.1168594, lng: 15.2353257 },
    { name: 'Istanbul', lat: 41.006381, lng: 28.9758715 },
  ],
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Sack_of_Constantinople",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fourth_Crusade",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.newworldencyclopedia.org/entry/Crusades",
      publisher: "New World Encyclopedia",
    },
    {
      url: "https://www.newworldencyclopedia.org/entry/Fall_of_Constantinople",
      publisher: "New World Encyclopedia",
    },
  ],
};

const constantinople1204Links: EraEpisode['links'] = [
  { lineId: 'zara_constantinople_1204', eventId: 'constantinople_1204', at: 0 },
  { lineId: 'zara_constantinople_1204', eventId: 'constantinople_1204', at: 1 },
];

const acre1191Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'acre_1191_place',
    name: 'Tyre to Acre',
    from: '1189',
    to: '1191',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary: 'In 1189 Guy of Lusignan led a force from Tyre to Acre, and in 1191 the crusaders recaptured that coastal city.',
    waypoints: [
      { name: 'Tyre', lat: 33.2721211, lng: 35.1964023 },
      { name: 'Acre', lat: 32.9281731, lng: 35.0756378 },
    ],
    sources: [
      {
        url: "https://en.wikipedia.org/wiki/Siege_of_Acre_(1189-1191)",
        publisher: "Wikipedia",
      },
      {
        url: "https://www.newworldencyclopedia.org/entry/Crusades",
        publisher: "New World Encyclopedia",
      },
    ],
  },
  links: [
    { lineId: 'acre_1191_place', eventId: 'acre_1191', at: 0 },
    { lineId: 'acre_1191_place', eventId: 'acre_1191', at: 1 },
  ],
};

const ainJalutPoint = battlePoint(
  'ain_jalut_1260_place',
  'Ein Harod',
  'ain_jalut_1260',
  '1260-09-03',
  'Egypt',
  'On 3 September 1260 the Mamluks defeated the Mongol army at Ain Jalut, the spring called Ma’ayan Harod.',
  32.5495902,
  35.3558955,
  'land',
  [
    {
      url: "https://www.encyclopedia.com/people/history/south-asian-history-biographies/hulagu-khan",
      publisher: "Encyclopedia.com",
    },
    {
      url: "https://www.encyclopedia.com/politics/dictionaries-thesauruses-pictures-and-press-releases/ayn-jalut",
      publisher: "Encyclopedia.com",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/baybars-al-zahir",
      publisher: "Encyclopedia.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ain_Jalut",
      publisher: "Wikipedia",
    },
  ],
);

const episode: EraEpisode = {
  id: 'england-1066',
  title: 'Stamford Bridge and Hastings',
  monthLabel: 'September – October 1066',
  events: [stamford, hastings],
  lines: [pevenseyToHastings, stamfordToHastings],
  figures: HIGH_MEDIEVAL_FIGURES,
  links: [
    { lineId: 'pevensey_hastings_1066', eventId: 'hastings_1066', at: 0 },
    { lineId: 'pevensey_hastings_1066', eventId: 'hastings_1066', at: 1 },
    { lineId: 'stamford_hastings_1066', eventId: 'stamford_bridge_1066', at: 0 },
    { lineId: 'stamford_hastings_1066', eventId: 'hastings_1066', at: 1 },
  ],
};

const antiochPoint: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'antioch_1098_place',
    name: 'Crusader march from Nicaea to Antioch',
    from: '1097-06-26',
    to: '1098-06-03',
    domain: 'land',
    mover: 'Crusaders',
    summary:
      'The crusader army left Nicaea on 26 June 1097, camped near the ruined town of Dorylaion, whose site is placed at modern Eskişehir, and reached Antioch, which it took on 3 June 1098.',
    waypoints: [
      { name: 'Nicaea', lat: 40.4303445, lng: 29.7223732 },
      { name: 'Dorylaion', lat: 39.7743941, lng: 30.5191160 },
      { name: 'Antioch', lat: 36.2025574, lng: 36.1640991 },
    ],
    sources: [
      {
        url: 'https://en.wikipedia.org/wiki/Battle_of_Dorylaeum_(1097)',
        publisher: 'Wikipedia',
      },
      { url: 'https://www.britannica.com/topic/First-Crusade', publisher: 'Britannica' },
      { url: 'https://www.britannica.com/biography/Bohemond-I', publisher: 'Britannica' },
    ],
  },
  links: [{ lineId: 'antioch_1098_place', eventId: 'antioch_1098', at: 2 }],
};

const muret1213Point = battlePoint(
  'muret_1213_place',
  'Muret',
  'muret_1213',
  '1213',
  'France',
  'In 1213 Simon de Montfort’s crusaders defeated Peter II of Aragon at Muret, and the king was killed.',
  43.4606049,
  1.3257504,
  'land',
  muret1213.sources,
);

const tagliacozzo1268Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'tagliacozzo_1268_place',
    name: 'Rome to Tagliacozzo',
    from: '1268-07',
    to: '1268-08',
    domain: 'land',
    routeKind: 'march',
    mover: 'Hohenstaufen',
    summary:
      'In July 1268 Conradin entered Rome, and in August Charles of Anjou defeated him at Tagliacozzo.',
    waypoints: [
      { name: 'Rome', lat: 41.8933203, lng: 12.4829321 },
      { name: 'Tagliacozzo', lat: 42.0693270, lng: 13.2546920 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Conradin', publisher: 'Wikipedia' },
      {
        url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Conradin',
        publisher: 'Encyclopaedia Britannica',
      },
    ],
  },
  links: [
    { lineId: 'tagliacozzo_1268_place', eventId: 'tagliacozzo_1268', at: 0 },
    { lineId: 'tagliacozzo_1268_place', eventId: 'tagliacozzo_1268', at: 1 },
  ],
};

const lincoln1217Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'lincoln_1217_place',
    name: 'Marshal’s march from Newark to Lincoln',
    from: '1217',
    to: '1217',
    domain: 'land',
    routeKind: 'march',
    mover: 'England',
    summary:
      'In 1217 William Marshal mustered at Newark and marched his army to Lincoln, where the French force was defeated.',
    waypoints: [
      { name: 'Newark', lat: 53.0761693, lng: -0.8092339 },
      { name: 'Lincoln', lat: 53.2293545, lng: -0.5404819 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Lincoln_(1217)', publisher: 'Wikipedia' },
      {
        url: 'https://www.historic-uk.com/HistoryUK/HistoryofEngland/Second-Battle-Of-Lincoln/',
        publisher: 'Historic UK',
      },
    ],
  },
  links: [
    { lineId: 'lincoln_1217_place', eventId: 'lincoln_1217', at: 0 },
    { lineId: 'lincoln_1217_place', eventId: 'lincoln_1217', at: 1 },
  ],
};

const sandwich1217Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'sandwich_1217_place',
    name: 'Calais to Sandwich',
    from: '1217',
    to: '1217',
    domain: 'sea',
    routeKind: 'march',
    mover: 'France',
    summary:
      'In 1217 a French fleet set out from Calais and was defeated off Sandwich.',
    waypoints: [
      { name: 'Calais', lat: 50.9524769, lng: 1.8538446 },
      { name: 'Sandwich', lat: 51.2752527, lng: 1.3408309 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Sandwich_(1217)', publisher: 'Wikipedia' },
      {
        url: 'https://www.gutenberg.org/cache/epub/50790/pg50790-images.html',
        publisher: 'Project Gutenberg',
      },
      {
        url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
        publisher: 'Encyclopedia.com',
      },
    ],
  },
  links: [
    { lineId: 'sandwich_1217_place', eventId: 'sandwich_1217', at: 0 },
    { lineId: 'sandwich_1217_place', eventId: 'sandwich_1217', at: 1 },
  ],
};

const acreDamietta1221: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'acre_damietta_1221',
    name: 'Crusader passage from Acre to Damietta',
    from: '1218',
    to: '1221',
    domain: 'sea',
    mover: 'Crusaders',
    summary:
      'Crusaders of the Fifth Crusade travelled to Acre and then on to Egypt, captured Damietta, and in 1221 had to leave it.',
    waypoints: [
      { name: 'Acre', lat: 32.9281731, lng: 35.0756378 },
      { name: 'Damietta', lat: 31.4167427, lng: 31.8213657 },
    ],
    sources: damietta1221.sources,
  },
  links: [
    { lineId: 'acre_damietta_1221', eventId: 'damietta_1221', at: 0 },
    { lineId: 'acre_damietta_1221', eventId: 'damietta_1221', at: 1 },
  ],
};

const toledo1085Point = battlePoint(
  'toledo_1085_place',
  'Toledo',
  'toledo_1085',
  '1085',
  'León',
  'In 1085 Alfonso VI, king of León, conquered Toledo and took the Muslim capital into his own hands.',
  39.8558913,
  -4.0242650,
  'land',
  [
    { url: "https://en.wikipedia.org/wiki/Siege_of_Toledo_(1085)", publisher: "Wikipedia" },
    { url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china", publisher: "Encyclopedia.com" },
  ],
);

const alnwick1174Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'alnwick_1174_place',
    name: 'Newcastle to Alnwick',
    from: '1174',
    to: '1174',
    domain: 'land',
    routeKind: 'march',
    mover: 'England',
    summary:
      'In 1174 an English party left Newcastle, reached Alnwick, and captured William the Lion.',
    waypoints: [
      { name: 'Newcastle', lat: 54.9738474, lng: -1.6131572 },
      { name: 'Alnwick', lat: 55.4133398, lng: -1.7072354 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Alnwick_(1174)', publisher: 'Wikipedia' },
      {
        url: 'https://sourcebooks.fordham.edu/basis/williamofnewburgh-two.asp',
        publisher: 'Fordham University',
      },
    ],
  },
  links: [
    { lineId: 'alnwick_1174_place', eventId: 'alnwick_1174', at: 0 },
    { lineId: 'alnwick_1174_place', eventId: 'alnwick_1174', at: 1 },
  ],
};

const jerusalem1229Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'jerusalem_1229_place',
    name: 'Brindisi to Jerusalem',
    from: '1228',
    to: '1229',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary: 'In 1228 Frederick II sailed from Brindisi, and Jerusalem passed to the crusaders.',
    waypoints: [
      { name: 'Brindisi', lat: 40.6375408, lng: 17.9454957 },
      { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Sixth_Crusade', publisher: 'Wikipedia' },
      { url: 'https://www.newworldencyclopedia.org/entry/Crusades', publisher: 'New World Encyclopedia' },
    ],
  },
  links: [
    { lineId: 'jerusalem_1229_place', eventId: 'jerusalem_1229', at: 0 },
    { lineId: 'jerusalem_1229_place', eventId: 'jerusalem_1229', at: 1 },
  ],
};

const kiev1240Point = battlePoint(
  'kiev_1240_place',
  'Kiev',
  'kiev_1240',
  '1240',
  'Mongols',
  'In 1240 the Mongol general Batu Khan sacked Kiev.',
  50.4500336,
  30.5241361,
  'land',
  kiev1240.sources,
);

const baghdad1258Point = battlePoint(
  'baghdad_1258_place',
  'Baghdad',
  'baghdad_1258',
  '1258',
  'Mongols',
  'In 1258 a Mongol army captured Baghdad and sacked the city.',
  33.3061701,
  44.3872213,
  'land',
  [
    { url: "https://en.wikipedia.org/wiki/Siege_of_Baghdad_(1258)", publisher: "Wikipedia" },
    { url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china", publisher: "Encyclopedia.com" },
  ],
);

const askalon1099Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'askalon_1099_place',
    name: 'Jerusalem to Ascalon',
    from: '1099',
    to: '1099',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary: 'In 1099 the Crusader army left Jerusalem and went on to Ascalon.',
    waypoints: [
      { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
      { name: 'Ascalon', lat: 31.6738510, lng: 34.5752428 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Ascalon', publisher: 'Wikipedia' },
      {
        url: 'https://dcc.dickinson.edu/gesta-francorum/10-39-4',
        publisher: 'Dickinson College Commentaries',
      },
    ],
  },
  links: [
    { lineId: 'askalon_1099_place', eventId: 'askalon_1099', at: 0 },
    { lineId: 'askalon_1099_place', eventId: 'askalon_1099', at: 1 },
  ],
};

const montgisard1177March: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'montgisard_1177_place',
    name: 'Ascalon to Ramla',
    from: '1177',
    to: '1177',
    domain: 'land',
    routeKind: 'march',
    mover: 'Jerusalem',
    summary: 'In 1177 Baldwin’s men left Ascalon and defeated Saladin near Ramla.',
    waypoints: [
      { name: 'Ascalon', lat: 31.6738510, lng: 34.5752428 },
      { name: 'Ramla', lat: 31.9261285, lng: 34.8613250 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Montgisard', publisher: 'Wikipedia' },
      {
        url: 'https://www.thoughtco.com/crusades-battle-of-montgisard-2360719',
        publisher: 'ThoughtCo',
      },
    ],
  },
  links: [
    { lineId: 'montgisard_1177_place', eventId: 'montgisard_1177', at: 0 },
    { lineId: 'montgisard_1177_place', eventId: 'montgisard_1177', at: 1 },
  ],
};

const edessa1144Point = battlePoint(
  'edessa_1144_place',
  'Edessa',
  'edessa_1144',
  '1144-12-24',
  'Zengids',
  'On 24 December 1144 Zengi’s army took Edessa after the wall failed.',
  37.1596239,
  38.7919290,
  'land',
  [
    { url: "https://en.wikipedia.org/wiki/Siege_of_Edessa_(1144)", publisher: "Wikipedia" },
    { url: "https://www.newworldencyclopedia.org/entry/Second_Crusade", publisher: "New World Encyclopedia" },
    { url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china", publisher: "Encyclopedia.com" },
  ],
);

const jerusalemDamascus1148: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'jerusalem_damascus_1148',
    name: 'Jerusalem to Damascus',
    from: '1148-04',
    to: '1148-07',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary:
      'In 1148 the crusaders reached Jerusalem, assembled at Tiberias in July, and marched on to Damascus.',
    waypoints: [
      { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
      { name: 'Tiberias', lat: 32.7870039, lng: 35.5191284 },
      { name: 'Damascus', lat: 33.5130695, lng: 36.3095814 },
    ],
    sources: [
    { url: "https://en.wikipedia.org/wiki/Second_Crusade", publisher: "Wikipedia" },
    { url: "https://www.newworldencyclopedia.org/entry/Second_Crusade", publisher: "New World Encyclopedia" },
    { url: "https://en.wikipedia.org/wiki/Siege_of_Damascus_(1148)", publisher: "Wikipedia" },
  ],
  },
  links: [
    { lineId: 'jerusalem_damascus_1148', eventId: 'damascus_1148', at: 0 },
    { lineId: 'jerusalem_damascus_1148', eventId: 'damascus_1148', at: 1 },
    { lineId: 'jerusalem_damascus_1148', eventId: 'damascus_1148', at: 2 },
  ],
};

const zaragoza1118Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'zaragoza_1118_place',
    name: 'Zaragoza',
    from: '1118',
    to: '1118',
    domain: 'land',
    routeKind: 'site',
    mover: 'Aragon',
    summary: 'In 1118 Alfonso I besieged Zaragoza and captured the city.',
    waypoints: [{ name: 'Zaragoza', lat: 41.6521342, lng: -0.8809428 }],
    sources: zaragoza1118.sources,
  },
  links: [{ lineId: 'zaragoza_1118_place', eventId: 'zaragoza_1118', at: 0 }],
};

const lincoln1141Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'lincoln_1141_place',
    name: 'Lincoln',
    from: '1141',
    to: '1141',
    domain: 'land',
    routeKind: 'site',
    mover: 'England',
    summary: 'In 1141 forces loyal to Matilda captured King Stephen at the Battle of Lincoln.',
    waypoints: [{ name: 'Lincoln', lat: 53.2293545, lng: -0.5404819 }],
    sources: lincoln1141.sources,
  },
  links: [{ lineId: 'lincoln_1141_place', eventId: 'lincoln_1141', at: 0 }],
};

const palermo1072Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'palermo_1072_place',
    name: 'Palermo',
    from: '1072',
    to: '1072',
    domain: 'land',
    routeKind: 'site',
    mover: 'Normans',
    summary: 'In 1072 the Normans took Palermo, and the city fell into their hands.',
    waypoints: [{ name: 'Palermo', lat: 38.1112268, lng: 13.3524434 }],
    sources: palermo1072.sources,
  },
  links: [{ lineId: 'palermo_1072_place', eventId: 'palermo_1072', at: 0 }],
};

const kirina1235Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'kirina_1235_place',
    name: 'Kirina',
    from: '1235',
    to: '1235',
    domain: 'land',
    routeKind: 'site',
    mover: 'Mali',
    summary: 'In 1235 Sundiata defeated Sumanguru at Kirina, the town in Mali where their armies met.',
    waypoints: [{ name: 'Kirina', lat: 12.3082653, lng: -8.1514478 }],
    sources: kirina1235.sources,
  },
  links: [{ lineId: 'kirina_1235_place', eventId: 'kirina_1235', at: 0 }],
};

const constantinople1261Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'constantinople_1261_place',
    name: 'Constantinople',
    from: '1261',
    to: '1261',
    domain: 'land',
    routeKind: 'site',
    mover: 'Byzantine Empire',
    summary:
      'In 1261 Michael VIII, Byzantine co-emperor, forced the Latins out of Constantinople.',
    waypoints: [{ name: 'Constantinople', lat: 41.006381, lng: 28.9758715 }],
    sources: constantinople1261.sources,
  },
  links: [{ lineId: 'constantinople_1261_place', eventId: 'constantinople_1261', at: 0 }],
};

const acre1104Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'acre_1104_place',
    name: 'Acre',
    from: '1104',
    to: '1104',
    domain: 'land',
    routeKind: 'site',
    mover: 'Jerusalem',
    summary: 'In 1104 Baldwin I, king of Jerusalem, captured Acre.',
    waypoints: [{ name: 'Acre', lat: 32.9281731, lng: 35.0756378 }],
    sources: acre1104.sources,
  },
  links: [{ lineId: 'acre_1104_place', eventId: 'acre_1104', at: 0 }],
};

const milan1162Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'milan_1162_place',
    name: 'Milan',
    from: '1162',
    to: '1162',
    domain: 'land',
    routeKind: 'site',
    mover: 'Holy Roman Empire',
    summary: 'In 1162 Frederick I captured Milan after the city surrendered.',
    waypoints: [{ name: 'Milan', lat: 45.4641943, lng: 9.1896346 }],
    sources: milan1162.sources,
  },
  links: [{ lineId: 'milan_1162_place', eventId: 'milan_1162', at: 0 }],
};

const jerusalem1244Point = battlePoint(
  'jerusalem_1244_place',
  'Jerusalem',
  'jerusalem_1244',
  '1244',
  'Khwarezmians',
  'In 1244 Khwarezmian allies of an Ayyubid ruler took Jerusalem from the Crusaders.',
  31.7788472,
  35.2257856,
  'land',
  [
    { url: "https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(1244)", publisher: "Wikipedia" },
    { url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china", publisher: "Encyclopedia.com" },
  ],
);

const danNoUra1185Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'dan_no_ura_1185_place',
    name: 'Shimonoseki',
    from: '1185',
    to: '1185',
    domain: 'sea',
    routeKind: 'site',
    mover: 'Minamoto',
    summary:
      'In 1185 the Taira fleet was defeated at Dan-no-ura, in the Straits of Shimonoseki.',
    waypoints: [{ name: 'Shimonoseki', lat: 33.9577116, lng: 130.9415455 }],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Dan-no-ura', publisher: 'Wikipedia' },
      {
        url: 'https://www.newworldencyclopedia.org/entry/Genpei_War',
        publisher: 'New World Encyclopedia',
      },
    ],
  },
  links: [{ lineId: 'dan_no_ura_1185_place', eventId: 'dan_no_ura_1185', at: 0 }],
};

const worms1096Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'worms_1096_place',
    name: 'Speyer to Cologne',
    from: '1096',
    to: '1096',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary:
      'In May 1096 Emicho’s crusaders attacked Speyer, then Worms, then Mainz, and went on to Cologne.',
    waypoints: [
      { name: 'Speyer', lat: 49.3165553, lng: 8.4336150 },
      { name: 'Worms', lat: 49.6302618, lng: 8.3620898 },
      { name: 'Mainz', lat: 49.9995205, lng: 8.2736253 },
      { name: 'Cologne', lat: 50.9383610, lng: 6.9599740 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Rhineland_massacres', publisher: 'Wikipedia' },
      {
        url: 'https://www.newworldencyclopedia.org/entry/First_Crusade',
        publisher: 'New World Encyclopedia',
      },
    ],
  },
  links: [
    { lineId: 'worms_1096_place', eventId: 'worms_1096', at: 0 },
    { lineId: 'worms_1096_place', eventId: 'worms_1096', at: 1 },
    { lineId: 'worms_1096_place', eventId: 'worms_1096', at: 2 },
    { lineId: 'worms_1096_place', eventId: 'worms_1096', at: 3 },
  ],
};

const cairo1171Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'cairo_1171_place',
    name: 'Cairo',
    from: '1171',
    to: '1171',
    domain: 'land',
    routeKind: 'site',
    mover: 'Egypt',
    summary: 'In 1171 Saladin ended the Fatimid caliphate in Cairo and restored Sunni Islam.',
    waypoints: [{ name: 'Cairo', lat: 30.0443879, lng: 31.2357257 }],
    sources: cairo1171.sources,
  },
  links: [{ lineId: 'cairo_1171_place', eventId: 'cairo_1171', at: 0 }],
};

const damietta1250Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'damietta_1250_place',
    name: 'Louis IX’s road from Aigues-Mortes to Mansura',
    from: '1248',
    to: '1250',
    domain: 'land',
    routeKind: 'march',
    mover: 'Crusaders',
    summary:
      'In 1248 Louis IX’s crusade left Aigues-Mortes, reached Damietta in 1249, and went on to Mansura.',
    waypoints: [
      { name: 'Aigues-Mortes', lat: 43.5661521, lng: 4.1915400 },
      { name: 'Damietta', lat: 31.4167427, lng: 31.8213657 },
      { name: 'Mansura', lat: 31.0375660, lng: 31.3864900 },
    ],
    sources: damietta1250.sources,
  },
  links: [
    { lineId: 'damietta_1250_place', eventId: 'damietta_1250', at: 0 },
    { lineId: 'damietta_1250_place', eventId: 'damietta_1250', at: 1 },
    { lineId: 'damietta_1250_place', eventId: 'damietta_1250', at: 2 },
  ],
};

const clontarf1014Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'clontarf_1014_place',
    name: 'Clontarf',
    from: '1014',
    to: '1014',
    domain: 'land',
    routeKind: 'site',
    mover: 'Ireland',
    summary:
      'In 1014 Brian Boru was killed at Clontarf while the army he led defeated Viking rebels from Dublin.',
    waypoints: [{ name: 'Clontarf', lat: 53.3608138, lng: -6.1968538 }],
    sources: clontarf1014.sources,
  },
  links: [{ lineId: 'clontarf_1014_place', eventId: 'clontarf_1014', at: 0 }],
};

const civitate1053Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'civitate_1053_place',
    name: 'Civitate',
    from: '1053',
    to: '1053',
    domain: 'land',
    routeKind: 'site',
    mover: 'Normans',
    summary: 'In 1053 the Normans defeated Pope Leo IX’s army at Civitate and took him prisoner.',
    waypoints: [{ name: 'Civitate', lat: 41.7383360, lng: 15.2602410 }],
    sources: civitate1053.sources,
  },
  links: [{ lineId: 'civitate_1053_place', eventId: 'civitate_1053', at: 0 }],
};

const rome1084Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'rome_1084_place',
    name: 'Rome',
    from: '1084',
    to: '1084',
    domain: 'land',
    routeKind: 'site',
    mover: 'Holy Roman Empire',
    summary:
      'In 1084 Henry IV attacked Rome, Pope Gregory VII returned with Norman allies, and the city was plundered.',
    waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
    sources: rome1084.sources,
  },
  links: [{ lineId: 'rome_1084_place', eventId: 'rome_1084', at: 0 }],
};

const acre1291Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'acre_1291_place',
    name: 'Acre',
    from: '1291',
    to: '1291',
    domain: 'land',
    routeKind: 'site',
    mover: 'Muslims',
    summary: 'In 1291 the city of Acre fell to the Muslims, and the Knights Templar were among the men holding it.',
    waypoints: [{ name: 'Acre', lat: 32.9281731, lng: 35.0756378 }],
    sources: acre1291.sources,
  },
  links: [{ lineId: 'acre_1291_place', eventId: 'acre_1291', at: 0 }],
};

const dunbar1296Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'dunbar_1296_place',
    name: 'Berwick to Dunbar',
    from: '1296',
    to: '1296',
    domain: 'land',
    routeKind: 'march',
    mover: 'England',
    summary:
      'In 1296 Edward I’s invasion took Berwick and then defeated a Scottish force at Dunbar.',
    waypoints: [
      { name: 'Berwick', lat: 55.7692442, lng: -2.0026472 },
      { name: 'Dunbar', lat: 56.0021385, lng: -2.5158237 },
    ],
    sources: dunbar1296.sources,
  },
  links: [
    { lineId: 'dunbar_1296_place', eventId: 'dunbar_1296', at: 0 },
    { lineId: 'dunbar_1296_place', eventId: 'dunbar_1296', at: 1 },
  ],
};

const messina1061Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'messina_1061_place',
    name: 'Reggio to Messina',
    from: '1061',
    to: '1061',
    domain: 'sea',
    routeKind: 'march',
    mover: 'Normans',
    summary: 'In May 1061 the Norman brothers crossed from Reggio and captured Messina.',
    waypoints: [
      { name: 'Reggio', lat: 38.1035389, lng: 15.6397556 },
      { name: 'Messina', lat: 38.1937571, lng: 15.5542082 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Roger_I_of_Sicily', publisher: 'Wikipedia' },
      {
        url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Roger_I._of_Sicily',
        publisher: 'Encyclopaedia Britannica',
      },
    ],
  },
    links: [
    { lineId: 'messina_1061_place', eventId: 'messina_1061', at: 0 },
    { lineId: 'messina_1061_place', eventId: 'messina_1061', at: 1 },
  ],
};

const kleidion1014March: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'kleidion_1014_place',
    name: 'Constantinople to Klyuch',
    from: '1014',
    to: '1014',
    domain: 'land',
    routeKind: 'march',
    mover: 'Byzantine Empire',
    summary: 'In 1014 the Byzantine army marched from Constantinople and reached Klyuch, where Samuel was defeated.',
    waypoints: [
      { name: 'Constantinople', lat: 41.006381, lng: 28.9758715 },
      { name: 'Klyuch', lat: 41.3616754, lng: 23.0177620 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Kleidion', publisher: 'Wikipedia' },
      { url: 'https://byzantium.gr/battle.php?byzbat=c11_02', publisher: 'Byzantine Battles' },
    ],
  },
  links: [
    { lineId: 'kleidion_1014_place', eventId: 'kleidion_1014', at: 0 },
    { lineId: 'kleidion_1014_place', eventId: 'kleidion_1014', at: 1 },
  ],
};

const tunisia1270March: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'aigues_mortes_tunis_1270',
    name: 'Louis IX’s voyage from Aigues-Mortes to Tunis',
    from: '1270',
    to: '1270',
    domain: 'sea',
    routeKind: 'march',
    mover: 'France',
    summary:
      'In 1270 Louis IX sailed from Aigues-Mortes, and the crusade went on to Tunis, where he died.',
    waypoints: [
      { name: 'Aigues-Mortes', lat: 43.5661521, lng: 4.1915400 },
      { name: 'Tunis', lat: 36.800207, lng: 10.185776 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Eighth_Crusade', publisher: 'Wikipedia' },
      {
        url: 'https://www.newworldencyclopedia.org/entry/Crusades',
        publisher: 'New World Encyclopedia',
      },
    ],
  },
  links: [
    { lineId: 'aigues_mortes_tunis_1270', eventId: 'tunisia_1270', at: 0 },
    { lineId: 'aigues_mortes_tunis_1270', eventId: 'tunisia_1270', at: 1 },
  ],
};

const zara1202March: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'venice_zara_1202',
    name: 'Crusader voyage from Venice to Zara',
    from: '1202',
    to: '1202',
    domain: 'sea',
    routeKind: 'march',
    mover: 'Crusaders',
    summary: 'In 1202 a crusader fleet left Venice and captured Zara.',
    waypoints: [
      { name: 'Venice', lat: 45.4371908, lng: 12.3345898 },
      { name: 'Zara', lat: 44.1168594, lng: 15.2353257 },
    ],
    sources: zara1202.sources,
  },
  links: [
    { lineId: 'venice_zara_1202', eventId: 'zara_1202', at: 0 },
    { lineId: 'venice_zara_1202', eventId: 'zara_1202', at: 1 },
  ],
};

const tripoli1289Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'tripoli_1289_place',
    name: 'Tripoli',
    from: '1289',
    to: '1289',
    domain: 'land',
    routeKind: 'site',
    mover: 'Egypt',
    summary: 'In 1289 Qalawun, Mamluk sultan of Egypt, took the city of Tripoli.',
    waypoints: [{ name: 'Tripoli', lat: 34.4373616, lng: 35.8348551 }],
    sources: tripoli1289.sources,
  },
  links: [{ lineId: 'tripoli_1289_place', eventId: 'tripoli_1289', at: 0 }],
};

const stirlingBridge1297Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'stirling_bridge_1297_place',
    name: 'Dundee to Stirling',
    from: '1297',
    to: '1297',
    domain: 'land',
    routeKind: 'march',
    mover: 'Scotland',
    summary:
      'In 1297 William Wallace left Dundee and defeated an English force at Stirling.',
    waypoints: [
      { name: 'Dundee', lat: 56.4605938, lng: -2.97019 },
      { name: 'Stirling', lat: 56.1181242, lng: -3.9360012 },
    ],
    sources: stirlingBridge1297.sources,
  },
  links: [
    { lineId: 'stirling_bridge_1297_place', eventId: 'stirling_bridge_1297', at: 0 },
    { lineId: 'stirling_bridge_1297_place', eventId: 'stirling_bridge_1297', at: 1 },
  ],
};

const falkirk1298Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'falkirk_1298_place',
    name: 'Roxburgh to Falkirk',
    from: '1298',
    to: '1298',
    domain: 'land',
    routeKind: 'march',
    mover: 'England',
    summary:
      'In 1298 Edward I’s army went from Roxburgh to Kirkliston, then to Linlithgow, and defeated the Scots at Falkirk.',
    waypoints: [
      { name: 'Roxburgh', lat: 55.5685529, lng: -2.4781358 },
      { name: 'Kirkliston', lat: 55.9560901, lng: -3.4019208 },
      { name: 'Linlithgow', lat: 55.977167, lng: -3.6006234 },
      { name: 'Falkirk', lat: 55.9991959, lng: -3.784376 },
    ],
    sources: falkirk1298.sources,
  },
  links: [
    { lineId: 'falkirk_1298_place', eventId: 'falkirk_1298', at: 0 },
    { lineId: 'falkirk_1298_place', eventId: 'falkirk_1298', at: 1 },
    { lineId: 'falkirk_1298_place', eventId: 'falkirk_1298', at: 2 },
    { lineId: 'falkirk_1298_place', eventId: 'falkirk_1298', at: 3 },
  ],
};

const bari1071Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'bari_1071_place',
    name: 'Bari',
    from: '1071',
    to: '1071',
    domain: 'land',
    routeKind: 'site',
    mover: 'Normans',
    summary:
      'In 1071 Robert Guiscard’s Normans captured Bari and ended Byzantine rule in that southern Italian city.',
    waypoints: [{ name: 'Bari', lat: 41.1257843, lng: 16.8620293 }],
    sources: bari1071.sources,
  },
  links: [{ lineId: 'bari_1071_place', eventId: 'bari_1071', at: 0 }],
};

const valencia1094Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'valencia_1094_place',
    name: 'Valencia',
    from: '1094',
    to: '1094',
    domain: 'land',
    routeKind: 'site',
    mover: 'Spain',
    summary: 'In 1094 Rodrigo Díaz de Vivar captured Valencia from the Muslims.',
    waypoints: [{ name: 'Valencia', lat: 39.4697065, lng: -0.3763353 }],
    sources: valencia1094.sources,
  },
  links: [{ lineId: 'valencia_1094_place', eventId: 'valencia_1094', at: 0 }],
};

const ani1064Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'ani_1064_place',
    name: 'Ani',
    from: '1064',
    to: '1064',
    domain: 'land',
    routeKind: 'site',
    mover: 'Seljuks',
    summary: 'In 1064 the Seljuk Turks took the city of Ani.',
    waypoints: [{ name: 'Ani', lat: 40.5177855, lng: 43.5666130 }],
    sources: ani1064.sources,
  },
  links: [{ lineId: 'ani_1064_place', eventId: 'ani_1064', at: 0 }],
};

const tarain1191Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'tarain_1191_place',
    name: 'Taraori',
    from: '1191',
    to: '1191',
    domain: 'land',
    routeKind: 'site',
    mover: 'Ghurids',
    summary:
      'In 1191 Mu’izz al-Din was defeated at Taraori, and the Ghurid force he led lost the field.',
    waypoints: [{ name: 'Taraori', lat: 29.8004590, lng: 76.9273776 }],
    sources: tarain1191.sources,
  },
  links: [{ lineId: 'tarain_1191_place', eventId: 'tarain_1191', at: 0 }],
};

const sagrajas1086March: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'sagrajas_1086_place',
    name: 'Algeciras to Sagrajas',
    from: '1086',
    to: '1086',
    domain: 'land',
    routeKind: 'march',
    mover: 'Almoravids',
    summary:
      'In 1086 Yusuf ibn Tashfin crossed to Algeciras and then defeated Alfonso VI at Sagrajas.',
    waypoints: [
      { name: 'Algeciras', lat: 36.1311725, lng: -5.4473991 },
      { name: 'Sagrajas', lat: 38.9224145, lng: -6.9019441 },
    ],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Sagrajas', publisher: 'Wikipedia' },
      {
        url: 'https://www.newworldencyclopedia.org/entry/Almoravid_dynasty',
        publisher: 'New World Encyclopedia',
      },
      {
        url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
        publisher: 'Encyclopedia.com',
      },
    ],
  },
  links: [
    { lineId: 'sagrajas_1086_place', eventId: 'sagrajas_1086', at: 0 },
    { lineId: 'sagrajas_1086_place', eventId: 'sagrajas_1086', at: 1 },
  ],
};

const stiklestad1030Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'stiklestad_1030_place',
    name: 'Stiklestad',
    from: '1030',
    to: '1030',
    domain: 'land',
    routeKind: 'site',
    mover: 'Norway',
    summary: 'In 1030 Olaf II was killed at Stiklestad in Norway.',
    waypoints: [{ name: 'Stiklestad', lat: 63.7960011, lng: 11.5587694 }],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Stiklestad', publisher: 'Wikipedia' },
      {
        url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Olaf_(kings_of_Norway)',
        publisher: 'Encyclopaedia Britannica',
      },
    ],
  },
  links: [{ lineId: 'stiklestad_1030_place', eventId: 'olaf_ii_1030', at: 0 }],
};

const harran1104Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'harran_1104_place',
    name: 'Raqqa',
    from: '1104',
    to: '1104',
    domain: 'land',
    routeKind: 'site',
    mover: 'Crusaders',
    summary: 'In 1104 Crusaders trying to capture Harran were defeated near Raqqa.',
    waypoints: [{ name: 'Raqqa', lat: 35.949678, lng: 39.0089212 }],
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Harran', publisher: 'Wikipedia' },
      {
        url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades',
        publisher: 'Encyclopaedia Britannica',
      },
    ],
  },
  links: [{ lineId: 'harran_1104_place', eventId: 'harran_1104', at: 0 }],
};

const rugen1169Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'rugen_1169_place',
    name: 'Rügen',
    from: '1169',
    to: '1169',
    domain: 'land',
    routeKind: 'site',
    mover: 'Denmark',
    summary: 'In 1169 Danish king Valdemar I captured Rügen, and the power of the Wends on the island ended.',
    waypoints: [{ name: 'Rügen', lat: 54.4529015, lng: 13.3882344 }],
    sources: rugen1169.sources,
  },
  links: [{ lineId: 'rugen_1169_place', eventId: 'rugen_1169', at: 0 }],
};

const bremule1119Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'bremule_1119_place',
    name: 'Gaillardbois-Cressenville',
    from: '1119',
    to: '1119',
    domain: 'land',
    routeKind: 'site',
    mover: 'England',
    summary: 'In 1119 the English army of King Henry I defeated the French king Louis VI at the Battle of Brémule in Normandy.',
    waypoints: [{ name: 'Gaillardbois-Cressenville', lat: 49.3444658, lng: 1.4056342 }],
    sources: bremule1119.sources,
  },
  links: [{ lineId: 'bremule_1119_place', eventId: 'bremule_1119', at: 0 }],
};

const ourique1139Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'ourique_1139_place',
    name: 'Ourique',
    from: '1139-07-25',
    to: '1139-07-25',
    domain: 'land',
    routeKind: 'site',
    mover: 'Portugal',
    summary: 'On 25 July 1139 Afonso defeated a hostile army at Ourique.',
    waypoints: [{ name: 'Ourique', lat: 37.651112, lng: -8.2237262 }],
    sources: ourique1139.sources,
  },
  links: [{ lineId: 'ourique_1139_place', eventId: 'ourique_1139', at: 0 }],
};

const santarem1147Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'santarem_1147_place',
    name: 'Santarém',
    from: '1147-03-15',
    to: '1147-03-15',
    domain: 'land',
    routeKind: 'site',
    mover: 'Portugal',
    summary: 'On 15 March 1147 Afonso captured the Tagus fortress of Santarém.',
    waypoints: [{ name: 'Santarém', lat: 39.2363637, lng: -8.6867081 }],
    sources: santarem1147.sources,
  },
  links: [{ lineId: 'santarem_1147_place', eventId: 'santarem_1147', at: 0 }],
};

const lisbon1147March: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'porto_lisbon_1147',
    name: 'Porto to Lisbon',
    from: '1147',
    to: '1147',
    domain: 'sea',
    routeKind: 'march',
    mover: 'Portugal',
    summary: 'In 1147 crusaders who had landed at Porto joined the siege, and Lisbon was taken.',
    waypoints: [
      { name: 'Porto', lat: 41.1502195, lng: -8.6103497 },
      { name: 'Lisbon', lat: 38.7077507, lng: -9.1365919 },
    ],
    sources: lisbon1147.sources,
  },
  links: [
    { lineId: 'porto_lisbon_1147', eventId: 'lisbon_1147', at: 0 },
    { lineId: 'porto_lisbon_1147', eventId: 'lisbon_1147', at: 1 },
  ],
};

const antioch1268Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'antioch_1268_place',
    name: 'Antioch',
    from: '1268',
    to: '1268',
    domain: 'land',
    routeKind: 'site',
    mover: 'Egypt',
    summary: 'In 1268 Baybars’s Mamluk army captured Antioch, and the crusader principality of that city came to an end.',
    waypoints: [{ name: 'Antioch', lat: 36.2025574, lng: 36.1640991 }],
    sources: antioch1268.sources,
  },
  links: [{ lineId: 'antioch_1268_place', eventId: 'antioch_1268', at: 0 }],
};

const gaza1244Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'gaza_1244_place',
    name: 'Gaza',
    from: '1244',
    to: '1244',
    domain: 'land',
    routeKind: 'site',
    mover: 'Egypt',
    summary: 'In 1244 Baybars defeated an allied army at Gaza.',
    waypoints: [{ name: 'Gaza', lat: 31.5128679, lng: 34.4581358 }],
    sources: gaza1244.sources,
  },
  links: [{ lineId: 'gaza_1244_place', eventId: 'gaza_1244', at: 0 }],
};

const iconium1190Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'iconium_1190_place',
    name: 'Iconium',
    from: '1190',
    to: '1190',
    domain: 'land',
    routeKind: 'site',
    mover: 'Holy Roman Empire',
    summary: 'In 1190 Frederick I marched by Iconium, also called Konya, and afterwards died in a river.',
    waypoints: [{ name: 'Konya', lat: 37.872734, lng: 32.4924376 }],
    sources: iconium1190.sources,
  },
  links: [{ lineId: 'iconium_1190_place', eventId: 'iconium_1190', at: 0 }],
};

const sicilianVespers1282Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'sicilian_vespers_1282_place',
    name: 'Palermo',
    from: '1282',
    to: '1282',
    domain: 'land',
    routeKind: 'site',
    mover: 'Sicily',
    summary:
      'In 1282 the Sicilian Vespers began with a massacre at Palermo and brought Angevin rule in Sicily to an end.',
    waypoints: [{ name: 'Palermo', lat: 38.1112268, lng: 13.3524434 }],
    sources: sicilianVespers1282.sources,
  },
  links: [{ lineId: 'sicilian_vespers_1282_place', eventId: 'sicilian_vespers_1282', at: 0 }],
};

const naplesGulf1284Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'naples_gulf_1284_place',
    name: 'Naples',
    from: '1284-06',
    to: '1284-06',
    domain: 'sea',
    routeKind: 'site',
    mover: 'Sicily',
    summary:
      'In June 1284 Sicilian and Aragonese ships defeated Charles of Anjou’s fleet in the waters off Naples.',
    waypoints: [{ name: 'Naples', lat: 40.8358846, lng: 14.2487679 }],
    sources: naplesGulf1284.sources,
  },
  links: [{ lineId: 'naples_gulf_1284_place', eventId: 'naples_gulf_1284', at: 0 }],
};

const tyre1124Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'tyre_1124_place',
    name: 'Tyre',
    from: '1124',
    to: '1124',
    domain: 'land',
    routeKind: 'site',
    mover: 'Venice',
    summary: 'In 1124 a Venetian fleet helped the crusaders take the port of Tyre.',
    waypoints: [{ name: 'Tyre', lat: 33.2721211, lng: 35.1964023 }],
    sources: tyre1124.sources,
  },
  links: [{ lineId: 'tyre_1124_place', eventId: 'tyre_1124', at: 0 }],
};

const cordoba1236Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'cordoba_1236_place',
    name: 'Córdoba',
    from: '1236',
    to: '1236',
    domain: 'land',
    routeKind: 'site',
    mover: 'Castile',
    summary: 'In 1236 Ferdinand III of Castile conquered Córdoba.',
    waypoints: [{ name: 'Córdoba', lat: 37.8845813, lng: -4.7760138 }],
    sources: cordoba1236.sources,
  },
  links: [{ lineId: 'cordoba_1236_place', eventId: 'cordoba_1236', at: 0 }],
};

const seville1248Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'seville_1248_place',
    name: 'Seville',
    from: '1248',
    to: '1248',
    domain: 'land',
    routeKind: 'site',
    mover: 'Castile',
    summary: 'In 1248 Ferdinand III entered Seville, and the city fell to Castile.',
    waypoints: [{ name: 'Seville', lat: 37.3886303, lng: -5.9953403 }],
    sources: seville1248.sources,
  },
  links: [{ lineId: 'seville_1248_place', eventId: 'seville_1248', at: 0 }],
};

const macbeth1040Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'macbeth_1040_place',
    name: 'Elgin',
    from: '1040',
    to: '1040',
    domain: 'land',
    routeKind: 'site',
    mover: 'Scotland',
    summary:
      'In 1040 Macbeth’s men killed Duncan in a battle near Elgin, and Macbeth took the Scottish crown.',
    waypoints: [{ name: 'Elgin', lat: 57.6487891, lng: -3.3148459 }],
    sources: macbeth1040.sources,
  },
  links: [{ lineId: 'macbeth_1040_place', eventId: 'macbeth_1040', at: 0 }],
};

const salerno1076Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'salerno_1076_place',
    name: 'Salerno',
    from: '1076-12',
    to: '1076-12',
    domain: 'land',
    routeKind: 'site',
    mover: 'Normans',
    summary: 'In December 1076 Robert Guiscard took the city of Salerno.',
    waypoints: [{ name: 'Salerno', lat: 40.6803601, lng: 14.7594542 }],
    sources: salerno1076.sources,
  },
  links: [{ lineId: 'salerno_1076_place', eventId: 'salerno_1076', at: 0 }],
};

const sidon1110Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'sidon_1110_place',
    name: 'Sidon',
    from: '1110',
    to: '1110',
    domain: 'land',
    routeKind: 'site',
    mover: 'Jerusalem',
    summary: 'In 1110 Baldwin I and Sigurd of Norway captured the coastal city of Sidon.',
    waypoints: [{ name: 'Sidon', lat: 33.5642272, lng: 35.3753211 }],
    sources: sidon1110.sources,
  },
  links: [{ lineId: 'sidon_1110_place', eventId: 'sidon_1110', at: 0 }],
};

const ascalon1153Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'ascalon_1153_place',
    name: 'Ascalon',
    from: '1153',
    to: '1153',
    domain: 'land',
    routeKind: 'site',
    mover: 'Jerusalem',
    summary: 'In 1153 Baldwin III took Ascalon, and the coastal city joined the kingdom of Jerusalem.',
    waypoints: [{ name: 'Ascalon', lat: 31.6738510, lng: 34.5752428 }],
    sources: ascalon1153.sources,
  },
  links: [{ lineId: 'ascalon_1153_place', eventId: 'ascalon_1153', at: 0 }],
};

const durnkrut1278Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'durnkrut_1278_place',
    name: 'Dürnkrut',
    from: '1278-08-26',
    to: '1278-08-26',
    domain: 'land',
    routeKind: 'site',
    mover: 'Germany',
    summary: 'On 26 August 1278 Rudolph defeated Ottokar near Dürnkrut, and the Bohemian king was killed.',
    waypoints: [{ name: 'Dürnkrut', lat: 48.4717951, lng: 16.8499148 }],
    sources: durnkrut1278.sources,
  },
  links: [{ lineId: 'durnkrut_1278_place', eventId: 'durnkrut_1278', at: 0 }],
};

const montaperti1260Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'montaperti_1260_place',
    name: 'Montaperti',
    from: '1260-09-04',
    to: '1260-09-04',
    domain: 'land',
    routeKind: 'site',
    mover: 'Siena',
    summary: 'On 4 September 1260 a Sienese army routed the Florentines at Montaperti.',
    waypoints: [{ name: 'Montaperti', lat: 43.3278130, lng: 11.4316667 }],
    sources: montaperti1260.sources,
  },
  links: [{ lineId: 'montaperti_1260_place', eventId: 'montaperti_1260', at: 0 }],
};

const jaffa1192Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'jaffa_1192_place',
    name: 'Jaffa',
    from: '1192-07',
    to: '1192-07',
    domain: 'land',
    routeKind: 'site',
    mover: 'England',
    summary: 'In July 1192 Richard defeated Saladin at the coastal town of Jaffa.',
    waypoints: [{ name: 'Jaffa', lat: 32.0443395, lng: 34.7509908 }],
    sources: jaffa1192.sources,
  },
  links: [{ lineId: 'jaffa_1192_place', eventId: 'jaffa_1192', at: 0 }],
};

const ucles1108Point: { line: EraLine; links: EraEpisode['links'] } = {
  line: {
    id: 'ucles_1108_place',
    name: 'Uclés',
    from: '1108',
    to: '1108',
    domain: 'land',
    routeKind: 'site',
    mover: 'León',
    summary: 'In 1108 Alfonso VI’s only son was killed when his army was defeated at Uclés.',
    waypoints: [{ name: 'Uclés', lat: 39.9804328, lng: -2.8615799 }],
    sources: ucles1108.sources,
  },
  links: [{ lineId: 'ucles_1108_place', eventId: 'ucles_1108', at: 0 }],
};

const peipus1242Place: EraLine = {
  id: 'peipus_1242_place',
  name: 'Lake Peipus',
  from: '1242',
  to: '1242',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Novgorod',
  summary: 'In 1242 Alexander Nevsky’s Novgorodian forces defeated the Livonian Order on the ice of Lake Peipus.',
  waypoints: [{ name: 'Lake Peipus', lat: 58.4281515, lng: 27.4760543 }],
  sources: peipus1242.sources,
};

const campaldino1289Place: EraLine = {
  id: 'campaldino_1289_place',
  name: 'Campaldino',
  from: '1289',
  to: '1289',
  domain: 'land',
  routeKind: 'site',
  mover: 'Florence',
  summary: 'In 1289 the Florentine Guelphs defeated the Arezzo Ghibellines at Campaldino in Tuscany.',
  waypoints: [{ name: 'Campaldino', lat: 43.7351174, lng: 11.7491801 }],
  sources: campaldino1289.sources,
};

const meloria1284Place: EraLine = {
  id: 'meloria_1284_place',
  name: 'Meloria',
  from: '1284-08',
  to: '1284-08',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Pisa',
  summary: 'On 6 August 1284 the Pisan fleet defeated the Genoese fleet off the islet of Meloria in the Ligurian Sea.',
  waypoints: [{ name: 'Meloria', lat: 43.5480211, lng: 10.2191406 }],
  sources: meloria1284.sources,
};

export const HIGH_MEDIEVAL = {
  episodes: [
    episode,
    {
      id: 'manzikert-1071',
      title: 'Battle of Manzikert',
      monthLabel: 'August 1071',
      events: [manzikert1071],
      lines: [manzikertPoint.line],
      figures: [alpArslan, romanusIv],
      links: manzikertPoint.links,
    },
    {
      id: 'clermont-1095',
      title: 'Council of Clermont',
      monthLabel: 'November 1095',
      events: [clermont1095],
      lines: [clermont1095Point.line],
      figures: [urbanIi],
      links: clermont1095Point.links,
    },
    {
      id: 'jerusalem-1099',
      title: 'Capture of Jerusalem',
      monthLabel: 'July 1099',
      events: [jerusalem1099],
      lines: [jerusalem1099Point.line],
      figures: [godfreyOfBouillon],
      links: jerusalem1099Point.links,
    },
    {
      id: 'tinchebray-1106',
      title: 'Battle of Tinchebray',
      monthLabel: 'September 1106',
      events: [tinchebray1106],
      lines: [tinchebrayPoint.line],
      figures: [henryIEngland, robertCurthose],
      links: tinchebrayPoint.links,
    },
    {
      id: 'standard-1138',
      title: 'Battle of the Standard',
      monthLabel: 'August 1138',
      events: [standard1138],
      lines: [cowtonMoorPoint.line],
      figures: [davidIScotland, thurstanOfYork],
      links: cowtonMoorPoint.links,
    },
    {
      id: 'legnano-1176',
      title: 'Battle of Legnano',
      monthLabel: 'May 1176',
      events: [legnano1176],
      lines: [legnanoPoint.line],
      figures: [frederickBarbarossa],
      links: legnanoPoint.links,
    },
    {
      id: 'hattin-1187',
      title: 'Battle of Hattin',
      monthLabel: 'July 1187',
      events: [hattin1187],
      lines: [hattinPoint.line],
      figures: [saladin, guyOfLusignan],
      links: hattinPoint.links,
    },
    {
      id: 'acre-1191',
      title: 'Recapture of Acre',
      monthLabel: '1191',
      events: [acre1191],
      lines: [acre1191Point.line],
      figures: [richardI, philipIiAugustus],
      links: acre1191Point.links,
    },
    {
      id: 'arsuf-1191',
      title: 'Battle of Arsuf',
      monthLabel: 'August – September 1191',
      events: [arsuf1191],
      lines: [acreArsufJaffa1191],
      figures: [richardI],
      links: arsuf1191Links,
    },
    {
      id: 'constantinople-1204',
      title: 'Sack of Constantinople',
      monthLabel: '1204',
      events: [constantinople1204],
      lines: [zaraToConstantinople1204],
      figures: [enricoDandolo],
      links: constantinople1204Links,
    },
    {
      id: 'las-navas-1212',
      title: 'Battle of Las Navas de Tolosa',
      monthLabel: 'July 1212',
      events: [lasNavas1212],
      lines: [lasNavasPoint.line],
      figures: [alfonsoViii],
      links: lasNavasPoint.links,
    },
    {
      id: 'bouvines-1214',
      title: 'Battle of Bouvines',
      monthLabel: '1214',
      events: [bouvines],
      lines: [bouvinesPoint.line],
      figures: [johnOfEngland, philipIiAugustus, ottoIv],
      links: bouvinesPoint.links,
    },
    {
      id: 'ain-jalut-1260',
      title: 'Battle of Ain Jalut',
      monthLabel: 'September 1260',
      events: [ainJalut1260],
      lines: [ainJalutPoint.line],
      figures: [baybars, qutuz, kitbuqa, hulagu],
      links: ainJalutPoint.links,
    },
    {
      id: 'lewes-1264',
      title: 'Battle of Lewes',
      monthLabel: 'May 1264',
      events: [lewes1264],
      lines: [lewesPoint.line],
      figures: [simonDeMontfort, henryIii],
      links: lewesPoint.links,
    },
    {
      id: 'evesham-1265',
      title: 'Battle of Evesham',
      monthLabel: 'August 1265',
      events: [evesham1265],
      lines: [eveshamPoint.line],
      figures: [princeEdward],
      links: eveshamPoint.links,
    },
    {
      id: 'benevento-1266',
      title: 'Battle of Benevento',
      monthLabel: 'February 1266',
      events: [benevento1266],
      lines: [beneventoPoint.line],
      figures: [charlesOfAnjou, manfredOfSicily],
      links: beneventoPoint.links,
    },
    {
      id: 'yamen-1279',
      title: 'Battle of Yamen',
      monthLabel: 'March 1279',
      events: [yamen1279],
      lines: [yamenPoint.line],
      figures: [kublaiKhan],
      links: yamenPoint.links,
    },
    {
      id: 'antioch-1098',
      title: 'The Siege of Antioch',
      monthLabel: 'June 1098',
      events: [antioch1098],
      lines: [antiochPoint.line],
      figures: [],
      links: antiochPoint.links,
    },
    {
      id: 'askalon-1099',
      title: 'The Battle of Ascalon',
      monthLabel: 'August 1099',
      events: [askalon1099],
      lines: [askalon1099Point.line],
      figures: [godfreyOfBouillon],
      links: askalon1099Point.links,
    },
    {
      id: 'montgisard-1177',
      title: 'Battle of Montgisard',
      monthLabel: '1177',
      events: [montgisard1177],
      lines: [montgisard1177March.line],
      figures: [baldwinIv, saladin],
      links: montgisard1177March.links,
    },
    {
      id: 'muret-1213',
      title: 'Battle of Muret',
      monthLabel: '1213',
      events: [muret1213],
      lines: [muret1213Point.line],
      figures: [simonDeMontfortElder, peterIiAragon],
      links: muret1213Point.links,
    },
    {
      id: 'tagliacozzo-1268',
      title: 'Battle of Tagliacozzo',
      monthLabel: '1268',
      events: [tagliacozzo1268],
      lines: [tagliacozzo1268Point.line],
      figures: [charlesOfAnjou, conradin],
      links: tagliacozzo1268Point.links,
    },
    {
      id: 'lincoln-1217',
      title: 'Battle of Lincoln',
      monthLabel: '1217',
      events: [lincoln1217],
      lines: [lincoln1217Point.line],
      figures: [],
      links: lincoln1217Point.links,
    },
    {
      id: 'sandwich-1217',
      title: 'Battle of Sandwich',
      monthLabel: '1217',
      events: [sandwich1217],
      lines: [sandwich1217Point.line],
      figures: [],
      links: sandwich1217Point.links,
    },
    {
      id: 'damietta-1221',
      title: 'The loss of Damietta',
      monthLabel: '1221',
      events: [damietta1221],
      lines: [acreDamietta1221.line],
      figures: [alKamil],
      links: acreDamietta1221.links,
    },
    {
      id: 'toledo-1085',
      title: 'Conquest of Toledo',
      monthLabel: '1085',
      events: [toledo1085],
      lines: [toledo1085Point.line],
      figures: [alfonsoVi],
      links: toledo1085Point.links,
    },
    {
      id: 'alnwick-1174',
      title: 'Battle of Alnwick',
      monthLabel: '1174',
      events: [alnwick1174],
      lines: [alnwick1174Point.line],
      figures: [williamTheLion, henryIi],
      links: alnwick1174Point.links,
    },
    {
      id: 'jerusalem-1229',
      title: 'The recovery of Jerusalem',
      monthLabel: '1229',
      events: [jerusalem1229],
      lines: [jerusalem1229Point.line],
      figures: [frederickIi],
      links: jerusalem1229Point.links,
    },
    {
      id: 'sagrajas-1086',
      title: 'Battle of Sagrajas',
      monthLabel: '1086',
      events: [sagrajas1086],
      lines: [sagrajas1086March.line],
      figures: [alfonsoVi, yusufIbnTashfin],
      links: sagrajas1086March.links,
    },
    {
      id: 'kiev-1240',
      title: 'Sack of Kiev',
      monthLabel: '1240',
      events: [kiev1240],
      lines: [kiev1240Point.line],
      figures: [batuKhan],
      links: kiev1240Point.links,
    },
    {
      id: 'baghdad-1258',
      title: 'Sack of Baghdad',
      monthLabel: '1258',
      events: [baghdad1258],
      lines: [baghdad1258Point.line],
      figures: [],
      links: baghdad1258Point.links,
    },
    {
      id: 'edessa-1144',
      title: 'Fall of Edessa',
      monthLabel: 'December 1144',
      events: [edessa1144],
      lines: [edessa1144Point.line],
      figures: [zengi],
      links: edessa1144Point.links,
    },
    {
      id: 'damascus-1148',
      title: 'Siege of Damascus',
      monthLabel: 'July 1148',
      events: [damascus1148],
      lines: [jerusalemDamascus1148.line],
      figures: [louisVii, conradIii],
      links: jerusalemDamascus1148.links,
    },
    {
      id: 'jerusalem-1244',
      title: 'Loss of Jerusalem',
      monthLabel: '1244',
      events: [jerusalem1244],
      lines: [jerusalem1244Point.line],
      figures: [],
      links: jerusalem1244Point.links,
    },
    {
      id: 'zaragoza-1118',
      title: 'Conquest of Zaragoza',
      monthLabel: '1118',
      events: [zaragoza1118],
      lines: [zaragoza1118Point.line],
      figures: [alfonsoIAragon],
      links: zaragoza1118Point.links,
    },
    {
      id: 'lincoln-1141',
      title: 'Battle of Lincoln',
      monthLabel: '1141',
      events: [lincoln1141],
      lines: [lincoln1141Point.line],
      figures: [stephenOfEngland, matildaEngland],
      links: lincoln1141Point.links,
    },
    {
      id: 'palermo-1072',
      title: 'Fall of Palermo',
      monthLabel: '1072',
      events: [palermo1072],
      lines: [palermo1072Point.line],
      figures: [],
      links: palermo1072Point.links,
    },
    {
      id: 'kirina-1235',
      title: 'Battle of Kirina',
      monthLabel: '1235',
      events: [kirina1235],
      lines: [kirina1235Point.line],
      figures: [sundiata, sumanguru],
      links: kirina1235Point.links,
    },
    {
      id: 'dan-no-ura-1185',
      title: 'Battle of Dan-no-ura',
      monthLabel: '1185',
      events: [danNoUra1185],
      lines: [danNoUra1185Point.line],
      figures: [antoku, yoritomo],
      links: danNoUra1185Point.links,
    },
    {
      id: 'bremule-1119',
      title: 'Battle of Brémule',
      monthLabel: '1119',
      events: [bremule1119],
      lines: [bremule1119Point.line],
      figures: [henryIEngland, louisVi],
      links: bremule1119Point.links,
    },
    {
      id: 'constantinople-1261',
      title: 'Recovery of Constantinople',
      monthLabel: '1261',
      events: [constantinople1261],
      lines: [constantinople1261Point.line],
      figures: [michaelViii],
      links: constantinople1261Point.links,
    },
    {
      id: 'acre-1104',
      title: 'Capture of Acre',
      monthLabel: '1104',
      events: [acre1104],
      lines: [acre1104Point.line],
      figures: [baldwinI],
      links: acre1104Point.links,
    },
    {
      id: 'peipus-1242',
      title: 'Battle of Lake Peipus',
      monthLabel: '1242',
      events: [peipus1242],
      lines: [peipus1242Place],
      figures: [alexanderNevsky],
      links: [{ lineId: 'peipus_1242_place', eventId: 'peipus_1242', at: 0 }],
    },
    {
      id: 'milan-1162',
      title: 'Capture of Milan',
      monthLabel: '1162',
      events: [milan1162],
      lines: [milan1162Point.line],
      figures: [frederickBarbarossa],
      links: milan1162Point.links,
    },
    {
      id: 'kalka-1223',
      title: 'Battle of the Kalka River',
      monthLabel: '1223',
      events: [kalka1223],
      lines: [],
      figures: [],
      links: [],
    },
    {
      id: 'tunisia-1270',
      title: 'Death of Louis IX before Tunisia',
      monthLabel: '1270',
      events: [tunisia1270],
      lines: [tunisia1270March.line],
      figures: [louisIx],
      links: tunisia1270March.links,
    },
    {
      id: 'worms-1096',
      title: 'Massacre at Worms',
      monthLabel: '1096',
      events: [worms1096],
      lines: [worms1096Point.line],
      figures: [],
      links: worms1096Point.links,
    },
    {
      id: 'cairo-1171',
      title: 'End of the Fatimid caliphate',
      monthLabel: '1171',
      events: [cairo1171],
      lines: [cairo1171Point.line],
      figures: [saladin],
      links: cairo1171Point.links,
    },
    {
      id: 'damietta-1250',
      title: 'Loss of Damietta',
      monthLabel: '1250',
      events: [damietta1250],
      lines: [damietta1250Point.line],
      figures: [louisIx],
      links: damietta1250Point.links,
    },
    {
      id: 'clontarf-1014',
      title: 'Battle of Clontarf',
      monthLabel: '1014',
      events: [clontarf1014],
      lines: [clontarf1014Point.line],
      figures: [brianBoru],
      links: clontarf1014Point.links,
    },
    {
      id: 'civitate-1053',
      title: 'Battle of Civitate',
      monthLabel: '1053',
      events: [civitate1053],
      lines: [civitate1053Point.line],
      figures: [leoIx],
      links: civitate1053Point.links,
    },
    {
      id: 'dandanaqan-1040',
      title: 'Battle of Dandanaqan',
      monthLabel: '1040',
      events: [dandanaqan1040],
      lines: [],
      figures: [masud],
      links: [],
    },
    {
      id: 'kleidion-1014',
      title: 'Battle of Kleidion',
      monthLabel: '1014',
      events: [kleidion1014],
      lines: [kleidion1014March.line],
      figures: [samuelOfBulgaria],
      links: kleidion1014March.links,
    },
    {
      id: 'cannae-1018',
      title: 'Battle of Cannae',
      monthLabel: '1018',
      events: [cannae1018],
      lines: [cannae1018Place],
      figures: [melus],
      links: cannae1018Links,
    },
    {
      id: 'rome-1084',
      title: 'Sack of Rome',
      monthLabel: '1084',
      events: [rome1084],
      lines: [rome1084Point.line],
      figures: [henryIvEmperor, gregoryVii],
      links: rome1084Point.links,
    },
    {
      id: 'messina-1061',
      title: 'Capture of Messina',
      monthLabel: '1061',
      events: [messina1061],
      lines: [messina1061Point.line],
      figures: [rogerI],
      links: messina1061Point.links,
    },
    {
      id: 'lyrskov-1043',
      title: 'Battle of Lyrskov',
      monthLabel: '1043',
      events: [lyrskov1043],
      lines: [],
      figures: [magnusTheGood],
      links: [],
    },
    {
      id: 'assandun-1016',
      title: 'Battle of Assandun',
      monthLabel: '1016',
      events: [assandun1016],
      lines: [],
      figures: [cnut, edmundIronside],
      links: [],
    },
    {
      id: 'harran-1104',
      title: 'Battle of Harran',
      monthLabel: '1104',
      events: [harran1104],
      lines: [harran1104Point.line],
      figures: [],
      links: harran1104Point.links,
    },
    {
      id: 'acre-1291',
      title: 'Fall of Acre',
      monthLabel: '1291',
      events: [acre1291],
      lines: [acre1291Point.line],
      figures: [],
      links: acre1291Point.links,
    },
    {
      id: 'dunbar-1296',
      title: 'Battle of Dunbar',
      monthLabel: '1296',
      events: [dunbar1296],
      lines: [dunbar1296Point.line],
      figures: [johnBalliol],
      links: dunbar1296Point.links,
    },
    {
      id: 'zara-1202',
      title: 'Capture of Zara',
      monthLabel: '1202',
      events: [zara1202],
      lines: [zara1202March.line],
      figures: [],
      links: zara1202March.links,
    },
    {
      id: 'tripoli-1289',
      title: 'Fall of Tripoli',
      monthLabel: '1289',
      events: [tripoli1289],
      lines: [tripoli1289Point.line],
      figures: [qalawun],
      links: tripoli1289Point.links,
    },
    {
      id: 'stirling-bridge-1297',
      title: 'Battle of Stirling Bridge',
      monthLabel: '1297',
      events: [stirlingBridge1297],
      lines: [stirlingBridge1297Point.line],
      figures: [williamWallace],
      links: stirlingBridge1297Point.links,
    },
    {
      id: 'falkirk-1298',
      title: 'Battle of Falkirk',
      monthLabel: '1298',
      events: [falkirk1298],
      lines: [falkirk1298Point.line],
      figures: [],
      links: falkirk1298Point.links,
    },
    {
      id: 'bari-1071',
      title: 'Siege of Bari',
      monthLabel: '1071',
      events: [bari1071],
      lines: [bari1071Point.line],
      figures: [robertGuiscard],
      links: bari1071Point.links,
    },
    {
      id: 'valencia-1094',
      title: 'Capture of Valencia',
      monthLabel: '1094',
      events: [valencia1094],
      lines: [valencia1094Point.line],
      figures: [rodrigoDiaz],
      links: valencia1094Point.links,
    },
    {
      id: 'ani-1064',
      title: 'Fall of Ani',
      monthLabel: '1064',
      events: [ani1064],
      lines: [ani1064Point.line],
      figures: [],
      links: ani1064Point.links,
    },
    {
      id: 'rugen-1169',
      title: 'Capture of Rügen',
      monthLabel: '1169',
      events: [rugen1169],
      lines: [rugen1169Point.line],
      figures: [valdemarI],
      links: rugen1169Point.links,
    },
    {
      id: 'tarain-1191',
      title: 'Battle of Taraori',
      monthLabel: '1191',
      events: [tarain1191],
      lines: [tarain1191Point.line],
      figures: [muizzAlDin],
      links: tarain1191Point.links,
    },
    {
      id: 'sky-hill-1079',
      title: 'Battle of Sky Hill',
      monthLabel: '1079',
      events: [skyHill1079],
      lines: [],
      figures: [],
      links: [],
    },
    {
      id: 'olaf-ii-1030',
      title: 'Death of Olaf II',
      monthLabel: '1030',
      events: [olafIi1030],
      lines: [stiklestad1030Point.line],
      figures: [olafIi],
      links: stiklestad1030Point.links,
    },
    {
      id: 'macbeth-1040',
      title: 'Macbeth takes Scotland',
      monthLabel: '1040',
      events: [macbeth1040],
      lines: [macbeth1040Point.line],
      figures: [macbethKing, duncanI],
      links: macbeth1040Point.links,
    },
    {
      id: 'rajput-1192',
      title: 'Defeat of the Rajputs',
      monthLabel: '1192',
      events: [rajput1192],
      lines: [],
      figures: [muizzAlDin],
      links: [],
    },
    {
      id: 'ourique-1139',
      title: 'Battle of Ourique',
      monthLabel: 'July 1139',
      events: [ourique1139],
      lines: [ourique1139Point.line],
      figures: [afonsoIPortugal],
      links: ourique1139Point.links,
    },
    {
      id: 'santarem-1147',
      title: 'Capture of Santarém',
      monthLabel: 'March 1147',
      events: [santarem1147],
      lines: [santarem1147Point.line],
      figures: [afonsoIPortugal],
      links: santarem1147Point.links,
    },
    {
      id: 'lisbon-1147',
      title: 'Siege of Lisbon',
      monthLabel: '1147',
      events: [lisbon1147],
      lines: [lisbon1147March.line],
      figures: [afonsoIPortugal],
      links: lisbon1147March.links,
    },
    {
      id: 'antioch-1268',
      title: 'Fall of Antioch',
      monthLabel: '1268',
      events: [antioch1268],
      lines: [antioch1268Point.line],
      figures: [baybars],
      links: antioch1268Point.links,
    },
    {
      id: 'gaza-1244',
      title: 'Battle of Gaza',
      monthLabel: '1244',
      events: [gaza1244],
      lines: [gaza1244Point.line],
      figures: [baybars],
      links: gaza1244Point.links,
    },
    {
      id: 'iconium-1190',
      title: 'Frederick I at Iconium',
      monthLabel: '1190',
      events: [iconium1190],
      lines: [iconium1190Point.line],
      figures: [frederickBarbarossa],
      links: iconium1190Point.links,
    },
    {
      id: 'sicilian-vespers-1282',
      title: 'Sicilian Vespers',
      monthLabel: '1282',
      events: [sicilianVespers1282],
      lines: [sicilianVespers1282Point.line],
      figures: [charlesOfAnjou],
      links: sicilianVespers1282Point.links,
    },
    {
      id: 'naples-gulf-1284',
      title: 'Battle in the Gulf of Naples',
      monthLabel: 'June 1284',
      events: [naplesGulf1284],
      lines: [naplesGulf1284Point.line],
      figures: [charlesOfAnjou],
      links: naplesGulf1284Point.links,
    },
    {
      id: 'campaldino-1289',
      title: 'Battle of Campaldino',
      monthLabel: '1289',
      events: [campaldino1289],
      lines: [campaldino1289Place],
      figures: [],
      links: [{ lineId: 'campaldino_1289_place', eventId: 'campaldino_1289', at: 0 }],
    },
    {
      id: 'tyre-1124',
      title: 'Capture of Tyre',
      monthLabel: '1124',
      events: [tyre1124],
      lines: [tyre1124Point.line],
      figures: [],
      links: tyre1124Point.links,
    },
    {
      id: 'cordoba-1236',
      title: 'Conquest of Córdoba',
      monthLabel: '1236',
      events: [cordoba1236],
      lines: [cordoba1236Point.line],
      figures: [ferdinandIii],
      links: cordoba1236Point.links,
    },
    {
      id: 'seville-1248',
      title: 'Conquest of Seville',
      monthLabel: '1248',
      events: [seville1248],
      lines: [seville1248Point.line],
      figures: [ferdinandIii],
      links: seville1248Point.links,
    },
    {
      id: 'salerno-1076',
      title: 'Capture of Salerno',
      monthLabel: 'December 1076',
      events: [salerno1076],
      lines: [salerno1076Point.line],
      figures: [robertGuiscard],
      links: salerno1076Point.links,
    },
    {
      id: 'sidon-1110',
      title: 'Capture of Sidon',
      monthLabel: '1110',
      events: [sidon1110],
      lines: [sidon1110Point.line],
      figures: [baldwinI, sigurd],
      links: sidon1110Point.links,
    },
    {
      id: 'meloria-1284',
      title: 'Battle of Meloria',
      monthLabel: 'August 1284',
      events: [meloria1284],
      lines: [meloria1284Place],
      figures: [],
      links: [{ lineId: 'meloria_1284_place', eventId: 'meloria_1284', at: 0 }],
    },
    {
      id: 'ascalon-1153',
      title: 'Capture of Ascalon',
      monthLabel: '1153',
      events: [ascalon1153],
      lines: [ascalon1153Point.line],
      figures: [baldwinIii],
      links: ascalon1153Point.links,
    },
    {
      id: 'durnkrut-1278',
      title: 'Battle of Dürnkrut',
      monthLabel: 'August 1278',
      events: [durnkrut1278],
      lines: [durnkrut1278Point.line],
      figures: [rudolphI, ottokarIi],
      links: durnkrut1278Point.links,
    },
    {
      id: 'montaperti-1260',
      title: 'Battle of Montaperti',
      monthLabel: 'September 1260',
      events: [montaperti1260],
      lines: [montaperti1260Point.line],
      figures: [],
      links: montaperti1260Point.links,
    },
    {
      id: 'jaffa-1192',
      title: 'Battle of Jaffa',
      monthLabel: 'July 1192',
      events: [jaffa1192],
      lines: [jaffa1192Point.line],
      figures: [richardI, saladin],
      links: jaffa1192Point.links,
    },
    {
      id: 'balat-1119',
      title: 'Battle of Balat',
      monthLabel: '1119',
      events: [balat1119],
      lines: [],
      figures: [rogerOfAntioch, ilghazi],
      links: [],
    },
    {
      id: 'ucles-1108',
      title: 'Battle of Uclés',
      monthLabel: '1108',
      events: [ucles1108],
      lines: [ucles1108Point.line],
      figures: [alfonsoVi],
      links: ucles1108Point.links,
    },
  ] as EraEpisode[],
};
