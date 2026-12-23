import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

/** Chapter `roman-empire` (−31 to 476). Enrichment and marches land here. */

export const watling_street_61: EraEvent = {
  id: 'watling_street_61',
  date: '0061',
  precision: 'year',
  title: 'Battle of Watling Street',
  kind: 'battle',
  fronts: ["british_isles"],
  countries: ["Roman Empire", "Britain"],
  figures: ["boudica", "gaius_suetonius_paulinus"],
  note: "Paulinus’s defeat of Boudica in 60 or 61, the sack of Camulodunum, Londinium and Verulamium, and Tacitus’s massacre of about 70,000 are the shared core. Dio’s 230,000 warriors and 400 Roman dead are a different scale. The ground is placed near Fenny Stratford on Watling Street and is also described as unknown. Poison, shock or illness are all offered for Boudica’s death.",
  mapNote: "Both accounts name Watling Street for Paulinus\u2019s defeat of Boudicca\u2019s rebellion in 60 or 61.",
  levels: {
    primary: {
      cause: "Around the year 60, Boudica, queen of the Iceni, led a revolt after Rome broke faith with her kingdom and abused her family.",
      what: "Governor Gaius Suetonius Paulinus, heavily outnumbered, still destroyed her allied tribes in a final battle.",
      consequence: "The rising failed. Open resistance in southern Britain ended, and Boudica did not survive the defeat.",
    },
    secondary: {
      cause: "Prasutagus of the Iceni had looked for Rome to honour an agreement about his realm. After he died, officials flogged his widow Boudica and assaulted their daughters. The Trinovantes joined her. Camulodunum, Londinium and Verulamium were sacked, their garrisons killed, and Tacitus reports a massacre of about 70,000 Romans and pro-Roman Britons. The Ninth Legion was cut to pieces before the governor could concentrate.",
      what: "Paulinus chose a battlefield where a smaller professional body could hold a short front against a mass of tribal warriors. Every version makes him the outnumbered commander, and every version makes him the winner. The Britons’ attack failed, and the pursuit turned the day into a disaster for the coalition. He thereby regained the province in a single desperate action after the colony and the two towns had already burned.",
      consequence: "How Boudica died is told as poison, or as shock, or as illness. She did not lead a second campaign. The defeat marked the end of armed resistance across most of the southern half of Britain, and Roman government there continued until the early fifth century. Later ages made her a national heroine, but the provincial result in 60 or 61 was a restored Roman Britain.",
    },
    university: {
      cause: "The rising sits inside the conquest that began in 43, when some southern kingdoms were crushed and others left as allied clients. The Iceni grievance, as Roman historians tell it, was a broken succession settlement plus personal violence against the queen and her daughters. That the motive comes from Tacitus and Cassius Dio means it is the occupier’s explanation, yet both are explicit that abuse, not a pointless raid, set allied Britons moving. Camulodunum, the veteran colony, fell as a symbolic target; the trading place of Londinium and Verulamium, the old centre at St Albans, followed. Destroying those three places was a political programme: wipe out the Roman civilian footprint before the field army returned from campaign.",
      what: "Ancient figures teach exaggeration more than they teach a census. Dio’s 230,000 Britons at the last battle, 80,000 of them dead, a Roman line of 10,000 and about 400 Romans killed, cannot be an administrative return. Tacitus, nearer the generation of the war, speaks of 70,000 to 80,000 already dead in the towns, a tally of sacked civilians rather than of Dio’s battlefield dead. The Ninth Legion’s earlier destruction and the final Roman loss of a few hundred belong in different chapters of the same revolt. What the incompatible numbers still support is a governor who fought while badly outnumbered and nevertheless broke the coalition as a field army, inflicting losses heavy enough that the tribes could not reconstitute it.",
      consequence: "The pin on the map is the softest fact. A tradition puts Paulinus near present-day Fenny Stratford on Watling Street, which is why the action carries the road’s name; the same war is also described as having an unknown battlefield. No agreed ditch or hill has ended that argument. Boudica’s death is equally unfixed: poison, shock or illness, not a public execution with witnesses worth naming. The sequel is firmer than either puzzle. Southern Britain ceased to be a theatre of conquest and became a province held into the early fifth century, until the Roman withdrawal of about 410. The heroine of later English memory and the failed revolt of 60 or 61 are not the same historical object.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Watling_Street",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261106084115/https://www.britannica.com/biography/Boudicca",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A British queen rose after cruel treatment. An officer hurried to stop her crowd.",
    what: "Her huge crowd faced a thin line. That thin line still carried the day.",
    consequence: "The rising died on a Roman road. The officer kept the island.",
  },
};

export const mons_graupius_84: EraEvent = {
  id: 'mons_graupius_84',
  date: '0084',
  precision: 'year',
  title: 'Battle of Mons Graupius',
  kind: 'battle',
  fronts: ["british_isles"],
  countries: ["Roman Empire", "Caledonia"],
  figures: ["gnaeus_julius_agricola", "calgacus"],
  note: "Agricola’s defeat of the Caledonians at Mons Graupius is dated to 83 in his life, and to 83 or less probably 84 in the battle tradition, somewhere in north-east Scotland. Calgacus, the 360 and 10,000 dead, and the wandering hill from Dalginross to Blairgowrie come through Tacitus. Inchtuthil and the Forth–Clyde posts belong to the governorship after and before that victory.",
  mapNote: "Mons Graupius lies in north-east Scotland in one battle account; the other fixes only the region.",
  levels: {
    primary: {
      cause: "Gnaeus Julius Agricola, Roman governor of Britain, pushed into Caledonia and in 83 faced the northern tribes at Mons Graupius.",
      what: "His army defeated the Caledonians there and won a clear victory in the far north of the island.",
      consequence: "Agricola fortified the edge of the Highlands after the battle, then was called back to Rome and did not return.",
    },
    secondary: {
      cause: "By a third campaigning season Agricola had set a line of posts between the firths of Clyde and Forth, the Clota and the Bodotria. In 83 he crossed the Forth into country the Caledonians had tried not to defend in open battle. Tacitus says they were forced to stand when Roman troops marched on granaries just filled from the harvest, because refusal then meant hunger through the winter.",
      what: "The opposing chief in that story is Calgacus. Agricola’s victory is described as decisive. Published losses are starkly uneven, 360 dead on the Roman side and 10,000 among the Caledonians, inside rough strengths of 17,000 to 30,000 or more against 15,000 to 30,000 or more. The only full telling comes from Tacitus, the general’s son-in-law, so the numbers praise the winner as well as count the fallen. Where the hill itself stood, from Dalginross across to Blairgowrie, was already a nineteenth-century argument.",
      consequence: "Permanent occupation, such as it was, reached the fringe of the Highlands. Forts closed the main passes, and a legionary fortress was planted at Inchtuthil near Dunkeld in Perthshire. Recalled after the victory, Agricola lived in retirement and refused the proconsulship of Asia. The battle crowned his governorship without turning Caledonia into a quietly settled province.",
    },
    university: {
      cause: "Almost everything known of the governorship is the biography Tacitus wrote for the father of his wife. Filial praise and history are the same text, which limits how far a tactical reconstruction can be pushed. The year is shared only in outline. A life of the governor has him across the Forth in 83 and calls Mons Graupius decisive; the battle tradition allows 83 or, less probably, 84, and speaks of north-east Scotland rather than of a map reference. The compulsion to fight is logistical. Stored grain, newly harvested, was the asset Rome could threaten, and a confederacy that had spent years refusing battle could not refuse once the alternative was a hungry winter. Calgacus is the name that tradition gives the man who then had to accept combat.",
      what: "Printed strengths are ranges, not rolls: 17,000 to 30,000 or more Romans, 15,000 to 30,000 or more in the Caledonian confederacy, with dead listed as 360 and 10,000. A camp at Durno, some twenty miles or thirty-two kilometres north-west of Aberdeen and about 144 acres, has been thought capable of holding some 24,000 men, which is how earthworks get asked to audit a literary victory. If that camp belongs to this campaign, it shows a field army large enough to match the upper Roman band and far too large for the tiny Roman loss to be anything but a claim inside an encomium. The discrepancy is the evidence. A son-in-law’s 360 dead is not an independent body count.",
      consequence: "What followed was a fort mask on the Highland edge, not a civic province with a census. Passes blocked, Inchtuthil founded near Dunkeld, the general withdrawn and unwilling to take Asia: that sequence reads as a prestige victory followed by strategic hesitation at Rome. The hill’s identity has wandered across Perth and Kinross for two centuries of scholarship, and Historic Environment Scotland can still treat the site as a research problem rather than a located battlefield. Until the ground is fixed, Mons Graupius remains a documented Roman success whose pin is an argument. The historical event does not require the coordinate; the coordinate still requires more than Tacitus’s adjective.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Mons_Graupius",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261111093957/https://www.britannica.com/biography/Gnaeus-Julius-Agricola",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A governor pushed deep into the far north. Hill tribes gathered under one chief.",
    what: "His column beat those hill tribes. The fight happened on high ground.",
    consequence: "He planted strongposts along the highland tracks after that.",
  },
};

export const pollentia_402: EraEvent = {
  id: 'pollentia_402',
  date: '0402',
  precision: 'year',
  title: 'Battle of Pollentia',
  kind: 'battle',
  fronts: ["italy"],
  countries: ["Roman Empire", "Visigoths"],
  figures: ["flavius_stilicho", "alaric_i"],
  note: "The battle narrative and the life of Alaric both date a Roman victory at Pollentia to 6 April 402, under Flavius Stilicho, followed by withdrawal from Italy. The modern name is given as Pollenzo and as Pollenza. Burns and Reynolds supply the 10,000–15,000 estimates; casualties are unknown. A later fight at Verona and a quiet Italy until 409 appear in the battle narrative. The life records a second defeat, a senatorial subsidy, the sack of Rome in August 410, and death at Cosentia.",
  mapNote: "Pollentia is the town in Italy where Stilicho defeated Alaric on 6 April 402.",
  levels: {
    primary: {
      cause: "Alaric led the Visigoths into Italy, and Stilicho gathered a Roman army to stop them at Pollentia.",
      what: "On 6 April 402 the Romans defeated Alaric’s Goths in a battle in the north of the peninsula.",
      consequence: "Alaric had to retreat. That invasion failed, and he left Italy after the defeat.",
    },
    secondary: {
      cause: "Theodosius died in 395, leaving Honorius emperor in the west and Arcadius in the east. Alaric, chosen Visigothic chief in that same season, was by 401 inside Italy. Stilicho, the western magister, elected to fight him at Pollentia rather than let the columns roam the plain.",
      what: "The action of 6 April 402 went to the imperial side. Ancient losses are simply unrecorded. Modern guesses gathered by Thomas Burns and by Reynolds put each contingent somewhere between 10,000 and 15,000, bands too wide to be a muster roll. The result itself is not in doubt: the Gothic king was beaten and compelled to fall back.",
      consequence: "Withdrawal from the peninsula followed the April check. Italy was clear of his warriors for a time. He later returned, suffered a further defeat in the field, and still compelled the Senate at Rome to pay a large subsidy. The sack of the city in August 410 lay years beyond this northern field.",
    },
    university: {
      cause: "Alaric’s road to this battlefield began in a quarrel over subsidies he said Rome had promised and then withheld. After Theodosius’s death in 395 he was elected chief, moved first toward Constantinople, and was turned aside. He then sacked through Greece: Piraeus, the port of Athens, then Corinth, Megara, Argos, and Sparta. Arcadius bought quiet in 397, probably by naming him magister militum in Illyricum. The Italian campaign opened in 401 was the next demand for a recognised place inside the imperial system, not a raid without a political aim.",
      what: "Dating is unusually tight for a late Roman field action: 6 April 402 in the battle narrative and in the king’s life alike. The modern town is spelled Pollenzo in one identification and Pollenza in the other, a cartographer’s quarrel rather than two separate fights. Strengths of 10,000 to 15,000 a side, drawn from Burns and from Reynolds, are estimates with unknown dead, and they match so neatly that they may be the same guess printed twice. Stilicho’s method on the day is not described, so the success cannot be turned into a lesson about ambush, timing, or ground. Honorius is named beside his general; he was not the tactical brain of the engagement.",
      consequence: "This April check stopped the first Gothic entry into Italy. It did not close Alaric’s career. He left the peninsula, came back, and was beaten again, then extracted money from the Senate. In August 410 his army sacked Rome, and he died the same year at Cosentia, now Cosenza, in Bruttium. Later memory hung the fall of the old capital on 410, not on the spring field where Stilicho still had the power to expel him. Born about 370 on Peuce Island, now in Romania, he had tested from 395 until that death how far a Gothic king could bargain with the empire by alternating invasion and office.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Pollentia",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261106032022/https://www.britannica.com/biography/Alaric",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Riders from the east poured into the boot-shaped land. A guardian massed men to stop them.",
    what: "On a spring day the guardian’s men beat the riders. They fought in the north.",
    consequence: "The rider chief fell back from the boot-shaped land following that loss.",
  },
};

export const boudica: EraFigure = {
  id: 'boudica',
  name: "Boudicca",
  role: "leader",
  country: "Iceni",
  allegiance: "Britain",
  note: "One account calls her Boudica and dates the revolt c. AD 60\u201361. A life spells Boudicca and sets her death after Watling Street. Both say Paulinus defeated her final army.",
  story: 'East Anglia’s ruler burned Roman towns. She then lost the last engagement on the highway.',
  bio: {
    primary: "In 60 or 61 Boudicca led the Iceni and allies against Rome until Paulinus defeated her at Watling Street.",
    secondary: "Boudicca ruled the Iceni in East Anglia and raised a revolt against Roman rule in 60 or 61. Both accounts describe burning Roman towns. A life says Paulinus met her on Watling Street and regained the province. A battle narrative says he decisively defeated her allies there. She died after the loss in a life that allows poison or shock. The life they share is queen of the Iceni, revolt, and defeat at Watling Street.",
    university: "Boudicca was the Iceni queen who led Britons against Suetonius Paulinus. Roman seizure of Prasutagus\u2019s kingdom and violence against her family appear in a life but not in a battle narrative\u2019s lead. Both place her final defeat on Watling Street when Paulinus beat her coalition. Death by poison, illness, or shock is told once. What both affirm is her leadership of the revolt and her defeat by Paulinus at Watling Street in 60 or 61.",
  },
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Watling_Street", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261106084115/https://www.britannica.com/biography/Boudicca", "publisher": "Britannica"}],
};

export const gaius_suetonius_paulinus: EraFigure = {
  id: 'gaius_suetonius_paulinus',
  name: "Gaius Suetonius Paulinus",
  role: "governor",
  country: "Roman Empire",
  allegiance: "Roman Empire",
  note: "One account calls him governor and commander at the final battle. The other names him provincial governor on Watling Street. Harsher laws after the win appear in one life only.",
  story: "The island’s governor crushed the rising. Watling Street was that ground in 60 or 61.",
  bio: {
    primary: "In 60 or 61 Gaius Suetonius Paulinus, governor of Britain, defeated Boudicca\u2019s rebels at Watling Street.",
    secondary: "Paulinus commanded Roman forces in Britain during Boudicca\u2019s revolt. A battle narrative says his army, though outnumbered, decisively defeated the allied tribes and inflicted heavy British losses. A life of Boudicca says he regained the province in a desperate fight on Watling Street near Fenny Stratford. Fenny Stratford is one-sided. The life they share is his governorship and victory over Boudicca on Watling Street.",
    university: "Gaius Suetonius Paulinus was the Roman governor who faced Boudicca\u2019s coalition. Tacitus, echoed in a battle narrative, credits his choice of ground and a decisive win though outnumbered. Britannica\u2019s life compresses the same fight on Watling Street into a desperate recovery of the province. Later harsh edicts after the victory appear only in a life. What both affirm is Paulinus\u2019s command in Britain and his defeat of Boudicca at Watling Street in 60 or 61.",
  },
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Watling_Street", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261106084115/https://www.britannica.com/biography/Boudicca", "publisher": "Britannica"}],
};

export const gnaeus_julius_agricola: EraFigure = {
  id: 'gnaeus_julius_agricola',
  name: "Gnaeus Julius Agricola",
  role: "governor",
  country: "Roman Empire",
  allegiance: "Roman Empire",
  note: "One account makes Tacitus his son-in-law and dates Mons Graupius to AD 83 or 84. The other crosses the Forth in 83 and names Mons Graupius. Inchtuthil after the battle is one-sided.",
  bio: {
    primary: "In the 80s AD Gnaeus Julius Agricola, governor of Britain, defeated Calgacus at Mons Graupius.",
    secondary: "Agricola governed Britain and pushed Roman arms into Caledonia. Tacitus, cited in a battle narrative, names him governor and victor over Calgacus at Mons Graupius. A Britannica life says he crossed the Forth in 83 and won a decisive battle there. Forts beyond the battle appear in that life alone. The shared life is his governorship and victory at Mons Graupius.",
    university: "Gnaeus Julius Agricola commanded Rome\u2019s conquest of northern Britain under the Flavians. A battle narrative leans on Tacitus for his fleet, auxiliaries, and victory at Mons Graupius in AD 83 or 84. A life adds the Forth crossing in 83 and garrisons toward the Highlands. Exact battlefield archaeology is disputed in scholarship named once. What both affirm is Agricola\u2019s defeat of Calgacus at Mons Graupius.",
  },
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Mons_Graupius", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261111093957/https://www.britannica.com/biography/Gnaeus-Julius-Agricola", "publisher": "Britannica"}],
};

export const calgacus: EraFigure = {
  id: 'calgacus',
  name: "Calgacus",
  role: "leader",
  country: "Caledonia",
  allegiance: "Caledonian Confederacy",
  note: "Tacitus puts a speech in his mouth in one account. Both name him opposite Agricola at Mons Graupius. His fate after the battle is not shared.",
  bio: {
    primary: "Calgacus led the Caledonians against Agricola and was defeated at Mons Graupius in the 80s AD.",
    secondary: "Calgacus commanded the Caledonian confederacy when Agricola invaded the north. A battle narrative says Tacitus names him leader against Agricola at Mons Graupius and reports heavy losses for his host. A life of Agricola records the same battle without Calgacus\u2019s speech. The life they share is Caledonian command and defeat at Mons Graupius.",
    university: "Calgacus appears in Tacitus as the Caledonian leader at Mons Graupius, quoted in a battle narrative that pairs him with Agricola and claims heavy losses for his host. A Britannica life of Agricola records the decisive Roman victory at Mons Graupius but does not repeat Tacitus\u2019s oration. Whether Calgacus survived is left open in both. What both affirm is his leadership of the Caledonian force beaten by Agricola at Mons Graupius in the 80s AD.",
  },
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Mons_Graupius", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261111093957/https://www.britannica.com/biography/Gnaeus-Julius-Agricola", "publisher": "Britannica"}],
};

export const flavius_stilicho: EraFigure = {
  id: 'flavius_stilicho',
  name: "Flavius Stilicho",
  role: "commander",
  country: "Roman Empire",
  allegiance: "Roman Empire",
  note: "One account calls him magister militum for Honorius. The other names him Roman general Flavius Stilicho. His execution in 408 is outside the Pollentia card.",
  story: "On 6 April 402 the western general stopped the Gothic host. Pollentia, in Italy, was that ground.",
  bio: {
    primary: "On 6 April 402 Flavius Stilicho defeated Alaric\u2019s Visigoths at the Battle of Pollentia in Italy.",
    secondary: "Stilicho commanded the western Roman armies for Honorius when Alaric invaded Italy. A battle narrative dates Pollentia to 6 April 402 and says Stilicho\u2019s Romans beat Alaric\u2019s Visigoths. A life of Alaric agrees Stilicho defeated him at Pollentia on April 6, 402, and forced retreat from Italy. Later fall and execution are told once. The life they share is command in 402 and victory at Pollentia.",
    university: "Flavius Stilicho was the western generalissimo who met Alaric in the first Gothic invasion of Italy. Both sources place his victory at Pollentia on 6 April 402. Easter timing and Claudian\u2019s praise sit in a battle narrative alone. Britannica folds the fight into Alaric\u2019s biography as Stilicho\u2019s defeat of the king at Pollentia. What both affirm is Stilicho\u2019s victory over Alaric at Pollentia on that April day in 402.",
  },
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Pollentia", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261106032022/https://www.britannica.com/biography/Alaric", "publisher": "Britannica"}],
};

export const alaric_i: EraFigure = {
  id: 'alaric_i',
  name: "Alaric I",
  role: "leader",
  country: "Visigoths",
  allegiance: "Visigoths",
  note: "One account says Easter 6 April 402 at Pollentia. The other agrees on April 6, 402, and a forced withdrawal. Later sacks of Rome belong to later years.",
  story: 'Gothic warriors under him lost at Pollentia in April 402. The winner was Stilicho.',
  bio: {
    primary: "On 6 April 402 Alaric I led the Visigoths at Pollentia and was defeated by Stilicho.",
    secondary: "Alaric commanded the Visigothic army in Italy during the Gothic War of 401\u2013403. A battle narrative says he fought Stilicho at Pollentia on 6 April 402 and was beaten. His Britannica life agrees he was defeated there on April 6, 402, and withdrew from the peninsula. Captured family members appear once. The life they share is Gothic kingship and defeat at Pollentia in 402.",
    university: "Alaric I was the Visigothic king who invaded Italy seeking office and supplies for his people. Both accounts record his defeat by Stilicho at Pollentia on 6 April 402 and a retreat from Italy afterward. Verona, later Roman subsidies, and the capture of his family are sequels told unevenly between a battle narrative and his life. What both affirm is Alaric\u2019s command at Pollentia, his loss to Stilicho on 6 April 402, and withdrawal from Italy after that battle.",
  },
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Pollentia", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261106032022/https://www.britannica.com/biography/Alaric", "publisher": "Britannica"}],
};

