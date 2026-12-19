import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

/** Chapter `romes-rise` (−218 to −31). Enrichment and marches land here. */

export const trasimene217: EraEvent = {
  id: 'trasimene_217',
  date: '-217-06-21',
  precision: 'day',
  title: 'Battle of Lake Trasimene',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['hannibal'],
  note: "The battle article places the ambush on 21 June 217 BC on the north shore of Lake Trasimene, south of Cortona, with Roman strength 25,000 against more than 50,000, Roman dead about 15,000, and Carthaginian dead 1,500 or 2,500. Livius’s life of Hannibal gives some 25,000 Romans, two legions annihilated, and Flaminius killed between the hills and the lake. It also says he lost an eye in a minor engagement, unless the cause was ophthalmia, and that he had come from Bologna through the Apennines into Etruria.",
  mapNote:
    'Flaminius left Arretium, now Arezzo, and in 217 BC pursued Hannibal to the north shore of Lake Trasimene, where the Roman army was destroyed.',
  levels: {
    primary: {
      cause: "In 217 BCE Hannibal led his army to Lake Trasimene for another fight with Rome.",
      what: "He hid his soldiers and fell upon the marching column. Gaius Flaminius was killed in the trap.",
      consequence: "The force at the lake was wiped out, and the victor was free to push deeper into Italy.",
    },
    secondary: {
      cause: "Leaving winter quarters at Bologna, he crossed the Apennines in the early spring of 217 and wasted Etruria, so the consul felt bound to follow the smoke with some twenty-five thousand men.",
      what: "The killing-ground lay between the ridges and the water. Two legions were swallowed there, and Flaminius died on the spot instead of in a formal pitched array drawn on open turf.",
      consequence: "A consul was dead as well as his command. Central Italy now had an enemy army loose on its roads, and no intact formation from that lakeside march remained to bar the way.",
    },
    university: {
      cause: "Pursuit after a humiliation on the northern river made caution look like cowardice. A consul who waited for his colleague could be painted as another delayer, so Flaminius accepted a chase along a corridor where hills dropped toward water and the line of march could not deploy. That choice was constitutional as much as tactical: the man in office that spring carried the prestige of the annual magistracy into a landscape that rewarded ambush.",
      what: "Fog, a narrowed shore, and troops strung out in column denied the legions the open ground on which they were drilled to fight. The north side of the lake, south of Cortona, is the setting given for the slaughter. Once the head of the column was struck and the rear sealed, individual courage could not rebuild a front. The consul’s death in the press turned a military reverse into a political shock, because the Republic had lost the magistrate as well as the ranks.",
      consequence: "A wound taken in a smaller action had already cost the victor an eye, though ophthalmia has been suggested for the same blindness. Either way, he remained able to conduct the ambush and to keep moving afterwards. Rome’s answer could not be another rushed pursuit. The lakeside disaster showed that Italian roads were now part of the battlefield, and that replacing a dead consul mattered as much as counting the missing legions.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Lake_Trasimene",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/hannibal-3-barca/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "An African chief led his host toward a lakeside in the peninsula. A giant struggle was underway.",
    what: "On the twenty-first he trapped an enemy host. He wiped it out along the upper bank.",
    consequence: "The African chief triumphed by the water. The enemy leader and his host did not live through the trap.",
  },
};

export const trebia218: EraEvent = {
  id: 'trebia_218',
  date: '-218-12',
  precision: 'month',
  title: 'Battle of the Trebia',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['hannibal'],
  note: "The battle article dates the clash to 22 or 23 December 218 BC on the west bank of the lower Trebia, names Sempronius Longus, and gives about 40,000 men a side, with Carthaginian elephants and about 20,000 Romans killed. Livius’s life of Hannibal places a December 218 victory at the river west of Piacenza, over an army reinforced by troops earlier sent toward Sicily, and calls it his second victory, without that day, that name, or those tallies. He afterwards kept winter quarters at Bologna.",
  mapNote: 'Piacenza is the town that holds the site of Placentia, beside the Trebia where Hannibal beat Rome in December 218 BCE.',
  levels: {
    primary: {
      cause: "Hannibal reached northern Italy in the winter of 218 BCE and met a Roman army at the river Trebia.",
      what: "Cold water stood before the legions. His soldiers broke them and took the field.",
      consequence: "Rome lost the fight, and the invader remained in the north when that year closed.",
    },
    secondary: {
      cause: "Outrage over Saguntum had not produced his extradition. He left Hasdrubal to hold Iberia, crossed the Ebro in May, and by winter a column thickened with men once bound for Sicily stood on the plain west of Piacenza.",
      what: "Local help on that plain let the Punic side finish the December engagement, and the consular force, having pushed across the stream, did not keep the ground before its Gallic neighbours.",
      consequence: "The Senate’s hope of ending the invasion before spring collapsed. Neighbours who had aided the stranger now saw a field force beaten, and the war inside Italy ran on into the next consular year.",
    },
    university: {
      cause: "A magistrate still in office at the close of the old year had reason to seek a swift verdict, because successors would soon inherit both the troops and the glory. The newcomer, lately down from the high passes, needed a public humiliation of those troops if communities in the valley were to treat him as a patron rather than a passing raider. Hunger, desertion, and a change of heart were the penalties of waiting. Choosing the bank and the hour was therefore a political act, not a mere search for flat ground on which to draw up ranks.",
      what: "Wet shields and a formation that had to rebuild after a wade are the ordinary cost of forcing a watercourse in midwinter. Whoever already held the far side could meet the infantry while it was still dressing, with cold in the joints and the line not yet closed. Rank, breath, and footing mattered more than any single clever trick. The men who waded did not carry the afternoon, and the side that received them kept the position it had chosen before daylight.",
      consequence: "Winter quarters followed at Bologna. When early spring of 217 arrived he left that city, threaded the Apennines, and laid Etruria waste. The cold-season field had not been a raid that burned out on the edge of the peninsula. It was the hinge that kept a Carthaginian force south of the mountains and aimed it toward a second killing-ground, while the confederacy was still intact enough to elect another consul.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Trebia",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/hannibal-3-barca/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "In midwinter an African chief faced a host from a northern camp.",
    what: "On the sunset side of the stream his fighters crushed that host.",
    consequence: "The African chief triumphed there. The host that stood against him was broken.",
  },
};

export const zama202: EraEvent = {
  id: 'zama_202',
  date: '-202',
  precision: 'year',
  title: 'Battle of Zama',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['hannibal', 'scipio_africanus'],
  note: "Both place the decisive battle at Zama in 202, with Scipio and Hannibal. Livius dates it 19 October 202, says Hannibal repeated his Cannae design and failed because Scipio had better cavalry, and adds the recall from Italy in 203, Hannibal’s escape, his advice to negotiate, and peace in 201. The battle article sets the field in Tunisia near Siliana and gives about 29,000–30,000 Romans against 40,000 or 50,000 with 80 elephants, at least 1,500 Roman dead, and 20,000 Carthaginians killed and 20,000 captured.",
  mapNote: 'Hannibal left Hadrumetum, the town now called Sousse, and in 202 BC marched inland to camp near Zama, where Scipio Africanus defeated him.',
  levels: {
    primary: {
      cause: "In 202 BCE Scipio Africanus and Hannibal brought their armies to Zama in Africa.",
      what: "Scipio’s Roman army defeated the Carthaginian army that Hannibal commanded on the open plain.",
      consequence: "Rome won the last great battle of the war, and Hannibal’s host was beaten.",
    },
    secondary: {
      cause: "The Carthaginian government, unlike the Senate under siege years before, lost heart and in 203 recalled the still unconquered veterans from Italy. The decisive meeting was therefore fought in Africa, not on Italian soil.",
      what: "After preliminary engagements the two generals clashed at Zama. Hannibal tried to repeat the encirclement that had worked fourteen years earlier, but the Roman cavalry was better than the consuls had owned then, and the ring failed.",
      consequence: "He escaped to Carthage and advised negotiation rather than a last stand in the streets. Peace was signed in 201, closing a war that Roman stubbornness had dragged off the peninsula and into Africa.",
    },
    university: {
      cause: "Election as consul for 205 had already pointed this Roman commander at Africa while the invader in the south of Italy was largely contained. That strategic inversion is why Zama sits near Siliana in modern Tunisia rather than on an Apulian plain. Preliminary fighting cleared the approach. The recalled veterans gave Hannibal a core, but they did not give him the mounted arm he had used when Roman horse was the weaker arm.",
      what: "The Cannae pattern required cavalry that could break the enemy horse and return against the rear of the infantry. At Zama that condition was reversed. Eighty war elephants are reckoned in the Carthaginian line, with foot put at 36,000 or 46,000 and horse at 4,000, against roughly 23,000 to 24,000 Roman and allied foot and 6,100 horse. The day is given as 19 October 202 in the life, and simply as 202 in the battle narrative. Encirclement failed. The Roman dead are put at not less than 1,500, the Carthaginian loss at 20,000 killed and 20,000 captured.",
      consequence: "Escape to the city, and advice to treat, show a general who could still judge a lost campaign. The peace of 201 was the political fruit of a tactical failure, not a sack carried out on the afternoon of the battle. Because the Senate had refused to panic when Italy was the battlefield, the last engagement stood in Africa. Roman superiority in horse, not a new infantry trick, is the explanation the life gives for why the old encircling design did not travel.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Zama",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/hannibal-3-barca/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "Two famous captains gathered fighters on a dusty African plain.",
    what: "One captain’s fighters beat the other captain’s men on that plain.",
    consequence: "The long struggle’s last clash went to the city. The famous enemy lost.",
  },
};

export const philippi42: EraEvent = {
  id: 'philippi_42',
  date: '-42-10',
  precision: 'month',
  title: 'Battle of Philippi',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic'],
  figures: ['mark_antony', 'octavian'],
  note: 'Both accounts date the fighting at Philippi in Macedonia to October 42 BCE, and both name Antony and Octavian against Brutus and Cassius. One account gives two clash days, 3 and 23 October. The other gives the month alone and makes the second clash decisive a couple of days after the first. The month and year used here are October 42 BCE. The days are not shared.',
  mapNote: 'Philippi is the Macedonian town, near modern Kavala, whose marshes and road held the two Roman armies against each other in October 42 BCE.',
  levels: {
    primary: {
      cause: 'Men who had killed Julius Caesar held the eastern provinces, and his supporters sailed east to fight them. Both armies met near the Macedonian town of Philippi.',
      what: 'In October 42 BCE the killers held high ground beside a road, with a marsh on one side. Their enemies dug across the marsh to get around them, and fighting broke out in two clashes a few days apart.',
      consequence: 'Both killers died after the second clash, and their soldiers joined the winners. No army was left in the field to defend the republic, and the two victors divided the Roman world between them.',
    },
    secondary: {
      cause: 'After Caesar’s murder in 44 BCE his killers, Brutus and Cassius, took the eastern provinces and the fleets there, while Antony and Octavian raised legions in Italy. Neither side could compel the other to fight, and both armies came to the same corner of Macedonia. Brutus and Cassius held the high ground on both sides of the Via Egnatia west of Philippi, with marshland on their southern flank and hills on their north, and dug in. Their plan was to wait and starve the invaders.',
      what: 'Antony, short of supplies, tried to turn the southern end of that position by cutting a passage through the marsh and throwing up a causeway. Cassius noticed and built a transverse wall across Antony’s outstretched wing, so the two lines grew closer. The first engagement began without a set plan: Antony stormed and took Cassius’ camp, while Brutus on the north captured Octavian’s. Cassius, misled about the outcome, killed himself. A second battle followed, in which Brutus was drawn onto ground he should have refused and his army was destroyed.',
      consequence: 'The resistance of the senatorial cause ended with the field. Antony stayed in the East to reorganise the provinces while Octavian went back to Italy to settle discharged soldiers on land, a task that soured his relations with Italian communities. Veterans who stayed put made Philippi a Roman colony, and its veterans’ land grants bound the western Balkans to the victorious houses. Rivalry between Antony and Octavian continued to open war at Actium, and the settlement that followed ended the republic.',
    },
    university: {
      cause: 'The two armies met in Macedonia because the killers’ command position there protected the line of the Via Egnatia and rested on ground that made assault costly, while their fleet contested the sea passages to Italy. Contemporary and near-contemporary accounts disagree about the strength of the rival armies and about the quality of the triumvirs’ recruits, so figures are reported here only as ranges handed down by the sources rather than as settled counts.',
      what: 'The battle is a double battle in the sources, and the sequence is disputed. One narration gives Antony a causeway built through the southern marsh to turn the enemy line, detected and blocked by a transverse wall thrown up by Cassius; another treats that work as the trigger for a general engagement begun by Antony’s assault on Cassius’ camp. In both, the first day yields two separate victories, one to each side, with Cassius dead by his own hand on a false report, and Brutus victorious over Octavian’s wing. The second action is dated differently in the accounts, a couple of days later in one reckoning and three weeks in another, and its decision is variously ascribed to a lure drawn against Brutus and to the fatigue of an army blockaded on poor ground.',
      consequence: 'Interpretation of the field turns on whether it closed a revolution or began one. The older view treats Philippi as the end of the senatorial cause, since the armies that had claimed to act for the republic were destroyed with their commanders. Work on the triumvirs’ settlement stresses what came after: provincial reorganisation in the East under Antony, land for discharged legions in Italy under Octavian, and a colony planted at Philippi itself, so the battle’s significance lies in the disposition of veteran land and provincial revenue. That dispute is not resolved by the field itself, which settled nothing about the form of Roman government, and absolute troop strengths are not reported here because the transmitted figures vary by more than a factor of two.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Philippi', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/philippi-42-bce/', publisher: 'Livius' },
  ],
  story: {
    cause: "Stabbers of a dead leader kept the sunrise lands. His friends crossed the water to meet them.",
    what: "The stabbers perched above a soggy path. Rivals trenched through the mud. Separate bursts of combat came several sunsets later.",
    consequence: "When the later burst ended the stabbers were dead. Their men changed sides. The pair of champions split the whole realm.",
  },
};

export const scipioAfricanus: EraFigure = {
  id: 'scipio_africanus',
  name: 'Scipio Africanus',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account names him Scipio Africanus at the battle in Tunisia in 202 BCE. The other says the armies of Scipio and Hannibal clashed at Zama on 19 October 202. The October day is absent from the battle narrative.',
  story: 'Rome’s commander beat Hannibal at Zama in 202 BCE. That African victory closed the Second Punic War.',
  bio: {
    primary: 'Scipio Africanus commanded the Roman army that defeated Hannibal at Zama in 202 BCE, ending the Second Punic War in Africa.',
    secondary:
      'Publius Cornelius Scipio led Rome’s forces against Hannibal in Africa. One account says a Roman army under his command met Hannibal in Tunisia in 202 BCE. The other says the armies of Scipio and Hannibal clashed at Zama. The life they share is the commander who won the final battle of the Second Punic War.',
    university:
      'Scipio Africanus is the Roman general whose army defeated Hannibal at Zama in 202 BCE. A battle narrative names him Scipio Africanus and sets the fight in Tunisia. A life of Hannibal dates the clash at Zama to 19 October 202 and pairs his name with Scipio’s. The October day is absent from the battle page, so it is not part of the shared life. What both affirm is his command and his victory over Hannibal at Zama.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Zama', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/15*.html', publisher: 'Loeb Classical Library' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hadrumetum', publisher: '1911 Encyclopaedia Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Hadrumetum', publisher: 'Wikipedia' },
  ],
};

const trasimene217March: EraLine = {
  id: 'trasimene_217_march',
  name: 'Arretium to Lake Trasimene',
  from: '-217-06-21',
  to: '-217-06-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Republic',
  summary:
    'In 217 BC Flaminius left Arretium, now Arezzo, and pursued Hannibal to the north shore of Lake Trasimene, where the Roman army was destroyed.',
  waypoints: [
    { name: 'Arezzo', lat: 43.4628957, lng: 11.8781675 },
    { name: 'Lake Trasimene', lat: 43.137693, lng: 12.102642 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lake_Trasimene', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
    { url: 'https://www.livius.org/articles/battle/lake-trasimene/', publisher: 'Livius' },
    { url: 'https://en.wikipedia.org/wiki/Arezzo', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Arezzo',
      publisher: '1911 Encyclopaedia Britannica',
    },
  ],
};

const trebia218Place: EraLine = {
  id: 'trebia_218_place',
  name: 'Trebia',
  from: '-218-12',
  to: '-218-12',
  domain: 'land',
  mover: 'Carthage',
  summary: 'In December 218 BCE Hannibal’s army defeated Rome on the lower Trebia beside Placentia, modern Piacenza.',
  waypoints: [{ name: 'Piacenza', lat: 45.0534751, lng: 9.6947461 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Trebia', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
  ],
};

const zama202March: EraLine = {
  id: 'zama_202_march',
  name: 'Hadrumetum to Zama',
  from: '-202',
  to: '-202',
  domain: 'land',
  routeKind: 'march',
  mover: 'Carthage',
  summary: 'In 202 BC Hannibal left Hadrumetum, now Sousse, marched inland, and camped near Zama, where Scipio Africanus defeated him.',
  waypoints: [
    { name: 'Sousse', lat: 35.8288284, lng: 10.6405254 },
    { name: 'Zama', lat: 36.1121194, lng: 9.2858705 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Zama', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/15*.html', publisher: 'Loeb Classical Library' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hadrumetum', publisher: '1911 Encyclopaedia Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Hadrumetum', publisher: 'Wikipedia' },
  ],
};

const philippi42Place: EraLine = {
  id: 'philippi_42_place',
  name: 'Philippi',
  from: '-42-10',
  to: '-42-10',
  domain: 'land',
  mover: 'Roman Republic',
  summary: 'In October 42 BCE the armies of Antony and Octavian faced the army of Brutus and Cassius on the ground between Philippi, its marsh and the Via Egnatia.',
  waypoints: [{ name: 'Philippi', lat: 41.0132841, lng: 24.2839744 }],
  sources: philippi42.sources,
};

export const cynoscephalae197: EraEvent = {
  id: 'cynoscephalae_197',
  title: 'Rome beats Philip V at the Dogs’ Heads',
  date: '-197-06',
  precision: 'month',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic', 'Macedon'],
  figures: [],
  note: "The battle article dates Cynoscephalae to June 197 BC on the hills in Thessaly, a Roman and Aetolian victory under Titus Quinctius Flamininus against Philip V, with Roman dead between 700 and 750 and Macedonian losses of 8,000 killed and 5,000 captured. Britannica dates the battle to 197 BCE, links the site with Vólos, and reads it as a legion beating a phalanx. It adds that at the Isthmian Games in 196 Flamininus declared the Greek states subject to Philip free.",
  levels: {
    primary: {
      cause: "In 197 BCE Rome met King Philip V of Macedon at Cynoscephalae in Greece.",
      what: "Roman soldiers defeated Philip’s army on that ground and held the field.",
      consequence: "Macedonian ambition was checked, and Roman weight in Greek affairs grew at once.",
    },
    secondary: {
      cause: "The Second Macedonian War brought Titus Quinctius Flamininus into Thessaly with Aetolian and Athamanian allies beside the legions, against Philip and his own officers on the ridge called the Dogs’ Heads.",
      what: "June fighting on those hills broke the Macedonian array. Roman dead are put between seven hundred and seven hundred and fifty. Philip’s loss is given as eight thousand killed and five thousand taken.",
      consequence: "The war’s military decision was this ridge. What remained was political: how far the cities that had obeyed the king would be left to themselves once his field army was gone.",
    },
    university: {
      cause: "Cynoscephalae is among the first open meetings of the Macedonian phalanx and the legion. Philip V still treated Greece as a kingdom’s forecourt. Rome, with the Aetolian League and Amynander’s Athamanians in the coalition, treated the same ground as a theatre in which a consular army could end a war without annexing every city it crossed. The hill country near Vólos, rather than a level plain chosen by the pikemen, set the conditions.",
      what: "Flexibility against a dense pike front is the lesson drawn from the day. Where the slope disordered the sarissa files, legionary swordsmen could work into the gaps. Strengths in the battle tradition put Rome near 26,000, including Aetolian foot and a small elephant force, against about 25,500, of whom 16,000 were phalangites. Those rolls are one reconstruction. The tactical claim does not need them: a phalanx that lost its dressing on broken ground could be struck in flank and rear, and the king’s left did not survive that geometry.",
      consequence: "At the Isthmian Games in 196 Flamininus declared that the Greek states which had been subject to Philip were free and independent of his rule. The proclamation converted a Thessalian victory into a settlement. Macedonian ambitions were checked, Roman influence increased, and the legion’s performance against the phalanx became an argument about the future of Hellenistic warfare, not only about one ridge in 197.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cynoscephalae",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Cynoscephalae",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A northern ruler seized those towns. A far city dispatched boats of soldiers.",
    what: "Fog hid a rocky spine. Fighters hit one side. A helper smashed the back.",
    consequence: "That win stopped the quarrel among those towns. The far city grew mightiest around.",
  },
};

export const metaurus207: EraEvent = {
  id: 'metaurus_207',
  date: '-207',
  precision: 'year',
  title: 'Battle of the Metaurus',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Rome', 'Carthage'],
  figures: [],
  note: "Livius dates Hasdrubal Barca’s death to 207 and follows him as Hannibal’s brother and as commander in Iberia: the Ebro frontier, Saguntum, his appointment in 218, and the defeat and death of the Scipios in 211, which he could not exploit. The battle article places the Roman victory of 207 near the Metauro, under Marcus Livius, Gaius Claudius Nero, and Lucius Porcius Licinus, with about 37,000 Romans against 30,000 men and 10 elephants. It gives Carthaginian losses as 10,000 killed and 5,400 captured, and Roman dead as 2,000 to 8,000. It does not print a day.",
  mapNote: "The Metaurus river in the Marches of Italy, where the two Roman armies concentrated and destroyed Hasdrubal’s army in 207 BC; the point sits on the river site printed by the article itself.",
  levels: {
    primary: {
      cause: "Hasdrubal Barca, Hannibal’s brother, was still in the field against Rome in 207 BCE.",
      what: "A Roman army met his Carthaginian force near the Metauro river in Italy and destroyed it.",
      consequence: "Hasdrubal was killed, and the plan of a second invading army in Italy died with him.",
    },
    secondary: {
      cause: "Their father Hamilcar had conquered in Iberia after Sicily was lost, and the younger son was left to hold that country when his brother marched for Italy. In 211 he and his partners killed the Scipios, then failed to make the victory grow.",
      what: "The river fight of 207 belongs to the Italian war rather than to that Spanish sequel. Marcus Livius, Gaius Claudius Nero, and Lucius Porcius Licinus commanded the Roman side. Hasdrubal did not leave the field alive.",
      consequence: "Rome’s win on the Metauro removed the brother who might have joined the army already in the peninsula. Carthage still held forces elsewhere, but this particular junction of the two brothers was closed.",
    },
    university: {
      cause: "The Barcid house treated Iberia as compensation for Sicily. Hasdrubal the Fair, their brother-in-law, had held the Ebro as a diplomatic frontier until his murder in 221. Hannibal then besieged Saguntum, left this Hasdrubal in command, and crossed the river in May 218. The younger brother’s war was therefore Spanish by appointment: in 211 he was to drive out the Scipios while Hannibal demonstrated against the capital in hope of saving Capua. The Scipios marched apart, were beaten, and were killed, and the victor could not exploit the result.",
      what: "The river fight stands in Italy in 207, apart from that unfinished Spanish sequel. Near the Metauro, a Roman force of about 37,000 met about 30,000 men and 10 elephants. Nero’s name beside Livius and Licinus is the signature of a command that had shifted strength north in time. Carthaginian losses are given as 10,000 killed and 5,400 captured, with most of the elephants gone, against a Roman dead-roll that swings from 2,000 to 8,000. The spread on the Roman side is a warning that the victory is firmer than the arithmetic.",
      consequence: "Killing Hasdrubal mattered because of who he was, not only because of the ground. He was the brother appointed to Iberia in 218 and the general who had destroyed the Scipios in 211. His death in 207, dated on his life as well as on the battle, ended any prospect that those Spanish laurels would be cashed as a second army beside Hannibal. The Republic did not thereby empty every Punic cantonment. It did end the junction this campaign had been built to make.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Metaurus",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/hasdrubal-3-barca/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A bold sibling crossed icy peaks. He hoped to find his kin.",
    what: "Soldier groups met beside flowing water. The visitors were smashed.",
    consequence: "The visitor chief died there. His meeting dream ended. Home stayed unhurt.",
  },
};

const metaurus207Place: EraLine = {
  id: 'metaurus_207_place',
  name: 'Metaurus',
  from: '-207',
  to: '-207',
  domain: 'land',
  mover: 'Roman Republic',
  summary:
    'In 207 BC two Roman armies concentrated at the Metaurus and destroyed Hasdrubal’s force before it could join Hannibal in the south.',
  waypoints: [{ name: 'Metaurus', lat: 43.7824, lng: 13.0145 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Metaurus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hasdrubal-3-barca/', publisher: 'Livius.org' },
  ],
};

export const alesia52: EraEvent = {
  id: 'alesia_52',
  date: '-52',
  precision: 'year',
  title: 'Siege of Alesia',
  kind: 'siege',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Republic', 'Gaul'],
  figures: [],
  note: 'Wikipedia dates the fighting to September 52 BC and carries modern estimates of 70,000 to 180,000 men engaged, and says some 80,000 men were garrisoned in Alesia. The Britannica account prints the year alone, with 80,000 troops shut in the prepared fortress of Alesia and 60,000 Romans outside, and has Vercingetorix exhibited in a triumph in 52 and executed six years later. The year, the investment of Alesia and the surrender are the shared core; the size of the relief army is not. Both have him hold Gergovia and then fall back on Alesia. A fight between those two places is named only on the battle page.',
  mapNote: 'After holding Gergovia, Vercingetorix fell back on Alesia, above Alise-Sainte-Reine, and in 52 BC Caesar starved the fortress into surrender.',
  levels: {
    primary: {
      cause: 'In 52 BC a Gallic chief named Vercingetorix raised one great rising of the Gallic tribes against Julius Caesar, the Roman commander who had all but finished taking Gaul.',
      what: 'Caesar shut Vercingetorix and about 80,000 men inside the hill town of Alesia and ringed it with works. A relief army attacked from outside while the men inside attacked from within, and both attacks failed. The town ran out of food and gave up.',
      consequence: 'Vercingetorix was taken to Rome in chains. The rest of Gaul passed under the Roman Republic, and the long war there was over in all but name.',
    },
    secondary: {
      cause: 'Caesar had spent the previous years wearing the Gallic tribes down one after another, and by 52 BC the country looked settled. Vercingetorix, a chieftain of the Arverni, turned that quiet into a single rebellion. He took command of a confederation of tribes and fell on the Roman garrisons. Caesar recalled his legions and marched north to answer him. Earlier that summer the Gauls had held the hill fort of Gergovia against a Roman assault, so the war had already become a contest of camps and marches before either side had won a decision.',
      what: 'Vercingetorix withdrew the bulk of his host into Alesia, a fortified town set on a high hill with water on two sides. Caesar judged the place too strong to storm and chose a blockade instead, throwing works around it so that nothing could enter or leave. A relief force of Gallic tribes arrived and pressed the outer line while the defenders fell on the inner line at the same hour. The Roman lines held through the crisis and the relievers dispersed. With eighty thousand mouths and the townspeople shut inside, starvation did the rest, and Alesia surrendered.',
      consequence: 'The surrender ended organised resistance. Vercingetorix was carried to Rome, shown in a triumph and kept in custody until his death years later. The remaining part of Gaul became territory of the Roman Republic, and no Gallic army again threatened the province on this scale. Caesar had lost the initiative once at Gergovia and recovered it at Alesia, where the works he built decided the war without a set battle in the open.',
    },
    university: {
      cause: 'By 52 BC the Roman province of Gaul had been reduced in a decade of campaigning, and Roman garrisons had gone into winter quarters among the tribes. Vercingetorix of the Arverni engineered a coordinated rising, one that struck the garrisons before the campaigning season opened and momentarily dispersed Roman detachments. Caesar reassembled his legions and moved against the rebel host. The two commanders had already met that summer at Gergovia, an Arvernian hill fort that Vercingetorix held against a direct assault, and a further action followed before the Gauls fell back. Contemporary counts for the forces in the field rest on Roman reporting, so modern scholars treat every figure as an upper bound and disagree about the scale of the relief army by a factor of several.',
      what: 'The engagement is better described as a blockade than as a pitched battle. Alesia was an oppidum on a high ground with streams on two sides, and after the failure of his assault the Roman commander committed to investment: a line of circumvallation facing the town, and when a relief army approached, a second line of contravallation facing the country, giving the legionaries a work to fight behind on either flank. The relievers came in strength and struck the inner works while the garrison sallied against the same sector, and the pressure told at one point before a counterstroke restored the line and the confederates dispersed. The garrison, holding some eighty thousand fighting men plus the resident population, was consumed by its own shelter and capitulated.',
      consequence: 'Alesia closed the Gallic War as a field contest. The captured leader was taken to Rome, exhibited at a triumph, and held until his execution several years later, a fate reserved for a foreign commander rather than a provincial enemy. What was left of Gaul passed under the Roman Republic and was organised as territory administered from Rome. The identification of the site above Alise-Sainte-Reine was itself argued for generations, which matters for any map of the campaign, and the ancient figures for besieged and relieving forces remain contested, with modern estimates spanning hundreds of thousands of men.',
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Alesia",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/alesia-52-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A Gallic leader gathered many tribes. He rose against the Roman general in Gaul.",
    what: "The Roman ring of walls trapped the defenders. Outside helpers and trapped men both struck, then the grain ran out.",
    consequence: "The Gallic leader was chained for a parade in Rome. Nearly all of Gaul then belonged to the Republic.",
  },
};

const alesia52March: EraLine = {
  id: 'alesia_52_march',
  name: 'Gergovia to Alesia',
  from: '-52',
  to: '-52',
  domain: 'land',
  routeKind: 'march',
  mover: 'Gaul',
  summary:
    'In 52 BC, after holding Gergovia, Vercingetorix fell back on Alesia, and Caesar starved the fortress into surrender.',
  waypoints: [
    { name: 'Gergovia', lat: 45.7126616, lng: 3.1255068 },
    { name: 'Alesia', lat: 47.5364014, lng: 4.4915523 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alesia', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Vercingetorix', publisher: 'Britannica' },
  ],
};

export const thermopylae191: EraEvent = {
  id: 'thermopylae_191',
  date: '-191',
  precision: 'year',
  title: 'Rome breaks Antiochus at Thermopylae',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic', 'Seleucid Empire'],
  figures: ['antiochus_iii'],
  note: 'Both accounts give the year 191 BC and the pass of Thermopylae. One also gives 24 April, which the other does not print, so the date stays at the year. The king landed at Demetrias in the autumn of 192. One account then sends him to Lamia, on to Chalcis, and back to Lamia before the pass. The other has the landing and later the fight at the pass, without that same list of towns, so Demetrias is not drawn as the start of one road. About ten thousand men at the landing, and twelve thousand infantry with elephants at the pass, are one account’s figures. The flight to Chalcis and Ephesus after the defeat is a retreat, and no town on it is marked.',
  mapNote: 'The pass of Thermopylae, where a Roman army turned Antiochus III in 191 BC and the Seleucid force in Greece broke.',
  levels: {
    primary: {
      cause: 'A king named Antiochus brought his army into Greece. He said he was setting the Greek towns free from Rome, and some Greeks asked him to come.',
      what: 'In 191 BC the Roman commander Glabrio chased him to a narrow coastal pass called Thermopylae. The Romans slipped around the heights at night and fell on the troops, who ran for their ships.',
      consequence: 'Antiochus lost his whole army and sailed away. Rome now held Greece, and the war moved east across the sea into Asia.',
    },
    secondary: {
      cause: 'After Rome defeated Macedon, the Aetolian League, unhappy with Roman power, invited king Antiochus III of Syria to lead them and made him their commander in chief. He crossed from Asia with a small force in 192 BC, landed at Demetrias and seized Euboea, hoping a wider rising would follow.',
      what: 'The two sides met at Thermopylae in April 191 BC, where Antiochus tried to block the pass with his Seleucid pikemen and his Aetolian allies. A Roman column under the consul Manius Acilius Glabrio turned the heights in the darkness, and the Aetolian wing broke first. Outflanked, the royal army collapsed and scattered back to the coast.',
      consequence: 'Thermopylae ended Seleucid power in mainland Greece within months of the landing at Demetrias. Antiochus escaped by sea, first to Chalcis and then to Ephesus. Rome kept the initiative, carried the war across the Hellespont, and met the same king again at Magnesia in 190 BC.',
    },
    university: {
      cause: 'The chronology is contested. Some accounts date the Roman landings and the fighting at Thermopylae to late 191 or even 190, while the Livian tradition fixes the battle on 24 April 191 BC. Antiochus III had been drawn in by the Aetolian League, which made him strategos after his landing at Demetrias in 192, but he counted on a pan-Hellenic rising that never came, leaving a thin force isolated before Glabrio’s legions arrived.',
      what: 'At Thermopylae the Seleucid phalanx and its Aetolian allies held the pass itself, yet the position turned on the open ground behind it. A detachment of the consul’s troops scaled the heights that had undone Leonidas generations before, struck the Aetolian contingent, and threw the line into disorder. The Aetolian failure was decisive: their routed levies laid bare the phalanx’s flank and made the pass untenable within hours.',
      consequence: 'The defeat stripped the Seleucids of Greece and pushed the war into Asia, where Rome and Pergamon fought on to Magnesia. That battle is dated 190 or 189, a split turning on the reckoning of the consulships, and the gap is slight beside its result. Some scholars argue the speed of the collapse owed less to Roman numbers than to the sudden failure of the Aetolian allies, whose panic unbalanced the whole position almost at once.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Thermopylae_(191_BC)', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Roman%E2%80%93Seleucid_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antiochus-III-the-Great', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A rich ruler marched into those lands. He promised freedom. Locals invited him.",
    what: "Chasers pinned him in a tight shore gap. Dark climbers dropped on his men. They fled to boats.",
    consequence: "The ruler’s followers vanished and he left by water. The far city kept those lands. Fighting shifted onward.",
  },
};

const demetriasThermopylae191: EraLine = {
  id: 'demetrias_thermopylae191',
  name: 'Thermopylae',
  from: '-191',
  to: '-191',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 191 BC the consul Manius Acilius Glabrio turned Antiochus III’s position at the pass of Thermopylae, and the Seleucid army in Greece broke.',
  waypoints: [{ name: 'Thermopylae', lat: 38.7956235, lng: 22.5100841 }],
  sources: thermopylae191.sources,
};

export const carthagoNova209: EraEvent = {
  id: 'carthago_nova_209',
  date: '-209',
  precision: 'year',
  title: 'Scipio takes Carthago Nova',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['scipio_africanus'],
  note: 'Both families date the assault to 209 BC and both equate the city with modern Cartagena, and both carry the same next step of the campaign south to Baecula, where one prints the spring of 208 and the other 208, so those two towns are joined. The account that names the Roman base at Tarraco as the starting point of the march is not matched by the other, so Tarraco stays off the road. The site of Baecula is disputed inside the evidence: the battle article printed coordinates put it near Santo Tomé, while another account brackets Baecula with Bailén, some sixty kilometres to the west, so the second pin follows the printed figures and the disagreement is left standing. The waded lagoon and the tide are reported as a story about the assault, not as a route.',
  mapNote: 'Carthago Nova on the Iberian coast, the Punic capital taken by assault in 209 BC, and the road south to Baecula, where Scipio fought Hasdrubal the next year.',
  levels: {
    primary: {
      cause: 'Rome had lost two heavy battles in Spain. Scipio did not want to fight the Carthaginian armies one at a time, so he aimed instead at their rich capital, New Carthage.',
      what: 'Early in 209 BC the Romans came by land and by sea. While the gates were pressed, five hundred men waded across the shallow lagoon, climbed the north wall and opened the way in.',
      consequence: 'Rome took silver, stores, ships and hostages, and treated the captives kindly. Carthage lost its best Spanish base, and within a few years it lost Spain itself.',
    },
    secondary: {
      cause: 'After two Roman defeats in 211 BC, in which his father and his uncle were killed, Scipio took over in Spain with a modest army. Three Carthaginian armies were scattered across the peninsula and too far apart to help one another, so he marked out the capital instead: New Carthage held the treasury, the arsenal, the silver mines of the nearby hills and the hostages taken from Iberian tribes. He told even his own officers nothing of the target.',
      what: 'The blow fell from two sides at once, against the eastern entrance and from the warships across the harbour. Both assaults were beaten back until the afternoon, when Mago drew men off the northern wall facing the lagoon. Scipio at once sent five hundred picked soldiers wading through that broad, shallow water; they scaled the wall almost unopposed, fought through the streets, forced the entrance from within and let the army in. Mago held the citadel a little longer and then surrendered.',
      consequence: 'The city gave Rome a deep-water harbour, a full treasury, a working mint, merchant vessels and more than three hundred Iberian hostages, whose generous release won the Romans friends among the tribes. Punic sea communications were cut and the war in Iberia became largely self-supporting for Rome. Scipio then beat Hasdrubal Barca at Baecula in 208 and triumphed at Ilipa in 206, by which year Carthage had lost the peninsula.',
    },
    university: {
      cause: 'Scipio’s command in Iberia carries a chronological problem: modern readings of Livy and Polybius differ over whether the crossing and the stroke against New Carthage belong to 210 or to 209, and the ancient record was written long after the event. Polybius has him gathering intelligence at Tarraco and learning from Spanish fishermen that the water falls daily, which suits an objective chosen deliberately; the wide dispersal of the three Punic armies, together with the secrecy around the march, invites the opposite reading, that a wealthy, weakly held capital simply presented the least costly opening available to a commander short of men.',
      what: 'The topography is better grasped than the order of events. New Carthage stood on a promontory between a deep south-facing bay and a broad, shallow tidal lagoon, joined to the mainland by a narrow isthmus, so that escalade from ships and assault from the land side could be attempted together. Both were repelled until the garrison thinned its northern wall; a picked force of five hundred then forded the lagoon and took the heights unopposed. Whether that exposure reflects a predictable afternoon ebb, as Polybius implies, a steady north wind, as Livy rationalises two centuries later, or good fortune exploited after the fact, remains unsettled.',
      consequence: 'The sack yielded metal, materiel, merchant vessels and hostages, and the courtesy shown to the latter is presented by our sources as calculation rather than kindness. Accounts that say the capture broke Carthaginian power in Spain overstate the case: Hasdrubal Barca remained in the field until Baecula in 208, and Punic rule ended only after Ilipa in 206. What the coup undeniably did was transfer the best harbour, mines and treasury of Iberia to Rome, and furnish Scipio with a reputation for divine favour, including a rumoured link with Neptune, that served him through the rest of his career.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_New_Carthage', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Carthago_Nova', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Scipio-Africanus', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A young commander skipped the enemy hosts and struck their treasure port.",
    what: "Attackers blocked the doors. Others splashed over a low pool and scaled the rampart.",
    consequence: "They seized coin, supplies, boats, and prisoners, and were gentle. The enemy soon surrendered that country.",
  },
};

const carthagoNovaBaecula208: EraLine = {
  id: 'carthago_nova_baecula208',
  name: 'Scipio from Carthago Nova to Baecula',
  from: '-209',
  to: '-208',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Republic',
  summary: 'After storming Carthago Nova in 209 BC, Scipio led the same army south against Hasdrubal Barca, who had wintered at Baecula on the Baetis, and fought him there early in 208 BC.',
  waypoints: [{ name: 'Carthago Nova', lat: 37.6155018, lng: -0.987511 }, { name: 'Baecula', lat: 38.007, lng: -3.119 }],
  sources: carthagoNova209.sources,
};

export const baecula208: EraEvent = {
  id: 'baecula_208',
  date: '-208',
  precision: 'year',
  title: 'Scipio defeats Hasdrubal at Baecula',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['scipio_africanus'],
  note: 'Encyclopaedia Britannica and Wikipedia both date the battle to 208 BC and place it at Baecula on the upper Baetis, the modern Guadalquivir. The site is disputed inside the evidence: the battle article prints coordinates near Santo Tomé, while the Britannica biography brackets Baecula with Bailén, some sixty kilometres to the west, so the campaign line keeps the printed figures and the disagreement is left standing. Hasdrubal’s retreat over the western Pyrenees into Gaul and on to Italy is recorded without a named town between them, so no second pin is added and the battle stays anchored to the march that ends there.',
  mapNote: 'Baecula on the upper Baetis, the Carthaginian winter base in southern Spain that Scipio attacked in 208 BC, shown as the far end of the march from Carthago Nova.',
  levels: {
    primary: {
      cause: 'Hasdrubal Barca held the Carthaginian heartland of southern Spain and had wintered his army at Baecula on the upper Baetis. Scipio marched south to crush him before he could reinforce Hannibal.',
      what: 'Hasdrubal drew up on a steep plateau guarded by ravines and the river. Scipio attacked in front of him, carried the position, and broke the Carthaginian line.',
      consequence: 'Heavy Carthaginian losses fell on the field, and Hasdrubal slipped away with the wreck of his army. He took the war over the Pyrenees and into Italy.',
    },
    secondary: {
      cause: 'After Rome lost Carthago Nova in 209 BC, Scipio Africanus pushed south through Iberia to remove the Carthaginian base. Hasdrubal Barca, who had wintered his army at Baecula on the upper Baetis, faced the Roman approach. Reinforcing Hannibal in Italy was the prize, and Scipio meant to destroy Hasdrubal’s army before it could leave Spain.',
      what: 'Hasdrubal chose a strong defensive position on a high, steep plateau south of Baecula, protected by ravines on the flanks and the river to the front and rear. Scipio attacked anyway. The Carthaginian line was broken, and many of Hasdrubal’s soldiers were killed or captured as the route north opened.',
      consequence: 'Hasdrubal escaped with the remains of his army, mainly Celtiberian mercenaries and Gallic warriors, and led them over the western passes of the Pyrenees into Gaul and on to Italy, trying to join his brother Hannibal. Rome held the initiative in southern Spain.',
    },
    university: {
      cause: 'The Battle of Baecula falls in the Roman campaign of 208 BC, after the fall of Carthago Nova and before Hasdrubal’s march into Italy. Encyclopaedia Britannica styles it a defeat of Hasdrubal Barca at Baecula, bracketed with Bailén in Baetica, while the battle account places it on the upper Baetis, the modern Guadalquivir, near Santo Tomé. The two identifications are some sixty kilometres apart, and the card leaves the disagreement standing. Scipio, holding the initiative after Carthago Nova, forced a battle with the Carthaginian field army before it could reinforce Hannibal.',
      what: 'Hasdrubal drew his army up on a high, steep plateau south of Baecula, a position protected by ravines on the flanks and by the river to the front and rear, and expected the attack. Scipio assaulted the position regardless. The fighting broke the Carthaginian line, and the ancient accounts counted heavy losses, with Livy and Polybius giving different figures for the killed and captured. Hasdrubal himself escaped with the remnants, described as mainly Celtiberian mercenaries and Gallic warriors.',
      consequence: 'The battle cost Carthage southern Spain and a field army. Hasdrubal carried the wreck of his force over the western Pyrenees passes into Gaul and subsequently into Italy, attempting to join his brother Hannibal, and was stopped and destroyed at the Metaurus the following year. For Rome, Baecula secured the Iberian base and kept the initiative, and the campaign that followed moved the war out of Spain and toward the heart of the Hannibalic effort.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Baecula', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Scipio_Africanus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Scipio-Africanus', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: 'Hasdrubal held southern Spain with a strong army. Scipio marched to crush him.',
    what: 'Scipio stormed the steep plateau. The Carthaginian line broke and was cut apart.',
    consequence: 'Hasdrubal fled north with the wreck. Rome held the road to Italy.',
  },
};

export const carthagePeace201: EraEvent = {
  id: 'carthage_peace_201',
  date: '-201',
  precision: 'year',
  title: 'Rome dictates the peace that ends the Second Punic War',
  kind: 'treaty',
  fronts: ['africa'],
  countries: ['Roman Republic', 'Carthage'],
  figures: [],
  note: 'Encyclopaedia Britannica and Wikipedia both date the peace to 201 BC, the year the Second Punic War ended, and both give the same shape of terms: Carthage ceded Spain, surrendered its fleet, paid a large indemnity and gave up an independent foreign policy. Wikipedia prints the indemnity as 10,000 silver talents over 50 years and the fleet limit as ten warships; Britannica states the cession of Spain and the surrender of the navy without those exact figures. The card states the shared terms and leaves the precise numbers to the longer accounts.',
  mapNote: 'Carthage, the African capital that accepted the terms Rome dictated in 201 BC, ending the Second Punic War and stripping Carthage of its overseas territories and its independent foreign policy.',
  levels: {
    primary: {
      cause: 'The Second Punic War ended with Rome victorious and Carthage spent. Scipio Africanus had invaded Africa and won at Zama, and Carthage had to accept the terms Rome offered.',
      what: 'The peace stripped Carthage of its overseas territories and some of its African ones. It surrendered its fleet, paid an indemnity, and gave up its independent foreign policy.',
      consequence: 'Carthage survived but was crippled, unable to act as an independent power. Rome was left master of the western Mediterranean.',
    },
    secondary: {
      cause: 'After Scipio Africanus invaded Carthaginian territory in Africa and defeated the forces there, Carthage sued for peace. The war that had begun with Hannibal in Spain now reached the African capital, and the Carthaginians sent envoys to accept the terms Rome dictated.',
      what: 'The peace treaty stripped Carthage of all of its overseas territories and some of its African ones. An indemnity of 10,000 silver talents was to be paid over 50 years. Carthage was forbidden to possess war elephants, and its fleet was restricted to ten warships.',
      consequence: 'Carthage lost its empire, its navy and the right to wage war abroad without Roman leave. It remained a city, but no longer a power that could challenge Rome in the Mediterranean.',
    },
    university: {
      cause: 'The peace of 201 BC closed a war that had begun in 218 BC with Hannibal’s advance from Spain. Encyclopaedia Britannica dates the conflict 218 to 201 and records that the Carthaginians accepted Scipio’s terms; Wikipedia frames it as a war between Rome and Carthage from 218 to 201 and lists the settlement among its consequences. Both place the decision with Scipio Africanus, who had carried the war to Africa after Zama, and both present the result as a dictated peace rather than a negotiated settlement between equals.',
      what: 'The terms are consistent across the two accounts. Carthage kept its African heartland but lost all overseas territory, including Spain, and surrendered its fleet. It undertook to pay a large indemnity, which Wikipedia quantifies as 10,000 silver talents across 50 years, and it was forbidden war elephants. Its navy was cut to ten warships, enough only for policing, and it forfeited the right to conduct foreign policy independently, which placed its external affairs under Roman influence.',
      consequence: 'The settlement ended the Second Punic War and fixed the balance of power in the western Mediterranean for over a generation. Carthage, though it soon recovered economically, could no longer build an independent empire or army, and its inability to defend itself after the peace contributed to the Roman demand for its destruction in 146 BC. For Rome, the peace secured Iberia, the fleet and a client status that shaped the following century.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Punic_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Second-Punic-War', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: 'Carthage had lost the war. Scipio had beaten it in Africa.',
    what: 'Rome dictated harsh terms. Carthage gave up Spain, its fleet, and its independence.',
    consequence: 'Carthage survived but could no longer challenge Rome. The sea passed to Rome.',
  },
};

const carthagePeace201Place: EraLine = {
  id: 'carthage_peace_201_place',
  name: 'Carthage',
  from: '-201',
  to: '-201',
  domain: 'land',
  routeKind: 'site',
  mover: 'Carthage',
  summary: 'Carthage accepted the terms Rome dictated in 201 BC, ending the Second Punic War: it ceded Spain, surrendered its fleet, paid an indemnity and gave up its independent foreign policy.',
  waypoints: [{ name: 'Carthage', lat: 36.8548083, lng: 10.3309924 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Punic_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Second-Punic-War', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const syracuse212: EraEvent = {
  id: 'syracuse_212',
  date: '-212',
  precision: 'year',
  title: 'Rome takes Syracuse after two hard seasons',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Syracuse'],
  figures: [],
  note: 'The pin sits at Syracuse because both accounts fight over that one city and never split it into more than its quarters, and the modern city of Siracusa stands on the same south-east corner of Sicily. The opening year is not shared: the longer account dates the war to 214 while it dates the investment of the city by sea and land to 213, and the shorter accounts likewise begin with the blockade in 213, so the entry keeps 213 for the siege itself and does not count the earlier fighting. The end is hedged in one place only, where the fall of the city is given as the autumn of 212 or the spring of 211; the other accounts end it in 212, which is the year used here. How long the last quarter held out is disputed inside the evidence: one account gives the citadel a lengthy eight-month siege, another only a few weeks. The death of Archimedes is told two ways too, one account having him slain in defiance of Marcellus’ orders, the other refusing to choose between the versions. No account gives a day of the month.',
  mapNote: 'Syracuse, the Greek city on the south-east corner of Sicily, today Siracusa in Italy. Roman attacks came from the Great Harbour and the Epipolae ridge; the night escalation of 212 took the outer city, and the last resistance came from the citadel quarter of Achradina.',
  levels: {
    primary: {
      cause: 'Rome had long protected Syracuse, a rich Greek city on the coast of Sicily. When its new government made friends with Carthage, the senate sent ships and soldiers to shut it in.',
      what: 'Roman engines came by sea and by land, but the inventor Archimedes built cranes and throwers that smashed them. Two hard seasons passed before a night party slipped through the walls.',
      consequence: 'The city was sacked and its people sold into slavery. A legionary killed old Archimedes beside his drawings, and Sicily never governed itself again.',
    },
    secondary: {
      cause: 'Syracuse had kept its freedom by standing beside Rome since the First Punic War, and king Hiero II guarded that bargain for half a century. His death in 214 handed the city to a young council that Hannibal had just flattered with promises. The brothers Epicydes and Hippocrates drove that council into open war. Rome could not suffer an enemy harbour so close to Italy, so the proconsul Marcus Claudius Marcellus arrived with a fleet and a land army.',
      what: 'Marcellus hauled siege towers and scaling ladders into the Great Harbour, and the engines credited to Archimedes answered them: cranes that seized a ship, lifted it and dropped it upside down, plus torsion pieces spitting darts. Sailors refused to close with the walls, so the blockade dragged on while harvests failed and a Carthaginian relief column melted away from fever. In 212 the Romans learned the Syracusans would drink hard at the festival of Artemis; a picked party climbed the outer works in the dark, then an Iberian prefect inside Achradina let them in at a postern.',
      consequence: 'The sack of 212 finished Syracuse as a state. Marcellus guarded pro-Roman households, then let his troops strip temples and palaces, and the artwork shipped to Rome reshaped what wealthy Romans collected. Survivors were sold up in large numbers and the island was taxed as one province, feeding Roman armies for the rest of the war. That a common soldier had killed the greatest mathematician alive, over a scratch in the dust, became the story told about the victory.',
    },
    university: {
      cause: 'The Syracusan monarchy survived by doing one thing brilliantly: never fighting Rome. Hiero II bought fifty years of autonomy after the First Punic War and turned his harbour into the grain depot that made Roman Sicily work. His death in 214, weeks after Cannae, shattered that calculation. Hannibal wanted a central Mediterranean base, the Carthaginian faction inside the city offered him one, and the Syracusan council gambled that Rome was far too busy to answer. It was not. The senate handed one commander both the fleet and the land force, an unusual concentration revealing how much weight the west still carried after Italy had been bled.',
      what: 'Marcellus struck the harbour face and the Epipolae ridge together, and both escalades were broken by machinery ancient writers credit to Archimedes: heavy cranes that hooked boarding vessels and capsized them, short-range torsion engines throwing grapnels and dart-salvos, and perhaps mirrors that set rigging alight, a detail most scholars reject. Facing such losses he abandoned direct assault for a double blockade, the cheaper option, while sickness and famine worked on both camps. In 212 intelligence about the Artemis festival supplied the opening: a night escalation of the outer city, then formal investment of Achradina, whose prefect Moeriscus was bought to open a post during a feint.',
      consequence: 'The fall closed the Greek political world of the central Mediterranean, since the last autonomous city on Sicily was folded into a provincial system taxing grain for the remainder of the war. The plunder was enormous and culturally transformative, because Marcellus shipped sculpture and panel paintings into Rome and ignited a long argument over whether Hellenising Roman taste softened Roman character. Archimedes died in the confusion, cut down by a soldier ignorant of who he was, and that killing gave the campaign a moral unease ancient authors kept revisiting. Militarily it proved engineered defence could neutralise superior numbers for years, an expensive lesson as the war moved to Iberia and Africa.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Syracuse_(214%E2%80%93212_BC)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Syracuse-214-212-BCE', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2024/https://www.britannica.com/biography/Archimedes', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A harbour town changed sides, so attackers arrived to close it off.",
    what: "A wise builder wrecked their machines. Much later, men crept in after dark.",
    consequence: "Houses were looted and families enslaved. The grey thinker died over his sketches. The island lost self-rule.",
  },
};

const syracuse212Place: EraLine = {
  id: 'syracuse_212_place',
  name: 'Syracuse',
  from: '-213',
  to: '-212',
  domain: 'land',
  mover: 'Roman Republic',
  summary: 'Rome invested the Greek city of Syracuse by sea and land from 213 and took it in 212 BC, the year Archimedes was killed.',
  waypoints: [{ name: 'Syracuse', lat: 37.0315752, lng: 15.2124277 }],
  sources: syracuse212.sources,
};

export const gergovia52: EraEvent = {
  id: 'gergovia_52',
  date: '-52',
  precision: 'year',
  title: 'Vercingetorix holds Gergovia and Caesar withdraws',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Republic', 'Gaul'],
  figures: ['julius_caesar'],
  note: 'Both accounts agree on the year, on the place named Gergovia, and on the outcome that the hill-fort was not carried. The pin sits at the small settlement that carries the name today, the hamlet of Gergovie in the commune of La Roche-Blanche, because that is what the longer account equates the site with, and it is not placed at the nearby regional city of Clermont-Ferrand, which is given only as a reference point. That equation is not shared: the shorter account speaks simply of the Arvernian hill-fort of Gergovia and never names a modern town. The scale of the losses is disputed inside the longer account, which reports the tally Caesar himself gives, forty-six centurions and seven hundred legionaries, alongside the modern view that several thousand Romans and Aedui fell; the shorter account gives no numbers. What followed is split too: the longer account has Caesar the better of the next engagement near the Vingeanne, while the shorter one treats the attack that followed as a failure that forced the retreat to Alesia. The longer account also places the day in July or the summer, the shorter only in the year, and the capture of the town is never claimed by either. The account of Avaricum and the 1911 life of Caesar both send him from that town, now Bourges, on to the investment of Gergovia.',
  mapNote: 'In 52 BC Caesar took Avaricum, now Bourges, and marched on to invest Gergovia, where the assault failed.',
  levels: {
    primary: {
      cause: 'In winter 53 BC Vercingetorix took back Gergovia, his own people’s capital, and Caesar had to march at once or lose the Aedui.',
      what: 'Before Gergovia’s walls a Roman withdrawal order went unheard. The tired legions stormed the hill-fort without ladders, and Vercingetorix’s cavalry broke them.',
      consequence: 'Caesar raised the siege and marched north to friendly ground. Nearly all free Gaul now backed Vercingetorix, and the war ran on to Alesia.',
    },
    secondary: {
      cause: 'Driven out of Gergovia by its own council, Vercingetorix returned in the winter of 53 BC with country support and was proclaimed king of the Arverni. Caesar faced an unattractive choice: winter quietly and advertise Roman weakness to the Aedui, or advance and stretch his grain. He parked two legions and the baggage at Agedincum, took Avaricum, then sent Labienus north with four legions to pin the tribes there. Vercingetorix shadowed the Allier and burned every bridge, so Caesar feinted south at night below Varennes, rebuilt the crossing, and reunited his column.',
      what: 'Caesar meant investment, not a storm. A night raid took the hill that fed the defenders, and a trench linked it to his camp, leaving Gergovia one thin stream. Then the 10,000 Aedui he had counted on went over and struck his train; he beat their army and came back with Aedui infantry. One legion served as bait, three camps fell, and a retreat was ordered to lure the Arverni off the heights. The order went unheard. Legionaries climbed without ladders, mistook their own Aedui allies for foes, and a dismounted cavalry charge finished them.',
      consequence: 'Caesar lifted the siege and withdrew north-east into Aedui land, pursued by a commander hoping to annihilate him, and only steadied after joining Labienus at Agedincum. The Aedui now joined Vercingetorix openly, and their lead pulled the rest of unconquered Gaul into one front for the first time in the war. Manoeuvre and raiding followed through the summer until the armies met at the Vingeanne and then at Alesia, where the revolt was broken. Gergovia itself stayed influential for generations, until civic life was shifted to Augustonemetum between about AD 10 and 20.',
    },
    university: {
      cause: 'Every narrative of this campaign descends from Caesar’s own Commentaries, since no Gallic account survives, which means the only strategic reasoning on offer is his. Expelled from Gergovia by the Arvernian oligarchy, Vercingetorix spent the winter of 53 BC recruiting among the rural poor and displaced, retook the oppidum, and was proclaimed king. Caesar claims a genuine dilemma: wintering still would advertise weakness to his Aedui allies and cost their support, while advancing meant exposing long communications. He garrisoned Agedincum, reduced Vellaunodunum, Genabum and Noviodunum, resupplied at Avaricum, and detached four legions under Labienus to hold the north. Topography then dictated the shape of the fight, for the heights stand roughly 360 metres above the plain on a plateau about 1,500 by 700 metres with a single practicable entrance, a position a small force could hold.',
      what: 'Caesar’s method was investment. A night raid put two legions on the height that watered and fed the garrison, and a parapetted double trench linked it to the main camp, cutting the defenders down to one meagre stream. A political failure then nearly undid the blockade: Convictolitavis, an Aeduan chief elevated by Caesar himself, persuaded the 10,000 tribesmen promised as line guards to desert to Vercingetorix. Caesar pulled four legions off the works, encircled and beat the Aeduan force, restored the pro-Roman faction, and resumed the blockade with 10,000 Aeduan infantry. He next offered one legion as a decoy, took three camps on better ground, and ordered a retirement meant to lure the Arverni off the heights. Most of the army never heard it, assaulted the walls without ladders, engaged their own reinforcements as hostile, and a dismounted cavalry charge finished the affair.',
      consequence: 'The reported loss of 46 centurions and 700 legionaries is widely doubted, since a rout on this scale with tens of thousands of allied troops engaged looks like understatement, especially if auxiliary dead were simply left out; several thousand Romans and Aedui killed is the modern guess. Militarily the war was not decided here. Caesar extricated his army, reunited with Labienus at Agedincum, and later prevailed at the Vingeanne and at Alesia, where Vercingetorix surrendered. Politically the year turned: the aura of invincibility went, the Aedui defected, and for the first and only time most of unconquered Gaul acted as one front, while Vercingetorix withstood rivalry from chiefs such as Eporedorix. Long after, Napoleon III banked excavations, a nearby village was renamed for the site in 1865, a monument rose on the plateau in 1900, and a museum opened there in 2019.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gergovia', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Vercingetorix', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Avaricum', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Vercingetorix', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Caesar,_Gaius_Julius', publisher: '1911 Encyclopaedia Britannica' },
  ],
  story: {
    cause: "In the cold months a rebel reclaimed his hill town. The invader had to hurry.",
    what: "A recall shout never reached them. Weary soldiers rushed the hilltop barehanded. Horse riders scattered them.",
    consequence: "The invader quit and walked towards friends. Almost every tribe cheered the rebel. Fighting continued.",
  },
};

const gergovia52March: EraLine = {
  id: 'gergovia_52_march',
  name: 'Avaricum to Gergovia',
  from: '-52',
  to: '-52',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Republic',
  summary: 'In 52 BC Caesar took Avaricum, now Bourges, and marched on to invest Gergovia, where Vercingetorix held the hill and the assault failed.',
  waypoints: [
    { name: 'Bourges', lat: 47.0811658, lng: 2.399125 },
    { name: 'Gergovia', lat: 45.7126616, lng: 3.1255068 },
  ],
  sources: gergovia52.sources,
};


/**
 * Magnesia, -190: Rome and Pergamon end the Seleucid hold on Asia Minor. Wikipedia
 * 'Battle_of_Magnesia' and the Britannica life of Antiochus III are both cached. The shorter
 * one prints no year for the fight, so the winter of 190/189 is left to the note; the longer
 * one alone carries the days before the engagement and the elephant panic, and the shorter one
 * alone carries the terms imposed at Apamea.
 */
export const magnesia190: EraEvent = {
  id: 'magnesia_190',
  date: '-190',
  precision: 'year',
  title: 'Rome and Pergamon end the Seleucid hold on Asia Minor at Magnesia',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Republic', 'Seleucid Empire'],
  figures: ['antiochus_iii'],
  note: 'The two pages agree that a Roman army and its Pergamene allies beat the army of Antiochus III near Magnesia in Asia Minor, and that the peace of Apamea followed. They disagree about the calendar: the Wikipedia article dates the fighting to December 190 or January 189, while the Britannica article prints no year for the fight itself and dates only the Roman crossing of the Hellespont to 190. Since one page alone prints 189, the year 190 is used and the winter split is recorded here rather than in the reader text. Losses are omitted, because ancient totals and modern estimates diverge by an order of magnitude. The Thermopylae campaign of 191 rests on Britannica alone; the days spent before the engagement, the named consul, the elephant panic and the judgement about the phalanx rest on Wikipedia alone; the 15,000 talents, the surrendered fleet and the hostage son rest on Britannica alone.',
  mapNote: 'Magnesia ad Sipylum, the town now covered by the city of Manisa in western Turkey, where the two armies lay encamped and fought in the winter of 190 or 189, the royal host to its northeast.',
  levels: {
    primary:
    {
      cause: 'Rome and the Seleucid king Antiochus III were at war. He had brought his army into Greece, and the Romans drove him back across the water into Asia Minor.',
      what: 'Near the town of Magnesia in Asia Minor, a Roman army and its Pergamene allies met the host of Antiochus. The king had far more men, and still he lost the field.',
      consequence: 'The defeat ended Seleucid power in Asia Minor, and the peace that followed took from Antiochus every land west of the Taurus, his fleet, his elephants, and a heavy payment.',
    },
    secondary:
    {
      cause: 'Rome went to war against the Seleucid kingdom of Antiochus III after his expedition landed in Greece. In 191 a Roman army of more than 20,000 men cut him off from his reinforcements and outflanked his position at the pass of Thermopylae. Meeting no resistance, the legions crossed the Hellespont into Asia Minor in 190. The two sides then lay northeast of the town of Magnesia ad Sipylum, each trying to draw the other onto ground it preferred, and the king gave battle there.',
      what: 'Ancient writers made the royal host far larger than the Roman one, about 30,000 men against something near 72,000, and a modern estimate gives 70,000 against 30,000 Romans and their allies. The consul Lucius Cornelius Scipio Asiaticus led the Romans with Eumenes II of Pergamon as their ally. A Macedonian pike phalanx held the Seleucid centre with war elephants posted in the gaps between its divisions; the animals panicked under missiles and the formation broke.',
      consequence: 'Antiochus kept his throne, but he gave up every claim he had made in Europe and to the lands of Asia Minor west of the Taurus. At the peace of Apamea he surrendered his fleet and his war elephants, undertook to pay 15,000 talents over twelve years, and handed over his own son as a hostage. The defeat ended Seleucid domination in Asia Minor.',
    },
    university:
    {
      cause: 'The road to Magnesia opened with a diplomatic failure. A Seleucid expedition in Greece had been turned out after the pass of Thermopylae was outflanked in 191, and in 190 the legions crossed into Asia Minor without meeting resistance, so the two sides negotiated from positions that could not be reconciled: Rome wanted the king out of every settlement west of the Taurus, and Antiochus III argued from older claims to the same ground. What followed was not a border raid but an attempt to decide by battle whether a Seleucid army could still contest Asia Minor, and the record of that day rests on the two main historical accounts, which come from Livy and Appian.',
      what: 'The numbers are transmitted twice over and the shape of the fighting once. Ancient authors agree on about 30,000 men for the Romans and roughly 72,000 for the Seleucids; a modern estimate puts the king at 70,000 against 30,000 Romans and their allies. The consul Lucius Cornelius Scipio Asiaticus commanded, with Eumenes II of Pergamon leading allied horse. When the engagement opened, Eumenes threw the royal left into disorder; Antiochus himself drove the troops opposite him before him but could not return in time; and in the centre, elephants posted between the divisions of the phalanx bolted under missile fire, so the pike block came apart from within.',
      consequence: 'The terms imposed after the battle turned a defeat into a settlement with lasting teeth. Antiochus III renounced his conquests in Europe and every claim in Asia Minor west of the Taurus, surrendered his war elephants and his fleet, accepted an indemnity of 15,000 talents payable over twelve years, and furnished hostages including his son, later Antiochus IV. The peace was made at Apamea, and Seleucid domination of Asia Minor did not recover. The day is sometimes treated as the proof that the Macedonian pike phalanx was finished as the decisive formation of Hellenistic battlefields.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magnesia', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Antiochus-III', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A mighty ruler had crossed the sea. Chasers pushed him home again.",
    what: "Beside a settlement, fewer visitors and friends faced a giant crowd. The giant failed anyway.",
    consequence: "His grip on that region closed. The bargain stripped western lands, ships, beasts, and gold.",
  },
};

export const magnesia190Place: EraLine = {
  id: 'magnesia_190_place',
  name: 'Magnesia ad Sipylum',
  from: '-190',
  to: '-190',
  domain: 'land',
  mover: 'Seleucid Empire',
  summary: 'The two armies lay encamped northeast of this town below Mount Sipylus in the winter of 190 or 189 BC; the king lost the field there, and the peace made afterwards at Apamea gave Rome everything in Asia Minor west of the Taurus.',
  waypoints: [{ name: 'Magnesia ad Sipylum', lat: 38.6125793, lng: 27.4333969 }],
  sources: magnesia190.sources,
};


export const numantia133: EraEvent = {
  id: 'numantia_133',
  date: '-133',
  precision: 'year',
  title: 'Scipio Aemilianus starves out Numantia',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Roman Republic', 'Celtiberians'],
  figures: [],
  note: 'Wikipedia dates the siege to 134 to 133 BC and records that it lasted either eight or sixteen months, while Britannica has the blockade in 133 and an eight-month siege. The end is described differently: Wikipedia says all defenders were killed by their own hand and the whole city destroyed, Britannica that the survivors capitulated once hunger had finished them. The strengths, the Numantine leader Avarus and the province Hispania Citerior come from Wikipedia; the sequence of earlier Roman attacks with their dates, the capture of Mancinus in 137 BC, the rampart line, the identification with Garray and the surname Numantius come from Britannica. Wikipedia names the besieger Scipio Aemilianus Africanus, hero of the Third Punic War, and Britannica gives him the surname Numantius; both names denote the same Roman commander.',
  mapNote: 'Celtiberian oppidum on the upper Douro, identified with Garray near Soria, ringed by six miles of Roman ramparts in 133 BC.',
  levels: {
    primary: {
      cause: 'Rome had fought the Celtiberians for decades, and Numantia, a town near modern Soria, was the centre of their resistance. The Numantine War broke out in 143 BC.',
      what: 'In 133 BC the Roman commander Scipio Aemilianus enclosed the town with continuous ramparts and waited. After an eight-month siege hunger decided the outcome.',
      consequence: 'Numantia was destroyed and no serious resistance to Rome remained in Celtiberia. The town was rebuilt under Augustus and abandoned in the 4th century AD.',
    },
    secondary: {
      cause: 'The Celtiberian highlands had bloodied Roman armies long before Numantia was blockaded. Repeated attacks are recorded from 195 BC: Cato the Censor, Quintus Fulvius Nobilior in 153, Marcus Claudius Marcellus in 152, Quintus Pompeius in 140, and Popillius Laenas in 139 and 138 BC. In 137 the Numantines defeated and captured the army of Gaius Hostilius Mancinus. A treaty saved that army, and the Senate rejected it on the motion of the man who would take the town.',
      what: 'The final command was given to Scipio Aemilianus, and the investment was engineering rather than assault. Six miles of continuous ramparts ringed the oppidum, and the place was starved out instead of carried by storm. Roman strength is given as 20,000 legionaries with 40,000 allies and mercenaries and twelve war elephants, facing about 4,000 Numantine militia under a leader named Avarus. The campaign ran from 134 to 133 BC, and the fighting inside ended in hunger.',
      consequence: 'The fall of Numantia closed the Numantine War, the third of the Celtiberian Wars, and no serious resistance to Rome remained in Celtiberia. The town disappeared as a political place. It was rebuilt under the emperor Augustus, kept little importance, and was abandoned in the 4th century AD, so the oppidum that had stopped consular armies for a generation left only a site behind.',
    },
    university: {
      cause: 'Numantia stood on the upper Douro, a Celtiberian oppidum later identified with Garray near modern Soria, founded on the site of earlier settlements by Iberians who had penetrated the Celtic highlands about 300 BC. Its military value was modest; its record was not. Four generations of Roman commanders had been turned back before its walls, and in 137 BC the Numantines had trapped an entire army under Gaius Hostilius Mancinus and imposed terms the Senate then repudiated by handing the commander back to the town. That repudiation made a final settlement a matter of Roman prestige, which is why the command went to the hero of the Third Punic War and why the town was invested systematically rather than assaulted again.',
      what: 'The operation is the classical case of starvation as a decisive method. Six miles, about 10 km, of continuous ramparts ringed the oppidum and relief became impossible; after an eight-month siege the place was reduced by hunger. The force committed is given as 20,000 legionaries, 40,000 allies and mercenaries and twelve war elephants against a Numantine militia of some 4,000 whose leader Avarus died in the fighting. The siege is dated to 134 to 133 BC, with a duration recorded as either eight or sixteen months, so the investment may have run on through a winter. Neither a successful assault nor a negotiated surrender is described as the decisive act; the town was starved out and then destroyed.',
      consequence: 'The destruction ended all serious resistance to Rome in Celtiberia. Numantia was rebuilt under the emperor Augustus, kept little importance, and was abandoned in the 4th century AD, so the town that had beaten Roman armies vanished as a place rather than becoming a provincial city. Scipio Aemilianus, surnamed Numantius after this town, had earlier persuaded the Senate to reject the treaty made with Mancinus, and the siege completed that policy by starvation. After 133 BC the Celtiberian highlands produced no further resistance that Rome thought serious, and the frontier of the province settled down to garrisons rather than field armies.',
    },
  },
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Numantia', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Numantia', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "For many years hill people defied a great city. Their stronghold led the stand.",
    what: "A stern chief built walls all around. He sat through many moons. Empty stomachs settled it.",
    consequence: "The stronghold was wrecked. Hill-country defiance faded. Much later people left the new spot.",
  },
};

export const numantia133Place: EraLine = {
  id: 'numantia_133_place',
  name: 'Numantia',
  from: '-133',
  to: '-133',
  domain: 'land',
  mover: 'Rome',
  summary: 'Celtiberian oppidum on the upper Douro, later identified with Garray near modern Soria. Scipio Aemilianus ringed it with six miles of continuous ramparts in 133 BC, and the place was reduced by hunger rather than taken by assault.',
  waypoints: [{ name: 'Numantia', lat: 41.8150617, lng: -2.4460875 }],
  sources: numantia133.sources,
};

export const saguntum219: EraEvent = {
  id: 'saguntum_219',
  date: '-219',
  precision: 'year',
  kind: 'siege',
  title: 'Hannibal takes Saguntum',
  fronts: ['iberia'],
  countries: ['Carthage', 'Rome'],
  figures: ['hannibal'],
  note: "The siege narrative dates the fall to 219 BC, gives a length of eight months, names Maharbal, and records a wound, heavy attacker losses, and the near-destruction of the defending force. Britannica dates an understanding with Hasdrubal to about 225 BC, protecting Saguntum and the Ebro line, states that Hannibal, brother of Hasdrubal, took the town in 219 after a heroic resistance, and says Rome’s demand for his surrender was rejected, starting the Second Punic War. The same town history dates the Roman recapture to 214.",
  mapNote:
    'Saguntum, the coastal town Hannibal took after an eight-month blockade, is the modern town of Sagunto in Valencia. The marked point sits on that town. No second town is shared as a stage of the siege.',
  levels: {
    primary: {
      cause: "Hannibal, commanding for Carthage in Iberia, marched on Saguntum, a walled coastal town whose fall Rome would not ignore.",
      what: "The defenders resisted hard. In 219 BC the town was taken and the garrison was destroyed.",
      consequence: "Rome demanded that Carthage hand over the attacker. The demand was refused, and the Second Punic War began.",
    },
    secondary: {
      cause: "An eight-month blockade wore the circuit down. Maharbal served with the commander, who was wounded during the works. Losses on the attacking side were heavy. Inside, nearly the whole fighting force died, and civilians died with them. A pro-Roman grouping in the home assembly, led by Hanno the Great, had never given this aggressive style a blank cheque.",
      what: "Limited consent at home was still enough to let him gather men at the new African foundation in Spain and tell them what he intended. He made a short religious pilgrimage, then turned the column toward the Pyrenees, the Alpine barrier, and Italy beyond. Taking that stronghold opened a road into a wider struggle. It did not, by itself, put an army on the Tiber.",
      consequence: "The immediate fruit was a continent-wide struggle, fought because an Iberian ally had been crushed and the African government would not give up the man who had done it. For the next phase he needed Gallic friends, Italian recruits, high passes, and veterans who believed the march could reach the enemy homeland.",
    },
    university: {
      cause: "About 225 BC an understanding with Hasdrubal, made because Roman senators feared growing power in Spain, promised that this coastal community would stay independent and that Punic forces would not cross the Ebro. Local tradition treats the site as Iberian and credits Greek settlers from Zacynthos with the name. When the city fell in 219, Rome asked the Punic capital to surrender Hasdrubal’s brother and was refused, and from that refusal a general war followed. The Ebro clause is what turned a siege in Spain into a breach of a named limit, not merely a harsh conquest. Recapture in 214 belongs to the aftermath, not to the year of the fall.",
      what: "The legal trigger sits in two promises made to Rome about 225: civic independence for this community, and a ban on pushing armies over the Ebro. A commander could claim he had not crossed that river and still destroy a named protected town. Rome’s answer was personal. It demanded the commander’s person rather than a cash indemnity, and the government in Africa rejected the demand. That choice made the conflict a struggle over whether a general in Spain or the council at home owned foreign decisions. The argument was real inside the city even though the march went ahead.",
      consequence: "Roman recovery in 214 gave the inhabitants citizenship and funded monuments still traceable on the ridge: an acropolis along the curved crest, temples of Diana and Venus, an aqueduct built in successive Iberian, Roman, and Moorish techniques, and a theatre raised under Septimius Severus and Caracalla. Those stones show a community rebuilt in Rome’s image. They do not show the agony of the blockade. The conflict that began when surrender was refused lasted far longer than the masonry of the later peace. Visitors who come for the theatre are looking at the sequel, not at the siege works of 219.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Saguntum",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britannica.com/place/Sagunto",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The African captain in the west surrounded a shore settlement. Its loss would anger the great city across the water.",
    what: "The ring of soldiers lasted many moons. In that year the settlement was taken.",
    consequence: "The great city demanded the captain be handed over. The demand was refused, and a long struggle began.",
  },
};

const saguntum219Place: EraLine = {
  id: 'saguntum_219_place',
  name: 'Saguntum',
  from: '-219',
  to: '-219',
  domain: 'land',
  mover: 'Carthage',
  summary: 'In 219 Hannibal took Saguntum, the coastal town now called Sagunto, after a blockade of eight months, and the Second Punic War followed.',
  waypoints: [{ name: 'Sagunto', lat: 39.6792916, lng: -0.2786451 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Saguntum', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/place/Sagunto', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
  ],
};

export const ticinus218: EraEvent = {
  id: 'ticinus_218',
  date: '-218',
  precision: 'year',
  kind: 'battle',
  title: 'Hannibal’s cavalry wins at the Ticinus',
  fronts: ['italy'],
  countries: ['Carthage', 'Rome'],
  figures: ['hannibal'],
  note: "The battle narrative dates the action to late November 218 BC on the west bank of the lower Ticinus, west of Pavia, under Hannibal and Publius Cornelius Scipio, with about 6,000 Punic cavalry against 3,600 Roman and allied horse. Livius places 38,000 soldiers and 8,000 cavalry on the Po near Turin in October 218, a cavalry success east of Turin, and 14,000 Gallic volunteers immediately afterwards. The year 218 is shared. The bank and the month are not.",
  mapNote:
    'The fight was a cavalry action on the river Ticinus in 218. One narrative places that river east of Turin, and the other places the west bank near Pavia, so the two towns are not one shared site and nothing is pinned.',
  levels: {
    primary: {
      cause: "Hannibal had crossed the Alps into the Po plain, and Rome sent horsemen to stop him raising the local Gauls.",
      what: "In 218 BC horsemen met beside the Ticinus, and the Punic horse beat the Roman riders.",
      consequence: "Gauls flocked to the winner, the Roman force fell back, and the war in northern Italy went on.",
    },
    secondary: {
      cause: "Publius Cornelius Scipio brought roughly 3,600 Roman, allied, and Gallic cavalry, plus a large and uncertain number of velites, up to 4,500, and as many as 2,000 Gallic mounted infantry. Facing him were about 6,000 Libyan and Iberian troopers. Hostilities had been declared early that year over claims in the peninsula. The African column had come through Gaul and over the high passes into Cisalpine country, where many tribes already resented outside rule.",
      what: "The action was a cavalry fight, not a clash of legions. Losses were slight on the attacking side and severe on the other. The consul was injured and had to be pulled out. He then dug a fortified camp and waited for reinforcement while his opponent recruited among neighbouring peoples.",
      consequence: "In December Tiberius Longus arrived with the relieving force. The Punic commander then heavily beat him on the Trebia. Through the following spring, strengthened by fresh tribal warriors, the invaders moved south into the peninsula and campaigned there for twelve years. The opening clash had shown that mounted screens would not hold this army.",
    },
    university: {
      cause: "In October 218, on the chronology of the march given in the life, 38,000 soldiers and 8,000 horse reached the plains along the Po near Turin. Communities recently subjected to Rome were ready to throw off that yoke. After the success, some 14,000 of them volunteered at once. That figure is a political fact as much as a military one: the value of the win was the alliance it unlocked, not the handful of squadrons left on the grass. A march that had begun in Spain and crossed the Alpine chain now had a local base of manpower.",
      what: "The riverside position is genuinely uncertain. A west-bank site on the lower course, in the flat country west of Pavia, is argued for late November. An east-bank site, toward Turin, is argued for the weeks after an October arrival on the Po plain. Those districts lie well apart, and nothing in these reports settles the turf. November and October can share an autumn only if the clash came soon after the descent from the mountains. Even then the bank itself, sunrise side or sunset side, stays open. For a map, the river’s name is safer than either town.",
      consequence: "Fourteen thousand new local volunteers changed the arithmetic of the invasion overnight. Whatever the precise turf, west of Pavia or east of Turin, the political effect sat on the northern plain: communities recently forced under Roman rule now had a winner to join. Few men down on the African side, and many on the other, match a fight of squadrons rather than of massed foot. The general’s injury explains the pause that followed, without requiring a street address for the melee. Carthage held the initiative in that country. The northern screen had failed at the first contact with the army from Africa.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Ticinus",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/hannibal-3-barca/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A Punic host was already marching in the north of the peninsula. The great city dispatched men to stop it.",
    what: "Riders clashed along a watercourse. The Punic riders beat the enemy horsemen.",
    consequence: "The Punic chief stayed on the peninsula with triumphant riders. The ground struggle went onwards.",
  },
};


/**
 * Ilipa, -206. Wikipedia Battle of Ilipa and the Britannica life of Scipio Africanus
 * both print 206 and Alcalá del Río. Spring, Esquivel, and Gades are one page each.
 */
export const ilipa206: EraEvent = {
  id: 'ilipa_206',
  date: '-206',
  precision: 'year',
  title: 'Scipio destroys the Carthaginian armies at Ilipa',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['scipio_africanus'],
  note: "Both the battle article and Britannica place Ilipa in 206 BC at Alcalá del Río, near Seville, and both have Scipio destroy the armies of Hasdrubal, son of Gisco, and Mago. The article cites Polybius for 74,000 Carthaginians, 32 elephants, and 48,000 Romans, Livy for 54,500 against 55,000, and a modern estimate of 64,000, and it allows a plain near Esquivel. Britannica describes days of skirmishing, a dawn change of order, veteran flanking moves, Spanish allies holding the centre, flight, and the taking of Gades.",
  mapNote: 'Ilipa, at the town now called Alcalá del Río near Seville, where Scipio Africanus destroyed the Carthaginian armies in Spain in 206 BC.',
  levels: {
    primary: {
      cause: "In 206 BCE two Carthaginian armies still stood in Spain under Hasdrubal, son of Gisco, and under Mago.",
      what: "Scipio Africanus fought them at Ilipa, near Seville, and broke both armies.",
      consequence: "The commanders fled, and Carthage no longer had a field army left in Spain.",
    },
    secondary: {
      cause: "After other defeats, Hasdrubal son of Gisco and Mago Barca gathered Iberian and Numidian allies at Ilipa, which is Alcalá del Río near Sevilla, to face the Roman commander who had refused to chase a third general into Italy.",
      what: "Several days of posturing and light skirmishing made the array look routine. On the morning of battle the Roman order was changed, so that strength met weakness, and the Carthaginian line was destroyed.",
      consequence: "Hasdrubal and Mago fled the field at once. Securing Gades, that is Cádiz, then completed Roman control of the peninsula and closed the Spanish war this commander had chosen to finish.",
    },
    university: {
      cause: "When the other Hasdrubal slipped away to join his brother in Italy, pursuit across the Pyrenees was declined as an impossible task. The mission that remained was the pair of armies still in the peninsula. That choice kept Roman veterans, Spanish allies, and the enemy’s elephants inside one theatre instead of splitting the effort between a chase and a conquest. Ilipa is the battle that cashed the decision.",
      what: "Polybius and Livy do not agree the size of what stood on the plain. One reckoning gives the Carthaginian side 70,000 foot, 4,000 horse, and 32 elephants, against 45,000 foot and 3,000 horse. Another gives 50,000 foot and 4,500 horse, against a Roman total of 55,000. A modern estimate of 64,000 sits between them. The manoeuvre is less disputed than the roll: Roman veterans executed the flank moves while fickle Spanish allies fixed the enemy centre, and the dawn deployment threw away the pattern of the previous days.",
      consequence: "The plain east of Alcalá del Río, perhaps by the village of Esquivel where a camp has been proposed, saw the end of Punic field power in Iberia. Silver and manpower from that country could no longer feed a land invasion of Italy. Gades was the last great harbour to be secured. With Spain in hand, the same general could turn, once consul, toward Africa, leaving the army in southern Italy contained rather than treated as the only front.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ilipa",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Scipio-Africanus",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Far-off camps waited in a hot land. A young chief went to clash.",
    what: "Small fights ended when he snapped their row. The bosses ran away.",
    consequence: "Visiting fighters left the open ground. His chosen task was done.",
  },
};

const ilipa206Place: EraLine = {
  id: 'ilipa_206_place',
  name: 'Ilipa',
  from: '-206',
  to: '-206',
  domain: 'land',
  mover: 'Roman Republic',
  summary: 'In 206 BC Scipio Africanus destroyed the remaining Carthaginian field armies at Ilipa, the town now called Alcalá del Río near Seville.',
  waypoints: [{ name: 'Alcalá del Río', lat: 37.5180979, lng: -5.9820180 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ilipa', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Scipio-Africanus', publisher: 'Encyclopaedia Britannica' },
  ],
};

/**
 * Thapsus, -46. Wikipedia Battle of Thapsus and Britannica Battle of Thapsus both
 * print 46 BC, the siege, Metellus Scipio, and Cato’s death at Utica. The day and
 * the modern town are not shared, so no point is attached.
 */
export const thapsus46: EraEvent = {
  id: 'thapsus_46',
  date: '-46',
  precision: 'year',
  title: 'Caesar defeats Metellus Scipio at Thapsus',
  kind: 'battle',
  fronts: ['maghreb'],
  countries: ['Roman Republic'],
  figures: ['julius_caesar'],
  note: "The year 46 BCE, the port of Thapsus, Caesar’s defeat of Metellus Scipio, and Cato’s suicide at Utica are shared. The day is not: 6 April 46 BCE, called Julian, stands against 6 February 46 BCE. Troop totals and the figure of about 10,000 slaughtered belong to those differing strength lists, not to a single roll.",
  mapNote: 'Thapsus, a seaport on the African coast, where Caesar defeated Metellus Scipio in 46 BC. One account calls the site modern Ras Dimas. The other places the harbour east of present-day Teboulba.',
  levels: {
    primary: {
      cause: "In 46 BCE Julius Caesar was besieging the African port of Thapsus when Metellus Scipio marched a relieving army to save it.",
      what: "Caesar’s soldiers rushed the relieving line before their officers could hold them, and Scipio’s army was overrun.",
      consequence: "Caesar became master of Roman Africa. Cato, who held Utica, killed himself rather than surrender.",
    },
    secondary: {
      cause: "Quintus Metellus Scipio, Pompey’s father-in-law, brought the Optimate army and King Juba I of Numidia up to relieve the harbour. Caesar had already walled Thapsus with a double circumvallation, and his fleet blockaded the roadstead. The Marsh of Moknine left only narrow dry approaches, so Scipio had to form on the northern corridor instead of a broad front. Labienus, Petreius, Afranius and a squadron under Varus stood with that coalition.",
      what: "Centurions could not restrain the besiegers. They surged, smashed the waiting formation, and went on killing after the line had collapsed. Juba’s elephants were present and did not stop the charge. About ten thousand of the defeated were cut down in the uncontrolled pursuit. The garrison commander Vergilius was left inside a port his relief had failed to open.",
      consequence: "Within three weeks Caesar had conquered Roman Africa. At Utica, Cato the Younger refused pardon and took his own life, so the senatorial cause in that province died with its most stubborn civilian leader. The African port war was over, and no second capital remained there for Pompey’s heirs.",
    },
    university: {
      cause: "Africa was the senatorial remnant’s last large theatre after Pompey’s death. Holding a friendly harbour mattered more than a symbolic stand in the interior, which is why Scipio tried to raise the siege rather than wait inland. Caesar’s February arrival, the double ditch, and the ships offshore turned Thapsus into a trap with two land necks. The Marsh of Moknine did the geometric work: a relieving host of many legions had to thread a corridor, where depth of formation was wasted and a sudden rush from the besiegers could strike the whole column in flank and front together. Geography, not a lack of Numidian kings, constrained Juba’s alliance.",
      what: "The calendar will not sit still. A heading dates the engagement to 6 April 46 BCE and labels that day Julian, while another statement of the same battle gives 6 February 46 BCE, and the siege operations are already under way at the beginning of February. Troop figures sway as widely. Fourteen legions, some 70,000 men and 15,000 horse, oppose roughly 60,000 under Caesar; wider brackets say 50,000 to 70,000 and at least twelve legions against 70,000 to 90,000, with sixty elephants. Nearly 1,000 casualties are assigned to the winners and about 10,000 to the losers. The shared operational fact is narrower than any of those totals: officers lost control, the corridor was overrun, and the killing continued after resistance ended.",
      consequence: "The political killing at Utica mattered as much as the tactical overrun. Cato’s suicide denied Caesar a living symbol of reconciled senatorial honour and advertised that pardon would not reassemble the old ruling circle. Three weeks from the victory to the conquest of Roman Africa is a very short pacification, which suggests the opposing field army, not a web of inland fortresses, had been the real obstacle. Modern Ras Dimas marks the ancient port on one description of the shore. What travelled out of Africa was the lesson that Caesar’s veterans, once loosed, could finish a civil-war army faster than their general could order them to take prisoners.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Thapsus",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Thapsus",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A famous fighter trapped a seaside town. Another chief came to save it.",
    what: "The famous fighter beat the rescue row. He kept the ground.",
    consequence: "He became master of that land’s fights. A stubborn man in another town took his own life.",
  },
};

const thapsus46Place: EraLine = {
  id: 'thapsus_46_place',
  name: 'Thapsus',
  from: '-46',
  to: '-46',
  domain: 'land',
  mover: 'Roman Republic',
  summary:
    'In 46 BC Caesar besieged the African seaport of Thapsus and defeated the relieving army of Metellus Scipio there, after which Roman Africa fell to him within three weeks.',
  waypoints: [{ name: 'Thapsus', lat: 35.6191155, lng: 11.0424054 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Thapsus', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Thapsus', publisher: 'Encyclopaedia Britannica' },
  ],
};

/**
 * Arausio, 6 October 105 BC. Wikipedia Battle of Arausio and Britannica Battle of Arausio
 * both print that day and Orange. Caepio’s attack during Mallius’s talks is in both.
 */
export const arausio105: EraEvent = {
  id: 'arausio_105',
  date: '-105-10-06',
  precision: 'day',
  title: 'The Cimbri and the Teutoni destroy two Roman armies at Arausio',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Republic', 'Cimbri'],
  figures: ['quintus_servilius_caepio', 'gnaeus_mallius_maximus'],
  note: "Britannica and the battle article both date the defeat to 6 October 105 BC at Arausio, now Orange. Both name Caepio and Gnaeus Mallius Maximus, and both say Caepio attacked the Cimbri during the consul’s negotiations, after which both Roman armies were destroyed. Plutarch places the day one before the nones of October. The battle article adds the Rhône camps, Caepio’s refusal to serve under a novus homo, Boiorix and Teutobod, losses thought to reach 80,000 legionaries and 40,000 others, a comparison with Cannae, and the Marian reforms. Britannica adds the invasion of Transalpine Gaul about 110 and Mallius’s dispatch from Italy, without totals.",
  mapNote: 'Arausio, the town now called Orange in southern France, where the Cimbri and the Teutoni destroyed two Roman armies on 6 October 105 BC.',
  levels: {
    primary: {
      cause: "On 6 October 105 BCE the Cimbri and the Teutoni met two Roman armies at Arausio, now Orange, in southern France.",
      what: "The proconsul Caepio attacked the Cimbri while the consul Mallius was still negotiating. Both Roman armies were then destroyed.",
      consequence: "Neither force survived the day. The invaders had wiped out the troops sent to stop them.",
    },
    secondary: {
      cause: "The Cimbri and the Teutoni had entered the province of Transalpine Gaul about 110. In 105 the consul Gnaeus Mallius Maximus was sent from Italy to reinforce the proconsul Quintus Servilius Caepio, and he opened talks.",
      what: "Caepio would not wait on those talks. He attacked, was overwhelmed, and the consul’s army was drawn into the same fighting and destroyed beside the Rhône, where the two commands had camped apart.",
      consequence: "Divided command, not a shortage of legions on paper, produced the annihilation in full. A novus homo held the senior legal rank, and the noble proconsul refused to serve under him.",
    },
    university: {
      cause: "Plutarch’s life of Lucullus fixes the day as the eve of the nones of October, which is 6 October 105. By then the migrating peoples under Boiorix and Teutobod had been inside Rome’s Transalpine province for several years. The institutional answer was two armies, not one: Mallius as consul of the year, Caepio as proconsul already on the Rhône. Law gave the consul precedence. Birth and habit did not. Maximus was a new man, without aristocratic ancestry and without a soldier’s reputation, and Caepio camped on the opposite bank rather than accept a single camp and a single plan.",
      what: "Negotiation and assault ran on top of each other. While Mallius treated with the invaders, Caepio struck the Cimbri. The first Roman force was overwhelmed. The second was pulled into the wreck and died with it. Coordination that the dual command was supposed to supply never formed. Estimates of the dead run as high as 80,000 legionaries and 40,000 auxiliaries and camp followers, a total spoken of as 120,000 and as worse than Cannae. The tribal host is sometimes put near 200,000 and its own dead near 15,000, figures still too loosely anchored to treat as a muster. The destruction of both Roman armies is the fact. The arithmetic is an estimate.",
      consequence: "The scale of the loss, if the high figures are even roughly right, left the Republic short of trained legions on the northern approach to Italy. Gaius Marius received repeated consulships and remodelled recruitment and organisation in the reforms that kept their shape for centuries. The migrants did not at once turn the victory into a march down the peninsula. The constitutional lesson was sharper than the geography: two generals who would not share a bank of the Rhône had spent the armies the Senate had still been able to field.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Arausio",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Arausio",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Wandering peoples faced a pair of soldier hosts in the sunny south.",
    what: "One boss charged during talks. The other boss was not ready. Each host was wiped out.",
    consequence: "The wanderers paused before the peninsula. Shock gave one man many terms and a changed host.",
  },
};

const arausio105Place: EraLine = {
  id: 'arausio_105_place',
  name: 'Arausio',
  from: '-105-10-06',
  to: '-105-10-06',
  domain: 'land',
  mover: 'Cimbri',
  summary: 'On 6 October 105 BC the Cimbri and the Teutoni destroyed two Roman armies near Arausio, the town now called Orange in southern France.',
  waypoints: [{ name: 'Orange', lat: 44.1371311, lng: 4.8078783 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arausio', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Arausio', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const quintusServiliusCaepio: EraFigure = {
  id: 'quintus_servilius_caepio',
  name: 'Quintus Servilius Caepio',
  role: 'proconsul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Both pages name him proconsul at Arausio on 6 October 105 BC and say he attacked the Cimbri while Mallius was negotiating, and that his army was destroyed. A hasty assault on a camp is the battle narrative’s detail. The encyclopaedia says he was overwhelmed and that the consul’s army was then destroyed as well.',
  bio: {
    primary: 'Quintus Servilius Caepio was proconsul in Gaul. On 6 October 105 BC he attacked the Cimbri at Arausio during his colleague’s negotiations, and his army was destroyed.',
    secondary: 'Caepio held a proconsular command when the Cimbri and the Teutoni were in southern Gaul. At Arausio, now Orange, he had one Roman army and the consul Gnaeus Mallius Maximus had another. Mallius was negotiating. On 6 October 105 BC Caepio attacked the Cimbri anyway. The attack failed, and his force was wiped out. One page calls it a hasty assault on a camp. The other says he was overwhelmed while talks were still open. The life both support is the proconsul whose blow on that day began the destruction of both armies.',
    university: 'He is the proconsul of 105 BC whose name both pages set beside the disaster at Arausio. The town is the place now called Orange. A consul, Mallius, was treating with the Cimbri. Caepio would not wait. He attacked on 6 October, and the column he led was destroyed. The battle narrative stresses haste and a camp. The encyclopaedia stresses that negotiations were still under way and that the consul’s army was then dragged into the same ruin. No shared numeral of his dead is printed. What both affirm is his decision to fight on that October day and the loss of the army he commanded.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arausio', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Arausio', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const gnaeusMalliusMaximus: EraFigure = {
  id: 'gnaeus_mallius_maximus',
  name: 'Gnaeus Mallius Maximus',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Both pages name him consul and say his army was destroyed at Arausio on 6 October 105 BC after Caepio attacked during negotiations. The encyclopaedia says he was sent from Italy to reinforce Caepio. The battle narrative says he led the legions north and calls him inexperienced. Those extras are not printed in both pages.',
  bio: {
    primary: 'Gnaeus Mallius Maximus was consul in 105 BC. He was negotiating with the Cimbri at Arausio when his colleague attacked, and his own army was destroyed with the other.',
    secondary: 'Mallius was the consul paired with the proconsul Caepio against the Cimbri and the Teutoni. Both pages put him at Arausio, now Orange, on 6 October 105 BC. He opened negotiations with the invaders. Caepio attacked during those talks, and Mallius’s army was drawn into the defeat and destroyed. One page says he had been sent from Italy to reinforce Caepio. The other says he led the legions north. The march is not told the same way. The life both allow is the consul who was still talking when the armies were lost.',
    university: 'The consul of 105 BC is the second Roman commander at Arausio, and both pages name him Gnaeus Mallius Maximus. His part was talk, not the first blow. He negotiated with the Cimbri while Caepio struck them on 6 October. Once that attack collapsed, the consul’s troops were pulled into the fighting and destroyed. An encyclopaedia has him sent from Italy as a reinforcement. A battle narrative has an inexperienced consul leading legions north. Italy, inexperience, and reinforcement are not one shared sentence. The career both pages give him is command of the army that died because the proconsul would not wait.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arausio', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Arausio', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const forumGallorum43: EraEvent = {
  id: 'forum_gallorum_43',
  date: '-43',
  precision: 'year',
  title: 'Antony meets the Senate’s column at Forum Gallorum',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: ['mark_antony', 'aulus_hirtius', 'gaius_vibius_pansa'],
  note: 'Wikipedia places the ambush on the Via Aemilia and says Pansa was mortally wounded, six days before 21 April 43 BC. Appian names the village Forum Gallorum, says Antony and Pansa each lost about half their men, and has the armies withdraw to the camps at Mutina the next day. The half, the Via Aemilia, and the mortal wound are not in both texts. Neither text names a modern town for the village, so no point is marked.',
  mapNote: 'Forum Gallorum, the village on the plain where Antony met the senatorial column in 43 BC, before the armies fell back on the camps at Mutina.',
  levels: {
    primary: {
      cause: 'Antony was already besieging Mutina when a senatorial column came north under the consul Pansa, with Hirtius and Octavian also in the field.',
      what: 'The armies met at a village called Forum Gallorum. The fighting was costly for Antony and for Pansa, and Hirtius’s own loss that day was slight.',
      consequence: 'The next day the forces drew off to the camps at Mutina. The siege was still in place, and a second battle there followed.',
    },
    secondary: {
      cause: 'The relief of Mutina did not begin at the walls. A senatorial force moving north along the road was caught before it joined the camps. Antony chose the ground at a village on the plain, Forum Gallorum, and fought there without waiting for the whole relieving army to assemble.',
      what: 'He camped in the open, with no trench round the village. The consul Pansa was in the fight, and so was Hirtius, who arrived and wrecked the success Antony had begun. Losses were heavy on the senatorial side and on Antony’s. Hirtius himself lost few men that day. Octavian’s praetorian cohort was wiped out.',
      consequence: 'Nobody stayed on that plain. The next day they all went back to the camps outside Mutina. Antony then refused a general action and tried to wait until hunger ended the siege. Hirtius and Octavian decided the opposite, which is why the village fight is the step before the battle at the city, not a separate war.',
    },
    university: {
      cause: 'Forum Gallorum belongs to the same consular year as the siege of Mutina, and it explains why that siege was broken in a hurry. A column under Pansa was still on the road when Antony struck it. The battle article calls the stroke an ambush on the Via Aemilia. Appian sets the camp in a village near the plain, without entrenchments. The two descriptions agree on the village name, on Antony as the attacker, and on a senatorial consul being present. They do not agree a modern name for the village.',
      what: 'The tactical picture is a meeting engagement that changed hands in a day. Antony’s first blow hurt Pansa’s troops. Hirtius then came up and destroyed the advantage. Appian counts about half the men lost on each of those two commands, and says Hirtius’s own loss was slight, while Octavian’s praetorian cohort perished entire. The battle article speaks only of heavy losses and of Pansa mortally wounded. The half and the mortal wound are therefore not treated as shared. What both texts keep is a bloody check on the plain, not a siege.',
      consequence: 'The operational result is movement, not occupation. Appian says that the next day everyone withdrew to the camps at Mutina, and that Antony, after so severe a disaster, would not offer battle even if attacked. He meant to nibble with cavalry until Decimus starved. The relieving commanders drew the opposite lesson and pushed for a fight at the city. The village therefore sits on the road into the siege, and it is left unmarked because neither text equates it with a town that can be found under a later name.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mutina', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/3*.html', publisher: 'University of Chicago' },
  ],
  story: {
    cause: "While Mark Antony surrounded Mutina, Senate troops marched north. Consuls Pansa and Hirtius advanced alongside young Octavian.",
    what: "Fierce combat erupted inside Forum Gallorum village. Both Antony and Pansa suffered heavy casualties, unlike Hirtius.",
    consequence: "Soldiers pulled back toward Mutina next day. Antony’s blockade held firm, setting up another clash.",
  },
};

export const mutina43: EraEvent = {
  id: 'mutina_43',
  date: '-43',
  precision: 'year',
  title: 'The Senate breaks Antony’s siege of Mutina',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: ['mark_antony', 'octavian', 'aulus_hirtius', 'decimus_brutus'],
  note: 'Wikipedia dates the fight to 21 April 43 BC. Appian, in the Loeb text, places the consuls Hirtius and Pansa at the start of that year and does not print the April day, so the day stays here. Bill Thayer’s note on that text equates Mutina with modern Modena, as the battle article does. Wikipedia has Antony retreat west along the Via Aemilia. Appian has him break camp and make for the Alps. The road is not the same, so neither road is asserted.',
  mapNote: 'Mutina, the city now called Modena, where the siege Antony had drawn round Decimus Brutus was broken in 43 BC, and where consul Hirtius was killed in the camp.',
  levels: {
    primary: {
      cause: 'Mark Antony had shut Decimus Brutus inside Mutina, the city now called Modena, and the Senate sent its consuls to break that siege.',
      what: 'In 43 BC Hirtius and Octavian forced a fight at the camp. Hirtius was killed there, and Octavian carried his body away.',
      consequence: 'Antony gave up the siege and left. The consuls were gone, and the army that had beaten him stayed with Octavian.',
    },
    secondary: {
      cause: 'Decimus Brutus, one of the men who had killed Caesar, held Mutina with troops of his own. Antony drew works around the city and waited for hunger to finish the defence. The consuls Hirtius and Pansa, with Octavian, came up in 43 BC to raise that siege before the town gave in.',
      what: 'Antony would not offer a set battle, so the relieving army shifted toward a weaker side of the blockade and drew him out. His men were slow to come up from the other camps. Hirtius broke into the headquarters and was killed beside the general’s tent. Octavian went in, took the body, and held the camp for a time before he was pushed out.',
      consequence: 'Friends urged Antony to stay and starve the city, since the losses looked even and one consul was dead. He would not. He broke camp at once and marched off, fearing that a second attempt would pen his cavalry and that other commanders would treat him as beaten. Decimus was free, and he was afraid of the young man who now led the relieving army.',
    },
    university: {
      cause: 'The siege of Mutina is the moment when a consular army, a besieged assassin, and Caesar’s heir occupied the same plain. Decimus Brutus held the wealthy city, salted meat for a long defence, and waited. Antony ringed him with a circumvallation. At Rome the consuls Hirtius and Pansa opened the year by asking the Senate what to do about an armed seizure of Cisalpine Gaul. Cicero pressed for a declaration that Antony was a public enemy. The relief column was the Senate’s answer, and it arrived while famine inside the walls was already the besieger’s best weapon.',
      what: 'The engagement was forced, not accepted. When Antony refused a general action, the relieving army moved as if it meant to enter the town on the side where the ground was bad and the cordon thin. Antony had to draw two legions out of his trenches or lose the city. The rest of his force came late. Hirtius reached the tent and died there. Octavian recovered the corpse and took the camp, then lost it again the same night. Both sides remained under arms. Appian calls this Antony’s second defeat of the campaign, after the earlier fight on the plain.',
      consequence: 'The counsel after the fight was to keep the blockade, because Mutina was near surrender and the cavalry still favoured Antony. He rejected it and left for the Alps, counting on Ventidius and on not appearing vanquished to Lepidus and Plancus. Decimus, once released, distrusted Octavian, broke a bridge, and was told that the relief had been aimed at Antony, not at saving an assassin. The senatorial victory therefore handed the surviving legions to the heir, which is why the autumn that followed could undo the spring.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mutina', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/3*.html', publisher: 'University of Chicago' },
  ],
  story: {
    cause: "Mark Antony trapped Decimus Brutus within modern Modena. Rome’s Senate dispatched consuls to rescue him.",
    what: "Hirtius and Octavian stormed Antony’s camp in 43 BC. Hirtius died fighting, and Octavian rescued his corpse.",
    consequence: "Antony abandoned the blockade and retreated. With both consuls dead, Octavian took command of the victorious troops.",
  },
};

export const aulusHirtius: EraFigure = {
  id: 'aulus_hirtius',
  name: 'Aulus Hirtius',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Both texts name him consul with Pansa in 43 BC and say he was killed in Antony’s camp at Mutina, and that Octavian carried the body off. Appian adds that he died near the general’s tent. The April day is Wikipedia only.',
  bio: {
    primary: 'Aulus Hirtius was consul in 43 BC. He was killed in Antony’s camp at Mutina, and Octavian carried his body from the field.',
    secondary: 'Hirtius held the consulship with Pansa in the year the Senate fought Antony at Mutina, now Modena. He broke into the besieger’s camp and was killed there. Octavian recovered the body. At the earlier fight on the plain his own loss had been slight. The life these texts share is the consul who died in the camp and left the army with Octavian.',
    university: 'Hirtius is the consul of 43 BC whose death transferred a senatorial army to Caesar’s heir. With Pansa he opened the year against Antony’s siege of Mutina. On the plain at Forum Gallorum his troops suffered little, while Pansa’s did not. At the city he entered Antony’s camp and was killed near the headquarters tent. Octavian rushed in and carried the body out. Appian then has Antony’s friends count that death, with Pansa’s wound, as a reason to stay and starve the town. The consul himself was already gone, and the legions he had led did not stay leaderless for long.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mutina', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/3*.html', publisher: 'University of Chicago' },
  ],
};

export const decimusBrutus: EraFigure = {
  id: 'decimus_brutus',
  name: 'Decimus Brutus',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia calls him one of Caesar’s assassins and says he held Mutina. Appian says Antony ringed the city, that Decimus was besieged, and that after the siege he feared Octavian. The flight and execution on the road are in the battle article and are not copied into the life as a shared ending.',
  bio: {
    primary: 'Decimus Brutus was one of Caesar’s assassins. He held Mutina against Antony until the siege was broken in 43 BC.',
    secondary: 'Decimus Brutus shut himself in Mutina, the city now called Modena, with gladiators and legions, and prepared for a long siege. Antony drew a line around the walls. Hunger was the weapon. When the relieving army won, Decimus was free and at once afraid of Octavian, who had come to fight Antony rather than to save him.',
    university: 'Decimus is the assassin who turned a Cisalpine city into the Senate’s fortress in 43 BC. Appian has him close the gates of Mutina, seize the inhabitants’ property for his army, and salt the cattle for a long defence. His force mixed gladiators with three legions, two of them veterans. Antony’s circumvallation left famine as the deciding arm. Delivery from the siege did not make him safe. He broke the bridge and asked for a parley. Octavian refused to look at him, and said the campaign had been against Antony, with whom terms might someday be possible, not a rescue of Decimus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mutina', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/3*.html', publisher: 'University of Chicago' },
  ],
};

export const gaiusVibiusPansa: EraFigure = {
  id: 'gaius_vibius_pansa',
  name: 'Gaius Vibius Pansa',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia names him consul with Hirtius and says he was mortally wounded at Forum Gallorum. Appian says he and Antony each lost about half their men there, and later calls him wounded while Hirtius was killed. The mortal result is not in both texts, so the life keeps the wound and the consulship.',
  bio: {
    primary: 'Gaius Vibius Pansa was consul with Hirtius in 43 BC. He was wounded when Antony fought the senatorial column at Forum Gallorum.',
    secondary: 'Pansa shared the consulship of 43 BC with Hirtius in the war against Antony. He was with the column that met Antony at the village of Forum Gallorum, before the armies fell back on Mutina. The fight cost his men dearly. He was wounded there. Hirtius, who came up during the same action, was killed later at the city, not on that plain.',
    university: 'Pansa is the consul of 43 BC who was wounded on the plain, not the consul who died in the camp. With Hirtius he opened the year by bringing the Senate’s case against Antony. The battle article has Antony ambush the column on the Via Aemilia and mortally wound Pansa. Appian sets the same village, Forum Gallorum, and says Antony and Pansa each lost about half their men, then notes Pansa as wounded when the friends of Antony counted the cost beside Hirtius’s death. The half and the mortal end are not both printed, so they stay out of the life. What both texts give him is the consulship and a wound taken at that village before the siege of Mutina was broken.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mutina', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/3*.html', publisher: 'University of Chicago' },
  ],
};

const mutina43Place: EraLine = {
  id: 'mutina_43_place',
  name: 'Mutina',
  from: '-43',
  to: '-43',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 43 BC Hirtius and Octavian broke Antony’s siege of Mutina, now Modena, and Hirtius was killed in the camp.',
  waypoints: [{ name: 'Modena', lat: 44.6458885, lng: 10.9255707 }],
  sources: mutina43.sources,
};


/**
 * Aquae Sextiae, 102 BC, and Vercellae, 101 BC. Wikipedia’s battle pages,
 * the 1911 Encyclopaedia Britannica life of Marius, and Plutarch’s life
 * on LacusCurtius. The modern towns are Aix-en-Provence and Vercelli.
 * Porta Collina, 82 BC. Wikipedia’s battle page, the 1911 life of Sulla,
 * and Plutarch’s life of Sulla. The fight is the city of Rome.
 */
export const aquaeSextiae102: EraEvent = {
  id: 'aquae_sextiae_102',
  date: '-102',
  precision: 'year',
  title: 'Marius defeats the Teutones at Aquae Sextiae',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Republic', 'Teutones'],
  figures: ['gaius_marius'],
  note: 'Wikipedia and the 1911 life both give 102 BC and identify Aquae Sextiae with Aix. The encyclopaedia adds that Aix lies 18 miles north of Marseilles. Wikipedia’s distance from the field to Massalia is 23 Roman miles, so no mileage is asserted. The capture of King Teutobod, the counts of the dead, and a detached force of 3,000 men are in the battle narrative only. Plutarch names the warm springs, the Ambrones, and the fencing of Massalia’s vineyards with bones.',
  mapNote: 'Aquae Sextiae, the town now called Aix-en-Provence, where Marius defeated the Teutones and the Ambrones in 102 BC, within a short march of the Alps.',
  levels: {
    primary: {
      cause: 'The Teutones and the Ambrones were marching toward the Alps. Gaius Marius, given command against the Cimbri and the Teutones, followed them with a Roman army.',
      what: 'In 102 BC he fought them at Aquae Sextiae, the town now called Aix-en-Provence, and defeated the Teutones and the Ambrones.',
      consequence: 'The Teutones were stopped short of Italy. In the next year Marius defeated the Cimbri on the plain of Vercellae.',
    },
    secondary: {
      cause: 'Rome had already lost armies to the northern migrants, and Marius was given the command against the Cimbri and the Teutones. He camped in strength beside the Rhône and would not be drawn into a battle on their terms. The Teutones and the Ambrones then left that position and moved on. Marius followed, fortifying each halt, until both hosts reached Aquae Sextiae, only a short march from the Alps.',
      what: 'Warm springs rise at Aquae Sextiae, and the Ambrones were bathing and eating when Roman servants came down to the water. A fight opened, Ligurian auxiliaries closed with them, and the legions drove the Ambrones back to the river. The Teutones were still in the field, and Marius defeated them on the same ground. The town is the modern Aix-en-Provence.',
      consequence: 'The Teutones did not enter Italy. Marius was elected consul again, and the next year he defeated the Cimbri at Vercellae, with Quintus Lutatius Catulus beside him. Near Massalia the people fenced their vineyards with the bones of the slain, and after the winter rains the soil was said to crop more richly.',
    },
    university: {
      cause: 'The Senate turned to Gaius Marius after earlier defeats by the Cimbri and the Teutones, and gave him the war against those peoples. He would not fight on ground or on a day he had not chosen. Beside the Rhône he built a fortified camp and filled it with stores, so that want of food could not push him into battle. When the Teutones and the Ambrones moved on, he followed at their side and fortified every halt. The march ended at Aquae Sextiae, a short distance from the Alps, and there he prepared to fight.',
      what: 'Aix-en-Provence stands where that march stopped. Warm water breaks from the ground, and the Ambrones were bathing and at their meal when servants from the Roman camp went down to the river. The noise brought the tribe into a line. Ligurians who claimed the same ancestral name shouted it back, and the legions then drove the Ambrones into the water. The Ambrones were not the whole enemy. The Teutones were still a formed host, and the fight that followed destroyed them on the same field.',
      consequence: 'Gaul’s coastal road no longer carried a Teutonic army toward Italy. The report of the victory was enough for Rome to return Marius to the consulship while he was still with the troops. One enemy column was left, the Cimbri, who had taken the inland approach and were facing Catulus. The following season Marius joined that struggle and won at Vercellae. Massalia, a short way off, ringed its vines with bones from the field, and the ground beneath them was remembered as unusually fertile after the rains.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Aquae_Sextiae',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marius,_Gaius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Marius*.html',
      publisher: 'University of Chicago',
    },
  ],
  story: {
    cause: "Teutones and Ambrones warriors headed toward the Alps. Roman general Gaius Marius tracked them with his legions.",
    what: "In 102 BC, Marius attacked near modern Aix-en-Provence. His soldiers crushed both migrating tribes at Aquae Sextiae.",
    consequence: "Those invaders never crossed into Italy. One year later, Marius also beat the Cimbri at Vercellae.",
  },
};

const aquaeSextiae102Place: EraLine = {
  id: 'aquae_sextiae_102_place',
  name: 'Aquae Sextiae',
  from: '-102',
  to: '-102',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 102 BC Gaius Marius defeated the Teutones and the Ambrones at Aquae Sextiae, the town now called Aix-en-Provence.',
  waypoints: [{ name: 'Aix-en-Provence', lat: 43.5298424, lng: 5.4474738 }],
  sources: aquaeSextiae102.sources,
};

export const vercellae101: EraEvent = {
  id: 'vercellae_101',
  date: '-101',
  precision: 'year',
  title: 'Marius and Catulus defeat the Cimbri at Vercellae',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Cimbri'],
  figures: ['gaius_marius'],
  note: 'Wikipedia dates the battle to 30 July 101 BC. Plutarch places it after the summer solstice, three days before the new moon of the month then called Sextilis, and the editor’s note on that page gives the Roman dating a.d. III Kalendas Augusti. The day stays here. Wikipedia says most historians put the field in or near modern Vercelli, while some argue that the word is not a town name. The 1911 life states the Raudian plain near Vercellae, that is Vercelli, midway between Turin and Milan. The pin follows that town. Wikipedia has the dust blowing into the Cimbri’s eyes. Plutarch has the dust hiding their numbers from the Romans. Heat is in both. Strengths differ widely and are omitted.',
  mapNote: 'The Raudian plain beside Vercellae, the town now called Vercelli in Piedmont, where Marius and Catulus defeated the Cimbri in 101 BC and ended the Cimbrian War.',
  levels: {
    primary: {
      cause: 'The Cimbri were still in northern Italy after the Teutones had been beaten in Gaul. In 101 BC they met a Roman army on a plain they could deploy across.',
      what: 'On the plain of Vercellae, beside the town now called Vercelli, Marius and Quintus Lutatius Catulus defeated the Cimbri.',
      consequence: 'The Cimbrian War ended on that plain. The northern peoples who had beaten earlier Roman armies did not go on to take Rome.',
    },
    secondary: {
      cause: 'Aquae Sextiae had destroyed the Teutones and the Ambrones, but the Cimbri had taken another road into the north of Italy. Marius, consul again, joined the proconsul Quintus Lutatius Catulus against them. The ground agreed for the battle was the plain of Vercellae, open enough for cavalry and wide enough for the Cimbric host to spread.',
      what: 'The fight is also called the battle of the Raudine plain. Summer heat lay on the field, and dust hung in the air. The Cimbri, used to colder country, suffered in it. The Roman line held, and the engagement became a rout. Marius and Catulus shared the command that day.',
      consequence: 'Vercellae ended the Cimbrian War. It was Marius’s second victory, in the year after Aquae Sextiae, on the Raudian plain near that town. For some centuries afterwards Rome was not molested by northern barbarians. The town beside the plain is the modern Vercelli, in Piedmont, between Turin and Milan.',
    },
    university: {
      cause: 'One column of the migration had already been broken in southern Gaul. The Cimbri remained, and they were the enemy Catulus had been set to watch while Marius fought in the south. In 101 the consul came north and the two Roman forces stood together. The plain of Vercellae was the field, broad enough for the Roman horse and for a barbarian front measured in miles. The modern name of the neighbouring town is Vercelli.',
      what: 'Heat lay on the plain, and dust rose as the hosts moved. The Cimbri came on slowly, their foot in a deep formation and their horse numerous and strangely helmeted. Roman soldiers, trained to close fighting, met them in the glare. The Cimbri, brought up in colder country, suffered in the heat. The engagement did not stay a standing battle. It broke, and the pursuit ran on until that host had ceased to be an army.',
      consequence: 'With the Teutones already gone, this rout closed the war that had begun with Roman disasters in the north. Marius was returned to the consulship and given a triumph. He and Catulus were soon at odds over who deserved the credit. The Cimbri were nonetheless defeated at Vercellae, and the road they had hoped to open into Italy was shut.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Vercellae',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marius,_Gaius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Marius*.html',
      publisher: 'University of Chicago',
    },
  ],
  story: {
    cause: "Cimbri warriors still roamed northern Italy in 101 BC. They faced Roman legions across wide flat ground.",
    what: "Marius and Catulus joined forces near modern Vercelli. Together they shattered the Cimbri host at Vercellae.",
    consequence: "That victory finished the Cimbrian War. Northern invaders never reached Rome to capture the capital.",
  },
};

const vercellae101Place: EraLine = {
  id: 'vercellae_101_place',
  name: 'Vercellae',
  from: '-101',
  to: '-101',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 101 BC Gaius Marius and Quintus Lutatius Catulus defeated the Cimbri on the plain of Vercellae, beside the town now called Vercelli.',
  waypoints: [{ name: 'Vercelli', lat: 45.3251557, lng: 8.4227666 }],
  sources: vercellae101.sources,
};

export const colline82: EraEvent = {
  id: 'colline_82',
  date: '-82',
  precision: 'year',
  title: 'Sulla routs the Samnites at Porta Collina',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Samnites'],
  figures: ['lucius_cornelius_sulla'],
  note: 'Wikipedia dates the fight to 1 November 82 BC and names the place Porta Collina, on the north-eastern side of Rome. It sends Pontius Telesinus from the siege of Praeneste, which it equates with Palestrina, on a night march towards Rome. The 1911 life equates Praeneste with modern Palestrina, puts Sulla’s victory over the younger Marius near that town, and then his march upon Rome, where he routed Telesinus at the Colline gate in 82. Plutarch has Telesinus break camp by night after failing to relieve Praeneste, and march against Rome, camping nine furlongs from the Colline gate. Wikipedia has the prisoners killed in the Villa Publica. Plutarch has six thousand killed in the circus while the senate met in the temple of Bellona. Those places are not the same, so neither killing-ground is asserted. The November day is Wikipedia’s alone.',
  mapNote: 'Pontius Telesinus left the siege of Praeneste, now Palestrina, and marched on Rome, where Sulla routed him at Porta Collina in 82 BC.',
  levels: {
    primary: {
      cause: 'In 82 BC a Samnite army under Pontius Telesinus marched on Rome while Sulla was campaigning in Italy against the Marian party.',
      what: 'Sulla met him at Porta Collina, on the north-eastern side of the city. The battle was hard, and Sulla routed the Samnites.',
      consequence: 'The civil war ended with that victory. Sulla was master of Rome, and the proscription of his enemies followed.',
    },
    secondary: {
      cause: 'Sulla had come back to Italy to fight the government that still stood in the name of Marius. In 82 he beat the younger Marius near Praeneste and marched on the capital. At the same time a Samnite army under Pontius Telesinus, with Lucanian allies, was making for Rome itself, hoping to break in before Sulla could arrive.',
      what: 'The armies met at Porta Collina. Sulla’s left was driven back into camp. Marcus Licinius Crassus, on the right, routed the men opposite him and sent word of it. The struggle went on until the greater part of the Samnite host was destroyed and Telesinus’s attack had failed.',
      consequence: 'Rome was saved from the Samnites, and Sulla was master of the city and of the Roman world. The younger Marius died after Praeneste surrendered. What followed in Rome was the proscription, a published list of enemies, and a terror through Italy. The civil war was over.',
    },
    university: {
      cause: 'The last danger of 82 was not only the siege Sulla was conducting, but a Samnite decision to leave that operation and strike the capital. Pontius Telesinus, with Lamponius and the Lucanians, had been moving to relieve the younger Marius at Praeneste. Finding himself pressed, he broke camp by night and marched on Rome. He halted a little short of the unguarded city, at Porta Collina, and at dawn the young men of Rome rode out and were overrun.',
      what: 'Sulla came up the same morning and would not wait for his men to rest. Toward late afternoon he ordered the charge against Samnites and Lucanians, peoples long hostile to Rome. The fight was long and hard. The right, where Crassus stood, swept its opponents away and pursued them. The left collapsed, and Sulla went back into camp with the fugitives. Messengers from Crassus, asking supper after the pursuit, brought word that the larger part of the enemy was already destroyed.',
      consequence: 'Daylight showed Sulla the victor. He was master of Rome, the civil war closed when Praeneste fell and the younger Marius died, and the proscription then published the names of men who could be killed with impunity. Antiquity remembered the afternoon at Porta Collina less for tactics than for that turn, from a battle that looked fatal to the city into the power Sulla held over Rome and Italy afterwards.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_the_Colline_Gate',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Sulla,_Lucius_Cornelius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Sulla*.html',
      publisher: 'University of Chicago',
    },
  ],
  story: {
    cause: "Pontius Telesinus led Samnite fighters toward Rome in 82 BC. Sulla hurried back from fighting Marian rivals.",
    what: "Both sides clashed fiercely outside Porta Collina. After tough combat, Sulla’s troops scattered the Samnite attackers.",
    consequence: "Sulla won total power over Rome, ending civil strife. He soon outlawed his political opponents.",
  },
};

const colline82March: EraLine = {
  id: 'colline_82_march',
  name: 'Praeneste to Rome',
  from: '-82',
  to: '-82',
  domain: 'land',
  routeKind: 'march',
  mover: 'Samnites',
  summary: 'In 82 BC Pontius Telesinus left the siege of Praeneste, now Palestrina, marched on Rome, and was routed by Sulla at Porta Collina.',
  waypoints: [
    { name: 'Palestrina', lat: 41.8389656, lng: 12.8912487 },
    { name: 'Rome', lat: 41.8933203, lng: 12.4829321 },
  ],
  sources: colline82.sources,
};

export const gaiusMarius: EraFigure = {
  id: 'gaius_marius',
  name: 'Gaius Marius',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'The 1911 life gives his birth as 155 BC and Wikipedia as about 157 BC, so no birth year is asserted. Both give his death in 86 BC and place his family at Cereatae near Arpinum. The 1911 life calls the consulship of 101 his fifth. Wikipedia says he held the office every year from 104 to 100. The repeated consulships are the shared fact.',
  story: 'A farmer’s son from near Arpinum beat the Teutones in 102 BC. He beat the Cimbri at Vercellae in 101 BC.',
  bio: {
    primary: 'Gaius Marius came from a farming family near Arpinum. He defeated the Teutones at Aquae Sextiae in 102 BC and the Cimbri at Vercellae in 101 BC.',
    secondary: 'Marius was born among smallholders at Cereatae, in the district of Arpinum, and rose as a soldier before he held high office. After the war with Jugurtha he received the command against the Cimbri and the Teutones. In 102 BC he defeated the Teutones and the Ambrones at Aquae Sextiae. In the following year he defeated the Cimbri on the Raudian plain near Vercellae. Rome elected him consul again for the year of that second victory.',
    university: 'He is the new man from Arpinum whom Rome trusted with the northern war after a run of defeats. A small farmer’s son, he had already made a consulship out of the Jugurthine campaign and out of popularity with the soldiers. The two fields that fixed his name came in successive years: Aquae Sextiae, where the Teutones and the Ambrones were broken, and Vercellae, where the Cimbri were broken and the migration ceased to threaten the city. The elections kept returning him to the consulship through those years. Later politics undid the glory, but the life that belongs with these battles is the general who stopped the Cimbri and the Teutones.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Gaius_Marius',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marius,_Gaius',
      publisher: '1911 Encyclopaedia Britannica',
    },
  ],
};

export const luciusCorneliusSulla: EraFigure = {
  id: 'lucius_cornelius_sulla',
  name: 'Lucius Cornelius Sulla',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia dates Porta Collina to 1 November 82 BC. The 1911 life dates the year’s campaign, including that rout, to 82, and does not print the day. Plutarch tells the afternoon and the night without a calendar date. The killing of prisoners is placed differently, in the Villa Publica and in the circus, and is left out of the life.',
  story: 'Pontius Telesinus broke before him at Porta Collina in 82 BC. Rome then lay in his hands.',
  bio: {
    primary: 'Lucius Cornelius Sulla routed Pontius Telesinus at Porta Collina in 82 BC. The victory made him master of Rome.',
    secondary: 'Sulla returned from the East to fight the Marian government in Italy. In 82, after beating the younger Marius near Praeneste, he marched on Rome and met a Samnite army under Pontius Telesinus at Porta Collina. The battle was hard. His left wing was driven in, and Crassus carried the right. By the end of the fight the Samnites were routed, the civil war was over, and Sulla was master of Rome and of the Roman world.',
    university: 'The afternoon at Porta Collina is the moment Sulla’s Italian war turned into personal rule. Telesinus the Samnite had slipped past the siege of Praeneste and camped just short of the city, close enough that Rome thought itself taken. Sulla refused to let exhausted legions wait. Crassus destroyed the enemy opposite the right. The left broke and fell back into camp. Word then came that most of the Samnite host was already destroyed. From that victory he was master of Rome, and the proscription that followed named the men his victory had put outside the law.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_the_Colline_Gate',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Sulla,_Lucius_Cornelius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Sulla*.html',
      publisher: 'University of Chicago',
    },
  ],
};

export const athens86: EraEvent = {
  id: 'athens_86',
  date: '-86-03-01',
  precision: 'day',
  title: 'Sulla takes Athens',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic', 'Athens'],
  figures: ['lucius_cornelius_sulla', 'aristion'],
  note: 'Wikipedia dates the capture to the Kalends of March, in the consulate of Marius and Cinna, and also prints 12 February 86 BC. Plutarch says Sulla took Athens on the Calends of March. The 1911 life says Athens, headquarters of the Mithradatic cause, was taken and sacked in 86. The February day is Wikipedia’s alone. Plutarch has Aristion compel the city to side with Mithridates, and has him hold out on the acropolis after the capture until thirst drove him to surrender. Wikipedia has him in command of Athens while Archelaus held the Piraeus, and it alone sends Sulla ashore at Dyrrachium before the march southeast.',
  mapNote: 'Athens, the city Sulla took on the Kalends of March in 86 BC, while his army also invested the port at Piraeus.',
  levels: {
    primary: {
      cause: 'In the war with Mithridates, Aristion the tyrant held Athens for Pontus, and Sulla brought a Roman army to take the city.',
      what: 'Sulla invested the Piraeus and besieged Athens. He took the city on the Kalends of March in 86 BC, and the sack followed.',
      consequence: 'Athens was taken and sacked in 86 BC. Aristion lost the city, and the Greek base of Mithridates in that war was gone.',
    },
    secondary: {
      cause: 'Rome’s quarrel with Mithridates had already drawn the Greek cities away from the Republic. Athens stood with him, and the tyrant Aristion held the city. Sulla came with the legions to recover the place. The harbour at Piraeus stood beside the upper city, still open to a Pontic fleet that could feed the defenders.',
      what: 'He put the weight of the siege on the Piraeus, with engines at the walls and assault after assault. Above the harbour, Athens lacked the supplies the port already held. On the Kalends of March in 86 BC he took the upper city. The capture was followed by a sack of Athens.',
      consequence: 'The city that had anchored Mithridates in Greece was in Roman hands. Aristion, who had kept Athens on the Pontic side, no longer ruled there. Harbour and town had been invested in the same operation. Sulla could leave the streets and take the wider war onward. This siege closed when the sack of Athens was done.',
    },
    university: {
      cause: 'Mithridates had seized the Greek cities, and Athens stood with Pontus under the tyrant Aristion. Sulla, the Roman sent against that coalition, gathered his forces for a siege of the upper city and of the Piraeus, the harbour that still kept Athens supplied from the sea. Leaving either place alone would have left the other able to hold out. The campaign made the famous city its object in 86 BC.',
      what: 'The harbour took the engineering. Engines were brought up and assaults were driven against the walls of the Piraeus, while the upper city sat short of supplies behind its own walls. On the Kalends of March in 86 BC Sulla took Athens. The capture was followed by a sack of the town. That sack belongs to 86 BC, the year the city fell to the Roman army.',
      consequence: 'Athens passed out of Aristion’s hands and into Sulla’s. The tyrant who had held the city for Mithridates lost it on the day it was taken. The Piraeus, invested through the same siege, no longer kept a Pontic harbour at the city’s door. Rome held the place that had stood with Mithridates in Greece. The wider war continued after the sack, but the siege itself ended with Athens taken and plundered in 86 BC.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Athens_and_Piraeus_(87%E2%80%9386_BC)', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Sulla*.html', publisher: 'University of Chicago' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Sulla,_Lucius_Cornelius', publisher: '1911 Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Aristion governed Athens on behalf of Pontus’s ruler Mithridates. Roman general Sulla marched there to seize control.",
    what: "Sulla blockaded Piraeus and surrounded Athens. His troops broke inside on 1 March 86 BC, looting thoroughly.",
    consequence: "Aristion’s rule collapsed during the plunder. Mithridates lost his key Greek stronghold.",
  },
};

const athens86Place: EraLine = {
  id: 'athens_86_place',
  name: 'Piraeus to Athens',
  from: '-86-03-01',
  to: '-86-03-01',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Republic',
  summary: 'In 86 BC Sulla invested the Piraeus, the port of Athens, and took the city on the Kalends of March.',
  waypoints: [
    { name: 'Piraeus', lat: 37.9431594, lng: 23.6470593 },
    { name: 'Athens', lat: 37.9755648, lng: 23.7348324 },
  ],
  sources: athens86.sources,
};

export const aristion: EraFigure = {
  id: 'aristion',
  name: 'Aristion',
  role: 'tyrant',
  country: 'Athens',
  allegiance: 'Pontus',
  note: 'Wikipedia dates the capture to the Kalends of March, in the consulate of Marius and Cinna, and also prints 12 February 86 BC. Plutarch says Sulla took Athens on the Calends of March. The 1911 life says Athens, headquarters of the Mithradatic cause, was taken and sacked in 86. The February day is Wikipedia’s alone. Plutarch has Aristion compel the city to side with Mithridates, and has him hold out on the acropolis after the capture until thirst drove him to surrender. Wikipedia has him in command of Athens while Archelaus held the Piraeus, and it alone sends Sulla ashore at Dyrrachium before the march southeast.',
  bio: {
    primary: 'Aristion was tyrant of Athens in the war with Mithridates. He held the city until Sulla took it on the Kalends of March in 86 BC.',
    secondary: 'Aristion ruled Athens as its tyrant while the city stood with Mithridates. Sulla brought his forces against that choice, invested the Piraeus, and shut the upper city in. Food there was already failing. On the Kalends of March in 86 BC he took Athens, and the sack followed. Aristion’s hold on the city ended with that capture.',
    university: 'The tyrant who held Athens for Mithridates was Aristion. His rule put the city on the Pontic side, and that choice made the town the place Sulla had to take. The Roman commander brought up his army, invested the neighbouring Piraeus with engines and assaults, and closed the upper city, which was already short of food. Aristion remained tyrant until the Kalends of March in 86 BC, the day Sulla captured Athens. The city was sacked in that same year, and his hold on it ended.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Athens_and_Piraeus_(87%E2%80%9386_BC)', publisher: 'Wikipedia' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Sulla*.html', publisher: 'University of Chicago' },
  ],
};

export const munda45: EraEvent = {
  id: 'munda_45',
  date: '-45-03-17',
  precision: 'day',
  title: 'Caesar crushes the sons of Pompey at Munda',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Roman Republic'],
  figures: ['julius_caesar'],
  note: 'Wikipedia dates the battle to 17 March 45 BC in southern Hispania Ulterior and calls it the final battle of Caesar’s civil war, after which he could return in triumph to Rome. The 1911 life dates the defeat of Pompey’s sons to 17 March 45 BC in Spain and has Caesar back in Rome in September. Plutarch places the fight near the city of Munda, calls it Caesar’s last war, and dates it to the festival of Bacchus. The modern site is not shared: Wikipedia lists La Lantejuela, Montilla, Ronda, and Osuna as rival guesses, and neither the 1911 life nor Plutarch names a modern town. Plutarch’s figures of thirty thousand enemy dead and one thousand of Caesar’s best men are his alone.',
  mapNote: 'Caesar crushed the sons of Pompey at Munda in Spain on 17 March 45 BC. The field has no agreed modern town.',
  levels: {
    primary: {
      cause: 'The sons of Pompey still held Spain against Julius Caesar. He left Rome for that country and met their army at Munda on 17 March 45 BC.',
      what: 'Caesar’s army crushed the sons of Pompey at Munda. Their force was beaten on 17 March 45 BC.',
      consequence: 'The victory at Munda closed Caesar’s last war. He returned to Rome after the sons of Pompey had been crushed.',
    },
    secondary: {
      cause: 'Spain was still armed for the sons of Pompey. Julius Caesar had to deal with them himself. He left Rome for that country to face their army in person. The city where the two forces met was Munda, and the day of the battle was 17 March 45 BC.',
      what: 'The fighting at Munda went to Caesar. The army raised by Pompey’s sons was crushed, and the Spanish campaign ended in his victory on that March day. He had come from Rome for this decision, and the field gave it to him.',
      consequence: 'With the sons of Pompey beaten, Caesar could leave Spain. He went back to Rome after Munda. The battle was the last war he fought, and the army that had held out there did not survive it. He did not have to fight those sons again.',
    },
    university: {
      cause: 'Spain was the country where Pompey’s sons still kept an army against Julius Caesar. Their stand required him to leave Rome and go to them, rather than finish the civil war at a distance. The city appointed for the collision was Munda. The action is dated 17 March in the year 45 BC, and it is the battle that closed his wars. The country of that army was Spain.',
      what: 'Munda was the engagement that destroyed the army of Pompey’s sons. Caesar’s soldiers carried the day, and the force which had held Spain was crushed on 17 March 45 BC. He had come from Rome for that result. The victory is his, and the Pompeian side does not leave the field in good order. Their defeat at the city of Munda is the Spanish decision of 45 BC.',
      consequence: 'Once the sons of Pompey had lost at Munda, Spain no longer gave them an army. Caesar’s return to Rome followed the victory, and the war just finished was his last. The capital saw him after the Spanish decision. What remains is a beaten Pompeian force and a commander free to go home to Rome. The sons of Pompey do not hold an army in Spain after that day.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Munda',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Caesar,_Gaius_Julius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Caesar*.html',
      publisher: 'University of Chicago',
    },
  ],
  story: {
    cause: "Pompey’s sons resisted Julius Caesar from Spain. Caesar marched west to confront them in March 45 BC.",
    what: "Fierce fighting erupted on 17 March 45 BC. Roman legions overwhelmed their rivals on Munda’s battlefield.",
    consequence: "This triumph finished Caesar’s final military campaign. He headed home to Rome victorious.",
  },
};

export const dyrrhachium48: EraEvent = {
  id: 'dyrrhachium_48',
  date: '-48',
  precision: 'year',
  title: 'Pompey defeats Caesar at Dyrrhachium',
  kind: 'battle',
  fronts: ['balkans', 'greece_and_aegean'],
  countries: ['Roman Republic'],
  figures: ['julius_caesar', 'pompey'],
  note: 'Wikipedia places the fighting from April to late July 48 BC at Dyrrachium, modern Durrës, and says Pompey broke Caesar’s lines, after which Caesar retreated into Thessaly and Pompey pursued him towards Pharsalus. The infobox day 10 July is on that page alone. The 1911 life has Caesar sail from Brundisium on 4 January in his consulship of 48 BC, invest Pompey’s lines at Dyrrhachium (Durazzo), suffer a defeat, march eastwards, and meet the decisive battle on the plain of Thessaly at Pharsalus. The 1911 Durazzo article equates Durazzo with ancient Dyrrachium and gives the Albanian name Durresi. Durazzo and Durrës are that one port. Casualty totals are not the same in the two long accounts, so none is stated.',
  mapNote: 'Dyrrhachium, the Adriatic port of Durrës, where Pompey defeated Caesar in 48 BC, before the armies went on to Pharsalus.',
  levels: {
    primary: {
      cause: 'In 48 BC Julius Caesar tried to shut Pompey’s army inside its lines at Dyrrhachium, the port later called Durrës.',
      what: 'Caesar was defeated at Dyrrhachium. He marched east, and the campaign continued towards the plain of Thessaly.',
      consequence: 'The loss at Dyrrhachium did not stop the campaign. Both armies went on to Pharsalus, where the Greek war was decided.',
    },
    secondary: {
      cause: 'In 48 BC Caesar sailed from Brundisium to the position Pompey held at Dyrrhachium. He tried to invest that place, although the army opposite him was the larger one. The port is the Adriatic town whose Albanian name is Durrës.',
      what: 'The attempt to shut Pompey in did not succeed. Caesar was defeated at Dyrrhachium and left the coast. He marched east from that port, and the war was carried into the plain of Thessaly, with Pharsalus as the battle that followed.',
      consequence: 'Dyrrhachium was Pompey’s success and Caesar’s reverse, not the finish of operations in Greece. After the defeat, the campaign continues to the Thessalian plain and then to Pharsalus. The movement runs eastwards from the Adriatic port to that later field.',
    },
    university: {
      cause: 'Caesar’s Greek campaign in 48 BC began with a crossing from Brundisium to the Adriatic station where Pompey’s army lay. That station is Dyrrhachium, the port whose Albanian name is Durrës. He tried to close the position in, although Pompey’s army was the larger one on the ground. The fighting around that port belongs to the year 48 BC. Pompey held the lines that Caesar tried to close.',
      what: 'The lines around Dyrrhachium did not produce a victory for Caesar. Pompey’s army defeated him there, and the loss sent the march inland instead of back across the Adriatic. East of the port lay Thessaly. Pharsalus is the next battlefield. Durrës is the port left behind, and Pharsalus is the field ahead of the marching army. The year of that inland march east is 48 BC.',
      consequence: 'A defeat on the Adriatic therefore opened the road to the later battle, rather than ending the war. Caesar left Durrës beaten. Pompey came down into Thessaly after him. Pharsalus stands second, and it is the field on which the Greek campaign was settled. The port and that battlefield are the pair this march joins. Dyrrhachium comes first, and Pharsalus comes after it in Greece.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Dyrrhachium_(48_BC)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Caesar,_Gaius_Julius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Durazzo',
      publisher: '1911 Encyclopaedia Britannica',
    },
  ],
  story: {
    cause: "Caesar tried trapping Pompey’s troops in 48 BC. He built lines around modern Durrës.",
    what: "Pompey broke through and beat Caesar’s men. Caesar retreated eastward toward Thessaly’s broad plains.",
    consequence: "Despite this setback, Caesar kept fighting. Both rivals marched toward Pharsalus for their decisive showdown.",
  },
};

const dyrrhachium48March: EraLine = {
  id: 'dyrrhachium_48_march',
  name: 'Dyrrhachium to Pharsalus',
  from: '-48',
  to: '-48',
  domain: 'land',
  routeKind: 'march',
  mover: 'Roman Republic',
  summary: 'In 48 BC Caesar was defeated at Dyrrhachium, the port of Durrës, and the armies went on to Pharsalus.',
  waypoints: [
    { name: 'Durrës', lat: 41.3132550, lng: 19.4462348 },
    { name: 'Pharsalus', lat: 39.3627108, lng: 22.2835063 },
  ],
  sources: dyrrhachium48.sources,
};

export const zela47: EraEvent = {
  id: 'zela_47',
  date: '-47-08-02',
  precision: 'day',
  title: 'Caesar defeats Pharnaces at Zela',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Republic', 'Pontus'],
  figures: ['julius_caesar', 'pharnaces'],
  note: 'Wikipedia dates the battle to 2 August 47 BC at Zela, modern Zile in Tokat, and prints 40.300 N, 35.883 E. Livius dates it to 2 August 47 on the Roman calendar, also offers 21 May on the modern calendar, and equates Zela with modern Zile in Turkey. The 1911 life says that in June 47 BC Caesar went to Asia Minor and conquered Pharnaces, son of Mithradates, at Zela. Plutarch has the battle near the city of Zela and the three words to Amantius. June and the May conversion are not the shared day. The Roman date 2 August 47 is the one used. Livius adds that the campaign itself had been difficult.',
  mapNote: 'Zela is the town of Zile in Turkey, where Julius Caesar defeated Pharnaces of Pontus on 2 August 47 BC.',
  levels: {
    primary: {
      cause: 'Pharnaces of Pontus, son of Mithridates, was at large in Asia Minor. Julius Caesar marched against him in 47 BC.',
      what: 'On 2 August 47 BC Caesar defeated Pharnaces at Zela, the town now called Zile, and the Pontic army lost the field.',
      consequence: 'Caesar reported the victory at Zela in three words: he came, he saw, and he conquered.',
    },
    secondary: {
      cause: 'After Egypt, Caesar turned to Asia Minor, where Pharnaces, a son of Mithridates, had been pressing Roman interests. Pontus is the kingdom named for this enemy. Caesar brought an army to Zela, the town of Zile in Turkey, to fight him in 47 BC.',
      what: 'The battle fell on 2 August 47 BC. Caesar defeated Pharnaces near Zela, and the Pontic force did not keep the ground. He sent the news in a single short message. The town of that fight is Zile in Turkey.',
      consequence: 'The message to Rome was that he had come, seen, and conquered. Pharnaces’ attempt to enlarge his power in Asia Minor ended at Zile. Caesar then left the East and made for Italy, with the three words as the public account of Zela.',
    },
    university: {
      cause: 'Pontus supplied Caesar’s eastern enemy in 47 BC. Pharnaces, whose father was Mithridates, had pushed into Asia Minor, and Caesar, done with Egypt, went to meet him. The town fixed for the collision is Zela, the hill town of Zile in Turkey. The ancient name and the modern town mark one site in Pontus, and the battle was fought there. Caesar came from Egypt to fight.',
      what: 'On 2 August 47 BC the armies fought near Zela, and the Roman side won. Pharnaces was defeated. His soldiers did not remain masters of the field. The day of the victory is 2 August 47 BC, and the place is the town of Zile in Turkey. What was remembered afterwards was the brevity of the words he chose for the news. Pontus lost the day.',
      consequence: 'Caesar’s dispatch used three words only: came, saw, conquered. They announced Zela to Rome as a finished success in 47 BC. The Pontic bid in Asia Minor collapsed with the defeat of Pharnaces, and the victor did not stay in the East. He set off towards Italy once Pharnaces had been beaten, and the three words remained the summary of the campaign at Zela itself.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Zela_(47_BC)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.livius.org/articles/place/zela/',
      publisher: 'Livius',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Caesar,_Gaius_Julius',
      publisher: '1911 Encyclopaedia Britannica',
    },
    {
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Caesar*.html',
      publisher: 'University of Chicago',
    },
  ],
  story: {
    cause: "King Pharnaces roamed freely across Asia Minor. Caesar brought his legions to stop him in 47 BC.",
    what: "Caesar crushed Pontic forces near modern Zile. That swift triumph happened on 2 August 47 BC.",
    consequence: "Caesar famously summed up his rapid success. He wrote that he came, saw, and conquered.",
  },
};

const zela47Place: EraLine = {
  id: 'zela_47_place',
  name: 'Zela',
  from: '-47-08-02',
  to: '-47-08-02',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'On 2 August 47 BC Julius Caesar defeated Pharnaces of Pontus at Zela, the town of Zile.',
  waypoints: [{ name: 'Zile', lat: 40.3005345, lng: 35.8823475 }],
  sources: zela47.sources,
};

export const pharnaces: EraFigure = {
  id: 'pharnaces',
  name: 'Pharnaces',
  role: 'king',
  country: 'Pontus',
  allegiance: 'Pontus',
  note: 'Wikipedia and Livius call him a son of Mithridates and place his defeat at Zela, modern Zile, on 2 August 47 BC. The 1911 life spells the father Mithradates and does not print the day. Plutarch has the battle near Zela and the three words. The Roman day is kept. Livius also prints 21 May on the modern calendar.',
  bio: {
    primary: 'Pharnaces of Pontus, son of Mithridates, was defeated by Julius Caesar at Zela on 2 August 47 BC.',
    secondary: 'Pharnaces, a son of Mithridates, led the Pontic side that met Julius Caesar at Zela. The town is modern Zile in Turkey. On 2 August 47 BC Caesar defeated him there, after coming east into Asia Minor. The loss ended the effort Pharnaces had made against Roman holdings in that region.',
    university: 'The Pontic commander in this eastern campaign was Pharnaces, son of Mithridates. He is the man Caesar fought at Zela, the town identified with Zile, on 2 August 47 BC. The Roman victory was announced in three words, that the victor had come, seen, and conquered. Pharnaces did not reverse that result, and the battle closed his bid to widen Pontic power in Asia Minor.',
  },
  sources: zela47.sources,
};

/**
 * Capua's fall (-211), pinned at the Campanian city: the defection after
 * Cannae and the siege that ended it. The coordinate reuses the cached
 * Nominatim administrative row for Capua, Caserta.
 */
export const capua211: EraEvent = {
  id: 'capua_211',
  date: '-211',
  precision: 'year',
  title: 'Capua falls to Rome after defecting to Hannibal',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Capua', 'Rome'],
  figures: ['hannibal'],
  note: 'The siege article dates the defection after Cannae in 216 BC and the fall to Rome in 211 BC, and the 1911 Britannica agrees on the fall and on the punishment that followed; the year used here is the fall, the point both records print.',
  mapNote: 'Capua in Campania is the city that went over to Hannibal and fell to Rome in 211 BC; a single point is marked at the modern town of Capua.',
  levels: {
    primary: {
      cause: 'Capua had grown rich on Italian roads and waters, and after Cannae it looked for a new master.',
      what: 'The city went over to Hannibal, held out through a long siege, and fell to Rome in 211 BC.',
      consequence: 'Rome abolished its magistrates and civic rights, and made its territory state land.',
    },
    secondary: {
      cause: 'The defection of Capua to Hannibal after Cannae was perhaps the most significant of his gains in Italy, and the Romans treated its recapture as a priority from the first.',
      what: 'Hannibal made Capua his winter quarters in 215 BC after the city demanded that one of the consuls always be chosen from it; the Romans besieged the city in 211, Hannibal broke the siege lines in several assaults, and when a relief force failed its feint toward Rome, Capua fell unrelieved.',
      consequence: 'Rome severely punished the city: its magistrates and communal organization were abolished, the citizens who were not killed lost their civic rights, and its whole territory became Roman state land.',
    },
    university: {
      cause: 'Capua carries the weight of a whole argument about alliance: the largest city of Campania after Rome stood outside the alliance it had once led, and the siege that followed is described by Polybius, Livy, and Appian, with the sources agreeing on the year of the fall while dividing over the assaults and the relief.',
      what: 'The siege article prints the sequence: Hannibal had made Capua his winter quarter in 215 BC and campaigned from there against Nola and Casilinum; the Romans besieged the city in 211; Hannibal assaulted the siege lines; a relief force marched from Capua toward Rome and its feint failed; and Capua unrelieved fell to the Romans shortly afterwards. The 1911 Britannica compresses the same arc into the demand for a consul, the transfer of allegiance, the long siege, and the punishment.',
      consequence: 'The punishment made an example: magistrates and communal organization abolished, civic rights lost, territory declared ager publicus. Capua never regained its place among the allies, and the city that had drawn so many peoples to her side by her defection became the standing warning of the war about what happened to allies who changed sides.',
    },
  },
  story: {
    cause: 'A rich city changed sides. Rome came for it.',
    what: 'Hannibal shielded the city. Rome sent its armies.',
    consequence: 'Capua fell and was punished. Its rights were gone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Capua_(211_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Capua_(ancient_city)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Tarentum's defection (-212), pinned at the great harbour: the city that went
 * over to Hannibal. The coordinate reuses the cached Nominatim row for
 * Taranto, the modern city the war article names beside the ancient site.
 */
export const tarentum212: EraEvent = {
  id: 'tarentum_212',
  date: '-212',
  precision: 'year',
  title: 'Tarentum goes over to Hannibal',
  kind: 'rising',
  fronts: ['italy'],
  countries: ['Carthage', 'Rome'],
  figures: ['hannibal'],
  note: 'The 1911 Britannica dates the going over to 212 and the retaking by Fabius to 209, with thirty thousand citizens sold as slaves; the Wikipedia war article names Tarentum with Capua among the southern cities that allied with Hannibal or were betrayed to him. The year used here is the defection of 212.',
  mapNote: 'Tarentum on the Apulian heel is the major port that went over to Hannibal in 212; the point sits at modern Taranto, the city the war article names beside the ancient site.',
  levels: {
    primary: {
      cause: 'Tarentum was the great port of Magna Graecia, and after Cannae Rome lost its hold on the southern cities.',
      what: 'The city went over to Hannibal in 212 BC and stayed with him through the war.',
      consequence: 'It suffered severely when Rome retook it in 209, and its citizens were sold into slavery.',
    },
    secondary: {
      cause: 'Tarentum had kept nominal liberty as an ally of Rome after Pyrrhus, and its harbour and walls made it the prize of the southern war; the war article counts it with Capua among the cities that allied with Hannibal or fell when pro-Carthaginian factions betrayed their defences.',
      what: 'In 212 the city went over to Hannibal, and it held for years; the 1911 Britannica says it suffered severely when it was retaken and plundered by Fabius in 209, who sold thirty thousand citizens as slaves, after which the city fell into decay until a colony revived it in 123 BC.',
      consequence: 'The loss cost Rome its second city of the south and gave Hannibal a fortified harbour; the recapture cost Tarentum its freedom and a great part of its free population, and the war article notes the Roman army took the city by treachery.',
    },
    university: {
      cause: 'Tarentum is the longest case in the Italian war of a city that changed masters: Spartan foundation, Pyrrhic war, Roman alliance, Hannibalic defection, Fabian recapture, colonial revival. Each layer is printed by one of the two records, and together they explain why the southern wars lasted as long as they did in Italy and why their end was so dearly bought.',
      what: 'The 1911 Britannica gives the arc: war with Rome from the mob’s attack on the Roman fleet in the harbour, the summons of Pyrrhus, the surrender of the Epirote garrison in 272, nominal liberty as Rome’s ally, the going over to Hannibal in 212, the retaking and plunder by Fabius in 209 with thirty thousand citizens sold as slaves, and the colony of Neptunia in 123 BC. The Wikipedia war article places Tarentum with Capua among the southern cities that joined Hannibal, and records the Roman capture by treachery in 209.',
      consequence: 'The fate of Tarentum set the pattern for the southern war: cities that changed sides were retaken at cost, and the cost was taught. After 209 the harbour city declined from its Greek height, though Augustan age writers still found it a favourite place of resort, and the Roman colony of Neptunia gave the old Spartan name a new life.',
    },
  },
  story: {
    cause: 'The great harbour changed sides. Hannibal gained it.',
    what: 'Tarentum joined Hannibal in the war. Rome came back.',
    consequence: 'The city was retaken. Its people were sold.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Punic_War', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tarentum_(Italy)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Perusia's siege (-41), pinned at the Umbrian city: the veterans' war. The
 * coordinate reuses the cached Nominatim administrative row for Perugia, the
 * city the 1911 Britannica ties to the ancient site.
 */
export const perusia41: EraEvent = {
  id: 'perusia_41',
  date: '-41',
  precision: 'year',
  title: 'Octavian besieges Perusia',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Rome'],
  figures: ['octavian'],
  note: 'The siege article dates the siege to the winter of 41–40 BC and the surrender to starvation when relief stopped coming; the 1911 Britannica article on Perugia identifies the modern city with the ancient site by its terrace walls and the Augusta Perusia inscription, and prints no war dates.',
  mapNote: 'Perusia in Umbria is the city that Octavian besieged in the winter of 41–40 BC; the point sits at modern Perugia, the city the 1911 Britannica ties to the ancient site.',
  levels: {
    primary: {
      cause: 'Octavian promised land to his veterans, and the struggle over that land turned the army toward Rome.',
      what: 'Octavian besieged Perusia through the winter of 41–40 BC until the city starved into surrender.',
      consequence: 'The lives of the leaders were spared, and the alliance of Octavian and Antony was renewed.',
    },
    secondary: {
      cause: 'After Philippi in 42 BC, land for the veterans was promised, and the struggle over that land brought Octavian into open conflict with Lucius Antonius and Fulvia, the brother and wife of Antony.',
      what: 'The war article says that during the winter of 41–40 BC Octavian’s army laid siege to the city, finally causing it to surrender due to starvation when the besieged realized reinforcements from Italy or the East were not coming; the lives of Fulvia and Lucius Antonius were spared, and Antonius was sent to govern a Spanish province as a gesture to his brother.',
      consequence: 'Fulvia was exiled to Sicyon and died there in 40 BC, and the renewed alliance of Octavian and Antony carried the two men toward the final war of the republic, with Perusia remembered as the price of the veterans’ land.',
    },
    university: {
      cause: 'Perusia is the war where the republic’s armies fought for land rather than for foreign ground: Octavian’s own veterans besieged the Italian city that held out for Antony’s cause, and the siege became a test of what a general could demand after Philippi and what an army would follow its general for land so suddenly.',
      what: 'The war article gives the mechanics: the siege of the winter of 41–40 BC, the starvation surrender when relief stopped coming, the spared lives of Fulvia and Lucius Antonius, and Fulvia’s exile to Sicyon where she died in 40 BC; the result is printed as a victory for Octavian and a renewed alliance with Antony. The 1911 Britannica’s Perugia article supplies the site: terrace walls of the Etruscan period, the Arco di Augusto bearing the inscription Augusta Perusia, and the later loggias of the modern city.',
      consequence: 'The siege ended the Italian war of the veterans and bound Octavian closer to Antony before the breach with the East; Perusia paid dearly, and the city that had sheltered Lucius Antonius passed into the story of the second triumvirate as the warning of what land promises can cost an Italian city in a winter.',
    },
  },
  story: {
    cause: 'The veterans wanted their land. The city held out.',
    what: 'Octavian laid siege to Perusia. Winter brought starvation.',
    consequence: 'The city starved into surrender. Its leaders lived.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Perusine_War', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Perugia',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const capua211Place: EraLine = {
  id: 'capua_211_place',
  name: 'Capua',
  from: '-211',
  to: '-211',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rome',
  summary:
    'Capua went over to Hannibal after Cannae, endured a long siege, and fell to Rome in 211 BC, losing its magistrates and civic rights.',
  waypoints: [{ name: 'Capua', lat: 41.1079984, lng: 14.2097176 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Capua_(211_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Capua_(ancient_city)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const tarentum212Place: EraLine = {
  id: 'tarentum_212_place',
  name: 'Taranto',
  from: '-212',
  to: '-212',
  domain: 'land',
  routeKind: 'site',
  mover: 'Carthage',
  summary:
    'Tarentum went over to Hannibal in 212 BC, and was retaken and plundered by Fabius in 209 after holding for years.',
  waypoints: [{ name: 'Taranto', lat: 40.5488156, lng: 17.0805801 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Punic_War', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tarentum_(Italy)',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const perusia41Place: EraLine = {
  id: 'perusia_41_place',
  name: 'Perugia',
  from: '-41',
  to: '-41',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rome',
  summary:
    'Octavian besieged Perusia through the winter of 41–40 BC until starvation forced the city to surrender.',
  waypoints: [{ name: 'Perugia', lat: 43.1070321, lng: 12.4029962 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Perusine_War', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Perugia',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const carthago146: EraEvent = {
  id: 'carthago_146',
  date: '-146',
  precision: 'year',
  title: 'The destruction of Carthage',
  kind: 'siege',
  fronts: ['africa'],
  countries: ['Roman Republic', 'Carthage'],
  figures: [],
  note: 'Wikipedia’s article on the destruction of Carthage dates the final assault to early 146 BC and records that the Romans destroyed the city over one week, killing its inhabitants and selling 50,000 prisoners into slavery on the last day; the 1911 Britannica prints that the third Punic War lasted three years and the city fell in 146, with temples, houses and fortifications levelled to the ground and the site dedicated to the infernal gods. The year 146 is the year both records give.',
  mapNote: 'Carthage in North Africa: the city Rome destroyed at the end of the third Punic War, its buildings levelled and its site forbidden to human habitation. The point marks the same ground as the earlier Carthaginian cards, the Byrsa site on the coast near modern Tunis.',
  levels: {
    primary: {
      cause: 'Rome had fought Carthage a third time, and the senate resolved that the old rival must not stand again.',
      what: 'After a siege the Romans entered the city and, over one week, destroyed it systematically and killed its inhabitants.',
      consequence: 'Carthage ended as a forbidden ruin, and all human habitation across the vast ruined area was expressly forbidden.',
    },
    secondary: {
      cause: 'The third Punic War lasted three years, and Carthage had risen again after the first war’s settlement. The 1911 Britannica records a heroic resistance before the fall; the Roman commanders were Scipio Aemilianus and Manius Manilius, according to the Wikipedia article’s infobox.',
      what: 'In early 146 BC the Romans launched their final assault, by Wikipedia, and over one week systematically destroyed the city, killing its inhabitants; only on the last day did they take prisoners, 50,000, who were sold into slavery. The 1911 Britannica prints that in the city itself temples, houses and fortifications were levelled to the ground.',
      consequence: 'The city that had contested the western Mediterranean for centuries became a ruin dedicated with solemn imprecations to the infernal gods. The 1911 Britannica notes that the site was expressly forbidden habitation, and twenty-four years later the Roman senate decided to plant a Latin colony on the ground.',
    },
    university: {
      cause: 'Carthage had been destroyed once before in the Roman mind’s eye, and the 1911 Britannica prints the old distrust: the city’s resumption of its place as mistress of Africa and its independent spirit reawakened the jealousy of Rome. The third Punic War lasted three years, and after a heroic resistance the city fell in 146. The Wikipedia article frames the end as a siege and subsequent destruction, with Scipio Aemilianus and Manius Manilius among the commanders, and dates the final assault to the early months of 146 BC.',
      what: 'The end came in a week. According to the Wikipedia account, the Romans launched their final assault in early 146 BC and over one week systematically destroyed the city and killed its inhabitants, taking 50,000 prisoners into slavery only on the last day. The 1911 Britannica’s description is of levelled temples, houses and fortifications, a site dedicated with solemn imprecations to the infernal gods, and a ban on all human habitation across the ruined area. The two records agree on the outcome: the capital of the old Carthaginian world was erased rather than occupied.',
      consequence: 'The destruction closed three generations of Roman fear. The 1911 Britannica records that twenty-four years after the destruction the senate decided to plant a Latin colony on the site, and that the walls of Carthage were rebuilt only in the age of Theodosius II, hastily renewed before Genseric appeared before them. For the map the point stands on the Byrsa ground, the same site the earlier Punic War cards pin, and the city never again held the rank it had held before 146.',
    },
  },
  story: {
    cause: 'Rome fought Carthage a third time. The old rival must not stand.',
    what: 'The Romans stormed the city. For a week they destroyed it.',
    consequence: 'Carthage became a forbidden ruin. No one might build on the ground.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Destruction_of_Carthage', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Carthage', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const caesar44: EraEvent = {
  id: 'caesar_44',
  date: '-44-03-15',
  precision: 'day',
  title: 'The assassination of Caesar',
  kind: 'succession',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: ['julius_caesar'],
  note: 'Wikipedia’s article on the assassination dates it to the Ides of March of 44 BC, when the conspirators gathered for a scheduled Senate meeting at the Theatre of Pompey; the 1911 Britannica prints that Caesar returned to Rome in September and six months later, on the 15th of March 44 BC, was murdered in the senate house at the foot of Pompey’s statue. Both records fix the same day, and the date is used here with day precision.',
  mapNote: 'Rome: the city where Caesar was murdered in the senate house at the foot of Pompey’s statue on 15 March 44 BC. The point marks the city itself, the same ground the Roman cards of the later republic pin.',
  levels: {
    primary: {
      cause: 'Caesar’s power had grown into a dictatorship, and a group of senators believed the republic could not survive him.',
      what: 'On the Ides of March of 44 BC the conspirators attacked Caesar as he came to the Senate meeting at the Theatre of Pompey.',
      consequence: 'Caesar died in the senate house, and the murder did not restore the republic it was meant to save.',
    },
    secondary: {
      cause: 'Caesar’s dictatorship had become, as the 1911 Britannica puts it, more undisguised with time, and the honours conferred upon him were designed to raise him above the rest of humanity. The last Senate meeting before the Ides fell on the 15th, and so the conspirators chose that day, according to Wikipedia.',
      what: 'On the Ides of March of 44 BC about sixty conspirators, by Eutropius as cited in the Wikipedia article, gathered at the scheduled meeting in the Curia of Pompey and attacked Caesar on the steps outside the theatre. The 1911 Britannica prints that he was murdered in the senate house at the foot of Pompey’s statue.',
      consequence: 'Seneca remarked, as the 1911 Britannica records, that among Caesar’s murderers were more of his friends than of his enemies. The deed aimed at a man left the structure it defended broken: the civil strife of the Roman world continued after the Ides.',
    },
    university: {
      cause: 'The conspiracy that killed Caesar was woven in the months when Pompey was absent in the East, and the 1911 Britannica prints that there can be no doubt Caesar was cognizant of some at least of its threads. His power was exercised under the form of dictatorship, and the honours he allowed to be heaped upon him made that form more undisguised. The old republican sentiment found its organ in the band of senators who had seen the state reduced to one man’s will; the conspirators numbered about sixty, by Eutropius as cited in the Wikipedia article.',
      what: 'The deed fell on the Ides of March. The last Senate meeting before that date was on the 15th, and so the conspirators chose the day, when Caesar would attend a scheduled meeting in the Curia of Pompey, atop the steps outside the Theatre of Pompey, according to the Wikipedia account. The 1911 Britannica fixes the same day from the other side: Caesar returned to Rome in September, and six months later, on the 15th of March 44 BC, he was murdered in the senate house at the foot of Pompey’s statue. Plutarch, as the Wikipedia article records, preserved the warning of the seer that Caesar’s life would be in danger no later than the Ides of March.',
      consequence: 'The assassination solved nothing. Seneca’s remark, printed by the 1911 Britannica, that more of Caesar’s murderers were his friends than his enemies marks the confusion of the cause: a regime no one could name, and men who believed a deed would restore a constitution the deed had made impossible to restore. The republic’s civil wars ran on after the Ides, and the conspirators themselves ended in the conflicts that followed, the 1911 Britannica recording that most of the republican leaders were later killed.',
    },
  },
  story: {
    cause: 'Caesar’s power frightened the old republic. Senators plotted his death.',
    what: 'On 15 March 44 BC the blow fell in the senate house.',
    consequence: 'Caesar died. The murder did not save the republic it aimed at.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assassination_of_Julius_Caesar', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Julius_Caesar', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const catiline63: EraEvent = {
  id: 'catiline_63',
  date: '-63',
  precision: 'year',
  title: 'Cicero exposes the Catilinarian conspiracy',
  kind: 'rising',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: [],
  note: 'Wikipedia’s article on the Catilinarian conspiracy dates the exposure to November 63, when Cicero’s revelation caused Catiline to flee from Rome to his army in Etruria; the 1911 Britannica prints that a plan to murder Cicero in his own house on the morning of the 7th of November was frustrated, and that Catiline was once more rejected for the consulship in 63. The year 63 is the year both records give for the exposure and the flight.',
  mapNote: 'Rome: the city where Cicero exposed the conspiracy in November 63 and where Catiline fled to join his army in Etruria. The point marks the city itself.',
  levels: {
    primary: {
      cause: 'Catiline had been rejected for the consulship and planned to seize the state by force instead of winning it at the polls.',
      what: 'In November 63 Cicero exposed the conspiracy from the speaker’s platform, and Catiline fled from Rome to his army in Etruria.',
      consequence: 'The plot was uncovered inside the city, and Rome’s consuls held the capital while the conspirator marched for Etruria.',
    },
    secondary: {
      cause: 'Catiline had stood for the consulship three times by 63 BC and was rejected every time, according to Wikipedia; the conspiracy was formed after his defeat in the consular elections. The 1911 Britannica prints that the orator’s warning of the impending danger was so impressive that Catiline was once more rejected in 63.',
      what: 'In November 63 Cicero exposed the conspiracy, by Wikipedia, causing Catiline to flee from Rome and eventually to his army in Etruria. The 1911 Britannica records the counter-move before the exposure: a plan to murder Cicero in his own house on the morning of the 7th of November was frustrated.',
      consequence: 'The exposure split the conspiracy: its leader left the city for the banners in Etruria, and the consuls held Rome. The 1911 Britannica notes that one of the new consuls, Cicero, was mysteriously able to thwart all the schemes of the conspirators.',
    },
    university: {
      cause: 'The conspiracy was an attempted coup, by Wikipedia, by Lucius Sergius Catilina — Catiline — to overthrow the consuls of 63 BC, Marcus Tullius Cicero and Gaius Antonius Hybrida, and forcibly assume control of the state. Catiline had stood for the consulship three times by 63 BC and been rejected every time; the plot was formed after his defeat in the consular elections, held in early autumn 63. The 1911 Britannica’s account opens with the same rejection: the orator had given so impressive a warning of the danger impending that Catiline was once more rejected, and the consuls were invested with absolute authority.',
      what: 'The crisis broke in November. A plan to murder Cicero in his own house on the morning of the 7th of November was frustrated, the 1911 Britannica prints, and one of the new consuls, Cicero, was mysteriously able to thwart all the schemes of the conspirators. Then, in November 63, Cicero exposed the conspiracy from the platform, by Wikipedia, causing Catiline to flee from Rome and eventually to his army in Etruria. The city that had feared a night attack found the conspiracy’s author marching for the banners instead.',
      consequence: 'The exposure moved the crisis from the city to the field: Catiline joined the army in Etruria, and the consuls held Rome with absolute authority. The affair left its mark on the age’s memory — the 1911 Britannica’s bibliography carries the modern studies of the struggle, von Stern’s Catilina und die Parteikämpfe in Rom 66-63 among them — and the frustrated plot of the 7th of November remained the episode Roman writers told longest: the night the city was saved from within.',
    },
  },
  story: {
    cause: 'Catiline failed at the polls. He turned to violence instead.',
    what: 'Cicero named the plot from the platform. Catiline ran for Etruria.',
    consequence: 'The city stayed safe under its consuls. The plotter marched to war.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Catilinarian_conspiracy', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Catiline', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const carthago146Place: EraLine = {
  id: 'carthago_146_place',
  name: 'Carthage',
  from: '-146',
  to: '-146',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 146 BC the Romans destroyed Carthage after a siege, levelling temples and houses and forbidding all human habitation of the site.',
  waypoints: [{ name: 'Carthage', lat: 36.8548083, lng: 10.3309924 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Destruction_of_Carthage', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Carthage', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const caesar44Place: EraLine = {
  id: 'caesar_44_place',
  name: 'Rome',
  from: '-44-03-15',
  to: '-44-03-15',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'On 15 March 44 BC Caesar was murdered in the senate house at the foot of Pompey’s statue.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assassination_of_Julius_Caesar', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Julius_Caesar', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const catiline63Place: EraLine = {
  id: 'catiline_63_place',
  name: 'Rome',
  from: '-63',
  to: '-63',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In November 63 Cicero exposed the Catilinarian conspiracy, and Catiline fled from Rome to his army in Etruria.',
  waypoints: [{ name: 'Rome', lat: 41.8933203, lng: 12.4829321 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Catilinarian_conspiracy', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Catiline', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const avaricum52: EraEvent = {
  id: 'avaricum_52',
  date: '-52',
  precision: 'year',
  title: 'Siege of Avaricum',
  kind: 'siege',
  fronts: ['france_and_low_countries'],
  countries: ['Roman Republic', 'Gaul'],
  figures: [],
  note: 'Wikipedia dates the siege to 52 BC and places Avaricum in the lands of the Bituriges Cubi, near what is now the city of Bourges, the largest and best-fortified town in their territory. The Livius account of the siege, drawn from Caesar book 7, prints the same year and equates Avaricum with modern Bourges, and prints the council in which the Bituriges begged that the “almost the fairest city in all Gaul” should not be burnt. The Thayer translation of Caesar book 7 prints the defence by river and marsh with a single narrow approach, and the fall after the assault: of a population near forty thousand, barely eight hundred reached Vercingetorix.',
  mapNote: 'Avaricum, the Bituriges stronghold the sources equate with modern Bourges, taken by assault after siege works of some twenty-five days in 52 BC; the point marks the city that stands on the site.',
  levels: {
    primary: {
      cause: 'In 52 BC the Gauls rose under Vercingetorix, and Caesar marched against the great Bituriges stronghold called Avaricum.',
      what: 'Caesar built siege works against the town and stormed the wall after a long siege; the place was taken and destroyed.',
      consequence: 'The fall of Avaricum gave Rome its first great victory of the revolt, and the Gauls lost the town called the finest in Gaul.',
    },
    secondary: {
      cause: 'Vercingetorix had planned a war of foraging and attrition, ordering the villages burnt, but the Bituriges begged to keep Avaricum, the strongest town in their country, surrounded by river and marsh with a single narrow approach.',
      what: 'Caesar camped on the narrow way in and built a siege terrace, while the Gauls sallied by night to burn his works; a tunnel fire was beaten back, and the next day the wall was carried by assault.',
      consequence: 'The town was sacked; of a population put at forty thousand, barely eight hundred escaped to Vercingetorix, and the massacre settled the argument about whether to fight in the field or burn the towns.',
    },
    university: {
      cause: 'Avaricum stood in the lands of the Bituriges Cubi, the largest and best-fortified town of their territory, on a hill flanked by river and marsh with one narrow way in. Vercingetorix’s strategy for 52 BC was to deny forage and harry the Roman supply parties with cavalry, and he had urged that the oppida be burnt; the Bituriges won leave to defend their city instead, and garrisoned it with chosen troops.',
      what: 'Caesar’s army built a siege terrace over twenty-five days under constant sortie and countermining, and when a night tunnel was fired the Gauls poured out only to be beaten back to the wall. The next morning the legions moved under cover of their sheds and carried the defences. The massacre that followed is printed by Caesar himself: of some forty thousand people, scarcely eight hundred reached the camp of Vercingetorix, who took the survivors in silently at night.',
      consequence: 'The sack of Avaricum checked the strategy of burning towns that Vercingetorix had pressed, and his standing with his own people rose after the defeat, a paradox the sources single out. Rome gained its first major victory of the revolt and a store of grain and slaves; the Gauls lost the town reputed the finest in Gaul, and the road south to Gergovia and Alesia opened.',
    },
  },
  story: {
    cause: 'The Gauls chose a chief. One strong town stood in their land.',
    what: 'Rome built a mound against the wall. The town fell after a long siege.',
    consequence: 'Few survivors left the town. The chief’s standing grew anyway.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Avaricum', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/sources/content/caesar/caesar-on-the-siege-of-bourges/', publisher: 'Livius.org' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Gallic_War/7c*.html', publisher: 'University of Chicago' },
  ],
};

export const chaeronea86: EraEvent = {
  id: 'chaeronea_86',
  date: '-86',
  precision: 'year',
  title: 'Sulla beats Archelaus at Chaeronea',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic', 'Pontus'],
  figures: ['lucius_cornelius_sulla'],
  note: 'Wikipedia prints the battle at Chaeronea in Boeotia in 86 BC, fought by the Roman forces of Sulla against Archelaus, and gives the Pontic loss as all but ten thousand saved, with the Roman dead put by Sulla at fourteen or fifteen, figures the article calls wholly unconvincing. The historyofwar account dates the fall of Athens to 1 March 86 and prints the same rout, with Archelaus escaping north to Chalcis. The victory and the flight are shared; the casualty arithmetic is not.',
  mapNote: 'Chaeronea in Boeotia, where Sulla routed Archelaus in 86 BC; the point marks the ancient town site, where the citadel and theatre ruins stand beside the plain the battle article prints.',
  levels: {
    primary: {
      cause: 'In 86 BC Sulla met Archelaus, the general of Mithridates, with the Pontic army that held Boeotia after the fall of Athens.',
      what: 'The Romans routed the Pontic army on the plain near Chaeronea, and Archelaus fled with the remnant to Chalcis.',
      consequence: 'The victory broke Mithridates’ invasion of Greece and bought Rome the East for a generation.',
    },
    secondary: {
      cause: 'Archelaus had held Athens and its fleets after the Roman civil wars, and Sulla landed in Greece with five legions to drive him out; the Pontic king’s army in Boeotia now numbered near three times Sulla’s own.',
      what: 'Sulla watched the ground and refused battle until the numbers of the enemy could not tell, then closed on Archelaus’ camp; the scythed chariots were useless on the plain, the wings on both sides broke, and the centre was driven among the rocks with little loss to Rome.',
      consequence: 'Not more than ten thousand of the great army saved themselves; Archelaus reached Chalcis and crossed to Asia, and the invasion of Greece ended as a field force, though the war dragged on for three more years.',
    },
    university: {
      cause: 'The First Mithridatic War began with the proscriptions and the massacre of Italians in Asia; by 87 BC Sulla was in Greece besieging Athens, held by Archelaus. When the city and its Piraeus fell in the spring of 86, Archelaus withdrew north and joined the second Pontic army coming down through Thessaly, and Sulla followed him into Boeotia.',
      what: 'The battle near Chaeronea is fought by the sources as a set piece of Sulla’s generalship: he watched the ground, refused Archelaus’ challenges, moved to a broad plain where the enemy’s numbers could not tell, and carried the field with cavalry and the reserve. The Pontic loss is printed as near all but ten thousand of an army the accounts put between sixty and one hundred and twenty thousand; the Roman dead, Sulla’s own report of fourteen or fifteen, is called wholly unconvincing by the modern article.',
      consequence: 'Chaeronea decided the war in Greece: Archelaus fled to Chalcis and then to Asia, the Pontic fleet surrendered, and Mithridates was driven out of his Asian conquests. The victory made Sulla’s name, and the legions he commanded after it carried him back to Italy in the next civil war, when he marched on Rome and held it as its master.',
    },
  },
  story: {
    cause: 'A great king’s general held Athens. Rome sent Sulla east.',
    what: 'The two armies met near a Boeotian town. The enemy broke and ran.',
    consequence: 'The invasion of Greece ended. Rome kept the East for a while.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Chaeronea_(86_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_chaeronea_86_bc.html', publisher: 'History of War' },
  ],
};

export const ilerda49: EraEvent = {
  id: 'ilerda_49',
  date: '-49-07',
  precision: 'month',
  title: 'Caesar takes the Pompeian armies at Ilerda',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Roman Republic', 'Pompeian Spain'],
  figures: [],
  note: 'Wikipedia dates the fighting June to August 49 BC and prints the surrender after 30 July, when Caesar had completely surrounded the armies of Afranius and Petreius; its map equates Ilerda with modern-day Lleida. The historyofwar account titles the battle May to 2 July and prints the same equating, Ilerda as modern Lerida or Lleida on the Sicoris. Appian’s civil war account, in the Thayer translation, spells the town Ilerta and prints the bridge over the Sicoris, the flood that cut off many men, and the surrender of the Pompeian camps. July is taken as the month the ranges share.',
  mapNote: 'Ilerda on the Sicoris, modern Lleida, where Caesar shut in the armies of Afranius and Petreius in 49 BC and received their surrender; the point marks the city.',
  levels: {
    primary: {
      cause: 'In 49 BC Caesar crossed into Spain to bring the legions held there for Pompey into his civil war.',
      what: 'He shut in the armies of Afranius and Petreius near Ilerda, and they surrendered after a summer of hunger and blockade.',
      consequence: 'The surrender won Caesar the Spanish war without a great battle, and the legions passed to his side.',
    },
    secondary: {
      cause: 'Afranius and Petreius held Spain for Pompey with six legions and camped south of Ilerda on the west bank of the Sicoris, with the stone bridge by the city for forage and water.',
      what: 'Caesar’s bridge was carried away by a flood and many men were cut off; hunger and weather pressed both sides until Afranius and Petreius, surrounded by the end of July, asked for terms.',
      consequence: 'Caesar accepted the surrender in front of both armies and let the men go unharmed; the Pompeian cause in Spain ended without a battle, and the legions came over to him.',
    },
    university: {
      cause: 'The war of 49 BC opened with Caesar’s crossing of the Rubicon and the flight of the consular government; Spain, held for the Pompeians by Afranius and Petreius with six legions, was the first theatre Caesar had to clear before Italy was secure, and the legions of Spain could otherwise fall behind him in any campaign.',
      what: 'The campaign near Ilerda is a war of water and hunger more than of steel: Caesar’s bridge over the Sicoris was carried away by a flood, foraging was cut, and Appian prints the camp supplies failing until the situation was in no wise different from that of a siege. When the Pompeians tried to break out to the interior, Caesar blocked their passage and let one division go unharmed after it surrendered its shields, a clemency that loosened the whole army’s will to fight.',
      consequence: 'By the end of July Afranius and Petreius asked for terms, and Caesar accepted the surrender of both armies in front of their own men. Spain passed to Caesar without a great battle, the legions came over, and the Pompeian government in Greece had to replace its Spanish base with provinces it could not yet hold.',
    },
  },
  story: {
    cause: 'Two generals held Spain for Pompey. Caesar came for their legions.',
    what: 'The river flooded. The bridges broke. Hunger shut the armies in their camp.',
    consequence: 'The generals gave themselves up. Caesar won the war without a fight.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ilerda', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_ilerda.html', publisher: 'History of War' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/2*.html', publisher: 'University of Chicago' },
  ],
};

const avaricum52Place: EraLine = {
  id: 'avaricum_52_place',
  name: 'Avaricum',
  from: '-52',
  to: '-52',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 52 BC Caesar took Avaricum by assault after siege works of some weeks; the point marks modern Bourges, the city the sources equate with the Bituriges stronghold.',
  waypoints: [{ name: 'Avaricum', lat: 47.0811658, lng: 2.399125 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Avaricum', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/sources/content/caesar/caesar-on-the-siege-of-bourges/', publisher: 'Livius.org' },
  ],
};

const chaeronea86Place: EraLine = {
  id: 'chaeronea_86_place',
  name: 'Chaeronea',
  from: '-86',
  to: '-86',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 86 BC Sulla routed Archelaus, the general of Mithridates, on the plain near Chaeronea in Boeotia; the point marks the ancient town site.',
  waypoints: [{ name: 'Chaeronea', lat: 38.4935165, lng: 22.8412238 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Chaeronea_(86_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_chaeronea_86_bc.html', publisher: 'History of War' },
  ],
};

const ilerda49Place: EraLine = {
  id: 'ilerda_49_place',
  name: 'Ilerda',
  from: '-49-07',
  to: '-49-07',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 49 BC Caesar shut in the Pompeian armies near Ilerda, modern Lleida, on the Sicoris, and received their surrender.',
  waypoints: [{ name: 'Lleida', lat: 41.6147605, lng: 0.6267842 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ilerda', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_ilerda.html', publisher: 'History of War' },
  ],
};

export const spartacusRevolt73: EraEvent = {
  id: 'spartacus_revolt_73',
  date: '-73',
  precision: 'year',
  title: 'Spartacus leads the revolt from the gladiator school at Capua',
  kind: 'rising',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: [],
  note: 'Wikipedia says the revolt began in 73 BC with the escape of around 70 slave gladiators from a gladiator school in Capua, and that within two years some 120,000 men, women and children had joined the host. The 1911 Britannica prints that Spartacus, a Thracian by birth who had served in the Roman army and been sold as a slave, broke out of a training school at Capua with a band of fellow-gladiators and took refuge on Mt Vesuvius, naming Crixus and Oenomaus as his lieutenants. Both records place the outbreak at Capua in 73; the Britannica adds the mountain refuge, which the card treats as the next move rather than a separate place.',
  mapNote: 'Capua: the Campanian city where Spartacus and his fellow-gladiators broke out of the training school in 73 BCE, lighting the Third Servile War. The point marks the city itself.',
  levels: {
    primary: {
      cause: 'Spartacus, a Thracian gladiator sold as a slave, was condemned to the arena at Capua, where a school held him and his fellows.',
      what: 'In 73 BC Spartacus and about seventy fellow gladiators broke out of the school at Capua and defeated the small Roman force sent against them.',
      consequence: 'The escape lit a revolt; within two years some 120,000 men, women and children had joined the rebel army in Italy.',
    },
    secondary: {
      cause: 'Spartacus had served in the Roman army, deserted, been taken prisoner and sold as a slave, and was destined for the arena. At Capua a gladiator school held him with his fellows, and the games that supplied the arena kept slaves under armed guard in Campania.',
      what: 'In 73 BC Spartacus and a band of fellow-gladiators broke out of the training school at Capua, easily defeated the small Roman force sent to recapture them, and took refuge on the mountain slopes. Crixus and Oenomaus, two Celts who like Spartacus had been gladiators, became his lieutenants.',
      consequence: 'The breakout opened the Third Servile War, the last and greatest of the slave wars against Rome. Desperate men swarmed to the rebel standard, and within two years the able-bodied adults of the host numbered some 120,000, while the Roman army that seemed powerless to suppress the revolt had to raise larger forces.',
    },
    university: {
      cause: 'The Third Servile War grew out of the machinery of the games. Gladiatorial entertainment in the late Republic depended on slaves trained in schools, and a school at Capua held Spartacus, a Thracian who had served in the Roman army, deserted, been captured and sold for the arena. The conditions of that confinement, and the desperation of the condemned men held there, supplied the fuse for a rising that would shake the Republic in its Italian heartland.',
      what: 'In 73 BC Spartacus and his companions broke out of the Capuan school, destroyed the small detachment sent to recapture them, and withdrew to the strong ground of Mount Vesuvius above the country around Capua. From that foothold the rebels recruited heavily, and the host grew until the able-bodied adults alone numbered some 120,000 within two years of the breakout, when the Roman commanders found that the flight of a school of seventy gladiators had become an armed insurrection.',
      consequence: 'The breakout marked the opening of the Third Servile War, the gravest of the servile risings that troubled the final decades of the Republic. Rome had to commit consular armies to Italy itself, and the war would run two more years before Spartacus fell in Lucania. For the slave host the flight from the arena had become a war, and for a while a state in arms, feared alike by the senators and the slave markets of Italy.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Servile_War', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Spartacus', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'A gladiator named Spartacus was a slave. The arena at Capua waited for him.',
    what: 'He and his friends fought their way out. The soldiers sent against them ran.',
    consequence: 'More slaves joined the fight. The whole land knew the revolt.',
  },
};

export const vesuvius73: EraEvent = {
  id: 'vesuvius_73',
  date: '-73',
  precision: 'year',
  title: 'The Romans fail to starve out Spartacus on Vesuvius',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: [],
  note: 'Wikipedia prints a Praetorian defeat at Mount Vesuvius in 73 BC and says the rebels, after recruiting in the region surrounding Capua, retired to a more defensible position on the mountain. The 1911 Britannica names the Roman commander and the scale, a hastily collected force of 3000 men under C. Claudius Pulcher that endeavoured to starve out the rebels, and says the rebels clambered down the precipices and put the Romans to flight. The two records agree on the mountain, the year and the Roman failure; the Britannica alone names Pulcher and the 3000.',
  mapNote: 'Mount Vesuvius: the mountain where Spartacus took refuge after breaking out from Capua in 73 BCE, and where the Roman blockade under Claudius Pulcher was put to flight. The point marks the mountain itself.',
  levels: {
    primary: {
      cause: 'After the breakout from Capua, Spartacus retired with his rebels to Mount Vesuvius, strong ground where they could hold off pursuit.',
      what: 'A hastily collected Roman force of 3000 men under C. Claudius Pulcher tried to starve the rebels out, but they clambered down the precipices and put the Romans to flight.',
      consequence: 'The failed blockade left the rebels master of their mountain foothold, and swarms of desperate men soon joined them from the surrounding country.',
    },
    secondary: {
      cause: 'The rebels had withdrawn from the Campanian plain to Mount Vesuvius, a defensible position above the country around Capua. There they maintained themselves as captains of brigands while Rome gathered what force it could against them in the first months of the war.',
      what: 'A hastily collected force of 3000 men under C. Claudius Pulcher was sent to starve the rebels out of their strong ground. The enterprise failed: the besieged clambered down the precipices of Mount Vesuvius and, coming out against the besiegers, put the Romans to flight.',
      consequence: 'The blockade added a Roman defeat to the rebel cause, and the survivors carried news back to the capital that the rising could not be choked off in its first fastness. The mountain fastness held, the rebel numbers grew unbroken, and the war spread over the country around.',
    },
    university: {
      cause: 'Rome’s first answer to the rising was blockade rather than open battle. The rebels, withdrawn from the Campanian plain to Mount Vesuvius, had chosen ground that want of supply could hardly reach, and a hastily collected force gathered to contain them undertook to starve the host into surrender without ever closing at the sword. The design assumed a multitude without organisation; the mountain proved otherwise, and the blockade became the first Roman defeat of the war.',
      what: 'The attempt is recorded as a Roman failure. Claudius Pulcher’s 3000 men endeavoured to starve the rebels out of their mountain, but the enterprise miscarried: the besieged clambered down the precipices of Vesuvius and, coming out against the besiegers, put the Romans to flight. The mountain that was to have starved the revolt had fed its reputation instead, and the foothold on the slope survived the attempt unbroken.',
      consequence: 'The failure taught both sides the measure of the rising. The force gathered to choke the revolt in its cradle was itself defeated, and the rebels emerged from the mountain with their numbers unbroken and their reputation made. Swarms of hardy and desperate men now joined the standard, the war spread over Campania and beyond, and the Republic learned that the slave host could fight as well as flee.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Servile_War', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Spartacus', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'The rebels climbed a high mountain. Rome sent soldiers to watch them.',
    what: 'The Romans tried to wait them out. The rebels came down and attacked.',
    consequence: 'The Romans ran away. The rebels held the mountain.',
  },
};

const spartacusRevolt73Place: EraLine = {
  id: 'spartacus_revolt_73_place',
  name: 'Capua',
  from: '-73',
  to: '-73',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rebels',
  summary: 'In 73 BC Spartacus and about seventy fellow-gladiators broke out of the training school at Capua, lighting the Third Servile War.',
  waypoints: [{ name: 'Capua', lat: 41.1079984, lng: 14.2097176 }],
  sources: spartacusRevolt73.sources,
};

const vesuvius73Place: EraLine = {
  id: 'vesuvius_73_place',
  name: 'Mount Vesuvius',
  from: '-73',
  to: '-73',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rebels',
  summary: 'In 73 BC a Roman force of 3000 men under Claudius Pulcher failed to starve out Spartacus’s rebels on Mount Vesuvius and was put to flight.',
  waypoints: [{ name: 'Mount Vesuvius', lat: 40.8213963, lng: 14.4261967 }],
  sources: vesuvius73.sources,
};

export const crixusGarganus72: EraEvent = {
  id: 'crixus_garganus_72',
  date: '-72',
  precision: 'year',
  title: 'Crixus is defeated and killed near Mount Garganus',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: [],
  note: 'Wikipedia says the consular armies were at first successful: Gellius engaged a group of about 30,000 slaves under the command of Crixus near Mount Garganus and killed two thirds of the rebels, including Crixus. The 1911 Britannica prints that the senate dispatched both consuls against the rebels in 72, that the slaves under Crixus were defeated at Mt Garganus in Apulia by the praetor Q. Arrius, and that Spartacus then overthrew both consuls and pressed toward the Alps. The two records agree on the place, the year, and the destruction of Crixus’s host; they differ over the Roman commander, Gellius in one account and Arrius in the other.',
  mapNote: 'Mount Garganus: the Apulian promontory where Crixus’s host was destroyed in 72 BC and two thirds of the rebels perished with their leader. The point marks the promontory itself.',
  levels: {
    primary: {
      cause: 'Crixus commanded a slave host of some thirty thousand in Italy, while the senate sent both consular armies against the rebels.',
      what: 'Near Mount Garganus a Roman army engaged Crixus’s followers and killed two thirds of the host, including Crixus himself.',
      consequence: 'The defeat destroyed two thirds of the host and removed its second leader in the war.',
    },
    secondary: {
      cause: 'In 72 BC the senate dispatched both consuls against the rebels in Italy, and Crixus, commanding a great column of slaves, was met by a Roman army upon the Apulian promontory.',
      what: 'The fight fell near Mount Garganus, where the Romans came upon Crixus’s followers and cut two thirds of them to pieces. Crixus perished in the battle, and the column that had borne his command was broken.',
      consequence: 'With Crixus dead the rebel cause lost a leader of the first rank, and the Roman commanders, now successful, carried the war on into the campaigns of the following year, when Spartacus himself faced the consuls.',
    },
    university: {
      cause: 'The Third Servile War had by 72 BC reached a point where the senate thought only the consuls themselves equal to it, and the rebel host had divided into great bodies under its leaders. Crixus, one of the two Celtic gladiators who had broken out from the school at Capua with Spartacus, commanded a column of some thirty thousand slaves, and the Roman high command now sought a decisive engagement with the separate armies.',
      what: 'The engagement fell near Mount Garganus, the long promontory that runs into the Adriatic from the Apulian plain. There the Romans came upon Crixus’s column and destroyed two thirds of it, Crixus falling with the greater part of his men. The column that had borne his command ceased to exist as a fighting force, and its destruction removed from the slave army one of the two great bodies into which the rebel host had been divided.',
      consequence: 'The destruction of Crixus’s column was a severe loss to the rebel cause, and the Roman armies, now emboldened, carried the war into the campaigns that followed. Spartacus himself met the consular armies and overthrew them one after the other and pressed toward the Alps, though the war would not end until Crassus took it in hand.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Servile_War', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Spartacus', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'Crixus led a great host of slaves in southern Italy.',
    what: 'Roman soldiers attacked his camp near Mount Garganus.',
    consequence: 'Crixus died there. Two thirds of his men fell.',
  },
};

const crixusGarganus72Place: EraLine = {
  id: 'crixus_garganus_72_place',
  name: 'Mount Garganus',
  from: '-72',
  to: '-72',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rebels',
  summary: 'In 72 BC a Roman army engaged Crixus’s slave host near Mount Garganus in Apulia and killed two thirds of it, Crixus himself among the dead.',
  waypoints: [{ name: 'Mount Garganus', lat: 41.7234694, lng: 15.8237734 }],
  sources: crixusGarganus72.sources,
};

export const mutina72: EraEvent = {
  id: 'mutina_72',
  date: '-72',
  precision: 'year',
  title: 'Spartacus defeats Cassius near Mutina',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: [],
  note: 'Wikipedia prints, from Plutarch’s account, that Spartacus’s army continued northwards to the region around Mutina (modern Modena), where a Roman army of some ten thousand soldiers led by the governor of Cisalpine Gaul, Gaius Cassius Longinus, attempted to bar his progress and was defeated. The 1911 Britannica prints that Gaius Cassius, governor of Cisalpine Gaul, and the praetor Gnaeus Manlius, who attempted to stop Spartacus, were defeated at Mutina, and that Spartacus then pressed towards the Alps. The 1911 Britannica’s Modena article equates the two names, printing that Modena is the ancient Mutina in the territory of the Boii. The two accounts agree on the place, the year, and the Roman defeat; they differ over the order of the northern campaigns, and the Britannica alone names Manlius.',
  mapNote: 'Mutina: the Cisalpine city where Cassius’s army of ten thousand was defeated by Spartacus’s host in 72 BC. The point marks the modern city of Modena, which both records equate with ancient Mutina.',
  levels: {
    primary: {
      cause: 'Spartacus led the rebel host northwards towards Cisalpine Gaul after the defeat of Crixus in Apulia.',
      what: 'Near Mutina a Roman army of some ten thousand men, led by the governor of Cisalpine Gaul, Gaius Cassius Longinus, attempted to bar Spartacus’s progress and was defeated.',
      consequence: 'The road to Cisalpine Gaul lay open, and the rebel host passed beyond the reach of the armies the senate had sent against it.',
    },
    secondary: {
      cause: 'After Crixus fell in Apulia, Spartacus pressed northwards with the main body of the slave army, and the senate, which had hoped to trap the rebels between the consular armies, relieved both consuls of their command.',
      what: 'Spartacus’s army continued northwards to the region around Mutina, where a Roman army of some ten thousand soldiers, led by the governor of Cisalpine Gaul, Gaius Cassius Longinus, attempted to bar the rebel progress. The attempt failed: Cassius’s army was defeated, and the slave host won the road it sought.',
      consequence: 'The praetor Gnaeus Manlius, who attempted to stop the rebels, was defeated with Cassius at Mutina, and Spartacus pressed towards the Alps; the senate then entrusted the conduct of the war to Crassus.',
    },
    university: {
      cause: 'The northward campaign was the last great movement of the rebel army before its destruction. Crixus had fallen in Apulia; the army of Lentulus had been defeated in turn, and the senate had recalled both consuls to Rome. In Cisalpine Gaul the governor, Gaius Cassius Longinus, held a force of some ten thousand men, and the road through the Po valley lay before the rebels.',
      what: 'Spartacus’s army reached the region around Mutina, in the Cisalpine plain, where Cassius drew up his ten thousand to bar the passage of the rebels. The encounter ended as the others had ended: the Roman army was defeated, and the slave host passed on, master of the road it had sought. The Roman armies sent against Spartacus had now been defeated one after another.',
      consequence: 'The defeat of Cassius and Manlius at Mutina is the last that the older authorities record of the northern attempt. After it the rebel army turned back towards Rome, and then, instead of attacking the capital, passed on again to Lucania, where the war was entrusted to Crassus and ended with the destruction of the host.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Servile_War', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Spartacus', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Modena', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'Spartacus marched north with his rebel army into the Cisalpine country.',
    what: 'The Romans tried to stop him at Mutina.',
    consequence: 'The Roman army was defeated. Spartacus kept going.',
  },
};

const mutina72Place: EraLine = {
  id: 'mutina_72_place',
  name: 'Mutina',
  from: '-72',
  to: '-72',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rebels',
  summary: 'In 72 BC Spartacus’s host defeated the army of Cassius near Mutina, the Cisalpine city that the records equate with modern Modena.',
  waypoints: [{ name: 'Mutina', lat: 44.6458885, lng: 10.9255707 }],
  sources: mutina72.sources,
};

export const nola72: EraEvent = {
  id: 'nola_72',
  date: '-72',
  precision: 'year',
  title: 'The slave hosts raid Nola in Campania',
  kind: 'rising',
  fronts: ['italy'],
  countries: ['Roman Republic'],
  figures: [],
  note: 'Wikipedia dates the widening of the raiding territory to the winter of 73–72 BC, when the rebels trained, armed, and equipped their new recruits and extended their raids to the towns of Nola, Nuceria, Thurii, and Metapontum. The 1911 Britannica prints that Nola and Nuceria in Campania, and Thurii and Metapontum in Lucania, were plundered, and that the senate at last dispatched both consuls against the rebels in 72. The two records agree on Nola and on the season of the raid; the Britannica alone prints the plunder of the Lucanian towns, and the year 72 is kept here as the later year of the winter range.',
  mapNote: 'Nola: the Campanian town plundered by the slave hosts in the winter of 73–72 BC, when their raiding territory widened across Italy. The point marks the town itself.',
  levels: {
    primary: {
      cause: 'In the winter of 73–72 BC the rebel host, swollen by new recruits, extended its raiding across Italy.',
      what: 'The raiding territory now included the towns of Nola and Nuceria in Campania, and the slave hosts plundered Nola.',
      consequence: 'The raid brought the war to the doors of Campania, and Rome answered by sending both consuls against the rebels.',
    },
    secondary: {
      cause: 'During the winter of 73–72 BC the rebels trained, armed, and equipped their new recruits, and their raiding territory widened to include the towns of Nola, Nuceria, Thurii, and Metapontum, far and wide across the peninsula.',
      what: 'The slave hosts struck into Campania and plundered Nola, and carried their arms as far as Nuceria. The raid was part of a widening circle of plunder that reached from the Campanian towns to the Greek cities of Lucania.',
      consequence: 'The plunder of Nola and Nuceria marked the widening of the war: the senate answered it by dispatching both consuls against the rebels in 72 BC, and the war entered its closing year.',
    },
    university: {
      cause: 'The winter of 73–72 BC was the season in which the rebel army reforged itself: new recruits were trained, armed, and equipped, and the raiding territory was pushed outward from the mountain fastnesses of Campania. The hosts that issued from the winter camps carried war into the organised towns of the peninsula, and Nola, in the Campanian plain, was among the first of the towns to feel the change.',
      what: 'The slave hosts struck into Campania and plundered Nola, and the same winter carried their arms to Nuceria, while in the south the Greek towns of Thurii and Metapontum in Lucania shared the same fate. The towns named by the ancient authorities lie far apart, from the Campanian plain to the Gulf of Taranto, and the distance between them indicates that the rebel army moved in separated bodies under different leaders.',
      consequence: 'The raid on Nola answered nothing that Rome had yet attempted against the rebels. The praetorian forces sent against them had been beaten or eluded, and the senate dispatched both consuls against the rebel hosts in 72 BC; yet the closing act belonged to Crassus, to whom the senate entrusted the conduct of the war, and it ended with the destruction of the rebel host in the field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Third_Servile_War', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Spartacus', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: 'The slave army grew strong through the winter.',
    what: 'Raiders struck the town of Nola in Campania.',
    consequence: 'Nola was plundered. Rome answered with both consuls.',
  },
};

const nola72Place: EraLine = {
  id: 'nola_72_place',
  name: 'Nola',
  from: '-72',
  to: '-72',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rebels',
  summary: 'In the winter of 73–72 BC the slave hosts plundered Nola, the Campanian town at the edge of the widening rebel raiding country.',
  waypoints: [{ name: 'Nola', lat: 40.9210826, lng: 14.5327402 }],
  sources: nola72.sources,
};

export const ROMES_RISE_EVENTS: EraEvent[] = [capua211, tarentum212, perusia41, munda45, dyrrhachium48, zela47, athens86, aquaeSextiae102, vercellae101, colline82, forumGallorum43, mutina43, saguntum219, ilipa206, ticinus218, numantia133, gergovia52, syracuse212, trasimene217, trebia218, metaurus207, cynoscephalae197, zama202, philippi42, alesia52, thermopylae191, carthagoNova209, magnesia190, thapsus46, arausio105, carthago146, caesar44, catiline63, baecula208, carthagePeace201, avaricum52, chaeronea86, ilerda49, spartacusRevolt73, vesuvius73, crixusGarganus72, mutina72, nola72];


export const ROMES_RISE_FIGURES: EraFigure[] = [pharnaces, aristion, gaiusMarius, luciusCorneliusSulla, aulusHirtius, decimusBrutus, gaiusVibiusPansa, scipioAfricanus, quintusServiliusCaepio, gnaeusMalliusMaximus];

export const ROMES_RISE_LINES: EraLine[] = [capua211Place, tarentum212Place, perusia41Place, dyrrhachium48March, zela47Place, athens86Place, aquaeSextiae102Place, vercellae101Place, colline82March, mutina43Place, saguntum219Place, ilipa206Place, numantia133Place, gergovia52March, syracuse212Place, trasimene217March, trebia218Place, metaurus207Place, zama202March, philippi42Place, alesia52March, demetriasThermopylae191, carthagoNovaBaecula208, magnesia190Place, arausio105Place, carthago146Place, caesar44Place, catiline63Place, carthagePeace201Place, thapsus46Place, avaricum52Place, chaeronea86Place, ilerda49Place, spartacusRevolt73Place, vesuvius73Place, crixusGarganus72Place, mutina72Place, nola72Place];


export const ROMES_RISE_LINKS: EraLink[] = [
  { lineId: 'dyrrhachium_48_march', eventId: 'dyrrhachium_48', at: 0 },
  { lineId: 'dyrrhachium_48_march', eventId: 'dyrrhachium_48', at: 1 },
  { lineId: 'zela_47_place', eventId: 'zela_47', at: 0 },
  { lineId: 'athens_86_place', eventId: 'athens_86', at: 0 },
  { lineId: 'aquae_sextiae_102_place', eventId: 'aquae_sextiae_102', at: 0 },
  { lineId: 'vercellae_101_place', eventId: 'vercellae_101', at: 0 },
  { lineId: 'colline_82_march', eventId: 'colline_82', at: 0 },
  { lineId: 'colline_82_march', eventId: 'colline_82', at: 1 },
  { lineId: 'mutina_43_place', eventId: 'mutina_43', at: 0 },
  { lineId: 'ilipa_206_place', eventId: 'ilipa_206', at: 0 },
  { lineId: 'arausio_105_place', eventId: 'arausio_105', at: 0 },
  { lineId: 'saguntum_219_place', eventId: 'saguntum_219', at: 0 },
  { lineId: 'numantia_133_place', eventId: 'numantia_133', at: 0 },
  { lineId: 'magnesia_190_place', eventId: 'magnesia_190', at: 0 },
  { lineId: 'gergovia_52_march', eventId: 'gergovia_52', at: 0 },
  { lineId: 'gergovia_52_march', eventId: 'gergovia_52', at: 1 },
  { lineId: 'syracuse_212_place', eventId: 'syracuse_212', at: 0 },
  { lineId: 'trasimene_217_march', eventId: 'trasimene_217', at: 0 },
  { lineId: 'trasimene_217_march', eventId: 'trasimene_217', at: 1 },
  { lineId: 'trebia_218_place', eventId: 'trebia_218', at: 0 },
  { lineId: 'zama_202_march', eventId: 'zama_202', at: 0 },
  { lineId: 'zama_202_march', eventId: 'zama_202', at: 1 },
  { lineId: 'philippi_42_place', eventId: 'philippi_42', at: 0 },
  { lineId: 'metaurus_207_place', eventId: 'metaurus_207', at: 0 },
  { lineId: 'alesia_52_march', eventId: 'alesia_52', at: 0 },
  { lineId: 'alesia_52_march', eventId: 'alesia_52', at: 1 },
  { lineId: 'demetrias_thermopylae191', eventId: 'thermopylae_191', at: 0 },
  { lineId: 'carthago_nova_baecula208', eventId: 'carthago_nova_209', at: 0 },
  { lineId: 'carthago_nova_baecula208', eventId: 'carthago_nova_209', at: 1 },
  { lineId: 'capua_211_place', eventId: 'capua_211', at: 0 },
  { lineId: 'tarentum_212_place', eventId: 'tarentum_212', at: 0 },
  { lineId: 'perusia_41_place', eventId: 'perusia_41', at: 0 },
  { lineId: 'carthago_146_place', eventId: 'carthago_146', at: 0 },
  { lineId: 'caesar_44_place', eventId: 'caesar_44', at: 0 },
  { lineId: 'catiline_63_place', eventId: 'catiline_63', at: 0 },
  { lineId: 'carthage_peace_201_place', eventId: 'carthage_peace_201', at: 0 },
  { lineId: 'carthago_nova_baecula208', eventId: 'baecula_208', at: 1 },
  { lineId: 'thapsus_46_place', eventId: 'thapsus_46', at: 0 },
  { lineId: 'avaricum_52_place', eventId: 'avaricum_52', at: 0 },
  { lineId: 'chaeronea_86_place', eventId: 'chaeronea_86', at: 0 },
  { lineId: 'ilerda_49_place', eventId: 'ilerda_49', at: 0 },
  { lineId: 'spartacus_revolt_73_place', eventId: 'spartacus_revolt_73', at: 0 },
  { lineId: 'vesuvius_73_place', eventId: 'vesuvius_73', at: 0 },
  { lineId: 'crixus_garganus_72_place', eventId: 'crixus_garganus_72', at: 0 },
  { lineId: 'mutina_72_place', eventId: 'mutina_72', at: 0 },
  { lineId: 'nola_72_place', eventId: 'nola_72', at: 0 },
];