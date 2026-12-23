import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const babylon539: EraEvent = {
  id: 'babylon_539',
  date: '-539-10',
  precision: 'month',
  title: 'Cyrus takes Babylon',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Persia', 'Babylon'],
  figures: ['cyrus_ii', 'nabonidus'],
  note: "The Nabonidus Chronicle, as Dandamayev reports Grayson, sets the Persian victory in the seventeenth year, 539 BC: defeat at Opis, Sippar taken, Babylon occupied without a battle, Nabonidus imprisoned, rites uninterrupted, and Gubaru appointing officers before his death. A campaign summary instead stresses a late-539 triumph after Opis and names Gobryas and Belshazzar. The year is shared. A single day is not.",
  mapNote: 'Babylon is the city Cyrus entered in October 539 BCE after the Persians had defeated the army at Opis.',
  levels: {
    primary: {
      cause: "Cyrus, the Persian king, opened a war on Babylonia while Nabonidus still ruled there. Many people in the land had already turned against their own monarch.",
      what: "In the late months of 539 BC Persian soldiers defeated the Babylonian army at Opis. They went on into Babylon itself, and Nabonidus was taken prisoner.",
      consequence: "The Neo-Babylonian empire fell with the great city. Cyrus became its master, and the old king no longer held the throne.",
    },
    secondary: {
      cause: "By 540 the Persian offensive against Nabonidus was under way. He had ruled since 556, and his hold on Babylonia was already brittle. When the columns arrived, the decisive stroke fell not in a long blockade of the capital but in a field fight upstream, after which the great city’s gates did not stage a second agony.",
      what: "The seventeenth year of Nabonidus, 539 BC, is the chronicle’s date. Persian arms beat the Babylonian force at Opis, took Sippar, and occupied Babylon without street fighting. The king was a prisoner. Cyrus entered speaking greeting to the inhabitants. His governor set district officers over the city and died before that year was out. Campaign lists prefer a triumphal march from Opis and name a general beside the king.",
      consequence: "Temple rites were not interrupted, a priestly way of saying the takeover was orderly. The Neo-Babylonian state ceased, and the Achaemenid king held the capital. The year 539 is secure. A single numbered day of the month is not what this chronicle summary fixes, so the season stands and the calendar date stays open.",
    },
    university: {
      cause: "Muhammad Dandamayev’s study of the Babylonian chronicles shows how these tablets, running from Nabû-nāṣir to the Seleucid kings, preserve Iranian political history that royal boasts smooth away. The tablet of Nabonidus and Cyrus starts at the accession in 556 and continues past the conquest. Read beside the cult quarrel, the attack followed years in which the monarch had elevated the moon-god Sin and slighted Marduk, alienating priests who might have stiffened the city. The war was therefore an external Achaemenid push and an internal crisis of worship together.",
      what: "Grayson’s lines, as Dandamayev cites them, are blunt: defeat at Opis, Sippar captured, the capital occupied without a battle, the king taken. Greeting words, then Gubaru naming officers, then that governor’s death still inside 539. A wider campaign story instead speaks of a crucial victory and a triumphant entry, listing Gobryas as general and Belshazzar beside the throne, the prince marked as executed. Gobryas and Gubaru are often one man under two spellings. The chronicle’s claim that no battle was fought for the city, and the language of triumph, are not the same claim about how the gates opened.",
      consequence: "Theological politics weigh as much as the march. A ruler who had suppressed Marduk could hardly claim the city-god’s favour when a foreigner arrived promising that ritual would continue. The tablet’s insistence that cult did not stop is a priestly definition of legitimate succession. Whether Belshazzar died in the fighting is asserted in some lists and passed over in the chronicle’s compact report. The durable result does not depend on that death. Persian rule in the city begins in 539, and the older empire is finished.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Fall_of_Babylon",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.iranicaonline.org/articles/babylonian-chronicles/",
      publisher: "Encyclopaedia Iranica",
    },
  ],
  story: {
    cause: "In autumn a foreign ruler set out for a famous walled city.",
    what: "His men triumphed in a fight upstream. Then he walked in and caught the old ruler.",
    consequence: "He kept the walled city. The old ruler did not sit there again.",
  },
};

