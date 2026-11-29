import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const enmetenaUrlumma: EraEvent = {
  id: 'enmetena_urlumma',
  date: '-2400',
  precision: 'year',
  title: 'Enmetena defeats Ur-Lumma',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Lagash', 'Umma'],
  figures: ['enmetena'],
  note: 'One account dates his reign about 2400 BCE and writes Ur-Lumma. A chronicle writes Urlumma and says Enmetena, not Enanatum, finally defeated him. A museum notice of the foundation cone dates the prince 2404–2375 BC and recounts the border contention without narrating the killing. No single year is printed by both, so none is given in the account of the fight. The year used here is 2400 BCE, the reign date of the first account. Umma’s mound is not fixed: one page sets it at Tell Jokha and also at Umm al-Aqarib.',
  levels: {
    primary: {
      cause: 'Ur-Lumma of Umma crossed into Lagash while Enmetena, the son of Enannatum, held that city.',
      what: 'Enmetena beat Ur-Lumma in the fighting. Ur-Lumma fled home to Umma, and there he was killed.',
      consequence: 'Lagash kept the victory. The quarrel with Umma went on after Umma’s ruler was dead.',
    },
    secondary: {
      cause: 'Lagash and Umma had long quarrelled over their shared border when Ur-Lumma, ruler of Umma, took the field against Enannatum and afterwards against Enmetena, Enannatum’s son. One telling says the son, rather than the father, struck the final blow. The other says Ur-Lumma was beaten while fighting both men. The cause they share is that attack from Umma.',
      what: 'Ur-Lumma lost, left behind the charioteers who had marched with him, and ran back to Umma, where he died. One account names Enmetena as the man who beat him and places the death inside Umma. The other names the same flight and the same capital. No total of soldiers is printed by both. The course in common is a Lagash success and the death of Umma’s leader in his own city.',
      consequence: 'A written Lagash success remained, and the ruler who had led Umma was dead. One account then follows Enmetena’s later dispute with the man who ruled Umma next. The other stops at the defeat and the flight. The two notices do not print one reign-year, so none is stated. What stands is the victory, and a border quarrel that did not stop with that death.',
    },
    university: {
      cause: 'The ditch between Lagash and Umma was still in dispute when Ur-Lumma carried an attack to Enannatum and then to Enmetena. A chronicle of third-millennium rulers, using Enmetena’s inscription, says the son rather than the father finished Ur-Lumma, who was afterwards killed in Umma. A history of that same border contest says Ur-Lumma fought both rulers, was overcome, abandoned his charioteers, and fled to his capital to die. The aggressor, the victor’s house, and the fatal retreat are common to both pages.',
      what: 'Fighting ended with Lagash victorious and with Ur-Lumma dead inside his own city. The chronicle treats the victor’s inscription as the report that decides which ruler of Lagash dealt the blow. The border history adds the deserted charioteers and the return to the capital. A museum notice of the foundation cone calls the affair a contention over the border ditch, names him prince of Lagash, and does not narrate the killing. No army strength is taken from those pages. The action they describe together is the defeat and the death in Umma.',
      consequence: 'Lagash could claim a success over Umma, and Umma had lost the ruler who opened the attack. The border history sets the success inside a contest that later rulers of both cities still fought. The chronicle uses the inscription to place Ur-Lumma’s fall in Enmetena’s generation. The cone notice ends with the ditch rebuilt and does not choose between the dates offered elsewhere for his rule. Because those dates are not one figure, the fighting is left undated. The enduring result is Enmetena’s defeat of Ur-Lumma.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Umma%E2%80%93Lagash_war', publisher: 'Wikipedia' },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
    {
      url: 'https://web.archive.org/web/20200227120207/https://www.louvre.fr/en/oeuvre-notices/cone-enmetena-king-lagash',
      publisher: 'Louvre',
    },
  ],
};

