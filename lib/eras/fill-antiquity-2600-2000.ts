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
  note: "Enmetena’s cone is the fullest surviving narrative of the border war. It claims the final defeat of Urlumma and his death in Umma, whereas Enanatum I only reports driving him back to the border. Jerrold S. Cooper argues that the father’s silence about the death means he was badly wounded. A working date of about 2400 BCE is used because no shared campaign year is printed. Il, Urlumma’s nephew, afterwards diverted the boundary channels of Ningirsu and Nanshe.",
  mapNote: 'The march runs from Lagash to Umma, the ancient name carried by the mound town of the god Shara whose rulers quarrelled with Lagash; which modern mound it is, Tell Jokha or Umm al-Aqarib, the accounts do not settle.',
  levels: {
    primary: {
      cause: "Ur-Lumma of Umma crossed the border into Lagash while Enmetena, son of Enannatum, held the city for his house.",
      what: "Enmetena defeated him in the field. Ur-Lumma left his charioteers, fled back to Umma, and was killed in that city.",
      consequence: "Lagash kept the disputed ground for a time, but Umma’s next ruler, Il, soon tampered with the boundary canals again.",
    },
    secondary: {
      cause: "Ditches sacred to Ningirsu and to Nanshe had long divided the two Sumerian states, and barley from those gods could be treated as an interest-bearing loan. Urlumma, governor of Umma, pressed into Lagashite territory under Enanatum I. That prince reports that he pushed the invader back to the border. His son’s cone tells the harder ending, including a death inside the enemy capital.",
      what: "Enmetena, rather than his father, receives credit for the final rout. The Ummaite prince abandoned the chariots, ran for home, and died there. The same report scatters enemy bones across the plain and sets fighting on the bank of the Lummagirnunta canal. No muster total is given, and the episode is not pinned to a numbered day.",
      consequence: "King Il, nephew and successor at Umma, again diverted the boundary channels and refused what Girsu said was owed for their use. Envoys from Enmetena were told that the channels of Ningirsu and Nanshe belonged to Umma. The water quarrel therefore outlived the prince who had fallen in his own city, and the frontier stayed armed.",
    },
    university: {
      cause: "The dossier is a contest of inscriptions, not a neutral campaign diary. Enanatum I reports that he drove Urlumma, governor of Umma, back to the border. The son’s longer account, the most complete extant narrative of the boundary dispute, takes the final victory for himself and passes over the father’s result in silence. Jerrold S. Cooper reads that silence as evidence that Enanatum was seriously or mortally hurt, so that the heir had to finish the action. The inference is historical judgement, not a line the father cut in stone.",
      what: "ARCANE’s Presargonic narrative, edited by Sallaberger and Schrakamp, agrees that Enmetena, not Enanatum, finally defeated Urlumma, who was then killed in Umma. Because the victor’s name is not followed by a ruler’s title in that passage, some readers have suggested he won before his formal accession. Charioteers are said to have been abandoned. Bones on the plain and the Lummagirnunta bank belong to this cycle. A reign remembered about 2400 BCE is a shelf date. It is not a year both the cone and the chronological tables print as the morning of the rout.",
      consequence: "Il, a nephew who had been temple administrator of Zabalam, succeeded at Umma and, early in Enmetena’s time, invaded and turned the boundary water to his own fields. When envoys came, he answered that the channels were his. The older settlement had allowed Umma a limited draw of the goddess’s barley as a loan. Diverting the canals broke that bargain. The killing in the capital therefore closed one reign and opened the next round of hydraulic theft, which is why Lagashite cones keep speaking after the corpse was already in Umma.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Umma%E2%80%93Lagash_war",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf",
      publisher: "Brepols",
    },
  ],
  story: {
    cause: "Ur-Lumma sneaked his troops inside Lagash. Enmetena, Enannatum’s boy, guarded it.",
    what: "Enmetena drove Ur-Lumma off. Back in Umma, someone slew him.",
    consequence: "Lagash celebrated. Trouble between the towns continued once Umma’s boss was gone.",
  },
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