export const pollentia402Place: EraLine = {
  id: 'pollentia_402_place',
  name: 'Pollentia',
  from: '0402',
  to: '0402',
  domain: 'land',
  mover: 'Roman Empire',
  summary: 'On 6 April 402 Stilicho defeated Alaric’s Visigoths at Pollentia, the town now called Pollenzo in Piedmont.',
  waypoints: [{ name: 'Pollentia', lat: 44.6828984, lng: 7.8948821 }],
  sources: [{"url": "https://en.wikipedia.org/wiki/Battle_of_Pollentia", "publisher": "Wikipedia"}, {"url": "https://web.archive.org/web/20261106032022/https://www.britannica.com/biography/Alaric", "publisher": "Britannica"}],
};

export const pollentia402Links: EraLink[] = [
  { lineId: 'pollentia_402_place', eventId: 'pollentia_402', at: 0 },
];

export const amida_359: EraEvent = {
  id: 'amida_359',
  date: '0359',
  precision: 'year',
  title: 'Siege of Amida',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Roman Empire', 'Sasanian Empire'],
  figures: [],
  note: "The siege narrative and Touraj Daryaee both date the fall of Amida to 359, after seventy-three days, and both tie the sack and the deportation to Khuzestan to the death of Grumbates’s son. Ammianus, who was present on Ursicinus’s staff, supplies the arrow, the Patroclus comparison, and a Persian death toll of about 30,000 at Res Gestae 19.9.9. Daryaee cites that book for the length of the siege and the deportation, and he does not repeat the total. The city is modern Diyarbakır.",
  mapNote: 'Amida, the Roman frontier city at modern Diyarbakır in Turkey, where the long Sasanian siege ended in sack and deportation; the article prints the coordinates of the town.',
  levels: {
    primary: {
      cause: "In 359 the Sasanian king Shapur II, with the Chionite ruler Grumbates beside him, attacked the Roman east and camped before the fortress of Amida.",
      what: "Grumbates’s son was killed while the city still held. The allies then pressed harder, and the fortress fell after seventy-three days.",
      consequence: "Amida was sacked and its people were carried off to Khuzestan. Rome lost a major Mesopotamian stronghold for the rest of that season.",
    },
    secondary: {
      cause: "Shapur had settled with eastern Huns, probably the Kidarites, and turned their king into a partner against Rome. Constantius was busy in the western provinces, so the Tigris stronghold had to stand with the troops already on its walls.",
      what: "Ammianus Marcellinus, an officer on the staff of Ursicinus, watched the leaguer. Towers failed in the early assaults. After the prince died, honour demanded a fiercer attack, and on the seventy-third day the defence collapsed.",
      consequence: "Houses were wrecked and the inhabitants were marched away because the Chionite prince was dead. Autumn stopped any further push. The Persian king had spent a whole campaign on a single city.",
    },
    university: {
      cause: "Touraj Daryaee reads the steppe alliance as the hinge. After a stalemate with Rome around 350, nomad pressure from groups he identifies with the Kidarites, Chinese Jiduolo, pulled Shapur eastward. He contained them and brought Grumbates west, with booty and troops from that front. The Roman limes, including three failed attempts on Nisibis, had blunted earlier summers, so this operation was a blow at one hard point rather than a sweep of Syria.",
      what: "Ammianus likens the dead prince to Patroclus, which makes a father’s grief, not a timetable, the cause of the all-out assault. His garrison list runs from the Fifth Parthian legion through Gallic units once loyal to Magnentius, men of a western civil war now holding the Tigris. Elite archers and siege towers fill his chapters. The span of seventy-three days is his, and later historians repeat it when they describe the sack.",
      consequence: "Removal of the population to Khuzestan fits a Sasanian practice of transplanting workers, not only a reprisal for the prince. The season closed with one city taken. Julian’s expedition four years later, reaching toward Ctesiphon and failing amid disorder in the Roman ranks, was the strategic reply. A Jordan inscription that already styled him extinguisher of barbarians was ahead of the result.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Amida_(359)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.iranicaonline.org/articles/shapur-ii/",
      publisher: "Encyclopaedia Iranica",
    },
  ],
  story: {
    cause: "A Persian king struck the eastern provinces. He hoped the emperor was far off in the west.",
    what: "He ringed a stout border town. It held beyond two months, then fell.",
    consequence: "Its people were carried off. Rome lost a mighty border fort.",
  },
};

const amida359Place: EraLine = {
  id: 'amida_359_place',
  name: 'Amida',
  from: '0359',
  to: '0359',
  domain: 'land',
  mover: 'Sasanian Empire',
  summary:
    'In AD 359 the Sasanian army under Shapur II invested the Roman frontier city of Amida and took it after a long blockade.',
  waypoints: [{ name: 'Amida', lat: 37.917, lng: 40.217 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Amida_(359)', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/shapur-ii/', publisher: 'Encyclopaedia Iranica' },
  ],
};

