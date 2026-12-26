import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const hammurabiLarsa: EraEvent = {
  id: 'hammurabi_larsa',
  date: '-1763',
  precision: 'year',
  title: 'Siege of Larsa',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Babylon', 'Larsa'],
  figures: ['hammurabi', 'rim_sin'],
  note: "Hammurabi moved against Rim-Sin of Larsa in 1763 BCE. The siege of that last stronghold lasted several months. A Mari letter describes hunger inside the walls and says Rim-Sin was brought out alive. A watercourse was apparently dammed. In 1760 the western branch of the Euphrates was rebuilt for the people displaced along it. His fame as a lawgiver was later judged to have been overstated once older codes came to light.",
  mapNote: 'Larsa is the southern city Rim-Sin ruled until Hammurabi besieged it and took the kingdom for Babylon.',
  levels: {
    primary: {
      cause: "In 1763 BCE Hammurabi, king of Babylon, chose to attack Rim-Sin, the ruler of Larsa who still held the south.",
      what: "He besieged Larsa, Rim-Sin’s last stronghold, and kept the city shut until the walls were taken.",
      consequence: "Rim-Sin was brought out alive, Larsa passed to Babylon, and the southern plain changed masters.",
    },
    secondary: {
      cause: "Few details of the campaign were written down. What is repeated is a trick already tried by Sin-muballit: dam a great channel, then either release a sudden flood or simply deny water, the staff of life, to the people inside.",
      what: "The final blockade lasted several months and was the last step of the victory. Soldiers from Mari wrote home as the assault neared. Refugees insisted no grain remained, yet grain was still there, unknown to them; their rations were straw, bran, and chaff. After reinforcements arrived, Babylonian troops entered and seized the walls. That morning the men went in.",
      consequence: "Rim-Sin was led out living. In 1760 the victor rebuilt the western branch of the Euphrates so families uprooted along its course could settle again. Babylon’s grip on the south dates from this fall, not from the later fame of his law collection.",
    },
    university: {
      cause: "Date-formulae, names of years taken from a deed of the previous season, are the skeleton of his reign, and they place the move against Larsa in 1763. The correspondence that actually smells of hunger and timbered walls comes from Mari troops writing to their own king while the enceinte still held. Those letters are better evidence for the siege than the prologue of any law stele.",
      what: "Hydraulic warfare is inferred rather than narrated step by step. Because a canal, the western Euphrates arm, was rebuilt in 1760 to resettle people displaced along it, the damming or withholding of that water is read back into the operation. The inference is explicit in modern summary and should stay labelled as inference. Duration is firmer: several months, then a morning entry once reinforcements had come up.",
      consequence: "Later ages magnified the lawgiver and even paired his rules with Mosaic law, a resemblance now treated as shared Near Eastern heritage rather than direct borrowing. Older, shorter codes have cut him down to size. None of that revision touches the strategic result. With Larsa gone, Mesopotamia was again brought under a single crown, and the conquest inscriptions cluster in the last third of the reign, after 1763.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Hammurabi",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "During 1763 Hammurabi left Babylon to fight Rim-Sin. Rim-Sin ran Larsa.",
    what: "Hammurabi walled in Larsa, Rim-Sin’s final fort. The blockade stopped once the town surrendered.",
    consequence: "Larsa belonged to Babylon. Rim-Sin dropped his realm. Hammurabi kept the southern flatlands.",
  },
};

export const hammurabiMari: EraEvent = {
  id: 'hammurabi_mari',
  date: '-1761',
  precision: 'year',
  title: 'Capture of Mari',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Babylon', 'Mari'],
  figures: ['hammurabi', 'zimri_lim'],
  note: "Mari in Syria was destroyed by Hammurabi in 1761 BCE, and also described as captured then destroyed between 1761 and 1759. Another chronology spreads the destruction from about 1760 to about 1757 and says the people were spared. Zimri-Lim, his former ally, disappears in 1761 for unknown reasons. The break is linked to ambitions in the Jebel Sinjar.",
  mapNote: 'Mari is the city in Syria that Hammurabi captured and destroyed after he broke with Zimri-Lim.',
  levels: {
    primary: {
      cause: "In 1761 BCE Hammurabi of Babylon turned on Zimri-Lim, his former ally and the king of Mari in Syria.",
      what: "Babylonian forces captured Mari in Syria, and the same king afterwards destroyed the city.",
      consequence: "Zimri-Lim’s kingdom ceased to stand as an independent power beside Babylon. The Syrian court was finished as a rival realm.",
    },
    secondary: {
      cause: "The split came quickly. Babylon wanted a free hand in the Jebel Sinjar, country under Mari’s influence. Zimri-Lim withheld help against Eshnunna and seemed to lean towards that adversary instead.",
      what: "The march itself is poorly documented. The result is not: Mari was taken in 1761 and then wrecked, with a window for the demolition running on to 1759. Diplomatic letters from earlier years were left in the ruins, and those tablets later taught historians how Babylon had risen.",
      consequence: "Malgium suffered a similar fate in the same seasons. From the Syrian capital the victor could press towards Ashur and Assyria. A king who had been a partner was gone from the record in the year of the capture.",
    },
    university: {
      cause: "Alliance politics in the Old Babylonian north were personal and reversible. Mari had been a partner whose archive, recovered because Babylon’s men did not carry every tablet away, documents the rise more richly than Babylon’s own year-names. The Sinjar dispute shows the break as a contest over a client landscape, not a sudden moral betrayal.",
      what: "Chronology of the sack is layered. Capture sits in 1761. Destruction is then stretched between 1761 and 1759, or, in a slightly lower pairing, from about 1760 to about 1757. Those intervals can describe a seizure followed by a deliberate slighting of the walls, rather than one afternoon of fire. The people, on one report, were spared even while the city was not.",
      consequence: "Zimri-Lim vanishes for reasons unknown; a death in the fighting is only a guess. Scholars still ask why this metropolis was levelled when other prizes were kept. One suggestion is that Babylon would not tolerate a peer with equal fame. Eshnunna, taken in the same wave of wars, shows the policy was regional, not a private feud with a single prince.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Hammurabi",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "In 1761 Hammurabi spun against old friend Zimri-Lim. That man led Mari up in Syria.",
    what: "Hammurabi seized Mari and wrecked the town. Writers set the strike in 1761.",
    consequence: "Mari lay smashed. Zimri-Lim’s town ceased standing as a free realm next to Babylon.",
  },
};

export const mursiliBabylon: EraEvent = {
  id: 'mursili_babylon',
  date: '-1595',
  precision: 'year',
  title: 'Sack of Babylon',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Hittites', 'Babylon'],
  figures: ['mursili_i'],
  note: "World History Encyclopedia, quoting Marc Van de Mieroop, records the destructions of Aleppo and of Babylon without occupation, and dates the sack by Mursili I to 1595 BCE, ending Amorite rule. The Wikipedia life adds a march of some 2,000 km, a middle chronology of about 1620–1590 BC against a short chronology of about 1556–1526 BC, and William Broad’s suggestion that the Minoan eruption sent the king in search of grain. The royal name is spelled Mursili, Mursilis, and Mursilli.",
  mapNote: 'The campaign reached Aleppo first, and Babylon, the city in Mesopotamia, was sacked on the march that followed.',
  levels: {
    primary: {
      cause: "Youthful Mursili of Hatti resumed his grandsire Hattusili’s unfinished struggle against the Syrian realm of Yamhad and its walled capital.",
      what: "Warriors seized Aleppo, then a long southeast road brought them into Mesopotamia, where about 1595 BC they plundered Babylon.",
      consequence: "Amorite power in that city collapsed with the plunder, yet the raiders withdrew and left no government behind.",
    },
    secondary: {
      cause: "Accession came during childhood. Once adulthood arrived he reopened the northern campaigns that the previous monarch had failed to finish, since Yamhad’s chief city had escaped earlier Hittite arms and still defied Hattusa.",
      what: "Columns overran the kingdom and entered Aleppo. Afterwards an extraordinary march covered a huge distance down into lower Mesopotamia, and around 1595 BC troops looted Babylon while Samsu-ditana headed the last Amorite line.",
      consequence: "Hammurabi’s dynasty was finished by the blow, and Kassite rulers soon held the south. No garrison remained, for the prize sat too far from the Anatolian homeland to become a lasting province.",
    },
    university: {
      cause: "Regnal arithmetic still hesitates. A middle chronology, the scheme most widely followed, sets this king near 1620 to 1590 BC, whereas a short chronology compresses him near 1556 to 1526. Genealogies make him a grandson, with sister Harapsili and queen Kali named beside him. The Edict of Telepinu, a later constitutional proclamation, remembers sons, brothers, in-laws, kinsmen, and soldiers acting as one while enemy territory was forced outward until its limits touched the sea. Those boasts are political memory, not a diary of marches.",
      what: "Marc Van de Mieroop judges the surviving notices laconic: two extremely important acts, the destructions of Aleppo and of Babylon, and explicitly no occupation afterwards. Unlike the grandfather’s pattern of annexation, these blows look like raids gathered for booty. A figure of two thousand kilometres is sometimes given for the southeastern lunge. Timeline entries place the Babylonian disaster in 1595 BCE and call the aftermath a dark age. Orthography drifts among Mursili, Mursilis, and Mursilli.",
      consequence: "Motive remains opaque. William Broad has proposed that ash-clouds from the Minoan eruption shrank harvests, so the attacker sought grain. Another hypothesis imagines a pact, or at least an attempt to curry favour, with Kassites waiting to inherit Hammurabi’s realm, because sovereignty over a city so remote from Anatolia could not have been the operational aim. A third reading is personal emulation, a wish to surpass the predecessor’s fame. Whatever the intent, Amorite rule in Babylon ended, and Hittite administration did not replace it.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Mursili_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "A fierce warrior left home to smash two far cities.",
    what: "He burned tall houses after crushing the nearer town.",
    consequence: "Old chiefs there lost their power. Smoke rose over broken walls.",
  },
};

export const kadesh1274: EraEvent = {
  id: 'kadesh_1274',
  date: '-1274',
  precision: 'year',
  title: 'Battle of Kadesh',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Hittites'],
  figures: ['ramesses_ii', 'muwatalli_ii'],
  note: "The year 1274 BC is shared. May, the Orontes, the Lebanon–Syria border, and the names Muwatalli II, Hattusili III, and Talmi-Sarruma belong to the battle dossier. Trevor Bryce reads an Egyptian tactical success and a Hittite strategic success, because Amurru and Qadesh were not retaken, and the outcome is also called inconclusive. The muster at Per-Ramesses, Horemheb’s policy from 1320 BC, and Seti’s failure to hold the city frame the campaign. Modern troop figures are not repeated as established strengths.",
  mapNote: 'The march leaves Per-Ramesses, the delta capital also called Pi-Ramesses, and ends at Kadesh on the Orontes, where Ramesses II and Muwatalli II fought in 1274 BCE.',
  levels: {
    primary: {
      cause: "In 1274 BC the pharaoh Ramesses II set out to push the Hittites off the Syrian city of Kadesh and to break their field army.",
      what: "The two hosts met beside the Orontes, near Kadesh, with Muwatalli II leading the Hittite side.",
      consequence: "Egyptian monuments made the day a famous victory, yet Amurru and Kadesh stayed out of the pharaoh’s hands.",
    },
    secondary: {
      cause: "Horemheb, pharaoh from 1320 BC, had stiffened policy against Hittite incursions and secured the borders without a conclusive end. Seti I, about 1290 to 1279 BC, took Palestine and Kadesh, then made no provision for holding the city. Ramesses II, whose reign runs from 1279 to 1213 BC, still faced a Hittite army lodged on that river town.",
      what: "He mustered at Per-Ramesses and marched to drive the enemy from Kadesh and to shatter their strength. Fighting is placed in May 1274 BC on the Orontes, near Kadesh along the Lebanon–Syria border. Muwatalli II commanded the Hittite host, and Hattusili III and Talmi-Sarruma of Aleppo are named beside him.",
      consequence: "Temple texts and a papyrus telling turned the collision into a legendary personal triumph. Trevor Bryce reads the close more coldly: the pharaoh finished with the upper hand and saved his army from destruction, but he did not recover Amurru or Qadesh, so the disputed ground remained Hittite. The practical verdict is inconclusive.",
    },
    university: {
      cause: "The town mattered because it stood on the trade roads and because earlier rulers had never converted a raid into a permanent occupation. From 1320 BC a harder northern policy secured frontiers and still left Hittite pressure unresolved. The preceding reign took Palestine and the river city, then, content with that win, arranged nothing for a garrison. A young king of the Nineteenth Dynasty, on the throne across sixty-seven years from 1279 to 1213 BC, inherited the gap. By 1274 BC the campaign was a deliberate attempt to expel a Hittite royal army and to break it in the field, not a border skirmish.",
      what: "Columns formed at the House of Ramesses in the delta and moved toward Syria. The dated clash is May of that year. Place is given as the Orontes near the city, on what is now the Lebanon–Syria border. Hittite command is listed as Muwatalli II, with Hattusili III and Talmi-Sarruma of Aleppo. The documentation is extraordinary for the ancient Near East, and almost all of it was cut or copied for the pharaoh: wall reliefs plus a narrative that survives on papyrus. That imbalance is the first fact any reconstruction has to carry.",
      consequence: "Bryce’s distinction between the fighting and the map is the reading that disciplines the boast. Preventing the destruction of the Egyptian force is a tactical success. Failing to retake Amurru and Qadesh, the actual objects of the quarrel, is a strategic failure, and it leaves Hittite control of the contested territory intact. Each court could claim the day. Modern judgement calls the result a draw in practical terms, which is why the year can be legendary in Egyptian sculpture and still unsettled as a verdict. The month belongs to the fuller dating. The year itself is 1274 BC.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Kadesh",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Two great rulers brought huge hosts to a Syrian river town.",
    what: "They clashed by the water. Nobody earned a plain win.",
    consequence: "No ruler could boast a plain win when the dust settled.",
  },
};

export const hammurabi: EraFigure = {
  id: 'hammurabi',
  name: 'Hammurabi',
  role: 'King of Babylon',
  country: 'Babylon',
  allegiance: 'Babylon',
  note: 'One account dates the siege of Larsa to 1763 BC and the capture and destruction of Mari to the span from 1761 BC to 1759 BC. Another dates the war on Larsa to 1763 BCE and the strike on Mari to 1761 BCE, with a demolition list running from about 1760 to about 1757 BCE. His reign is given as about 1792 to 1750 BCE.',
  story: 'Babylon’s ruler took Larsa in 1763 BCE. He ruined Mari in 1761 BCE.',
  bio: {
    primary: 'Hammurabi, king of Babylon, besieged Larsa in 1763 BCE and captured and destroyed Mari in 1761 BCE.',
    secondary: 'Hammurabi was king of Babylon. In 1763 BCE he besieged Larsa, Rim-Sin’s last stronghold, and took the kingdom. In 1761 BCE he captured Mari in Syria and destroyed it, though the accounts do not close that destruction in the same later year. His reign is given from about 1792 to 1750 BCE. The life they share is that king, the siege of Larsa, and the ruin of Mari.',
    university: 'Hammurabi ruled Babylon from about 1792 to about 1750 BCE. In 1763 BCE he made war on Rim-Sin and reduced Larsa by a siege that ended the southern kingdom’s independence. In 1761 BCE he turned on Zimri-Lim, took Mari in Syria, and destroyed the city, while the accounts disagree on whether the demolition finished in 1759 or ran on toward 1757. Those later years are not adopted. What the life keeps is his kingship, the fall of Larsa, and the destruction of Mari.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi', publisher: 'Britannica' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

export const rimSin: EraFigure = {
  id: 'rim_sin',
  name: 'Rim-Sin',
  role: 'King of Larsa',
  country: 'Larsa',
  allegiance: 'Larsa',
  note: 'Both accounts name him king of Larsa and place Hammurabi’s siege in 1763 BCE. One quotes a letter from the besieged city. The other calls Larsa his last stronghold and says the siege lasted several months.',
  bio: {
    primary: 'Rim-Sin was king of Larsa. In 1763 BCE Hammurabi besieged his city, and Larsa fell.',
    secondary: 'Rim-Sin ruled Larsa and was the rival Hammurabi attacked in 1763 BCE. One account says his kingdom was annexed in that year, and a letter speaks of the city already besieged. The other calls Larsa his last stronghold and says the siege lasted several months before Hammurabi’s victory. The life they share is the king who lost Larsa in that siege.',
    university: 'Rim-Sin was the king of Larsa against whom Hammurabi moved in 1763 BCE. A narrative of Babylon dates the annexation of his realm to that year and preserves a letter from the siege, written as the last assault neared. A biography of the victor calls Larsa Rim-Sin’s final stronghold, gives the blockade several months, and treats its fall as the step that completed the victory. Help he had or had not given in an earlier war is told on one side only. The life is his rule at Larsa and the siege that ended it in 1763 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi', publisher: 'Britannica' },
  ],
};

export const zimriLim: EraFigure = {
  id: 'zimri_lim',
  name: 'Zimri-Lim',
  role: 'King of Mari',
  country: 'Mari',
  allegiance: 'Mari',
  note: 'Both accounts name him king of Mari in Syria and place Hammurabi’s capture of the city in 1761 BCE. One also runs the destruction to 1759 BC. The other offers a longer demolition after the strike.',
  bio: {
    primary: 'Zimri-Lim was king of Mari in Syria. In 1761 BCE Hammurabi, once his ally, captured the city and destroyed it.',
    secondary: 'Zimri-Lim ruled Mari, a city in Syria, and had been Hammurabi’s ally before 1761 BCE. In that year Hammurabi captured Mari and destroyed it. One account places the capture and the destruction between 1761 and 1759 BC. The other strikes the city in 1761 BCE and also offers a longer demolition. The life they share is the king whose city was taken and ruined.',
    university: 'Zimri-Lim was king of Mari in Syria and, for a time, an ally of Hammurabi of Babylon. A narrative says the alliance broke and that a sudden war followed, after which Mari was captured and destroyed between 1761 BC and 1759 BC. A history of Hammurabi still calls him king of that Syrian city, then has the Babylonian army strike and destroy Mari in 1761 BCE, with a list that stretches the ruins into the following years. The closing year is not the same, so it is not fixed. The life is his kingship at Mari and the destruction of the city in the year both pages print.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

export const mursiliI: EraFigure = {
  id: 'mursili_i',
  name: 'Mursili I',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'One account writes Mursili and says he invaded Aleppo, then sacked Babylon around 1595 BC. The other writes Mursilli and Mursilis, says he destroyed Aleppo and then Babylon, and dates the sack to 1595 BCE. Both say Amorite rule ended.',
  story: "Aleppo felt his Hittite campaign. In 1595 BCE Babylon fell, and Amorite power ended.",
  bio: {
    primary: 'Mursili I was a Hittite king. He took the war to Aleppo and in 1595 BCE sacked Babylon, ending Amorite rule there.',
    secondary: 'Mursili I, written Mursilli in one account, was the Hittite king who campaigned at Aleppo and then sacked Babylon. Both accounts print 1595 BCE for the sack, one of them saying around that year. Both say Amorite rule in Babylon ended with the raid. He did not remain to govern the city. The life they share is that king, the war at Aleppo, and the sack of 1595 BCE.',
    university: 'The Hittite king who campaigned at Aleppo and afterwards sacked Babylon is Mursili I, spelled Mursilli where an edict and a timeline are quoted. One account says he destroyed Aleppo. The other says he invaded it. Both set the sack in 1595 BCE, the first with the word around and the second as a plain year, and both connect it with the end of Amorite rule. A biography adds that the city was too distant for a lasting occupation. A history says the raid was for plunder and names the deportees carried home. Distance and plunder are each fuller than the overlap. The life is his kingship, the campaign at Aleppo, and the sack of Babylon in 1595 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mursili_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

export const ramessesIi: EraFigure = {
  id: 'ramesses_ii',
  name: 'Ramesses II',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Both accounts name him and date the battle at Kadesh to 1274 BCE. One calls the outcome a stalemate and gives the month as May. The other calls it a draw and records his claim of victory.',
  story: 'Egypt’s pharaoh clashed with the Hittite ruler at Kadesh. The 1274 BCE fight had no clear winner.',
  bio: {
    primary: 'Ramesses II, king of Egypt, fought the Hittite king Muwatalli II at Kadesh in Syria in 1274 BCE. Neither is given a clear victory.',
    secondary: 'Ramesses II led Egypt against Muwatalli II at Kadesh, a city in Syria on the Orontes, in 1274 BCE. One account calls the outcome a stalemate after he drove the Hittite force off the field. The other says he claimed a great victory, that Muwatalli claimed one too, and that the battle is considered a draw. The life they share is the king who fought at Kadesh in that year without a clear win.',
    university: 'Ramesses II was the Egyptian king who, in 1274 BCE, brought an army to Kadesh in Syria and fought Muwatalli II of the Hittites beside the Orontes. A battle narrative has him break out of an ambush and then accepts a stalemate. A second narrative records the victory he had inscribed, the opposing claim of the Hittite king, and the judgement that the day was a draw in which the city itself was not taken. The ambush, the inscription, and the missed capture are not all in both. The life is his command at Kadesh in 1274 BCE and a battle that neither side won outright.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const muwatalliIi: EraFigure = {
  id: 'muwatalli_ii',
  name: 'Muwatalli II',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'Both accounts name Muwatalli II as the Hittite king opposite Ramesses II at Kadesh in 1274 BCE. One calls the result a stalemate. The other says he claimed a Hittite victory and that the battle is considered a draw.',
  story: "In 1274 BCE this Hittite ruler met Ramesses II at Syrian Kadesh. No side clearly prevailed.",
  bio: {
    primary: 'Muwatalli II was king of the Hittites. In 1274 BCE he fought Ramesses II at Kadesh in Syria, and neither won a clear victory.',
    secondary: 'Muwatalli II ruled the Hittites and met Ramesses II at Kadesh in 1274 BCE. The city lies in Syria, and the armies fought by the Orontes. One account calls him the defender and the result a stalemate. The other says he had fortified Kadesh and that his own record claimed a Hittite victory, while the battle is now read as a draw. The life they share is the king who fought at Kadesh without an agreed win.',
    university: 'Muwatalli II was the Hittite king opposite Ramesses II at Kadesh in 1274 BCE. A battle narrative calls him the defender, places the fight on the Orontes near that stronghold, and leaves the outcome a stalemate after his troops were driven from the immediate field. Another narrative says he had strengthened the city, claimed the day for the Hittites, and still saw the battle judged a draw because the Egyptian king did not take Kadesh. The fortification and the failed capture are one account’s additions. The life is his command of the Hittites at Kadesh in 1274 BCE, in a battle neither king is granted outright.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const thutmoseMitanni: EraEvent = {
  id: 'thutmose_mitanni',
  date: '-1479',
  precision: 'year',
  title: 'Crossing the Euphrates',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Egypt', 'Mitanni'],
  figures: ['thutmose_iii'],
  note: "Encyclopaedia Britannica places the attack on Mitanni in the 33rd year, with pontoon boats carried across Syria on oxcarts, and dates the reign 1479–1426 BC. Wikipedia’s low chronology gives 28 April 1479 to 11 March 1425 BC, fifty-four years, and a coregency with Hatshepsut until year 22. The event year used here is 1479 BC, the shared opening of the reign, because a single calendar year for the crossing is not printed in both.",
  mapNote: 'Carchemish lies on the Euphrates, where Thutmose III crossed to strike Mitanni.',
  levels: {
    primary: {
      cause: "Syrian towns were already in Egyptian hands when Thutmose III turned upon Mitanni, the rival power beyond the Euphrates.",
      what: "Boats for a bridge were dragged overland on carts, and the host crossed into the country of that northern kingdom.",
      consequence: "The raid struck Mitanni on its own bank. Egypt had reached the rival at home, though the kingdom was not destroyed.",
    },
    secondary: {
      cause: "Subsequent seasons turned Phoenician harbours into supply bases and captured Kadesh together with other strongholds in the Bekaa valley. Mitanni had grown more formidable since an earlier pharaoh had caught its troops unprepared, so the direct blow waited.",
      what: "Regnal year 33 brought the audacious stroke. Pontoons travelled on oxcarts across the Levant, and engineers used them to span the river once the column arrived. Oxen, not a fleet already on the water, hauled the bridging gear inland to the bank.",
      consequence: "Submission and captives on the far shore advertised the feat. A monarchy opening in 1479 BC and closing in 1426 BC thus included a strike into Mesopotamia, not merely a string of Levantine sieges.",
    },
    university: {
      cause: "The biographical notice calls him the greatest ruler of ancient Egypt and credits a career that conquered Syria, crossed the river to defeat the Mitannians, and ran south along the Nile to Napata. Less fully described annals cover the harbour bases and the Bekaa towns. The Mitannian kingdom had recovered strength since Thutmose I had taken its army by surprise, which is why the grandson’s generation treated a second river crossing as unfinished business rather than a parade.",
      what: "Logistics were the innovation. Pontoon boats moved on oxcarts through Syria specifically so the Euphrates could be crossed in the thirty-third year. Low-chronology regnal dating starts on 28 April 1479 BC and ends on 11 March 1425 BC, fifty-four years, with Hatshepsut named as coregent until year 22. The same life is also closed at 1426 BC. Year 33 therefore falls late, after the co-regency, when sole command and accumulated Levantine bases made the crossing practical.",
      consequence: "The operation did not annex Mitanni. It demonstrated that an Egyptian field force could appear on the eastern bank and injure a great power in its own territory. Later Assyrian and Hittite politics would rearrange that same arena. Within Egyptian memory the reign remained the zenith, father Thutmose II and mother Iset behind the king, Amenhotep II waiting as heir, and the Karnak annals preserving the bolder season more clearly than the quieter ones.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Thutmose_III",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.britannica.com/biography/Thutmose-III",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "After grabbing riverside towns, he hunted a rival land.",
    what: "Boats and men slipped across the water and startled a ruler.",
    consequence: "The far land shook. Its people still lived afterwards.",
  },
};

export const kadeshTreaty1258: EraEvent = {
  id: 'kadesh_treaty_1258',
  date: '-1258',
  precision: 'year',
  title: 'Treaty of Kadesh',
  kind: 'treaty',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Hittites'],
  figures: ['ramesses_ii', 'hattusili_iii'],
  note: "World History Encyclopedia dates the Treaty of Kadesh to 1258 BC and calls it the world’s first peace treaty. The copy in the Istanbul Archaeology Museum is described as the earliest recorded written international agreement. Hattusili III is named with Ramesses II on the treaty. Muwatalli II is dated 1295 to 1272 BC, so the compact falls after him. The fifth-year march from Per-Ramesses is the war the later text closed. Clause-by-clause terms are not in these summaries.",
  mapNote: 'Kadesh is the Syrian city whose stalemate in 1274 BCE led to this peace in 1258 BCE.',
  levels: {
    primary: {
      cause: "The clash at Kadesh had not ended the long quarrel between Egypt and the Hittite kingdom over Syria.",
      what: "Ramesses II and the Hittite crown made a written peace, the Treaty of Kadesh, in 1258 BC.",
      consequence: "The pact is remembered as the earliest international peace treaty that still survives in writing.",
    },
    secondary: {
      cause: "Ramesses II, ruling from 1279 to 1213 BC, had marched in his fifth year from Per-Ramesses toward Syria to secure Kadesh. Muwatalli II, placed between 1295 and 1272 BC, had fortified that city after regular incursions and turned a nuisance into a standing threat. The fighting of 1274 BC became the pharaoh’s legendary victory tale, yet it left a diplomatic residue.",
      what: "In 1258 BC the two powers formalised peace. The text is the Egyptian–Hittite treaty, and a copy is displayed at the Istanbul Archaeology Museum. It is called the earliest recorded example of a written international agreement, and the Treaty of Kadesh is given the distinction of the world’s first peace treaty. The Hittite signatory named for the instrument is Hattusili III.",
      consequence: "Border seasons that had followed the chariot battle gave way to a documented end of hostilities. Ramesses could still cover Egypt with temples celebrating conquest, but the relationship with Hatti now rested on a pact rather than on another summer’s raid. The Syrian quarrel had a written close.",
    },
    university: {
      cause: "The road from clash to compact runs through the fifth year, when a young pharaoh left the delta residence called the House of Ramesses and aimed at a city he regarded as a prize on the trade routes. The Hittite opponent of that campaign is dated between 1295 and 1272 BC and had already fortified the place. Egyptian literature then froze 1274 BC as a personal triumph. Diplomacy belonged to a later Hittite reign. Hattusili III, who appears among commanders in the battle lists, is the king named on the peace instrument, which places the settlement after Muwatalli’s death rather than on the evening of the fight.",
      what: "The instrument of 1258 BC carries the name Treaty of Kadesh and is singled out as the first peace treaty in the world. Under the broader label of an Egyptian–Hittite peace, a copy in Istanbul is regarded as the earliest recorded written international agreement. Summaries celebrate survival and priority. They do not rehearse extradition clauses, frontier pillars, or mutual defence article by article. The document’s claim on historians is that it was written, reciprocal, and kept, a generation after the chariots met.",
      consequence: "Once that text existed, the river battle ceased to be only a story carved for a pharaoh who reigned sixty-seven years and built in almost every major sanctuary. Beside the victory sculpture stands a diplomatic fact associated with Hattusili III. Calling the pact the first of its kind is a judgement about the archive of treaties that physically remain, not a survey of every spoken truce that may have gone before it. The year attached to the judgement is 1258 BC. Informal understandings before the formal tablet are not part of this dossier.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Kadesh",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Long worry came after a huge clash between two crowns.",
    what: "They swore a friendly pact. Both promised not to strike a rival land.",
    consequence: "Frontier fighting ceased. The two crowns stayed apart quietly.",
  },
};

export const suppiluliumaWashukanni: EraEvent = {
  id: 'suppiluliuma_washukanni',
  date: '-1344',
  precision: 'year',
  title: 'Sack of Washukanni',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Hittites', 'Mitanni'],
  figures: ['suppiluliuma_i', 'tushratta'],
  note: "King-lists open the reign near 1350 BC and close it near 1322 BC. World History Encyclopedia dates Suppiluliumas I from 1344 to 1322 BC and in those years records the sack of the Mitanni capital Washukanni and Artatama II as vassal. The Hittite narrative stresses victories over Mittani, viceroys at Aleppo and Carchemish, and a treaty with Shattiwaza. Kummaha is only probably Kemah. No day of the sack is preserved.",
  mapNote: 'Washukanni was the Mitanni capital Suppiluliuma I sacked, though its mound is not fixed on the modern map.',
  levels: {
    primary: {
      cause: "Outside attacks had weakened Hatti, and a strong Mesopotamian kingdom still stood in the way of any lasting hold on Syria.",
      what: "Šuppiluliuma I defeated that rival, plundered its chief city, and put a dependent ruler over whatever was left.",
      consequence: "The beaten realm survived only by obedience to the Hittite crown, and royal sons governed great Syrian cities in his name.",
    },
    secondary: {
      cause: "Before the crown passed to him, Šuppiluliuma had already reclaimed districts lost to foreign raids. Beside Tudhaliya III he met the Kaška under Piyapili and then Karanni, or Lanni, of Azzi-Hayasa, whose invasion threatened Samuha and failed at Kummaha, probably Kemah. With the court back in Hattusa, Mittani remained the Upper Mesopotamian power blocking Syria.",
      what: "Victories over Mittani carried Hittite authority across a crowd of petty kingdoms in the Syrian north. The capital Washukanni was sacked, and Artatama II was installed as vassal king. Younger sons of the conqueror became viceroys at Aleppo and at Carchemish, tying those cities to the royal house.",
      consequence: "The Mittanian rump functioned as a dependency rather than as an equal empire. Reconstructions mark Hittite territory at its greatest extent under this king around 1325 BC. He died about 1322 BC, and Arnuwanda II succeeded him.",
    },
    university: {
      cause: "Regnal arithmetic for this sovereign is a pair of ladders, not one fixed accession day. A longer king-list opens near 1350 BC and closes near 1322 BC. A compressed frame runs from 1344 BC to that same death and locates the fall of the Mitanni capital inside the shorter span. The military preface is firmer than the calendar. Court memory, including the narrative known as the Deeds, presents him as a general who protected and recovered land before he was crowned. Only after Azzi-Hayasa had been left a vassal, and the senior king could reside again at the capital, did a Syrian offensive become practical politics.",
      what: "The Mesopotamian war is summarised as successive successes against Mittani, after which numerous minor principalities accepted Hittite overlordship. Dynastic appointment, not a temporary garrison, fixed that overlordship in two venerable cities. A diplomatic strand survives in excerpts of a treaty between the Hittite ruler and Shattiwaza of Mittani. Whether that instrument and the elevation of Artatama II describe a single submission or successive Mittanian settlements is a real crux. The plundered capital in the shorter chronology bears the name Washukanni.",
      consequence: "Once the remnant kingdom had been reduced to client status, Syrian power rested on princely seats as much as on the vassal sitting in the old royal centre. Later lists pass the throne to a son, Arnuwanda. A map tradition draws a high-water line around 1325 BC, a few years before the shared death date. The argument worth having is therefore where to pin the sack inside a disputed accession, not whether Mittani ceased to meet Hatti as an equal.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Suppiluliuma_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "A mountain chief marched against a rich rival realm.",
    what: "His men grabbed the rival’s main town. Its leader ran away.",
    consequence: "The rich realm lost its heart and never felt so mighty again.",
  },
};

export const hattusiliIii: EraFigure = {
  id: 'hattusili_iii',
  name: 'Hattusili III',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'Both accounts pair him with Ramesses II at the Treaty of Kadesh in 1258 BCE. One says he succeeded Muwatalli II. The other treats his reign as the moment peace replaced further battle.',
  story: "In 1258 BCE he settled with Egypt’s Ramesses II. Fighting after Kadesh had closed.",
  bio: {
    primary: 'Hattusili III was king of the Hittites. In 1258 BCE he signed a peace treaty with Ramesses II of Egypt after the wars that followed Kadesh.',
    secondary: 'Hattusili III ruled the Hittites and ended years of hostility with Egypt by signing the Treaty of Kadesh in 1258 BCE. One account says he took the throne after Muwatalli II. The other follows him as the king who chose peace over further battle. The life they share is that king and the treaty with Ramesses in 1258 BCE.',
    university: 'Hattusili III was the Hittite king who made peace with Ramesses II in 1258 BCE. A battle narrative names him as the new ruler who signed the formal treaty some fifteen years after the fight at Kadesh, in Ramesses’s twenty-first regnal year. A history of Kadesh treats his reign as the moment Egypt and the Hittites chose negotiation and calls the agreement the world’s first known peace treaty. Spellings of his name differ between Hittite and Egyptian copies, yet both accounts pair him with Ramesses at that date. The life is his kingship, the end of Egyptian–Hittite war, and the treaty of 1258 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const suppiluliumaI: EraFigure = {
  id: 'suppiluliuma_i',
  name: 'Suppiluliuma I',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'One writes Suppiluliuma and places his accession about 1350 BCE. The other writes Suppiluliumas and about 1344 BCE. Both name the sack of Washukanni and Tušratta’s flight.',
  story: "This Hittite ruler seized Mitanni’s capital Washukanni and looted it. Tušratta ran.",
  bio: {
    primary: 'Suppiluliuma I was king of the Hittites. He captured and plundered Washukanni, the capital of Mitanni, and Tušratta fled.',
    secondary: 'Suppiluliuma I, spelled Suppiluliumas in one account, ruled the Hittites and made war on Mitanni. Both say he sacked Washukanni, the Mitanni capital, and that Tušratta fled. One adds a treaty with a client king afterward. The other opens a peak of Hittite power with that sack. The life they share is the king, the fallen capital, and the fugitive Mitannian ruler.',
    university: 'Suppiluliuma I is the Hittite king both narratives credit with the capture and plunder of Mitanni’s capital, called Waššukanni on one page and Washukanni on the other. A biography of the Hittites places his accession about 1344 BCE and treats the sack as the act that broke Mitanni’s independence. A king-list article on Suppiluliuma describes lengthy preparation, the Great Syrian War, and Tušratta’s flight when the city fell. Accession years and the name of the puppet king differ, so they are left in the note. The life is his war on Mitanni, the sack of Washukanni, and Tušratta’s flight, without a shared year for the day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Suppiluliuma_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

export const tushratta: EraFigure = {
  id: 'tushratta',
  name: 'Tušratta',
  role: 'King of Mitanni',
  country: 'Mitanni',
  allegiance: 'Mitanni',
  note: 'Both accounts name him king of Mitanni when Suppiluliuma took Washukanni and say he fled. A shared year for the sack is not printed.',
  bio: {
    primary: 'Tušratta was king of Mitanni. When Suppiluliuma I sacked Washukanni, he fled rather than hold the capital.',
    secondary: 'Tušratta ruled Mitanni when the Hittites captured Washukanni. Both accounts say he fled when the city was plundered. One adds that he sought to rally elsewhere. The other mentions a puppet king installed by the Hittites without naming Tušratta’s fate beyond the flight. The life they share is the king who lost his capital and left the field.',
    university: 'Tušratta was the Mitannian king whom Suppiluliuma I drove from Washukanni when the Hittites captured and plundered the capital. One narrative spells the city Waššukanni and says he fled to rally support. Another says Suppiluliumas I sacked Washukanni and replaced Mitanni’s house with a client ruler. The client’s name is one-sided, and no calendar year for the sack is shared, so the day is not fixed. What both pages give him is kingship at the fall of Washukanni and flight when the Hittites took the city.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Suppiluliuma_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

const thutmoseMitanniPlace: EraLine = {
  id: 'thutmose_mitanni_place',
  name: 'Carchemish',
  from: '-1479',
  to: '-1479',
  domain: 'land',
  mover: 'Egypt',
  summary: 'Thutmose III crossed the Euphrates near Carchemish and surprised the king of Mitanni.',
  waypoints: [{ name: 'Carchemish', lat: 36.8294712, lng: 38.0153987 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Thutmose_III', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Thutmose-III', publisher: 'Britannica' },
  ],
};

const kadeshTreaty1258Place: EraLine = {
  id: 'kadesh_treaty_1258_place',
  name: 'Kadesh',
  from: '-1258',
  to: '-1258',
  domain: 'land',
  mover: 'Egypt',
  summary: 'In 1258 BCE Ramesses II and Hattusili III signed the Treaty of Kadesh, ending years of Egyptian–Hittite war.',
  waypoints: [{ name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

const hammurabiLarsaPlace: EraLine = {
  id: 'hammurabi_larsa_place',
  name: 'Larsa',
  from: '-1763',
  to: '-1763',
  domain: 'land',
  mover: 'Babylon',
  summary: 'In 1763 BCE Hammurabi of Babylon besieged Larsa, Rim-Sin’s last stronghold, and the city fell.',
  waypoints: [{ name: 'Larsa', lat: 31.2826492, lng: 45.8546285 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi', publisher: 'Britannica' },
  ],
};

const hammurabiMariPlace: EraLine = {
  id: 'hammurabi_mari_place',
  name: 'Mari',
  from: '-1761',
  to: '-1761',
  domain: 'land',
  mover: 'Babylon',
  summary: 'In 1761 BCE Hammurabi captured Mari in Syria and destroyed the city of his former ally Zimri-Lim.',
  waypoints: [{ name: 'Mari', lat: 34.5501345, lng: 40.8884266 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

const mursiliBabylonMarch: EraLine = {
  id: 'mursili_babylon_march',
  name: 'Aleppo to Babylon',
  from: '-1595',
  to: '-1595',
  domain: 'land',
  routeKind: 'march',
  mover: 'Hittites',
  summary: 'Mursili I took the war to Aleppo and in 1595 BCE sacked Babylon, ending Amorite rule in the Mesopotamian city.',
  waypoints: [
    { name: 'Aleppo', lat: 36.1992400, lng: 37.1637253 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mursili_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

export const gazaMegiddoThutmose: EraLine = {
  id: 'gaza_megiddo_thutmose',
  name: 'Gaza to Megiddo',
  from: '-1479',
  to: '-1479',
  domain: 'land',
  routeKind: 'march',
  mover: 'Egypt',
  summary:
    'Thutmose III brought his army north from Gaza, rested a day there, and crossed the Carmel range to surprise the enemy encamped at Megiddo.',
  waypoints: [
    { name: 'Gaza', lat: 31.5128679, lng: 34.4581358 },
    { name: 'Megiddo', lat: 32.5786915, lng: 35.1806937 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Megiddo_(15th_century_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Thutmose-III',
      publisher: 'Britannica',
    },
  ],
};

export const GAZA_MEGIDDO_THUTMOSE_LINKS: EraLink[] = [
  { lineId: 'gaza_megiddo_thutmose', eventId: 'megiddo_thutmose', at: 0 },
  { lineId: 'gaza_megiddo_thutmose', eventId: 'megiddo_thutmose', at: 1 },
];

const perRamessesKadesh1274: EraLine = {
  id: 'per_ramesses_kadesh_1274',
  name: 'Per-Ramesses to Kadesh',
  from: '-1274',
  to: '-1274',
  domain: 'land',
  mover: 'Egypt',
  summary:
    'In 1274 BCE Ramesses II marched out of his capital Per-Ramesses, also written Pi-Ramesses, and took the army north to Kadesh in Syria, where he and Muwatalli II fought without either winning a clear victory.',
  waypoints: [
    { name: 'Per-Ramesses', lat: 30.8032835, lng: 31.8384171 },
    { name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const israelStele1208: EraEvent = {
  id: 'israel_stele_1208',
  date: '-1208',
  precision: 'year',
  title: 'Merneptah’s stele claims Canaan',
  kind: 'battle',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Egypt', 'Canaan'],
  figures: [],
  note: "The reign runs from about 1213 to 1203 BC. The fifth year is given as 1208 BC, the date also placed on the stele. Ashkelon, Gezer, and Yenoam, with Karnak reliefs once ascribed to Ramesses II, are the Palestinian war. Israel, Asqaluna, and Yanoam are named on the granite text found by Flinders Petrie at Thebes in 1896 and kept in Cairo as JE 31408. Frank Yurco’s link between the hill-country relief and Israel is not accepted by every Egyptologist. The Libyan invasion is the inscription’s main subject and a separate campaign.",
  mapNote: 'Gezer, one of the Canaan towns named on the victory inscription, midway between Jerusalem and the coast, where the pharaoh’s troops claimed a rising put down.',
  levels: {
    primary: {
      cause: "Early in Merneptah’s reign, Ashkelon, Gezer, and Yenoam rose against Egyptian rule in Palestine.",
      what: "His troops put the revolt down, and a great granite inscription celebrated victories that reached as far as the name Israel.",
      consequence: "The stone from Thebes records the pharaoh’s claim to have defeated those towns and the people called Israel.",
    },
    secondary: {
      cause: "Merneptah, thirteenth son of Ramesses II, was nearly sixty when he became king about 1213 BC. The reign is carried through to 1203 BC. Toward the end of his father’s long life, Egypt’s military readiness had decayed, so the new ruler inherited restless subjects in the Levant as well as a western danger that belongs to another campaign.",
      what: "Soldiers suppressed the Palestinian rising at Ashkelon, Gezer, and Yenoam. Battle reliefs at Karnak, previously ascribed to Ramesses II, show the capture of cities, one of them labelled Ashkelon. The granite stele of the fifth year, 1208 BC, found by Flinders Petrie at Thebes in 1896, spends most of its lines on a Libyan victory and closes with a Canaanite claim: Asqaluna, Gezer, Yanoam, and Israel were defeated and destroyed.",
      consequence: "Egypt could still punish a Levantine revolt. On the stone, Asqaluna, Gezer, and Yanoam are described as nascent states, while Israel lacks that same mark of a settled polity. Frank Yurco proposed that an unlabelled fight in open hilly country depicts Israel. Not every Egyptologist accepts the proposal. The stele itself is now in Cairo.",
    },
    university: {
      cause: "Accession about 1213 BC, for a thirteenth son already near sixty, frames a short reign often closed in 1203 BC. The fifth year, 1208 BC, is when a Libu ruler struck from the western desert in alliance with various northern peoples, and when a summer victory filled most of a Theban inscription. The Canaanite lines are a coda. They answer cities that had slipped from control after the long dominance of Ramesses II. Temple sculpture at Karnak, once filed under the father, is reassigned to the son’s Palestinian operations. Monument and walls are therefore two files of one eastern war, and they should not be folded into the Libyan invasion.",
      what: "Petrie recovered the granite slab at Thebes in 1896. Cairo keeps it as JE 31408, and it was cut about 1208 BC. The closing pair of lines has the king say he defeated and destroyed Asqaluna, Gezer, Yanoam, and Israel. Epigraphers contrast city writing for Asqaluna, Gezer, and Yanoam with Israel’s apparent lack of that state marker, a contrast often read as statelessness beside nascent polities. Yurco tied four reliefs to the text: three urban assaults, one captioned Asqaluni, the others suggested as Gezer and Yanoam, plus a fourth scene of open hill country against Canaanite enemies, which he equated with Israel. The objection falls on that equation, not on the names cut in the granite.",
      consequence: "The historical yield is a dated Egyptian claim, in the fifth year, to have broken a Palestinian revolt at Ashkelon, Gezer, and Yenoam, and to have destroyed a group called Israel. It is not a census, a boundary survey, or a full sociology of that group beyond the hieroglyphic contrast. Later pressure under this pharaoh and under Ramesses III shows imperial dominance in the region already under strain. The western war of the same year, against a Libu king and northern allies, remains a different front and the inscription’s main subject.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Merneptah_stele",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Merneptah",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Many hillside villages refused a distant ruler’s orders.",
    what: "Soldiers crushed the unrest in three places. A huge carved rock praised the march.",
    consequence: "That rock names a people called Israel sooner than any older writing.",
  },
};

const israelStele1208Place: EraLine = {
  id: 'israel_stele_1208_place',
  name: 'Gezer',
  from: '-1208',
  to: '-1208',
  domain: 'land',
  mover: 'Egypt',
  summary: 'A revolt at Ashkelon, Gezer, and Yenoam was put down by Merneptah’s troops, as his victory inscription boasts.',
  waypoints: [{ name: 'Gezer', lat: 31.8597202, lng: 34.9224968 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Merneptah_stele', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Gezer', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Merneptah', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const idrimiAlalakh: EraEvent = {
  id: 'idrimi_alalakh',
  date: '-1450',
  precision: 'year',
  title: 'Idrimi takes the throne of Alalakh',
  kind: 'succession',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Alalakh', 'Kizzuwatna'],
  figures: [],
  note: "Wikipedia, from the statue inscription Woolley found in 1939, makes Idrimi a son of Ilim-ilimma of Yamhad who gained Alalakh with Habiru help and ruled about 1490–1465 BC, or around 1450 BC. Jacob Lauinger accepts a historical king around 1450 BC but dates the inscription about 1400–1350 BC, as narû-style pseudo-autobiography. Encyclopaedia Britannica says he ruled 30 years and probably died about 1450 BCE. The year 1450 BC is the point the two datings share.",
  mapNote: 'Alalakh, the border town at modern Tell Atchana in the Amuk plain, where the exiled prince seized the throne and ruled for thirty years.',
  levels: {
    primary: {
      cause: "Prince Idrimi, born to Aleppo’s royal house, lost his place when Mitanni’s master Barattarna overthrew Yamhad.",
      what: "Habiru allies helped him gain Alalakh, where he ruled Mukish as a vassal and kept the kingship for decades.",
      consequence: "An inscribed statue later told his rise, and a treaty still paired his name with Pilliya of Kizzuwatna.",
    },
    secondary: {
      cause: "His father Ilim-ilimma had been king in Halab before the Hurrian overlord displaced that line. Exile and a following known as the Habiru gave the son a path back toward the Orontes plain.",
      what: "Leonard Woolley recovered the statue in 1939 at Alalakh, modern Tell Atchana. The inscription presents a capture of the city that some readers judge peaceful rather than a storming. The figure itself names the king and stands as the chief witness to his rise.",
      consequence: "Thirty years on the throne and a death about 1450 BCE are credited to him. Another reckoning runs from about 1490 to about 1465 BC, with an accord with Barattarna near the earlier date. Tablet texts show him exchanging fugitives with Pilliya.",
    },
    university: {
      cause: "Alalakh, chief city of Mukish, had belonged to Yamkhad as early as the eighteenth century BC and occupied a border that invited raids, after which the town was always rebuilt. Idrimi’s elevation made Mukish a client of Mitanni rather than a restored great kingdom of Aleppo. Oller suggested that names on the royal seal were sixteenth-century Halabian rulers, or that predecessors governed Yamhad while Alalakh was still inside it. Neither suggestion is confirmed.",
      what: "Jacob Lauinger treats the man as historical, a Late Bronze Age king around 1450 BC, yet he places the statue and its text about 1400 to 1350 BC and relates them to narû literature, the Mesopotamian habit of pseudo-autobiography in which rulers advertise misadventures as lessons. That gap means the voice on the stone may be later than the reign it claims. A peaceful entry, rather than a military storm, is one reading of the ‘capture’.",
      consequence: "Once an understanding with King Barattarna existed, the reign’s remaining acts are thinly documented. The clearest diplomatic instrument is the agreement with Pilliya of Kizzuwatna over slaves and runaways, intelligible because both men were vassals of the same Mitannian overlord. The site stayed wealthy until the Sea Peoples destroyed it shortly after 1200 BCE. The year 1450 BC marks a death after thirty years of rule, inside the looser horizon of a mid-fifteenth-century kingship, not a dated accession day.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Idrimi",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Alalakh",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A boy from a great family fled and hid with wanderers.",
    what: "He sailed in, seized a coastal town, and stayed many seasons.",
    consequence: "A carved figure retells his adventure. Old promises remember him as chief.",
  },
};

const idrimiAlalakhPlace: EraLine = {
  id: 'idrimi_alalakh_place',
  name: 'Alalakh',
  from: '-1450',
  to: '-1450',
  domain: 'land',
  mover: 'Alalakh',
  summary: 'Idrimi, an exile of the house of Aleppo, seized Alalakh and ruled the border town for thirty years.',
  waypoints: [{ name: 'Alalakh', lat: 36.2383691, lng: 36.3835542 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Idrimi', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Alalakh', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Alalakh', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const saushtatarAshur: EraEvent = {
  id: 'saushtatar_ashur',
  date: '-1450',
  precision: 'year',
  title: 'Mitanni sacks the capital at Assur',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Mitanni', 'Assyria'],
  figures: [],
  note: "Wikipedia says Shaushtatar, son of Baratarna, reigned about 1465–1450 BC, invaded Assyria, and sacked and looted Assur, then moved west across the Euphrates. Encyclopaedia Britannica calls Saustatar, or Shaushshatar, perhaps the outstanding Mitannian king, reigning about 1500–1450 BCE, and says he is said to have looted the Assyrian palace in Ashur. The sack of the capital is the shared event, placed at the close of a reign both end about 1450 BC.",
  mapNote: 'Both accounts name the same capital that Shaushtatar sacked and plundered.',
  levels: {
    primary: {
      cause: "Shaushtatar followed Baratarna on the Mitannian throne after Hurrian clients had been planted in many northern towns.",
      what: "He burst into Assyria, seized the old capital Assur, and stripped treasure from the royal palace.",
      consequence: "The sack left Assur beneath Mitanni and fixed this ruler as the outstanding northern king of his century.",
    },
    secondary: {
      cause: "By accession his father had already seated friendly princes, which eased the work of making Mittani a Mesopotamian power. Egyptian pressure on Syria was the other pole of early Mitannian policy.",
      what: "Freed for a time from that southern threat, the army sacked and looted Assur, then took Nuzi. Tablets at Alalakh, including legal decisions, name him with Niqmepa of Mukish. The palace in the capital was the prize of that eastern blow.",
      consequence: "West of the Euphrates he gathered northern Syrian states, reached the Mediterranean coast, and bound Mukish and Kizzuwatna as vassals. A further push toward Palestine is only a suspicion. The kingdom’s western edge now touched the sea.",
    },
    university: {
      cause: "The Hurrian word behind the throne-name means great, and it echoes the goddess Shausha, a local Ishtar. Succession from Baratarna is the genealogy usually printed, with Artatama I as the son who followed. Early Mitannian diplomacy competed with Egypt for Syria until amicable relations appear under Thutmose IV, a later generation. Saustatar, also written Shaushshatar, is called perhaps the most outstanding Mitannian king, with a reign sometimes opened near 1500 BCE rather than near 1465.",
      what: "The palace plunder at Ashur is reported with caution, as a deed he is said to have done, which marks the report as received rather than eyewitness. Expansion to Nuzi and the westward sweep enlarge the picture. A land grant survives on a tablet from Tall Bazi. Two legal tablets from Alalakh synchronise him with Niqmepa. No dossier dates the sack to a day.",
      consequence: "Closing the reign near 1450 BC is the shared horizon. What followed, down to Tushratta and the Hittite sack of Wassukkani, lies outside this raid. The immediate result was Assyrian subordination and a Mitannian reach from the Assyrian heartland toward the coast. Whether the king also meant to contest Thutmose III farther south remains an inference, not a campaign journal.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Saushtatar",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Mitanni",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A mighty neighbour saw a weaker folk mending their home town.",
    what: "His fighters stormed the great house and carried off its riches.",
    consequence: "The weaker folk obeyed him. His lands touched a wide river and far towns.",
  },
};

const saushtatarAshurPlace: EraLine = {
  id: 'saushtatar_ashur_place',
  name: 'Ashur',
  from: '-1450',
  to: '-1450',
  domain: 'land',
  mover: 'Mitanni',
  summary:
    'The armies of Mitanni took Assyria’s old capital and looted the palace there.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Saushtatar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Mitanni',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const shalmaneserMitanni: EraEvent = {
  id: 'shalmaneser_mitanni',
  date: '-1273',
  precision: 'year',
  title: 'Shalmaneser I ends the kingdom of Mitanni',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Assyria', 'Mitanni'],
  figures: [],
  note: 'The campaign is dated by regnal year, not by a printed year, so the card sits near the accession of Shalmaneser I; one account holds the reign to about 1274 to about 1245 BC, the other prints 1273 to 1244 BC and then a second scheme of 1265 to 1235 BC, and the spread is not resolved. Only the longer account names Shattuara, the Hittite and Ahlamu allies, the frontier at Carchemish and the deportations; the shorter one prints an office span, a floruit and the founding of Calah, and says nothing about Mitanni. The shorter account’s Mitanni sheet assigns the capture of the territory to Adad-nirari I and to Shalmaneser I in turn, which is a different arrangement of the same two reigns.',
  mapNote: 'Assyrian ground at Ashur, where the annals recording this campaign were found and where the dust of a destroyed fortress was said to have been deposited. Arinnu cannot be pinned and Carchemish is named by one account only, so nothing is drawn between them.',
  levels: {
    primary: {
      cause: 'The kingdom of Mitanni had been weakened by its own succession quarrels, and its neighbour Assyria had grown strong enough to settle the account under a new king.',
      what: 'In his second year the Assyrian king Shalmaneser I defeated Shattuara, king of Hanilgalbat, with Hittite and Ahlamu allies present, and folded what was left of Mitanni into an Assyrian province.',
      consequence: 'Mitanni stopped existing as a kingdom, and the land east of the Euphrates became Assyrian ground, held by Assyrian kings for the rest of the bronze age.',
    },
    secondary: {
      cause: 'Mitanni had come apart through dynastic struggle, and Assyria had spent decades pulling free of it. The longer account prints a king who in his first year took eight countries in north-western Anatolia and destroyed a fortress whose dust he had carried home; in his second he met the king of Hanilgalbat in the field with Hittite and Ahlamu allies beside him.',
      what: 'The defeat of Shattuara is dated inside the reign rather than by a year of the Common Era, being the second year of Shalmaneser I. The longer account then says the remains of the Mitanni kingdom were incorporated as part of one of the Assyrian provinces, and that he claimed the country from Taidu to Irridu and as far as Carchemish on the Euphrates. The shorter account gives a reign at Assyria, the founding of Calah, and a flourished span, but names none of these towns.',
      consequence: 'The result was the end of Mitanni as a polity and its replacement by Assyrian government in the same ground. The longer account keeps deportations, blinding, palaces at Assur, Nineveh and Arbela, the refounding of the world-temple at Assur, and the new city of Calhu. The shorter one prints Calah as his foundation and a reign held to run from about 1274 to about 1245 BC.',
    },
    university: {
      cause: 'The evidence is asymmetric in a way worth naming. The longer account works from annals found at Assur, so its chronology is relative, an ordering of regnal years, and it is the only side that narrates the campaign at all. The shorter side supplies only reference apparatus, a reign office dates and a floruit, and an alternate name. A date for the fall of Mitanni therefore cannot be printed from the shared material; it can only be bounded by the accession, which the two sides give as about 1274 and about 1273 BC and which a second scheme inside the longer account moves by roughly a decade.',
      what: 'Two source-critical problems sit under the sentence that Mitanni ended. First, the campaign is known from one side, so its extent, the eight countries, the allies, the claimed frontier at Carchemish, rest on a single textual tradition read through one modern edition. Second, the shorter side’s facts are not narrative facts: an office span and a floruit come from an editorial box, and the floruit given is far wider than the reign. The reader should see that a claim about territory, taken from royal annals, and a claim about dates, taken from a reference box, are different kinds of assertion, and that the two accounts do not overlap on the campaign itself.',
      consequence: 'The episode is used in two literatures. Assyriologists cite these annals for the relative chronology of the Middle Assyrian kings and for the practice of deportation, the longer account being among the earliest witnesses to a king claiming captives and resettling them. Historians of the bronze age collapse read the same lines as the disappearance of a Hurrian state from the political map, which matters because the kingdoms that meet at Kadesh a generation later are the ones that filled that space. Both uses depend on a text, not on a shared record, and the site of the Mitanni capital remains unidentified, so the map carries the Assyrian ground and nothing further.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shalmaneser_I', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shalmaneser-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: "Family fights made a proud realm shaky. A nearby power then grew bold.",
    what: "The fresh northern chief beat their leader and his helpers. He swallowed the remaining country.",
    consequence: "That proud realm vanished. Soil beyond the great river stayed in northern hands.",
  },
};

const shalmaneserMitanniPlace: EraLine = {
  id: 'shalmaneser_mitanni_place',
  name: 'Ashur',
  from: '-1273',
  to: '-1273',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Shalmaneser I defeated the last king of Hanilgalbat and folded the remains of Mitanni into an Assyrian province.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: shalmaneserMitanni.sources,
};

export const shamshiAdadMari: EraEvent = {
  id: 'shamshi_adad_mari',
  date: '-1796',
  precision: 'year',
  title: 'Mari falls to Shamshi-Adad I of Ekallatum',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Mari', 'Assyria'],
  figures: ['zimri_lim'],
  note: "The year is approximate. The Wikipedia article prints a reign of about 1809 to 1776 BC and the seizure of Mari around 1796 BC, after Yahdun-Lim’s murder and Zimri-Lim’s flight to Yamhad. The Livius presentation of the Old Assyrian eponym list, following Glassner and the Revised Eponym List of Barjamovic, Hertel and Larsen with Manning’s dates, puts the capture in the eponymy of Haya-malik in 1783 BC. The same Assur article dates the reign about 1813 to 1781 and records that Ishme-Dagan later became Hammurabi’s vassal.",
  mapNote: "The point sits at Mari, named in the same order with Ekallatum by both accounts as a city where his sons were made viceroys; Ekallatum has no accepted mound to fix, so nothing is drawn north-west of the river.",
  levels: {
    primary: {
      cause: "Mari commanded the caravan link between Anatolia and the Mesopotamian plain, and Shamshi-Adad, based at Ekallatum, set out to take it. Mari’s king Yahdun-Lim was assassinated and the heir Zimri-Lim escaped to Yamhad.",
      what: "Shamshi-Adad occupied Mari without folding the city into Ekallatum. He put Yasmah-Adad, his younger son, on its throne, and Ishme-Dagan, his elder son, at Ekallatum.",
      consequence: "One household now spanned the Euphrates towns. The sons governed two of them, and Mari passed out of their line before a generation was gone.",
    },
    secondary: {
      cause: "The middle-Euphrates city was a toll point for traders moving between the Anatolian plateau and the alluvial south. Shamshi-Adad had made Ekallatum his base and later shifted his own seat to Shubat-Enlil. Mari’s local dynasty collapsed when Yahdun-Lim was murdered and Zimri-Lim took refuge with the ruler of Yamhad, leaving the river city open.",
      what: "An Assyrian year-name records the capture. Shamshi-Adad did not annex Mari to Ekallatum. Yasmah-Adad was left to watch the Euphrates bank, where he is also credited with beating the Yaminites, while Ishme-Dagan remained at Ekallatum and the father ruled from Shubat-Enlil. The notice belongs to the old eponym list that still frames early Assyrian time.",
      consequence: "Father and sons thus held three seats at once, two of them garrison cities and one a capital. The structure was brief. Ishme-Dagan, who followed at Assur, lost his independence and became a vassal of Hammurabi of Babylon. Mari itself slipped from the house before that generation closed.",
    },
    university: {
      cause: "The occupation is dated from year-names, not from a single royal annal with an absolute number. Jean-Jacques Glassner’s edition of the Mesopotamian chronicles preserves the Old Assyrian eponym list. The revision by Gojko Barjamovic, Thomas Hertel and Mogens Trolle Larsen, set against the dendro-radiocarbon anchors of Sturt Manning and colleagues, puts the eponymy of Haya-malik in 1783 BC and brackets the Mari notice there. A narrative built on the middle chronology instead prints a seizure around 1796 BC and a reign of roughly 1809 to 1776. The gap is a dating convention, not a disagreement about who took the city.",
      what: "The sequence those reconstructions share is a defeat of Yahdun-Lim, king of Mari, then the occupation, then Yasmah-Adad active along the Euphrates while Ishme-Dagan operated from Ekallatum. Installation of the younger son on the throne is the story told in the Mari political narrative. The eponym list itself records the capture and, later, Yasmah-Adad’s victory over the Yaminites and a unification of the river banks. It does not narrate a coronation. Reading the two together gives a father who seized the city and a son who exercised power there, without a shared formula for the son’s title.",
      consequence: "The wider kingdom is clearest in its afterlife. At Assur the son who succeeded lost his independence and became Hammurabi’s vassal, which shows how quickly the Euphrates dominion shrank once the founder died. Building inscriptions from the god’s city style Shamshi-Adad in language closer to a steward of Assur than to a later Assyrian monarch, so the realm’s shape is recovered from year-names and from the placement of his sons rather than from one triumphant title. Mari’s return to other hands within a generation belongs to that same short arc.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Shamshi-Adad_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/concept/limmu/limmu-list-middle-bronze-age/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A rich trade road passed through Mari. A ruler from Ekallatum wanted that city.",
    what: "Its ruler was stabbed by palace servants. The newcomer walked in and seated a boy on that seat.",
    consequence: "Strangers now held a long stretch of river. A grandson later lost the prize.",
  },
};

const shamshiAdadMariPlace: EraLine = {
  id: 'shamshi_adad_mari_place',
  name: 'Shamshi-Adad I takes Mari',
  from: '-1796',
  to: '-1796',
  domain: 'land',
  mover: 'Assyria',
  summary: "Around 1796 BC Shamshi-Adad I occupied Mari and set his son Yasmah-Adad on its throne, having already placed Ishme-Dagan at Ekallatum.",
  waypoints: [{ name: 'Mari', lat: 34.5501345, lng: 40.8884266 }],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Shamshi-Adad_I", publisher: "Wikipedia" },
    { url: "https://www.britannica.com/biography/Shamshi-Adad-I", publisher: "Encyclopaedia Britannica" },
  ],
};

export const ahmoseHyksos: EraEvent = {
  id: 'ahmose_hyksos',
  date: '-1530',
  precision: 'year',
  title: 'Ahmose I takes Avaris and ends Hyksos rule',
  kind: 'siege',
  fronts: ['africa', 'anatolia_and_levant'],
  countries: ['Egypt', 'Hyksos'],
  figures: [],
  note: "The closing year of Hyksos rule is disputed and the card keeps an approximation. Wikipedia gives the rulers as c. 1640-1532 BC on Bietak, c. 1639-1521 BC on Schneider, c. 1630-1530 BC on Stiebing and c. 1663-1540 BC on Ryholt, and elsewhere closes their fifteenth dynasty at 1535 BC. The same article puts the conquest in year 18 of Ahmose’s reign on one reckoning, says he would have taken Avaris by his 18th or 19th year at the latest, and treats a quarry graffito at Tura dated to regnal year 22 as the ceiling. Encyclopaedia Britannica dates his reign from c. 1539 BC and assigns no year to either siege. Excavation at the mound of Avaris has found no widespread destruction, and Manetho as preserved in Josephus reports the Asiatics leaving by agreement, so the capture may have been an abandonment.",
  mapNote: "The line runs from Avaris in the eastern delta, on the mound catalogued as Avaris/Ramesses near Fakous, to Tel Sharuhen in the northern Negev, where the pursuing army sat down for three years.",
  levels: {
    primary: {
      cause: "Egyptian kings at Thebes had lost the delta to Asiatic rulers based at Avaris, and a rebellion further south had to be settled before the north could be attacked.",
      what: "Ahmose I took Avaris by water and by land siege, drove the Hyksos into Palestine, and ended the war with a three-year siege of their stronghold Sharuhen near Gaza.",
      consequence: "No Asiatic ruler held Egyptian ground again, and the victorious king turned his armies towards Syria and the gold lands of Nubia.",
    },
    secondary: {
      cause: "For some decades the Nile delta had paid its dues to rulers of West Asian origin who held their capital at Avaris, while Theban kings kept Upper Egypt. Ahmose’s predecessor Kamose had already raided the delta and boasted of burning Nefrusy, but he died soon after, and the new king had to put down a rising in the south before the delta could be invested in earnest.",
      what: "A flotilla came up a distributary of the delta and a land blockade followed, and a soldier’s first-person record tells of fighting south of the town and of prisoners taken on the water side. One southern rising interrupted the operation, and the king hastened upriver to settle it. Returning, he captured Avaris and followed the enemy to Sharuhen, which surrendered after three years.",
      consequence: "The eighteenth dynasty now had a secure heartland and an army hardened by a long war. Campaigns pushed north into Syria and south into Nubia, where gold mines opened to Egyptian control and building at Karnak began. Traditions that the Asiatics left under terms were repeated by later writers, and a frontier in Palestine was maintained thereafter.",
    },
    university: {
      cause: "During the Second Intermediate Period the delta and much of Middle Egypt answered to rulers of West Asian origin, the Fifteenth Dynasty, whose capital at Avaris commanded the eastern distributaries and the road into Palestine. Theban kings of the Seventeenth Dynasty held Upper Egypt and seem to have acknowledged the north in some degree. Kamose attacked the delta and boastfully recorded the sack of Nefrusy, but died soon after, and the war passed to a young king whose mother Ahhotep held Thebes while a rebellion further south delayed the final blow.",
      what: "Ahmose combined arms in a way later Egyptians remembered. A flotilla moved up a distributary to Avaris while a land siege closed the inland side, and a soldier of the age, Ahmose son of Ebana, recorded fighting south of the town and prisoners taken on the water side. A rising in Upper Egypt and pressure from Kerma in the south interrupted the operation; the king returned, the city fell and was despoiled. Survivors withdrew to Sharuhen in southern Palestine, invested for three years, after which no Asiatic prince held Egyptian soil.",
      consequence: "Expulsion became the founding memory of the eighteenth dynasty. Armies pushed into Syria, where later pharaohs reached the Euphrates, and into Nubia as far as Kerma, so that both frontiers were held thereafter by fortresses and appointed officials rather than by tolerated chiefs. Gold from the south paid for temples at Karnak and for tombs in the valley. Egyptian writing kept the Hyksos as a cautionary tale, and Manetho, as quoted by Josephus, preserved a tradition that the Asiatics departed by agreement.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Ahmose_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/dynasty/18-dynasty/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Foreign chiefs held the river mouth. The southern king had to clear them out.",
    what: "He blocked their delta city by boat and by ramp. Then he starved a fort near the coast.",
    consequence: "Those chiefs never ruled the black soil again. His soldiers then marched toward gold country.",
  },
};

const ahmoseHyksosMarch: EraLine = {
  id: 'ahmose_hyksos_march',
  name: 'Avaris to Sharuhen',
  from: '-1530',
  to: '-1530',
  domain: 'land',
  routeKind: 'march',
  mover: 'Egypt',
  summary: "Ahmose I took the Hyksos capital Avaris in the eastern delta and then pursued its survivors to Sharuhen in Palestine, which fell after a three-year siege.",
  waypoints: [
    { name: 'Avaris', lat: 30.7860137, lng: 31.8228480 },
    { name: 'Sharuhen', lat: 31.2820577, lng: 34.4820813 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ahmose_I', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Hyksos', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Ahmose-I', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const suppiluliumaKarkemish: EraEvent = {
  id: 'suppiluliuma_karkemish',
  date: '-1327',
  precision: 'year',
  title: 'Carchemish falls to Suppiluliuma I',
  kind: 'siege',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Hittites', 'Mitanni'],
  figures: ['suppiluliuma_i'],
  note: 'The absolute year is not agreed. One account prints 1327 BC for the siege, the city’s own page hesitates between 1321 BC and the fourteenth century, and the other account gives no year for the capture at all, so the century is the shared claim.',
  mapNote: 'Carchemish is the place both accounts fix for the change of rule: a son of Suppiluliuma replaced the Mitannian line on its throne. Only the city itself is secured across both accounts; the sequence of the surrounding Syrian towns is not, so the mark sits on the crossing city alone.',
  levels: {
    primary: {
      cause:
        'The Hittite king Suppiluliuma wanted to break the Mitanni kingdom, which had grown rich by ruling the trade cities along the Euphrates river.',
      what: 'His army surrounded the rich trading city of Carchemish. The siege lasted a long time, and when the city fell, Suppiluliuma put his own son on its throne as his governor.',
      consequence:
        'Mitanni power west of the Euphrates was finished. Carchemish became a Hittite base, and under Suppiluliuma’s sons it grew rich and powerful for centuries afterwards.',
    },
    secondary: {
      cause:
        'In the 14th century BC the Hittite king Suppiluliuma I attacked the Mitanni empire to win the wealthy towns of northern Syria. Carchemish guarded one of the few crossings of the Euphrates, so whoever held it controlled the caravan roads linking Anatolia, Mesopotamia and Egypt, and Mitanni had ruled the city for generations.',
      what:
        'After subduing Aleppo and winning over the smaller kingdoms that had obeyed Mitanni, Suppiluliuma turned on Carchemish itself. The Mitanni article on Wikipedia dates the capture to 1327 BC after a long siege, while Britannica gives no year for it, calling the king a ruler who flourished in the 14th century BC. Suppiluliuma installed his son Piyassili, named Sarri-Kushu in local usage, as vassal king, and turned the city into a Hittite guard-post facing Assyria, Mitanni and Egypt.',
      consequence:
        'Mitanni rule west of the Euphrates ended at Carchemish. A Hittite prince now sat on its throne and managed the Syrian vassals for the great king, and even a rump Mitanni buffer state under Mattiwaza could not undo that change. Long afterwards, when the Hittite empire fell, Carchemish survived as a Neo-Hittite capital still ruled by the house of Suppiluliuma until the Assyrian king Sargon II annexed it in 717 BC.',
    },
    university: {
      cause:
        'The conquest of Carchemish capped Suppiluliuma I’s strategy of collapsing Mitannian suzerainty in northern Syria by detaching its tributary ring—Aleppo, Mukish, Niya, Qatna and Nuhasse—before investing the strongpoint that kept the Euphrates crossing open, the city the cuneiform sources call Karkamisha. Its tolls, grain and metal traffic had sustained Mitannian power west of the river, and its loss left the rump of the empire dependent on Hatti.',
      what:
        'The chronology is contested because absolute dating diverges: the Mitanni article on Wikipedia fixes the fall of Carchemish after a siege to 1327 BC, the article on the city itself hesitates between a 1321 BC foundation of the viceroyalty and a cautious fourteenth-century dating tied to the end of Tutankhamun’s reign, while Encyclopaedia Britannica offers no year for the capture, bracketing the king’s floruit as c. 1400 to 1301 BC and the sack of Wassukkani under Tushratta, whose death it prints c. 1360 BC. Because the siege reportedly spanned years and overlapped the Amarna correspondence, every single-year claim is an inference; the shared datum is the century, not the year.',
      consequence:
        'Whatever the exact year, the capture restructured the Late Bronze Age Levant: a Hittite viceroy at Carchemish superseded the Mitannian vassal ring west of the Euphrates, projected Hittite power towards Assyria, and managed the Syrian kingdoms for the great king. The settlement proved more durable than the empire itself—when Hattusa fell, the house of Suppiluliuma survived at Carchemish as a Neo-Hittite dynasty into the seventh century BC, until Sargon II absorbed it in 717 BC. Politically certain, the event is datable only by synchronism, and its chronology remains open.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mitanni', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Suppiluliuma_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20261106052827/https://www.britannica.com/biography/Suppiluliumas-I', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/20261026114026/https://www.britannica.com/place/Carchemish', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A northern chief hoped to smash a wealthy neighbour’s market towns.",
    what: "Fighters circled a busy port for ages. Then his child took charge there.",
    consequence: "Western strength faded. The port stayed a strong nest for his children.",
  },
};

const suppiluliumaKarkemishPlace: EraLine = {
  id: 'suppiluliuma_karkemish_place',
  name: 'Carchemish',
  from: '-1327',
  to: '-1327',
  domain: 'land',
  mover: 'Hittites',
  summary:
    'The Hittite king took the Euphrates crossing after a siege and set his son on its throne.',
  waypoints: [{ name: 'Carchemish', lat: 36.8294712, lng: 38.0153987 }],
  sources: suppiluliumaKarkemish.sources,
};

export const hatshepsutPuntExpedition: EraEvent = {
  id: 'hatshepsut_punt_expedition',
  date: '-1470',
  precision: 'year',
  title: 'Hatshepsut sends her fleet to Punt',
  kind: 'diplomacy',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: [],
  note: "Wikipedia places the Punt expedition in year 9, about 1471 BC, and says the delegation returned with 31 living myrrh trees and frankincense. Encyclopaedia Britannica describes a seaborne trading voyage to Punt, a vanished centre on the East African coast beyond the Red Sea, and lists gold, ebony, skins, baboons, processed myrrh, and living trees planted at Dayr al-Bahri. Britannica gives no calendar year for the sailing. The round year 1470 BC follows the year-9 dating.",
  mapNote: 'Neither publisher fixes the far shore of Punt, so the point does not mark the voyage’s end. It marks Thebes, the city whose western bank holds Dayr al-Baḥrī, where the living trees were planted and the voyage carved in reliefs; the same ground the earlier Akhenaten card pins.',
  levels: {
    primary: {
      cause: "Temple lamps needed fragrant gum that grew only in far Punt, so Queen Hatshepsut fitted ships and crews to trade for it.",
      what: "Sailors crossed the sea, bargained, and came homeward laden with frankincense, myrrh, and saplings whose roots still lived.",
      consequence: "Gardeners set those saplings by her cliff temple, and carvers covered the walls with pictures of the unloading.",
    },
    secondary: {
      cause: "Hyksos years had snapped older exchange routes. In regnal year 9, about 1471 BC, she funded a voyage to restore them, having already been recognised as pharaoh rather than mere regent.",
      what: "The delegation came back with thirty-one living myrrh trees plus frankincense. Parallel lists add gold, ebony, animal skins, baboons, and processed resin. Those goods restocked temple storerooms that had run short since the Hyksos decades.",
      consequence: "Rooted trees were planted in the terraces at Deir el-Bahri, also called Dayr al-Bahri, and the reliefs turned a trading season into a public monument. Visitors could follow sailors, chiefs of Punt, and the precious cargo along the colonnade.",
    },
    university: {
      cause: "Foreign policy in this reign is characterised as peaceful and commercial, yet reliefs at the western Theban temple also hint at a short successful Nubian opening before the maritime venture. Dating the voyage depends on regnal years rather than a numbered civil day. She was certainly ruler by year 9, the traditional slot of the Punt expedition, rendered as about 1471 BC. Amphorae sealed by debris from Senenmut’s tomb are taken to show royal, not merely regental, status by year 7. Jürgen von Beckerath counted an accession on 28 April 1479 BC and, following Manetho’s Amessis, a span of 21 years and 9 months.",
      what: "Punt is described as a trading station, since vanished, on the East African coast beyond the southernmost end of the Red Sea. The ships brought gold, ebony, skins, baboons, processed myrrh, and living myrrh trees. Thirty-one living trees are specified in one cargo notice, together with frankincense. The enterprise reopened networks disturbed in the Second Intermediate Period. It was not framed as a war of annexation, which distinguishes it from the Levantine annals of her stepson.",
      consequence: "The trees stood in the gardens of the terraced temple dedicated to Amon-Re, with chapels for Osiris, Re, Hathor, Anubis, and royal ancestors. Her last dated attestation as ruler is year 20, about 1460 BC, and she is absent in year 22, about 1458 BC. Later erasure at Karnak and the smashing of statues at Deir el-Bahri belong to a different political season. The voyage itself remained visible in stone, which is why the expedition is known in such concrete detail.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Hatshepsut",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Hatshepsut",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A woman ruler needed fragrant smoke for holy rooms.",
    what: "Her boats sailed far and returned with sticky resin and saplings.",
    consequence: "Workers put the saplings beside her shrine. Stone pictures showed the trip.",
  },
};

export const kaneshKarum: EraEvent = {
  id: 'kanesh_karum',
  date: '-1920',
  precision: 'year',
  title: 'Assyrian traders settle the karum of Kanesh',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Anatolia', 'Assur'],
  figures: [],
  note: 'Neither account gives one founding year, so the card keeps a date inside both ranges. Wikipedia dates the tablet level to approximately 1945 to 1835 BCE and, on another line, to 1974 to 1836 BC; the other account begins this occupation c. 1920 to 1850 BCE and ends it in a fire about 1740 BCE. They also disagree on the bargain itself: one says the traders stored goods without paying taxes, the other that the local rulers were the ones to whom taxes were paid. Both name the same mound and the same quarter, and both make it private business paper rather than royal monument.',
  mapNote: 'Assyrian merchants left Ashur and settled the karum at Kaneš, the mound of Kültepe near Kayseri, where their letters were buried.',
  levels: {
    primary: {
      cause: 'Assyrian traders from Ashur wanted the metals of Anatolia, so they bargained with local rulers for ground outside the town walls where they could store tin and textiles.',
      what: 'Merchant families moved into a trading quarter called the karum at Kaneš, today’s Kültepe near Kayseri, and wrote their accounts on clay.',
      consequence: 'Fire buried the quarter and its letters. The tablets are the earliest writing from Anatolia and carry the first Indo-European words ever recorded.',
    },
    secondary: {
      cause: 'Northern Mesopotamia had looms but little metal, and the Anatolian plateau offered silver, gold and copper. Around 1945 BCE the merchants of Ashur could not conquer their way in, so they bargained. Anatolian rulers set aside a quarter where foreign goods could lie untaxed while they stayed inside it, and the traders in return owed a share of what passed through. Dozens of stations then linked the Euphrates to the Konya and Kayseri region.',
      what: 'The biggest of these quarters grew at Kaneš, the town whose mound archaeologists now call Kültepe. Families from Ashur rented houses in it, married local women, and sent donkey caravans loaded with tin and woven cloth in exchange for silver. The quarter settled debts, fixed prices and organised transport, working much like a chamber of commerce with its own court. Private papers, not royal monuments, fill its shelves.',
      consequence: 'Twice fire destroyed the suburb, and its residents fled so quickly that tablets and their clay envelopes stayed where they had been put down. More than 23,000 of them were later recovered, the largest archive of ordinary households in the ancient Near East. They give the oldest documents from Anatolia and, through names and borrowed words, the earliest trace of any Indo-European language.',
    },
    university: {
      cause: 'Old Assyrian Ashur lived on transit. Its houses financed caravans, and profit came from moving textiles and tin toward markets hungry for both, then bringing silver back. Rival merchant houses spread the network across hundreds of kilometres of steppe and mountain, and the whole structure rested on consent: indigenous rulers levied duties, arbitrated quarrels and could close a road. Kinship and credit, not garrisons, held the system together, which is why correspondence between spouses, agents and in-laws dominates the surviving papers.',
      what: 'Kaneš, buried under the mound of Kültepe about twenty kilometres from Kayseri, held the principal karum of the Anatolian network, with the archive horizon in its Level II. Houses rather than palaces preserve the tablets, so the record is commercial and domestic: shipments of tin and textiles, loans, marriage payments, disputes over weight and delay. The quarter judged those disputes itself. Letters from women such as Taram-Kubi and Zizizi show them managing credit, workshops and accounts across hundreds of kilometres.',
      consequence: 'Because these are private papers, historians reconstruct social and economic life for a century otherwise known from king lists and later annals. The same tablets preserve Hittite names and loanwords, the earliest attested Indo-European material in Anatolia, and the Hittites later called their own language Nešili after this very town. Burnt destruction levels at the site, matched by dendrochronology at Acemöhüyök, anchor Middle Bronze Age chronology and keep the dispute between middle and low dating open.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/K%C3%BCltepe', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Kanesh', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Anatolia/Early-Bronze-Age', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Ashur shopkeepers craved Anatolian copper and silver. They struck deals for a yard beyond the ramparts. Cloth and tin stayed there.",
    what: "Family sellers shifted into the karum bazaar at Kaneš. That spot is Kültepe by Kayseri. They scratched tallies onto clay.",
    consequence: "Flames covered the bazaar and its notes. Those clay slabs hold Anatolia’s oldest script. They also keep the first Indo-European speech saved.",
  },
};

export const kaneshKarumPlace: EraLine = {
  id: 'kanesh_karum_place',
  name: 'Ashur to Kanesh',
  from: '-1920',
  to: '-1920',
  domain: 'land',
  routeKind: 'march',
  mover: 'Assur',
  summary: 'Around 1920 BC merchant families left Ashur and settled in the karum at Kaneš, today’s Kültepe near Kayseri.',
  waypoints: [
    { name: 'Ashur', lat: 35.4548366, lng: 43.2607784 },
    { name: 'Kanes', lat: 38.850645, lng: 35.6346376 },
  ],
  sources: kaneshKarum.sources,
};

/**
 * Anitta of Kussara takes Hattusa (c. -1700), sourced from Wikipedia Anitta (king)
 * and World History Encyclopedia "Hattusa and its Environs". The city's own
 * coordinates appear on neither page; the pin is the modern settlement row for
 * Boğazkale, returned as a town by the geocoder.
 */
export const anittaHattusa: EraEvent = {
  id: 'anitta_hattusa_1700',
  date: '-1700',
  precision: 'year',
  title: 'Anitta of Kussara takes and destroys Hattusa',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Anatolia', 'Hatti'],
  figures: ['anitta'],
  note: 'The two pages agree that a king of Kussara named Anitta took Hattusa and destroyed it, and that the ground was cursed against resettlement. They differ on what followed. Wikipedia gives the reign as c. 1700 BC in its infobox while its prose offers 1740 to 1725 BC on the middle chronology or c. 1730 to 1715 BC on the low middle chronology, with the Samsu-Iluna synchronism pulling the reign down toward 1700 BC; the other page prints only In 1700 BCE. Wikipedia stops at the destruction, the sowing of weeds and the curse, and names Hattusili I separately as one of the earliest Hittite kings of Hattusa without saying he rebuilt it; the other page states that excavations show the city burned to the ground and that a later king of Kussara called himself Hattusili after re-building and re-populating it, and adds that it is not known whether the site was rebuilt before or after Hattusili took it. Only that second page reports the burning as archaeological fact, and only Wikipedia names Piyusti, Huzziya, Zalpuwa, Purushanda and Nesa. No march is drawn: Wikipedia alone places Anitta’s army at Kanesh or Nesa, and the other page names Kanesh once, as a Hattic trade station around 2000 BCE, with no connection to Anitta.',
  mapNote: 'Boğazkale in Çorum province, the mound that carried Hattusa, high on a fortified plateau in central Anatolia. Hattusa was the seat of the Hatti and later the Hittite capital. Kussara, the kingdom Anitta ruled, has still not been identified, so the taking of the city is fixed to the mound alone.',
  levels: {
    primary:
    {
      cause: 'Kussara under Pithana and his son Anitta had already taken the trade towns of central Anatolia, and the great prize to the north was the Hattic capital.',
      what: 'Anitta, king of Kussara, came against Hattusa, took the city in a night assault, burned it and sowed weeds over the ground where it had stood.',
      consequence: 'The leading Hattic city lay in ruins under a curse, and a later king of Kussara named himself after the place and made it the seat of the later Hittite kingdom.',
    },
    secondary:
    {
      cause: 'By 1700 BCE the Assyrian trading network that had enriched the towns of central Anatolia had broken up, and its stations lay open to whoever could hold the roads. Kussara, a kingdom whose own city has never been found, had already seized Kanesh under Pithana, the father of Anitta, and Anitta went on taking neighbouring centres to secure the same routes. North of these towns rose Hattusa, capital of the Hatti, set high on a fortified plateau that even Sargon of Akkad had failed to force. Its king Piyusti stood between Anitta and the whole interior.',
      what: 'The Anitta text, the oldest composition in the Hittite language, tells the assault in the first person. Hattusa had plotted against Anitta and then suffered famine, and the king credited his goddess for handing the city over. He entered it by force during the night, razed what stood and sowed weeds where the streets had run. He then laid a curse on the site, calling down the Stormgod of Heaven on any king who resettled it. Zalpuwa had already fallen, its king Huzziya carried off alive to Nesa, and Purushanda surrendered when the army approached.',
      consequence: 'Hattusa, the greatest of the Hattic cities, ended in fire, and its people passed under the rule of speakers of the language later called Hittite. A burned Middle Bronze city does lie under the later remains at the site. Not long afterwards a ruler of Kussara who named himself Hattusili, one from Hattusa, rebuilt the place as his capital and founded the state that later rivalled Egypt and Babylon. The curse that was laid on the ground in the eighteenth century BCE was never kept.',
    },
    university:
    {
      cause: 'Anitta rules a century from which almost nothing else survives in its own words, so his chronology is assembled from synchronisms. His father Pithana is tied to Samsu-Iluna of Babylon, and the Assyrian merchant archive at Kanesh supplies the fixed points behind that link. Middle chronology assigns the reign to 1740 to 1725 BCE, low middle chronology to about 1730 to 1715 BCE, and the Babylonian synchronism pulls the whole reign downward toward 1700 BCE, the round figure traditionally given for the sack of the city. Kussara itself has never been identified on the ground, so the campaigns are read from the towns they reached rather than from the territory that produced them.',
      what: 'The text, catalogued as CTH 1 and cut on the cushion-shaped tablet KBo 3.22, is a proclamation rather than an annal, and it opens by styling Anitta, son of Pithana, king of Kussara. It recounts his father taking Nesa in a night assault and sparing its inhabitants, treating them as mothers and fathers. Anitta then recovered a stolen cult statue from Zalpuwa, deported its king Huzziya to Nesa, and turned north against Hattusa, whose people had, in his own words, contrived against him. Famine ended the resistance. He took the town by force in the night, destroyed it, sowed the ground with weeds, and bound future kings by an oath of divine punishment if they repopulated it.',
      consequence: 'Two results outlast the campaign. First, the composition is the oldest attested text in an Indo-European language, and it reached later readers as palace history from Hattusa, possibly compiled by Hattusili I. Second, the emptied site became the deliberate origin myth of the Hittite kingdom, since a later king of Kussara resettled it, took the name Hattusili and built his dynasty there, while the Hattic population dissolved into the culture of its conquerors. Anitta himself survives only through this text, a dagger inscription from Kültepe, and tablets naming his father; the destruction he boasted of became the ground on which the greatest capital of Hatti was raised.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Anitta_%28king%29', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/hatti/', publisher: 'World History Encyclopedia' },
  ],
  story: {
    cause: "Pithana and boy Anitta already held Kussara’s market settlements in middle Anatolia. Northward the Hattic chief town looked like the big reward.",
    what: "Anitta rushed Hattusa after dark and grabbed it. He set flames and scattered weeds where houses stood.",
    consequence: "Top Hattic town sat wrecked beneath a spoken doom. A following Kussara monarch took its label. He planted the Hittite throne there.",
  },
};

export const anittaHattusaPlace: EraLine = {
  id: 'anitta_hattusa_place',
  name: 'Hattusa',
  from: '-1700',
  to: '-1700',
  domain: 'land',
  mover: 'Kussara',
  summary: 'Boğazkale in Çorum province, the mound that carried Hattusa, high on a fortified plateau in central Anatolia. Anitta, king of Kussara, came against Hattusa, took the city in a night assault, burned it and sowed weeds over the ground where it had stood.',
  waypoints: [{ name: 'Hattusa', lat: 40.0215368, lng: 34.6092255 }],
  sources: anittaHattusa.sources,
};

export const hattusiliHattusa: EraEvent = {
  id: 'hattusili_hattusa_1650',
  date: '-1650',
  precision: 'year',
  title: 'Hattusili I makes Hattusa the Hittite capital',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Hittites'],
  figures: ['hattusili_i'],
  note: "The reign is dated about 1650–1620 BCE, with a low middle chronology of about 1640–1610. He is called the son of Labarnas I, moving from Kussara to Hattusa, and also a king who left Nesa (Kaneš, near Kültepe) for Hattusa near Boğazkale, perhaps Labarna II or Labarna I himself. Bryce treats the annals as a thirteenth-century copy. His grandson Mursili I was the designated heir.",
  mapNote: 'Hattusa is the capital he adopted when he left the name Labarnas and called himself Hattusili. The city he departed is not the same in the two accounts, so the mark sits on Hattusa alone.',
  levels: {
    primary: {
      cause: "An early Hittite king, still called Labarnas, needed a capital that matched the kingdom he was building in Anatolia.",
      what: "In a reign dated about 1650 to 1620 BCE he moved the seat to Hattusa and took the name Hattusili to mark that change.",
      consequence: "Hattusa remained the Hittite capital under the name he had assumed, and his grandson Mursili was chosen to follow him.",
    },
    secondary: {
      cause: "He opened the reign under the older royal title Labarna, then changed it once the court had shifted. His wife was Kadduši. A nephew was passed over so that the heir would be the grandson Mursili.",
      what: "Bilingual annals, Hittite and Akkadian, cover five years and include a claim that the realm now touched the sea. Trevor Bryce reads that tablet, found in 1957, as a copy made in the thirteenth century, after this king was dead. The text is still the earliest contemporary-based narrative for a Hittite ruler.",
      consequence: "Syrian wars followed the move, including pressure on cities tied to Yamhad, but the act that fixed his name was the transfer itself. Later Old Kingdom kings inherited both the city and the story that a Labarna had become Hattusili there.",
    },
    university: {
      cause: "Genealogy and starting point refuse to settle. If he was Labarnas I’s son, the court he abandoned was Kussara, the older royal home, and the new name followed the transfer to Hattusa. If instead he had already ruled from Nesa — Kaneš, near Kültepe — the shift to Hattusa, near Boğazkale, is a second founding, and he may be Labarna II or even the same figure as Labarna I. Lack of evidence for the brothers of Tawananna keeps the family tree open.",
      what: "Chronology carries a similar split. Middle Chronology holds about 1650 to 1620; a low middle count slides the pair to about 1640 to 1610. The annals’ claim to have carried Hittite power to the sea is a royal boast copied, on Bryce’s view, long after the events, so geography in that text needs the caution due to a thirteenth-century manuscript. A destruction at Alalakh has been placed in his second year, a Syrian consequence rather than the capital’s story.",
      consequence: "Whatever the road he travelled, the political result is the one both traditions share: Hattusa became the named centre of the Old Kingdom, and the throne name advertised the city. Designating Mursili, also spelled Mursilis, instead of a nephew, shows a court already managing succession by public choice. No single itinerary should be drawn, because Kussara and Nesa are not the same departure.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Hattusili_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Hattusilis-I",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A tired chief wanted a safer home on a rocky hill.",
    what: "He moved his people there and chose a fresh title.",
    consequence: "That hill town stayed their home. A boy in the family ruled next.",
  },
};

export const hattusiliI: EraFigure = {
  id: 'hattusili_i',
  name: 'Hattusili I',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'One account dates the reign to about 1650–1620 BCE on the middle chronology and also prints about 1640–1610 BCE on the low middle chronology. The other prints about 1650 to about 1620 BCE and does not offer the lower pair. He is called the son of Labarnas I in the shorter account, while the longer one says he used the Labarna title and will not decide whether he is Labarna II or the same man as Labarna I. The city he left is Kussara in the shorter account and Nesa, also Kanesh near Kültepe, in the longer one, which also places Hattusa near Boğazkale. Those starting cities are not the same, so no road is drawn. The shorter account has him invade northern Syria and attack Yamhad, disown three sons, and address the pankus. The longer account has him subdue Alalakh and other Syrian cities allied to Yamhad in his second year. Both name his grandson Mursili I, also spelled Mursilis, as the successor he designated.',
  bio: {
    primary: 'Hattusili I was an early Hittite king. First called Labarnas, he made Hattusa his capital in a reign of about 1650 to 1620 BCE, and named his grandson Mursili I to succeed him.',
    secondary: 'Hattusili I ruled the Hittites in the Old Kingdom and had first borne the royal style Labarnas. He transferred the capital to Hattusa and took the name Hattusili to mark that move, in a reign both accounts place at about 1650 to 1620 BCE. He designated his grandson Mursili I as the king who would follow him. The city he is said to have left, and the exact kinship with Labarnas I, are not told the same way and stay out of this life.',
    university: 'Hattusili I is the Old Kingdom ruler who converted an ancestral royal style into a city-name. He began as Labarnas, transferred the capital to Hattusa, and assumed the throne name that announced the new seat, within the years about 1650 to 1620 BCE that both accounts print. He named his grandson Mursili I as successor. One page calls him the son of Labarnas I and has him depart from Kussara. The other leaves the kinship open and has him depart from Nesa. Those disagreements are not resolved here. The life is the king who fixed the capital at Hattusa and chose Mursili I to follow him.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Hattusili_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Hattusilis-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const hattusiliHattusaPlace: EraLine = {
  id: 'hattusili_hattusa_place',
  name: 'Hattusa',
  from: '-1650',
  to: '-1650',
  domain: 'land',
  mover: 'Hittites',
  summary: 'Hattusili I, first called Labarnas, made Hattusa his capital in a reign of about 1650 to 1620 BCE and named his grandson Mursili I to succeed him.',
  waypoints: [{ name: 'Hattusa', lat: 40.0215368, lng: 34.6092255 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Hattusili_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Hattusilis-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const akhenatenAmarna: EraEvent = {
  id: 'akhenaten_amarna',
  date: '-1353',
  precision: 'year',
  title: 'Akhenaten founds Akhetaten and leaves Thebes',
  kind: 'succession',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['akhenaten'],
  note: "Wikipedia and World History Encyclopedia both give a reign of 1353–1336 BC. Wikipedia also lists 1351–1334 BC. World History Encyclopedia places the turn from Amun to Aten in the fifth year and the move from Thebes to Akhetaten, later Amarna or Tell el-Amarna. Wikipedia describes the same foundation and the later dismantling of the monuments. No shared calendar day is given for the hour the court departed, so 1353 BC marks the reign, not a foundation ceremony.",
  mapNote: 'Thebes is the older capital he left. Amarna, also called Tell el-Amarna, is the city he founded as Akhetaten and made the new seat.',
  levels: {
    primary: {
      cause: "During his fifth year Amenhotep IV forsook Amun, embraced the Aten, and ruled thereafter under the name Akhenaten.",
      what: "He planted a new city, Akhetaten, later Amarna, and shifted the royal capital out of Thebes.",
      consequence: "For the rest of a reign dated 1353 to 1336 BC the court lived at that city, with the Aten at the centre of worship.",
    },
    secondary: {
      cause: "Work on Theban Aten shrines stalled between years five and eight, while a crew from the Valley of the Kings was resettled in the new town’s workers’ village. Quarrying and hauling shifted east into the desert bay.",
      what: "Heliopolis and Memphis still gained Aten temples, so the reform was not confined to one desert bay. The king’s earlier style had been Amenhotep IV, son of Amenhotep III and Tiye.",
      consequence: "Amarna letters show foreign vassals still writing to the pharaoh at the new seat. After his death the monuments were hidden or smashed and the old cults crept back. The experiment did not outlive its founder by long.",
    },
    university: {
      cause: "Joshua J. Mark dates the reign 1353 to 1336 BCE and translates the chosen name as successful for, or of great use to, the Aten. Before the change he was Amenhotep IV. In the fifth year devotion swung from Amun to Aten, and for about twelve years he was infamous as a heretic who set aside traditional rites. Whether that exclusive cult, with the king the only mediator, was the first monotheistic state religion, or monotheism itself, is a modern argument, not a slogan the ancient court is known to have used. An alternate span of 1351 to 1334 BC is also printed and is not followed here.",
      what: "The capital left the traditional palace city of Thebes for Akhetaten, later called Amarna and Tell el-Amarna. Years five through eight saw Theban Aten projects abandoned even while Heliopolis and Memphis continued to receive temples. A likely accession falls in the first days of the month Peret, and a likely end in year 17, during the month Akhet, corresponding to about 22 August to 20 September 1336 BC. The successor is uncertain: Neferneferuaten is the favourite, with Smenkhkare or Tutankhamun also proposed.",
      consequence: "Atenism was socially narrow, a royal religion rather than a popular conversion, which helps explain the speed of reversal. Tutankhamun restored familiar worship and renamed himself from Tutankhaten. Statues were destroyed, the name dropped from later king-lists, and blocks from the new city were reused in hiding. The archaeological gift of the move is the archive of cuneiform letters from vassals such as Rib-Hadda of Byblos. The historical gift is a sharply bounded experiment in divine kingship, seventeen years long, begun at Thebes and finished at Amarna.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Akhenaten",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.worldhistory.org/Akhenaten/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "A sun-loving ruler grew tired of the ancient holy place.",
    what: "He built a fresh home far off. The court left the ancient place.",
    consequence: "He stayed there under a changed title until his days ended.",
  },
};

export const akhenaten: EraFigure = {
  id: 'akhenaten',
  name: 'Akhenaten',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Both accounts print a reign of 1353 to 1336 BCE. The longer one also prints 1351 to 1334 BCE as an alternate scheme, so that pair is not used. The longer account says he changed his name to Akhenaten in the fifth year. The shorter one says the reign as Amenhotep IV lasted five years and that in the fifth year he underwent a religious transformation toward the Aten, and it separately says he changed his name to Akhenaten when he moved his seat. Neither page prints one shared calendar year for the day the capital moved, so 1353 to 1336 BCE is the reign, not a foundation date. The shorter account alone calls the new cult the first monotheistic state religion and names a lesser wife Kiya as the mother of Tutankhamun. Thebes is named by both as the capital he left, but it is not given a second point: the settlement returned for that name is New Thebes, a different town, and the ancient necropolis is not a town row.',
  story: 'Amenhotep IV moved the royal seat. Devotion turned from Amun toward the Aten.',
  bio: {
    primary: 'Akhenaten was king of Egypt from 1353 to 1336 BCE. He left Thebes, founded Akhetaten, later called Amarna, and ruled from that new capital under his changed name.',
    secondary: 'Akhenaten, earlier Amenhotep IV, ruled Egypt in the eighteenth dynasty during the reign dated 1353 to 1336 BCE. He moved the royal capital from Thebes to Akhetaten, the city he founded, which came to be known as Amarna and also as Tell el-Amarna. He changed his name to Akhenaten as his devotion turned from Amun toward the Aten. The life they share is that king, the new capital, and the name he took.',
    university: 'Akhenaten is the eighteenth-dynasty king whose reign both accounts date 1353 to 1336 BCE. As Amenhotep IV he inherited a Theban kingship tied to Amun, then founded Akhetaten and moved the capital there from Thebes. The city is the place later called Amarna, or Tell el-Amarna, and the king’s new name advertised the Aten. An early religious crisis is described on one page and an early renaming on the other, so no single numeral is given for the foundation. The life is his reign, the capital he created, and the name Akhenaten.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Akhenaten',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Akhenaten/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const akhenatenAmarnaPlace: EraLine = {
  id: 'akhenaten_amarna_place',
  name: 'Thebes to Amarna',
  from: '-1353',
  to: '-1353',
  domain: 'land',
  routeKind: 'march',
  mover: 'Egypt',
  summary: 'Akhenaten left Thebes and founded Akhetaten, later called Amarna, as the royal capital in the reign dated 1353 to 1336 BCE.',
  waypoints: [
    { name: 'Thebes', lat: 25.702096, lng: 32.647186 },
    { name: 'Amarna', lat: 27.6597030, lng: 30.9039095 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Akhenaten',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Akhenaten/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const tukultiBabylon: EraEvent = {
  id: 'tukulti_babylon_1225',
  date: '-1225',
  precision: 'year',
  title: 'Tukulti-Ninurta I takes Babylon',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: ['tukulti_ninurta_i', 'kashtiliash_iv'],
  note: "Regnal dates are given as 1244–1208 BC, as 1243–1207 BC on the high list, and as 1233–1197 BC on the low list. The sack of Babylon is placed about 1225 BC in the first of those frames. The footstool boast, the defeat of Kashtiliash IV, and the removal of Marduk’s statue are the shared core. Nihriya, the title King of Kings, Esagila, the Dur-Katlimmu letter, Dilmun, and Meluhha belong to the Assyrian narrative. Assassination in 1208 BC closes the 1244–1208 frame. The march is told as a descent on Babylon, not as a chain of named towns.",
  mapNote: 'Babylon is the city Tukulti-Ninurta I took after he defeated Kashtiliash IV, the Kassite king. The year of the fall is not printed alike, so the mark sits on the city rather than on a dated road.',
  levels: {
    primary: {
      cause: "Tukulti-Ninurta I, king of Assyria, went to war with Kashtiliash IV, the Kassite ruler who held Babylon.",
      what: "He defeated that king, sacked the city, and carried the statue of the god Marduk away to Ashur.",
      consequence: "Babylon passed under the Assyrian victor, who boasted that he had set his foot on the captive’s neck as on a footstool.",
    },
    secondary: {
      cause: "Tukulti-Ninurta I inherited a wide and largely secure realm from Shalmaneser I, who had finished the conquest of old Mitanni begun by Adad-nirari I. His dates are given as 1244 to 1208 BC, or on a high list as 1243 to 1207 BC. Early on he beat the Hittites at Nihriya. Babylon under the Kassite Kashtiliash IV remained the rival inside Mesopotamia.",
      what: "About 1225 BC he marched down and sacked Babylon. Temples were plundered. His inscription says he faced Kashtiliash in person and trod the royal neck with his feet like a footstool, then sent the captive, his wife, and a company of women into exile. Walls were demolished, many people killed, and the statue of Marduk was taken from the Esagila temple.",
      consequence: "He set himself up as king in the captured city and assumed the ancient title King of Sumer and Akkad, first used by Ur-Nammu. The point of the blow was Assyrian supremacy over Mesopotamia. A letter from Dur-Katlimmu has his vizier told that the general Shulman-mushabshu was escorting the prisoner. The reign ended in assassination in 1208 BC.",
    },
    university: {
      cause: "Middle Assyrian titulary reaches a new pitch with this ruler, the first known to style himself King of Kings, and also king of the four corners and of all peoples. He was Shalmaneser I’s son and heir to a Mitannian territorial settlement completed by his father on foundations laid by Adad-nirari I. Chronographers split his thirty-seven years across a high count, 1243 to 1207 BC, a neighbouring count, 1244 to 1208 BC, and a low count, 1233 to 1197 BC. The southern war sits inside those brackets. A separate northern success against the Hittite empire, at Nihriya, shows that the reign was not only a riverine raid. Before the counter-offensive he petitioned Shamash.",
      what: "The campaign story, including an epic he composed about wars with Babylon and Elam, claims that the Kassite monarch was seized by the victor’s own hand. The formula, repeated when later writers retell the sack, is that the lordly neck served as a footstool. An administrative letter from Dur-Katlimmu to the grand vizier Ashur-iddin announces a general bringing the prisoner, his wife, and a large female retinue into exile, which spreads the capture across a staff and not only a duel. Civic destruction is described without euphemism: fortifications thrown down, inhabitants massacred, Esagila robbed of Marduk’s cult image, the image removed to Ashur. One chronological line pins the march and the temple plunder about 1225 BC.",
      consequence: "Possession of the southern capital supported a claim to full Mesopotamian supremacy and coincided with defeat of Elamites who had coveted the same prize. Further operations are said to have entered the Arabian peninsula and overcome the pre-Arab polities Dilmun and Meluhha. Assassination in 1208 BC shows that the footstool formula did not make the palace safe. What remains to separate is the printed year of the sack, about 1225 BC inside the 1244 to 1208 frame, from regnal spans that shift by a year or by a decade on the high and low lists. The seizure of the city and the removal of Marduk are the common core.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Tukulti-Ninurta_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.worldhistory.org/Tukulti-Ninurta_I/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "A northern chief picked a fight with a southern master.",
    what: "He beat that master and seized the famous houses.",
    consequence: "The southern master lost the place he had guarded.",
  },
};

const tukultiBabylonPlace: EraLine = {
  id: 'tukulti_babylon_place',
  name: 'Babylon',
  from: '-1225',
  to: '-1225',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Tukulti-Ninurta I of Assyria defeated Kashtiliash IV and took Babylon, the Kassite city.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Tukulti-Ninurta_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Tukulti-Ninurta_I/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const tukultiNinurtaI: EraFigure = {
  id: 'tukulti_ninurta_i',
  name: 'Tukulti-Ninurta I',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'The sack is dated about 1225 BCE on one page only, inside a reign that page gives as 1244 to 1208 BCE. The other page gives the reign as 1243 to 1207 BCE in its high chronology and does not print 1225. A further account gives about 1243 to about 1207 BCE and says he asserted supremacy over Kashtiliashu IV and, for a time, over Babylonia, without naming a capture of the city, so that page is not used for the taking of Babylon. The longer Assyrian page alone says he set himself up as king of Babylon and took the title King of Sumer and Akkad, and that he captured Kashtiliash single-handed. The other page alone says he plundered the sacred temple and identifies him with Nimrod. No ordered pair of towns is shared for the road to the city, so the mark is Babylon alone.',
  bio: {
    primary: 'Tukulti-Ninurta I was king of Assyria. He defeated Kashtiliash IV, the Kassite king, and took the city of Babylon.',
    secondary: 'Tukulti-Ninurta I ruled Assyria and made war on Kashtiliash IV, the Kassite king of Babylon. He defeated that king and took the city, called a capture in one account and a sack in the other. The pages do not print one shared year for the fall, so none is fixed in this life. What they share is the Assyrian king who beat Kashtiliash and took Babylon, and the Kassite capital that changed hands.',
    university: 'Tukulti-Ninurta I is the Middle Assyrian king who carried a border war into Babylon itself and defeated the Kassite ruler Kashtiliash IV. One narrative has him capture the rival city and assume southern royal titles. The other calls the blow a sack and records the plundering of the temple. The two pages do not print the same numerals for his reign or for the fall, so no chronology is collapsed into one date. What the life keeps is his kingship, the defeat of Kashtiliash IV, and the taking of Babylon.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Tukulti-Ninurta_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Tukulti-Ninurta_I/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const kashtiliashIv: EraFigure = {
  id: 'kashtiliash_iv',
  name: 'Kashtiliash IV',
  role: 'King of Babylon',
  country: 'Babylon',
  allegiance: 'Babylon',
  note: 'Kashtiliash IV is the Kassite king of Babylon whom Tukulti-Ninurta I defeated when Babylon was taken. One page tells the war from an epic in which a preemptive attack provoked Assyria. The other says he took and fortified the border and that the Assyrian king then marched down and plundered the temples. No shared year is printed for his reign.',
  bio: {
    primary: 'Kashtiliash IV was the Kassite king of Babylon. Tukulti-Ninurta I of Assyria defeated him and took the city.',
    secondary: 'Kashtiliash IV ruled Babylon for the Kassite dynasty when Tukulti-Ninurta I of Assyria made war on him. He had pressed the border between Babylon and Assyria, and the Assyrian king then defeated him and took the city. One account calls the blow a capture of the rival city. The other calls it a sack and says the temple was plundered. The life they share is the Kassite king who lost Babylon to Tukulti-Ninurta.',
    university: 'Kashtiliash IV is the Kassite ruler of Babylon whose clash with Tukulti-Ninurta I ended in the loss of the city. An Assyrian epic, reported on one page, casts his earlier stroke against Assyrian territory as the provocation. The other page says he seized and fortified the borderlands and misjudged the king who then marched down on Babylon. Neither the epic’s treaty-breach nor the judgement on his character is in both, so both stay out of the shared claim. The life is his Kassite kingship at Babylon and his defeat when Tukulti-Ninurta took the city.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Kashtiliash_IV',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Tukulti-Ninurta_I/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const rimSinIsin: EraEvent = {
  id: 'rim_sin_isin',
  date: '-1792',
  precision: 'year',
  title: 'Rim-Sin of Larsa takes Isin',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Larsa', 'Isin'],
  figures: ['rim_sin'],
  note: "Rim-Sin’s capture of Isin is placed about 1792 BCE after an invasion of its territory about 1797, with later year-names reckoned from the sack. Another notice dates the union of southern Babylonia, including Nippur, to 1794, and the conquest of Isin to that same year. His reign is given as about 1823–1763 or 1822–1763. He followed Warad-Sin; Kudur-Mabuk is named as his father, and he is also called Warad-Sin’s son.",
  mapNote: "Larsa is the capital Rim-Sin ruled. Isin, the mound in Al-Qadisiyah, is the city he took when he joined the south under Larsa.",
  levels: {
    primary: {
      cause: "Rim-Sin, king of Larsa through a long reign that ended in 1763 BCE, made war on the neighbouring city of Isin.",
      what: "He entered Isin’s lands, took the capital, and joined the conquered city to the kingdom of Larsa.",
      consequence: "Large parts of the south, Nippur among them, now sat under one crown, and Isin no longer buffered Babylon from Larsa.",
    },
    secondary: {
      cause: "He followed Warad-Sin, with Kudur-Mabuk named as father, and at once pressed Uruk, Isin, and Babylon. Around 1808 the growth of his realm so alarmed those neighbours that their rulers marched against him together. He beat that coalition.",
      what: "The advance then took the mouths of the Tigris and Euphrates, a string of lesser towns, and Der. Uruk was sacked about 1801, its people spared. Invasion of Isinite territory about 1797 ended with the capital in his hands about 1792, a seizure so decisive that later year-names counted from it.",
      consequence: "Scribal schools and older Sumerian learning received patronage through the rest of a reign dated 1822 to 1763, or from about 1823. Hammurabi of Babylon would in time become the chief rival of the king who now held the entire south.",
    },
    university: {
      cause: "Parentage is slightly unstable in the tradition: brother and successor of Warad-Sin in one telling, that king’s son in another, with Kudur-Mabuk, an Elamite-named father, standing behind the family. Elamite names also appear for the grandfather and for a daughter. The dynasty’s eastern connections are therefore onomastic, not merely geographic. Those name-forms do not decide the campaign, but they do locate the house in an Elamite milieu.",
      what: "Dating the fall of Isin is the sharper historical problem. A sequence that starts the invasion about 1797 and the capture about 1792 uses the sack as the era-point of every subsequent year-name. A compressing notice puts the reunion of southern Babylonia, Nippur included, in 1794 and the conquest in that same year. Two years is enough to mis-file archives if the era-count is treated as a modern calendar.",
      consequence: "Strategically, the lost city had been a buffer between Babylon and Larsa. Once it was gone, Rim-Sin ruled the south and became Hammurabi’s principal opponent. The cultural policy of the long reign, encouragement of the old scribal schools, shows a conqueror investing in ideology as well as in garrisons. Babylon’s later victory over Larsa does not change the fact that Isin’s independence ended here.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Rim-Sin_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Rim-Sin",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Rim-Sin wore Larsa’s crown between 1822 and 1763. In those years he attacked neighbour Isin.",
    what: "His troops entered Isin’s lands. They grabbed the chief town. Larsa folded that prize in.",
    consequence: "Babylon’s Hammurabi beat Rim-Sin afterwards. He took Larsa’s seat, the realm holding Isin.",
  },
};

const rimSinIsinPlace: EraLine = {
  id: 'rim_sin_isin_place',
  name: "Rim-Sin’s march on Isin",
  from: "-1792",
  to: "-1792",
  domain: "land",
  mover: "Larsa",
  summary: "In 1792 BC Rim-Sin of Larsa invaded Isin and seized its capital.",
  waypoints: [
    {
      name: "Larsa",
      lat: 31.282649,
      lng: 45.854628,
    },
    {
      name: "Isin",
      lat: 31.886106,
      lng: 45.269113,
    },
  ],
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Rim-Sin_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Rim-Sin",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  routeKind: "march",
};

export const setiKadesh: EraEvent = {
  id: 'seti_kadesh',
  date: '-1290',
  precision: 'year',
  title: 'Seti I’s northern war reaches Kadesh',
  kind: 'battle',
  fronts: ['africa', 'anatolia_and_levant'],
  countries: ['Egypt', 'Hittites'],
  figures: ['seti_i'],
  note: "The reign is given as about 1290 to 1279 BC, with 1294 also offered as a start and the length as eleven years, or nine, or fifteen. The Nineteenth Dynasty is placed about 1292 to 1191 BC. The northward march to restore prestige is explicit. Kadesh is the subject of William J. Murnane’s reading of the Karnak battle reliefs and of Anthony Spalinger’s study of the northern wars. No day of battle, and no named Hittite opponent, is fixed in these passages. Ramesses I, his father, reigned only two years.",
  mapNote: "Kadesh, also called Qadesh, in the Homs countryside of Syria, is the Orontes town named for Seti’s war with the Hittites. One account has him take the city. The other may fix a frontier there. Only the town is marked.",
  levels: {
    primary: {
      cause: "Egyptian standing in the north had slipped during the troubled close of the Eighteenth Dynasty, and a new royal house had to win it back.",
      what: "Seti I, whose reign is counted from about 1290 to 1279 BC, led the army north in his early years.",
      consequence: "He, more than his short-lived father, made the new line powerful, and the northern march was remembered on the road toward Kadesh.",
    },
    secondary: {
      cause: "Ramesses I, first king of the Nineteenth Dynasty, occupied the throne for only about two years. His son Seti, prenomen Menmaatre, is given the years about 1290 to 1279 BC, though scribes also allow a start in 1294 and a length of eleven years, or nine, or fifteen. Abroad, prestige had frayed in the late Eighteenth Dynasty.",
      what: "Early in the reign Seti marched north to repair that loss. The campaign survives above all as battle reliefs at Karnak. William J. Murnane read those scenes as the road to Kadesh. Anthony Spalinger treated the same seasons as Seti’s northern wars. Queen Tuya was his consort, and the heir who followed was Ramesses II.",
      consequence: "Ramesside greatness is reckoned to begin with this restorer, not with the brief reign of Ramses I. Karnak kept the memory of the northward march. The reliefs are a war narrative pointed toward Kadesh, and Ramesses II inherited both the crown and the Syrian problem those carvings leave open.",
    },
    university: {
      cause: "Dynastic time for this pharaoh sits in a short band inside the Nineteenth Dynasty, itself placed about 1292 to 1191 BC. His own years are printed as c. 1290 to c. 1279 BC. Variant counts allow 1294 as an opening and describe the reign as eleven regnal years, or nine, or fifteen. Ramesses I and Sitre precede him. Tuya is the chief consort. The successor is Ramesses II, with the princess Tia and possibly Henutmire among the children. The political judgement attached to those years is blunt: the father lasted two years, and the son was the true founder of Ramesside power.",
      what: "The foreign act of the early reign was a northward expedition to recover standing partly lost in the troubled late Eighteenth Dynasty. How far the columns went is argued from the Karnak battle reliefs. Murnane’s study, The Road to Kadesh, treats those carvings as a historical narrative of Sety I’s advance. Spalinger’s integrative essay on the northern wars reads the same seasons as a sequence of campaigns. A further paper of his on Egyptian–Hittite relations at the close of the Amarna age, with notes on Hittite military practice in north Syria, sets the reign inside a longer contest. The king’s own monument remains the Karnak sequence.",
      consequence: "Prestige restored in the north, and a dynasty whose later fame rests on this reign rather than on Ramesses I, are the results that stand without a battlefield diary. Kadesh enters as the destination interpreted from temple sculpture, not as a town whose capture, garrison, and treaty line are narrated in the short royal life. Chronology stays slightly elastic at the opening and in the length, while 1279 BC marks the close before the son. Amarna-age strategy belongs beside him because the reliefs and the northern wars are the dossier.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Seti_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Seti-I",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A pharaoh walked his fighters up toward distant hills.",
    what: "They clashed with mountain folk. A riverside settlement marked the farthest point.",
    consequence: "People recalled that settlement. His child wore the crown afterwards.",
  },
};

export const setiI: EraFigure = {
  id: 'seti_i',
  name: 'Seti I',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: "One account spells the Hittite king Muwatalli and the son Ramesses II, and it allows the reign to open in 1294 or 1290. The other spells them Muwatallis and Ramses, dates the reign about 1290 to 1279, calls the father Ramses I, and says the son became the more famous king. The life keeps the shared reign years, the Syrian war, Kadesh, and the son who followed.",
  story: "Between about 1290 and 1279 BC he held Egypt. His northern campaign struck the Hittites.",
  bio: {
    primary: "Seti I was king of Egypt from about 1290 to 1279 BC. He marched north, fought the Hittites, and Kadesh on the Orontes was the town named for that war.",
    secondary: "Seti I ruled Egypt from about 1290 to 1279 BC, after the short reign of his father Ramses I, and he is counted among the kings of the nineteenth dynasty. He led an army north into Syria and fought the Hittite king. Kadesh on the Orontes is the town attached to that effort, whether as a city taken or as a frontier named afterwards. His son Ramses II followed him as king.",
    university: "Seti I’s reign, about 1290 to 1279 BC, is the military rebuilding of Egyptian power in the nineteenth dynasty, after Ramses I. He took the field in Syria against the Hittites, and both accounts fasten that war to Kadesh on the Orontes: one as the capture of the Syrian town, the other as a battle with the Hittite king and a peace that may have drawn the frontier there. He did not end the Hittite kingdom. The life that remains is the king who put Egypt back on that Orontes town, and the father of Ramses II.",
  },
  sources: setiKadesh.sources,
};

const setiKadeshPlace: EraLine = {
  id: 'seti_kadesh_place',
  name: 'Kadesh',
  from: '-1290',
  to: '-1290',
  domain: 'land',
  mover: 'Egypt',
  summary: 'Seti I fought the Hittites, and Kadesh on the Orontes is the town named for that northern war.',
  waypoints: [{ name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 }],
  sources: setiKadesh.sources,
};

export const senusretSemna: EraEvent = {
  id: 'senusret_semna',
  date: '-1878',
  precision: 'year',
  title: 'Senusret III sets his Nubian boundary at Semna',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['senusret_iii'],
  note: "Senusret III, also Senwosret and Sesostris, reigned about 1878–1839 BCE as fifth king of the Twelfth Dynasty. His Semna stela says he set the boundary farther south than his fathers. Forts at the Second Cataract faced Kerma, with further stelae at Semna and Uronarti. Four campaigns are linked to gold mines. A Year 19 advance failed when the Nile was unusually low. Lepsius copied the stela in 1845.",
  mapNote: "Semna West, in Sudan’s Northern State, is the hamlet at the fort where Senusret III set his southern boundary.",
  levels: {
    primary: {
      cause: "Senusret III, fifth king of Egypt’s Twelfth Dynasty, turned his armies away from the north and towards Nubia.",
      what: "Between about 1878 and 1839 BCE he campaigned up the Nile and set a victory stela at Semna, pushing the boundary farther south than his fathers had done.",
      consequence: "Forts along the southern river marked an Egyptian frontier, and Nubia was told that the new line must stand.",
    },
    secondary: {
      cause: "Kerma, the Kushite power beyond the cataracts, was the rival his garrisons were built to watch. His throne names include Khakaure, and Greek writers later called him Sesostris, but the frontier work belongs to the Egyptian form Senwosret as well.",
      what: "At the Second Cataract he raised fortresses as a militant screen, and he planted monumental inscriptions at Semna and at Uronarti. The Semna text demands that later officers keep the border he had drawn, and it boasts that his arm carried out what his heart planned.",
      consequence: "A Year 8 clause still let Nubians come to the post at Mirgissa to trade, so the line was a control, not a sealed wall. In Year 19 a last push stalled because the river ran lower than usual, and the force pulled back rather than be caught in hostile country.",
    },
    university: {
      cause: "Middle Kingdom policy in the south was ideological as well as military. The king’s voice on stone — I have made my boundary further south than my fathers; I have added to what was bequeathed to me — casts expansion as a bequest carried through by personal action. That rhetoric, addressed to future authorities, tried to freeze a frontier in the duties of later governors.",
      what: "Archaeology and copying history part company with the regnal diary. Karl Lepsius recorded the Semna monument in 1845. Centuries afterwards, Eighteenth Dynasty builders lifted the stones into shrines serving a mortuary cult, so the same blocks later advertised piety as well as conquest. Gold extracted after the Nubian wars is cited as a reason Egyptian prestige in foreign commerce rose.",
      consequence: "The reign’s close, about 1839, left Amenemhat III to inherit both the forts and the claim. Whether four separate campaigns are the right tally, or whether the Year 19 retreat shows the limit of a low inundation, does not erase the political fact: a published southern border now stood at Semna, policed from the cataract forts and taught to the next generation of officials.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Senusret_III",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.worldhistory.org/Senusret_III/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Senusret III, number five in dynasty twelve, ruled near 1878 until 1839. His soldiers marched down into Nubia.",
    what: "Four pushes hit that region. He built strongholds beside the track. A Semna triumph stone shoved his border past earlier dads.",
    consequence: "Nubia showed an Egyptian border posted at Semna. People worshipped him during his lifetime.",
  },
};

export const senusretIii: EraFigure = {
  id: 'senusret_iii',
  name: 'Senusret III',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: "One account dates the Nubian campaigns to regnal years 8, 10, 16 and 19, and it quotes a charge that later kings must keep the Semna border. The other says the four campaigns opened gold mines, and that Nubians venerated him as a god. Those extras stay here. The life keeps the shared reign, the four campaigns, the Semna boundary, and the cult in his lifetime.",
  story: "Writers also say Senwosret. About 1878 to 1839 BC he pressed Nubia four times. Semna became the marker.",
  bio: {
    primary: "Senusret III, also Senwosret or Sesostris, was the fifth king of Egypt’s twelfth dynasty, about 1878 to 1839 BC. He campaigned four times in Nubia and set his boundary at Semna.",
    secondary: "Senusret III, called Senwosret and Sesostris as well, was fifth king of the twelfth dynasty and reigned about 1878 to 1839 BC. His public work was in Nubia: four campaigns, forts to hold the ground, and a stela at Semna declaring that he had carried the southern boundary further than his fathers. Egypt granted him a cult while he was still alive, an honour usually kept for the dead.",
    university: "Senusret III is the twelfth-dynasty king, fifth of that house, whom both accounts also name Senwosret and Sesostris, and whom both date to about 1878 to 1839 BC. The biography they share is a frontier, not a temple inventory: four Nubian campaigns, forts along the southern approach, and the Semna stela in which the boundary moves south of his fathers’. A cult begun while he still lived completed the honour paid to that reign.",
  },
  sources: senusretSemna.sources,
};

const senusretSemnaPlace: EraLine = {
  id: 'senusret_semna_place',
  name: 'Semna',
  from: '-1878',
  to: '-1878',
  domain: 'land',
  routeKind: 'site',
  mover: 'Egypt',
  summary: 'Senusret III set his Nubian boundary at Semna, the fort beside the Second Cataract.',
  waypoints: [{ name: 'Semna', lat: 21.4833330, lng: 30.9500000 }],
  sources: senusretSemna.sources,
};

export const ashurUballitBabylon: EraEvent = {
  id: 'ashur_uballit_babylon',
  date: '-1365',
  precision: 'year',
  title: 'Ashur-uballit I marches into Babylonia',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: ['ashur_uballit_i'],
  note: "Wikipedia dates Ashur-uballit I about 1364–1328 BC, calls him the first king of Middle Assyria, and says that after Burna-Buriash II died he invaded Babylon and established Kurigalzu II. It also records a fight at Sugagu. World History Encyclopedia says he married his daughter to the Kassite ruler, that the Kassite faction murdered the king and raised a pretender, and that he marched into Babylonia to avenge his son-in-law. The year 1365 BC is a conventional rounding of the reign’s start beside the 1364 BC figure.",
  mapNote: 'Babylon, in Babil Governorate in Iraq, is the city named for the murder and for the march into Babylonia. No second town is given in both accounts, so only Babylon is marked.',
  levels: {
    primary: {
      cause: "Ashur-uballit, king in Assur, married his daughter into the Kassite house that ruled Babylon.",
      what: "Murder followed inside that court, a pretender was raised, and the Assyrian led his soldiers into Babylonia.",
      consequence: "The march dragged Assur into the Kassite succession and showed it could decide who sat over Babylon.",
    },
    secondary: {
      cause: "His father Eriba-Adad had already loosened a half-century of Hurrian sway. Defeat of the Mitannian Shuttarna III then made this reign the opening of Middle Assyrian power, dated about 1364 to 1328 BC.",
      what: "Disorder after Burna-Buriash II died gave the pretext. The Assyrian enthroned Kurigalzu II, having lost a grandson, Kara-hardash, in the uprising. The intervention defended the marriage tie as well as Assyrian advantage.",
      consequence: "The new Babylonian king proved disloyal, invaded, and was halted at Sugagu, south of Assur. A counter-invasion imposed a treaty and took territory in central Mesopotamia. Assur kept the advantage in the peace that followed.",
    },
    university: {
      cause: "Jan van der Crabben’s compressed history has the marriage end in disaster: a Kassite faction killed the king, installed a pretender, and then faced an Assyrian entry that avenged the son-in-law. The fuller royal sequence names the bride Muballitat-Sherua, allows that she married Burna-Buriash II, and treats the victim of the revolt as the grandson Kara-hardash rather than the daughter’s husband. The marriage, the palace bloodshed, and the Assyrian march remain, while the identity of the dead man does not.",
      what: "Middle Assyrian emergence is tied to this reign, successor of Eriba-Adad I and predecessor of Enlil-nirari, with the Mitannian Shuttarna III among the defeated. The Babylonian intervention is remembered as the first of a series. Placing Kurigalzu II on the throne answered the revolt. When that client turned, the battle at Sugagu, not far south of the capital, stopped the Babylonian army before a further invasion recovered central Mesopotamian districts and forced terms.",
      consequence: "The reign’s close is given as about 1328 BC, slightly aside from roundings that prefer 1365 to 1330. Amarna letter EA 16 belongs to his correspondence with Egypt, evidence that Assur now spoke to pharaohs as a kingdom, not a Mitannian dependency. The Babylonia march is the domestic proof of the same rise: marriage opened the door, murder pulled the army through it, and the Kassite throne did not emerge independent of Assur.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Ashur-uballit_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.worldhistory.org/article/106/history-of-assyria/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "A northern ruler had wed into a rich southern family.",
    what: "Someone killed the crowned man. A stranger sat down, so soldiers came.",
    consequence: "His soldiers stepped into the quarrel over who should rule.",
  },
};

export const ashurUballitI: EraFigure = {
  id: 'ashur_uballit_i',
  name: 'Ashur-uballit I',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'Wikipedia dates the reign about 1364 to 1328 BC. The other two accounts print about 1365 to 1330 BC, which is the span used here. Wikipedia alone names the grandson Kara-hardash, the fight at Sugagu, and Kurigalzu II. One account says he marched to avenge a son-in-law. Britannica, instead of the march, says he dominated Babylonia by intermarriage and a later alliance. Those extras stay here.',
  bio: {
    primary: 'Ashur-uballit I was king of Assyria from about 1365 to 1330 BC. Marriage linked him to the Kassite rulers of Babylon, and he marched into Babylonia after a king there was murdered and a pretender enthroned.',
    secondary: 'Ashur-uballit I ruled Assyria in the years given as about 1365 to 1330 BC, the reign in which that kingdom is said to have entered its Middle Assyrian age. He was connected by marriage to the Kassite dynasty at Babylon. When a king in the city was killed and a pretender took the throne, he marched into Babylonia. The life they share is that king, that marriage, and that march.',
    university: 'Historians place Ashur-uballit I at the opening of Assyria’s stronger age, the Middle Assyrian kingdom, on a throne dated about 1365 to 1330 BC. What can be said without preferring one chronicle is deliberately narrow. A marriage alliance fastened him to the Kassite court at Babylon. When that court killed its king and seated a rival, he answered by leading an army into Babylonia. Those three points, the dated reign, the alliance, and the southern campaign, are the whole of this life.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Ashur-uballit_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/article/106/history-of-assyria/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Ashur-uballit-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const ashurUballitBabylonPlace: EraLine = {
  id: 'ashur_uballit_babylon_place',
  name: 'Babylon',
  from: '-1365',
  to: '-1365',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Ashur-uballit I marched into Babylonia after a king in Babylon was murdered and a pretender took the throne.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Ashur-uballit_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/article/106/history-of-assyria/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Ashur-uballit-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const uluburun1320: EraEvent = {
  id: 'uluburun_1320',
  date: '-1320',
  precision: 'year',
  title: 'A trading ship sinks off Kaş',
  kind: 'diplomacy',
  fronts: ['mediterranean', 'anatolia_and_levant'],
  countries: ['Anatolia'],
  figures: [],
  note: "Manning’s Bayesian rounding gives 1320 BC, plus or minus fifteen years. Kuniholm’s revised dendrochronology suggests about 1327 BC, after he warned that the timber sample was too poor for a strong date. A historical bracket places the sinking between 1330 and 1300 BC off Lycia and calls the ship probably Phoenician or Canaanite. The Nefertiti scarab supplies a terminus. Depths and the distance from Kaş belong to the site description. No captain is named.",
  mapNote: 'Kaş, on the Turkish coast, is the town named for the wreck, which lay in the Mediterranean just off that shore. One account spells the town Kas. The mark is the town.',
  levels: {
    primary: {
      cause: "Merchants of the Late Bronze Age were sending ships across the eastern seas with mixed cargoes from many lands.",
      what: "One of those ships sank off Kaş, on the coast of Turkey, late in the fourteenth century BC.",
      consequence: "The hull settled on the seabed below a cape, and the lost voyage stayed on the bottom until divers found it.",
    },
    secondary: {
      cause: "In the Amarna age, copper, timber, and gifts moved so widely that a hull’s contents cannot prove every harbour on the route. Stockpiles and resale at cosmopolitan markets, Cyprus among them, mixed goods from Egypt, Anatolia, and the Levant. The vessel known from this wreck is thought to have begun in Phoenicia or Canaan.",
      what: "She went down off Kas, on the Lycian shore, inside the years 1330 to 1300 BC. The site lies about fifty metres off the eastern face of Uluburun, a name that means Grand Cape, and about six miles southeast of Kaş, on an uneven shelf from roughly forty-four to fifty-two metres deep, with objects down toward sixty-one metres. A gold scarab engraved with Nefertiti’s name means the loss cannot predate her.",
      consequence: "Pottery points to the end of the Amarna period. A radiocarbon study rounds the most likely sinking to 1320 BC, give or take fifteen years. Peter Kuniholm’s tree-ring reading, first cautious because the timber sample was poor, was later revised to about 1327 BC. The working conclusion is a wreck at the close of the fourteenth century.",
    },
    university: {
      cause: "Fixing a year for the Uluburun hull is a contest among laboratory methods and one royal jewel, not a line in a king-list. Ceramic style puts the loss late in the Amarna period. The scarab cut with Nefertiti’s name is a terminus: construction and sinking cannot sit before her lifetime. Dendrochronology on Anatolian cedar first carried an explicit warning that sample quality would not support an especially strong result, then, after the regional tree-ring sequence had been radiocarbon-calibrated, offered a figure near 1327 BC. Those limits frame a voyage. They do not name its owner or its captain.",
      what: "Manning and colleagues dated short-lived plants from the site, rope and dunnage among them, against a cedar sample from the keel read as a terminus post quem for the building of the ship. The two phases constrain each other. Bayesian statistics produced ranges of varying probability, and the preferred sinking was rounded to 1320 plus or minus fifteen years. The findspot is the shelf east of the cape, fifty metres offshore in the approaches of Antalya. A parallel historical bracket simply sets the disaster between 1330 and 1300 BC off Lycia and judges the merchantman probably Canaanite or Phoenician.",
      consequence: "Because goods from Cyprus, Egypt, Anatolia, and the Levant were traded, stored, and sold on at emporia, the lading cannot be turned into a sure list of ports before or after the disaster. What the seabed does fix is a merchantman lost at the close of the fourteenth century, inside a window that the radiocarbon rounding and the broader Late Bronze bracket both occupy. No master’s name survives. The remainder of the argument is whether 1320, 1327, or an undivided late-Amarna span should be printed as the year.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Uluburun_shipwreck",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.worldhistory.org/Uluburun_Shipwreck/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Traders loaded boats with red metal and hoped for a safe landing.",
    what: "A laden boat dropped under the waves beside a Turkish cape.",
    consequence: "Chunks of red metal lay in the wreck. They reveal goods travelling toward far shores.",
  },
};

const uluburun1320Place: EraLine = {
  id: 'uluburun_1320_place',
  name: 'Kaş',
  from: '-1320',
  to: '-1320',
  domain: 'sea',
  mover: 'traders',
  summary: 'About 1320 BC a trading ship sank off Kaş on the Turkish coast, carrying a cargo of copper.',
  waypoints: [{ name: 'Kaş', lat: 36.1993752, lng: 29.6413365 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Uluburun_shipwreck',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Uluburun_Shipwreck/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://nauticalarch.org/projects/uluburun-late-bronze-age-shipwreck-excavation/',
      publisher: 'Institute of Nautical Archaeology',
    },
  ],
};

export const durKurigalzu: EraEvent = {
  id: 'dur_kurigalzu',
  date: '-1375',
  precision: 'year',
  title: 'Kurigalzu founds Dur-Kurigalzu',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Babylon'],
  figures: [],
  note: "Wikipedia says Kurigalzu I, who died about 1375 BC, founded Dur-Kurigalzu near the Tigris and the Diyala, about 30 kilometres west of central Baghdad, and that the city was abandoned about 1155 BC. Encyclopaedia Britannica calls it a fortified Kassite residence near Babylon and allows either Kurigalzu I (about 1400–1375 BCE) or Kurigalzu II (about 1332–1308 BCE). Both give the modern name Aqar Quf. The year 1375 BC is the date both attach to Kurigalzu I, not a foundation day they print in common.",
  mapNote: 'Aqar Quf, in Iraq, is the modern name both accounts give for Dur-Kurigalzu, the city a Kassite king named Kurigalzu founded in southern Mesopotamia. The mark sits on that site.',
  levels: {
    primary: {
      cause: "Kassite monarchs who held Babylon wanted a fresh fortified seat on the southern Mesopotamian plain.",
      what: "A ruler called Kurigalzu gave the new city his name, Dur-Kurigalzu, the mound known today as Aqar Quf in Iraq.",
      consequence: "The foundation stood near older Babylon as a royal residence of that dynasty, separate from the ancient capital.",
    },
    secondary: {
      cause: "The tell lies in Baghdad Governorate, about thirty kilometres west of the modern city centre, near where the Tigris meets the Diyala. That confluence gave the new residence river traffic without planting it inside Babylon itself.",
      what: "Kurigalzu I, who died about 1375 BC, is credited with the foundation, and a ziggurat still rises on the mound. The enclosed area is given as 225 hectares. Mud-brick temples and a palace quarter filled the interior of the new seat.",
      consequence: "Taha Baqir and Seton Lloyd excavated in 1942 to 1945. After the Kassite dynasty fell, about 1155 BC, the city is said to have been abandoned. Cuneiform tablets from those seasons still name the royal seat.",
    },
    university: {
      cause: "Foundation credit is the real crux. Kurigalzu I, with a death about 1375 BC and a span sometimes opened near 1400 BC, is one candidate. Kurigalzu II, placed about 1332 to 1308 BCE, is the rival candidate. On either naming the builders were later Kassite royalty, and the place was a fortified residence near Babylon in southern Mesopotamia, now Iraq. The modern name Aqar Quf, also written Aqarquf, attaches to the same mound. The numeral 1375 BC belongs to the first Kurigalzu, not to a foundation ceremony fixed to a single day.",
      what: "Survey data add a confluence setting, some thirty kilometres or nineteen miles west of central Baghdad, and a surface of 225 hectares, about 560 acres. The ziggurat is the landmark visitors still see. Egyptian scribes thought the toponym worth listing in the funerary temple of Amenhotep III at Kom el-Hettan, a sign that the Kassite foundation was known on the Nile while it still functioned. That listing does not decide which Kurigalzu laid the first brick.",
      consequence: "Abandonment is tied to the Kassite collapse about 1155 BC. Excavation history begins with the Iraqi and British seasons of the 1940s under Baqir and Lloyd, with further texts published by O. R. Gurney. The historical claim that survives either attribution is modest and solid: a Kassite king built a second royal city beside Babylon and gave it his name.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Dur-Kurigalzu",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Dur-Kurigalzu",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Rulers from a foreign clan wanted a town of their own.",
    what: "They built houses in the hot south. A tall brick tower stood beside them.",
    consequence: "That fresh town kept a tower and a grand house.",
  },
};

const durKurigalzuPlace: EraLine = {
  id: 'dur_kurigalzu_place',
  name: 'Aqar Quf',
  from: '-1375',
  to: '-1375',
  domain: 'land',
  mover: 'Kassites',
  summary: 'A Kassite king named Kurigalzu founded Dur-Kurigalzu, the city also called Aqar Quf, in southern Mesopotamia.',
  waypoints: [{ name: 'Aqar Quf', lat: 33.3612801, lng: 44.1902275 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Dur-Kurigalzu',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Dur-Kurigalzu',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const tutankhamunMemphis: EraEvent = {
  id: 'tutankhamun_memphis',
  date: '-1332',
  precision: 'year',
  title: 'Tutankhamun leaves Amarna for Memphis',
  kind: 'succession',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['tutankhamun'],
  note: 'The reign is not one span. Wikipedia prints around 1332 to 1323 BC. Britannica prints about 1333 to 1324 BCE, and says that by his third year he had left Akhetaton for Memphis. World History Encyclopedia prints about 1336 to 1327 BCE, and says the court left Amarna at some point. Wikipedia’s lead sends the court from Amarna to Memphis almost at once, and a later sentence on that page sends the capital back to Thebes. The encyclopedia names Thebes and Memphis together as the old capitals where he resided. Memphis is the residence named in each account. Thebes is not a stop they order alike, so it is not on the line. Amarna and Akhetaten are the same city: the encyclopedia says Akhetaten was later known as Amarna, and Britannica says Akhetaton is Tell el-Amarna.',
  mapNote: 'Amarna, the city Akhenaten founded as Akhetaten, is the capital Tutankhamun left. Memphis is the residence he took. Thebes is named beside Memphis in some of the same pages and is not a further stop they order alike, so Amarna and then Memphis are the places shown.',
  levels: {
    primary: {
      cause: 'Akhenaten had kept the Egyptian court at Amarna and had set the older cults aside.',
      what: 'Tutankhamun, born Tutankhaten, left that city and moved the royal residence to Memphis.',
      consequence: 'He restored the temples and the cult of Amun, and he ruled under the name Tutankhamun.',
    },
    secondary: {
      cause: 'The reign after Akhenaten still had its court at Amarna, the city raised as a new capital, while the older gods had been pushed aside. Tutankhamun came to the throne under the name Tutankhaten. Undoing that religious settlement, and deciding where the court would sit, was the work of his first years.',
      what: 'He left Amarna and moved the royal residence to Memphis, the administrative seat. With the move his public name became Tutankhamun. A decree of the reign restored the temples of the older gods, and the cult of Amun was brought back to prominence.',
      consequence: 'Government was conducted from Memphis rather than from the city Akhenaten had founded. The neglected temples were returned to use, and the king’s name honoured Amun. The single cult of the previous reign did not remain the religion of the court.',
    },
    university: {
      cause: 'Amarna, the capital Akhenaten had founded and called Akhetaten, was a break with Egypt’s older sacred centres. The worship he advanced lowered the standing of the established gods. His successor therefore inherited both a residence and a cult that the priesthoods of those gods would not leave untouched for long. Tutankhamun’s opening problem was where the court would live, and which gods the crown would honour.',
      what: 'The step the accounts share is a departure from Amarna and a residence at Memphis. He dropped the name Tutankhaten and ruled as Tutankhamun. Restoration of the sanctuaries of the older gods accompanies that change of seat, and Amun is the deity named when a cult is specified. How soon the court departed, and whether Thebes was a seat beside Memphis, do not make one story.',
      consequence: 'The kingdom’s working capital was no longer the city built for Akhenaten’s god. Memphis held the residence, and the repaired sanctuaries announced that the older gods, Amun among them, were again in public worship. Arguments about a second seat at Thebes, about the king’s age, and about which adviser guided him, are not required for the result. A court had left Amarna, a king had been renamed for Amun, and the temples had been restored.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tutankhamun', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Tutankhamun',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Tutankhamun/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: "The last ruler had parked everyone in a lonely desert town.",
    what: "A young boy quit the desert. He shifted home beside a broad river.",
    consequence: "Holy houses opened again. People called him by a different title.",
  },
};

export const tutankhamun: EraFigure = {
  id: 'tutankhamun',
  name: 'Tutankhamun',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Wikipedia dates the reign around 1332 to 1323 BC and says the court moved from Amarna to Memphis almost at once, while another sentence on that page returns the capital to Thebes. Britannica dates it about 1333 to 1324 BCE and says that by the third year he had abandoned Akhetaton, which it calls Tell el-Amarna, for Memphis. World History Encyclopedia dates it about 1336 to 1327 BCE, equates Akhetaten with Amarna, and seats him at Thebes and Memphis together. The age at accession, nine on the Britannica page, stays here.',
  story: 'Egypt’s king left Amarna and settled at Memphis. He repaired older temples in Amun’s honour.',
  bio: {
    primary: 'Tutankhamun, earlier Tutankhaten, was a king of Egypt. He left Amarna for Memphis, restored the older temples, and ruled under a name that honoured Amun.',
    secondary: 'Tutankhamun came to the Egyptian throne still called Tutankhaten, after the years Akhenaten had spent at Amarna. He moved the residence to Memphis and took the name Tutankhamun. The temples of the older gods were repaired in his reign, and Amun was restored among them. That change of city, that change of name, and that repair of worship are the life they share.',
    university: 'The king known as Tutankhamun began as Tutankhaten, successor to a court seated at Amarna. His reign is remembered for leaving that city, for making Memphis the residence, and for a public return of the older cult, with Amun named where a god is specified. The length of the reign, and whether Thebes shared the new seat, is not a single account. The life that remains is the departure, the residence, the new name, and the restored temples.',
  },
  sources: tutankhamunMemphis.sources,
};

const tutankhamunMemphisMarch: EraLine = {
  id: 'tutankhamun_memphis_march',
  name: 'Amarna to Memphis',
  from: '-1332',
  to: '-1332',
  domain: 'land',
  routeKind: 'march',
  mover: 'Egypt',
  summary: 'Early in his reign Tutankhamun left Amarna and moved the royal residence to Memphis.',
  waypoints: [
    { name: 'Amarna', lat: 27.6597030, lng: 30.9039095 },
    { name: 'Memphis', lat: 29.8544582, lng: 31.2615188 },
  ],
  sources: tutankhamunMemphis.sources,
};

export const thutmoseIEuphrates: EraEvent = {
  id: 'thutmose_i_euphrates',
  date: '-1506',
  precision: 'year',
  title: 'Thutmose I reaches the Euphrates',
  kind: 'invasion',
  fronts: ['africa', 'anatolia_and_levant'],
  countries: ['Egypt'],
  figures: ['thutmose_i'],
  note: "Encyclopaedia Britannica says that after his Nubian war Thutmose I reached the Euphrates near Carchemish while pursuing the Hyksos, and that a Nubian text already claimed the river as his border. Wikipedia dates a reign of 10 to 12 years to 1506–1493 BC on the low chronology, 1526–1513 BC on the high chronology, or 1493–1483 BC in Cooney’s scheme, and records the prenomen and the Karnak pylons. Britannica’s office date is 1493–1482 BC. Carchemish is not repeated in the Wikipedia extract, so the mapped claim stays on the river rather than on that town.",
  levels: {
    primary: {
      cause: "Youthful Thutmose succeeded Amenhotep upon the Egyptian throne and drove his host past the frontiers that house had held.",
      what: "Southern fighting in Nubia came before a northward chase of the Hyksos, which carried soldiers to the Euphrates in Syria.",
      consequence: "A southern inscription already named that waterway as his limit, so the march made a boast into a journey actually completed.",
    },
    secondary: {
      cause: "He was the third monarch of the Eighteenth Dynasty, son of Senseneb, with Ahmose and Mutnofret beside him, and Hatshepsut among his children. Royal style called him a strong bull beloved of Maat and Djehutymes, born of Thoth.",
      what: "Once the Nubian war was over he pressed the pursuit of Asiatic princes who had lately dominated the Nile valley, halting in the Euphrates country near Carchemish. The advance showed reach, not a settled occupation of the far bank.",
      consequence: "Karnak received pylons, a pair of obelisks, and a hypostyle hall. The boundary claim cut in Nubia shows the river was treated as the edge of the realm even before the Syrian foray.",
    },
    university: {
      cause: "Chronology for this short reign is not a single pair of years. A low count runs from 1506 to 1493 BC, a high count from 1526 to 1513, and Cooney has preferred 1493 to 1483. An office date of 1493 to 1482 BC also circulates, beside a floruit set only in the second millennium. Ten to twelve regnal years are the common span. The prenomen Aa-kheperkare and the Horus name Kanakht Merymaat belong to the titulary carved for him, and his burial history runs through KV20, later KV38, with a mummy whose identification from the Deir el-Bahri cache is disputed.",
      what: "The campaign paragraph places the Euphrates thrust after the Nubian war and frames it as continued pursuit of the Hyksos, the Asiatic rulers recently dominant in Egypt. One Nubian text states that he claimed the river as his border already before that Syrian foray, so the advance confirmed a frontier announced in the south rather than inventing it on the bank. The vicinity of Carchemish is the landmark attached to the crossing zone.",
      consequence: "Building at Karnak, including the fourth and fifth pylons, advertised the reign in Thebes, yet the historical weight sits on the river claim. Egypt’s northern horizon was now spoken of as the Euphrates, and the king’s death is variously put at 1493 or within the 1480s. Later memory could therefore treat him as the predecessor who had already surprised the north, the standard against which Thutmose III’s Mitannian war was measured.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Thutmose_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Thutmose-I",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A new ruler pushed his fighters beyond the old edge.",
    what: "They marched south, then north, until a wide water stopped them.",
    consequence: "That wide water marked how far his land could stretch.",
  },
};

export const thutmoseI: EraFigure = {
  id: 'thutmose_i',
  name: 'Thutmose I',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Wikipedia dates him about 1506 to 1493 BC, with a minority span of 1526 to 1513 BC, and says he set the Euphrates as the northern border after campaigns in the Levant and Nubia. Britannica gives no regnal years, places the Euphrates near Carchemish, and names a Nubian boundary at Kurgus. Wikipedia’s Nubian fort is Tombos. Those towns stay here.',
  story: "After Amenhotep I he ruled in the 18th dynasty. Nubia saw his campaign, and the Euphrates became his northern edge.",
  bio: {
    primary: 'Thutmose I was an 18th-dynasty king of Egypt after Amenhotep I. He campaigned in Nubia and set the northern border on the Euphrates.',
    secondary: 'Thutmose I succeeded Amenhotep I as king of Egypt in the 18th dynasty. His wars took him through Nubia, past the frontier he inherited, and on to the Euphrates, which he claimed as the northern border. The life they share is that succession and those two directions of war.',
    university: 'Thutmose I belongs to the 18th dynasty as the king who followed Amenhotep I and extended Egypt in two directions. A Nubian war carried him beyond the older southern frontier. A northern march carried him to the Euphrates, treated as the border of the realm. Towns along those roads are not agreed, so they are not part of this life. The king, the southern war, and the river border are.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Thutmose_I', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Thutmose-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const mursiliArzawa: EraEvent = {
  id: 'mursili_arzawa',
  date: '-1321',
  precision: 'year',
  title: 'Mursili II campaigns against Arzawa',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Hittites'],
  figures: ['mursili_ii'],
  note: "The short chronology dates the accession to 1321 BC and the reign to about 1295 BC; the middle chronology prefers a start near 1330 BC. A floruit of about 1400 to 1301 BC supplies no regnal endpoints. Uhhaziti, Nuvanza, and Ganuvara come from the annals. Carchemish under Shar-Kushukh, Amurru, and ten Kaska operations come from the political summary. Arzawa is a kingdom, and no single town is fixed as the battlefield.",
  levels: {
    primary: {
      cause: "Hostile neighbours treated the new Hittite ruler as too young to fear, and trouble rose on more than one frontier.",
      what: "Mursili II punished the Kaska in the northern mountains and made war on Arzawa in the west.",
      consequence: "The western kingdom, a serious danger to the realm, was met in arms, while the north still needed season after season of force.",
    },
    secondary: {
      cause: "Mursili II took the throne in 1321 BC after Arnuwanda II died of the plague that had already killed their father, Suppiluliuma I. He was a fifth son, born to Queen Henti, and enemies assumed he ruled only because his elders were dead. Kaska highlanders, Arzawa in the southwest, and Hayasa-Azzi in eastern Anatolia all pressed the new reign.",
      what: "Annals of the first ten years record punitive marches against the Kaska in years one and two, to fasten the northern border. He then turned west against Uhhaziti of Arzawa, who was luring Hittite allies out of their oaths. In year nine the cupbearer Nuvanza broke a Hayasa force at Ganuvara. The same early reign renewed allegiance in northern Syria, above all at Carchemish, held by his brother Shar-Kushukh, and in Amurru.",
      consequence: "Arzawa, named among the main threats to the Hittite realm, was answered by a successful western campaign. Azzi-Hayasa, east of the Kaska, still required several reconquests. Kaska pacification did not stop: almost yearly operations, ten in all, remained the price of the mountains. His campaign diaries, and the edition he made of his father’s exploits, preserve Hittite strategy in unusual detail.",
    },
    university: {
      cause: "Two scholarly counts of the accession sit side by side, and a third notice refuses endpoints altogether. The short chronology opens in 1321 BC, when Arnuwanda II, like Suppiluliuma I, fell to the plague of the 1330s, and it runs to about 1295 BC. The middle chronology shifts the opening toward 1330 BC without moving that close. A floruit placed only between about 1400 and 1301 BC shows how wide a biographical frame can be when regnal years are not fixed. The political content of those schemes is an early crisis of legitimacy: a junior heir inherited a hostile perimeter.",
      what: "Surviving year-by-year diaries allow the circuit to be followed. The opening seasons are highland expeditions meant to lock the border. The western problem is personal as well as geographic: a named Arzawan ruler was peeling sworn partners away from Hatti. Syrian oaths were rebuilt around a brother’s viceroyalty at Carchemish and around Amurru. Farther east, a royal cupbearer won a pitched fight at Ganuvara in the ninth year, after which Hayasa-Azzi tended toward vassalage, though Azzi-Hayasa still had to be taken back in a number of campaigns.",
      consequence: "Later readers value him as a prolific annalist who also edited a narrative of his father’s deeds, so marching practice in this generation is known from the king’s own detailed descriptions. The western offensive checked one of the realm’s principal dangers. It did not abolish the highland problem, counted at ten pacifications. Ganuvara and the Arzawan king’s name belong to the diaries; the Syrian restoration belongs to the political summary. Together they show a monarch fighting a circuit of fronts rather than a single famous field.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Mursili_II",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Mursilis-II",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A young heir sat down as angry foes pushed hard.",
    what: "He struck mountain folk above and a sunset land farther west.",
    consequence: "Both fights answered real danger to his people’s hill country.",
  },
};

export const mursiliIi: EraFigure = {
  id: 'mursili_ii',
  name: 'Mursili II',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'Wikipedia dates the reign about 1321 to 1295 BC, or about 1330 to 1295 BC, and names Uhhaziti of Arzawa and a battle at Ganuvara. Britannica dates it about 1346 to about 1320 BC and does not print those names. Both make him Suppiluliuma’s son, a fighter of the Kaska, and the king who campaigned against Arzawa. No town is shared for that western war.',
  bio: {
    primary: 'Mursili II, son of Suppiluliuma, was a Hittite king. He fought the Kaska in the north and campaigned against the western kingdom of Arzawa.',
    secondary: 'Mursili II ruled the Hittites as Suppiluliuma’s son. His wars ran in two directions, against the Kaska in the north and against Arzawa in the west, a kingdom counted among the serious dangers of the reign. The life they share is that parentage and those two campaigns.',
    university: 'Mursili II is remembered as Suppiluliuma’s son and as a Hittite king whose years were military. He kept up the struggle with the Kaska along the northern edge, and he took an army west against Arzawa. The length of the reign is not one pair of years, and no town is agreed as the western field. What the life can hold is the father, the northern war, and the campaign against Arzawa.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mursili_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Mursilis-II',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const codeHammurabi: EraEvent = {
  id: "code_hammurabi",
  date: "-1750",
  precision: 'year',
  title: "The Code of Hammurabi",
  kind: "diplomacy",
  fronts: ["asia"],
  countries: ["Babylon"],
  figures: ["hammurabi"],
  note: "No source prints a single regnal year for the code. Wikipedia gives Hammurabi’s reign as around 1792 to around 1750 BC and says the stele was taken to Susa as plunder 600 years after its creation; the archived Britannica says the legal decisions were collected toward the end of his reign, which ends in 1750 BCE; World History Encyclopedia gives the same 1792-1750 BCE span. The year used here is c. 1750 BC, derived from the shared end of the reign.",
  mapNote: "The point marks Babylon, Hammurabi’s capital. The archived Britannica says his laws were inscribed on a stela in Babylon’s temple of Marduk. The Wikipedia article and World History Encyclopedia both say the stele was later carried off to Susa as plunder and rediscovered there around 1901-1902.",
  levels: {
    primary: {
      cause: "Hammurabi of Babylon brought southern Mesopotamia under one crown, and toward the end of his reign he had his legal decisions cut into a stone stele.",
      what: "The stele carries a relief of Hammurabi before Shamash, the god of justice, above about 4,130 lines of cuneiform: a prologue, the laws, and an epilogue.",
      consequence: "Elamite raiders carried the stele off to Susa as plunder centuries later. Excavators found it in 1901-1902, and it now stands in the Louvre.",
    },
    secondary: {
      cause: "Hammurabi ruled Babylon from about 1792 to about 1750 BC, the sixth king of the Amorite first dynasty, and he expanded his kingdom through war and alliance until it held all of Mesopotamia under one crown.",
      what: "The code survives on a basalt stele 2.25 m tall. The archived Britannica counts 282 case laws covering prices, tariffs, trade, marriage, divorce, assault, theft, slavery, and debt. The laws are casuistic, if-then sentences, and the prologue says the gods granted Hammurabi rule to prevent the strong from oppressing the weak.",
      consequence: "The code was once considered the oldest promulgation of laws in human history; older, shorter law collections have since been found. The stele was taken to Susa as plunder 600 years after its creation and was rediscovered in 1901.",
    },
    university: {
      cause: "The purpose of the code is debated among scholars: whether it is legislation, a law report, or jurisprudence. Its establishment on public stelae was supposedly intended to increase access to justice, down to the concrete measure of a wronged man having the stele read aloud to him so that the gods’ justice could be heard in the open.",
      what: "The text was copied and studied by Mesopotamian scribes for over a millennium, long after Babylon lost it. Scheil’s editio princeps appeared in 1902; he hypothesised that the Elamite king Shutruk-Nakhunte took the stele to Susa as plunder and commissioned the erasure of several laws. The relief above the text shows Hammurabi with Shamash, the Babylonian sun god and god of justice.",
      consequence: "The find at Susa made the code world-famous and fixed Elam’s claim to Babylonian royal memory. Modern scholarship reads the code as one term in a long Near Eastern tradition of law collections rather than the first, and the stele itself, restored from its fragments, now resides in the Louvre in Paris, where it can still be seen today.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Code_of_Hammurabi", publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Code_of_Hammurabi", publisher: "Wikipedia" },
    { url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Hammurabi", publisher: "Britannica" },
    { url: "https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/", publisher: "World History Encyclopedia" },
    { url: "https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/", publisher: "World History Encyclopedia" },
  ],
  story: {
    cause: "Hammurabi ruled Babylon and made one big kingdom.",
    what: "He had his laws carved on a tall black stone.",
    consequence: "The stone was carried away as plunder. Excavators found it again. It stands in a museum now.",
  },
};

export const untashDurUnash: EraEvent = {
  id: "untash_dur_unash",
  date: "-1250",
  precision: 'year',
  title: "Untash-Napirisha founds Dur-Untash",
  kind: "diplomacy",
  fronts: ["asia"],
  countries: ["Elam"],
  figures: [],
  note: "No source prints a single year for the founding. The Wikipedia article on Untash-Napirisha dates his reign to c. 1275–1240 BC; the Chogha Zanbil article says the construction date is unclear but the conventionally assumed date is 1250 BC; World History Encyclopedia gives the same 1275-1240 BCE reign span for the king who built the ziggurat and temple complex of Dur Untash. The year used here is c. 1250 BC, the conventional date inside the shared reign span.",
  mapNote: "The point marks Chogha Zanbil, the modern name of Dur-Untash, the religious city Untash-Napirisha founded. The Wikipedia articles place it 30-40 km southeast of Susa; the coordinates come from an accepted Nominatim row for Chogha Zanbil, Khuzestan, Iran.",
  levels: {
    primary: {
      cause: "Untash-Napirisha ruled Elam from Susa between about 1275 and 1240 BC, and was linked by marriage to the Babylonian royal house.",
      what: "He founded a new religious city, Dur-Untash, southeast of Susa, and built its great ziggurat and temple complex.",
      consequence: "Construction ended abruptly after his death, but the ziggurat still stands at Chogha Zanbil, one of the few existing ziggurats outside Mesopotamia.",
    },
    secondary: {
      cause: "Untash-Napirisha, the Elamite king whose reign is dated c. 1275–1240 BC, dedicated a statue of the god Immiriya in Chogha Zanbil to his father-in-law, the Babylonian king Burna-Buriash, in a marriage that linked the Elamite and Babylonian royal houses.",
      what: "He founded and built extensively a new city, Dur-Untash, 40 km southeast of Susa, the modern Chogha Zanbil, and left building inscriptions for more than 50 temples and buildings. World History Encyclopedia says he built the ziggurat and temple complex of Dur Untash as well as over 50 other structures.",
      consequence: "The religious city complex was never finished after his death. The Chogha Zanbil article places the city’s end with the Assyrian king Ashurbanipal, and the site is now one of the best-preserved ziggurats outside Mesopotamia.",
    },
    university: {
      cause: "Middle Elamite chronology is unsettled, and Untash-Napirisha’s reign is argued from a small set of anchors: inscriptions, the Berlin Letter, and the genealogy of Sutruk-Nahhunte I. The Wikipedia article notes that scholars question the Burna-Buriash reference and date the reign to c. 1275–1240 BC on that evidence, while other reconstructions place the reign earlier, around 1340–1300 BC.",
      what: "The construction date of the city is unclear due to uncertainty in the chronology of the reign of Untash-Napirisha, but is clearly sometime in the 14th or 13th century BC; the conventionally assumed date is 1250 BC. The site lies approximately 30 km southeast of Susa and 80 km north of Ahvaz, in the Khuzestan province of Iran.",
      consequence: "Dur-Untash shows that Elamite royal building could rival Babylon: a planned religious city with a great ziggurat, built by a king who also invested in Susa, Choga Gotvand, and more than 50 temples and buildings. The ziggurat’s survival, one of the few outside Mesopotamia, makes the site a key witness to Elamite statecraft and religion in the second millennium BC.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Untash-Napirisha", publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Untash-Napirisha", publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Chogha_Zanbil", publisher: "Wikipedia" },
    { url: "https://web.archive.org/web/2023/https://www.worldhistory.org/Elam/", publisher: "World History Encyclopedia" },
  ],
  story: {
    cause: "An Elamite king named Untash-Napirisha built a great holy city.",
    what: "He raised a huge stepped tower, a ziggurat, southeast of Susa.",
    consequence: "The great tower still stands at Chogha Zanbil today.",
  },
};

export const hammurabiCode1750: EraEvent = {
  id: 'hammurabi_code_1750',
  date: '-1750',
  precision: 'year',
  title: 'Hammurabi’s laws are set down on a stele at Babylon',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Babylon'],
  figures: ['hammurabi'],
  note: 'Wikipedia prints that Hammurabi, the sixth king of the Amorite First Dynasty of Babylon, ruled from around 1792 to around 1750 BC by the middle chronology, and that the stele of his laws was rediscovered in 1901 at Susa, taken there as plunder; the archived Britannica biography prints that Hammurabi ruled Babylon from about 1792 to 1750 BCE, that his set of laws consists of his legal decisions collected toward the end of his reign, and that they were inscribed on a stela in Babylon’s temple of Marduk, once considered the oldest promulgation of laws in human history. The date 1750 is the end of the reign both records give, and the Britannica ties the collection of the laws to the end of that reign; the card does not claim a day or a precise year for the promulgation itself.',
  mapNote: 'Babylon: the city where the stele of Hammurabi’s laws was set up in the temple of Marduk, and where the king whose legal decisions were collected toward the end of his reign ruled; the point marks the same ground the earlier Babylon cards pin.',
  levels: {
    primary: {
      cause: 'Hammurabi had won Babylonia for his line, and he wanted his justice recorded for the whole land, to prevent the strong from oppressing the weak.',
      what: 'Around 1750 BC the laws of Hammurabi were set down on a stele at Babylon, his legal decisions collected toward the end of his reign, and placed in the temple of Marduk.',
      consequence: 'The code was once considered the oldest promulgation of laws in human history, and the stele was later carried to Susa as plunder.',
    },
    secondary: {
      cause: 'Wikipedia prints that Hammurabi, the sixth king of the Amorite First Dynasty of Babylon, ruled from around 1792 to around 1750 BC by the middle chronology; the archived Britannica prints the same span, about 1792 to 1750 BCE, and calls him the sixth and best-known ruler of the first dynasty of Babylon.',
      what: 'The Britannica prints that his code consists of his legal decisions collected toward the end of his reign, 282 case laws with economic provisions, inscribed on a stela in Babylon’s temple of Marduk; Wikipedia prints that the primary copy stands on a basalt stele about 2.25 metres tall, with Hammurabi before Shamash, the sun god and god of justice, in relief at the top.',
      consequence: 'Wikipedia prints that the stele was rediscovered in 1901 at Susa, where it had been taken as plunder 600 years after its creation; the Britannica prints that the code was once considered the oldest promulgation of laws in human history.',
    },
    university: {
      cause: 'The archived Britannica prints the frame: Hammurabi, c. 1792–1750 BCE, sixth and best-known ruler of the first (Amorite) dynasty of Babylon, noted for his surviving set of laws, once considered the oldest promulgation of laws in human history; his laws, the notice adds, are not a law code in the modern sense but an expression of his concern to be a just ruler, an ideal pursued by Mesopotamian kings at all times.',
      what: 'Wikipedia prints the stele and its text: the primary copy is inscribed on a basalt stele 2.25 metres tall, the top features Hammurabi with Shamash, the Babylonian sun god and god of justice, and below the relief run about 4,130 lines of cuneiform, one fifth prologue and epilogue in poetic style and four fifths the laws generally so called; in the prologue Hammurabi claims the gods granted him rule to prevent the strong from oppressing the weak. The Britannica prints the collection: 282 case laws with economic provisions, gathered toward the end of his reign and set on a stela in Babylon’s temple of Marduk.',
      consequence: 'Wikipedia prints the stele’s afterlife: rediscovered in 1901 at the site of Susa in present-day Iran, taken as plunder 600 years after its creation, and still one of the most recognizable legal texts of the ancient Near East, written in the Old Babylonian dialect of Akkadian; the Britannica prints the judgment of ages: the laws were once considered the oldest promulgation of laws in human history.',
    },
  },
  story: {
    cause: 'Hammurabi ruled Babylonia. He wanted his justice written down.',
    what: 'Around 1750 BC his laws were cut into stone. The stele stood in Babylon.',
    consequence: 'For centuries the stele lay in Susa, taken as plunder. Then it was found again.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Code_of_Hammurabi', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const hammurabiCode1750Place: EraLine = {
  id: 'hammurabi_code_1750_place',
  name: 'Babylon',
  from: '-1750',
  to: '-1750',
  domain: 'land',
  routeKind: 'site',
  mover: 'Babylon',
  summary: 'Around 1750 BC the laws of Hammurabi were set down on a stele at Babylon, in the temple of Marduk.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: hammurabiCode1750.sources,
};

/**
 * Round of 19 Dec 2026, chapter 2 bronze-kingdoms. Three Theban cards from cached pages only:
 * the archived World History Encyclopedia Hyksos page (the Ta’o paragraph: the hippopotamus-pool
 * message from Apepi, the march on Avaris, the mummy evidence, and Seqenenra Taa dated c. 1580
 * BCE), Wikipedia Kamose (the Northern Campaign in the third regnal year, Nefrusy north of Cusae,
 * the captured courier, the Bahariya Oasis detachment, the first Nubian Campaign, and the reign
 * c. 1555-1550 BC), and the archived Britannica Kamose page (the Cusae border, the messenger
 * captured en route to Kush, the Baḥriyyah Oasis detachment, the stelae at Karnak, and the name
 * at the Second Nile Cataract). Coordinates: Thebes 25.702096/32.647186, the row already shipped
 * by the Thebes waypoints above, and Avaris 30.7860137/31.8228480, the row the Ahmose march
 * carries. No figure cards are added; the events carry figures: [] per the Ahmose precedent.
 */
export const seqenenraAvaris: EraEvent = {
  id: 'seqenenra_avaris',
  date: '-1580',
  precision: 'year',
  title: 'Seqenenra Taa marches on Avaris and falls',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Egypt', 'Hyksos'],
  figures: [],
  note: 'Only the encyclopedia prints a year for the Theban king, giving Seqenenra Taa, also called Ta’o, as c. 1580 BCE. Wikipedia names him Seqenenre Tao, the predecessor and father of Kamose, and says he had already been engaged in conflict with the Hyksos, for unknown reasons, only to fall in battle. Encyclopaedia Britannica records his death as the moment Kamose became ruler of the southernmost third of Egypt. The march on Avaris, the insulting message and the mummy evidence are the encyclopedia’s report of Manetho, and the card keeps the single printed year while marking the rest as the encyclopedia’s reporting.',
  mapNote: 'The point marks Avaris, the Hyksos capital in the eastern delta, toward which the encyclopedia says Seqenenra Taa marched. No battlefield is named or located, and the mound of the capital preserves no tomb of the king, so the campaign stays a single anchor at the city he marched upon.',
  levels: {
    primary: {
      cause: 'The Hyksos king of the delta sent the Theban king a rude message about a pool at his city. Seqenenra Taa took it as an insult to his throne.',
      what: 'He marched his soldiers against the Hyksos capital of Avaris. He was killed in the battle, and his mummy still shows the wounds of fighting.',
      consequence: 'The Thebans were defeated in that fight. His son Kamose inherited the war and carried it on.',
    },
    secondary: {
      cause: 'The Hyksos state of the fifteenth dynasty held the delta from Avaris, while the Theban seventeenth dynasty held the south. According to the encyclopedia’s report of Manetho, the Hyksos king Apepi sent a message to the Theban king Seqenenra Taa, telling him to do away with the hippopotamus pool east of the city, because they prevented him sleeping day and night.',
      what: 'The message most likely had to do with the Theban practice of hippopotamus hunting, offensive to the Hyksos who revered the hippopotamus through their worship of Set. Instead of complying, Taa interpreted it as a challenge to his autonomy and marched on Avaris. His mummy shows he was killed in battle, and the events that follow suggest the Thebans were defeated in this engagement.',
      consequence: 'The defeat left the war unfinished. Taa’s son Kamose took up the cause, complaining that he was tired of paying the Asiatics taxes and dealing with foreigners to the north and south in his own land, and launched a massive strike against the Hyksos.',
    },
    university: {
      cause: 'The war that opened the dynasty’s fall is remembered through the encyclopedia’s report of Manetho. It prints the Theban king as Seqenenra Taa, also known as Ta’o, c. 1580 BCE, and tells how Apepi of the Hyksos sent a message to Thebes about a hippopotamus pool, which Taa read as a challenge and answered by marching on Avaris. Wikipedia names him Seqenenre Tao, the predecessor and father of Kamose, who fell in battle, and Britannica marks his death as the moment Kamose became ruler of the southernmost third of Egypt.',
      what: 'No battlefield is named, and no year is printed by the biographical notices, so the card carries the encyclopedia’s single date, c. 1580 BCE, and anchors the march at Avaris, the capital its report names. The evidence for the death in battle is the mummy itself, and the Theban defeat is inferred from the events that follow, in which the son must complete the work.',
      consequence: 'The death of Seqenenra Taa left the Theban dynasty a war it had not finished. His son Kamose pushed the frontier north in his third year, and Kamose’s brother Ahmose would take Avaris and end the fifteenth dynasty. The march of the father is the first blow of a war that outlived him by a generation.',
    },
  },
  sources: [
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Hyksos/',
      publisher: 'World History Encyclopedia',
    },
    { url: 'https://en.wikipedia.org/wiki/Kamose', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Kamose',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: 'A mean note came from the northern king. The Theban lord Taa burned with rage.',
    what: 'He marched on the enemy city. Taa fell fighting there.',
    consequence: 'The south lost that day. Young Kamose took up the fight.',
  },
};

export const kamoseKush: EraEvent = {
  id: 'kamose_kush',
  date: '-1554',
  precision: 'year',
  title: 'Kamose strikes Kush and cuts the Hyksos road',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Egypt', 'Kush'],
  figures: [],
  note: 'No record prints a year for the campaign against Kush. Wikipedia places it before the third regnal year, because the Hyksos king appealed to his Kushite counterpart to avenge the damage Kamose had inflicted upon both their states, and Wikipedia gives the reign as c. 1555-1550 BC. Encyclopaedia Britannica prints no year either, and runs the Seventeenth Dynasty c. 1630-1540 BCE. The card shelves the campaign at 1554 BC, the opening of the printed reign span. Britannica adds that Kamose’s name appears in Nubia at the Second Nile Cataract, beside his brother Ahmose’s, so the penetration into Kushite territory is possible rather than documented.',
  mapNote: 'The point marks Thebes, where the Karnak stelae recounting the campaigns against the Kushites were erected and from which the king’s forces sailed. No battlefield in Nubia is named, and the Second Cataract where his name appears has no mapped mound here, so the campaign stays anchored at its Theban base.',
  levels: {
    primary: {
      cause: 'South of Egypt lies Nubia, held by the kingdom of Kush. The Hyksos king in the delta wanted friends, and Kush was the great kingdom to the south.',
      what: 'Kamose marched his soldiers south against Kush before his third year. He inflicted damage on the kingdom, and its ruler was driven to seek the Hyksos as an ally.',
      consequence: 'When the Hyksos sent a letter asking Kush to attack Egypt, Kamose captured the messenger and seized the desert oasis that guarded the route.',
    },
    secondary: {
      cause: 'The kingdom of Kush held Nubia south of the First Cataract of the Nile, a power Britannica places beside the Hyksos state as a second neighbour pressing the Theban kingdom. Wikipedia records that Kamose campaigned against the Kushites prior to his third year, because the Hyksos king directly appealed to his Kushite counterpart to attack his Theban rival and avenge the damage which Kamose had inflicted upon both their states.',
      what: 'During the northern campaign, north of Nefrusy, Kamose’s soldiers captured a courier carrying a letter from the Hyksos king Apopi at Avaris to the ruler of Kush, requesting urgent support against Kamose. Britannica places the capture about 100 miles downstream from Cusae and describes the missive as urging the Kushite prince to attack Egypt from the rear. Kamose then ordered a detachment to occupy and destroy the Bahariya Oasis, which controlled the north–south desert route.',
      consequence: 'The alliance was thwarted before it could form. Kamose states in his second stele that his intention in returning the letter was for the messenger to inform Apopi of the Theban victories, and Britannica adds that Kamose’s name appears in Nubia at the Second Nile Cataract beside his brother Ahmose’s.',
    },
    university: {
      cause: 'The Kush front is the southern half of a two-front war, and the records treat it differently. Wikipedia states the campaign against the Kushites as prior to the third year, inferred from the Hyksos appeal to avenge damage already inflicted; Britannica prints no campaign year, places Kush south of the First Cataract, and reports the king’s name at the Second Nile Cataract beside his brother Ahmose’s, concluding only that penetration into Kushite territory is possible.',
      what: 'The second stela, found at Thebes and now in the Luxor Museum, recounts a Hyksos messenger captured with a letter from Apophis appealing for aid from the king of Kush against Kamose while travelling through the western desert roads to Nubia. Britannica describes the same capture as a missive urging the Kushite prince to attack Egypt from the rear, and records the detachment sent to seize the Bahariya Oasis. No battlefield in Nubia is named by either record, so the card anchors the campaign at Thebes, where the Karnak stelae recount it.',
      consequence: 'The Kush front shows the Theban strategy: strike the ally, secure the desert route, and fight the Hyksos without a second enemy. The damage inflicted before the third year forced Apopi to seek help, and the captured letter proved the alliance. The campaign carried Kamose’s name into Nubia at the Second Nile Cataract, though Britannica records little else of how far the southern march ran.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kamose', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Kamose',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: 'Kush held the rich lands south of Egypt. The Hyksos wanted it as an ally.',
    what: 'Kamose marched south and struck Kush first. Then he caught the Hyksos messenger.',
    consequence: 'He seized the desert oasis and cut the road. The Hyksos ally never came.',
  },
};

export const kamoseHyksos: EraEvent = {
  id: 'kamose_hyksos',
  date: '-1553',
  precision: 'year',
  title: 'Kamose sails north against the Hyksos',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Egypt', 'Hyksos'],
  figures: [],
  note: 'No record prints a year for the northern campaign. Wikipedia gives the reign as c. 1555-1550 BC and ascribes three years as the highest attested regnal year, while some scholars favour approximately five; Encyclopaedia Britannica runs the Seventeenth Dynasty c. 1630-1540 BCE and says most scholars agree he did not rule more than five years. The card shelves the third-year campaign at 1553 BC, the third year on the longer of the two reign lengths the records allow. The encyclopedia judges the claim that Avaris was destroyed an exaggeration, since the Hyksos still held Lower Egypt in the three years following the offensive and Avaris still stood as their stronghold.',
  mapNote: 'The march runs from Thebes, where the fleet sailed north, to Avaris, the Hyksos capital in the eastern delta, past which Kamose sailed. The stronghold at Nefrusy and the courier captured north of it are named by the records but have no accepted mound, so they stay off the line.',
  levels: {
    primary: {
      cause: 'Kamose ruled Thebes while the Hyksos held the north from their capital at Avaris. His father had fallen in the first war, and the king of the delta still taxed the southern kingdom.',
      what: 'In his third year Kamose sailed north out of Thebes with his fleet. He took the Hyksos stronghold at Nefrusy, captured a courier carrying a letter from the Hyksos king, and sailed past Avaris itself.',
      consequence: 'The king returned to Thebes in triumph. The Hyksos kept the delta, but the frontier of the south moved north and the war passed to his brother Ahmose.',
    },
    secondary: {
      cause: 'Thebes held the southern third of Egypt while the Hyksos state of the fifteenth dynasty held the delta from Avaris. Kamose’s father Seqenenre Tao had opened the war and fallen in battle, and the young king inherited a frontier that taxed him and blocked his river. The records place a council of the king before the march, when the prospect of war against the north was weighed.',
      what: 'In his third year Kamose sailed north out of Thebes and first reached Nefrusy, just north of Cusae, manned by a garrison loyal to the Hyksos. North of Nefrusy his soldiers captured a courier bearing a letter from the Hyksos king Apopi to his ally in Kush, asking for urgent support. He sent a detachment to seize the Bahariya Oasis, then sailed past the Hyksos capital itself, taunting the enemy king.',
      consequence: 'Kamose sailed back up the Nile to Thebes for a victory celebration, having pushed the frontier northward from Cusae. The encyclopedia judges the claim that Avaris was destroyed an exaggeration, since the Hyksos still held Lower Egypt in the three years that followed and Avaris remained their stronghold.',
    },
    university: {
      cause: 'The northern campaign is known from the Karnak stelae and the Carnarvon Tablet, and the records frame its year differently. Wikipedia gives the reign as c. 1555-1550 BC with three years the highest attested regnal year, while some scholars favour approximately five; Encyclopaedia Britannica runs the Seventeenth Dynasty c. 1630-1540 BCE and agrees he did not rule more than five years. No record prints a year for the march, so the card shelves it at 1553 BC, the third year on the longer reckoning.',
      what: 'The stelae give the order of the march: Thebes, Nefrusy north of Cusae, the captured courier with the letter from Apopi to the ruler of Kush, and the Bahariya Oasis detachment sent to thwart the alliance. Britannica adds that the fleet captured Hyksos ships laden with weapons and that the king sailed past the capital itself. Wikipedia notes that Kamose never claims in his second stela to have attacked Avaris itself, only what belonged to Avaris, which is why the card carries the capital as a point reached rather than a city taken.',
      consequence: 'The campaign moved the frontier but did not break the Hyksos state. The encyclopedia notes the exaggeration of the claims: Avaris still stood, and the Hyksos held Lower Egypt for three years more. The war therefore passed to Ahmose, who took the capital and ended the fifteenth dynasty; the march of 1553 is the opening act of that closing drama.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kamose', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Kamose',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Hyksos/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'Kamose ruled the south of Egypt. The Hyksos held the north from their great city.',
    what: 'He sailed north with his fleet. He took their fortress and passed their capital.',
    consequence: 'He returned home in triumph. The war passed to his brother Ahmose.',
  },
};

export const burnaBuriashEgypt: EraEvent = {
  id: 'burna_buriash_egypt',
  date: '-1350',
  precision: 'year',
  title: 'Burna-Buriash II exchanges letters with Egypt',
  kind: 'diplomacy',
  fronts: ['africa', 'asia'],
  countries: ['Babylon', 'Egypt'],
  figures: ['akhenaten'],
  note: 'The Wikipedia article gives the Kassite reign as c. 1360 to 1333 BC and prints the correspondence with Amenhotep III, Amenhotep IV and Tutankhaten in nine Amarna letters, EA 6 to 14, including the underweight-gold complaint of EA 10; no single letter carries a printed year. The archived Britannica prints the same reign range and the correspondence with Amenhotep III and Akhenaton over the lapis lazuli trade. The year used here is c. 1350 BC, a round year within the reign; the letters span the reign rather than one season.',
  mapNote: 'The point marks Babylon, the Kassite capital from which Burna-Buriash II wrote to the pharaohs; a single point is marked.',
  levels: {
    primary: {
      cause: 'Burna-Buriash II ruled Babylonia from about 1360 to 1333 BC, and his court sought kinship and gold with Egypt.',
      what: 'He wrote to the pharaohs as a brother, exchanged horses and lapis lazuli for ivory, ebony and gold, and complained when the gold came underweight.',
      consequence: 'The friendly house of Amenhotep III cooled into reproach, and the letters outlived both courts.',
    },
    secondary: {
      cause: 'The Kassite dynasty ruled Babylonia from its new capital, and Babylon’s scribes kept the old language of kinship with Egypt; Burna-Buriash II wrote of the mutual declaration of friendship his ancestors had made with Egypt’s kings, an inherited courtesy rather than a new alliance.',
      what: 'The Wikipedia article preserves the exchange in nine Amarna letters, EA 6 to 14: greetings, gift lists, a lapis-lazuli necklace for the newborn princess Meritaten, and then EA 10, in which the king complains that the gold sent was underweight and reproaches the pharaoh for detaining his messenger two years. He also tests the pharaoh with a feigned ignorance of the distance between Babylon and Egypt, a four-month journey by caravan.',
      consequence: 'The marriage alliance never closed, the gold never satisfied, and the friendly opening of the reign hardened into the reproaches of EA 10; the letters kept at Amarna are now the working record of Kassite diplomacy with Egypt.',
    },
    university: {
      cause: 'Babylon under the Kassite dynasty sat at the far end of the Late Bronze Age diplomatic system, the circles of great kingship in which Egypt, Hatti, Babylonia and the eastern kingdoms addressed one another as brothers; the Amarna letters are its surviving minutes. Burna-Buriash II reigned through the reigns of Amenhotep III, Akhenaton and Tutankhaten, and his court in Babylon managed the lapis lazuli routes from the east while the pharaohs answered with the gold and ivory of Egypt.',
      what: 'The nine letters EA 6 to 14, preserved at Amarna, carry the whole arc: the formula of ancestors’ friendship, the gift exchanges of horses and lapis lazuli against ivory, ebony and gold, the lapis-lazuli necklace sent for the birth of Meritaten, the feigned ignorance of the four-month caravan distance used to press for gold, and EA 10’s complaint that the gold was underweight and the messenger detained two years. The archived Britannica compresses the same relationship into a trade interest in lapis lazuli and a correspondence with Amenhotep III and Akhenaton; the Wikipedia article adds the marriage alliance in the making and the souring that follows.',
      consequence: 'No war came of the friction: the Kassite kingdom held its ground, the correspondence continued through Tutankhaten, and the letters remained the working records of two courts that insisted on equality. The same language of brotherhood that opened the reign ended in EA 10’s reproach over underweight gold — the courtesy fully intact and the gold measurably short.',
    },
  },
  story: {
    cause: 'Babylon and Egypt were brother kings. Gold moved slowly.',
    what: 'Letters crossed the desert. The gold came back underweight.',
    consequence: 'Kassite Babylon kept its dignity. The letters survived.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Burna-Buriash_II', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Burnaburiash', publisher: 'Britannica' },
  ],
};

export const zimriLimMari: EraEvent = {
  id: 'zimri_lim_mari',
  date: '-1775',
  precision: 'year',
  title: 'Zimri-Lim takes the throne of Mari',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Mari'],
  figures: ['zimri_lim'],
  note: 'The Wikipedia article gives the reign as ca. 1775 to 1761 BC and says Zimri-Lim seized Mari after the death of Shamshi-Adad, whose line had ousted Zimri-Lim’s family; the archived World History Encyclopedia article prints the same range, 1775 to 1761 BCE, and calls the height of Mari the reign of Zimri-Lim. The year used here is 1775 BC, the opening of the reign both records print. The palace archives were left by the Babylonian conquerors who looted the palace at the end of the reign.',
  mapNote: 'Mari on the Euphrates, the river city whose royal palace and extensive tablets made the reign one of the best-documented in ancient history; the point marks the site, and a single point is marked.',
  levels: {
    primary: {
      cause: 'Zimri-Lim’s family had been ousted from Mari by Shamshi-Adad, and he grew up under the protection of the king of Aleppo.',
      what: 'After Shamshi-Adad’s death Zimri-Lim seized Mari and became its king, resisting Eshnunna and quelling the revolt of the Benjaminite tribes.',
      consequence: 'His palace became the heart of the kingdom, and its archives made the reign one of the best documented in ancient history.',
    },
    secondary: {
      cause: 'Mari sat on the Euphrates between the Tigris lands and the steppe, the hinge of the Jazira’s trade and of the letters between great kings; Shamshi-Adad of Ekallatum had taken it for his son, and the city’s old dynasty had taken refuge with Aleppo.',
      what: 'The Wikipedia article prints the reign as ca. 1775 to 1761 BC: Zimri-Lim seized Mari after Shamshi-Adad’s death, held the Jazira as suzerain, faced the growing ambitions of the Babylonian king, and likely died during the capture of Mari in 1761 BC, which preceded the city’s destruction. The archived World History Encyclopedia article prints the same range and adds the alliance with Hammurabi of Babylon, who then turned on him and destroyed the city circa 1761.',
      consequence: 'The palace he ruled from became the administrative heart of the kingdom, its storerooms and its queen Shibtu’s household documented by the extensive tablets the Babylonian conquerors left behind when they looted the palace at the end of the reign.',
    },
    university: {
      cause: 'Mari was the hinge of the middle Euphrates, the river city whose position on the trade routes between the Jazira, Aleppo and Babylonia made it the prize of every western power; Shamshi-Adad I of Ekallatum had built the first Assyrian kingdom by taking it, and his sons held it after him. The old dynasty of Mari, of whom Zimri-Lim was a member, fled to Aleppo, and the city waited for the opportunity that Shamshi-Adad’s death opened.',
      what: 'The Wikipedia article gives the reign as ca. 1775 to 1761 BC and the seizure after Shamshi-Adad’s death, with Zimri-Lim resisting Eshnunna, quelling the Benjaminite tribes and ruling the Jazira as suzerain; the palace was the heart of the administration, with storerooms, a large female staff under Queen Shibtu and the extensive cuneiform archives the Babylonian conquerors left when they looted the palace at the end of the reign. The archived World History Encyclopedia article prints the height of Mari under Zimri-Lim, 1775 to 1761 BCE, and the alliance with Hammurabi of Babylon that ended in the city’s destruction circa 1761; the archived Livius article on the Babylonian empire records the same arc: Hammurabi and Zimrilim waged war against Aššur together, then the Babylonians attacked their ally and Mari was sacked.',
      consequence: 'The archives are the point: a reign otherwise known mostly from its enemies’ lists is instead one of the best-documented in ancient history, because the palace texts survived in the hands of the conquerors who destroyed it. Hammurabi’s sack ended the city, but not the record; Mari’s name outlived its walls, and the tablets are still read.',
    },
  },
  story: {
    cause: 'Shamshi-Adad took Mari. His line pushed Zimri-Lim into exile.',
    what: 'After Shamshi-Adad died, Zimri-Lim seized the city. He kept the palace and the archives.',
    consequence: 'Mari reached its height. Hammurabi would end it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Zimri-Lim', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/', publisher: 'World History Encyclopedia' },
    { url: 'https://www.livius.org/articles/place/babylonian-empire/', publisher: 'Livius.org' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/article/106/history-of-assyria/', publisher: 'World History Encyclopedia' },
  ],
};

export const telepinuEdict: EraEvent = {
  id: 'telipinu_edict',
  date: '-1500',
  precision: 'year',
  title: 'Telepinu’s Edict fixes succession for the Hittite throne',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Hittites'],
  figures: [],
  note: 'The Wikipedia article and the archived Britannica both give the reign of Telepinu as c. 1525 to 1500 BC, and neither prints a year for the Edict attributed to him; the card uses c. 1500 BC, the closing year of the range both print. Britannica adds that Telipinus seized the throne during a dynastic power struggle, and that the stipulations of the edict were generally observed until the end of the New Kingdom, c. 1400 to 1190 BC.',
  mapNote: 'Hattusa, the Hittite capital in Anatolia, is the seat of the throne whose succession the Edict fixed. Neither publisher prints the place of issue; the point marks the capital of the Old Kingdom, the same ground the earlier Hittite cards pin.',
  levels: {
    primary: {
      cause: 'Royal murders had torn the Hittite kingdom for decades, and the empire had shrunk to its heartland.',
      what: 'Telepinu, the last king of the Old Kingdom, drew up an Edict that dictated the laws of succession for the Hittite throne.',
      consequence: 'The Edict set the throne by rank: a son of the first rank first, then a son of the second rank.',
    },
    secondary: {
      cause: 'At the start of his reign the empire had contracted to its core, losing the conquests of Hattusili I and Mursili I, and the previous decades had been filled with royal murders.',
      what: 'The Wikipedia article prints the Edict’s rule in translation: let a prince, a son of the first rank only, be installed as king; if no first-rank prince exists, let a son of the second rank become king; if there is no male issue, let an antiyant-husband taken for a first-rank daughter become king. The archived Britannica prints the frame: Telipinus seized the throne during a dynastic power struggle, and during his reign he attempted to end lawlessness and to regulate the royal succession.',
      consequence: 'Britannica adds that the Edict designated the pankus, a general assembly, as high court in cases of constitutional crimes, and that in the case of murder even the king was subject to its jurisdiction. The initiative seems to have been successful: the stipulations of the edict were generally observed until the end of the New Kingdom, c. 1400 to 1190 BC.',
    },
    university: {
      cause: 'The Old Kingdom’s reach had been won under Hattusili I and Mursili I — Arzawa in the west, Mitanni in the east, the Kaskian lands in the north, Kizzuwatna in the south — and by Telepinu’s reign all of it was lost, the empire contracted to its core territories. The royal house itself was the danger: Wikipedia prints that Telepinu ruled as husband of the daughter of Huzziya I, the preceding king, a member of the house whose murders the Edict then regulated, while Britannica prints that he seized the throne during a dynastic power struggle.',
      what: 'The Edict of Telepinu is the surviving answer, and Britannica calls its stipulations one of the best sources available for a study of the Hittite Old Kingdom. Wikipedia prints the succession rule: a prince of the first rank only is to be installed as king; failing a first-rank prince, a son of the second rank becomes king; failing male issue, an antiyant-husband taken for a first-rank daughter becomes king. Britannica prints the court the Edict raised: the pankus, a general assembly, as high court in cases of constitutional crimes, with the king himself subject to its jurisdiction in murder.',
      consequence: 'Neither publisher prints a year for the Edict; both print the reign, c. 1525 to 1500 BC, and the card dates the law to c. 1500 BC, the closing year of that shared range. What Britannica adds is the afterlife: the stipulations of the edict were generally observed until the end of the New Kingdom, c. 1400 to 1190 BC, after which historical records fail until the beginning of the 14th century BC. The law outlived the kingdom that fixed it, though the season of the decree itself stays a round year at the reign’s end.',
    },
  },
  story: {
    cause: 'Kings had been killed to seize the throne. The realm barely held its core.',
    what: 'Telepinu wrote a law deciding who inherits the crown.',
    consequence: 'The order bound the royal house for centuries.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Telipinu', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Telipinus-Hittite-king', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const amarnaLetters: EraEvent = {
  id: 'amarna_letters',
  date: '-1350',
  precision: 'year',
  title: 'The Amarna letters bind Egypt to the great kings of Asia',
  kind: 'diplomacy',
  fronts: ['africa', 'asia'],
  countries: ['Egypt', 'Babylon', 'Assyria', 'Mitanni'],
  figures: ['akhenaten'],
  note: 'The Wikipedia article counts more than three hundred diplomatic tablets, most of them in Akkadian cuneiform, with correspondence from the reigns of Amenhotep III and Akhenaten, and names Tushratta of Mitanni, Abdi-Heba of Jerusalem and Rib-Hadda of Byblos among the writers. The archived World History Encyclopedia article on Hatti dates the whole run to at most thirty years, from ca. 1365 to 1335. The card uses c. 1350 BC, a round year inside that shared window; the archive spans reigns rather than a single season.',
  mapNote: 'The point marks Amarna in Egypt, the ruined city where the clay tablets of the correspondence were stored and later dug out; it is the same ground the earlier Akhenaten card pins.',
  levels: {
    primary: {
      cause: 'Egypt kept a wide correspondence, and foreign kings wrote to Pharaoh for gold, grain and soldiers.',
      what: 'The Amarna letters are over three hundred clay tablets of state correspondence, written in cuneiform rather than Egyptian.',
      consequence: 'The bundle carries the voices of Babylonia, Assyria, Mitanni and the city kings of Canaan in one archive.',
    },
    secondary: {
      cause: 'The diplomacy of the fourteenth century before the common era ran through correspondence between the Egyptian court and the ruling houses of Babylonia, Assyria and Mitanni, together with the city kings of Syria and Canaan, who looked to Pharaoh for grain, gold and troops when raiders pressed their borders.',
      what: 'The Wikipedia article counts more than three hundred diplomatic letters among the tablets, most of them in Akkadian, the language of diplomacy then, with one long letter in Hurrian. The archived World History Encyclopedia dates the whole run to at most thirty years, from about 1365 to 1335, and names Mitanni, Babylonia, Assyria and Hatti among the correspondents.',
      consequence: 'Rib-Hadda of Byblos pleaded for military help in over fifty-eight letters; Abdi-Heba of Jerusalem wrote against the raiders at his city; Tushratta of Mitanni appears among the writers the tablets name. The bundle shows a society of great kings addressing one another as brothers.',
    },
    university: {
      cause: 'Before the tablets surfaced, the diplomacy of the Late Bronze Age was known mostly from the monuments of Egypt and from the debts, marriages and truces kings recorded there; the correspondence itself, stored as state papers at Akhetaten, preserved the actual voices of the other courts, including the complaints of vassals whose cities were being harried from across the frontier.',
      what: 'The Wikipedia article prints the make of the archive: over 300 diplomatic letters, the remainder literary and educational school tablets; most written in a variety of Akkadian sometimes called Canaanite-Akkadian, with one long letter, EA 24, in a late dialect of Hurrian. The archived World History Encyclopedia prints the frame: correspondence between the Egyptian pharaoh and the kings of Mitanni, Babylonia, Assyria and Hatti, covering at most thirty years from ca. 1365 to 1335, most of it in Babylonian, with two letters in Hittite and one each in Hurrian and Assyrian.',
      consequence: 'The tablets name the players the older histories had left anonymous: Tushratta of Mitanni, Labaya of Shechem, Abdi-Heba of Jerusalem and Rib-Hadda of Byblos, who in over 58 letters pleaded for Egyptian military help. Local diggers found the tablets around 1887 in the ruined city of Amarna and sold them into the antiquities market; the archive now anchors the diplomacy of the age, from the gold complaints of the Kassite kings to the pressure on the Canaanite coast.',
    },
  },
  story: {
    cause: 'Egypt and the great kings of Asia kept in touch by letter. Their clerks wrote the drafts on clay.',
    what: 'Clay tablets from Amarna carry the diplomacy of the age. Over three hundred letters link Pharaoh to the great kings.',
    consequence: 'The archive slept at Amarna until diggers found it. The letters now speak from museum cases.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Amarna_letters', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/hatti/', publisher: 'World History Encyclopedia' },
  ],
};

export const hammurabiEshnunna1762: EraEvent = {
  id: 'hammurabi_eshnunna_1762',
  date: '-1762',
  precision: 'year',
  title: 'Hammurabi occupies Eshnunna in his thirty-first year',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Babylon', 'Eshnunna'],
  figures: ['hammurabi'],
  note: 'The Wikipedia article on Eshnunna prints the occupation in 1762 BC, in Year 31 of Hammurabi of Babylon, and says the Babylonians returned the titular deity of Assur, which Eshnunna had taken when it captured that city. The Wikipedia life of Hammurabi places the move just after the Elamite troops withdrew from Eshnunna. The archived World History Encyclopedia sequences the same conquests — Mari, then Ashur, then Eshnunna — and prints that by 1755 BCE Hammurabi ruled all of Mesopotamia. The card uses 1762, the year the Eshnunna record prints.',
  mapNote: 'The point marks Eshnunna in the Diyala valley of Iraq, the city-state Hammurabi occupied in his thirty-first year; the ground the Elamite wars of the same reign also touch.',
  levels: {
    primary: {
      cause: 'Elamite troops had pressed toward Babylon, and Eshnunna stood in the way of both powers.',
      what: 'In 1762 BC, in the thirty-first year of his reign, Hammurabi occupied the city of Eshnunna.',
      consequence: 'Babylon returned the chief god of Assur to that city, which Eshnunna had earlier taken.',
    },
    secondary: {
      cause: 'The kingdom of Elam, with its heartland in the south-west of what is now Iran, moved to expand into the Mesopotamian plain and struck first at Eshnunna; Babylon and its allies in Mari and the north repelled the Elamites with difficulty, and the invaders withdrew from the city.',
      what: 'The Wikipedia article on Eshnunna prints the year-name: in 1762 BC, in Year 31 of Hammurabi of Babylon, the Babylonians occupied the city, and Hammurabi returned the titular deity of Assur, which Eshnunna had removed when it captured Assur. The life of Hammurabi adds that, in the wake of the Elamite withdrawal, he sought to bring Eshnunna under his control.',
      consequence: 'The archived World History Encyclopedia prints the same run of conquests from another angle: from Mari, Hammurabi marched on Ashur, took the region of Assyria and finally Eshnunna, so that by 1755 BCE he ruled all of Mesopotamia. The occupation closed the road east.',
    },
    university: {
      cause: 'Eshnunna, a Sumerian city of the Diyala valley under the god Tishpak, had long balanced between Elam and Babylon; its kings had married into Elam, and its later kings fought both ways. When Elam moved to seize the trade routes of the plain, the balance broke: the alliance of Hammurabi with Mari pressed the Elamites back, and the year-names of his court recorded the withdrawal of the Elamite troops from Eshnunna.',
      what: 'The record the Wikipedia article prints is a year-name: the year Hammurabi took Eshnunna, in Year 31, when the Babylonians occupied the city and returned the titular deity of Assur, which Eshnunna had carried off when it captured Assur. The same article prints the diplomacy around the move: a Mari letter shows Hammurabi weighing whether to annex Eshnunna outright or install a local king, and the archived World History Encyclopedia prints the later frame, the march from Mari through Ashur to Eshnunna, by which 1755 BCE all Mesopotamia answered to Babylon.',
      consequence: 'The fate of Silli-Sin, the last king the Eshnunna record names, is unknown; the city passed into the Babylonian kingdom that now reached from the lower rivers toward the upper. The god of Assur, returned to its shrine, marked the transfer of lordship from the Diyala kingdom to Babylon, and the conquest set the frame for the wars that followed.',
    },
  },
  story: {
    cause: 'Elam had pressed into the east. Eshnunna stood between the invaders and Babylon.',
    what: 'In his thirty-first year Hammurabi moved on Eshnunna. The Babylonians occupied the city.',
    consequence: 'He sent the god of Assur home. Eshnunna had taken it when it seized that city.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Eshnunna', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

export const hammurabiAccession1792: EraEvent = {
  id: 'hammurabi_accession_1792',
  date: '-1792',
  precision: 'year',
  title: 'Hammurabi takes the throne of Babylon',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Babylon'],
  figures: ['hammurabi'],
  note: 'Wikipedia prints the reign as c. 1792 to c. 1750 BC and says Hammurabi was preceded by his father, Sin-muballit; its dating section places the middle chronology at 1792 to 1750 BC. The archived World History Encyclopedia prints the same span, reigned 1792-1750 BCE, and says Hammurabi assumed the throne from his father, Sin-Muballit; its Babylon article says the prince ascended upon the abdication of his father. The shorter World History timeline prints 1795 BCE for the start of the reign. The card uses 1792, the year the Wikipedia record and the longer World History account both print.',
  mapNote: 'The point marks Babylon on the Euphrates in Iraq, the seat Hammurabi ruled from after his father abdicated; the same ground the sack-of-Babylon cards pin.',
  levels: {
    primary: {
      cause: 'The Amorite king of Babylon had a son who would inherit, and the throne changed hands.',
      what: 'Hammurabi became king of Babylon in 1792 BC, succeeding his father Sin-Muballit.',
      consequence: 'The new reign began with a small kingdom surrounded by older rival powers.',
    },
    secondary: {
      cause: 'The city of Babylon, under the Amorite dynasty, had grown under Sin-Muballit with public works but had not expanded the kingdom or competed with the rival city of Larsa; the succession therefore handed Hammurabi a throne whose reach stopped at the walls of its own city.',
      what: 'The Wikipedia article prints the reign as c. 1792 to c. 1750 BC and names Sin-muballit as predecessor; its dating section prints the middle chronology, 1792 to 1750 BC. The archived World History Encyclopedia prints the same span and says Hammurabi assumed the throne from his father; its Babylon article adds that he ascended upon the abdication of his father.',
      consequence: 'From that throne Hammurabi later conquered the kingdoms of Larsa, Eshnunna and Mari, bringing almost all of Mesopotamia under Babylonian rule; the accession year is the starting point the chronologies reckon from.',
    },
    university: {
      cause: 'The Amorite family that ruled Babylon traced its rise to the years before 1984 BC, when its members already held the throne; Sin-Muballit, the fifth king, completed public works but could not expand the kingdom or compete with Larsa. The middle chronology, which the Wikipedia dating section calls generally the most accurate, places the accession at 1792 BC, against high and low reckonings of 1848 and 1728 BC.',
      what: 'The Wikipedia article prints the king as the sixth of the First Dynasty of Babylon, reigning from c. 1792 BC to c. 1750 BC, preceded by his father Sin-muballit; a map caption prints the Babylonian territory upon his ascension at c. 1792 BC. The archived World History Encyclopedia prints the same reign, 1792-1750 BCE, and the manner of it: the obscure Amorite prince ascended the throne upon the abdication of his father, King Sin-Muballit, and fairly quickly transformed the city into one of the most powerful in Mesopotamia.',
      consequence: 'The shorter World History timeline prints 1795 BCE for the start of the reign and dates the walls of Babylon to c. 1792; the divergence is a chronology question, not a question of the event. What every account shares is the transfer itself: a father abdicating, a son taking the throne of Babylon, and a kingdom that within two decades would answer to one king from the lower rivers to the middle Euphrates.',
    },
  },
  story: {
    cause: 'Sin-Muballit ruled Babylon, but the kingdom stayed small. It could not expand against its rivals.',
    what: 'Hammurabi ascended the throne when his father abdicated. The middle reckoning dates it 1792 BC.',
    consequence: 'Rivals in Larsa, Eshnunna and Mari soon felt his hand. The kingdom began to push outward.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/babylon/', publisher: 'World History Encyclopedia' },
  ],
};

export const shalmaneserKalhu: EraEvent = {
  id: 'shalmaneser_kalhu',
  date: '-1250',
  precision: 'year',
  title: 'Shalmaneser I founds Kalhu',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Assyria'],
  figures: [],
  note: 'Wikipedia’s Shalmaneser I annals say he founded Kalhu, the biblical Calah or Nimrud, and Britannica’s Shalmaneser I article says his buildings at Nineveh and Calah were partially excavated and that he founded Calah. The World History Encyclopedia Ashur history gives his reign as 1274–1245 BCE, while Wikipedia prints 1273–1244 and Britannica prints about 1263–1234. No source fixes the foundation year, so the card uses c. 1250 BC inside the shared reign span.',
  mapNote: 'The point marks Nimrud, the modern name of Kalhu or Calah; both publisher accounts equate the city with that site.',
  levels: {
    primary: {
      cause: 'Shalmaneser I ruled Assyria, and his father had already secured the Mitanni lands.',
      what: 'He founded Kalhu, the biblical Calah or Nimrud, and built there in northern Iraq.',
      consequence: 'Assyria gained a new city whose name later became a royal capital.',
    },
    secondary: {
      cause: 'Assyria had grown under Shalmaneser I, who continued the conquests of Adad-nirari I and needed a city to honour his house. The old capital at Ashur remained important and prosperous.',
      what: 'He founded Kalhu, also called Calah or Nimrud, and his buildings there were later excavated. Britannica says he founded the city, while the annals name Kalhu among his works. The site lies in northern Iraq.',
      consequence: 'Kalhu became a new Assyrian centre and later a capital. Its foundations gave the king a lasting memorial in northern Mesopotamia. Later kings used the city as a royal seat for a time.',
    },
    university: {
      cause: 'The foundation of Kalhu belongs to the Middle Assyrian expansion, when kings claimed new cities as well as new provinces. Shalmaneser I inherited a realm from Adad-nirari I and continued its northern and western campaigns. The annals place Kalhu among his building works, while Britannica identifies Calah with modern Nimrud and credits him with its foundation.',
      what: 'Wikipedia’s annals say he founded Kalhu, the biblical Calah or Nimrud. Britannica says his buildings at Nineveh and Calah were partially excavated and that he founded Calah. The World History Encyclopedia Ashur history gives his reign as 1274–1245 BCE, while other chronologies place it from 1273 to 1244 or about 1263 to 1234. The card therefore uses c. 1250 BC inside the shared span rather than pretending a foundation day is printed.',
      consequence: 'Kalhu became a new Assyrian centre and later a royal capital. The city’s foundations gave Shalmaneser I a lasting memorial, while Ashur remained the older spiritual centre. Later kings moved the capital to Kalhu, but the older city kept its religious importance. That division of roles shaped the later Assyrian capital and its religious legacy for centuries.',
    },
  },
  story: {
    cause: 'Assyria had a new king. He wanted a city of his own.',
    what: 'Shalmaneser founded Kalhu. Its stones later spoke of him.',
    consequence: 'A new capital rose. Ashur kept its older glory.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shalmaneser_I', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shalmaneser-I',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Ashur/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const shalmaneserKalhuPlace: EraLine = {
  id: 'shalmaneser_kalhu_place',
  name: 'Nimrud',
  from: '-1250',
  to: '-1250',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary: 'Shalmaneser I founded Kalhu, also called Calah or Nimrud, and its buildings later became a royal capital.',
  waypoints: [{ name: 'Nimrud', lat: 36.1000896, lng: 43.3097974 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shalmaneser_I', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shalmaneser-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const karTukultiNinurta: EraEvent = {
  id: 'kar_tukulti_ninurta',
  date: '-1230',
  precision: 'year',
  title: 'Tukulti-Ninurta I founds a new capital',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Assyria'],
  figures: ['tukulti_ninurta_i'],
  note: 'Britannica’s Tukulti-Ninurta I article says he constructed a new capital, Kar-Tukulti-Ninurta, facing Ashur across the Tigris. The World History Encyclopedia Ashur history says he built his own city across the river from Ashur and that its beginnings are debated: some inscriptions place it after Babylon, while archaeological evidence suggests an earlier start. Wikipedia’s Tukulti-Ninurta I article also says he built a new capital as relations with the priesthood deteriorated. The card uses c. 1230 BC inside the printed reign spans rather than choosing a construction year.',
  mapNote: 'The point marks Ashur, the old capital opposite the new city across the Tigris; the sources disagree on whether the new city was begun early or after Babylon, so no separate mound is claimed.',
  levels: {
    primary: {
      cause: 'Tukulti-Ninurta I ruled Assyria, and Ashur was its old capital on the Tigris.',
      what: 'He built Kar-Tukulti-Ninurta, a new city facing Ashur across the Tigris river.',
      consequence: 'The king gained a new capital and a memorial to his reign.',
    },
    secondary: {
      cause: 'Ashur had been the Assyrian capital for centuries, but Tukulti-Ninurta I wanted a project that would bear his own name. Relations with the priesthood had also deteriorated, and the old city offered little room for expansion.',
      what: 'He built Kar-Tukulti-Ninurta, the harbour of Tukulti-Ninurta, across the Tigris from Ashur. Britannica calls it a new capital, while the Ashur history says the same officials worked on both sides of the river.',
      consequence: 'The new city became his personal project and a centre of royal display. After his death it was abandoned in favour of Ashur, which remained the older capital. Its royal inscriptions later faded.',
    },
    university: {
      cause: 'The foundation of Kar-Tukulti-Ninurta belongs to the middle Assyrian age of ambitious building. Tukulti-Ninurta I inherited a wide realm from Shalmaneser I and wanted his own royal project. Britannica places the new capital opposite Ashur across the Tigris, while the Ashur history records that the same officials worked in both cities. The question of whether the city began early or after Babylon remains debated.',
      what: 'Wikipedia’s Tukulti-Ninurta I article says he built a new capital as relations with the priesthood deteriorated. Britannica says he constructed Kar-Tukulti-Ninurta facing Ashur across the river, and the Ashur history says he built his own city there. The card uses c. 1230 BC inside the printed reign spans, not a fixed construction year, because the sources disagree on the sequence.',
      consequence: 'The new city became a personal project and a display of royal power. After Tukulti-Ninurta’s death it was abandoned in favour of Ashur, and the old capital kept its religious and political role. The foundation therefore marks an attempt to renew the Assyrian capital rather than to replace it completely. Its later abandonment showed how fragile such royal projects could be.',
    },
  },
  story: {
    cause: 'Ashur was old. Tukulti-Ninurta wanted a city of his own.',
    what: 'He built a new capital across the river.',
    consequence: 'His city bore his name. Ashur kept its older role.',
  },
  sources: [
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Tukulti-Ninurta-I',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Ashur/',
      publisher: 'World History Encyclopedia',
    },
    { url: 'https://en.wikipedia.org/wiki/Tukulti-Ninurta_I', publisher: 'Wikipedia' },
  ],
};

const karTukultiNinurtaPlace: EraLine = {
  id: 'kar_tukulti_ninurta_place',
  name: 'Ashur',
  from: '-1230',
  to: '-1230',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary: 'Tukulti-Ninurta I built Kar-Tukulti-Ninurta across the Tigris from Ashur, his old capital.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: [
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Tukulti-Ninurta-I',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Ashur/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const kidinHutranBabylon: EraEvent = {
  id: 'kidin_hutran_babylon',
  date: '-1225',
  precision: 'year',
  title: 'Kidin-Hutran III raids Babylonia',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Elam', 'Babylon'],
  figures: [],
  note: 'Wikipedia’s Kashtiliash IV history says Kidin-Hutran III led two successive incursions into Babylonia after Kaštiliašu’s overthrow. Britannica’s ancient Iran history describes a successful and devastating raid on Babylonia by Kidin-Khutran before Tukulti-Ninurta’s expansion. The Elamite king lists are confused, so the card uses 1225 BC as a shelf date after the Kassite overthrow rather than a fixed campaign year.',
  mapNote: 'Babylon was the target of Kidin-Hutran III’s incursions after Kaštiliašu’s overthrow; the point marks the city, not a separate battlefield.',
  levels: {
    primary: {
      cause: 'Babylon had fallen to Assyria, and Elam watched its neighbouring kingdom closely.',
      what: 'Kidin-Hutran III led two incursions into Babylonia after the Kassite overthrow in 1225 BC.',
      consequence: 'The raids tested Assyrian control and kept Babylon under pressure for a time.',
    },
    secondary: {
      cause: 'Kaštiliašu IV had been overthrown, and Elam sought to profit from the vacuum in Babylonia. The old Kassite dynasty had lost its grip, while Assyrian rule was still being organised. The situation was unstable.',
      what: 'Kidin-Hutran III led two successive incursions into Babylonia. Britannica describes a successful and devastating raid, while the Kassite history explains the moves as loyalty to the fallen dynasty or raiding in the Assyrians’ weakness.',
      consequence: 'The incursions kept Babylon under pressure and showed Elam’s reach. They did not restore the old Kassite dynasty, but they complicated the new Assyrian administration. Babylon remained the prize for now.',
    },
    university: {
      cause: 'The incursions belong to the confused transition between Kassite rule and Assyrian government in Babylonia. Kidin-Hutran III was an Elamite king, and the chronology of the Elamite royal houses is disputed. Wikipedia’s Kassite history places his two incursions after Kaštiliašu’s overthrow, while Britannica’s ancient Iran history describes a devastating raid before Tukulti-Ninurta’s expansion. The card therefore treats 1225 BC as a shelf date, not a fixed campaign year.',
      what: 'Wikipedia says Kidin-Hutran III led two successive incursions into Babylonia after Kaštiliašu’s overthrow. Britannica describes Kidin-Khutran’s successful and devastating raid on Babylonia. The two accounts differ in the ordering of the Elamite kings, but both make Babylon the target of Elamite pressure during this unstable period. The distinction between loyalty to the fallen dynasty and opportunistic raiding remains unresolved.',
      consequence: 'The raids kept Babylon under pressure and complicated Assyrian government. They did not restore the Kassite dynasty, but they showed that Elam could exploit the transition. Babylon remained the prize, and the new administration had to answer. The episode therefore belongs to the wider struggle for Mesopotamia rather than to a single battle for power.',
    },
  },
  story: {
    cause: 'Babylon had fallen. Elam watched the vacuum closely.',
    what: 'Kidin-Hutran came again. Two raids followed behind him.',
    consequence: 'Assyria felt the pressure. Babylon stayed uneasy for now.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kashtiliash_IV', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/ancient-Iran',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const kidinHutranBabylonPlace: EraLine = {
  id: 'kidin_hutran_babylon_place',
  name: 'Babylon',
  from: '-1225',
  to: '-1225',
  domain: 'land',
  routeKind: 'site',
  mover: 'Elam',
  summary: 'Kidin-Hutran III led two incursions into Babylonia after the Kassite overthrow, with Babylon as their target.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kashtiliash_IV', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/ancient-Iran',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const ANTIQUITY_2000_1200_EVENTS: EraEvent[] = [
  shalmaneserKalhu,
  karTukultiNinurta,
  kidinHutranBabylon,
  hammurabiLarsa,
  hammurabiMari,
  hammurabiCode1750,
  thutmoseMitanni,
  idrimiAlalakh,
  saushtatarAshur,
  shalmaneserMitanni,
  suppiluliumaWashukanni,
  mursiliBabylon,
  kadesh1274,
  kadeshTreaty1258,
  israelStele1208,
  shamshiAdadMari,
  ahmoseHyksos,
  suppiluliumaKarkemish,
  hatshepsutPuntExpedition,
  kaneshKarum,
  anittaHattusa,
  hattusiliHattusa,
  akhenatenAmarna,
  tukultiBabylon,
  rimSinIsin,
  setiKadesh,
  senusretSemna,
  ashurUballitBabylon,
  uluburun1320,
  durKurigalzu,
  tutankhamunMemphis,
  thutmoseIEuphrates,
  mursiliArzawa,
  codeHammurabi,
  untashDurUnash,
  seqenenraAvaris,
  kamoseKush,
  kamoseHyksos,
  burnaBuriashEgypt,
  zimriLimMari,
  telepinuEdict,
  amarnaLetters,
  hammurabiEshnunna1762,
  hammurabiAccession1792,
];

export const anitta: EraFigure = {
  id: 'anitta',
  name: 'Anitta',
  role: 'King of Kussara',
  country: 'Kussara',
  allegiance: 'Kussara',
  note:
    'The dating is unsettled on the longer record\'s own terms: it prints 1740 to 1725 BC on the middle chronology and about 1730 to 1715 BC on the low middle chronology, then favours about 1700 BC because his father is associated with Samsu-Iluna of Babylon. The shorter record prints 1700 BCE flatly. The longer record alone names Huzziya of Zalpuwa, Piyusti, Neša and the tablet numbers; the shorter record alone reports the curse as falling on whoever rebuilds, and it is also the only one that asks whether the city was rebuilt before Hattusili I took it. Neither identifies the city of Kussara, so the seat of his homeland stays unknown. The longer record also preserves an address naming him dear to the Stormgod of Heaven, and it prints no regnal year for any campaign.',
  bio: {
    primary:
      'Anitta was king of Kussara in Anatolia about 1700 BC. His father Pithana had taken the trading city of Kanesh, and Anitta destroyed the city of Hattusa.',
    secondary:
      'Anitta, son of Pithana and king of Kussara, is usually placed near 1700 BC, though earlier chronologies give him the years between 1740 and 1715 BC. He defeated Huzziya, the last recorded king of Zalpuwa, and the Hattic king Piyusti, whose capital stood on the site of the future Hittite capital of Hattusa. He destroyed that city, sowed the ground with weeds, and laid a curse on the site; a second record says he cursed whoever should rebuild Hattusa and rule there.',
    university:
      'Anitta is the author of the Anitta text, CTH 1, a proclamation preserved on the cushion-shaped tablet KBo 3.22 and the oldest known text in Hittite, indeed the oldest known text in an Indo-European language altogether. It reports how his father conquered Nža, also called Kanesh or Kültepe, and his own moves to secure trade hubs; Alfonso Archi holds it was first written in Akkadian and Old Assyrian script when Anitta ruled from Kanesh, while the copy that survives may have been compiled by Hattusili I, an early king of Hattusa. His dating turns on his father\'s association with Samsu-Iluna of Babylon, which pulls the reign down to about 1700 BC, and his career belongs to the collapse of the Assyrian trade network that had flourished under Shamshi-Adad I.',
  },
  sources: anittaHattusa.sources,
};

export const ANTIQUITY_2000_1200_FIGURES: EraFigure[] = [
  hammurabi,
  rimSin,
  zimriLim,
  anitta,
  suppiluliumaI,
  tushratta,
  mursiliI,
  ramessesIi,
  muwatalliIi,
  hattusiliIii,
  hattusiliI,
  akhenaten,
  tukultiNinurtaI,
  kashtiliashIv,
  setiI,
  senusretIii,
  ashurUballitI,
  tutankhamun,
  thutmoseI,
  mursiliIi,
];

const codeHammurabiPlace: EraLine = {
  id: "code_hammurabi_place",
  name: "Babylon",
  from: "-1750",
  to: "-1750",
  domain: 'land',
  mover: "Babylon",
  summary: "Hammurabi ruled from Babylon, where his code of laws was set up; the stele was later carried off to Susa as plunder.",
  waypoints: [{ name: "Babylon", lat: 32.5447132, lng: 44.4318143 }],
  sources: codeHammurabi.sources,
};

const untashDurUnashPlace: EraLine = {
  id: "untash_dur_unash_place",
  name: "Chogha Zanbil",
  from: "-1250",
  to: "-1250",
  domain: 'land',
  mover: "Elam",
  summary: "Untash-Napirisha founded the religious city Dur-Untash, known today as Chogha Zanbil, southeast of Susa.",
  waypoints: [{ name: "Chogha Zanbil", lat: 32.0090841, lng: 48.5216566 }],
  sources: untashDurUnash.sources,
};

const seqenenraAvarisPlace: EraLine = {
  id: 'seqenenra_avaris_place',
  name: 'Avaris',
  from: '-1580',
  to: '-1580',
  domain: 'land',
  routeKind: 'site',
  mover: 'Egypt',
  summary:
    'Seqenenra Taa marched on the Hyksos capital Avaris and was killed in battle; the encyclopedia’s mummy evidence and the Theban defeat left the war unfinished.',
  waypoints: [{ name: 'Avaris', lat: 30.7860137, lng: 31.8228480 }],
  sources: [
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Hyksos/',
      publisher: 'World History Encyclopedia',
    },
    { url: 'https://en.wikipedia.org/wiki/Kamose', publisher: 'Wikipedia' },
  ],
};

const kamoseKushPlace: EraLine = {
  id: 'kamose_kush_place',
  name: 'Thebes',
  from: '-1554',
  to: '-1554',
  domain: 'land',
  routeKind: 'site',
  mover: 'Egypt',
  summary:
    'Kamose campaigned against Kush before his third year and captured the Hyksos courier bearing the letter to the ruler of Kush; the Karnak stelae recounting the campaign were erected at Thebes.',
  waypoints: [{ name: 'Thebes', lat: 25.702096, lng: 32.647186 }],
  sources: [
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Kamose',
      publisher: 'Encyclopaedia Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Kamose', publisher: 'Wikipedia' },
  ],
};

const kamoseHyksosMarch: EraLine = {
  id: 'kamose_hyksos_march',
  name: 'Thebes to Avaris',
  from: '-1553',
  to: '-1553',
  domain: 'land',
  routeKind: 'march',
  mover: 'Egypt',
  summary:
    'In his third year Kamose sailed north from Thebes against the Hyksos, took the stronghold at Nefrusy, captured a Hyksos courier, and sailed past the Hyksos capital Avaris itself.',
  waypoints: [
    { name: 'Thebes', lat: 25.702096, lng: 32.647186 },
    { name: 'Avaris', lat: 30.7860137, lng: 31.8228480 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kamose', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Kamose',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Hyksos/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const burnaBuriashEgyptPlace: EraLine = {
  id: 'burna_buriash_egypt_place',
  name: 'Burna-Buriash II writes to Egypt',
  from: '-1350',
  to: '-1350',
  domain: 'land',
  routeKind: 'site',
  mover: 'Babylon',
  summary: 'Burna-Buriash II wrote to the pharaohs from Babylon, the Kassite capital; the nine Amarna letters of the exchange are its surviving minutes.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Burna-Buriash_II', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Burnaburiash', publisher: 'Britannica' },
  ],
};

const zimriLimMariPlace: EraLine = {
  id: 'zimri_lim_mari_place',
  name: 'Zimri-Lim seizes Mari',
  from: '-1775',
  to: '-1775',
  domain: 'land',
  routeKind: 'site',
  mover: 'Mari',
  summary: 'Zimri-Lim seized Mari after Shamshi-Adad’s death and ruled from its royal palace; the point marks the Euphrates city.',
  waypoints: [{ name: 'Mari', lat: 34.5501345, lng: 40.8884266 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Zimri-Lim', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20260714011421/https://www.worldhistory.org/article/2900/12-great-cities-of-ancient-mesopotamia/', publisher: 'World History Encyclopedia' },
  ],
};

const telepinuEdictPlace: EraLine = {
  id: 'telipinu_edict_place',
  name: 'Hattusa',
  from: '-1500',
  to: '-1500',
  domain: 'land',
  routeKind: 'site',
  mover: 'Hittites',
  summary: 'Telepinu, last king of the Hittite Old Kingdom, drew up the Edict fixing succession for the throne around 1500 BC; the point marks Hattusa, the capital.',
  waypoints: [{ name: 'Hattusa', lat: 40.0215368, lng: 34.6092255 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Telipinu', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Telipinus-Hittite-king', publisher: 'Encyclopaedia Britannica' },
  ],
};

const amarnaLettersPlace: EraLine = {
  id: 'amarna_letters_place',
  name: 'Amarna',
  from: '-1350',
  to: '-1350',
  domain: 'land',
  routeKind: 'site',
  mover: 'Egypt',
  summary: 'The Amarna letters, a clay archive of state correspondence, are marked by a single point at Amarna in Egypt, the ruined city where the tablets were stored.',
  waypoints: [{ name: 'Amarna', lat: 27.659703, lng: 30.9039095 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Amarna_letters', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/hatti/', publisher: 'World History Encyclopedia' },
  ],
};

const hammurabiEshnunnaPlace: EraLine = {
  id: 'hammurabi_eshnunna_place',
  name: 'Eshnunna',
  from: '-1762',
  to: '-1762',
  domain: 'land',
  routeKind: 'site',
  mover: 'Babylon',
  summary: 'Hammurabi occupied Eshnunna in his thirty-first year; the point marks the Diyala city-state in what is now Iraq.',
  waypoints: [{ name: 'Eshnunna', lat: 33.4854617, lng: 44.7286194 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Eshnunna', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

const hammurabiAccessionPlace: EraLine = {
  id: 'hammurabi_accession_place',
  name: 'Babylon',
  from: '-1792',
  to: '-1792',
  domain: 'land',
  routeKind: 'site',
  mover: 'Babylon',
  summary: 'Hammurabi took the throne of Babylon in 1792 BC; the single point marks the city of the Amorite dynasty on the Euphrates.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/babylon/', publisher: 'World History Encyclopedia' },
  ],
};

const hatshepsutPuntPlace: EraLine = {
  id: 'hatshepsut_punt_place',
  name: 'Thebes',
  from: '-1470',
  to: '-1470',
  domain: 'land',
  routeKind: 'site',
  mover: 'Egypt',
  summary: 'The Punt expedition planted its living myrrh trees at Dayr al-Baḥrī and carved the voyage in the temple reliefs; the point marks Thebes, the city that holds that sanctuary.',
  waypoints: [{ name: 'Thebes', lat: 25.702096, lng: 32.647186 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hatshepsut', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Hatshepsut', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const ANTIQUITY_2000_1200_LINES: EraLine[] = [
  shalmaneserKalhuPlace,
  karTukultiNinurtaPlace,
  kidinHutranBabylonPlace,
  kaneshKarumPlace,
  anittaHattusaPlace,
  hammurabiLarsaPlace,
  hammurabiMariPlace,
  hammurabiCode1750Place,
  thutmoseMitanniPlace,
  idrimiAlalakhPlace,
  saushtatarAshurPlace,
  shalmaneserMitanniPlace,
  mursiliBabylonMarch,
  perRamessesKadesh1274,
  kadeshTreaty1258Place,
  israelStele1208Place,
  shamshiAdadMariPlace,
  ahmoseHyksosMarch,
  suppiluliumaKarkemishPlace,
  hattusiliHattusaPlace,
  akhenatenAmarnaPlace,
  tukultiBabylonPlace,
  rimSinIsinPlace,
  setiKadeshPlace,
  senusretSemnaPlace,
  ashurUballitBabylonPlace,
  uluburun1320Place,
  durKurigalzuPlace,
  tutankhamunMemphisMarch,
  codeHammurabiPlace,
  untashDurUnashPlace,
  seqenenraAvarisPlace,
  kamoseKushPlace,
  kamoseHyksosMarch,
  burnaBuriashEgyptPlace,
  zimriLimMariPlace,
  telepinuEdictPlace,
  amarnaLettersPlace,
  hammurabiEshnunnaPlace,
  hammurabiAccessionPlace,
  hatshepsutPuntPlace,
];

export const ANTIQUITY_2000_1200_LINKS: EraLink[] = [
  { lineId: 'shalmaneser_kalhu_place', eventId: 'shalmaneser_kalhu', at: 0 },
  { lineId: 'kar_tukulti_ninurta_place', eventId: 'kar_tukulti_ninurta', at: 0 },
  { lineId: 'kidin_hutran_babylon_place', eventId: 'kidin_hutran_babylon', at: 0 },
  { lineId: 'kanesh_karum_place', eventId: 'kanesh_karum', at: 0 },
  { lineId: 'kanesh_karum_place', eventId: 'kanesh_karum', at: 1 },
  { lineId: 'anitta_hattusa_place', eventId: 'anitta_hattusa_1700', at: 0 },
  { lineId: 'hammurabi_larsa_place', eventId: 'hammurabi_larsa', at: 0 },
  { lineId: 'hammurabi_mari_place', eventId: 'hammurabi_mari', at: 0 },
  { lineId: 'hammurabi_code_1750_place', eventId: 'hammurabi_code_1750', at: 0 },
  { lineId: 'thutmose_mitanni_place', eventId: 'thutmose_mitanni', at: 0 },
  { lineId: 'mursili_babylon_march', eventId: 'mursili_babylon', at: 0 },
  { lineId: 'mursili_babylon_march', eventId: 'mursili_babylon', at: 1 },
  { lineId: 'per_ramesses_kadesh_1274', eventId: 'kadesh_1274', at: 0 },
  { lineId: 'per_ramesses_kadesh_1274', eventId: 'kadesh_1274', at: 1 },
  { lineId: 'kadesh_treaty_1258_place', eventId: 'kadesh_treaty_1258', at: 0 },
  { lineId: 'idrimi_alalakh_place', eventId: 'idrimi_alalakh', at: 0 },
  { lineId: 'saushtatar_ashur_place', eventId: 'saushtatar_ashur', at: 0 },
  { lineId: 'shalmaneser_mitanni_place', eventId: 'shalmaneser_mitanni', at: 0 },
  { lineId: 'israel_stele_1208_place', eventId: 'israel_stele_1208', at: 0 },
  { lineId: 'shamshi_adad_mari_place', eventId: 'shamshi_adad_mari', at: 0 },
  { lineId: 'ahmose_hyksos_march', eventId: 'ahmose_hyksos', at: 0 },
  { lineId: 'ahmose_hyksos_march', eventId: 'ahmose_hyksos', at: 1 },
  { lineId: 'suppiluliuma_karkemish_place', eventId: 'suppiluliuma_karkemish', at: 0 },
  { lineId: 'hattusili_hattusa_place', eventId: 'hattusili_hattusa_1650', at: 0 },
  { lineId: 'akhenaten_amarna_place', eventId: 'akhenaten_amarna', at: 0 },
  { lineId: 'akhenaten_amarna_place', eventId: 'akhenaten_amarna', at: 1 },
  { lineId: 'tukulti_babylon_place', eventId: 'tukulti_babylon_1225', at: 0 },
  { lineId: 'rim_sin_isin_place', eventId: 'rim_sin_isin', at: 0 },
  { lineId: 'rim_sin_isin_place', eventId: 'rim_sin_isin', at: 1 },
  { lineId: 'seti_kadesh_place', eventId: 'seti_kadesh', at: 0 },
  { lineId: 'senusret_semna_place', eventId: 'senusret_semna', at: 0 },
  { lineId: 'ashur_uballit_babylon_place', eventId: 'ashur_uballit_babylon', at: 0 },
  { lineId: 'uluburun_1320_place', eventId: 'uluburun_1320', at: 0 },
  { lineId: 'dur_kurigalzu_place', eventId: 'dur_kurigalzu', at: 0 },
  { lineId: 'tutankhamun_memphis_march', eventId: 'tutankhamun_memphis', at: 0 },
  { lineId: 'tutankhamun_memphis_march', eventId: 'tutankhamun_memphis', at: 1 },
  { lineId: 'code_hammurabi_place', eventId: 'code_hammurabi', at: 0 },
  { lineId: 'untash_dur_unash_place', eventId: 'untash_dur_unash', at: 0 },
  { lineId: 'seqenenra_avaris_place', eventId: 'seqenenra_avaris', at: 0 },
  { lineId: 'kamose_kush_place', eventId: 'kamose_kush', at: 0 },
  { lineId: 'kamose_hyksos_march', eventId: 'kamose_hyksos', at: 0 },
  { lineId: 'kamose_hyksos_march', eventId: 'kamose_hyksos', at: 1 },
  { lineId: 'burna_buriash_egypt_place', eventId: 'burna_buriash_egypt', at: 0 },
  { lineId: 'zimri_lim_mari_place', eventId: 'zimri_lim_mari', at: 0 },
  { lineId: 'telipinu_edict_place', eventId: 'telipinu_edict', at: 0 },
  { lineId: 'amarna_letters_place', eventId: 'amarna_letters', at: 0 },
  { lineId: 'hammurabi_eshnunna_place', eventId: 'hammurabi_eshnunna_1762', at: 0 },
  { lineId: 'hammurabi_accession_place', eventId: 'hammurabi_accession_1792', at: 0 },
  { lineId: 'hatshepsut_punt_place', eventId: 'hatshepsut_punt_expedition', at: 0 },
];