export const lugalzagesiLagash: EraEvent = {
  id: 'lugalzagesi_lagash',
  date: '-2350',
  precision: 'year',
  title: 'Lugalzagesi destroys Lagash',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Umma', 'Lagash'],
  figures: ['lugalzagesi'],
  note: "Encyclopaedia Britannica gives Lugalzagesi, ensi of Umma, a reign about 2375–2350 BCE and a conquest of Lagash about 2375, then Kish, Ur and Uruk, he alone representing the third dynasty of Uruk. Another chronology prints about 2358–2334, with a Girsu lament about the sack captioned about 2350 that still calls him governor of Umma. The year 2350 used here is the conventional close of Early Dynastic III. Ukush is named as his father in the king-list tradition.",
  mapNote: 'Lagash proper is al-Hiba, the city Lugalzagesi destroyed, while Urukagina was left at Girsu, the mound called Tello.',
  levels: {
    primary: {
      cause: "Lugalzagesi, ruler of Umma, turned his soldiers against Lagash in the south of Sumer, where Urukagina still reigned.",
      what: "His attack conquered Lagash and wrecked the city. A lament written at Girsu remembers the ruin Umma’s men left behind.",
      consequence: "Urukagina’s realm shrank to Girsu alone, while Umma’s prince went on to gather a wider kingship over Sumer.",
    },
    secondary: {
      cause: "As ensi, sacred steward, of Umma, Lugalzagesi inherited a city that had spent generations on the Lagash frontier. His father in the king-lists is Ukush. The southern plain was ready for a man who would not stop at a border canal. Urukagina’s decade at Girsu gave him the target.",
      what: "The conquest of Lagash came first among his great seizures, with Kish next, and then Ur and Uruk. A lament of the Urukagina period, about 2350 BCE, from Tello, ancient Girsu, names him governor of Umma and mourns the sack. From that ruin he alone comes to stand for the third dynasty of Uruk, a local ensi turned king of the land by the cities he had broken.",
      consequence: "Lagash as a great power was finished. The loser kept Girsu and a diminished title. Umma’s prince now held a Sumerian hegemony that ran well beyond the old ditch. The calendar of that hegemony is not single: one telling opens it near 2375, another runs about 2358 to 2334, and the lament sits about 2350. The destruction itself is the point they share.",
    },
    university: {
      cause: "Lugalzagesi’s war on Lagash is the last act of the Presargonic border conflict and the first act of a short Sumerian unification. A standard regnal sketch makes him ensi of Umma, conqueror of Lagash about 2375 and of Kish, then of Ur and Uruk, with a reign of roughly twenty-five years ending near 2350. The inscriptional file prefers about 2358 to 2334, death about 2334, and a Girsu lament captioned about 2350 that still calls him governor of Umma. Early Dynastic III’s conventional close in 2350 is why the sack is placed on that year. It is a period-edge, not a witnessed day of assault.",
      what: "The Girsu lament, cut in the Urukagina period and captioned about 2350, still styles the victor governor of Umma even while it mourns a ruined Lagash. That title sits awkwardly beside the larger career, in which Lagash is only the first of the major cities, followed by Kish, Ur and Uruk. The inscriptional habit of keeping the old ensi label, and the biographical habit of calling him king of the land, are two faces of one ascent. No camp-list and no casualty roll survive to show how the walls were carried. What survives is the order of the seizures and the fact that he alone fills the third dynasty of Uruk.",
      consequence: "Urukagina’s survival at Girsu, retitled and reduced, shows the difference between destroying a kingdom and erasing a sanctuary town. Al-Hiba, Lagash proper, and Tello, Girsu, are separate mounds, and the lament belongs to the latter. The hegemony that followed, reaching Kish, Ur and Uruk, was real enough to alarm the next conqueror, but it was personal. When Sargon of Akkad later took those same cities, the third dynasty of Uruk died with the man who had invented it by wrecking Lagash.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Lugal-zage-si",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Boss Lugalzagesi of Umma pointed his fighters at Lagash. Urukagina held it.",
    what: "His fighters smashed Lagash flat. Urukagina could sit just inside Girsu.",
    consequence: "Umma had cracked Lagash apart. Urukagina’s lands dwindled until Girsu alone remained.",
  },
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
  story: {
    cause: "Soon after Naram-Sin began, many Sumerian towns rebelled. He smashed them and drowned Kish. Huge shaky Akkad wanted a tighter promise.",
    what: "Townsfolk begged the gods to bless him as divine. Writers drew a star beside his name. Makers built a holy house.",
    consequence: "Later Ur bosses borrowed that holy title. Poets blamed Enlil, angry that Nippur’s shrine was wrecked.",
  },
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
  note: "The stele and the royal biography share a reign of about 2254–2218 BCE. The stone was carved at Sippar about 2250, shows Naram-Sin leading Akkadians over the Lullubi of the Zagros, and was later taken to Susa by Shutruk-Nakhunte. Jacques de Morgan found it there in 1898. It is Louvre Sb 4. The Lullubi are described as apparently subjugated, then soon independent again. No Zagros town is named as the field, so 2254 marks the opening of the reign, not a day of battle.",
  mapNote: 'The stele records a victory in the Zagros, not at a town both accounts name as the field.',
  levels: {
    primary: {
      cause: "Naram-Sin, king of Akkad, led his soldiers up into the Zagros against the Lullubi, a people of the high hills.",
      what: "He defeated them, and a great carved picture shows him climbing their slopes at the head of troops who keep their ranks.",
      consequence: "Akkad published the triumph on that royal stone, the image by which later ages still recognise his mountain war.",
    },
    secondary: {
      cause: "The Lullubi lived in the Zagros, on the highland flank of the Akkadian realm, and they were never a city that could be fenced with a ditch. Naram-Sin, grandson of the empire’s founder, treated their ridges as a frontier that had to be crossed in person. His reign is placed about 2254 to 2218, inside the dynasty’s span of 2334 to 2154.",
      what: "The victory stele, pink limestone originally near three metres and now about two metres high and a metre and a half wide, was made at Sippar around 2250. It shows the king largest of all, climbing while ordered files pass over broken defenders. Zainab Bahrani notes the enemy’s thick braid and animal skins against Akkadian helmets and tunics. Akkadian and Elamite writing share the surface. Jacques de Morgan found it at Susa in 1898. The Louvre keeps it as Sb 4.",
      consequence: "Subjugation was announced as complete, yet the highlanders are said to have recovered independence quickly and to have been active again when the dynasty ended. The stone’s later history is separate from the campaign. Shutruk-Nakhunte carried it from Sippar to Susa in the twelfth century. That Elamite removal explains the find-spot. It does not name a battlefield town in the mountains.",
    },
    university: {
      cause: "Naram-Sin’s Zagros war belongs to the moment when Akkadian kingship began to picture the ruler as more than a city steward. The Lullubi were a mountain people, not a Sumerian peer with canals and a patron god inside the alluvium. Fighting them advertised reach. The regnal bracket shared by the monument and the biographical notice is about 2254 to 2218, and the carving itself is also placed near 2250 at Sippar. No contemporary line used here confirms every year of that span by a palace diary. The dates are a reconstructed reign, and the campaign sits somewhere inside it.",
      what: "Iconography does the political argument. The king crosses steep ground. Imperial soldiers hold formation. Defenders lie disordered. Scale makes him the only body that matters, and every gaze climbs toward him. Bahrani’s reading of costume, long braided hair and skins against military tunics, marks ethnic difference as part of the victory. The medium is pinkish limestone, originally about three metres, surviving at about two, and a metre and a half across, with cuneiform in Akkadian and in Elamite. Discovery at Shush in Khuzestan in 1898 by Jacques de Morgan, and the museum number Sb 4 in Paris, record the object’s second life, after Shutruk-Nakhunte’s deportation from Sippar.",
      consequence: "A notice of the reign says the Lullubi were apparently subjugated and soon independent again, and that they mattered once more at the close of Akkad in 2154. The adverb matters. The relief asserts annihilation of resistance. The historical sentence allows a raid’s success and a quick rebound. Between those readings the monument remains what it was cut to be: a masterpiece of Mesopotamian sculpture that taught viewers to see a highland war as the epiphany of a single divine king. No ordered pair of towns is available, so the map of the fight stays the Zagros range rather than a road from city to city.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Victory_Stele_of_Naram-Sin",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260518182726/https://www.britannica.com/biography/Naram-Sin",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Naram-Sin of Akkad sent fighters toward the Lullubi. Those folk lived in the Zagros hills.",
    what: "His side came out on top. Artists cut him striding up those hills.",
    consequence: "Akkad kept a rock picture of that win. It remembers how he beat the Lullubi.",
  },
};

export const naramSin: EraFigure = {
  id: 'naram_sin',
  name: 'Naram-Sin',
  role: 'King of Akkad',
  country: 'Akkad',
  allegiance: 'Akkad',
  note: 'The stele account and the biographical notice share about 2254–2218. The king’s life also prints about 2255–2218 and 2253–2198. The museum notice says the king list’s length is not confirmed by a contemporary document.',
  story: 'Akkad’s ruler crushed the Zagros highlanders. A carved stone shows him above the fallen.',
  bio: {
    primary: 'Naram-Sin was king of Akkad. He defeated the Lullubi of the Zagros, and the victory was carved on his stele.',
    secondary: 'Naram-Sin ruled Akkad and led the army that beat the Lullubi, a mountain people of the Zagros. The victory was cut on a stele that shows him climbing above fallen enemies. One account dates the reign about 2254 to 2218 and calls the stone the memorial of their subjection. Another dates the carving to the same years. The life they share is the king and that carved victory.',
    university: 'Naram-Sin, king of Akkad, is the ruler whose victory over the Lullubi of the Zagros was carved on the stele that bears his name. A biographical notice says the Lullubi were apparently subjugated by him and sets the reign at about 2254 to 2218. A description of the stone uses that span, shows him leading the army over the defeated, and reads the horned helmet as a claim to divine rank. The museum that keeps the stele says it celebrates the triumph and that he crushed resistance on the mountain slopes. Other figures for the length of the reign are also printed, so the life does not choose a single year inside the span. What the pages share is his kingship and the Lullubi victory on the stone.',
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

export const urElam2004: EraEvent = {
  id: 'ur_elam_2004',
  date: '-2004',
  precision: 'year',
  title: 'Elam overthrows Ur',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Elam', 'Ur'],
  figures: ['ibbi_sin'],
  note: "The kingdom of Ur is said to have been destroyed around 2004 BCE by an Elamite army, with the fatal blow also placed about 2004 or 2000 and credited to men of Anshan and Shimashki. The dynasty’s century is given as about 2112 to about 2004. Elam’s revolt was remembered in dirges and omen texts. No one Elamite king is named for the sack.",
  mapNote: 'Ur, the seat of the Third Dynasty, is the mound of Tell el-Muqayyar, which an Elamite army destroyed at the end of that kingdom.',
  levels: {
    primary: {
      cause: "Elam, long pressed by the kings who ruled from Ur, rose against that house.",
      what: "An Elamite army destroyed the city of Ur and struck down the Third Dynasty.",
      consequence: "The kingdom that had dominated Mesopotamia from Ur was overthrown, and its century of power ended.",
    },
    secondary: {
      cause: "Amorite bands pressing from the north, and great towns taking back their own government, had already loosened the realm before any foreign column arrived. A heavy scribal machine was hard to keep running once the crown faltered, and distant governors slipped their leash.",
      what: "The killing blow came from outside around 2004, delivered by troops the tablets call men of Anshan and Shimashki, or Elam in a broader sense. A coalition, not a single named champion, is what the texts supply.",
      consequence: "Dirges and omen literature kept the ruin alive for centuries. Highland power did not simply vanish afterwards, but the particular domination begun under Shulgi, whose virtual conquest of Elam is dated about 2094 to 2047, had been thrown off.",
    },
    university: {
      cause: "Structural readings stress a centre too elaborate for bad decades: provincial commands stayed loyal only while the sovereign was strong, and peripheral officers assumed autonomy as soon as that strength dipped. Demographic pressure from Amorite populations is paired with those internal fractures rather than treated as a sole cause. Neither reading cancels the other; they describe a state already brittle when the highland army arrived.",
      what: "External intervention still supplies the terminal event. A window of 2004/2000 leaves the exact campaign year soft, even where 2004 is the figure repeated for the dynasty’s dissolution. Naming the enemy as Anshan and Shimashki, rather than a lone monarch, warns against inventing a single field commander the sources do not share. Coalition vocabulary is itself a clue to how the victors were remembered.",
      consequence: "Memory worked harder than the chronicle. Laments and omen compendia rehearsed the overthrow long after the walls were gone, which is why the disaster remained a moral example in later Mesopotamian scholarship. The imperial experiment, Sumerian in identity and Akkadian in model, closed when that army entered Ur. Lament literature did as much as any chronicle to keep the ruin intelligible.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260215030107/https://www.britannica.com/biography/Shulgi",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Elam’s people rebelled. Ur’s Third Dynasty had gripped their homeland.",
    what: "Elam’s fighters smashed Ur. The strike finished that dynasty.",
    consequence: "Elam owned Ur. Rulers based inside the town were cast down.",
  },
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

export const sargonLugalzagesi: EraEvent = {
  id: 'sargon_lugalzagesi',
  date: '-2334',
  precision: 'year',
  title: 'Sargon captures Lugalzagesi',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Akkad', 'Uruk'],
  figures: ['sargon', 'lugalzagesi'],
  note: "Encyclopaedia Britannica gives Lugalzagesi about twenty-five years, a united Sumer, and a dominion extended to the Mediterranean coast, then the loss of that realm to Sargon of Akkad. Sargon’s reign is opened about 2334 BCE and closed about 2279, and the regnal order places him after Lugalzagesi over Uruk, Lagash and Umma. No day of battle is stated. A victory stele shows him leading troops.",
  mapNote: 'Uruk is the city of Lugalzagesi’s kingship; one account equates it with modern Warka in Iraq.',
  levels: {
    primary: {
      cause: "Sargon of Akkad rose against Lugalzagesi, who had drawn the cities of Sumer together and ruled from Uruk.",
      what: "Sargon overthrew him and took his place over Uruk, Lagash and Umma, the cities that prince had held.",
      consequence: "The united Sumerian realm passed to Akkad, and a new royal house began its hold on the southern land.",
    },
    secondary: {
      cause: "After about twenty-five years, the ensi who had conquered Lagash and Kish and then Ur and Uruk, and who had pushed his dominion as far as the Mediterranean coast, faced a new power in Akkad. Sargon, a Semitic ruler, was building a kingship that would not leave the Sumerian cities in a native prince’s hands. The prize was the whole south, not a single ditch.",
      what: "Regnal lists open Sargon about 2334 BCE and run him to about 2279, and they set him immediately after Lugalzagesi as king over Uruk, Lagash and Umma. A victory stele shows the Akkadian monarch leading his soldiers, the fragment later found at Susa. The political fact is substitution. The southern hegemony changed houses in the first season of the new reign.",
      consequence: "Lugalzagesi’s united Sumer ended with him. Akkad inherited Uruk, the cult city of Inanna, along with Lagash and Umma, and Sargon’s titles swelled toward king of Sumer and king of the universe. His house, not the third dynasty of Uruk, now defined legitimate rule in the alluvium. No day of the overthrow is written beside the year the reign begins.",
    },
    university: {
      cause: "The fall of Lugalzagesi is the hinge between city-league Sumer and the Akkadian experiment. He had already converted a string of conquests into kingship of the land, with a reach claimed as far as the Mediterranean, and a reign counted at about twenty-five years. Sargon did not inherit a vacuum. He overthrew a prince who had only just taught Mesopotamia what a multi-city Sumerian crown could look like. The ideological vacancy was as important as the military one. A local ensi’s piety was no longer the highest available style.",
      what: "Titulary from the new reign shows the shift. King of Akkad, of Kish and of Sumer translates a programme, not a compliment. Priest of the god An points at Uruk. Bailiff of Ishtar, or Inanna, points at Akkad’s own goddess and at the seized cult. A stele inscribed King Sargon, and another fragment of the monarch leading mace-armed soldiers, found at Susa, publish the victory in stone. Lists place the start near 2334 BCE. They name him the successor on the thrones of Uruk, Lagash and Umma, which is the political core of the overthrow.",
      consequence: "What collapsed was personal hegemony, not the idea of ruling every Sumerian city from one palace. Sargon’s successors, Rimush and Manishtushu among his children, inherited an empire that still had to be held, and his daughter Enheduanna carried Akkadian power into the priesthood. The father is only possibly La’ibum, a genealogy too thin to carry much weight. The durable result is chronological and political together. About 2334 the third dynasty of Uruk ceases, and the Akkadian century begins its hold on the south.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Sargon_of_Akkad",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Sargon left Akkad and went after Lugalzagesi. That man had joined Sumer and sat at Uruk.",
    what: "Sargon beat him and grabbed Uruk’s boss during the clash. The boss became a captive.",
    consequence: "Lugalzagesi dropped the big Sumerian realm he had built. Akkad then gripped the south.",
  },
};

export const sargon: EraFigure = {
  id: 'sargon',
  name: 'Sargon',
  role: 'King of Akkad',
  country: 'Akkad',
  allegiance: 'Akkad',
  note: 'One account opens his reign about 2334 BCE. The other calls him one of the earliest of the world’s great empire builders.',
  story: 'Akkad’s founder beat Uruk’s king and seized him.',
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
  note: "Britannica dates Utu-hegal about 2116–2110 BCE, credits him with vanquishing Tiriqan and two generals, and also recalls a tradition that Gutian rule ended about 2130. The Uruk king’s reign is placed about 2119–2112 BCE, with his death about 2112. The battlefield is unnamed. The victory text locates the capture at Dabrum.",
  mapNote: 'Utu-hengal ruled at Uruk; one account equates that city with modern Warka in Iraq.',
  levels: {
    primary: {
      cause: "For a long stretch highland Gutians had ruled the southern cities, and Uruk looked for a prince of its own.",
      what: "Utu-hengal met Tirigan in open battle, won the field, and drove that ruler back towards the high country.",
      consequence: "Gutian lordship over Sumer collapsed, and the victor ruled from Uruk as king of the four quarters.",
    },
    secondary: {
      cause: "Clay records style the rebel a lord of wide regions, borrowing an Akkadian formula of universal sway that likely advertised ambition more than a counted list of obedient towns. Several theories still circulate about his origins before the rising.",
      what: "The clash itself has no preserved ground. Pursuit carried the fugitive household to Dabrum, whose people had sheltered them and then, hearing a column approach, seized husband, wife, and children. Envoys bound his wrists and covered his eyes with cloth.",
      consequence: "He agreed to quit the plain and retire into Gutium. A victory stone erected at home, copied later under Isin and kept in the Louvre as AO 6018, narrates that capture. The officer he left at the river port afterwards opened another royal house.",
    },
    university: {
      cause: "Absolute years for this expulsion refuse a single ladder. A reign running 2119 to 2112 stands beside 2116 to 2110, while an older habit put the finish of mountain dominion near 2130. Nam-mahani of Lagash sits among the displaced, so the war also shuffled native dynasties on the floodplain. Two generals are reported to have fallen with the last monarch, whose name is spelled Tirigan and also Tiriqan.",
      what: "King-list tradition makes him founder and sole member of a fifth dynasty, with no heir inside it. Readers still ask whether the epithet King of the Four Quarters, taken over from Akkad, mapped real garrisons or a ceremonial boast. The usual guess, a city governor who revolted, is not fixed by early career evidence, which remains thin.",
      consequence: "By 2112 the short supremacy passed to Ur-Nammu, who made Ur his seat and spread control through Lower Mesopotamia. Zagros peoples kept threatening later kingdoms, yet they did not again seize the alluvium. Foreign kingship over Sumer was finished, and a native court resumed the naming of years. The political break is sharper than the handful of years he himself occupied the throne.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Utu-hengal",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260311015638/https://www.britannica.com/biography/Utu-khegal",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Uruk’s chief Utu-hengal gathered townsfolk. They faced Tirigan, final Gutian boss.",
    what: "His fighters won. They threw off Gutian control across the southern river land.",
    consequence: "Gutian mastery of those towns stopped. Utu-hengal wore Sumer’s crown inside Uruk.",
  },
};

export const utuHengal: EraFigure = {
  id: 'utu_hengal',
  name: 'Utu-hengal',
  role: 'King of Uruk',
  country: 'Uruk',
  allegiance: 'Uruk',
  note: 'One account writes Utu-Hengal and dates the reign about 2119 to 2112 BCE. The other writes Utu-hegal and spells the defeated king Tiriqan.',
  story: "Uruk’s ruler gathered Sumer and broke Gutian power. Tirigan was their final king.",
  bio: {
    primary: 'Utu-hengal was king of Uruk. He led Sumer against the last Gutian king Tirigan and overthrew Gutian rule.',
    secondary: 'Utu-hengal ruled Uruk and led the cities of Sumer against Tirigan, the last Gutian king. One account says he was victorious after a battle at an unknown location. The other says he vanquished Tiriqan and two generals and overthrew Gutian rule. The spelling of the defeated king’s name is not the same in both. The life they share is the king of Uruk who ended Gutian dominion.',
    university: 'Utu-hengal is the Uruk ruler who ended Gutian rule over southern Mesopotamia. A chronicle styles him governor of Uruk who revolted against the Gutian kings and names Tirigan as the last Gutian king he defeated. A history of Mesopotamia credits Utu-hegal of Uruk with vanquishing Tiriqan and two generals. Neither account agrees on a battlefield town. His reign is dated from about 2119 BCE in the chronicle. The life is his kingship at Uruk and the victory that expelled the Gutians.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Utu-hengal', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260311015638/https://www.britannica.com/biography/Utu-khegal',
      publisher: 'Britannica',
    },
  ],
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
  note: "Middle Chronology dates the Third Dynasty about 2112–2004 BCE and Ur-Nammu about 2112–2094. A city biography gives his reign as 2112–2095 BCE and the dynasty as about 2112 to about 2004. Low Chronology places the dynasty in 2048–1940, and an ultra-low count runs to 1911. He is credited with the earliest known Mesopotamian law code and with the ziggurat at Ur.",
  mapNote: 'Ur is the mound of Tell el-Muqayyar, where Ur-Nammu founded the Third Dynasty about 2112 BCE.',
  levels: {
    primary: {
      cause: "When Uruk’s brief supremacy ended, authority in the south gathered at the city of Ur.",
      what: "Ur-Nammu founded the Third Dynasty there in 2112 BCE and ruled as its first king.",
      consequence: "Ur became the seat of a Sumerian kingdom that directed southern Mesopotamia for a century.",
    },
    secondary: {
      cause: "He absorbed districts that had answered to the previous lord, then pushed officials, canals, and temple estates across the lower alluvium. One reckoning gives him 2112 to 2094; a neighbouring notice ends the same reign in 2095.",
      what: "On the sacred platform he raised a staged tower whose upper courses survived so completely that restorers could recover the original profile. He also published a legal collection, earliest yet recovered in the land, covering sorcery, fled slaves, and injuries to the body.",
      consequence: "Shulgi, Amar-Suena, Shu-Sin, and Ibbi-Sin carried the same line on to 2004. Later writers sometimes label the realm Neo-Sumerian, stressing a Sumerian character even where imperial habits echoed an older Akkadian model.",
    },
    university: {
      cause: "Where to pin the century is a chronological argument, not a quarrel about the founder’s name. Middle Chronology, the frame usual in specialist studies, runs the house from 2112 or 2110 until 2004 or 2003. Low Chronology shifts the block to 2048–1940, and an ultra-low scheme stretches the end towards 1911. The Sumerian King List supplies the ordinal Third because Ur appears there for a third time; a supposed second house was never actually entered.",
      what: "Mesopotamian memory treats Ur-Namma, the older spelling, as the man who began that house after Utu-hegal’s territory fell into his hands and was then widened across the south. Bricks of the great temple-mound remained intact high enough that the reconstruction is considered certain. His laws, from the middle of the twenty-first century, are the oldest legislator’s collection yet identified.",
      consequence: "The experiment continued the idea of a single Mesopotamian crown, yet the court presented a Sumerian identity. When the centre weakened, Amorite incomers from the north and cities reclaiming autonomy pulled the fabric apart, until an Elamite army ruined the capital around the terminal year the long count already names. Dating arguments may slide the block, but they do not erase the founder or the seat of power.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Utu-hengal’s time at Uruk closed. Governor Ur-Nammu seized a crown at Ur.",
    what: "Near 2112 he started Ur’s Third Dynasty. He stood as opening monarch.",
    consequence: "Ur turned into home base for fresh rulers. They guided the southern river land a hundred years.",
  },
};

export const urNammu: EraFigure = {
  id: 'ur_nammu',
  name: 'Ur-Nammu',
  role: 'King of Ur',
  country: 'Ur',
  allegiance: 'Ur',
  note: 'One account writes Ur-Namma as founder about 2112 BCE. The other dates the reign about 2112 to 2095 BCE.',
  story: "He opened a new royal house at Ur. Its start sits near 2112 BCE.",
  bio: {
    primary: 'Ur-Nammu was first king of the Third Dynasty of Ur, founded about 2112 BCE at Ur.',
    secondary: 'Ur-Nammu founded the Third Dynasty of Ur and ruled from Ur. One account dates the dynasty from about 2112 BCE with him as founder. The other calls him first king of the 3rd dynasty of Ur and dates his reign about 2112 to 2095 BCE. He followed Utu-hengal’s generation in one chronicle. The life they share is the founder-king of that dynasty at Ur.',
    university: 'Ur-Nammu is the founder of the Third Dynasty of Ur at about 2112 BCE. A dynasty chronicle lists Ur-Namma as founder and Ur as the historic seat. A biography styles him first king of the 3rd dynasty of Ur, reigned about 2112 to 2095 BCE, and credits him with the earliest law code yet discovered in Mesopotamia, beside temple works at Ur. The law code is told on one side only. What both affirm is his kingship as the dynasty’s first ruler at Ur.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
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

const enmetenaUrlummaPlace: EraLine = {
  id: 'enmetena_urlumma_place',
  name: 'Lagash to Umma',
  from: '-2400',
  to: '-2400',
  domain: 'land',
  routeKind: 'march',
  mover: 'Lagash',
  summary:
    'Enmetena of Lagash defeated Ur-Lumma in the field; the beaten ruler abandoned his charioteers and fled to Umma, where he was killed.',
  waypoints: [
    { name: 'Lagash', lat: 31.418842, lng: 46.4114032 },
    { name: 'Umma', lat: 31.6686617, lng: 45.8875727 },
  ],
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

const urElamPlace: EraLine = {
  id: 'ur_elam_place',
  name: 'Ur',
  from: '-2004',
  to: '-2004',
  domain: 'land',
  mover: 'Elam',
  summary: 'An Elamite army destroyed Ur and overthrew the Third Dynasty at the end of its rule.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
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

const sargonLugalzagesiPlace: EraLine = {
  id: 'sargon_lugalzagesi_place',
  name: 'Uruk',
  from: '-2334',
  to: '-2334',
  domain: 'land',
  mover: 'Akkad',
  summary: 'Sargon of Akkad defeated Lugalzagesi, king of Uruk, and captured him in battle.',
  waypoints: [{ name: 'Uruk', lat: 31.3231771, lng: 45.6384763 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi',
      publisher: 'Britannica',
    },
  ],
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Utu-hengal', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260311015638/https://www.britannica.com/biography/Utu-khegal',
      publisher: 'Britannica',
    },
  ],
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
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
  note: "A Lagash king-list gives Gudea, successor of Ur-Bau, about 2144–2124 BCE, and also a looser span of about 2150/2130–2120/2110, with one campaign and a claim to rule independently from south of Umma to the Gulf. Another reading calls him probably a governor under the Guti, who held much of Babylonia from about 2230 to about 2130, and a contemporary of Ur-Nammu. Both agree on the ensi title and on the rebuilding of Eninnu. The year 2144 is the opening of the tighter regnal pair and is not confirmed by the Guti synchronism. His wife was Ninalla, and Ur-Ningirsu followed him.",
  mapNote:
    'Lagash is the seat of Gudea’s rule; one account identifies the site with the modern mound of al-Hiba in southern Iraq.',
  levels: {
    primary: {
      cause: "After Ur-Bau, Gudea became ruler of Lagash and used the governor’s title, ensi, rather than a higher royal style.",
      what: "He held the city in the years after Akkad fell, and he became famous for building, above all the great temple Eninnu.",
      consequence: "Lagash prospered under those works, and diorite statues of him later carried his Sumerian words into the halls of museums.",
    },
    secondary: {
      cause: "The second dynasty of Lagash fills the gap after the Akkadian empire collapsed and before Ur absorbed the city. Gudea followed Ur-Bau. His inscriptions, almost entirely in Sumerian, mention one military campaign and say nothing of peer kings. The territory he describes runs south of Umma to the Persian Gulf, with Elam to the east and Larsa, Uruk and Ur to the west. How firmly he held every mile of that arc is not stated.",
      what: "He ruled as ensi, the title of a city governor, and the monumental record is architectural. The rebuilding of Eninnu, Ningirsu’s temple, dominates the memory, together with hard-stone statues dedicated to Ningishzida and inscribed with prayers. His wife was Ninalla, and his heir in the lists is Ur-Ningirsu. A working pair of years, about 2144 to 2124, sits beside a looser estimate of about 2150 or 2130 down to 2120 or 2110.",
      consequence: "Prosperity at Girsu under this prince is the last brilliance of an independent Lagashite house. Incorporation into the Third Dynasty of Ur came after him, apparently under a later successor, Nam-mahani. The statues made his face the best known of any Presargonic or post-Akkadian city ruler. They do not settle whether a Guti overlord stood behind the ensi’s chair.",
    },
    university: {
      cause: "Gudea’s accession is easy to narrate and hard to date. He follows Ur-Bau in the Lagash list, and one chronology prints about 2144 to 2124, with death about 2124. Another estimate spreads the same life across 2150 or 2130 to 2120 or 2110, the sort of either-or bracket Assyriologists use when year-names will not lock to a solar calendar. A further synchronism makes him a contemporary of Ur-Nammu, which would drag the reign down into the opening of Ur III. The year 2144 used here is the start of the tighter pair. It is not a date a second tradition prints.",
      what: "The political crux is the word ensi. Read one way, he is an independent prince of Lagash and its region, silent about other kings because he had no suzerain worth naming, and author of a single campaign. Read another way, he was probably a governor rather than a king, nominally under the Guti who dominated much of Babylonia from about 2230 to about 2130. Both readings use the same statues and the same Sumerian building texts. The Guti sentence explains the modesty of the title. The independence sentence explains the boast of distance, from the Gulf coast to the edge of Elam, and the refusal to mention a master.",
      consequence: "What no reading disputes is the building. Eninnu was reconstructed on a scale that made Girsu famous, and the diorite figures, dedicated to Ningishzida and covered with Sumerian, are why his name outlived the dynasty. Lagash entered Ur III after his reign, apparently when Nam-mahani, a later successor married into the Ur III house, could no longer stand apart. Little in the inscriptions prepares the reader for that end. They speak of one campaign, of temples, and of a ruler escorting divine statues from Girsu to Iri-kug. The silence about diplomacy is itself the evidence historians argue over.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Gudea",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Gudea",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Ur-Bau breathed his last. His daughter’s husband Gudea received the town.",
    what: "Around 2144 he ran the town as ensi. That job meant a governor, lower than a crowned boss.",
    consequence: "Workmen raised Ningirsu’s huge shrine Eninnu. Broken stones afterwards spread Gudea’s fame.",
  },
};

export const gudea: EraFigure = {
  id: 'gudea',
  name: 'Gudea',
  role: 'Ensi of Lagash',
  country: 'Lagash',
  allegiance: 'Lagash',
  note: 'One account gives a reign of about 2144 to about 2124 BCE. The other calls him a ruler of Lagash known above all for temple building.',
  story: "About 2144 BCE this governor held Lagash. Eninnu was rebuilt, and many likenesses remain.",
  bio: {
    primary:
      'Gudea ruled the city of Lagash as its ensi, a governor’s title, about 2144 BCE. He rebuilt the great temple Eninnu and left hundreds of statues of himself.',
    secondary:
      'Gudea was an important ruler of the city of Lagash in ancient Sumer. One account says he was the son-in-law of his predecessor Ur-Bau and reigned about 2144 to about 2124 BCE. The other calls him likely a governor rather than an independent king, famous for the reconstruction of the Eninnu temple and an extensive program of temple construction. The life they share is the ensi who made Lagash a seat of Sumerian temple culture.',
    university:
      'Gudea took the title ensi, the style of a governor rather than the lugal who claimed kingship. One account dates his reign about 2144 to about 2124 BCE, makes him the son-in-law and heir of Ur-Bau, and names his son Ur-Ningirsu II as successor; it also concedes that he reigned as an independent ruler over Lagash and its surrounding region. The other reads him as likely a governor under Guti control and a contemporary of Ur-Nammu of Ur III. The building they both record is the decisive fact: the reconstruction of the Eninnu temple for Ningirsu, an extensive program of temple construction, and the diorite statues with Sumerian inscriptions that later excavations carried to the Louvre and made his name a byword for Sumerian art.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gudea', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gudea',
      publisher: 'Britannica',
    },
  ],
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gudea', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gudea',
      publisher: 'Britannica',
    },
  ],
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
  note: "Ishbi-Erra is the man of Mari who founded Isin about 2017 BCE while Ibbi-Sin fought in Elam. His reign is also counted from about 2018 to about 1985 BCE, thirty-three years, matching the year-names and the Weld-Blundell Prism. The first five kings claimed Ur. He is presumed to have been a general or high official.",
  mapNote: 'Isin, on the middle Euphrates south of Babylon, where Ishbi-Erra founded a dynasty about 2017 BC; its first kings claimed authority over Ur to the south.',
  levels: {
    primary: {
      cause: "While Ur’s last king was fighting in Elam, an ambitious officer from inside the realm stepped forward.",
      what: "About 2017 BCE Ishbi-Erra took Isin and began a dynasty of his own in the south.",
      consequence: "The new house lasted more than two centuries, and its early kings claimed authority over Ur.",
    },
    secondary: {
      cause: "Ibbi-Sin was campaigning on the eastern front when a man of Mari, presumed a general or senior official, turned the danger to his own advantage and removed the master he had served.",
      what: "From about 2018 he counted thirty-three regnal years, a total matched by surviving year-names. He commissioned praise poetry, called himself a god in his own land, named his daughter En-bara-zi priestess of An in the twenty-second year, and built fortresses, though only one royal inscription remains.",
      consequence: "An Amorite line now ruled Isin. The first five of those rulers asserted rights over Ur to the south. Sumerian was already fading, and the court language of the new house was Akkadian.",
    },
    university: {
      cause: "The Weld-Blundell Prism enters Išbi-Erra for thirty-three years and thereby anchors the dynasty’s length, yet the political break is also pinned to 2017, the moment labelled his treason, a year before the round reign-start some tables prefer. That one-year slip is chronological noise, not a second founder. A prism can fix length without pinning the first political new year to a single month.",
      what: "Letters and later narrative show him magnifying the eastern crisis until the old capital’s overlord was isolated. Mari, his origin, supplied the memory of an outsider who had held high office. The ideological package was familiar: hymns, divine self-description as Dingir-kalam-ma-na, and a daughter installed in a priesthood the previous king’s daughter had held. Seven hymns still carry more of his self-presentation than stone monuments do.",
      consequence: "Isin’s century-scale success mattered because it inherited Ur’s claim while speaking Akkadian. Authority over the southern metropolis was asserted by the early reigns, even though the Elamite ruin of that metropolis belongs to a slightly later disaster. Lipit-Ishtar, fifth in the line, would later publish laws, a sign that the house now legislated as a successor state.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Ishbi-Erra",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Ishbi-Erra",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "During Ibbi-Sin’s time at Ur, Elam fought the realm. A challenger climbed from the staff.",
    what: "Near 2017 Ishbi-Erra seized Isin. He stamped years with his labels and opened Isin’s ruling house.",
    consequence: "Isin’s ruling house endured beyond two hundred years. Early monarchs demanded sway over southern Ur.",
  },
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
  note: "Both the Larsa king list and the city survey open Naplanum’s dynasty about 2025 BCE and make him contemporary with Ishbi-Erra of Isin. The list ends him about 2004 BCE; the survey ends him about 2005. Ur III tablets mention him often and place him at Kisig, likely Tell al-Lahm, near Ur, which leaves the degree of independence uncertain.",
  mapNote: 'Larsa, a southern city near the old kingdom’s archives, whose independent line was inaugurated by Naplanum about 2025 BC, a contemporary of Ishbi-Erra at Isin.',
  levels: {
    primary: {
      cause: "As the kingdom based at Ur lost its grip, a southern city began to keep a ruler of its own.",
      what: "About 2025 BCE Naplanum opened the royal line of Larsa, and clerks of Ur still named him in their tablets.",
      consequence: "Kings followed him there for generations, while his contemporary Ishbi-Erra founded a rival line at Isin.",
    },
    secondary: {
      cause: "During Ibbi-Sin’s hard years, a time remembered for severe famine, this figure stands first on the later Larsa king list preserved in Louvre tradition. Ur III bookkeeping names him often enough that he is no retrospective fiction.",
      what: "Part of the time he resided at Kisig, thought to be Tell al-Lahm, beside Ur rather than inside the walls of the town credited to him. That town, modern Tall Sankarah, lies about twenty miles, or thirty-two kilometres, southeast of Uruk.",
      consequence: "Surveys of the city treat the new line as independent and run it to about 2005, overlapping the founder of the competing court at Isin. The prosperous age of the place is tied to this inauguration.",
    },
    university: {
      cause: "The awkward question is what frequent mentions in imperial paperwork actually prove. A man who still appears in Ur’s ledgers, living at Kisig near the old capital, may have been a notable inside Ibbi-Sin’s administration rather than a sovereign on day one. Against that, the same opening year is used for an independent dynasty. Residence and ledger entries are not the same thing as a coronation.",
      what: "Larsa had prehistoric beginnings, yet its famous wealth belongs to the house begun now. Sitting the first ruler beside Ur, not in the city whose list he heads, suggests early power was personal and local, gathered next to the imperial seat. The list itself is a later composition, so the political temperature of the title stays soft.",
      consequence: "Whatever the degree of freedom, a second southern court now shared the generation with Isin. A terminal date of 2004 in the king list stands one year off 2005 in the city survey. The line he opened lasted for centuries, long enough that a much later Babylonian king would still have to break it. Historians still weigh ledger presence against the later list’s portrait of a founder.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Naplanum",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Larsa",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Ur’s Third Dynasty grew shaky. Provincial officers stayed put. One climbed up inside a southern town.",
    what: "Near 2025 Naplanum opened Larsa’s royal line. Ur’s papers still named him then.",
    consequence: "Many monarchs came after him at Larsa. Rival Isin started under Ishbi-Erra, living at the same moment.",
  },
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Naplanum', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Larsa', publisher: 'Encyclopaedia Britannica' },
  ],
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ishbi-Erra', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Isin', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Ishbi-Erra', publisher: 'Encyclopaedia Britannica' },
  ],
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
  story: {
    cause: "Eshnunna sat in the Diyala valley under Ur’s Third Dynasty. After the crash its boss quit the southern orders.",
    what: "Near 2026 Ituria’s boy dropped the governor label. He named himself monarch and picked a hometown year-count. The town ran alone.",
    consequence: "Eshnunna joined the little free realms replacing Ur. Local bosses kept a hometown deity. Babylon seized the town ages afterward.",
  },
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
  note: "Encyclopaedia Britannica judges that Sargon’s claim to have conquered Ebla was cast in doubt by the excavations, and that the fire was probably the work of his grandson Naram-Sin about 2240 BCE. Michael Astour argues that the destroyed archives match politics before the Akkadian empire, not only Naram-Sin’s reign, and that Kish was still independent in the tablets, making Sargon an unlikely agent. The city is Tell Mardikh in Idlib, excavated by Paolo Matthiae from 1964 to 2011. The year follows the probable Naram-Sin date, with that dispute kept in view.",
  mapNote: 'Ebla lies at the mound of Tell Mardikh in northwestern Syria; the article prints the coordinates of the site.',
  levels: {
    primary: {
      cause: "Ebla, a rich trading kingdom in western Syria, grew wealthy enough to draw the attention of Akkadian kings.",
      what: "Fire destroyed the city on the mound of Tell Mardikh, and the trading kingdom of Ebla came to an end.",
      consequence: "The kingdom’s tablets stayed in the ground until modern digging on that mound brought Ebla’s records back to light.",
    },
    secondary: {
      cause: "Prosperity on the Syrian plain made Ebla, modern Tell Mardikh in the Idlib region, impossible for the Akkadian dynasty of about 2334 to 2154 to ignore. Sargon’s claim to have conquered the city was shaken once the excavators read the tablets. The fire that ended the palace age is instead probably the work of his grandson Naram-Sin, about 2240.",
      what: "Flames consumed the city and sealed an archive that, at points, duplicates broken texts from Sumer and so now deepens the study of Sumerian itself. The political horizon inside those tablets still describes Kish as independent. That detail is why a destruction by Sargon, who dealt with Kish only after Lugalzagesi, fits the documents badly. The mound’s coordinates sit near 35.8 north and 36.8 east.",
      consequence: "The Bronze Age kingdom stopped. Occupation of the tell did not. The site had been built up from about 3500 and was not finally abandoned until the seventh century of the common era. Paolo Matthiae’s excavations, from 1964 to 2011, recovered the outer wall, the entrance called Damascus, and the tablets that let the argument about the fire be conducted from Ebla’s own words.",
    },
    university: {
      cause: "Ebla’s destruction is a case where a royal boast, a burn layer, and an archive do not automatically name the same attacker. The Akkadian dynasty, about 2334 to 2154, certainly had motive: a rich Syrian trading capital on the road toward the Mediterranean. Sargon’s inscription claiming the conquest is exactly what the digs have made doubtful. The working attribution in the standard geographical account is therefore his grandson Naram-Sin, about 2240. That sentence is already hedged. It says the fire was probably his.",
      what: "Michael Astour’s reading of the archives pushes the doubt further. He holds that the tablets, at the moment of their destruction, reflect politics from before the Akkadian empire existed, not merely the later years of Naram-Sin. Kish appears independent. Lugalzagesi sacked Kish and was himself killed by Sargon, and only after that sequence could Sargon have been the man who burned Ebla, or Ibla as the texts also spell it. If the archive still thinks Kish free, the destruction sits earlier than Sargon’s Syrian raid, whatever a victory inscription asserts. The completeness of the Ebla corpus, repeating fragments known from Sumer, is what makes this political test possible.",
      consequence: "The year 2240 is retained here as the probable Naram-Sin date, with the disagreement left in the open. It is not a day, and it is not a point on which the archive and the Akkadian boast agree. What the mound does confirm is the place: Tell Mardikh, Tall Mardikh, in north-western Syria, dug by Paolo Matthiae between 1964 and 2011. The kingdom’s end is the fire. The language and the diplomatic lists waited underground until that excavation, and later building on the same tell belongs to other ages.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Ebla",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Ebla",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A mighty southern realm wanted the northern market town. Soldiers marched toward it.",
    what: "Fighters set the grand houses alight. Shopkeepers lost their home forever.",
    consequence: "People forgot the old speech. Diggers much later uncovered clay tablets inside the hill.",
  },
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

const urukaginaLagash: EraEvent = {
  id: 'urukagina_lagash',
  date: '-2370',
  precision: 'year',
  title: 'Urukagina takes Lagash',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Lagash'],
  figures: [],
  note: "Urukagina, son of Engisa, followed Lugalanda as governor and later took the title king. ARCANE places the defeat by Lugalzagesi in his late seventh or early eighth regnal year and allows about ten years near 2324–2315±30 or 2316–2307±30. Another chronology prints about 2378–2368 BCE. The year 2370 used here sits with that higher pair and is not a shared absolute date. An Early Sargonic namesake may be a different man. His wife Sagsag buried Baranamtarra, Lugalanda’s widow, in his second year.",
  mapNote: "Lagash proper is the mound of al-Hiba, while the inscriptions of Urukagina and the end of his reign belong to its capital Girsu, the mound called Tello; the point sits on the accepted Lagash row.",
  levels: {
    primary: {
      cause: "After Lugalanda died, Lagash passed to Urukagina, a man who said the gods themselves had named him to rule.",
      what: "He governed from Girsu, and records of his house still name his wife Sagsag beside the rites for the dead consort of the prince before him.",
      consequence: "In his later years Lugalzagesi of Umma defeated him, sacked Lagash, and left him ruling only at Girsu.",
    },
    secondary: {
      cause: "The first Lagash dynasty ran from Urnanshe down to this last prince. After Lugalanda’s death the heir was not a son of the dead man. Urukagina, son of Engisa, took the governor’s office and claimed a divine appointment. Administrative tablets style him ensi before the year-names switch and call him lugal, king.",
      what: "His wife was Sagsag. In his second year she oversaw the funeral of Baranamtarra, Lugalanda’s widow, with lamentation singers at the place of mourning. By the fourth and sixth years of his kingship, tablets already mention a man of Umma. Late in year seven, or early in year eight, Lugalzagesi defeated him. The conquest of Lagash falls in that narrow regnal window, after which the loser is king of Girsu only.",
      consequence: "Umma’s expansion, blessed at Nippur by the priests of Enlil, swallowed the older rival. A lament accuses Umma’s men of sin against Ningirsu. The absolute calendar stays soft: ten years can be parked in the 2370s or, in the ARCANE columns, near 2320 with a thirty-year margin. The relative facts do not move. He followed Lugalanda, ruled about a decade, and lost the great city to Lugalzagesi.",
    },
    university: {
      cause: "Succession at Presargonic Girsu was not automatic descent. The archival formula is blunt: after Lugalanda died, none of his sons followed, and Urukagina son of Engisa became governor. A claim of divine naming sits beside that bureaucratic fact, the usual marriage of piety and office in Sumerian kingship. Whether Lugalanda lived on for a few years with a lesser title is a side question. The dated tablets care more about who issued allocations from the temple stores.",
      what: "Year formulae distinguish Ukg E, the ensi phase, from Ukg L, the lugal phase. Documents of L 4 to L 6 already know a man of Umma. L 7 still calls Urukagina king of Lagash. L 7/8 records the defeat, the conquest, and the shrunken title king of Girsu. That internal count is firmer than any attempt to hang the decade on a single BCE pair. One chronology prints about 2378 to 2368. Sallaberger and Schrakamp print about 2324–2315 or 2316–2307, each plus or minus thirty years. The year 2370 chosen here sits inside the higher pair. It is not a year the cones themselves number.",
      consequence: "Homonymy muddies the aftermath. An Early Sargonic bearer of the same name may be another person, so a later legal monument cannot be glued to this prince without argument. The political ending is clearer. Lugalzagesi of Umma, already reaching for a kingship of the land through Enlil’s cult at Nippur, destroyed Lagash and left the loser on Girsu. Building inscriptions that count hundreds of thousands of fired bricks belong to the piety of the reign. They are not a shared tally, and they did not save the city when the canals and the armies turned.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Urukagina",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf",
      publisher: "Brepols",
    },
  ],
  story: {
    cause: "For many years Girsu ran Lagash. Following Lugalanda, Urukagina grabbed temples and payments.",
    what: "He pressed fresh rules onto clay cones. Workers hid them under Girsu. Those lines drop harsh fees.",
    consequence: "Lugalzagesi from Umma beat him and looted Lagash. Urukagina kept only Girsu’s smaller crown.",
  },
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Urukagina', publisher: 'Wikipedia' },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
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
    {
      url: "https://en.wikipedia.org/wiki/Rimush",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "A young prince took the crown. Southern towns slammed their gates.",
    what: "He smashed those gates town by town. A carved boast listed thousands slain.",
    consequence: "Beaten chiefs were pushed aside. Two later kings still ruled that land.",
  },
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
  sources: [
    { url: "https://en.wikipedia.org/wiki/Rimush", publisher: "Wikipedia" },
    { url: "https://www.britannica.com/biography/Rimush", publisher: "Encyclopaedia Britannica" },
  ],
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
    {
      url: "https://en.wikipedia.org/wiki/Mentuhotep_II",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/dynasty/11th-dynasty-upper-egypt/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "The country had broken into two courts. One sat upstream and one sat downstream.",
    what: "Upstream soldiers walked down the water for many seasons. They finally captured the downstream capital.",
    consequence: "One palace ruled the whole country again. A long quiet time followed that victory.",
  },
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mentuhotep_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Mentuhotep-II', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const mentuhotepTempleDeirElBahari: EraEvent = {
  id: 'mentuhotep_temple_deir_el_bahari',
  date: '-2025',
  precision: 'year',
  title: 'Mentuhotep II raises his mortuary temple at Deir el-Bahari',
  kind: 'rising',
  fronts: ['africa'],
  countries: ['Thebes'],
  figures: [],
  note: "No year is printed for the temple by either record. Wikipedia gives the reign as c. 2060 to c. 2040 BC over south Egypt and c. 2040 to c. 2009 BC over all Egypt, counts 51 years on the Turin King List, and places the death at c. 2009 BC; Livius.org places the eleventh dynasty at c.2140 to c.2000 and records the reunification and the building. The middle of the c. 2040 to c. 2009 span is used, as for other buildings in this chapter without printed years.",
  mapNote: "The point marks Deir el-Bahari above the Theban necropolis on the west bank at Luxor, where Mentuhotep II raised his great mortuary temple; the terraced site still stands among the cliffs.",
  levels: {
    primary: {
      cause: "After the long civil wars ended, Mentuhotep II ruled all Egypt from Thebes and raised a monument for his death.",
      what: "His mortuary temple rose at Deir el-Bahari above the Theban necropolis, carrying the name Akh-sut Nebhepetre.",
      consequence: "The complex broke with pyramid tradition and inspired the temples of Hatshepsut and Thutmose III centuries later.",
    },
    secondary: {
      cause: "The eleventh dynasty held the south from Thebes, and Mentuhotep II ended the tenth dynasty at Heracleopolis to reunify the two lands. With the country quiet under one court, his building projects could turn to the monuments of kingship, and his mortuary temple was the most ambitious of them.",
      what: "The temple stood at Deir el-Bahari above Thebes and was called Akh-sut Nebhepetre, Transfigured are the places of Nebhepetre. Its many architectural innovations broke with the Old Kingdom tradition of pyramid complexes, and religiously it was the earliest mortuary temple where the king enacts ceremonies for the deities instead of only receiving offerings.",
      consequence: "Five and a half centuries later the same cliffs received the temples of Hatshepsut and Thutmose III, which Wikipedia calls a major source of inspiration drawn from Mentuhotep’s temple. The complex also identified the dead king with Osiris, and its decoration and royal statuary carried that Osirian message.",
    },
    university: {
      cause: "Mentuhotep II was the third ruler of the eleventh dynasty, a Theban house that began as a local dynasty and ended the tenth dynasty at Heracleopolis. Wikipedia gives his reign as c. 2060 to c. 2040 BC over south Egypt and c. 2040 to c. 2009 BC over all Egypt, counts 51 years on the Turin King List, and places his death at c. 2009 BC. Livius.org dates the dynasty c.2140 to c.2000 and records the reunification and the building of the temple.",
      what: "The mortuary temple at Deir el-Bahari carried the name Akh-sut Nebhepetre, Transfigured are the places of Nebhepetre, and Wikipedia calls it Mentuhotep’s most ambitious and innovative building project. Its architectural innovations mark a break with the Old Kingdom tradition of pyramid complexes and foreshadow the Temples of Millions of Years of the New Kingdom. Religiously the innovations run deeper: it is the earliest mortuary temple where the king is not the recipient of offerings but enacts ceremonies for the deities, in this case Amun-Ra, and the decoration and royal statuary emphasize the Osirian aspects of the dead ruler, identifying the king with Osiris.",
      consequence: "The temple’s influence ran long: Wikipedia calls it a major source of inspiration for the nearby temples of Hatshepsut and Thutmose III, 550 years later, and its form foreshadows the Temples of Millions of Years of the New Kingdom. The site itself still stands at Deir el-Bahari on the west bank at Luxor, the point this line marks. Livius.org records the building in its summary of the dynasty, and no year is printed by either record, so the middle of the c. 2040 to c. 2009 reign span is used.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mentuhotep_II', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/dynasty/11th-dynasty-upper-egypt/', publisher: 'Livius.org' },
  ],
  story: {
    cause: "Mentuhotep II ruled a reunified Egypt from Thebes. He chose a tomb above the old necropolis.",
    what: "A great mortuary temple rose at Deir el-Bahari. Its name meant Transfigured are the places of Nebhepetre.",
    consequence: "The temple broke with pyramid tradition. Later rulers looked back to it for their own temples.",
  },
};

const mentuhotepTempleDeirElBahariPlace: EraLine = {
  id: 'mentuhotep_temple_deir_el_bahari_place',
  name: 'The mortuary temple at Deir el-Bahari',
  from: '-2025',
  to: '-2025',
  domain: 'land',
  routeKind: 'site',
  mover: 'Thebes',
  summary:
    'In the middle of his reign Mentuhotep II raised his great mortuary temple at Deir el-Bahari above Thebes.',
  waypoints: [{ name: 'Deir el-Bahari', lat: 25.7376127, lng: 32.6073986 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mentuhotep_II', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/dynasty/11th-dynasty-upper-egypt/', publisher: 'Livius.org' },
  ],
};

export const mentuhotepNubia: EraEvent = {
  id: 'mentuhotep_nubia',
  date: '-2032',
  precision: 'year',
  title: 'Mentuhotep II pushes his rule south into Nubia',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Thebes', 'Nubia'],
  figures: [],
  note: "The campaigns are dated by regnal years, not calendar years. Wikipedia places them in the 29th and 31st years of the reign, under the vizier Khety, and calls the record the first attested appearance of the term Kush for Nubia in Egyptian records; its reign runs c. 2060 to c. 2040 BC over south Egypt and c. 2040 to c. 2009 BC over all Egypt, so the 29th year falls near 2032 BC. Encyclopaedia Britannica says only that northern Nubia was annexed later in the reign, within a scheme that gives the reign as 2008 to 1957 BC. The year used here follows the Wikipedia regnal years.",
  mapNote: "The point marks Elephantine Island at the first cataract, the island fortress where Mentuhotep posted a garrison so that troops could be deployed rapidly southwards; it anchors the annexation of northern Nubia.",
  levels: {
    primary: {
      cause: "Nubia had won its independence while Egypt was broken, and the Theban king turned his armies south once the land was whole.",
      what: "Mentuhotep II campaigned south under his vizier Khety in the 29th and 31st years of his reign, and northern Nubia was annexed.",
      consequence: "The record first names the land Kush, and a garrison was posted on Elephantine Island to hold the road south.",
    },
    secondary: {
      cause: "Nubia had gained its independence during the First Intermediate Period, when no single court controlled the Nile valley. After the reunification, Mentuhotep II could turn the armies of a whole kingdom south, and the campaigns that followed carry the first attested appearance of the term Kush for Nubia in Egyptian records.",
      what: "The campaigns were launched in the 29th and 31st years of the reign under the command of the vizier Khety. Britannica records the result plainly: northern Nubia was annexed later in the reign. To hold the new frontier the king posted a garrison on the island fortress of Elephantine, at the first cataract, so that troops could be deployed rapidly southwards whenever the need arose.",
      consequence: "The annexation carried Egyptian rule beyond the first cataract, and the garrison on Elephantine Island gave the court a fortress from which troops could be deployed rapidly into the land. The name Kush entered the Egyptian records for the first time in these campaigns.",
    },
    university: {
      cause: "During the First Intermediate Period Nubia, the land south of the first cataract, gained its independence from Egypt, and the term Kush would enter Egyptian records only generations later. Mentuhotep II reunified the two lands and ended the tenth dynasty at Heracleopolis; with the valley quiet under one court, the armies of the eleventh dynasty could be turned south. Wikipedia places the campaigns in the 29th and 31st years of his reign, under the command of his vizier Khety, and Britannica records that northern Nubia was annexed later in the same reign.",
      what: "The Wikipedia article is precise about the machinery: the campaigns were launched under the command of the vizier Khety, in the 29th and 31st years of the reign, and the record of them carries the first attested appearance of the term Kush for Nubia in Egyptian records. The article also prints the frontier measure: Mentuhotep posted a garrison on the island fortress of Elephantine, at the first cataract above the modern town of Aswan, so that troops could be rapidly deployed southwards. Britannica gives the result in one clause — northern Nubia was annexed later in the reign — and dates the reign itself differently, from 2008 to 1957 BC.",
      consequence: "The annexation gave Egypt a frontier beyond the cataract and a fortress at Elephantine from which troops could move rapidly into the south, and the name Kush entered the Egyptian records in these very campaigns. The chronology rests on regnal years rather than calendar years: the 29th year of a reign that Wikipedia dates from c. 2060 BC falls near 2032 BC, while Britannica’s scheme, which gives the reign as 2008 to 1957 BC, would place the same events some fifty years later. The card follows the Wikipedia regnal years and marks the garrison island as the point of the line.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mentuhotep_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Mentuhotep-II', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Nubia had grown independent while Egypt was broken. The reunified king turned south.",
    what: "The armies marched under the vizier Khety. Northern Nubia was annexed to the kingdom.",
    consequence: "A garrison held the island fortress. The records now named the land Kush.",
  },
};

const mentuhotepNubiaPlace: EraLine = {
  id: 'mentuhotep_nubia_place',
  name: 'The garrison at Elephantine',
  from: '-2032',
  to: '-2032',
  domain: 'land',
  routeKind: 'site',
  mover: 'Thebes',
  summary:
    'In the 29th year of his reign Mentuhotep II annexed northern Nubia and garrisoned Elephantine Island at the first cataract.',
  waypoints: [{ name: 'Elephantine Island', lat: 24.0910553, lng: 32.8901110 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mentuhotep_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Mentuhotep-II', publisher: 'Encyclopaedia Britannica' },
  ],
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
  note: "The year of the fighting is not fixed. The Wikipedia article gives Intef II a reign of 2112 to 2063 BC and says Abydos changed hands several times before he held it and extended his rule to the thirteenth nome. Ancient Egypt Online likewise records repeated changes of possession and a final Theban hold as far as Asyut. The Turin Canon’s 49 years, and the modern tables of Clayton and Shaw cited beside it, still do not pin the first clash to one calendar year.",
  mapNote: "The march runs north from Thebes, whose modern city is Luxor, to Abydos, the sanctuary of Osiris, the town both accounts name as the prize.",
  levels: {
    primary: {
      cause: "Rival courts at Thebes and Herakleopolis both needed Abydos, where Egypt’s earliest kings lay buried, once the old single kingdom had broken apart.",
      what: "Theban columns pressed north and the place changed masters more than once. Wahankh Intef II ended holding Abydos, with his border closer to Asyut.",
      consequence: "The southern realm now possessed the ancient cemetery. Herakleopolitan rulers had lost the shrine that tied a pharaoh to Egypt’s first dynasties.",
    },
    secondary: {
      cause: "Wahankh Intef II governed from Thebes while another line of pharaohs sat at Herakleopolis. Abydos lay between those capitals and housed the tombs of the earliest rulers, so seizing it announced a claim on the whole Nile valley. Once Ankhtifi was dead, the Theban ruler had drawn the southern nomes into one bloc reaching the First Cataract. The Thinite district was the prize still unfinished.",
      what: "Campaigning northward, his troops and the Herakleopolitan forces passed Abydos back and forth. The soldier Djary later set down a fight with the house of Khety on the north side of Thinis. When the struggle closed, authority ran from the cataract to the thirteenth nome, about as far as Asyut, and the cemetery remained in Theban hands.",
      consequence: "Holding that cemetery let the Theban court speak as heir of the early kings rather than as a provincial power. The treasurer Tjetjy, on a stone now in the British Museum, described a realm running from Yebu to Abydos. The northern dynasty kept the delta, yet it had lost the sacred centre that had anchored its standing in Middle Egypt.",
    },
    university: {
      cause: "Eleventh Dynasty dating is still a count of regnal years rather than an astronomical fix. The Turin Canon allots this king forty-nine years, but editors slide that block along the absolute calendar. Peter Clayton and Ian Shaw, the modern authorities usually set beside the canon, do not share one accession figure. Geography is firmer than the arithmetic. A southern kingdom based at Thebes had absorbed the valley down to the cataract and then met a northern kingdom whose seat was Herakleopolis. Abydos was the necropolis of the first pharaohs, so possession of it worked as an argument about legitimate succession, not merely as a border post.",
      what: "The fighting is known from officials’ autobiographies, not from a running royal annal. Those memoirs describe repeated seizures of the Thinite region and a final southern success, with the frontier carried toward the neighbourhood of Asyut. No memoir dates the opening clash to a single civil year. The same outline, a town taken and retaken until the Theban king kept it, is what the monumental record sustains. Later king-lists preserve the reign’s length without narrating the marches.",
      consequence: "Theban control of the necropolis changed the political language of the south. A ruler who could claim the burial ground of the first dynasties was no longer only a nome chief. The northern line survived in the delta, but the ideological centre of early kingship had left its hands. That shift prepared the fuller reunion under Nebhepetre Mentuhotep, without itself ending the Herakleopolitan kingdom. The absolute year stays approximate because the canon and the modern tables still disagree on where the forty-nine years sit.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Intef_II",
      publisher: "Wikipedia",
    },
    {
      url: "https://ancientegyptonline.co.uk/intefii/",
      publisher: "Ancient Egypt Online",
    },
  ],
  story: {
    cause: "A holy town stood between two crowns. The upstream crown wanted it badly.",
    what: "Fighters clashed there again and again. Upstream men stayed in the end.",
    consequence: "That holy town was theirs. Their land now stretched much farther downstream.",
  },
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Intef_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Intef-II', publisher: 'Encyclopaedia Britannica' },
  ],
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
  note: "The Sumerian King List, known from copies near 2000 BCE, calls Kubaba an innkeeper, gives her a hundred years, and says she strengthened Kish before kingship passed to Akshak and returned under Puzur-Suen. A historical sketch of Kish still prints a reign about 2400 BCE and a tradition that she held the city against Lagash and Uruk, while warning that the list was shaped by later scribes. The unusual writing of the name, kug-Bau, is one reason she is often treated as legendary. The year here is the shared circa 2400.",
  mapNote: 'Kish alone. Both sources name the city whose kingship she took, and one locates it at the mound called Tell Uhaymir. The list then hands kingship to Akshak, whose site is unsettled, and no march is described anywhere in either account, so nothing else can be attached.',
  levels: {
    primary: {
      cause: "Kish needed a strong ruler, and old memory answered with an innkeeper who took the throne among kings.",
      what: "Kubaba, also called Kug-Bau, held Kish. Scribes remembered her as the woman who made the city’s foundation firm.",
      consequence: "Her fame left a rare woman’s name at the heart of Kish’s kingship, long before later dynasties claimed that same city.",
    },
    secondary: {
      cause: "Kish carried a peculiar prestige in northern Babylonia, for later ages said that legitimate rule had first come down to earth there. Into a weak stretch of that story the compilers set a tavern-keeper. The political shadow they were explaining was the rise of Akshak, ready to receive kingship once her tenure closed.",
      what: "The Sumerian King List, set down near 2000 BCE, writes her name kug-Bau, understood as radiant Baba or silver of Baba, and grants a hundred years with the rank lugal. She is an innkeeper, and the text credits her with strengthening Kish. Around 2400 BCE she is also said to have held the city free of Lagash and of Uruk, a rare woman in a sequence of men.",
      consequence: "When the hundred years end, kingship leaves Kish for Akshak and later returns with her son Puzur-Suen. The arithmetic is too long for an ordinary life, yet the episode still does political work. It explains how the prestige city regained its footing and kept a claim to be the seat of rightful rule in the north.",
    },
    university: {
      cause: "Using the Sumerian King List as a window on the age before Sargon is a standing problem of Mesopotamian historiography. Much of what precedes the Akkadian empire was arranged by later scribes who wanted living dynasties to touch Kish’s ancient aura. Kug-Bau, or Kubaba, reigning in that reconstructed horizon about 2400 BCE, sits inside the problem. A tavern-keeper crowned where men usually ruled is exactly the sort of figure a compiler might invent to fill a gap, or might preserve because she was too odd to forget.",
      what: "Cuneiform writes kù-dba-ú, kù-dbu-ú, or ku-ub-ba-bu-ú, and the Reallexikon der Assyriologie enters her as Ku(g)-Baba. The first sign can be read kug rather than ku. An atypical form has been used to deny that any such queen lived. The list’s own epithet is the innkeeper, mí LÚ.KAŠ.TIN, and its verb is that she strengthened, or made firm, the foundation of Kish. A hundred-year reign is a schematic number, kin to other impossible spans in the same composition, not a biological datum.",
      consequence: "The list’s plot moves kingship from Kish to Akshak and back again under Puzur-Suen, a temporary transfer rather than a conquest narrative with armies and dates. A separate historical sketch adds independence from Lagash and Uruk, which the list does not need for its theology of descending rule. Readers can keep the circa 2400 memory and still refuse the century and the royal title. What remains, if anything historical remains, is a woman’s name used to anchor Kish at the moment when kingship was thought to be slipping away.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Kubaba",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.worldhistory.org/Kish/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Kish slipped behind Akshak up in Babylonia. An alehouse keeper grabbed the crown.",
    what: "Kubaba, once spelled Kug-Bau, sat as ruler. Writers called her lugal. No other lady got that word.",
    consequence: "Old tales move the crown from Kish to Akshak. It returns under her boy Puzur-Suen.",
  },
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
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kubaba', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Kish/', publisher: 'World History Encyclopedia' },
  ],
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
  story: {
    cause: "The dead monarch’s boy took the crown next. He stayed boss roughly twenty-five summers.",
    what: "Squabbles with nearby folk never split his lands. Hill clans pressed the border. Nobody lasted once he was gone.",
    consequence: "Chaos swallowed the capital. Two bosses brought calm back. One lasted twenty-one summers, another fifteen.",
  },
};

export const shulgiReforms: EraEvent = {
  id: 'shulgi_reforms',
  date: '-2094',
  precision: 'year',
  title: 'Shulgi standardises the kingdom and takes the divine title',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Ur'],
  figures: [],
  note: 'The middle chronology gives Shulgi’s reign about 2094 to 2047 BC, and Wikipedia’s infobox prints c. 2094 to c. 2046 BC with death c. 2046. The year used here opens the reign rather than dating one act of reform, since the standardisation, the road works, and the divine cult are spread across the whole reign in both tellings. Britannica prints the dynasty’s span as c. 2112 to c. 2004.',
  mapNote: 'The point sits at Ur, the capital Shulgi ruled and the seat of his reforms. His year names also record road works, including the straightening of the road from Nippur, but the kingdom’s centre stays Ur.',
  levels: {
    primary: {
      cause: 'Shulgi, son of Ur-Nammu, took the throne of Ur about 2094 BC, after Gutian rule had broken and his father had founded the third dynasty.',
      what: 'He standardised weights and measures across the realm, repaired roads and canals, restored sanctuaries, and was worshipped as the protector god of his land.',
      consequence: 'The reformed kingdom lasted about a century, until Elam rose in rebellion and overthrew the dynasty of Ur.',
    },
    secondary: {
      cause: 'Shulgi acceded at Ur about 2094 BC as son and successor of Ur-Nammu, the founder of the third dynasty, which arose after Utu-Hengal threw off the Gutians. The realm his father built was held together by conquest alone, and the opening years of the reign show a court intent on binding the cities into one administration.',
      what: 'The programme reached deep into daily life. Provincial governors answered to the crown, major sanctuaries were restored, and roads and canals were built and repaired, with one year name marking the straightening of the road from Nippur. Weights and measures were standardised across the cities, and the legal code issued by his father was compiled. Shulgi allied with Mari through a royal marriage, and he was worshipped as protector god of the land, with temples, statues, and festivals in his honour, one of them naming a month of the kingdom’s calendar.',
      consequence: 'The settlement held for a century. The dynasty ran from about 2112 to 2004 BC, and Shulgi’s divine title outlived his reign. Elam, conquered early in his rule, rose again in rebellion and brought the house of Ur down, an event remembered afterwards in dirges and omen texts.',
    },
    university: {
      cause: 'The middle chronology places the reign of Shulgi at about 2094 to 2047 BC, the second of the rulers of the third dynasty of Ur after Ur-Nammu, and the dynasty itself at about 2112 to 2004 BC. His father had taken kingship in the south after the Gutian collapse, and the new house needed a logic of rule that conquest alone could not supply. Shulgi’s answer was standardisation: one administration, one set of measures, one legal tradition, and one king whose status was lifted above the old pattern of city stewardship.',
      what: 'The evidence is administrative and liturgical. Year names record road works, including the straightening of the road from Nippur; texts show a provincial administration under royal governors; sanctuaries were restored and endowments recorded. Weights and measures were standardised, and a legal code associated with his father was compiled into the corpus. Diplomacy reached Syria, where an alliance with Mari was cemented by marriage: a son of Shulgi married the daughter of King Apil-kin, who took the name Taram-Uram. The theological climax was the king’s own deification. Hymns present Shulgi as adopted into the divine family of Uruk, son of the goddess Ninsun and King Lugalbanda and thus brother of Gilgamesh, and temples, cult statues, and month-naming festivals mark him as protector god of the land rather than the god of one city.',
      consequence: 'The administrative state Shulgi built is among the best-documented of its age, and it carried the dynasty through the crises of his successors. The dynasty ended when Elam, vassal after a virtual conquest early in Shulgi’s reign, rebelled and overthrew the house of Ur, an event Mesopotamia remembered in dirges. The pattern of divine kingship he promoted returned in later Mesopotamian courts, and the standardised measures outlived the dynasty that fixed them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shulgi', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260215030107/https://www.britannica.com/biography/Shulgi',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'Shulgi took his father’s throne at Ur. The land needed one set of rules.',
    what: 'He fixed the weights and measures. He mended the roads, and towns worshipped him as a god.',
    consequence: 'His dynasty ran a hundred years. Elam rose and broke it.',
  },
};

export const urNammuCode: EraEvent = {
  id: 'ur_nammu_code',
  date: '-2100',
  precision: 'year',
  title: 'Ur-Nammu issues the oldest known law code',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Ur'],
  figures: [],
  note: 'Wikipedia dates the reign of Ur-Nammu to 2112–2095 BC and credits the laws to him in the preface, while the encyclopedia places the code in the middle of the 21st century BC. The year used here, about 2100, sits inside both spans. The code survives only on Old Babylonian copies written centuries after the promulgation, so no tablet can be tied to a single day of issue.',
  mapNote: 'The point sits at Ur, the city whose king gave the laws their name. Fragments of copied tablets were later dug from Ur itself in 1965, and from Nippur in 1952.',
  levels: {
    primary: {
      cause: 'Ur-Nammu ruled Ur and the cities of the south after the Gutian collapse, and he gave his realm a written law instead of rule by custom alone.',
      what: 'Scribes wrote his judgments on clay tablets in Sumerian, setting fines for bodily injury and the flight of slaves, and naming the gods who called him to kingship.',
      consequence: 'The code is the oldest law text known so far, three centuries older than the later collection of Hammurabi.',
    },
    secondary: {
      cause: 'Ur-Nammu founded the third dynasty of Ur after Utu-Hengal drove off the Gutians, and his realm grew beyond the city that gave the house its name. A kingdom spread over the cities of Sumer needed rules that scribes could copy and officials could apply, so the king’s judgments were written down.',
      what: 'The laws survive on Old Babylonian tablets copied centuries later. Two fragments found at Nippur were translated in 1952, and two more found at Ur in 1965 allowed some thirty of the fifty-seven laws to be reconstructed. The prologue credits the laws directly to the king. The judgments take the form of if a wrong is done, then a fine follows: bodily damage is paid for in silver, while murder, robbery, adultery and rape remain capital offences.',
      consequence: 'The code sets the pattern later Babylonian law follows: cases written out, fines fixed for injury, and the king named as the servant of the gods who kept the land in justice. It stands as the earliest known example of law written and promulgated by royal authority.',
    },
    university: {
      cause: 'The preface of the code credits it directly to Ur-Nammu of Ur, whose reign the middle chronology places at 2112 to 2095 BC, and the encyclopedia dates the text to the middle of the 21st century BC. Earlier law collections are remembered, such as the code attributed to Urukagina of Lagash, but none survives; this is the earliest extant legal text, and it is three centuries older than the code of Hammurabi.',
      what: 'The surviving witnesses are Old Babylonian school copies. The Nippur fragments, translated in 1952, preserved the long prologue and five laws; the Ur fragments of 1965 allowed about thirty of the fifty-seven laws to be reconstructed. The laws are arranged casuistically, if a wrong then a penalty, a pattern nearly all later codes follow. Monetary compensation replaces the eye-for-an-eye principle for bodily damage, though murder, robbery, adultery and rape were capital offences. The text also mirrors the social order: beneath the king, society is divided into free persons and slaves.',
      consequence: 'The code is the foundation stone of the known tradition of written law. Its casuistic shape and its royal prologue became the grammar later Mesopotamian kings used when they published justice, and Hammurabi’s collection, three centuries newer, inherits both. For the third dynasty of Ur it is at once a charter of the king’s piety and a window into the strata, fines, and offices of the society it governed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Code_of_Ur-Nammu', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'King Ur-Nammu wrote his rules on clay. The land would be judged by written law.',
    what: 'Scribes copied the judgments. Some tablets were dug at Ur and Nippur centuries later.',
    consequence: 'No older law book survives. Hammurabi’s came three centuries after.',
  },
};

export const enheduannaUr: EraEvent = {
  id: 'enheduanna_ur',
  date: '-2300',
  precision: 'year',
  title: 'Enheduanna, daughter of Sargon, serves as high priestess at Ur',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Akkad', 'Ur'],
  figures: [],
  note: 'Both sources print about 2300 BC for the priesthood, Wikipedia’s infobox giving c. 2300 BCE for the high priestess of Nanna. The year is a shelf date for an appointment rather than a dated ceremony.',
  mapNote: 'The point sits at Ur, the city of the moon god Nanna where Enheduanna served as high priestess; her family held the Akkadian throne, but the sanctuary drew her to the south.',
  levels: {
    primary: {
      cause: 'Sargon of Akkad, who had united much of Mesopotamia under his rule, placed his daughter Enheduanna in the chief sanctuary of the moon god Nanna at Ur.',
      what: 'As en-priestess she ruled the temple estate, offered the rites, and wrote hymns in her own name, the first author whose name survives from Mesopotamian literature.',
      consequence: 'Her hymns were copied for centuries, and she is remembered as the world’s first named author.',
    },
    secondary: {
      cause: 'Enheduanna was the daughter of Sargon of Akkad, and her inscriptions call her the daughter of that ruler. Her mother is named as Tashlultum in the same family record. Sargon’s dynasty held the south, and Ur’s temple of Nanna was one of the richest houses in the land, so the king placed his daughter over it as high priestess about 2300 BC.',
      what: 'Her office combined worship and administration: she served as en, the high priestess of the moon god Nanna, at Ur, and her name appears on temple documents and sealings. She also wrote. Three texts name her explicitly as their author, a rarity in a literature that is mostly anonymous or attributed to the gods. Around one hundred copies of The Exaltation of Inanna survive, and the hymns were still copied in later centuries, with her name commemorated by the scribes who transcribed them.',
      consequence: 'The fame of the hymns outlasted her dynasty. Sargon’s empire broke up after her father’s death, but her poems remained school texts, and modern readers know her as the first named author in world literature, a woman writing in her own voice in a male scholarly world.',
    },
    university: {
      cause: 'The family of Sargon of Akkad can be reconstructed from contemporary sources: his wife was Tashlultum, and Enheduanna is called the daughter of Sargon in inscriptions that connect her to the royal house. The appointment of a royal daughter as high priestess of Nanna at Ur bound the oldest Sumerian religious tradition to the new Akkadian dynasty, and both sources place the priesthood about 2300 BC.',
      what: 'Her authorship is unusual because Mesopotamian literature is mostly anonymous or ascribed to divine inspiration. Enheduanna is explicitly named in three texts as their author, and scholars have connected the disks and sealings found at Nippur with the hymns preserved in later Old Babylonian copies. The Exaltation of Inanna, her longest work, exists in around one hundred copies, a figure that marks it as a classic of Sumerian literature. Adam Falkenstein first tied the Nippur material to the hymns, and later scholarship has kept her name at the centre of the debate.',
      consequence: 'Her career shows how the Akkadian kings used kinship to hold the cities of Sumer, and how the temple could be both a treasury and a school. The hymns she left travelled down into Babylonian classrooms, and the practice of naming an author behind a text begins, so far as the evidence shows, with her. A crater on Mercury now carries her name, a very late echo of a priestess who wrote herself into literature about 2300 BC.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Enheduanna', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'Sargon’s daughter Enheduanna served the moon god at Ur.',
    what: 'She led the temple and wrote hymns bearing her own name.',
    consequence: 'Her poems were copied for centuries. She became the first named author.',
  },
};

export const mesilimBorder: EraEvent = {
  id: 'mesilim_border',
  date: '-2600',
  precision: 'year',
  title: 'Mesilim of Kish draws the border between Lagash and Umma',
  kind: 'treaty',
  fronts: ['asia'],
  countries: ['Kish', 'Lagash', 'Umma'],
  figures: [],
  note: 'The war history places Mesilim in the 26th century BCE without a numbered year, and the year used here opens that century. The Louvre notice spells his name Mesalim and calls him king of Kish who ruled over all Sumeria at the beginning of the contention, while the war account dates his judgment to the same century and records the mace-head he dedicated to Ninĝirsu.',
  mapNote: 'The corridor runs between Lagash and Umma, the two towns whose border the judgment fixed; the king himself came from Kish, but the disputed ground stays between them.',
  levels: {
    primary: {
      cause: 'Lagash and Umma quarrelled over the border land between them, and neither would yield the ground the other claimed.',
      what: 'Mesilim, king of Kish, judged the dispute and drew the border between the two towns, setting a line that later ages would cite.',
      consequence: 'Later Lagashite kings invoked Mesilim’s judgment to paint Umma as the trespasser whenever the border broke again.',
    },
    secondary: {
      cause: 'The fertile border land between Lagash and Umma had been contested for generations, and the two city-states had already produced fighting before any king of Kish stepped in to judge the quarrel.',
      what: 'Mesilim, a king of Kish of the 26th century BCE, demarcated the border between Lagash and Umma. A mace-head he dedicated to Ninĝirsu carries an inscription naming Lugal-shaengur as his contemporary and ruler of Lagash, which fixes the judgment in the generation before Ur-Nanshe. The Louvre notice on the later cone of Enmetena recalls the same beginning, when Mesalim, king of Kish, ruled over all Sumeria and the people of Umma did not keep the alliance treaty.',
      consequence: 'Mesilim’s line became a weapon. Later Lagashite inscriptions repeatedly mention his judgment in order to portray Umma as a trespasser, and every new breach of the border reopened the argument the king of Kish had closed.',
    },
    university: {
      cause: 'The Umma–Lagash war is the earliest well-documented interstate war, and its oldest layer reaches back to a king of Kish rather than to either combatant. Mesilim appears in the 26th-century BCE horizon of the records, and the Louvre notice on the cone of Enmetena places the beginning of the contention in his reign, when he ruled over all Sumeria and the alliance treaty between the two towns was already being broken.',
      what: 'His act was a judgment and a boundary: he demarcated the border between Lagash and Umma, and a mace-head dedicated to Ninĝirsu in his name carries an inscription naming Lugal-shaengur as his contemporary and ruler of Lagash. The Louvre notice adds that the people of Umma did not keep the alliance treaty, so the judgment answered an old breach rather than a fresh invasion. No source names the spot where the line was cut, and the two towns remain the only fixed points of the episode.',
      consequence: 'The durability of the judgment is the point. The Lagashite scribes kept Mesilim’s name alive for exactly this reason: when Umma moved again, the scribes answered with the older king’s judgment. The border land stayed contested for generations, until Lugalzagesi’s offensives led to the fall of Lagash, and the line Mesilim had cut lost its enforcer for good.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Umma%E2%80%93Lagash_war', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20200227120207/https://www.louvre.fr/en/oeuvre-notices/cone-enmetena-king-lagash',
      publisher: 'Louvre',
    },
  ],
  story: {
    cause: 'Lagash and Umma fought over the same border land. Kish sent its king.',
    what: 'Mesilim judged the quarrel and drew a line between the two towns.',
    consequence: 'Later kings quoted his line. Umma was called the trespasser.',
  },
};

export const shuSinWall: EraEvent = {
  id: 'shu_sin_wall',
  date: '-2030',
  precision: 'year',
  title: 'Shu-Sin reinforces the wall against the Amorite incursions',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Ur'],
  figures: [],
  note: 'Neither source dates the wall to a numbered year, and the year used here sits inside Shu-Sin’s reign, which the dynasty history places at c. 2037 to 2029 BC. The dynasty history puts the wall in the north of Akkad against the Martu/Amorites of the northwest, while the survey says the great wall protected Ur and adds that it was so long it could not be manned or anchored at either end.',
  mapNote: 'The point sits at Ur, the kingdom the wall was raised to guard; the wall line itself runs through unnamed country, so no second town can be fixed to it.',
  levels: {
    primary: {
      cause: 'Amorite groups pressed in from the northwest, and the defensive system Shulgi had raised was no longer enough.',
      what: 'Shu-Sin, king of Ur, reinforced that system by building a new wall along the threatened frontier.',
      consequence: 'The wall held for a time, but the incursions continued, and the frontier problem outlived the dynasty.',
    },
    secondary: {
      cause: 'Shu-Sin ruled Ur from about 2037 to 2029 BC, the brother and successor of Amar-Sin, and his reign opened with the same problem his family had faced: the northern and eastern peripheries no longer answered tribute reliably.',
      what: 'The most threatening danger came from the northwest, where Amorite groups had been pressing in for years. To counter them, Shu-Sin reinforced the defensive system established by Shulgi by building a new wall. The survey of Ur adds the scale of the earlier work: Shulgi’s great wall was so long that it could not be properly manned and was not anchored at either end. The tribute from the highlands arrived less regularly, and in the later years much of the power appears to have been in the hands of a chief minister.',
      consequence: 'The wall was a holding action, not a cure. The Amorite pressure continued under Ibbi-Sin, the archives of the administrative centres dried up, and the frontier that Shu-Sin had sealed was eventually opened by the collapse of the dynasty itself.',
    },
    university: {
      cause: 'The reign of Shu-Sin sits between about 2037 and 2029 BC in the middle chronology, after the consolidation of Amar-Sin and before the disintegration of Ibbi-Sin. The dynasty history reads the wall as the military answer to a slow emergency: the incursions of Amorite groups in the northwest, against which the defensive system Shulgi had built no longer sufficed. The same history notes that the tribute from the northern and eastern peripheries arrived less regularly, a sign of weakening royal authority.',
      what: 'Shu-Sin reinforced Shulgi’s defensive system by building a new wall, and the survey of Ur preserves the scale of the original work: a great wall so long that it could not be properly manned and was not anchored at either end. The dynasty history places the line in the north of Akkad, facing the Martu, while the Amorite pressure that prompted it would eventually pass through the same gaps. Court politics ran alongside the war: Shu-Sin reinstated governors ousted by his predecessor, another sign of tension at the top of the state, and in the later years much of the power appears to have been held by a chief minister.',
      consequence: 'The wall belongs to the same strategy as Shulgi’s roads and standardised measures: buying time with infrastructure. The time ran out. Ibbi-Sin’s reign saw the kingdom disintegrate, the archives dry up, and the eastern margins win their autonomy, and the Amorite groups whose pressure had prompted the wall were later remembered among the agents of the fall.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'Amorite raiders pressed the northwest frontier. Ur needed a stronger wall.',
    what: 'Shu-Sin, the new king, reinforced the wall system with a new wall.',
    consequence: 'The wall held for a while. The raiders kept coming.',
  },
};

export const sumerianRenaissance: EraEvent = {
  id: 'sumerian_renaissance',
  date: '-2050',
  precision: 'year',
  title: 'The Sumerian Renaissance flourishes under the dynasty of Ur',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Ur'],
  figures: [],
  note: 'Both sources print the span of the dynasty as about 2112 to 2004 BC and use the label Sumerian Renaissance for the age; the year used here is a mid-period shelf date, since the flourishing is spread across the reigns of the dynasty rather than fixed to one. The dynasty history adds that the label also covers the dynasty of Gudea of Lagash, which ended with the beginning of Ur III.',
  mapNote: 'The point sits at Ur, the royal city the survey names as reaching its height in this age; the dynasty’s schools and archives belonged to the whole kingdom, but Ur gave the age its capital.',
  levels: {
    primary: {
      cause: 'The dynasty of Ur held the south after the Gutian collapse, and its kings turned conquest into administration and literature.',
      what: 'Sumerian replaced Akkadian at the centre of court and school, scribes copied old texts, and the number of written documents multiplied across the kingdom.',
      consequence: 'Later ages named the age the Sumerian Renaissance, and the document flood still gives historians their fullest picture of early Ur.',
    },
    secondary: {
      cause: 'The third dynasty of Ur ruled from about 2112 to 2004 BC, and its kings, administrators, and scholars worked primarily in Sumerian. The language the Akkadian empire had carried at the centre was now the language of the south’s own courts, and the dynasty gave it a second flowering after the old Sumerian city-states.',
      what: 'The dynasty history names the age the Neo-Sumerian period or the Sumerian Renaissance, and the survey of Ur agrees: the period saw a proliferation of scribal schools, architectural developments, and improvements to the infrastructure. The abundance of documents is the lasting surprise: the vast majority administrative in nature, they give an impressive amount of information about the functioning of the kingdom, its society and its economy. The same abundance preserved the hymns and school texts that scribes copied for generations.',
      consequence: 'The renaissance did not outlive the dynasty. When Ur fell, the document trail thinned, and the age it had produced became a memory that later scribes still copied, the way the age had copied the old Sumerian classics.',
    },
    university: {
      cause: 'The middle chronology dates the third dynasty of Ur from about 2112 to 2004 BC, and the dynasty history reaches back further, folding in the dynasty of Gudea of Lagash that ended with the beginning of Ur III. What marks the age is not conquest but continuity: its kings, administrators, and scholars primarily used the Sumerian language and promoted literature in Sumerian, a choice that gave the period its name.',
      what: 'Three witnesses carry the picture. The dynasty history prints the label itself, the Neo-Sumerian period or Sumerian Renaissance, and the quantity of documents: the vast majority administrative in nature, they record the kingdom’s fields, workshops, and labour in detail. The survey of Ur adds the built world: scribal schools, architectural developments, and improvements to the infrastructure, at the city that reached its height in the age. And the literary corpus, preserved in the same copies, testifies to the primary role of Nippur in royal ideology, so the renaissance was both a southern Sumerian recovery and an imperial cult under Enlil.',
      consequence: 'The renaissance is the reason the dynasty is studied at all. Without its archives the third dynasty of Ur would be a list of kings and a sack; with them it is a state seen from within, its scribes counting barley and copying hymns. The age ended with the same silence that swallowed its capital, but the copies it made carried Sumerian literature into the schools that followed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'The kings of Ur loved the old Sumerian tongue. Schools opened across the land.',
    what: 'Scribes copied hymns and counted the kingdom’s grain. Writing filled the temples.',
    consequence: 'The age was named a renaissance. Its documents still speak to us.',
  },
};

export const gudeaTempleGirsu: EraEvent = {
  id: 'gudea_temple_girsu',
  date: '-2134',
  precision: 'year',
  title: 'Gudea rebuilds the temple of Ningirsu at Girsu',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Lagash'],
  figures: ['gudea'],
  note: 'The reign runs c. 2144 to c. 2124 BC on the tighter regnal pair used here, and the rebuilding of Eninnu is agreed by both records, but no year is printed for the building itself; the middle of the reign is used. The cylinders are the longest text of the reign, and the foundation tablet was found at Girsu.',
  mapNote: 'Girsu in southern Mesopotamia is the city where the temple of Ningirsu stood; the foundation tablet and the New Eninnu identified by excavation both belong to that site, so a single point is marked.',
  levels: {
    primary: {
      cause: 'Gudea ruled Lagash in a time of Sumerian revival, and the god Ningirsu needed a new house after the old sanctuary.',
      what: 'Gudea rebuilt the temple of Ningirsu at Girsu, the Eninnu, and had the story of its building cut onto two great clay cylinders.',
      consequence: 'The cylinders became among the finest examples of Sumerian literature, and the temple’s memory outlived Gudea by generations.',
    },
    secondary: {
      cause: 'Gudea succeeded Ur-Bau at Lagash about 2144 BC and ruled to about 2124 BC, a reign some readings place as a governorship under the Guti. His piety is the centre of the tradition: he is the ruler who built Ningirsu’s Eninnu, and his statues dedicate themselves to the god.',
      what: 'The rebuilding is documented by a corpus of inscribed objects running into the thousands: foundation tablets, statues, and the two cylinders carrying the longest text of the reign, a literary account of the temple’s construction in far greater detail than the foundation inscriptions. Excavation at the site has yielded remains of the New Eninnu, which the latest excavation director identifies as Gudea’s build, with the god’s earlier sanctuary elsewhere on the mound.',
      consequence: 'Britannica reads the reign as a period of Sumerian revival, marked by architectural achievement and a resurgence of Sumerian tradition. After Gudea’s death his memory endured for several generations, and the cylinders and statues kept his name before later readers, including those who deciphered Sumerian from them.',
    },
    university: {
      cause: 'The documentation for Gudea is unusually dense for the third millennium: in 2000 C. Suter identified 2,445 inscribed objects he had commissioned, a corpus that has since grown with resumed excavations at ancient Lagash. That density changes the character of the evidence. The temple is not known from a single foundation line but from a whole archive of statues, tablets, and cylinder texts that repeat, amplify, and in the cylinders turn the building into literature.',
      what: 'The cylinders give the building its fullest account: a dream, a procession of crafts, a carried destined brick, and the house chosen by its master, in verse that later ages treated as a classic. The foundation tablet found at the site commemorates the reconstruction of the temple of Ningirsu at Girsu in the ruler’s own name. The architecture is reconstructed from those texts and from the plan depicted on them, since few remains of the temple itself have been unearthed; the latest director of excavations at the mound reads the remains as the New Eninnu, with the earlier main sanctuary on a neighbouring part of the site.',
      consequence: 'The temple and its texts did more than mark a reign. The cylinder account played an important role in the rediscovery and deciphering of Sumerian, notably through the work of François Thureau-Dangin, and the statues carried Gudea’s piety into later collections. Britannica sets the whole reign among the landmarks of Sumerian revival, and the rebuilding of Eninnu remains the single act most associated with his name, whatever the Guti synchronism may add.',
    },
  },
  story: {
    cause: 'A pious ruler loved his god. The god’s old house stood worn.',
    what: 'Gudea built a new temple. He cut the story onto clay sticks.',
    consequence: 'The temple stood for ages. The clay sticks taught readers an old tongue.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gudea', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gudea',
      publisher: 'Britannica',
    },
  ],
};

export const urNammuZiggurat: EraEvent = {
  id: 'ur_nammu_ziggurat',
  date: '-2103',
  precision: 'year',
  title: 'Ur-Nammu raises the great ziggurat at Ur',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Ur'],
  figures: ['ur_nammu'],
  note: 'The reign is 2112 to 2094 BC on the middle chronology and 2112 to 2095 on the city biography used here; no year is printed for the ziggurat itself, so the middle of the reign is used. The dynasty card already credits Ur-Nammu with the ziggurat; here the monument itself is followed, which Britannica finds astonishingly well preserved and Wikipedia places within the sanctuary of the moon god Nanna.',
  mapNote: 'Ur, the mound of Tell el-Muqayyar in southern Iraq, is the seat of the dynasty and the site of the ziggurat Ur-Nammu built within the sanctuary of the moon god Nanna; a single point is marked there.',
  levels: {
    primary: {
      cause: 'Ur-Nammu founded the Third Dynasty of Ur and ruled a reunified south, and his kings were remembered as builders above all.',
      what: 'He built the great ziggurat at Ur, rising in stages above the city, within the sanctuary of the moon god Nanna.',
      consequence: 'The ziggurat became a landmark of the dynasty, and enough of its upper part survived for later ages to restore it with certainty.',
    },
    secondary: {
      cause: 'Ur-Nammu succeeded Utu-hengal, first as governor of Ur, and founded the dynasty about 2112 BC after reuniting southern Mesopotamia. The kings of Ur were very active builders, and their inscriptions and year names commemorate the constructions and restorations they sponsored.',
      what: 'At Ur the sanctuary of the god Nanna was organised around two large courtyards, the largest built on a terrace with shrines and the ziggurat, whose name means the house whose foundation is clad in terror. To the south stood the Giparu, divided between the residence of the high priestess and the temple of the goddess Ningal. The ziggurat itself was built by Ur-Nammu, the founder of the dynasty.',
      consequence: 'Britannica finds the monument astonishingly well preserved, with enough of the upper part surviving to make the restoration certain. The ziggurat anchored the religious life of Ur through the dynasty and long after it, and its terrace and staircase remained landmarks on the mound of Tell el-Muqayyar.',
    },
    university: {
      cause: 'The building record of the kings of Ur is unusually full: the majority of official inscriptions, and some year names, commemorate constructions and restorations, and administrative tablets document public works. Within that record Ur-Nammu stands as the first great builder, credited with the ziggurat at Ur as well as the earliest known law code, and his reign sits at the head of a dynasty that lasted about a century.',
      what: 'The ziggurat rose within the sanctuary of Nanna, organised around two large courtyards, the greatest built on a terrace with shrines and the tower itself, e2-temen-ni-gur, the house whose foundation is clad in terror. South of the courtyards lay the Giparu, split between the high priestess’s residence and the temple of Ningal. The sanctuary organised the religious life of the city. Britannica’s account of the monument stresses its preservation: enough of the upper part survived to make the restoration certain, and the facade and access staircase stand partially reconstructed today.',
      consequence: 'The ziggurat outlived the dynasty as a name and a ruin. Later ages restored it with certainty from the surviving upper part, and the mound of Tell el-Muqayyar keeps its facade and staircase as the best-known monument of Ur III. The sanctuary’s courtyards, the Giparu, and the ziggurat together define the religious plan of the city that Ur-Nammu made capital.',
    },
  },
  story: {
    cause: 'A new king built for his moon god. Ur was his city.',
    what: 'He raised a great stepped tower. It rose above the holy courts.',
    consequence: 'The tower outlived the king. Later people restored what remained.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
};

export const urNammuEkurNippur: EraEvent = {
  id: 'ur_nammu_ekur_nippur',
  date: '-2103',
  precision: 'year',
  title: 'Ur-Nammu rebuilds Enlil’s temple at Nippur',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Nippur'],
  figures: ['ur_nammu'],
  note: 'No year is printed for the rebuilding by either record; the middle of the reign 2112 to 2094 BC is used. Britannica says Ur-Nammu laid out Enlil’s sanctuary, the E-kur, in its present form; Wikipedia’s site history says he gave the temple its final characteristic form, raising a brick terrace about twelve metres high over about 32,000 square metres.',
  mapNote: 'Nippur, the sacred city of Enlil in the heart of Babylonia, is where Ur-Nammu gave the E-kur its final form, raising a high brick terrace and a ziggurat at its northwestern edge; a single point is marked.',
  levels: {
    primary: {
      cause: 'Nippur was the sacred city of Enlil, and its great temple drew kings from across the land. Ur-Nammu, new to power, rebuilt it.',
      what: 'He gave the temple its final characteristic form, partly razing the buildings of his predecessors and raising a brick terrace about twelve metres high.',
      consequence: 'The E-kur kept its form through the ages that followed, and the sanctuary remained the religious centre of the city until the later temples of Babylon drew the holy status away.',
    },
    secondary: {
      cause: 'Nippur held the Ekur, the famous temple of Enlil, and its holy city status shaped Mesopotamian kingship: rulers were crowned there, and earlier kings including Naram-Sin had rebuilt the temple and the city walls. Ur-Nammu, the great builder of temples, worked immediately after that Akkadian layer.',
      what: 'Ur-Nammu’s constructions are superimposed immediately upon those of Naram-Sin. He gave the temple its final characteristic form: partly razing the constructions of his predecessors, he erected a terrace of bricks some twelve metres high covering about 32,000 square metres, and near the northwestern edge he built a ziggurat. He also rebuilt the city walls on the line of Naram-Sin’s walls.',
      consequence: 'Britannica says Ur-Nammu laid out Enlil’s sanctuary in its present form, with a ziggurat and a temple in an open courtyard surrounded by walls. The rebuilt E-kur carried the city through the Ur III period, and the sketch maps and plans found at the site later made the restoration of the temple’s general features possible.',
    },
    university: {
      cause: 'Nippur’s position is unusual: a sacred city whose importance rested on the Ekur of Enlil rather than on a palace, and whose kingship-conferring role made its temple the stage for royal legitimacy across Mesopotamia. That is why builders matter more here than battles: the temple’s form is the record. Ur-Nammu’s layer sits directly above the Akkadian work of Naram-Sin, and the site history prints the sequence as superimposed construction.',
      what: 'The rebuilding is measured: a brick terrace about twelve metres high over about 32,000 square metres, a ziggurat near the northwestern edge, and city walls set on Naram-Sin’s line. Britannica compresses the same work into one sentence, that Ur-Nammu laid out Enlil’s sanctuary, the E-kur, in its present form, with a ziggurat and a temple in a walled courtyard. The density of Ur III tablets from Nippur, mostly administrative, keeps the period’s economy and temple estates in view behind the architecture.',
      consequence: 'The E-kur’s final form outlived the dynasty. Holy status later moved to Babylon, and the Ekur was to some extent neglected, yet the temple remained the city’s centre and its archaeology the key to Ur III building. The sketch plans recovered at the site made restoration of the temple’s general features possible, and the terrace Ur-Nammu raised is the base on which later ages read the sanctuary.',
    },
  },
  story: {
    cause: 'The holy city had a great temple. A new king cared for it.',
    what: 'He raised a high brick base. He built a stepped tower beside it.',
    consequence: 'The temple kept its shape for ages. Readers later restored it from plans.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nippur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
};

export const shulgiElam: EraEvent = {
  id: 'shulgi_elam',
  date: '-2060',
  precision: 'year',
  title: 'Shulgi strikes Elam and overawes Anshan',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Ur', 'Elam'],
  figures: [],
  note: 'The Wikipedia article dates the strike at Anshan to years 34–35 of Shulgi’s reign, which began c. 2094 BC, and prints no absolute year for the campaign; the archived Britannica page calls the hold over Elam a virtual conquest of c. 2094–c. 2047 bc without naming a year. The year used here is c. 2060 BC, derived from the year names and the reign dates.',
  mapNote: 'The point marks Susa, the chief city of Elam; Shulgi’s troops struck the Elamite city-state of Anshan in the years 34–35 of his reign, and the archived Britannica calls the hold over Elam a virtual conquest.',
  levels: {
    primary: {
      cause: 'Shulgi ruled Ur after his father Ur-Nammu, and his kingdom reached from the Persian Gulf to the Euphrates.',
      what: 'Elam, east of the Tigris, broke loose, and Shulgi’s troops struck at the Elamite city-state of Anshan.',
      consequence: 'The campaign left Elam overawed without destroying it, and Ur’s hold over the east endured for decades.',
    },
    secondary: {
      cause: 'Elam lay beyond Ur’s borders as a federation of highland cities, and in the later years of Shulgi’s reign an attempt to draw the Elamite city-state of Anshan into alliance failed, leaving war as the only answer.',
      what: 'The year names record that Ur’s troops struck Anshan in the years 34 and 35 of the reign; with the reign beginning about 2094 BC, that places the campaign in the 2060s BC, and the archived Britannica calls the whole hold over Elam a virtual conquest lasting from about 2094 to about 2047 BC.',
      consequence: 'Elam was overawed rather than annexed: the archived Britannica says the Elamites later rose in rebellion and overthrew the third dynasty of Ur, an event remembered in Mesopotamian dirges and omen texts.',
    },
    university: {
      cause: 'Shulgi’s Elam policy is the eastern frontier of the Ur III empire in miniature: a king who rebuilt his father’s kingdom into a single administration needed its eastern marches quiet, and the highland cities of Elam, with their own kings at Anshan and Pashime, were the constant problem that no garrison could fully solve for the whole of his reign.',
      what: 'The Wikipedia article prints the year names: an alliance with Anshan was attempted and failed, and Anshan became a target of Ur’s troops in the years 34 and 35; the article also prints the marriage of a princess to the ruler of Anshan in year 30 and of another to the king of Marhashi in year 18. The archived Britannica compresses the same relationship into a single phrase: a virtual conquest of Elam by Shulgi of the third dynasty of Ur, lasting about 2094 to about 2047 BC.',
      consequence: 'The campaign bought quiet without conquest: Elam stayed independent in substance but overawed in fact for the rest of the dynasty, and when Ur collapsed the Elamites rose, took the city, and carried away the memory of the dynasty in dirges. The frontier Shulgi overawed became the axe that ended his house one generation later.',
    },
  },
  story: {
    cause: 'Elam broke free east of Ur. Shulgi marched.',
    what: 'Ur’s troops struck Anshan. The year names record it.',
    consequence: 'Elam was overawed, not broken. The memory outlived Ur.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shulgi', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shulgi', publisher: 'Britannica'},
    { url: 'https://en.wikipedia.org/wiki/Susa', publisher: 'Wikipedia'},
  ],
};

export const kutikInshushinak2100: EraEvent = {
  id: 'kutik_inshushinak_2100',
  date: '-2100',
  precision: 'year',
  title: 'Kutik-Inshushinak makes Susa an independent state',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Elam'],
  figures: [],
  note: 'The Wikipedia article dates the rebellion and Susa’s independence to ca. 2100 BC and names the governor Kutik-Inshushinak; the archived World History Encyclopedia article confirms Susa’s independence until Shulgi of Ur took the city but does not name the rebel. The year used here is ca. 2100 BC, the figure the Wikipedia article prints.',
  mapNote: 'Susa in the lowlands east of the Tigris is the city its governor Kutik-Inshushinak made independent about 2100 BC; the point marks the modern town of Shush on the site of ancient Susa.',
  levels: {
    primary: {
      cause: 'Susa had been the capital of an Akkadian province, and its governor held both the city and the highland behind it.',
      what: 'About 2100 BC the governor Kutik-Inshushinak rebelled and made Susa an independent state.',
      consequence: 'Susa became the seat of a free Elamite state and a centre of learning.',
    },
    secondary: {
      cause: 'Akkadian power over the Elamite highlands had waned, and Susa, capital of the Akkadian province, stood at the meeting point of the Mesopotamian plain and the Zagros; its governor was strong enough to turn the city against its old overlords.',
      what: 'The Wikipedia article says Susa was the capital of an Akkadian province until about 2100 BC, when its governor Kutik-Inshushinak rebelled and made it an independent state and a literary centre; the archived World History Encyclopedia article confirms that Susa kept its independence until Shulgi of Ur took the city as part of his expansionist policy.',
      consequence: 'The rebellion opened the period in which Elam grew from a highland federation into the long rival of Babylonia, and Susa became the capital from which that rivalry was run for centuries.',
    },
    university: {
      cause: 'Kutik-Inshushinak’s rebellion is the moment Elam stops being a province and becomes a power: the governor of an Akkadian city turned it against the empire, and the city that had administered the highlands became the capital of the highlanders, a reversal that shaped the next thousand years of Mesopotamian history and the long rivalry between Elam and Babylonia.',
      what: 'The Wikipedia article prints the date and the actor: Susa was the capital of an Akkadian province until ca. 2100 BC, when its governor Kutik-Inshushinak rebelled and made it an independent state and a literary centre. The archived World History Encyclopedia article tells the end of the independence: Susa would not retain it for long, and was taken by Shulgi of Ur as part of his expansionist policy, which introduced Sumerian culture to the city.',
      consequence: 'Susa remained the prize of the east: overawed by Shulgi, independent again under the Elamite kings, and taken by foreign armies, it stayed the capital of Elam until Babylon and Assyria broke its power. The rebellion of a provincial governor thus began the longest single continuity in the history of the Iranian plateau, a line of cities and kings that outlasted empires.',
    },
  },
  story: {
    cause: 'A province rebelled against its empire. Susa rose.',
    what: 'Kutik-Inshushinak turned the city free. Learning followed the revolt.',
    consequence: 'Elam gained a capital. Babylonia gained a rival.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Susa', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Susa/', publisher: 'World History Encyclopedia'},
  ],
};

/**
 * Round of 19 Dec 2026, chapter 1 first-cities. Three Sargonid cards from cached pages only:
 * Wikipedia Sargon_of_Akkad ("successful military expeditions toward the Iranian Plateau to the
 * east (notably into Elam)"), archived Britannica Sargon ("conquering all of southern Mesopotamia
 * as well as parts of Syria, Anatolia, and Elam"), Wikipedia Rimush (the Parahsum excerpt and the
 * dedication to Enlil after the conquest), archived World History Encyclopedia Akkad ("He
 * campaigned against Elam, whom he defeated"), the Brepols ARCANE chronology ("Rimush campaigned
 * against Elam in his 3rd year"; "Akkad had, at least, held Susa, after Sargon claimed supremacy
 * over Elam"), Wikipedia Manishtushu ("rebuilt the destroyed temple of Inanna in Nineveh c. 2260
 * BC") and the encyclopedia Akkad page (the Ishtar Temple at Nineveh). No coordinate is new
 * except the accepted Nominatim archaeological-site row for Nineveh (q=Nineveh%2C+Iraq,
 * 36.3564339/43.1621647); Susa reuses the row already shipped by the Shulgi and Kutik lines.
 */
export const sargonElam: EraEvent = {
  id: 'sargon_elam',
  date: '-2334',
  precision: 'year',
  title: 'Sargon pushes his arms into Elam',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Akkad', 'Elam'],
  figures: ['sargon'],
  note: 'No record prints a year for the Elam march. Wikipedia says Sargon undertook successful military expeditions toward the Iranian Plateau to the east, notably into Elam, and toward Syria to the west, though he did not incorporate these territories into his kingdom. Encyclopaedia Britannica styles him one of the earliest of the world’s great empire builders, conquering all of southern Mesopotamia as well as parts of Syria, Anatolia, and Elam. The chronology study says Akkad had, at least, held Susa after Sargon claimed supremacy over Elam. Both biographical notices open the reign at 2334 BCE, and the card uses that year as a shelf date for an expedition no annal names.',
  mapNote: 'The point marks Susa, the chief city of Elam, which the chronology study says Akkad held after Sargon claimed supremacy over Elam. No field of battle is named, so the campaign stays a single eastern anchor.',
  levels: {
    primary: {
      cause: 'Sargon had raised a new capital and ruled Akkad. East of the river land lay Elam, a highland kingdom rich in pasture and metal.',
      what: 'He marched his soldiers into the highlands and beat the Elamite cities. The campaign succeeded, and Elam acknowledged his supremacy.',
      consequence: 'Akkad held Susa afterwards, and the eastern marches stayed quiet for a while. Sargon could turn his arms west toward Syria.',
    },
    secondary: {
      cause: 'The realm Sargon raised from his new capital pressed outward on every side. To the east lay the Iranian Plateau and the highland kingdom of Elam, a power that had long raided and traded with the river cities. Sargon answered that pressure with campaigns rather than walls, and the chronology study records the result as a held city rather than a province.',
      what: 'His expedition into Elam succeeded, and Akkad held Susa afterwards. Wikipedia adds that he also marched toward Syria to the west, reaching Mari, though it judges that neither the highlands nor the west were incorporated into the kingdom. Reach without annexation is the shape the records give.',
      consequence: 'Elam answered with tribute and toleration rather than open submission. Susa stayed under Akkadian eyes and anchored the eastern frontier. A generation later Rimush marched there again, and Manishtushu carried the arms past Anshan, so the pattern of periodic Elamite wars begins with this first push east.',
    },
    university: {
      cause: 'The Elam expedition belongs to the opening expansion of the first Semitic empire, and the records treat it differently. Encyclopaedia Britannica credits Sargon with conquering parts of Syria, Anatolia and Elam, while the Wikipedia account restricts the eastern and western marches to successful expeditions that he did not incorporate into his kingdom. The chronology study agrees that Akkad held Susa after Sargon claimed supremacy over Elam, which is the firmest form of the result: a held city and a claimed supremacy rather than a province.',
      what: 'No regnal year is printed for the march by any of the records, so the card carries the opening of the reign, 2334 BCE, which both biographical notices print. Susa anchors the point because the chronology study names it as the place Akkad held. The campaign field is unnamed, and no ordered route between two towns survives, so the map carries a single point rather than a road.',
      consequence: 'What the expedition proved was reach, not possession. Elam threw off Akkadian control repeatedly under Rimush, Manishtushu and later kings, and the held city changed hands with every generation. For Sargon’s reign the march is the eastern limit of a programme that also reached Mari and the west, and for later ages it set the pattern: an empire that could overawe the highlands but could not garrison them permanently.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Sargon',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
  story: {
    cause: 'Sargon wore the crown of Akkad. Far east lived Elam, a proud highland realm.',
    what: 'His fighters crossed the hills and won. The highland kings bowed to him.',
    consequence: 'The city of Susa answered to Akkad. The east knew his name for a while.',
  },
};

export const rimushElam: EraEvent = {
  id: 'rimush_elam',
  date: '-2276',
  precision: 'year',
  title: 'Rimush campaigns against Elam',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Akkad', 'Elam'],
  figures: [],
  note: 'The chronology study dates the campaign to the third regnal year of Rimush, and the biographical notices open his reign near 2279 BCE, so the march falls in 2277 or 2276; the card uses 2276. Wikipedia prints the inscription excerpt naming the coalition at Parahsum and the capture of a general between Awan and Susa, and records a dedication of gold, copper and slaves to Enlil at Nippur after the conquest. Parahsum and Awan have no accepted mounds, so the point stays at Susa, the named city whose site survives.',
  mapNote: 'The point marks Susa, the chief city of Elam. The inscription names the fighting between Awan and Susa, but neither of those towns has an accepted mound, so the campaign stays anchored at the one city whose site survives.',
  levels: {
    primary: {
      cause: 'Rimush held Akkad after his father Sargon. Elam saw a new king on the throne and rose again in the highlands.',
      what: 'He marched east and defeated the Elamites in his third year. He captured their general between the cities of Awan and Susa.',
      consequence: 'The spoils went home, and gold, copper and slaves were dedicated to Enlil at Nippur. Akkadian governors afterwards held the highland land.',
    },
    secondary: {
      cause: 'The revolts that had shaken Sumer after Sargon’s death were answered first, and the chronology study places the capture of Meskigala of Adab in the first or second year of the reign. With the southern cities quiet, the king turned to the old enemy of his father’s house, the highland kingdom beyond the eastern rivers.',
      what: 'The inscription excerpt names a coalition of Zahar, Elam, Gupin and Meluhha assembled at Parahsum for battle, and says Rimush captured the general of Parahsum between Awan and Susa by the middle river. He heaped a burial mound over the fallen and tore out the foundation of Parahsum. The chronology study dates the Elam campaign to the third regnal year.',
      consequence: 'After the conquest Rimush dedicated thirty mana of gold, 3,600 mana of copper and 360 slaves to Enlil, the chief deity of Nippur. From the reigns that followed, governors of Elam and of Pashime on the Iranian coast testify to permanent Akkadian control, a hold the chronology study traces back to these campaigns.',
    },
    university: {
      cause: 'The Elam war of Rimush is documented by royal inscription rather than by annal, and the chronology study of the Sargonic period reconstructs the sequence from regnal year names. It places the Elam campaign in the third year of the reign and the Sumerian reconquest, including the capture of Meskigala of Adab, in the first or second. The biographical notices agree on an accession near 2279 BCE, one running the reign to 2271 and the other to 2270, which leaves the campaign a bracket of 2277 or 2276 rather than a dated morning.',
      what: 'The inscription fragment gives the coalition, the field of Parahsum, the captured general, and the ground between Awan and Susa by the middle river. Parahsum and Awan have no accepted mounds, so the map cannot carry them, and the card pins the campaign at Susa, the one named city whose mound survives. The dedication to Enlil at Nippur fixes the spoils, and the governors of Elam and Pashime that follow fix the result: control, not annexation.',
      consequence: 'The war made Elam a dependency for a generation. Rimush’s brother Manishtushu conquered Anshan and crossed the Lower Sea, and the Akkadian governors named in the chronology study held the highland marches through the dynasty. When Ur later fell, the Elamites who had learned this pattern carried the memory of Akkadian rule into the dirges, and the eastern frontier opened again.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Rimush', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
  story: {
    cause: 'Rimush ruled Akkad after his father. Elam rose again in the eastern hills.',
    what: 'He marched east in his third year. His soldiers beat the coalition and seized its general.',
    consequence: 'Gold and copper went to the chief god at Nippur. Akkad held the highland land.',
  },
};

export const manishtushuNineveh: EraEvent = {
  id: 'manishtushu_nineveh',
  date: '-2260',
  precision: 'year',
  title: 'Manishtushu rebuilds the temple at Nineveh',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Akkad', 'Nineveh'],
  figures: [],
  note: 'The year is printed by one record only. Wikipedia dates the rebuilding of the temple of Inanna at Nineveh to about 2260 BCE inside a reign it opens about 2270 BCE, while the encyclopedia gives the reign as 2271 to 2261 BCE and prints no year for the temple, calling it a work ordered by the king and a very impressive piece of architecture. The goddess is named Inanna by one and Ishtar by the other, the same deity under two names. The card uses the printed year and keeps it inside the Wikipedia span.',
  mapNote: 'The point marks Nineveh, the northern city where Manishtushu rebuilt the temple of Inanna, a goddess also called Ishtar. The mound on the east bank of the Tigris opposite Mosul preserves the shrine field.',
  levels: {
    primary: {
      cause: 'Manishtushu ruled Akkad after his brother Rimush. The empire he inherited had temples damaged by war, among them a shrine at Nineveh in the north.',
      what: 'He rebuilt the destroyed temple of the goddess Inanna at Nineveh, about 2260 BCE. The encyclopedia calls the work an impressive piece of architecture ordered by the king.',
      consequence: 'The rebuilt shrine anchored Akkadian presence in the north, and later ages remembered the temple among the great works of his reign.',
    },
    secondary: {
      cause: 'Manishtushu became king about 2270 BCE after the death of his brother, and the revolts of the preceding years had to be quelled before the business of governing could begin. With the empire pacified, his reign turned to construction, trade and the temples that had suffered during the wars.',
      what: 'Wikipedia prints the rebuilding of the destroyed temple of Inanna at Nineveh about 2260 BCE, beside his conquest of Anshan and his fleet down the Persian Gulf. The encyclopedia says he ordered the construction of the temple of Ishtar at Nineveh, considered a very impressive piece of architecture, and adds land reform and long-distance trade with Magan and Meluhha.',
      consequence: 'Inanna and Ishtar are the same goddess under two names, so the two records describe one building. The temple stood in a northern city that later ages would remember, and the work belongs to the building programme that his inscriptions and the later records preserve across the empire.',
    },
    university: {
      cause: 'The Nineveh temple is a building notice inside a reign that the records frame differently. Wikipedia opens the reign about 2270 BCE and dates the rebuilding to about 2260 BCE, while the encyclopedia runs the reign 2271 to 2261 BCE and prints no year for the work. The card follows the only printed date and keeps it inside the Wikipedia span, disclosing that the second record gives the temple without a year.',
      what: 'The goddess is called Inanna by one record and Ishtar by the other, the same deity under the two names that later tradition kept. Nineveh stood on the east bank of the Tigris opposite Mosul, an old cult city whose mound preserves the shrine field. No march between towns is described, so the card carries one point at the city.',
      consequence: 'The rebuilt temple belongs to the same programme as the conquests: a king who held the empire by building as well as by campaign. His governors sat in Elam and Pashime, his fleets worked the Gulf, and the north received a shrine. When the dynasty faded, the works outlived the hold, and the temple remained a landmark of Akkadian presence in the north long after the governors were gone.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Manishtushu', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'Manishtushu ruled Akkad after his brother. The empire needed temples as well as soldiers.',
    what: 'He rebuilt the great shrine at Nineveh. Writers call it an impressive work.',
    consequence: 'The temple stood in the north. It marked Akkadian power there for ages.',
  },
};

/**
 * Round of 19 Dec 2026, chapter 1 first-cities, batch 3. One further card from cached pages only:
 * Wikipedia Lugal-zage-si (the fall of Uruk in the seventh regnal year, the invasions of Kish, Ur,
 * Nippur, Larsa and Uruk with the new capital, the Enlil inscription claim between the upper and
 * the lower seas, the Sargon victory inscription, and the infobox reign c. 2358-2334 BC), archived
 * Britannica Lugalzagesi (the reign c. 2375-2350 bc, Lagash about 2375 bc, the 25-year reign and
 * the loss of the empire to Sargon), and archived World History Encyclopedia Akkad (Lugalzagesi
 * subjugating the cities of Sumer). The unification is shelved at 2350 BC, the only year both
 * printed spans carry, matching the card above for the destruction of Lagash. Uruk reuses the row
 * already shipped by the chapter.
 */
export const lugalzagesiEmpire: EraEvent = {
  id: 'lugalzagesi_empire',
  date: '-2350',
  precision: 'year',
  title: 'Lugalzagesi unites Sumer under the crown of Uruk',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Umma', 'Uruk'],
  figures: ['lugalzagesi'],
  note: 'Encyclopaedia Britannica gives the reign as c. 2375-2350 BC with a reign of 25 years; Wikipedia’s infobox gives c. 2358-2334 BC with death c. 2334 BC, and places the fall of Uruk in the seventh year of the reign. The two printed spans overlap only at 2358-2350, so the card shelves the unification at 2350 BC, the year the chapter already carries for the destruction of Lagash. The claim to reach the Mediterranean is the king’s own inscription; Wikipedia notes that some modern scholars treat the incursion as no more than a successful raiding party, while the inscription marks a first for a Sumerian prince.',
  mapNote: 'Kish, Ur and Uruk mark Lugalzagesi’s conquest route; Uruk became his new capital after its fall in the seventh year of his reign.',
  levels: {
    primary: {
      cause: 'Lugalzagesi was the ruler of Umma. The southern cities had fought for a generation, and the land waited for a single master.',
      what: 'He conquered Kish, then Ur, Nippur and Larsa, and Uruk fell in the seventh year of his reign. He made Uruk his new capital and ruled all of Sumer.',
      consequence: 'His inscription claimed that the god Enlil gave him all the lands between the two seas. Sargon of Akkad ended the empire and took the king in battle.',
    },
    secondary: {
      cause: 'The southern cities had fought for the fertile plain of Gu-Edin for a generation, and Lugalzagesi, as king of Umma, led the final victory of Umma in that long conflict. From Umma he turned outward, and the records place the fall of Uruk in the seventh year of his reign, when the city that would become his capital opened to him.',
      what: 'Wikipedia says he invaded Kish, where he overthrew Ur-Zababa, and overcame Ur, Nippur and Larsa, as well as Uruk, where he established his new capital. Encyclopaedia Britannica styles him ensi of Umma who first conquered Lagash and Kish, then Ur and Uruk, and counts him as the sole king of the third dynasty of Uruk. His inscription claimed that Enlil gave him all the lands between the upper and the lower seas, that is, the Mediterranean and the Persian Gulf.',
      consequence: 'The united realm was the first reliably documented kingdom to encompass all of Sumer, and the claim to the sea marked a first for a Sumerian prince. Wikipedia notes that some modern scholars read the Mediterranean incursion as no more than a successful raiding party, while the inscription stands as the claim. The empire did not outlive its maker.',
    },
    university: {
      cause: 'The unification of Sumer is a king’s own claim read through two chronologies. Encyclopaedia Britannica gives the reign as c. 2375-2350 BC with Lagash taken about 2375, then Kish, Ur and Uruk, and a reign of 25 years ending with the loss of the empire to Sargon; Wikipedia’s infobox gives c. 2358-2334 BC with death at 2334 and the fall of Uruk in the seventh regnal year. The card shelves the unification at 2350 BC, the year both printed spans still carry.',
      what: 'The inscription behind the claim names the gift of Enlil: all the lands between the upper and the lower seas, the Mediterranean and the Persian Gulf. Uruk became the new capital and the seat of the third dynasty of Uruk, the only dynasty of which Lugalzagesi alone is counted, according to the Sumerian King List. Kish fell with the overthrow of Ur-Zababa, and Ur, Nippur and Larsa followed. Kish, Ur and Uruk mark the conquest route; Nippur and Larsa are not included in that sequence.',
      consequence: 'The kingdom was the first reliably documented realm to encompass all of Sumer, and its end is set by the victory inscription of Sargon, which records the battle of Uruk, the tearing down of the walls, and the capture of Lugalzagesi himself. The encyclopedia of the Akkadian empire notes that Lugalzagesi had subjugated the cities of Sumer, and that Sargon then turned to the known world. The pattern of a united Sumer answered by Akkad begins here.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Lugal-zage-si', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'Lugalzagesi ruled the city of Umma. He wanted the southern land under one crown.',
    what: 'He took Kish, Ur and Uruk. He made Uruk his capital and ruled all Sumer.',
    consequence: 'His stone claimed the two seas for the god Enlil. Sargon later took the empire.',
  },
};

export const sharKaliSharriEkurNippur: EraEvent = {
  id: 'shar_kali_sharri_ekur_nippur',
  date: '-2205',
  precision: 'year',
  title: 'Shar-kali-sharri rebuilds Enlil’s temple at Nippur',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Nippur'],
  figures: ['shar_kali_sharri'],
  note: 'The Wikipedia article gives Shar-kali-sharri a reign of about 2218 to 2193 BC and prints no year for the rebuilding of Enlil’s temple; the middle of that reign, about 2205 BC, is used here. His own inscription, quoted on the page, styles him builder of the Ekur, temple of the god Enlil at Nippur. The archived World History Encyclopedia article calls the reconstruction of the Temple of Enlil at Nippur his most important building project, and couples it with the Gutian invasion and the famine that followed for the later legend of the Curse of Agade.',
  mapNote: 'Nippur, the sacred city of Enlil in the heart of Babylonia, is where Shar-kali-sharri rebuilt the Ekur, the great temple of the god Enlil; a single point is marked.',
  levels: {
    primary: {
      cause: 'Shar-kali-sharri ruled the empire of Agade after his father Naram-sin, and the Ekur at Nippur, the chief temple of the god Enlil, waited for a royal rebuild.',
      what: 'He gave the Ekur new walls at Nippur, and his own inscription calls him builder of the temple of the god Enlil.',
      consequence: 'The rebuilding bound the new king to the chief god of Babylonia, and the house of Enlil stood through the troubled close of the dynasty.',
    },
    secondary: {
      cause: 'The empire his father had built was slipping away: revolts in the south, pressure from the Gutians on the eastern mountains, and an administration strained to its limits. A king who still needed the blessing of the chief god turned to the greatest sanctuary in Babylonia.',
      what: 'Shar-kali-sharri’s inscription calls him the mighty, king of Agade, builder of Ekur, temple of the god Enlil at Nippur. The World History Encyclopedia article names the reconstruction of the Temple of Enlil at Nippur as his most important building project, and links it, with the Gutian invasion and the famine that followed, to the later tale of the Curse of Agade.',
      consequence: 'The Ekur stood again through the last difficult years of the dynasty, and Nippur remained the place where Mesopotamian kings looked for the sanction of Enlil, long after the empire of Agade had passed away.',
    },
    university: {
      cause: 'By the later years of the empire of Agade, royal power had contracted around the city that gave the dynasty its name. Revolts rose in Sumer and in Elam, the Gutians gathered on the Zagros marches, and the provincial order that Naram-sin had hammered into shape began to come apart. In that setting a king’s legitimacy depended more than ever on the great institutions, and the temple of Enlil at Nippur, the Ekur, was the richest and most prestigious sanctuary in Babylonia.',
      what: 'Shar-kali-sharri, who reigned about 2218 to 2193 BC, carried out what the World History Encyclopedia calls his most important building project: the reconstruction of the Temple of Enlil at Nippur. His inscription styles him the mighty, king of Agade, builder of Ekur, temple of the god Enlil at Nippur, and curses anyone who removes it. The same article couples the rebuilding with the Gutian invasion and the widespread famine that followed, and says the combination fed the later legend of the Curse of Agade, in which the gods send a people who know no inhibition to lay Akkad waste.',
      consequence: 'The rebuilding did not save the dynasty. Within a generation the empire of Agade was gone, and Nippur passed to the rulers of Uruk and Ur. But the Ekur itself endured: Ur-Nammu would later raise it into its final characteristic form, and the sanctuary remained the religious centre to which later kings looked for sanction, evidence that the building work of Shar-kali-sharri belonged to a living tradition rather than a single reign.',
    },
  },
  story: {
    cause: 'The empire of Agade was cracking. Its king still served Enlil at Nippur.',
    what: 'Shar-kali-sharri rebuilt the Ekur. His inscription calls him its builder.',
    consequence: 'The temple stood again. The king’s fame did not outlive it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shar-Kali-Sharri', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/', publisher: 'World History Encyclopedia'},
  ],
};

export const gutiansOverrunElam: EraEvent = {
  id: 'gutians_overrun_elam',
  date: '-2100',
  precision: 'year',
  title: 'Gutians overrun Elam',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Elam', 'Gutium'],
  figures: [],
  note: 'The Wikipedia article on the Gutians dates their brief overrunning of Elam to towards the close of Kutik-Inshushinak’s reign, about 2100 BC, and prints no exact year; that figure is used here. The archived World History Encyclopedia article says that when the Akkadian Empire fell to the Gutians the Awan Dynasty reasserted control over Awan and Susa, but then collapsed when the Gutians invaded their region. Neither record names the Gutian king or the route of the invasion.',
  mapNote: 'The point marks Susa, the chief city of Elam and seat of the Awan dynasty, which the Gutians invaded about 2100 BC; the highland realm around Susa was shaken but not held.',
  levels: {
    primary: {
      cause: 'With the empire of Agade collapsing, the Gutians of the Zagros mountains moved south into the lands east of the Tigris that Elam ruled from Susa.',
      what: 'They overran Elam towards the close of Kutik-Inshushinak’s reign, about 2100 BC, striking the highland realm before the Akkadian order had fully left it.',
      consequence: 'Elam was raided and shaken rather than held, and its cities recovered quickly enough to face the kings who came from Ur.',
    },
    secondary: {
      cause: 'The empire of Agade had begun to break apart, and the Gutians, who lived in the Zagros mountains, grew strong on its eastern marches. Elam, ruled from Susa by the Awan dynasty, lay directly in the path of any drive down from the highlands, and its wealth drew raiders.',
      what: 'The Gutians overran Elam towards the close of Kutik-Inshushinak’s reign, about 2100 BC, according to the Wikipedia article. The World History Encyclopedia article reports that the Awan Dynasty reasserted control over Awan and Susa when the Akkadian Empire fell to the Gutians, but then collapsed when the Gutians invaded their region.',
      consequence: 'The invasion left Elam independent in fact but exhausted, and the highland cities recovered quickly enough to meet the kings of the third dynasty of Ur, who would later treat Elam as a conquered province.',
    },
    university: {
      cause: 'Gutium lay in the Zagros mountains, the homeland of the Gutians, and for generations its riders pressed on the eastern marches of the empire of Agade. When that empire collapsed, the power vacuum reached Elam, the highland realm east of the Tigris that the Awan dynasty ruled from Susa. Elam’s position on the routes between the highlands and the Tigris plain made it both a prize and a highway for any army coming down from the east.',
      what: 'The Wikipedia article dates the Gutian overrunning of Elam to towards the close of Kutik-Inshushinak’s reign, about 2100 BC, and records that a statue of the Gutian king Erridupizir at Nippur carries an inscription imitating his Akkadian predecessors, styling him King of Gutium, King of the Four Quarters. The World History Encyclopedia article says the Awan Dynasty reasserted control over Awan and Susa when the Akkadian Empire fell to the Gutians, but then collapsed when the Gutians invaded their region.',
      consequence: 'The Gutians held Elam only briefly, and the highland realm reasserted itself under new rulers; the statue at Nippur shows a Gutian king copying Akkadian royal style, evidence that the invaders aspired to the empire they had overrun. Elam emerged from the shock intact enough to become the constant eastern problem of the kings of Ur.',
    },
  },
  story: {
    cause: 'The empire of Agade fell. The Gutians came down from the mountains.',
    what: 'They overran Elam, east of the Tigris. Kutik-Inshushinak’s reign was ending.',
    consequence: 'Elam was shaken, not held. Its cities rose again.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gutian_people', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2023/https://www.worldhistory.org/Elam/', publisher: 'World History Encyclopedia'},
  ],
};

const irkabDamuMari: EraEvent = {
  id: 'irkab_damu_mari',
  date: '-2340',
  precision: 'year',
  title: 'Irkab-Damu of Ebla counterattacks Mari',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Ebla', 'Mari'],
  figures: [],
  note: "Wikipedia dates the recovery of Ebla under King Irkab-Damu, and his successful counter-offensive against Mari, to about 2340 BC, after a hundred years’ war in which the Mariote king Iblul-Il led Eblaite cities lost in the middle Euphrates region. Britannica prints no year for the Eblaite marches on Mari, but it fixes the height of Ebla’s power at c. 2600–2240 bce, a span that contains the year used here, and it records that twice an Eblaite army marched against Mari and that for a time Ebla ruled the city through a military governor. The year is therefore the one absolute date either record prints for the episode, kept inside the second record’s own span.",
  mapNote: 'Ebla stood at Tell Mardikh in northwestern Syria, and Irkab-Damu’s counter-offensive set out from that kingdom toward Mari, whose mound lies to the southeast. Neither record prints a battlefield or a stage between the two cities, so the card carries the single point of Ebla.',
  levels: {
    primary: {
      cause: "Mari’s king had taken Eblaite cities in the middle Euphrates region, and the war had gone badly for Ebla.",
      what: 'Irkab-Damu recovered Ebla, made the kingdom prosperous again, and launched a successful counter-offensive against Mari.',
      consequence: 'Ebla turned the war around, and one record says the Eblaites marched on Mari twice and once ruled it through a governor.',
    },
    secondary: {
      cause: "The two kingdoms had fought a long war for the middle Euphrates. Mari gained the upper hand under its king, who conquered many Eblaite cities, and Ebla’s first kingdom began to slip. Irkab-Damu’s reign belongs to the turn away from that decline.",
      what: 'The record places the recovery at about 2340 BC. Under Irkab-Damu, Ebla became prosperous again and launched a successful counter-offensive against Mari, its great commercial rival on the Euphrates to the southeast. The same king concluded a peace and trading treaty with Abarsal.',
      consequence: 'The counter-offensive turned the war’s momentum. One record says an Eblaite army marched against Mari twice, and that for a time Ebla ruled the city through a military governor. The middle Euphrates rivalry that had cost Ebla its cities now ran the other way.',
    },
    university: {
      cause: 'The dossier for this war is carried by the Ebla archives, and the chronology is a modern reading of them. The kingdom’s history prints a hundred years’ war with Mari beginning toward the end of the first kingdom period, names the Mariote king Iblul-Il among the leaders of the Eblaite cities lost in the middle Euphrates, and then dates the recovery under Irkab-Damu to about 2340 BC. That sequence of loss, recovery, and counter-offensive is the frame of the episode, and its year is the only absolute date either record prints for it.',
      what: 'The counter-offensive is remembered in two registers. The kingdom’s history gives one king, one recovery, and one prosperous counter-offensive at about 2340 BC, with a peace and trading treaty concluded with Abarsal beside it. Twice an Eblaite army marched against Mari, and for a time Ebla ruled the city through a military governor. Neither text names a battlefield, a season, or a second town between Ebla and Mari, and neither prints a year beside the marches.',
      consequence: 'The outcome matters less than the shape of the evidence. A kingdom that had lost its cities in the middle Euphrates is shown winning them back within one reign, and the rival it fought is shown governed from Ebla for a time afterwards. The archives that preserve this reversal were themselves baked by the fire that ended the first kingdom, so the war’s record survives because the city that kept it was destroyed.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Ebla',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Ebla',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: "Mari’s king took Ebla’s towns. The war dragged on for years.",
    what: 'Irkab-Damu fought back and won. He struck at Mari itself.',
    consequence: 'Ebla rose again. For a time it ruled Mari.',
  },
};

const irkabDamuMariPlace: EraLine = {
  id: 'irkab_damu_mari_place',
  name: 'Tell Mardikh',
  from: '-2340',
  to: '-2340',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ebla',
  summary:
    'Ebla lay at the mound of Tell Mardikh in northwestern Syria, and it was from this kingdom that Irkab-Damu’s counter-offensive struck at Mari.',
  waypoints: [{ name: 'Tell Mardikh', lat: 35.798, lng: 36.798 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Ebla',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Ebla',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const enshakushanaKish: EraEvent = {
  id: 'enshakushana_kish',
  date: '-2350',
  precision: 'year',
  title: 'Enshakushana destroys Kish and takes its king prisoner',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Uruk', 'Kish', 'Akshak'],
  figures: [],
  note: 'Wikipedia’s Sargon history dates Enshakushana to about 2350 BCE and credits him with conquering Kish and Akshak. The ARCANE chronology records his destruction of Kish and the capture of its king, and separately names the destruction of Akshak. The year 2350 BCE is the shelf date printed for Enshakushana, not a witnessed day of battle.',
  mapNote: 'Kish stands for the city Enshakushana destroyed and whose king he took prisoner; Akshak was also destroyed, but no ordered road between the two cities survives, so the map keeps a single point at Kish.',
  levels: {
    primary: {
      cause: 'Kish ruled northern Mesopotamia, and Uruk’s king Enshakushana sought to break its power.',
      what: 'He conquered Kish and Akshak, took the king of Kish prisoner, and destroyed both cities.',
      consequence: 'Uruk’s realm grew, and the fall of Kish weakened the old royal house of the north.',
    },
    secondary: {
      cause: 'Kish had dominated northern Mesopotamia since the early dynastic period, while Uruk expanded under Enshakushana. The two cities were rivals for control of the rivers and the roads between them, and Enshakushana turned that rivalry into conquest.',
      what: 'Enshakushana besieged Kish and took Enbieshtar, its king, prisoner. The same tradition also names Akshak as destroyed by Uruk’s ruler, so the campaign broke two powerful centres rather than one border town.',
      consequence: 'Uruk emerged with a larger kingdom and Kish lost its old supremacy. The king of Kish became a prisoner, and the northern political order passed into the hands of Uruk’s rulers.',
    },
    university: {
      cause: 'The conquest of Kish belongs to the formation of the first large territorial kingdoms in Mesopotamia. Kish had long been the northern power, but Uruk under Enshakushana claimed a wider realm. The chronology places him before Lugalzagesi and Sargon, when the old city league was giving way to personal hegemony. Its archives preserve the campaign through year-names rather than a battlefield narrative.',
      what: 'Enshakushana destroyed Kish, captured Enbieshtar, and also destroyed Akshak. The year-names record the siege of Kish and the defeat of Akkad, while the later king lists place Enshakushana at about 2350 BCE. No single battlefield or road is given, so the episode is treated as a conquest of the northern cities rather than a precisely located battle.',
      consequence: 'The result was a larger Uruk realm and the end of Kish’s old dominance. Enbieshtar’s capture made the victory personal, while Akshak’s destruction showed how far the campaign reached. Later rulers inherited the new order, and the old Kish dynasty did not regain its former supremacy. The change mattered because northern Mesopotamia now answered to a king of Uruk rather than to Kish itself.',
    },
  },
  story: {
    cause: 'Kish ruled the north. Uruk’s king wanted its crown.',
    what: 'Enshakushana beat Kish. He took its king prisoner.',
    consequence: 'Uruk grew stronger. Kish lost its old power.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
};

const enshakushanaKishPlace: EraLine = {
  id: 'enshakushana_kish_place',
  name: 'Kish',
  from: '-2350',
  to: '-2350',
  domain: 'land',
  routeKind: 'site',
  mover: 'Uruk',
  summary: 'Enshakushana destroyed Kish and took its king prisoner, while the same campaign also brought down Akshak.',
  waypoints: [{ name: 'Kish', lat: 32.5400426, lng: 44.6046054 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
};

export const mesannepadaKishClaim: EraEvent = {
  id: 'mesannepada_kish_claim',
  date: '-2600',
  precision: 'year',
  title: 'Mesannepada claims the kingship of Kish',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Ur', 'Kish'],
  figures: [],
  note: 'Wikipedia’s Gilgamesh article dates a seal impression naming Mesannepada, king of Kish, found in the Royal Cemetery at Ur, to circa 2600 BC. Wikipedia’s Kish history calls him one of the earliest rulers to adopt that title upon subjecting Kish, and Britannica’s Eannatum article says Mesannepada of Ur and Eannatum of Lagash frequently called themselves king of Kish when claiming sovereignty over northern Babylonia. The year is the artifact’s date, not a measured day of proclamation.',
  mapNote: 'The point marks Ur, where Mesannepada’s seal was excavated; his claim was to the kingship of Kish in northern Babylonia.',
  levels: {
    primary: {
      cause: 'Mesannepada ruled Ur, and Kish claimed the older northern kingship in Mesopotamia.',
      what: 'He took the title king of Kish and laid claim to northern Babylonia.',
      consequence: 'Ur’s royal house gained the older title, and Kish’s claim passed to a new ruler.',
    },
    secondary: {
      cause: 'Ur had its own dynasty, but Kish had long been the northern centre of royal authority. A seal from the Royal Cemetery at Ur names Mesannepada as king of Kish and is dated to about 2600 BC.',
      what: 'Mesannepada adopted the title upon subjecting Kish. Later accounts say he and Eannatum of Lagash frequently used it when claiming sovereignty over northern Babylonia. The claim was political as well as military.',
      consequence: 'The title linked Ur’s ruler to the older northern kingdom. It did not erase Kish’s independence, but it gave Mesannepada’s house a wider claim. Later rulers inherited that political claim.',
    },
    university: {
      cause: 'The title king of Kish was both a political claim and a statement of succession. Mesannepada of Ur belonged to an early dynasty whose seals reached the Royal Cemetery at Ur, while Kish had long represented northern authority. The artifact is dated about 2600 BC, but the claim itself belongs to the wider contest for Mesopotamian hegemony.',
      what: 'Wikipedia’s Kish history says Mesannepada was one of the earliest rulers to adopt the title upon subjecting Kish. Britannica’s Eannatum article places Mesannepada and Eannatum of Lagash among those who frequently called themselves king of Kish when asserting sovereignty over northern Babylonia. The seal gives the artifact date, not a precise proclamation year or a single battlefield.',
      consequence: 'The claim gave Ur’s dynasty a place in the northern royal tradition. It did not settle the independence of Kish, which returned after Mesannepada’s death, but it shaped later assertions of kingship. The seal therefore matters as evidence of a claim, not as proof of a single battle or a fixed day. Its political meaning outlasted the ruler who first used it.',
    },
  },
  story: {
    cause: 'Ur had a new king. Kish claimed the older crown.',
    what: 'Mesannepada took the title of Kish. He sought northern rule.',
    consequence: 'Ur gained a wider claim. Kish kept its own memory.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gilgamesh', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Kish_(Sumer)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Eannatum',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const mesannepadaKishClaimPlace: EraLine = {
  id: 'mesannepada_kish_claim_place',
  name: 'Ur',
  from: '-2600',
  to: '-2600',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary: 'Mesannepada of Ur claimed the kingship of Kish, and a seal from the Royal Cemetery at Ur is dated to about 2600 BC.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gilgamesh', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Eannatum',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const eannatumKishClaim: EraEvent = {
  id: 'eannatum_kish_claim',
  date: '-2450',
  precision: 'year',
  title: 'Eannatum claims the kingship of Kish',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Lagash', 'Kish', 'Akshak', 'Mari'],
  figures: ['eannatum'],
  note: 'Wikipedia’s Eannatum article prints a reign of about 2450 BC and says he claimed the title king of Kish, demanded tribute as far as Mari, and defeated Kish, Akshak and Mari. Britannica’s Eannatum article likewise says Eannatum of Lagash frequently called himself king of Kish when claiming sovereignty over northern Babylonia. The year follows the Wikipedia regnal notice; the earlier Stele of the Vultures keeps its own dating.',
  mapNote: 'Lagash was Eannatum’s seat; his claim was to the kingship of Kish and tribute as far as Mari, so the map keeps a single point at Lagash.',
  levels: {
    primary: {
      cause: 'Eannatum ruled Lagash, and Kish had long held the older northern title.',
      what: 'He claimed the kingship of Kish and demanded tribute as far as Mari.',
      consequence: 'Lagash gained a wider claim, and the northern royal title passed to a new ruler.',
    },
    secondary: {
      cause: 'Lagash had grown strong under Eannatum, while Kish still carried the old northern prestige. The two cities were linked by conquest, tribute and the claim to royal authority. The claim was not only military.',
      what: 'Eannatum claimed the title king of Kish and demanded tribute as far as Mari. His inscriptions also name Kish, Akshak and Mari among the defeated cities. The campaign reached beyond Lagash.',
      consequence: 'The title gave Lagash a wider northern claim. Kish later regained its independence, but Eannatum’s demand for tribute showed how far his authority could be pressed. That claim outlived the battle.',
    },
    university: {
      cause: 'The kingship of Kish was a prize in the contest for northern Mesopotamia. Eannatum of Lagash belonged to a dynasty that had already fought Umma, and his inscriptions present victory over Kish, Akshak and Mari as part of a wider claim. The regnal notice places him about 2450 BC, while the Stele of the Vultures keeps a different dating.',
      what: 'Wikipedia’s Eannatum article says he claimed the title king of Kish, demanded tribute as far as Mari, and defeated Kish, Akshak and Mari. Britannica’s Eannatum article also places him among the rulers who frequently called themselves king of Kish when asserting sovereignty over northern Babylonia. The title was therefore both a political claim and a statement of conquest.',
      consequence: 'Lagash emerged with a wider northern claim, though Kish later regained its independence. The demand for tribute as far as Mari shows the reach Eannatum asserted, while the title linked his house to the older royal tradition. The claim did not end the rivalry; it gave later rulers a model for asserting northern authority. Its political meaning outlasted the battle.',
    },
  },
  story: {
    cause: 'A new ruler rose in Lagash. The northern crown waited.',
    what: 'Eannatum sought Kish’s title and pressed his demands to Mari.',
    consequence: 'His house gained a wider mandate. The old city remembered.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Eannatum', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Eannatum',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const eannatumKishClaimPlace: EraLine = {
  id: 'eannatum_kish_claim_place',
  name: 'Lagash',
  from: '-2450',
  to: '-2450',
  domain: 'land',
  routeKind: 'site',
  mover: 'Lagash',
  summary: 'Eannatum of Lagash claimed the kingship of Kish and demanded tribute as far as Mari, with a single point at his seat.',
  waypoints: [{ name: 'Lagash', lat: 31.418842, lng: 46.4114032 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Eannatum', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Eannatum',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const puzurSuenAccession: EraEvent = {
  id: 'puzur_suen_accession',
  date: '-2360',
  precision: 'year',
  title: 'Puzur-Suen takes the throne of Kish',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Kish'],
  figures: [],
  note: 'Wikipedia’s Puzur-Suen article dates his reign to c. 2360 BC and says he ruled in Kish for 25 years according to the Sumerian King List. The World History Encyclopedia Kish history calls him Kubaba’s son and gives the same reign, c. 2360 BCE. The episode is kept separate from kubaba_kish (-2400): Puzur-Suen’s own reign is dated c. 2360 BC, while Kubaba’s rule is placed about 2400 BC.',
  mapNote: 'The point marks Kish, Puzur-Suen’s royal seat; the Sumerian King List gives his reign as c. 2360 BC, after Kubaba’s earlier rule.',
  levels: {
    primary: {
      cause: 'Kish had passed through Kubaba’s long rule, and Puzur-Suen was her son.',
      what: 'He took the throne of Kish and ruled for twenty-five years, according to the king list.',
      consequence: 'Kish regained a royal line, and Ur-Zababa followed him as his successor.',
    },
    secondary: {
      cause: 'The Sumerian King List placed Puzur-Suen after Kubaba and before Ur-Zababa. Kish had lost and regained its royal standing, and the new king belonged to the same northern dynasty once more.',
      what: 'Puzur-Suen ruled Kish for twenty-five years, according to the king list. Wikipedia dates his reign to about 2360 BC, while the World History Encyclopedia gives the same year and names him as Kubaba’s son.',
      consequence: 'His son Ur-Zababa followed, and Kish kept its claim to northern authority. The list presents a direct succession rather than a conquest by a foreign king. The change was dynastic, not military.',
    },
    university: {
      cause: 'Puzur-Suen’s accession belongs to the uncertain early dynasties of Kish, where king lists mix history with legend. The list calls him Kubaba’s son and gives him twenty-five years, while other accounts question the length and historicity of these rulers. The card keeps the shared date of about 2360 BC and treats the succession as a political change rather than a documented battle.',
      what: 'Wikipedia’s Puzur-Suen article says he ruled in Kish for twenty-five years and dates his reign to about 2360 BC. The World History Encyclopedia Kish history also gives Puzur-Suen’s reign as circa 2360 BCE and calls him Kubaba’s son. Both place him before Ur-Zababa, whose own reign is dated about 2340 BC. The sequence is clear even where the details are doubtful.',
      consequence: 'Puzur-Suen’s line restored Kish’s place in the northern royal order. Ur-Zababa followed him, and later traditions remembered Sargon’s service as cupbearer. The accession therefore matters as a change of dynasty, not as proof of a single campaign. Its historical value lies in the sequence of rulers rather than in a battlefield narrative or a single campaign.',
    },
  },
  story: {
    cause: 'A new ruler rose in Kish. The old queen’s son claimed the crown.',
    what: 'He held the throne for twenty-five years. His son came next.',
    consequence: 'The northern line continued. Kish remembered its kings.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Puzur-Suen', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Kish/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const puzurSuenAccessionPlace: EraLine = {
  id: 'puzur_suen_accession_place',
  name: 'Kish',
  from: '-2360',
  to: '-2360',
  domain: 'land',
  routeKind: 'site',
  mover: 'Kish',
  summary: 'Puzur-Suen took the throne of Kish for twenty-five years, according to the Sumerian King List, with a reign dated to about 2360 BC.',
  waypoints: [{ name: 'Kish', lat: 32.5400426, lng: 44.6046054 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Puzur-Suen', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Kish/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const ANTIQUITY_2600_2000_EVENTS: EraEvent[] = [
  puzurSuenAccession,
  mesannepadaKishClaim,
  eannatumKishClaim,
  enshakushanaKish,
  sargonElam,
  rimushElam,
  manishtushuNineveh,
  lugalzagesiEmpire,
  gudeaTempleGirsu,
  urNammuZiggurat,
  urNammuEkurNippur,
  sharKaliSharriEkurNippur,
  gutiansOverrunElam,
  enmetenaUrlumma,
  urukaginaLagash,
  lugalzagesiLagash,
  sargonLugalzagesi,
  naramSinLullubi,
  naramSinDeified,
  sharKaliSharriAkkad,
  ebla2240,
  irkabDamuMari,
  gudeaLagash,
  utuHengalGuti,
  urNammuDynasty,
  naplanumLarsa,
  ishbiErraIsin,
  eshnunna2026,
  urElam2004,
  rimushSumerRevolt,
  heracleopolis2040,
  mentuhotepTempleDeirElBahari,
  mentuhotepNubia,
  intefAbydos,
  kubabaKish,
  shulgiReforms,
  urNammuCode,
  enheduannaUr,
  mesilimBorder,
  shuSinWall,
  sumerianRenaissance,
  shulgiElam,
  kutikInshushinak2100,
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

const shulgiReformsPlace: EraLine = {
  id: 'shulgi_reforms_place',
  name: 'Ur',
  from: '-2094',
  to: '-2094',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary:
    'Shulgi ruled Ur from about 2094 BC, standardised weights and measures across his kingdom, and took the divine title of protector god of the land.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shulgi', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260215030107/https://www.britannica.com/biography/Shulgi',
      publisher: 'Britannica',
    },
  ],
};

const urNammuCodePlace: EraLine = {
  id: 'ur_nammu_code_place',
  name: 'Ur',
  from: '-2100',
  to: '-2100',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary:
    'Ur-Nammu of Ur issued the oldest known surviving law code, written on clay tablets in Sumerian.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Code_of_Ur-Nammu', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
};

const enheduannaUrPlace: EraLine = {
  id: 'enheduanna_ur_place',
  name: 'Ur',
  from: '-2300',
  to: '-2300',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary:
    'Enheduanna, daughter of Sargon of Akkad, served as high priestess of the moon god Nanna at Ur about 2300 BC.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Enheduanna', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const mesilimBorderPlace: EraLine = {
  id: 'mesilim_border_place',
  name: 'Lagash to Umma',
  from: '-2600',
  to: '-2600',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Kish',
  summary:
    'Mesilim of Kish judged the border quarrel between Lagash and Umma and drew the line between the two towns.',
  waypoints: [
    { name: 'Lagash', lat: 31.418842, lng: 46.4114032 },
    { name: 'Umma', lat: 31.6686617, lng: 45.8875727 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Umma%E2%80%93Lagash_war', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20200227120207/https://www.louvre.fr/en/oeuvre-notices/cone-enmetena-king-lagash',
      publisher: 'Louvre',
    },
  ],
};

const shuSinWallPlace: EraLine = {
  id: 'shu_sin_wall_place',
  name: 'Ur',
  from: '-2030',
  to: '-2030',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary:
    'Shu-Sin of Ur reinforced the defensive wall against Amorite incursions from the northwest, inside a reign dated about 2037 to 2029 BC.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const sumerianRenaissancePlace: EraLine = {
  id: 'sumerian_renaissance_place',
  name: 'Ur',
  from: '-2050',
  to: '-2050',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary:
    'Under the dynasty of Ur, about 2112 to 2004 BC, scribes multiplied, schools opened, and the age earned the name Sumerian Renaissance.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

/**
 * Gudea's temple (-2134), pinned at Girsu: the foundation tablet and the cylinder
 * text both name the site of the Ningirsu foundation. Coordinates reuse the Girsu
 * row already shipped by the Ur-Nanshe and Eannatum lines of this chapter.
 */
const gudeaTempleGirsuPlace: EraLine = {
  id: 'gudea_temple_girsu_place',
  name: 'Girsu',
  from: '-2134',
  to: '-2134',
  domain: 'land',
  routeKind: 'site',
  mover: 'Lagash',
  summary:
    'Gudea rebuilt the temple of Ningirsu, the Eninnu, at Girsu, the city of his rule; the foundation tablet and the cylinder text both name that site.',
  waypoints: [{ name: 'Girsu', lat: 31.5635632, lng: 46.177115 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gudea', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gudea',
      publisher: 'Britannica',
    },
  ],
};

/**
 * Ur-Nammu's ziggurat (-2103), pinned at Ur: the monument stands within the
 * sanctuary of Nanna on the dynastic seat. Coordinates reuse the Ur row already
 * shipped by the dynasty, law code, and Enheduanna lines of this chapter.
 */
const urNammuZigguratPlace: EraLine = {
  id: 'ur_nammu_ziggurat_place',
  name: 'Ur',
  from: '-2103',
  to: '-2103',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary:
    'The great ziggurat built by Ur-Nammu stands within the sanctuary of the moon god Nanna at Ur, the dynastic seat on the mound of Tell el-Muqayyar.',
  waypoints: [{ name: 'Ur', lat: 30.9617072, lng: 46.1051742 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
};

/**
 * Ur-Nammu's E-kur at Nippur (-2103), pinned at the sacred city: the site history
 * prints the superimposed construction layers. Coordinates reuse the cached
 * Nominatim archaeological-site row for Nippur.
 */
const urNammuEkurNippurPlace: EraLine = {
  id: 'ur_nammu_ekur_nippur_place',
  name: 'Nippur',
  from: '-2103',
  to: '-2103',
  domain: 'land',
  routeKind: 'site',
  mover: 'Nippur',
  summary:
    'Ur-Nammu gave the E-kur, the temple of Enlil at Nippur, its final characteristic form, raising a high brick terrace and a ziggurat within the sacred precinct.',
  waypoints: [{ name: 'Nippur', lat: 32.1261439, lng: 45.2308576 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nippur', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20250807175808/https://www.britannica.com/biography/Ur-Nammu',
      publisher: 'Britannica',
    },
  ],
};

const shulgiElamPlace: EraLine = {
  id: 'shulgi_elam_place',
  name: 'Susa',
  from: '-2060',
  to: '-2060',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ur',
  summary: 'In the 2060s BC Shulgi’s troops struck the Elamite city-state of Anshan, and Ur’s hold over Elam endured as a virtual conquest.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shulgi', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shulgi', publisher: 'Britannica'},
  ],
};

const kutikInshushinak2100Place: EraLine = {
  id: 'kutik_inshushinak_2100_place',
  name: 'Susa',
  from: '-2100',
  to: '-2100',
  domain: 'land',
  routeKind: 'site',
  mover: 'Elam',
  summary: 'About 2100 BC the governor Kutik-Inshushinak rebelled against Akkadian rule and made Susa an independent Elamite state.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Susa', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Susa/', publisher: 'World History Encyclopedia'},
  ],
};

const sargonElamPlace: EraLine = {
  id: 'sargon_elam_place',
  name: 'Susa',
  from: '-2334',
  to: '-2334',
  domain: 'land',
  routeKind: 'site',
  mover: 'Akkad',
  summary: 'Sargon campaigned east into Elam, and Akkad held the Elamite city of Susa after he claimed supremacy over the highland kingdom.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sargon_of_Akkad', publisher: 'Wikipedia' },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
};

const rimushElamPlace: EraLine = {
  id: 'rimush_elam_place',
  name: 'Susa',
  from: '-2276',
  to: '-2276',
  domain: 'land',
  routeKind: 'site',
  mover: 'Akkad',
  summary: 'In his third regnal year Rimush defeated the Elamite coalition and captured its general between Awan and Susa, and Akkadian control of the highland marches followed.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Rimush', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
      publisher: 'Brepols',
    },
  ],
};

const manishtushuNinevehPlace: EraLine = {
  id: 'manishtushu_nineveh_place',
  name: 'Nineveh',
  from: '-2260',
  to: '-2260',
  domain: 'land',
  routeKind: 'site',
  mover: 'Akkad',
  summary: 'Manishtushu rebuilt the destroyed temple of Inanna at Nineveh about 2260 BC, a work the encyclopedia calls an impressive piece of architecture ordered by the king.',
  waypoints: [{ name: 'Nineveh', lat: 36.3564339, lng: 43.1621647 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Manishtushu', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const lugalzagesiEmpirePlace: EraLine = {
  id: 'lugalzagesi_empire_place',
  name: 'Kish to Ur to Uruk',
  from: '-2350',
  to: '-2350',
  domain: 'land',
  routeKind: 'march',
  mover: 'Umma',
  summary: 'Lugalzagesi conquered Kish, then Ur, and finally Uruk, where he established his new capital.',
  waypoints: [
    { name: 'Kish', lat: 32.5400426, lng: 44.6046054 },
    { name: 'Ur', lat: 30.9617072, lng: 46.1051742 },
    { name: 'Uruk', lat: 31.3231771, lng: 45.6384763 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Lugal-zage-si', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260818112726/https://www.britannica.com/biography/Lugalzagesi',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

/**
 * Shar-kali-sharri’s rebuilding of the Ekur (-2205), pinned at Nippur: his own
 * inscription styles him builder of the temple of Enlil there. Coordinates reuse
 * the cached Nominatim archaeological-site row for Nippur.
 */
const sharKaliSharriEkurNippurPlace: EraLine = {
  id: 'shar_kali_sharri_ekur_nippur_place',
  name: 'Nippur',
  from: '-2205',
  to: '-2205',
  domain: 'land',
  routeKind: 'site',
  mover: 'Nippur',
  summary:
    'Shar-kali-sharri rebuilt the Ekur, the temple of Enlil at Nippur, the great sanctuary of Babylonia, in the middle of his reign.',
  waypoints: [{ name: 'Nippur', lat: 32.1261439, lng: 45.2308576 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shar-Kali-Sharri', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/akkad/', publisher: 'World History Encyclopedia'},
  ],
};

const gutiansOverrunElamPlace: EraLine = {
  id: 'gutians_overrun_elam_place',
  name: 'Susa',
  from: '-2100',
  to: '-2100',
  domain: 'land',
  routeKind: 'site',
  mover: 'Gutium',
  summary:
    'The Gutians overran Elam about 2100 BC, shaking the highland realm that the Awan dynasty ruled from Susa.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gutian_people', publisher: 'Wikipedia'},
    { url: 'https://web.archive.org/web/2023/https://www.worldhistory.org/Elam/', publisher: 'World History Encyclopedia'},
  ],
};

export const ANTIQUITY_2600_2000_LINES: EraLine[] = [
  puzurSuenAccessionPlace,
  mesannepadaKishClaimPlace,
  eannatumKishClaimPlace,
  enshakushanaKishPlace,
  sargonElamPlace,
  rimushElamPlace,
  manishtushuNinevehPlace,
  lugalzagesiEmpirePlace,
  gudeaTempleGirsuPlace,
  urNammuZigguratPlace,
  urNammuEkurNippurPlace,
  sharKaliSharriEkurNippurPlace,
  gutiansOverrunElamPlace,
  ebla2240Place,
  irkabDamuMariPlace,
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
  mentuhotepTempleDeirElBahariPlace,
  mentuhotepNubiaPlace,
  thebesAbydosMarch,
  kubabaKishPlace,
  shulgiReformsPlace,
  urNammuCodePlace,
  enheduannaUrPlace,
  mesilimBorderPlace,
  shuSinWallPlace,
  sumerianRenaissancePlace,
  shulgiElamPlace,
  kutikInshushinak2100Place,
];

export const ANTIQUITY_2600_2000_LINKS: EraLink[] = [
  { lineId: 'puzur_suen_accession_place', eventId: 'puzur_suen_accession', at: 0 },
  { lineId: 'mesannepada_kish_claim_place', eventId: 'mesannepada_kish_claim', at: 0 },
  { lineId: 'eannatum_kish_claim_place', eventId: 'eannatum_kish_claim', at: 0 },
  { lineId: 'enshakushana_kish_place', eventId: 'enshakushana_kish', at: 0 },
  { lineId: 'sargon_elam_place', eventId: 'sargon_elam', at: 0 },
  { lineId: 'rimush_elam_place', eventId: 'rimush_elam', at: 0 },
  { lineId: 'manishtushu_nineveh_place', eventId: 'manishtushu_nineveh', at: 0 },
  { lineId: 'lugalzagesi_empire_place', eventId: 'lugalzagesi_empire', at: 0 },
  { lineId: 'lugalzagesi_empire_place', eventId: 'lugalzagesi_empire', at: 1 },
  { lineId: 'lugalzagesi_empire_place', eventId: 'lugalzagesi_empire', at: 2 },
  { lineId: 'shulgi_elam_place', eventId: 'shulgi_elam', at: 0 },
  { lineId: 'kutik_inshushinak_2100_place', eventId: 'kutik_inshushinak_2100', at: 0 },
  { lineId: 'ebla_2240_place', eventId: 'ebla_2240', at: 0 },
  { lineId: 'irkab_damu_mari_place', eventId: 'irkab_damu_mari', at: 0 },
  { lineId: 'lugalzagesi_lagash_place', eventId: 'lugalzagesi_lagash', at: 0 },
  { lineId: 'lugalzagesi_lagash_place', eventId: 'lugalzagesi_lagash', at: 1 },
  { lineId: 'gudea_lagash_place', eventId: 'gudea_lagash', at: 0 },
  { lineId: 'enmetena_urlumma_place', eventId: 'enmetena_urlumma', at: 0 },
  { lineId: 'enmetena_urlumma_place', eventId: 'enmetena_urlumma', at: 1 },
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
  { lineId: 'mentuhotep_temple_deir_el_bahari_place', eventId: 'mentuhotep_temple_deir_el_bahari', at: 0 },
  { lineId: 'mentuhotep_nubia_place', eventId: 'mentuhotep_nubia', at: 0 },
  { lineId: 'thebes_abydos_march', eventId: 'intef_abydos', at: 0 },
  { lineId: 'thebes_abydos_march', eventId: 'intef_abydos', at: 1 },
  { lineId: 'kubaba_kish_place', eventId: 'kubaba_kish', at: 0 },
  { lineId: 'shulgi_reforms_place', eventId: 'shulgi_reforms', at: 0 },
  { lineId: 'ur_nammu_code_place', eventId: 'ur_nammu_code', at: 0 },
  { lineId: 'enheduanna_ur_place', eventId: 'enheduanna_ur', at: 0 },
  { lineId: 'mesilim_border_place', eventId: 'mesilim_border', at: 0 },
  { lineId: 'mesilim_border_place', eventId: 'mesilim_border', at: 1 },
  { lineId: 'shu_sin_wall_place', eventId: 'shu_sin_wall', at: 0 },
  { lineId: 'sumerian_renaissance_place', eventId: 'sumerian_renaissance', at: 0 },
  { lineId: 'gudea_temple_girsu_place', eventId: 'gudea_temple_girsu', at: 0 },
  { lineId: 'ur_nammu_ziggurat_place', eventId: 'ur_nammu_ziggurat', at: 0 },
  { lineId: 'ur_nammu_ekur_nippur_place', eventId: 'ur_nammu_ekur_nippur', at: 0 },
  { lineId: 'shar_kali_sharri_ekur_nippur_place', eventId: 'shar_kali_sharri_ekur_nippur', at: 0 },
  { lineId: 'gutians_overrun_elam_place', eventId: 'gutians_overrun_elam', at: 0 },
];