export const abritus_251: EraEvent = {
  id: 'abritus_251',
  date: '0251',
  precision: 'year',
  title: 'The Goths kill the emperor Decius',
  kind: 'battle',
  fronts: ['danube'],
  countries: ['Roman Empire', 'Goths'],
  figures: [],
  note: "The battle narrative places the fight in the summer of 251 near Abritus, modern Razgrad, also called Forum Terebronii, and names the Gothic king Cniva. It describes a pursuit into swamp, bodies never recovered, and Ammianus ranking the defeat with the Teutoburg Forest, 170, and Adrianople. Britannica dates Decius’s death to June 251 at Abrittus in the Dobruja, with his son Herennius, after a Gothic invasion of Moesia and Thrace, and does not name Cniva.",
  mapNote: 'Abritus in Moesia Inferior, where the emperor Decius fell in 251; the Bulgarian town of Razgrad holds the site.',
  levels: {
    primary: {
      cause: "Gothic warriors had crossed the Danube, overrun Moesia, and pushed on into Thrace, so the emperor Decius marched to stop them.",
      what: "In 251 the armies met on wet ground at Abritus, the place now called Razgrad in Bulgaria. The invaders won, and Decius died there with his son Herennius.",
      consequence: "A reigning emperor had fallen to enemies inside a Roman province. The river frontier stayed open to fresh raids while the capital looked for another ruler.",
    },
    secondary: {
      cause: "Philip had entrusted Decius with a Danube command about 245. Four years later soldiers hailed him emperor, and he overthrew Philip near Verona, so the Gothic war belonged to a man who had just seized power.",
      what: "The closing action stood in the Dobruja marshes. Troops who chased a retiring front line into the bog were struck by missiles and routed. Father and son perished in the mire, and neither corpse was recovered.",
      consequence: "Gallus took the throne at once. Decius had named Valerian to mind affairs in Rome during the campaign, yet that choice did not steady Moesia, and raiders kept crossing for years afterwards.",
    },
    university: {
      cause: "Ammianus Marcellinus later set this disaster beside the Teutoburg Forest in the year 9, the Marcomannic invasion of Italy in 170, and Adrianople in 378. That ranking shows how a later historian weighed the killing of two emperors. The battle tradition names the Gothic king Cniva and a second label, Forum Terebronii. The imperial biography records only a Gothic invasion of Moesia and Thrace.",
      what: "Decius’s column first pushed the opposing forward ranks back, then made the fatal choice to follow them into swamp. A barrage of missiles completed the destruction. The emperor was buried under mud amid the slaughter, and Herennius fell with him. No headcount is preserved for either side. Roman losses are described only as heavy, while Gothic dead stay unknown.",
      consequence: "Political shock at Rome followed the military hole. Repeated incursions used the missing army for the next two decades. The same reign is remembered for the first organised persecution of Christians across the empire, a policy already underway before the bog closed over the persecutor. His successor was Gallus, not the Valerian he had left to watch the city.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Abritus",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261102073009/https://www.britannica.com/biography/Decius",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Warriors from outside crossed a border. The crown-wearer set out against them.",
    what: "They clashed beside a town in today’s Bulgaria. The crown-wearer died with his column.",
    consequence: "Raiders had slain a ruler in the open. They hauled their loot back home.",
  },
};

export const abritus251Place: EraLine = {
  id: 'abritus_251_place',
  name: 'Razgrad',
  from: '0251',
  to: '0251',
  domain: 'land',
  mover: 'Roman Empire',
  summary:
    'The battle of 251 in which the emperor Decius fell was fought near Abritus in Moesia Inferior, at the modern Bulgarian town of Razgrad.',
  waypoints: [{ name: 'Razgrad', lat: 43.5258211, lng: 26.5230603 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Abritus',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/20261102073009/https://www.britannica.com/biography/Decius',
      publisher: 'Britannica',
    },
  ],
};

export const palmyra_272: EraEvent = {
  id: 'palmyra_272',
  date: '0272',
  precision: 'year',
  title: 'Aurelian takes Palmyra',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire', 'Palmyrene Empire'],
  figures: [],
  note: "The surrender belongs to 272, and the destruction after a second revolt belongs to 273. Zosimus has Zenobia die on the road to Rome, the Historia Augusta places her in exile at Tibur, and Malalas has her killed after the triumph. Encyclopaedia Britannica allows either a place in the procession of 274 or death by starvation on the journey. No month or day is recorded for the surrender.",
  mapNote: "Aurelian’s advance on Palmyra in 272: the battles of Antioch and Emesa, then the desert city he invested and took, ending the separate eastern kingdom of Zenobia.",
  levels: {
    primary: {
      cause: "Zenobia had seized Egypt and a broad portion of the Levant, so Aurelian marched eastward in 272 to recover those provinces for the imperial government.",
      what: "He shattered the Palmyrene field armies at the Orontes town and at Emesa, then invested the desert capital until Roman hands captured her beside the Euphrates.",
      consequence: "That surrender restored Egypt and the Levant to imperial rule. A rising in 273 ended when troops destroyed the desert capital.",
    },
    secondary: {
      cause: "Septimia, acting for the boy Vaballathus, occupied the Nile valley in 269 and much of Asia Minor, then proclaimed a breach with the old suzerain. The man who had worn the purple since 270 left Anatolia in the warm months of 272 to extinguish that separate court.",
      what: "Wins at the city now called Antakya and at the city now called Homs cleared the approach. The oasis was shut tight. The queen and her boy tried to slip away, and troops stopped the pair short of a river crossing. Townspeople begged a truce, and the place yielded.",
      consequence: "Rome’s clerks again governed the Nile and the Syrian districts after the submission. A fresh outbreak in 273 was crushed and the oasis town was ruined. Later notices split on her end: a procession in 274, or death along the highway toward Italy.",
    },
    university: {
      cause: "The assassination of Odaenathus in 267 left a minor heir of a client kingdom and a mother who would not remain subordinate. Catalogues of the reign place the taking of Egypt in 269 or 270 and the assumption of full imperial titles in the spring of 272, immediately before the collapse of that year. The territorial fact is a separate eastern court stretching to the Nile, not a border raid. Only the boast that she was a new Cleopatra is marked uncertain on the reign-list. Ancient chronology is firm on the break with Rome and soft only on honorifics.",
      what: "The operational sequence is Antioch, then Emesa, then the desert city. Modern identifications equate the first with Antakya and the second with Homs, but the ancient notices already order the two defeats before the siege. Capture came on the eastern bank of the Euphrates, after soldiers stopped the flight, and the citizens then sued for peace. Zosimus is the narrative spine for the pursuit. No month or day is known for the surrender, so the year stands alone.",
      consequence: "Roman control of Egypt and the Levant dates from 272. The demolition belongs to 273, when a second revolt was put down and the city was wrecked. The queen’s end is a real split among ancient authors. Zosimus has her die on the journey, the Historia Augusta places her in exile at Tibur, and Malalas has her killed after the triumph. A modern summary allows either a place in the procession of 274 or starvation on the way to Rome. Those variants do not move the year the city fell.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Emesa",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Zenobia",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://www.livius.org/articles/person/zenobia/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A queen in a far city had taken wide lands from Rome. The ruler came to win them back.",
    what: "He beat her soldiers, then shut her city in. She tried to flee and was caught.",
    consequence: "Her people unbarred the doors. Egypt and the nearby lands were Roman again.",
  },
};

export const antioch_272: EraEvent = {
  id: 'antioch_272',
  date: '0272',
  precision: 'year',
  title: 'Battle of Antioch (272)',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire', 'Palmyrene Empire'],
  figures: [],
  note: "The order and the place of the two pitched actions of this season are shared, but no account gives a month or day, and the strength figures differ by an order of magnitude, so the counts are named as one reckoning’s in the higher tellings. The town is not the battle’s subject: the field outside it is, and the point sits on the modern name both accounts print.",
  mapNote: "The battle in the plain below the town on the Orontes in 272, the first of the two pitched actions that opened Aurelian’s road to Palmyra; the point sits on Antakya, the modern name printed by both accounts.",
  levels: {
    primary: {
      cause: "Aurelian had beaten the Palmyrene field armies in the open country and had to drive the queen’s supporters out of the Levant before he could reach her capital in the desert.",
      what: "In 272 the emperor caught the Palmyrene army in the plain below the town on the Orontes and drove it off, and its remnants fell back eastward towards Emesa and the desert city behind them.",
      consequence: "The road south was open, the field army had lost its anchor, and Aurelian was free to move on the next town and then into the waterless country beyond.",
    },
    secondary: {
      cause: "Zenobia’s generals had held the province of Egypt and a large part of Asia Minor, and her army covered the Orontes line, the natural barrier between Cilicia and the Levant. Aurelian’s march through the pass of Issus put him on the northern side of that line, and the town on the Orontes, modern Antakya, had to be cleared before he could follow the retreating army south; he had to move fast, for a long pause would give Palmyra time to hire horse from the steppe and the Arab villages.",
      what: "Antioch is the hardest battle of the campaign to describe, for the accounts are brief and their numbers extravagant. The emperor brought his column down from the Cilician Gates and gave battle in the open ground below the town; the Palmyrene infantry stood, the hired cavalry did not, and the defeated army withdrew in order through Emesa to its own capital, where the queen’s troops and the town’s own militia rallied. One reckoning puts the whole Palmyrene host at over a hundred thousand men, a figure that belongs to the tellers rather than to the record.",
      consequence: "The loss of the Orontes line cost Zenobia the initiative: she was forced to fight a second battle at Emesa on ground of her own choosing and lost that too, and the retreat that followed ended at the walls of Palmyra. No pursuit is described on this day and the town itself was not stormed, so the battle’s importance lies in the road it opened rather than in anything taken from the enemy.",
    },
    university: {
      cause: "The campaign is best read as a logistics race. The Palmyrene position rested on the grain of the province of Egypt and on the heavy cavalry of the steppe villages; Aurelian’s rested on the mobility of the Illyrian legions and on the fleet that could land supplies along the coast road. Once the Cilician Gates and the pass of Issus were secure, the Orontes plain was the natural place to force the issue, since there the two armies’ lines of communication met the ground. Antioch itself, the great city of the east, had welcomed the emperor’s advance, and the field battle outside it decided nothing about the town’s allegiance.",
      what: "The topography is better than the narrative: the engagement is placed at Antioch, printed in the older sources and in the modern one as Antakya, with the Palmyrene line falling back along the Orontes to Emesa, the modern Homs. The sources differ sharply in their numbers, one giving well over a hundred thousand men under arms for the Palmyrene side against a far smaller Roman force, and the detail of a decisive cavalry action is more likely an inference from the pattern of the campaign than a description of the field. The sequence of the three actions in this season is not reported the same way by every writer.",
      consequence: "Antioch is the hinge of the campaign in operational terms, though Emesa carries the reputation. The Palmyrene field army was beaten in two actions within a few weeks, and the steppe cavalry that was the city’s arm could not recover from the loss of its bases in the Levant. What followed was the end of the separate eastern kingdom: the desert city capitulated, its queen was taken, and the province of Egypt returned to the government under a prefect who did not marry an emperor’s daughter again. The battle is a reminder that in this period a single season of marching could unwind twenty years of client kingship.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Emesa",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Zenobia",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Zenobia’s fighters still guarded a riverside stronghold. Rome’s ruler had to push them aside first.",
    what: "He met that host on flat ground outside the walls. His fighters sent the rest running.",
    consequence: "The way onward lay clear. He could press on into the arid waste.",
  },
};

const antioch272Place: EraLine = {
  id: 'antioch_272_place',
  name: 'Antioch',
  from: '0272',
  to: '0272',
  domain: 'land',
  mover: 'Roman Empire',
  summary:
    'In 272 Aurelian beat the Palmyrene field army in the plain below the great city of the Orontes, opening the road south to Emesa and the desert beyond.',
  waypoints: [{ name: 'Antioch', lat: 36.2036546, lng: 36.1637648 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Emesa', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Zenobia', publisher: 'Britannica' },
  ],
};

const palmyra272March: EraLine = {
  id: 'palmyra_272_march',
  name: 'Antioch to Palmyra',
  from: '0272',
  to: '0272',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Empire',
  summary:
    'The campaign season of 272: two pitched battles at Antioch and Emesa drove the Palmyrene army back to its own capital, which Aurelian invested and took.',
  waypoints: [
    { name: 'Antioch', lat: 36.2036546, lng: 36.1637648 },
    { name: 'Emesa', lat: 34.7333334, lng: 36.7166667 },
    { name: 'Palmyra', lat: 34.5526608, lng: 38.259261 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Emesa', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Zenobia', publisher: 'Britannica' },
  ],
};

export const masada_73: EraEvent = {
  id: 'masada_73',
  date: '0073',
  precision: 'year',
  title: 'Masada, the last stronghold, falls',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire', 'Judaean rebels'],
  figures: [],
  note: "The year is given differently by the two accounts and the card keeps the lower one. World History Encyclopedia assigns the siege to 73 CE and dates the revolt itself 66 to 73 CE; Wikipedia’s article on the siege prints 72 CE in one place in its account of the camps and 73 to 75 CE elsewhere, and its infobox places the assault ramp in 72 CE. World History Encyclopedia allows 74 CE for the fall once. Josephus, whose Jewish War is the only account of the last days, was not an eyewitness to them, and modern debate continues over the number of 960 dead he reports; excavation under Yigael Yadin from 1963 traced the camps and the ramp he describes but found little trace of the mass deaths.",
  mapNote: "The point sits on the plateau of Masada, the flat-topped rock above the south-western shore of the Dead Sea, where the Roman camps are still traced below the wall.",
  levels: {
    primary: {
      cause: "Jerusalem fell to Rome in 70 CE and the last Jewish rebels held the fortress of Masada, high on a plateau far from water in the Judean desert.",
      what: "A Roman governor brought a legion with auxiliaries and captives, ringed the rock with a wall, and raised a great ramp of earth against its western face.",
      consequence: "When the wall was breached the defenders were found dead by their own hands, and Rome could say no rebel stronghold was left in the province.",
    },
    secondary: {
      cause: "Jewish rebels had held Masada since 66 CE, when a band seized the stores there and drove out its small guard. Herod had made the plateau a refuge with granaries, cisterns and palaces, so a handful of men could live on it for years. After Rome took Jerusalem in 70 CE and burned the Temple, resistance survived only in a few strongholds, and the Sicarii on the rock raided neighbouring villages for food.",
      what: "Lucius Flavius Silva, the Roman governor, brought the Tenth Legion with auxiliaries and Jewish prisoners, some thousands of fighting men against about 960 people on the rock. The Romans built a line of camps joined by a wall that sealed every path, then piled half a million tons of earth into a ramp against the western face, where a natural spur of bedrock gave the mound a core. The defenders made no attempt to strike at those works, as they had done at other sieges of the war.",
      consequence: "Fire destroyed the timbers of the Roman breach and the siege was over; those inside died by their own hands, according to Josephus, and only two women and five children were found alive. Rome had taken its last stronghold in Judaea, and the historian Edward Luttewak has suggested the effort was meant as a warning to anyone thinking of rebellion.",
    },
    university: {
      cause: "Masada had been a Hasmonean refuge and was built out heavily by Herod the Great, who walled the plateau and cut cisterns from its rock, with storehouses and palaces, in part as a retreat for himself and his family. A band of Sicarii took it during the revolt against Rome in 66 CE, and after Jerusalem fell in 70 CE the community there, with families and people who had fled to it, was the last to hold out; Eleazar ben Ya’ir is named as their commander. Raids on En Gedi, recorded by Josephus, show the garrison lived partly on plunder.",
      what: "The governor Lucius Flavius Silva arrived with Legio X Fretensis, auxiliary units and Jewish captives, reckoned at some 15,000 people and perhaps 8,000 to 9,000 combatants, against 960 occupants. A line of camps has been traced outside a circumvallation wall enclosing the plateau. A ramp of earth and timber, half a million tons moved, was raised against the western face on a bedrock spur; a battering ram breached the wall and fire consumed it. Josephus, who had served with the Romans and wrote the Jewish War, records no counterattack during the works, unusual among his sieges, and was not present for the last scene, so the speech and the mass death he reports carry the usual source-critical problems.",
      consequence: "Judaea was pacified, the Tenth Legion garrisoned Jerusalem, and the revolt ended as a military event, though the province had already lost its Temple. Josephus’ account of 960 dead became a durable story of refusal, read very differently by later nationalists, by scholars sceptical of the numbers, and by archaeologists whose excavations under Yigael Yadin from 1963 matched his description of the camps and the ramp while finding little trace of the mass deaths. UNESCO listed the site in 2001.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Masada",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/concept/roman-jewish-wars/roman-jewish-wars-6/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Jerusalem had already fallen. A last band of rebels clung to a desert rock.",
    what: "The governor built a wall around the rock. His men heaped a dirt slope on the west side.",
    consequence: "The breach found the defenders already dead. Rome claimed no rebel fort was left.",
  },
};

const masada73Place: EraLine = {
  id: 'masada_73_place',
  name: 'Masada',
  from: '0073',
  to: '0073',
  domain: 'land',
  mover: 'Roman Empire',
  summary:
    "The Roman governor Lucius Flavius Silva sealed the plateau of Masada with camps and a circumvallation wall and raised a siege ramp against its western face in 73 CE.",
  waypoints: [{ name: 'Masada', lat: 31.3156403, lng: 35.3538943 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Masada', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/masada/', publisher: 'World History Encyclopedia' },
  ],
};

export const rome_410: EraEvent = {
  id: 'rome_410',
  date: '0410-08-24',
  precision: 'day',
  title: 'Alaric sacks Rome',
  kind: 'invasion',
  fronts: ['italy'],
  countries: ['Western Roman Empire', 'Visigoths'],
  figures: ['alaric_i'],
  note: "The day is 24 August 410. Allies inside the capital are said to have opened the way in, while the Salarian entrance is also ascribed to treachery or to hunger. The city had not been taken by a foreign enemy for nearly 800 years. A modern estimate of perhaps 40,000 soldiers is not a count made at the time. Alaric died later in 410 as his people marched on, having given up a plan to cross to Africa.",
  mapNote: "The point is Rome, which Alaric’s Visigoths entered from within on 24 August 410 and held and plundered for three days.",
  levels: {
    primary: {
      cause: "The Visigothic leader, within the empire by an earlier settlement, quarrelled with Honorius when talks over territory and rations failed, and he directed his host toward the capital.",
      what: "On 24 August 410 confederates within the walls let the Visigoths enter. They held the capital through the following nights, removed portable wealth, and spared most inhabitants.",
      consequence: "The capital had not fallen to a foreign enemy for nearly eight hundred years, and the occupation was received across the west as the sign of the western empire’s fall.",
    },
    secondary: {
      cause: "From 395 the Gothic chief sought recognition, soil, and provisions from Flavius, the ruler of the west, who kept refusing. A blockade in 408 and another in 409, when the senator Attalus was raised and then stripped of the purple in the summer of that next year, still produced no bargain.",
      what: "He closed on the city a third time. Allies among the citizens unbarred the entrances on the appointed morning. His men remained three days, hauled away goods, set fire to only a few houses, and showed unusual restraint toward the people.",
      consequence: "No outsider had mastered the town for the best part of a millennium. Readers treated the week of plunder as the emblem of imperial collapse. Alaric died later that same year while his people were still on the march, the plan to occupy Africa having been dropped.",
    },
    university: {
      cause: "The sack sits at the end of a failed negotiation, not at the start of an unheralded raid. Alaric had been chief of the Visigoths since 395 and had already surrounded Rome in 408 and again in 409. In the second blockade he proclaimed the senator Attalus, took the title master of both services, and was refused an expedition to Africa. He deposed Attalus in the summer of 410 after talks with Honorius broke down. A meeting arranged near Ravenna miscarried when Sarus attacked the waiting Goths, and Alaric abandoned further bargaining. The political demand throughout was land and supplies, which the western court would not grant.",
      what: "The third investment ended on 24 August 410. Some reports bring the Visigoths through the Salarian entrance by treachery, others by want of food. Another tradition says allies within the capital opened the way that day. The troops then occupied the city for three days, plundered it, treated the inhabitants humanely, and burned only a few buildings. The date, the duration, and the limited burning are secure. The motive for the opening is not, so the event is an entry from within.",
      consequence: "No foreign enemy had taken Rome for nearly eight hundred years, and August 410 was received as the symbol of the western empire’s fall. The court was not extinguished that week: Honorius remained the emperor with whom Alaric had failed to settle. Alaric died in 410 while the Visigoths marched on, having given up the African plan. A figure of perhaps 40,000 soldiers is a modern estimate, not a contemporary roll. The durable fact is the three-day occupation and the shock of a capital entered from within.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Sack_of_Rome_(410)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Alaric",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Alaric’s people wanted land and food. The emperor in Ravenna would not agree.",
    what: "Friends inside the city unbarred a doorway. The visitors stayed three days and took treasure.",
    consequence: "No outside army had seized that city for ages. Many heard the news as a world turned over.",
  },
};

const rome410Place: EraLine = {
  id: 'rome_410_place',
  name: 'Rome',
  from: '0410',
  to: '0410',
  domain: 'land',
  mover: 'Visigoths',
  summary:
    "In August 410 the Visigoths under Alaric were admitted inside the walls of Rome by men within, held the city and plundered it for three days.",
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Rome_(410)', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Alaric', publisher: 'Britannica' },
  ],
};

export const carnuntum308: EraEvent = {
  id: 'carnuntum_308',
  date: '0308',
  precision: 'year',
  title: 'The tetrarchy patched up at Carnuntum',
  kind: 'diplomacy',
  fronts: ['danube'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'Both families date the meeting to 308 and both agree Galerius summoned his two predecessors to a Danube town to repair the settlement and forced Maximian from power a second time. One page prints the day, 11 November, which the other does not, so the date is kept to the year. The account of the reigns that precedes the meeting dates the fall of Severus to 306 and the other to 307, a disagreement about an emperor already dead before the meeting, so no year for him is asserted. Ranks given afterwards are shared, Licinius raised and Constantine reduced, but one family counts Licinius among those present and the other names only three rulers, so the gathering is described as a meeting of the senior rulers without a roll. The refounded legionary fortress and its rededicated shrine are drawn from the site article and belong to the town, and no march is drawn between the rulers homes.',
  mapNote: 'Carnuntum, the Danube crossing and legionary town of the Roman province Pannonia Prima, lying at today’s Petronell-Carnuntum in Lower Austria. The meeting and the rededicated Mithraic shrine both belong to the town itself, not to open ground outside its walls.',
  levels: {
    primary: {
      cause: 'The four-ruler system built by Diocletian fell apart. Usurpers seized Rome, and an old emperor came back to claim the throne again. Galerius called a meeting to fix who ruled where.',
      what: 'Senior and junior rulers met at Carnuntum on 11 November 308. Maximian was made to give up power for the second time. Licinius became Augustus in the West, and Constantine was pushed down to caesar.',
      consequence: 'Almost no one accepted the deal. Constantine went on calling himself Augustus anyway. Maxentius kept Italy, and quarrels among the rulers dragged on for another four years.',
    },
    secondary: {
      cause: 'Diocletian and Maximian both laid down power in May 305, and the pairing of two senior with two junior emperors unravelled inside eighteen months. Soldiers at York acclaimed Constantine, while Maxentius, Maximian’s own son, took Rome with praetorian backing and drew his father out of retirement to share the title. Expeditions sent by Galerius to recover Italy both failed, and the western senior emperor Severus died in custody. By late 308 several men claimed imperial rank at once, so Galerius invited the two retired founders to a Danube garrison town to settle who was legitimate.',
      what: 'The gathering opened at Carnuntum, a town of Pannonia Prima standing on the Danube, on 11 November 308. Diocletian came back into public life in person to sit in judgement on his former colleague Maximian, who had taken the purple to back his son. The terms were blunt: Maximian retired permanently, Maxentius was again ruled a usurper, and Constantine dropped back to caesar for a second time. Galerius then raised his old companion Licinius to augustus in the West, handing him Thrace, Pannonia and Illyria together with the task of removing Maxentius.',
      consequence: 'The settlement satisfied hardly anyone who sat through it. Constantine ignored his demotion and put the higher title on his coinage while his colleagues still wrote him down as caesar. Maximinus Daza, angry at being passed over for Licinius, pressed for promotion too, and by 310 five men carried the full rank. Maxentius kept Italy untouched, because Licinius never marched against him. Maximian, still resentful, attempted one final coup at Arles in 310 and was driven to suicide, bringing Constantine into open war with his son.',
    },
    university: {
      cause: 'Tetrarchic authority rested on a fragile fiction: rank flowed from nomination and acclamation rather than heredity, so every abdication reopened the question of who could name a successor. The retirement of Diocletian and Maximian in 305 produced a neat college of four, but the death of Constantius at York in 306 allowed his soldiers to substitute dynastic claim for appointment, while Maxentius, acclaimed by the praetorians in Rome, held the capital and the African grain. Galerius lost both Italian expeditions, and Severus, the augustus he had imposed on the west, died in captivity in 307. What remained was a college with no agreed procedure for settling precedence, so Galerius summoned the retired founders to a Danube town to reassert nomination over acclamation and isolate Maxentius.',
      what: 'The conference of 11 November 308 at Carnuntum, a Danubian legionary town in Pannonia Prima, drew weight from theatre rather than arms: coaxing the aged Diocletian out of private life lent the proceedings a founder’s authority instead of Galerius’ pressure alone. Its resolutions then reversed the facts on the ground. Maximian, who had resumed the purple in 307 beside his son, was compelled to abdicate again and for good; Maxentius, who actually governed Italy, was branded a usurper; Constantine, already styling himself augustus, was demoted a second time to caesar; and Licinius, a companion of Galerius from the Danube, was created augustus of the West with Thrace, Pannonia and Illyria plus a commission against Maxentius. The emperors also rededicated a Mithraic shrine to the absent caesars, a cultic claim of concord struck as the settlement was already breached.',
      consequence: 'Because the arrangement drew its force from the consensus of men whose claims it denied, it failed as a working order almost at once. Constantine treated the demotion as a dead letter, issuing coinage in the style of augustus while Galerius and Licinius still recorded him as caesar; Maximinus Daza, irritated that promotion had gone to Licinius, extracted equal recognition by 310, so the college held five augusti at once, the inflation the meeting meant to prevent. Maxentius survived because Licinius, commissioned to overthrow him, stayed inside his provinces and never crossed the Alps. The last arbitrator vanished with Maximian’s failed coup at Arles in 310 and his death; his son’s quarrel with Constantine was settled by invasion in 312. Carnuntum marks the exhaustion of appointment by retirement and nomination, leaving acclamation by army and dynasty as the operative route to power.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Conference_of_Carnuntum', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Carnuntum', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Galerius', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Maximian', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Shared rule by four men cracked. Grabbers seized Rome, and an old ruler came back.",
    what: "Rulers met on a November day. One man was forced to step down again.",
    consequence: "Almost nobody accepted the bargain. Fights among them lasted four more years.",
  },
};

const carnuntum308Place: EraLine = {
  id: 'carnuntum_308_place',
  name: 'Carnuntum on the Danube',
  from: '0308',
  to: '0308',
  domain: 'land',
  mover: 'Roman Empire',
  summary: 'Carnuntum, a legionary fortress and Danube crossing in Pannonia, was the meeting place where in 308 the senior Roman rulers reset the tetrarchy after the death of one emperor and the usurpation of another.',
  waypoints: [{ name: 'Carnuntum', lat: 48.1141485, lng: 16.8657834 }],
  sources: carnuntum308.sources,
};

export const carthage439: EraEvent = {
  id: 'carthage_439',
  date: '0439-10-19',
  precision: 'day',
  title: 'The Vandals take Carthage',
  kind: 'invasion',
  fronts: ['maghreb'],
  countries: ['Vandal Kingdom', 'Roman Empire'],
  figures: [],
  note: 'Both accounts give the same day, the nineteenth of October in 439, and the same place, the city of Carthage, and both call the attack a surprise. Only the longer account adds what happened next, that the Vandals sacked the city and made it the capital of their kingdom; the shorter account stops at the capture itself and mentions no sacking and no capital. Neither account says the town was taken without bloodshed; the wording is that no war had been declared, which is a different claim. The king’s name is spelled three ways across the sources, and the day is printed as 19 October in one account and Oct. 19 in the other. The longer account also dates the earlier peace that made the position so fragile to 30 January 435, a date the shorter account never prints.',
  mapNote: 'Carthage, the walled city and harbour on the Gulf of Tunis in modern Tunisia, where the Vandal attack of 19 October 439 fell. Shown as one point: both accounts describe the seizure of the city itself, not a march or a field battle away from the walls.',
  levels: {
    primary: {
      cause: 'The Vandals held western North Africa under a treaty of 435, while Rome kept Carthage and its rich grain province.',
      what: 'On 19 October 439 the Vandal king Gaiseric fell on Carthage without any declaration of war and took the city.',
      consequence: 'Gaiseric made Carthage his capital, threw off Roman rule, and built squadrons that dominated the western Mediterranean.',
    },
    secondary: {
      cause: 'A settlement signed on 30 January 435 had split Roman Africa. The emperor Valentinian III retained Carthage together with the small but wealthy proconsular province, while Gaiseric was confirmed in Hippo and six other provinces as a treaty ally. The Vandal king observed the bargain only as long as it suited him. Meanwhile the general Aetius was tied up with troubles in Gaul, so the sea road to Africa lay weakly guarded and the richest grain field still paying the western treasury stood nearly exposed.',
      what: 'The stroke came on 19 October 439, delivered suddenly and without any declaration of war. Wikipedia states plainly that Gaiseric attacked Carthage and took it, then records that the Vandals sacked the city and made it the new capital of their kingdom, adding that this great city ranked third among the cities of the Roman Empire. Britannica describes the same event as a surprise move and stresses its political weight: Roman overlordship was thrown off and imperial power suffered a devastating blow. Neither account narrates a siege or a pitched fight.',
      consequence: 'Carthage became the seat of a barbarian kingdom no western emperor could dislodge. Gaiseric counted the years of his sovereignty from the day of capture and turned its harbours into a base from which the Balearic Islands, Sardinia, Corsica and Sicily were seized. For three decades his was the leading maritime force in the Mediterranean, and in 455 his fleets sacked Rome itself for fourteen days, carrying the spoils back across the sea. A treaty of 442 confirmed Vandal rule over proconsular Africa, Byzacena and part of Numidia.',
    },
    university: {
      cause: 'The arrangement of 30 January 435 was a pause rather than a peace. Valentinian III kept Carthage and the proconsular province, the richest remaining source of grain, tax and shipping oil in the western imperial budget, having already lost ground in Spain and Mauretania; Gaiseric received Hippo and the surrounding provinces in the standing of foederati. Neither side wanted that line for long. A Vandal state that was to survive one king needed a capital, a mint, a harbour and a fleet, and Carthage offered all four at once. The western court, dependent on African grain to subsidise Italy and its army, could not spare the warships to hold the crossing. Once Gaiseric judged the field armies pinned north of the Alps, the treaty simply ceased to answer his purpose.',
      what: 'The sources agree on the manner as well as the day. On 19 October 439 Gaiseric struck Carthage in a surprise move, and Wikipedia records that the assault came without any declaration of war and that he took the city; it further reports a sack and the installation of the city as capital of his realm. Britannica, in wording that runs close to Wikipedia, calls the capture a devastating blow to imperial power and marks the end of Vandal submission. What is missing matters too: no siege, no battle, no list of defenders. The garrison, the fleet and the civilian fortifications of the third city of the empire offered no account worth recording, so the seizure is remembered as a political act rather than a campaign.',
      consequence: 'Whoever held Carthage now commanded the grain, the coin and the harbours of proconsular Africa, and the settlement of 442 forced the western court to recognise Vandal control of that province, Byzacena and part of Numidia. Gaiseric dated his reign from the capture, governed and minted from the city, and assembled what modern scholars call the only barbarian navy of the century, taking the Balearics, Sardinia, Corsica and Sicily and sacking Rome in June 455 for a fortnight. Later reconquest efforts, under Majorian in 460 and the eastern command of Basiliscus in 468, came to nothing. The loss of African revenue crippled the western treasury long before any emperor was formally removed, and the eastern court continued to treat the African question as the key to restoring the west.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Capture_of_Carthage_(439)', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Geiseric', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gaiseric', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Sea raiders already ruled the sunset side by a promise. The distant power still owned the wheat harbour.",
    what: "One autumn day their boss rushed the port. He gave no warning. He seized it.",
    consequence: "He chose the port as his home base. He shook loose from the old masters. His fleets ruled the sunset sea.",
  },
};

const carthage439Place: EraLine = {
  id: 'carthage_439_place',
  name: 'Carthage',
  from: '0439',
  to: '0439',
  domain: 'land',
  mover: 'Vandal Kingdom',
  summary: 'On 19 October 439 the Vandal king Gaiseric fell on Carthage without a declaration of war and took the city, the richest port of Roman Africa.',
  waypoints: [{ name: 'Carthage', lat: 36.8548083, lng: 10.3309924 }],
  sources: carthage439.sources,
};

export const augustodunum350: EraEvent = {
  id: 'augustodunum_350',
  date: '0350-01-18',
  precision: 'day',
  title: 'Magnentius proclaimed emperor at Augustodunum',
  kind: 'succession',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Empire'],
  figures: [],
  note: "The usurper’s life and Encyclopaedia Britannica both place the proclamation at Augustodunum, modern Autun, on 18 January 350, and both say Constans was killed and the west seized. The longer life adds the purple toga at dinner, the death of Constans at Helena, the rout at Mons Seleucus, and suicide at Lyon on 10 August 353. Britannica dates the heavy defeat at Mursa to 28 September 351, calls Magnentius a pagan of German descent, notes officially Christian coinage, and records suicide in Gaul. Its date of 331 for restoring nocturnal sacrifice falls before the reign.",
  mapNote: 'Augustodunum, modern Autun in Saone-et-Loire in eastern France, the city whose banquet hall, garrison and closed roads the accounts describe. One point only, because both accounts put the proclamation there; the pursuit that followed belongs to other places.',
  levels: {
    primary: {
      cause: "Constans, left as sole ruler in the west, was widely disliked. On 18 January 350 soldiers at Augustodunum, now Autun, raised their general Magnentius in his place.",
      what: "The new man was hailed Augustus. He had Constans hunted and killed, and the western provinces passed into his hands.",
      consequence: "Constantius II, who ruled the east, refused to accept the claim. Beaten and driven back into Gaul, Magnentius killed himself rather than be taken.",
    },
    secondary: {
      cause: "A soldier of German descent who had already earned distinction chose a banquet for the announcement. He left the table, returned in a purple gown, and let the guests cheer him as emperor. The town guard was paid, and the gates were shut so the report could not run ahead.",
      what: "Constans, then hunting far off, was caught and killed. In June the usurper crushed Nepotianus at Rome. A short pact with Vetranio on the Danube collapsed, and Constantius later smashed the western field force at Mursa.",
      consequence: "Italy could not be held. Retreat into Gaul ended in suicide to avoid capture, and the brother Decentius hanged himself when the news arrived. The Constantinian house again held both halves of the state.",
    },
    university: {
      cause: "Legitimacy was the whole brief reign. Acclamation in a Gallic town, a Germanic officer replacing a son of Constantine the Great, had to look like a proper elevation. The dinner at which he withdrew and reappeared in the purple is the scene preserved for that morning, and the guests’ shout did the work of an army election. Closing the city bought time before the hunting emperor could hear.",
      what: "Faith is genuinely disputed. He is called a pagan by birth who courted a Senate still attached to older rites by permitting sacrifice at night, yet the coinage stays officially Christian. A Christogram series has led Ramsay MacMullen and others to ask whether that symbol meant exclusive piety in the 350s. A repeal placed in 331 cannot be an act of a reign that opened in 350, so the year is a fault in the chronology and not a law of his rule.",
      consequence: "Mursa, today’s Osijek, wrecked the western field army and drove the war back through Italy. A further rout at Mons Seleucus preceded the end. Suicide at Lugdunum, falling on a sword on 10 August 353, and Decentius’s death by hanging, finished the usurpation. Constantius could then root out remaining followers and rule alone after three hard years.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Magnentius",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Magnentius",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The young ruler of the west was disliked. An officer gathered friends against him.",
    what: "At a feast he stepped out, then returned wearing purple. The guests cheered him ruler.",
    consequence: "He paid the guard and sealed the city. His men caught the old ruler while hunting.",
  },
};

const augustodunum350Place: EraLine = {
  id: 'augustodunum_350_place',
  name: 'Augustodunum',
  from: '0350',
  to: '0350',
  domain: 'land',
  mover: 'Roman Empire',
  summary: 'On 18 January 350 the general Magnentius had himself proclaimed emperor at Augustodunum, modern Autun, and the western empire fought a decade of civil war over it.',
  waypoints: [{ name: 'Augustodunum', lat: 46.9510313, lng: 4.2989478 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Magnentius', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Constans', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Magnentius', publisher: 'Encyclopaedia Britannica' },
  ],
};


/**
 * Emesa, 272: the second and decisive pitched battle of Aurelian’s campaign against the
 * Palmyrene kingdom, linked onto the existing Antioch-to-Palmyra march line at its middle
 * waypoint. Wikipedia 'Battle_of_Emesa' and the Britannica life of Zenobia are both cached;
 * the first carries the general Zabdas, the feigned flight and the numbers credited to
 * Zosimus, the second the order Antioch then Emesa then the siege of the desert capital.
 */
export const emesa_272: EraEvent = {
  id: 'emesa_272',
  date: '0272',
  precision: 'year',
  title: 'Battle of Emesa (272), Zenobia’s army broken',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire', 'Palmyrene Empire'],
  figures: [],
  note: 'Both pages put the battle at Emesa in 272, both set Aurelian against Zenobia, both make it the second pitched battle of the march east after Antioch, and both end with Palmyra invested and surrendered. They differ in what they carry. Only the battle article prints figures, and it attributes them to Zosimus: 180,000 Romans, 60,000 infantry and 5,000 cavalry engaged, 70,000 Palmyrenes, Roman losses unknown and probably light against heavy Palmyrene losses; the queen’s life gives no numbers at all, so the counts and the casualty line rest on one page alone. Zabdas as commander, the feigned retreat, the treasury left at Emesa and the repelled assaults are likewise single-page detail. The pages also disagree about the previous action: the longer article calls it Immae, the shorter one places the first defeat at Antioch, so no name is given here. The queen’s fate after capture is left out, since the longer article calls it unknown while the shorter records a procession at Rome in 274.',
  mapNote: 'Emesa, the modern Homs: the second pitched battle of Aurelian’s march east in 272, fought on open ground where Zabdas posted his heavy cavalry. The defeat ended the field war and opened the road on to Palmyra, which the emperor invested next.',
  levels: {
    primary:
    {
      cause: 'Empress Zenobia had seized Egypt and much of Asia Minor and declared her independence from Rome, so the emperor Aurelian marched east to make her give it back.',
      what: 'In 272 Aurelian met his rivals on a flat plain near Emesa, where their general Zabdas had drawn up his heavy horse. He told his cavalry to pretend to run away; the enemy chased them, broke its order, and was cut down.',
      consequence: 'The beaten army fell back on its own capital, Zenobia fled so quickly that she left her treasury behind, and Aurelian came after her and then began to besiege the city.',
    },
    secondary:
    {
      cause: 'Empress Zenobia’s government at Palmyra had thrown off its dependence on Rome: in 269 it seized Egypt, then conquered much of Asia Minor. Aurelian answered by marching east in 272, and the season became a race to refit. He rested and reinforced his army during a pause in the pursuit, and the same pause let the empress take up residence at Emesa, assemble the remnants of her army and bring in auxiliaries from her allies.',
      what: 'Zabdas, the general who led her forces alongside the empress, had cavalry thought better than the emperor’s in quality and in numbers, and he chose a flat plain near Emesa so that he could use it. Aurelian accepted on that ground and tried the trick of the previous action again, ordering his horse to give way as if fleeing; the heavy riders chased, scattered in the excitement of a win already certain, and the Roman infantry and the Palestinian clubmen killed them.',
      consequence: 'What was left of the Palmyrene field army gave up the plain and fell back on the city that was its capital. Where her earlier retreat from Antioch had been orderly, Zenobia now fled in such haste that the imperial treasury stayed at Emesa. Aurelian invested the town and was pushed back from its walls more than once; the empress slipped out towards the Euphrates, was taken before she could cross it, and her people then asked for peace.',
    },
    university:
    {
      cause: 'The eastern campaign of 272 turns on remounting and time rather than on fortifications. Zenobia’s war effort rested on heavy cavalry whose quality and numbers are reported as superior to the emperor’s, and on open country where that arm could deploy at full stretch; Emesa offered precisely such ground, and Zabdas chose it. Aurelian’s answer was administrative before it was tactical. He spent a pause in the pursuit refitting, while the empress used the same weeks to reassemble broken units and draft auxiliaries from her allies, so the two armies met at Emesa strengthened rather than exhausted.',
      what: 'The engagement reads as a problem in controlling pursuit. The emperor took battle on ground selected for his opponent’s strongest arm and answered weight with movement: a simulated headlong withdrawal, the hope that the heavier horse would break formation in the chase, then closing with foot on dispersed riders. It worked a second time, and the rout became a slaughter. The tally Zosimus hands down gives 180,000 on the Roman side, 60,000 infantry and 5,000 cavalry actually engaged; the Palmyrene strength stands at 70,000, Roman losses unknown and thought light, Palmyrene losses heavy.',
      consequence: 'The strategic weight lay in momentum. After the defeats at Antioch and then Emesa the Palmyrene field army had lost the capacity to fight in the open, and the headlong pullback from Emesa surrendered the imperial treasury along with ground. Palmyra was therefore blockaded rather than relieved: assaults on its walls failed, yet a city with no relief coming had to yield, and the attempt to slip out eastwards ended with the empress seized on the far bank of the Euphrates and her capital asking for terms.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Emesa', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Zenobia', publisher: 'Britannica' },
  ],
  story: {
    cause: "A queen seized Egypt and broke from Rome. The emperor marched east to reclaim it.",
    what: "On a flat plain his riders pretended to run. The foe chased, lost order, and fell.",
    consequence: "Her host fled toward its capital. She dropped the treasure and ran. He followed and began a blockade.",
  },
};


export const verona_402: EraEvent = {
  id: 'verona_402',
  date: '0402',
  precision: 'year',
  title: 'Stilicho traps Alaric in the valleys near Verona',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Western Roman Empire', 'Visigoths'],
  figures: ['flavius_stilicho', 'alaric_i'],
  note: 'Wikipedia dates the battle to June 402, while the companion account of Pollentia has Alaric rallying to fight again in the following year, so the year is treated as certain and the month is not. The road to the battlefield is told two ways: one account has the Goths ambushed in the passes from Gaul into Rhaetia after planning to cross the Rhine, the other has them halted during a northward retreat when Alaric tried to take the city itself. The capture of Alaric’s wife at Pollentia appears only in the World History Encyclopedia account, and that source dates the move of the capital from Milan to Ravenna to 404.',
  mapNote: 'Gothic army trapped in the valleys near Verona in 402 after the retreat from Pollentia; the march runs from Pollentia in Piedmont east to Verona on the Adige.',
  levels: {
    primary: {
      cause: 'Alaric and his Visigoths had overrun northern Italy. They shut the emperor Honorius up in a town. Stilicho hurried back from Gaul with fresh soldiers.',
      what: 'The two armies met near Verona in the summer of 402. Stilicho closed the passes and surrounded the Goths. Alaric broke out with his bravest men and escaped over the Alps.',
      consequence: 'The defeat ended the invasion of Italy. Alaric left for good, and his Goths returned to the Balkans. Rome had bought a few years of peace.',
    },
    secondary: {
      cause: 'Alaric had crossed the Alps into Italy in late 401 and taken the emperor’s court city of Mediolanum, while Honorius himself was driven into a town of Liguria. Stilicho came back from Gaul with reinforcements and forced the Goths to raise the siege and fall back westwards into Piedmont. There the two armies fought at Pollentia in April 402. The Goths lost their baggage but kept their cavalry, marched south on an apparently undefended Rome, and were stopped north of the capital by a subsidy rather than a battle.',
      what: 'The Goths moved north again, crossed the Po and began to plan a crossing of the Rhine into Gaul. Stilicho, informed by spies inside the Gothic camp, treated the subsidy agreement as void and laid an ambush in the mountain passes leading from Gaul into Rhaetia, the route the Gothic army intended to take. The Visigoths were caught in the valleys near Verona and surrounded on all sides, and the fighting took its name from that city. Alaric lost heavily but cut his way out with his bravest men and reformed on a nearby hill.',
      consequence: 'What survived of the Gothic army staggered over the Alps back into Illyricum, and the invasion of Italy was over. Alaric soon accepted terms from Stilicho’s government, returning to imperial allegiance in exchange for a subsidy and a military command. The victories of 402 impressed the Roman public, but they were followed by the usurpation of Constantine III, the loss of Britain, Gaul and Spain, and the execution of Stilicho himself in 408. Alaric crossed the Alps again in 409 and sacked Rome in 410.',
    },
    university: {
      cause: 'The campaign in Italy of 401 to 403 turns on mobility and intelligence rather than on pitched battle. Alaric entered Italy in late 401, crossed the Alps and the Adige, and took Mediolanum before Stilicho could return from Gaul with the legions of Gaul and the recruits he had gathered on the way. The dry season left the rivers of northern Italy too shallow to slow the Gothic march, so the emperor had to be moved to a town of Liguria. Stilicho’s relief of that siege pushed Alaric westward into Piedmont, where he camped near Pollentia and was fought on 6 April 402, a day chosen because the Arian Goths were at worship. The Romans took the train of plunder the Goths had collected in Greece and Italy, and the Alan contingent in Roman service lost its king.',
      what: 'Pollentia settled nothing decisive, and what followed was decided by movement. The Gothic cavalry survived intact; Alaric turned south towards a Rome left open by the celebration of the victory, and was intercepted north of the city, where a subsidy bought his departure. He led his army north across the Po into Gallia Transpadana and began to plan a crossing of the Rhine into Gaul. Stilicho, kept informed by spies within the Gothic camp, considered himself released from the agreement and laid an ambush in the mountain passes running from Gaul into Rhaetia, the route Alaric intended to use. The Visigoths were trapped in the valleys near Verona and surrounded on every side; the engagement is named after the neighbouring city. Gothic losses are reported as heavy, though the king broke through with his bravest men and reformed on an adjacent hill,.',
      consequence: 'The escape preserved both the man and the threat. Alaric withdrew over the Alps into Illyricum with the survivors, then made terms with Honorius’ government, exchanging allegiance for a subsidy and a command, and by 403 the Visigoths were back in the Balkans as a minor problem. Stilicho’s triumph produced celebration in the capital and no durable settlement. Within six years a usurper had taken Britain, Gaul and Spain, a second great invasion from the north had been turned aside only at great cost, and Stilicho himself was executed in 408. With him went the only policy that had kept Alaric supplied and outside Italy; the Gothic king crossed the Alps in 409 and sacked Rome in 410, an event no contemporary generation expected.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Verona_(402)', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pollentia', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20260509225954/https://www.worldhistory.org/Stilicho/', publisher: 'World History Encyclopedia' },
  ],
  story: {
    cause: "Wild riders flooded the north and trapped a boy ruler. A helper raced home with new fighters.",
    what: "They clashed by a valley town in warm weather. The helper shut the gaps. The boldest burst across high peaks.",
    consequence: "The raid on the land stopped. The riders went home to eastern hills. The city gained quiet seasons.",
  },
};

export const verona402March: EraLine = {
  id: 'verona_402_march',
  name: 'Pollentia to Verona',
  from: '0402',
  to: '0402',
  domain: 'land',
  routeKind: 'march',
  mover: 'Visigoths',
  summary: 'Retreat of the Gothic army from Pollentia in Piedmont east to Verona on the Adige, April to June 402. Stilicho shadowed the march, blocked the passes out of Italy and closed on the Goths in the valleys below the city, where the fighting took the city’s name.',
  waypoints: [
    { name: 'Pollentia', lat: 44.6828984, lng: 7.8948821 },
    { name: 'Verona', lat: 45.4384958, lng: 10.9924122 },
  ],
  sources: verona_402.sources,
};


export const florentia_406: EraEvent = {
  id: 'florentia_406',
  date: '0406',
  precision: 'year',
  title: 'Stilicho relieves Florentia and destroys Radagaisus',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Western Roman Empire', 'Goths'],
  figures: ['flavius_stilicho'],
  note: 'Wikipedia dates the invasion to late 405 and the first half of 406 and gives the execution as 23 August 406, while the companion account puts the capture and execution in August of 406; the day is printed by only one of them, so the card stays at the year. Florentia is named for the fighting by both, and the modern city of Florence is given in parentheses by the World History Encyclopedia. The hills of Fiesole, 8 km off, are named by only one of them, so the redoubt where the king was caught is not marked separately. The strength figures, and the claim that the blockade cost a third of the Gothic force, appear in the Wikipedia article alone, and that article calls the invaders Goths where the other calls them Ostrogoths under a Gothic king.',
  mapNote: 'Florentia, later Florence, is the bridgehead town the Gothic invasion blockaded and Stilicho relieved in 406.',
  levels: {
    primary: {
      cause: 'A Gothic king named Radagaisus brought a huge force into northern Italy from the north. Rome had no army near at hand, so the invaders had the country to themselves for months.',
      what: 'Stilicho gathered what soldiers he could, with Gothic and Hunnic auxiliaries, and came up to Florentia, the town later called Florence. The invaders had blockaded the place when the Roman army arrived.',
      consequence: 'The blockade was broken and Radagaisus fled into nearby hills, where he was caught. He was put to death in 406, and many of his fighters were drafted into the Roman army.',
    },
    secondary: {
      cause: 'His earlier career and ultimate origins are unknown. He was pressed westward by the Huns, and his invasion did not pass through the Balkans, which suggests it began further north. Coin hoards buried by residents who knew an invasion was coming trace a route through southeastern Noricum and western Pannonia. His following was large: perhaps 20,000 fighting men, with families and other noncombatants bringing the total close to 100,000. Italy could at first answer with only thirty numeri, about 15,000 men, so the invader had the north of the peninsula to himself while Rome mobilised.',
      what: 'Relief came as a concentration. Stilicho pulled together thirty numeri of Italy, about 15,000 men, and added Gothic auxiliaries under Sarus and Hunnic riders under Uldin, a coalition he had little choice about making. By then Radagaisus had reached Florentia, a bridgehead community, and had blockaded it. The Roman army arrived while the town was approaching surrender, relieved it, and turned the blockade into a battle. No less than a third of the Gothic troops and their allies were killed there, and the king fell back into the hills of Fiesole, about 8 km away.',
      consequence: 'Fiesole was the end of the affair. Radagaisus abandoned his own followers, tried to escape, and was taken alive. He was executed on 23 August 406, a public death for a man who had had the north of Italy to himself for six months. The victors then drafted some 12,000 of his higher-status fighters into the Roman army, absorbing the manpower they had just fought rather than destroying it, while others were sold into slavery. Stilicho had saved Italy by borrowing Huns and Goths, and the method fed the resentment that later destroyed him.',
    },
    university: {
      cause: 'The invasion of 405 and 406 exposes the arithmetic of the western Roman field army after the Gothic war that had just ended in Italy. Stilicho had committed the Italian garrisons against Alaric, and the force he could raise against Radagaisus is reported as thirty numeri, about 15,000 men, drawn from an Italian field army already stretched. Against that stood a Gothic following of perhaps 20,000 fighters accompanied by families and noncombatants, a migration in arms approaching 100,000 people, whose route through southeastern Noricum and western Pannonia is traced from buried coin hoards. That the incursion did not pass through the Balkans suggests a northern assembly point under Hunnic pressure, which also explains the Huns in Roman service.',
      what: 'The campaign is a study in improvised coalition and interior lines. The Roman response combined the thirty numeri of Italy with Gothic foederati under Sarus, and Hunnic riders under Uldin, so the fighting was settled by barbarian arms as much as Roman ones. Radagaisus chose Florentia, a bridgehead community, and blockaded it; the besiegers lost no less than a third of their own troops and allies there. Stilicho arrived before the town capitulated, relieved it, and forced the Gothic king back into the hills of Fiesole, 8 km distant, where formation counted for little. The terrain and the collapse of Gothic cohesion, rather than any tactical masterpiece, finished the business.',
      consequence: 'The settlement after the fighting matters more than the fighting. Radagaisus was executed on 23 August 406, and the victors drafted about 12,000 of his higher-status fighters into the Roman army, converting the men who had invaded Italy into recruits while the rest dispersed or were sold into slavery in such numbers that the slave market briefly collapsed. The episode set the pattern of the next decades: the west relied on barbarian arms to defeat barbarian arms and absorbed survivors rather than destroying them. His dependence on Huns and Goths became evidence of treason in the argument at the imperial court, and his removal left nobody who had kept both Alaric and the northern tribes outside Italy.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Radagaisus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20260509225954/https://www.worldhistory.org/Stilicho/', publisher: 'World History Encyclopedia' },
    { url: 'https://en.wikipedia.org/wiki/Florence', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "A foreign chief led a giant crowd down from above. Nobody nearby was ready for a long while.",
    what: "A helper collected men and extra riders. He reached a shut settlement while it was ringed.",
    consequence: "The ring broke. The chief ran to neighbouring slopes, was seized, and slain. Crowds of his men entered service.",
  },
};

export const florentia406Place: EraLine = {
  id: 'florentia_406_place',
  name: 'Florentia, 406',
  from: '0406',
  to: '0406',
  domain: 'land',
  mover: 'Goths',
  summary: 'Gothic invasion force under Radagaisus in northern Italy, 405 to 406, closing on the bridgehead community of Florentia and blockading it until the Roman army under Stilicho relieved the town.',
  waypoints: [
    { name: 'Florentia', lat: 43.7697955, lng: 11.2556404 },
  ],
  sources: florentia_406.sources,
};

export const rome455: EraEvent = {
  id: 'rome_455',
  date: '0455-06',
  precision: 'month',
  title: 'Gaiseric sacks Rome',
  kind: 'invasion',
  fronts: ['italy'],
  countries: ['Western Roman Empire', 'Vandals'],
  figures: ['gaiseric'],
  note: 'Wikipedia dates the sack from 2 to 16 June 455 and says the Vandals looted the city for two weeks. Britannica dates the capture and plundering to June 455 and does not print those days. Petronius Maximus, the broken betrothal, and the sailing from Carthage are on the battle page. Both name Gaiseric, the Vandals, and the plunder of Rome in that June.',
  mapNote: 'Rome is the city Gaiseric captured and plundered in June 455. He already held Carthage, so the mark sits on the capital he took, not on a road from Africa.',
  levels: {
    primary: {
      cause: 'Gaiseric, king of the Vandals and the Alans, held Roman Africa from Carthage after the treaty of 442.',
      what: 'In June 455 the Vandal king captured Rome and his men plundered the city.',
      consequence: 'The old capital was left stripped, and the African kingdom he already ruled was not given back.',
    },
    secondary: {
      cause: 'A treaty in 442 had named the Vandals masters across a wide stretch of Roman Africa, with Carthage as the harbour from which their king could put ships to sea. That African base, not a first landing, is what stood behind the voyage to Italy.',
      what: 'June 455 is the month of the capture. Rome was entered and plundered, valuables were stripped from the city, and residents were taken away with the loot. The month, the taking of the city, and the plundering are the raid itself.',
      consequence: 'Nothing in the sack restored Africa to imperial control. The king kept the kingdom based on Carthage, and the capital he had stripped stayed the proof of how far those ships could reach, take a city, and cross back over the sea.',
    },
    university: {
      cause: 'By the time ships left Africa for Italy, Vandal power was already a settled kingdom rather than a migrating band. The treaty of 442 had recognised their mastery over the proconsular province and neighbouring districts, and Carthage was the city they held. Gaiseric, king of the Vandals and the Alans, therefore brought against Rome a state that already possessed land, a capital, and a reason to cross the sea. The raid belongs to that established power.',
      what: 'The action in June 455 was a capture followed by plundering. Rome was taken, stripped of valuables, and made to give up residents who were carried off. Days inside that month, the quarrel over a marriage, and the emperor who failed to hold the walls are not required for the course of the raid. What the taking contains is the entry, the loot, and the departure with what the city yielded.',
      consequence: 'Africa did not change hands because Rome had been plundered. Carthage remained the Vandal seat, and the June raid became the exploit attached to the king who ruled from there. The western capital carried the loss. The African kingdom carried the spoils, and the proof that its ships could reach Italy and come home again. Later memory dated his fame from that month in 455.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Rome_(455)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gaiseric', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Following a 442 peace agreement, Gaiseric governed North Africa. His Vandal and Alan followers obeyed him.",
    what: "Gaiseric’s warriors seized Rome during June 455. Raiders ransacked buildings and carried off priceless treasures.",
    consequence: "Rome stood looted and impoverished. Gaiseric kept full control of his North African realm.",
  },
};

export const gaiseric: EraFigure = {
  id: 'gaiseric',
  name: 'Gaiseric',
  role: 'King of the Vandals and Alans',
  country: 'Vandals',
  allegiance: 'Vandals',
  note: 'The day span 2 to 16 June, and the claim that the loot took two weeks, are on the battle page. Britannica and the life of Gaiseric give June 455 for the capture and plundering, the reign 428 to 477, the death at Carthage, and the defeats of Majorian in 460 and Basiliscus in 468.',
  story: 'He seized the African city and beat Majorian and Basiliscus. His son Huneric succeeded him.',
  bio: {
    primary: 'Gaiseric, king of the Vandals and the Alans from 428 to 477, took Roman Africa, plundered Rome in June 455, and died at Carthage.',
    secondary: 'Gaiseric ruled the Vandals and the Alans from 428 until his death in 477. He conquered a large part of Roman Africa, captured Carthage, and in June 455 carried out the plunder of Rome. He then defeated Majorian in 460 and Basiliscus in 468. His son Huneric succeeded him.',
    university: 'The kingship of Gaiseric runs from 428 to 477, and it is the reign in which the Vandals and the Alans became masters of Roman Africa. Carthage was the capital he took and the city in which he died. June 455 brought the capture and plundering of Rome, the exploit for which the reign was famous. Two later Roman efforts to overthrow him, Majorian’s in 460 and that of Basiliscus in 468, both failed. Huneric, his son, followed him on the throne. The life that those deeds make is an African king who struck the old capital and kept his kingdom.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Geiseric', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Gaiseric', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const rome455Place: EraLine = {
  id: 'rome_455_place',
  name: 'Rome',
  from: '0455-06',
  to: '0455-06',
  domain: 'land',
  routeKind: 'site',
  mover: 'Vandals',
  summary: 'In June 455 Gaiseric’s Vandals captured Rome and plundered the city.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: rome455.sources,
};

export const naissus269: EraEvent = {
  id: 'naissus_269',
  date: '0269',
  precision: 'year',
  title: 'Claudius II defeats the Goths at Naissus',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Roman Empire', 'Goths'],
  figures: ['claudius_ii'],
  note: 'Britannica dates a Gothic defeat near Naissus to 269 and credits Claudius II. Livius records a decisive victory over the Visigoths at Naissus in 269 in the deeds of that emperor. The battle page allows 268 or 269 and leaves the command between Gallienus and Claudius II. The year used here is 269. Niš is the modern name given for Naissus. The day of Claudius’s birth and the brief reign of Quintillus stay out of the battle.',
  mapNote: 'Niš, in Serbia, is the modern name of Naissus, where Claudius II destroyed a Gothic force in 269. The mark is that city in Moesia.',
  levels: {
    primary: {
      cause: 'Claudius II, emperor from 268, faced a Gothic invasion of the Balkans.',
      what: 'In 269 he destroyed a vast Gothic force near Naissus, the city now called Niš, in Moesia.',
      consequence: 'The Gothic invaders of the Balkans were beaten, and the victory gave Claudius the name Gothicus.',
    },
    secondary: {
      cause: 'The middle of the third century had left the Danube and the Balkan provinces open to migrating Goths. Claudius, an officer who took the throne in 268, made their defeat the main work of his short reign in those provinces.',
      what: 'Near Naissus, modern Niš in Serbia, he broke a vast migratory host in 269. The fight is remembered as a decisive Roman success against those invaders, and it was fought in Moesia rather than on the Italian side of the empire.',
      consequence: 'Gothic pressure on the Balkan frontier was smashed in that battle. The emperor’s surname Gothicus records the victory, and the threat those migrants posed inside his own territories was lifted for what remained of the reign. He died of the plague at Sirmium in 270.',
    },
    university: {
      cause: 'Claudius II came to the purple in 268, in a generation when tribal invasion had already wasted much of the Roman world. His authority ran in the central territories, and the Balkans were the country he could actually defend. A Gothic migration into that country was therefore his war, not a distant frontier he could ignore. The reign was brief, and this was the campaign that filled it.',
      what: 'The destruction of that migratory force took place near Naissus, the city now called Niš, in Moesia, in 269. Ancient and modern names meet on the same town. The result was a decisive defeat of the Gothic invaders, the achievement for which the emperor was called Gothicus. Who else stood on the Roman side, and whether a neighbouring year has also been proposed, do not change the place, the people beaten, or the year this victory carries.',
      consequence: 'The Balkans, rather than a recovered west, were what the victory secured. A vast Gothic host had been destroyed near Niš, and the emperor’s own territories were cleared of that migration. The name Gothicus is the public memory of the battle. His reign ended soon afterwards, but the defeat of those invaders remained the deed for which the short reign was known. That surname outlived the campaign.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Naissus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Claudius-II-Gothicus', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://www.livius.org/articles/person/claudius-ii/', publisher: 'Livius' },
  ],
  story: {
    cause: "Raiders from Gothia swept across the Balkans. Newly crowned Emperor Claudius marched out in 268.",
    what: "In 269, Roman legions wiped out huge Gothic hosts. The battle raged near modern Niš in Moesia.",
    consequence: "Balkan raiders retreated in defeat. Grateful Romans honoured Emperor Claudius with the title Gothicus.",
  },
};

export const claudiusIi: EraFigure = {
  id: 'claudius_ii',
  name: 'Claudius II',
  role: 'Roman emperor',
  country: 'Roman Empire',
  allegiance: 'Roman Empire',
  note: 'Livius gives the birth as 10 May 214 and puts Quintillus, his brother, between Claudius and Aurelian. Britannica gives May 214, death at Sirmium in 270 of the plague, and succession by Aurelian, without the intervening name. The battle page still allows Gallienus as the commander in 268 or 269.',
  story: "Gothic fighters were smashed at Naissus in 269. Disease at Sirmium ended him the next year.",
  bio: {
    primary: 'Claudius II, Roman emperor from 268 to 270, destroyed a Gothic force at Naissus in 269 and died of the plague at Sirmium in 270.',
    secondary: 'Born in May 214, Claudius II took the throne in 268 after Gallienus was killed. In 269 he won a decisive victory over the Goths at Naissus. The plague killed him at Sirmium in 270. Aurelian held the empire after that death.',
    university: 'Claudius II belongs to the short imperial generation of 268 to 270. A birth in May 214, a proclamation once Gallienus had been killed, and a reign measured in two years are the frame. Inside that frame the public deed is the Gothic defeat at Naissus in 269, the victory that attached the name Gothicus to the emperor. The end is the plague at Sirmium in 270. Aurelian is the ruler who held the empire afterwards. The life is that span, that battle, and that death.',
  },
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Claudius-II-Gothicus', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://www.livius.org/articles/person/claudius-ii/', publisher: 'Livius' },
  ],
};

export const naissus269Place: EraLine = {
  id: 'naissus_269_place',
  name: 'Naissus',
  from: '0269',
  to: '0269',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In 269 Claudius II destroyed a Gothic force near Naissus, the city now called Niš.',
  waypoints: [{ name: 'Naissus', lat: 43.3211301, lng: 21.8959232 }],
  sources: naissus269.sources,
};

export const betar135: EraEvent = {
  id: 'betar_135',
  date: '0135',
  precision: 'year',
  title: 'Bar Kokhba is slain at Bethar',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire', 'Judaea'],
  figures: ['bar_kokhba', 'julius_severus', 'hadrian'],
  note: 'Britannica dates the revolt 132 to 135 and says Bar Kokhba was slain at Bethar, a fortress southwest of Jerusalem, after the city had fallen. Wikipedia dates the revolt 132 to 136, with the main phase ending in the summer of 135, and says the stronghold of Betar fell in 135 when Simon bar Kokhba was killed. The village of Battir is named only on the Wikipedia page, so no point is marked. Aelia Capitolina and a ban on circumcision are not stated alike.',
  levels: {
    primary: {
      cause: 'In 132 Jews in Judaea rose against Roman rule under Bar Kokhba, after years of clashes with Rome.',
      what: 'Hadrian’s plan for a Roman colony on the site of Jerusalem fed the revolt, which Roman forces then crushed.',
      consequence: 'In 135 Jerusalem had fallen, and Bar Kokhba was slain at Bethar, the fortress southwest of the city.',
    },
    secondary: {
      cause: 'Judaea had lived through clashes between Jews and Romans before the outbreak became a war. In 132 those clashes turned into open rebellion, and Bar Kokhba stood at the head of it against the empire that still held the province.',
      what: 'The emperor Hadrian meant to plant a Roman colony where Jerusalem stood, and that intention sat among the causes of the rising. Julius Severus then directed a Roman campaign whose weight the rebel armies in the field could not match.',
      consequence: 'The war closed in 135. Jerusalem fell first, and the fortress of Bethar, southwest of the city, fell after it. Bar Kokhba was killed there, and the rebellion he had led in Judaea was finished. Roman rule in the province resumed.',
    },
    university: {
      cause: 'The rebellion of 132 was the last great Jewish rising against Rome in Judaea, and it grew out of clashes that had already run for years. Bar Kokhba became its leader. Hadrian’s intention to found a Roman colony on the site of Jerusalem gave the revolt a centre it could not ignore. The province, the year, and that imperial plan are the setting of the war.',
      what: 'Roman method, under the general Julius Severus, proved heavier than the rebel armies. Towns were reduced in turn. Jerusalem fell, and the last fortress was Bethar, southwest of that city, where Bar Kokhba himself was slain. The fighting that matters for the end of the war is that pair of falls, the city and then the fortress, in the hands of a general the rebels could not outlast.',
      consequence: 'By 135 the rebellion had been crushed. Bar Kokhba was dead at Bethar, Jerusalem was no longer a rebel seat, and Judaea’s rising was over. Reports of a ban on Jewish rites, and the later question of who might enter the city, are not needed to state the result. The result is a revolt that began in 132 and ended, at that fortress, in 135.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bar_Kokhba_revolt', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Bar-Kokhba-Revolt', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Years of tension sparked a Jewish uprising in 132. Bar Kokhba led rebels across Judaea against Rome.",
    what: "Emperor Hadrian’s plan to rebuild Jerusalem fuelled anger. Roman legions ruthlessly stamped out the rebellion.",
    consequence: "With Jerusalem captured, the rebellion collapsed in 135. Roman troops killed Bar Kokhba inside Bethar’s fortress.",
  },
};

export const barKokhba: EraFigure = {
  id: 'bar_kokhba',
  name: 'Bar Kokhba',
  role: 'Leader of the revolt',
  country: 'Judaea',
  allegiance: 'Judaea',
  note: 'Wikipedia uses Simon bar Kokhba and Betar, and dates the revolt 132 to 136. Britannica uses Bar Kokhba and Bethar, and dates the revolt 132 to 135. The death at that fortress in 135 is in both.',
  story: 'He headed a rising in Judaea from 132. Death came at Bethar in 135, once the holy city had fallen.',
  bio: {
    primary: 'Bar Kokhba led the Jewish revolt in Judaea from 132. In 135 he was slain at Bethar after Jerusalem fell, and the rebellion ended.',
    secondary: 'Bar Kokhba was the leader of the Jewish rebellion against Rome in Judaea. The rising began in 132. In 135, after Jerusalem had fallen, he was killed at the fortress of Bethar, southwest of the city, and the revolt was crushed.',
    university: 'The name Bar Kokhba is tied to one war and one death. He led the Jewish revolt that broke out in Judaea in 132, against Roman rule and against Hadrian’s plan for a colony on the site of Jerusalem. The war’s end, in 135, was the fall of Jerusalem and then of Bethar, the fortress southwest of that city, where he was slain. Julius Severus commanded the Roman campaign he could not survive. No other reign or office is required for the life. He is the leader who began the revolt and died at its last fortress.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bar_Kokhba_revolt', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Bar-Kokhba-Revolt', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const juliusSeverus: EraFigure = {
  id: 'julius_severus',
  name: 'Julius Severus',
  role: 'Roman general',
  country: 'Roman Empire',
  allegiance: 'Roman Empire',
  note: 'Wikipedia gives the full name Sextus Julius Severus and says he was transferred from Britannia, arriving in 133. Britannica calls him Julius Severus and describes his tactics as methodical, without the province or the year of arrival.',
  bio: {
    primary: 'Julius Severus was the Roman general sent against the revolt of Bar Kokhba. The rebellion was crushed, and its leader was slain at Bethar in 135.',
    secondary: 'Julius Severus commanded the Roman forces in the Jewish revolt in Judaea. Hadrian himself sent him against Bar Kokhba. The rebel armies could not match the campaign he directed, Jerusalem fell, and in 135 Bar Kokhba was slain at Bethar.',
    university: 'Julius Severus is the Roman general of the revolt’s last phase, not a governor whose earlier posts belong in this life. Hadrian dispatched him against Bar Kokhba, and the campaign he conducted was the one the rebels could not withstand. Jerusalem fell under that pressure, and Bethar, the fortress southwest of the city, fell in 135 with the rebel leader slain there. The crushing of the rebellion is the deed attached to his name. The general, the falls, and the death at that fortress are what this life keeps.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bar_Kokhba_revolt', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Bar-Kokhba-Revolt', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const hadrian: EraFigure = {
  id: 'hadrian',
  name: 'Hadrian',
  role: 'Roman emperor',
  country: 'Roman Empire',
  allegiance: 'Roman Empire',
  note: 'Wikipedia dates the plan for Aelia Capitolina to about 130 and treats a ban on circumcision as disputed. Britannica places the colony on the site of Jerusalem among the causes of the outbreak in 132 and states the ban as fact. The colony and the revolt are the shared core. Aelia and the year 130 stay here.',
  story: 'A planned Roman town where the old city stood fed the rising. The rebel chief died at Bethar.',
  bio: {
    primary: 'Hadrian was the Roman emperor who meant to found a colony on the site of Jerusalem. The revolt of Bar Kokhba in Judaea began under him in 132 and was crushed in 135.',
    secondary: 'Hadrian ruled as Roman emperor when Judaea rose in 132. He intended a Roman colony where Jerusalem stood, and that plan fed the revolt Bar Kokhba led. By 135 the rising had been crushed, Jerusalem had fallen, and the rebel leader was dead at Bethar.',
    university: 'Hadrian’s part in the Jewish revolt is the imperial decision and the reign in which the war ran, not a full life of the emperor. He intended to found a Roman colony on the site of Jerusalem. In 132 Bar Kokhba led Judaea into rebellion against Roman rule. The fighting ended in 135, when Jerusalem fell and Bar Kokhba was slain at Bethar, southwest of the city, under the general Julius Severus. Those are the points this life keeps: the emperor, the colony he intended, the revolt of 132, and the crushing of it in 135.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bar_Kokhba_revolt', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Bar-Kokhba-Revolt', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const bedriacum69: EraEvent = {
  id: 'bedriacum_69',
  date: '0069',
  precision: 'year',
  title: 'Vitellius’s army defeats Otho near Bedriacum',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Empire'],
  figures: ['marcus_otho', 'aulus_vitellius'],
  note: 'Wikipedia dates the first battle to 14 April 69 and places it nearer Cremona than Bedriacum, on the Via Postumia. Livius dates Otho’s suicide to 16 April 69 and says the defeat was near Cremona. Tacitus, in the Loeb Histories, has Otho end his life in his thirty-seventh year and does not print either day. The battle day and the suicide day are not the same numeral, so the year alone is used. Thayer’s note on the Bedriacum passage says the village lies near present Calvatone, which is the modern name in the battle article. The figure of 40,000 killed is on the battle article only.',
  mapNote: 'Bedriacum, the village now called Calvatone, in the province of Cremona, where Vitellius’s army defeated Otho in 69, after which Otho took his own life.',
  levels: {
    primary: {
      cause: 'In 69 Otho had taken the throne after Galba’s death, and Vitellius had already claimed it and was marching on Rome.',
      what: 'Vitellius’s army defeated Otho’s soldiers near Bedriacum, the village now called Calvatone, by Cremona.',
      consequence: 'Otho chose to die rather than keep the civil war going. Vitellius was then the emperor who held Rome.',
    },
    secondary: {
      cause: 'The year 69 opened with more than one claim to the purple. Otho’s soldiers killed Galba, and Otho took the vacant place. Vitellius, already in arms, inherited a war that had been aimed at Galba and turned it on the new emperor. The armies met in northern Italy.',
      what: 'The defeat is placed at Bedriacum, a village between the roads that run toward Cremona, and the modern name of that village is Calvatone. One telling puts the clash on the Via Postumia, nearer Cremona than the village. Another says only that Vitellius’s army beat Otho’s soldiers near Cremona. The shared ground is that stretch of country, and the shared result is a Vitellian victory.',
      consequence: 'News of the defeat reached Otho while more troops were still on the road. Men around him wanted another battle. He refused, and he ended his life so that the killing would stop. He had been emperor for a short spring. Vitellius marched on and was accepted at Rome. A second disaster later in the same year, at the same village, belongs to a different pair of claimants.',
    },
    university: {
      cause: 'The first Bedriacum is a succession crisis fought by armies that had not yet seen the man they were crowning. Otho reached the throne by the praetorians’ murder of Galba. Vitellius had been proclaimed on the Rhine and was already moving when the victim of his revolt changed. Livius puts the suicide on 16 April 69. The battle article puts the fighting on 14 April 69. Tacitus records the death without either numeral and gives the age as thirty-seven. The year is the only date those texts share, and it is the year used here.',
      what: 'Topography is firmer than the calendar. Tacitus calls Bedriacum a village between Verona and Cremona, and the note on that sentence places it near present Calvatone, where Vitellius defeated Otho. The battle article uses the same modern name and adds that the fighting in fact lay between Bedriacum and Cremona, sometimes under the label First Cremona. Livius compresses the event to a defeat near Cremona. No text printed here gives a single field with a surveyed point inside the village, so the mark sits on Calvatone, the settlement both the article and the note equate with Bedriacum.',
      consequence: 'Otho’s death closed his claim without a second Italian battle under his name. Tacitus says he ended his life, and that at the funeral the soldiers’ grief broke out again, with some of them pressing Verginius to make another man emperor. Livius records the suicide, a condemnation of memory, and Vitellius as successor. The battle article has Vitellius enter Rome and receive the Senate’s recognition. The later fight at the same village, in which Vespasian’s side beat Vitellius, is a different engagement and is not this one.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bedriacum', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/2A*.html', publisher: 'University of Chicago' },
    { url: 'https://www.livius.org/articles/person/otho/', publisher: 'Livius' },
  ],
  story: {
    cause: "After Galba died in 69, Otho seized Rome’s throne. Meanwhile, rival claimant Vitellius marched south with legions.",
    what: "Vitellius’s forces beat Otho’s troops near modern Calvatone. That bloody clash happened beside Cremona.",
    consequence: "Otho ended his own life to stop further bloodshed. Vitellius claimed Rome as emperor.",
  },
};

export const marcusOtho: EraFigure = {
  id: 'marcus_otho',
  name: 'Marcus Otho',
  role: 'emperor',
  country: 'Roman Empire',
  allegiance: 'Roman Empire',
  note: 'Livius dates the suicide to 16 April 69 and the reign to the spring of that year. Wikipedia has him choose suicide after the defeat, having been emperor for fewer than three months. Tacitus gives the thirty-seventh year and no day. The days stay here.',
  bio: {
    primary: 'Marcus Otho was emperor in the spring of 69. After his soldiers lost near Cremona he took his own life.',
    secondary: 'Otho reached the throne when his soldiers killed Galba. Vitellius was already in the field, and that army defeated Otho’s men near Cremona, at the village of Bedriacum. Otho then ended his life rather than continue the war. Livius dates the suicide to 16 April 69. He had ruled for one short spring.',
    university: 'Otho’s reign is the short claim between Galba and Vitellius in 69. He bribed the praetorian guard, the soldiers killed Galba, and he seized the consulship that was empty. The war he inherited had been launched against Galba. It ended for him when Vitellius’s army beat his soldiers near Cremona. He chose suicide. Tacitus says he ended his life in his thirty-seventh year, and that the troops at the funeral tried to make another man emperor. Livius records a condemnation of his memory and names Vitellius as the successor. The battle day and the suicide day are not one numeral in these texts, so the life keeps the year and the manner of death.',
  },
  sources: [
    { url: 'https://www.livius.org/articles/person/otho/', publisher: 'Livius' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bedriacum', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/2A*.html', publisher: 'University of Chicago' },
  ],
};

export const aulusVitellius: EraFigure = {
  id: 'aulus_vitellius',
  name: 'Aulus Vitellius',
  role: 'emperor',
  country: 'Roman Empire',
  allegiance: 'Roman Empire',
  note: 'Livius calls him emperor in the year 69 and says his army defeated Otho near Cremona. Wikipedia calls him legate and governor of Germania Inferior, and says the Senate recognised him after the victory. The hostile portraits in the Livius life are not used.',
  bio: {
    primary: 'Aulus Vitellius was a Roman general who became emperor in 69, after his army defeated Otho near Cremona.',
    secondary: 'Vitellius claimed the throne while he governed on the Rhine, and he marched on Rome. His army defeated Otho’s soldiers near Cremona, at Bedriacum. Otho killed himself. Vitellius entered the city and was accepted as emperor. His own fall, later in the same year, is a different battle.',
    university: 'Vitellius is the emperor of 69 whose claim was settled, for a season, by the first fight at Bedriacum. Livius calls him a senator and general, emperor in that single long year of civil war, and says his army defeated Otho’s soldiers near Cremona. The battle article makes him governor of Germania Inferior, names the generals Caecina and Valens under him, and has the Senate recognise him after a triumphal entry. Tacitus’s note on the village says that here Vitellius defeated Otho. The later defeat, when Vespasian’s side won on the same ground, ended the reign and is not part of this life.',
  },
  sources: [
    { url: 'https://www.livius.org/articles/person/vitellius/', publisher: 'Livius' },
    { url: 'https://www.livius.org/articles/person/otho/', publisher: 'Livius' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bedriacum', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/2A*.html', publisher: 'University of Chicago' },
  ],
};

const bedriacum69Place: EraLine = {
  id: 'bedriacum_69_place',
  name: 'Bedriacum',
  from: '0069',
  to: '0069',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In 69 Vitellius’s army defeated Otho’s soldiers near Bedriacum, the village now called Calvatone, and Otho then took his own life.',
  waypoints: [{ name: 'Calvatone', lat: 45.128574, lng: 10.441281 }],
  sources: bedriacum69.sources,
};

export const alexandria_298: EraEvent = {
  id: 'alexandria_298',
  date: '0298-03',
  precision: 'month',
  title: 'Siege of Alexandria',
  kind: 'siege',
  fronts: ['africa'],
  countries: ['Roman Empire', 'Egypt'],
  figures: [],
  note: 'The Wikipedia biography of Diocletian dates the usurpation to July or August 297, the death of Domitianus to December, and the fall of Alexandria to March 298, and names Aurelius Achilleus as the organiser of the city’s defence. Livius’s chronology dates the insurrection to 296, gives the same Achilleus as Domitianus’s successor, and compresses the campaign into one line: Diocletian suppresses the rising in Egypt and sacks Alexandria. A further Wikipedia article on Domitianus adds that the revolt may have been sparked by a new tax edict, which it calls uncertain.',
  mapNote: 'Alexandria in Egypt: the city that held for Domitius Domitianus, was besieged by Diocletian, and fell in March 298. The point marks the city itself, whose right to mint was later taken away.',
  levels: {
    primary: {
      cause: 'A revolt against Diocletian broke out in Egypt over taxes, and a usurper named Domitius Domitianus took the purple and won much of the province for his cause.',
      what: 'Diocletian marched south, crushed the rebels in the Thebaid, and shut Alexandria up in a siege that lasted until the spring of 298.',
      consequence: 'The city fell in 298, its right to mint coins was taken away as punishment, and a census and a triumphal column marked the province’s return to firm imperial control.',
    },
    secondary: {
      cause: 'Diocletian’s attempts to bring the Egyptian tax system into line with imperial standards stirred discontent, and after the general Galerius left the region a revolt swept it. The usurper Domitius Domitianus declared himself emperor in July or August 297, and much of Egypt, Alexandria included, recognised his rule.',
      what: 'Diocletian came into Egypt in person and first put down the rebels in the Thebaid during the autumn of 297, then turned on Alexandria. Domitianus died in December, by which time the countryside was imperial, but the city itself held out under its corrector Aurelius Achilleus until probably March 298.',
      consequence: 'Alexandria paid for the revolt. It lost the ability to mint independently, and later in 298 a triumphal column, now known as Pompey’s Pillar, was erected in the city to honour Diocletian. A census completed the reorganisation of the province.',
    },
    university: {
      cause: 'The rising was a tax province’s revolt against a fiscal settlement it did not recognise. Diocletian had made Egypt’s administration the target of his reorganisation, and the work of that reorganisation fell on a province whose wealth ran to grain and to a privileged Alexandria. When the usurper Domitius Domitianus took the purple in the summer of 297, the revolt was not a foreign invasion but a contest inside the province over who might levy and keep its revenue. Livius’s chronology dates the insurrection to 296 and names Achilleus as Domitianus’s successor, which shows how thin and how contested the surviving record is.',
      what: 'The campaign reads as a race between a march and a siege. Diocletian moved into Egypt and broke the rebels in the Thebaid during the autumn of 297, which cut the city off from the countryside and its grain. Domitianus died in December, and with him the immediate question of who held the province, yet Alexandria under Aurelius Achilleus kept its walls until probably March 298. The chronology is softer than the outcome: the Wikipedia account gives months, while Livius compresses the whole affair into the line that Diocletian suppressed the rising in Egypt and sacked Alexandria.',
      consequence: 'The settlement after the siege was administrative rather than destructive. Alexandria lost the right to mint independently, a census reorganised the province, and a triumphal column was raised to Diocletian in 298. The episode shows the tetrarchy’s method: a revolt was answered in person, its city was punished, and its revenue was returned to the imperial ledger.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Diocletian',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.livius.org/articles/person/diocletian/',
      publisher: 'Livius.org',
    },
  ],
  story: {
    cause: 'Egypt rose against the emperor over taxes. A usurper called Domitianus won the province for himself.',
    what: 'Diocletian came with his army. He broke the rebels inland, then shut the city in a siege.',
    consequence: 'The city fell in spring. Its mint was taken away, and Egypt was counted again.',
  },
};

export const rome_408: EraEvent = {
  id: 'rome_408',
  date: '0408-09',
  precision: 'month',
  title: 'Siege of Rome (408–409)',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Roman Empire', 'Visigoths'],
  figures: ['alaric_i'],
  note: 'The Wikipedia article on Alaric dates the first blockade to September 408, calls the ending an agreed ransom, and has Alaric bypass Ravenna and menace Rome with a strict blockade. Britannica’s Alaric gives the same sequence: Stilicho’s murder in August 408, the massacre of barbarian families at Rome, the siege of 408 ended by a Senate subsidy, and the second surrounding of the city in 409. Both place the third siege and the sack in 410, which belongs to a separate card.',
  mapNote: 'Rome in 408 and 409: the city Alaric blockaded twice while the Senate bought him off with a subsidy, and the point marks the city itself.',
  levels: {
    primary: {
      cause: 'Alaric’s Goths were still in Italy after Stilicho’s murder, and the court at Ravenna would not grant the land and supplies the troops had asked for.',
      what: 'In September 408 Alaric menaced Rome with a strict blockade, and the Senate bought him off with a subsidy and help in his talks with Honorius; in 409, when the emperor stayed hard, he surrounded the city again.',
      consequence: 'Each siege ended in money and promises rather than a battle, and each left Alaric stronger in Italy. The third approach in 410 ended with the city opened and sacked.',
    },
    secondary: {
      cause: 'Stilicho, the general who had managed the Goths, was murdered in August 408, and an anti-barbarian party took power in Rome; it incited the troops to massacre the families of barbarians serving in the Roman army. Alaric, already in Italy, moved across the Julian Alps, bypassed the marsh-guarded court at Ravenna, and turned on the city that had refused his requests for land and supplies.',
      what: 'The first siege began in September 408, when Alaric menaced Rome with a strict blockade. It ended without a battle: the Senate granted him another subsidy and assistance in his negotiations with the emperor. Honorius remained intransigent, so in 409 Alaric surrounded Rome again, and this time he also proclaimed the senator Priscus Attalus as a rival emperor before marching on Ravenna to press his demands.',
      consequence: 'The sieges bought Alaric money, supplies and a puppet, but not the peace he wanted. Honorius kept the eastern throne and refused the west’s terms; Alaric kept his army in Italy and deposed Attalus in the summer of 410, then came back for a third siege that ended with the sack.',
    },
    university: {
      cause: 'The sieges of 408 and 409 are the political history of an army that would not disband. Alaric’s Goths had entered Italy as foederati, were cheated of the land they had been promised, and after Stilicho’s murder in August 408 found Rome itself turning against the barbarian soldiers in its service. Britannica records the massacre of their wives and children at Rome; the Wikipedia account has Alaric crossing the Julian Alps with routes and supplies that Stilicho had once arranged for him, which is a sharper charge about how Italy had been used and discarded. The court at Ravenna, behind its marshes and port, could ignore the city’s Senate; the Senate could neither feed nor defend the city alone, and so it bought.',
      what: 'What makes these sieges unusual is that no decisive battle was fought at the walls. The first blockade of September 408 ended when the Senate granted Alaric another subsidy and help in his negotiations with Honorius, a ransom rather than a defeat. The second began in 409 after the emperor stayed intransigent, and it widened into a succession crisis: Alaric proclaimed Priscus Attalus, marched on Ravenna, extracted concessions from Honorius, then refused them and demanded the emperor’s deposition. The fighting was therefore a pressure instrument, and the third approach in 410, after negotiations broke down and Attalus was deposed, is the one that ended at the walls with the city opened from inside.',
      consequence: 'The result for 408 and 409 was a Rome that paid and stayed unpunished, and an emperor whose refusal hardened into policy. Alaric left Italy only to return; each round added precedent. By the summer of 410 he had deposed Attalus and come a third time, and the city he had blockaded twice was opened to him. The episode also shows what blockade could and could not do: it pressed the city, but the Senate still chose to buy rather than fight.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Alaric_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/20261106032022/https://www.britannica.com/biography/Alaric',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: 'The Gothic king wanted land and pay. The court at Ravenna said no.',
    what: 'He shut the city with his men. Rome paid him to leave, then was besieged again.',
    consequence: 'No battle decided either siege. The third came in 410, and the city fell.',
  },
};

export const romulus_476: EraEvent = {
  id: 'romulus_476',
  date: '0476-09',
  precision: 'month',
  title: 'Deposition of Romulus Augustulus',
  kind: 'succession',
  fronts: ['italy'],
  countries: ['Roman Empire', 'Italy'],
  figures: [],
  note: 'The Wikipedia article gives the days: Orestes proclaimed Romulus on 31 October 475, Odoacer beat Orestes at Ticinum on 28 August 476, and Ravenna fell on 4 September with the deposition. Britannica’s biography keeps the same sequence but is thinner on place names, and its Odoacer article adds that Odoacer was proclaimed king by his troops, recognised Zeno’s overlordship, and executed Orestes at Placentia, now Piacenza. The Wikipedia article matches the eastern recognition with the regalia sent to Zeno.',
  mapNote: 'Ravenna in 476: the capital where Odoacer took the city, deposed the boy emperor Romulus, and sent the western regalia east to Zeno.',
  levels: {
    primary: {
      cause: 'Orestes, who had made his young son emperor, refused the land the Italian foederati asked for, and their officer Odoacer led them in revolt.',
      what: 'Odoacer beat Orestes at Ticinum in August 476 and put him to death; days later he took Ravenna, deposed the boy Romulus, and sent the imperial regalia east to Zeno.',
      consequence: 'No new western emperor was named. The boy kept his life and a pension in Campania, and Odoacer ruled Italy as its first king under Zeno.',
    },
    secondary: {
      cause: 'The foederati in Italy, mainly Heruli, Scirii and Turcilings, demanded land to settle on, and Orestes, the emperor who had displaced Julius Nepos in 475, refused. His answer was war: Odoacer, an officer of uncertain tribe who had served in the Roman army, was chosen to lead the mutineers.',
      what: 'On 28 August 476 Odoacer defeated Orestes at Ticinum, captured him and had him executed. On 4 September he captured Ravenna, killing Orestes’s deputy and brother Paulus in the fighting, and Romulus was captured and deposed. Odoacer then sent the western imperial regalia to the eastern emperor Zeno and swore allegiance to him.',
      consequence: 'Odoacer became king of Italy, not emperor, and named no successor in the west. Romulus was spared for his youth and beauty, given a pension of 6,000 solidi and an estate at the Castellum Lucullanum in Campania. Because no emperor followed, later history treats the deposition as the end of the western empire.',
    },
    university: {
      cause: 'The deposition is usually told as the end of everything, and the sources keep it smaller than that. Romulus had been proclaimed on 31 October 475 by his father Orestes after the displacement of Julius Nepos, and Britannica calls him a usurper and puppet not recognised by the eastern court. The revolt that ended his rule began as a land demand: the foederati of Heruli, Scirii and Turcilings wanted settlements in Italy, Orestes refused, and the refusal brought the legions against him. Odoacer emerged from that mutiny as its leader.',
      what: 'The campaign of 476 is dated to the day. Odoacer was proclaimed king by his troops, defeated Orestes at Ticinum on 28 August, captured and executed him, and on 4 September took Ravenna, where Romulus was captured and deposed. The regalia went to Zeno, allegiance was sworn, and the young emperor was spared: Britannica says he was given a pension and sent to live with relatives in Campania, while the Wikipedia account names the estate, the Castellum Lucullanum, and a pension of 6,000 solidi. No battle at the walls decided the outcome; the war was a march, a capture, and an administrative closing.',
      consequence: 'What ended in 476 was a western court, not the imperial office itself: Zeno remained emperor, Odoacer ruled as king, and Nepos kept a claim in Dalmatia until 480. Because Odoacer named no successor and sent the regalia east, the western throne stood empty, and later ages read the empty throne as the end. The episode is therefore a deposition with an afterlife: a boy with a pension in Campania, a king with Zeno’s consent, and an empire in the east that went on for another thousand years.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Romulus_Augustulus',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Romulus-Augustulus',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: 'The king gave his son the throne. The soldiers wanted land, and were refused.',
    what: 'Odoacer beat the king’s army. The boy emperor was taken and set aside.',
    consequence: 'No new western emperor came. The boy lived on with a pension.',
  },
};

const alexandria298Place: EraLine = {
  id: 'alexandria_298_place',
  name: 'Alexandria',
  from: '0298-03',
  to: '0298-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In 298 Diocletian’s army took Alexandria after a siege that followed the revolt of Domitius Domitianus.',
  waypoints: [{ name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 }],
  sources: alexandria_298.sources,
};

const rome408Place: EraLine = {
  id: 'rome_408_place',
  name: 'Rome',
  from: '0408-09',
  to: '0409',
  domain: 'land',
  routeKind: 'site',
  mover: 'Visigoths',
  summary: 'Alaric blockaded Rome in September 408 and surrounded it again in 409, and each time the Senate bought him off with a subsidy.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: rome_408.sources,
};

const romulus476Place: EraLine = {
  id: 'romulus_476_place',
  name: 'Ravenna',
  from: '0476-09',
  to: '0476-09',
  domain: 'land',
  routeKind: 'site',
  mover: 'Odoacer',
  summary: 'On 4 September 476 Odoacer took Ravenna, deposed the boy emperor Romulus Augustulus, and sent the western regalia east to Zeno.',
  waypoints: [{ name: 'Ravenna', lat: 44.4161414, lng: 12.2017617 }],
  sources: romulus_476.sources,
};

export const nicaeaCouncil325: EraEvent = {
  id: 'nicaea_council_325',
  date: '0325',
  precision: 'year',
  title: 'The first ecumenical council meets at Nicaea',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'Wikipedia prints that the First Council of Nicaea was the first ecumenical council of the church, that it met from May until the end of July 325, and that it was attended by at least 200 bishops, almost entirely from the eastern half of the Empire; the 1911 Britannica prints that the Council of Nicaea, A.D. 325, is an event of the highest importance in the history of Christianity, and that among the various estimates of the number of delegates the statement of Athanasius, who speaks of 318 members, has dominated the tradition. The year 325 is the year both records give; the attendee count differs and is not settled here.',
  mapNote: 'Nicaea: the Bithynian town where the council met in 325, no great way from Nicomedia, the imperial summer residence, and within easy reach by sea of the Oriental bishops; the point marks the modern town of İznik, the same ground the council of 787 pins.',
  levels: {
    primary: {
      cause: 'Constantine had beaten Licinius in 324 and ruled alone, and Arius had written to bishops across the east, so the church needed a decision.',
      what: 'In 325 Constantine convened the bishops at Nicaea in Bithynia, the first council of the whole church, and it met from May until the end of July.',
      consequence: 'The council formulated a creed, and through it a precedent was set for later general councils to adopt creeds and canons.',
    },
    secondary: {
      cause: 'Wikipedia prints that in 324 Constantine defeated Licinius and became the sole ruler of the Roman Empire, and that Arius travelled to churches around the Roman east and wrote to bishops to gain support of his view; the Britannica prints that Constantine convened a council designed to represent the whole Church of the empire.',
      what: 'The Britannica prints the convening at Nicaea in Bithynia, a town situated no great way from the imperial summer residence of Nicomedia; Wikipedia prints that the council met from May until the end of July 325, attended by at least 200 bishops, almost entirely from the eastern half of the Empire.',
      consequence: 'For the numbers the records differ: Wikipedia counts at least 200 bishops, while the Britannica prints that among the various estimates of the number of delegates the statement of Athanasius, who speaks of 318 members, has dominated the tradition.',
    },
    university: {
      cause: 'The Britannica opens with the weight of the day: the Council of Nicaea, A.D. 325, is an event of the highest importance in the history of Christianity, and its convocation and its course illustrate the relation of the emperor to the assembly; it prints that Donatism in the West had been followed by the Arian struggle in the East, and that the bishops of the three most important metropolises were present, Alexander of Alexandria, Eustathius of Antioch and Macarius of Jerusalem, with Eusebius of Nicomedia and his erudite namesake of Caesarea playing prominent parts.',
      what: 'Wikipedia prints the road to the gathering: Constantine wrote a letter to the two urging them to end their dispute and reconcile, carried to Alexandria by Bishop Hosius of Corduba as his representative; at the council a statement of faith was drafted on the basis of earlier creeds and each line debated, the calculation of Easter settled by the Roman and Alexandrian method over the objection of several eastern bishops, and distinctive elements added, perhaps from the hand of Hosius, specifically to counter the Arian point of view, among them the Greek term homoousios, consubstantial.',
      consequence: 'The Britannica prints the afterlife of the decisions: the creed was assailed by those very bodies which had composed the laissez-faire centre at Nicaea, and the voting was no criterion of the inward convictions of the council; the relation of the emperor to the assembly was a step toward that independent treatment of ecclesiastical affairs which, in the following centuries, created the peculiar type of the Byzantine state-church. Wikipedia prints that through the council a precedent was set for subsequent general councils to adopt creeds and canons.',
    },
  },
  story: {
    cause: 'Arius wrote to bishops across the east, gaining support for his view. The church was divided.',
    what: 'Constantine called the bishops to Nicaea. In 325 the first great council of the church met there.',
    consequence: 'The council wrote a creed. Later councils followed its example.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/First_Council_of_Nicaea', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nicaea,_Council_of',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const nicaeaCouncil325Place: EraLine = {
  id: 'nicaea_council_325_place',
  name: 'Nicaea',
  from: '0325',
  to: '0325',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In 325 Constantine convened the first ecumenical council of the church at Nicaea in Bithynia, the town now called İznik.',
  waypoints: [{ name: 'İznik', lat: 40.4303445, lng: 29.7223732 }],
  sources: nicaeaCouncil325.sources,
};

export const edictThessalonica380: EraEvent = {
  id: 'edict_thessalonica_380',
  date: '0380-02',
  precision: 'month',
  title: 'Three emperors issue the Edict of Thessalonica',
  kind: 'diplomacy',
  fronts: ['balkans'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'Wikipedia prints that the Edict of Thessalonica was jointly issued by Theodosius I, Gratian and Valentinian II on 27 February 380, was incorporated into Book XVI of the Theodosian Code, and was the milestone of the official Christianization of the Roman Empire; the 1911 Britannica prints that the emperor, kept from the field by illness at Thessalonica, received baptism from Bishop Ascholius and issued a decree, February 380, in favour of the faith of St Peter and Pope Damasus of Rome. Both records fix February 380; Wikipedia gives the day 27.',
  mapNote: 'Thessalonica: the city where the three emperors issued the edict in February 380, Theodosius having returned there ill and been baptised by Bishop Ascholius; the point marks the modern city of Thessaloniki, the same ground later cards pin.',
  levels: {
    primary: {
      cause: 'Valens had died and Theodosius ruled in the east; Arianism was widespread in the eastern half, the west had remained Nicene, and one faith was wanted for the whole empire.',
      what: 'On 27 February 380 Theodosius I, Gratian and Valentinian II jointly issued the edict of Thessalonica, ordering belief in the Father, the Son and the Holy Spirit in equal majesty.',
      consequence: 'The edict was written into Book XVI of the Theodosian Code and stands as the milestone of the official Christianization of the Roman Empire.',
    },
    secondary: {
      cause: 'Wikipedia prints that by 379 Arianism was widespread in the eastern half of the Empire while the west had remained steadfastly Nicene, and that Theodosius, born in Hispania, was himself a Nicene Christian; the Britannica prints that in 379 Theodosius reorganised the army at Thessalonica and carried on a campaign of skirmishes along the Danube.',
      what: 'Wikipedia prints the edict as jointly issued by Theodosius I, emperor of the East, Gratian, emperor of the West, and Valentinian II on 27 February 380; the Britannica prints that the emperor, kept from the field by illness at Thessalonica, received baptism from Bishop Ascholius and there issued a decree, February 380, in favour of the faith of St Peter and Pope Damasus of Rome.',
      consequence: 'Wikipedia prints that the edict was incorporated into Book XVI of the Theodosian Code and was the milestone of the official Christianization of the Roman Empire; the Britannica prints that this was to be the true Catholic faith.',
    },
    university: {
      cause: 'The Britannica prints the frame: Theodosius reorganised the army at Thessalonica in 379, induced numerous Gothic bands to give in their allegiance, and his lieutenant Modares, a Gothic refugee, defeated the invaders severely in Thrace; in 380 a serious illness kept him from the field. Wikipedia prints the theological ground: by 379 Arianism was widespread in the eastern half while the west had remained steadfastly Nicene, the council of Nicaea had produced the original text of the Nicene Creed rejecting the Arian confession, and the strife did not end with Nicaea.',
      what: 'Wikipedia prints the edict’s own terms: following the apostolic teaching and the gospel doctrine, believe in the one deity of the Father, the Son and the Holy Spirit, in equal majesty and in a holy Trinity; those who hold otherwise are styled heretics and must look for divine chastisement and the punishment of the emperors’ authority. The Britannica prints the decree as issued in favour of the faith of St Peter and Pope Damasus of Rome after the baptism at Thessalonica, and prints that the orthodox, the Arians, the Eunomians and the Macedonians afterwards sent champions before the emperor, who decided in favour of the orthodox party.',
      consequence: 'Wikipedia prints the afterlife: the edict was incorporated into Book XVI of the Theodosian Code, was the milestone of the official Christianization of the Roman Empire, and the Nicene formulation remained contentious even among anti-Arian churchmen; the Britannica prints the later legislation: edicts forbade the unorthodox to hold assemblies in the towns, enjoined the surrender of all churches to the catholic bishops, and overthrew the heathen temples.',
    },
  },
  story: {
    cause: 'Arius and the Arians split the church. The east leaned Arian, the west held the Nicene faith.',
    what: 'In February 380 three emperors issued an edict at Thessalonica. It ordered one faith for the whole empire.',
    consequence: 'The edict entered the law code. Christian worship became the mark of the empire.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Edict_of_Thessalonica', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Theodosius_(emperors)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const edictThessalonica380Place: EraLine = {
  id: 'edict_thessalonica_380_place',
  name: 'Thessalonica',
  from: '0380-02',
  to: '0380-02',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In February 380 Theodosius I, Gratian and Valentinian II issued the Edict of Thessalonica at Thessalonica, the city now called Thessaloniki.',
  waypoints: [{ name: 'Thessaloniki', lat: 40.64, lng: 22.94 }],
  sources: edictThessalonica380.sources,
};

export const gratianLyon383: EraEvent = {
  id: 'gratian_lyon_383',
  date: '0383-08-25',
  precision: 'day',
  title: 'Gratian is killed at Lyon as Magnus Maximus takes Gaul',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Empire', 'Britain'],
  figures: [],
  note: 'Wikipedia prints that Gratian was pursued by Andragathius, Maximus’ magister equitum, and killed at Lugdunum (Lyon) on 25 August 383, and that by 383 his army had abandoned him during a confrontation with the usurper Magnus Maximus near Lutetia (Paris); the 1911 Britannica prints that Maximus raised the standard of revolt in Britain and invaded Gaul, that Gratian, then in Paris, being deserted by his troops, fled to Lyons, where through the treachery of the governor he was delivered over to one of the rebel generals and assassinated on the 25th of August 383. Both records fix the day 25 August 383 and the city; the Britannica adds the governor’s treachery, Wikipedia names the pursuer.',
  mapNote: 'Lyon: the city where Gratian was killed on 25 August 383, having fled there from Paris after his troops deserted him; the point marks the same ground the Lugdunum card of 197 pins.',
  levels: {
    primary: {
      cause: 'Maximus had raised the standard of revolt in Britain and invaded Gaul with a large army, and Gratian’s troops, contemptuous of his Scythian dress and his Alani bodyguard, deserted him near Paris.',
      what: 'On 25 August 383 Gratian was killed at Lyon, pursued by Andragathius, Maximus’s horse commander, after his flight from Paris; the Britannica prints that the governor’s treachery delivered him to the rebels.',
      consequence: 'The way of Gaul lay open to the rebel, and the emperor who had ceded the eastern government to Theodosius lay dead at Lyon.',
    },
    secondary: {
      cause: 'Wikipedia prints that by 383 Gratian had become unpopular with his army, which abandoned him during a confrontation with the usurper Magnus Maximus near Lutetia (Paris); the Britannica prints that by taking Alani into his personal service and appearing in the dress of a Scythian warrior he aroused the contempt and resentment of his Roman troops, and that Maximus took advantage of this feeling.',
      what: 'Wikipedia prints the pursuer and the day: Andragathius, Maximus’ magister equitum, killed Gratian at Lugdunum (Lyon) on 25 August 383; the Britannica prints the flight: Gratian, then in Paris, being deserted by his troops, fled to Lyons, where through the treachery of the governor he was delivered over to one of the rebel generals and assassinated on the 25th of August 383.',
      consequence: 'The Britannica dates the reign 375–383 and prints that during it orthodox Christianity for the first time became dominant throughout the empire; Wikipedia prints that Gratian had elevated Theodosius to the eastern throne after Valens died at Adrianople.',
    },
    university: {
      cause: 'The Britannica prints the life: Gratian, Roman emperor 375–383, son of Valentinian I, born at Sirmium, proclaimed Augustus in 367, governing the Gallic provinces while Valentinian II held Italy, Illyria and Africa at Milan; it prints his defeat of the Lentienses at Argentaria near Colmar in 378, the ceding of the eastern government to Theodosius in January 379, and the slow slide into indolence, the chase, and the hands of Merobaudes and Ambrose.',
      what: 'The two records agree on the end and differ in the middle: the Britannica prints the revolt from Britain, the invasion of Gaul, the desertion at Paris, the flight to Lyons, the governor’s treachery, and the assassination on the 25th of August 383; Wikipedia prints the same city and the same day, names Andragathius as Maximus’ magister equitum who pursued him, and prints the confrontation near Lutetia that emptied his army.',
      consequence: 'The Britannica closes the notice with the church: the reign of Gratian forms an important epoch in ecclesiastical history, since during that period orthodox Christianity for the first time became dominant throughout the empire, and in dealing with pagans and heretics he was greatly influenced by Ambrose; Wikipedia prints that the eastern government had passed to Theodosius in 379, whom Gratian had raised after Valens’ death at Adrianople.',
    },
  },
  story: {
    cause: 'Maximus rebelled in Britain and marched into Gaul. Gratian’s soldiers left him.',
    what: 'Gratian fled from Paris to Lyon. On 25 August 383 he was killed there.',
    consequence: 'The rebel held the way west. The emperor was dead.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gratian', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gratian',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const gratianLyon383Place: EraLine = {
  id: 'gratian_lyon_383_place',
  name: 'Paris to Lyon',
  from: '0383-08-25',
  to: '0383-08-25',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Empire',
  summary: 'On 25 August 383 Gratian fled from Paris to Lyon after his troops deserted him, and was killed at Lyon.',
  waypoints: [
    { name: 'Paris', lat: 48.8588897, lng: 2.3200410 },
    { name: 'Lyon', lat: 45.7578137, lng: 4.8320114 },
  ],
  sources: gratianLyon383.sources,
};

export const aquileia238: EraEvent = {
  id: 'aquileia_238',
  date: '0238',
  precision: 'year',
  title: 'Aquileia holds out against Maximinus',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Roman Empire', 'Aquileia'],
  figures: [],
  note: 'Wikipedia dates the siege to 238 and frames it as the event that resulted in the assassination of Maximinus Thrax: the Pannonian legions attacked the walls but were unsuccessful, envoys were sent to negotiate a surrender, and Crispinus persuaded the town to refuse. The 1911 account prints the same year and the same shape — the town took the side of the senate against the emperor Maximinus, the fortifications were hastily restored, and they proved of sufficient strength to resist for several months until Maximinus himself was assassinated. Herodian’s daily assaults are quoted by the Wikipedia article. Neither account prints a month.',
  mapNote: 'Aquileia in the north-east of Italy, the town whose hastily repaired walls held Maximinus Thrax’s siege in 238; the point marks the settlement that still stands on the site.',
  levels: {
    primary: {
      cause: 'In 238 the town of Aquileia took the side of the Roman senate against the emperor Maximinus Thrax.',
      what: 'Maximinus besieged the town with his Pannonian legions, but the repaired walls held and the assaults failed.',
      consequence: 'The siege dragged on until Maximinus was assassinated, and the town had outlasted the emperor who came against it.',
    },
    secondary: {
      cause: 'Maximinus marched on Rome after the revolts of the Gordians, and reached Aquileia expecting an easy victory, for the town’s walls had long been in disrepair; under the senators Crispinus and Menophilus they were hastily repaired and the city rallied to defend itself.',
      what: 'The Pannonian legions attacked the walls but were unsuccessful, and the emperor sent envoys to negotiate a surrender, which Crispinus persuaded the town to refuse. Herodian prints daily assaults with the whole army encircling the city, while the Aquileians fought back from the parapets and towers together with their women and children.',
      consequence: 'The 1911 account counts the resistance in months: the restored fortifications proved of sufficient strength to hold until Maximinus himself was assassinated. The siege that should have opened the road to Rome instead consumed the emperor’s army and ended with his death.',
    },
    university: {
      cause: 'In 238 the empire broke into open rivalry: the revolts of Gordian I and Gordian II, the ascension of Balbinus and Pupienus in Rome, and the march of Maximinus Thrax on the capital to crush the new government. Aquileia, a rich town of north-eastern Italy, had walls that had long fallen into disrepair; when the town took the side of the senate against its emperor, the fortifications were hastily restored under the leadership of the senators Rutilius Pudens Crispinus and Tullius Menophilus, and the city rallied to defend itself.',
      what: 'Maximinus came against the town expecting an easy victory, but the Pannonian legions failed to carry the walls. The emperor sent envoys to negotiate a surrender, and Crispinus persuaded the Aquileians to refuse. Herodian, quoted by the Wikipedia article, prints assaults launched virtually every day with the whole army encircling the city as if in a net, and the Aquileians fighting back determinedly from the parapets and towers, their houses and temples closed, fighting in a body together with their women and children. The 1911 account measures the same defence differently, counting months of resistance against a restored wall.',
      consequence: 'The siege ended not with the town but with the emperor: Maximinus was assassinated, and the 1911 account prints the restored walls as having held until that death. The Wikipedia article frames the whole episode as the siege that resulted in the assassination of Maximinus Thrax, and the Herodian quotations it prints preserve the defence in the town’s own terms: daily assaults, a net drawn around the city, and Aquileians fighting in a body from the walls.',
    },
  },
  story: {
    cause: 'A town chose the senate side. The emperor came with his armies.',
    what: 'Old walls were rebuilt fast. The assaults failed day after day.',
    consequence: 'The emperor was assassinated. The town had held out long enough.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Aquileia', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aquileia', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const aquileia238Place: EraLine = {
  id: 'aquileia_238_place',
  name: 'Aquileia',
  from: '0238',
  to: '0238',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In 238 the repaired walls of Aquileia held Maximinus Thrax’s siege until the emperor was assassinated.',
  waypoints: [{ name: 'Aquileia', lat: 45.7696144, lng: 13.3697982 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Aquileia', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aquileia', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const diocletianAbdication305: EraEvent = {
  id: 'diocletian_abdication_305',
  date: '0305-05-01',
  precision: 'day',
  title: 'Diocletian abdicates and retires to his palace in Dalmatia',
  kind: 'succession',
  fronts: ['balkans'],
  countries: ['Roman Empire', 'Dalmatia'],
  figures: [],
  note: "Both records print the same day for the resignation. Wikipedia says that weakened by illness Diocletian left the imperial office on 1 May 305, the first Roman emperor to abdicate voluntarily, and lived out his retirement in his palace on the Dalmatian coast, which the article states became the core of the modern-day city of Split; the body adds that the palace stood by the small town of Spalatum near Salona and forms the historic core of Split, modern-day Croatia. Livius.org prints 1 May 305 as the day Diocletian resigned and records that he settled in Spalatum and kept out of politics. The records differ on the death year, 3 December 311 or 312 on Wikipedia against 3 December 313 on livius.org; the card dates the abdication.",
  mapNote: 'Nicomedia and Split mark Diocletian’s abdication and retirement to his palace on the Dalmatian coast.',
  levels: {
    primary: {
      cause: "Diocletian had ruled for twenty-one years, and illness was weakening him near the end of his reign.",
      what: "On 1 May 305 he left the imperial office, the first emperor to abdicate voluntarily, and withdrew to his palace on the Dalmatian coast.",
      consequence: "He spent his last years tending vegetable gardens, and his palace became the core of the modern city of Split.",
    },
    secondary: {
      cause: "Diocletian had come to the throne in 284, shared the empire with Maximian, and in 293 created the tetrarchy by appointing Galerius and Constantius as caesares; by 305 illness was weakening him, and he chose the unusual step of giving up power while still alive.",
      what: "On 1 May 305 Diocletian left the imperial office, and livius.org prints the same day as the date he resigned. He retired to his homeland, Dalmatia, and moved into the expansive palace he had built by the small town of Spalatum on the Adriatic shore, near the provincial capital Salona; the palace survives as the historic core of the modern city of Split.",
      consequence: "The voluntary retirement was singled out by the historian A.H.M. Jones as Diocletian’s greatest achievement, and the emperor proved rare among his century by dying naturally after giving up the throne. His palace outlived him as the core of Split, while the tetrarchy he built passed to the second college of Galerius and Constantius I Chlorus.",
    },
    university: {
      cause: "Diocletian ascended on 20 November 284 and ruled twenty-one years, first as colleague of Maximian and from 293 as senior Augustus of the tetrarchy, with Galerius and Constantius as caesares beneath him. He established new administrative centres at Nicomedia, Mediolanum, Sirmium and Treverorum near the frontiers and purged the empire of threats. Weakened by illness, he resolved to leave the office on a managed footing, handing power to a second college of rulers.",
      what: "The two records agree on the day. Wikipedia says that weakened by illness Diocletian left the imperial office on 1 May 305, becoming the first Roman emperor to abdicate the position voluntarily, and that he lived out his retirement in his palace on the Dalmatian coast, tending to his vegetable gardens. The article adds that the palace was a heavily fortified compound located by the small town of Spalatum on the shores of the Adriatic Sea, near the provincial administrative centre of Salona, and that it forms the historic core of Split, modern-day Croatia, a World Heritage Site. Livius.org prints 1 May 305 as the day Diocletian resigned, records that he settled in Spalatum and kept out of politics, and dates the second tetrarchy to the same year, with Galerius and Constantius I Chlorus succeeding the two Augusti.",
      consequence: "The managed succession held for a time: the second tetrarchy took over, and Diocletian died at his palace, though the records differ on the year, Wikipedia giving 3 December 311 or 312 and livius.org giving 3 December 313. He kept out of politics until 308, when he joined the conference at Carnuntum as consul for the tenth time. What survived him was the palace: the article calls it the core of the modern city of Split, and the historian A.H.M. Jones singled out the voluntary abdication as Diocletian’s greatest achievement, the first instance in the empire’s history of a ruler retiring voluntarily and dying naturally.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Diocletian', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/diocletian/', publisher: 'Livius.org' },
  ],
  story: {
    cause: "Diocletian had ruled twenty-one years. Illness was weakening him.",
    what: "On 1 May 305 he gave up the throne. He retired to his palace by the sea.",
    consequence: "He tended his gardens in Dalmatia. His palace became the city of Split.",
  },
};

const diocletianAbdication305Place: EraLine = {
  id: 'diocletian_abdication_305_place',
  name: 'Nicomedia to Split',
  from: '0305-05-01',
  to: '0305-05-01',
  domain: 'land',
  routeKind: 'march',
  mover: 'Diocletian',
  summary:
    'Diocletian abdicated at Nicomedia on 1 May 305, then retired to his palace at Spalatum, now Split.',
  waypoints: [
    { name: 'Nicomedia', lat: 40.7721138, lng: 29.9505623 },
    { name: 'Split', lat: 43.5116383, lng: 16.4399659 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Diocletian', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/diocletian/', publisher: 'Livius.org' },
    {
      url: 'https://web.archive.org/web/20261115204549/https://www.britannica.com/biography/Constantine-I-Roman-emperor',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const constantinople330: EraEvent = {
  id: 'constantinople_330',
  date: '0330-05-11',
  precision: 'day',
  title: 'Constantine dedicates Constantinople as the new capital',
  kind: 'rising',
  fronts: ['balkans'],
  countries: ['Roman Empire'],
  figures: [],
  note: "The two records agree on the inauguration day but differ on the founding year. The Wikipedia lead says the city was founded on the site of the existing city of Byzantium in 324 during the reign of Constantine the Great, initially as Nova Roma, and that in 330 it became the new eastern capital of the Roman Empire; the article infobox prints the built date as 11 May 330. The 1911 article gives the founding as A.D. 328 through the enlargement of the old town of Byzantium, and says the city was inaugurated as a new seat of government on the 11th of May, A.D. 330, named New Rome and styled Constantinople. The card dates the inauguration, which both print as 11 May 330; the founding year is left disputed.",
  mapNote: "The point marks the historic peninsula of Istanbul, the modern city that stands on the site of Constantinople, where Constantine inaugurated his new capital on 11 May 330.",
  levels: {
    primary: {
      cause: "Constantine the Great chose a site at the Bosporus, on the old town of Byzantium, for a capital of his own.",
      what: "On 11 May 330 the new city was inaugurated as a seat of government, named New Rome and styled Constantinople.",
      consequence: "It became the eastern capital of the empire and, after the west was lost, its sole capital for over eleven centuries.",
    },
    secondary: {
      cause: "Constantine the Great decided to transfer the capital of the empire to a site of his own choosing, and the old town of Byzantium, astride the trade route between the Black Sea and the Mediterranean, offered a defensible position at the narrowest point of the Bosporus.",
      what: "The city was founded on the site of Byzantium and, after enlargement, inaugurated as a new seat of government on 11 May 330. It was named New Rome to mark its dignity and styled Constantinople to perpetuate the fame of its founder; the 1911 article gives the founding as 328, while the Wikipedia lead counts from 324.",
      consequence: "The new capital marked the empire’s Byzantine era: it remained the eastern capital and, after the western parts were lost in the 5th century, the sole capital, holding that place for more than eleven centuries until 1453.",
    },
    university: {
      cause: "Byzantium had prospered for nearly three centuries under the Pax Romana as a trading city astride the Asiatic-European route, famous for a position difficult to besiege, and lay at the gateway between the Mediterranean and the Black Sea. Constantine the Great resolved to transfer the capital of the empire to a new city on that site; the Wikipedia lead counts the founding from 324, while the 1911 article prints 328 for the enlargement of the old town, and both agree that the inauguration fell in 330.",
      what: "The records agree on the day of the inauguration. The 1911 article prints that the city was founded by Constantine the Great through the enlargement of the old town of Byzantium and was inaugurated as a new seat of government on the 11th of May, A.D. 330, named New Rome to indicate its political dignity and styled Constantinople to perpetuate the fame of its founder. The Wikipedia lead says the city was founded on the site of Byzantium in 324, initially as Nova Roma, and that in 330 it became the new eastern capital of the Roman Empire; the article infobox prints the built date as 11 May 330. Constantine designated it New Rome, and it was later called Second Rome, Eastern Rome, and Roma Constantinopolitana.",
      consequence: "The dedication decided the shape of the next empire: Constantinople marks the empire’s Byzantine era, remaining the capital through the loss of the western provinces and the fall of the west, and serving as the sole capital after the 5th century. The 1911 article counts more than eleven centuries as the capital of the Roman empire in the East, from 330 to 1453, and ranks the city’s influence against Athens, Rome and Jerusalem. The point on the map marks the historic peninsula of the modern Istanbul, the same site, its Fatih and Beyoğlu districts covering the older city.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Constantinople', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantinople', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Byzantium was an old trading town at a busy strait. Constantine wanted something grander.",
    what: "He built a new city and opened it on 11 May 330. Its names meant New Rome and Constantinople.",
    consequence: "The city remained the empire’s eastern capital for a very long time.",
  },
};

const constantinople330Place: EraLine = {
  id: 'constantinople_330_place',
  name: 'Istanbul',
  from: '0330-05-11',
  to: '0330-05-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'Constantine',
  summary:
    'On 11 May 330 Constantine inaugurated Constantinople as the new eastern capital, named New Rome on the site of Byzantium.',
  waypoints: [{ name: 'Istanbul', lat: 41.0063810, lng: 28.9758715 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Constantinople', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantinople', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const edictOfMilan313: EraEvent = {
  id: 'edict_of_milan_313',
  date: '0313',
  precision: 'year',
  title: 'Constantine and Licinius agree at Milan on religious freedom',
  kind: 'diplomacy',
  fronts: ['italy'],
  countries: ['Roman Empire'],
  figures: [],
  note: "The two records print the same year but different months for the meeting. The Wikipedia lead dates the agreement to 13 February 313 and says that Constantine I, western Roman emperor, and Licinius met in Mediolanum, modern Milan, and agreed to change policies towards Christians; its body adds that the surviving text is a letter from Licinius posted at Nicomedia on 13 June 313, quoted at length in Lactantius and in Eusebius with marked divergences, and that scholars generally reject the story of a formal edict. The 1911 Britannica article on Melchiades prints that the toleration edicts of Galerius and of Constantine and Licinius were published during his pontificate, from 2 July 310 to 11 January 314. The 1911 article on Licinius dates the meeting at Mediolanum, Milan, to March 313. The card keeps the year; the month is disputed.",
  mapNote: "The point marks Milan, the modern city that stands on the site of Mediolanum, where Constantine and Licinius met in 313 and agreed that Christians and all other peoples should be free to follow the religion of their choice.",
  levels: {
    primary: {
      cause: 'Christians had been persecuted across the empire, and after Galerius died the eastern ruler Maximinus renewed the persecution in the provinces he controlled.',
      what: 'In 313 Constantine and Licinius met at Mediolanum, modern Milan, and agreed that Christians and everybody else should have the free power to follow the religion of their choice.',
      consequence: 'Christianity gained legal status and a reprieve from persecution, but did not become the state church, which happened only in 380 with the Edict of Thessalonica.',
    },
    secondary: {
      cause: 'Diocletian had opened a long persecution of Christians in 303, and Galerius had answered it with a toleration edict issued from Serdica and posted at Nicomedia in 311. After Galerius died, the eastern Caesar Maximinus renewed the persecution in the territories he controlled, while Constantine held the west and Licinius the Balkans and the east.',
      what: 'The two emperors met in 313 at Mediolanum, modern Milan. The agreement survives only as quotations in Lactantius and in Eusebius, which differ markedly from each other: a letter from Licinius to the governor of Bithynia recalling the meeting and granting Christians and all other peoples liberty to follow the religion each preferred, with the places of worship they had lost to be restored.',
      consequence: 'The new policy gave the church legal standing and an end to the arrests, but it did not make Christianity the favoured religion of the empire; that came only in 380. Whether a formal edict ever existed is disputed among scholars, since the text that survives is a letter posted at Nicomedia in June 313.',
    },
    university: {
      cause: 'The persecutions begun under Diocletian in 303 were answered in 311 by an edict of toleration from Galerius, issued from Serdica, posted at Nicomedia on 30 April 311, and declaring an end to the official hostility. When Galerius died soon afterwards, Maximinus Daza, the Caesar in the east, took up the persecutions again in the provinces under his command. Constantine held the western lands and Licinius the Balkans and the eastern provinces, and in 313 the two rulers met.',
      what: 'No original document of the agreement survives. The text reaches us through two writers who differ markedly from each other: Lactantius gives a letter from Licinius to the governor of Bithynia, posted at Nicomedia on 13 June 313, and Eusebius rendered the documents into Greek for his church history. The letter recalls that the two emperors had met at Milan and considered everything pertaining to the public welfare and security, and it grants Christians and all other peoples the free power to follow the religion of their choice.',
      consequence: 'The agreement did not make Christianity the state church; that came in 380 with the Edict of Thessalonica. Scholars generally reject the story as it has come down in church history, holding that the version in Lactantius is not an edict but a letter. The 1911 Britannica accounts place the toleration edicts of Galerius and of Constantine and Licinius within the pontificate of Melchiades, 310 to 314, and date the meeting at Mediolanum to March 313.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Edict_of_Milan', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Melchiades', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Licinius', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'Christians were punished for their faith. Two emperors now held the empire between them.',
    what: 'They met at a city called Milan. They agreed everyone could worship as they wished.',
    consequence: 'Christians were no longer punished for their faith. Their churches could open again.',
  },
};

const edictOfMilan313Place: EraLine = {
  id: 'edict_of_milan_313_place',
  name: 'Milan',
  from: '0313',
  to: '0313',
  domain: 'land',
  routeKind: 'site',
  mover: 'Constantine',
  summary:
    'In 313 Constantine and Licinius met at Mediolanum, the city now called Milan, and agreed that Christians and all peoples should be free to follow the religion of their choice.',
  waypoints: [{ name: 'Milan', lat: 45.4641943, lng: 9.1896346 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Edict_of_Milan', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Licinius', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const constantineDeath337: EraEvent = {
  id: 'constantine_death_337',
  date: '0337',
  precision: 'year',
  title: 'Constantine the Great dies and is buried at Constantinople',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'The two records print the same year for the death but only one prints the day. The 1911 Britannica article on Constantine (emperors) says that in 337 war broke out with Persia, that Constantine was taken ill while preparing to lead his army in person, and that after a vain trial of the baths at Helenopolis he died at Ancyrona, a suburb of Nicomedia, on the 22nd of May, having been baptised by Eusebius shortly before; it adds that he was buried in the church of the Apostles at Constantinople and that his sons assumed the title of Augustus together on the 9th of September that year. The Wikipedia article on Constantius II says that in early 337 Constantius hurried to Constantinople when his father was near death, that after Constantine died he buried him with lavish ceremony in the Church of the Holy Apostles, and that soon afterwards the army massacred Constantine’s relatives, killing two uncles and seven cousins. The day is printed by the 1911 record only, so the date is kept to the year.',
  mapNote: 'The route links Nicomedia, modern İzmit, where Constantine died, with Constantinople, modern Istanbul, where his body was buried.',
  levels: {
    primary: {
      cause: 'Constantine had ruled the empire for more than thirty years, and illness came upon him in his last year.',
      what: 'In 337 Constantine the Great died. He was buried at Constantinople in the church of the Apostles.',
      consequence: 'His three sons took over the empire between them, and the army soon killed many of his relatives.',
    },
    secondary: {
      cause: 'Constantine had been acclaimed by the army at Eboracum in 306 after his father died, and he held the supreme government ever since, celebrating his thirtieth year as emperor in 335.',
      what: 'The 1911 record says that war with Persia broke out in 337 and that Constantine prepared to lead his army in person, but illness overtook him before the campaign. He died after a vain trial of the baths at Helenopolis, and Wikipedia says that Constantius hurried to Constantinople when his father was near death and buried him with lavish ceremony in the Church of the Holy Apostles.',
      consequence: 'The empire passed to his three sons, who assumed the title of Augustus in the same year and met the following year at Viminiacum to divide the provinces. Soon afterwards the army massacred Constantine’s relatives, killing two uncles and seven cousins, including Hannibalianus and Dalmatius, and leaving the three brothers in possession.',
    },
    university: {
      cause: 'Constantine I, known as the Great, was born at Naissus and was acclaimed Augustus at Eboracum on the 25th of July 306, when the army saluted him on the death of his father Constantius. He retained the supreme government through the ending of the tetrarchy, and in 335 celebrated his tricennalia. In 337 Shapur II of Persia asserted his claim to the provinces conquered by Diocletian, and war broke out.',
      what: 'Illness overtook him before the campaign could begin. The 1911 record places the death at Ancyrona, a suburb of Nicomedia, on the 22nd of May 337, after the baths at Helenopolis had been tried in vain, and says that Christian baptism came from the hands of Eusebius shortly before the end. The Wikipedia account relates that the son Constantius hurried to Constantinople in early 337 on news of his father’s failing health, and that the burial followed with lavish ceremony in the Church of the Holy Apostles, the 1911 record naming the church of the Apostles at Constantinople as the resting place.',
      consequence: 'The succession was settled but not bloodlessly. The 1911 record prints that on the 9th of September that year the three sons assumed the title of Augustus together, and that a meeting at Viminiacum in 338 arranged the distribution of the empire: Britain, Spain and the Gauls to the eldest, Pontus, Asia, the East and Egypt to Constantius, and Africa, Pannonia and the Italies to Constans, with Macedonia, Dalmatia and Thrace added to his share. The Wikipedia account adds that the soldiers killed the kindred of the emperor, two uncles and seven cousins among them, and left the three brothers ruling.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Constantius_II', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantine_(emperors)', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'Constantine ruled for a very long time. He grew old and fell ill.',
    what: 'The emperor died in 337. His sons gave him burial in the city of Constantinople.',
    consequence: 'The three brothers now ruled everything. Some of his family were killed.',
  },
};

const constantineDeath337Place: EraLine = {
  id: 'constantine_death_337_place',
  name: 'Nicomedia to Constantinople',
  from: '0337',
  to: '0337',
  domain: 'land',
  routeKind: 'march',
  mover: 'Constantius',
  summary:
    'Constantine the Great died at Nicomedia in 337, and his body was transferred to Constantinople for burial.',
  waypoints: [
    { name: 'İzmit', lat: 40.7721138, lng: 29.9505623 },
    { name: 'Istanbul', lat: 41.0063810, lng: 28.9758715 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Constantine_the_Great', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantine_(emperors)', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/nicomedia', publisher: 'Encyclopedia.com' },
  ],
};

export const councilOfArles314: EraEvent = {
  id: 'council_of_arles_314',
  date: '0314',
  precision: 'year',
  title: 'The first council called by Constantine meets at Arles',
  kind: 'diplomacy',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'The two records print the same year but only one prints the day. The Wikipedia article prints that the first council of Arles opened on 1 August 314, a year after the Edict of Milan, with Marinus of Arles presiding as bishop while Chrestus of Syracusae held the imperial authority to organise the agenda; it adds that three British bishops attended, that the council was the first called by Constantine and the forerunner of the First Council of Nicaea, and that Donatism was condemned and Donatus Magnus excommunicated after the Donatists’ appeal against the Roman synod of 313 had gone against them. The 1911 Britannica article says Constantine intervened in the Donatist controversy as early as 313 and presided at the council of Arles in the following year, which fixes the year but not the day. The Wikipedia article also covers a later council of 353; the card is about the council of 314.',
  mapNote: 'The point marks Arles in southern Gaul, the city where bishops gathered in 314 in the first council called by Constantine.',
  levels: {
    primary: {
      cause: 'Two sides in the church had a dispute, and both took their case before the emperor Constantine.',
      what: 'In 314 bishops gathered at Arles in the first council called by Constantine. The council condemned Donatism and excommunicated its leader Donatus Magnus.',
      consequence: 'The council set rules for church discipline and became a forerunner of the great council at Nicaea.',
    },
    secondary: {
      cause: 'The church had only recently won legal standing, and disputes over discipline and leadership remained. The Donatists had taken their case to Constantine against a synod of 313 held in Rome under Pope Miltiades, and the decision had gone against them.',
      what: 'The first council called by Constantine met at Arles in 314, a year after Christianity became a legal religion. The 1911 record says that Constantine presided at the council in the year after his intervention of 313, and the Wikipedia record prints the opening day as 1 August.',
      consequence: 'Donatism was condemned as a heresy and Donatus Magnus was excommunicated. Easter was to be kept on the same day throughout the world, and canons were issued against the non-residence of clergy.',
    },
    university: {
      cause: 'Christianity had become a legal religion only the year before, after the agreement at Milan, and the church was still settling its discipline and its claims. The Donatists had carried their dispute against the synod of 313 held in Rome under Pope Miltiades to the emperor; Constantine, who had secured toleration soon after his victory over Maxentius and intervened in the Donatist controversy as early as 313, resolved to have the matter examined by a council of bishops.',
      what: 'The council met at Arles in 314. The Wikipedia article prints the opening as 1 August 314, with Marinus of Arles presiding as bishop while Chrestus of Syracusae held the imperial authority to organise the agenda, and records three British bishops among the attendees — Eborius, Restitutus and Adelfius — documenting the presence of Christianity in Roman Britain. The 1911 Britannica account states that Constantine presided at the council of Arles in the year following his intervention of 313.',
      consequence: 'The council condemned Donatism as a heresy and excommunicated Donatus Magnus, and ruled that certain clerics should be deposed while their official acts were held valid. Easter was to be held on the same day throughout the world rather than by each local church, and canons were issued against the non-residence of clergy and against participation in races and gladiatorial fights. Augustine of Hippo called it an ecumenical council, and it stands as the forerunner of the First Council of Nicaea.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Council_of_Arles', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantine_(emperors)', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'Some Christians had quarrelled. They asked the emperor to settle it.',
    what: 'Bishops came together in a city called Arles. The great meeting settled the dispute.',
    consequence: 'The leaders of the wrong side were cast out. The church made new rules.',
  },
};

const councilOfArles314Place: EraLine = {
  id: 'council_of_arles_314_place',
  name: 'Arles',
  from: '0314',
  to: '0314',
  domain: 'land',
  routeKind: 'site',
  mover: 'Constantine',
  summary:
    'In 314 bishops gathered at Arles in the first council called by Constantine, which condemned Donatism and set rules for church discipline.',
  waypoints: [{ name: 'Arles', lat: 43.6776223, lng: 4.6309653 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Council_of_Arles', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantine_(emperors)', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const lateranSynod313: EraEvent = {
  id: 'lateran_synod_313',
  date: '0313',
  precision: 'year',
  title: 'The Lateran synod at Rome rules on the Donatist case',
  kind: 'diplomacy',
  fronts: ['italy'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'Both records print the year 313 and no day. The Wikipedia account of the council of Arles places a synod in Rome in 313 at the Lateran under Pope Miltiades, records that Donatism was condemned and Donatus Magnus excommunicated, and says the Donatists appealed to Constantine the Great against the decision of that synod, an appeal that turned out unfavorably for them and left them enemies of the Roman authorities. The 1911 Britannica article on Melchiades prints that the holding of the Lateran synod in Rome in 313 acquitted Caecilianus, bishop of Carthage, of the charges brought against him and condemned Donatus, and places the synod within the pontificate of Melchiades, from 2 July 310 to 11 January 314, the same pontificate in which the toleration edicts of Galerius and of Constantine and Licinius were published. The two accounts agree that the synod cleared Caecilianus and condemned the Donatist side.',
  mapNote: 'The point marks Rome, the city where the synod of 313 met at the Lateran and judged the charges against Caecilianus.',
  levels: {
    primary: {
      cause: 'A church dispute had been judged, and the losing side appealed to the emperor against the decision.',
      what: 'In 313 a synod met at the Lateran in Rome. It acquitted Caecilianus of the charges against him and condemned Donatus.',
      consequence: 'The decision went against the Donatists, who afterwards became enemies of the Roman authorities.',
    },
    secondary: {
      cause: 'A dispute over church leadership had brought charges against Caecilianus, bishop of Carthage, and a synod was called at Rome to judge the case. The Donatists, the losing side, carried their appeal to Constantine the Great against the decision.',
      what: 'The synod met in Rome in 313. The 1911 record prints that Caecilianus was acquitted of the charges brought against him and Donatus condemned; the Wikipedia account adds that the meeting took place at the Lateran under Pope Miltiades.',
      consequence: 'The appeal turned out unfavorably to the Donatists, who afterwards became enemies of the Roman authorities. The same years saw the toleration edicts of Galerius and of Constantine and Licinius published, ending the official persecutions.',
    },
    university: {
      cause: 'Charges had been brought against Caecilianus, bishop of Carthage, by the Donatists, and a synod was convened at Rome to judge the case. The Donatists did not accept the outcome and appealed to Constantine the Great, who had recently secured toleration for the church and had intervened in the Donatist controversy as early as 313, according to the 1911 Britannica account.',
      what: 'The synod met in 313. The Wikipedia account of the council of Arles places it at the Lateran in Rome under Pope Miltiades and records that Donatism was condemned and Donatus Magnus excommunicated after the appeal against the synod’s decision had gone against the Donatists. The 1911 Britannica article on Melchiades prints that the holding of the Lateran synod in Rome in 313 acquitted Caecilianus, bishop of Carthage, of the charges brought against him and condemned Donatus, and places the synod within Melchiades’ pontificate, from 2 July 310 to 11 January 314.',
      consequence: 'The decision confirmed Caecilianus and condemned the Donatist leaders, and the appeal that had brought the case to Rome turned out unfavorably for them; the Donatists afterwards became enemies of the Roman authorities. The matter was examined again the following year at Arles, in the first council called by Constantine, where Donatism was condemned and rules for church discipline were issued. The same pontificate of Melchiades, the 1911 article adds, saw the toleration edicts of Galerius and of Constantine and Licinius published.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Council_of_Arles', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Melchiades', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'A church case was judged. One side did not agree.',
    what: 'Bishops met in Rome in 313. The accused man was found not guilty.',
    consequence: 'The losers appealed to the emperor. They became his enemies.',
  },
};

const lateranSynod313Place: EraLine = {
  id: 'lateran_synod_313_place',
  name: 'Rome',
  from: '0313',
  to: '0313',
  domain: 'land',
  routeKind: 'site',
  mover: 'Pope Miltiades',
  summary:
    'In 313 a synod met at the Lateran in Rome, acquitted Caecilianus of the charges against him, and condemned Donatus.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Council_of_Arles', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Melchiades', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const councilOfConstantinople381: EraEvent = {
  id: 'council_of_constantinople_381',
  date: '0381',
  precision: 'year',
  title: 'Theodosius convenes the second ecumenical council at Constantinople',
  kind: 'diplomacy',
  fronts: ['balkans'],
  countries: ['Roman Empire'],
  figures: [],
  note: 'Wikipedia prints that the First Council of Constantinople was a council of Christian bishops convened in Constantinople in AD 381 by the Roman Emperor Theodosius I, that it met from May to July 381 in the Church of Hagia Irene, and that it confirmed the Nicene Creed, expanding the doctrine thereof to produce the Niceno-Constantinopolitan Creed, with 150 bishops attending and no representation of the Western Church. The 1911 Britannica prints that of the numerous ecclesiastical councils held at Constantinople the most important is the second ecumenical council of 381, in reality only a synod of bishops from Thrace, Asia and Syria, convened by Theodosius with a view to uniting the church upon the basis of the Orthodox faith, and that no Western bishop was present. The two records agree on the city, the year, and the convener; the Britannica prints no month, so the year stands. The city is the same as the modern Istanbul, whose coordinates this era already carries for the founding of the city.',
  mapNote: 'Constantinople: the imperial city where Theodosius convened the second ecumenical council in 381, the bishops gathering from Thrace, Asia and Syria. The point marks the city itself, now called Istanbul.',
  levels: {
    primary: {
      cause: 'After the Edict of Thessalonica made pro-Nicene faith the legal religion, Theodosius I called a council to unite the church.',
      what: 'In 381 Theodosius convened the bishops at Constantinople, the second ecumenical council, drawn from the eastern provinces of Thrace, Asia and Syria.',
      consequence: 'The council confirmed the Nicene Creed and expanded its doctrine into the creed that bears the city’s name.',
    },
    secondary: {
      cause: 'The Edict of Thessalonica had established pro-Nicene Trinitarianism as the sole legal state religion, and Theodosius I sought a council that could unite the church upon the basis of the Orthodox faith.',
      what: 'The council met from May to July 381 in the Church of Hagia Irene, a synod of bishops from Thrace, Asia and Syria with no Western bishop present, one hundred and fifty bishops in the count of the modern record. It confirmed the Nicene Creed, expanding the doctrine thereof, and dealt with sundry other matters.',
      consequence: 'The creed that issued from the council bears the city’s name to this day, and the council took its place among the general councils, affirmed as ecumenical at Chalcedon in 451 for the Chalcedonian churches.',
    },
    university: {
      cause: 'The edict that made the faith of Nicaea the only lawful religion of the state had issued in 380, and the emperor who had issued it turned next to the unsettled doctrine of the church itself. The assembly he summoned was no parliament of the whole church: the older account calls it in truth a synod only of bishops from Thrace, Asia, and Syria, with no voices from the West seated, and the newer tally places an hundred fifty fathers within its doors.',
      what: 'The gathering held its sessions from May until July in the year 381 in the church of Hagia Irene at Constantinople, and its labour was the enlargement of the creed of Nicaea: the fathers confirmed that symbol and expanded its teaching concerning the Holy Spirit until the formula went forth which bears the name of the city, the Niceno-Constantinopolitan Creed, together with seven canons, of which three are disputed in the newer reckoning. Beside the creed the assembly ordered sundry matters of church government.',
      consequence: 'The assembly took rank among the universal councils of Christendom; Chalcedon in 451 confirmed its ecumenical standing for the Chalcedonian obedience, and the creed born at Hagia Irene has been said and sung in Christian worship ever since, while the city that lent it its name kept the eastern capital until the fall of Constantinople itself.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/First_Council_of_Constantinople', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantinople,_Councils_of', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'The church needed one creed. The emperor called the bishops.',
    what: 'About 150 bishops met at Constantinople in 381.',
    consequence: 'The creed of Nicaea was expanded. The council was accepted.',
  },
};

const councilOfConstantinople381Place: EraLine = {
  id: 'council_of_constantinople_381_place',
  name: 'Istanbul',
  from: '0381',
  to: '0381',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Empire',
  summary: 'In 381 Theodosius I convened the second ecumenical council at Constantinople, the city now called Istanbul, where bishops from Thrace, Asia and Syria gave the creed its modern name.',
  waypoints: [{ name: 'Istanbul', lat: 41.0063810, lng: 28.9758715 }],
  sources: councilOfConstantinople381.sources,
};

export const ROMAN_EMPIRE_EVENTS: EraEvent[] = [
  bedriacum69,
  betar135,
  naissus269,
  rome455,
  florentia_406,
  verona_402,
  augustodunum350,
  carthage439,
  watling_street_61,
  mons_graupius_84,
  abritus_251,
  antioch_272,
  palmyra_272,
  emesa_272,
  amida_359,
  pollentia_402,
  masada_73,
  rome_410,
  carnuntum308,
  alexandria_298,
  rome_408,
  romulus_476,
  nicaeaCouncil325,
  edictThessalonica380,
  councilOfConstantinople381,
  gratianLyon383,
  aquileia238,
  diocletianAbdication305,
  constantinople330,
  edictOfMilan313,
  constantineDeath337,
  councilOfArles314,
  lateranSynod313,
];

export const ROMAN_EMPIRE_FIGURES: EraFigure[] = [
  marcusOtho,
  aulusVitellius,
  gaiseric,
  claudiusIi,
  barKokhba,
  juliusSeverus,
  hadrian,
  boudica,
  gaius_suetonius_paulinus,
  gnaeus_julius_agricola,
  calgacus,
  flavius_stilicho,
  alaric_i,
];

export const ROMAN_EMPIRE_LINES: EraLine[] = [
  bedriacum69Place,
  rome455Place,
  naissus269Place,
  florentia406Place,
  verona402March,
  augustodunum350Place,
  carthage439Place,
  abritus251Place,
  antioch272Place,
  palmyra272March,
  amida359Place,
  pollentia402Place,
  masada73Place,
  rome410Place,
  carnuntum308Place,
  alexandria298Place,
  rome408Place,
  romulus476Place,
  nicaeaCouncil325Place,
  edictThessalonica380Place,
  councilOfConstantinople381Place,
  gratianLyon383Place,
  aquileia238Place,
  diocletianAbdication305Place,
  constantinople330Place,
  edictOfMilan313Place,
  constantineDeath337Place,
  councilOfArles314Place,
  lateranSynod313Place,
];

export const ROMAN_EMPIRE_LINKS: EraLink[] = [
  { lineId: 'bedriacum_69_place', eventId: 'bedriacum_69', at: 0 },
  { lineId: 'augustodunum_350_place', eventId: 'augustodunum_350', at: 0 },  { lineId: 'carthage_439_place', eventId: 'carthage_439', at: 0 },  { lineId: 'abritus_251_place', eventId: 'abritus_251', at: 0 },
  { lineId: 'amida_359_place', eventId: 'amida_359', at: 0 },
  { lineId: 'masada_73_place', eventId: 'masada_73', at: 0 },
  { lineId: 'rome_410_place', eventId: 'rome_410', at: 0 },
  { lineId: 'antioch_272_place', eventId: 'antioch_272', at: 0 },
  { lineId: 'palmyra_272_march', eventId: 'antioch_272', at: 0 },
  { lineId: 'palmyra_272_march', eventId: 'emesa_272', at: 1 },
  { lineId: 'palmyra_272_march', eventId: 'palmyra_272', at: 2 },
  { lineId: 'carnuntum_308_place', eventId: 'carnuntum_308', at: 0 },
  { lineId: 'verona_402_march', eventId: 'verona_402', at: 0 },
  { lineId: 'verona_402_march', eventId: 'verona_402', at: 1 },
  { lineId: 'florentia_406_place', eventId: 'florentia_406', at: 0 },
  { lineId: 'rome_455_place', eventId: 'rome_455', at: 0 },
  { lineId: 'naissus_269_place', eventId: 'naissus_269', at: 0 },
  { lineId: 'alexandria_298_place', eventId: 'alexandria_298', at: 0 },
  { lineId: 'rome_408_place', eventId: 'rome_408', at: 0 },
  { lineId: 'romulus_476_place', eventId: 'romulus_476', at: 0 },
  { lineId: 'nicaea_council_325_place', eventId: 'nicaea_council_325', at: 0 },
  { lineId: 'edict_thessalonica_380_place', eventId: 'edict_thessalonica_380', at: 0 },
  { lineId: 'council_of_constantinople_381_place', eventId: 'council_of_constantinople_381', at: 0 },
  { lineId: 'gratian_lyon_383_place', eventId: 'gratian_lyon_383', at: 0 },
  { lineId: 'gratian_lyon_383_place', eventId: 'gratian_lyon_383', at: 1 },
  { lineId: 'aquileia_238_place', eventId: 'aquileia_238', at: 0 },
  { lineId: 'diocletian_abdication_305_place', eventId: 'diocletian_abdication_305', at: 0 },
  { lineId: 'diocletian_abdication_305_place', eventId: 'diocletian_abdication_305', at: 1 },
  { lineId: 'constantinople_330_place', eventId: 'constantinople_330', at: 0 },
  { lineId: 'edict_of_milan_313_place', eventId: 'edict_of_milan_313', at: 0 },
  { lineId: 'constantine_death_337_place', eventId: 'constantine_death_337', at: 0 },
  { lineId: 'constantine_death_337_place', eventId: 'constantine_death_337', at: 1 },
  { lineId: 'council_of_arles_314_place', eventId: 'council_of_arles_314', at: 0 },
  { lineId: 'lateran_synod_313_place', eventId: 'lateran_synod_313', at: 0 },
  ...pollentia402Links,
];
