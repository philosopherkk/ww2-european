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
  mapNote: 'The point carries the ancient name Umma, after the mound town of the god Shara whose rulers quarrelled with Lagash; which modern mound it is, Tell Jokha or Umm al-Aqarib, the accounts do not settle.',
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

export const naramSinDeified: EraEvent = {
  id: 'naram_sin_deified',
  date: '-2240',
  precision: 'year',
  title: 'Naram-Sin proclaimed god of Akkad',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Akkad'],
  figures: ['naram_sin'],
  note: 'The claim itself is printed by both, Britannica that the Akkadian king Naram-Sin, who ruled about 2254 to about 2218, prefixed the sign for divinity before his name and was officially a god, and Wikipedia that he became God of Akkad, the capital, and was worshipped as such, with the Bassetki Statue recording that his city asked the great gods for this and erected his temple in the midst of Akkade. Wikipedia alone carries the clock and the order, and its own pages do not agree on the reign, printing about 2255 to about 2218 in one place and lists of 2253 to 2198 and 2261 to 2206 in another, so the year given here is taken from the sequence rather than from a dated proclamation: the deification came after the revolt at the start of the reign and before the northern campaigns, and Britannica dates one of those campaigns, the attack on Ebla, to about 2240. The poem about what followed is named differently by the two, Wikipedia calling it the Curse of Akkad or Curse of Agade and Britannica The Fall of Akkad, and Wikipedia adds that it is historical fiction composed within the scholarly circles of a sanctuary, while Britannica says the blame laid on the ruler by later writers is wrongly attributed. So the curse is told here as what the poem says, Enlil answering the destroyed temple of Nippur, which only Wikipedia names. The idea that the honours were copied is one-sided too: Britannica records the same usage among the kings of the Third Dynasty of Ur, and Wikipedia says nothing of it here. Akkad is the settlement both families connect to the claim, but no mound has given up the city, so the card carries no point.',
  mapNote: 'Akkad housed the cult. The star-sign entered the royal name there, the Bassetki text plants a temple to the god-king in the midst of the capital, and the reckoning later shifts to Nippur, where Enlil defended his Ekur. No mound has yielded the city itself, so nothing pins this claim to a spot.',
  levels: {
    primary: {
      cause: 'Early in his reign a vast coalition of Sumerian cities rose against Akkad. Naram-Sin broke it in battle and flooded Kish. The victory left him master of a sprawling, fragile realm that needed a new bond of loyalty.',
      what: 'The citizens of Akkad asked the great gods to make their king a god of their city. Scribes set a star before his name, sculptors crowned him with the horned cap of divinity, and builders raised him a temple in the capital.',
      consequence: 'Kings of Ur later copied the divine name. Sumerian poets told the collapse of Akkad as revenge by Enlil, whose temple at Nippur the god-king had destroyed.',
    },
    secondary: {
      cause: 'The empire Naram-Sin inherited reached from the highlands to the Gulf yet leaned on garrisons and personal loyalty. His first years brought a general revolt, a coalition of city-states led from Kish and Uruk and joined by Nippur. He crushed the uprising after several battles, then razed the rebel towns and drowned Kish under diverted water. Out of this survival crisis grew a program of reform, and its centerpiece was the king himself.',
      what: 'The Bassetki Statue records the citizens of Akkad petitioning eight gods in their own sanctuaries to grant divine rank to the man who had saved their city. Once consent arrived, they built a temple to him in the heart of Akkad. An unspoken star-sign now preceded his name in writing; carvings gave him the horned tiara, the sure mark of godhead, and priests installed a cult that offered rites to a living sovereign.',
      consequence: 'A later age recast the god-king as tragedy. A Sumerian poem tells how Enlil withdrew favour, how a dream of doom left Naram-Sin mute for seven years, and how the king, denied omens, clenched his fist at the Ekur and moved to destroy it. Enlil answered with Gutian hordes. Copies kept the poem alive, and late Babylonian kings still repaired the temple of Ishtar that Naram-Sin raised at Akkad.',
    },
    university: {
      cause: 'The reign sits between roughly 2254 and 2218 in the middle chronology, with rival spans of 2253 to 2198 and 2261 to 2206, and its internal order stays unsettled: the Great Revolt, the foreign campaigns, and the adoption of divinity cannot be sequenced with confidence. One school places the royal cult after the revolt and reads the first appearance of the divine determinative in dated inscriptions as a watershed, an inference rivals judge unreliable. What remains clear is the inheritance, a kingdom holding all of Lower Mesopotamia yet weakly structured beyond the plain, held by garrisons, trade routes, and the persona of its king. The Syrian campaigns that reached Ebla near 2240 came after the cult began.',
      what: 'Three streams of evidence mark the change. Dated texts begin writing the royal name under DINGIR, the silent star-determinative otherwise reserved for gods. Statues and reliefs dress the king in the horned tiara, standard iconography of godship. The Bassetki inscription, whose later copies hung in the temple of Enlil at Nippur, narrates a civic petition running from Inana at Eana to Nergal at Kutha, then the erection of the royal temple in the midst of Akkad. Steinkeller argues that rituals performed for a living ruler carried more weight than private conviction: the cult manufactured a socio-political reality in which the king stood lawfully above everyone. The epithet dannum, earlier borne only by the deified hero Gilgamesh, framed the same claim in words.',
      consequence: 'Divine honours outlived the dynasty, since the rulers of the Third Dynasty of Ur prefixed the same star-sign to their names. Sumerian letters recast the god-king as the archetypal offender. The poem modern scholarship names the Curse of Akkad, composed within scholarly circles of the Ekur in the late third millennium, makes his fate a warning to the Ur III court, and its Gutian hordes became the accepted story of the empire end. Nabonidus rebuilt the temple of Shamash at Sippar and the temple of Ishtar at Akkad that the king had founded. Specialists read the epic as historical fiction, yet for how later Mesopotamia weighed kingship, ambition, and divine anger, it remains the fullest verdict on him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Naram-Sin_of_Akkad', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Naram-Sin', publisher: 'Britannica' },
  ],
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
  mapNote: 'The stele records a victory in the Zagros, not at a town both accounts name as the field.',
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

export const sargonLugalzagesi: EraEvent = {
  id: 'sargon_lugalzagesi',
  date: '-2334',
  precision: 'year',
  title: 'Sargon captures Lugalzagesi',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Akkad', 'Uruk'],
  figures: ['sargon', 'lugalzagesi'],
  note: 'One account opens Sargon’s reign about 2334 BCE and quotes an inscription that says he captured Lugal-zage-si, king of Uruk, in battle. The other says Lugalzagesi, king of Uruk, lost his empire to the ascendant dynasty of Sargon after about twenty-five years of rule. The year used here is about 2334 BCE, the opening of Sargon’s reign in the chronicle. No day is stated. The march of the captive to Nippur is told on one side only.',
  mapNote: 'Uruk is the city of Lugalzagesi’s kingship; one account equates it with modern Warka in Iraq.',
  levels: {
    primary: {
      cause: 'Sargon of Akkad marched against Lugalzagesi, who had united Sumer and ruled from Uruk.',
      what: 'Sargon defeated Lugalzagesi and captured the king of Uruk in battle, taking him prisoner.',
      consequence: 'Lugalzagesi lost his united Sumerian empire, and Akkad began to hold southern Mesopotamia.',
    },
    secondary: {
      cause: 'Lugalzagesi had first ruled Umma and then become king at Uruk, gathering Ur, Uruk, and other Sumerian cities under him before Sargon of Akkad rose in the north. One account says Sargon confronted and defeated Lugalzagesi, king of Uruk, and took the city. The other says that after reigning about twenty-five years Lugalzagesi lost his empire to the ascendant dynasty of Sargon, ruler of Akkad. The cause they share is Sargon’s war on that united Sumerian kingship.',
      what: 'Lugalzagesi was beaten and taken. One account says the walls of Uruk were razed and the defeated king was brought prisoner to Nippur. Another describes the same man as king of Uruk who had overcome Ur and then lost everything to Sargon. The march to Nippur is told on one side only, so it is not drawn on the map. The action both affirm is the capture of Lugalzagesi, king of Uruk, in battle.',
      consequence: 'The wide Sumerian kingship Lugalzagesi had built did not outlast the defeat. One account treats the triumph as the founding step of the Akkadian Empire. The other stops at the transfer of power to Sargon’s house. Those wider claims differ in wording. The year used here is about 2334 BCE, the opening of Sargon’s reign in the account that names the capture. What remains is the fall of Lugalzagesi and Akkad’s rise.',
    },
    university: {
      cause: 'Southern Mesopotamia had seen Lugalzagesi gather Lagash, Kish, Ur, and Uruk before Sargon of Akkad attacked him. A biography of the defeated ruler says he was ensi of Umma, then king of Uruk, and that after uniting all of Sumer he lost the empire to Sargon of Akkad. A chronicle of the victor says Sargon confronted Lugal-zage-si, king of Uruk, who ruled the land of Sumer, and defeated him. The spelling of the name and the list of earlier conquests are not identical, yet both place the clash between Sargon and the king of Uruk.',
      what: 'The fight ended with Sargon’s victory and Lugalzagesi’s capture. The chronicle quotes a royal inscription that says Sargon captured Lugal-zage-si, king of Uruk, in battle and led him in a neck stock to Enlil’s sanctuary at Nippur. The biography does not narrate the battle but says the empire passed to Sargon after twenty-five years of rule. The neck stock, the sanctuary, and the length of the reign appear on one side or the other, not together. The course they share is the defeat and capture of Lugalzagesi at Uruk.',
      consequence: 'Akkad could claim the cities Lugalzagesi had held. The chronicle goes on to Sargon’s wider conquests and the building of Agade. The biography ends with the shift to Sargon’s dynasty. No single year of the battle is printed by both, so the account keeps about 2334 BCE, the start of Sargon’s reign in the chronicle. The durable result is the overthrow of Lugalzagesi’s Sumerian empire and the establishment of Akkadian power.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi',
      publisher: 'Britannica',
    },
  ],
};

export const sargon: EraFigure = {
  id: 'sargon',
  name: 'Sargon',
  role: 'King of Akkad',
  country: 'Akkad',
  allegiance: 'Akkad',
  note: 'One account opens his reign about 2334 BCE. The other calls him one of the earliest of the world’s great empire builders.',
  bio: {
    primary: 'Sargon founded the Akkadian Empire. He defeated Lugalzagesi, king of Uruk, and captured him in battle.',
    secondary: 'Sargon was ruler of Akkad who built the region’s first Semitic dynasty. He conquered southern Mesopotamia and defeated Lugalzagesi, king of Uruk, who had united Sumer. One account says he captured Lugal-zage-si in battle. The other says Lugalzagesi lost his empire to Sargon’s ascendant dynasty. The life they share is the founder of Akkad and the victor over Lugalzagesi.',
    university: 'Sargon of Akkad is the ruler the chronicle credits with defeating and capturing Lugal-zage-si, king of Uruk, and the man the biography of Lugalzagesi names as the Semitic ruler who took over his empire. One account opens his reign about 2334 BCE and treats the victory as the step that brought Sumer under Akkadian control. The other measures Lugalzagesi’s reign at about twenty-five years before that transfer of power. No day of the battle is shared, so the life keeps the reign’s opening, about 2334 BCE, and the victory over Lugalzagesi.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Sargon', publisher: 'Britannica' },
  ],
};

export const utuHengalGuti: EraEvent = {
  id: 'utu_hengal_guti',
  date: '-2119',
  precision: 'year',
  title: 'Utu-hengal defeats the Gutians',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Uruk', 'Gutium'],
  figures: ['utu_hengal'],
  note: 'One account dates the reign about 2119 to 2112 BCE and spells the defeated king Tirigan. The other credits Utu-hegal of Uruk with vanquishing Tiriqan and two generals. The battlefield is unknown in the chronicle. The year used here is about 2119 BCE, the opening of his reign in that chronicle.',
  mapNote: 'Utu-hengal ruled at Uruk; one account equates that city with modern Warka in Iraq.',
  levels: {
    primary: {
      cause: 'Utu-hengal of Uruk led the cities of Sumer against Tirigan, the last Gutian king.',
      what: 'Utu-hengal was victorious in the fighting and overthrew Gutian rule over southern Mesopotamia.',
      consequence: 'Gutian dominion over the Sumerian cities ended, and Utu-hengal became king of Sumer at Uruk.',
    },
    secondary: {
      cause: 'After Akkadian and Gutian years, the cities of Sumer rose against Gutian rule. Utu-hengal was governor of Uruk who led that revolt. One account says he led the cities of Sumer against the last Gutian king Tirigan. The other credits Utu-hegal of Uruk with overthrowing Gutian rule by vanquishing their king Tiriqan along with two generals. The spelling of the defeated king’s name differs. The cause they share is that Sumerian rising against Gutian kingship.',
      what: 'Tirigan was beaten and forced from power. One account says the battle was at an unknown location, after which the Gutian king fled and was later made to leave Sumer. The other does not name a battlefield but says the king and two generals were vanquished. A victory stele describes Tirigan with his feet in fetters, but the town of the fight is not fixed by both. The course they affirm is a Sumerian victory that ended Gutian rule.',
      consequence: 'Utu-hengal ruled Sumer from Uruk and prepared the way for the next dynasty. One account says his governor at Ur, Ur-Nammu, would found the Third Dynasty after his death. The other says he called himself lord of the four quarters. Those details are not all shared. The year kept is about 2119 BCE, the opening of his reign in the account that gives dates. What stands is the expulsion of the Gutians and Utu-hengal’s kingship at Uruk.',
    },
    university: {
      cause: 'Gutian kings had dominated southern Mesopotamia for generations when Utu-hengal of Uruk took the lead in a Sumerian revolt. A history of Mesopotamia says Utu-hegal of Uruk is given credit for having overthrown Gutian rule by vanquishing their king Tiriqan along with two generals. A chronicle of the same ruler says he was governor of Uruk who revolted against the Gutian kings and led the cities of Sumer against the last Gutian king Tirigan. The offices named differ, yet both describe a war of liberation led from Uruk.',
      what: 'The Gutian dynasty fell before Utu-hengal’s armies. The chronicle places the fight at an unknown location, records victory, and follows Tirigan’s flight. The history stops at the vanquishing of Tiriqan and his generals. Neither page prints a shared battlefield name, so no march is drawn. A royal inscription on stone tells of fetters on Tirigan’s feet, but that text alone does not supply coordinates. The action in common is the defeat of the last Gutian king and the end of Gutian rule.',
      consequence: 'Sumerian self-rule returned under Utu-hengal at Uruk. The chronicle says he re-established native kingship after two centuries of Akkadian and Gutian rule and died in an accident in the seventh year of his reign. The history reads his victory as the brief interruption before the Third Dynasty of Ur. Reign-length and manner of death are one-sided. Because the battlefield is not named alike, the event stays at Uruk. The result is the overthrow of the Gutians and Utu-hengal’s kingship.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Utu-hengal', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260311015638/https://www.britannica.com/biography/Utu-khegal',
      publisher: 'Britannica',
    },
  ],
};

export const utuHengal: EraFigure = {
  id: 'utu_hengal',
  name: 'Utu-hengal',
  role: 'King of Uruk',
  country: 'Uruk',
  allegiance: 'Uruk',
  note: 'One account writes Utu-Hengal and dates the reign about 2119 to 2112 BCE. The other writes Utu-hegal and spells the defeated king Tiriqan.',
  bio: {
    primary: 'Utu-hengal was king of Uruk. He led Sumer against the last Gutian king Tirigan and overthrew Gutian rule.',
    secondary: 'Utu-hengal ruled Uruk and led the cities of Sumer against Tirigan, the last Gutian king. One account says he was victorious after a battle at an unknown location. The other says he vanquished Tiriqan and two generals and overthrew Gutian rule. The spelling of the defeated king’s name is not the same in both. The life they share is the king of Uruk who ended Gutian dominion.',
    university: 'Utu-hengal is the Uruk ruler who ended Gutian rule over southern Mesopotamia. A chronicle styles him governor of Uruk who revolted against the Gutian kings and names Tirigan as the last Gutian king he defeated. A history of Mesopotamia credits Utu-hegal of Uruk with vanquishing Tiriqan and two generals. Neither account agrees on a battlefield town. His reign is dated from about 2119 BCE in the chronicle. The life is his kingship at Uruk and the victory that expelled the Gutians.',
  },
  sources: utuHengalGuti.sources,
};

export const urNammuDynasty: EraEvent = {
  id: 'ur_nammu_dynasty',
  date: '-2112',
  precision: 'year',
  title: 'Ur-Nammu founds the Third Dynasty',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Ur'],
  figures: ['ur_nammu'],
  note: 'One account says the dynasty was founded about 2112 BCE with Ur-Namma as founder. The other dates Ur-Nammu’s reign about 2112 to 2095 BCE as first king of the 3rd dynasty of Ur. Both use about 2112 BCE for the founding year.',
  mapNote: 'Ur is the mound of Tell el-Muqayyar, where Ur-Nammu founded the Third Dynasty about 2112 BCE.',
  levels: {
    primary: {
      cause: 'After Utu-hengal’s reign at Uruk, his governor Ur-Nammu took royal power at Ur.',
      what: 'Ur-Nammu founded the Third Dynasty of Ur about 2112 BCE and became its first king.',
      consequence: 'Ur became the seat of a new dynasty that would rule southern Mesopotamia for a century.',
    },
    secondary: {
      cause: 'Utu-hengal’s kingship at Uruk had broken Gutian power, and his officer at Ur was Ur-Nammu. One account says Utu-hengal died and that his governor Ur-Nammu founded the Third Dynasty of Ur. The other treats Ur-Nammu as first king of that dynasty, reigned about 2112 to 2095 BCE, after a brotherly tie to an earlier namesake is explained away. The cause they share is Ur-Nammu’s seizure of kingship at Ur.',
      what: 'The Third Dynasty of Ur was founded about 2112 BCE with Ur-Nammu as its first king. One account lists the dynasty as founded in that year with Ur-Namma as founder and Ur as its historic seat. The other calls him first king of the 3rd dynasty of Ur and dates his reign about 2112 to 2095 BCE. A law code is named in one history, but the founding year is what both print. The action is the establishment of that dynasty at Ur.',
      consequence: 'Southern Mesopotamia passed to the house of Ur-Nammu. One account says the dynasty lasted until about 2004 BCE. The other follows his building at Ur and Uruk. Those later years belong to other cards. The shared result is a new royal line at Ur, opened by Ur-Nammu about 2112 BCE.',
    },
    university: {
      cause: 'The fall of Gutian rule left a vacancy that Ur-Nammu filled from Ur. A chronicle of the Third Dynasty says it was founded about 2112 BCE with Ur-Namma as founder, and it places the founding after Utu-hengal’s reign at Uruk. A biography says Ur-Nammu was first king of the 3rd dynasty of Ur, reigned about 2112 to 2095 BCE, and published the earliest law code yet discovered in Mesopotamia. The law code is extra to the founding. The cause kept here is Ur-Nammu’s establishment of that dynasty.',
      what: 'Ur-Nammu became the first king of the Third Dynasty of Ur at about 2112 BCE. The dynasty chronicle gives that year as the date of foundation and names Ur as its seat. The biography agrees on his place as first king and on the span of the reign’s opening, while adding temple works at Ur and Uruk. No day within 2112 is printed. The course they describe together is the founding of the dynasty and Ur-Nammu’s kingship.',
      consequence: 'Ur governed the south through Ur-Nammu’s line for generations. One account sets the whole dynasty at about 2112 to 2004 BCE. The other mentions his ziggurat at Ur among later building, and praises the preservation of that work. The full century is not narrated here. The result that stands is the Third Dynasty of Ur, founded by Ur-Nammu about 2112 BCE, with Ur as its capital.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
};

export const urNammu: EraFigure = {
  id: 'ur_nammu',
  name: 'Ur-Nammu',
  role: 'King of Ur',
  country: 'Ur',
  allegiance: 'Ur',
  note: 'One account writes Ur-Namma as founder about 2112 BCE. The other dates the reign about 2112 to 2095 BCE.',
  bio: {
    primary: 'Ur-Nammu was first king of the Third Dynasty of Ur, founded about 2112 BCE at Ur.',
    secondary: 'Ur-Nammu founded the Third Dynasty of Ur and ruled from Ur. One account dates the dynasty from about 2112 BCE with him as founder. The other calls him first king of the 3rd dynasty of Ur and dates his reign about 2112 to 2095 BCE. He followed Utu-hengal’s generation in one chronicle. The life they share is the founder-king of that dynasty at Ur.',
    university: 'Ur-Nammu is the founder of the Third Dynasty of Ur at about 2112 BCE. A dynasty chronicle lists Ur-Namma as founder and Ur as the historic seat. A biography styles him first king of the 3rd dynasty of Ur, reigned about 2112 to 2095 BCE, and credits him with the earliest law code yet discovered in Mesopotamia, beside temple works at Ur. The law code is told on one side only. What both affirm is his kingship as the dynasty’s first ruler at Ur.',
  },
  sources: urNammuDynasty.sources,
};

const lugalzagesiLagashPlace: EraLine = {
  id: 'lugalzagesi_lagash_place',
  name: 'Umma to Lagash',
  from: '-2350',
  to: '-2350',
  domain: 'land',
  routeKind: 'march',
  mover: 'Umma',
  summary:
    'Lugalzagesi set out from Umma, destroyed Lagash, and left Urukagina ruling at Girsu.',
  waypoints: [
    { name: 'Umma', lat: 31.6686617, lng: 45.8875727 },
    { name: 'Lagash', lat: 31.418842, lng: 46.4114032 },
  ],
  sources: lugalzagesiLagash.sources,
};

const enmetenaUrlummaPlace: EraLine = {
  id: 'enmetena_urlumma_place',
  name: 'Umma',
  from: '-2400',
  to: '-2400',
  domain: 'land',
  mover: 'Lagash',
  summary:
    'Enmetena of Lagash beat Ur-Lumma in the field, and Ur-Lumma was killed after fleeing back to his capital Umma.',
  waypoints: [{ name: 'Umma', lat: 31.6686617, lng: 45.8875727 }],
  sources: enmetenaUrlumma.sources,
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

const sargonLugalzagesiPlace: EraLine = {
  id: 'sargon_lugalzagesi_place',
  name: 'Uruk',
  from: '-2334',
  to: '-2334',
  domain: 'land',
  mover: 'Akkad',
  summary: 'Sargon of Akkad defeated Lugalzagesi, king of Uruk, and captured him in battle.',
  waypoints: [{ name: 'Uruk', lat: 31.3231771, lng: 45.6384763 }],
  sources: sargonLugalzagesi.sources,
};

const utuHengalGutiPlace: EraLine = {
  id: 'utu_hengal_guti_place',
  name: 'Uruk',
  from: '-2119',
  to: '-2119',
  domain: 'land',
  mover: 'Uruk',
  summary: 'Utu-hengal of Uruk led Sumer against the last Gutian king and overthrew Gutian rule.',
  waypoints: [{ name: 'Uruk', lat: 31.3231771, lng: 45.6384763 }],
  sources: utuHengalGuti.sources,
};

const urNammuDynastyPlace: EraLine = {
  id: 'ur_nammu_dynasty_place',
  name: 'Ur',
  from: '-2112',
  to: '-2112',
  domain: 'land',
  mover: 'Ur',
  summary: 'Ur-Nammu founded the Third Dynasty of Ur about 2112 BCE and became its first king at Ur.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: urNammuDynasty.sources,
};

export const gudeaLagash: EraEvent = {
  id: 'gudea_lagash',
  date: '-2144',
  precision: 'year',
  title: 'Gudea succeeds Ur-Bau at Lagash',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Lagash'],
  figures: ['gudea'],
  note: 'One account gives a reign of about 2144 to about 2124 BCE and names Ur-Bau as his predecessor. The other prints no year for the accession, calls him likely a governor rather than an independent king, and names him a contemporary of Ur-Nammu of Ur III. One calls him an independent ruler of Lagash; the other reads him as under Guti control. The year used here, about 2144 BCE, is printed on one side only.',
  mapNote:
    'Lagash is the seat of Gudea’s rule; one account identifies the site with the modern mound of al-Hiba in southern Iraq.',
  levels: {
    primary: {
      cause: 'Ur-Bau, ruler of Lagash, died, and the governance of the city passed to his son-in-law Gudea.',
      what: 'Gudea became ruler of Lagash about 2144 BCE. He held the title ensi, the title of a governor, not the higher title of king.',
      consequence:
        'Under Gudea the city prospered and built, above all the great temple Eninnu of the god Ningirsu, whose ruins later made his name famous.',
    },
    secondary: {
      cause: 'The kingdom of Lagash had been raised again under Ur-Bau before Gudea. One account records that Gudea was the son-in-law of his predecessor Ur-Bau, married to his daughter, and took the rule of the city after him, placing the reign about 2144 to about 2124 BCE. The other account prints no year and simply styles him a ruler of Lagash, an important city in ancient Sumer, located in modern-day Iraq. Both agree the man governed that city.',
      what: 'Gudea held the title ensi, a word used for governors, while the true king’s title was lugal. One account says he likely served as a governor rather than an independent king, nominally under the control of the Guti people. Another describes him as reigning over Lagash and its surrounding region. The office they agree on is the governance of Lagash by Gudea.',
      consequence:
        'The rule became famous for building. One account credits him with the reconstruction of the Eninnu temple and an extensive program of temple construction across his realm. The other records inscribed objects by the thousand from his kingdom, many of them statues of himself, dug up in modern times at the mounds of the region. The works both describe kept his name alive for centuries.',
    },
    university: {
      cause: 'The revived kingdom of Lagash placed a series of ensis over the city, and the chronology of Gudea’s accession is argued. One account gives a reign of about 2144 to about 2124 BCE, names Ur-Bau as predecessor, and reaches the throne through marriage to Ur-Bau’s daughter Ninalla. The other account prints no year, calls Gudea a contemporary of Ur-Nammu of Ur III, and reads his office as likely a governor under Guti control. The transfer of power itself is told on one side only; what both affirm is Gudea ruling at Lagash in this window.',
      what: 'The title was ensi, a governor’s style, since the name of true king was lugal. One account presents Gudea as a ruler who nonetheless reigned independently over Lagash and its region, able to make offerings at Nippur and set up statues in distant cities. The other reads him as likely a governor rather than an independent king under Guti overlordship. The two pull in opposite directions on sovereignty. Neither denies that he commanded vast temple-building resources and left inscriptions by the thousand.',
      consequence:
        'The reign stands as a high point of Sumerian temple culture, and both accounts carry the statues: one describes diorite figures recovered from the mounds of the kingdom and now in the Louvre; the other prints the same material as a diorite statue of Gudea of Lagash in the Louvre with a Sumerian inscription. The rebuilding of the Eninnu for Ningirsu is described on both sides. The house did not outlast it by much: his son and successor Ur-Ningirsu II is named on one side, and the power of Lagash faded as the Third Dynasty of Ur grew nearby.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gudea', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gudea',
      publisher: 'Britannica',
    },
  ],
};

export const gudea: EraFigure = {
  id: 'gudea',
  name: 'Gudea',
  role: 'Ensi of Lagash',
  country: 'Lagash',
  allegiance: 'Lagash',
  note: 'One account gives a reign of about 2144 to about 2124 BCE. The other calls him a ruler of Lagash known above all for temple building.',
  bio: {
    primary:
      'Gudea ruled the city of Lagash as its ensi, a governor’s title, about 2144 BCE. He rebuilt the great temple Eninnu and left hundreds of statues of himself.',
    secondary:
      'Gudea was an important ruler of the city of Lagash in ancient Sumer. One account says he was the son-in-law of his predecessor Ur-Bau and reigned about 2144 to about 2124 BCE. The other calls him likely a governor rather than an independent king, famous for the reconstruction of the Eninnu temple and an extensive program of temple construction. The life they share is the ensi who made Lagash a seat of Sumerian temple culture.',
    university:
      'Gudea took the title ensi, the style of a governor rather than the lugal who claimed kingship. One account dates his reign about 2144 to about 2124 BCE, makes him the son-in-law and heir of Ur-Bau, and names his son Ur-Ningirsu II as successor; it also concedes that he reigned as an independent ruler over Lagash and its surrounding region. The other reads him as likely a governor under Guti control and a contemporary of Ur-Nammu of Ur III. The building they both record is the decisive fact: the reconstruction of the Eninnu temple for Ningirsu, an extensive program of temple construction, and the diorite statues with Sumerian inscriptions that later excavations carried to the Louvre and made his name a byword for Sumerian art.',
  },
  sources: gudeaLagash.sources,
};

const gudeaLagashPlace: EraLine = {
  id: 'gudea_lagash_place',
  name: 'Lagash',
  from: '-2144',
  to: '-2144',
  domain: 'land',
  mover: 'Lagash',
  summary:
    'Gudea became ensi of Lagash about 2144 BCE and governed the city and its territory from there.',
  waypoints: [{ name: 'Lagash', lat: 31.418842, lng: 46.4114032 }],
  sources: gudeaLagash.sources,
};

export const ishbiErraIsin: EraEvent = {
  id: 'ishbi_erra_isin',
  date: '-2017',
  precision: 'year',
  title: 'Ishbi-Erra founds the dynasty of Isin',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Isin'],
  figures: [],
  note: 'One account dates the founding to about 2017 BC and the other prints a reign beginning c. 2018 BC, a year earlier; the spread is not resolved, so the founding stands at c. 2017 BC. The seizure by Ibbi-Sin’s eighth year, when regnal year-names began, is printed on one side only, as is the origin at Mari. The Elamite capture of Ur itself belongs to another card’s day.',
  mapNote: 'Isin, on the middle Euphrates south of Babylon, where Ishbi-Erra founded a dynasty about 2017 BC; its first kings claimed authority over Ur to the south.',
  levels: {
    primary: {
      cause: 'By the reign of Ibbi-Sin of Ur, Elam was at war with the kingdom and a rival was rising among its own officials.',
      what: 'About 2017 BC Ishbi-Erra gained control of Isin and began dating the years by his own names, founding the dynasty of Isin.',
      consequence: 'The dynasty of Isin lasted over two centuries, and its first kings claimed authority over Ur to the south.',
    },
    secondary: {
      cause: 'The Third Dynasty of Ur ended under Ibbi-Sin, who was waging war in Elam when an ambitious rival stepped forward. That rival, Ishbi-Erra, came from Mari and had served the kings of Ur. As the war pressed, he made his move at Isin. Both accounts open with the same frame: a kingdom overextended in war, and a high official planting his own flag in a city of that kingdom.',
      what: 'The takeover is dated in the accounts to about 2017 BC, near the end of Ur’s third dynasty. One account says Ishbi-Erra wrested control of Isin by Ibbi-Sin’s eighth year and began assigning his own regnal year-names, the mark of a ruler in practice. It also prints a reign beginning c. 2018 BC, a year earlier than the founding date the other account gives, so the count is kept to one place: the dynasty of Isin founded by Ishbi-Erra. His origin at Mari sits on these same pages.',
      consequence: 'The new dynasty of Isin lasted over two centuries. Its first five rulers, a line of Amorite kings, claimed authority over the city of Ur to the south, the old capital whose dynasty had just failed. The fall of Ur itself is another day’s story. What remains here is Ishbi-Erra’s founding of Isin and the long line that began with it.',
    },
    university: {
      cause: 'Two accounts frame the end of the Third Dynasty of Ur from different pages. One states that Ibbi-Sin was waging war in Elam when an ambitious rival came forward in the person of Ishbi-Erra from Mari, presumably a general or high official of the kingdom. The other prints the dynasty of Isin as founded by Ishbi-Erra, with a reign given from c. 2018 to c. 1985 BC, and places the practical seizure of Isin by Ibbi-Sin’s eighth year, when regnal year-names began. Details drawn from a single king-list or archive are not repeated by the other. The cause kept is the Elamite war, the official from Mari, and the city of Isin.',
      what: 'The shared action is the founding of the first dynasty of Isin by Ishbi-Erra near the end of Ur III rule. One account dates it about 2017 BC; the other prints a reign beginning c. 2018 BC and dates the effective break by Ibbi-Sin’s eighth year. The one-year spread between those printed figures is kept out of the shared story, so the founding stands as c. 2017 BC. Both accounts keep him an Amorite ruler of a line whose first five kings claimed authority over Ur to the south, and both name Mari as his origin. Letters, fortresses, and grain drawn from one chronicle are left there.',
      consequence: 'Each account carries the founding forward. One records that the First Dynasty of Isin lasted over two centuries. The other notes a line of Amorite rulers, the first five claiming authority over Ur to the south, and sets Ishbi-Erra beside the end of Ur itself, a fall whose own day and Elamite agents are told elsewhere. Those sequel campaigns and kings are not shared sentence for sentence, so they stay beyond this event. The outcome held here is the dynasty of Isin, founded by Ishbi-Erra, succeeding the old kingdom at the middle Euphrates.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ishbi-Erra', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Isin', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Ishbi-Erra', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const naplanumLarsa: EraEvent = {
  id: 'naplanum_larsa',
  date: '-2025',
  precision: 'year',
  title: 'Naplanum opens the dynasty of Larsa',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Larsa'],
  figures: [],
  note: 'The start of the reign, c. 2025 BC, is printed the same in both accounts; the close differs by a year (2004 against 2005 BC) and is not printed. One account notes that no contemporary year-names or inscriptions verify Naplanum as king, since Larsa seems to have remained part of Ibbi-Sin’s kingdom, while the other treats the dynasty as independent. A later Larsa narrative credits a successor with the open break from Ur; that act belongs to another day.',
  mapNote: 'Larsa, a southern city near the old kingdom’s archives, whose independent line was inaugurated by Naplanum about 2025 BC, a contemporary of Ishbi-Erra at Isin.',
  levels: {
    primary: {
      cause: 'As the Third Dynasty of Ur weakened, its provinces kept their own officials in office, and one of them rose at a southern city.',
      what: 'About 2025 BC a ruler named Naplanum began the line of Larsa, still recorded in the documents of Ur in his own time.',
      consequence: 'A long line of kings followed at Larsa, and its rival Isin was founded by his contemporary, Ishbi-Erra.',
    },
    secondary: {
      cause: 'The kingdom of the Third Dynasty of Ur still recorded Naplanum in its administrative texts while he governed at Larsa. In the same generation, Ishbi-Erra founded a rival dynasty at Isin, and the two cities grew up side by side as Ur’s power failed. Both accounts open with that moment: a provincial official at the edge of a failing kingdom, and a southern city whose line would begin under him.',
      what: 'One account calls Naplanum the first ruler of the city-state of Larsa, c. 2025-2004 BC, and prints the caution that no contemporary year-names or inscriptions verify him as king, since Larsa seems to have remained part of Ibbi-Sin’s kingdom. The other, writing of the city itself, calls the dynasty independent and inaugurated by a king named Naplanum, and later calls him a contemporary of Ishbi-Erra of Isin. The start of the reign agrees in both; the end year and the exact status do not, so only the beginning is kept.',
      consequence: 'Naplanum was succeeded at Larsa by a long line of kings, many of whom exercised great authority in Babylonia, and the city’s most prosperous period came under that dynasty. The later quarrels of Larsa with Isin, and the city’s final fall, belong to other days. What remains here is the inauguration of the line of Larsa about 2025 BC, under a ruler the documents of Ur still recorded as one of their own.',
    },
    university: {
      cause: 'Two narratives meet in the last generation of the Ur III realm. In the first, a city’s best era is tied to a free royal house begun by Naplanum, whose days ran from roughly 2025 to roughly 2005 BC, and a contemporary of his, Ishbi-Erra, is said to have opened a branch at rival Isin. The second works from king-lists and archives, naming Naplanum first ruler of that settlement yet warning that contemporary year-names and inscriptions are lacking, and that the place probably still sat inside Ibbi-Sin’s realm at the time. Both hold the same generation and the same southern locale. Kept as cause: a southern town starting its own house of rulers while the failing old realm still wrote its governors into documents.',
      what: 'The action held in common is Naplanum opening the Larsa house around 2025 BC, with the start year identical in both tellings. They differ at the close, 2004 BC against 2005 BC, so that end is left out of the common telling. They differ in status too: one plainly calls him first ruler of the settlement, while the other concedes the house its freedom yet notes missing contemporary records. A later local tradition credits a successor with an outright break from the north, and that deed belongs to another day. What the texts both support is Naplanum founding a house at Larsa while Isin too was founded.',
      consequence: 'Each text tracks the descendants of Naplanum. One has thirteen successors follow him, many wielding wide power across Babylonia, and says the place enjoyed its richest era under that house. The second runs the sequence on to later masters and their feuds with Isin and Babylon, which the first does not tell in matching sentences. Those expeditions and the eventual ruin of the town are left beyond this event. Held as outcome: the royal house at Larsa, begun near 2025 BC, rising while the house of Ishbi-Erra rose beside it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Naplanum', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Larsa', publisher: 'Encyclopaedia Britannica' },
  ],
};

const naplanumLarsaPlace: EraLine = {
  id: 'naplanum_larsa_place',
  name: 'Larsa',
  from: '-2025',
  to: '-2025',
  domain: 'land',
  mover: 'Larsa',
  summary: 'A ruler named Naplanum opened the independent line of Larsa about 2025 BC, still recorded in the documents of Ur.',
  waypoints: [{ name: 'Larsa', lat: 31.2826492, lng: 45.8546285 }],
  sources: naplanumLarsa.sources,
};

const ishbiErraIsinPlace: EraLine = {
  id: 'ishbi_erra_isin_place',
  name: 'Isin',
  from: '-2017',
  to: '-2017',
  domain: 'land',
  mover: 'Isin',
  summary: 'Ishbi-Erra gained control of Isin about 2017 BC and founded a dynasty lasting over two centuries.',
  waypoints: [{ name: 'Isin', lat: 31.8861061, lng: 45.2691131 }],
  sources: ishbiErraIsin.sources,
};

export const eshnunna2026: EraEvent = {
  id: 'eshnunna_2026',
  date: '-2026',
  precision: 'year',
  title: 'Eshnunna stops obeying the Third Dynasty of Ur',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Eshnunna'],
  figures: [],
  note: "Both accounts give the same sequence and only the longer one prints a year, so the break stands at c. 2026 BC. That account has the city lose its independence within a generation, when Ishbi-Erra of Isin defeated Subartu and set up Nur-ahum, while the shorter account leaves independence standing until Hammurabi took the city; both statements are in print and the card keeps them apart. The fifteen years reckoned for a state named Warum come from later copies of a local list, not from a narrated event. The law tablets that carry the city’s name were found at Abu Harmal near Baghdad, not at the city itself.",
  mapNote: "Both accounts put this at the same city in the Diyala valley, so the point sits at Eshnunna, now called Tell Asmar. Nothing is drawn to Ur or Isin: neither account gives an ordered march between them and the city, and the break with Ur was made by changing a calendar and a title.",
  levels: {
    primary: {
      cause: "The city of Eshnunna in the Diyala valley was governed for the Third Dynasty of Ur, and when that dynasty collapsed its own governor stopped obeying the south.",
      what: "Around 2026 BC the ruler Ituria’s son gave up the governor’s title and called himself king, and he swapped Ur’s calendar for a local one. Eshnunna then ruled itself.",
      consequence: "Eshnunna became one of the small independent kingdoms that took Ur’s place, keeping its own rulers and its own god until Babylon took the city centuries later.",
    },
    secondary: {
      cause: "Eshnunna sat in the Diyala valley north-west of Sumer and belonged to Ur’s world. The shorter account says the city was the seat of a governor during the Third Dynasty of Ur; the longer one names those governors, with Ituria in office late in the reign of Shu-Sin. The break came when Ur lost its outlying cities under Ibbi-Sin. The longer account dates the local step to 2026 BC, when Ituria’s son Šu-ilišu replaced the calendar of Ur with one of the city’s own and stopped styling himself governor.",
      what: "The change was made in titles and in reckoning rather than in battle. Šu-ilišu took the title of king and the epithet beloved of Tishpak, the god of the city, and rulers after him styled themselves the steward of Eshnunna on behalf of that god. The longer account then has the city hold out as an independent state for about fifteen years under the name Warum before Subartu seized it and probably expelled its ruler. Ishbi-Erra of Isin defeated Subartu and set up Nur-ahum, whose bricks name him governor of Eshnunna.",
      consequence: "The result was a Diyala kingdom with its own gods and its own dating, one of several that filled the space left by Ur, and the shorter account compresses this to one clause, that after the collapse of Ur the city became independent. Its later history is given the same way, conquest by Hammurabi of Babylonia and then decline. The longer account adds the device by which the city kept its identity, the stewardship of Tishpak, and records that a law code associated with Eshnunna was written down well before the code of Hammurabi.",
    },
    university: {
      cause: "The sources handle a political transition with no battle in it, and their asymmetry is the point. The shorter account supplies the framework in one sentence, a governor’s seat under the Third Dynasty of Ur and independence after that dynasty collapsed, while the longer one supplies dated internal evidence, a calendar substituted in 2026 BC, a change of title from ensi to lugal, and an epithet naming Tishpak. Those are administrative acts datable from local documents, so the episode shows how imperial collapse registered in a provincial town, and the two accounts agree on the sequence even though only one prints a year. The king list of Eshnunna is known from later copies, so the fifteen years of a state named Warum is a chronologist’s construction rather than a narrated event.",
      what: "Two difficulties belong to the reader rather than being smoothed away. The longer account states that Ishbi-Erra of Isin defeated Subartu in his ninth year and installed Nur-ahum, which ends Eshnunna’s independence within a generation under Isinite pressure, while the shorter account leaves independence standing until the Babylonian conquest centuries later; both statements are in print and they are not the same periodisation. The numbers differ in kind too, since about fifteen years for the state of Warum is calculated from year names, whereas the 2026 BC date rests on similar evidence read by another scholar. Excavation carries part of the weight: the Oriental Institute’s work at Tell Asmar established the sequence of occupation, and the two law tablets bearing the city’s name were found at Abu Harmal near Baghdad.",
      consequence: "The episode is used in two distinct literatures. Assyriologists treat it as one node in the chronology between Ur III and the Old Babylonian kingdom, where the date of Eshnunna’s independence fixes the relative chronology of Isin, Larsa and the Diyala, and where the law tablets found near Baghdad are read against the code of Hammurabi to trace earlier legal practice, a use the shorter account records when it says the differences between the two codes illuminate that development. Historians of imperial collapse read the same evidence differently, as the record of a provincial seat that kept its administrative vocabulary, its temple-building and its civic god after the centre that had appointed its governors disappeared, with the stewardship of Tishpak standing in for a claim to sovereignty its rulers declined to state as kingship for long.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Eshnunna", publisher: "Wikipedia" },
    { url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Eshnunna", publisher: "Encyclopaedia Britannica" },
  ],
};

const eshnunna2026Place: EraLine = {
  id: 'eshnunna_2026_place',
  name: 'Eshnunna',
  from: '-2026',
  to: '-2026',
  domain: 'land',
  mover: 'Eshnunna',
  summary: "The Diyala city of Eshnunna stopped reckoning by the calendar of Ur about 2026 BC and took its own title.",
  waypoints: [{ name: 'Eshnunna', lat: 33.4854617, lng: 44.7286194 }],
  sources: eshnunna2026.sources,
};

const ebla2240: EraEvent = {
  id: 'ebla_2240',
  date: '-2240',
  precision: 'year',
  title: 'Akkad burns the trading kingdom of Ebla',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Ebla', 'Akkadian Empire'],
  figures: ['naramSin'],
  note: 'One page dates the first burning of Ebla to c. 2300 BC and prints several rival theories for who did it; the other prints destruction by Naram-Sin of Akkad around 2240 BC. The card follows the second for the year and names the dispute in the higher tellings. Both pages give the same mound, Tell Mardikh in northwestern Syria, for the city.',
  mapNote: 'Ebla lies at the mound of Tell Mardikh in northwestern Syria; the article prints the coordinates of the site.',
  levels: {
    primary: {
      cause: 'Akkad was growing strong in Mesopotamia, and the rich trading city of Ebla in Syria stood in the path of its armies.',
      what: 'An Akkadian army came against Ebla and burned its palaces, and the great trading kingdom of northern Syria came to an end.',
      consequence: 'The kingdom vanished, and its language and its records stayed buried until modern digs read the mound of Tell Mardikh.',
    },
    secondary: {
      cause: 'Ebla rose in the fertile ridge west of the Orontes, about 33 miles southwest of Aleppo, and grew rich on farming and on the transit trade that crossed northern Syria. Caravans carried its linen and wool goods, its silver and its timber, between Mesopotamia, Egypt, Anatolia and Cyprus, and the city scribes kept treaties and letters with rulers far away. When one power gathered Mesopotamia under Akkad, that web brought the two into collision.',
      what: 'The end came in a burning: the palaces of Ebla went up in flames, and with them the kingdom that had dominated northern Syria for generations. The pages part on who struck the blow and when. One names Naram-Sin of Akkad and prints around 2240 BC; the other dates the first destruction to around 2300 BC and lists competing theories about the perpetrator, running from Mesopotamian rivals to the Akkadians themselves.',
      consequence: 'Ebla did not die at once; the town rose again under other masters and flourished once more before a final end. But the archive of the first kingdom was sealed that day in burnt and broken tablets, and when excavators opened them in 1975 at the mound of Tell Mardikh, they yielded a Semitic tongue older than most written records and a picture of a trade world nobody had read before.',
    },
    university: {
      cause: 'The story of Ebla matters because the mound rewrites the third millennium. Digs at Tell Mardikh from 1964 by the University of Rome under Paolo Matthiae brought out more than 17,000 cuneiform tablets and fragments in 1975, and the state archive they formed showed Eblaite, a western Semitic tongue, and a kingdom whose scribes wrote to Egypt, Iran and the Sumerian south. The wealth came from agriculture, from dependent towns, and from the toll of transit trade between Anatolia, Cyprus, Sumer and Egypt. Akkadian arms under Sargon and his successors pushed into the same corridor, and the dating quarrel over the burning — early chronologists once pressed it back toward 2500 BC — is itself a product of reading those tablets.',
      what: 'Against that background the burning looks less like one named deed than an argument between pages. The longer account prints the first destruction of Ebla at c. 2300 BC, with the palace archive baked in the fire, and gathers several theories about the perpetrator; the shorter states flatly that Ebla was destroyed by Naram-Sin around 2240 BC, the end of a dominion over northern Syria, Lebanon and the edge of Mesopotamia. The two agree on substance, an armed blow out of the Mesopotamian corridor ending the first kingdom, while they differ on the king name and on which turning of the century. The violence was thorough enough to fire the sun-dried clay.',
      consequence: 'Two legacies followed. Ebla itself was rebuilt and rebuilt again, a Middle Bronze town that perished later still, so the mound keeps several ages stacked; and the archive found near Aleppo in 1975 gave scholars their earliest large documentary kingdom in Syria and pushed back the written history of the Semitic tongues. What the burning destroyed, the clay kept, since one page credits the fire with baking the tablets whole. The ruins near Idlib are open to visitors, and a standing suggestion asks that UNESCO recognise the mound as a world heritage listing.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Ebla',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Ebla',
      publisher: 'Britannica',
    },
  ],
};

const ebla2240Place: EraLine = {
  id: 'ebla_2240_place',
  name: 'Tell Mardikh',
  from: '-2240',
  to: '-2240',
  domain: 'land',
  mover: 'Akkadian Empire',
  summary:
    'The Bronze Age kingdom of Ebla lay at the mound of Tell Mardikh in northwestern Syria, about 33 miles southwest of Aleppo, and its first kingdom ended in a burning under Mesopotamian arms.',
  waypoints: [{ name: 'Tell Mardikh', lat: 35.798, lng: 36.798 }],
  sources: ebla2240.sources,
};

const urukaginaLagash: EraEvent = {
  id: 'urukagina_lagash',
  date: '-2370',
  precision: 'year',
  title: 'Urukagina takes Lagash',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Lagash'],
  figures: [],
  note: "The year here is the chapter’s own spacing: one account prints a death in the 24th century, another a reign running in the 2370s and 2350s, and the chronology works with relative year-counts rather than absolute dates. That the inscriptions are a single reform or law code is denied by the account that edits them; they are short claim-lists in three recensions. The place of the recovered cones in a museum collection is printed by one account only.",
  mapNote: "Lagash proper is the mound of al-Hiba, while the inscriptions of Urukagina and the end of his reign belong to its capital Girsu, the mound called Tello; the point sits on the accepted Lagash row.",
  levels: {
    primary: {
      cause: "Lagash had been ruled for generations from its capital at Girsu, and after Lugalanda its ruler was Urukagina, who took in hand the sanctuaries and the dues of the state.",
      what: "He recorded what he had changed on clay cones buried at Girsu, and the short lists on them name the officials and the exactions he did away with.",
      consequence: "His reign ended when Lugalzagesi of Umma defeated him and sacked Lagash, leaving him the lesser title of king of Girsu.",
    },
    secondary: {
      cause: "The rulers of Lagash, resident at Girsu, left a continuous line from Urnanshe down to Urukagina, the first in Mesopotamia that yields a working chronology, because texts from the reigns of Enanatum, Enmetena, Enentarzi, Lugalanda and Urukagina are dated by regnal year. Rivalry with Umma runs through that whole history, and the quarrel over the Gu’edena plain had filled the earlier reigns. By the last of them the management of the sanctuaries and the exactions of officials had become the subject of the ruler’s own inscriptions.",
      what: "Those claims survive as short lists set into three related recensions, cut on foundation cones and a damaged plaque, mostly found at Girsu, and hard to read; one account states plainly that there is no solid evidence for a single reform or law code. What the lists do is name offices and levies and declare them ended. His titulature marks the turn of the reign: he was king of Lagash until he was defeated by Lugalzagesi in his seventh or eighth year, and after that he called himself king of Girsu, which implies a shrunken territory.",
      consequence: "The defeat left a lament and a list of the sanctuaries Lugalzagesi had despoiled, in which the guilt of the sacrilege is laid on the invader rather than on Urukagina. Administrative texts at Lagash run on into his tenth year and then stop. His kingdom passed into that of Umma, and Umma’s was destroyed a generation later by Sargon of Akkad, who took Lugalzagesi himself. The cones recovered at Girsu are in the Louvre in one account.",
    },
    university: {
      cause: "The dating of this reign is a technical question rather than a received date. Regnal-year counts give at least forty-three years from Enanatum I to the defeat of Urukagina, and since those counts are minima, the chronicle that works out the length of the dynasty prefers generation counting to arithmetic. Its dating conventions abbreviate the ruler as king of Lagash and then as king of Girsu, which is how the loss of territory is followed through the documents. One account prints a death in the 24th century, another a reign in the 2370s and 2350s, so the year used here sits a generation before the destruction of Lagash in this chapter’s dating rather than following either of them.",
      what: "The reform texts are both the evidence and the difficulty: three recensions with differing but related wording, a main version styling him king of Lagash and datable to the earlier part of the reign, a second confined to Girsu and its neighbours Tiras and Antasur, and a third on a damaged plaque, with new fragments still surfacing in field survey at the mound. Readings of individual entries differ widely, which is why the older treatment of these lists as statutes has been abandoned. His military history is thinner still: Lagash was besieged by Uruk three times between his fourth and sixth years, and the defeat by Lugalzagesi is known from a lament and from a tablet inventory of burned sanctuaries.",
      consequence: "Two consequences are firm. The change of title from king of Lagash to king of Girsu shows that the defeat cost him the city itself, and the same year-names fix the relative chronology of a dynasty’s end even while its absolute dates remain unsettled. The other consequence is historiographical: this reign became a favourite in the written history of law and social reform, and the newer reading of the inscriptions as claim-lists rather than legislation has quietly changed what the reign is taken to have meant.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Urukagina', publisher: 'Wikipedia' },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
};

const urukaginaLagashPlace: EraLine = {
  id: 'urukagina_lagash_place',
  name: 'Lagash',
  from: '-2370',
  to: '-2370',
  domain: 'land',
  mover: 'Lagash',
  summary:
    'Urukagina ruled Lagash from its capital Girsu, recorded his claims on clay cones there, and was defeated by Lugalzagesi in his seventh or eighth year.',
  waypoints: [{ name: 'Lagash', lat: 31.418842, lng: 46.4114032 }],
  sources: urukaginaLagash.sources,
};

export const rimushSumerRevolt: EraEvent = {
  id: 'rimush_sumer_revolt',
  date: '-2279',
  precision: 'year',
  title: 'Rimush reconquers the Sumerian cities',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Akkad', 'Sumer'],
  figures: [],
  note: "The year is not recorded. Wikipedia dates the reign c. 2279 to c. 2270 BC and the revolts belong to its opening years, while a single year-name, the year in which Adab was destroyed, survives for an unknown year of that reign. The longer account excerpted by Encyclopaedia Britannica says the surviving reports of Sargon’s son are full of battles fought in Sumer and Iran, as if there had never been a Sargonic empire. The tallies of killed and captives are royal claims set up in a monument, not a census. The city listed as KI.AN ki is thought to lie at Tell Shmet, and Adab, where the fighting was heaviest, has no accepted mound, so it is left unpinned.",
  mapNote: "Ur is pinned, the first city his inscription names among the revolts he crushed; Adab and Zabalam, where the fighting was heaviest, have no accepted mound, so nothing is drawn east of Ur.",
  levels: {
    primary: {
      cause: "Sargon died and the Sumerian cities rose against Akkad. His son Rimush had to take them back one by one.",
      what: "He retook Ur, Umma, Adab, Lagash, Der and Kazallu. At Adab and Zabalam his own inscription claims more than fifteen thousand men killed.",
      consequence: "The rebel governors lost their offices and their walls, and Akkad held Sumer for another generation under his brother and his nephew.",
    },
    secondary: {
      cause: "When Sargon died, the empire he had built in a single lifetime looked as though it had never existed. The governors of city after city in Sumer stopped reckoning by Akkad and made ready to fight, counting on the new king being young. Rimush had no year to settle in: he had to answer each rising before the next one joined it.",
      what: "His inscriptions list the cities returned to obedience, Ur, Umma, Adab, Lagash, Der and Kazallu, each held by a rebel governor. The bloodiest fighting he records lies at Adab and Zabalam, where he claims 15,718 men struck down and 14,576 taken captive, with Meskigala of Adab and Lugalgalzu of Zabalam captured and the walls of both cities pulled down.",
      consequence: "The rising was broken as a political act. Governors henceforth held their cities by Akkad’s leave, and with Sumer quiet the army could face east: campaigns against Elam and Marhashi fill the rest of the reign. A stone victory stele carries the day in carved register, an archer in a tufted garment above the fallen.",
    },
    university: {
      cause: "Akkad had bound the Sumerian city-states to a court on the middle Euphrates by force and marriage, and the binding was recent enough to dissolve at the first succession. The royal inscriptions show a reign shaped from its opening year by internal revolt rather than foreign war, and a single year-name for the destruction of Adab survives with no fixed year. Encyclopaedia Britannica notes of the surviving copies of his reports that they are full of battles fought in Sumer and Iran, as though there had never been a Sargonic empire. Every account is Akkadian and courtly, so the motives of the governors who rose are read from the charges brought against them.",
      what: "The engagement that can be followed most closely is the battle over Adab and Zabalam. The inscription offers a set-piece: 15,718 dead, 14,576 captives, the capture of Meskigala, governor of Adab, and Lugalgalzu, governor of Zabalam, then the demolition of both walls. A companion list names the cities brought back, Ur at their head, and one entry, KI.AN ki, is commonly placed at Tell Shmet, a site still unsettled. The tallies are royal claims and are read as such.",
      consequence: "Reconquest changed the shape of the state. Holding Sumer meant garrisons, confiscated estates and royal inspectors, and the army that had moved from wall to wall could then turn towards Elam and Marhashi. His brother Manishtushu and his nephew Naram-Sin inherited a Sumer that no longer rose, and Naram-Sin assumed the title of king of the four quarters. Rimush died as the dynasty so often did, killed by his own courtiers, an omen text naming the king so killed.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Rimush", publisher: "Wikipedia" },
    { url: "https://www.britannica.com/biography/Rimush", publisher: "Encyclopaedia Britannica" },
  ],
};

const rimushSumerRevoltPlace: EraLine = {
  id: 'rimush_sumer_revolt_place',
  name: 'Rimush reconquers the Sumerian cities',
  from: '-2279',
  to: '-2279',
  domain: 'land',
  mover: 'Akkad',
  summary: "Around 2279 BC Rimush crushed the revolt of Ur, Umma, Adab, Lagash, Der and Kazallu, and fought the battle of Adab and Zabalam.",
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: rimushSumerRevolt.sources,
};

export const heracleopolis2040: EraEvent = {
  id: 'heracleopolis_2040',
  date: '-2040',
  precision: 'year',
  title: 'Thebes takes Heracleopolis and reunites Egypt',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Thebes', 'Heracleopolitan Kingdom'],
  figures: [],
  note: "The absolute year is not agreed. Wikipedia gives the reign as c. 2060 to c. 2040 BC over Upper Egypt and c. 2040 to c. 2009 BC over all Egypt, and says the exact date the reunification was achieved is unknown, assumed to have fallen shortly before his year 39; Encyclopaedia Britannica gives a reign of 2008 to 1957 BC and places the capture of Heracleopolis by 1968 BC at the latest. The two schemes differ by some seventy years. What both report is the same sequence, a drive opened in his fourteenth year and the northern capital taken by his thirty-ninth. Wikipedia records a regnal year named the year of the crime of Thinis for the northern raid that reached the necropolis at Abydos, and the tomb of the warriors at Deir el-Bahari, with its unwrapped bodies buried with weapons, is assigned to these campaigns.",
  mapNote: "The line runs north from Thebes, where Mentuhotep II kept his court, to the walled capital of the northern kings at Heracleopolis, whose capture in his thirty-ninth year ended the First Intermediate Period.",
  levels: {
    primary: {
      cause: "Two Egyptian kingdoms faced each other after the old kingdom fell apart. The king Mentuhotep II ruled the south from Thebes, a rival king ruled the north from Heracleopolis, and each of them wanted the whole land.",
      what: "In his fourteenth year the southern army marched north down the river. Fighting went on for years, and by his thirty-ninth year Mentuhotep had taken Heracleopolis, so the two lands were ruled from one court again.",
      consequence: "Egypt was one kingdom again, and historians call the long peace that followed the Middle Kingdom. Mentuhotep made Thebes the capital and filled his government with supporters from the south.",
    },
    secondary: {
      cause: "The war ended the First Intermediate Period, when no single court controlled the Nile. The eleventh dynasty held Upper Egypt from Thebes, while the tenth dynasty held Middle and Lower Egypt from Heracleopolis and fought the south for about sixty years. Mentuhotep II came to the throne as a child, and the early years were quiet in the south. The quarrel turned on the great funerary ground at Abydos, which the northern kings raided and desecrated.",
      what: "In his fourteenth year Mentuhotep sent his armies north, and a change in his royal names that year marks the first successes. The war was slow. The tomb of the warriors at Deir el-Bahari, packed with unwrapped bodies of young men, belongs to these campaigns, and officials were buried holding weapons instead of the usual regalia. The northern court weakened when its king died, and final victory came before his thirty-ninth year, when he changed his names again and celebrated a sed festival as king of the whole land.",
      consequence: "One court now took the taxes of the whole valley, and kings after Mentuhotep sent expeditions to Punt and to the quarries of the Wadi Hammamat, which still had to be cleared of rebels loyal to the fallen northern house. Northern governors kept their offices, which created the powerful provincial families that later kings had to break. Thebes became the national capital, and its temple and tomb complex on the west bank set the shape of the city for a thousand years.",
    },
    university: {
      cause: "Reunification is a historiographical convenience as much as an event: no annal survives, and the reconstruction rests on regnal-year labels, seal impressions, a mass burial, and two changes of titulary which modern scholarship reads as campaign milestones rather than acts of piety. Absolute chronology is contested. Standard king-list dating places the rule of all Egypt from about 2040, while another widely used scheme gives a reign of 2008 to 1957 and places the capture of the northern capital no later than 1968, a gap of some seventy years that no source resolves. What the schemes agree on is the structure: a Theban state living on the nome of Thebes and the Nubian trade, facing a northern state that held the delta granaries.",
      what: "The evidence is military-administrative rather than narrative. A regnal year named for the crime of Thinis marks a northern raid that reached Abydos; the royal names were changed a first time immediately afterwards, and again shortly before year thirty-nine, which Egyptological reading treats as the moment the war was won. The famous mass burial at Deir el-Bahari held young men interred with weapons and without mummification, an assemblage that suits hard campaigning rather than a single pitched action. Funerary stelae of officials from the same reign show them holding weapons. After the northern capital fell, the victor took the submission of the middle nomes and left most incumbents in place, a conciliation that explains why provincial houses are already formidable in the early Middle Kingdom record.",
      consequence: "The results were institutional. Thebes replaced the fallen capital as the seat of government and stayed there until the eighteenth dynasty moved the court to Akhetaten, and the reunification conventionally opens the Middle Kingdom, the second classical phase of Egyptian culture. Northern Nubia was annexed during the same reign and the Red Sea trade reopened, so that voyages to Punt were possible within a generation, although troops still had to clear the Wadi Hammamat of partisans of the old house some twenty years later. The image of the king as unifier outlived his dynasty: later twelfth-dynasty rulers erected commemorative stelae in his mortuary temple, and king lists kept his name among the founders of Egypt.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mentuhotep_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Mentuhotep-II', publisher: 'Encyclopaedia Britannica' },
  ],
};

const heracleopolis2040March: EraLine = {
  id: 'heracleopolis_2040_march',
  name: 'The march on Heracleopolis',
  from: '-2040',
  to: '-2040',
  domain: 'land',
  routeKind: 'march',
  mover: 'Thebes',
  summary:
    "In his fourteenth year Mentuhotep II sent the Theban army north down the river, and by his thirty-ninth year the northern capital of Heracleopolis was his.",
  waypoints: [
    { name: 'Thebes', lat: 25.702096, lng: 32.647186 },
    { name: 'Heracleopolis', lat: 29.0855154, lng: 30.9345621 },
  ],
  sources: heracleopolis2040.sources,
};

export const intefAbydos: EraEvent = {
  id: 'intef_abydos',
  date: '-2065',
  precision: 'year',
  title: 'Intef II takes Abydos',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Thebes', 'Heracleopolitan Kingdom'],
  figures: [],
  note: "The absolute year is not agreed. Britannica dates his accession and the opening thrust north to 2065 BC and credits the tomb inscription at Thebes with the acquisition of Abydos, while Wikipedia gives his reign as 2112 to 2063 BC and reports the war for Abydos without a year. Both agree he ruled from Thebes and fought the northern kings of Heracleopolis for the town.",
  mapNote: "The march runs north from Thebes, whose modern city is Luxor, to Abydos, the sanctuary of Osiris, the town both accounts name as the prize.",
  levels: {
    primary: {
      cause: "A king ruling at Thebes in the south went to war with the kings who held the north, and the town both sides wanted was Abydos.",
      what: "Theban armies marched north and fought for the town, which changed hands several times. In the end the king of Thebes kept it and pushed his rule further north.",
      consequence: "Abydos passed to the Theban kingdom, and the southern realm reached farther north. The northern kings lost the religious city they had held.",
    },
    secondary: {
      cause: "Intef II came to power at Thebes as the heir of its powerful nomarch and, according to one account, began his reign by thrusting northward. The rulers of Middle and Lower Egypt, based at Heracleopolis, held the middle country, and Abydos lay between the two courts.",
      what: "The prize was Abydos in the Thinite nome, chief sanctuary of Osiris and cemetery of the earliest kings. Wikipedia says Intef clashed with the kings of Herakleopolis Magna for possession of the city, and that it changed hands several times before he prevailed, extending Theban rule north to the thirteenth nome. Britannica says his tomb inscription credits him with acquiring that area by conquest.",
      consequence: "Theban authority now covered the nomes up to the thirteenth, and the northern court at Heracleopolis lost Abydos and the prestige of its sanctuary. The long war between the two courts had tilted decisively south, a shift that later writers date instead to the final reunification under his successors.",
    },
    university: {
      cause: "The First Intermediate Period split Egypt between a Herakleopolitan and a Theban court, and Intef II inherited a Theban nomarchy whose reach south to the First Cataract was settled only after the nomarch Ankhtifi died. His ambition lay north, in the Thinite nome, because control of Abydos decided which court could claim the cult of Osiris and the royal cemetery of the first united kingdom at the foot of the desert.",
      what: "The war for Abydos was an attrition war rather than a single battle, since the sources agree the city changed hands repeatedly, and Intef set up a biographical stele at the entrance to his own tomb to record the northward expansion. One account dates his accession and the opening thrust to 2065 BCE, while Wikipedia gives a reign from 2112 to 2063 BCE, so the same campaign sits decades earlier there.",
      consequence: "Abydos became Theban and remained so, which is why the eleventh dynasty could later present itself as the legitimate power of a reunited Egypt and bury its kings in the western desert at home. The frontier fixed at the thirteenth nome gave the court a defensible edge in middle Egypt, and successors at Thebes completed the conquest of Heracleopolis itself, took the northern capital, and wrote a single kingdom back into being after two centuries of divided rule.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Intef_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Intef-II', publisher: 'Encyclopaedia Britannica' },
  ],
};

const thebesAbydosMarch: EraLine = {
  id: 'thebes_abydos_march',
  name: 'The northward march on Abydos',
  from: '-2065',
  to: '-2065',
  domain: 'land',
  routeKind: 'march',
  mover: 'Thebes',
  summary: "Intef II began his reign by thrusting north from Thebes, and after a war in which the city changed hands several times, Abydos was his.",
  waypoints: [
    { name: 'Thebes', lat: 25.702096, lng: 32.647186 },
    { name: 'Abydos', lat: 26.1850099, lng: 31.9189273 },
  ],
  sources: intefAbydos.sources,
};

export const kubabaKish: EraEvent = {
  id: 'kubaba_kish',
  date: '-2400',
  precision: 'year',
  title: 'An innkeeper rules Kish as king',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Kish'],
  figures: [],
  note: 'The two accounts pull in different directions and both readings are kept. The longer one treats the reign as legendary, flagging a woman innkeeper crowned as king as folklore and noting a word in her own name that does not fit the period; the other prints an actual reign about 2400 BC while itself doubting the hundred years the list gives her and whether she held a royal title at all. Both print the same circa date and both credit her with the same act at Kish, translated one way as strengthening and the other as making firm, so the point sits at Kish and the year is the agreed circa.',
  mapNote: 'Kish alone. Both sources name the city whose kingship she took, and one locates it at the mound called Tell Uhaymir. The list then hands kingship to Akshak, whose site is unsettled, and no march is described anywhere in either account, so nothing else can be attached.',
  levels: {
    primary: {
      cause: 'Kish lost its leading place in northern Babylonia to Akshak, and the king list answers that crisis with an innkeeper who seized the throne.',
      what: 'Kubaba, read earlier as Kug-Bau, ruled at Kish. Scribes gave her the title lugal, king, the only woman the list names in that rank.',
      consequence: 'Tradition hands kingship from Kish to Akshak after her long rule, then back to Kish under her son Puzur-Suen.',
    },
    secondary: {
      cause: 'The third dynasty of Kish sits in a half-legendary stretch of the king list, where cities rise and fall as kingship is carried from one to another. Rivalry between Kish and Akshak, and pressure from southern cities such as Lagash and Uruk, stand behind that tradition. Scribes writing centuries later shaped these early reigns, so the notice about an innkeeper who became king tells us as much about how the past was built as about any living woman.',
      what: 'Both accounts present her as a woman holding supreme power at Kish. The list calls her an innkeeper, credits her with strengthening the foundation of the city, and gives her a reign of a hundred years. Because Sumerian had no feminine form of lugal, the record simply calls her king. One version copied at Ur insists there was no king while she ruled, which shows how uneasy scribes felt about a woman wearing the title.',
      consequence: 'Her dynasty ends the way it began, through a transfer of kingship. Power passes to Akshak and returns to Kish under Puzur-Suen, said to be her son, and he in turn is thought to have fathered Ur-Zababa, the ruler who appointed the young Sargon as cupbearer. No inscription of her own has surfaced, so her standing in Early Dynastic history stays argued rather than settled.',
    },
    university: {
      cause: 'The reign assigned to Kubaba falls in the Early Dynastic horizon that the Sumerian King List organises into dynasties, each holding kingship for a fantastically long span before it is carried to another city. Assyriologists treat that sequence with caution, since the list ignores Lagash, a major power of the Early Dynastic archives, and no contemporary inscription names her. Marchesi observes that personal names beginning with the element ku- are unattested before the Ur III period, making an Early Dynastic bearer of such a name an anachronism, while Stol reads the later texts as speculation woven out of folk tradition.',
      what: 'Ancient sources describe her with remarkable consistency. The list styles her an innkeeper, says she made firm the foundation of Kish, and assigns a century to her rule. Later summaries credit her with winning the city free of Lagash and Uruk. She is the sole ruler listed for the third dynasty of Kish, and she carries lugal, the word male rulers used, because Sumerian lacked a feminine equivalent. Some versions disagree over whether she held a royal title at all, and a recension from Ur reports that no king existed while she ruled.',
      consequence: 'Whatever kernel lies behind her, the reception of Kubaba matters more than the reign itself. She is the one woman in the canonical list given the word king, and scribes kept her in the sequence rather than editing her out, even though a hundred-year span strained credibility. Her name survived in scribal name-lists, where a lexical tradition renders it in Akkadian as Baba-ellet. Modern readings range from a real usurper to an invention, and the argument maps how the field weighs later literature against the archive.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kubaba', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Kish/', publisher: 'World History Encyclopedia' },
  ],
};

export const kubabaKishPlace: EraLine = {
  id: 'kubaba_kish_place',
  name: 'Kish',
  from: '-2400',
  to: '-2400',
  domain: 'land',
  mover: 'Kish',
  summary: 'About 2400 BC the Sumerian King List places Kubaba, once an innkeeper, on the throne of Kish as king, the only woman it names in that rank.',
  waypoints: [{ name: 'Kish', lat: 32.5400426, lng: 44.6046054 }],
  sources: kubabaKish.sources,
};

export const sharKaliSharriAkkad: EraEvent = {
  id: 'shar_kali_sharri_akkad',
  date: '-2193',
  precision: 'year',
  title: 'Death of Shar-kali-sharri ends strong rule at Akkad',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Akkad', 'Gutium'],
  figures: ['naram_sin', 'shar_kali_sharri'],
  note:
    'The reign dates used here, about 2218 to about 2193 BC, come from the longer record, which gives 25 years and is matched by his own year names. The shorter record is not certain which king was reigning when the Guti swept down into Babylonia, naming either his father or him, and it puts that inroad near 2230 BC rather than at the end of his rule. It also counts him among kings said to have died violent deaths, a tradition his quiet year names do not confirm, and the records he left speak of rebellions and victorious battles. No settlement carries this card: the capital Akkad has not been identified with a mound, and the religious city where the longer record crowns him is described by the other record as the place where any king had to be sanctioned, not as a place in his story.',
  mapNote:
    'No point is drawn. His capital Akkad has not been found, and the religious city the longer record crowns him in is tied to kingship in general, not to him, by the other record.',
  levels: {
    primary: {
      cause:
        'King Naram-Sin died and his son Shar-kali-sharri became ruler of Akkad. He held the throne for about 25 years, and a later king list agrees with the years counted in his own records.',
      what:
        'His long rule kept the empire together through small fights with neighbouring peoples, while a mountain people grew stronger at its edge. After he died, no ruler held Akkad for long.',
      consequence:
        'Akkad fell into anarchy, and only much later did the land resume some resemblance of order under two rulers who reigned for 21 and 15 years.',
    },
    secondary: {
      cause:
        'Shar-kali-sharri was the son and successor of Naram-Sin and took the throne of Akkad around 2218 BC. The Sumerian King List gives his reign 25 years, and year names from his own rule match that length closely. He completed the establishment of direct Akkadian rule.',
      what:
        'His year names point to a fairly peaceful reign, with the usual scuffles with nomadic groups and with the Elamites. Yet the Gutians were growing in influence, and a later tradition held that the Akkadian Empire began to unravel during his rule. Records left by his line speak time and again of rebellions and victorious battles.',
      consequence:
        'After his death in about 2193 BC the region fell into anarchy, with no king able to achieve dominance for long. Akkad resumed some resemblance of order only with the 21-year reign of Dudu, followed by the 15-year reign of Shu-turul.',
    },
    university: {
      cause:
        'Shar-kali-sharri was the son and successor of Naram-Sin, the king who had deified himself during his lifetime, and he completed the establishment of direct Akkadian rule over the conquered cities. Records left by him and two of his predecessors speak time and again of rebellions and victorious battles, and tradition said he died a violent death like earlier kings of the dynasty. Later accounts also made him governor of Nippur before assuming the crown, where his sister had been named high priestess of Enlil.',
      what:
        'Year names make the reign look fairly peaceful: scuffles with nomadic groups and the Elamites, the foundations of the temple of Enlil laid at Nippur, and a royal journey to Sumer that lasted at least six months and took in Umma, Zabala, Isin, Girsu and Nippur. Yet the Guti were a strong political force, and a shorter account puts their sweep down into Babylonia near 2230 BC, when Akkad was ruled either by his father or by him.',
      consequence:
        'Later literary compositions recast the end of his line as a warning: the land slipped into a state where it was unclear who ruled at all, and the Gutians made Adab their capital, though whether as vassals of Akkad is unknown. Only with the 21-year reign of Dudu, and then the 15-year reign of Shu-turul, did Akkad again look like a kingdom, and it was left to the cities of Sumer to end Gutian rule.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shar-Kali-Sharri', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shar-kali-sharri', publisher: 'Britannica' },
    { url: 'https://web.archive.org/web/20260320072021/https://www.britannica.com/topic/Guti', publisher: 'Britannica' },
    { url: 'https://web.archive.org/web/2023/https://www.britannica.com/place/Nippur', publisher: 'Britannica' },
  ],
};

export const ANTIQUITY_2600_2000_EVENTS: EraEvent[] = [
  enmetenaUrlumma,
  urukaginaLagash,
  lugalzagesiLagash,
  sargonLugalzagesi,
  naramSinLullubi,
  naramSinDeified,
  sharKaliSharriAkkad,
  ebla2240,
  gudeaLagash,
  utuHengalGuti,
  urNammuDynasty,
  naplanumLarsa,
  ishbiErraIsin,
  eshnunna2026,
  urElam2004,
  rimushSumerRevolt,
  heracleopolis2040,
  intefAbydos,
  kubabaKish,
];

/**
 * Round 45 (5 Dec 2026), chapter 1 first-cities. Banked by the 5 Dec roman-empire round. Two publisher families
 * name him king of Akkad in the same house: Wikipedia's Shar-kali-sharri article ("reigned c. 2218-2193 BC ... as
 * the ruler of Akkad"; "succeeded his father Naram-Sin around 2218 BC"; "after Shar-kali-Sharri's death in c. 2193
 * BC, the region fell into anarchy") and the encyclopedia's article excerpt on the same name ("left by Manishtusu,
 * Naram-Sin, and Shar-kali-sharri speak time and again of rebellions and victorious battles and since Rimush,
 * Manishtusu, and Shar-kali-sharri are themselves said to have died violent deaths, the problem of what remained of
 * Akkad's greatness obtrudes"). No coordinate is introduced here: the figure is attached to the already-shipped
 * shar_kali_sharri_akkad card, which stays deliberately unplaced because no survey names a mound for Akkad, and
 * Nippur is dropped from the reader tiers beyond its crowning role, since the encyclopedia excerpt never names it.
 */
export const sharKaliSharri: EraFigure = {
  id: 'shar_kali_sharri',
  name: 'Shar-kali-sharri',
  role: 'King of Akkad',
  country: 'Akkad',
  allegiance: 'Akkad',
  note: "Wikipedia dates the reign c. 2218 to c. 2193 BC in the middle chronology, reads 25 years from the Sumerian King List, names Naram-Sin as his father, Nippur as the place of crowning, and Tuta-sar-libbis as queen from three majordomo sealings, and it tells of the anarchy after the death, four rulers in 3 years before Dudu. The encyclopedia page is an article excerpt: it prints no reign dates, styles him king of Akkad, groups him with Rimush and Manishtusu among kings said to have died violent deaths, and frames what follows as the problem of what remained of Akkad’s greatness. The suggestion that he was governor of Nippur before assuming the crown is printed there as a suggestion only and is not used here, and Puzer-Mama’s seizure of Lagash is tied to this death only with a possibly. The crowning at Nippur is kept because the same page prints the texts about it without a hedge.",
  bio: {
    primary: "Shar-kali-sharri was king of Akkad and reigned for 25 years after his father Naram-Sin. His inscriptions tell of four quarters that revolted against him and of battles in which he left mercy to no one. After his death the region fell into anarchy.",
    secondary: "Shar-kali-sharri held the kingship of Akkad in the dynasty raised by Sargon, and the inscriptions left by Manishtusu, Naram-Sin and Shar-kali-sharri speak time and again of rebellions and victorious battles. He faced a widespread revolt which he overcame, the four quarters rose against him at one point, and the Gutians grew in influence while he reigned. He is counted among the kings of Akkad said to have died violent deaths, and after his death the region fell into anarchy, with no king able to achieve dominance for long.",
    university: "Shar-kali-sharri succeeded his father Naram-Sin around 2218 BC and, according to the Sumerian King List, reigned 25 years. Texts show that he was crowned at Nippur, where his sister Tudanapšum had been named high priestess of Enlil, and the sealings of the queen Tuta-sar-libbis and her officials carry both names. One inscription says the four quarters together revolted against him, and that he reached the sources of the Tigris and the Euphrates and cut down cedar wood in the Amanus. Work on the Ekur temple, initiated by Naram-Sin, was completed under his rule. A later composition groups him with Rimush and Manishtusu as kings said to have died violent deaths, and after his death four rulers held the kingship for only 3 years before order returned for a time.",
  },
  sources: sharKaliSharriAkkad.sources,
};

export const ANTIQUITY_2600_2000_FIGURES: EraFigure[] = [
  enmetena,
  lugalzagesi,
  sargon,
  naramSin,
  gudea,
  utuHengal,
  urNammu,
  ibbiSin,
  sharKaliSharri,
];

export const ANTIQUITY_2600_2000_LINES: EraLine[] = [
  ebla2240Place,
  enmetenaUrlummaPlace,
  urukaginaLagashPlace,
  lugalzagesiLagashPlace,
  gudeaLagashPlace,
  sargonLugalzagesiPlace,
  utuHengalGutiPlace,
  urElamPlace,
  urNammuDynastyPlace,
  naplanumLarsaPlace,
  ishbiErraIsinPlace,
  eshnunna2026Place,
  rimushSumerRevoltPlace,
  heracleopolis2040March,
  thebesAbydosMarch,
  kubabaKishPlace,
];

export const ANTIQUITY_2600_2000_LINKS: EraLink[] = [
  { lineId: 'ebla_2240_place', eventId: 'ebla_2240', at: 0 },
  { lineId: 'lugalzagesi_lagash_place', eventId: 'lugalzagesi_lagash', at: 0 },
  { lineId: 'lugalzagesi_lagash_place', eventId: 'lugalzagesi_lagash', at: 1 },
  { lineId: 'gudea_lagash_place', eventId: 'gudea_lagash', at: 0 },
  { lineId: 'enmetena_urlumma_place', eventId: 'enmetena_urlumma', at: 0 },
  { lineId: 'urukagina_lagash_place', eventId: 'urukagina_lagash', at: 0 },
  { lineId: 'sargon_lugalzagesi_place', eventId: 'sargon_lugalzagesi', at: 0 },
  { lineId: 'utu_hengal_guti_place', eventId: 'utu_hengal_guti', at: 0 },
  { lineId: 'ur_nammu_dynasty_place', eventId: 'ur_nammu_dynasty', at: 0 },
  { lineId: 'ur_elam_place', eventId: 'ur_elam_2004', at: 0 },
  { lineId: 'naplanum_larsa_place', eventId: 'naplanum_larsa', at: 0 },
  { lineId: 'ishbi_erra_isin_place', eventId: 'ishbi_erra_isin', at: 0 },
  { lineId: 'eshnunna_2026_place', eventId: 'eshnunna_2026', at: 0 },
  { lineId: 'rimush_sumer_revolt_place', eventId: 'rimush_sumer_revolt', at: 0 },
  { lineId: 'heracleopolis_2040_march', eventId: 'heracleopolis_2040', at: 0 },
  { lineId: 'heracleopolis_2040_march', eventId: 'heracleopolis_2040', at: 1 },
  { lineId: 'thebes_abydos_march', eventId: 'intef_abydos', at: 0 },
  { lineId: 'thebes_abydos_march', eventId: 'intef_abydos', at: 1 },
  { lineId: 'kubaba_kish_place', eventId: 'kubaba_kish', at: 0 },
];
