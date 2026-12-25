import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const granicus334: EraEvent = {
  id: 'granicus_334',
  date: '-334',
  precision: 'year',
  title: 'Battle of the Granicus',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Persia'],
  figures: ['alexander_iii'],
  note: "The year 334 BC, Alexander’s defeat of the Persian satraps at the Granicus, the modern Biga, is shared. Memnon of Rhodes is named on both sides of the tradition. Spring is specified in the campaign sketch. Abydus, Dascylium and the cavalry dispositions are in the battle narrative, as are the wide ranges for Persian strength and the low Macedonian loss of about 115. Cleitus’s rescue of the king, the probable massacre of the mercenaries, and the unfought captures of Sardis and Ephesus are in the Livius account. No single month is agreed.",
  mapNote: 'The main army was shipped from Sestos to Abydus, and in 334 BCE Alexander fought the Persian satraps at the Granicus, now the Biga.',
  levels: {
    primary: {
      cause: "In 334 BC Alexander led a Macedonian army across into Asia to fight the Persian king, and the local Persian commanders chose to stop him at a river.",
      what: "At the Granicus, now called the Biga, in north-western Turkey, his soldiers forced the crossing and beat the satraps’ army.",
      consequence: "The victory opened the roads of western Asia Minor. Cities that might have resisted found the field army gone, and the invasion could continue south.",
    },
    secondary: {
      cause: "Philip’s old quarrel with Persia, and the league he had forced on the Greek cities after Chaeronea, gave his son a formal banner. Alexander joined the vanguard already in Asia and marched for the Troad. The satraps, Memnon of Rhodes among them, decided to defend the Granicus crossing on the road from Abydus toward Dascylium rather than trade space for time.",
      what: "Persian cavalry was drawn up along the bank, Memnon and Arsames on the left, Arsites with Paphlagonians, Spithridates with Hyrcanians. Alexander’s horse went into the water and fought a short melee on the far side, in which Clitus saved the king’s life. Infantry lines met while that cavalry fight was still undecided, and the Persian hope of taking the phalanx from two directions died. Greek mercenaries in Persian pay held out longest.",
      consequence: "The satrapal field force was destroyed. Sardis and Ephesus fell without a fight, and Dascylium and Gordium lay open. Alexander met no serious check until the Persian fleet showed itself at Miletus. Half of Asia Minor had changed hands in the strategic sense: the invader, not the satraps, now chose the next battlefield.",
    },
    university: {
      cause: "Lendering dates the inevitability of the war to Persian support for Perinthus in 340, and he notes that Artaxerxes III’s death and the shaky succession of Arses left the empire distracted by revolts in Babylonia, Egypt and Armenia just as Parmenion’s advance guard was already across the Hellespont. Granicus is therefore the first field action of a campaign whose political pretext was older than Alexander’s reign. Memnon’s presence matters because a Rhodian professional, not a royal army under Darius, was the brain available to the satraps.",
      what: "Modern criticism of the Persian total turns on the mercenary figure. An encirclement that killed or captured a few thousand Greeks is plausible. The same manoeuvre against 20,000 mercenaries is not, and a very large hostile army sorts badly with only about 115 Macedonian dead, 85 of them cavalry and 30 infantry. Published ranges therefore run from 14,000 to 40,000 overall, cavalry 10,000 to 20,000, other infantry from none up to 16,000, and Greek hirelings at 4,000 or 5,000. Lendering’s battle-piece has the horse-fight brief, Clitus intervening, and the hirelings probably massacred at the end. A different count allows 1,000 Persian cavalry killed, 2,000 to 3,000 mercenaries killed, and 2,000 prisoners.",
      consequence: "Operational effect is less disputed than the butchers’ bill. The southern road opened. Sardis and Ephesus taken without fighting, Dascylium and Gordium uncovered, and the first real stop at Miletus when a fleet appeared, describe a collapsed regional defence rather than a fighting withdrawal. Darius was still free to raise a royal host. What he could not do was pretend that the satraps of Asia Minor still possessed a field army on the Granicus line.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Granicus",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/granicus/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A young king from the north crossed into a foreign land. Enemy riders waited by a stream.",
    what: "He charged the waiting horsemen. His fighters broke their line beside the water.",
    consequence: "The riders fled. The young king could march farther across the wide country.",
  },
};

export const issus333: EraEvent = {
  id: 'issus_333',
  date: '-333-11-05',
  precision: 'day',
  title: 'Battle of Issus',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Persia'],
  figures: ['alexander_iii', 'darius_iii'],
  note: "Alexander’s defeat of Darius III at Issus in 333 BC, opening Phoenicia and Egypt, is shared. The day is given as 5 or 6 November, so a single date of the 5th is sharper than the pair. Ancient Persian totals of 250,000 to 600,000 contrast with a modern estimate of 108,000 to 158,000. The Pinarus deployment, with Greek hoplites in a second line against beach cavalry, is set out by Livius. The capture of Sisygambis and the royal women, and the escape of about 8,000 mercenaries toward Tripolis, are in the battle narrative.",
  mapNote: 'Issus is the place in southern Turkey, near Dörtyol, where Alexander defeated Darius III on 5 November 333 BCE.',
  levels: {
    primary: {
      cause: "Darius III brought the royal Persian army to stop Alexander’s invasion, and in November 333 BC the two kings met at Issus in southern Anatolia.",
      what: "Alexander’s soldiers broke the Persian line. Darius left the field, and his army dissolved behind him.",
      consequence: "The Macedonians held the coast road. Darius’s family, who had travelled with the army, fell into Alexander’s hands, and the king of Persia was no longer between him and the southern sea.",
    },
    secondary: {
      cause: "After the Granicus, Alexander had taken the Aegean shore of Asia Minor and moved through Cilicia. Darius, present in person for a major battle, chose to fight on the Pinarus, where the coastal plain between hills and sea was narrow enough that a huge host was a mixed blessing. Parmenion held the Macedonian left, toward the beach, where enemy horse had room to deploy.",
      what: "On a day in early November the battalions dressed their line as the ground widened, then crossed the stream. Alexander’s right, as at Gaugamela later, was the striking wing. Craterus commanded the infantry on the Greek left. Greek hoplites were posted in a second line to slow Persian cavalry if it broke through along the sand. Sabaces, satrap of Egypt, was killed defending the king. The centre collapsed once Darius turned away.",
      consequence: "Stateira, the queen, her daughters Stateira and Drypetis, and the queen mother Sisygambis were captured and treated with public courtesy. Greek mercenaries who had fought for Persia got away toward Tripolis, and Agis III of Sparta later hired them against Macedon. Phoenicia and Egypt lay open because the royal field army had ceased to exist.",
    },
    university: {
      cause: "Lendering’s campaign frame makes Issus the moment Darius stopped manoeuvring and accepted battle on the Pinarus, after Alexander and Parmenion had already calculated that superior Persian cavalry on the beach would pierce a single line. The remedy was doctrinal: allied and mercenary hoplites in a second rank, able to delay horsemen who had all the sand they needed, while light troops, present in the troop catalogue, are oddly absent from the fighting narrative. The date he allows is 5 or 6 November 333, an uncertainty of one day that does not touch the operational choice.",
      what: "Scale is the loud debate. Ancient enumerations of 250,000 to 600,000, including an Armenian contingent remembered as 40,000 foot and 7,000 horse and a body of 10,000 Immortals, sit far above a modern band of 108,000 to 158,000. The Macedonian compilation is tighter, near 37,000, with 24,000 heavy foot, 8,000 light foot and about 5,100 horse. Whatever the parchment total, the tactical crux was the right-hand cavalry strike against the royal person, the same logic later used at Gaugamela, while Craterus’s infantry and Parmenion’s beach held. It was the first defeat of a Persian royal army with the king himself on the field. Sabaces died in that press.",
      consequence: "Capturing Sisygambis, Stateira and the princesses gave Alexander a propaganda of clemency and a diplomatic hostage set. It did not capture Darius. Eight thousand Greek hirelings reaching Tripolis, and their later enrolment by Agis III, show that the mercenary market survived the rout and could still arm a Spartan revolt in Greece. Strategically, the destruction of the royal host, in Lendering’s verdict, delivered Phoenicia and Egypt. The war would go on into Mesopotamia. The coast, which a fleet needed, would not.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Issus",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/issus/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Two rulers stood where a narrow valley opened onto the sea.",
    what: "The younger ruler’s men smashed the older ruler’s huge host. The older ruler ran.",
    consequence: "The shore path now lay open. Ships and towns along it could not stop him.",
  },
};

export const hydaspes326: EraEvent = {
  id: 'hydaspes_326',
  date: '-326',
  precision: 'year',
  title: 'Battle of the Hydaspes',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Macedon', 'India'],
  figures: ['alexander_iii', 'porus'],
  note: "Both the campaign page and Livius place the victory in May 326, with Alexander and Ambhi of Taxila defeating Porus on the Jhelum. Livius rejects Haranpur and Jalalpur on palaeohydrological grounds and describes the elephant line, Coenus’s encirclement, and Craterus’s crossing. The campaign page gives the wide manpower brackets, the halt on the Beas, and the later Mauryan reading of the battle.",
  mapNote: 'Alexander joined Ambhi of Taxila, then fought Porus on the Hydaspes, the river now called the Jhelum, in 326 BCE.',
  levels: {
    primary: {
      cause: "Porus held the far bank of a wide river and would not let the Macedonian king cross into his land.",
      what: "In May 326 BC Alexander got over the Hydaspes, the stream now called the Jhelum, and beat Porus.",
      consequence: "The win carried his power across that river and deeper into the Punjab, where the campaign did not end at once.",
    },
    secondary: {
      cause: "Raja Ambhi of Taxila had already come in as an ally, so the invader was not alone on the near side. Heavy rain, an early monsoon, and meltwater off the Himalayas turned the channel immensely broad. The prince who refused submission hoped delay would keep that water between the camps.",
      what: "Elephants stood in front of the infantry, chariots on the wings. Companion cavalry and mounted Dahae archers worked the right. When the opposing chariots shifted across to meet them, Coenus rode into the emptied flank and struck the rear. The ground became a surround.",
      consequence: "Craterus brought the holding force over and joined the melee. Nearly all the enemy horsemen were slain. A handful of their infantry got away. The wounded prince gave himself up only after his array was destroyed. A commemorative coin showed a horseman attacking one of those beasts.",
    },
    university: {
      cause: "Where the armies met is a research question, not a pin on a modern town. The likely ford is where the Uttarāpatha crossed, in the neighbourhood of present-day Jhelum. Haranpur and Jalalpur, further downstream, have been proposed and then rejected: palaeohydrological work finds the watercourse did not run by those sites until the eighth century CE. A fight on a river that later wandered cannot be glued to every traditional village that now claims it. The monsoon timing, early in May, matters because the same flood that shielded one defender also dictated where a surprise passage was even possible.",
      what: "Headcounts vary too widely to pretend to precision. One modern bracket puts the invaders at 45,000 to 47,000 in all, about 40,000 on foot and 5,000 to 7,000 horse, with extra mounted men sometimes assigned to the officer left behind on the opposite shore. The Indian total is stretched from 22,000 to 54,000, the walking portion alone from 20,000 to 50,000. Plutarch’s remark that this last combat took the edge off Macedonian courage is a judgement about morale, not a census. Metal protection on the Indian side was scarce, and swords faced the sarissa at a disadvantage. Greek narrators still praise the loser’s bravery and note that he answered moves rather than seizing the initiative.",
      consequence: "The political sequel outran the afternoon’s killing. Annexation took in most of the Punjab from this river to the Hyphasis, the Beas. The eastward push aimed at the Ganges and stopped in 326 BC when weary troops refused to go further, after nearly eight years in the field. That refusal is remembered as the moment their appetite for India failed. Under the later Mauryas, Kautilya treated the fight as a lesson in training before combat, and Chandragupta kept a standing army. Chariot corps, so visible in this encounter, became marginal in that newer military order.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Hydaspes",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/hydaspes/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A proud raja waited beyond a swollen stream with huge beasts. The young king waded anyway.",
    what: "He fooled the raja and struck at dawn. The great beasts could not save the raja’s line.",
    consequence: "The raja yielded on the muddy shore. The young king kept the win beside that stream.",
  },
};

export const alexanderDeath323: EraEvent = {
  id: 'alexander_death_323',
  date: '-323-06-11',
  precision: 'day',
  title: 'Death of Alexander',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Macedon'],
  figures: ['alexander_iii'],
  note: "The astronomical diary, as cited for the death, puts it in Nebuchadnezzar’s palace at Babylon between the evenings of 10 and 11 June 323 BCE, at the age of 32. Livius has the illness begin at the end of May and the death on 11 June, after Chaldaean warnings tied to an eight-year omen from Gaugamela, and names Arridaeus and then Roxane’s son Alexander as successors. Fever, strychnine, liver disease, and a Cyropolis neck injury remain competing explanations, none of them secure.",
  mapNote: 'Babylon is the city where Alexander the Great died in June 323 BCE, after his return from the east.',
  levels: {
    primary: {
      cause: "In 323 BC the conqueror was back in Babylon, still master of the empire he had won across Asia.",
      what: "He sickened in the palace and died there in June of that year, about thirty-two years old.",
      consequence: "Macedonians in the city wept, and the realm he had ruled was suddenly without him.",
    },
    secondary: {
      cause: "Chaldaean astronomers warned him not to come inside, citing an eight-year limit read from the Gaugamela portent. He ignored them. Ships and soldiers were mustering for an Arabian voyage. Oriental court ritual, adopted so the new lands could be governed, had already strained relations with his officers, Macedonian and Greek alike.",
      what: "Illness came at the close of May. Soon afterwards his life ended. His brother Arridaeus was left to succeed. A few weeks later Roxane bore a son given the father’s name. Grief was not confined to the camp: the mother of Darius III, Sisygambis, killed herself when she heard.",
      consequence: "Achaemenid subjects were made to shave their heads. Local residents mourned alongside the soldiers. The succession of a royal brother, with an infant heir still unborn at that hour, stored up the quarrels of the next generation. No adult son of his body stood ready in the throne room.",
    },
    university: {
      cause: "The Babylonian astronomical diary places the death in the palace of Nebuchadnezzar II, between the evening of 10 June and the evening of 11 June 323 BCE, at the age of 32. Another formulation in the same discussion says he expired on 10 June after 12 to 14 days of fever, possibly an infectious disease. In February 323 he had ordered the forces to prepare the march up to the city. Spring found ships and men gathering there despite the priests’ fear. Regnal years running from 336 to 323, with birth in 356, simply show how short the reign was.",
      what: "Cause of death is a thicket of retrodiagnosis. Alcoholic liver disease and poisoning by strychnine have been proposed, with little data behind either. Andrew N. Williams and Robert Arnott argue that inability to speak in the last days followed a neck injury taken at the siege of Cyropolis, a wound years older than the final fever. Other non-infectious explanations have been offered as well. None commands agreement. The clinical picture in the ancient report is chiefly a fever lasting the better part of a fortnight, ending in a man who could no longer address his companions.",
      consequence: "The corpse, reports say, began to decompose six days afterwards, a detail used to stress the season’s heat and to feed later legend. Mourning ritual differed by community: compulsion on former Persian subjects, open weeping among soldiers and townspeople. What the diary establishes is the place and a narrow window of hours. What it does not establish is a pathogen, a poison, or a political murder. The planned voyage toward Arabia ended with him. So did any chance that one voice would still settle the succession.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Death_of_Alexander_the_Great",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/alexander-the-great/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "The famous conqueror lay sick inside his chosen capital. He wore the crown there.",
    what: "He stopped breathing in early summer. Some say the day was the eleventh.",
    consequence: "No heir was ready to govern. His chiefs quarrelled over the huge realm.",
  },
};

export const corupedium281: EraEvent = {
  id: 'corupedium_281',
  date: '-281',
  precision: 'year',
  title: 'Battle of Corupedium',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Asia'],
  figures: ['seleucus_i', 'lysimachus'],
  note: "The battle summary places Corupedium in 281 BC near Sardis and says Seleucus won and Lysimachus died, naming Memnon of Heraclea for the javelin thrown by Malacon. Livius dates the meeting to February 281, gives the kings’ ages as seventy-seven and eighty, and traces the war to the murder of Agathocles and Lysandra’s flight, after the Halys frontier drawn at Ipsus.",
  mapNote: 'Corupedium was fought near Sardis in western Turkey, where Seleucus defeated and killed Lysimachus in 281 BCE.',
  levels: {
    primary: {
      cause: "Two of Alexander’s ageing successors brought their hosts together in western Asia Minor.",
      what: "In 281 BC Seleucus defeated Lysimachus on the field of Corupedium and survived the day.",
      consequence: "Lysimachus was killed in the fighting, and Seleucid power gained the mastery of Anatolia.",
    },
    secondary: {
      cause: "The Thracian ruler had held his European realm for decades and, since Ipsus, the lands west of the Halys, and he had lately taken Macedon as well. His partner in the east ruled a dominion that still felt like the old Persian dominion, peoples used to one crown. The coastal collection of cities and veterans did not. A family crime supplied the opening.",
      what: "Years earlier he had married Nicaea. The heir Agathocles was later put to death by his own parent. The widow Lysandra fled at once and asked the eastern monarch to intervene, offering a pretext to set her child on the European throne. In the cold season that followed he invaded the Asian possessions, reclaiming country that had once been Achaemenid.",
      consequence: "The younger of those two old men prevailed. Mastery of the peninsula, added to Syria and the east, was the reward he had waited for since the division along the river. A grip on the whole peninsula is the result recorded for the victory. The loser’s fall ended his house’s hold on Europe and the far shore alike.",
    },
    university: {
      cause: "Almost nothing of the tactics survives. Memnon of Heraclea, in his history of Heraclea Pontica, says the losing monarch was slain by a javelin thrown by Malacon, a Heracleian soldier serving the victor. Beyond that missile, the formations, the headcount, and the hour are blank. A clash so decisive, handing the peninsula’s rule to the Seleucid crown, is known mainly as a death notice. That disproportion is itself the historical problem: a change of imperial ownership with no recoverable deployment.",
      what: "Lendering’s reading is structural. One kingdom was essentially a continuation of the imperial Persian order, and its peoples felt they belonged together. The other kingdom joined coasts and garrison settlements that guarded a strong sense of separateness. Such a realm could be waited out until a dynastic shock made intervention look rightful. The shock came. The response was an invasion, in the cold months at the turn of 282 and 281, aimed at taking back inland provinces that had once sat under the Great King. Reuniting those provinces, not a private feud alone, explains why an aged ruler risked a pitched encounter.",
      consequence: "Modern pinning puts the plain near Sardis, today’s Sart in the Manisa district, which agrees with a west-Anatolian setting without recovering the lost manoeuvres. February 281 is the month given for two commanders aged seventy-seven and eighty. The year 281 and the killing of the Thracian ruler are the points that do not depend on that month. Seleucid mastery of Anatolia is the stated prize. Within a short time the victor himself would be murdered by a guest, but that later crime lies outside the day on the plain. The importance of the field is the end of the two-king balance left from the previous settlement, not a school for generals.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Corupedium",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/corupedium/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A pair of old kings once served the same dead hero. They gathered fighters on a wide plain at sunset.",
    what: "The Asian king won. The other king died on that plain.",
    consequence: "One crown survived the clash. The slain king’s lands would not stay his.",
  },
};

export const raphia217: EraEvent = {
  id: 'raphia_217',
  date: '-217-06-22',
  precision: 'day',
  title: 'Battle of Raphia',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Ptolemaic Egypt', 'Seleucid Empire'],
  figures: ['ptolemy_iv', 'antiochus_iii'],
  note: "The battle article dates Raphia to 22 June 217 BC near Rafah, in the Fourth Syrian War, and records a Ptolemaic victory that decided Coele-Syria: about 75,000 with 73 elephants against about 68,000 with 102, and Seleucid losses far higher. It also describes the Memphis decree of November 217 in Greek, hieroglyphic, and demotic. Polybius’ fifth book, in the Perseus chapter list, traces the war through Ptolemy’s weakness, Antiochus’s attack, army reform, the pass at Porphyrion, and the rival claims, without repeating that dated tally.",
  mapNote: 'Raphia is the battlefield near Rafah where Ptolemy IV defeated Antiochus III on 22 June 217 BCE.',
  levels: {
    primary: {
      cause: "Antiochus III pushed his claim on Coele-Syria while Ptolemy Philopator still looked a weak king in Egypt.",
      what: "Egypt trained fresh soldiers and reformed its army, then the two kings met to settle who would hold that land.",
      consequence: "Egyptian troops stood in the line for Coele-Syria, and the campaign turned on their king’s right to keep it.",
    },
    secondary: {
      cause: "The Seleucid crown had been encouraged to attack the disputed province and to treat the Egyptian court as too feeble to answer. Rival claims, not a border skirmish, were what the two monarchs brought into the field.",
      what: "Before the clash, instructors drilled a new native levy and the pharaoh’s army was reformed so that it could stand opposite a host that already included a large elephant arm. The fight itself awarded the day to Ptolemy and denied Antiochus a completed conquest.",
      consequence: "Keeping Coele-Syria did more than redraw a frontier. Men levied inside Egypt had carried a royal victory, and the court would later have to live with the political weight of those same soldiers.",
    },
    university: {
      cause: "Polybius sets the origin of this Syrian war in the weakness of Ptolemy Philopator and in advice that Antiochus should strike Coele-Syria. The narrative then moves through the capture of Seleucia, an invitation from Theodotus, an invasion, winter quarters, and the forcing of the coastal pass at Porphyrion before the kings’ claims were brought to a decision. The strategic aim was not a raid. It was to finish a conquest that earlier Syrian wars had left unfinished.",
      what: "Training and reform are the hinge of the Egyptian recovery. A kingdom that had relied on Macedonian settlers put native infantry into a pitched line and accepted the cost of matching a Seleucid elephant corps. On 22 June 217 BC, near Rafah, that reformed line won. The battle article’s roll gives Ptolemy about 75,000, with 73 elephants, against about 68,000 and 102 elephants, and a butcher’s bill far heavier on the Seleucid side. The scale is that of a royal battle in the Hellenistic world, not a figure fit to be pressed into a payroll.",
      consequence: "Victory at Raphia fed a change in how the Ptolemaic king was presented. Priests gathered at Memphis in November 217, and the thanksgiving was cut in Greek, hieroglyphic, and demotic. For the first time the Greek text gave Ptolemy full pharaonic honours, a practice that then became normal. Native participation in the fighting, and the financial strain of the war, both pushed Egyptian influence deeper into the administration of the second century.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Raphia",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.perseus.tufts.edu/hopper/text?doc=Plb.%205.79",
      publisher: "Perseus Digital Library",
    },
  ],
  story: {
    cause: "Two kings brought their soldiers to a border fight.",
    what: "The southern ruler’s men beat the northern crowd.",
    consequence: "The southern realm kept the prize. The other king gained no fresh land then.",
  },
};

export const porus: EraFigure = {
  id: 'porus',
  name: 'Porus',
  role: 'Indian ruler',
  country: 'India',
  allegiance: 'India',
  note: 'Both accounts name Porus as the Indian king whom Alexander defeated at the Hydaspes in 326 BCE. One says he was left in power after the battle. The other treats the fight as famous for his elephants.',
  story: 'Alexander overcame him beside the Hydaspes during 326 BCE.',
  bio: {
    primary: 'Porus was the Indian ruler whom Alexander defeated at the Hydaspes in 326 BCE.',
    secondary:
      'Porus ruled the country beyond the Hydaspes and opposed Alexander’s crossing in 326 BCE. Both accounts say the Macedonian king defeated him in battle on that river. One notes elephants in his army. The other records that Alexander asked how he wished to be treated and then allowed him to keep his kingdom. The wording of that exchange is not shared. The life they share is the king who lost at the Hydaspes in 326 BCE.',
    university:
      'Porus is the raja whom both histories place on the south bank of the Hydaspes in 326 BCE, blocking Alexander’s advance into India. A campaign narrative describes swollen water, a secret crossing, and a hard fight against elephants. A battle article equates the stream with the Jhelum and calls the encounter the famous battle of Alexander on that river. Month, night march, and the name Ambhi of Taxila appear on one side only. What both affirm is his command of the force defeated at the Hydaspes in 326 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Hydaspes', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/hydaspes/', publisher: 'Livius' },
  ],
};

export const ptolemyIv: EraFigure = {
  id: 'ptolemy_iv',
  name: 'Ptolemy IV',
  role: 'King of Egypt',
  country: 'Ptolemaic Egypt',
  allegiance: 'Ptolemaic Egypt',
  note: 'One account names him Ptolemy IV Philopator and dates Raphia to 22 June 217 BCE. The other says Ptolemy set out from Alexandria with seventy thousand infantry and seventy-three elephants in 217 BCE. Both treat Raphia as his victory.',
  bio: {
    primary: 'Ptolemy IV defeated Antiochus III at Raphia on 22 June 217 BCE.',
    secondary:
      'Ptolemy IV was king of Egypt when the Fourth Syrian War brought him against Antiochus III at Raphia. One account dates the battle to 22 June 217 BCE and calls the outcome a Ptolemaic victory. The other says that in the spring of 217 BCE he marched with a large army, including seventy-three elephants, to decide Coele-Syria in battle. Spring and June are not the same label. The life they share is the king who won at Raphia in 217 BCE.',
    university:
      'Ptolemy IV Philopator is the Ptolemaic king whom both sources place opposite Antiochus in the war for Coele-Syria that ended at Raphia in 217 BCE. A battle history fixes the day in June and credits him with beating the Seleucid host. A Polybius narrative counts his infantry and elephants on the march from Alexandria and treats the clash as the decision of rival claims in the spring campaign. Strengths beyond the elephants are not printed alike. The life both support is his victory over Antiochus at Raphia in 217 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Raphia', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Plb.%205.79', publisher: 'Perseus' },
  ],
};

export const antiochusIii: EraFigure = {
  id: 'antiochus_iii',
  name: 'Antiochus III',
  role: 'King of Syria',
  country: 'Seleucid Empire',
  allegiance: 'Seleucid Empire',
  note: 'Both accounts name Antiochus as the Seleucid king defeated at Raphia in 217 BCE. One lists one hundred and two elephants in his army. The other records his retreat after the loss.',
  bio: {
    primary: 'Antiochus III was defeated by Ptolemy IV at Raphia in 217 BCE.',
    secondary:
      'Antiochus III ruled the Seleucid empire when he fought Ptolemy IV for Coele-Syria. Both accounts set their decisive clash at Raphia in 217 BCE. One says he lost and later asked for a truce to bury his dead. The other counts one hundred and two elephants in his host and describes the spring march to battle. Truce, elephants, and the calendar are not all in both. The life they share is the king beaten at Raphia in 217 BCE.',
    university:
      'Antiochus III, called the Great in later tradition, is the Seleucid monarch whom both narratives oppose to Ptolemy in 217 BCE. A Greek historian has him gather sixty-two thousand infantry, six thousand cavalry, and one hundred and two elephants before the fight. A modern battle article dates Raphia to 22 June and treats his army as the loser in the Fourth Syrian War. Headcounts and the June day are unevenly shared. What both affirm is his command of the defeated side at Raphia in 217 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Raphia', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Plb.%205.79', publisher: 'Perseus' },
  ],
};

const granicus334March: EraLine = {
  id: 'granicus_334_march',
  name: 'Sestos to the Granicus',
  from: '-334',
  to: '-334',
  domain: 'land',
  routeKind: 'march',
  mover: 'Macedon',
  summary:
    'In 334 BCE the greater part of the Macedonian army was shipped from Sestos to Abydus, and the king then fought the Persian satraps at the Granicus, now the Biga.',
  waypoints: [
    { name: 'Sestos', lat: 40.2326975, lng: 26.4225117 },
    { name: 'Abydus', lat: 40.1942959, lng: 26.4112686 },
    { name: 'Biga', lat: 40.2269793, lng: 27.2428365 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Granicus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/granicus/', publisher: 'Livius' },
    { url: 'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_I/Chapter_XI', publisher: 'Wikisource' },
    { url: 'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_I/Chapter_XIII', publisher: 'Wikisource' },
  ],
};

const issus333Place: EraLine = {
  id: 'issus_333_place',
  name: 'Tarsus to Issus',
  from: '-333-11-05',
  to: '-333-11-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'Macedon',
  summary:
    'In 333 BCE Alexander marched his army from Tarsus in Cilicia to Issus, and on 5 November there defeated Darius III.',
  waypoints: [
    { name: 'Tarsus', lat: 36.9164834, lng: 34.895149 },
    { name: 'Dörtyol', lat: 36.835312, lng: 36.227408 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Issus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/issus/', publisher: 'Livius' },
  ],
};

const hydaspes326Place: EraLine = {
  id: 'hydaspes_326_place',
  name: 'Hydaspes',
  from: '-326',
  to: '-326',
  domain: 'land',
  mover: 'Macedon',
  summary:
    'In 326 BCE Alexander led his army and that of his ally Ambhi of Taxila down to the Hydaspes, and crossed it to defeat Porus near the modern Jhelum.',
  waypoints: [
    { name: 'Taxila', lat: 33.7474551, lng: 72.8073364 },
    { name: 'Jhelum', lat: 32.9247256, lng: 73.719388 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Hydaspes', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/hydaspes/', publisher: 'Livius' },
  ],
};

const alexanderDeath323Place: EraLine = {
  id: 'alexander_death_323_place',
  name: 'Babylon',
  from: '-323-06-11',
  to: '-323-06-11',
  domain: 'land',
  mover: 'Macedon',
  summary: 'In June 323 BCE Alexander the Great died in Babylon in Mesopotamia.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Death_of_Alexander_the_Great', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/alexander-the-great/', publisher: 'Livius' },
  ],
};

const corupedium281Place: EraLine = {
  id: 'corupedium_281_place',
  name: 'Corupedium',
  from: '-281',
  to: '-281',
  domain: 'land',
  mover: 'Seleucid Empire',
  summary: 'In 281 BCE Seleucus defeated and killed Lysimachus at Corupedium near Sardis.',
  waypoints: [{ name: 'Sart', lat: 38.4976846, lng: 28.0432623 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Corupedium', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/corupedium/', publisher: 'Livius' },
  ],
};

const raphia217Place: EraLine = {
  id: 'raphia_217_place',
  name: 'Raphia',
  from: '-217-06-22',
  to: '-217-06-22',
  domain: 'land',
  mover: 'Ptolemaic Egypt',
  summary: 'On 22 June 217 BCE Ptolemy IV defeated Antiochus III at Raphia near Rafah.',
  waypoints: [{ name: 'Rafah', lat: 31.2822521, lng: 34.2504867 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Raphia', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Plb.%205.79', publisher: 'Perseus' },
  ],
};

export const tyre332: EraEvent = {
  id: 'tyre_332',
  date: '-332',
  precision: 'year',
  title: 'Siege of Tyre',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Persia'],
  figures: [],
  note: "Arrian gives 400 Macedonian dead, 6,000 to 7,000 defenders killed in the fighting, 2,000 executed, and 13,000 to 30,000 civilians enslaved. Diodorus gives 7,000 killed and 13,000 enslaved. Curtius, whom Livius follows, gives 6,000 fighting men slaughtered in the fortifications, 2,000 crucified on the beach, and 15,000 saved by Sidonians. The shared span is January to July 332 BC. Lendering’s ship totals of 120 to 223 against 80 sit beside those figures.",
  mapNote: 'Tyre, the island city Alexander reached by a causeway built from the mainland in 332 BC; the town lies on the Lebanese coast at the modern city row.',
  levels: {
    primary: {
      cause: "Persia still kept warships after its land army had been beaten, and offshore Tyre was the harbour those ships needed most.",
      what: "In 332 BC the Macedonian king built a mole out to the island and, once friendly crews joined, stormed the place.",
      consequence: "Tyre fell. Large numbers of its people were killed, and Persia lost that naval station on the Levantine coast.",
    },
    secondary: {
      cause: "Azemilcus shut the entrance on an Achaemenid arsenal whose galleys might still have struck back towards Greece. At the outset the besieger lacked hulls of his own, so he could not seal the strait. Timber, rubble, and weary labour replaced any hope of a quick storm.",
      what: "Work gangs thrust a dam across open water while towers and stone-throwers crept forward. Help from Sidon shifted the balance away from the shore. Engines and vessels then moved together against men already exhausted, and Greek soldiers poured inside.",
      consequence: "About six thousand combatants were cut down inside the circuit. Two thousand survivors were nailed along the strand. Kinsmen from that neighbouring port smuggled some fifteen thousand aboard boats and carried them clear. The capture opened the road down into Egypt.",
    },
    university: {
      cause: "The calendar is unusually firm for a Hellenistic operation. Campaign chronology sets the effort in 332, running from January until July, half a year of rations, wages, and engineering strain. Shipping totals repeated by Jona Lendering put the attackers somewhere between 120 and 223 vessels against about eighty defenders. A narrative preserved through Quintus Curtius Rufus cares more about when allied mariners from a neighbouring Phoenician port arrived than about a paper order of battle. Surrender would have abandoned the Persian maritime position along that seaboard, a political price the local ruler would not pay while any relief still seemed possible.",
      what: "The tactical crux was the channel, not a land rampart alone. An artificial embankment had to carry machines high enough for catapult shot. Curtius, drawing on earlier Greek writers in the version John Yardley translated, says the troops rested two days and then advanced the squadron and the machinery together. Their ruler climbed the highest platform, which was packed with artillery. That scene belongs to the final crisis. Earlier attempts had failed, and frustration among the infantry helps explain why the sack became so savage once resistance collapsed.",
      consequence: "Death totals refuse a single ledger. Arrian’s figure is 400 assailants slain during the assault, with defender losses of 6,000 to 7,000 in the fighting, 2,000 executed, and civilians enslaved across a span from 13,000 to 30,000. Diodorus prefers 7,000 dead and 13,000 enslaved, and he speaks of crucifixion. Curtius counts 6,000 fighting men slaughtered within the fortifications, 2,000 hung on crosses along the beach, and 15,000 hidden by relatives who entered beside the victors and remembered a blood tie. Arithmetic stays disputed. Control of that seaboard did not.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Tyre_(332_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/tyre-332-bce",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Enemy boats kept using a rocky offshore town. The young king had no ships.",
    what: "His workmen piled stones into the waves for half a year. Then fighters climbed the ramparts.",
    consequence: "The offshore town was taken. Families died, and enemy boats quit their final cove.",
  },
};

export const gaza332: EraEvent = {
  id: 'gaza_332',
  date: '-332',
  precision: 'year',
  title: 'Siege of Gaza',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Persia'],
  figures: [],
  note: "Livius dates the fall to October 332 after four months, names Batis, and says the male population was killed. The Wikipedia article also places the siege in October 332, records Alexander’s shoulder wound in a sortie, cites Arrian for the mound, and says the women and children were sold. The year is the shared date.",
  mapNote: "Gaza, the mound town on the coastal road between Phoenicia and Egypt, besieged by Alexander in 332 BC; the point sits on the modern city that grew over the ancient mound.",
  levels: {
    primary: {
      cause: "Gaza stood on the coast road into Egypt. After Tyre fell, its Persian commander still refused Alexander entry.",
      what: "In 332 BC the Macedonians raised a mound and brought up engines. The rampart failed, mines opened a breach, and the fortress was stormed.",
      consequence: "The men inside were killed, so no garrison remained to bar the way into Egypt. Alexander could continue south with the coast behind him clear.",
    },
    secondary: {
      cause: "Alexander was moving from Phoenicia toward the Nile once Tyre had fallen. Gaza, crowning a steep tell a little inland, would not surrender. Its Persian governor, Batis, had stocked the place and manned it with Arab mercenaries. Macedonian engineers feared that engines could not bite on masonry set so high.",
      what: "They heaped an artificial ramp even so. When the machines on it could not smash the curtain, mines brought a length of wall down. The defence lasted four months and ended in October 332. During a sortie against the works Alexander was wounded in the shoulder, then the circuit of the ramp was finished and the fortress carried.",
      consequence: "The male inhabitants were put to death, and the women and children were sold. Nothing Persian remained to block the coast. Gaza became the last secure step before the Nile, and the Macedonian army could enter Egypt before that year closed, with Batis’s long resistance spent.",
    },
    university: {
      cause: "Gaza belongs to the operational hinge between the Phoenician siege and the occupation of Egypt. The ancient campaign writers treat it as a fortress on a high mound, provisioned and held by a Persian governor with Arab troops, which is why a field army fresh from Tyre could not simply walk past. Engineering doubts are part of that tradition: the tell looked too steep for ordinary battering. Refusing surrender after Tyre was a political choice as well as a military one, buying Darius time farther east while Alexander was still tied to the coast.",
      what: "The workable method was a ramp, then mines, not a single assault. A synthesis of the campaign gives four months of labour and a fall in October 332. Arrian, cited for the works, records a Gazan sortie against the machines in which Alexander’s shoulder was hurt, after which the mound was carried round the circuit. Curtius and the biographical tradition add the killing of Batis, dragged behind a chariot in imitation of Achilles and Hector. That atrocity tale is not needed to date or to locate the siege. The military result is the breach, the storm, and the death of the male inhabitants.",
      consequence: "With the garrison gone, the Egyptian satrapy had no coastal fortress left in Alexander’s rear. Later argument concerns how much of the cruelty is literary imitation of Homer and how much is report. The sale of the women and children stands in the detailed modern narrative beside the killing of the men. Neither detail changes the strategic yield. October 332 left the road into the Nile valley open, and the Persian defence of the southern Levant ended at this tell rather than at a pitched battle.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Gaza_(332_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/alexander-the-great/alexander-2.7/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "This harbour town blocked the southward march. The man in charge kept the entrance shut.",
    what: "Earth was piled against the rampart. He was hurt. Machines from the last city then broke the wall.",
    consequence: "People inside were slain or traded away. No armed foe stayed behind him on that path.",
  },
};

export const siwa331: EraEvent = {
  id: 'siwa_331',
  date: '-331',
  precision: 'year',
  title: 'Alexander consults the oracle of Ammon at Siwa',
  kind: 'diplomacy',
  fronts: ['africa'],
  countries: ['Macedon', 'Egypt'],
  figures: ['alexander_iii'],
  note: 'Wikipedia places Alexander’s advance on Egypt in later 332 BC and prints that he sacrificed at Memphis and consulted the oracle of Amun-Ra at the Siwa Oasis in the Libyan desert, where he was pronounced the son of the deity Amun; it prints no year for the journey itself. Britannica sends the expedition inland from Paraetonium to the oracle of Amon at Sīwah, calls the journey difficult, and has Alexander return to Tyre in spring 331, which sets the journey in the winter of 332–331. The card uses 331, the year the winter closes. The horned coinage and the son-of-Zeus-Ammon title are on the Wikipedia page only; the priest’s salutation and the secret reply are on the Britannica page only. The 1911 article calls the journey one of the two memorable actions of the winter 332–331 that Alexander spent in Egypt.',
  mapNote: 'Alexander crossed the Libyan desert to the oracle of Ammon at the Siwa Oasis in the winter that closed in 331 BC, and the priest there pronounced him the son of the god.',
  levels: {
    primary: {
      cause: 'Alexander had taken Egypt and needed the Egyptians to accept him as pharaoh. The oldest crown sat at an oracle deep in the desert, and he set out to claim it.',
      what: 'At Siwa the priest of Amun-Ra pronounced him the son of the god. The king asked about the success of his expedition and kept the answer to himself.',
      consequence: 'Alexander afterwards called himself the son of Zeus-Ammon. The desert journey gave his Egyptian crown a religious seal that no battle had supplied.',
    },
    secondary: {
      cause: 'The invasion had reached the Nile in 332 BC and Alexander was welcomed there as a liberator. Yet the title of pharaoh carried a religious weight that no Macedonian victory could supply, and the shrine of Amun-Ra at Siwa, in the Libyan desert, was the place where a king could still be pronounced in the old fashion. The crossing of the sand was long and waterless, and later tradition magnified its hardship.',
      what: 'Wikipedia prints the sacrifice at Memphis first and the pronunciation at Siwa afterwards. Britannica prints the route inland from Paraetonium, the priest’s traditional salutation naming Alexander son of Amon, and a question about the success of the expedition whose answer the king revealed to no one. The two records agree on the shape of the journey and differ on what they print around it.',
      consequence: 'The visit fixed a claim that no battle could fix. After Alexander’s death coins showed him with horns, and the horns of Ammon became a symbol of his divinity. The Greeks read the oracle’s message as one addressed to all pharaohs, and the story that Alexander was the son of Zeus grew from this single winter journey.',
    },
    university: {
      cause: 'The campaign in Egypt began in later 332 BC. Alexander was welcomed as a liberator, but the Egyptian crown required a religious act that a field army could not perform. Siwa lay far to the west in the Libyan desert, and its oracle of Amun-Ra held a dynastic credential older than any Macedonian line. By travelling to it Alexander placed himself inside a succession the desert had already conferred, and the hardship of the crossing, which later writers magnified, became part of the story of his kingship before he turned towards Mesopotamia.',
      what: 'The accounts agree on the shape and differ on the detail. Wikipedia prints the sacrifice at Memphis, the consultation at Siwa, the pronunciation as son of Amun, the later title son of Zeus-Ammon, and coinage showing Alexander with horns after his death. Britannica prints the route inland from Paraetonium, the traditional salutation of a pharaoh, the question about the success of the expedition, and the silence that followed, and it calls the journey difficult and later embroidered with flattering legends. Neither record prints the cost of the crossing in water or in days.',
      consequence: 'The oracle visit turned a conquest into a coronation. Egypt received a pharaoh pronounced by its oldest god, and the Greek world received a king who could be called divine without offence to either tradition. The pronunciation travelled: Zeus-Ammon appeared on coinage after Alexander’s death, and the horns of Ammon became a symbol of his divinity. The incident fed the later story that he was the son of Zeus, which ancient biographers treated as deification. What the journey proved was not military but religious, and it is why the point sits on the map as a destination rather than a battle.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Alexander_the_Great', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Alexander-the-Great', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: 'Alexander needed Egypt to name him pharaoh. The old crown waited in the desert.',
    what: 'He crossed the sand to Siwa. The priest of Ammon called him the god’s son.',
    consequence: 'The king now claimed divine parentage. His Egyptian crown gained a blessing no army gave.',
  },
};

export const persianGate330: EraEvent = {
  id: 'persian_gate_330',
  date: '-330',
  precision: 'year',
  title: 'Battle of the Persian Gate',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Macedon', 'Persia'],
  figures: [],
  note: "Livius places the defeat in the first days of 330 BCE, the entry to the palace in the last days of January, and the burning four months later, and says Ariobarzanes escaped and was killed before Persepolis. The battle page dates the action to 330 BC, names Youtab among the dead, and sets 17,000 picked attackers against Arrian’s 40,000 infantry and 700 cavalry or a modern estimate of 700 to 2,000. Speck’s topographical study and Koch’s work on the Persepolis tablets underlie the route through the Zagros.",
  mapNote: 'The pass in the road from Susa up into Persis where Ariobarzanes held Alexander for a month; the article prints the coordinates of the defile itself.',
  levels: {
    primary: {
      cause: "Persepolis still lay beyond a high trail, and the men of Persis meant to block the invader before he reached the palace.",
      what: "In 330 BC Alexander forced the pass into Persis. The commander who held that narrow defile was defeated on the spot.",
      consequence: "He died before he could regain Persepolis, and Macedonian troops occupied the palace city soon afterwards.",
    },
    secondary: {
      cause: "After Gaugamela the marcher took Babylonia and Elam and wanted the highland province before winter. A Royal Road ran from Susa towards the ceremonial capital and Pasargadae, but near Haftgel the column split. Parmenion kept to that highway. The king chose a harsher track through the Zagros.",
      what: "Pastoral Uxians who resisted were massacred, and nobody else dared bar the way. The column crossed the Pasitigris at Shushtar, then the Marun, the border stream of Elam and the high country, and came onto the plain north of Yasuj. Ariobarzanes met him there, with Youtab beside the defence.",
      consequence: "Craterus, Ptolemy, and Perdiccas are listed with the assault. The satrap broke clear of the killing yet was cut down before the terrace. The residence was entered on one of the last days of January. Four months afterwards it was burned.",
    },
    university: {
      cause: "Strength is the live argument, and it is not a small one. A picked striking force of 17,000 is the figure tied to Donald Engels’s study of supply and to Shahbazi’s Encyclopaedia Iranica notice on the Iranian noble. Arrian’s total for the men holding the col, 40,000 foot and 700 horse, sits far above modern estimates that shrink the same body to somewhere between 700 and 2,000. The published reckoning calls losses on the attacking side unknown but moderate to heavy, and it treats the defending body as destroyed outright. Those ranges cannot all be true together. Topography of a narrow col makes the larger ancient total especially hard to station, feed, or deploy, which is why recent estimates prefer the smaller band.",
      what: "Henry Speck’s long essay treats the episode as a problem of historiography and topography together, and the published reconstruction is essentially an update of that study. Heidemarie Koch used the Persepolis fortification tablets to trace the Achaemenid courier artery from the lowland seat to the ceremonial centre of the realm. Reading the advance as logistics rather than as a duel explains the divided march: one corps on the made artery, the ruler on the mountain line, hill communities already cowed by slaughter. Where the clash sat along that line is still argued from terrain, not from a single ancient street name. The tablets show a working imperial post, not a battle plan, so the fit between tablet-route and killing-ground stays inferential.",
      consequence: "The fire that later consumed the terrace came months after the entrance, a delay that separates conquest from deliberate destruction. Half of Persia proper is the territorial claim attached to the victory, with the defending body counted as wiped out and the attacking loss left unnumbered beyond a judgement of moderate to heavy. Escape from the col did not become survival. The noble was slain before the city. The uncertain quantity is the defending headcount, ancient myriads against a modern band of a few hundred up to a couple of thousand, and with it any confident picture of how long a blocking force could have stood in the snow.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Persian_Gate",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/persian-gate-330-bce",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "The conqueror left a rich palace. He headed for the old crown city. Guards blocked a tight mountain gap.",
    what: "For weeks the guards stopped every rush. Then the conqueror slipped behind them and burst past.",
    consequence: "The guard captain died short of the crown city. The uphill track stood clear.",
  },
};

export const salamis306: EraEvent = {
  id: 'salamis_306',
  date: '-306',
  precision: 'year',
  title: 'Battle of Salamis (Cyprus)',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Egypt'],
  figures: [],
  note: "This Salamis is the town on Cyprus, not the battle of 480 BC. Livius places Demetrius’s landing in the spring of 306, the defeat of Menelaus, and a naval victory off Salamis after which Menelaus surrendered and Cyprus was lost. The Wikipedia article likewise dates the action to 306 BC off Salamis and names the fleets of Ptolemy and Antigonus. A campaign estimate of 15,000 against 27,000 soldiers is a manpower figure, separate from the warship totals in the encyclopaedia infobox.",
  mapNote: "Salamis on the Cypriot east coast, the ancient town whose harbour stood beside the sea fight of 306 BC; the point sits on the historic site rather than on any claim about where the hulls sank.",
  levels: {
    primary: {
      cause: "After Alexander died, his generals fought over the empire, and Ptolemy held Cyprus as a naval base.",
      what: "In 306 BC Demetrius crossed to the island, shut Menelaus inside Salamis, and destroyed Ptolemy’s relieving fleet offshore.",
      consequence: "Ptolemy escaped to Egypt without that fleet. Menelaus surrendered the city, and the island passed to Antigonus and Demetrius.",
    },
    secondary: {
      cause: "The Fourth War of the Successors began when Antigonus sent Demetrius against the holdings of Ptolemy and Cassander. In spring 306 the son landed on Cyprus, one of Egypt’s richest offshore possessions, without a fight on the beaches. Menelaus, left in command of the island, marched out to meet him.",
      what: "Beaten in the open, Menelaus fell back into Salamis. Demetrius blockaded the town with engines so large that observers set them beside Alexander’s works at Tyre, yet the town did not fall to those machines. Ptolemy then brought a relieving navy. Off the coast Demetrius crushed it before it could join the ships still in the harbour, and Ptolemy fled toward Egypt without rallying his crews.",
      consequence: "Seeing no rescue, Menelaus gave up his soldiers and the island. Cyprus changed masters in a day. Antigonus, waiting in Syria, accepted the royal title when the news came and sent a diadem to his son. The other Successors soon copied that step, and the naval balance of the eastern sea had swung.",
    },
    university: {
      cause: "Diodorus, Plutarch’s Life of Demetrius, and Polyaenus are the ancient narratives behind the reconstruction, and they fix the action in 306 BC off Cypriot Salamis rather than in the Saronic Gulf of 480. The political stake was larger than one harbour. Cyprus fed Ptolemy’s sea power. Losing it after Demetrius had already prised Athens from Cassander left Egypt to face Antigonus alone. Cassander, still repairing his position in Greece, could not come up in time.",
      what: "The outline that survives the source comparison is an unopposed landing, a field defeat of the brother who held the island, a blockade whose machines impressed contemporaries but did not take the town, and then a sea fight decided before the relieving squadron could touch the ships in port. A modern estimate attached to that outline gives the invader about 15,000 soldiers against some 27,000 under the two Ptolemaic commands, which only underlines that the decision was maritime. Inventories of hulls transmitted with the battle do not match that manpower figure and should not be forced into one total. Ptolemy’s flight without gathering his men is the ancient point on which the accounts converge.",
      consequence: "Status changed with the island. Antigonus took the kingship after a staged request at his new capital, Antigonia, and forwarded a diadem to Demetrius. Lysimachus and Seleucus followed, and Ptolemy assumed a royal title in his own right later that season, with an Egyptian coronation afterwards. A fight for Cyprus thus became the moment the Successors stopped pretending to be satraps. The town on the Cypriot coast, not the famous strait, is the Salamis of this year, and the wreck of the relieving navy is what handed the island over.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Salamis_(306_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/concept/diadochi/diadochi-7-the-fourth-diadoch-war-1/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "The dead conqueror’s officers were quarrelling over his lands. One officer used a wealthy isle for raids.",
    what: "That year a huge navy came ashore. It smashed the rescue ships off the shore.",
    consequence: "The loser abandoned his ships. His brother handed over the town, and the isle changed owners.",
  },
};

const tyre332Place: EraLine = {
  id: 'tyre_332_place',
  name: 'Tyre',
  from: '-332',
  to: '-332',
  domain: 'land',
  mover: 'Macedon',
  summary:
    'From January to July 332 BC Alexander blockaded the island city of Tyre, built a causeway to it, and took it after seven months.',
  waypoints: [{ name: 'Tyre', lat: 33.2721211, lng: 35.1964023 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Tyre_(332_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/tyre-332-bce', publisher: 'Livius.org' },
  ],
};

const siwa331Place: EraLine = {
  id: 'siwa_331_place',
  name: 'Siwa Oasis',
  from: '-331',
  to: '-331',
  domain: 'land',
  routeKind: 'site',
  mover: 'Macedon',
  summary:
    'Alexander crossed the Libyan desert to the oracle of Ammon at Siwa, and the priest pronounced him the son of the god.',
  waypoints: [{ name: 'Siwa Oasis', lat: 29.2034664, lng: 25.5192273 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Alexander_the_Great', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Alexander-the-Great', publisher: 'Encyclopaedia Britannica' },
  ],
};

const gaza332March: EraLine = {
  id: 'gaza_332_march',
  name: 'Tyre to Gaza',
  from: '-332',
  to: '-332',
  domain: 'land',
  routeKind: 'march',
  mover: 'Macedon',
  summary:
    'After the storming of Tyre in July 332 BC the Macedonian army marched south along the coast and invested Gaza, whose engines from Tyre breached the walls.',
  waypoints: [
    { name: 'Tyre', lat: 33.2721211, lng: 35.1964023 },
    { name: 'Gaza', lat: 31.5128679, lng: 34.4581358 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Gaza_(332_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Alexander-the-Great', publisher: 'Britannica' },
  ],
};

const persianGate330Place: EraLine = {
  id: 'persian_gate_330_place',
  name: 'Persian Gate',
  from: '-330',
  to: '-330',
  domain: 'land',
  mover: 'Macedon',
  summary:
    'In 330 BC Ariobarzanes of Persis held the defile on the road from Susa to Persepolis for a month before Alexander turned his position.',
  waypoints: [{ name: 'Persian Gate', lat: 30.70833, lng: 51.59861 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Persian_Gate', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/persian-gate-330-bce', publisher: 'Livius.org' },
  ],
};

const susaPersepolis330: EraLine = {
  id: 'susa_persepolis_330',
  name: 'Susa to Persepolis',
  from: '-331',
  to: '-330',
  domain: 'land',
  routeKind: 'march',
  mover: 'Macedon',
  summary:
    'After taking Susa, Alexander took the mountain road into Persis in 330 BC, was held at the Persian Gate, and then reached Persepolis.',
  waypoints: [
    { name: 'Susa', lat: 32.2003687, lng: 48.2489839 },
    { name: 'Persian Gate', lat: 30.70833, lng: 51.59861 },
    { name: 'Persepolis', lat: 29.9351669, lng: 52.8904041 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Persian_Gate', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/persian-gate-330-bce', publisher: 'Livius.org' },
  ],
};


const salamis306Place: EraLine = {
  id: 'salamis_306_place',
  name: 'Salamis (Cyprus)',
  from: '-306',
  to: '-306',
  domain: 'sea',
  mover: 'Macedon',
  summary:
    'In 306 BC Demetrius landed on Cyprus, besieged Salamis, and destroyed the fleet Ptolemy brought to relieve it off that coast.',
  waypoints: [{ name: 'Salamis', lat: 35.1793027, lng: 33.9024929 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamis_(306_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Demetrius-I-Poliorcetes', publisher: 'Britannica' },
  ],
};

export const rhodes305: EraEvent = {
  id: 'rhodes_305',
  date: '-305',
  precision: 'year',
  title: 'The siege of Rhodes fails and its attacker wins a name',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Rhodes', 'Antigonid Macedon', 'Ptolemaic Egypt'],
  figures: [],
  note: "The siege is dated 305–304 BC, with a Rhodian victory, a reported 40,000 men and 170 ships, defenders named Ares and Diognetos, and the Colossus raised afterwards. Britannica dates the unsuccessful siege to 305 and says Demetrius won the title Poliorcetes, the Besieger, from it. Plutarch’s Life is the ancient biography behind the later career: Salamis in 306, Ipsus in 301, the Macedonian kingship in 294, exile in 288, and death in Cilicia in 283.",
  mapNote: 'Rhodes is the place both accounts name, pinned to the modern city row on the island. The siege was an investment of that one place, and no march or approach is shared between the two, so nothing is drawn.',
  levels: {
    primary: {
      cause: "Demetrius, whose father was Antigonus, wanted the island of Rhodes to drop its friendship with Ptolemy of Egypt and take his side.",
      what: "In 305 BC he brought a large force against the walls. The Rhodians held out, and the siege failed.",
      consequence: "The failure clung to his reputation as the Besieger, and the island kept a course of its own.",
    },
    secondary: {
      cause: "Neutrality was the offence. The harbour city had a close tie to the Egyptian satrap, and the attacker meant to break that tie by investment rather than by diplomacy. Antigonid resources included a reported 40,000 men and 170 ships, a scale that marks this as a set-piece among Alexander’s successors.",
      what: "Ares and Diognetos are the defenders named on the spot. Help linked to the Ptolemaic kingdom let the circuit endure through 304 as well as the opening year. The outcome is remembered as a local victory, not a compromise peace.",
      consequence: "From the rubble of abandoned machinery the citizens later raised the Colossus, a giant figure commemorating survival. The prince carried away a surname, Poliorcetes, earned by an assault that did not succeed. The elder monarch would still recall him toward the Asian struggle that killed the older king. Civic government remained its own.",
    },
    university: {
      cause: "Plutarch wrote one of his Lives about this prince, and that biography remains the ancient spine for a career of spectacular near-misses. Before the island operation he had freed Athens from Cassander in 307 and, in 306, crushed a Lagid fleet at Salamis on Cyprus. Those victories explain why a failed city attack could still mint a proud nickname rather than end a reputation. The father, Antigonus Monophthalmus, was trying to rebuild a realm based in Asia. Coercing a neutral maritime republic was part of cutting Ptolemy I Soter out of the Aegean network.",
      what: "Counter-engineering is implied by the naming of an architect among the defenders, a hint that machines on the curtain mattered as much as hoplites. No reliable ancient census of the garrison accompanies the brief modern notices, so a great armada against a civic militia is felt rather than measured. What can be said is that the ramparts did not crack. A colossal statue, financed partly by the sale of abandoned engines, later rose above the port as a monument to endurance. The political message was plain: a republic had outlasted a royal arsenal.",
      consequence: "Recall from Greece threw him into the campaign at Ipsus, where the elder king was killed in 301 and much of the Asian realm fell away. He kept a foothold, retook Athens, and in 294 made himself king of Macedonia, only to be driven out in 288 by Lysimachus and Pyrrhus. Surrender to Seleucus I Nicator in Cilicia followed in 285. Death there came in 283. The island episode sits in that arc as the defeat that named him, sandwiched between the Cypriot naval win and the loss of his father’s realm. It did not make him master of the Aegean, and it did not save the dynasty when the marshals closed in.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Rhodes_(305_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Demetrius-I-Poliorcetes",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Rival heirs quarrelled once the great conqueror was gone. A fierce heir launched ships to bully a sea port.",
    what: "The attack lasted many months. Port folk resisted, helped by the Nile kingdom. At last the ships went home.",
    consequence: "The sea port kept independent rulers. Citizens built a giant bronze figure. The beaten attacker earned a fresh title for pounding ramparts.",
  },
};

const rhodes305Place: EraLine = {
  id: 'rhodes_305_place',
  name: 'Rhodes',
  from: '-305',
  to: '-304',
  domain: 'sea',
  mover: 'Antigonid Macedon',
  summary: 'The Antigonid siege of Rhodes ran from 305 to 304 BC and ended with the besiegers withdrawing.',
  waypoints: [{ name: 'Rhodes', lat: 36.4437233, lng: 28.2273690 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Rhodes_(305_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Demetrius-I-Poliorcetes',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const susaWeddings324: EraEvent = {
  id: 'susa_weddings_324',
  date: '-324',
  precision: 'year',
  title: 'The great marriages at Susa',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Macedon', 'Persia'],
  figures: [],
  note: 'Both accounts place the ceremonies at Susa in 324 BC, one in the spring and one without a season, and both give Alexander and about eighty of his officers Persian brides. The second queen, Parysatis, and the dowries paid to more than ten thousand soldier marriages come through Aristobulus and are reported as a count rather than a census. The account of Opis places that marriage at Susa just before Alexander came to Opis, and the life of Alexander places the feast at Susa in the spring of 324 and the army’s quarrel at Opis in the same year. Susa reuses the row already shipped for the road east to Persepolis; the page marker for Opis lies about twenty kilometres from the ruins row used here.',
  mapNote: 'Susa, the lowland Achaemenid treasury town below the Zagros where the army married in 324 BC, and the stage from which it moved on that year to Opis on the Tigris.',
  levels: {
    primary: {
      cause: 'Alexander had just taken over the Persian empire and wanted Persians and Macedonians to trust one another, so he planned a huge wedding festival.',
      what: 'In 324 BC he held it at Susa. He married Persian princesses, and about eighty of his officers married noblewomen there on the same day. Soldiers who already had Persian wives were given gifts too.',
      consequence: 'Their children would have Persian and Macedonian grandparents, so the two peoples might grow together. After Alexander died, though, most officers left their Persian wives.',
    },
    secondary: {
      cause: 'By 324 BC Alexander had overthrown the Achaemenid empire but still governed it through a small Macedonian elite. He needed Persian nobles to accept him as a legitimate successor of Darius rather than a foreign conqueror, and he needed his own troops, many of whom had already married Asian women, to accept a court that now wore Persian dress and kept Persian ranks. Marrying daughters of Darius and of Artaxerxes III answered both needs at once.',
      what: 'Ancient accounts place the ceremony at Susa in 324 BC. Alexander took Stateira, daughter of Darius, and, in one version, Parysatis, daughter of Artaxerxes III; Hephaestion received Drypetis, Seleucus received Apama, and Ptolemy received Artakama. Bridegrooms sat in order of precedence, brides entered after the toasts and were kissed by each groom, and every couple received a dowry. Over 10,000 Macedonians already married to Asian women had their names enrolled and were given gifts, and the army then moved on to Opis on the Tigris.',
      consequence: 'The unions were meant to produce heirs of both civilizations and to root Macedonian rule in Persian households. In practice few lasted. Within months the army mutinied at Opis over Persian customs and Persian officers, and after Alexander died at Babylon in June 323 BC the commanders set their Persian wives aside, so the settlement collapsed almost as quickly as it had been arranged.',
    },
    university: {
      cause: 'Whether the Susa ceremonies amount to a policy of fusion remains disputed. The arithmetic of the accounts is stubborn: some eighty Companion couples drawn from the most notable Median and Persian houses, alongside a register of more than 10,000 Macedonian soldiers already married to Asian women who were then endowed. A dynastic accommodation requires a handful of unions; the register implies a state recognising a demography already mixed, and one modern account folds the two figures together as though 10,000 couples had married, which shows how easily the numbers merge.',
      what: 'The chronology is firmer than the interpretation. The weddings are dated to 324 BC and placed at Susa, Alexander taking Stateira and, on Aristobulus’ testimony, Parysatis also, with brides assigned to Hephaestion, Seleucus and Ptolemy and precedence observed in Persian fashion. The sequence of towns is equally traceable: the mass marriage at Susa fell just before Alexander came to Opis, where his European troops revolted in 324 BC, and he died at Babylon in June 323 BC. A treatment of the city itself grants only that he married there, without year or number.',
      consequence: 'Interpretation turns on the dowries paid to soldiers. If a deliberate fusion of ruling households was intended, the Opis mutiny measures how little it convinced the army, which resented Persian dress, Persian officers and command posts given to Persians, and conciliation ended in a banquet of 9,000 guests rather than concord. The divorces after 323 BC and the absence of any sustained mechanism for mixed heirs leave the verdict open: Susa can be read as a long programme or as one political settlement, contracted briskly to bind an army that had already taken Asian wives.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Susa_weddings', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Opis', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Alexander-the-Great', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "The conqueror hoped both nations would feel like kin. He arranged a giant party.",
    what: "At the palace he wed royal daughters. Dozens of his captains wed noble girls that afternoon.",
    consequence: "Their babies would share both bloodlines. Afterwards many captains abandoned the brides.",
  },
};

const susaOpis324: EraLine = {
  id: 'susa_opis_324',
  name: 'The army from Susa to Opis',
  from: '-324',
  to: '-324',
  domain: 'land',
  routeKind: 'march',
  mover: 'Macedon',
  summary: 'Alexander married Persian noblewomen at Susa in 324 BC and gave eighty of his officers brides there, then led the same army north-west to Opis on the Tigris, where the veterans refused to go on.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }, { name: 'Opis', lat: 33.0946356, lng: 44.5229272 }],
  sources: susaWeddings324.sources,
};

export const heraclea280: EraEvent = {
  id: 'heraclea_280',
  date: '-280',
  precision: 'year',
  title: 'Pyrrhus breaks the Romans at Heraclea',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Epirus', 'Rome'],
  figures: [],
  note: 'Both families give 280 BC for the battle and both put Tarentum before Heraclea in the same campaign, but they part company on how it began: one dates the Tarentine appeal to 281 and the crossing after it, another lands the king in the spring of 280, and one encyclopaedia periodises the whole war as 281 to 275 while its own battle article says 280. The fight itself is preserved in competing single-day and two-day versions, with the elephants reported as a reserve in one account and nearer the front in another, and those versions are left standing side by side. The field is pinned at the coordinates printed for the battle; the Tarentine stage uses the city row for modern Taranto, which one account equates with Taras.',
  mapNote: 'Tarentum called Pyrrhus to Italy. Heraclea is the Lucanian town where he first broke a Roman army in 280 BC.',
  levels: {
    primary: {
      cause: 'The Greek city of Tarentum was afraid of Rome and asked King Pyrrhus of Epirus to come and help. He crossed the sea to Italy with soldiers and war elephants.',
      what: 'In 280 BC the two armies met near the river Siris by the town of Heraclea. At first the fighting went badly for Pyrrhus, then he sent in his elephants. The Roman horses took fright and the Romans ran away.',
      consequence: 'Pyrrhus won, but many of his own men died too. The Greek cities of southern Italy now sided with him, yet he could not finish the war against Rome.',
    },
    secondary: {
      cause: 'Tarentum, a wealthy Greek colony in the heel of Italy, resisted Roman pressure after a quarrel over ships in the Tarentine Gulf. The Tarentines called on Pyrrhus, king of Epirus, for help, counting on Samnite, Lucanian and other Italian neighbours hostile to Rome. Pyrrhus, short of money and hungry for conquest, landed in Italy in 280 BC with some 25,000 men and twenty elephants.',
      what: 'The consul Publius Valerius Laevinus advanced along the Greek coast while Pyrrhus held the left bank of the river Siris, between Pandosia and Heraclea. Legionaries forced the ford at dawn, Roman cavalry pressed his flank, and after stalling infantry attacks the king released his elephants from reserve. Animals unseen in Italy panicked the horses and completed the rout.',
      consequence: 'Heraclea opened the Italiote Greek cities to Pyrrhus, whose court began to speak of Alexandrian glory, yet the win cost so many officers and soldiers that one more such day would ruin him. The war dragged on through Asculum, Sicily and at last Beneventum, where Rome broke his remaining power in Italy.',
    },
    university: {
      cause: 'Roman garrisons at Rhegium, Croton and Thurii, and a treaty-breaking fleet in the Tarentine Gulf, drove a Tarentine democracy with few chances alone to call in Pyrrhus of Epirus, a king short of cash who owed that city Corcyra and wanted a base for his claims on Macedon. The clock is contested: one modern account periodises the war from 281, another puts the Tarentine appeal in 281 but places the Adriatic crossing, and so the campaign itself, in the spring of 280.',
      what: 'Pyrrhus chose ground on the left bank of the Siris between Pandosia and Heraclea; Laevinus forced the ford, cavalry charged across the river, and phalanx attacks ground to a halt against the legion, with Dionysius and other authorities preserving competing single-day and two-day versions of the same fight. The reserve elephants, new to Italian eyes, scattered the Roman horses and turned a stalled check into a rout.',
      consequence: 'Heraclea gave Pyrrhus the field and, briefly, the Italiote Greeks, but Hieronymus and Dionysius already disagree over whether he lost four or thirteen thousand men, and the later phases, Asculum in 279, Sicily, and Beneventum in 275, show that no southern alliance was won for good. The proverb of the ruinously costly victory belongs to the Asculum tradition and should not be smuggled back into the year 280.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Heraclea', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Pyrrhus_of_Epirus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Pyrrhus', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Pyrrhus/', publisher: 'World History Encyclopedia' },
  ],
  story: {
    cause: "A worried harbour begged a foreign prince for aid. He sailed over with fighters and huge beasts.",
    what: "They clashed beside a stream by a small settlement. The beasts scared the enemy mounts, and the enemy fled.",
    consequence: "The prince triumphed, yet plenty of his fighters fell. Coastal ports joined him, but the struggle dragged on.",
  },
};

const tarentumHeraclea280: EraLine = {
  id: 'tarentum_heraclea_280',
  name: 'Pyrrhus from Tarentum to Heraclea',
  from: '-280',
  to: '-280',
  domain: 'land',
  mover: 'Epirus',
  summary: 'Tarentum called on Pyrrhus of Epirus against Rome, and his army crossed to Italy and marched out to meet the consul Laevinus near Heraclea in 280 BC, where the elephants decided the day.',
  waypoints: [{ name: 'Tarentum', lat: 40.4712427, lng: 17.2432278 }, { name: 'Heraclea', lat: 40.22000, lng: 16.66972 }],
  sources: heraclea280.sources,
};

export const asculum279: EraEvent = {
  id: 'asculum_279',
  date: '-279',
  precision: 'year',
  title: 'Pyrrhus beats Rome at Asculum and loses his army',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Epirus', 'Rome'],
  figures: [],
  note: 'Both accounts give the same year and the same field, and both name the modern village that stands beside it, so the point sits at Ascoli Satriano; one spells the town Asculum, the other Ausculum. The regional label is not shared: the longer article says in its text that the field lay in Lucanian territory while its own table puts the place in Apulia, and the shorter article simply says Apulia. The losses are split inside the longer account too, one ancient tally giving six thousand dead on the king’s side and another more than fifteen thousand, so no single number is stated as fact. Neither account gives a day or a month for the fight, only the year.',
  mapNote: 'Asculum in Apulia, the Daunian town beside the modern village of Ascoli Satriano in Foggia province, where Pyrrhus met the Roman consular armies in 279 BCE.',
  levels: {
    primary: {
      cause: 'Pyrrhus of Epirus had come at Tarentum’s request to fight Rome. After beating the Romans at Heraclea he led his army into Apulia in the spring of 279 BCE, looking for a decisive battle.',
      what: 'He met the Roman armies near the town of Asculum. With war elephants behind a long infantry line he pushed the Romans off the field, but his own losses were very heavy.',
      consequence: 'Pyrrhus is said to have remarked that one more win like it would ruin him. He soon left Apulia for Sicily, and Rome kept fielding new armies.',
    },
    secondary: {
      cause: 'Heraclea in 280 BCE had not finished the war. Cassius Dio says both sides used the winter of 280 to 279 BCE to prepare another campaign. In the spring Pyrrhus invaded Apulia, where plains gave his horse and his nineteen elephants room to work, and many places were captured or gave in. The consuls Publius Decius Mus and Publius Sulpicius Saverrio came upon him near the town of Asculum and encamped directly opposite his camp.',
      what: 'Ancient accounts disagree about the shape of the fighting. Plutarch tells of two days: an attack over broken ground that gained nothing, then a second day on flatter ground where elephants, pikemen and horse together drove the Romans back. Dionysius of Halicarnassus instead describes one long action in which Roman weight broke through the Epirote centre and the fight ended undecided after dark. Plutarch’s version is judged the steadier one, so Pyrrhus is credited with holding the field, at roughly 3,500 dead to his own tally and 6,000 Roman dead.',
      consequence: 'He had won, but the victory ate up officers and veterans he could not replace, while Rome drew on fresh citizens and allies. A well-wisher was told that one more such success over the Romans would leave him utterly ruined, and that saying gave the Pyrrhic victory its meaning. Unable to press the war in Italy, he accepted an invitation from the Greek cities of Sicily and crossed to fight Carthage, leaving his Italian allies aggrieved.',
    },
    university: {
      cause: 'The war opened because Tarentum, the strongest Greek city of the Italian south, hired Pyrrhus of Epirus to resist Roman pressure after the Third Samnite War. He landed in 280 BCE with about twenty-five thousand troops and war elephants and beat a Roman army at Heraclea. That success failed to detach Rome’s confederation, and campaigning stalled into manoeuvre and raid. Cassius Dio records a winter of recruitment in 280 to 279 BCE on both sides. In the spring Pyrrhus shifted the war into Apulia, where Daunian open ground suited cavalry and elephants, and took or received the surrender of a number of communities. The consuls for 279, Publius Decius Mus and Publius Sulpicius Saverrio, brought up a very large force and pitched camp within sight of his near Asculum.',
      what: 'The traditions diverge in ways that matter. Plutarch, working from Pyrrhus’ own commentaries and from Hieronymus of Cardia, describes a two-day action: a first assault across rough ground that achieved nothing, then a second day on open ground where the elephants steadied the line and pikemen, horse and Thessalian cavalry pressed the Romans back toward their camp. Dionysius of Halicarnassus, followed by Dio and Zonaras, prefers a single day in which Roman weight penetrated the Epirote centre and the engagement petered out at nightfall; a patriotic Roman strand even claims a Roman win. Dionysius gives about seventy thousand infantry and eight thousand cavalry per side, figures modern scholars treat as inflated, while Frontinus halves them. Plutarch’s loss figures, 3,505 Epirote and 6,000 Roman dead, are the ones most often quoted.',
      consequence: 'The result mattered less as terrain than as arithmetic. Pyrrhus had spent much of the force he carried across the Adriatic, could not be reinforced from home, and saw his Italian allies cool, whereas Rome replenished what Plutarch compared to a fountain gushing forth indoors. His reported comment that one further victory of this kind would finish him supplied the phrase Pyrrhic victory and its lesson about attrition against a resilient citizen army. Strategically nothing was settled: he turned to Sicily in 278, took most of the Carthaginian island except Lilybaeum, returned to the mainland, lost at Beneventum in 275, and sailed home, leaving Tarentum to fall in 272.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Asculum', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Pyrrhus', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "The same foreign prince was already a winner. He marched into hill country seeking a final clash.",
    what: "Huge beasts waited in the rear of a foot-soldier row. He shoved the enemy from the ground, but his cost was awful.",
    consequence: "He groaned that another such success would wreck him. He departed for a far island. Fresh levies continued forming.",
  },
};

const asculum279Place: EraLine = {
  id: 'asculum_279_place',
  name: 'Asculum',
  from: '-279',
  to: '-279',
  domain: 'land',
  mover: 'Epirus',
  summary: 'In 279 BC Pyrrhus of Epirus defeated the Roman consular armies near Asculum in Apulia, at a cost that made the victory worthless.',
  waypoints: [{ name: 'Asculum', lat: 41.2061199, lng: 15.5616103 }],
  sources: asculum279.sources,
};

export const beneventum275: EraEvent = {
  id: 'beneventum_275',
  date: '-275',
  precision: 'year',
  title: 'Pyrrhus loses Italy at Beneventum',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Epirus', 'Rome'],
  figures: [],
  note: 'Both families date the fight to 275 and put it at the same town, and neither gives a day or a month; a variant year of 276 in the shorter account belongs to the king’s return to Italy, not to this battle. The name of the place is the longer article’s own correction: it was still called Maleventum in 275 and took the name Beneventum when a Roman colony was planted there in 268, while the shorter accounts simply write Beneventum. The outcome is not settled: the longer article records the field as taken but calls the result inconclusive with a Roman strategic victory and notes that some read the day as a draw, while the shorter accounts treat it as a plain defeat that ended the Italian campaign. A popular detail about war elephants being paraded at Rome for the first time is not supported by either account, so it is not stated here.',
  mapNote: 'The battle sits at Beneventum, the settlement then named Maleventum and today Benevento in Campania, where the Roman camp stood near ground rough enough to break a night column and opening into a plain below the rampart.',
  levels: {
    primary: {
      cause: 'Pyrrhus came back from Sicily to relieve his hard-pressed Italian allies, but Rome had rebuilt its levies, and the two consuls of 275 BC held the field in Lucania and Samnium.',
      what: 'He divided his army, slipping one column against the consul Lentulus while leading the rest by night against Manius Curius Dentatus near Beneventum. Lost in the dark among woods and tracks, his men reached the Romans only at dawn, in full view.',
      consequence: 'A panicked elephant herd crashed back through his own lines, and eight beasts were lost. Pyrrhus withdrew, gave up the Italian campaign, and sailed home to Epirus.',
    },
    secondary: {
      cause: 'Pyrrhus had spent three years away, fighting the Carthaginians in Sicily and ruling its Greek cities so harshly that many revolted. While he was gone the Romans wore down the Samnites and recovered ground in the south, and most of those allies stayed away when he crossed back over in early 276 BC. He returned to rescue a collapsing position rather than to win a new one, facing the consuls Lucius Cornelius Lentulus and Manius Curius Dentatus, whose armies operated in Lucania and Samnium.',
      what: 'Dentatus lay encamped near Beneventum, then still called Maleventum, waiting for Lentulus to join him. Wanting battle before that junction, Pyrrhus split his force and marched the larger half by night along wooded, rocky tracks. The column lost cohesion, its torches failed, and it stumbled into view on the heights at daybreak. Dentatus struck the advance guard, captured elephants left in the rear, and drew his men onto level ground, where an elephant charge briefly drove him back to his rampart before camp guards repelled the animals with javelins.',
      consequence: 'Two elephants died and eight more were hemmed in ground with no outlet and taken alive, and the Epirote lines broke in the resulting confusion. Ancient accounts disagree on whether the fighting was a defeat or a draw, and Pyrrhus still commanded a usable force, yet the strategic result was clear. He fell back on Tarentum, abandoned the war in Italy, left a garrison there under his son Helenus, and crossed to Epirus with about eight thousand foot and five hundred horse.',
    },
    university: {
      cause: 'The Epirote king had left Italy in 278 BC for the Sicilian expedition, took most of the Punic interior but failed at Lilybaeum, and antagonised the Greeks whose ships and money he needed. Roman arms went on the offensive in the south between 279 and 276 BC, reclaiming Samnite and Lucanian territory and shrinking his Italian coalition. The epitome of Cassius Dio presents a renewed Tarentine appeal and pressure on the Samnites as the trigger for his return; Plutarch stresses the resentment those Samnites felt at being abandoned. Both the source base and the strategic situation were therefore thinner than they had been in 280 BC.',
      what: 'The narrative depends almost wholly on Plutarch, supplemented by Dionysius of Halicarnassus and Dio, whose surviving fragments are tainted by a literary commonplace making Pyrrhus’s elephants the cause of his own ruin. Strengths remain uncertain: Plutarch gives roughly twenty thousand for Pyrrhus while Orosius and Dionysius inflate him far above the Romans, whom modern estimates place at twenty to twenty-five thousand. The engagement itself followed a failed nocturnal approach through forest and crags, a dawn Roman attack on the Epirote advance guard, and hard fighting on the plain below the camp. A wounded elephant calf reportedly threw the corps into disorder, the trigger for a rout that ancient and modern readers still weigh sceptically.',
      consequence: 'Formally the outcome is contested, with some modern scholars arguing the field was a stalemate, and there is no reliable casualty figure for either side. What is not disputed is the operational end: Pyrrhus retained enough troops to sail home but no basis for continuing the war. He held Tarentum with a garrison under Helenus and Milon, then departed, possibly in autumn 275 or early 274 BC. Rome pressed its advantage at once, and Dentatus went on to a fourth consulship and the subjection of the Lucani. In 268 BC a colony was planted on the site, renamed from Maleventum to Beneventum, an auspicious change that fixed the battlefield on the map for later ages.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Beneventum_(275_BC)', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Pyrrhic_War', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Manius_Curius_Dentatus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Pyrrhus', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Manius-Curius-Dentatus', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "The prince returned from the island to aid suffering friends. The enemy had fresh troops under chiefs picked for a single year.",
    what: "He split his host. A part crept toward a leader after dark. Thickets and paths delayed them until sunrise.",
    consequence: "Terrified animals bolted through his ranks. He quit the peninsula and voyaged to his homeland.",
  },
};

const beneventum275Place: EraLine = {
  id: 'beneventum_275_place',
  name: 'Beneventum',
  from: '-275',
  to: '-275',
  domain: 'land',
  mover: 'Rome',
  summary: 'In 275 BC the Roman commander Manius Curius Dentatus beat Pyrrhus of Epirus near Beneventum, ending his Italian campaign.',
  waypoints: [{ name: 'Beneventum', lat: 41.1295587, lng: 14.7824639 }],
  sources: beneventum275.sources,
};


/**
 * Demetrius Poliorcetes ends the garrison at Athens, -307. Wikipedia 'Demetrius I Poliorcetes'
 * and the Britannica life of him are both cached, and the second is short: only Wikipedia gives
 * the fleet, the garrison commander and Munychia, so the card says which side carries what.
 * Neither page dates a settlement of the city's institutions to 307, so the card claims none.
 */
export const athens307: EraEvent = {
  id: 'athens_307',
  date: '-307',
  precision: 'year',
  title: 'Demetrius ends the garrison at Athens',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Macedon', 'Egypt'],
  figures: [],
  note: 'Both families agree on the year, the man and the result: Demetrius, son of Antigonus I Monophthalmus, took Athens in 307 BC and ended Cassander’s power there, and both give him the sea victory over Ptolemy in 306 BC and a return in 294 BC. Wikipedia is far fuller: it gives the fleet of 250 ships, the garrison stationed under Demetrius of Phalerum, the siege of Munychia, the honours paid to Demetrius as Soter, his marriage to the Athenian Eurydike, and the building work at the city in 307 and 306 BC, so all of that rests on Wikipedia alone. Britannica names only the liberation from the Macedonian Cassander. Wikipedia also frees the city from the power of Cassander and Ptolemy together, while Britannica names Cassander alone, so Ptolemy’s share is left out. Neither page says what government followed in 307 BC: the end of rotation among the council secretaries and of election by allotment is tied to the capitulation of 294 BC, so no settlement of the city’s institutions is claimed.',
  mapNote: 'Athens on the Attic plain, holding a Macedonian garrison until 307 BC, when a fleet came in from the Aegean, the garrison was expelled and Munychia was taken. The road and harbour it commands is the same one Demetrius held again in 294 BC.',
  levels: {
    primary:
    {
      cause: 'Cassander held power over Athens and had soldiers stationed in the city. Demetrius, the son of Antigonus I Monophthalmus, came against it with a fleet out of the war with Ptolemy.',
      what: 'In 307 BC the fleet came in. The governor was driven out, the garrison was expelled, and Munychia was taken after a siege, ending the power Cassander had held over the city.',
      consequence: 'Athens was free of Cassander. The Athenians honoured Demetrius as their Saviour, and in the next year he beat Ptolemy in a great sea fight off Cyprus.',
    },
    secondary:
    {
      cause: 'Demetrius was the son of Antigonus I Monophthalmus, one of the men who carved up Alexander’s empire, and before turning west he had fought Ptolemy along the shores of Cilicia and Cyprus. Cassander kept Athens under a garrison held in the city, and one tradition gives Ptolemy a share in that control. Antigonid business in Greece had to be done from the sea, and in 307 BC a great fleet came in on the Athenian coast.',
      what: 'Demetrius came in with the fleet and drove out the man Cassander had left in charge. Troops held in the city under Demetrius of Phalerum were expelled, and Munychia was besieged and taken, so the year closes with a single deed: the city was free of the power Cassander had built there. The ships are counted at 250, and the effort just before them had gone badly, against Ptolemy I Soter, satrap of Egypt, and against the Nabataeans.',
      consequence: 'The city paid Demetrius extraordinary honours, worshipping him as a guardian god with the name Soter, and he married into an old Athenian family. Building work on the defences followed at once. Nothing is told about a new form of government for the freed city. In the next year he defeated Ptolemy in a great sea fight off Salamis in Cyprus, and his command of the Aegean was made.',
    },
    university:
    {
      cause: 'Athens in 307 BC was an occupied city, and what survives about the ending of that occupation comes in two streams of very different length. The longer one preserves machinery: a governor left by Cassander, troops held in the city under the politician Demetrius of Phalerum, a statement that Ptolemy shared in that control, and a tally of 250 ships arriving after operations against Ptolemy on the coasts of Cilicia and Cyprus. The shorter one gives only the political kernel, that Demetrius the son of Antigonus I Monophthalmus delivered Athens from the Macedonian Cassander in that same year, out of an unhappy season against Ptolemy I Soter, satrap of Egypt, and against the Nabataeans.',
      what: 'The record for the year is concrete rather than general. A fleet reached the Athenian coast; the man Cassander had left in authority was expelled from his post; the occupying troops, commanded by Demetrius of Phalerum, were driven from the city; and the fort of Munychia fell after a siege. What every side states is the bare political fact, that Athens was freed from the Macedonian Cassander in 307 BC. The following year brought the sea battle off Salamis in Cyprus, where Demetrius defeated Ptolemy and his command of the Aegean was made.',
      consequence: 'What came after the release was honour rather than institutions. Demetrius received worship as a tutelary deity and the name Soter; his marriage to Eurydike bound him to a house reputed to descend from Miltiades and lately the widow of Ophellas, Ptolemy’s governor of Cyrene. Fortification work at the city in 307 and 306 BC is counted among the most significant in its history. No constitution is recorded for the freed city: the abolition of rotation among the council secretaries and of election of archons by allotment is attached to the hostile capitulation of 294 BC, so the arrangement made in 307 BC remains unwritten.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Demetrius_I_Poliorcetes', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Demetrius-I-Poliorcetes', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Another boss kept troops inside the marble town. A bold sailor brought warships toward that hold.",
    what: "The ships arrived. The boss fled and the troops were thrown clear. The harbour fort fell after a hard struggle.",
    consequence: "Townsfolk hailed the sailor as their rescuer. The following season he crushed a rival admiral near an island.",
  },
};

export const athens307Place: EraLine = {
  id: 'athens_307_place',
  name: 'Athens',
  from: '-307',
  to: '-307',
  domain: 'land',
  mover: 'Macedon',
  summary: 'A fleet out of the Antigonid war with Ptolemy came in on the Athenian coast in 307 BC; the governor and the garrison Cassander kept in the city were expelled and Munychia was taken, and Demetrius held the city again after a blockade in 294 BC.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: athens307.sources,
};


export const sellasia222: EraEvent = {
  id: 'sellasia_222',
  date: '-222',
  precision: 'year',
  title: 'Antigonus ends the independence of Sparta at Sellasia',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Macedon', 'Sparta'],
  figures: ['cleomenes_iii', 'philopoemen'],
  note: 'The counts belong to writers who were close to the events or well after them: the strength of the invading army is put at 29,200 men by Polybius, the king of Macedon is credited with 20,000 infantry and 1,300 cavalry on the march south, and the survival of 200 out of 6,000 Spartiates is a figure handed down by Plutarch rather than a roll call. The hills the Spartan army held are spelled Evas and Euas in the same telling, and the modern village that carries the name Sellasia stands in Laconia near the pass rather than on the heights themselves. The shorter record names no hills at all, places the fighting north of Sparta in 222 BC, and adds that Cleomenes was dead by 219 BC after an attempted revolt in Alexandria, which agrees with the flight by way of Gythium three years earlier. It also sets the reforms in 227 BC: debts cancelled, land redivided into 4,000 holdings, the Ephorate abolished, the older training restored, a longer pike issued, and the helots and perioikoi left out of the rebuilt society. Only one telling describes the fortified line across the Isthmus of Corinth and the rising at Argos that ended it, so the Isthmus and Argos are not on this road. Both then have Sparta fall to the victor.',
  mapNote: 'Sellasia, on the northern edge of Laconia, where Antigonus broke Cleomenes in 222 BC, and Sparta, the city that then fell to him.',
  levels: {
    primary: {
      cause: 'Cleomenes III of Sparta had beaten the Achaean League in battle after battle, and Aratus of Sicyon called on Antigonus III Doson of Macedon for help.',
      what: 'The two armies met at Sellasia, on the northern edge of Laconia, in the summer of 222 BC. Antigonus carried the two hills the Spartans held and their army was destroyed.',
      consequence: 'A foreign commander occupied Sparta for the first time, and Cleomenes sailed from Gythium into exile in Alexandria.',
    },
    secondary: {
      cause: 'Cleomenes opened the war in 229 BC and beat the Achaeans at Mount Lycaeum and at Ladoceia near Megalopolis, and again near Dyme. He took Pellene, Phlius and Argos, and Aratus asked Antigonus for help on one condition: the fortress of Acrocorinth had to be handed over. The Macedonian army was stopped at the Isthmus of Corinth until Argos rose against Sparta, and Cleomenes fell back into Arcadia. When Antigonus sent his Macedonians home for the winter, Cleomenes sold helots their freedom for money and took Megalopolis by night and razed it.',
      what: 'Cleomenes blocked every pass into Laconia except one and waited at Sellasia with about 20,650 men. Antigonus brought up an army that Polybius puts at 29,200: Macedonian phalangists, Illyrians under Demetrius of Pharos, Galatians, Agrianians, and contingents of Achaeans, Arcadians, Boeotians, Acarnanians and Epirotes. The Spartans held the hills of Olympus and Euas with the Oenous River between them and cavalry and mercenaries on the flat ground. The attack on Euas nearly collapsed until the Arcadian cavalryman Philopoemen charged against orders, the Illyrians cleared the hill and Eucleidas was killed there.',
      consequence: 'Almost the whole Spartan army died; Plutarch says 200 out of 6,000 Spartiates came back. Cleomenes left the field with a handful of companions, took ship at Gythium for Alexandria, and died there after a failed revolt. Antigonus entered Sparta as the first non-Spartan to do so, and Macedon and the Achaean League settled the Peloponnese between them.',
    },
    university: {
      cause: 'The quarrel starts as an Arcadian one. Cleomenes seized Arcadian cities, the Achaeans under Aratus of Sicyon failed to take them back, and the money Ptolemy III of Egypt had paid to the League was switched to Sparta. Antigonus was paid for his intervention with Acrocorinth and revived the league of Philip II under a new name. The war was also a contest of reforms: debts cancelled, land redivided into 4,000 holdings, the ephors abolished with four of five put to death, the older training of youth restored, a longer pike issued, and helots and perioikoi left outside the rebuilt citizen body. The shorter record calls the parallel attempt of Agis IV, dead in 241 BC, the earlier model.',
      what: 'Sellasia lies where the passes out of Laconia narrow, and the Oenous runs between the hills of Olympus and Euas; the Spartan army waited behind barricades and trenches at the one open way. Antigonus attacked both heights at once. On Euas the allied wing was turned in flank and pressed from front and rear until Philopoemen of Megalopolis, disregarding orders, charged with the men who would follow and saved the light infantry from annihilation; Eucleidas, leading the perioeci there, was killed. On Olympus the two phalanxes closed for longer and gave way only when reinforcements from Euas took the Spartans in the flank. The losses are reported as a moral: 200 survivors out of 6,000 Spartiates.',
      consequence: 'A king of Macedon garrisoned Sparta, which had kept its own government for centuries, and Cleomenes, sheltered by Ptolemy Euergetes, was imprisoned by his successor Ptolemy Philopator, escaped, failed to raise a revolt in Alexandria and took his own life. Macedon kept Acrocorinth and its influence in the Peloponnese was restored, and Antigonus was succeeded by his stepson Philip V. The Arcadian who charged at Sellasia spent the following decades making the Achaean League a military power, and he ended Sparta as a separate state.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antigonus-III-Doson', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antigonus-III-Doson', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antigonus-III-Doson', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antigonus-III-Doson', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antigonus-III-Doson', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A bold Spartan lord kept thrashing a union of towns. Its leader begged a highland king for aid.",
    what: "The hosts clashed beside a pair of ridges. The highland king seized both crests. The Spartan host was wrecked.",
    consequence: "A stranger’s soldiers entered his capital. Nothing like that had happened before. The beaten lord fled by ship to a distant city.",
  },
};

export const cleomenesIii: EraFigure = {
  id: 'cleomenes_iii',
  name: 'Cleomenes III',
  role: 'King of Sparta',
  country: 'Sparta',
  allegiance: 'Sparta',
  note: 'The two tellings agree on the defeat and differ on the man. The shorter one gives a reign of 235 to 222 BC, a death in 219 BC, an Agiad descent and a father in King Leonidas II, and treats the reform programme as its subject: debts cancelled, 4,000 new citizen holdings, the Ephorate abolished with four of five ephors executed, the powers of the council probably curtailed, a board of six elders probably introduced, and a longer pike issued to the army, with helots and perioikoi left out of the design. The longer one is a campaign narrative, names the hills and the river, and ends with exile in Alexandria and a death three years after the battle, which lands on the same year. Where the shorter one summarises the early victories as Mount Lycaeum and Ladoceia near Megalopolis, the longer one also counts Dyme as the victory that forced the League to ask for peace.',
  story: "Sparta’s king remade its host, then lost at Sellasia in 222 BC. Macedon’s Antigonus Doson prevailed. Egypt received his closing time.",
  bio: {
    primary: 'Cleomenes III was a king of Sparta who rebuilt its army and its society and then fought the Achaean League. He won battle after battle, was defeated at Sellasia in 222 BC by Antigonus Doson of Macedon, and spent his last years in Egypt.',
    secondary: 'Cleomenes III, of the Agiad house and son of King Leonidas II, held the Spartan throne from 235 to 222 BC. His war with the Achaean League under Aratus of Sicyon began in 229 BC. In 227 he beat the Achaeans at Mount Lycaeum and at Ladoceia near Megalopolis, and the next year he took Mantineia and crushed them again near Dyme; after he took Pellene, Phlius and Argos, Aratus called in Antigonus Doson of Macedon. The reforms of 227 cancelled debts, redivided the land into 4,000 holdings, abolished the Ephorate and restored the older training of youth, with the army drilled in a longer pike.',
    university: 'Cleomenes III is the last Spartan king to try to rebuild the citizen body, and the shorter record measures him against Agis IV, who died in 241 BC. Four of the five ephors were put to death, the powers of the council were probably curtailed, a board of six elders called patronomoi was probably introduced, and the design aimed at a society of aristocrats while leaving helots and perioeci out of it. Antigonus failed to pierce his lines near Corinth in 224 BC, but the rising at Argos put Sparta on the defensive, and the defeat at Sellasia in 222 BC ended Spartan independence. Cleomenes fled to Ptolemy Euergetes in Egypt, was imprisoned by Ptolemy Philopator, escaped, failed to raise a revolt in Alexandria and took his own life, in the shorter record in 219 BC.',
  },
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cleomenes-III', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sellasia', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antigonus-III-Doson', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const philopoemen: EraFigure = {
  id: 'philopoemen',
  name: 'Philopoemen',
  role: 'General of the Achaean League',
  country: 'Achaea',
  allegiance: 'Achaean League',
  note: 'The two tellings disagree about his beginning and his end, and about who taught him: one gives a birth at Megalopolis in 253 BC and a death in 183 BC, the other about 252 BC and 182 BC; the philosophers who trained him are named Ecdemus and Demophanes in one and Ecdelus and Demophanes in the other. Only the longer telling puts him at Sellasia at all, with his horse shot down under him, a javelin wound, and a fight continued behind the enemy lines; the shorter one opens his career with the cavalry command of 210 or 209 BC and says nothing about the battle. The years in Crete are counted as about ten on both sides. The end is told twice in the same shape: Messene rebelled, he was taken after his horse threw him, and he was given poison, after which Polybius carried the urn at his funeral and wrote his life, and Pausanias said Greece ceased to bear good men after him.',
  bio: {
    primary: 'Philopoemen was a general from Megalopolis who served the Achaean League as commander eight times. He fought at Sellasia, where his charge saved the day, and he turned the League into a military power in Greece.',
    secondary: 'Philopoemen was educated by Academic philosophers at Megalopolis and spent about ten years as a mercenary in Crete before returning to Achaea. Elected federal cavalry commander for 210 or 209 BC, he reorganised the horse and beat the Aetolians on the Elean frontier. As general for 208 or 207 BC he introduced heavier Macedonian armour and phalanx tactics and crushed the Spartans under Machanidas at Mantineia in 207 BC. He held the command again in 206 and 201 BC, expelled Nabis of Sparta from Messene and routed him at Tegea, and in a fourth generalship nearly destroyed the army of Nabis near Gythium.',
    university: 'Philopoemen of Megalopolis is the figure around whom the last act of Greek independence is told, and the record of him depends on Polybius, who carried the urn at his funeral and wrote his life, on Plutarch, and on Pausanias, who said that Greece ceased to bear good men after him. At Sellasia he led a cavalry force including men from Megalopolis, and when the Illyrian infantry with him was surrounded he launched his own attack; his horse fell, a javelin wounded him, and he went on fighting behind the enemy lines. The Roman general Flamininus prevented his taking Sparta, but after Nabis was assassinated in 192 BC he incorporated Sparta into the League, abolished its law and its education and pulled down the wall Nabis had built. Dinocrates having encouraged Messene to revolt against the League, he was captured when his horse threw him and was invited to drink poison, an honourable death in the eyes of his time.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Philopoemen', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Philopoemen', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const sellasia222Place: EraLine = {
  id: 'sellasia_222_place',
  name: 'Sellasia to Sparta',
  from: '-222',
  to: '-222',
  domain: 'land',
  routeKind: 'march',
  mover: 'Macedon',
  summary: 'In the summer of 222 BC Antigonus III defeated Cleomenes III at Sellasia, north of Sparta, and the city then fell to the Macedonian king.',
  waypoints: [
    { name: 'Sellasia', lat: 37.1672318, lng: 22.4158544 },
    { name: 'Sparta', lat: 37.0744494, lng: 22.4301778 },
  ],
  sources: sellasia222.sources,
};

export const caudine321: EraEvent = {
  id: 'caudine_321',
  date: '-321',
  precision: 'year',
  title: 'The Romans are trapped at the Caudine Forks',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Samnites'],
  figures: [],
  note: 'Wikipedia dates the trap to 321 BC in the Second Samnite War, says there was no fighting and no casualties, and sends the army from Calatia to the relief of Lucera through the Caudine Forks near Benevento. It places the eastern defile near Arpaia. The 1911 article calls the place Furculae Caudinae, a pass in Samnium, and has the Romans march from Calatia to the relief of Luceria, then find both gorges blocked. It names an entrance by Arpaia and equates Caudium with Montesarchio, allowing a host of as many as 40,000. Wikipedia does not print Montesarchio. The encyclopaedia does not print Lucera, the yoke, or Gaius Pontius. Those stay out of the shared telling. The point is the village of Arpaia, which both accounts name.',
  mapNote: 'Arpaia is the village both accounts name at a defile of the Caudine Forks, where a Roman army marching from Calatia to relieve Luceria was trapped in 321 BC.',
  levels: {
    primary: {
      cause: 'In 321 BC, during the Second Samnite War, a Roman army left Calatia to bring relief to Luceria.',
      what: 'In the Caudine Forks, a pass in Samnium, the enemy blocked the way out. The Romans found the entrance held as well, and the valley was a trap.',
      consequence: 'There was no way of escape. The army that had marched from Calatia was shut inside the pass, and the advance on Luceria stopped.',
    },
    secondary: {
      cause: 'The second war between Rome and the Samnites was still being fought in 321 BC. Roman troops were at Calatia when they set off to relieve a besieged town. The road they chose ran through a narrow pass later called the Caudine Forks, where a plain sat enclosed by mountains.',
      what: 'They entered the valley with no one opposing them and found the far gorge barred. Turning back, they discovered the way they had come was now occupied, and the hills around the plain were held. Furculae Caudinae, the Latin name of that pass in Samnium, had closed on the army.',
      consequence: 'A force that had meant to relieve Luceria could not leave the enclosed ground. The Samnites had the exits. The disaster of 321 BC was this trap in the pass, and the Roman march ended there instead of at the town it had hoped to save.',
    },
    university: {
      cause: 'Samnium’s mountain roads decided the campaign of 321 BC. Rome and the Samnites were in their second war, and a Roman army moved from Calatia toward the relief of Luceria. Between those aims the country narrowed into two gorges with a plain between them, shut in by mountains. The later Via Appia would use that same corridor. The soldiers took the pass and walked into the valley.',
      what: 'Nothing met them at the mouth of the valley. They walked in, reached the further entrance, and found it blocked. The return to the first entrance showed that way occupied too, with the surrounding heights in enemy hands. The pass, the Furculae Caudinae, had become a pen. Mountains enclosed the plain, and the army that had come from Calatia had no second road. Samnium’s hills closed every side.',
      consequence: 'Relief never reached Luceria. The men who had left Calatia remained inside the forks, with every exit denied. The disaster of 321 BC, in the Second Samnite War, was this trapping of a Roman army in the pass. Samnium held them. The march could not go on to the town it had set out to save, and the enclosed valley kept the force that had hoped to get through.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Caudine_Forks', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Caudine_Forks', publisher: '1911 Encyclopaedia Britannica' },
  ],
  story: {
    cause: "War raged between Rome and Samnium in 321 BC. Soldiers marched out from Calatia hoping to save Luceria.",
    what: "Foes sealed both ends of the Caudine Forks. Roman troops were cornered inside a narrow valley.",
    consequence: "Trapped soldiers had zero chance of breaking free. Their rescue mission toward Luceria ground to a halt.",
  },
};

const caudine321Place: EraLine = {
  id: 'caudine_321_place',
  name: 'Arpaia',
  from: '-321',
  to: '-321',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary:
    'In 321 BC a Roman army marching from Calatia to relieve Luceria was trapped in the Caudine Forks at a defile both accounts place by Arpaia.',
  waypoints: [{ name: 'Arpaia', lat: 41.0361265, lng: 14.5469737 }],
  sources: caudine321.sources,
};

export const ecbatana330: EraEvent = {
  id: 'ecbatana_330',
  date: '-330',
  precision: 'year',
  title: 'Alexander takes Ecbatana and its treasury',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Media', 'Persia'],
  figures: ['alexander_iii'],
  note: 'Wikipedia’s article on Ecbatana says that in 330 BC when Darius III faced Alexander the city stood in ruins and that Alexander captured its treasury and looted all the gold and silver decorations of the palace, and it identifies the city with the current city of Hamadan. The archived Britannica article on Ecbatana says the city was taken from the last Achaemenian ruler by Alexander the Great in 330 bce. The 1911 Britannica article on Alexander places the seizure of new masses of treasure at Ecbatana during the pursuit after Gaugamela. The year 330 is the year both modern records give.',
  mapNote: 'Ecbatana, the Median capital and Achaemenid summer residence: the city Alexander entered and from whose treasury he drew vast wealth during the pursuit of Darius. The point marks the citadel mound inside modern Hamadan, the identification the Wikipedia and Britannica articles print.',
  levels: {
    primary: {
      cause: 'Darius had fled north from Babylon, and Alexander pursued him into the old Median heartland.',
      what: 'Alexander entered Ecbatana, which had not been defended, seized its royal treasury, and carried off its gold and silver.',
      consequence: 'The Achaemenid summer capital and its stores passed to Alexander, funding the rest of the campaign.',
    },
    secondary: {
      cause: 'After Gaugamela, Darius III withdrew into the Iranian interior and made Ecbatana, the summer residence of the Persian kings, his base. Wikipedia’s article on the city records that when Darius faced Alexander in 330 BC the city lay in ruins, and that the king had ordered hundreds of hiding places built within it for his treasures.',
      what: 'Alexander took the city without a battle. According to Wikipedia he captured the treasury of Ecbatana and looted all the gold and silver decorations of the palace, and the archived Britannica records the city as taken from the last Achaemenian ruler by Alexander in 330 BC.',
      consequence: 'Ecbatana’s wealth, the store Cyrus had carried off from Astyages two centuries earlier, passed again into conquering hands. The 1911 Britannica prints new masses of treasure seized at Ecbatana during the pursuit, and the city remained an Achaemenid and later Parthian royal residence.',
    },
    university: {
      cause: 'Ecbatana had been the capital of the Medes since Deioces, chosen according to Herodotus in 678 BC, and after Cyrus took it in 550 BC it became the summer residence and treasury of the Achaemenid kings. When Darius III fled from the plain of Gaugamela he withdrew to this interior base, and Wikipedia’s article on the city records that he ordered hundreds of hiding places built within it for his treasures and assets. The city that had changed hands twice, from the Medes to Cyrus and now from Darius to Alexander, was the hinge of the Persian collapse.',
      what: 'The capture reads as an entry rather than a siege. Wikipedia prints that in 330 BC Alexander the Great captured the treasury of Ecbatana and looted all the gold and silver decorations of the palace, while the archived Britannica compresses the event into the statement that the city was taken from the last Achaemenian ruler by Alexander the Great in 330 BC. The 1911 Britannica’s account of the pursuit places new masses of treasure seized at Ecbatana once the occupation of the Median capital was organised, and then the onward chase after Darius.',
      consequence: 'The treasury of Ecbatana solved the pay and supply problems of the invading army and marked the fall of the Achaemenid capital system: Susa, Persepolis, Ecbatana and Babylon opened in turn. The city kept its weight as a royal residence under the Seleucids and became the main mint of the Parthians, and its citadel mound still lies inside modern Hamadan, the identification both modern records print.',
    },
  },
  story: {
    cause: 'Darius fled north. Alexander followed him into Media.',
    what: 'Ecbatana opened its gates. The king’s treasury fell to Alexander.',
    consequence: 'The wealth funded the campaign. The capital passed to the invader.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ecbatana', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Ecbatana', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const halicarnassus334: EraEvent = {
  id: 'halicarnassus_334',
  date: '-334',
  precision: 'year',
  title: 'Alexander besieges Halicarnassus',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Persia'],
  figures: ['alexander_iii'],
  note: 'Wikipedia’s siege article dates the siege to 334 BC in its infobox and places it at modern-day Bodrum in Turkey, with Orontobates and Memnon of Rhodes entrenched in the city and Memnon setting it on fire when it was lost; the Wikipedia article on the city itself prints the capture at the siege of 333 BC. The 1911 Britannica article on Alexander calls Halicarnassus the place where Alexander first encountered stubborn resistance and where Memnon and the satraps of Caria had rallied what land forces Persia still held in the west; it prints no separate year for the siege, which falls within the crossing of 334. The year 334 used here is the one the siege article’s infobox fixes.',
  mapNote: 'Halicarnassus in Caria: the city Memnon held for Persia and Alexander took with his engines, after the Persians set it ablaze in retreat. The point marks the site in modern Bodrum, the equation both the Wikipedia siege article and the city article print.',
  levels: {
    primary: {
      cause: 'Memnon of Rhodes held Halicarnassus for Persia with the land forces the empire still had in the west.',
      what: 'Alexander attacked the city with his siege engines, and when the Persians saw the city was lost they set it on fire and withdrew.',
      consequence: 'Caria opened to Alexander, and the city he took burned much of itself under Memnon’s retreat.',
    },
    secondary: {
      cause: 'When Alexander crossed into Asia in the spring of 334, Memnon of Rhodes gathered what land forces Persia still owned in the west and entrenched himself in Halicarnassus with Orontobates, the Carian satrap, according to the Wikipedia siege article.',
      what: 'Alexander besieged the city. The 1911 Britannica prints that here he first encountered stubborn resistance; the siege article records his engines, Memnon’s catapults answering until the Macedonians fell back, and the city set ablaze by the retreating Persians when it was lost.',
      consequence: 'Halicarnassus fell to Alexander in 334 BC by the Wikipedia infobox, and Caria submitted. The fire Memnon ordered destroyed much of the city, and the siege marked the first hard place the Macedonians had met in Asia.',
    },
    university: {
      cause: 'Halicarnassus was the capital of Herodotus and the home of the Hecatomnid dynasty, whose Mausoleum later gave its name to the word mausoleum; by 334 it belonged to the Persian Empire, and Memnon of Rhodes, a mercenary leader in Persian pay, had made it the rallying place for the land forces the Great King still held in western Asia Minor. The 1911 Britannica prints that at Halicarnassus Alexander first encountered stubborn resistance, and that here Memnon and the satraps of Caria had rallied what land forces yet belonged to Persia in the west.',
      what: 'The siege is the first set piece Alexander fought in Asia. The Wikipedia article prints Orontobates and Memnon entrenched in the city, Alexander’s arrival with his siege train, Memnon’s catapults answering until the Macedonians fell back, and the city set on fire by the retreating Persians when Memnon realised it was lost, the wind spreading the flames through much of the town. The 1911 Britannica gives the same episode without a year, placing it within the campaign of the crossing of 334; the Wikipedia infobox dates the siege to 334 BC, and the city article prints the capture at the siege of Halicarnassus.',
      consequence: 'The fall of Halicarnassus opened Caria to Alexander: Ada of Caria handed him the fortress of Alinda, and the coast cities followed. The city burned in its fall, and its ancient rulers’ memory survived in the Mausoleum; for the map the point stands at modern Bodrum, the equation both Wikipedia articles print and the town row of Nominatim confirms.',
    },
  },
  story: {
    cause: 'Memnon held Halicarnassus for Persia. Alexander came against it.',
    what: 'The engines battered the walls. The Persians set the city on fire.',
    consequence: 'Caria opened to Alexander. The first stubborn place had fallen.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Halicarnassus', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alexander_the_Great', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const hephaestion324: EraEvent = {
  id: 'hephaestion_324',
  date: '-324',
  precision: 'year',
  title: 'Hephaestion dies at Ecbatana',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Macedon'],
  figures: ['alexander_iii'],
  note: 'Wikipedia’s biography of Hephaestion gives his death place as Ecbatana and his death date as autumn 324 BC, and prints that he died suddenly there around age thirty-two and that Alexander was overwhelmed with grief; the 1911 Britannica article on Alexander prints that at Ecbatana the death of Hephaestion for a time plunged Alexander into a passion of mourning, without a year of its own. The autumn of 324 used here is the Wikipedia date.',
  mapNote: 'Ecbatana: the Median capital where Hephaestion, Alexander’s closest companion, died in the autumn of 324 BC. The point marks the same citadel mound inside modern Hamadan as the Ecbatana capture card.',
  levels: {
    primary: {
      cause: 'Hephaestion, second in command of the army, fell ill at Ecbatana during the campaign with Alexander.',
      what: 'He died there suddenly, and Alexander, who loved him above all his companions, was overwhelmed with grief.',
      consequence: 'Alexander mourned him with heroic rites, and the news spread grief through the army as the pursuit of Darius continued.',
    },
    secondary: {
      cause: 'Hephaestion had been Alexander’s companion from youth, his finest captain, and the man in whom the kingship of Asia trusted him rested; the 1911 Britannica’s account of the pursuit and the Wikipedia biography both place his last years at Alexander’s side in the Iranian interior.',
      what: 'At Ecbatana, in the autumn of 324 BC by the Wikipedia infobox, Hephaestion died suddenly around the age of thirty-two. Alexander was overwhelmed with grief; the 1911 Britannica prints that at Ecbatana the death of Hephaestion for a time plunged Alexander into a passion of mourning.',
      consequence: 'Alexander ordered heroic rites for the dead and took the ashes toward Babylon; he himself died eight months later, still planning lasting monuments to Hephaestion’s memory, and the grief at Ecbatana became the sorrow that closed the campaign.',
    },
    university: {
      cause: 'Hephaestion of Pella was not merely Alexander’s friend but his second in command, the officer through whom the Macedonian army was governed in the lands it had conquered, and the man whose shadow lengthened over the whole of the campaign. Wikipedia’s biography prints his death place as Ecbatana and gives the Bosworth citation for the sudden death around age thirty-two; the 1911 Britannica’s narrative of the pursuit places the same death at the Median capital and marks the moment Alexander’s mourning entered the campaign narrative.',
      what: 'The death happened at Ecbatana in the autumn of 324 BC, by the Wikipedia infobox, and the biography prints that Hephaestion died suddenly there around age thirty-two and that Alexander was overwhelmed with grief. The 1911 Britannica prints that at Ecbatana the death of Hephaestion for a time plunged Alexander into a passion of mourning. The ashes were taken to Babylon for heroic rites, and Alexander, the biography prints, was still planning lasting monuments to his memory at his own death eight months later.',
      consequence: 'The mourning at Ecbatana belongs to the closing chapter of the campaign: the army that had followed Alexander from Pella buried its dearest son in the Persian capital system, and the hero rites and the Babylon ashes tied the Macedonian hero cult to the place of the Median kings. Alexander himself died eight months later, and the questions the death of Hephaestion had raised in grief were settled in blood at Babylon.',
    },
  },
  story: {
    cause: 'Hephaestion, Alexander’s closest friend, fell ill at Ecbatana.',
    what: 'He died suddenly in autumn. Alexander’s grief overwhelmed the court.',
    consequence: 'Heroic rites followed. The army mourned its dearest captain.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hephaestion', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alexander_the_Great', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const ecbatana330Place: EraLine = {
  id: 'ecbatana_330_place',
  name: 'Ecbatana',
  from: '-330',
  to: '-330',
  domain: 'land',
  routeKind: 'site',
  mover: 'Macedon',
  summary: 'In 330 BC Alexander entered Ecbatana without a battle, seized the royal treasury, and looted the gold and silver of the palace.',
  waypoints: [{ name: 'Ecbatana', lat: 34.80639, lng: 48.51611 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ecbatana', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Ecbatana', publisher: 'Encyclopaedia Britannica' },
  ],
};

const halicarnassus334Place: EraLine = {
  id: 'halicarnassus_334_place',
  name: 'Halicarnassus',
  from: '-334',
  to: '-334',
  domain: 'land',
  routeKind: 'site',
  mover: 'Macedon',
  summary: 'In 334 BC Alexander besieged Halicarnassus, held by Memnon for Persia, and the city burned when the Persians withdrew.',
  waypoints: [{ name: 'Halicarnassus', lat: 37.0343987, lng: 27.4306510 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Halicarnassus', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alexander_the_Great', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const hephaestion324Place: EraLine = {
  id: 'hephaestion_324_place',
  name: 'Ecbatana',
  from: '-324',
  to: '-324',
  domain: 'land',
  routeKind: 'site',
  mover: 'Macedon',
  summary: 'In the autumn of 324 BC Hephaestion died at Ecbatana, and Alexander, overwhelmed with grief, ordered heroic rites for his companion.',
  waypoints: [{ name: 'Ecbatana', lat: 34.80639, lng: 48.51611 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hephaestion', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alexander_the_Great', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const pyrrhusArgos272: EraEvent = {
  id: 'pyrrhus_argos_272',
  date: '-272',
  precision: 'year',
  title: 'Pyrrhus is killed at Argos',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Epirus', 'Macedon'],
  figures: [],
  note: 'Wikipedia prints that Pyrrhus seized the Macedonian throne from Antigonus II Gonatas in 274 BC, invaded the Peloponnese in 272 BC, and was killed during a street battle at Argos, an Argive soldier’s old mother throwing a tile from a rooftop that knocked him from his horse; the 1911 Britannica prints his life as c. 318–272 B.C., and that at the invitation of a political faction he went to Argos, where, during a fight by night in the streets, he was struck on the head by a huge tile, fell from his horse, and was put to death by one of the soldiers of Antigonus. The year 272 is the year both records give for his death.',
  mapNote: 'Argos: the city where Pyrrhus was killed in street fighting in 272 BC, struck down by a tile thrown from a rooftop and finished by a soldier of Antigonus; the point marks the modern Greek city of the same name.',
  levels: {
    primary: {
      cause: 'Pyrrhus had crossed into the Peloponnese and attacked Sparta, but the attack failed, and the city of Argos was split by factions.',
      what: 'In the street fighting at Argos in 272 BC, Pyrrhus was struck by a tile thrown from a roof, unhorsed, and killed.',
      consequence: 'The king who had beaten Rome lay dead in a Greek street, and Epirus passed back toward the hands of Antigonus.',
    },
    secondary: {
      cause: 'Wikipedia prints that Pyrrhus seized the Macedonian throne from Antigonus II Gonatas in 274 BC and invaded the Peloponnese in 272 BC, and that the Epirote assault on Sparta was thwarted; the Britannica prints that in 273 he was invited into Peloponnesus by Cleonymus to settle the dispute about the royal succession at Sparta by force of arms.',
      what: 'In Argos, the Britannica prints, at the invitation of a political faction, he went to the city and, during a fight by night in the streets, was struck on the head by a huge tile; Wikipedia prints that an Argive soldier’s old mother, watching from a rooftop, threw a tile that knocked him from his horse and broke part of his spine.',
      consequence: 'The Britannica closes the notice with his fall from his horse and his death by the hand of one of the soldiers of Antigonus; Wikipedia leaves open whether he lived after the battle and prints that he was killed during a street battle at Argos.',
    },
    university: {
      cause: 'The 1911 Britannica prints the frame of the life: Pyrrhus, c. 318–272 B.C., king of Epirus, son of Aeacides, and a member of the royal family of the Molossians; and it prints that in 273 Cleonymus invited him into Peloponnesus, to settle by force of arms a dispute about the royal succession at Sparta, the assault being repulsed with great loss.',
      what: 'On the manner of the end the records part company. The Britannica tells of a faction’s invitation carrying the king to Argos, of a night quarrel in its streets, of a huge tile falling on his head, of his fall from the horse, and of the finishing blow dealt by one of Antigonus’s soldiers. Wikipedia keeps the Argive rooftop, the old mother of a fighting man, the tile, the shattered spine, and the paralysis, and prints no moment of dying, its lead saying only that the street fighting at Argos cost the king his life.',
      consequence: 'The Britannica draws the wider result: after his death Macedonia had, for a time at least, nothing to fear, and the liberty of Greece was quite at the mercy of that power. Wikipedia records the venture that closed it: the Epirote assault on Sparta thwarted, and the king killed during a street battle at Argos.',
    },
  },
  story: {
    cause: 'Pyrrhus attacked Sparta and failed. The city of Argos split into factions.',
    what: 'In the streets of Argos a tile fell from a roof. Pyrrhus was unhorsed and killed.',
    consequence: 'The king who beat Rome was dead. Epirus lost its conqueror.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pyrrhus_of_Epirus', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Pyrrhus',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const pyrrhusArgos272Place: EraLine = {
  id: 'pyrrhus_argos_272_place',
  name: 'Argos',
  from: '-272',
  to: '-272',
  domain: 'land',
  routeKind: 'site',
  mover: 'Epirus',
  summary: 'In 272 BC Pyrrhus was killed in street fighting at Argos, struck by a tile thrown from a rooftop.',
  waypoints: [{ name: 'Argos', lat: 37.6349668, lng: 22.7285084 }],
  sources: pyrrhusArgos272.sources,
};

export const hyphasisMutiny326: EraEvent = {
  id: 'hyphasis_mutiny_326',
  date: '-326',
  precision: 'year',
  title: 'The Macedonian army mutinies at the Hyphasis and turns back',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Macedon', 'India'],
  figures: ['alexander_iii'],
  note: 'Wikipedia prints that the Beas marks the easternmost border of Alexander’s conquests in 326 BC, that his troops mutinied there refusing to go any further east, and that Alexander, after shutting himself in his tent for three days, gave in and raised twelve colossal altars to mark the limit; the 1911 Britannica prints that the Hyphasis (Beas) was reached and here the Macedonian army refused to go any farther. The Britannica does not print a year for the mutiny itself; its narrative places the refusal after the spring of 326 crossing into the Punjab, and the card dates the mutiny to 326 on Wikipedia’s explicit year.',
  mapNote: 'Hyphasis: the river the Greeks called Hyphasis and the Beas is today, where in 326 BC the Macedonian army refused to go farther east; Wikipedia places the mutiny at Mukerian, and the point marks that town on the river’s course.',
  levels: {
    primary: {
      cause: 'The march had carried the army to the easternmost water of the plan, and at the Beas the soldiers would not take one step more toward the Ganges.',
      what: 'In 326 BC the Macedonian army mutinied at the Hyphasis and refused to go farther east; Alexander gave in after three days.',
      consequence: 'The eastward push ended; the army turned home, and the altars raised at the river marked the limit of the conquests.',
    },
    secondary: {
      cause: 'Wikipedia prints that the Beas marks the easternmost border of Alexander’s conquests in 326 BC and that his troops mutinied there, refusing to go any further east; the Britannica prints the same refusal in its narrative: the Hyphasis (Beas) was reached, and here the Macedonian army refused to go any farther.',
      what: 'Wikipedia prints the three days in the tent and the yielding: when the mutiny did not cease Alexander gave in, raising twelve colossal altars to mark the limit and glory of the expedition; the Britannica prints the refusal as a single fact of the march, the Macedonian army refusing to go any farther.',
      consequence: 'Wikipedia prints that the river still marks the easternmost border of the conquests; the Britannica prints the sequence that led to the refusal: the Punjab crossed, the petty towns stormed, and then the Hyphasis reached.',
    },
    university: {
      cause: 'The Britannica prints the road: Perdiccas and Hephaestion had built a bridge over the Indus, and by this in the spring of 326 Alexander passed into the Punjab; Porus had saved his honour at the Hydaspes and was won as an ally; Alexander moved close under the hills, crossed the Hydraotes (Ravi), met hostile tribes again, and the storming of petty towns began anew, until the Hyphasis was reached.',
      what: 'Wikipedia prints the mutiny and its end: the troops mutinied at Mukerian in 326 BC, refusing to go any further east; Alexander shut himself in his tent for three days, and when the mutiny did not cease he gave in, raising twelve colossal altars to mark the limit and glory of the expedition; the Britannica prints the refusal in one sentence, and prints the mortification of a king before whose imagination new vistas had just opened eastwards.',
      consequence: 'The Britannica prints the sequel: Alexander reached Patala in the high summer that followed the refusal, and the narrative of the advance ends at that water; Wikipedia prints the lasting mark: the Beas still stands as the easternmost border of the conquests, the troops mutinied at Mukerian in 326 BC, and the altars raised at the river’s bank mark the point where the eastward push closed and the army turned its face home.',
    },
  },
  story: {
    cause: 'The march had gone on for years. At the great river the soldiers stopped.',
    what: 'They refused to go farther east. Alexander shut himself in his tent for three days.',
    consequence: 'He gave in and turned back. The river marked the end.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hyphasis', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alexander_the_Great',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const hyphasisMutiny326Place: EraLine = {
  id: 'hyphasis_mutiny_326_place',
  name: 'Hyphasis',
  from: '-326',
  to: '-326',
  domain: 'land',
  routeKind: 'site',
  mover: 'Macedon',
  summary: 'In 326 BC the Macedonian army mutinied at the Hyphasis, the river now called the Beas, and refused to go farther east.',
  waypoints: [{ name: 'Hyphasis', lat: 31.9519585, lng: 75.6139939 }],
  sources: hyphasisMutiny326.sources,
};

export const utica240: EraEvent = {
  id: 'utica_240',
  date: '-240',
  precision: 'year',
  title: 'The siege of Utica during the mercenary revolt',
  kind: 'siege',
  fronts: ['africa'],
  countries: ['Carthage'],
  figures: [],
  note: 'The Wikipedia article prints the siege without a year: Utica refused to join the rebellion, the Libu forces led by Spendius and Matho laid siege to Utica and nearby Hippocritae, and the Carthaginian generals Hanno and Hamilcar raised it. The Livius place article prints the revolt as 240 to 238 BCE and places the siege of Utica within that window, crediting Hamilcar Barca and Hanno the Great with the relief. The card uses 240 BCE, the opening of the Livius window. Both accounts end the same way: after the relief, Utica sided with the rebels, and the revolt was suppressed.',
  mapNote: 'Utica, the old Punic city in North Africa, is marked at its ruined site inland in the Bizerte governorate; the Wikipedia article places the remains away from the coast where the city once lay, and the point marks the ruins. A single point is marked.',
  levels: {
    primary: {
      cause: 'Utica refused to join the revolt of Carthage’s mercenaries, and the rebel forces came against the city.',
      what: 'The Libu forces under Spendius and Matho laid siege to Utica and nearby Hippocritae, and the Carthaginian generals Hanno and Hamilcar raised the siege.',
      consequence: 'Utica defected to the rebels after the relief, and the revolt was suppressed in the end.',
    },
    secondary: {
      cause: 'The revolt broke out after Carthage lost Sicily in the First Punic War. Utica, the old Punic city that had refused to join the rebellion, stood as a loyal point near the rebel lands, and the Libu forces under Spendius and Matho turned against it and the nearby Hippocritae.',
      what: 'The Wikipedia article prints the course: Utica refused to participate, so the Libu forces laid siege to Utica and nearby Hippocritae; the Carthaginian generals Hanno and Hamilcar came to the city’s defence and managed to raise the siege. After the relief came the severest blow: the defection of Hippacritae and Utica, cities that had never shown Carthage hostility. The Livius place article prints the same relief: Hamilcar Barca and Hanno the Great liberated Utica, after which Utica sided with the rebels.',
      consequence: 'The relief did not hold the city. The defection of Hippacritae and Utica followed, the two cities the accounts single out as the severest blow to Carthage, and the Livius place article prints the end of the whole revolt: after Utica sided with the rebels, the revolt was suppressed.',
    },
    university: {
      cause: 'Carthage lost Sicily to Rome in the First Punic War, and the mercenaries it had hired turned on their employers. The revolt spread through the Libyan towns, and Utica — the old Punic city the Livius place article calls perhaps the oldest settlement in Africa — refused to join it. Loyalty to Carthage placed the city against the rebel Libu forces under Spendius and Matho, and the war for the African towns began at Utica’s gates.',
      what: 'The two accounts agree on the shape. The Wikipedia article prints the siege of Utica and nearby Hippocritae by the Libu forces under Spendius and Matho, the relief by the Carthaginian generals Hanno and Hamilcar, and then the defection of Hippacritae and Utica as the severest blow, the cities having never given Carthage a sign of hostility. The Livius place article prints the same relief by Hamilcar Barca and Hanno the Great within a revolt it dates 240 to 238 BCE, and records that Utica sided with the rebels after being liberated.',
      consequence: 'The relief won the field but not the city: Utica changed sides after the siege was raised, and the revolt ran its course through the African towns before suppression. The Livius article dates the whole rising 240 to 238 BCE, the window the card uses for its year. Utica outlived the war it nearly lost: after Carthage’s fall the city became an important Roman colony for seven centuries, and its ruins stand inland, not on the coast where the city once lay.',
    },
  },
  story: {
    cause: 'Hired soldiers turned on Carthage. One African city stayed loyal.',
    what: 'Spendius and Matho attacked the walls. Hamilcar and Hanno drove them off.',
    consequence: 'The victory proved hollow. The town joined the uprising anyway.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Utica,_Tunisia', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/utica/', publisher: 'Livius.org' },
  ],
};

export const ALEXANDERS_WORLD_EVENTS: EraEvent[] = [
  caudine321,
  sellasia222,
  athens307,
  granicus334,
  issus333,
  tyre332,
  gaza332,
  siwa331,
  persianGate330,
  salamis306,
  hydaspes326,
  alexanderDeath323,
  corupedium281,
  raphia217,
  rhodes305,
  susaWeddings324,
  heraclea280,
  asculum279,
  beneventum275,
  pyrrhusArgos272,
  hyphasisMutiny326,
  ecbatana330,
  halicarnassus334,
  hephaestion324,
  utica240,
];

export const ALEXANDERS_WORLD_FIGURES: EraFigure[] = [porus, ptolemyIv, antiochusIii, cleomenesIii, philopoemen];

const utica240Place: EraLine = {
  id: 'utica_240_place',
  name: 'Utica',
  from: '-240',
  to: '-240',
  domain: 'land',
  routeKind: 'site',
  mover: 'Carthage',
  summary: 'In 240 BCE the rebel siege of Utica was raised by the Carthaginian generals Hanno and Hamilcar; the point marks the Punic city’s ruined site inland in Bizerte.',
  waypoints: [{ name: 'Utica', lat: 37.0565361, lng: 10.0621410 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Utica,_Tunisia', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/utica/', publisher: 'Livius.org' },
  ],
};

export const ALEXANDERS_WORLD_LINES: EraLine[] = [
  sellasia222Place,
  athens307Place,
  asculum279Place,
  beneventum275Place,
  pyrrhusArgos272Place,
  hyphasisMutiny326Place,
  granicus334March,
  issus333Place,
  tyre332Place,
  gaza332March,
  siwa331Place,
  persianGate330Place,
  susaPersepolis330,
  salamis306Place,
  hydaspes326Place,
  alexanderDeath323Place,
  corupedium281Place,
  raphia217Place,
  rhodes305Place,
  susaOpis324,
  tarentumHeraclea280,
  ecbatana330Place,
  halicarnassus334Place,
  hephaestion324Place,
  utica240Place,
  caudine321Place,
];

export const ALEXANDERS_WORLD_LINKS: EraLink[] = [
  { lineId: 'sellasia_222_place', eventId: 'sellasia_222', at: 0 },
  { lineId: 'sellasia_222_place', eventId: 'sellasia_222', at: 1 },
  { lineId: 'athens_307_place', eventId: 'athens_307', at: 0 },
  { lineId: 'beneventum_275_place', eventId: 'beneventum_275', at: 0 },
  { lineId: 'pyrrhus_argos_272_place', eventId: 'pyrrhus_argos_272', at: 0 },
  { lineId: 'hyphasis_mutiny_326_place', eventId: 'hyphasis_mutiny_326', at: 0 },
  { lineId: 'asculum_279_place', eventId: 'asculum_279', at: 0 },
  { lineId: 'granicus_334_march', eventId: 'granicus_334', at: 0 },
  { lineId: 'granicus_334_march', eventId: 'granicus_334', at: 1 },
  { lineId: 'granicus_334_march', eventId: 'granicus_334', at: 2 },
  { lineId: 'issus_333_place', eventId: 'issus_333', at: 0 },
  { lineId: 'issus_333_place', eventId: 'issus_333', at: 1 },
  { lineId: 'hydaspes_326_place', eventId: 'hydaspes_326', at: 0 },
  { lineId: 'hydaspes_326_place', eventId: 'hydaspes_326', at: 1 },
  { lineId: 'alexander_death_323_place', eventId: 'alexander_death_323', at: 0 },
  { lineId: 'corupedium_281_place', eventId: 'corupedium_281', at: 0 },
  { lineId: 'raphia_217_place', eventId: 'raphia_217', at: 0 },
  { lineId: 'tyre_332_place', eventId: 'tyre_332', at: 0 },
  { lineId: 'gaza_332_march', eventId: 'gaza_332', at: 0 },
  { lineId: 'gaza_332_march', eventId: 'gaza_332', at: 1 },
  { lineId: 'siwa_331_place', eventId: 'siwa_331', at: 0 },
  { lineId: 'persian_gate_330_place', eventId: 'persian_gate_330', at: 0 },
  { lineId: 'susa_persepolis_330', eventId: 'persian_gate_330', at: 0 },
  { lineId: 'susa_persepolis_330', eventId: 'persian_gate_330', at: 1 },
  { lineId: 'susa_persepolis_330', eventId: 'persian_gate_330', at: 2 },
  { lineId: 'salamis_306_place', eventId: 'salamis_306', at: 0 },
  { lineId: 'rhodes_305_place', eventId: 'rhodes_305', at: 0 },
  { lineId: 'susa_opis_324', eventId: 'susa_weddings_324', at: 0 },
  { lineId: 'susa_opis_324', eventId: 'susa_weddings_324', at: 1 },
  { lineId: 'tarentum_heraclea_280', eventId: 'heraclea_280', at: 0 },
  { lineId: 'tarentum_heraclea_280', eventId: 'heraclea_280', at: 1 },
  { lineId: 'ecbatana_330_place', eventId: 'ecbatana_330', at: 0 },
  { lineId: 'halicarnassus_334_place', eventId: 'halicarnassus_334', at: 0 },
  { lineId: 'hephaestion_324_place', eventId: 'hephaestion_324', at: 0 },
  { lineId: 'utica_240_place', eventId: 'utica_240', at: 0 },
  { lineId: 'caudine_321_place', eventId: 'caudine_321', at: 0 },
];