export const marathon490: EraEvent = {
  id: 'marathon_490',
  date: '-490',
  precision: 'year',
  title: 'Battle of Marathon',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Persia'],
  figures: ['darius_i', 'miltiades'],
  note: "The year is 490 BC. A day of 12 September is printed in a calendar reconstruction and is not repeated in the campaign narrative, so no day is fixed. Herodotus counts 192 Athenian dead and 6,400 Persian dead. Other estimates put Persian dead nearer 1,000 to 2,000. About 10,000 hoplites faced about 25,000 invaders under Datis and Artaphernes. The fleet turned back once the far shore by the city was held.",
  mapNote: 'Marathon is the place in Greece where an Athenian army defeated the Persians on the plain in 490 BCE.',
  levels: {
    primary: {
      cause: "In 490 BC King Darius of Persia sent a fleet across the Aegean to punish Greek cities and to put soldiers ashore in Attica.",
      what: "The force landed at Marathon. Athenians, helped by men from Plataea, met it on the plain and won the fight. Miltiades was one of their generals.",
      consequence: "The landing failed. Athens was not taken, and the Persian ships left Greek waters for Asia.",
    },
    secondary: {
      cause: "Two years after Mardonius annexed Macedonia, Datis and Artaphernes were sent by sea to master the islands and to restore Hippias, the exiled tyrant. They sacrificed at Delos, then attacked Eretria on Euboea. The town endured six days and was betrayed on the seventh. Its people were carried off. Hippias then pointed the armada at Marathon, where his father Pisistratus had once come ashore, and where horsemen had ground to deploy.",
      what: "About ten thousand Athenian hoplites marched from the city and blocked the road home. Plataeans stood in the same line. On the beach lay a Persian force of some twenty-five thousand, with the transports behind them. The plain was the right country for cavalry, yet the armoured landing did not sweep the spearmen aside. The Greek line carried the field.",
      consequence: "Most of the beaten men reached the hulls. The fleet rounded Attica toward Phaleron, hoping to find the city empty. The same hoplites had already come back and were arrayed there. Seeing no surprise left, Datis and Artaphernes ordered the voyage back to Asia. The attempt to reset a friendly tyranny on the Acropolis had failed on the shore and again at the harbour.",
    },
    university: {
      cause: "Marathon belongs to a punitive expedition, not to the later mass invasion. The operational aim was political: islands first, Eretria destroyed for aiding Asian rebels, then a beach from which Hippias could reopen tyranny. Choosing that village joined good cavalry country to a family myth, the earlier landing of Pisistratus. Sacrifice at Delos, where Apollo could be set beside Ahuramazda, shows the fleet acting as an imperial progress as well as a striking force. Darius still wanted the Yaunâ, the Greeks, brought to heel after years of trouble across the water.",
      what: "Herodotus’s butcher’s bill, 192 dead on the Athenian side and 6,400 enemies, has not convinced every military historian. Peter Krentz is cited for a far smaller invader loss, on the order of one to two thousand. Careful retellings already use about 10,000 to 11,000 hoplites against about 25,000 infantry, and they leave huge reserves of armed oarsmen on the ships. Perhaps a thousand cavalry never shaped the melee. A victory of the phalanx over a larger landing party remains extraordinary. It does not require the older, enormous corpse-count, nor the seven sunk triremes as the heart of the story.",
      consequence: "The sequel inside this same campaign matters as much as the rout. Because one citizen body could leave the dead, reach the opposite bay, and be standing when the triremes arrived, a second landing was abandoned. The city stayed unentered. Hippias did not come back as tyrant. Later memory compressed beach and harbour into a single runner’s sprint. What the operation actually shows is a hoplite army used twice in one design, and an imperial fleet that could still choose to go home.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Marathon",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/marathon-490-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A distant emperor ordered men across the water.",
    what: "Town fighters met them on flat ground. The home side beat them.",
    consequence: "Invaders could not stay. Their sea trip came to nothing.",
  },
};

export const thermopylae480: EraEvent = {
  id: 'thermopylae_480',
  date: '-480',
  precision: 'year',
  title: 'Battle of Thermopylae',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Persia'],
  figures: ['leonidas_i', 'xerxes_i'],
  note: "The year is 480 BC. Offered days run from 21–23 July through 20 August to 8–10 September, so none is locked. Herodotus’s Greek muster is about 7,700, while Persian strength is estimated from 40,000 to 300,000. Leonidas died. Thespians and Thebans shared the stand. After the pass fell, Artemisium was abandoned, Thebes was taken, and Athens was sacked.",
  mapNote: 'Xerxes’ army left Sardis and met the Greek stand at the pass of Thermopylae in 480 BCE.',
  levels: {
    primary: {
      cause: "In the summer of 480 BC Xerxes brought a great Persian army into Greece and came to the narrow coastal pass of Thermopylae.",
      what: "King Leonidas of Sparta held that road with Spartans and other Greeks. The Persians broke through, and Leonidas was killed.",
      consequence: "The pass was lost. Persian columns could move into central Greece, and the cities farther south lay open to attack.",
    },
    secondary: {
      cause: "Xerxes prepared the summer invasion with care, remembering that a smaller Athenian body had once beaten a landing force at Marathon. The Greek cities, unusually willing to follow Sparta, knew they must ruin the enemy’s transport fleet or the army could be fed indefinitely. Their ships took station at Artemisium. Leonidas was to keep the shore road at the Hot Gates, named from a sulphurous spring, so those ships would not be struck from behind.",
      what: "The famous picture is of three hundred Spartans. Allies from Thespiae and from Thebes stood there too, and are usually left out of the tale. The king of Persia resolved to attack, and the pass did not hold. Leonidas died in the fight. The epitaph still set up for visitors says, “Stranger, go tell the Spartans that here we are buried, obedient to their orders.”",
      consequence: "Once the road was gone, Artemisium had to be emptied. It became unavoidable that Thebes would be captured and Athens sacked. Hope returned only when the fleets met at Salamis. The winter of 480 to 479 stayed anxious, and a decisive blow on land waited until the following summer. The stand delayed a flank attack. It did not stop the invasion.",
    },
    university: {
      cause: "The position was half of a joint plan with the navy, which is the point pure commemoration drops. The Greek idea was to annihilate transport shipping at Artemisium and to use the Spartan king on the coastal track so imperial infantry could not take that fleet in the rear. Choosing summer 480 followed the lesson of 490: a modest hoplite body could beat a larger landing, so the invader assembled a host meant to be overwhelming. Unity under Sparta was itself a diplomatic rarity. Herodotus includes a consultation at Delphi among the fearful counsels before the march north.",
      what: "Calendar and head-count are both unstable. Published reckonings offer 21 to 23 July, 20 August, or 8 to 10 September, so the season is firm and the week is not. A Greek muster near 7,700, set against imperial estimates from 40,000 up to 300,000, cannot be smoothed into one order of battle. Studies of how the royal army was organised remind us that paper lists and road realities differ. The last cast is also wider than popular art. Demophilus of Thespiae was killed, Leontiades of Thebes surrendered, and a modern monument to the Thespians stands beside the statue of the Spartan king. Most authors call the result a Persian victory. The word pyrrhic is a minority label.",
      consequence: "After the Hot Gates fell, the chain was mechanical. Ships could not remain at Artemisium with an open flank. Phocis, Boeotia, and Attica passed under occupation, and the sack of the Athenian city followed. Salamis, not the pass, restored Greek prospects, and even that left a hard winter before the land decision of 479. The moral capital of obedience unto death is real in the epitaph and in the Histories. It should not be mistaken for a check on the columns, which went forward.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Thermopylae",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/thermopylae-480-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A huge emperor marched towards a narrow mountain gap.",
    what: "Brave guards blocked the gap. Enemies got past, and the chief died.",
    consequence: "The gap belonged to the invaders. Their march continued south.",
  },
};

export const artemision480: EraEvent = {
  id: 'artemision_480',
  date: '-480',
  precision: 'year',
  title: 'Battle of Artemisium',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Athens', 'Persia'],
  figures: ['themistocles'],
  note: "Both records fix the year at 480 BC, the ground at Artemision the promontory on the north coast of Euboea, and the fighting at three days: Britannica’s event page calls it a Persian naval victory in which the Greek fleet held its own and then withdrew southward on news of Thermopylae, and the Wikipedia lead prints a series of naval engagements over three days simultaneous with the land battle. The month is not shared: the Wikipedia lead says August or September while its own infobox prints 21–23 July, the same split the thermopylae_480 card already records, so the card keeps the year. The map reuses the Artemision point already drawn for the retreat to Salamis, the cached Nominatim cape row.",
  mapNote:
    'Artemision is the promontory at the strait off Euboea where the Greek fleet held the Persians for three days in 480 BC; the point marks the cape.',
  levels: {
    primary: {
      cause: 'The Persian king had brought his fleet south against Greece. The Greek alliance met it at the strait beside the promontory of Artemision.',
      what: 'In 480 BC the fleets fought three days of close naval action off Artemision. The Greeks held, and then withdrew when the land war was lost.',
      consequence: 'The Persian navy won the day and the strait. Euboea fell away, and the Greek fleet saved itself for the fight at Salamis.',
    },
    secondary: {
      cause: 'The Athenian general Themistocles had urged the alliance to block the pass at Thermopylae and the navy at the straits of Artemision at once, so the Persian fleet could not turn the land position from the sea. The plan was adopted, and the ships took station off the promontory while the army held the shore road.',
      what: 'The engagements ran across three days of fighting in the strait. The Greek fleet held its own against the Persians and was not beaten from its station, yet when the fall of the land position became known, it withdrew southward, and the Persians gained control of the waters off Euboea.',
      consequence: 'The naval stand bought the alliance the time the land war had spent, and the fleet passed unbroken down the coast to Salamis, where it would soon meet the Persian navy again. Euboea was lost, Attica was next, but the ships that mattered to the Greek cause had not been destroyed in the strait.',
    },
    university: {
      cause: 'The strait at Artemision was the hinge of the Greek plan. The congress adopted the design of holding Thermopylae with hoplites and Artemision with the fleet at the same time, because a Persian navy loose in the Aegean could feed its army and turn the pass from behind. The ships therefore fought before the land battle was joined, and the two fronts answered to one council. The ground is the cape itself, a low headland at the north end of Euboea where the strait narrows.',
      what: 'The fight ran across three days of close action in a narrow sea, with losses on both sides and the station not forced. Britannica’s event page calls the result a Persian naval victory, and the record of the battle credits the withdrawal to the news from the pass rather than to a defeat in the water. The fleet passed south to Chalcis and then on to Salamis, the anchorage opposite Athens where the alliance would stand again.',
      consequence: 'Artemision stands as the naval half of the same summer that the pass made famous on land. The fleet that fought there was not destroyed, and within the year it would decide the war at Salamis, while the Persian advance spent itself on Attica. The strait was never the decisive ground; the victory in the water belonged to the year rather than to the cape. But the stand kept the alliance’s navy intact through its worst week, and the ships that met Xerxes again at Salamis were the ships that had held Artemision.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Artemisium', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Artemisium',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'The Persian fleet came down the coast. The Greek navy waited for it at the strait.',
    what: 'The fleets fought for three days off Artemision. The Greeks held, then sailed away.',
    consequence: 'The ships survived to fight again. Salamis came within the year.',
  },
};

export const salamis480: EraEvent = {
  id: 'salamis_480',
  date: '-480',
  precision: 'year',
  title: 'Battle of Salamis',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Persia'],
  figures: ['themistocles', 'xerxes_i'],
  note: "The year is 480 BC. A date of 26 or 27 September is proposed and is not the only reckoning, so the day stays open. Herodotus’s Greek fleet is 371 or 378 ships. Ancient Persian totals run toward 900–1,207, and modern estimates often fall between 400 and 800. About 40 Greek ships and about 300 Persian ships are the usual loss figures. Themistocles and Eurybiades led the allies. Xerxes postponed his land offensives for a year.",
  mapNote: 'The Greek fleet left Artemision for Salamis, the island near Athens, and there defeated the Persian navy in 480 BCE.',
  levels: {
    primary: {
      cause: "In 480 BC, after the northern pass was lost, Xerxes brought his warships against the Greek fleet waiting by the island of Salamis.",
      what: "Themistocles pressed the allies to fight in the narrow straits. There, close to Athens, their ships defeated the much larger Persian navy.",
      consequence: "The beaten fleet scattered. Xerxes had to delay his attacks on land, and the Greek cities gained time to stand together.",
    },
    secondary: {
      cause: "The battle was fought in the channel between Salamis and the Athenian port of Piraeus, on the Saronic Gulf. Athens, Sparta, Corinth, Aegina, and smaller cities had kept a navy in being. Eurybiades of Sparta held the nominal command. Themistocles was the Athenian who drove the choice of that cramped water, where a mass of hulls could not spread. Artemisia of Caria sailed among the king’s captains.",
      what: "Xerxes brought the imperial squadrons into the straits, Phoenician and others among them, and watched the action from shore. Greek triremes, fewer but formed for the narrows, broke the larger array. High officers on the Persian side were killed, Ariabignes and Damasithymos among them. The allied line held. What had looked like a trap for the smaller fleet became a trap for the many.",
      consequence: "The surviving enemy ships were scattered. Planned land offensives were postponed for a year, and that delay gave quarrelling cities time to stay in one camp. The army had to leave Attica, Athens included. Later memory calls this the first great sea battle written up in full, a win of confined water over crowded hulls.",
    },
    university: {
      cause: "Themistocles’ bet was geographic. In open water an imperial array of several hundred triremes, even after epic totals are cut down, would overlap an allied fleet of under four hundred. The channel by the island and by Piraeus cancelled that overlap. The coalition that accepted the bet was fragile: Spartan nominal command, an Athenian design, and squadrons from Corinth and Aegina that had spent decades as rivals. Aristides, later called the Just, belongs to the same political generation. The fight is the naval half of a scheme whose land half had already failed in the northern pass.",
      what: "Hull counts are a historiography of their own. Herodotus’s 1,207 Persian ships, at 7.89, are reduced by modern writers, Joseph Roisman among those cited, to somewhere between 400 and 700, while other syntheses allow 600 to 800. The allied 371, or the 378 he states, can at least be checked against a city list. Round losses of about forty and about three hundred signal a heavy imperial cost in ships, not a deck-by-deck audit. Named deaths anchor the claim that command suffered, beside Artemisia’s survival as a famous captain. A morning of 26 or 27 September is proposed. The year is firm. The dawn is not.",
      consequence: "Once the imperial squadrons scattered, the king’s land timetable slipped by a year. That year was the political gift: time for cities which had feuded to remain allies. The territorial result was withdrawal from Attica and from the city itself. To call the engagement the first great naval battle in the written record is a judgement about which fight later authors chose to narrate, not a proof that no earlier fleets ever closed. For this war, seaborne momentum stopped here.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Salamis",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britannica.com/event/Battle-of-Salamis",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A great emperor sent wooden boats to trap coastal sailors.",
    what: "A clever captain drew them into a tight channel. Home boats won.",
    consequence: "Enemy boats failed to chase farther. The water attack stalled.",
  },
};

export const plataea479: EraEvent = {
  id: 'plataea_479',
  date: '-479',
  precision: 'year',
  title: 'Battle of Plataea',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Persia'],
  figures: ['pausanias', 'mardonius'],
  note: "The battle belongs to 479 BC, with August and even the 27th or 28th proposed in the fuller chronology. Pausanias led the alliance and Mardonius’s army was defeated on the plain north of Plataea. The camp was taken. Herodotus’s masses far exceed modern bands of roughly 75,000 to 85,000 Greeks and 70,000 to 120,000 on the Persian side. Greek dead are given as 159, 1,360, or over 10,000. Some of the Greek movements can be read as a lure to the river.",
  mapNote: 'Mardonius camped a night at Tanagra and marched on to the lands of Plataea. The Greek army came through Eleusis and reached the same plain.',
  levels: {
    primary: {
      cause: "In 479 BC Mardonius still led a Persian army in Greece. A Greek alliance marched up from the Peloponnese to meet him.",
      what: "Near the city of Plataea the two hosts faced each other on the plain. Pausanias commanded the Greeks, and the Persian army was defeated.",
      consequence: "The invasion force that had stayed on after the previous year was broken. Persia gave up its hold on the heart of Greece.",
    },
    secondary: {
      cause: "After the sea fight in the straits, Xerxes left with much of his host and trusted Mardonius to finish the war. That general had friends in Boeotia, Thessaly, and Macedon, yet not the weight to smash the army gathering under the Spartan regent along Mount Cithaeron. He drew back into Boeotia and fortified a camp. The allies refused to step onto the open riding ground in front of it.",
      what: "Neither side wished to cross the river and disorder its ranks. The Greeks first clung to the southern springs, hoping to pull horsemen toward the foothills, then edged forward and were stung by archers. When they withdrew, the pursuers thought the day already won, crossed, and met the Spartan phalanx. Athenians with them broke the lighter infantry. The camp was stormed.",
      consequence: "A great part of the defeated host was trapped inside its own fortification and cut down. Attica and Boeotia slipped from Persian control, and the army quit Greece. The regent’s victory, won with Tegeans beside the Spartans, closed the land campaign that the fleet had only interrupted. The Boeotian plain, not the coastal pass, decided the invasion.",
    },
    university: {
      cause: "The ninth book of the Histories is a soldier’s tale of marching and countermarching, confusing even to the men who trudged it. Little in that telling isolates the regent’s design, so the result can look like mere Laconian stubbornness. Some of the shifts may have been staged to look like fear and muddled orders, bait so the Persian commander would leave his bank. If that reading holds, refusal to fight on cavalry ground and a ragged pull-back were a lure, not a panic. Diodorus condenses the same summer into a cleaner, less dusty narrative, and he is no safer with figures.",
      what: "Scale is where the ancient voice fails as arithmetic. One total gives the invader three hundred thousand plus an estimated fifty thousand Greek vassals. Another ancient condenser says five hundred thousand. A modern band of seventy to a hundred and twenty thousand is already a host Boeotia could barely feed. Allied strength in that modern band sits near seventy-five to eighty-five thousand, no village levy. Dead on the Greek side are a hundred and fifty-nine, or thirteen hundred and sixty, or above ten thousand, as Herodotus, Plutarch, or Ephorus and Diodorus each prefer. Invader dead swing from a quarter of a million to a hundred thousand to a modern fifty or ninety thousand. The only careful statement is that the loss was severe, and the lowest ancient Greek toll astonishingly small.",
      consequence: "Killing the Persian general and emptying the fortified camp removed the last imperial field army in peninsular Greece. Artabazos remains on the list of officers, but the retreat from Attica and Boeotia is the territorial fact the summer supports. August 479, with the twenty-seventh or twenty-eighth proposed, is as fine a date as the festival clues allow. The parallel story of the campaign is content with the year. Politically the day enthroned a memory of Spartan spears and an Athenian seizure of the camp, under a regent whose later life would sour the glory. The mainland was restored.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Plataea",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/plataea-479-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A foreign general brought fighters to a small town.",
    what: "Allied towns answered together. They beat the visitors on open ground.",
    consequence: "The visitors lost the fight. Their general’s host was finished.",
  },
};

export const gaugamela331: EraEvent = {
  id: 'gaugamela_331',
  date: '-331-10-01',
  precision: 'day',
  title: 'Battle of Gaugamela',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Macedon', 'Persia'],
  figures: ['alexander_iii', 'darius_iii'],
  note: "Livius dates the battle to 1 October 331 BCE in northern Iraq and treats the celestial omen as a sign of Darius III Codomannus’s fall, while judging the detailed manoeuvres in Greek and Roman writers insufficient to show what happened. The campaign narrative places Gaugamela on the Bumodus north of Arbela, records a lunar eclipse on 20–21 September after the Tigris crossing, and notes that Arrian’s Macedonian total is accepted while ancient figures for Darius are not.",
  mapNote: 'Gaugamela is the field in northern Iraq where Alexander defeated Darius III on 1 October 331 BCE.',
  levels: {
    primary: {
      cause: "The Persian ruler picked a flat stretch of ground in northern Iraq so a huge host could spread out and face Macedon.",
      what: "On the first day of October 331 BC the hosts clashed at Gaugamela, a fight also remembered as Arbela, and the invaders won.",
      consequence: "That success broke royal Persian strength in the open field and left Babylon, with the rest of Mesopotamia, within reach.",
    },
    secondary: {
      cause: "During the summer Darius III Codomannus learned that the enemy had left Egypt. At Tyre there were sacrifices to Melqart, athletic games, and a theatre festival, while envoys begged release of captives taken at the Granicus. In Greece, Agis III of Sparta had already opened his own rebellion and beaten a garrison, though many cities still withheld support.",
      what: "Diodorus and Curtius Rufus mention scorched-earth measures by Mazaeus along the approach. Prisoners taken from his cavalry screen reported a prepared camp some eight miles ahead. Because the soil had been levelled, it was clear the Great King intended to wait, and the column was granted a pause before contact.",
      consequence: "Hephaestion, Parmenion, and Bessus stand among the officers named for the occasion, with Coenus, Ariston, and Simmias on one wing and Mazaeus attending the household. What followed was seizure of Babylonia and the Mesopotamian heartland, the practical end of resistance in the open.",
    },
    university: {
      cause: "Jona Lendering stresses a hard limit on knowledge. Greek and Roman narrators supply abundant advances and manoeuvres for 1 October 331, yet he judges that what actually unfolded remains unknown. A celestial omen was read as announcing the imminent downfall of the reigning monarch and a change of sovereignty. The same season held a second front: Spartan unrest in the homeland, and guests from Hellas seeking captive relatives. Control of treasuries at Sardes, Damascus, and Memphis let the conqueror hire performers still under contract overseas and stage a festival before marching inland.",
      what: "Visibility, dust, and the prepared surface have drawn modern study, including work on whether combatants could see across the chosen ground. Arrian’s headcount for the invading army, about 47,000, is the figure scholars tend to keep. The enormous totals once printed for the royal mass, stretched from 50,000 to 250,000, are the figures they discard. Indian war elephants appear in discussions of the Achaemenid array. None of that restores a reliable sequence of charges. Detailed parade-ground prose is not the same as evidence for the killing.",
      consequence: "Territorial gain is the least disputed part. The great city on the Euphrates and a wide tract of the river country passed over. A near-total eclipse of the moon on the night of 20 to 21 September, four days before contact, was folded into a story of divine abandonment. Whether that sign changed deployments, or only later storytelling, is the sort of question the thinness of the engagement leaves open. The victor could pay for splendour because three rich capitals were already his.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Gaugamela",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/gaugamela-331-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Far inland, the great emperor drew up every soldier he still owned.",
    what: "The younger chief struck the emperor’s centre. The emperor’s guards scattered and he fled.",
    consequence: "The emperor never again stood against him in open country. His huge realm began to crack.",
  },
};

export const chaeronea338: EraEvent = {
  id: 'chaeronea_338',
  date: '-338-08',
  precision: 'month',
  title: 'Battle of Chaeronea',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Macedon', 'Athens', 'Thebes'],
  figures: ['alexander_iii'],
  note: "August 338 BC, Philip II’s defeat of Athens and Thebes at Chaeronea, is shared. Polyaenus’s yielding manoeuvre, Alexander’s age of about eighteen, and the caution that the battle’s importance has been overestimated come from Livius. The Sacred Band’s three hundred dead, the round totals of 30,000 infantry and 2,000 cavalry against 35,000, and hegemony over Greece except Sparta come from the battle narrative. Pausanias describes the lion. No calendar day inside August is fixed.",
  mapNote: 'Chaeronea is the Boeotian town on the road from Thermopylae to Thebes where the allied Greek army barred Philip II’s way in 338 BCE.',
  levels: {
    primary: {
      cause: "Philip of Macedon brought his army down into central Greece in 338 BC. Athens and Thebes stood together on the road through Boeotia to stop him.",
      what: "In August the Macedonians attacked near the town of Chaeronea. They broke the allied line, and the chosen Theban company that held one wing was wiped out.",
      consequence: "Athens and Thebes had no army left that could fight him again that year. Philip became the leading power in Greece, and the cities that had opposed him had to follow his settlement.",
    },
    secondary: {
      cause: "War had been likely since 340, when Philip’s siege of Perinthus and the seizure of an Athenian grain convoy pushed Athens into open hostility and a blockade of Macedonian harbours. He left the Marmara coast, settled affairs at home, and came south too fast for the allies to hold Thermopylae. They met him instead on the road from that pass toward Thebes.",
      what: "The August morning at Chaeronea put Philip opposite the Athenian hoplites and the eighteen-year-old Alexander on a wing that faced the Thebans. Polyaenus preserves a yielding movement: the king gave ground, drew the Athenians out of order, and then struck. Demosthenes was with the allied command, beside Chares, Lysicles and the Theban Theagenes. Macedonian horse and the deepened infantry files finished the rupture.",
      consequence: "The allied host ceased to be an army that could offer another battle in central Greece that year. Sparta had stayed off this field, but the cities that had mustered were now inside a Macedonian settlement pointed, in the king’s design, toward a Persian war.",
    },
    university: {
      cause: "The diplomatic fuse is the grain convoy taken off Perinthus and the Persian help that city had been receiving, which briefly put Philip against Achaemenid troops in Europe. Abandoning that siege in order to invade Greece was a choice about sequencing: close the Greek front before crossing to Asia. Allied failure to garrison Thermopylae shows how completely operational speed had replaced the old pass-defence. Chaeronea was the meeting the pass was meant to prevent, on the Boeotian road, in August 338.",
      what: "Two classical mechanisms are on offer, and they can be combined. Polyaenus’s stratagem has the king refuse and then counter-charge the Athenian files once their dressing broke. The other wing’s story is Alexander’s, a youth already placed on the coinage, given the Theban front so that a prince would be visible. The Sacred Band, three hundred paired hoplites, is said to have died where it stood, inside a wider allied loss of about 2,000 killed and 2,000 taken, from a host of about 35,000 facing 30,000 Macedonian infantry and 2,000 horse. Pausanias 9.40 describes the lion set over the Theban grave. The fragments have been found and the monument restored.",
      consequence: "Hegemony is the accurate political word, and it is easy to over-read. Livius’s own caution is that the day’s importance has been exaggerated, even while the same pages call it essentially the end of city-state independence. Sparta was not in the allied order and was not conquered on this field. What did end was the capacity of Athens and Thebes to set the agenda. Philip’s statue group of himself as charioteer with Alexander beside him advertised a succession that assassination soon made real. The prince had already been seen to fight.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Chaeronea_(338_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/chaeronea-338-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A northern king marched south. Rival great towns stood together blocking him.",
    what: "His men broke a chosen company upon the flank. They wiped that company out.",
    consequence: "No soldiers remained for another battle. Chiefs later promised to obey him.",
  },
};

export const mycale479: EraEvent = {
  id: 'mycale_479',
  date: '-479-08',
  precision: 'month',
  title: 'Battle of Mycale',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta', 'Persia'],
  figures: [],
  note: 'One account gives 27 or 28 August 479 BC. The other account gives August 479 and no day. Both say August 479 BC, so the month is used and no day is given in the account of the fight. The site is placed from the coordinates the first account prints for the battle; the second locates it southwest of the modern town Atburgazi near ancient Priene, and calls the promontory the headland facing Samos. Herodotus and the battle account both have the Persian ships leave Samos for Mycale.',
  mapNote: 'The Persian fleet left Samos for Mycale, and in August 479 BCE a Greek landing force stormed the camp on that headland.',
  levels: {
    primary: {
      cause: 'The Persian fleet lay beached under Mount Mycale on the Asia Minor coast, opposite the island of Samos, while the Greek fleet sailed south to find it.',
      what: 'Greek soldiers landed on the beach and climbed the slopes under arrows. The Spartans came down on the camp from the hills and the Athenians pressed in from the plain, and the Persians broke and ran.',
      consequence: 'The beached ships were burned. The Greek cities of Asia Minor threw off Persian rule, and Persia lost its hold on the sea.',
    },
    secondary: {
      cause: 'After Xerxes sailed home in 480 BC, he left a Persian fleet and army on the Asiatic coast near Samos to keep the island Greeks in line and guard the road to the Hellespont. The Greek fleet, under the Spartan king Leotychides, sailed from Delos to Samos to challenge it and found the Persians deliberately beached under the Mycale promontory, their land force encamped on the slopes above.',
      what: 'Leotychides drove his ships onto the beach while other Greeks landed around the headland to the rear. The Athenians and their allies climbed the slopes under fire, and the Spartans, marching inland on a report of a Persian column, fell on the camp from the flank. The Persian line broke, the camp was taken, and the beached triremes were set on fire.',
      consequence: 'The victory came on the same day as Plataea on the mainland, though neither Greek army knew it. It freed the cities of Ionia, most of which joined the Athenian side within a few years, and it was the first hoplite victory fought in Asia. Persian sea power never recovered from the twin blows.',
    },
    university: {
      cause: 'Herodotus, the principal source, ties the battle to the same day as Plataea, a synchronism modern scholars debate. Xerxes, having withdrawn the bulk of his army across the Hellespont after Salamis, left a combined army and fleet under commanders including Tigranes and Mardontes to hold Samos and the Ionic Greeks. The alliance, uneasy about Spartan motives, accepted the aggressive command of Leotychides, who gathered some hundred and ten ships at Delos and stood south, only to find the Persians beached beneath Mount Mycale with their troops drawn up above a fortified camp.',
      what: 'The Greek landing was opposed in the ship sheds themselves, while hoplites under the Athenian commander Xenocides pressed toward the camp wall. A detachment marched around the ridge on a false alarm of Persian cavalry and burst down onto the camp from the heights; the Persians, many unarmed or foraging, broke and fled toward Miletus, which denied them entry. Greek losses were light; the camp fell and a reported two hundred ships were fired, and Tigranes was killed riding back from punishing rebellious Ionians.',
      consequence: 'Mycale and Plataea together ended the second invasion: the land army in Europe was destroyed and the fleet that fed it was gone, so from 478 onward the Greeks took the offensive, first through the Delian League and later through the Peace of Callias. Mycale carried lasting weight in memory as the first Greek victory on Asian soil, with cult and festival at Samos; the freed coast cities entered the Athenian alliance, and Athens turned those connections into an empire Sparta would one day fight.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mycale', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/mycale-479-bce/', publisher: 'Livius' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=9:chapter=96', publisher: 'Perseus Digital Library' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=9:chapter=97', publisher: 'Perseus Digital Library' },
  ],
  story: {
    cause: "Enemy boats sat ashore beneath a high ridge.",
    what: "Home fighters stormed uphill. Hill men and town men crashed the tents together.",
    consequence: "Wooden boats went up in flames. Coastal towns escaped a foreign master.",
  },
};

export const leuctra371: EraEvent = {
  id: 'leuctra_371',
  date: '-371-07-06',
  precision: 'day',
  title: 'Battle of Leuctra',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Thebes', 'Sparta'],
  figures: [],
  note: 'One account prints 6 July 371 BC and the other July 6, 371 BCE, so both agree to the day and the day is used. One account adds that the village lay in Boeotia in the territory of Thespiae; the other calls the modern name Lefktra.',
  mapNote: 'Leuctra is the village site in Boeotia marked by its tropaion monument near the modern village Lefktra, where the Theban army under Epaminondas beat the Spartans on 6 July 371 BCE.',
  levels: {
    primary: {
      cause: 'Sparta kept the Boeotian towns apart by force, and Thebes rebuilt its league anyway, so a Spartan army marched north to stop it.',
      what: 'On 6 July 371 BC the Thebans fought at Leuctra in Boeotia with fewer men. Their general Epaminondas massed his best troops fifty deep on one wing and crushed the Spartan right. The Spartan king Cleombrotus was killed fighting over his body.',
      consequence: 'Sparta lost its claim to rule Greece. Thebes grew strong for a generation, and the helots of Messenia won freedom soon after.',
    },
    secondary: {
      cause: 'The King’s Peace of 386 BC had forced the Boeotian league to dissolve town by town, but Thebes quietly rebuilt it in the 370s and refused to renew the peace in 371. Sparta, its fleet lately beaten at Naxos, sent king Cleombrotus with a large army from Phocis into Boeotia to force the Thebans back into separate towns. Outnumbered and doubting their allies, the Theban generals were argued into battle on the plain at Leuctra by Epaminondas.',
      what: 'Epaminondas put the sacred band and the picked Boeotian hoplites fifty shields deep on the left, thinned the rest of his line, and sent his cavalry forward to screen the advance. The massed left punched through the Spartan right, killed Cleombrotus near his bodyguard, and rolled the army back; the allies, seeing the best men in Greece run, fled at once without real fighting. Thessalian cavalry, arriving too late, covered the retreat.',
      consequence: 'The defeat broke the Spartan hegemony that had stood since 404 BC, and Sparta never again fielded a full citizen hoplite army in the open field. Epaminondas invaded the Peloponnese, freed Messenia, and founded Megalopolis; Theban power lasted until Mantinea. The deep column was studied for centuries, and the Macedonian court, where a young prince had once been a hostage, took notes.',
    },
    university: {
      cause: 'The autonomy clause of the King’s Peace, dictated by Persia in 386, had dismantled the Boeotian federation in the name of free cities, and Sparta enforced it through garrisons and factional partisans. By 375 Thebes had rebuilt the league under Boeotarchs elected from four districts, and in 371 the Theban envoy claimed to sign the renewed peace for all Boeotia; Agesilaus refused, and Cleombrotus marched some eleven thousand hoplites and cavalry from Phocis through Thisbe, camping in Thespian territory at Leuctra before the Thebans could concentrate. Epaminondas persuaded a divided board to give battle on the plain rather than let the invaders ravage it.',
      what: 'Xenophon reports no elaborate stratagem; Diodorus and Pausanias transmit an oblique order: the picked left, including the sacred band of three hundred, formed fifty deep, the centre and right deliberately refused, and the cavalry engaged first, driving the enemy horse back under their own infantry. The depth overwhelmed the Spartan right in the open; Cleombrotus died over his men, and as the Lacedaemonian line gave way, Sparta’s allies bolted for the camp without striking a serious blow. A later tradition of hollowed wings is dismissed by modern critics, but depth on the left and a refused right explain the result well enough.',
      consequence: 'Leuctra, fixed to 6 July 371 by the calendars and the tradition of the day’s news reaching Sparta at the Gymnopaediae, is treated as a watershed: roughly four hundred of seven hundred Spartans fell, and so did the myth of hoplite invincibility. Theban hegemony followed, made durable by the liberation of Messenia in 369 and the fortification of Megalopolis in 368, which permanently cost Sparta its helot economy; the system collapsed with Epaminondas at Mantinea in 362, leaving Greece open to Macedon, whose king had been a hostage at Thebes during these very years.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leuctra', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Leuctra', publisher: 'Britannica' },
  ],
  story: {
    cause: "A proud city tried to split its neighbours, but they reunited.",
    what: "Their captain packed his finest fighters very thick upon the left. The enemy ruler died.",
    consequence: "The proud city no longer led the neighbours. Slave folk nearby later walked free.",
  },
};

export const nemea394: EraEvent = {
  id: 'nemea_394',
  date: '-394',
  precision: 'year',
  title: 'Sparta beats the four-city league at Nemea',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Argos', 'Athens', 'Corinth', 'Thebes'],
  figures: [],
  note: "The year 394 BC, a Spartan victory over Thebes, Corinth, Athens and Argos in the Nemea valley, and the outnumbered hoplite attack that crushed the Athenians first, are common ground. Aristodemus and Thrasybulus, the troop tables, and the stele of Dexileos belong to the battle narrative. The Corinthian War is dated 395 to 387 BC. Athens also called the day the battle of Corinth.",
  mapNote:
    'Nemea marks the battlefield in the valley of the Nemea River in Corinthian territory, near the modern village of Neméa.',
  levels: {
    primary: {
      cause: "After Sparta won the long war, Argos, Athens, Corinth and Thebes joined to pull that power down. In 394 BC a Spartan army marched to meet them.",
      what: "The armies fought in the river valley of the Nemea. The Spartans were fewer, but they crushed the Athenian wing first and then turned on the rest of the line.",
      consequence: "The league’s army broke. Sparta held the advantage on the Greek mainland in the early fighting of the Corinthian War.",
    },
    secondary: {
      cause: "The Corinthian War opened in 395, when Argos, Athens, Corinth and Thebes tried to destroy the ascendancy Sparta had gained in the Peloponnesian War. The next year a Peloponnesian army under Aristodemus came north into Corinthian country. Allied hoplites mustered from those four cities, with Euboeans and others filling the line, and Thrasybulus is named over the Athenian contingent.",
      what: "Contact came on the bed of the Nemea river, near the later town of Nemea. Spartan drill in the heavy-armed formation let a smaller phalanx overlap the Athenian files, roll them up, and wheel into Boeotians, Argives and Corinthians who were still engaged to their front. Cavalry and light troops are listed on both sides, but the decision was an infantryman’s fight.",
      consequence: "Allied dead and wounded are put far above the Peloponnesian loss, and the coalition’s field army was scattered for that season. The success did not end the war. Fighting continued on land and at sea until the peace that closed the decade, and Athenians long called this same day the battle of Corinth.",
    },
    university: {
      cause: "Fourth-century balance-of-power politics, not a border raid, produced the coalition. Thebes, Corinth, Argos and the revived Athenian democracy each had a separate grievance against the post-war settlement, and Persian subsidy, familiar from the Ionian war, hovered over the diplomacy even when it is not itemised for this morning. Aristodemus commanded because a king was not required for a league muster of this scale. The Athenian memory-name, battle of Corinth, shows that local spectators placed the killing in the Isthmus approaches rather than at the Nemean sanctuary itself.",
      what: "Hoplite mechanics explain a numerically inferior win. Files that overlapped an enemy’s right, the unshielded side, could wheel and take successive contingents in flank while those contingents were still locked to their front. Tabulated strengths give the Peloponnesians about 18,000 to 19,000 heavy infantry, 600 horse, 300 archers and 400 slingers, against some 24,000 allied hoplites and about 1,550 horse, the foot including roughly 6,000 Athenians, 7,000 Argives, 5,000 Boeotians, 3,000 Corinthians and 3,000 Euboeans. Losses are entered near 1,100 and 2,800. Dexileos the cavalryman, whose stele survives, died that summer near Corinth, either here or in a fight immediately beside it.",
      consequence: "A tactical master-class did not restore the unchallenged Sparta of 404. The coalition’s force was broken for a season, which is a smaller claim than the destruction of the alliance. Coronea, fought the same year, and the long drag to the King’s Peace show a war that absorbed this victory without ending. Later analysts therefore rank Nemea as proof of Lacedaemonian infantry method, and as evidence that method alone could not keep the cities obedient once Thebes and Athens had recovered their nerve.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Nemea",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Nemea",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Four towns joined against one proud city and began a struggle.",
    what: "Fewer soldiers still beat the bigger side beside a waterless stream.",
    consequence: "That win handed the proud city a starting lead on land.",
  },
};

/**
 * The siege of Plataea, -429, from Wikipedia 'Siege of Plataea' and the Britannica place
 * article 'Plataea'. The two disagree on the year of the first Theban attack, on the year of
 * the surrender and on which city pulled the town down, so the card is dated to the Spartan
 * investment alone, the one year both give. The pin reuses the node already shipped for the
 * battle of 479 BCE, two generations earlier on the same ledge.
 */
export const plataea429: EraEvent = {
  id: 'plataea_429',
  date: '-429',
  precision: 'year',
  title: 'Siege of Plataea',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Thebes', 'Athens'],
  figures: [],
  note: 'The siege account dates the blockade 429 to 427 BC and puts the surrender in 428 BC, while its own surrender chapter dates that event to the summer after the breakout. The place account dates the Theban attack to 431, the Spartan investment to 429, and the razing to 427. On the destruction, the siege account makes the Thebans the party that razed the town and the Spartans the party that killed the prisoners, while the place account credits the Spartans with razing it. The siege account records a rebuilding in 386 and a second destruction in 373; the place account mentions the occupation to 387 and the wreck of 373, and assigns the refounding after 338 to Philip II and Alexander III together. The date 429 BCE is the year the Spartan siege began, which both pages give alike.',
  mapNote: 'Plataea was the Boeotian town on the northern flank of Mount Cithaeron, holding the road from Thebes toward the Isthmus of Corinth. It is the same settlement as the battle of 479 BCE, taken in by Thebes by night and then blockaded by Sparta from 429 BCE.',
  levels: {
    primary:
    {
      cause: 'Theban fighters slipped into Plataea by night and failed to take it. Thebes called on Sparta, and in 429 BCE a Spartan army under king Archidamus II came against the town.',
      what: 'The Peloponnesian force wasted the crops and ringed the town with fortifications. The Plataeans held out through a night breakout and a final surrender, and more than two hundred of them were put to death.',
      consequence: 'Thebes levelled the town and kept the ground for a century. Athens sheltered the survivors, and Plataea stood again only after Philip II of Macedon refounded it following 338 BCE.',
    },
    secondary:
    {
      cause: 'Plataea stood on a ledge north of Mount Cithaeron, watching the road from Thebes to the Isthmus of Corinth. Its refusal to join the Boeotian league had driven it to Athens by 519 BCE, and its full levy had fought at Marathon. Three hundred Thebans were taken in after dark on a stormy moonless night and were destroyed in the streets. Two summers later King Archidamus II arrived, offered protection in exchange for neutrality, and began the blockade when Plataea refused.',
      what: 'Archidamus wasted the harvest, then closed the town inside a line of fortifications, because his devices against the defences had all failed. A stormy winter night let some two hundred men force the works, and most of them escaped. The rest gave themselves up the next summer, once every store was empty, trusting a promise of fair judgement; each prisoner was asked whether he had done Sparta any service in the war, each had to answer no, and the prisoners were killed, Athenians among them.',
      consequence: 'Over two hundred Plataeans died, twenty-five of them Athenians. The Thebans razed the settlement, worked its timber into a large inn beside the precinct of Hera, and turned the metal of the walls into couches for the goddess. Thebes kept the site until 387 BCE and wrecked the rebuilt town again in 373 BCE, and Plataea stood only after Philip II of Macedon raised it following 338 BCE.',
    },
    university:
    {
      cause: 'Plataea was a Boeotian question before an Athenian one. A ledge about 300 metres above the sea, north of Mount Cithaeron and below the modern village of Plataiaí, commanded the road from Thebes to the Isthmus. Refusal of the sixth-century Boeotian league brought an Athenian guarantee from 519 BCE; the full Plataean levy of roughly a thousand men marched to Marathon in 490 BCE, and after the victory of 479 BCE Pausanias declared the ground inviolable. Three hundred Thebans, admitted after dark by two citizens on a stormy moonless night, were killed by a citizenry that included women and slaves, and a Boeotian relief column was held off by the flooded Asopos. King Archidamus II then took the harvest, demanded neutrality as the price of Spartan protection, and invested the town in 429 BCE.',
      what: 'The investment of 429 BCE found Archidamus II working against a town he could not storm. The Peloponnesian army cut the crops, tried several new devices against the defences, all of them unsuccessful, and settled at last on a line of fortifications drawn around the city with a guard upon the works. That blockade succeeded where escalade had not. Inside the walls the stores ran low, and in the winter of the next year a breakout was planned; of the men willing to risk it, 212 reached safety on a dark, stormy night. Those who stayed behind trusted a promise of fair trial and surrendered in the following summer. Each prisoner was asked one question, whether he had done the Lacedaemonians or their allies any service in the war, and each had to answer no. Over 200 were killed, 25 of them Athenians.',
      consequence: 'The killing ended a town rather than a campaign. The Thebans pulled Plataea down and spent its timber on an inn two hundred feet square attached to the precinct of Hera, and made couches of the brass and iron of the walls, dedicated to the same goddess beside a stone chapel of a hundred feet square. The cult of Hera outlived the war and later held sculpture by Callimachus. Thebes held the site until 387 BCE, when the Peace of Antalcidas broke its league and rebuilding followed in 386 BCE; the rise of Epaminondas allowed a second destruction in 373 BCE. Athens sheltered the survivors. After Chaeronea, Philip II of Macedon refounded Plataea as a symbol of Greek courage in resisting Persia, and Theban land was shared among the Boeotian cities after Alexander destroyed Thebes in 335 BCE.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Plataea', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/place/Plataea', publisher: 'Britannica' },
  ],
  story: {
    cause: "Neighbours sneaked inside a small city, then lost.",
    what: "A bigger ally built a wall around the fields. People inside finally gave up.",
    consequence: "The winners flattened every house. Friends far away hid the living.",
  },
};

export const plataea429Place: EraLine = {
  id: 'plataea_429_place',
  name: 'Plataea',
  from: '-429',
  to: '-429',
  domain: 'land',
  mover: 'Sparta',
  summary: 'A Spartan army under King Archidamus II invested Plataea in 429 BCE, ringed it with fortifications, and after a breakout and a surrender the town was pulled down and its land kept by Thebes.',
  waypoints: [{ name: 'Plataea', lat: 38.2208936, lng: 23.2737305 }],
  sources: plataea429.sources,
};

/**
 * Philip II of Macedon, the king behind `olynthus_348`. Wikipedia's own life of him and the
 * Britannica article by a named classicist are both cached; only Britannica's article body is
 * quoted, never its Top Questions block, and the two disagree on his birth year, on the spelling
 * of the royal capital and on whether half-brothers were inside Olynthus.
 */
export const philipIiMacedon: EraFigure = {
  id: 'philip_ii_macedon',
  name: 'Philip II',
  role: 'king of Macedon',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'The two accounts differ on the small facts. Wikipedia gives his birth as either 383 or 382 BCE and his death in October 336 BCE at Aigai, and it says he held the crown as regent for his infant nephew Amyntas IV before taking it. Britannica dates only the accession, to 359, on the death of Perdiccas meeting an Illyrian invasion, and it spells the royal capital Aegae. Wikipedia also says two half-brothers claiming the throne were inside Olynthus when it fell; Britannica does not mention them.',
  story: 'After his brother’s death in an Illyrian fight, he took the crown. From 359 BCE he made Macedon’s army Greece’s strongest.',
  bio: {
    primary: 'Philip II was king of Macedon from 359 to 336 BCE. He took the throne after his brother Perdiccas III was killed fighting the Illyrians, and he made the Macedonian army the strongest in Greece.',
    secondary: 'Philip came to the throne of Macedon in 359 BCE after his brother Perdiccas III died in battle against an Illyrian invasion. One account says he had been regent for his infant nephew and kept the crown for himself. He rebuilt the army with longer pikes, drilled troops and siege engines, and used alliances as relentlessly as he used force. In 348 BCE he destroyed Olynthus, the head of the Chalcidian League, and annexed its territory, selling much of its people into slavery.',
    university: 'Philip II (born 383 or 382 BCE, killed 336 BCE) turned Macedon from a threatened frontier kingdom into the leading power in Greece. He inherited the throne suddenly in 359 after Perdiccas III fell to the Illyrians; one account casts him as regent for the boy king Amyntas IV. His innovations were the sarissa-armed phalanx, combined arms, artillery and permanent drilling, together with marriages and treaties that isolated each opponent. Against Olynthus in 348 he first stripped the league’s outlying towns, then took the capital, whose defenders included two half-brothers claiming Macedon’s throne. He was killed at Aegae, the old Macedonian capital, and his son Alexander inherited the army and the claim on Greece. One author sums up the anxiety he caused south of Olympus: even his friends wondered whether he should be admitted into the heart of Greece with an army.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Philip_II_of_Macedon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Philip-II-king-of-Macedonia', publisher: 'Britannica' },
  ],
};

export const cyrusIi: EraFigure = {
  id: 'cyrus_ii',
  name: 'Cyrus',
  role: 'King of Persia',
  country: 'Persia',
  allegiance: 'Persia',
  note: 'One account calls him Cyrus the Great and dates the entry into Babylon after Opis in late 539 BCE. Another says that in October 539 the Persian king took Babylon. A chronicle says Cyrus entered the city in 539 BCE.',
  story: 'After the opening triumph he walked into the capital. Its ruler became his captive.',
  bio: {
    primary: 'Cyrus, king of Persia, entered Babylon in October 539 BCE, after a victory at Opis, and took King Nabonidus.',
    secondary: 'Cyrus was the Persian king who took Babylon in 539 BCE. Two accounts place that capture in October. He is named as the leader of the campaign that defeated the Babylonians at Opis and then entered the city. Nabonidus, the king he found there, was taken prisoner. One account has Cyrus greeted by the inhabitants after an occupation without a battle inside the walls. Another says the city fell easily and that violence followed. The life they share is the king who possessed Babylon and ended Nabonidus’s reign.',
    university: 'Cyrus is the Persian king whose army took Babylon in 539 BCE and captured Nabonidus. A narrative of the fall calls him Cyrus the Great, sets a victory at Opis just before the entry, and has the old king surrender. A life of Cyrus dates the taking of the city and of its king to October 539 and quotes a chronicle on killing after the capture. The Babylonian chronicle, written in a tone hostile to Nabonidus, says Cyrus entered, spoke a greeting, and found the temples’ rites uninterrupted, the year being the seventeenth of the king he replaced. No single day is printed by all three, so the life keeps October 539 and not a day. What they affirm is his kingship and the capture of Babylon.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Babylon', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/babylonian-chronicles/', publisher: 'Encyclopaedia Iranica' },
    { url: 'https://www.livius.org/articles/person/cyrus-the-great/', publisher: 'Livius' },
  ],
};

export const nabonidus: EraFigure = {
  id: 'nabonidus',
  name: 'Nabonidus',
  role: 'King of Babylon',
  country: 'Babylon',
  allegiance: 'Babylon',
  note: 'One account says he surrendered and was deported. Another says he was captured in October 539 BCE. A chronicle says he was taken prisoner when Babylon was occupied in 539 BCE.',
  story: 'Cyrus marched into Babylon in October 539 BCE. Its monarch left as a captive.',
  bio: {
    primary: 'Nabonidus, king of Babylon, was taken prisoner when Cyrus entered the city in October 539 BCE.',
    secondary: 'Nabonidus was the last king of Babylon, and he lost that throne in 539 BCE when Cyrus took the city. A defeat at Opis came first. One account says he surrendered and was deported after the Persians entered. Another says the Persian king captured him in October. A chronicle of his seventeenth year says he was made a prisoner when Babylon was occupied. The life they share is the king whose reign ended in captivity at the Persian capture.',
    university: 'Nabonidus is the Babylonian king whom Cyrus removed in 539 BCE. A history of the fall calls him the last native ruler, son of a priestess, and says that after Opis he surrendered and was sent away. A life of the conqueror says the king of the city was captured in October, when the taking itself was easy. The chronicle that bears Nabonidus’s name dates the Persian victory at Opis, the capture of Sippar, and his own imprisonment to his seventeenth year, and it says the capital was occupied without a battle. Disputes about his gods and his absences are not in every account, so they are omitted. The life is his kingship in Babylon and its end as a Persian prisoner in 539 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Babylon', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/babylonian-chronicles/', publisher: 'Encyclopaedia Iranica' },
    { url: 'https://www.livius.org/articles/person/cyrus-the-great/', publisher: 'Livius' },
  ],
};

export const dariusI: EraFigure = {
  id: 'darius_i',
  name: 'Darius I',
  role: 'King of Persia',
  country: 'Persia',
  allegiance: 'Persia',
  note: 'He is Darius I the Great in one account, which starts his Aegean plan in 492 BCE. The other calls him King Darius I and places the defeat of his expedition at Marathon in 490 BCE. He is not described as present on the field.',
  story: 'Persia’s king sent the force Athens crushed. Marathon in 490 BCE ended that expedition.',
  bio: {
    primary: 'Darius I, king of Persia, sent the expedition that the Athenians defeated on the plain of Marathon in 490 BCE.',
    secondary: 'Darius I was the Persian king behind the landing at Marathon. In 490 BCE the force he had sent was beaten there by the Athenians. One account calls the battle the climax of his first attempt to subjugate Greece. The other names him Darius I the Great and says he had decided to extend his power across the Aegean. Datis and Artaphernes commanded on the beach, so this life does not put the king on the field. What both affirm is that Marathon was a defeat for his invasion.',
    university: 'Darius I is the Persian king whose attempt on Greece failed at Marathon in 490 BCE. A battle history makes the voyage a reply to Athenian help in a revolt, and it has him swear to burn the cities that had injured him, without bringing him to the plain in person. A campaign history dates his resolve to 492 and then follows Datis and Artaphernes to the shore he had chosen, where the Athenian army destroyed the chance of a quick capture. The king’s presence is not claimed. A day inside the year is not agreed. The life they share is his decision to invade and the loss of that expedition at Marathon.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marathon', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/marathon-490-bce/', publisher: 'Livius' },
  ],
};

export const miltiades: EraFigure = {
  id: 'miltiades',
  name: 'Miltiades',
  role: 'Athenian general',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'Both accounts name him among the Athenian commanders at Marathon in 490 BCE. One says he ordered the attack. The other says he had been driven from a principality on the Hellespont.',
  story: 'Athens’s commander met the opposing host on that plain in 490 BCE. His side won.',
  bio: {
    primary: 'Miltiades was an Athenian general at Marathon in 490 BCE, where the Athenians defeated the Persian force on the plain.',
    secondary: 'Miltiades commanded among the Athenians at the Battle of Marathon in 490 BCE. The city won, and Plataea had sent help. One account says he ordered the general attack, strengthened the flanks, and drew the best Persian troops into the centre. The other names him as a general with a grievance, because Persia had forced him out of a principality at the Hellespont, and it includes him in a later written life. The life they share is his place among the commanders of the victory on that plain.',
    university: 'Miltiades is the Athenian general both accounts name at Marathon in 490 BCE, on the day the city’s army beat the Persian landing. A battle history gives him the order to attack, a heavier flank, and a centre used as bait. A campaign history introduces him as one commander among others, nursing an old expulsion from the Hellespont, and later notes a Roman biography and a Byzantine lexicon that tell the fight again. Those frames are wider than the rank itself. No independent office, and no death, is dated by both. The life is his command in the Athenian victory at Marathon.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marathon', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/marathon-490-bce/', publisher: 'Livius' },
  ],
};

export const pelusium525: EraEvent = {
  id: 'pelusium_525',
  date: '-525',
  precision: 'year',
  title: 'Cambyses wins at Pelusium and takes Egypt',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Persia', 'Egypt'],
  figures: ['cambyses_ii'],
  note:
    'The longer record dates little in this passage precisely and leans on Greek writers: it puts the fighting at Pelusium in 525 BC, gives the flight to Memphis, the capture of the pharaoh after Memphis fell, and his suicide after a failed revolt, with the losses taken from Ctesias, fifty thousand against seven thousand. The shorter record prints 525 BC as the year of the conquest, places the battle in the Nile Delta, adds the capture of Heliopolis and Memphis, and credits the plan to Cyrus. It also sets aside the cruelty story: Herodotus attributed many atrocities in Egypt to madness, while contemporary Egyptian sources suggest those accusations must largely be discounted, and early rule was conciliatory. Sacred animals in the front line come from a later writer and are handed down as an allegation. Only one writer names the desert road from Gaza, so that road is not marked. Both name the fight at Pelusium and the capture of Memphis afterwards, and those two towns are the places shown. Heliopolis is named in only one of them.',
  mapNote:
    'In 525 BC Cambyses broke the Egyptian army at Pelusium, on the eastern edge of the Nile Delta. The survivors fled to Memphis, which he then took.',
  levels: {
    primary: {
      cause:
        'Cambyses II of Persia wanted Egypt, and an Arabian king who hated the pharaoh Amasis opened the desert road to its eastern town.',
      what:
        'The fighting that decided Egypt fell at Pelusium in 525 BC. The Persians broke the Egyptian force there, and the survivors fled in disorder toward Memphis.',
      consequence:
        'Egyptian resistance collapsed. Cambyses took the Delta and the Nile, and Egypt passed under a Persian master.',
    },
    secondary: {
      cause:
        'Behind the war the longer record places a tricked marriage, an insulted Persian king, and a Greek commander named Phanes of Halicarnassus, who had served the pharaoh and escaped to Persia to advise the invasion. The shorter record credits the planning to Cyrus and names three helpers: Polycrates of Samos, Phanes, and Arabs, who provided water for the crossing of the Sinai Desert. Cambyses also asked the King of Arabia for safe passage along the desert road from Gaza to Pelusium, and the Arabian king granted it and supplied troops.',
      what:
        'The struggle that settled Egypt came at Pelusium in 525 BC. Ctesias gives fifty thousand Egyptians fallen against seven thousand on the Persian side. After a short fight the troops of Psamtik fled, the retreat turned into a rout, and the men who escaped took shelter in Memphis, where they were besieged in their stronghold. Pelusium probably surrendered itself immediately after the battle. Cambyses then held Heliopolis and Memphis, and resistance collapsed.',
      consequence:
        'The pharaoh was captured after the fall of Memphis and allowed to live under Persian watch; he later committed suicide after attempting a revolt. Cambyses kept Egypt and planned expeditions against Ethiopia, the Oasis of Amon, and Carthage. He reached the northern part of Ethiopia before running short of supplies, and a detachment sent out from Thebes captured al-Kharijah Oasis but perished in a sandstorm.',
    },
    university: {
      cause:
        'The motive story is handed down, not given. Herodotus builds the quarrel out of a physician demanded from Amasis, a substituted bride, and an oath of revenge; Polybius records that only Gaza resisted on the frontier; and Phanes of Halicarnassus, once a councillor of Amasis, was pursued to Lydia and escaped through Lycia to counsel the invader. The shorter record strips the romance: the conquest of Egypt was planned by Cyrus, executed in 525 BC, and made possible by Polycrates of Samos, by Phanes, and by Arab water for the crossing of the Sinai Desert.',
      what:
        'Pelusium stood on the eastern approach to the Nile Delta, and the army reached it along the desert road with Arabian guides. Ctesias reports fifty thousand Egyptian dead and seven thousand Persian, a ratio no other record carries. Herodotus, walking the ground later, found the fields strewn with bones and judged Egyptian skulls harder than Persian ones, which he ascribed to Egyptian head shaving and Persian coverings. Polyaenus adds that cats, among other sacred Egyptian animals, were set against the Egyptian army. Psamtik lost, fled, and was besieged at Memphis.',
      consequence:
        'Egypt passed to a Persian master, and the victory carried Cambyses further south than any Persian king had marched: the northern part of Ethiopia annexed, a detachment at al-Kharijah Oasis, a plan against Carthage never attempted. Conquest did not settle his house. Before going to Egypt he had killed his brother Bardiya, whom Herodotus called Smerdis; Gaumata the Magian seized the Achaemenid throne in March 522, and Cambyses died in Syria in the summer of that year, by his own hand or by accident.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pelusium', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cambyses-II', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A far-away ruler longed for a rich river land.",
    what: "Soldiers clashed at the river mouth. Losers ran home to a big city.",
    consequence: "The river land gained a new ruler. Old fighters gave up.",
  },
};

const pelusium525Place: EraLine = {
  id: 'pelusium_525_place',
  name: 'Pelusium to Memphis',
  from: '-525',
  to: '-525',
  domain: 'land',
  routeKind: 'march',
  mover: 'Persia',
  summary:
    'In 525 BC Cambyses II defeated the Egyptian army at Pelusium and then took Memphis, where the survivors had fled.',
  waypoints: [
    { name: 'Pelusium', lat: 31.0427961, lng: 32.540289 },
    { name: 'Memphis', lat: 29.8544582, lng: 31.2615188 },
  ],
  sources: pelusium525.sources,
};

export const cambysesII: EraFigure = {
  id: 'cambyses_ii',
  name: 'Cambyses II',
  role: 'King of Persia',
  country: 'Persia',
  allegiance: 'Achaemenid Persia',
  note:
    'The two records agree on the conquest and part on the man. The shorter one gives reign dates of 529 to 522 BC, the regency at Babylon in 530, the New Year ritual of 538, and a death in Syria in 522, by his own hand or by accident; it calls the planning Cyrus and the achievement Cambyses. The longer one builds the quarrel from a physician, a substituted bride, and an oath, and charges him with atrocities attributed to madness, which contemporary Egyptian sources suggest must largely be discounted. Sacred animals in the front line are carried by a later writer and are reported as an allegation. Arab water and Greek helpers belong to the shorter record; the substituted bride and the oath belong to the longer one.',
  story: "That Persian ruler’s oldest boy seized the Nile land in 525 BC. A clash beside Pelusium opened two further cities.",
  bio: {
    primary:
      'Cambyses II was the Persian king who conquered Egypt in 525 BC. Eldest son of Cyrus the Great, he won the battle of Pelusium, then took Heliopolis and Memphis.',
    secondary:
      'Cambyses II held the Persian throne from 529 to 522 BC and began with Babylon: in 538 he performed the ritual duties of a Babylonian king at the New Year festival, and in 530 he was appointed regent there. The conquest of Egypt, planned by Cyrus, was his own achievement, helped by Polycrates of Samos, by Phanes, a Greek general in the Egyptian army, and by Arabs who provided water for the crossing of the Sinai Desert. He died in Syria in 522, on the way home, when reports of a revolt reached him.',
    university:
      'Cambyses II, eldest son of Cyrus II the Great by Cassandane, ran Babylonian affairs before the Egyptian war, and the shorter record keeps the New Year ritual of 538 and the regency of 530 as its anchors. The longer record personalises the quarrel: a physician demanded from Amasis, a bride substituted, an oath to avenge the insult, and Phanes of Halicarnassus counselling the march after an escape through Lycia. The shorter one lists helpers and water instead, and dates the battle of Pelusium to 525 BC, followed by Heliopolis and Memphis. Herodotus charged him with atrocities in Egypt and attributed them to madness, yet contemporary Egyptian sources suggest those accusations must largely be discounted, and at the beginning of his rule he pursued a conciliatory policy. He died in Syria in the summer of 522, by his own hand or by accident.',
  },
  sources: pelusium525.sources,
};


export const xerxesI: EraFigure = {
  id: 'xerxes_i',
  name: 'Xerxes',
  role: 'King of Persia',
  country: 'Persia',
  allegiance: 'Persia',
  note: 'At Thermopylae one account marks a Persian victory and the other a Spartan defeat, both in 480 BCE. At Salamis the same year every account gives the victory to the Greeks. Days inside September are not the same.',
  story: 'The invader forced the pass held by the Spartans. Later that season his ships were lost in the straits.',
  bio: {
    primary: 'Xerxes, king of Persia, broke the Greek stand at Thermopylae in 480 BCE, and the same year his fleet was defeated at Salamis.',
    secondary: 'Xerxes was the Persian king who invaded Greece in 480 BCE. At the pass of Thermopylae his army defeated the Spartans under Leonidas, who was killed. Later in the same year the Greek fleet beat his navy in the straits of Salamis, where Themistocles commanded the allies. One account has him watch that sea fight from a hill. Another says the loss forced him to postpone further attacks by land. The life they share is the king who won the pass and lost the battle in the straits.',
    university: 'Xerxes is the Persian king of the invasion of 480 BCE. At Thermopylae both a battle history and a campaign history give him the victory over Leonidas’ Spartans and open the road into Greece. At Salamis those histories, and a third, give the victory to the Greek fleet under Themistocles, in the straits by the island near Athens. He is said, in one account, to have looked on from high ground, and in another to have delayed his next march for a year. A September day is not printed alike, so the life uses only the year. What the pages share is his success at the pass and his naval defeat at Salamis.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Thermopylae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/thermopylae-480-bce/', publisher: 'Livius' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamis', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/event/Battle-of-Salamis', publisher: 'Britannica' },
  ],
};

export const leonidasI: EraFigure = {
  id: 'leonidas_i',
  name: 'Leonidas',
  role: 'King of Sparta',
  country: 'Sparta',
  allegiance: 'Sparta',
  note: 'One account says he stayed with 300 Spartans and 700 Thespians and that they fought to the death. The other says that when he fell, the survivors were killed on a hill. Proposed days in 480 BCE do not agree.',
  story: 'He stood in the defile until the enemy forced it. That end cost him his life.',
  bio: {
    primary: 'Leonidas, king of Sparta, held the pass at Thermopylae against Xerxes in 480 BCE and was killed when the Persians broke through.',
    secondary: 'Leonidas was the Spartan king sent to Thermopylae in 480 BCE, when Xerxes invaded Greece. He commanded the Greeks in the pass. The Persians forced the position, and he was killed. One account says he remained with 300 Spartans and 700 Thespians after sending the rest away, and that those who stayed fought to the death. The other says he fell, that men fought over his body, and that the last of his soldiers died under arrows. The life they share is the king who defended the pass and died in its loss.',
    university: 'Leonidas is the Spartan king whom both accounts place at Thermopylae in 480 BCE, opposite Xerxes. A battle history has him learn of a path behind the position, dismiss the greater part of the allies, and die with the 300 Spartans and 700 Thespians who remained, the stand being fought to the death. A campaign history calls the defeat the most famous of several fights at that pass, has him fall in a final charge, and then has the remnant shot down on a hill. It keeps the same 700 Thespians beside the Spartans. An oracle that Sparta must lose a king is offered as his motive in one account only. The life is his command of the pass and his death when it fell.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Thermopylae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/thermopylae-480-bce/', publisher: 'Livius' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=7:chapter=37', publisher: 'Perseus Digital Library' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=7:chapter=201', publisher: 'Perseus Digital Library' },
  ],
};

export const themistocles: EraFigure = {
  id: 'themistocles',
  name: 'Themistocles',
  role: 'Athenian commander',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'All three accounts name him as the Greek commander at Salamis in 480 BCE and say he drew the Persian fleet into the strait. One adds a message carried by a slave and allows that the story may be untrue.',
  story: 'The Greek commander beat Persia’s navy in the straits. Salamis in 480 BCE was that victory.',
  bio: {
    primary: 'Themistocles commanded the Greek fleet that defeated the Persian navy in the straits of Salamis in 480 BCE.',
    secondary: 'Themistocles was the Greek commander at Salamis in 480 BCE, when the allied fleet defeated the ships of Xerxes. The fight was in the straits by the island, near Athens. Each account says he drew the larger Persian fleet into that narrow water, where it could not use its numbers. One account has him send a false report and lets the king watch the defeat from a hill. The life they share is his command of the victory in the straits.',
    university: 'Themistocles is the commander every account names on the Greek side at Salamis in 480 BCE. A battle history puts him at the head of an alliance and gives him the victory over Xerxes’ fleet in the straits between the mainland and the island. A shorter history says he lured the Persians into the narrows between Salamis and Piraeus, where Greek ships rammed and boarded. A campaign history has him send a slave with word that the allies were about to leave, and it marks the tale as possibly untrue, while still placing him in command of the fleet that struck at dawn. Hull counts differ and are omitted. The life is his command of the naval victory at Salamis.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamis', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/event/Battle-of-Salamis', publisher: 'Britannica' },
    { url: 'https://www.livius.org/articles/battle/salamis-480-bce/', publisher: 'Livius' },
  ],
};

export const pausanias: EraFigure = {
  id: 'pausanias',
  name: 'Pausanias',
  role: 'Spartan commander',
  country: 'Sparta',
  allegiance: 'Sparta',
  note: 'One account calls him the Spartan general who commanded the allied Greeks at Plataea. The other says the Greek army at Cithaeron was commanded by Pausanias and that the Persians were defeated on the plain north of the city. A month is printed in only one account.',
  story: "He led the Greek alliance near Plataea in 479 BCE. Persia’s host lost.",
  bio: {
    primary: 'Pausanias commanded the Greek alliance that defeated the Persian army near Plataea in 479 BCE.',
    secondary: 'Pausanias was the Spartan who commanded the allied Greeks at Plataea in 479 BCE. Mardonius led the Persian army he defeated on the plain by the city. One account calls him the general of the alliance and the victory a Greek one, after which Persia left central Greece. The other says the army united under him at Cithaeron and that the decisive battle north of Plataea ended in a Persian defeat. The life they share is his command of that victory.',
    university: 'Pausanias is the Spartan commander both accounts credit with the allied army at Plataea in 479 BCE. A battle history calls him the general of the Greek troops and pairs his victory with the Persian loss of Attica and Boeotia. A campaign history has the cities unite at Cithaeron under his orders because Mardonius could not break them, then places the defeat of the Persians on the plain north of the city, and notes that an ancient narrative says little about his manoeuvres while still leaving him in command. No month is shared, so the life is dated only to 479. What both affirm is that he led the army which beat Mardonius at Plataea.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Plataea', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/plataea-479-bce/', publisher: 'Livius' },
  ],
};

export const mardonius: EraFigure = {
  id: 'mardonius',
  name: 'Mardonius',
  role: 'Persian commander',
  country: 'Persia',
  allegiance: 'Persia',
  note: 'One account says he was killed at Plataea. The other does not. Both say he commanded the Persian army that was defeated there in 479 BCE.',
  bio: {
    primary: 'Mardonius commanded the Persian army that the Greeks defeated near Plataea in 479 BCE, after Xerxes had left Greece.',
    secondary: 'Mardonius was the Persian general left in Greece when Xerxes withdrew, and in 479 BCE he led the army that lost at Plataea. Pausanias commanded the allies who defeated him on the plain. One account places his camp near the city and calls the battle the last on land in that invasion. The other says he had too few troops to master the Greek force gathered at Cithaeron. His death is told in only one account, so the life does not state it. What both affirm is his command of the army that was beaten.',
    university: 'Mardonius is the Persian commander whom both accounts leave in Europe after Salamis, and whom both then place at Plataea in 479 BCE. A battle history has him lead an army that included Greek allies from Boeotia, Thessaly, and Macedon, and it records a Greek victory that drove Persia from Attica and Boeotia. A campaign history says his numbers were too small for the host Pausanias had assembled, and that on the plain north of the city the Persians were defeated and their camp was taken. A report that he was killed when the line broke is not repeated outside one account, so it is omitted. The life is his command of the invasion’s last field army and its defeat.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Plataea', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/plataea-479-bce/', publisher: 'Livius' },
  ],
};

export const alexanderIii: EraFigure = {
  id: 'alexander_iii',
  name: 'Alexander',
  role: 'Macedonian commander',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'All three accounts date his victory over Darius III at Gaugamela to 1 October 331 BCE. One says he was afterwards king of all Asia. The others call the battle the end of Darius’s power to hold the empire.',
  story: 'Macedon’s ruler overcame Persia’s king on the first of October. Their last meeting was at Gaugamela in 331 BCE.',
  bio: {
    primary: 'Alexander of Macedon defeated Darius III, king of Persia, at Gaugamela on 1 October 331 BCE.',
    secondary: 'Alexander led the Macedonian army that defeated Darius III at Gaugamela on 1 October 331 BCE. The battle is also called Arbela, and it was the second and last between the two kings. One account calls the victory the final blow to the Persian empire. Another places it in northern Iraq and reads it as the sign that Darius would fall and Alexander succeed him. A third says he was thereafter king of all Asia. The life they share is the commander who won that October battle.',
    university: 'Alexander is the Macedonian leader who beat Darius III at Gaugamela on 1 October 331 BCE. A battle history calls this their second and final meeting, credits his tactics and his light infantry, and treats the day as the completion of the conquest. A history of the war in northern Iraq calls the battle decisive and attaches it to a sign of Darius’s downfall and of Alexander’s succession. A third account says that after the victory he was, without question, king of all Asia, and that he had refused a night attack the evening before. No strength is common to the three. The life is his command of the victory that ended Darius’s resistance in the field.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gaugamela', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/gaugamela-331-bce/', publisher: 'Livius' },
    { url: 'https://www.worldhistory.org/Battle_of_Gaugamela/', publisher: 'World History Encyclopedia' },
  ],
};

export const dariusIii: EraFigure = {
  id: 'darius_iii',
  name: 'Darius III',
  role: 'King of Persia',
  country: 'Persia',
  allegiance: 'Persia',
  note: 'One account gives him the byname Codomannus. All three date his defeat at Gaugamela to 1 October 331 BCE and treat it as his last battle with Alexander.',
  story: 'Persia’s monarch lost to the Macedonian. The last clash, also called Arbela, came on 1 October 331 BCE.',
  bio: {
    primary: 'Darius III, king of Persia, was defeated by Alexander at Gaugamela on 1 October 331 BCE, their second and last battle.',
    secondary: 'Darius III was the Persian king whom Alexander defeated at Gaugamela on 1 October 331 BCE. The place is also called Arbela. One account says the defeat was the final blow to his empire. Another says a sign was taken to announce his downfall and Alexander’s succession, and it gives him the further name Codomannus. A third calls the day their final meeting and says Alexander was afterwards king of all Asia. The life they share is the king who lost that battle and, with it, the war in the field.',
    university: 'Darius III is the Persian king who fought Alexander for the last time at Gaugamela on 1 October 331 BCE. A battle history says he had already lost at Issus, that Gaugamela finished the Achaemenid resistance, and that the Macedonian victory led to his fall. A second history, placing the war in northern Iraq, styles him Codomannus and ties the day to the announced end of his reign. A third calls the meeting final and transfers the title of king of all Asia to the winner. Where the village stood is not agreed, so the life names only Gaugamela. What the accounts share is his kingship and his decisive defeat on that day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gaugamela', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/gaugamela-331-bce/', publisher: 'Livius' },
    { url: 'https://www.worldhistory.org/Battle_of_Gaugamela/', publisher: 'World History Encyclopedia' },
  ],
};

const babylon539Place: EraLine = {
  id: 'babylon_539_place',
  name: 'Persian advance from Opis to Babylon',
  from: '-539-10',
  to: '-539-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Persia',
  summary:
    'In October 539 BCE the Persian army defeated the Babylonians at Opis, marched on and took Babylon without a battle, and captured Nabonidus, king of Babylon.',
  waypoints: [
    { name: 'Opis', lat: 33.0946356, lng: 44.5229272 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Babylon', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/babylonian-chronicles/', publisher: 'Encyclopaedia Iranica' },
    { url: 'https://www.livius.org/articles/person/cyrus-the-great/', publisher: 'Livius' },
  ],
};

const eretriaMarathon490: EraLine = {
  id: 'eretria_marathon_490',
  name: 'Eretria to Marathon',
  from: '-490',
  to: '-490',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Persia',
  summary:
    'In 490 BCE the Persian fleet took Eretria on Euboea and then crossed to the bay at Marathon, the flat ground in Attica best suited to its cavalry.',
  waypoints: [
    { name: 'Eretria', lat: 38.3922898, lng: 23.7952709 },
    { name: 'Marathon', lat: 38.1532724, lng: 23.9620892 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marathon', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/marathon-490-bce/', publisher: 'Livius' },
  ],
};

const thermopylae480Place: EraLine = {
  id: 'thermopylae_480_place',
  name: 'Sardis to Thermopylae',
  from: '-480',
  to: '-480',
  domain: 'land',
  routeKind: 'march',
  mover: 'Persia',
  summary: 'In 480 BCE the army Xerxes had mustered at Sardis reached the pass of Thermopylae, where the Greek stand broke and Leonidas was killed.',
  waypoints: [
    { name: 'Sardis', lat: 38.4884501, lng: 28.0401682 },
    { name: 'Thermopylae', lat: 38.7956235, lng: 22.5100841 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Thermopylae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/thermopylae-480-bce/', publisher: 'Livius' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=7:chapter=37', publisher: 'Perseus Digital Library' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=7:chapter=201', publisher: 'Perseus Digital Library' },
  ],
};

const artemision480Place: EraLine = {
  id: 'artemision_480_place',
  name: 'Artemision',
  from: '-480',
  to: '-480',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Athens',
  summary:
    'The Greek fleet held the Persians for three days off Artemision in 480 BC, then withdrew to Salamis.',
  waypoints: [{ name: 'Artemision', lat: 39.0383309, lng: 23.3177589 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Artemisium', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Artemisium',
      publisher: 'Britannica',
    },
  ],
};

const melos416Place: EraLine = {
  id: 'melos_416_place',
  name: 'Melos',
  from: '-416',
  to: '-416',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary:
    'Athens besieged Melos in 416 BC, took the island city, and killed the men after it yielded.',
  waypoints: [{ name: 'Melos', lat: 36.7093441, lng: 24.5068338 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Melos', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Thuc.+5.116', publisher: 'Perseus Digital Library' },
  ],
};

const cyzicus410Place: EraLine = {
  id: 'cyzicus_410_place',
  name: 'Cyzicus',
  from: '-410',
  to: '-410',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Athens',
  summary:
    'Athens destroyed the Spartan fleet off Cyzicus on the Propontis coast in 410 BC.',
  waypoints: [{ name: 'Cyzicus', lat: 40.3879552, lng: 27.8705481 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cyzicus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/cyzicus/', publisher: 'Livius' },
  ],
};

const salamis480Place: EraLine = {
  id: 'salamis_480_place',
  name: 'Salamis',
  from: '-480',
  to: '-480',
  domain: 'sea',
  mover: 'Athens',
  summary: 'In 480 BCE a Greek fleet defeated the Persian navy in the straits of Salamis.',
  waypoints: [{ name: 'Salamis', lat: 37.9383706, lng: 23.5083736 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamis', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/event/Battle-of-Salamis', publisher: 'Britannica' },
    { url: 'https://www.livius.org/articles/battle/salamis-480-bce/', publisher: 'Livius' },
  ],
};

const artemisionSalamis480: EraLine = {
  id: 'artemision_salamis_480',
  name: 'Artemision to Salamis',
  from: '-480',
  to: '-480',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Athens',
  summary:
    'After the fighting off Artemision, the Greek fleet slipped away in 480 BCE and took station at Salamis opposite Athens, where it met the Persian navy.',
  waypoints: [
    { name: 'Artemision', lat: 39.0383309, lng: 23.3177589 },
    { name: 'Salamis', lat: 37.9383706, lng: 23.5083736 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamis', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/event/Battle-of-Salamis', publisher: 'Britannica' },
    { url: 'https://www.livius.org/articles/battle/salamis-480-bce/', publisher: 'Livius' },
  ],
};

const plataea479Place: EraLine = {
  id: 'plataea_479_place',
  name: 'Tanagra to Plataea',
  from: '-479',
  to: '-479',
  domain: 'land',
  routeKind: 'march',
  mover: 'Persia',
  summary: 'In 479 BCE Mardonius camped a night at Tanagra and marched on to the lands of Plataea, where the Greek alliance defeated his army.',
  waypoints: [
    { name: 'Tanagra', lat: 38.3279631, lng: 23.536722 },
    { name: 'Plataea', lat: 38.2208936, lng: 23.2737305 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Plataea', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=9:chapter=15', publisher: 'Perseus Digital Library' },
  ],
};

const eleusisPlataea479: EraLine = {
  id: 'eleusis_plataea_479',
  name: 'Eleusis to Plataea',
  from: '-479',
  to: '-479',
  domain: 'land',
  routeKind: 'march',
  mover: 'Sparta',
  summary: 'In 479 BCE the Greek army came to Eleusis, took the Athenians with it, and marched on to the plain near Plataea.',
  waypoints: [
    { name: 'Eleusis', lat: 38.047608, lng: 23.5348663 },
    { name: 'Plataea', lat: 38.2208936, lng: 23.2737305 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Plataea', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=9:chapter=19', publisher: 'Perseus Digital Library' },
  ],
};

const gaugamela331Place: EraLine = {
  id: 'gaugamela_331_place',
  name: 'Gaugamela',
  from: '-331-10-01',
  to: '-331-10-01',
  domain: 'land',
  mover: 'Macedon',
  summary: 'On 1 October 331 BCE Alexander defeated Darius III at Gaugamela in northern Iraq.',
  waypoints: [{ name: 'Gaugamela', lat: 36.6247222, lng: 43.4377778 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gaugamela', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/gaugamela-331-bce/', publisher: 'Livius' },
    { url: 'https://www.worldhistory.org/Battle_of_Gaugamela/', publisher: 'World History Encyclopedia' },
  ],
};

export const cunaxa401: EraEvent = {
  id: 'cunaxa_401',
  date: '-401',
  precision: 'year',
  title: 'Battle of Cunaxa',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Persia'],
  figures: [],
  note: "The fight is placed in 401 BC between Cyrus the Younger and Artaxerxes II. Mather and Hewitt, on Xenophon’s Anabasis, supply 3 September and the late-summer season on the Euphrates near Babylon. The march inland from Sardis is recorded with the satrap’s revolt. Shahbazi, in Encyclopaedia Iranica, calls the Greek result pyrrhic. Totals near 25,700 and 40,000, and Ctesias’s treatment of the king’s wound via Plutarch, are not a second independent head-count.",
  mapNote: 'Cunaxa is the second point on the march of Cyrus the Younger: both accounts give the same order, out of Sardis in the spring of 401 BC and then north to the Euphrates, where the two armies met.',
  levels: {
    primary: {
      cause: "Artaxerxes II was king of Persia, but his younger brother Cyrus wanted the throne and brought an army to take it from him.",
      what: "In 401 BC the brothers met at Cunaxa, on the Euphrates north of Babylon, and their soldiers fought for the crown.",
      consequence: "Cyrus was killed in the fighting. His Greek soldiers had won their part of the field, yet they were left deep in a hostile land and had to march home.",
    },
    secondary: {
      cause: "Cyrus, satrap in Anatolia, decided to overthrow his brother and gathered loyal Persians plus a large body of Greek hirelings. He led them inland from Sardis toward Babylonia. Artaxerxes waited with the royal army, Tissaphernes among the generals on the king’s side, on the Euphrates bank near Cunaxa.",
      what: "The clash came in the late summer of 401. Cyrus broke through toward the king and fell. Greek hoplites under Clearchus, with Cheirisophus also named, drove the troops opposite them. Artaxerxes was wounded and survived. Gobrias and Orontes are listed with the royal command. The day did not change who wore the crown.",
      consequence: "A Greek success on one wing could not crown a dead pretender. The hired contingent, later called the Ten Thousand, was stranded on the Euphrates with the royal host still in the field. Their retreat toward the sea became the famous sequel. The Achaemenid throne stayed with Artaxerxes.",
    },
    university: {
      cause: "The usurper’s logistics began at Sardis, not on the battlefield. A western satrap could hire peloponnesian spear-men and still needed Iranian retainers if he hoped to be accepted as king rather than as a foreign captain. Mather and Hewitt, editing Xenophon’s Anabasis, are the authorities cited for 3 September 401 as the day of contact, which the campaign narrative also calls late summer. Encyclopaedia Iranica’s discussion of the royal army supplies the round total of about 40,000 opposed to Cyrus.",
      what: "Shahbazi’s notice in Encyclopaedia Iranica labels the outcome a pyrrhic Greek victory, which captures the paradox: Clearchus’s hoplites cleared their front while the pretender’s death annulled the political aim. The same compilation gives Cyrus about 25,700 men, 15,700 of them Greek and 10,000 Persian. Casualties on both sides are left unknown. Ctesias, the king’s physician, is attested by Plutarch’s life of Artaxerxes, as cited through Dabrowa, treating a flesh wound in 401. That medical detail is the firmest proof that Artaxerxes was in reach of the melee.",
      consequence: "Xenophon’s Anabasis made the homeward march of the Ten Thousand a school-text of Greek hardiness, yet the dynastic fact is colder. A dead Cyrus could not distribute satrapies or protect his hirelings’ pay. Tissaphernes remained the crown’s man in the west. Clearchus’s later execution, recorded against his name, shows how quickly a victorious mercenary general became a bargaining chip. Babylonia was never going to be held by a phalanx whose employer had already fallen.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cunaxa",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Cunaxa",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A prince wanted his older sibling’s crown, so he hired fighters.",
    what: "They clashed beside a great river. The prince died during the clash.",
    consequence: "Hired men from afar were stuck. They battled back towards their own country.",
  },
};

export const aegospotami405: EraEvent = {
  id: 'aegospotami_405',
  date: '-405',
  precision: 'year',
  title: 'Battle of Aegospotami',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Athens'],
  figures: [],
  note: "The year 405 BC is given for the naval victory of Sparta over Athens, called the final battle of the Peloponnesian War. No calendar day is fixed. Eggenberger’s 170 Spartan ships and twenty escapes sit beside Diodorus 13.105.1 and Kagan’s 180 Athenian ships and 36,000 men, and beside Pomeroy’s 171 captured hulls and 3,000 executed sailors. The vice-admiralty under Aracus is described as a legal fiction after Arginusae.",
  mapNote: 'Aegospotami, the beach in the Hellespont where the Athenian fleet lay at anchor when the Spartans fell on it; the article places it in present-day Çanakkale Province, Turkey.',
  levels: {
    primary: {
      cause: "Athens still fed its people with grain ships that came through the Hellespont from the Black Sea, so the fleet on that water was the city’s last strength.",
      what: "In 405 BC the Spartan commander Lysander fell on the Athenian warships at Aegospotami and destroyed the navy, so that only a few hulls got away.",
      consequence: "Without ships, Athens could neither feed itself nor reach its allies. The city was besieged, then it surrendered, and the long war ended.",
    },
    secondary: {
      cause: "Sparta’s squadrons had been badly beaten at Arginusae, yet the war could not be finished while enemy triremes still kept the straits. Lysander, who had already won at sea, was sent out again. Corinth and the Peloponnesian League put crews beside his own, paid in large part by Persian money, and they took station where the grain route narrowed.",
      what: "Conon, Philocles and Adeimantus had the Delian ships on the open shore. Aracus was the named navarch beside Lysander, with Cleomedes of Samos also listed. The attack was sudden. Athenian crews never formed a proper line. A thin remnant escaped, and the rest of the armament was captured where it lay.",
      consequence: "Sparta now owned the crossing. Merchantmen could be stopped, and the island allies could no longer be supported by an Athenian squadron. Lysander was free to shut the harbour. Hunger, not another pitched fight, brought the city to accept terms in the following year.",
    },
    university: {
      cause: "Constitutional habit at Sparta allowed the navarchy once only, so the post-Arginusae reappointment is recorded as a legal fiction: Aracus held the office, Lysander the real authority as vice-admiral. Persian subsidy, rather than a Lacedaemonian surplus, manned the new hulls. The operational target was the Euxine supply corridor. Whoever commanded the narrows could starve the democracy or keep its assembly fed and its cleruchies within signalling distance. Pausanias, Guide to Greece, is the reference attached to Cleomedes of Samos on that staff.",
      what: "Order-of-battle figures refuse to settle. Diodorus 13.105.1 and Donald Kagan, The Fall of the Athenian Empire, assign 180 vessels and 36,000 men to the Delian side. Eggenberger’s handbook allows 170 vessels on the Spartan side and twenty fugitive Athenian ships. Pomeroy and his co-authors prefer 171 captured hulls, a handful of escapes, and an execution of 3,000 sailors, against a summary that rounds the loss to 160 ships and calls Spartan dead minimal. Those counts stay inside the argument. The tactical residue is not: the Athenian navy ceased, in one engagement, to be a fleet.",
      consequence: "Readers of the war treat the engagement as its close because a polis stripped of sea power could neither import grain nor hold an Aegean alliance together. The political result attached to the fighting is a siege and a capitulation, not an assault on the Acropolis that same season. Dismantling of the circuits, burning of leftover hulls, and the board of thirty oligarchs belong to the peace of the next spring, and they show what this victory had already made possible. Quarrels over the number of executed prisoners do not disturb that sequence.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Aegospotami",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Aegospotami",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "After a very long fight, one people still trusted its boats.",
    what: "A rival captain caught those boats resting. He smashed the greater part.",
    consequence: "No food ships could arrive. Hunger forced a surrender next season.",
  },
};

export const syracuse415: EraEvent = {
  id: 'syracuse_415',
  date: '-415',
  precision: 'year',
  title: 'Athens attacks Syracuse and loses its force in Sicily',
  kind: 'invasion',
  fronts: ['africa', 'asia'],
  countries: ['Athens', 'Syracuse', 'Sparta'],
  figures: [],
  note: "The assault opened in 415 BC in the uneasy years after the Peace of Nicias and ended in destruction in 413. Thucydides shows a twenty-ship idea swollen into a great fleet, Alcibiades recalled, and Gylippus arriving in time to save a city nearly walled in. Hoplite and trireme figures change with each phase and should not be merged. Spartan help broke the blockade, and the reinforced Athenian army was defeated. About eleven years of renewed war followed.",
  mapNote: 'Syracuse is the one place both accounts locate here, pinned to the modern row at Siracusa in south-east Sicily. Athens and Sparta are the actors rather than stages, and no route between them and the city is shared, so nothing is drawn.',
  levels: {
    primary: {
      cause: "Athens and Sparta had paused a long war in an uneasy peace. A quarrel far off in Sicily then drew Athens to send a fleet away from home.",
      what: "In 415 BC the Athenians attacked Syracuse and tried to wall the city in. Spartan help arrived. In 413 their army and their ships were destroyed as they tried to escape.",
      consequence: "Athens lost the great force it had sent. Syracuse stayed free, and the wider war continued for years around the Aegean.",
    },
    secondary: {
      cause: "The Peace of Nicias, begun in 421, was six uneasy years of diplomacy and small grabs, each great city tugging lesser states its way. In 415 that quiet shattered. Athens voted a massive descent on Sicily. What might have stayed a squadron of twenty hulls swelled, in the assembly, into an armada. Alcibiades, who had argued hardest for the voyage, was called home to trial before the ships even arrived. Purpose and command were already split.",
      what: "Syracuse, strongest of the Sicilian states, woke slowly and was nearly walled off before the Spartan Gylippus landed and put spine into the defence. Corinth backed the same resistance. A later Athenian reinforcing fleet, heavy with hoplites and fresh triremes, briefly restored the attackers’ hope. It did not last. A failed blow at a key height and a run of defeats afloat broke morale. In 413 the reinforced army was beaten again.",
      consequence: "The last attempt to march the survivors out collapsed. Nearly the whole expedition was killed, captured, or sold. The Sicilian disaster is the hinge of the war’s second spell, about eleven further years of fighting. Sparta’s primacy after Athens weakened did not endure. The Corinthian War of 395 to 386, and later Macedon under Philip II and Alexander, pulled the city-state world apart.",
    },
    university: {
      cause: "Thucydides’ sixth book is the spine of any serious inquiry into why a democracy voted itself a distant siege. A small squadron could have answered the first appeal. Political auction at home expanded the sailing toward 134 triremes, with archers, slingers, and a token thirty horsemen, absurd against defenders who could mount well over a thousand cavalry. The recall of the expedition’s advocate left colleagues who had never shared one design. Paul Rahe’s title, framing 418 to 413 as Sparta’s Sicilian proxy war, treats the theatre as grand strategy: a rival could bleed the sea power in a country that sea power had chosen.",
      what: "Gylippus is the operational pivot every serious narrative marks. Before he came, the circuit was close to closure. After he came, with armed sailors, hoplites, Sicel fighters, and a thin mounted tail, the besiegers lost the initiative in spirit. Matyszak’s totals, used for the defending side, put the opening Syracusan hoplites at five to six thousand plus twelve hundred horse, then a relief, then in 413 some two thousand further Peloponnesian hoplites and about twenty-three hundred more Sicilian troops. Athens answered that year with five thousand hoplites and seventy-three triremes and still lost the harbours. The high-ground assault and the sea defeats destroyed nerve before the final retreat.",
      consequence: "Evacuation failed, and the captives faced death or the slave market. The political arc is visible without pretending the ship lists agree. Syracuse, aided from Sparta, broke the blockade and in 413 beat even the reinforced army. That catastrophe defines the war’s second bout of about eleven years. Spartan primacy afterwards was brief. From 395 to 386 the Corinthian War, with Thebes, Corinth, Argos, and Persia in the field against Sparta, began the unravelling, and Philip with Alexander then brought both great cities under Macedonian control. Sicily had been the turn. The Aegean ending was the bill coming due.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Sicilian_Expedition",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Peloponnesian-War",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A distant plea pulled a mighty sea power into an island fight.",
    what: "Ships and men surrounded a rich harbour. Allies aided the defenders, who smashed them.",
    consequence: "The attackers forfeited every soldier and boat. The harbour place kept its freedom.",
  },
};

const syracuse415Place: EraLine = {
  id: 'syracuse_415_place',
  name: 'Syracuse',
  from: '-415',
  to: '-413',
  domain: 'sea',
  mover: 'Athens',
  summary: 'The Athenian assault on Sicily opened in 415 and ended with the destruction of their force at Syracuse in 413.',
  waypoints: [{ name: 'Syracuse', lat: 37.0315752, lng: 15.2124277 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sicilian_Expedition', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Peloponnesian-War',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const amphipolis422: EraEvent = {
  id: 'amphipolis_422',
  date: '-422',
  precision: 'year',
  title: 'Brasidas and Cleon fall at Amphipolis',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta'],
  figures: [],
  note: 'Both accounts give the same skeleton: Brasidas won over Acanthus and took Amphipolis in 424 BC, and in 422 he routed the Athenians outside the walls under Cleon, both commanders dying in the fighting, with the Peace of Nicias following in March 421. Neither can settle how the town actually passed over, persuasion inside the walls or an assault in a snowstorm at dawn, and the ancient reports differ on who killed Cleon, a peltast or men under Clearidas. The field is pinned at the archaeological site near the modern town of the same name; one account prints 40.823681, 23.84705 for the engagement, a few hundred metres off that row, and the difference is left standing rather than averaged.',
  mapNote: 'Amphipolis on the lower Strymon, where the road from northern Greece to the Hellespont crossed the river below the timber and silver country of Mount Pangaeum.',
  levels: {
    primary: {
      cause: 'Athens depended on the town of Amphipolis for ship timber and silver, and for the road north. Sparta wanted that road back, so it sent the general Brasidas with an army.',
      what: 'Brasidas took Amphipolis first, and the Athenians later sent Cleon to get it back. In the fighting outside the walls both commanders were killed, and the Spartan side won.',
      consequence: 'With their two boldest war leaders dead, both cities wanted peace. A year later they signed the Peace of Nicias, and Athens still did not get Amphipolis back.',
    },
    secondary: {
      cause: 'Athens drew ship timber and silver from Mount Pangaeum near Amphipolis, and the road from northern Greece to the Hellespont passed through it, so losing the town was a serious blow. In 424 BC the Spartan Brasidas marched a mixed force of helots and mercenaries north through Thessaly, won over Acanthus by persuasion, and took Amphipolis in winter before the Athenian commander Thucydides could arrive with his ships.',
      what: 'The truce of 423 BC collapsed, and in 422 BC Athens sent Cleon to Thrace. He recovered Torone, held Eion, and faced Brasidas, who refused a pitched battle until Cleon began a clumsy retreat. Brasidas charged from the city, routed the Athenians, and both commanders died in the struggle, one on the field, the other in the rout.',
      consequence: 'The double death silenced the loudest voices for war on either side: Cleon at Athens and Brasidas, Sparta’s most gifted commander of the Archidamian War. Athens, already shaken at Delium, and Sparta, eager to recover its prisoners, agreed to the Peace of Nicias in March 421 BC, yet Amphipolis stayed out of Athenian hands, because a Spartan clause blocked its return.',
    },
    university: {
      cause: 'The Athenian stake in Amphipolis rests on a historian with a case to answer and on later summaries: one modern account stresses the forests, the mines and the bridge of the Strymon, Encyclopaedia Britannica the road to the Hellespont and the metal of Pangaeum, while the Athenian foundation of 437 BC explains why surrender stung so badly. Brasidas’ northern march, assigned by Thucydides to the campaigning season of 424 BC, is agreed, but how the town actually passed over, whether persuasion, sympathy inside the walls or a snowstorm assault at dawn, cannot be settled from what survives.',
      what: 'The renewed war brought Cleon to Thrace in 422 BC with ships and hoplites, and the sequence Torone, Eion, Cerdylion and the crossing of the Strymon is common ground, although briefer accounts compress it into a single effort of recovery. Outnumbered, Brasidas waited for a badly ordered withdrawal before charging with a picked hundred and fifty hoplites. Every account agrees on the outcome and on the deaths of both commanders, yet they differ on who killed Cleon, a peltast or men under Clearidas, and the ancient tally of six hundred lost against seven is plainly rhetorical.',
      consequence: 'Losing the two most aggressive principals at once made negotiation possible, and the Peace of Nicias of March 421 BC followed, but neither the treaty nor its execution restored the town: a clause obtained by Clearidas voided the transfer, so Amphipolis kept the heroic honours it had voted its Spartan adoptive founder. How far the disaster, and the exile of Thucydides that followed it, redirected Athenian strategy stays contested, since the empire’s later revolts owed at least as much to the catastrophe in Sicily.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Amphipolis', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Brasidas', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Brasidas', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/20230615000000/https://www.britannica.com/place/Amphipolis', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "One city needed wood, metal, and a northern path.",
    what: "A bold captain seized the place. A rival died trying to retake it.",
    consequence: "Each camp grew tired of battle. They agreed to stop the quarrel soon after.",
  },
};

const brasidasAcanthusAmphipolis: EraLine = {
  id: 'brasidas_acanthus_amphipolis_424',
  name: 'Brasidas from Acanthus to Amphipolis',
  from: '-424',
  to: '-422',
  domain: 'land',
  routeKind: 'march',
  mover: 'Sparta',
  summary:
    'In the winter of 424 BC Brasidas won over Acanthus on the Chalcidice and fell on Amphipolis, the main objective, which the Athenian commander Thucydides reached too late; in 422 the same city saw the battle in which Brasidas and Cleon both died.',
  waypoints: [{ name: 'Acanthus', lat: 40.3947325, lng: 23.8852268 }, { name: 'Amphipolis', lat: 40.8203297, lng: 23.8474614 }],
  sources: amphipolis422.sources,
};

export const athens404: EraEvent = {
  id: 'athens_404',
  date: '-404',
  precision: 'year',
  title: 'Athens starves into surrender',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta'],
  figures: [],
  note: "Aegospotami in 405 BC and the capitulation that ended the war are followed by a peace placed in spring 404, with Samos surrendering in the summer. The Piraeus ceremony, the flute-players, the razing of the walls and the board of thirty are told in the life of Lysander. The chronicle year 404 records the Thirty Tyrants without that ceremony. No archon-month is given, and deaths under the Thirty are not numbered here.",
  mapNote: 'After Aegospotami in 405 BC Lysander sailed to the Piraeus and cut Athens off from the sea. The city surrendered in 404 BC.',
  levels: {
    primary: {
      cause: "Lysander had already destroyed the Athenian navy at Aegospotami, so no warships remained to guard the grain ships or the harbour.",
      what: "Through the winter the people inside the walls grew hungry. In 404 BC Athens gave up, pulled down its long walls, and handed over what was left of the fleet.",
      consequence: "Sparta set thirty men to rule the city. The empire was gone, and the war that had consumed a generation was over.",
    },
    secondary: {
      cause: "A display of Spartan hulls off Attica in the autumn of 405 did not frighten the assembly into terms. Lysander then opened talks with oligarchic exiles and made their return part of the price of peace. Meanwhile the port could be sealed, because the battle fleet that once escorted grain no longer existed.",
      what: "The settlement was concluded in spring 404. On the anniversary of Salamis he brought his ships into the Piraeus, ordered the city walls razed and the remaining hulls burned, and had flute-players brought out to play while the work was done. An assembly he oversaw abolished the democracy.",
      consequence: "A board of thirty oligarchs, remembered as the Thirty Tyrants, took the government. Samos, the last ally still holding out, surrendered that summer, and Lysander went up to Athens when the new rulers called for him. Spartan hegemony replaced the Athenian alliance.",
    },
    university: {
      cause: "Capitulation was a diplomatic sequence, not a single hungry morning. The autumn demonstration off Attica failed. Only afterwards did the navarch cultivate the exiled opponents of the democracy and write their restoration into the peace. Pharnabazus, at his request, arranged the killing of Alcibiades, removing the one exile whose name might still have rallied a fleet. Control of the harbour made those negotiations bite: without imported grain the assembly could delay, but it could not eat.",
      what: "Spring 404 is the season given for the oaths. The ceremonial entry is fixed to the anniversary of Salamis, when flute-girls were summoned from the town to accompany the demolition of the circuits and the burning of hulls in the Piraeus. The same visit included a meeting of the assembly that replaced election by the demos with a governing board of thirty. Ancient observers understood the music and the fallen masonry as theatre aimed at the Greek public, a staged reversal of the Persian Wars’ most famous victory day.",
      consequence: "The Thirty are the domestic face of that settlement, and the summer surrender of Samos closed the last allied hold-out. Lysander’s personal return, answering an appeal from the new oligarchs, shows how far a victorious admiral now reached into another city’s constitution. Later Greek politics, including his own death at Haliartus in 395, grew out of the resentment this peace stored up. The war itself, dated from the 430s to 404, was finished.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Lysander",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.worldhistory.org/Lysander/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Enemy sailors had already ruined the home boats’ food route.",
    what: "Hunger lasted many weeks. The trapped folk yielded and tore their stone barriers. They accepted a small band of rulers.",
    consequence: "Cruel bosses held power briefly. Townsfolk later expelled them and restored self-rule.",
  },
};

const athens404Place: EraLine = {
  id: 'athens_404_place',
  name: 'Aegospotami to Athens',
  from: '-405',
  to: '-404',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Sparta',
  summary: 'In 405 BC Lysander destroyed the Athenian fleet at Aegospotami, then sailed to the Piraeus and starved Athens into surrender in 404 BC.',
  waypoints: [
    { name: 'Aegospotami', lat: 40.25, lng: 26.55 },
    { name: 'Piraeus', lat: 37.9431594, lng: 23.6470593 },
    { name: 'Athens', lat: 37.9755648, lng: 23.7348324 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Lysander', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Thirty_Tyrants', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Lysander/', publisher: 'World History Encyclopedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Peloponnesian_War/', publisher: 'World History Encyclopedia' },
  ],
};

export const thebes335: EraEvent = {
  id: 'thebes_335',
  date: '-335',
  precision: 'year',
  title: 'Alexander razes Thebes after its revolt',
  kind: 'rising',
  fronts: ['greece_and_aegean'],
  countries: ['Macedon', 'Thebes'],
  figures: ['alexander_iii'],
  note: "The revolt of Theban democrats in 335 BC, prompted by a rumour that Alexander had died while campaigning in the north, is followed by the capture and destruction of the city. Spring operations against the Triballi, the Getae and the Illyrians, and the fourteen-day march of 240 miles from Pelion, are in the life. The sparing of Pindar’s house and the temples, the sale of the population, and the exemptions for priests, pro-Macedonian leaders and Pindar’s descendants are in the city history. No death-total is printed.",
  mapNote: 'Thebes in Boeotia, Greece. The marked point is the city Alexander razed in 335 BC; the modern town of Thebes stands over the ancient site.',
  levels: {
    primary: {
      cause: "While Alexander was fighting in the north in 335 BC, a rumour spread that he had been killed, and the democrats of Thebes rose against Macedon.",
      what: "He marched south in haste, refused to let the revolt stand, and captured the city. Thebes was pulled down. Temples, and the house of the poet Pindar, were left standing.",
      consequence: "Thebans were sold as slaves, apart from a few who were spared. The other Greek cities saw the ruin and did not challenge him again before he left for Asia.",
    },
    secondary: {
      cause: "The northern year began at Delphi, where the Pythia called him invincible, and continued through Thrace. He forced the Shipka Pass, crushed the Triballi, crossed the Danube to scatter the Getae, and then turned west to break Illyrians who had entered Macedon. During those months the false report of his death reached central Greece.",
      what: "Theban democrats seized their city. Other states leaned toward Thebes, and Athens, pushed by Demosthenes, voted aid. Alexander did not wait. He came down from Pelion, in the Illyrian country, before any real relief could gather at the Cadmea. When the rebels would not submit, Macedonian troops and Greek allies took the town by storm.",
      consequence: "The circuit was demolished. Territory that Thebes had ruled in Boeotia was shared out to the neighbouring Boeotian cities. People who survived the assault were sold, with priests, friends of Macedon, and Pindar’s descendants left off the lists. Athens, which had voted help and then watched, submitted.",
    },
    university: {
      cause: "The Illyrian theatre explains the speed better than a moralising tale of rash rebels. A king who has just crossed the Danube and broken a western coalition cannot permit a democratic restoration in Boeotia while the Asian invasion is still unlaunched. The Pythian acclamation and the Shipka fighting belong to the same preparatory year. Demosthenes’s success in getting an Athenian vote shows that Chaeronea’s losers still imagined a window if the victor were dead. The window was a rumour, and it closed when the living commander appeared.",
      what: "Fourteen days and 240 miles, from Pelion by Korçë to the Cadmea, are the logistical claim of the biographical narrative. That pace left no time for a coalition to mature beyond a vote. Storm and demolition followed refusal of terms. The exception-list is a studied piece of cultural politics: temples remained, the house of Pindar remained, and priests, pro-Macedonian leaders and the poet’s descendants were kept out of the slave market. Everyone else who was taken could be sold. The gesture told Greek audiences that piety and a useful literary past would be honoured, and that political defiance would not.",
      consequence: "Destruction of a historic polis, and the partition of its land among the other Boeotian towns, was exemplary punishment aimed past Thebes at Athens. It worked. The city that had voted aid was cowed into submission, which removed the last serious obstacle in Europe before the Hellespont. Later writers folded the ruins into Alexander’s legend as the harsh proof of 335, distinct from his father’s settlement of 338. No reliable figure for the dead is attached to these summaries, so the scale of the killing stays qualitative: enough to empty a city and stock a market.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Thebes,_Greece",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Alexander-the-Great",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A false story said the young king was dead. A proud town rebelled.",
    what: "He raced back and burned the town. He kept the shrines plus one poet’s home.",
    consequence: "Thousands perished and the living were enslaved. Neighbours were too afraid to resist.",
  },
};

const thebes335Place: EraLine = {
  id: 'thebes_335_place',
  name: 'Thebes',
  from: '-335',
  to: '-335',
  domain: 'land',
  mover: 'Macedon',
  summary: 'In 335 BC Thebes rose against Macedon; Alexander took the city and razed it, sparing only the sanctuaries and the house of Pindar.',
  waypoints: [{ name: 'Thebes', lat: 38.3200705, lng: 23.3175613 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Thebes,_Greece', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Alexander-the-Great', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Thebes-Greece', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const olynthus348: EraEvent = {
  id: 'olynthus_348',
  date: '-348',
  precision: 'year',
  title: 'Philip II destroys Olynthus',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Macedon', 'Chalcidian League'],
  figures: ['philip_ii_macedon'],
  note: 'Both families print the same year and the same town, and both say Philip took Olynthus and enslaved its people: Wikipedia dates the siege to 348 BC and adds that two citizens betrayed the city, the other family folds the capture into the annexation of Chalcidice in 348 and stresses how alarmed other Greeks were. Only the longer account describes the razing street by street and the fate of the Athenian garrison, and only it tells how the site was settled again later under a royal name; neither claim is put on the map. The point sits on the printed coordinates of the excavated town rather than on a modern village, because no gazetteer returns a settlement at this place under the ancient name or the later one.',
  mapNote: 'Olynthus, leading city of the Chalcidian League in northern Greece, besieged and razed in 348 BC; its South Hill and North Hill ruins are the actual place of the event.',
  levels: {
    primary: {
      cause: 'Philip II of Macedon grew powerful in northern Greece. Olynthus, leading the Chalcidian League, feared him and switched its alliance to Athens.',
      what: 'In 348 BC Philip besieged Olynthus. Two leading citizens betrayed the city to him. He looted it, razed the buildings, and sold its people, including an Athenian garrison, into slavery.',
      consequence: 'Olynthus was almost never resettled. Its ruin alarmed the Greek cities and made many of them resist Macedon more fiercely in the years that followed.',
    },
    secondary: {
      cause: 'Olynthus headed the Chalcidian League on the peninsulas of Chalcidice in northern Greece. When the Social War broke out between Athens and its allies in 357 BC, Olynthus first stayed with Philip II of Macedon, then, alarmed at the rapid growth of his power, turned to Athens for help. It sent three embassies there, the occasions of Demosthenes’s famous Olynthiac speeches, and Athens finally sent citizen soldiers. Philip answered by stripping the other League towns away from Olynthus one by one, by force and by the treachery of pro-Macedon factions inside each of them.',
      what: 'In 348 BC Philip invested Olynthus itself. The siege was short. He bought off the city’s two leading men, Euthycrates and Lasthenes, and they betrayed Olynthus to him. Philip then looted and razed the city and sold the whole population, the Athenian garrison included, into slavery. Only a small area of the North Hill was ever reoccupied, and that ended about 316 BC, when Cassander forced the survivors to his new city of Cassandreia.',
      consequence: 'Chalcidice became Macedonian territory, and Philip enslaved its leading people. The ruin of so large a city shocked Greeks in the south. Even friends of Macedon wondered whether Philip should be trusted near the heart of Greece. Athens, exhausted by the Social War, could not save Olynthus, and its loss left the Chalcidic peninsulas firmly in Macedon’s hands, a step toward the dominance Philip imposed after Chaeronea ten years later.',
    },
    university: {
      cause: 'The destruction of Olynthus came out of the collapse of peace in the Aegean. When the Social War broke out between Athens and its allies in 357 BC, Olynthus, head of the Chalcidian League on the peninsulas of Chalcidice, was at first in alliance with Philip II of Macedon. Alarmed at the growth of his power, it concluded an alliance with Athens instead. It sent three embassies there, the occasions of Demosthenes’s three Olynthiac Orations, and on the third the Athenians sent soldiers drawn from their own citizens. Philip answered by depriving Olynthus of the rest of the League, working both by force and through sympathetic factions inside the allied towns, until the city stood alone.',
      what: 'In 348 BC Philip marched against Olynthus itself. The siege was short, because the city’s two foremost citizens, Euthycrates and Lasthenes, took his money and betrayed the place to him. What followed was systematic destruction: Philip looted the town, razed it, and sold its whole population, the Athenian garrison included, into slavery; the Olynthians and the other Chalcidians were enslaved, an act the Greeks found shocking precisely because Olynthus was a large city. Reoccupation never restored it. Only a small area of the North Hill was ever reoccupied, and that ended about 316 BC, when Cassander forced the survivors to his new city of Cassandreia.',
      consequence: 'The fall of Olynthus annexed Chalcidice to Macedon and emptied its territory of free Greek cities. It also broadcast Philip’s method: bribery of notables, siege, razing, mass enslavement. Southern Greeks debated the morality of the act; a large city had been erased, and Philip’s enemies used the ruin to paint him as a barbarian, while even his friends wondered whether he ought to be allowed into the heart of Greece with an army. Athens, drained by the Social War, made no effective stand. Olynthus itself became a byword for a destroyed place, its name kept alive in the speeches of Demosthenes and in scattered men called Olynthians across the Hellenistic world.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Olynthus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Philip-II-king-of-Macedonia', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A rising king frightened a hill town, so it sought new friends.",
    what: "Traitors opened the gates. He stripped the houses and enslaved the inhabitants.",
    consequence: "Few ever lived there again. Other towns became extra eager to oppose him.",
  },
};

const olynthus348Place: EraLine = {
  id: 'olynthus_348_place',
  name: 'Olynthus',
  from: '-348',
  to: '-348',
  domain: 'land',
  mover: 'Macedon',
  summary: 'In 348 BC Philip II of Macedon besieged Olynthus, took it, looted and razed it, and sold its people into slavery.',
  waypoints: [{ name: 'Olynthus', lat: 40.296, lng: 23.354 }],
  sources: olynthus348.sources,
};

export const mantinea362: EraEvent = {
  id: 'mantinea_362',
  date: '-362',
  precision: 'year',
  kind: 'battle',
  title: 'Epaminondas is killed at Mantinea',
  fronts: ['greece_and_aegean'],
  countries: ['Thebes', 'Sparta'],
  figures: ['epaminondas'],
  note: "The year 362 BC and the death of Epaminondas at Mantinea are shared. The battle record alone gives 4 July, the label of a tactical victory and a strategic draw, the colleague-generals who fell, and the strength and loss tables. The life stresses the oblique phalanx at Leuctra, the freeing of Messenia, a repeated success, and the judgment that Sparta was no longer a great power. The manner of the wound is not described in either summary.",
  mapNote:
    'Turned back at Sparta, Epaminondas marched to Tegea and then led the Theban army to the plain near Mantinea, where he was killed in 362 BC.',
  levels: {
    primary: {
      cause: "Thebes, led by Epaminondas, had already broken Sparta’s hold on Greece. He then took a Theban army south into the Peloponnese to face Sparta’s remaining friends.",
      what: "In 362 BC the two sides fought near Mantinea in Arcadia. Epaminondas was killed before the day was finished.",
      consequence: "Thebes won the field but lost the general who had made its victories possible. Sparta was left weaker than it had been before his wars, and no new leader took his place.",
    },
    secondary: {
      cause: "Spartan primacy after the Peloponnesian War had already been cracked at Leuctra, where Epaminondas massed his depth on one wing and cut through a larger enemy. He freed Messenian helots, planted cities that hemmed Sparta in, and in 362 returned with Boeotians, Arcadians from Tegea and Megalopolis, Argives, Messenians and Thessalians.",
      what: "Against him stood Athens and the Second Athenian League, the Mantineans, a Spartan contingent, Elis and the Achaeans. The killing ground lay in the plain by Mantinea. Theban files again struck at an angle. Epaminondas fell in the front ranks. Daiphantus and Iolaidas died with him, and on the far side Cephisodorus of Marathon and Podares of Mantinea were killed.",
      consequence: "The allied army of the Peloponnesian defenders did not hold the ground, yet the victors had nobody left who could turn a beaten enemy into a settlement. Sparta never regained the rank of a leading power. Theban influence, tied to one man’s eye for ground, stalled in the same afternoon.",
    },
    university: {
      cause: "Jona Lendering’s sketch of the general puts the intellectual novelty at Leuctra in 371, not at this second Peloponnesian invasion. An oblique phalanx, refused on one flank and overloaded on the other, let a smaller army hit Cleombrotus with local superiority. Persian money, he notes, had accelerated Theban recovery after Sparta’s Asian adventure under Agesilaus, even if the phalanx reform would have mattered without it. Mantinea was the method carried south again, with Messenian liberation already behind it.",
      what: "The dated battle record fixes 4 July 362 and refuses a simple verdict: tactical success, strategic draw. Compiled strengths run to 25,000 or 30,000 with 3,000 horse on the Boeotian side, against about 20,000 hoplites and 2,000 horse, among them 6,000 Athenians and 1,000 Spartans. Dead and wounded are entered as 6,000 and 12,000, large enough that later readers treat them as a scale of butchery rather than a payroll. A tactical success that is also a strategic draw means the files broke their enemy and the directing mind died in the same hour.",
      consequence: "Two judgments have to be held together. A battle won, and a hegemony buried in the same hour, is a coherent reading of a commander-centred army. Sparta’s loss of great-power status is the inheritance Lendering underlines, because the helot country was already free and the Arcadian cities already founded. Thebes could not replace the man who saw where to deepen the files. The next generation of Greek warfare waited on Macedon, not on another Boeotian drillmaster.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Mantinea_(362_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/epaminondas/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A famous captain had smashed one city’s soldiers, then marched south.",
    what: "During the southern clash he took a mortal wound.",
    consequence: "Without him the winners grew less feared. His own city mislaid its guide.",
  },
};

export const himera480: EraEvent = {
  id: 'himera_480',
  date: '-480',
  precision: 'year',
  kind: 'battle',
  title: 'Gelon defeats Carthage at Himera',
  fronts: ['italy'],
  countries: ['Syracuse', 'Carthage'],
  figures: ['gelon'],
  note: "Gelon and Theron defeated Hamilcar at Himera in 480 BC after a siege and a camp deception. Diodorus’s 300,000 Carthaginians sit beside a modern estimate near 50,000, with Greek strength given as 50,000 foot and 5,000 horse. A later legend equates the day with Thermopylae or Salamis. The victory temple’s foundations remain on the site. Its sculpture is in Palermo. Syracusan leadership lasted about seven decades.",
  mapNote:
    'Hamilcar rested three days at Panormus, now Palermo, and in 480 BC marched along the coast to Himera, where Gelon of Syracuse defeated the Carthaginian army.',
  levels: {
    primary: {
      cause: "Theron of Acragas had seized Himera. Carthage sent Hamilcar with ships and soldiers to put the town’s former ruler back in power.",
      what: "In 480 BC Hamilcar besieged Himera. Gelon of Syracuse marched up to save the town, and fighters let into the enemy camp were his. Syracuse won the day.",
      consequence: "Carthage’s attempt failed. Syracuse led Sicily for about seventy years, and the victors raised a temple where they had fought.",
    },
    secondary: {
      cause: "Gelon’s power was growing fast in the early fifth century. When his ally Theron took Himera, the Carthaginian government, master of the island’s west, decided to restore the expelled tyrant Terillus. Hamilcar built up army and fleet in that far west and opened the siege. Theron held the circuit while Syracuse mobilised.",
      what: "The attackers expected reinforcements from their Greek friends at Selinus, and understood too late that men allowed through the palisade were enemies. The struggle then raged inside the camp. Hamilcar was killed. Ancient splendour credits him with a vast host. A cooler view puts both sides nearer a large but shippable army. The year of the relief is 480 BC.",
      consequence: "Success began a Syracusan superiority on the island of some seven decades. The Greeks built a victory temple at Himera. Foundations can still be seen on the spot, while the carved decoration now sits in the Salinas museum at Palermo. Further thank-offerings rose for Athena at Syracuse, where that temple is still the cathedral, for Hera at Acragas, and in Selinus.",
    },
    university: {
      cause: "This was a western Greek war that later authors yoked to the Persian invasion of the old mainland. Gelon and Theron were tyrants securing a hegemonic partnership, not a league of free cities voting a levy. Carthage’s motive was the restoration of Terillus, so the quarrel began as a dynastic eviction. That is the exile politics of Sicilian strongmen, closer to their own age than to a fable of continents. The siege happened because the walls still answered to Acragas when the Punic navy came east along the coast.",
      what: "The camp ruse is the tactical heart, and the two classical writers do not stage it alike. Diodorus of Sicily stresses mistaken identity: help thought to be Selinuntine was already the Syracusan relief inside the lines. Herodotus of Halicarnassus spends his care on the combat there, including the general’s death. Diodorus’s three hundred thousand Carthaginians are a set-piece figure. A modern estimate near fifty thousand, of a kind with the fifty thousand infantry and five thousand horse he allows the Greeks, is a host one can imagine fed and ferried. Words such as minimal Greek loss and heavy Punic loss are victory rhetoric, not a burial count.",
      consequence: "Memory did extra work. A later legend placed the triumph on the very day of Thermopylae or of Salamis, binding Sicily’s deliverance to the salvation of old Greece. The synchronism is legend, not a shared despatch. What the ground still shows is the commemorative temple, footings in place and sculpture removed to Palermo, with the cathedral-temple of Athena and the Hera shrine at Acragas as a wider landscape of thanks. Politically the fight founded a hegemony of about seventy years, not a moment’s relief.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Himera_(480_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/himera-480-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A coastal people wanted their former chief returned.",
    what: "A neighbour king rushed in with his men. His side won the clash.",
    consequence: "That winning place led the island for a long time. They built a holy house.",
  },
};

export const allia387: EraEvent = {
  id: 'allia_387',
  date: '-387',
  precision: 'year',
  kind: 'battle',
  title: 'The Gauls rout Rome at the Allia',
  fronts: ['italy'],
  countries: ['Rome', 'Senones'],
  figures: ['brennus'],
  note: "A probable year 387 BC, the traditional or Varronian 390, and a 387 or 386 pair all appear. The Allia brook north-east of Rome, a Senonian victory, the occupation of the city, and an unlucky day in the calendar are shared. Brennus, Quintus Sulpicius, the eleven miles, Livy’s missing auspices, the flight to Veii, the geese, seven months, a thousand pounds of gold and 18 July are each carried by only part of the tradition. Armstrong treats the troop totals as speculation.",
  mapNote:
    'The Senones came from Clusium, now Chiusi, and in 387 BC marched on Rome. A Roman army was routed at the Allia brook on that road, and the Gauls then occupied the city.',
  levels: {
    primary: {
      cause: "Gallic warriors, the Senones among them, came down toward Rome in the early fourth century BC, and the city sent an army out to stop them.",
      what: "The fight was at the Allia, a small brook north-east of the city. The Roman line gave way almost as soon as the two sides met.",
      consequence: "The Gauls occupied Rome. Romans afterwards treated the day of that defeat as an unlucky day and avoided public business on it.",
    },
    secondary: {
      cause: "Brennus led the Senones, a Cisalpine people, into the Tiber country. Roman commanders, Quintus Sulpicius Longus named among them, drew the legions up where the Allia brook meets the Tiber, north-east of the city. They had chosen neither a camp nor a ditch, and they had not taken the auspices the city expected before a battle.",
      what: "Gallic fighting, a sudden shock of noise and charge, unnerved men who had never faced it. The tribunes ordered a retreat almost at once. More fugitives made for Veii, across the river, than took the straight road home to their families. The brook itself was a minor stream. The panic made it famous.",
      consequence: "With the field army gone, the occupiers entered a city that still lacked one continuous wall. They pressed the Capitol. Later memory said sacred geese woke the guard, that the hill held for seven months, and that the garrison bought its way out with a thousand pounds of gold. The day stayed closed to public business in the civic calendar for centuries.",
    },
    university: {
      cause: "Chronology is the first scholarly problem. A probable 387 sits beside the traditional 390 and the Varronian 390, while another reckoning allows 386. Choosing 387 keeps a year both systems can utter, and it leaves 18 July, the later dies Alliensis, as a ritual date rather than a secure Julian day. A second problem is the army’s purpose. The patriotic story is a tribal invasion under Brennus, with Boii and Insubres sometimes added. Jona Lendering’s reading, following the Greek connection, makes the column mercenaries of Dionysius I of Syracuse, marching the Tiber valley because a Sicilian tyrant was hiring Celts.",
      what: "Livy, Ab Urbe Condita 5.38, is quoted for the tactical collapse: no camp, no entrenchment to retire into, and an order of battle formed without favourable auspices. Terror, not a long spear-fight, did the work, and a greater part of the fugitives preferred Veii to Rome. Veii was no longer the hostile city of an earlier century. It was a town Rome had already taken, and it had a wall. Armstrong’s caution on numbers belongs here. Ancient head-counts from about 15,000 or 24,000 up to 40,000, in Plutarch, Dionysius of Halicarnassus and Diodorus, are flagged as speculation and almost certainly far too high.",
      consequence: "Lendering’s judgment is that the disaster was less complete than later Roman historians required for their morality. The occupation, the goose story on the Capitol, the seven-month siege and the ransom of a thousand pounds of gold became exempla. They taught that neglected ritual and missing fieldworks invite barbarian humiliation, and that gold can buy back a citadel. The dies religiosus on which public and ritual acts were avoided preserved the shame long after the military lesson had been absorbed into the Servian wall and a harder army.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Allia",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/allia/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A tribal chief led northern warriors towards the famous capital.",
    what: "They crushed the defenders beside a small stream.",
    consequence: "The warriors entered the capital. People remembered that loss as a cursed date.",
  },
};

export const lade494: EraEvent = {
  id: 'lade_494',
  date: '-494',
  precision: 'year',
  kind: 'battle',
  title: 'Persia breaks the Ionian fleet at Lade',
  fronts: ['greece_and_aegean'],
  countries: ['Ionia', 'Persia'],
  figures: [],
  note: "Herodotus places the fleets off Lade in 494 BC, with a Samian defection breaking a line he lists from Miletus to Samos, and with 353 ships against 600. Those strengths, and losses of 246 and 57, are his alone. The Persian victory is also dated 20 October 494. Lade, once northwest of Miletus, was later joined to the land by the Meander. Datis as admiral is only a suggestion.",
  mapNote:
    'Miletus, the city the Persians captured after defeating the Ionian fleet off the island of Lade in 494 BC. The island is not a separate town beside the city, so the mark sits on Miletus.',
  levels: {
    primary: {
      cause: "In 494 BC Persia set out to crush the Ionian revolt and aimed straight at Miletus, the rebellion’s heart on the Asian shore.",
      what: "The Ionian cities put their warships off the island of Lade to keep the attackers from the harbour. Persia won the fight at sea.",
      consequence: "Once the sea was lost, Miletus could not be supplied. The city fell soon afterwards, and the revolt collapsed.",
    },
    secondary: {
      cause: "By that year the Persian army and navy had recovered and steered for the rebel centre. The Ionian allies chose to meet them afloat and left the walls to the Milesians. Their squadrons gathered at Lade, then a real island northwest of the town. Whoever held that anchorage could starve the largest Greek city of Asia Minor.",
      what: "Unsure of a head-on win, the attackers tried to peel contingents out of the Greek line. The bribe failed at first. When the fleets closed, the Samians took the offer and sailed clear. Herodotus sets the allied order from east to west as Miletus, Priene, Myus, Teos, Chios, Erythrae, Phocaea, Lesbos, and Samos. That gap collapsed the formation. Dionysius of Phocaea had tried to drill the crews. Discipline did not survive the first desertion.",
      consequence: "The defeat is dated 20 October 494. Without command of the water, grain and help could not reach the shore cities. Miletus was captured not much later, and the rising was over. The island has since ceased to be an island: silt from the Meander joined it to the plain, leaving only low hills where the triremes lay.",
    },
    university: {
      cause: "The Ionian Revolt asked whether a string of coastal poleis could keep one navy together under imperial pressure. Herodotus, almost the only continuous narrator, builds Lade as a failure of alliance discipline rather than as a textbook of ramming. He has Persian agents work along the line because a straight fight looked uncertain. A Median veteran, Datis, may have been the admiral. Records from the empire only suggest that Darius sent him toward Ionia near this time, so the name is a probability, not a sealed commission.",
      what: "Tactically the day turned on defection. The Samian exit opened a hole the remaining squadrons could not refill, however stubbornly Chios and others stayed. Arithmetic needs the same caution. His 353 hulls against 600, and his dead ships of 246 against 57, are repeated because he is the source, not because a Persian quartermaster confirms them. Fleets of that size would have been a vast logistic feat. The totals may be schematic, shaped to show Phoenician eagerness and Greek collapse. Cypriot ships, only lately subdued after their own revolt, fill out his imperial list.",
      consequence: "The strategic point is the one the campaign and the changing coastline both support. After the October fight the rebels no longer ruled the sea, so Miletus could be taken and the revolt’s epicentre put out. Geography has added a second loss: the Meander buried the battle’s island, and the landmark is now inland ground. Later Greek politics learned, or failed to learn, that a league fleet dies when one city sails home. The harbour where the allies mustered is no longer water.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Lade",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/lade-494-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Sea folk rose up against a great empire.",
    what: "Boats fought near a tiny isle. The empire’s sailors won.",
    consequence: "The nearby harbour town fell. The rising stopped.",
  },
};

export const epaminondas: EraFigure = {
  id: 'epaminondas',
  name: 'Epaminondas',
  role: 'general',
  country: 'Thebes',
  allegiance: 'Thebes',
  note: 'The short life prints no day. The longer life prints 4 July 362 and a birth around 419 or 411, and it describes a spear wound in the chest. Those details stay out of the shared life. Both records give Leuctra in 371, the freeing of the Messenian helots, and his death at Mantinea in 362.',
  story: 'Sparta’s line broke in 371 under his lead. Those held in Messenia went free, and he perished in 362.',
  bio: {
    primary: 'Epaminondas, a Theban general, defeated Sparta at Leuctra in 371, freed the Messenian helots, and died at Mantinea in 362.',
    secondary:
      'Epaminondas commanded Thebes in the years when Spartan primacy in Greece was broken. In the summer of 371 his angled formation defeated the army of Cleombrotus at Leuctra. He then invaded the Peloponnese and liberated the helots of Messenia from servitude. In 362 he fought again at Mantinea and was killed there. A longer life adds the day of that death and the weapon. The life they share is the general who won at Leuctra, freed Messenia, and died at Mantinea.',
    university:
      'Epaminondas is the Boeotian commander whose career joins a tactical change to a social one. At Leuctra in 371 he drew the phalanx up at an angle, concentrated weight on part of the Spartan line, and broke it. The biographical tradition then sends him into the Peloponnese, where he freed the Messenian helots, a population held in bondage since an earlier war. His last campaign ended at Mantinea in 362, where he was killed. One page calls that action a repeated success and treats the inheritance as the end of Sparta as a great power. Another page, pressing the same death, has him struck while advancing with the troops and mortally wounded. What both affirm is Leuctra, the freeing of Messenia, and death at Mantinea in 362.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Epaminondas', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/epaminondas/', publisher: 'Livius' },
  ],
};

export const gelon: EraFigure = {
  id: 'gelon',
  name: 'Gelon',
  role: 'ruler',
  country: 'Syracuse',
  allegiance: 'Syracuse',
  note: 'One page gives a reign at Syracuse from 485 BC and a death there in 478, a birth about 540, and a cavalry command under Hippocrates of Gela. The other page does not print those years. Both make him tyrant of Syracuse, ally of Theron of Acragas, and the victor, with Theron, over Hamilcar’s army at Himera in 480 BC.',
  story: "The Sicilian strongman stood beside an allied partner. Himera in 480 BC broke that Punic host.",
  bio: {
    primary: 'Gelon was tyrant of Syracuse. Allied with Theron of Acragas, he defeated a Carthaginian army under Hamilcar at Himera in 480 BC.',
    secondary: 'Gelon ruled Syracuse while his power in Sicily was still widening. His ally Theron of Acragas captured Himera and expelled its tyrant, Terillus, who asked Carthage to restore him. Hamilcar brought soldiers and a fleet and opened a siege. Gelon mobilised, and the men admitted to the Carthaginian camp were his own. In 480 BC the besiegers were beaten. One page calls the result a decisive victory for Gelon and Theron. The other calls it the beginning of a long Syracusan superiority. The career both describe is the tyrant who answered that siege and won.',
    university: 'The agreement on this ruler is narrower than either page alone. Both make him tyrant of Syracuse and the ally of Theron of Acragas. Both set him against the Carthaginian expedition of 480 BC, led by Hamilcar, which had come to recover Himera. Both treat hostile troops let into the besiegers’ camp as the turn of the fighting, and both give the success to his side. A reign dated from 485, a death in 478, a cavalry command at Gela, and a huge list of dead are one biography’s additions. Temples raised later, and a superiority of some seven decades, are the battle sketch’s additions, and that sketch prints no death year. Those extras stay beside the life. What remains is a Syracusan tyrant whose alliance and whose camp attack decided Himera.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gelon', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/himera-480-bce/', publisher: 'Livius' },
  ],
};

export const brennus: EraFigure = {
  id: 'brennus',
  name: 'Brennus',
  role: 'chieftain',
  country: 'Senones',
  allegiance: 'Senones',
  note: 'One page prints the defeat as about 387 BC and says he later captured most of Rome. The other dates the battle to 387 or 386 BCE, or 390 on the Varronian count, and names him as the chieftain who directed the attack, while the occupation of the city is told of the Gauls. Geese, a gold ransom, and 18 July are in that shorter page only. The life uses 387 BC because both pages include it.',
  story: "A Senones chieftain led the Gauls. Rome lost at the Allia in 387 BC.",
  bio: {
    primary: 'Brennus, a Gallic chieftain of the Senones, commanded the army that defeated the Romans at the Allia in 387 BC.',
    secondary: 'Brennus led the Senones, the Gallic people who fought a Roman army at a brook called the Allia. One page dates the defeat to about 387 BC and notes a traditional 390. The other allows 387 or 386, and mentions 390 as an older count. He directed the attack that broke the Roman line, and the city was afterwards in Gallic hands. Sacred geese, a seven-month defence of the Capitol, and a gold ransom belong to the shorter page alone. The life both support is the chieftain who beat Rome at the Allia in 387 BC.',
    university: 'He is the Gallic chieftain of the Senones, and he is the man who directed the attack when those warriors met the Romans at the Allia. The year both can bear is 387 BC, whether printed as a probable date or as one of two neighbouring seasons. What followed the rout, the holding of Rome by his side, is told without always repeating his name, yet the army he had just commanded is the army that entered. Stories of birds on a hill, a purchased relief, and an unlucky 18 July enlarge one narrative only. A claim that this occupation was the city’s only foreign capture for many centuries enlarges the other. The life that remains is command at the Allia and a Gallic entry into Rome in 387 BC.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Brennus_(4th_century_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/allia/', publisher: 'Livius' },
  ],
};

const mantinea362March: EraLine = {
  id: 'mantinea_362_march',
  name: 'Sparta to Mantinea',
  from: '-362',
  to: '-362',
  domain: 'land',
  routeKind: 'march',
  mover: 'Thebes',
  summary:
    'In 362 BC Epaminondas was turned back at Sparta, marched to Tegea, and led the Theban army to the plain near Mantinea, where he was killed.',
  waypoints: [
    { name: 'Sparta', lat: 37.0744494, lng: 22.4301778 },
    { name: 'Tegea', lat: 37.4645599, lng: 22.4285865 },
    { name: 'Mantinea', lat: 37.6268282, lng: 22.3996190 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mantinea_(362_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/epaminondas/', publisher: 'Livius' },
    {
      url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0206:book=7:chapter=5',
      publisher: 'Loeb Classical Library',
    },
  ],
};

export const veii396: EraEvent = {
  id: 'veii_396',
  date: '-396',
  precision: 'year',
  title: 'Rome takes Veii',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Rome', 'Veii'],
  figures: ['marcus_furius_camillus'],
  note: 'Wikipedia’s battle page dates the siege approximately to 396 BC and says the Romans, led by the dictator Marcus Furius Camillus, dug a tunnel beneath Veii. Livius dates the capture to 396 on the Varronian chronology, names the same dictator, and says the city was entered through a tunnel. The distance from Rome is not the same figure: the city article prints about 16 km north-northwest, and Livius prints eighteen kilometres north. Isola Farnese is the modern name in the Wikipedia city article and in the Livius article. The village of Isola Farnese is the place marked.',
  mapNote: 'Veii, the Etruscan city at modern Isola Farnese, taken in 396 BC by the dictator Marcus Furius Camillus, who entered it through a tunnel.',
  levels: {
    primary: {
      cause: 'Veii was an Etruscan city that had long resisted Rome. In 396 BC the dictator Marcus Furius Camillus led the Romans against it.',
      what: 'The Romans besieged Veii and dug a tunnel under the city. They entered by that tunnel and captured Veii.',
      consequence: 'The fall of Veii in 396 BC removed a nearby Etruscan rival and enlarged the power of Rome.',
    },
    secondary: {
      cause: 'An Etruscan city north of Rome had traded victories with Rome for a long time. That city was Veii, and it now lies at Isola Farnese. In 396 BC the Romans appointed a dictator, Marcus Furius Camillus, and sent him to end the resistance.',
      what: 'The taking of Veii was a siege rather than a meeting in open country. Roman soldiers dug a tunnel beneath the city. Men passed through that underground way while the rest of the force held the defenders at the walls, and the city fell. Camillus is the dictator named for the capture.',
      consequence: 'After 396 BC the Etruscan city was in Roman hands. Isola Farnese is the ground where Veii stood. A tunnel had let the attackers inside, and Camillus had directed the siege. The old rival north of Rome no longer stood apart from the Republic.',
    },
    university: {
      cause: 'Roman growth in southern Etruria turned on a few walled towns, and Veii was one of them, set in the south of that land. A long uneven struggle, with gains and losses on either side, came before the final season. In 396 BC an emergency magistrate was named to finish it. He was the dictator Marcus Furius Camillus. The town he was ordered to reduce is the place called Isola Farnese today. The year is the one printed for the capture. The target was the city itself.',
      what: 'Memory of the operation is a blockade completed from underneath. Besiegers opened a tunnel under Veii and sent picked men through it into the interior, while the rest of the force pressed the circuit so the defenders would watch the ramparts rather than the breach forming within. Camillus receives the credit for directing that scheme and for the surrender of the town that followed. The military kernel is small and firm: a dictator, an underground entry, and a city taken in 396 BC.',
      consequence: 'The loss of Veii shifted the balance north of the Tiber. Rome had taken the Etruscan stronghold that stood in that direction and could treat the captured district as its own. Isola Farnese is the village name that still sits on that district. The dictator Marcus Furius Camillus is the man named for the capture, and a tunnel is the means named for the entry. What 396 BC fixed was the end of Veii as an independent Etruscan city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Veii', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Veii', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/veii/', publisher: 'Livius' },
  ],
  story: {
    cause: "Proud Etruscan Veii stood against Rome for generations. Camillus marched his legions there in 396 BC.",
    what: "Roman troops surrounded the walls and carved an underground passage. Soldiers crept inside and seized the town.",
    consequence: "Eliminating this close neighbour boosted Roman strength. Rome grew far more dominant after 396 BC.",
  },
};

export const marcusFuriusCamillus: EraFigure = {
  id: 'marcus_furius_camillus',
  name: 'Marcus Furius Camillus',
  role: 'dictator',
  country: 'Rome',
  allegiance: 'Rome',
  note: 'Wikipedia’s battle page says Marcus Furius Camillus was elected dictator and led the Romans at the siege of Veii, approximately 396 BC, and that a tunnel was dug beneath the city. Livius says the city was captured in 396 by the Romans, led by the dictator Marcus Furius Camillus, and entered through a tunnel. Isola Farnese is the modern name in both the city article and the Livius article.',
  bio: {
    primary: 'Marcus Furius Camillus was dictator in 396 BC. He led the Romans who took the Etruscan city of Veii, now Isola Farnese, through a tunnel.',
    secondary: 'Camillus was the dictator Rome appointed in 396 BC against Veii, an Etruscan city north of Rome and now at Isola Farnese. The operation was a siege. A tunnel was dug beneath the city, and the attackers entered by it. He is the magistrate named for that capture. The life to keep is the dictatorship, the year, and the fall of Veii.',
    university: 'Marcus Furius Camillus is the emergency magistrate of 396 BC whose name is tied to the capture of Veii. The city was Etruscan, stood north of Rome, and is the place called Isola Farnese. He took on a blockade already under way rather than a fresh battle in the open. Under his direction a tunnel was driven beneath the walls, and Roman soldiers passed through it into the town. The independent life of that Etruscan centre ended with the capture. The office, the year, the tunnel, and Isola Farnese are the points that stay fixed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Veii', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Veii', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/veii/', publisher: 'Livius' },
  ],
};

const veii396Place: EraLine = {
  id: 'veii_396_place',
  name: 'Veii',
  from: '-396',
  to: '-396',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rome',
  summary: 'In 396 BC the dictator Marcus Furius Camillus took the Etruscan city of Veii, now Isola Farnese, after his men entered through a tunnel.',
  waypoints: [{ name: 'Isola Farnese', lat: 42.0194575, lng: 12.3933055 }],
  sources: veii396.sources,
};

export const sphacteria425: EraEvent = {
  id: 'sphacteria_425',
  date: '-425',
  precision: 'year',
  title: 'Athens takes the Spartans on Sphacteria',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta'],
  figures: ['demosthenes_general', 'cleon'],
  note: 'Wikipedia and Livius both date the capture to 425 BC on the island of Sphacteria at Pylos, under Demosthenes and Cleon, with 292 prisoners of whom 120 were Spartans or Spartiates. Wikipedia calls Sphacteria a small island at the entrance to the bay of Pylos and says Athens threatened to execute the prisoners if Sparta invaded Attica. Livius has Demosthenes land at Pylos, the Spartans use the isle as a base, and Cleon attack until they surrendered, after which Sparta could no longer attack Athens because the hostages would be executed. Beachfront tactics, Epitadas, and Styphon are on the Wikipedia page only.',
  mapNote: 'In 425 BC Demosthenes and Cleon left Pylos and took the Spartan force on the island of Sphacteria, at the mouth of the bay.',
  levels: {
    primary: {
      cause: 'Sparta’s soldiers were cut off on the island of Sphacteria, in the bay of Pylos. Athens held the nearby shore, and the trapped men could not leave.',
      what: 'In 425 BC Demosthenes and Cleon put men ashore on Sphacteria. The Spartans on the island gave up the fight and surrendered to Athens.',
      consequence: 'Athens took 292 prisoners, and 120 of them were Spartans. While those captives lived, Sparta did not march into Attica.',
    },
    secondary: {
      cause: 'During the Peloponnesian War an Athenian garrison occupied a point on the Messenian coast called Pylos. Enemy hoplites, using the offshore isle as a base, were stranded there after their vessels lost the channel. Cleon, who had brushed aside a peace offer, was pushed into sailing out himself to join the general already posted on that coast.',
      what: 'Cleon joined Demosthenes at that post. Together they stormed the isle. The company holding it could not keep the ground, and in the end it yielded. The operation was a landing fight, not a battle of fleets, and it closed with the defenders in the attackers’ hands.',
      consequence: 'The haul was 292 soldiers, 120 of them from Sparta itself. The captors warned that a fresh invasion of their country would be paid for with those lives. Yearly inroads ceased. The city that had offered a truce to save its men had now lost them, and it would not risk their execution.',
    },
    university: {
      cause: 'The long quarrel of the two powers had already shown that a foothold in the southwest of the peninsula could threaten a subject district and its servile workforce. A commander walled such a foothold. The opposing navy came up, stationed itself on the isle at the harbour mouth, and was shut in once its galleys were beaten. The company on the isle could not get away. At home, regret over a brushed-aside peace pushed a reluctant politician into carrying extra forces out in person.',
      what: 'That politician met the commander already on the spot, and the assault he had been dared to promise was delivered. The men on the isle were attacked until they laid down their arms. No rescue reached them. The surrender, not a pursuit across the mainland, is what ended the day. The year of that surrender is 425 BC. The isle is Sphacteria, and the harbour they sailed from is Pylos.',
      consequence: 'Over 292 of the defeated were prisoners, and 120 of those prisoners were Spartans. Holding them let the victors threaten death if the enemy entered their countryside. The annual attacks stopped. A reputation for never yielding had been dented, because the trapped men had given themselves up rather than die where they stood. The quiet that followed rested on those hostages. Pylos stayed the port of the force that had taken them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sphacteria', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/sphacteria/', publisher: 'Livius' },
  ],
  story: {
    cause: "Athenian troops controlled the coast by Pylos bay. Spartan warriors sat marooned on rocky Sphacteria.",
    what: "Demosthenes and Cleon landed fighters there in 425 BC. Outmatched, the isolated Spartans laid down their weapons.",
    consequence: "Athenians captured 292 enemy troops, including 120 Spartans. Fear for these hostages kept Sparta out of Attica.",
  },
};

export const demosthenesGeneral: EraFigure = {
  id: 'demosthenes_general',
  name: 'Demosthenes',
  role: 'general',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'Wikipedia and Livius both name him as the Athenian general at Pylos who, with Cleon, took the Spartans on Sphacteria in 425 BC. The Messenian flanking party is on the Wikipedia page only.',
  bio: {
    primary: 'Demosthenes, an Athenian general, fortified Pylos and in 425 BC took the Spartans trapped on Sphacteria with Cleon.',
    secondary: 'Demosthenes commanded the Athenians who seized a headland at Pylos in the southwest of the Peloponnese during the war with Sparta. He saw that the place could be held and used against a subject population. Enemy soldiers were then shut on the nearby isle of Sphacteria. In 425 BC he and the statesman Cleon attacked them, and the men on the isle surrendered.',
    university: 'The general who opened this episode is Demosthenes. He picked a coastal point at Pylos, walled it, and drew the other power’s fleet onto the isle of Sphacteria, which then became a trap. A politician, pushed to make good a rejected peace, brought more men. Together they attacked the men shut on that isle, and those men surrendered. The capture, in 425 BC, of a company that included Spartans is the act for which this command is remembered.',
  },
  sources: sphacteria425.sources,
};

export const cleon: EraFigure = {
  id: 'cleon',
  name: 'Cleon',
  role: 'statesman',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'Wikipedia and Livius both name him as the Athenian who joined Demosthenes and captured the Spartans on Sphacteria in 425 BC, 292 men including 120 Spartans. His death at Amphipolis is not on these pages.',
  bio: {
    primary: 'Cleon, an Athenian statesman, went to Pylos in 425 BC and with Demosthenes forced the Spartans on Sphacteria to surrender.',
    secondary: 'Cleon refused Sparta’s peace offer while its soldiers were cut off on Sphacteria. He was then pushed into taking the command himself and sailed to Pylos with fresh troops. There he joined Demosthenes. Their attack ended with the surrender of the men on the island, 292 of them, 120 Spartans among the prisoners.',
    university: 'The politician associated with this capture is Cleon. He brushed aside a peace that would have recovered the marooned company, because he wanted a firmer guarantee. He was then pushed to go and win a greater success. He met the general already at Pylos, and the assault was carried through. Hostages in the captors’ hands then stopped attacks on Athens, which is the gain attached to his name.',
  },
  sources: sphacteria425.sources,
};

export const eurymedon466: EraEvent = {
  id: 'eurymedon_466',
  date: '-466',
  precision: 'year',
  title: 'Cimon’s double victory at the Eurymedon',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Athens', 'Persia'],
  figures: ['cimon'],
  note: 'Wikipedia dates the battle to 469 or 466 BCE, at the mouth of the Eurymedon, now the Köprüçay, in Pamphylia, near Aspendos, and calls it a double battle on water and land under the Athenian general Cimon. Livius dates it about 468, at the estuary of the Eurymedon near Aspendus, south of that city, with the navy beaten and the camp attacked afterwards. The year is not shared. The card date uses 466, one of the years the Wikipedia page prints, and the account does not state a year. Ship counts and the names Tithraustes and Pherendatis are on the Wikipedia page only. The Livius passage from Diodorus names Pheredates. A search for Aspendos, Turkey returned a single leisure nature-reserve row, not a town, city, or village, so no coordinate was copied.',
  mapNote: 'Cimon beat the Persian fleet and then the camp at the mouth of the Eurymedon, near Aspendos.',
  levels: {
    primary: {
      cause: 'Persia gathered ships and soldiers at the mouth of the Eurymedon, near the city of Aspendos.',
      what: 'Cimon destroyed the Persian fleet at that river mouth, then landed and routed the camp on the bank.',
      consequence: 'The Persians lost both the fight on the water and the fight on land beside the Eurymedon.',
    },
    secondary: {
      cause: 'Athens was still at war with the Persian empire when a large enemy force, navy and army together, assembled by the estuary of the river Eurymedon, close to the city called Aspendus. The Athenian admiral sailed to meet that concentration before it could move.',
      what: 'Cimon’s ships broke the Persian navy in the estuary. Crews who escaped ran to the soldiers waiting on shore. He followed them, struck the encampment, and defeated that army as well. One day’s work therefore held a sea action and a land action, in that order, beside the same river.',
      consequence: 'The defeat was a serious blow. The camp was overrun and the fleet that had gathered there was no longer a threat on the water. The admiral’s name is tied to that twin success, naval first and military immediately after, at the Eurymedon near Aspendus.',
    },
    university: {
      cause: 'A Persian concentration of warships and a land force had formed at the outlet of the Eurymedon, the river that runs by Aspendos. Athens sent the admiral Cimon against it. The place of the collision is that river mouth and the ground beside it, not a city taken by siege. The city name fixes the district: Aspendos, also spelled Aspendus. He went to break the gathering before it sailed.',
      what: 'The first blow fell on the water that day. Cimon scattered the hulls gathered in the estuary. Men from those hulls fled toward the troops posted on the bank. The second blow fell on that camp, which was overrun. The admiral had beaten the hulls and then the soldiers who stood with them. The sequence is fleet, then camp. Both blows belong to this single meeting.',
      consequence: 'Persia’s gathered force did not survive the day as a fighting body. Ships and soldiers had both been beaten at the Eurymedon. The result is that double defeat under Cimon, near Aspendos, and the fame that attached to winning in both elements before the sun had finished its course. The river and the neighbouring city are enough to place the blow. The camp fell once the ships had been broken.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Eurymedon', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/eurymedon/', publisher: 'Livius' },
  ],
  story: {
    cause: "Persian warships and troops massed beside Aspendos. They waited where the Eurymedon meets the sea.",
    what: "Cimon smashed their boats in a fierce clash. His men stormed ashore and scattered the camp.",
    consequence: "Cimon claimed twin victories by the river. Persia suffered defeat both afloat and ashore.",
  },
};

export const cimon: EraFigure = {
  id: 'cimon',
  name: 'Cimon',
  role: 'admiral',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'Wikipedia calls him the Athenian general who won the double battle at the Eurymedon near Aspendos. Livius calls him the Athenian admiral who defeated the Persian navy at the estuary near Aspendus and then attacked the camp. The year is not shared.',
  story: "Athens’s admiral beat Persia at the Eurymedon mouth near Aspendos. Ships fell first, then the shore camp.",
  bio: {
    primary: 'Cimon, the Athenian admiral, defeated the Persians at the mouth of the Eurymedon near Aspendos, first the fleet and then the camp.',
    secondary: 'Cimon led the allied navy when a Persian armament gathered by a Pamphylian estuary close to Aspendus. He took the ships into the river mouth, scattered the enemy hulls, and drove the crews onto the bank. He then attacked the encampment and broke the army that had been waiting there. The day is remembered as a victory on the water followed at once by a victory on land.',
    university: 'The league’s commander in this operation is the admiral Cimon. A concentration of warships and soldiers had formed beside the river Eurymedon, near the city spelled Aspendos or Aspendus. He destroyed the naval force at the outlet and overran the camp on shore afterwards. Ancient writers marked the rarity of winning afloat and ashore in a single operation. The offensive that the Persian court had been preparing against Greek waters did not proceed.',
  },
  sources: eurymedon466.sources,
};

const sphacteria425March: EraLine = {
  id: 'sphacteria_425_march',
  name: 'Pylos to Sphacteria',
  from: '-425',
  to: '-425',
  domain: 'land',
  routeKind: 'march',
  mover: 'Athens',
  summary: 'In 425 BC Demosthenes and Cleon left their base at Pylos and took the Spartan force on the island of Sphacteria.',
  waypoints: [
    { name: 'Pylos', lat: 36.9137968, lng: 21.6963888 },
    { name: 'Sphacteria', lat: 36.9297579, lng: 21.6667893 },
  ],
  sources: sphacteria425.sources,
};

export const mytilene427: EraEvent = {
  id: 'mytilene_427',
  date: '-427',
  precision: 'year',
  title: 'Athens retakes Mytilene and spares the city',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Mytilene', 'Sparta'],
  figures: ['cleon', 'diodotus'],
  note: 'Wikipedia dates the planned rising to 428 BC and a Spartan fleet to the summer of 427 BC. Livius dates the assembly’s decision to 427, after order had been restored. Britannica places Sparta’s attempt to aid Lesbos, and Athens’ capture of Mytilene, in 428, and dates Plataea rather than this vote to 427. All three record Cleon’s motion to kill the men and to enslave or sell the women and children, a reversal the next day or on a second sitting, and death only for the leaders. Livius says Diodotus won by a narrow margin and that about a thousand of the most guilty were executed. Wikipedia names him as spokesman for executing only the ringleaders, prints 1,000, and says a scribal misreading may have meant about 30. Those counts stay here.',
  mapNote: 'Mytilene, chief city of Lesbos, taken by Athens after the island prepared to leave the empire. The assembly voted on the prisoners in 427 BC.',
  levels: {
    primary: {
      cause: 'Lesbos paid tribute to Athens and was preparing to revolt. In 428 BC Athens took that rising in hand at Mytilene, the island’s chief city.',
      what: 'In 427 BC Cleon’s motion passed: kill the men, and enslave the women and children. The assembly cancelled that order on the following day.',
      consequence: 'Only the leaders were executed. Mytilene was not emptied, and the rest of its people lived.',
    },
    secondary: {
      cause: 'The island stood inside the Athenian empire and chose a prepared break, not a sudden riot. Its rulers looked to Sparta for ships. Those ships were promised and then delayed. Before they arrived, Athens had recovered the capital. The question of punishment was then carried to the assembly at home, far from the walls.',
      what: 'The first vote, moved by Cleon, ordered every man killed and the women and children sold. A ship left to publish that sentence. The house then sat again. Diodotus spoke for death limited to the ringleaders. That second sitting threw out the general killing.',
      consequence: 'Death was kept for the men already singled out as leaders. The town was spared as a whole. A massacre voted in one sitting did not stand. Mytilene remained inhabited, under Athens, after the narrower penalty. The ship that carried the first sentence did not have the last word.',
    },
    university: {
      cause: 'An allied city that stocked arms and sought a Peloponnesian fleet had broken with the tribute empire. The fleet loitered and reached the neighbourhood only after the capital had fallen. Investment, not a pitched battle, ended the attempt. What remained was a choice in the victorious assembly: whether the men of a rebel city should all die as a warning to every other subject that might copy them.',
      what: 'The decree adopted first was general. The men were to be killed, and the women and children enslaved or sold. Notice of it went by ship toward the island. A further debate on the following day withdrew that decree before it could be carried out. The speaker for the narrower penalty was Diodotus. The penalty that stood, once the second sitting closed, was execution of the ringleaders alone.',
      consequence: 'Mytilene was not razed, and its people were not sold off in a body. The organisers died. The weight of the episode is that reversal: a democracy voted a general death and then voted it down, while the city it had retaken continued under its rule. The empire kept the place. It did not keep the sentence that would have emptied it. The warning to other subjects was the death of the organisers, not the loss of the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mytilenean_revolt', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/cleon/', publisher: 'Livius' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Peloponnesian-War', publisher: 'Britannica' },
  ],
  story: {
    cause: "Lesbos plotted a rebellion against Athenian rule. Athens acted in 428 BC to crush Mytilene’s uprising.",
    what: "Citizens voted for Cleon’s harsh punishment in 427 BC. Next day, lawmakers reversed that deadly decree.",
    consequence: "Just the ringleaders faced death. Ordinary residents survived, and their town stayed populated.",
  },
};

export const diodotus: EraFigure = {
  id: 'diodotus',
  name: 'Diodotus',
  role: 'statesman',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'Wikipedia calls him the spokesman for executing only the ringleaders. Livius says he won the second vote by a narrow margin, and that about a thousand of the most guilty were to die. The thousand, and Wikipedia’s doubt that the figure may have been about 30, stay here.',
  bio: {
    primary: 'Diodotus spoke at Athens in 427 BC against killing every man of Mytilene. The assembly kept death for the ringleaders and spared the city.',
    secondary: 'Diodotus is the Athenian who answered Cleon when the assembly judged Mytilene. Cleon had carried a decree to kill the men and sell the women and children. Diodotus spoke for a penalty limited to the ringleaders. The house sat again and adopted that narrower death, so the town was not destroyed.',
    university: 'Diodotus appears in the record of one sitting, the Athenian debate of 427 BC on the rebel city of Mytilene. He opposed a general execution of the men. The first decree, Cleon’s, would have killed them and sold their families. A second sitting followed, and the penalty that remained was death for the ringleaders alone. No office before that day, and no command after it, is fixed to his name. The speech and the narrower punishment are the life.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mytilenean_revolt', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/cleon/', publisher: 'Livius' },
  ],
};

const mytilene427Place: EraLine = {
  id: 'mytilene_427_place',
  name: 'Mytilene',
  from: '-427',
  to: '-427',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In 427 BC Athens, having retaken Mytilene, cancelled a vote to kill the men and executed only the leaders.',
  waypoints: [{ name: 'Mytilene', lat: 39.1037355, lng: 26.5547880 }],
  sources: mytilene427.sources,
};

export const sybota433: EraEvent = {
  id: 'sybota_433',
  date: '-433',
  precision: 'year',
  title: 'Corinth and Corcyra fight at Sybota',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Corinth', 'Corcyra', 'Athens'],
  figures: [],
  note: 'Wikipedia and Livius both date the fight to 433 BC, at Sybota, between Corinth and Corcyra, with ten Athenian ships ordered not to fight unless the Corinthians tried to land. Both give Corcyra 110 ships plus those ten, and Corinth 150. Livius equates the bay with the modern marina of Mourtos. Wikipedia does not print Mourtos or Syvota. Ship losses of seventy and thirty are on the Livius page. Wikipedia says both sides claimed victory. Those extras stay here.',
  mapNote: 'Sybota is the bay where the Corcyraean and Corinthian fleets met in 433 BC. Corcyra is the island now called Corfu.',
  levels: {
    primary: {
      cause: 'In 433 BC Corcyra, now Corfu, asked Athens for help against its mother city Corinth. Athens sent ten ships and told them not to fight unless the Corinthians tried to land.',
      what: 'The fleets met at Sybota and fought from the decks. The Athenian ships stayed out of the first clash, then joined when their allies were being beaten.',
      consequence: 'A Corinthian wing had the better of the fighting. Twenty more Athenian ships then appeared, and the Corinthians gave up the landing on Corcyra.',
    },
    secondary: {
      cause: 'Corinth was fitting out a new fleet to punish the colony. Early in 433 BC that colony sent envoys to Athens and received ten warships, bound by an order to strike only if the Corinthians tried to put men ashore. Corinth came on with a hundred and fifty ships. Corcyra met them with a hundred and ten of its own, and with those ten.',
      what: 'They joined battle at Sybota in the old manner, boarding instead of ramming, hoplites and archers crowded on the decks. One Corcyraean squadron drove an enemy wing to the shore and struck the camp. The Corinthian ships on the other wing gained the upper hand, and the Athenian captains then attacked in earnest.',
      consequence: 'The Corinthians were still moving when twenty further Athenian vessels came up to join the first ten. They drew off. The landing they had wanted on the island did not take place, and the colony was not occupied. The sea fight ended without the capture Corinth had sailed to make.',
    },
    university: {
      cause: 'A colony with a large navy of its own refused to stay under the city that had planted it, and that city was building hulls for a punishment. The colony’s envoys obtained a strictly defensive arrangement at Athens in 433 BC: ten triremes might sail, and they might fight only to stop a landing. The punishing fleet numbered a hundred and fifty. The colony brought a hundred and ten, with the ten Athenian hulls on its right.',
      what: 'The meeting was in the bay of Sybota. Tactics were those of soldiers on ships, not of rams and practised oars. A detached squadron of the colony forced part of the enemy aground and looted the base they had left. The punishing city’s own wing then had the advantage, the colony’s line gave way, and only at that distress did the Athenian captains close and fight.',
      consequence: 'Occupation of the island was the aim that failed. Twenty more hulls from Athens hove into sight, sent to reinforce the original ten. The punishing fleet checked and did not put its men ashore. The colony remained uncaptured. The sea fight became one of the quarrels that carried the two great powers toward open war, with the island still in its own hands. Corinth sailed home without the navy it had hoped to seize.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sybota', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/sybota-433-bce/', publisher: 'Livius' },
  ],
  story: {
    cause: "Corfu sought Athenian aid against Corinth in 433 BC. Ten Athenian vessels arrived with strict orders.",
    what: "Rival navies clashed off Sybota. Athenian crews entered the battle once their friends began losing.",
    consequence: "Corinth held an early edge. Twenty extra Athenian vessels arrived, so Corinth abandoned its landing.",
  },
};

export const melos416: EraEvent = {
  id: 'melos_416',
  date: '-416',
  precision: 'year',
  title: 'Athens takes Melos and kills the men',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Melos'],
  figures: ['philocrates_melos'],
  note: 'Wikipedia titles the siege a 416 BC event and says Melos surrendered in the winter of 416–415 BC. Thucydides, in the chapter on the fall, prints no year. Both say Philocrates brought fresh forces, the city yielded, the men were killed, the women and children enslaved, and five hundred Athenian colonists were settled afterwards. Wikipedia also names Cleomedes and Tisias as the first generals, and it prints a map coordinate. Thucydides names Philocrates as the son of Demeas. The year, the first generals, and the patronym stay here. No town was accepted for a point on the island.',
  mapNote: 'Melos was the city Athens besieged, and the men were killed after it yielded. Five hundred colonists were then settled on the island.',
  levels: {
    primary: {
      cause: 'Athens was besieging the city of Melos. The defenders had not broken that siege.',
      what: 'Philocrates brought fresh troops from Athens. The city yielded. The men were killed, and the women and children were enslaved.',
      consequence: 'Athens then settled five hundred of its own colonists on the island.',
    },
    secondary: {
      cause: 'The investment of Melos was already standing when the people inside struck at the Athenian line and failed to break it. Athens answered by sending another contingent, under Philocrates, to press a city that was still holding out on its island.',
      what: 'Those fresh troops arrived, and people inside the walls helped the besiegers. Melos then gave itself up. After the surrender the men were put to death, and the women and children were sold into slavery. The fall of the city and the fate of its people were settled together.',
      consequence: 'The island did not stay empty of Athenians. Five hundred colonists from the victorious city were planted there. The former inhabitants were gone from freedom: the men dead, and the women and children enslaved. What Athens kept was the ground, occupied by its own settlers.',
    },
    university: {
      cause: 'A siege already lay round Melos when a further force was ordered out from Athens. The defenders had taken a portion of the besieging works and still could not raise the investment. The officer named for that last reinforcement is Philocrates. His arrival belongs to the close of the blockade, not to its opening, and the city was still unyielded when he sailed. No relief from outside raised the blockade.',
      what: 'With the new troops ashore, and with some inside the city working to give it up, Melos capitulated. The sequel was not a ransom and not a garrison left among the old inhabitants. The men were slain. The women and children were made slaves. Killing and enslavement, not a treaty that left the households free, closed the siege. Households were not left in possession of their city.',
      consequence: 'Athens inhabited the place with a colony of five hundred of its own men. The city that had yielded did not keep its people. Colonists took the ground the dead and the enslaved had left. The officer who brought the last troops is remembered for that reinforcement and for the settlement that followed the fall of the island city. Freedom on that island ended with the surrender.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Melos', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Thuc.+5.116', publisher: 'Perseus Digital Library' },
  ],
  story: {
    cause: "Athenian forces surrounded Melos under a tight blockade. Trapped defenders could not break free.",
    what: "Philocrates arrived with reinforcements, forcing Melos to surrender. Athenians executed the men and enslaved everyone else.",
    consequence: "Five hundred settlers from Athens soon moved onto Melos. They took over the conquered island.",
  },
};

export const philocratesMelos: EraFigure = {
  id: 'philocrates_melos',
  name: 'Philocrates',
  role: 'commander',
  country: 'Athens',
  allegiance: 'Athens',
  note: 'Thucydides calls him the son of Demeas. Wikipedia does not print the father’s name. Both place him in command of the reinforcement after which Melos yielded, the men were killed, the women and children enslaved, and five hundred colonists settled.',
  bio: {
    primary: 'Philocrates brought fresh Athenian troops to the siege of Melos. After the city yielded, the men were killed and five hundred colonists were settled there.',
    secondary: 'Philocrates commanded the reinforcement Athens sent to Melos while the siege was still standing. When those troops had come, the city surrendered. The men were put to death, the women and children were enslaved, and five hundred colonists from Athens were settled on the island. That reinforcement and that settlement are what his name is tied to.',
    university: 'Philocrates is the officer who brought a further body of Athenian troops to a siege that had already closed round Melos. His arrival is the last reinforcement recorded before the city gave itself up. Once the place had yielded, the men were killed and the women and children enslaved, and five hundred colonists from Athens were planted on the island. No earlier campaign and no later battle are fixed to him in these accounts. The life is the relief of that siege and the colony that followed the surrender.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Melos', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Thuc.+5.116', publisher: 'Perseus Digital Library' },
  ],
};

export const mantinea418: EraEvent = {
  id: 'mantinea_418',
  date: '-418',
  precision: 'year',
  title: 'Agis routs the Argive alliance at Mantinea',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Argos', 'Athens'],
  figures: ['agis_ii'],
  note: 'Wikipedia dates the battle to 418 BC and gives about 15 km between Tegea and Mantinea, with counts of the two hosts. Thucydides, in the chapters on the approach and the fight, prints neither the year nor that distance nor those counts. He places the camp near the temple of Heracles, records plunder in Mantinean country, a thousand Argives on one wing, and a short pursuit. Those details stay here. Both describe the army reaching Tegea, Arcadians joining, a summons to Corinth, the Boeotians, the Phocians, and the Locrians, then the move into the territory of Mantinea, with Agis king and the coalition routed.',
  mapNote: 'Agis brought the Spartan army into Tegea, then entered the territory of Mantinea, where the Argive alliance was routed.',
  story: {
    cause: 'Argos and its allies marched on Tegea. Agis led the Spartan army into the city.',
    what: 'He then entered the land of Mantinea. Sparta routed the Argive alliance there.',
    consequence: 'The enemy line broke. Fighting ended on Mantinean ground.',
  },
  levels: {
    primary: {
      cause: 'A party inside Tegea was ready to desert Sparta for Argos, and the coalition marched to secure the town. The king brought his levy, and Arcadian contingents joined him inside the walls.',
      what: 'That column left Tegea and pushed into Mantinean country, where the hosts met. Coalition hoplites, Athenians among them, yielded, and the Lacedaemonian line held the ground.',
      consequence: 'Sparta kept the field. Argos and the cities that had come against Tegea did not remain masters of Mantinea.',
    },
    secondary: {
      cause: 'Word came that Tegea would slip away to Argos if Sparta delayed. The coalition was already on the road to seize it. Agis answered with the men Sparta itself could still arm, and loyal men of Arcadia joined that body after it arrived. Corinth, the Boeotians, the Phocians, and the Locrians were told to hurry on as well.',
      what: 'From Tegea the same body crossed into the territory of Mantinea and fought. Agis commanded the forming. Citizens of Tegea stood on his right. Mantinea’s own men, with Argives and Athenians, stood opposite. Their formation gave way, and the day became a Spartan victory.',
      consequence: 'Argos and the cities leagued with it left the field in Spartan hands. A march that began as the rescue of Tegea ended with the defeat of the army that had threatened it. The king who had directed the host still held the ground when the fighting stopped.',
    },
    university: {
      cause: 'The campaign turns on a city that was about to change sides. Tegea would pass from Sparta to Argos unless a force arrived in time, and the Argive partners marched to make that change sure. Lacedaemon’s reply was not a token garrison. The king brought out those at home who could fight, and only then did remaining Arcadians attach themselves. Messages also summoned Corinth and the Boeotians, with Phocis and Locris, and pointed them towards Mantinea. Leaving Tegea was the next decision: the host would carry the war into the country of the city that stood with Argos.',
      what: 'The host moved from Tegea into the territory of Mantinea, and there the two sides met. Command of the Spartan host sat with its king. Men of Tegea took the right of his line. Opposite them stood Mantinea, Argos, and Athens. The coalition could not keep its order. Lacedaemon, with that Tegean right, carried the field, and the army that had hoped to hold Mantinea was beaten where it stood.',
      consequence: 'Possession of the field stayed with Sparta after the coalition broke. Argos, which had come to win Tegea, and Mantinea, which had stood with Argos, and Athens, which had stood there too, were the defeated side. The king’s part runs from his arrival at the first city to his command in the fight at the second. The action leaves him the Spartan commander of a victory won after the march from Tegea to Mantinea, with no second clash the same day reversing it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mantinea_(418_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D5%3Achapter%3D64', publisher: 'Perseus Digital Library' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D5%3Achapter%3D73', publisher: 'Perseus Digital Library' },
  ],
};

export const cnidus394: EraEvent = {
  id: 'cnidus_394',
  date: '-394',
  precision: 'year',
  title: 'Sparta’s fleet is destroyed off Cnidus',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Persia', 'Sparta'],
  figures: ['conon', 'pharnabazus', 'peisander'],
  note: 'Wikipedia and the 1911 article on Cnidus date the fight to 394 BC. Xenophon places it near Cnidos and does not print the year. Wikipedia calls Peisander inexperienced, gives ninety triremes against eighty-five, and says he was killed while defending his ship. Xenophon says his ships were fewer than Conon’s, that the allies on his left fled, and that he was driven ashore and killed. Those details stay here. The shared result is Conon’s victory, with Pharnabazus admiral, over the Spartan fleet off the port.',
  mapNote: 'In 394 the fleets met off Cnidus. Conon and Pharnabazus destroyed the Spartan fleet, and Peisander was killed.',
  story: {
    cause: 'Sparta’s fleet under Peisander lay at Cnidus. Conon and Pharnabazus sailed against it.',
    what: 'The fleets met off the port in 394. Peisander was killed and his ships were lost.',
    consequence: 'The Spartan fleet was destroyed. Sparta’s bid for naval supremacy ended.',
  },
  levels: {
    primary: {
      cause: 'In 394 Peisander commanded a Spartan fleet that had put out from the harbour at Cnidus. Pharnabazus was admiral of the force coming against him, and Conon led its Greek ships.',
      what: 'The squadrons closed near Cnidus. Conon and Pharnabazus destroyed the Spartan fleet. Peisander, who had commanded it, was killed in the fighting.',
      consequence: 'Sparta’s attempt to hold a naval empire ended off that port. The victory belonged to Conon and to the admiral beside him.',
    },
    secondary: {
      cause: 'During 394 the ships of Pharnabazus and Conon came down on a Spartan squadron already lying at Cnidus. Peisander had left that city’s harbour to meet them. He was the officer Sparta had left in charge of its triremes. Conon’s hulls were the Greek portion of the attacking fleet, posted ahead of the admiral.',
      what: 'Contact came off the port. The Spartan line did not survive the meeting. Peisander was killed, and the vessels he had led were destroyed. Nothing of that squadron remained as a fleet able to keep the water it had come out to hold.',
      consequence: 'Conon’s success, won with Pharnabazus, finished the short Spartan reach for mastery afloat. Hegemony at sea did not survive the action off Cnidus. The harbour they had sailed from was the station the defeat clung to. No Spartan squadron came away from that fight intact.',
    },
    university: {
      cause: 'Cnidus in 394 is a meeting of fleets beside the port, not an assault on the town wall. Peisander brought the Spartan triremes out of the harbour to face the armament that had come against him. Pharnabazus held the admiral’s command. Conon had the Greek ships placed in front of that command. Sparta was contending for command of the sea, and this was the squadron sent to make the contest.',
      what: 'The fleets sailed against one another near the city. Conon fought the action off the port and, with the admiral, ruined the Spartan force. Peisander died in the fight. The hulls he had commanded did not come back as a navy. The Greek ships had gone into battle ahead of Pharnabazus, and the destruction of the opposing fleet was the result of that meeting. The loss of those ships was complete.',
      consequence: 'After the action Sparta no longer possessed the sea power this fleet had been gathered to win. The brief attempt at a naval empire stopped off Cnidus. Conon is the commander the victory is remembered by, and Pharnabazus is the admiral under whom the Greek ships fought. The port, not a second city, is where the defeat sits. Sparta’s ships did not sail home as a navy.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cnidus', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D4%3Achapter%3D3', publisher: 'Perseus Digital Library' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cnidus', publisher: '1911 Encyclopaedia Britannica' },
  ],
};

export const coronea394: EraEvent = {
  id: 'coronea_394',
  date: '-394',
  precision: 'year',
  title: 'Agesilaus defeats the Boeotians at Coronea',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Thebes'],
  figures: ['agesilaus_ii'],
  note: 'Wikipedia and Livius place the victory in 394 BC near Coronea. Livius gives the day as 14 August, which Wikipedia does not. Wikipedia gives about 15,000 men against 20,000, and losses of 350 against 600. Livius does not. Xenophon sets the meeting on the plain of Coronea and brings the Thebans from Mount Helicon. Wikipedia also places the army near the foot of that mountain. The day and the counts stay here.',
  mapNote: 'In 394 Agesilaus defeated the Boeotians on the plain near Coronea.',
  story: {
    cause: 'Agesilaus brought his army into Boeotia in 394. The Boeotians met him near Coronea.',
    what: 'The armies met on the plain. He defeated the force that faced him.',
    consequence: 'The field was a Spartan victory. The Boeotians did not beat the king.',
  },
  levels: {
    primary: {
      cause: 'In 394 the Spartan king, back on the Greek mainland, came into Boeotia with his army. A Boeotian force stood near Coronea to meet him during the Corinthian War.',
      what: 'On the plain of Coronea the two hosts closed. Agesilaus defeated the Boeotians who opposed him there.',
      consequence: 'Sparta kept the victory. The army that had stood near Coronea did not overcome the king.',
    },
    secondary: {
      cause: 'The Corinthian War was already being fought when Agesilaus returned and faced Boeotia. The year was 394. Near Coronea a Boeotian army drew up against the Spartan king, whose march had brought him back among the cities of Greece. The meeting was not a siege. It was a battle offered in the open.',
      what: 'The plain beside Coronea was the ground. Agesilaus and the Boeotians closed there, and the Spartan king carried the day. Thebans stood in the force that faced him, near Mount Helicon. He beat that force on the open ground beside the town.',
      consequence: 'Coronea remained a Spartan success. The Boeotians who had stood in his path did not defeat the king. In the Corinthian War this field stood as his victory, and his name stayed on it. The Boeotian army left the ground to him.',
    },
    university: {
      cause: 'Agesilaus, king of Sparta, reached Boeotia in 394 while the Corinthian War was in progress. He had come back onto the Greek mainland, and the people who met him were the Boeotians. Their stand was near Coronea. What he fought there was a battle on open ground, not a blockade of a city. The army he defeated was the Boeotian one, and Thebans formed a great part of it.',
      what: 'They met on the plain of Coronea. The Thebans, who formed much of the Boeotian stand, had come from the direction of Mount Helicon, and the fight was near that mountain as well as on the plain. Agesilaus defeated them outright in the open there. The Spartan side held the field when the engagement ended. No town was stormed. The decision was the defeat itself.',
      consequence: 'The result was a further success for Sparta and for its king. Boeotia had opposed him at Coronea and had lost. The victory sits in 394, in the Corinthian War, on that plain. His command there is the fact this battle adds to his reign: he met the Boeotian army and beat it, and the field stayed his. Boeotia did not reverse the loss that day.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Coronea_(394_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/agesilaus-ii/', publisher: 'Livius' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D4%3Achapter%3D3', publisher: 'Perseus Digital Library' },
  ],
};

export const agisIi: EraFigure = {
  id: 'agis_ii',
  name: 'Agis II',
  role: 'King of Sparta',
  country: 'Sparta',
  allegiance: 'Sparta',
  note: 'Wikipedia names him the Spartan king who led the army into Tegea and invaded the territory of Mantinea. Thucydides calls him their king and has him direct the ranks. The fine he avoided, the ten advisers, and the year 418 are on the Wikipedia battle page and not in these Thucydides chapters.',
  bio: {
    primary: 'Agis was king of Sparta. He led his army into Tegea when that city was about to go over to Argos, and he commanded the same army at Mantinea when Argos and its allies were defeated.',
    secondary: 'Sparta’s royal commander in the Tegea crisis was this king. A city on the point of defection drew Argos forward, and he arrived with the home contingent before the place changed hands. Arcadians still faithful attached themselves only after that arrival. He next carried hostilities into Mantinean country, having called Corinth and the Boeotians, with Phocis and Locris, to come on. In the engagement Tegea’s citizens held his right, and the coalition of Mantinea, Argos, and Athens broke.',
    university: 'The Spartan king whose orders govern this march is Agis. Argos and its partners moved because Tegea might abandon its tie to Lacedaemon, and his arrival with the men who could still fight at home, followed by the junction with loyal Arcadians, is the answer at the first city. A summons went to Corinth and to Boeotia, Phocis, and Locris, aimed onward at Mantinea. The host he already had then entered that second territory and fought. Tegea’s men took the right of the line he directed. Mantinea, Argos, and Athens could not keep formation, and the field fell to him. What this life records is that command, from the entry into Tegea through the victory outside Mantinea.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mantinea_(418_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D5%3Achapter%3D66', publisher: 'Perseus Digital Library' },
  ],
};

export const conon: EraFigure = {
  id: 'conon',
  name: 'Conon',
  role: 'commander',
  country: 'Greece',
  allegiance: 'Persia',
  note: 'Wikipedia calls him a former Athenian admiral and prints fleet sizes. The 1911 article on Cnidus names his victory over the Lacedaemonians in 394 off the port and does not call him Athenian. Xenophon posts him with the Greek fleet in front of Pharnabazus and does not print the year.',
  bio: {
    primary: 'Conon commanded the Greek ships at Cnidus in 394, posted in front of Pharnabazus. He fought off the port, and the Spartan fleet under Peisander was destroyed.',
    secondary: 'The officer whose name is tied to the sea fight at Cnidus is Conon. In 394 he led the Greek portion of a fleet whose admiral was Pharnabazus, and his station was ahead of that admiral. Off the port he met Peisander’s triremes. Those hulls were destroyed, and the Spartan commander was killed. The success ended Sparta’s short grasp at mastery of the sea.',
    university: 'Conon is the commander remembered for the naval victory off Cnidus. The year is 394. He had the Greek ships, and they were placed in front of Pharnabazus, who was admiral. Peisander brought the Spartan fleet out of the harbour, and Conon fought him off the port. The Spartan ships were lost and Peisander was killed. That destruction finished Sparta’s attempt to hold a naval empire and broke the hegemony it had been reaching for at sea. His part is the command of the Greek ships in the fleet that won.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cnidus', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cnidus', publisher: '1911 Encyclopaedia Britannica' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D4%3Achapter%3D3', publisher: 'Perseus Digital Library' },
  ],
};

export const pharnabazus: EraFigure = {
  id: 'pharnabazus',
  name: 'Pharnabazus',
  role: 'admiral',
  country: 'Persia',
  allegiance: 'Persia',
  note: 'Wikipedia and Xenophon name him admiral with Conon at Cnidus. The year 394 is in Wikipedia and in the 1911 article, which does not print his name. Xenophon does not print the year. It is left out of his life.',
  bio: {
    primary: 'Pharnabazus was admiral at Cnidus. Conon and the Greek ships were posted in front of him, and the Spartan fleet under Peisander was destroyed.',
    secondary: 'Command of the fleet that beat Sparta off Cnidus sat with Pharnabazus. Conon, leading the Greek hulls, was stationed ahead of him. Peisander came out from the harbour and was killed when that Spartan force was ruined. The admiral’s share is the senior command of the armament that destroyed the Spartan fleet.',
    university: 'Pharnabazus is the admiral of the winning fleet at Cnidus, not a Spartan king and not the Greek captain posted in front of him. That captain was Conon. Under the admiral the Greek ships went into the fight off the port, and Peisander’s squadron was destroyed. Peisander himself was killed. The result attached to this command is the end of the Spartan fleet that had sailed from the harbour. His life here is that admiral’s rank and the victory won under it off the port.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cnidus', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D4%3Achapter%3D3', publisher: 'Perseus Digital Library' },
  ],
};

export const peisander: EraFigure = {
  id: 'peisander',
  name: 'Peisander',
  role: 'Spartan commander',
  country: 'Sparta',
  allegiance: 'Sparta',
  note: 'Wikipedia calls him inexperienced and says he was killed defending his ship, and it numbers his triremes at eighty-five. Xenophon says his ships were fewer, that his left fled, and that he was driven ashore and killed. The year 394 is not in the Xenophon chapter. It is left out of his life.',
  bio: {
    primary: 'Peisander commanded the Spartan fleet at Cnidus. When Conon and Pharnabazus destroyed that fleet, he was killed.',
    secondary: 'Sparta’s ships at Cnidus were under Peisander. He took them out of the harbour against an enemy whose admiral was Pharnabazus and whose Greek hulls were under Conon. The meeting off the port destroyed his force. He did not survive it. The command he holds in this battle is that of the fleet that was lost.',
    university: 'Peisander is the Spartan officer who led the fleet destroyed off Cnidus. He sailed from the harbour to meet Conon and Pharnabazus. Conon had the Greek ships in front of the admiral. The action went against the Spartan line, and Peisander was killed. His ships did not remain a fleet. His life here is the command of that lost fleet and his death in the fight off the port, with the Spartan ships gone and no command left him after the meeting.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cnidus', publisher: 'Wikipedia' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D4%3Achapter%3D3', publisher: 'Perseus Digital Library' },
  ],
};

export const agesilausIi: EraFigure = {
  id: 'agesilaus_ii',
  name: 'Agesilaus II',
  role: 'King of Sparta',
  country: 'Sparta',
  allegiance: 'Sparta',
  note: 'Livius gives his birth as 444 or 443 and his reign as 400 to 359, and he dates Coronea to 14 August 394. Wikipedia’s battle page calls him King Agesilaus II and dates the fight to 394 without the day. The birth and the reign stay here.',
  bio: {
    primary: 'Agesilaus was king of Sparta. In 394 he defeated the Boeotians near Coronea, meeting them on the plain during the Corinthian War.',
    secondary: 'The Spartan king who won at Coronea in 394 was Agesilaus. He had come back onto the Greek mainland while the Corinthian War was already open, and in Boeotia the Boeotians stood against him near that town. On the plain, with Mount Helicon beside the ground, he beat them. The field was his, and the year kept his name on a Spartan success.',
    university: 'Agesilaus, king of Sparta, is the commander of the victory at Coronea. In 394, during the Corinthian War, he reached Boeotia after returning to the Greek mainland. A Boeotian army, Thebans among it, met him on the plain near Coronea, the Theban part of it coming from Mount Helicon. He defeated that army. The engagement did not become a siege, and the ground remained his when it ended. What this life takes from the battle is the king’s command and the defeat of the Boeotians on that plain.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Coronea_(394_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/agesilaus-ii/', publisher: 'Livius' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D4%3Achapter%3D3', publisher: 'Perseus Digital Library' },
  ],
};

export const cyzicus410: EraEvent = {
  id: "cyzicus_410",
  date: "-410",
  precision: 'year',
  title: "Athens destroys the Spartan fleet at Cyzicus",
  kind: 'battle',
  fronts: ["anatolia_and_levant"],
  countries: ["Athens", "Sparta", "Persia"],
  figures: ["alcibiades", "thrasybulus", "theramenes", "mindarus", "pharnabazus"],
  note: "Wikipedia dates the fight to May or June 410 and numbers the Athenian triremes at 86. Xenophon prints eighty-six ships, has Mindarus fall fighting on the shore, and says the Cyzicenes admitted the Athenians the next day, the Syracusan crews having burned their own ships. Livius dates Alcibiades’ defeat of the Spartans to 410. The 1911 life of Alcibiades also prints Cyzicus in 410. The month is on the Wikipedia page only. Livius names Erdek as the nearest city and Aşağıyapıcı as the closest village. The battle page does not print those names.",
  mapNote: "In 410 Alcibiades, Thrasybulus, and Theramenes destroyed Mindarus’s fleet off Cyzicus, and the city admitted the Athenians the next day.",
  story: {
    cause: "In 410 Alcibiades led an Athenian fleet with Thrasybulus and Theramenes.",
    what: "Off Cyzicus they destroyed Mindarus’s Spartan ships, and he was killed.",
    consequence: "Athens took those ships. Cyzicus admitted the Athenians the next day.",
  },
  levels: {
    primary: {
      cause: "In 410 the Athenian commanders Alcibiades, Thrasybulus, and Theramenes brought their warships against Mindarus, whose Spartan squadron lay near Cyzicus.",
      what: "Eighty-six Athenian ships routed that squadron. Mindarus was killed after he landed, and Syracusan crews burned their own hulls rather than surrender them.",
      consequence: "The following morning the people of Cyzicus let the victors in. The Spartan fleet that had fought there did not leave as a navy.",
    },
    secondary: {
      cause: "Three Athenian officers shared the sea command when they closed on a Spartan concentration beside a Mysian port on the Propontis. Alcibiades held the lead. Thrasybulus and Theramenes had joined him with extra triremes. Mindarus directed the opposing squadron, and the Persian satrap Pharnabazus kept a land force at the same town. The year of that meeting was 410.",
      what: "The combined Athenian armament numbered eighty-six hulls. It broke the Spartan line. Mindarus came ashore and died fighting there. Most of his vessels were carried off. The Syracusan contingent set fire to its own ships instead of yielding them. Pharnabazus had been present with soldiers and then left the city.",
      consequence: "On the day after the action the inhabitants opened Cyzicus to the winners. Athens held both the captured triremes and the port the enemy had quit. Spartan sea power on that stretch of water did not survive the loss of Mindarus and of the ships he had brought.",
    },
    university: {
      cause: "The collision belongs to 410, when Athens still hoped to prise the straits from a Spartan squadron. Command afloat was divided among Alcibiades, Thrasybulus, and Theramenes, who had gathered their triremes before sailing against the station where Mindarus lay. A Persian officer, Pharnabazus, kept troops beside that same city, so the danger was not only naval. The place of the meeting was Cyzicus, on the Propontis.",
      what: "Eighty-six Athenian warships were enough to ruin the squadron Mindarus had exercised offshore. He left his deck, fought on the beach, and was killed. Hulls that could be taken were taken. Syracusan sailors burned the ships they still controlled. The satrap’s soldiers did not save the Spartan line, and he withdrew from the city with the beaten side.",
      consequence: "Cyzicus received the Athenians on the following day, without a fresh assault on its walls. The strategic gain was a port and a fleet: the city was in Athenian hands, and the Spartan ships were gone except those the Syracusans had fired. Mindarus’s death left that squadron without its admiral. What the year fixed was Athenian control of this water and of the town that stood beside it.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Cyzicus", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D1%3Achapter%3D1", publisher: "Perseus Digital Library" },
    { url: "https://www.livius.org/articles/place/cyzicus/", publisher: "Livius" },
    { url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alcibiades", publisher: "1911 Encyclopaedia Britannica" },
  ],
};

export const alcibiades: EraFigure = {
  id: "alcibiades",
  name: "Alcibiades",
  role: "commander",
  country: "Athens",
  allegiance: "Athens",
  note: "Wikipedia, Xenophon, Livius, and the 1911 life all attach Alcibiades to the Athenian success at Cyzicus in 410. The month May or June is on the Wikipedia battle page only.",
  story: 'Three Athenian captains struck at Cyzicus in 410. Mindarus lost his Spartan vessels.',
  bio: {
    primary: "Alcibiades commanded the Athenian fleet at Cyzicus in 410, with Thrasybulus and Theramenes, and destroyed the Spartan ships of Mindarus.",
    secondary: "Alcibiades was the Athenian officer at the head of the fleet that met Mindarus off Cyzicus in 410. Thrasybulus and Theramenes shared that sea command. Their ships ruined the Spartan squadron, Mindarus was killed on shore, and the next day the city let the winners enter. His name is the one the victory carries.",
    university: "The Athenian commander fixed to the success at Cyzicus is Alcibiades. In 410 he led the fleet in company with Thrasybulus and Theramenes against the Spartan squadron of Mindarus. The enemy admiral died after landing, the ships were taken or burned by their own Syracusan crews, and on the following day the city received the Athenians. What this life keeps is that shared naval command, the destruction of Mindarus’s force, and the opening of Cyzicus.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Cyzicus", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D1%3Achapter%3D1", publisher: "Perseus Digital Library" },
    { url: "https://www.livius.org/articles/place/cyzicus/", publisher: "Livius" },
  ],
};

export const thrasybulus: EraFigure = {
  id: "thrasybulus",
  name: "Thrasybulus",
  role: "commander",
  country: "Athens",
  allegiance: "Athens",
  note: "Wikipedia names Thrasybulus with Alcibiades and Theramenes at Cyzicus in 410. Xenophon says Thrasybulus arrived from Thasos with twenty ships. The twenty ships are in the Xenophon chapter.",
  bio: {
    primary: "Thrasybulus was one of the Athenian commanders who, with Alcibiades and Theramenes, destroyed Mindarus’s fleet at Cyzicus in 410.",
    secondary: "Thrasybulus shared the Athenian sea command at Cyzicus in 410. He arrived with twenty ships from Thasos and sailed on with Alcibiades and Theramenes. The fleet they formed beat Mindarus. The Spartan admiral was killed, and the city admitted the Athenians the next day.",
    university: "Thrasybulus is named beside Alcibiades and Theramenes as an Athenian commander of the fleet that won at Cyzicus. Xenophon has him come from Thasos with twenty ships before the combined force, numbered at eighty-six, sailed against Mindarus. Wikipedia places him in the same command that routed the Spartan squadron in 410 and then received the city. His part is that joint command and the victory over Mindarus, not a separate action of his own.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Cyzicus", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D1%3Achapter%3D1", publisher: "Perseus Digital Library" },
  ],
};

export const theramenes: EraFigure = {
  id: "theramenes",
  name: "Theramenes",
  role: "commander",
  country: "Athens",
  allegiance: "Athens",
  note: "Wikipedia names Theramenes with Alcibiades and Thrasybulus. Xenophon says Theramenes sailed in from Macedonia with twenty ships. Those twenty are in that chapter only.",
  bio: {
    primary: "Theramenes commanded with Alcibiades and Thrasybulus when the Athenian fleet destroyed Mindarus at Cyzicus in 410.",
    secondary: "Theramenes was the third Athenian officer in the sea command at Cyzicus. He joined Alcibiades from Macedonia with twenty ships, and Thrasybulus came as well. In 410 that fleet beat Mindarus, who was killed, and the next day Cyzicus admitted the Athenians.",
    university: "Theramenes stands with Alcibiades and Thrasybulus in the command that won at Cyzicus. The narrative has him sail in from Macedonia with twenty ships before the armament, eighty-six strong, went against Mindarus. The battle page of 410 names the same three officers for the rout of the Spartan fleet and the killing of its admiral. His share is that joint command and the success off the city, followed by the admission of the Athenians on the next day.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Cyzicus", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D1%3Achapter%3D1", publisher: "Perseus Digital Library" },
  ],
};

export const mindarus: EraFigure = {
  id: "mindarus",
  name: "Mindarus",
  role: "admiral",
  country: "Sparta",
  allegiance: "Sparta",
  note: "Wikipedia says Mindarus commanded the Spartan fleet and was killed. Xenophon says he fell fighting on the shore. The year 410 is on the Wikipedia page and in the Livius note of the same victory.",
  bio: {
    primary: "Mindarus commanded the Spartan fleet at Cyzicus in 410. The Athenians destroyed it, and he was killed on shore.",
    secondary: "Mindarus was the Spartan admiral whose ships the Athenian fleet caught off Cyzicus in 410. Alcibiades, Thrasybulus, and Theramenes led the attack. He landed and was killed in the fighting on shore. His squadron did not escape as a fleet.",
    university: "The Spartan commander at Cyzicus was Mindarus. In 410 an Athenian fleet under Alcibiades, Thrasybulus, and Theramenes destroyed the ships he led. He saw the landing, came ashore, and fell fighting. The hulls were taken, except the Syracusan ships burned by their crews. His life in this battle is the command of that lost squadron and his death on the shore beside the city.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Cyzicus", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D1%3Achapter%3D1", publisher: "Perseus Digital Library" },
  ],
};

export const tanagra457: EraEvent = {
  id: "tanagra_457",
  date: "-457",
  precision: 'year',
  title: "Sparta defeats Athens at Tanagra",
  kind: 'battle',
  fronts: ["greece_and_aegean"],
  countries: ["Athens", "Sparta"],
  figures: ["nicomedes"],
  note: "Wikipedia dates the battle to 457 BC and says the Spartans were led by Nicomedes, with an Athenian strength of 14,000. Thucydides names the Lacedaemonians under Nicomedes, son of Cleombrotus, gives fourteen thousand for the Athenian side, and says the battle was fought at Tanagra in Boeotia, with heavy loss and a Lacedaemonian victory. He does not print 457. Myronides is the commander of a later fight in that chapter, not of Tanagra. The town is Tanagra in Boeotia.",
  mapNote: "Nicomedes led the Lacedaemonians to victory at Tanagra in Boeotia against an Athenian levy of fourteen thousand.",
  story: {
    cause: "Nicomedes led a Lacedaemonian army into Boeotia against Athens.",
    what: "At Tanagra that army beat the Athenian levy and its allies.",
    consequence: "Sparta held the field. Both sides had lost many men.",
  },
  levels: {
    primary: {
      cause: "A Lacedaemonian force under Nicomedes, son of Cleombrotus, had come into Boeotia, and Athens marched its levy out to meet him.",
      what: "The armies fought at Tanagra. The Athenian side was fourteen thousand strong. After heavy loss on both sides the Lacedaemonians and their allies won.",
      consequence: "Sparta’s commander kept the victory at Tanagra. The Athenian levy that had marched into Boeotia did not hold the field.",
    },
    secondary: {
      cause: "Nicomedes, son of Cleombrotus, commanded the Lacedaemonians in place of the young king Pleistoanax. He had brought his own heavy infantry and a large body of allies into central Greece. Athens answered with its full levy, Argive troops among them, and the meeting was set in Boeotia.",
      what: "Tanagra was the ground. The host Athens had assembled numbered fourteen thousand. Fighting was costly for the two lines. When it ended, victory belonged to the Lacedaemonians and the allies who stood with Nicomedes, not to the levy that had come from Attica.",
      consequence: "The field stayed with Sparta. Athens had spent a great levy and had not beaten the army Nicomedes led. The dead were many on each side, and the town in Boeotia remained the place of a Lacedaemonian success.",
    },
    university: {
      cause: "The Spartan army that reached Boeotia was under Nicomedes, son of Cleombrotus, who commanded because King Pleistoanax was still a minor. He had come with fifteen hundred of his own heavy infantry and a much larger allied contingent. Athens, suspecting the column and unwilling to leave it inland, marched with its whole levy and a thousand Argives. The total on that side was fourteen thousand.",
      what: "Contact came at Tanagra in Boeotia. Thessalian horse that had joined Athens changed sides during the fighting, a detail of the approach rather than of the result. The struggle itself cost both armies heavily. At the close, victory was declared for the Lacedaemonians and their allies. Nicomedes is the commander named for that winning side.",
      consequence: "Tanagra left the Lacedaemonian army in possession of the field and the Athenian levy defeated. The loss of men was severe for each party, which is why the day is remembered as expensive as well as decisive. Nicomedes’ command, the figure of fourteen thousand, and the Spartan success in Boeotia are the points that stay fixed. A later Athenian march under another general belongs to a different fight.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Tanagra_(457_BC)", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D1%3Achapter%3D107", publisher: "Perseus Digital Library" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D1%3Achapter%3D108", publisher: "Perseus Digital Library" },
  ],
};

export const nicomedes: EraFigure = {
  id: "nicomedes",
  name: "Nicomedes",
  role: "commander",
  country: "Sparta",
  allegiance: "Sparta",
  note: "Wikipedia says the Spartans were led by Nicomedes. Thucydides names the Lacedaemonians under Nicomedes, son of Cleombrotus, commanding for King Pleistoanax. The year 457 is on the Wikipedia page only.",
  bio: {
    primary: "Nicomedes, son of Cleombrotus, commanded the Lacedaemonians who defeated the Athenian levy at Tanagra in Boeotia.",
    secondary: "Nicomedes led the Lacedaemonian army in Boeotia while King Pleistoanax was still a minor. Athens brought a levy of fourteen thousand against him, Argives among them. At Tanagra his side won, after heavy loss on both sides. He is the Spartan commander of that victory.",
    university: "The Lacedaemonian commander at Tanagra was Nicomedes, son of Cleombrotus, acting for the young king Pleistoanax. He had brought his own heavy infantry and allied troops into Boeotia. The force that marched from Athens, fourteen thousand in all, met him at Tanagra and was beaten. Losses were heavy for both armies. His life here is that command and the victory in Boeotia, not a later campaign under a different general.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Tanagra_(457_BC)", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D1%3Achapter%3D107", publisher: "Perseus Digital Library" },
  ],
};

const tanagra457Place: EraLine = {
  id: 'tanagra_457_place',
  name: 'Tanagra',
  from: '-457',
  to: '-457',
  domain: 'land',
  routeKind: 'site',
  mover: 'Sparta',
  summary: "Nicomedes and the Lacedaemonians defeated the Athenian levy at Tanagra in Boeotia.",
  waypoints: [{ name: 'Tanagra', lat: 38.3279631, lng: 23.536722 }],
  sources: tanagra457.sources,
};

export const delium424: EraEvent = {
  id: "delium_424",
  date: "-424",
  precision: 'year',
  title: "Boeotia routs the Athenians at Delium",
  kind: 'battle',
  fronts: ["greece_and_aegean"],
  countries: ["Athens", "Boeotia"],
  figures: ["hippocrates_general", "pagondas"],
  note: "Wikipedia dates the battle to 424 BC at Delium, or Delion, a city in Boeotia, names Hippocrates and Pagondas of Thebes, and calls the result a Boeotian victory. Thucydides places Hippocrates at Delium, calls Pagondas son of Aeolidas and a Theban boeotarch who chose to hazard a battle, and says the whole Athenian army took to flight. He does not print 424. The pages do not share a modern name for the Boeotian town.",
  mapNote: "Hippocrates and the Athenians fought Pagondas and the Boeotians at Delium in Boeotia, and the Athenian army fled.",
  story: {
    cause: "Hippocrates brought an Athenian army to Delium in Boeotia.",
    what: "Pagondas led the Boeotians against him, and the Athenian army fled.",
    consequence: "Boeotia won the field. The Athenians did not hold Delium.",
  },
  levels: {
    primary: {
      cause: "The Athenian general Hippocrates had his army at Delium, a city in Boeotia, when the Boeotians came up under Pagondas of Thebes.",
      what: "Pagondas chose to hazard a battle. His Boeotians struck the Athenian line, and the whole Athenian army took to flight.",
      consequence: "The day was a Boeotian victory. Hippocrates’ army left the field at Delium and did not keep the ground.",
    },
    secondary: {
      cause: "Athens had pushed a force to Delium, on the Boeotian side of the border, under the general Hippocrates. The Boeotian command sat with Pagondas, son of Aeolidas, a Theban boeotarch. He judged that the invaders should be fought at once, rather than left to settle on that ground.",
      what: "The two hosts met beside Delium. Pagondas urged the attack and the Boeotian line came on. The Athenian formation broke. Thucydides says the whole army took to flight, some making for Delium and the sea, some for Oropus. Wikipedia records the same rout as a Boeotian victory.",
      consequence: "Boeotia held the field. The Athenian army that Hippocrates had brought to Delium was beaten and scattered. The city in Boeotia is the place of the fight, and the invaders did not keep it.",
    },
    university: {
      cause: "The Athenian advance into Boeotia had reached Delium, and Hippocrates was the general with that army. Opposite him the Boeotians were led by Pagondas of Thebes, son of Aeolidas and one of the boeotarchs, who decided the risk of a pitched fight was better than waiting. The quarrel is that choice: an invading levy already at the city, and a Theban commander resolved to attack it.",
      what: "Pagondas brought his men against the Athenian line. The engagement went against Athens. The whole army fled, parties of it making for the sea at Delium, for Oropus, or for the hills. Wikipedia’s battle page calls the result a Boeotian victory and names Hippocrates and Pagondas as the commanders. The flight, not a siege of a second city, is what ended the day.",
      consequence: "Delium remained a Boeotian success and an Athenian defeat. Hippocrates’ force did not keep the ground it had occupied. Pagondas is the commander of the winning side, and the city in Boeotia is the place the fight carries. Later arguments about how the wings folded stay with the pages that print them. The shared result is the rout of the Athenian army.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Delium", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D4%3Achapter%3D91", publisher: "Perseus Digital Library" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D4%3Achapter%3D93", publisher: "Perseus Digital Library" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D4%3Achapter%3D96", publisher: "Perseus Digital Library" },
  ],
};

export const pagondas: EraFigure = {
  id: "pagondas",
  name: "Pagondas",
  role: "commander",
  country: "Boeotia",
  allegiance: "Boeotia",
  note: "Wikipedia calls Pagondas of Thebes the commander of the Boeotian forces. Thucydides calls him son of Aeolidas, a Theban boeotarch, and says he thought it best to hazard a battle. The year 424 is on the Wikipedia page only.",
  bio: {
    primary: "Pagondas of Thebes commanded the Boeotians at Delium. He chose to fight, and the Athenian army fled.",
    secondary: "Pagondas, son of Aeolidas, was the Theban boeotarch who commanded the Boeotian army against Hippocrates at Delium. He thought it best to hazard a battle. The attack broke the Athenian line, and that army took to flight. He is the commander of the Boeotian victory.",
    university: "The Boeotian commander at Delium was Pagondas of Thebes, son of Aeolidas and one of the boeotarchs. Hippocrates had the Athenian army at the city. Pagondas decided to fight rather than wait, brought his men on, and saw the whole opposing army flee. Wikipedia calls him commander of the Boeotian forces and the result a Boeotian victory. His life here is that decision, the command, and the rout of the Athenians.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Delium", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D4%3Achapter%3D91", publisher: "Perseus Digital Library" },
  ],
};

export const hippocratesGeneral: EraFigure = {
  id: "hippocrates_general",
  name: "Hippocrates",
  role: "general",
  country: "Athens",
  allegiance: "Athens",
  note: "Wikipedia’s battle page names Hippocrates among the commanders at Delium. Thucydides places him at Delium and describes the Athenian flight. A dagger in the Wikipedia infobox is not repeated, because the flight chapter does not say he was killed.",
  bio: {
    primary: "Hippocrates was the Athenian general at Delium in Boeotia. Pagondas attacked him there, and the Athenian army fled.",
    secondary: "Hippocrates commanded the Athenians who had reached Delium, a city in Boeotia. The Boeotian army under Pagondas of Thebes came against him and chose battle. His line broke, and the whole army took to flight. He is the Athenian commander of that defeat.",
    university: "The Athenian general at Delium was Hippocrates. He had the army at that Boeotian city when Pagondas, the Theban boeotarch, decided to hazard a battle. The Boeotians attacked, and Thucydides says the whole Athenian army took to flight. Wikipedia names Hippocrates among the commanders and records the rout as a Boeotian victory. His place in the fight is the command of the army that was beaten at Delium.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Delium", publisher: "Wikipedia" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D4%3Achapter%3D93", publisher: "Perseus Digital Library" },
    { url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0200%3Abook%3D4%3Achapter%3D96", publisher: "Perseus Digital Library" },
  ],
};

/**
 * The Ionian revolt’s opening (-499), pinned at Miletus: Aristagoras raises
 * the standard of revolt after the failed Naxos expedition. The coordinate
 * reuses the cached Nominatim row for Ancient Miletus already used by the
 * 494 BC sea-battle line.
 */
export const ionianRevolt499: EraEvent = {
  id: 'ionian_revolt_499',
  date: '-499',
  precision: 'year',
  title: 'Aristagoras raises the Ionian revolt against Darius',
  kind: 'rising',
  fronts: ['greece_and_aegean'],
  countries: ['Miletus', 'Persia'],
  figures: ['darius_i'],
  note: 'The Wikipedia article dates the incitement to 499 BC after the failed Naxos expedition, and the 1911 Britannica article on Aristagoras prints the raising of the revolt at Miletus with the regency for Histiaeus; the year used here is the revolt itself, which both records place at the opening of the longer war.',
  mapNote: 'Miletus, Sparta and Athens mark Aristagoras’s 499 BC journey for allies; the revolt began at Miletus.',
  levels: {
    primary: {
      cause: 'Aristagoras ruled Miletus under Persia, and after a failed expedition against Naxos he feared the king’s displeasure.',
      what: 'He stirred the Ionian cities into open rebellion against Darius in 499 BC.',
      consequence: 'The revolt drew in Athens and Eretria, and set the stage for Persia’s later invasion of Greece.',
    },
    secondary: {
      cause: 'Histiaeus was held at the Persian court as a hostage-prince, and his kinsman Aristagoras governed Miletus in his absence; when the joint expedition against Naxos failed and Aristagoras feared removal by the satrap Artaphernes, he looked for a war that could save him.',
      what: 'In 499 BC Aristagoras raised the standard of revolt at Miletus, and the Ionian cities rose with him; the rebels burned Sardis, the Persian provincial capital, and Athens and Eretria sent ships to their aid.',
      consequence: 'Persia crushed the revolt within a decade, but the burning of Sardis gave Darius a grievance that carried his armies toward Greece and made the Ionian rising the opening act of the longer war.',
    },
    university: {
      cause: 'The Ionian revolt is where the Greek–Persian wars stop being a frontier quarrel and become a war of purposes: a provincial governor of Miletus, facing removal after a failed expedition against Naxos, chose rebellion, and the cities of Ionia followed a state that had given Greek thought Thales, Anaximander, and Hecataeus. The 1911 Britannica prints the regency and the quarrel with the Persian commander Megabates; the Wikipedia article prints the same sequence with Artaphernes and the fear of removal that drove Aristagoras to fire the revolt.',
      what: 'Both records agree on the core: Aristagoras, regent for Histiaeus, persuaded the Persians to join an attack on Naxos, quarrelled with Megabates who warned the islanders, and then, sensing Persian suspicion, raised the standard of revolt at Miletus in 499 BC. The rising spread, Sardis burned, and Athens and Eretria sent aid; Persia spent the next years recovering the coast city by city until the revolt failed and Aristagoras died in Thrace in 497.',
      consequence: 'The rising ended in failure, but its consequences outlasted it: the aid Athens and Eretria gave the rebels, and the burning of Sardis, became for Darius the immediate cause of the invasion of Greece, and the Ionian cities stayed under Persian rule for the rest of the fifth century. The revolt also taught the Greek world that Persia could be resisted, a lesson that shaped the war that followed.',
    },
  },
  story: {
    cause: 'A governor feared the king. He chose rebellion.',
    what: 'Aristagoras rose at Miletus in revolt. The Ionian cities followed.',
    consequence: 'Sardis burned. Persia came for revenge on Greece.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ionian_Revolt', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aristagoras',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    { url: 'https://www.historyofwar.org/articles/people_aristagoras_of_miletus.html', publisher: 'History of War' },
  ],
};

/**
 * The liberation of Thebes (-379), pinned at the Boeotian city: Pelopidas’
 * surprise revolt and the surrender of the Spartan garrison. The coordinate
 * is the accepted Nominatim town row for Thebes, Greece.
 */
export const thebes379: EraEvent = {
  id: 'thebes_379',
  date: '-379',
  precision: 'year',
  title: 'Pelopidas frees Thebes from its Spartan garrison',
  kind: 'rising',
  fronts: ['greece_and_aegean'],
  countries: ['Thebes', 'Sparta'],
  figures: [],
  note: 'The Wikipedia article on Pelopidas dates the surprise revolt and the surrender of the Spartan garrison to 379 BC, and the 1911 Britannica article on Thebes places the expulsion three years after the Spartan seizure of the citadel in 382; the year used here is 379, which both records support.',
  mapNote: 'Thebes in Boeotia is the city whose citizens expelled the Spartan garrison from the citadel in 379 BC; the point sits at the modern Greek city the records name as the ancient Thebes.',
  levels: {
    primary: {
      cause: 'Sparta had held the Theban citadel since a coup in 382, and the democratic faction waited for a chance.',
      what: 'In 379 BC Pelopidas and his friends rose in a surprise revolt and killed the pro-Spartan leaders.',
      consequence: 'The Spartan garrison surrendered, and Thebes returned to democratic rule under her own citizens.',
    },
    secondary: {
      cause: 'A Spartan force had seized the Theban citadel by a treacherous coup in 382 and ruled through pro-Spartan aristocrats; Pelopidas, who had fled to Athens, led a conspiracy to win the city back for the exiles and their democratic sympathisers.',
      what: 'In 379 BC the democratic faction rose in a surprise revolt, killed many Theban aristocrats who supported Spartan rule, and an army gathered by Pelopidas forced the Spartan garrison to surrender; a democratic constitution was set up in place of the traditional oligarchy.',
      consequence: 'The expulsion began the Theban rise: in the wars that followed, the Theban army trained and led by Epaminondas and Pelopidas proved itself the best in Greece, and Thebes held for a season the hegemony Sparta had prized.',
    },
    university: {
      cause: 'The liberation of Thebes is the moment a third-rate Boeotian city became the spearhead that would break Spartan invincibility: a small conspiratorial circle, backed by Athens, struck at the garrison Sparta had held since 382, and the success gave Thebes the confidence and the command that produced Epaminondas, the Sacred Band, and Leuctra ten years later.',
      what: 'The two records tell one story from opposite ends. The Wikipedia article follows Pelopidas: after the Spartan seizure of the citadel in 382 he fled to Athens, led the conspiracy, and in 379 his democratic faction rose in surprise revolt, killed the pro-Spartan aristocrats, and the garrison surrendered to his army. The 1911 Britannica gives the city’s view: power curtailed in 382 by a treacherous coup, the garrison expelled three years later, and a democratic constitution definitely set up.',
      consequence: 'The victory made Thebes a great power for a season: her armies under Epaminondas and Pelopidas beat Sparta at Leuctra in 371, the hegemony passed to Thebes, and the balance that had kept Greece quiet since 382 was broken for good. Sparta never recovered her hold on Boeotia, and the liberation of the citadel stood as the deed from which the Theban rise began.',
    },
  },
  story: {
    cause: 'Sparta had held the citadel since 382. Thebes waited.',
    what: 'Pelopidas rose in surprise revolt. The garrison surrendered.',
    consequence: 'Thebes won her freedom. Sparta lost her grip.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pelopidas', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Thebes_(Greece)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Arginusae (-406), pinned at Mytilene: the islands are unidentified, and
 * both records name Mytilene as the harbour where Conon’s fleet was shut up
 * before the victory freed it. The coordinate reuses the cached Nominatim
 * city row for Mytilene, Lesbos.
 */
export const arginusae406: EraEvent = {
  id: 'arginusae_406',
  date: '-406',
  precision: 'year',
  title: 'Athens wins at Arginusae and tries her generals',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta'],
  figures: ['conon'],
  note: 'The Wikipedia article dates the battle to 406 BC off the Arginusae Islands east of Lesbos and prints the losses and the trials that followed, and the 1911 Britannica article on Conon confirms the victory, the rescue of the blockaded fleet, and the trials; the islands are not identified with any modern site, so the point is marked at Mytilene, the harbour both records name.',
  mapNote: 'The Arginusae islands are unidentified; the point sits at Mytilene on Lesbos, the harbour where the defeated Athenian fleet under Conon had been shut up before the victory freed it.',
  levels: {
    primary: {
      cause: 'The Athenian fleet under Conon was shut up at Mytilene by the Spartan Callicratidas, and Athens raised a great relief fleet.',
      what: 'At Arginusae in 406 BC eight Athenian generals defeated the Spartan fleet, and Callicratidas fell in the battle.',
      consequence: 'The victory saved the blockaded fleet, but the generals were tried and executed for failing to recover the dead.',
    },
    secondary: {
      cause: 'Callicratidas had shut up the Athenian fleet under Conon at Mytilene after the Spartan victory; Athens answered by raising a large fleet at Samos, and the new command was given not to one general but to eight, all equal in authority.',
      what: 'The eight sailed to the Arginusae Islands east of Lesbos and found Callicratidas with his fleet; the Spartans lost some seventy ships and the Athenians twenty-five, and Callicratidas was killed when his ship rammed an opposing one, but a storm after the victory prevented the generals from rescuing the survivors of the disabled Athenian ships.',
      consequence: 'When the storm kept the victors from the wrecks and a great number of sailors drowned, Athens tried the generals as a group for neglect; six of the eight were executed, and the trial taught commanders that victory could not save them from the assembly.',
    },
    university: {
      cause: 'Arginusae is the battle that won the sea and lost its commanders: an untried collegial command of eight equal generals beat the Spartan fleet east of Lesbos, and the same victory produced the storm, the drowned sailors, and the mass trial of the strategoi, a scene that showed what collegial command without accountability could cost in the last year of the war.',
      what: 'The article prints the mechanics: Conon shut up at Mytilene, the fleet raised at Samos and grown to a hundred and fifty triremes, eight co-equal generals chosen in place of a single commander, the battle off the Arginusae Islands with the Spartans at a hundred and forty ships, the Spartan loss and the death of Callicratidas, and the storm that kept the victors from the wrecks. The 1911 Britannica’s Conon confirms the rescue and adds that Conon, absent from the fight, was not tried with the other generals.',
      consequence: 'The victory kept the Aegean in Athenian hands for another year and saved Conon’s fleet, but the mass trial of the generals showed the danger of collegial command without accountability; Sparta for its part pressed for peace after the battle, since traditionalists knew that a continuation would lift Lysander; the peace offer came, but the war ran another year before Aegospotami ended it.',
    },
  },
  story: {
    cause: 'Sparta blockaded the Athenian fleet. Athens raised more ships.',
    what: 'Arginusae saw a great victory. The storm came.',
    consequence: 'Six generals faced the assembly. Athens executed them.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arginusae', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Conon_(general)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const ionianRevolt499Place: EraLine = {
  id: 'ionian_revolt_499_place',
  name: 'Miletus to Sparta to Athens',
  from: '-499',
  to: '-499',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Miletus',
  summary: 'In 499 BC Aristagoras sailed from Miletus to Sparta, then turned to Athens to seek support for the revolt.',
  waypoints: [
    { name: 'Miletus', lat: 37.5318313, lng: 27.2798246 },
    { name: 'Sparta', lat: 37.0744494, lng: 22.4301778 },
    { name: 'Athens', lat: 37.9755648, lng: 23.7348324 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ionian_Revolt', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aristagoras',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    { url: 'https://www.historyofwar.org/articles/people_aristagoras_of_miletus.html', publisher: 'History of War' },
  ],
};

const thebes379Place: EraLine = {
  id: 'thebes_379_place',
  name: 'Thebes',
  from: '-379',
  to: '-379',
  domain: 'land',
  mover: 'Thebes',
  summary: 'In 379 BC Pelopidas’ democratic faction rose in surprise revolt and the Spartan garrison in Thebes surrendered.',
  waypoints: [{ name: 'Thebes', lat: 38.3200705, lng: 23.3175613 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pelopidas', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Thebes_(Greece)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const arginusae406Place: EraLine = {
  id: 'arginusae_406_place',
  name: 'Mytilene',
  from: '-406',
  to: '-406',
  domain: 'sea',
  mover: 'Athens',
  summary: 'In 406 BC an Athenian fleet of eight generals defeated Sparta off the Arginusae Islands, rescuing the fleet blockaded at Mytilene.',
  waypoints: [{ name: 'Mytilene', lat: 39.1037355, lng: 26.5547880 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arginusae', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Conon_(general)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const cyrusSardis547: EraEvent = {
  id: 'cyrus_sardis_547',
  date: '-547',
  precision: 'year',
  title: 'Cyrus defeats Croesus and takes Sardis',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Lydia', 'Persia'],
  figures: ['cyrus_ii'],
  note: 'Wikipedia’s article on the siege dates it to December 547 BC and places the field at Sardis in Lydia, which it equates with modern Sart in Manisa Province; the archived Britannica biography of Croesus gives the storming of the city as 546 and says Cyrus caught Croesus by surprise after an inconclusive battle at Pteria. The year 547 used here follows the dated Wikipedia account, and the Britannica year of 546 is recorded as the same campaign in the other chronology.',
  mapNote: 'Sardis in Lydia: the capital Croesus held and Cyrus took after a short siege. The point marks the citadel site, which Wikipedia places beside the modern village of Sart near Salihli; Britannica sets the ruined capital about 80 km east of present İzmir.',
  levels: {
    primary: {
      cause: 'Croesus of Lydia marched west against Persia after consulting the Delphic oracle, and Cyrus answered the invasion.',
      what: 'Cyrus pursued the retreating Lydian king to Sardis, besieged the capital for fourteen days, and took the city with Croesus inside it.',
      consequence: 'Lydia passed under Persian rule, and the wealthy kingdom became a province of the Achaemenid Empire.',
    },
    secondary: {
      cause: 'Croesus, who ruled Sardis from about 560 to 546 BC and grew rich from gold, asked the Delphic oracle whether he should march against the Persians and was told that a great empire would be destroyed; he read the answer as his own, and invaded the land of Cyrus.',
      what: 'Cyrus followed the defeated Lydian king back to his capital. According to the Wikipedia account of the siege, the city fell when a soldier found a section of the wall that was neither garrisoned nor sacred, and Cyrus took Sardis after a short siege, capturing Croesus with the city.',
      consequence: 'The conquest ended the Mermnad kingdom of Lydia. Britannica dates the storming to 546 BC and Wikipedia to December 547, but both make Sardis the prize: its treasure and its place on the road to the Aegean passed to Persia, and Croesus lived on in Cyrus’ retinue.',
    },
    university: {
      cause: 'The campaign that ended Lydia begins with a question asked at Delphi. Croesus, whose wealth in gold and silver made his name a proverb, had sent rich gifts to the oracle and, according to Herodotus as retold by Britannica, been told that if he marched against the Persians he would destroy a great empire. Reading the answer as a promise of victory over the emerging Achaemenid state, he moved west, made alliances, and invaded the king’s land; the war that followed was decided not at the frontier but at the capital he had left behind.',
      what: 'The decisive movements are few and the sources are close. Croesus fought an inconclusive battle at Pteria and fell back to Sardis to gather his confederacy; Cyrus followed him, and according to the Wikipedia account of the siege the Lydian capital was invested for fourteen days and taken when a soldier found an unguarded and unhallowed section of wall. Herodotus’ narrative, which both modern sources retell, has the city fall by an accident rather than an assault, and Britannica compresses the whole into a surprise storming after a short siege. Croesus was captured with the city, and the legend that Cyrus ordered him burned on a pyre that the gods extinguished belongs to the same Herodotean tradition.',
      consequence: 'The fall of Sardis ended the Mermnad dynasty and made Lydia a province of the Achaemenid Empire, with its famous wealth, its minting tradition, and its roads passing to Persia. Britannica dates the storming to 546 BC and Wikipedia to December 547, a season apart in the two chronologies, but the outcome is agreed: the richest kingdom of western Asia Minor became a satrapy, Croesus lived on at the Persian court, and the road to the Aegean now lay open.',
    },
  },
  story: {
    cause: 'Croesus of Lydia marched against Persia. The oracle seemed to favour him.',
    what: 'Cyrus chased him to Sardis. The walls fell after a short siege.',
    consequence: 'Lydia became a Persian province. Croesus lived on beside Cyrus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Sardis_(547_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Croesus',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const solonLaws594: EraEvent = {
  id: 'solon_laws_594',
  date: '-594',
  precision: 'year',
  title: 'Solon gives Athens a new body of laws',
  kind: 'diplomacy',
  fronts: ['greece_and_aegean'],
  countries: ['Athens'],
  figures: [],
  note: 'Wikipedia fixes the archonship at 594 BC on the authority of Diogenes Laertius; the 1911 Britannica says the date of Solon’s archonship has been usually fixed at 594 B.C. and confirms it from the Aristotelian Constitution of Athens, while noting that historians have also suggested 592, 591 and even 590. The year 594 used here is the date both records fix.',
  mapNote: 'Athens: the city where Solon was chosen archon in 594 BC and exercised unprecedented powers to settle the crisis between the classes. The point marks the city itself.',
  levels: {
    primary: {
      cause: 'Athens was torn between rich landowners and poor farmers losing their land and freedom over debts.',
      what: 'The citizens chose Solon as archon with powers to settle the crisis, and he rewrote the laws and cancelled the debts.',
      consequence: 'Debt bondage ended, offices opened to wealth rather than birth, and Athens kept Solon’s laws for generations.',
    },
    secondary: {
      cause: 'In Attica, land and liberty were slipping away from small farmers: debts could take a man’s body, and Draco’s harsh code had done nothing to calm the poorer classes. Both sources agree the distress reached its height before Solon was called in unanimously to remedy it.',
      what: 'Solon was chosen archon in 594 BC, by Wikipedia following Diogenes Laertius and by the 1911 Britannica as the usual fixed date. He shook off the burdens, cancelling debts and freeing the enslaved, reorganised the classes so that office followed wealth rather than birth, and rewrote most of Draco’s laws.',
      consequence: 'The settlement held: Athens kept Solon’s laws, the classes he created shaped its politics, and he left for ten years rather than rule. Later tradition ranked him among the Seven Sages, and his laws remained the foundation of the Athenian constitution.',
    },
    university: {
      cause: 'The crisis Solon was called in to settle was structural. In Attica land belonged to families and could not be sold, but loans taken against it could, and a defaulting farmer could lose his liberty under a law Draco had written in harsh terms. By the later tradition the distress of the poorer classes reached its height, the rich would not reform, and both sides looked to a neutral figure to carry a settlement through. Solon, a poet and merchant of an old but not wealthy family, was that figure: summoned unanimously by the classes, he was made archon with powers to bind the city.',
      what: 'What Solon did is known through later sources that agree in outline. The seisachtheia, the shaking off of burdens, cancelled the debts that had enslaved Athenians and recovered those sold abroad; he reorganised citizen life into four classes founded on wealth rather than birth, so that the highest offices fell to the richest while the lower classes gained a share they had not held. He rewrote most of Draco’s laws and gave the new laws the stability of oaths sworn to observe them. The 1911 Britannica prints the unlimited powers and the class scheme; Wikipedia prints the same acts with the date of the archonship fixed at 594 BC.',
      consequence: 'The settlement held because it was moderate: Solon refused to redistribute land, the richer party was content, and the poorer party kept its freedom. He left Athens for ten years rather than rule, and on his return the constitution he had written stood. Later Athens ranked him among the Seven Sages, treated his laws as the foundation of its constitution, and kept the memory of the archonship of 594 BC as the moment the city chose law over violence — a date the 1911 Britannica calls the usual fixed one and modern historians still debate by a year or two.',
    },
  },
  story: {
    cause: 'Farmers in Attica were losing their fields and freedom over unpaid loans.',
    what: 'Solon took supreme power as archon. He wiped the debts and wrote new rules.',
    consequence: 'Bondage ended. The city lived under his code for years.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Solon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solon',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const aristidesOstracism482: EraEvent = {
  id: 'aristides_ostracism_482',
  date: '-482',
  precision: 'year',
  title: 'The ostracism of Aristides',
  kind: 'diplomacy',
  fronts: ['greece_and_aegean'],
  countries: ['Athens'],
  figures: [],
  note: 'Wikipedia’s Themistocles dates the ostracism to 482 BC and calls it the direct contest between the two leaders; the 1911 Britannica prints the same rivalry as terminated in 483–82 by the ostracism of Aristides; the Wikipedia article on Aristides gives a date variously printed between 485 and 482 BC. The year 482 used here is the one the Themistocles article fixes and the outer bound of the others.',
  mapNote: 'Athens: the city where the citizens wrote the name of Aristides on a shard of pottery and sent him into ten years of exile, the contest between him and Themistocles ending the way the sources print it.',
  levels: {
    primary: {
      cause: 'Athens was split between Aristides the Just and Themistocles, and the rivalry threatened the city.',
      what: 'The citizens used the new institution of ostracism and voted Aristides into ten years of exile.',
      consequence: 'Aristides left, Themistocles’ navy policy advanced, and ostracism became a regular tool of Athenian politics.',
    },
    secondary: {
      cause: 'As the Persian danger loomed again, Athens divided between Aristides, named the Just for his fairness, and Themistocles, the advocate of a great fleet. The 1911 Britannica says the rivalry turned on naval expansion; Wikipedia’s Themistocles says tension built over the winter into a direct contest.',
      what: 'In 482 BC, by the Themistocles article, the citizens wrote names on shards of pottery and voted. Aristides was sent into exile for ten years; the story an illiterate voter asked him to write the name he could not read is told of this very vote.',
      consequence: 'The ostracism removed Aristides but left his policy intact: Themistocles’ fleet was built and saved Greece at Salamis. Aristides lived to see Themistocles ostracised in turn, and the institution became a regular part of Athenian constitutional life.',
    },
    university: {
      cause: 'Ostracism was new. The institution, by which a citizen could be exiled for ten years by a vote of shards, had been given to Athens in the wake of the tyranny’s fall, and its first great use fell on the man his opponents considered too dangerous to keep. Aristides, the Just, and Themistocles led the old camps of the city: the one of landed quiet, the other of the fleet. The 1911 Britannica says the rivalry turned on naval expansion; Wikipedia’s Themistocles says the tension built over the winter until the vote became a direct contest between them.',
      what: 'The vote of 482 BC, as the Themistocles article dates it, is the first ostracism remembered by name. The citizen wrote the name he wished gone on a shard of pottery, and Aristides received the majority. The story attached to the vote is told by the Wikipedia article on Aristides: an illiterate voter, not knowing the man, asked him to write the name Aristides on his own shard, and Aristides, asked whether he was tired of being called the Just, answered that he was. He was sent into exile for ten years.',
      consequence: 'The consequence outlived the man. With Aristides gone, the fleet policy advanced unmolested: the ships won on the Laurion silver were completed, and that fleet saved Greece at Salamis. Aristides lived to see his rival ostracised in 472 or 471 BC and met his return with generosity. The institution itself outlasted both men: ostracism became a regular tool of Athenian politics, and the vote of 482 BC remained the first remembered by name.',
    },
  },
  story: {
    cause: 'Athens divided. Aristides and Themistocles led the rival camps.',
    what: 'Citizens wrote names on pottery shards. Aristides was voted into exile.',
    consequence: 'He left for ten years. The fleet policy survived him.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Themistocles', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Themistocles',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    { url: 'https://en.wikipedia.org/wiki/Aristides', publisher: 'Wikipedia' },
  ],
};

const cyrusSardis547Place: EraLine = {
  id: 'cyrus_sardis_547_place',
  name: 'Sardis',
  from: '-547',
  to: '-547',
  domain: 'land',
  routeKind: 'site',
  mover: 'Persia',
  summary: 'In 547 BC Cyrus pursued Croesus to Sardis, invested the Lydian capital for fourteen days, and took it with the king inside.',
  waypoints: [{ name: 'Sardis', lat: 38.4976846, lng: 28.0432623 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Sardis_(547_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Croesus',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const solonLaws594Place: EraLine = {
  id: 'solon_laws_594_place',
  name: 'Athens',
  from: '-594',
  to: '-594',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In 594 BC the Athenians chose Solon archon with powers to settle the crisis, and he cancelled debts and rewrote the laws.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Solon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solon',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const aristidesOstracism482Place: EraLine = {
  id: 'aristides_ostracism_482_place',
  name: 'Athens',
  from: '-482',
  to: '-482',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In 482 BC the citizens voted Aristides into ten years of exile by ostracism, the contest between him and Themistocles.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Themistocles', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Themistocles',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    { url: 'https://en.wikipedia.org/wiki/Aristides', publisher: 'Wikipedia' },
  ],
};

export const themistoclesOstracism471: EraEvent = {
  id: 'themistocles_ostracism_471',
  date: '-471',
  precision: 'year',
  title: 'Themistocles is ostracised and leaves Athens',
  kind: 'diplomacy',
  fronts: ['greece_and_aegean'],
  countries: ['Athens'],
  figures: ['themistocles'],
  note: 'Wikipedia prints that Themistocles was ostracised in either 472 or 471 BC and went into exile in Argos; the 1911 Britannica prints that some time between 476 and 471 he was ostracized and retired to Argos. The year 471 used here is the year the Wikipedia article prints and the outer bound of the Britannica range.',
  mapNote: 'Athens: the city where the citizens wrote his name on a shard of pottery and sent him into exile, the second great ostracism of the rivalry with Aristides after the vote of 482 BC that removed Aristides.',
  levels: {
    primary: {
      cause: 'Themistocles had won Salamis and the walls, but his enemies accused him of bribes and boasting, and the people began to lose confidence in him.',
      what: 'The citizens voted his ostracism, in either 472 or 471 BC as Wikipedia prints it, and he went into exile in Argos.',
      consequence: 'The architect of the navy that saved Greece left Athens, and his name became a byword for exile until the city needed him again.',
    },
    secondary: {
      cause: 'The 1911 Britannica prints that accusations of boastfulness and of readiness to take bribes, recorded by Diodorus and Plutarch, eroded his standing, and that some time between 476 and 471 he was ostracized.',
      what: 'Wikipedia prints the vote in either 472 or 471 BC and the exile in Argos; the Britannica adds that the Spartans further accused him of treasonable intrigue after his retirement from Athens.',
      consequence: 'The ostracism removed the champion of the fleet just as Persia remained a threat; the Britannica records his death at Magnesia at sixty-five with a splendid memorial raised by the Magnesians.',
    },
    university: {
      cause: 'The Britannica prints the charge in full: Diodorus and Plutarch refer to an accusation levelled against Themistocles, partly owing to his boastfulness, it is said because he built near his own house a sanctuary to Artemis Aristoboulē of good counsel, and partly to his alleged readiness to take bribes; the notice concludes that some time between 476 and 471 he was ostracized.',
      what: 'Wikipedia prints the same fall twice: in either 472 or 471 BC he was ostracised, and eventually, in either 472 or 471 BC, he was ostracised. The two records agree on the early 470s and on Argos as the first place of exile; the Britannica follows the story south, where the Spartans accused him of treasonable intrigue, and then east, where the Persian king received him and he settled at Magnesia on the Maeander, the Magnesians worshipping him as a hero.',
      consequence: 'The vote ended the career of the commander of Salamis, yet the institution itself, which the same rivalry had used against Aristides in 482, outlived him; Athens later recalled the ostracised against the Persian threat, and the Britannica prints his death at Magnesia at the age of sixty-five with a splendid memorial raised by the people of the town, though it is said that his bones were secretly transferred to Attica.',
    },
  },
  story: {
    cause: 'Themistocles saved Greece at Salamis. His enemies accused him of bribes.',
    what: 'In 471 BC the citizens voted him into exile. He left for Argos.',
    consequence: 'The saviour of Greece became an outcast. Athens later missed him.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Themistocles', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Themistocles',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const philipIIThrone359: EraEvent = {
  id: 'philip_ii_throne_359',
  date: '-359',
  precision: 'year',
  title: 'Philip II seizes the throne of Macedon',
  kind: 'succession',
  fronts: ['greece_and_aegean'],
  countries: ['Macedon'],
  figures: ['philip_ii_macedon'],
  note: 'The 1911 Britannica prints that Philip II, son of Amyntas II and the Lyncestian Eurydice, reigned 359–336, that pretenders sprang up after Perdiccas fell in 360–359, and that Philip seized the throne and drove back his rivals; Wikipedia prints that in 359 BC Perdiccas III died against the Illyrians and Philip succeeded in taking the kingdom for himself. The year 359 is the year both records give.',
  mapNote: 'Aigai: the point marks the site of the ancient Macedonian capital that Wikipedia names, at the modern village of Vergina; neither record prints the city of the proclamation, so the point sits at the capital the sources name.',
  levels: {
    primary: {
      cause: 'The king fell fighting northerners, his heir was a child, and strong men armed for the crown.',
      what: 'Philip, guardian of the child king, took the crown in 359 BC and beat back every claimant.',
      consequence: 'A guardianship became a kingship, and the realm gained a soldier ruler who would remake its armies.',
    },
    secondary: {
      cause: 'Wikipedia prints that in 359 BC, perhaps in May, Perdiccas III died in battle against the Illyrians, and that before leaving he had appointed Philip regent for his infant son Amyntas IV.',
      what: 'Philip succeeded in taking the kingdom for himself; the 1911 Britannica prints that various pretenders sprang up, the kingdom fell into confusion, and Philip seized the throne and drove back his rivals.',
      consequence: 'The Britannica prints his reign as 359–336, and the throne he seized in the confusion became the base from which Macedon later intervened in the long wars of the Greek cities.',
    },
    university: {
      cause: 'The Britannica opens the notice with the regnal facts: Philip II, 382–336 B.C., king of Macedonia, the son of Amyntas II and the Lyncestian Eurydice, reigned 359–336; it prints that after Perdiccas fell before an onset of the hill tribes, leaving only an infant son, various pretenders sprang up and the kingdom fell into confusion.',
      what: 'Into that confusion Philip walked: Wikipedia prints that he had been appointed regent for the infant Amyntas IV and succeeded in taking the kingdom for himself, while the Britannica prints that he seized the throne and drove back his rivals and began the great task of his life. The Illyrian and Paeonian wars that followed secured the frontier while he rebuilt the phalanx, and the Britannica remembers the years he spent at Thebes, where the boy observed and learnt much of the warfare of the Greek cities.',
      consequence: 'The seizure ended the regency and made Macedon a kingdom with a king of its own; the Britannica’s regnal dates run from 359 to 336, closing with the assassination at Aigai that Wikipedia prints for October 336 BC, and the throne Philip took in the confusion passed to his son Alexander, who would carry the Macedonian army across the Hellespont into the Persian empire.',
    },
  },
  story: {
    cause: 'The king died against the Illyrians. His son was an infant.',
    what: 'The regent Philip took the throne in 359 BC. He drove back his rivals.',
    consequence: 'A regency became a kingdom. Macedon gained a soldier king.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Philip_II_of_Macedon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Philip_II.,_king_of_Macedonia',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const themistoclesOstracism471Place: EraLine = {
  id: 'themistocles_ostracism_471_place',
  name: 'Athens',
  from: '-471',
  to: '-471',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In 471 BC the citizens ostracised Themistocles, the commander of Salamis, and he went into exile in Argos.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Themistocles', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Themistocles',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const philipIIThrone359Place: EraLine = {
  id: 'philip_ii_throne_359_place',
  name: 'Aigai',
  from: '-359',
  to: '-359',
  domain: 'land',
  routeKind: 'site',
  mover: 'Macedon',
  summary: 'In 359 BC Philip II seized the throne of Macedon after the death of Perdiccas III and drove back his rivals.',
  waypoints: [{ name: 'Aigai', lat: 40.4871136, lng: 22.3172749 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Philip_II_of_Macedon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Philip_II.,_king_of_Macedonia',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const peaceNicias421: EraEvent = {
  id: 'peace_nicias_421',
  date: '-421-03',
  precision: 'month',
  title: 'Athens and Sparta sign the Peace of Nicias',
  kind: 'treaty',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta'],
  figures: [],
  note: 'Wikipedia prints that the Peace of Nicias was a peace treaty signed between Athens and Sparta in March 421 BC that ended the first half of the Peloponnesian War, with Nicias and King Pleistoanax as the signatories; the 1911 Britannica prints that in 421 Sparta and Athens concluded a defensive alliance, and that peace was signed in March 421 on the basis of each side surrendering what it had acquired. The month and the year are the ones both records give.',
  mapNote: 'Athens: the city where the treaty with Sparta was signed and sworn in March 421 BC, Nicias for Athens and King Pleistoanax for Sparta; the point marks the Athenian side, the same ground the earlier Athenian cards pin.',
  levels: {
    primary: {
      cause: 'The war had ground on through the years, and both Athens and Sparta were weary of it, the peace parties rising in both cities.',
      what: 'In March 421 BC Athens and Sparta signed the Peace of Nicias, Nicias for Athens and King Pleistoanax for Sparta, and the first half of the war ended.',
      consequence: 'The two cities kept the treaty through the years that followed, until the truce broke and the war began again.',
    },
    secondary: {
      cause: 'Wikipedia prints that both poleis were probably weary by 421 and willing to let the war end in a deadlock; the 1911 Britannica prints that a more permanent agreement followed, the peace parties at Athens and Sparta being in the ascendant.',
      what: 'The treaty was signed in March 421, the Britannica prints, on the basis of each side surrendering what it had acquired by the war, not including cities acquired by capitulation; Wikipedia prints the same March 421 BC date and names Nicias and King Pleistoanax as the signatories.',
      consequence: 'The Britannica counts the years that followed as official peace, from 421 to 413, with only scattered fighting; Wikipedia prints that the militant factions in both cities gained power shortly after the truce was signed.',
    },
    university: {
      cause: 'The 1911 Britannica prints the long road to the treaty: Nicias fortified Minoa at the mouth of the harbour of Megara, led a predatory expedition along the north-west coast in 426 without achieving any positive victory, and failed in a plot with the democratic party in Megara to seize that town; the doubling of the tribute in 425 pressed hardly on the allies, and the brilliant campaigns of Brasidas shook the Athenian position in the north.',
      what: 'The Britannica prints the treaty in its own section head, From 421 to 413: peace was signed in March 421 on the basis of each side’s surrendering what had been acquired by the war, not including those cities which had been acquired by capitulation, and, the notice adds, it was to last for fifty years, its weak points numerous. Wikipedia prints the same March 421 BC date, names Nicias and King Pleistoanax as the signatories, and prints the long list of Athenian representatives who signed, Lampon and Nicias and Demosthenes among them.',
      consequence: 'The Britannica counts the span that followed: in 419 and 417 there is practically no fighting, the Mantinean War of 418 a disconnected episode, in 420 only obscure battles in Thrace, in 416 only the expedition to Melos, and from 421 to 413 official peace; Wikipedia prints that the militant factions in both cities gained power shortly after the truce was signed, and that the six cities named neutral in the treaty were a temporary compromise against Athenian revenge.',
    },
  },
  story: {
    cause: 'The war had dragged on. Athens and Sparta were both weary of it.',
    what: 'In March 421 BC the two cities signed a peace. Nicias led the Athenian side.',
    consequence: 'The peace held for eight years. Then the war began again.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Peace_of_Nicias', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Peloponnesian_War',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const peaceNicias421Place: EraLine = {
  id: 'peace_nicias_421_place',
  name: 'Athens',
  from: '-421-03',
  to: '-421-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In March 421 BC Athens and Sparta signed the Peace of Nicias, the treaty that ended the first half of the Peloponnesian War.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Peace_of_Nicias', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Peloponnesian_War',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const peloponnesianWar431: EraEvent = {
  id: 'peloponnesian_war_431',
  date: '-431',
  precision: 'year',
  title: 'The Peloponnesian War begins',
  kind: 'invasion',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Athens'],
  figures: [],
  note: 'The 1911 Britannica article and the livius concept page agree on 431 BC and on Archidamus leading the invasion of Attica. The former adds a herald and the siege of Oenoe; the latter names Archidamus II and dates a second invasion to 430. The card keeps the year and fixes no day.',
  mapNote: 'Athens is the city whose farmland the Spartan king Archidamus invaded when the long war between Sparta and Athens opened in 431 BCE.',
  levels: {
    primary: {
      cause: 'In 431 BC Sparta led her Peloponnesian allies to war against Athens, and the fighting opened in the Athenian countryside.',
      what: 'King Archidamus marched a Spartan army into Attica and began to waste the farms, while the Athenians kept to their city and their walls.',
      consequence: 'The struggle grew into a war that lasted until 404 BC, when Athens surrendered and lost her empire.',
    },
    secondary: {
      cause: 'After the Persian wars the two great Greek powers had divided the Greek world between them, and their rivals grew jealous. Sparta and her allies demanded that Athens undo her empire, Athens refused, and the quarrel passed into war in 431 BC.',
      what: 'Archidamus assembled the Spartan host, sent a herald ahead to announce his coming, and marched into Attica, besieging the frontier town of Oenoe. Pericles counselled the Athenians to abandon the country, drive the people behind the long walls, and trust their fleet for supplies.',
      consequence: 'The invader wasted much of the Attic farmland in the years that followed, while Athenian squadrons raided Peloponnesian shores. The war settled into a long contest of walls, harbours and sea power that would exhaust both sides.',
    },
    university: {
      cause: 'The outbreak belongs to the long rivalry between the land power of the Peloponnese and the sea power of Athens. Thucydides traced the immediate quarrels to Corinth and the revolt of Potidaea, but the deeper cause was the growth of the Athenian empire and the fear it bred among the Peloponnesian states. When Sparta voted for war, her allies followed, and in 431 BC the Spartan king Archidamus II carried the army into Attica.',
      what: 'The campaign of 431 set the pattern the war would keep. Archidamus ravaged the Attic farmland with method, but Pericles held his citizens inside the Long Walls and let the country be wasted rather than risk the hoplite army in a pitched battle. Athenian squadrons answered with raids along the Peloponnesian coast, and the two sides measured strength not in set pieces but in harvests, walls and command of the sea. Plague would soon thicken the cost.',
      consequence: 'The opening invasion fixed the shape of the years that followed. Attica was wasted season after season, the countryside emptied into the city, and the burden fell on sea trade and the imperial treasury. When peace came in 404 BC it came with the long walls destroyed, the fleet reduced, and an oligarchy planted by Sparta, a settlement the first spring of the war had already made possible.',
    },
  },
  sources: [
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Peloponnesian_War',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    { url: 'https://www.livius.org/articles/concept/peloponnesian-war/', publisher: 'Livius.org' },
  ],
  story: {
    cause: 'Sparta and Athens fell to war in 431 BC.',
    what: 'The Spartan king led his army into Athenian farmland.',
    consequence: 'The two powers would fight a long and costly war.',
  },
};

export const corinthianWar395: EraEvent = {
  id: 'corinthian_war_395',
  date: '-395',
  precision: 'year',
  title: 'The Corinthian War breaks out',
  kind: 'diplomacy',
  fronts: ['greece_and_aegean'],
  countries: ['Sparta', 'Athens', 'Corinth', 'Thebes', 'Argos'],
  figures: ['agesilaus_ii'],
  note: 'Wikipedia dates the war 395–387 BC and the Britannica article 395 to 386 BCE; both agree on 395 BC as the opening year, on the coalition of Thebes, Athens, Corinth and Argos, and on the Persian backing. The card keeps the opening year and does not fix the closing one.',
  mapNote: 'Corinth is the Isthmian city where the anti-Spartan league met in 395 BCE, and the war took its name from it.',
  levels: {
    primary: {
      cause: 'Spartan mastery after the great war weighed heavily on Greece, and Corinth, Thebes, Argos and Athens resolved to throw it off. Their league opened war in 395 BC.',
      what: 'The four powers made an alliance and set their war council at Corinth, which gave the war its name, and they struck while Agesilaus was away campaigning in Asia.',
      consequence: 'The fighting ran on for years. Sparta was strained but not beaten, and the league finally made peace in 387 BC under pressure from Persia.',
    },
    secondary: {
      cause: 'The cities that had helped Sparta win the great war found the victory harsh. Corinth and Thebes had not been rewarded as they expected, and Athens resented the Spartan settlement. With the Spartan king Agesilaus campaigning in Asia against Persia, the disaffected powers saw their moment, and in 395 BC they combined.',
      what: 'Thebes, Athens, Corinth and Argos forged their alliance with the goal of ending Spartan hegemony over Greece, and the Achaemenid Empire counted itself among their backers, supplying treasure for the fight. The allies held their war council at Corinth on the Isthmus, and the conflict took its name from that city.',
      consequence: 'Sparta held her ground on land, winning at Nemea and Coronea, but her fleet was destroyed off Cnidus by the Persian squadron fighting for the allies. Sparta gave up her dream of sea power, and the war dragged on until Persian gold changed sides.',
    },
    university: {
      cause: 'The war belongs to the collapse of Spartan hegemony after the Peloponnesian War. Sparta’s former allies had not been rewarded as they expected, and Athens, though defeated, remained a great sea power. The dissatisfaction ran deepest at Corinth and Thebes, and it was the absence of the Spartan king that opened the moment: Agesilaus II was campaigning in Asia Minor against the Great King when the anti-Spartan league was formed.',
      what: 'The coalition comprised Thebes, Athens, Corinth and Argos, and it counted the Achaemenid Empire among its backers, a Persia willing to pay for war against the power that had once threatened Greece. The war council sat at Corinth, and the conflict takes its name from that city. Sparta answered with commanders of the old war, among them Lysander and Antalcidas, while the allies found leadership in the sailor Conon, the Persian satrap Pharnabazus and the soldier Iphicrates.',
      consequence: 'The war ended under Persian pressure, as it had begun. Sparta won on land at Nemea and Coronea, but her fleet was ruined off Cnidus and Athens rebuilt her sea power. When Persia withdrew its subsidies and turned to Sparta, the allies had no choice but peace. The King’s Peace of 387 BC, dictated by Artaxerxes II, closed the war and returned the Greek cities of Asia to Persian rule.',
    },
  },
  sources: [
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Corinthian-War',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Corinthian_War', publisher: 'Wikipedia' },
  ],
  story: {
    cause: 'The Greek cities grew weary of Spartan control.',
    what: 'They joined an alliance at the city of Corinth.',
    consequence: 'So began a long war against the Spartan power.',
  },
};

export const thirtyTyrants404: EraEvent = {
  id: 'thirty_tyrants_404',
  date: '-404',
  precision: 'year',
  title: 'The Thirty Tyrants rule Athens',
  kind: 'rising',
  fronts: ['greece_and_aegean'],
  countries: ['Athens', 'Sparta'],
  figures: ['thrasybulus'],
  note: 'Wikipedia gives the rule as 404 to 403 BC and calls it eight months long; Xenophon describes the choice of the thirty men to frame the laws without a year of his own. The card keeps 404 BC as the opening year, and the end in 403 BC follows the encyclopedia account.',
  mapNote: 'Athens is the city where a board of thirty men, backed by Sparta, ruled for eight months after the great war ended.',
  levels: {
    primary: {
      cause: 'Athens surrendered to Sparta in 404 BC, and the terms demanded a government shaped to Sparta’s liking. A board of thirty men was set over the city.',
      what: 'The Thirty governed with Spartan support and a garrison at the Piraeus. Many citizens were killed or driven out, and the rule grew cruel and afraid.',
      consequence: 'The regime lasted barely a year. Exiles led by Thrasybulus rose against it, Critias fell in the fighting, and the democracy was restored in 403 BC.',
    },
    secondary: {
      cause: 'When Athens surrendered in 404 BC the peace terms broke her defences, recalled her exiles and left her government to be shaped by Sparta. The new order was an oligarchy, and its leaders were the men Sparta trusted after the long war.',
      what: 'The Thirty drew their authority from Lysander and from the Spartan garrison that held the harbour of Piraeus. They governed by decree and by fear, with a board of Eleven prison magistrates and ten rulers set over the harbour. Opposition was tried and punished, wealthy citizens were killed for their property, and many democrats fled into exile.',
      consequence: 'The rule lasted about eight months. In 403 BC exiles under Thrasybulus rose against the government, the fighting killed Critias its ringleader, and the Thirty fell. An amnesty followed, though the Thirty, the Eleven and the ten of Piraeus were named as exceptions.',
    },
    university: {
      cause: 'The regime of the Thirty belongs to the settlement that ended the Peloponnesian War. Sparta had won, and she used her victory to remake the Athenian constitution in the form she trusted least: a narrow oligarchy answerable to herself. Xenophon records that the thirty men were chosen to frame the laws, and the encyclopedia account describes the surrender terms that made such a government possible, including the destruction of the long walls and the reduction of the fleet.',
      what: 'With Lysander’s backing and a Spartan garrison at Piraeus the Thirty governed by decree and by fear. Their instruments included the Eleven, the prison magistrates, and ten rulers placed over the harbour. The killing of citizens and the confiscation of property marked the rule, and the name by which history calls them, the Thirty Tyrants, reflects the judgment passed on them. Theramenes, one of their own number, was accused of conspiracy by Critias and forced to drink hemlock before the end.',
      consequence: 'The end came quickly once the exiles gathered. Thrasybulus and his men took up position against the government, and the fighting at the city’s edge killed Critias, the ringleader. The Thirty fell, and a democracy was set up again in 403 BC under a compromise that granted amnesty to all but the worst offenders. The episode left Athens with a lasting distrust of imposed oligarchies, and a memory Sparta could not wholly control.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Thirty_Tyrants', publisher: 'Wikipedia' },
    {
      url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0206%3Abook%3D2%3Achapter%3D3',
      publisher: 'Perseus Digital Library',
    },
  ],
  story: {
    cause: 'Athens lost the war, and Sparta chose her rulers.',
    what: 'Thirty men governed the city with cruel power.',
    consequence: 'After a year the democracy returned to Athens.',
  },
};

const peloponnesianWar431Place: EraLine = {
  id: 'peloponnesian_war_431_place',
  name: 'Athens',
  from: '-431',
  to: '-431',
  domain: 'land',
  routeKind: 'site',
  mover: 'Sparta',
  summary: 'In 431 BC the Spartan king Archidamus led his army into Attica, opening the invasion that began the great war.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: peloponnesianWar431.sources,
};

const corinthianWar395Place: EraLine = {
  id: 'corinthian_war_395_place',
  name: 'Corinth',
  from: '-395',
  to: '-395',
  domain: 'land',
  routeKind: 'site',
  mover: 'Corinth',
  summary: 'In 395 BC Thebes, Athens, Corinth and Argos formed their anti-Spartan alliance at Corinth, and the war took the city’s name.',
  waypoints: [{ name: 'Corinth', lat: 37.9385413, lng: 22.9273768 }],
  sources: corinthianWar395.sources,
};

const thirtyTyrants404Place: EraLine = {
  id: 'thirty_tyrants_404_place',
  name: 'Athens',
  from: '-404',
  to: '-404',
  domain: 'land',
  routeKind: 'site',
  mover: 'Sparta',
  summary: 'In 404 BC Sparta set an oligarchy of thirty citizens over Athens, a rule that lasted barely eight months.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: thirtyTyrants404.sources,
};

export const naxosSiege499: EraEvent = {
  id: 'naxos_siege_499',
  date: '-499',
  precision: 'year',
  title: 'The failed siege of Naxos',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Miletus', 'Persia', 'Naxos'],
  figures: ['darius_i'],
  note: 'Wikipedia titles the siege 499 BC and calls it the opening act of the Greco-Persian Wars; the 1911 Britannica article on Aristagoras dates the attempt to 500 BC and adds Megabates, the Persian commander who warned the inhabitants. The card keeps 499 BC, the year the rising that followed is dated here.',
  mapNote: 'Chios and Naxos mark the fleet’s route in 499 BC; the expedition failed to take the island after Aristagoras’s quarrel with Megabates.',
  levels: {
    primary: {
      cause: 'Aristagoras, the tyrant of Miletus, sought to conquer the island of Naxos for Darius. In 499 BC he led the expedition against it.',
      what: 'The attack failed. The inhabitants, warned beforehand, held out, and Aristagoras had to raise the siege.',
      consequence: 'The failure left Aristagoras under Persian suspicion, and he raised the standard of revolt in Ionia.',
    },
    secondary: {
      cause: 'Exiled Naxian aristocrats asked Aristagoras to help them return to their island, and he saw a chance to strengthen his own position at Miletus. With the leave of Darius and the satrap Artaphernes, he prepared an expedition against Naxos.',
      what: 'The expedition sailed under Persian support, but the Persian commander Megabates quarrelled with Aristagoras and warned the inhabitants, so the Naxians were ready. The attack failed, and the Milesian force went away without having taken the town.',
      consequence: 'Aristagoras returned under Persian suspicion, and, egged on by Histiaeus, he raised the standard of revolt in Ionia. The failed siege thus stood at the opening of the longer war that followed.',
    },
    university: {
      cause: 'The siege belongs to the opening moves of the Greco-Persian Wars. Aristagoras, who acted as regent at Miletus while Histiaeus was at the Persian court, had both Persian leave and a local pretext: the exiled Naxian families who wanted to be restored. The expedition therefore carried the name of Darius himself, and the failure that followed helped turn a provincial tyrant into the author of the Ionian revolt.',
      what: 'The attempt carried the name of Darius and the forces of Miletus, but the Persian commander warned the island beforehand and the element of surprise was lost. The siege is remembered as the first act of the long wars that followed: a failed conquest that helped unseat a tyrant and ignite the rising in Ionia.',
      consequence: 'The sequel is the point. Aristagoras, suspected by Persia and encouraged by Histiaeus, raised the standard of revolt, and the Ionian cities rose behind him. The siege that failed thus became the opening of the longer struggle between the Greek cities and the Persian Empire, a struggle that would run for some fifty years and exhaust both powers.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Naxos_(499_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aristagoras',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    { url: 'https://www.historyofwar.org/articles/siege_naxos_499.html', publisher: 'History of War' },
  ],
  story: {
    cause: 'A Milesian tyrant wanted to conquer an island.',
    what: 'He attacked Naxos with Persian help, but failed.',
    consequence: 'His failure pushed the Ionian cities to revolt.',
  },
};

const naxosSiege499Place: EraLine = {
  id: 'naxos_siege_499_place',
  name: 'Chios to Naxos',
  from: '-499',
  to: '-499',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Miletus',
  summary: 'In 499 BC the fleet moved to Chios and then arrived at Naxos, where the siege failed.',
  waypoints: [
    { name: 'Chios', lat: 38.3722387, lng: 26.132979 },
    { name: 'Naxos', lat: 37.1020709, lng: 25.3762458 },
  ],
  sources: naxosSiege499.sources,
};

export const delianLeague478: EraEvent = {
  id: 'delian_league_478',
  date: '-478',
  precision: 'year',
  title: 'The Delian League is formed',
  kind: 'diplomacy',
  fronts: ['greece_and_aegean'],
  countries: ['Athens'],
  figures: [],
  note: 'Wikipedia founds the league in 478 BC under Athenian hegemony and names Delos as its meeting place; the 1911 Britannica article speaks of Athens at the head of the Delian League. The card keeps 478 BC and draws the point at Athens, the leading power.',
  mapNote: 'Athens is the city that led the Delian League, the confederacy of Greek states formed in 478 BCE to carry the war against Persia onward.',
  levels: {
    primary: {
      cause: 'The victory over Persia was not the end of the fighting. In 478 BC Athens led the forming of a new confederacy to carry the war to the enemy.',
      what: 'City-states joined the Delian League by giving ships or money. Athenian commanders led the combined fleet, and the congresses met on Delos.',
      consequence: 'The league outlived the war it was born for. Athenian power rose on it, and the free confederacy ended as an empire.',
    },
    secondary: {
      cause: 'The Persians still held Asia Minor and their fleets still ruled the Aegean, and the allies knew the war could end only abroad. Athens, whose ships had done the heaviest work, was chosen to lead, and in 478 BC the confederacy was formed with its meetings on Delos.',
      what: 'Members gave ships or money according to their means, and the combined forces sailed under Athenian command. The sanctuary of Apollo on Delos received the congresses, and the body’s modern name comes from that island, though its members knew it as the Athenians and their allies.',
      consequence: 'Athenian generals carried the war to Persian coasts and islands, and the contributions paid for walls, fleets and buildings at home. What began as a war fund became an empire, and the allies who had voted to stay found their league ruled from Athens.',
    },
    university: {
      cause: 'The league belongs to the settlement after Plataea, when the common danger had not passed. The Achaemenid Empire still held Asia Minor, its fleets still crossed the Aegean, and the Greek world had learned that the war could be finished only at sea and on the Persian coasts. Victory needed a standing confederacy with money and ships, and Athens, the leading naval power of the age, took the hegemony that the league gave her.',
      what: 'On the encyclopedia’s reckoning the confederacy numbered between 150 and 330 members, bound by a dual offensive and defensive alliance of autonomous states. Its official meeting place was Delos, within the sanctuary of Apollo, and the body’s modern name derives from that island while its members called it simply the Athenians and their allies. Ships and money were the price of membership, Athenian strategoi led the combined forces, and the rival Peloponnesian League watched the new power grow.',
      consequence: 'What began as a fund for the war became the instrument of an Athenian empire. The tribute paid for the walls and the fleets of Athens, and the confederacy whose congresses met on Delos ended under Athenian control. The great war that followed pitted the league’s hegemony against the Peloponnesian League, and the confederacy of the islands and coasts was the first prize.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Delian_League', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Peloponnesian_War',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
  story: {
    cause: 'The Greeks had beaten Persia and would not rest.',
    what: 'Athens led a new league of many Greek states.',
    consequence: 'The league kept the war against Persia alive.',
  },
};

export const periclesDeath429: EraEvent = {
  id: 'pericles_death_429',
  date: '-429',
  precision: 'year',
  title: 'The death of Pericles',
  kind: 'succession',
  fronts: ['greece_and_aegean'],
  countries: ['Athens'],
  figures: [],
  note: 'Wikipedia gives the death as 429 BC, in the plague, with several family members; the livius article records the deposition of 430 and the quick rehabilitation, and dates the death to 429 as well. The card keeps the year and fixes no day.',
  mapNote: 'Athens is the city where Pericles, the leader of its democracy, died of the plague in 429 BCE.',
  levels: {
    primary: {
      cause: 'In 429 BC a plague broke out in Athens while the war with Sparta was in its second year. Pericles, the leader of the city, caught it and died.',
      what: 'The disease spread through the crowded city, and many citizens died. Pericles was among them, and with him several members of his family.',
      consequence: 'Athens lost the one man who had guided it through the war’s opening years. His death weakened the city and opened the way to new leaders.',
    },
    secondary: {
      cause: 'Pericles had led Athens from the walls and the fleet through the opening years of the war, and his authority grew with the danger. Then the plague struck the crowded city in 429 BC, and the man who had counselled the strategy died of it.',
      what: 'Pericles succumbed to the plague in 429 BC, and the loss weakened the city-state in the middle of its long conflict with Sparta. His death ended a leadership that had shaped the war’s first phase, and the citizens who mourned him lost their steady hand.',
      consequence: 'The city kept its walls and its fleet, and the war went on, but the guidance of the opening years was gone. Cleon and other commanders rose in the assembly, and the democracy entered the later phase of the war without the man who had shaped it.',
    },
    university: {
      cause: 'The death of Pericles belongs to the second year of the war, when plague and invasion pressed on the city together. He had been the architect of the strategy that kept the population behind the Long Walls, trusted the fleet for supplies, and refused a pitched battle with the Spartan hoplites. His authority had survived the fines and the suspicion of the war’s early disasters, and he was again in command when the plague came.',
      what: 'He died in 429 BC, and with him several members of his family, the plague having done its work in the crowded city. The city-state was weakened in the middle of its protracted conflict with Sparta, and the leadership that had carried it through the first phase passed to other hands. The year is the firm point; the accounts used here give no day, and the card fixes none.',
      consequence: 'Athens kept its walls and its fleet, and the war went on, but the guidance of the opening years was gone. Cleon and other commanders rose in the assembly, and the democracy entered the later phase of the war without the man who had shaped it. The years that followed tested the strategy he had left behind, and the cost of the war rose with it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pericles', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/pericles/', publisher: 'Livius.org' },
  ],
  story: {
    cause: 'The plague came to Athens in the war’s second year.',
    what: 'The plague killed Pericles along with his family.',
    consequence: 'Athens lost its leading citizen in a single year.',
  },
};

const delianLeague478Place: EraLine = {
  id: 'delian_league_478_place',
  name: 'Athens',
  from: '-478',
  to: '-478',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In 478 BC Athens led the founding of the Delian League, a confederacy of Greek city-states that carried the war against Persia onward.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: delianLeague478.sources,
};

const periclesDeath429Place: EraLine = {
  id: 'pericles_death_429_place',
  name: 'Athens',
  from: '-429',
  to: '-429',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary: 'In 429 BC Pericles, the leader of Athens, died of the plague in the second year of the great war.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: periclesDeath429.sources,
};

export const ANTIQUITY_600_300_EVENTS: EraEvent[] = [
  sphacteria425,
  eurymedon466,
  veii396,
  himera480,
  allia387,
  lade494,
  mantinea362,
  pelusium525,
  plataea429,
  mycale479,
  leuctra371,
  nemea394,
  babylon539,
  aegospotami405,
  cunaxa401,
  marathon490,
  thermopylae480,
  artemision480,
  salamis480,
  plataea479,
  gaugamela331,
  chaeronea338,
  syracuse415,
  amphipolis422,
  athens404,
  thebes335,
  olynthus348,
  mytilene427,
  sybota433,
  melos416,
  mantinea418,
  cnidus394,
  coronea394,
  cyzicus410,
  tanagra457,
  delium424,
  ionianRevolt499,
  thebes379,
  arginusae406,
  cyrusSardis547,
  solonLaws594,
  aristidesOstracism482,
  themistoclesOstracism471,
  philipIIThrone359,
  peaceNicias421,
  peloponnesianWar431,
  corinthianWar395,
  thirtyTyrants404,
  delianLeague478,
  periclesDeath429,
  naxosSiege499,
];

const chaeronea338Place: EraLine = {
  id: 'chaeronea_338_place',
  name: 'Chaeronea',
  from: '-338-08',
  to: '-338-08',
  domain: 'land',
  mover: 'Macedon',
  summary: 'In August 338 BCE Philip II of Macedon broke the army of Athens and Thebes near Chaeronea, on the road that ran from Thermopylae to Thebes.',
  waypoints: [{ name: 'Chaeronea', lat: 38.5298573, lng: 22.8508080 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Chaeronea_(338_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/chaeronea-338-bce/', publisher: 'Livius' },
  ],
};

export const ANTIQUITY_600_300_FIGURES: EraFigure[] = [
  demosthenesGeneral,
  cleon,
  cimon,
  marcusFuriusCamillus,
  gelon,
  brennus,
  epaminondas,
  cambysesII,
  philipIiMacedon,
  cyrusIi,
  nabonidus,
  dariusI,
  miltiades,
  xerxesI,
  leonidasI,
  themistocles,
  pausanias,
  mardonius,
  alexanderIii,
  dariusIii,
  diodotus,
  philocratesMelos,
  agisIi,
  conon,
  pharnabazus,
  peisander,
  agesilausIi,
  alcibiades,
  thrasybulus,
  theramenes,
  mindarus,
  nicomedes,
  pagondas,
  hippocratesGeneral,
];

const mycale479March: EraLine = {
  id: 'mycale_479_march',
  name: 'Samos to Mycale',
  from: '-479-08',
  to: '-479-08',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Persia',
  summary:
    'In August 479 BCE the Persian fleet left Samos for Mycale, and a Greek landing force stormed the beached camp on that headland.',
  waypoints: [
    { name: 'Samos', lat: 37.7576156, lng: 26.9727416 },
    { name: 'Mycale', lat: 37.6909, lng: 27.1574 },
  ],
  sources: mycale479.sources,
};

const leuctra371Place: EraLine = {
  id: 'leuctra_371_place',
  name: 'Leuctra',
  from: '-371-07-06',
  to: '-371-07-06',
  domain: 'land',
  mover: 'Thebes',
  summary:
    'On 6 July 371 BCE the Theban army under Epaminondas broke the Spartan army in the plain of Leuctra in Boeotia.',
  waypoints: [{ name: 'Leuctra', lat: 38.2646812, lng: 23.1743237 }],
  sources: leuctra371.sources,
};

const cunaxa401Place: EraLine = {
  id: 'cunaxa_401_place',
  name: 'Cyrus the Younger from Sardis to Cunaxa',
  from: '-401',
  to: '-401',
  domain: 'land',
  routeKind: 'march',
  mover: 'Persia',
  summary:
    'In the spring of 401 BC Cyrus the Younger brought his army out of Sardis and advanced into Babylonia; in October the two brothers met unexpectedly at Cunaxa, on the left bank of the Euphrates north of Babylon.',
  waypoints: [
    { name: 'Sardis', lat: 38.4884501, lng: 28.0401682 },
    { name: 'Cunaxa', lat: 33.325, lng: 44.08 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cunaxa', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Cyrus_the_Younger', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Cunaxa', publisher: 'Encyclopaedia Britannica' },
  ],
};

const aegospotami405Place: EraLine = {
  id: 'aegospotami_405_place',
  name: 'Aegospotami',
  from: '-405',
  to: '-405',
  domain: 'sea',
  mover: 'Sparta',
  summary:
    'In 405 BC the Spartan fleet under Lysander surprised the Athenian navy at anchor off Aegospotami in the Hellespont and destroyed it.',
  waypoints: [{ name: 'Aegospotami', lat: 40.25, lng: 26.55 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aegospotami', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Aegospotami', publisher: 'Encyclopaedia Britannica' },
  ],
};

const nemea394Place: EraLine = {
  id: 'nemea_394_place',
  name: 'Nemea',
  from: '-394',
  to: '-394',
  domain: 'land',
  mover: 'Sparta',
  summary:
    'In 394 BC the four-city league met the Spartan army on the dry bed of the Nemea River in Corinthian territory and lost the field.',
  waypoints: [{ name: 'Nemea', lat: 37.8089, lng: 22.7103 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nemea', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Nemea',
      publisher: 'Britannica',
    },
  ],
};


const himera480March: EraLine = {
  id: 'himera_480_march',
  name: 'Panormus to Himera',
  from: '-480',
  to: '-480',
  domain: 'land',
  routeKind: 'march',
  mover: 'Carthage',
  summary: 'In 480 BC Hamilcar rested three days at Panormus, now Palermo, and marched along the coast to Himera, where Gelon of Syracuse defeated him.',
  waypoints: [
    { name: 'Palermo', lat: 38.1112268, lng: 13.3524434 },
    { name: 'Himera', lat: 37.9681844, lng: 13.8214149 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Himera_(480_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/himera-480-bce/', publisher: 'Livius' },
    { url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0084:book=11:chapter=20', publisher: 'Loeb Classical Library' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Palermo', publisher: '1911 Encyclopaedia Britannica' },
  ],
};

const allia387March: EraLine = {
  id: 'allia_387_march',
  name: 'Clusium to Rome',
  from: '-387',
  to: '-387',
  domain: 'land',
  routeKind: 'march',
  mover: 'Senones',
  summary:
    'In 387 BC the Senones left Clusium, now Chiusi, and marched on Rome, routing a Roman army at the Allia brook before they occupied the city.',
  waypoints: [
    { name: 'Chiusi', lat: 43.0165150, lng: 11.9477359 },
    { name: 'Rome', lat: 41.8933203, lng: 12.4829321 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Allia', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/allia/', publisher: 'Livius' },
    {
      url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0026:book=5:chapter=35',
      publisher: 'Perseus Digital Library',
    },
    {
      url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0026:book=5:chapter=37',
      publisher: 'Perseus Digital Library',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Chiusi',
      publisher: '1911 Encyclopaedia Britannica',
    },
  ],
};

const lade494Place: EraLine = {
  id: 'lade_494_place',
  name: 'Miletus',
  from: '-494',
  to: '-494',
  domain: 'land',
  mover: 'Persia',
  summary: 'In 494 BC a Persian fleet defeated the Ionian Greeks off Lade, and Miletus was taken soon afterwards.',
  waypoints: [{ name: 'Miletus', lat: 37.5318313, lng: 27.2798246 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lade', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/lade-494-bce/', publisher: 'Livius' },
  ],
};


const mantinea418March: EraLine = {
  id: 'mantinea_418_march',
  name: 'Tegea to Mantinea',
  from: '-418',
  to: '-418',
  domain: 'land',
  routeKind: 'march',
  mover: 'Sparta',
  summary: 'The Spartan army under Agis moved from Tegea into the territory of Mantinea and routed the Argive alliance.',
  waypoints: [
    { name: 'Tegea', lat: 37.4645599, lng: 22.4285865 },
    { name: 'Mantinea', lat: 37.6268282, lng: 22.3996190 },
  ],
  sources: mantinea418.sources,
};

const cnidus394Place: EraLine = {
  id: 'cnidus_394_place',
  name: 'Cnidus',
  from: '-394',
  to: '-394',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Persia',
  summary: 'In 394 the fleets of Conon and Pharnabazus met the Spartan fleet off Cnidus, destroyed it, and killed Peisander.',
  waypoints: [{ name: 'Cnidus', lat: 36.6871911, lng: 27.3732959 }],
  sources: cnidus394.sources,
};

const coronea394Place: EraLine = {
  id: 'coronea_394_place',
  name: 'Coroneia',
  from: '-394',
  to: '-394',
  domain: 'land',
  routeKind: 'site',
  mover: 'Sparta',
  summary: 'In 394 Agesilaus defeated the Boeotians on the plain near Coronea.',
  waypoints: [{ name: 'Coroneia', lat: 38.3592405, lng: 22.9598425 }],
  sources: coronea394.sources,
};

const sybota433Place: EraLine = {
  id: 'sybota_433_place',
  name: 'Sybota',
  from: '-433',
  to: '-433',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Corcyra',
  summary: 'In 433 BC the fleets of Corinth and Corcyra fought in the bay of Sybota, off the mainland opposite Corcyra.',
  waypoints: [{ name: 'Sybota', lat: 39.4077730, lng: 20.2452277 }],
  sources: sybota433.sources,
};

export const ANTIQUITY_600_300_LINES: EraLine[] = [
  sybota433Place,
  sphacteria425March,
  veii396Place,
  himera480March,
  allia387March,
  lade494Place,
  mantinea362March,
  pelusium525Place,
  plataea429Place,
  olynthus348Place,
  thebes335Place,
  mycale479March,
  nemea394Place,
  leuctra371Place,
  babylon539Place,
  cunaxa401Place,
  aegospotami405Place,
  eretriaMarathon490,
  thermopylae480Place,
  artemision480Place,
  salamis480Place,
  artemisionSalamis480,
  plataea479Place,
  eleusisPlataea479,
  gaugamela331Place,
  chaeronea338Place,
  syracuse415Place,
  melos416Place,
  cyzicus410Place,
  brasidasAcanthusAmphipolis,
  athens404Place,
  mytilene427Place,
  mantinea418March,
  cnidus394Place,
  coronea394Place,
  tanagra457Place,
  ionianRevolt499Place,
  thebes379Place,
  arginusae406Place,
  cyrusSardis547Place,
  solonLaws594Place,
  aristidesOstracism482Place,
  themistoclesOstracism471Place,
  philipIIThrone359Place,
  peaceNicias421Place,
  peloponnesianWar431Place,
  corinthianWar395Place,
  thirtyTyrants404Place,
  delianLeague478Place,
  periclesDeath429Place,
  naxosSiege499Place,
];

export const ANTIQUITY_600_300_LINKS: EraLink[] = [
  { lineId: 'sphacteria_425_march', eventId: 'sphacteria_425', at: 0 },
  { lineId: 'sphacteria_425_march', eventId: 'sphacteria_425', at: 1 },
  { lineId: 'veii_396_place', eventId: 'veii_396', at: 0 },
  { lineId: 'himera_480_march', eventId: 'himera_480', at: 0 },
  { lineId: 'himera_480_march', eventId: 'himera_480', at: 1 },
  { lineId: 'allia_387_march', eventId: 'allia_387', at: 0 },
  { lineId: 'allia_387_march', eventId: 'allia_387', at: 1 },
  { lineId: 'lade_494_place', eventId: 'lade_494', at: 0 },
  { lineId: 'mantinea_362_march', eventId: 'mantinea_362', at: 0 },
  { lineId: 'mantinea_362_march', eventId: 'mantinea_362', at: 1 },
  { lineId: 'mantinea_362_march', eventId: 'mantinea_362', at: 2 },
  { lineId: 'plataea_429_place', eventId: 'plataea_429', at: 0 },
  { lineId: 'olynthus_348_place', eventId: 'olynthus_348', at: 0 },
  { lineId: 'thebes_335_place', eventId: 'thebes_335', at: 0 },
  { lineId: 'pelusium_525_place', eventId: 'pelusium_525', at: 0 },
  { lineId: 'pelusium_525_place', eventId: 'pelusium_525', at: 1 },
  { lineId: 'mycale_479_march', eventId: 'mycale_479', at: 0 },
  { lineId: 'mycale_479_march', eventId: 'mycale_479', at: 1 },
  { lineId: 'nemea_394_place', eventId: 'nemea_394', at: 0 },
  { lineId: 'leuctra_371_place', eventId: 'leuctra_371', at: 0 },
  { lineId: 'babylon_539_place', eventId: 'babylon_539', at: 0 },
  { lineId: 'babylon_539_place', eventId: 'babylon_539', at: 1 },
  { lineId: 'eretria_marathon_490', eventId: 'marathon_490', at: 0 },
  { lineId: 'eretria_marathon_490', eventId: 'marathon_490', at: 1 },
  { lineId: 'thermopylae_480_place', eventId: 'thermopylae_480', at: 0 },
  { lineId: 'thermopylae_480_place', eventId: 'thermopylae_480', at: 1 },
  { lineId: 'artemision_480_place', eventId: 'artemision_480', at: 0 },
  { lineId: 'salamis_480_place', eventId: 'salamis_480', at: 0 },
  { lineId: 'artemision_salamis_480', eventId: 'salamis_480', at: 0 },
  { lineId: 'artemision_salamis_480', eventId: 'salamis_480', at: 1 },
  { lineId: 'plataea_479_place', eventId: 'plataea_479', at: 0 },
  { lineId: 'plataea_479_place', eventId: 'plataea_479', at: 1 },
  { lineId: 'eleusis_plataea_479', eventId: 'plataea_479', at: 0 },
  { lineId: 'eleusis_plataea_479', eventId: 'plataea_479', at: 1 },
  { lineId: 'gaugamela_331_place', eventId: 'gaugamela_331', at: 0 },
  { lineId: 'chaeronea_338_place', eventId: 'chaeronea_338', at: 0 },
  { lineId: 'cunaxa_401_place', eventId: 'cunaxa_401', at: 0 },
  { lineId: 'cunaxa_401_place', eventId: 'cunaxa_401', at: 1 },
  { lineId: 'aegospotami_405_place', eventId: 'aegospotami_405', at: 0 },
  { lineId: 'syracuse_415_place', eventId: 'syracuse_415', at: 0 },
  { lineId: 'melos_416_place', eventId: 'melos_416', at: 0 },
  { lineId: 'cyzicus_410_place', eventId: 'cyzicus_410', at: 0 },
  { lineId: 'brasidas_acanthus_amphipolis_424', eventId: 'amphipolis_422', at: 0 },
  { lineId: 'brasidas_acanthus_amphipolis_424', eventId: 'amphipolis_422', at: 1 },
  { lineId: 'athens_404_place', eventId: 'athens_404', at: 0 },
  { lineId: 'athens_404_place', eventId: 'athens_404', at: 1 },
  { lineId: 'athens_404_place', eventId: 'athens_404', at: 2 },
  { lineId: 'mytilene_427_place', eventId: 'mytilene_427', at: 0 },
  { lineId: 'mantinea_418_march', eventId: 'mantinea_418', at: 0 },
  { lineId: 'mantinea_418_march', eventId: 'mantinea_418', at: 1 },
  { lineId: 'cnidus_394_place', eventId: 'cnidus_394', at: 0 },
  { lineId: 'coronea_394_place', eventId: 'coronea_394', at: 0 },
  { lineId: 'tanagra_457_place', eventId: 'tanagra_457', at: 0 },
  { lineId: 'ionian_revolt_499_place', eventId: 'ionian_revolt_499', at: 0 },
  { lineId: 'ionian_revolt_499_place', eventId: 'ionian_revolt_499', at: 1 },
  { lineId: 'ionian_revolt_499_place', eventId: 'ionian_revolt_499', at: 2 },
  { lineId: 'thebes_379_place', eventId: 'thebes_379', at: 0 },
  { lineId: 'arginusae_406_place', eventId: 'arginusae_406', at: 0 },
  { lineId: 'cyrus_sardis_547_place', eventId: 'cyrus_sardis_547', at: 0 },
  { lineId: 'solon_laws_594_place', eventId: 'solon_laws_594', at: 0 },
  { lineId: 'aristides_ostracism_482_place', eventId: 'aristides_ostracism_482', at: 0 },
  { lineId: 'themistocles_ostracism_471_place', eventId: 'themistocles_ostracism_471', at: 0 },
  { lineId: 'philip_ii_throne_359_place', eventId: 'philip_ii_throne_359', at: 0 },
  { lineId: 'peace_nicias_421_place', eventId: 'peace_nicias_421', at: 0 },
  { lineId: 'peloponnesian_war_431_place', eventId: 'peloponnesian_war_431', at: 0 },
  { lineId: 'corinthian_war_395_place', eventId: 'corinthian_war_395', at: 0 },
  { lineId: 'thirty_tyrants_404_place', eventId: 'thirty_tyrants_404', at: 0 },
  { lineId: 'delian_league_478_place', eventId: 'delian_league_478', at: 0 },
  { lineId: 'pericles_death_429_place', eventId: 'pericles_death_429', at: 0 },
  { lineId: 'naxos_siege_499_place', eventId: 'naxos_siege_499', at: 0 },
  { lineId: 'naxos_siege_499_place', eventId: 'naxos_siege_499', at: 1 },
  { lineId: 'sybota_433_place', eventId: 'sybota_433', at: 0 },
];