export const enmetena: EraFigure = {
  id: 'enmetena',
  name: 'Enmetena',
  role: 'Ruler of Lagash',
  country: 'Lagash',
  allegiance: 'Lagash',
  note: 'One account writes Ur-Lumma and dates the reign about 2400 BCE. The chronicle writes Urlumma. The cone notice says prince of Lagash and dates him 2404–2375 BC.',
  bio: {
    primary: 'Enmetena ruled Lagash after his father Enannatum. He defeated Ur-Lumma of Umma, who fled to his own city and was killed there.',
    secondary: 'Enmetena, son of Enannatum, ruled Lagash and defeated Ur-Lumma, the ruler of Umma who had crossed the border. Ur-Lumma fled to Umma and died there. One account says the son, not the father, struck the final blow, and it writes the beaten man’s name Urlumma. The other calls the same flight a retreat to the capital. The life they share is the Lagash ruler who won that fight.',
    university: 'Enmetena is the Lagash ruler whose inscription a chronicle cites for the final defeat of Ur-Lumma, killed afterwards in Umma, and whom a border history calls the son of Enannatum who beat Ur-Lumma after that ruler had fought the father as well. A museum notice of the foundation cone calls him prince of Lagash and says the text he left recounts the border contention with Umma from its beginning. Titles differ, and so do the dates given for his rule, so neither a single title nor a single year is adopted. The life is his rule at Lagash and the victory over Ur-Lumma.',
  },
  sources: enmetenaUrlumma.sources,
};

export const lugalzagesiLagash: EraEvent = {
  id: 'lugalzagesi_lagash',
  date: '-2350',
  precision: 'year',
  title: 'Lugalzagesi destroys Lagash',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Umma', 'Lagash'],
  figures: ['lugalzagesi'],
  note: 'One account dates the conquest of Lagash about 2375 and the reign about 2375–2350. Another dates the reign about 2358–2334 and his death about 2334, and a caption puts his territory about 2350. A warfare account dates Early Dynastic III to 2600–2350 and his death to 2334. The border-war account dates that same period 2600–2350. No single year of the fighting is printed by all, so none is given in the telling. The year used here is 2350 BCE, the close of Early Dynastic III in the two accounts that print 2600–2350. Lagash proper is al-Hiba in the border-war account, and modern al-Hiba in the chronicle. Girsu is Tello in both.',
  mapNote: 'Lagash proper is al-Hiba, the city Lugalzagesi destroyed, while Urukagina was left at Girsu, the mound called Tello.',
  levels: {
    primary: {
      cause: 'Lugalzagesi, ruler of Umma, turned his army against Lagash, the city ruled by Urukagina.',
      what: 'He conquered Lagash and destroyed it. Urukagina was left ruling only at Girsu.',
      consequence: 'Umma had broken Lagash. Urukagina’s kingdom shrank to the city of Girsu.',
    },
    secondary: {
      cause: 'Umma and Lagash were old enemies when Lugalzagesi, then ruler of Umma and later king at Uruk, marched on Lagash in the time of Urukagina. One account says he conquered Lagash and Kish before he overcame Ur and Uruk. Another says he annexed most of Lagash while Urukagina was its king. A third says he destroyed Lagash after he already held Uruk, Adab, and Nippur. The cause they share is his attack on Lagash.',
      what: 'Lagash fell. Urukagina no longer held the whole state and was left at Girsu. One account calls the blow a conquest of the major cities of Lagash. Another says most of the territory was annexed and the city destroyed, in words preserved by a lament. A chronicle says he defeated Urukagina and destroyed Lagash, reaching that city after passing Girsu. The shared course is the fall of Lagash and Urukagina’s retreat to Girsu.',
      consequence: 'Lagash as Urukagina had ruled it was broken, and he kept only Girsu. One account then has Lugalzagesi overcome Ur and Uruk and claim a wider Sumerian kingship. Another reads the lament as Lagash’s charge against the ruler of Umma. The dates offered for the conquest and for his death do not agree, so no year of the fighting is stated. The result that stands is the destruction of Lagash.',
    },
    university: {
      cause: 'Late in the long border contest of Umma and Lagash, Lugalzagesi carried the war to Urukagina’s kingdom. A biographical notice calls him the sacred king of Umma and says his first conquests were the major cities of Lagash and of Kish. A history of his reign says that in its seventh year, while he was still ruler of Umma, Uruk fell to him and he annexed most of Lagash. A chronological study says he was already king of Uruk, holding Adab and Nippur, when he destroyed Lagash and defeated Urukagina. The common cause is that offensive against Lagash.',
      what: 'The city of Lagash was taken and ruined, and Urukagina’s authority shrank to Girsu. The biographical notice speaks of conquest. The reign history says the territory was annexed and that a lament, cut for Lagash, accused the governor of Umma. The chronological study traces his route through open country past Girsu to the city of Lagash in the southeast of the state, and it calls the mound of that state al-Hiba. A second description likewise separates Lagash proper, al-Hiba, from Girsu at Tello. The action in common is the ruin of Lagash and the withdrawal to Girsu.',
      consequence: 'Urukagina’s Lagash did not survive as it had been, and Girsu was what he still ruled. Wider claims, that Lugalzagesi then held Ur and Uruk or the whole of Sumer, are not worded alike and are not repeated as one story. Years proposed for the conquest, for his reign, and for his death also fail to match, so the fighting is not dated in the telling. The durable result is his destruction of Lagash and Urukagina’s retreat upon Girsu.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Lugal-zage-si', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Umma%E2%80%93Lagash_war', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi',
      publisher: 'Britannica',
    },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
    {
      url: 'https://web.archive.org/web/20261104223911/https://www.worldhistory.org/Mesopotamian_Warfare/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const lugalzagesi: EraFigure = {
  id: 'lugalzagesi',
  name: 'Lugalzagesi',
  role: 'Ruler of Umma',
  country: 'Umma',
  allegiance: 'Umma',
  note: 'One account calls him ensi, sacred king, of Umma, and dates the reign about 2375–2350. Another calls him ruler of Umma and king of Uruk, and dates the reign about 2358–2334, with his death about 2334.',
  bio: {
    primary: 'Lugalzagesi ruled Umma and then Uruk. He conquered Lagash in the time of Urukagina, who was left ruling only at Girsu.',
    secondary: 'Lugalzagesi began as ruler of Umma and became king of Uruk. He conquered Lagash while Urukagina ruled there, destroyed the city, and left Urukagina at Girsu. One account calls him the sacred king of Umma and names Kish among his conquests. Another says he annexed most of Lagash and that a lament accused him. The life they share is the Umma ruler who broke Lagash.',
    university: 'Lugalzagesi is the Umma ruler, later king of Uruk, who destroyed Lagash and defeated Urukagina. A biographical notice gives him the title of sacred king and says Lagash and Kish were his first conquests. A reign history says he annexed most of Lagash in the seventh year, while a lament from Lagash laid the ruin at his door and called him governor of Umma. A chronological study has him already king of Uruk, with Adab and Nippur, when he ruined Lagash and drove Urukagina back on Girsu. Dates given for the reign and the death do not agree, so none is chosen. The life is that conquest.',
  },
  sources: lugalzagesiLagash.sources,
};

export const naramSinLullubi: EraEvent = {
  id: 'naram_sin_lullubi',
  date: '-2254',
  precision: 'year',
  title: 'Naram-Sin defeats the Lullubi',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Akkad', 'Lullubi'],
  figures: ['naram_sin'],
  note: 'The stele account and a biographical notice both set the reign, and the stele, at about 2254–2218. The life of the king also prints about 2255–2218 and 2253–2198. The museum notice takes 2254–2218 from the king list and says no contemporary document confirms so long a reign. The year used here is 2254 BCE, the opening of the span the stele account and the biographical notice share. The fighting is not given a day inside that span. The biographical notice says the Lullubi were apparently subjugated. The stone was later carried from Sippar to Susa. That journey is not the battlefield, and no town is named for the fight in the Zagros.',
  levels: {
    primary: {
      cause: 'Naram-Sin, king of Akkad, led his army against the Lullubi, a mountain people of the Zagros.',
      what: 'He won, and the victory was carved on a stone stele that shows him climbing into their mountains.',
      consequence: 'Akkad set the triumph in stone. The stele is the record of his victory over the Lullubi.',
    },
    secondary: {
      cause: 'Naram-Sin of Akkad fought the Lullubi, hill people of the Zagros range. One account says they were apparently brought under him, and that he had the triumph carved. Another says the stone shows him leading the Akkadian army to victory over that mountain people. A museum account says the stele celebrates his triumph over the same people. The cause they share is his war on the Lullubi.',
      what: 'The king is shown high on the stone, with soldiers climbing and enemies fallen on the slope. One account calls the sculpture the monument of that subjection and dates his reign about 2254 to 2218. The stele’s own description uses those same years for the carving and says the army marches over the broken defenders. The museum account says he led his troops up the steep ground and crushed resistance. The shared course is a carved Akkadian victory over the Lullubi.',
      consequence: 'The triumph was published on the stele and kept as a royal monument. One account notes that the highlanders later recovered their independence, a sequel the others do not tell. The stone was afterwards carried off to Susa, which is a later journey, not the battle. Other reign dates are also printed, so the fighting is not pinned to a single year inside the span. What remains is the victory the stele records.',
    },
    university: {
      cause: 'The Lullubi of the Zagros were the enemy commemorated on Naram-Sin’s victory stone. A biographical notice says the Lullubi were apparently subjugated by him and that he had the triumph cut as a masterpiece, and it sets his reign at about 2254 to 2218. A description of the monument says it dates to approximately those years and that it depicts him leading Akkad’s army to victory over that mountain people. The museum that holds the stone says it celebrates his triumph over the Lullubi and that he led the troops over the steep slopes of their country. The war on that people is the cause all three describe.',
      what: 'The relief puts the king above his soldiers and above the fallen, climbing into the high ground. The monument description says the ordered ranks march over disordered defenders who flee, beg, or lie trampled, and that his horned helmet marks a claim to stand with the gods. The museum account says resistance was crushed on the slopes and that the carving pairs a victory march with the rise of a sovereign. The biographical notice calls the same sculpture the memorial of the subjection. No day of battle is given. The action in common is the victory over the Lullubi cut on that stele.',
      consequence: 'Akkad made the success permanent by carving and displaying the stele. The biographical notice adds that the Lullubi soon regained their independence, which the other accounts do not repeat, so that sequel is not asserted. The museum records that an Elamite king later hauled the stone from Sippar to Susa, a removal centuries after the fight and not part of the campaign. Further reign figures appear on a life of the king and are not the span used here. The result they share is the monument of Naram-Sin’s victory over the Lullubi.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Victory_Stele_of_Naram-Sin', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260518182726/https://www.britannica.com/biography/Naram-Sin',
      publisher: 'Britannica',
    },
    {
      url: 'https://web.archive.org/web/20121117014831/http://www.louvre.fr/en/oeuvre-notices/victory-stele-naram-sin',
      publisher: 'Louvre',
    },
  ],
};

export const naramSin: EraFigure = {
  id: 'naram_sin',
  name: 'Naram-Sin',
  role: 'King of Akkad',
  country: 'Akkad',
  allegiance: 'Akkad',
  note: 'The stele account and the biographical notice share about 2254–2218. The king’s life also prints about 2255–2218 and 2253–2198. The museum notice says the king list’s length is not confirmed by a contemporary document.',
  bio: {
    primary: 'Naram-Sin was king of Akkad. He defeated the Lullubi of the Zagros, and the victory was carved on his stele.',
    secondary: 'Naram-Sin ruled Akkad and led the army that beat the Lullubi, a mountain people of the Zagros. The victory was cut on a stele that shows him climbing above fallen enemies. One account dates the reign about 2254 to 2218 and calls the stone the memorial of their subjection. Another dates the carving to the same years. The life they share is the king and that carved victory.',
    university: 'Naram-Sin, king of Akkad, is the ruler whose victory over the Lullubi of the Zagros was carved on the stele that bears his name. A biographical notice says the Lullubi were apparently subjugated by him and sets the reign at about 2254 to 2218. A description of the stone uses that span, shows him leading the army over the defeated, and reads the horned helmet as a claim to divine rank. The museum that keeps the stele says it celebrates the triumph and that he crushed resistance on the mountain slopes. Other figures for the length of the reign are also printed, so the life does not choose a single year inside the span. What the pages share is his kingship and the Lullubi victory on the stone.',
  },
  sources: naramSinLullubi.sources,
};

export const urElam2004: EraEvent = {
  id: 'ur_elam_2004',
  date: '-2004',
  precision: 'year',
  title: 'Elam overthrows Ur',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Elam', 'Ur'],
  figures: ['ibbi_sin'],
  note: 'One account says the kingdom was destroyed around 2004 by an Elamite army, and also that the fatal blow was about 2004 or 2000 and that the sequence is poorly understood, being drawn mainly from later writing. Another says the dynasty lasted about 2112 to about 2004 and that the Elamites overthrew it, an event remembered in dirges and omen texts. The year used here is 2004 BCE, the end both print. No day is stated. A single Elamite king is not named by both, so none is named.',
  mapNote: 'Ur, the seat of the Third Dynasty, is the mound of Tell el-Muqayyar, which an Elamite army destroyed at the end of that kingdom.',
  levels: {
    primary: {
      cause: 'The Elamites rose against the Third Dynasty of Ur, the kingdom that had held their country.',
      what: 'An Elamite army destroyed the city of Ur. That blow ended the Third Dynasty.',
      consequence: 'Ur fell to Elam. The dynasty that had ruled from that city was overthrown.',
    },
    secondary: {
      cause: 'Ur under its Third Dynasty had held sway toward Elam. One account says Shulgi’s house made a virtual conquest there, and that the Elamites afterwards rebelled. Another says the kings of Ur controlled the plain around Susa, while wars with the eastern lands kept breaking out, until a new power in Elam struck Ur. The cause they share is that Elamite rising against Ur.',
      what: 'An Elamite army destroyed the kingdom of Ur and overthrew the dynasty. One account places the end of the dynasty about 2004 and says the overthrow was long remembered in dirges and omen texts. The other says the destruction came about 2004, and that the dynasty of Shimashki, then ruling in Elam, dealt the final blow. The shared course is the Elamite destruction of Ur at the dynasty’s end.',
      consequence: 'The Third Dynasty was finished and Ur was ruined by the Elamite attack. One account remembers the fall in dirges and omen writing rather than in a battle diary. The other says the exact order of the collapse is poorly understood and also prints a wider date beside 2004, so no day is taken. Ibbi-Sin is named among the kings of the dynasty that fell. The result they share is the Elamite overthrow of Ur.',
    },
    university: {
      cause: 'Elam, long pressed by the kings of the Third Dynasty, turned on Ur. A notice of Shulgi’s reign says he virtually conquered Elam and that the Elamites later rose in rebellion and overthrew the dynasty, an event remembered in Mesopotamian dirges and omen texts. A history of the dynasty says Ur controlled Susiana, around Susa, and fought recurring wars with Anshan and other eastern lands, until the Shimashki dynasty took power in Anshan and Elam. Those two framings differ in detail. The cause in common is Elam’s rising against the kingdom of Ur.',
      what: 'The kingdom was destroyed by an Elamite army, and the dynasty fell. The Shulgi notice sets the dynasty’s century at about 2112 to 2004 and names Ibbi-Sin among its kings. The dynastic history says the destruction came around 2004, calls Ibbi-Sin a king near the end, and credits Shimashki and Elam with the final blow. Neither page gives a shared order of battle or a named Elamite general. The action they describe together is the Elamite overthrow of Ur as that dynasty closed.',
      consequence: 'Ur ceased to be the seat of the Third Dynasty, and Elam had overthrown it. The Shulgi notice leaves the memory in dirges and omens, so the telling does not borrow a scene from those poems. The dynastic history adds that the sequence is poorly understood and is drawn largely from later writing, and it also offers 2004 beside 2000, so the narrative keeps the end at about 2004, the year both pages print, and states no day. The result that stands is the fall of Ur to an Elamite army.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260215030107/https://www.britannica.com/biography/Shulgi',
      publisher: 'Britannica',
    },
    {
      url: 'https://en.wikipedia.org/wiki/Ur',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/20261116231901/https://www.britannica.com/place/Ur',
      publisher: 'Britannica',
    },
  ],
};

export const ibbiSin: EraFigure = {
  id: 'ibbi_sin',
  name: 'Ibbi-Sin',
  role: 'King of Ur',
  country: 'Ur',
  allegiance: 'Ur',
  note: 'One account dates him about 2028–2004 and calls him a king near the end. The other names him among the kings of a dynasty dated about 2112–2004 and does not print that personal span. The Elamite overthrow is remembered in dirges in one account, and the order of the fall is called poorly understood in the other.',
  bio: {
    primary: 'Ibbi-Sin was a king of Ur in the Third Dynasty. An Elamite army destroyed that kingdom and overthrew the dynasty.',
    secondary: 'Ibbi-Sin ruled Ur under the Third Dynasty, the house an Elamite army destroyed. One account names him with the kings of a dynasty that lasted until about 2004 and was overthrown by the Elamites. The other calls him a king near the end and dates the destruction about 2004. The life they share is that kingship at Ur and the fall of his dynasty to Elam.',
    university: 'Ibbi-Sin is named among the kings of the Third Dynasty of Ur, the kingdom an Elamite army destroyed. A notice of the dynasty sets that house at about 2112 to 2004 and says the Elamites overthrew it. A history of the same house calls him a king near its end and places the destruction around 2004, while warning that the order of the collapse is poorly understood. His personal reign is not dated here, because the two accounts do not print the same span for it. The life is his kingship at Ur and the Elamite end of the dynasty.',
  },
  sources: urElam2004.sources,
};

const lugalzagesiLagashPlace: EraLine = {
  id: 'lugalzagesi_lagash_place',
  name: 'Lagash',
  from: '-2350',
  to: '-2350',
  domain: 'land',
  mover: 'Umma',
  summary: 'Lugalzagesi of Umma destroyed Lagash, and Urukagina was left ruling at Girsu.',
  waypoints: [{ name: 'Lagash', lat: 31.418842, lng: 46.4114032 }],
  sources: lugalzagesiLagash.sources,
};

const urElamPlace: EraLine = {
  id: 'ur_elam_place',
  name: 'Ur',
  from: '-2004',
  to: '-2004',
  domain: 'land',
  mover: 'Elam',
  summary: 'An Elamite army destroyed Ur and overthrew the Third Dynasty at the end of its rule.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: urElam2004.sources,
};

export const ANTIQUITY_2600_2000_EVENTS: EraEvent[] = [
  enmetenaUrlumma,
  lugalzagesiLagash,
  naramSinLullubi,
  urElam2004,
];

export const ANTIQUITY_2600_2000_FIGURES: EraFigure[] = [enmetena, lugalzagesi, naramSin, ibbiSin];

export const ANTIQUITY_2600_2000_LINES: EraLine[] = [lugalzagesiLagashPlace, urElamPlace];

export const ANTIQUITY_2600_2000_LINKS: EraLink[] = [
  { lineId: 'lugalzagesi_lagash_place', eventId: 'lugalzagesi_lagash', at: 0 },
  { lineId: 'ur_elam_place', eventId: 'ur_elam_2004', at: 0 },
];
