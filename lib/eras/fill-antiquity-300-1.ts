import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const ipsus301: EraEvent = {
  id: 'ipsus_301',
  date: '-301',
  precision: 'year',
  title: 'Battle of Ipsus',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Macedon', 'Thrace'],
  figures: ['antigonus_i', 'demetrius_i', 'cassander', 'lysimachus', 'seleucus_i'],
  note: "Livius calls Ipsus in 301 BCE the main battle of the Fourth Diadoch War and says Antigonus and Demetrius were defeated by Lysimachus, Cassander, and Seleucus. Plutarch’s hail of spears and Diodorus’s royal burial are both recorded there, with the view that Persian treasure was running out. The campaign page sites the field about fifty miles north-east of Synnada and gives Plutarch’s strengths, including 500 Indian elephants against 75, and a defeated remnant of 5,000 infantry and 4,000 cavalry.",
  mapNote: 'Ipsus was a town in Phrygia, where Antigonus and Demetrius were defeated in 301 BCE and Antigonus was killed.',
  levels: {
    primary: {
      cause: "In 301 BC Antigonus and his son Demetrius faced a coalition of rivals on the plain of Phrygia, each side fighting for what remained of Alexander’s empire.",
      what: "Lysimachus and Seleucus won at Ipsus, and Antigonus was killed in the fighting.",
      consequence: "Demetrius escaped with a remnant, and the hope of one man ruling all those lands died with the father.",
    },
    secondary: {
      cause: "The Fourth Diadoch War had opened in 307. The Thracian ruler invaded Asia Minor, taking Sardes and Ephesus, while the heir’s troops left Thessaly, crossed the Aegean, and marched inland. A raid on Syria the year before made the old ruler fear being cut off from Antigonia. The partners, whose bases in Thrace and Babylonia were exposed by a long absence, wanted a decision.",
      what: "They met about fifty miles north-east of Synnada, near a village on that plateau. The surviving set-piece does not describe the approach march, so the geometry of deployment is largely inference. Pyrrhus was with the Antigonid wing. On the far side stood Antiochus, Prepelaus, and Pleistarchus, the last representing Cassander, whose own presence in the line is not clearly stated.",
      consequence: "A hail of spears, the weapon of light-armed troops, cut the one-eyed dynast down. Diodorus adds that he received a royal burial. The heir drew off with a small force. Numismatic hints suggest imperial treasure seized years earlier was running out, and the magnate who held those hoards was spending the last of them. About twenty years of mutual warfare paused because the money, not only the manpower, was exhausted.",
    },
    university: {
      cause: "Plutarch’s figures give the Antigonid side 70,000 infantry, 10,000 cavalry, and 75 elephants, against 64,000 infantry, 15,000 cavalry, 500 Indian elephants, and 120 scythed chariots. Losses on the defeated side are stated as everyone except 5,000 foot and 4,000 horse. The allied loss is simply unknown. Elephants in that proportion, if the Indian herd is even roughly right, decided the occasion by terrifying horsemen, which is why the younger man’s mounted thrust could not restore a collapsing centre. Whether the king of Macedon stood in the line, or only a younger kinsman, changes who may be called a victor on the spot.",
      what: "The eastern victor was Seleucus I Nicator, already master of Babylonia and the Iranian lands after the Babylonian War of 311 to 309, when Antigonus had failed to keep the upper satrapies. Ipsus did not create that failure. It did end roughly two decades of continuous coalition struggle among the marshals. Jona Lendering reads the coin record as evidence that bullion taken in the old Persian capitals was nearly spent, so the man who still held the reserve could not finance another round. In that sense the clash was the last of its kind because the treasury, not a new strategic idea, had run dry.",
      consequence: "The survivor left the ground knowing the cause was lost. Inheritance, not a clever retreat, is the result that mattered: Syria and eastern Anatolia fell to the king from the east, and lands west of the Halys went to the Thracian partner. That division organised the next generation of Hellenistic states. A hazy approach march means historians can name the dead sovereign and the heirs, yet cannot honestly reconstruct each wing’s orders. The battle closed a twenty-year contest. It did not invent the split of the empire, which the Babylonian struggle had already made permanent.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ipsus",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/ipsus/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "An ageing one-eyed lord and his boy stood ready. Several rivals waited on a Phrygian plain.",
    what: "The rivals won. The one-eyed lord was slain in the clash. His boy was driven away.",
    consequence: "The ageing lord was gone. His boy lost, and the rivals shared the prize.",
  },
};

export const cannae216: EraEvent = {
  id: 'cannae_216',
  date: '-216-08-02',
  precision: 'day',
  title: 'Battle of Cannae',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['hannibal'],
  note: "Livius’s life of Hannibal says the Senate sought one decisive battle in 216, that the consuls raised no less than 80,000 against about 50,000, and that after pinning Hannibal near Cannae in July they fought on the second of August. The battle article calls Cannae the largest battle of the war, names Gaius Terentius Varro and Lucius Aemilius Paullus, and gives 86,400 Romans, with 10,000 allies garrisoning the camps. It records Maharbal urging a march on Rome, defections including Capua, and a later Zama remark that leaves the question of who commanded Rome that day unsettled.",
  mapNote: 'Cannae is the ancient village in Italy, on the Apulian coast, where Hannibal destroyed a Roman army on 2 August 216 BCE.',
  levels: {
    primary: {
      cause: "In 216 BCE the Senate chose one great battle to stop Hannibal’s war inside Italy.",
      what: "The armies met at Cannae on the east coast, and the Roman host was destroyed.",
      consequence: "Hannibal held the field, but Rome did not surrender, and the fighting continued.",
    },
    secondary: {
      cause: "Fabius had delayed because his levies were green, and that patience had worked. A separate expedition against Africa had also stopped Carthage from shipping new men to Italy, while the allies, contrary to hope in the Punic camp, stayed loyal.",
      what: "The consuls then raised a mass of about eighty thousand and pinned a smaller host, about fifty thousand, near Cannae in July. Battle was joined on the second of August, and the great Roman array was enveloped and cut to pieces.",
      consequence: "Destruction of that consular mass did not pull the invader north to the capital at once. He remained the master of a field victory, and the Republic, stubborn as ever, refused to treat the disaster as the end of the war.",
    },
    university: {
      cause: "The decision of 216 reversed the logic of delay. With reinforcements blocked by the African diversion and with the Italian confederacy still holding, the Senate judged that a single pitched action could erase the threat. Two consuls, not a dictator, carried that bet, which meant divided auspices and a huge paper strength. Naming them is less simple than the office: Gaius Terentius Varro and Lucius Aemilius Paullus are the pair in the battle tradition, yet a remark later set in Hannibal’s mouth at Zama has been used to argue that Paullus was the man he remembered fighting.",
      what: "Envelopment, not a frontal shove, is what finished the day. The infantry mass was drawn in and surrounded, while the cavalry arm that had already proved itself on earlier Italian fields closed the ring. A Roman total near 86,400, with ten thousand allies left to hold the camps, sits beside the rounder eighty thousand against fifty thousand. The gap between those rolls is wide enough to forbid treating either as a muster return. A consular mass large enough to be a political gesture was destroyed by a smaller veteran host.",
      consequence: "Maharbal, who led the Numidian horse, urged an immediate march on the city. That march was not made. What did follow was a foothold in the south and the defection of allies, Capua among them. The strategic argument after the killing is therefore not whether the tactics had worked. It is whether a field victory without a siege of Rome, and without a collapse of the allied web, could end a war that the Senate had chosen to fight to the finish.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cannae",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/person/hannibal-3-barca/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A clever general marched his men to meet the enemy in summer.",
    what: "His lines curled around the foe and wiped them out.",
    consequence: "The general’s plan succeeded. Almost none of the other soldiers escaped.",
  },
};

export const pydna168: EraEvent = {
  id: 'pydna_168',
  date: '-168-06-22',
  precision: 'day',
  title: 'Battle of Pydna',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic', 'Macedon'],
  figures: ['perseus'],
  note: "Livy, as given on Livius.org from Polybius, dates Pydna to 22 June 168 BCE and calls it Rome’s decisive victory in the Third Macedonian War. A loose mule started the fighting about three in the afternoon. He counts 20,000 killed, 6,000 taken at the town, 5,000 taken in flight, and not more than 100 Roman dead, mostly Paelignians. The battle article names Lucius Aemilius Paullus, marks Perseus a prisoner, calls Roman losses moderate, and gives 20,000 killed and 11,000 captured. It also reads the day as legion against phalanx.",
  mapNote: 'Pydna is the Macedonian place in Greece where Rome defeated King Perseus on 22 June 168 BCE.',
  levels: {
    primary: {
      cause: "On 22 June 168 BCE Rome fought King Perseus of Macedon near the town of Pydna.",
      what: "The Roman army won, and about twenty thousand of Perseus’s men were killed.",
      consequence: "The victory decided the Third Macedonian War and brought the kingdom down.",
    },
    secondary: {
      cause: "A small river between the camps supplied both hosts. While the banks stayed quiet, a mule broke loose about three in the afternoon, and three soldiers splashed after it through water only up to their knees.",
      what: "That chase grew into a battle. Perseus ordered his line forward. The legion pushed into a gap between the light-armed caetrati and the pike divisions, and the phalanx was interrupted.",
      consequence: "Nightfall saved many who ran. Had the fight started earlier, pursuit over unknown country might have erased the whole Macedonian force before dark, and the royal army would have ceased to exist as a body.",
    },
    university: {
      cause: "Livy, drawing on Polybius of Megalopolis, a contemporary, places the decision of the Third Macedonian War on this June afternoon. The Roman commander in the battle tradition is Lucius Aemilius Paullus, a man past sixty who still took on duties younger officers usually bore. Perseus had brought a pike army down from a strength that had stood near 43,000 at the opening of the war to something closer to 30,000, horse included. Rome’s own roll is given between 28,600 and 37,000, with elephants. Those brackets are wider than the date, which is fixed to 22 June 168.",
      what: "The famous moral, that legionary flexibility beat a rigid phalanx, matches the mechanics Livy describes. Light troops and the pike blocks left an interval. The legion filled it and faced the shield-men. Once files were split, the sarissa could not keep its dressing, and small groups of swordsmen worked in the seams. Paullus’s son, Scipio Aemilianus, was feared lost and was found chasing fugitives. Cato’s son, Marcus Porcius Cato Licinianus, lost his sword in a private combat and recovered it. Anecdotes of that kind do not decide the tactics. They show how thoroughly the pursuit scattered the royal army.",
      consequence: "About 20,000 were killed. Livy adds 6,000 captured after they fled into the town and 5,000 taken on the road, and he limits the victors’ dead to not more than 100, most of them Paelignians, with many more wounded. Another tally speaks only of moderate loss on the winning side and of 11,000 prisoners beside the 20,000 dead. Perseus left the field a beaten king, and in the battle tradition he was a prisoner. The Antigonid kingdom did not survive the afternoon as a great power.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Pydna",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/pydna-168-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "One summer day a far city clashed with a proud ruler. They met beside his home.",
    what: "The visitors smashed the ruler’s fighters. Huge numbers of his people died.",
    consequence: "The far city held the ground. The ruler’s fighters were shattered.",
  },
};

export const carrhae53: EraEvent = {
  id: 'carrhae_53',
  date: '-53',
  precision: 'year',
  title: 'Battle of Carrhae',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Roman Republic', 'Parthian Empire'],
  figures: ['marcus_crassus', 'surena'],
  note: "June 53 BCE is the month in the dated heading; Lendering gives the year on the plain east of Harran and never calls the ground a desert. Plutarch’s 20,000 dead and 10,000 prisoners, and the Iranian figures of 42,000 against 10,000, conflict with his view that Parthia won by superior numbers, supply, and arrows. Livy’s epitome is the source of the hill and the false truce.",
  mapNote: 'Harran is the town both accounts identify with ancient Carrhae, where Surena defeated and killed Crassus in 53 BCE.',
  levels: {
    primary: {
      cause: "Marcus Licinius Crassus led seven Roman legions across the Euphrates in 53 BCE to make war on Parthia.",
      what: "At Carrhae, present-day Harran, Surena’s mounted archers and heavy horsemen shattered that infantry, and Crassus was killed.",
      consequence: "Parthia kept Mesopotamia. Rome’s push east stopped, and Pompey and Caesar were left without their third partner.",
    },
    secondary: {
      cause: "In June 53 BCE Crassus, still joined with Pompey and Caesar in the unofficial triumvirate, attacked King Orodes II. He bargained first with Artavasdes II of Armenia for a covered flank, then chose the low Mesopotamian road instead of a highland march. Surena posted the Parthian army on the plain east of Harran, in the Balikh valley, a steppe with rivers and crops rather than empty sand.",
      what: "Horse archers stood off and poured shafts into the closed ranks, while mailed cavalry rode down any cohort that lunged forward. Publius Crassus died in a counterstroke. His father collected the remnant on a hill. Surena called him out as if to discuss a truce, and the Roman commander was killed at that meeting.",
      consequence: "Mesopotamia went back to Parthia, and the Euphrates hardened as the boundary. Antony’s later expedition east had mixed results. Only under Tiberius did Rome recover the lost eagle standards and celebrate them. Crassus’s death also left Pompey and Caesar with nobody between them, so a civil war grew hard to avoid.",
    },
    university: {
      cause: "A Parthian command offered Crassus the fame Pompey and Caesar already held. The usual excuse, that he was drawn into a waterless waste where legionaries could not deploy, does not match the ground Jona Lendering describes. East of Harran the land is steppe along the Balikh: rivers run, agriculture is possible, and even seven legions could subsist. Orodes II could leave the field to Surena. What that general possessed was a mounted arm and a logistic train of dromedaries carrying hundreds of thousands of replacement arrows. A. Shapur Shahbazi treated the political prize as the halt of Roman expansion, the return of Mesopotamia, and an Euphrates frontier between rivals who would face each other for centuries.",
      what: "Casualty arithmetic is not stable. Plutarch, cited for the Roman toll, gives about 20,000 killed and 10,000 captured, with several thousand more slipping away, and almost no Parthian loss recorded. Beside those dead stands an Iranian tally of 42,000 invaders, counted as 34,000 heavy infantry, 4,000 cavalry and 4,000 light foot, against 10,000 Parthians, of whom 1,000 were cataphracts and 9,000 horse archers. Lendering will not accept the smaller Parthian figure. He argues the victors were superior in numbers and in quality, and that tales of treachery and of a desert were invented afterwards to hide a straightforward military defeat. Livy’s epitome keeps the sequence after the rout: the son had already fallen, the father held a hill, and the enemy leader summoned him to speak of a truce.",
      consequence: "The triumvirate could not survive a missing third man. Pompey and Caesar, no longer balanced, were pointed toward civil war even though that war was not yet declared on the Carrhae plain. Diplomatically, Rome spent the next generation trying to answer the insult. Mark Antony’s invasion was only a partial revenge. The return of the eagles under Tiberius was staged as restoration of honour, which shows how deeply the lost standards had bitten. Cassius, who got away from the field, carried the memory into the late Republic, but the strategic fact was simpler: Parthia had compelled Rome to treat it as an equal, not as another eastern kingdom waiting to be annexed.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Carrhae",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/carrhae-53-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A wealthy chief marched his fighters towards a desert realm. He faced its sharp horseman.",
    what: "Horse archers smashed the visitors. The wealthy chief died.",
    consequence: "The desert realm had the victory. Its enemy chief never lived on.",
  },
};

export const pharsalus48: EraEvent = {
  id: 'pharsalus_48',
  date: '-48-08-09',
  precision: 'day',
  title: 'Battle of Pharsalus',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic'],
  figures: ['julius_caesar', 'pompey'],
  note: "Both the battle heading and Lendering date the decision to 9 August 48 BCE at Pharsalus and give the victory to Caesar over Pompey. Lendering prefers a field northeast of the town after comparing the two orientations. The sunset total of almost 6,000, Caesar’s claim of 60,000 enemy dead, and the band of 30,000 to 39,000 Pompeian losses cannot be reconciled.",
  mapNote: 'Pharsalus is the place in Greece where Julius Caesar defeated Pompey on 9 August 48 BCE.',
  levels: {
    primary: {
      cause: "In the Roman civil war, Julius Caesar met Pompey the Great at Pharsalus in Greece on 9 August 48 BCE.",
      what: "Caesar’s soldiers defeated the larger army Pompey commanded for the Senate on that Greek plain.",
      consequence: "The win put Caesar at the top of the Republic’s politics, even though enemies remained elsewhere.",
    },
    secondary: {
      cause: "Early in 49 BCE Caesar, conqueror of Gaul, crossed the Rubicon because the Senate would not let him stand for consul in the ordinary way. Pompey chose the Senate and soon left Italy for the east. Caesar first beat Pompeian troops in Spain, then in January 48 shipped seven legions across the Adriatic and landed in what is now Albania. A defeat at sea kept his other four legions from joining him at once.",
      what: "On 9 August the armies met at Pharsalus. Caesar, with Mark Antony, Domitius Calvinus and Publius Sulla among his officers, outfought Pompey, Titus Labienus and Metellus Scipio. Lucius Domitius Ahenobarbus ran from the camp toward the mountains and was killed by cavalry once fatigue overtook him. Nine eagles and 180 standards were brought in to the winner. At sunset Caesar looked at dead senators and said they had insisted on this.",
      consequence: "Pompey had looked the stronger man because clients in every province still answered him. Pharsalus cracked that network and gave Caesar a surge of legitimacy. Lendering calls the day the end of the Republic and the start of autocracy. The fighting of the civil war itself was not finished on the plain, but Rome’s balance of power was.",
    },
    university: {
      cause: "The legal rupture was a proconsul refused a candidacy and willing to march a provincial army over the Rubicon, the stream that marked where his command stopped. Pompey, lately his political partner, elected to defend the senatorial order and moved its main strength toward the Balkans, where eastern legions and client rulers could feed a long campaign. Winter shipping then became the constraint. Only part of Caesar’s veteran infantry was across the Adriatic while the rest waited on the Italian shore, and a lost naval action showed how easily that ferry could be cut. Concentration, not speeches in the Senate, decided who would stand at Pharsalus with a full line.",
      what: "Returns of strength refuse to settle. Caesar’s own book is the source for about 22,000 legionaries and 1,000 cavalry on his side, omitting light infantry, against Pompeian legionaries put anywhere from 36,000 to 47,000 and horse from 5,000 to 7,000. He claimed 60,000 of the enemy fallen. Later compilations give his losses as 200 to 1,200 killed and the Pompeian loss as 30,000 to 39,000. A separate sunset reckoning speaks of almost 6,000 Romans dead and preserves his remark that they would have it thus. Adding those totals would double-count one slaughter. They are rival ways of describing a citizen army killing another.",
      consequence: "Topography is as open as the body count. One siting puts the action northwest of the town, Caesar coming from the east and the rout running west; another puts it northeast, Caesar coming from the west and fugitives running east. Lendering walked the alternatives and prefers the northeastern field. Paul K. Davis read the political result as Caesar’s pinnacle and the effective end of the Republic. The translated commentary is colder about the camp: eagles taken, a consul-rank fugitive ridden down, senators on the ground. Military finality and constitutional finality still diverge, because a decisive legitimating victory is not the same statement as the last sword of the war.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Pharsalus",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/pharsalus-48-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "One late-summer day two rival chiefs clashed. They stood in a Greek valley.",
    what: "The bolder chief’s fighters beat the rival’s men.",
    consequence: "The bolder chief took the day. His rival’s fighters lost the valley.",
  },
};

export const actium31: EraEvent = {
  id: 'actium_31',
  date: '-31-09-02',
  precision: 'day',
  title: 'Battle of Actium',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Roman Republic', 'Ptolemaic Egypt'],
  figures: ['octavian', 'mark_antony', 'marcus_agrippa', 'cleopatra_vii'],
  note: "Lendering and the battle heading both place the naval decision on the afternoon of 2 September 31 BCE at Actium, with Octavian and Agrippa against Antony and Cleopatra. Ship totals are too wide to quote as a single strength. Alexandria fell the next year; one dated sentence puts the city fight on 1 August 30 BCE, after which both took their own lives.",
  mapNote: 'Actium is the Greek promontory where Octavian’s fleet defeated Mark Antony and Cleopatra on 2 September 31 BCE.',
  levels: {
    primary: {
      cause: "On 2 September 31 BCE Octavian’s fleet, led by Marcus Agrippa, met the ships of Mark Antony and Cleopatra off Actium in Greece.",
      what: "The sea fight in the Ionian Sea near the Actium promontory ended with Antony and Cleopatra beaten.",
      consequence: "The next year Octavian took Alexandria. Antony and Cleopatra died by their own hands, and sole rule followed.",
    },
    secondary: {
      cause: "After Caesar was murdered in 44 BCE, Antony and Octavian divided the Roman world, east and west, and Antony even married Octavia. He went back to Cleopatra VII of Egypt. A document, probably forged, claimed he would hand her Roman territory, and Octavian used that charge to declare war. Through the winter, allies peeled away, Herod of Judaea among them, while Agrippa seized posts in the western Peloponnese and made supply of Antony’s great camp difficult.",
      what: "The decisive afternoon was 2 September, when a north wind, common in those waters, suited a breakout. Octavian and Agrippa thickened the wings of their line so the expected punch would meet strength at the tips. Antony’s heavier galleys did not break through as a fleet. Once the sea was lost, the army still on shore deserted rather than fight a land battle on equal terms. Cleopatra and Antony got away toward Egypt.",
      consequence: "In 30 BCE Octavian besieged Alexandria. Antony and Cleopatra killed themselves, and the victor took the name Augustus. He ruled more than forty years, long enough for people to grow used to one-man power. Actium was built into imperial propaganda, yet the fighting had been Roman against Roman, with the Egyptian queen as ally of one side.",
    },
    university: {
      cause: "The legal clothing of the war was a foreign enemy, but the social fact was a quarrel between Caesar’s heirs. The will produced against Antony, charging him with alienating Roman land to the Ptolemaic queen, is probably a fabrication prepared so that a civil struggle could be voted as a national crusade. Fleet statistics show the same fog. One set of figures runs from 250 to 400 galleys, with 16,000 infantry embarked and 3,000 archers; the other runs from 250 to 500 larger galleys, thirty to fifty transports, and 20,000 to 70,000 soldiers afloat with only 2,000 archers. Reported killed, about 2,500 against more than 5,000, plus some 250 ships sunk or captured, describe a collapse of cohesion more than the destruction of entire complements. No muster can be rebuilt from brackets that wide.",
      what: "Wind was the tactical instrument. A northerly, usual on that Mediterranean afternoon, favoured Antony’s plan to smash a gap and run for open water rather than win a static boarding match along the whole front. Thickening the wings shows both admirals expected the crisis at the ends of the line, where a breakthrough either succeeds or bunches the heavier eastern hulls under missile fire. When that punch failed, the land army, previously a match for Octavian’s, did not redeem the day. Desertion replaced deployment. The campaign therefore turned on communications and grain as much as on rams: a squadron based in the western Peloponnese had already cut Antony’s easy route to his magazines before the afternoon breeze was asked to save him.",
      consequence: "Monarchy was not voted on the water. It was assembled in the following year, when the siege of Alexandria ended the two leaders’ lives and Octavian began four decades under the name Augustus. Reliefs and ship prows, at Corinth, Praeneste and near the promontory itself, taught a public memory of victory over Egypt. That memory was useful precisely because the alternative recent past was proscription and citizen slaughter. Calling Cleopatra the enemy allowed the winner to pose as restorer rather than as the last warlord. The constitutional change stuck because the reign was long, not because the afternoon off Actium had abolished the Senate in a single manoeuvre.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Actium",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.livius.org/articles/battle/actium-31-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A Roman boss brought war-boats. A rival arrived with Egypt’s queen.",
    what: "The boats clashed on the water. The queen’s side broke and ran.",
    consequence: "One captain kept his boats. The rival pair could not sail home.",
  },
};

export const hannibal: EraFigure = {
  id: 'hannibal',
  name: 'Hannibal',
  role: 'commander',
  country: 'Carthage',
  allegiance: 'Carthage',
  note: 'One account names the Roman consuls at Cannae and gives a Roman strength near 86,000. The other says Hannibal was thirty when he entered Capua after the victory, and it gives different strengths. The life uses the shared victory only.',
  story: 'Carthage’s commander wrecked a Roman host at Cannae. The slaughter came on 2 August 216 BCE.',
  bio: {
    primary: 'Hannibal was the Carthaginian commander who, on 2 August 216 BCE, destroyed a Roman army at Cannae in Italy.',
    secondary: 'Hannibal commanded Carthage’s army in Italy during the Second Punic War. On 2 August 216 BCE he fought at Cannae, on the east coast, and destroyed the Roman army the consuls had brought against him. One account names those consuls and calls the village Apulian. The other leaves them unnamed, sets the fight on the second of August, and later says he entered Capua. The life they share is the commander who won at Cannae in 216 BCE.',
    university: 'Hannibal is the Carthaginian general whose army met Rome at Cannae and destroyed it on 2 August 216 BCE, in the Second Punic War. A battle narrative places the ancient village in Apulia and names the consuls he faced. A life written around his career says the Senate forced a decisive action in 216, that the fight opened on the second of August on the Italian east coast, and that he was thirty when he rode into Capua afterwards. The consuls’ names, his age, and the armies’ sizes are not printed alike, so the life omits them. What both affirm is his command at Cannae and the Roman defeat there.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cannae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
  ],
};

export const perseus: EraFigure = {
  id: 'perseus',
  name: 'Perseus',
  role: 'King of Macedon',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'One account calls him a prisoner after Pydna and names the Roman consul. The other says he left the field and does not name that consul. Both say about 20,000 of his men were killed on 22 June 168 BCE.',
  story: "The northern kingdom’s ruler fell on 22 June 168 BCE. Pydna was where Rome ended that contest.",
  bio: {
    primary: 'Perseus, king of Macedon, lost to a Roman army at Pydna on 22 June 168 BCE, in the Third Macedonian War.',
    secondary: 'Perseus was king of Macedon in the Third Macedonian War. On 22 June 168 BCE his army fought the Romans near Pydna and was defeated, with about 20,000 of his men killed. One account calls him a prisoner and names the Roman consul. The other has him leave the field with the cavalry and does not print that consul’s name. The life they share is the king whose army lost at Pydna on that day.',
    university: 'Perseus is the Macedonian king whose army Rome defeated at Pydna on 22 June 168 BCE. The battle belongs to the Third Macedonian War. A short history of the reign has him provoke the war and, after the day, treats him as a prisoner, under a named Roman consul. A narrative taken from Livy has him order the phalanx forward and then leave with the horse while the infantry were cut down, about 20,000 of them dead. Captivity, the consul’s name, and the manner of his departure are not in both. The life both affirm is his kingship and the loss of his army at Pydna.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pydna', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/pydna-168-bce/', publisher: 'Livius' },
  ],
};

export const antigonusI: EraFigure = {
  id: 'antigonus_i',
  name: 'Antigonus I',
  role: 'commander',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'One account calls him Monophthalmus and says javelins killed him. The other calls him the One-Eyed and, citing Plutarch, a hail of spears. Both say he was killed at Ipsus in 301 BCE.',
  story: 'Three rivals overcame him and his son at Ipsus in 301 BCE. He did not survive.',
  bio: {
    primary: 'Antigonus the One-Eyed was killed at Ipsus in 301 BCE, when Lysimachus, Cassander, and Seleucus defeated him and his son Demetrius.',
    secondary: 'Antigonus, called the One-Eyed, fought the successors of Alexander at Ipsus in Phrygia in 301 BCE. He and his son Demetrius were defeated by Lysimachus, Cassander, and Seleucus, and Antigonus was killed. One account says javelins thrown by skirmishers struck him down. The other cites Plutarch for a hail of spears. The life they share is the commander who died in that defeat.',
    university: 'Antigonus I, the One-Eyed, is the successor of Alexander who fell at Ipsus in 301 BCE. He brought his son Demetrius against Lysimachus, Cassander, and Seleucus, and he lost both the battle and his life. A campaign history has allied infantry surround him in the centre and skirmishers kill him with javelins. A second history quotes Plutarch for spears and then the son’s retreat. The missile is not the same, so it is omitted. What both affirm is his command at Ipsus, his defeat, and his death in 301 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ipsus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
  ],
};

export const demetriusI: EraFigure = {
  id: 'demetrius_i',
  name: 'Demetrius',
  role: 'commander',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'One account calls him Demetrius Poliorcetes and says he retreated with a small force. The other says he escaped with 5,000 infantry and 4,000 cavalry. Both say he was defeated with his father at Ipsus and left the field.',
  bio: {
    primary: 'Demetrius, son of Antigonus, was defeated with his father at Ipsus in 301 BCE and left the field alive.',
    secondary: 'Demetrius fought beside Antigonus at Ipsus in 301 BCE and was defeated with him by Lysimachus, Cassander, and Seleucus. Antigonus was killed. Demetrius got away. One account gives him 5,000 infantry and 4,000 cavalry on the road out. The other says he retreated with a small army after his father’s death. The life they share is the son who lost at Ipsus and survived.',
    university: 'Demetrius is the son who stood with Antigonus at Ipsus in 301 BCE and did not die there. The allies were Lysimachus, Cassander, and Seleucus. They defeated father and son, and the father was killed. A detailed narrative has Demetrius recover several thousand men and sail toward Greece. Another, following the ancient life of him, has him retreat once he understood the day was lost. The size of the remnant and the road he took are not shared. The life both affirm is his place in the defeat at Ipsus and his escape from it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ipsus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
  ],
};

export const cassander: EraFigure = {
  id: 'cassander',
  name: 'Cassander',
  role: 'commander',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'One account calls him ruler of Macedon in the sentence on the battle. The other places him in Macedonia and Greece and names him among the victors at Ipsus. The life uses the victory and the Macedonian command.',
  story: "He held Macedon and joined two partners on the field of Ipsus. The year was 301 BCE.",
  bio: {
    primary: 'Cassander, ruler in Macedon, was one of the three commanders who defeated Antigonus and Demetrius at Ipsus in 301 BCE.',
    secondary: 'Cassander held Macedon and fought at Ipsus in 301 BCE on the side that beat Antigonus. With him were Lysimachus and Seleucus. Antigonus was killed, and Demetrius was driven off. One account names Cassander in the same breath as ruler of Macedon. The other sets his power in Macedonia and Greece and then lists him among the victors in Phrygia. The life they share is that victory at Ipsus.',
    university: 'Cassander is the Macedonian ruler who, in 301 BCE, helped to defeat Antigonus and Demetrius at Ipsus in Phrygia. Lysimachus and Seleucus were his partners in that success, and Antigonus was killed. A history of the battle calls Cassander ruler of Macedon in the line that sets out the coalition. Another history has him active in Macedonia and Greece before the armies met, and then names him with the victors. No separate exploit of his on the day is printed by both. The life is his share in the allied victory at Ipsus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ipsus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
  ],
};

export const lysimachus: EraFigure = {
  id: 'lysimachus',
  name: 'Lysimachus',
  role: 'commander',
  country: 'Thrace',
  allegiance: 'Thrace',
  note: 'Both accounts call Lysimachus a ruler of Thrace and name him among those who defeated Antigonus at Ipsus in 301 BCE.',
  story: "The man who held Thrace helped win at Ipsus. Two colleagues shared that 301 BCE field.",
  bio: {
    primary: 'Lysimachus, ruler of Thrace, defeated Antigonus and Demetrius at Ipsus in 301 BCE, together with Cassander and Seleucus.',
    secondary: 'Lysimachus ruled Thrace and was one of the three allies who fought Antigonus at Ipsus in 301 BCE. Cassander and Seleucus fought with him. They won, and Antigonus was killed. One account has Lysimachus invade Asia Minor before the battle and then stand in the coalition. The other names him among the victors once Antigonus had been isolated in Phrygia. The life they share is the Thracian ruler’s victory at Ipsus.',
    university: 'Lysimachus is the ruler of Thrace who joined Cassander and Seleucus against Antigonus and Demetrius at Ipsus in 301 BCE. The allies won, and Antigonus died on the field. A long narrative has Lysimachus cross into Asia, take cities, and then form the army that was nearly trapped before Seleucus came up. A shorter one is content to name him with the victors of the Fourth War of the successors. The Asian march is fuller than both will support in the same words. The life both affirm is his rule in Thrace and his part in the victory at Ipsus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ipsus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
  ],
};

export const seleucusI: EraFigure = {
  id: 'seleucus_i',
  name: 'Seleucus I',
  role: 'commander',
  country: 'Macedon',
  allegiance: 'Macedon',
  note: 'One account calls him ruler of Babylonia and Persia. The other says he had taken the eastern satrapies and built a power of his own. Both name him among the victors at Ipsus in 301 BCE.',
  story: 'He joined two allies and broke Antigonus at Ipsus in 301 BCE. The loser died.',
  bio: {
    primary: 'Seleucus was one of the three commanders who defeated Antigonus and Demetrius at Ipsus in 301 BCE, and Antigonus was killed.',
    secondary: 'Seleucus I Nicator fought at Ipsus in 301 BCE with Lysimachus and Cassander. Together they defeated Antigonus and Demetrius, and Antigonus was killed. One account calls Seleucus the ruler of Babylonia and Persia. The other says he had already taken the eastern satrapies and made a realm of his own. Those lands are not named alike. The life they share is his place in the victory at Ipsus.',
    university: 'Seleucus I Nicator is the successor who stood with Lysimachus and Cassander at Ipsus in 301 BCE and helped to destroy Antigonus’s army. Demetrius was defeated with his father, and Antigonus was killed. A battle history gives Seleucus Babylonia and Persia, and a great number of elephants. Another history stresses the eastern satrapies he had seized, and the elephants that later blocked a retreat, without using the same provincial titles. Elephants and the names of the provinces are therefore left out. The life both affirm is his command in the allied victory at Ipsus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ipsus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
  ],
};

export const marcusCrassus: EraFigure = {
  id: 'marcus_crassus',
  name: 'Marcus Licinius Crassus',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account says he died in June, or on 9 June by Ovid, after a desert march. The other says 53 BCE with no month, denies a desert, and says he was captured before he was killed. Both say Surena defeated him at Carrhae and that he was killed.',
  story: 'Surena cut him down at Carrhae in 53 BCE. That town is Harran.',
  bio: {
    primary: 'Marcus Licinius Crassus, a Roman triumvir, was defeated and killed by Surena at Carrhae, the town of Harran, in 53 BCE.',
    secondary: 'Crassus was a member of the Roman triumvirate who led an army against Parthia. In 53 BCE Surena defeated him near Carrhae, which both accounts identify with Harran, and Crassus was killed. One account adds June, a desert, and the loss of most of the army. The other has him seized at a parley and killed, and it will not call the country a desert. The life they share is the triumvir who died in that defeat.',
    university: 'Marcus Licinius Crassus is the Roman triumvir whom the Parthian general Surena defeated and killed at Carrhae in 53 BCE. Both accounts equate that town with Harran. A battle narrative has him invade without a settled month in the opening sentence, then offers June and a death with most of his soldiers on open ground. A study of Harran dates the disaster to 53 BCE, has him taken at a conference, and insists the steppe was not the cause. Month, desert, and capture are not common. The life both affirm is his command of the invasion and his death after the defeat at Carrhae.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carrhae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/carrhae-53-bce/', publisher: 'Livius' },
  ],
};

export const surena: EraFigure = {
  id: 'surena',
  name: 'Surena',
  role: 'commander',
  country: 'Parthian Empire',
  allegiance: 'Parthian Empire',
  note: 'Both accounts call Surena the Parthian general who defeated Crassus at Carrhae in 53 BCE. One stresses cavalry. The other stresses numbers, supply, and a conference at which Crassus was taken.',
  story: "The eastern commander broke the invader at Carrhae in 53 BCE. That Roman’s end came with the defeat.",
  bio: {
    primary: 'Surena was the Parthian general who defeated the Roman army of Crassus at Carrhae in 53 BCE and brought about his death.',
    secondary: 'Surena commanded the Parthian army that fought Marcus Licinius Crassus at Carrhae, or Harran, in 53 BCE. He won, and Crassus was killed. He was serving King Orodes. One account gives him cataphracts and horse-archers on flat ground. The other says his men outmatched the legions in supply and quality, and that he summoned Crassus to a talk. The life they share is the general who won at Carrhae.',
    university: 'Surena is the Parthian general, in the service of King Orodes, who defeated Marcus Licinius Crassus at Carrhae in 53 BCE. The Roman commander was killed. A battle narrative fills Surena’s force with armoured horsemen and mounted bowmen and has them exhaust the legions. A study of the town argues that Parthian numbers and supply, not a desert trick, decided the day, and that Surena then drew Crassus into a fatal meeting. Cavalry types and the meeting are each told once. The life both affirm is his command at Carrhae and the victory over Crassus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carrhae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/carrhae-53-bce/', publisher: 'Livius' },
  ],
};

export const juliusCaesar: EraFigure = {
  id: 'julius_caesar',
  name: 'Julius Caesar',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account follows Pompey to Egypt after Pharsalus. The other has Caesar survey the dead and call the day the end of the republic. Both say he defeated Pompey at Pharsalus on 9 August 48 BCE.',
  story: 'His veterans beat the senatorial host in the civil war. The Greek field of Pharsalus was won on 9 August 48 BCE.',
  bio: {
    primary: 'Julius Caesar defeated Pompey at Pharsalus in Greece on 9 August 48 BCE, in the Roman civil war.',
    secondary: 'Julius Caesar commanded the army that fought Pompey at Pharsalus on 9 August 48 BCE. He won. The battle was the decisive action of their civil war in Greece. One account says his veterans beat a larger senatorial host and that Pompey fled. The other says Caesar’s experienced men overcame Pompey’s greater numbers. The life they share is the commander who won at Pharsalus on that day.',
    university: 'Julius Caesar is the Roman general who defeated Pompey at Pharsalus on 9 August 48 BCE. The place was in Greece, and the war was the civil war between Caesar and the senatorial army. A campaign narrative stresses his veteran legions, Pompey’s reluctance, and a flight from the camp. An account built on Caesar’s own book stresses experience against numbers and a remark over the dead at sunset. Flight, remark, and any count of the killed are not all in both. The life both affirm is his command and his victory over Pompey at Pharsalus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pharsalus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/pharsalus-48-bce/', publisher: 'Livius' },
  ],
};

export const pompey: EraFigure = {
  id: 'pompey',
  name: 'Pompey',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account calls him Pompey and follows him to his death in Egypt. The other calls him Pompey the Great and does not tell that death. Both say Caesar defeated him at Pharsalus on 9 August 48 BCE.',
  story: 'The Senate’s general lost to Caesar in Greece. Pharsalus on 9 August 48 BCE ended his field command.',
  bio: {
    primary: 'Pompey commanded the senatorial army that Julius Caesar defeated at Pharsalus in Greece on 9 August 48 BCE.',
    secondary: 'Pompey led the army of the Roman Senate against Julius Caesar. On 9 August 48 BCE they fought at Pharsalus, and Caesar won. One account says Pompey had more men and many senators with him, then left the camp. The other calls him Pompey the Great and says his larger army was beaten by Caesar’s veterans. The life they share is the commander who lost at Pharsalus.',
    university: 'Pompey is the Roman leader whose army Julius Caesar defeated at Pharsalus on 9 August 48 BCE. He commanded the forces that stood for the Senate, in Greece. A campaign narrative gives him the larger host, the sympathy of many senators, and a reluctant engagement, then a flight. A second narrative styles him Pompey the Great, has him quit Italy before the Greek campaign, and ends his part at the lost battle. The Egyptian death told in one account is absent from the other, so it is omitted. The life both affirm is his command against Caesar and his defeat at Pharsalus.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pharsalus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/pharsalus-48-bce/', publisher: 'Livius' },
  ],
};

export const octavian: EraFigure = {
  id: 'octavian',
  name: 'Octavian',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account follows the victory to the title Augustus in 27 BCE and to deaths at Alexandria in 30 BCE. The other says that after Actium he could begin to rule alone. Both say he defeated Mark Antony at Actium on 2 September 31 BCE.',
  story: 'He won the sea fight at Actium on 2 September 31 BCE. Agrippa’s ships helped him beat Antony and Cleopatra.',
  bio: {
    primary: 'Octavian defeated Mark Antony and Cleopatra in the naval battle at Actium on 2 September 31 BCE, with Agrippa commanding ships for him.',
    secondary: 'Octavian fought Mark Antony at Actium on 2 September 31 BCE and won the naval battle. Agrippa led ships on his side. Cleopatra’s fleet was with Antony. One account sets the fight in the Ionian Sea off the Greek promontory. The other says the afternoon action let Antony break out, yet cost him the army and the war. The life they share is the commander who won at Actium.',
    university: 'Octavian is the Roman leader who defeated Mark Antony and Cleopatra at Actium on 2 September 31 BCE. Agrippa handled a fleet for him. A battle narrative places the colony and the promontory in Greece and continues the story to Alexandria and to the later name Augustus. A second narrative has him refuse battle on land, win at sea on the afternoon of 2 September 31, and receive the surrender of Antony’s legionaries. The later name, the deaths, and the surrender are not all shared. The life both affirm is his command and his naval victory at Actium.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Actium', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
  ],
};

export const markAntony: EraFigure = {
  id: 'mark_antony',
  name: 'Mark Antony',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account dates his death, with Cleopatra’s, to the fall of Alexandria in 30 BCE. The other says that at Actium he escaped the gulf but lost the army and the war. Both say Octavian defeated him on 2 September 31 BCE.',
  story: 'He lost the sea action. A captain named Agrippa stood with the winners.',
  bio: {
    primary: 'Mark Antony, with Cleopatra’s fleet, was defeated by Octavian at the naval battle of Actium on 2 September 31 BCE.',
    secondary: 'Mark Antony brought a fleet to Actium, with Cleopatra, and fought Octavian on 2 September 31 BCE. He lost the naval battle. Agrippa was among the commanders on the winning side. One account has Antony and Cleopatra sail clear while the rest of the fleet was beaten. The other follows them only as far as the defeat that decided the rivalry. The life they share is the commander who lost at Actium.',
    university: 'Mark Antony is the Roman commander whom Octavian defeated at Actium on 2 September 31 BCE. Cleopatra’s ships fought on his side. A battle narrative sets his camp at the promontory in Greece and treats the day as the climax of a long rivalry. A second narrative has him occupy the peninsula, break out through the centre in the afternoon, and lose the war by leaving his men. Escape, the abandoned legions, and a death the next year are not printed by both. The life both affirm is his command of the fleet that lost at Actium.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Actium', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
  ],
};

export const marcusAgrippa: EraFigure = {
  id: 'marcus_agrippa',
  name: 'Marcus Agrippa',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'One account calls him Marcus Vipsanius Agrippa and gives him a large share of the fleet. The other calls him Octavian’s admiral and right-hand man. Both place him at Actium on 2 September 31 BCE, on the side that won.',
  story: 'He directed vessels for Octavian off Actium on 2 September 31 BCE. Antony and Cleopatra lost.',
  bio: {
    primary: 'Marcus Agrippa commanded ships for Octavian and helped defeat Mark Antony and Cleopatra at Actium on 2 September 31 BCE.',
    secondary: 'Agrippa was Octavian’s admiral at the naval battle of Actium on 2 September 31 BCE. He fought on the side that beat Mark Antony and Cleopatra. One account says he led Octavian’s fleet and had already cut Antony’s route south. The other says he seized positions in the Peloponnese and then defeated the ships Antony left behind. The life they share is the commander who won at sea with Octavian.',
    university: 'Marcus Agrippa is the commander who handled a fleet for Octavian at Actium on 2 September 31 BCE and shared in the defeat of Mark Antony and Cleopatra. A battle narrative names him Marcus Vipsanius Agrippa, gives him the maritime command, and credits him with cutting Antony off from Egypt. A second narrative calls him a trusted admiral, has him isolate Antony before the day, and then has him, with Octavian, beat the crews who did not sail away. The full name and the Peloponnesian raids are fuller than both state in the same form. The life both affirm is his naval command in Octavian’s victory at Actium.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Actium', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
  ],
};

export const cleopatraVii: EraFigure = {
  id: 'cleopatra_vii',
  name: 'Cleopatra VII',
  role: 'queen',
  country: 'Ptolemaic Egypt',
  allegiance: 'Ptolemaic Egypt',
  note: 'One account dates her death to 30 BCE at Alexandria. The other says her ships, carrying the treasury, passed through the line at Actium and sailed south with Antony. Both place her fleet with Antony on 2 September 31 BCE, on the side Octavian defeated.',
  story: 'Her squadron joined that Roman alliance. The naval action went against their side.',
  bio: {
    primary: 'Cleopatra VII, queen of Ptolemaic Egypt, brought her fleet to Actium with Mark Antony and was defeated there on 2 September 31 BCE.',
    secondary: 'Cleopatra was queen of Ptolemaic Egypt and allied with Mark Antony. On 2 September 31 BCE her ships were in the naval battle at Actium, and Octavian’s fleet defeated that side. One account calls the fight a battle of their combined fleets. The other says her squadron carried the treasury through a gap and sailed south with Antony. The life they share is the queen whose fleet lost at Actium.',
    university: 'Cleopatra VII is the Ptolemaic queen whose ships fought beside Mark Antony at Actium on 2 September 31 BCE. Octavian, with Agrippa, won the naval battle. A battle narrative names her as joint commander of the fleet that Octavian met in the Ionian Sea, and it later tells her death in Egypt. A second narrative has her treasury-ships pass the centre and run before the wind with Antony, while the men they left were beaten. The treasury, the wind, and her death are not in both. The life both affirm is her command of an Egyptian fleet at Actium and its defeat.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Actium', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
  ],
};

const cannae216Place: EraLine = {
  id: 'cannae_216_place',
  name: 'Cannae',
  from: '-216-08-02',
  to: '-216-08-02',
  domain: 'land',
  mover: 'Carthage',
  summary: 'On 2 August 216 BCE Hannibal’s Carthaginian army destroyed a Roman army at Cannae in Italy.',
  waypoints: [{ name: 'Cannae', lat: 41.2971818, lng: 16.1511430 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cannae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/hannibal-3-barca/', publisher: 'Livius' },
  ],
};

const pydna168Place: EraLine = {
  id: 'pydna_168_place',
  name: 'Pydna',
  from: '-168-06-22',
  to: '-168-06-22',
  domain: 'land',
  mover: 'Roman Republic',
  summary: 'On 22 June 168 BCE a Roman army defeated King Perseus of Macedon at Pydna.',
  waypoints: [{ name: 'Pydna', lat: 40.3989215, lng: 22.6167419 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pydna', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/pydna-168-bce/', publisher: 'Livius' },
  ],
};

const carrhae53Place: EraLine = {
  id: 'carrhae_53_place',
  name: 'Carrhae',
  from: '-53',
  to: '-53',
  domain: 'land',
  mover: 'Parthian Empire',
  summary: 'In 53 BCE the Parthian general Surena defeated and killed the Roman general Crassus at Carrhae, the town of Harran.',
  waypoints: [{ name: 'Harran', lat: 36.8710059, lng: 39.0251364 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carrhae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/carrhae-53-bce/', publisher: 'Livius' },
  ],
};

const pharsalus48Place: EraLine = {
  id: 'pharsalus_48_place',
  name: 'Pharsalus',
  from: '-48-08-09',
  to: '-48-08-09',
  domain: 'land',
  mover: 'Roman Republic',
  summary: 'On 9 August 48 BCE Julius Caesar defeated Pompey at Pharsalus in Greece.',
  waypoints: [{ name: 'Pharsalus', lat: 39.3627108, lng: 22.2835063 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pharsalus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/pharsalus-48-bce/', publisher: 'Livius' },
  ],
};

const actium31Place: EraLine = {
  id: 'actium_31_place',
  name: 'Actium',
  from: '-31-09-02',
  to: '-31-09-02',
  domain: 'sea',
  mover: 'Roman Republic',
  summary: 'On 2 September 31 BCE Octavian’s fleet defeated Mark Antony and Cleopatra at Actium in Greece.',
  waypoints: [{ name: 'Actium', lat: 38.9454816, lng: 20.7610839 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Actium', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
  ],
};

export const mylae260: EraEvent = {
  id: 'mylae_260',
  date: '-260',
  precision: 'year',
  title: 'Battle of Mylae',
  kind: 'battle',
  fronts: ['mediterranean'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['gaius_duilius'],
  note: 'Livius writes C. Duillius and says he wins the naval battle of Mylae in the consulship of 260 BCE, after Scipio was captured at the Aeolian Islands. The battle page writes Gaius Duilius, places the fight offshore at Mylae, present-day Milazzo, in northern Sicily, and names Hannibal Gisco and the corvus. The 1911 account of Milazzo says the port is the ancient Mylae and that Duilius won the first Roman naval victory over the Carthaginians in the bay in 260 BC. Livius does not print Milazzo. The corvus and Hannibal Gisco stay on the battle page. The town marked is Milazzo.',
  mapNote: 'Milazzo, the Sicilian port that was ancient Mylae, is where Duilius beat a Carthaginian fleet in the bay in 260 BC.',
  levels: {
    primary: {
      cause: 'In 260 BCE Rome and Carthage were at war, and Rome had built a fleet to fight for Sicily.',
      what: 'The consul Duilius won the naval battle of Mylae against the Carthaginian fleet.',
      consequence: 'Carthage lost that fight at sea, and Rome held the victory at Mylae.',
    },
    secondary: {
      cause: 'Rome and Carthage were locked in the First Punic War, with Sicily the ground of their quarrel. The Romans had chosen to construct a fleet before they fought at sea. In 260 BCE the consuls were Cornelius Scipio Asina and Duilius. Scipio was captured during that consulship. Duilius is the consul who won at Mylae.',
      what: 'Mylae was a battle of ships. Duilius beat Carthage there in 260 BCE. The enemy was the Carthaginian fleet, and the Roman side prevailed. The result recorded for the day is a Roman success on the water at Mylae, won by the consul Duilius.',
      consequence: 'A Punic fleet had been beaten by a Roman consul in Sicilian waters. The wider war did not stop on that day. Rome nonetheless possessed a sea victory, won by Duilius at Mylae, to carry forward against Carthage. Sicily was still the island in dispute.',
    },
    university: {
      cause: 'The First Punic War set the Roman Republic against Carthage, and Sicily was the island over which their forces contended. Rome’s answer to Carthaginian strength at sea was to construct a fleet of its own. In 260 BCE the consulship was shared by Cornelius Scipio Asina and Duilius. Scipio was captured in the course of that year. Duilius is the colleague who won the naval battle of Mylae. A newly built fleet, a consul lost to the enemy, and another consul still able to fight at sea are what brought Rome to that battle.',
      what: 'The engagement at Mylae was a naval battle fought in 260 BCE. Duilius commanded on the Roman side and defeated the Carthaginian fleet. Carthage was the enemy power, and Mylae, in the Sicilian war, was the place. Scipio’s capture belonged to the same consulship, while the victory itself belonged to Duilius. The action to keep is that defeat of a Carthaginian fleet by the Roman consul at Mylae.',
      consequence: 'Victory at Mylae gave Rome a proven success against a Carthaginian fleet, under a consul of 260 BCE, in the war fought for Sicily. It did not close the wider conflict with Carthage. What the year left on record was a sea fight won by Duilius after Scipio had been captured, and a Roman fleet that had beaten Carthage at Mylae. Sicily remained the island those two powers were fighting over.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mylae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Milazzo', publisher: '1911 Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Fighting Carthage for Sicily, Rome constructed new warships. Both rivals prepared to clash in 260 BC.",
    what: "Roman commander Duilius led his sailors against Carthaginian vessels. His forces triumphed off Mylae.",
    consequence: "Carthaginian ships suffered a major setback on the waves. Rome celebrated a famous maritime success.",
  },
};

export const panormus250: EraEvent = {
  id: 'panormus_250',
  date: '-250',
  precision: 'year',
  title: 'Battle of Panormus',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['lucius_caecilius_metellus'],
  note: 'Wikipedia dates the battle to late summer 250 BC, calls Hasdrubal the son of Hanno, and places it at Panormus, present-day Palermo. The 1911 account of Palermo gives the Latin name Panormus. Livius places the defeat under the year 250, names Metellus and Hasdrubal at Panormus, and lists L. Caecilius L.f. Metellus as a consul of 251. Livius does not print Palermo. Legion and elephant figures are on the Wikipedia page. The march runs from Lilybaeum to Palermo.',
  mapNote: 'Hasdrubal marched from Lilybaeum, now Marsala, to Panormus, now Palermo, where Metellus defeated him in 250 BC.',
  levels: {
    primary: {
      cause: 'In 250 BCE the First Punic War was still being fought in Sicily, and Rome and Carthage met at Panormus.',
      what: 'Lucius Caecilius Metellus defeated Hasdrubal at Panormus, and the Roman side won there.',
      consequence: 'Hasdrubal was beaten at Panormus, and Rome held the victory in Sicily in 250 BCE.',
    },
    secondary: {
      cause: 'The First Punic War had commenced in 264 BCE, and in 250 BCE Rome and Carthage were still opposed in Sicily. Panormus was a city of that island. Hasdrubal led the Carthaginian force that came against it. Lucius Caecilius Metellus was the Roman commander who faced him at the city.',
      what: 'Metellus defeated Hasdrubal at Panormus in 250 BCE. The fight belongs to the First Punic War, and it was fought in Sicily. Rome’s commander carried the day at the city. The result is a Roman victory over Hasdrubal at Panormus, with Metellus in command.',
      consequence: 'The Carthaginian leader did not win at Panormus. Metellus had defeated him, and Rome could count a victory in Sicily in 250 BCE. The war that began in 264 BCE continued after this defeat. The city itself had seen the Roman side prevail.',
    },
    university: {
      cause: 'By 250 BCE the First Punic War, which had commenced in 264 BCE, had already kept Rome and Carthage in arms on and around Sicily for more than a decade. Panormus was one of the cities of that island. Hasdrubal brought a Carthaginian force against it. Lucius Caecilius Metellus stood for Rome at the same place. The meeting was not a new war. It was another season of the struggle that had opened in 264 BCE, concentrated now on one Sicilian city and on the two commanders who fought there.',
      what: 'The battle at Panormus was the defeat of Hasdrubal by Lucius Caecilius Metellus. It fell in 250 BCE, in Sicily, in the First Punic War. Rome’s commander won, and the Carthaginian leader lost. No common figure for the size of either force is set down here. What the two accounts give together is the place, the year, the war, and the names of the winner and the loser: Metellus, Hasdrubal, Panormus, 250 BCE.',
      consequence: 'Panormus stayed a Roman success in the middle of a war that had begun in 264 BCE and had not yet ended. Hasdrubal’s defeat did not finish Carthage, and it did not finish the fighting in Sicily. It did fix the result at that city in 250 BCE: Metellus had beaten the Carthaginian commander, and the victory of the day belonged to Rome. Later seasons of the same war would have to be told on their own ground.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Panormus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Palermo', publisher: '1911 Encyclopaedia Britannica' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/1*.html', publisher: 'University of Chicago' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marsala', publisher: '1911 Encyclopaedia Britannica' },
  ],
  story: {
    cause: "Sicily remained a fierce battleground in 250 BC. Rival armies from Rome and Carthage confronted each other.",
    what: "Roman commander Metellus outmanoeuvred Hasdrubal outside Panormus. His troops routed the Carthaginian attackers.",
    consequence: "Hasdrubal’s forces retreated in defeat. Roman soldiers secured control around Panormus that year.",
  },
};

export const lilybaeum250: EraEvent = {
  id: 'lilybaeum_250',
  date: '-250',
  precision: 'year',
  title: 'Rome besieges Lilybaeum for nine years',
  kind: 'siege',
  fronts: ['mediterranean'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['marcus_atilius_regulus', 'lucius_manlius_vulso'],
  note: 'Wikipedia dates the siege to 250–241 BC, nine years, at Lilybaeum, modern Marsala, and ends it with the peace after the Roman fleet defeated the Carthaginian fleet near the city at the Aegates Islands: the city was still in Carthaginian hands, and under the Treaty of Lutatius Carthage withdrew from Sicily and the city was evacuated the same year. Livius’ chronology has both consuls commencing the siege of Lilybaeum in 250, the siege of Lilybaeum and Drepana continuing through the years that follow, Hamilcar Barca arriving in Sicily in 247, and peace negotiated with Gesco after the battle of the Aegates Islands on 10 March 241. The nine-year span, the start in 250, the long continuation, Hamilcar’s arrival in 247, the consuls Regulus and Manlius Vulso at the opening, and the peace after the Aegates are shared. The force count over 100,000, the name of Gisco as governor who agreed the terms, and the evacuation of the city in the same year are on the Wikipedia page only. The card is dated to the opening year, 250.',
  mapNote: 'Lilybaeum, modern Marsala on the west coast of Sicily, held out through a nine-year Roman siege from 250 to 241 BC, and the city was evacuated under the peace that followed the Aegates Islands.',
  levels: {
    primary: {
      cause: 'Rome had crossed to Sicily in 264 BC and was pushing the Carthaginians back. Lilybaeum, the great Carthaginian base in the west of the island, was the prize the war’s last years turned on.',
      what: 'From 250 to 241 BC Roman armies besieged the city and never took it by storm. Hamilcar Barca came in 247 to revive the Carthaginian war, and the siege ground on.',
      consequence: 'After the Roman fleet won at the Aegates Islands, Carthage sued for peace. Under the treaty Carthage left Sicily, and the city was evacuated the same year.',
    },
    secondary: {
      cause: 'Rome and Carthage had been at war since 264 BC, fighting mostly on Sicily and the waters around it. By 250 the Romans held most of the island, and for that year the consuls Gaius Atilius Regulus and Lucius Manlius Vulso led a large force against Lilybaeum, with more than a hundred thousand men by the published count and a strong naval contingent with them.',
      what: 'The siege lasted nine years. The Livius chronology has both consuls commencing it in 250 and the siege of Lilybaeum and Drepana continuing through the years that follow, with Hamilcar Barca arriving in Sicily in 247 and skirmishing along the coast. Roman commanders changed from year to year, but the pressure on the walls did not. In the end the Carthaginian Senate ordered Hamilcar to negotiate a peace, and he left the island in a rage.',
      consequence: 'The city did not fall to the battering engines. It outlasted the war. After the Roman fleet defeated the Carthaginian fleet at the Aegates Islands in March 241, Carthage sued for peace, and under the terms of the treaty Carthage withdrew from Sicily and the city was evacuated the same year. Sicily became the first Roman province, governed by a praetor.',
    },
    university: {
      cause: 'The war began in 264 BC, and by 250 the Romans held much of Sicily, yet Lilybaeum remained the Carthaginian heart of the island: a fortified western port that could shelter fleets and supply the war. The consuls of 250, Gaius Atilius Regulus and Lucius Manlius Vulso, both experienced men who had served as consuls before, brought two consular armies against the city, more than a hundred thousand men by the published count, with a strong naval contingent. The siege that followed was the longest of the war and defined its last phase.',
      what: 'The account follows the siege year by year. The consuls of 250 opened it; later commanders kept it up; Hamilcar Barca, who arrived in Sicily in 247, fought to revive the Carthaginian cause without forcing a decisive battle. The Livius chronology agrees on the long pressure, naming the siege of Lilybaeum and Drepana continuing through the mid-war years and the skirmishing around the coast. In 241 the Romans built a new fleet, met the Carthaginian fleet not far from Lilybaeum, and defeated it at the Aegates Islands. The Carthaginians sued for peace, and the war ended after twenty-three years with a Roman victory.',
      consequence: 'The siege ended not with a storm but with a treaty. The city was still in Carthaginian hands when the peace was made, and under the Treaty of Lutatius Carthage had to withdraw from Sicily, and the city was evacuated the same year. Gisco, the governor of Lilybaeum, agreed the terms with the Romans, and Sicily became the first Roman province, governed by a praetor. The nine-year investment had done what no battle could: it fixed Rome on the island, exhausted the Carthaginian war effort, and left the city’s long resistance as the hardest chapter of the Roman advance.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Lilybaeum_(250%E2%80%93241_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius.org' },
  ],
  story: {
    cause: 'Rome and Carthage fought over Sicily. One Carthaginian city still held the far west.',
    what: 'Roman armies besieged Lilybaeum for nine years. The walls never fell.',
    consequence: 'The peace came after Rome won at sea. The city left the island the same year.',
  },
};

export const aegates241: EraEvent = {
  id: 'aegates_241',
  date: '-241-03-10',
  precision: 'day',
  title: 'Battle of the Aegates',
  kind: 'battle',
  fronts: ['mediterranean'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['gaius_lutatius_catulus'],
  note: 'Wikipedia says Quintus Valerius Falto commanded during the battle, while Gaius Lutatius Catulus held overall authority, and it places the fighting off Aegusa, modern Favignana, and west of Phorbantia, modern Levanzo. Livius writes that Lutatius Catulus defeats Hanno at the Aegates Islands on 10 March, then negotiates peace with Gesco, and calls Sicily the first Roman province. Those modern island names and Falto’s role on the day are not in the Livius chronology. The map line pins the archipelago centre as a sea waypoint for the battle rather than as a town.',
  mapNote: 'The Aegates Islands are where Lutatius Catulus’s fleet defeated Hanno on 10 March 241 BCE, after which Sicily passed to Rome.',
  levels: {
    primary: {
      cause: 'On 10 March 241 BCE the fleets of Rome and Carthage met at the Aegates Islands, in the last year of the First Punic War.',
      what: 'Lutatius Catulus and the Roman fleet defeated Hanno and the Carthaginian fleet at those islands.',
      consequence: 'After the defeat Carthage made peace, and Sicily passed from Carthage to Rome.',
    },
    secondary: {
      cause: 'The First Punic War had run from 264 BCE towards its close. In 242 BCE Lutatius Catulus was sent to Sicily in command of a new Roman fleet. On 10 March 241 BCE that struggle reached the Aegates Islands, where the fleets of Rome and Carthage fought. Hanno commanded the Carthaginian side.',
      what: 'The battle at the Aegates Islands was fought by fleets. Lutatius Catulus is the Roman named for the victory, and Hanno is the Carthaginian he defeated. The day was 10 March 241 BCE. Rome’s ships won, and Carthage lost the fight among the islands. The action is that naval decision in the war’s last year.',
      consequence: 'Defeat at the islands was followed by peace. Carthage surrendered Sicily to Rome. The war that had begun in 264 BCE ended with the island in Roman hands. The victory of Lutatius Catulus over Hanno on 10 March 241 BCE is the battle attached to that close.',
    },
    university: {
      cause: 'The First Punic War between Rome and Carthage ran from 264 BCE to 241 BCE, and Sicily was the great prize of those years. Late in the war Lutatius Catulus was sent to Sicily in command of a new fleet. On 10 March 241 BCE the Roman and Carthaginian fleets met at the Aegates Islands. Hanno led the Carthaginian contingent. The cause of the battle is that last fleet action of a war already more than twenty years old, fought where the islands stand, with Catulus the Roman name and Hanno the Carthaginian.',
      what: 'Lutatius Catulus’s fleet defeated Hanno at the Aegates Islands on 10 March 241 BCE. The fight was a battle of fleets in the First Punic War, Rome against Carthage. Catulus is the Roman to whom the victory is given, and Hanno is the commander who was beaten. The islands are the place named for the fight. The day, the year, the two fleets, and the two names are the battle.',
      consequence: 'Peace followed the defeat of Hanno. Carthage gave Sicily over to Rome, and the war that had opened in 264 BCE reached its end in 241 BCE. The Aegates Islands are where that ending was decided at sea, on 10 March, by the fleet associated with Lutatius Catulus. What Rome carried away was Sicily. What Carthage carried away was the loss of the island and of the fleet action that had forced the peace.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Aegates', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
  ],
  story: {
    cause: "Roman and Carthaginian warships met at sea. This final naval clash happened on 10 March 241 BC.",
    what: "Lutatius Catulus guided Roman sailors to victory. They smashed Hanno’s Carthaginian vessels among the islands.",
    consequence: "Beaten at sea, Carthage agreed to peace terms. Rome gained full control of Sicily.",
  },
};

export const gaiusDuilius: EraFigure = {
  id: 'gaius_duilius',
  name: 'Gaius Duilius',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Livius spells the consul C. Duillius and Duillius, and records the capture of Scipio at the Aeolian Islands before the victory at Mylae. The battle page spells him Gaius Duilius, names Hannibal Gisco, and describes the corvus and present-day Milazzo. The praenomen Gaius and those extras stay with the page that prints them. Both identify the consul of 260 BCE who won the naval battle of Mylae.',
  bio: {
    primary: 'Gaius Duilius, consul in 260 BCE with Cornelius Scipio Asina, won the naval battle of Mylae for Rome against Carthage.',
    secondary: 'Duilius shared the consulship of 260 BCE with Cornelius Scipio Asina, in the First Punic War between Rome and Carthage. Scipio was captured. Duilius won the naval battle of Mylae. Rome had built a fleet for the war in Sicily, and this consul is the one who beat the Carthaginian fleet at that place.',
    university: 'The consul of 260 BCE who beat a Punic fleet at Mylae was Gaius Duilius. He shared that year’s office with Cornelius Scipio Asina while Rome and Carthage were at war and Sicily was the island in dispute. A Roman fleet had been built for the fighting. Scipio was captured before the sea fight. Duilius is the colleague who won it, defeating the Carthaginian ships at Mylae. Office, a lost partner, a new navy, and the victory at Mylae.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mylae', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
  ],
};

export const luciusCaeciliusMetellus: EraFigure = {
  id: 'lucius_caecilius_metellus',
  name: 'Lucius Caecilius Metellus',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Livius lists L. Caecilius L.f. Metellus among the consuls of 251 and, under 250, writes that Metellus defeats Hasdrubal at Panormus. The battle page gives Lucius Caecilius Metellus, late summer 250 BC, Hasdrubal son of Hanno, and the elephants taken at the city it equates with Palermo. The consulship of 251 and the elephant story are not both printed in the same form, so the shared life is the victory at Panormus in 250 BCE.',
  bio: {
    primary: 'Lucius Caecilius Metellus defeated Hasdrubal at Panormus in 250 BCE, during the First Punic War in Sicily.',
    secondary: 'Metellus is the Roman who defeated Hasdrubal at Panormus in 250 BCE. The battle was fought in Sicily in the First Punic War, a war that had commenced in 264 BCE between Rome and Carthage. His part in that year is the victory at the city over the Carthaginian commander.',
    university: 'Lucius Caecilius Metellus is the Roman commander who beat Hasdrubal at Panormus in 250 BCE. The setting was Sicily, and the war was the First Punic War, begun in 264 BCE, in which Rome and Carthage contended for the island. He is not given here a longer reign or a second campaign. The life these accounts share is the man who won at that city, against that Carthaginian leader, in that year of the war.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Panormus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
  ],
};

export const gaiusLutatiusCatulus: EraFigure = {
  id: 'gaius_lutatius_catulus',
  name: 'Gaius Lutatius Catulus',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia gives him overall authority and says Quintus Valerius Falto commanded during the battle. Livius writes C. Lutatius C.f. Catulus, sends him to Sicily with a new fleet, and has Lutatius Catulus defeat Hanno on 10 March and negotiate peace with Gesco. Falto and Gesco are each on one page. Both name Catulus as the Roman of the Aegates victory in 241 BCE.',
  story: "His ships broke the enemy admiral on 10 March 241 BCE. Aegates water then gave Rome the island.",
  bio: {
    primary: 'Gaius Lutatius Catulus defeated Hanno at the Aegates Islands on 10 March 241 BCE, and peace then gave Sicily to Rome.',
    secondary: 'Lutatius Catulus was sent to Sicily in command of a new Roman fleet in 242 BCE, during the First Punic War. On 10 March 241 BCE he defeated Hanno at the Aegates Islands. Peace followed, and Carthage surrendered Sicily to Rome. The life is that fleet command, that victory, and the peace that handed the island over.',
    university: 'Gaius Lutatius Catulus closed Rome’s long war with Carthage at sea. In 242 BCE a newly completed squadron sailed under this consul to the Sicilian station. On the tenth of March in 241 BCE his ships broke Hanno among that island group. Once the Punic commander had lost, a settlement followed and the great island changed masters, passing into Roman hands. His record is the voyage of 242 BCE, the March victory afloat, and the handover of Sicily afterwards.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Aegates', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
  ],
};

export const sentinum295: EraEvent = {
  id: 'sentinum_295',
  date: '-295',
  precision: 'year',
  title: 'Battle of Sentinum',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Rome', 'Samnites'],
  figures: ['publius_decius_mus', 'quintus_fabius_rullianus'],
  note: 'Wikipedia places Sentinum next to modern Sassoferrato in the Marches, and names the consuls Publius Decius Mus and Quintus Fabius Maximus Rullianus. Livius calls the town Umbrian, equates it with modern Sassoferrato, and writes Quintus Fabius Rullianus. The fight is 295 BC, in the Third Samnite War, against Samnites and Celtic allies, with Etruscans and Umbrians kept off that field. Wikipedia’s lead also lists those peoples inside the coalition that was overcome. The devotio, Decius’s death, and Fabius finishing the battle are in both texts. Strengths and the figures of 20,000 and 8,700 dead are on the Wikipedia page only. The village of Sassoferrato is the place marked.',
  mapNote: 'Sentinum, the ancient town at modern Sassoferrato, where Rome defeated Samnites and Celtic allies in 295 BC during the Third Samnite War.',
  levels: {
    primary: {
      cause: 'In 295 BC, during the Third Samnite War, Rome met Samnites and Celtic allies near Sentinum, the town now called Sassoferrato.',
      what: 'Consul Publius Decius Mus dedicated himself to the gods and died in the charge. Consul Quintus Fabius Rullianus then finished the battle, and the Romans won.',
      consequence: 'The victory at Sentinum broke that Samnite and Celtic stand and left Rome stronger in central Italy.',
    },
    secondary: {
      cause: 'The Third Samnite War was already old when 295 BC began, and a broad coalition had formed against the Republic. Etruscans and Umbrians belonged to it, but they were kept off the ground where the armies actually met. Those who stood at Sentinum were Samnites and Celtic allies. The ancient town is the modern Sassoferrato.',
      what: 'Two consuls divided the Roman command. Publius Decius Mus vowed his life to the gods and fell at the head of his men. Quintus Fabius Rullianus held the remaining wing, pressed on after that death, and turned the day into a Roman success on the same field.',
      consequence: 'Sentinum ended the hope that Samnites and Celts would break Rome together that year. The Samnite war itself ran on, yet the host gathered at Sassoferrato did not reassemble there. Later Roman control in central Italy rested in part on this decision.',
    },
    university: {
      cause: 'Samnite communities and Celtic bands had been pulled into one hostile combination against the city on the Tiber before the consular year 295 BC. Etruscan and Umbrian contingents belonged to that combination, yet they were detained away from the plain and never formed the line that was engaged. Opposite the legions stood a Samnite array joined to Celtic allies, posted beside the settlement whose present name is Sassoferrato. The Third Samnite War was the quarrel. The plain was the ground.',
      what: 'Ritual and command decided the meeting. Publius Decius Mus, holding one consulship, pronounced a self-dedication known as the devotio and rode into the opposing ranks, where he was cut down. The vow was meant to fasten divine anger upon the enemy. Quintus Fabius Rullianus, the consul who remained, refused to let the Roman order dissolve. He carried the surviving formations forward, broke the Samnite and Celtic line, and left the Republic in possession of the field.',
      consequence: 'Writers on early Rome treat 295 BC as the season in which a dangerous Italian coalition lost its best chance to crush the Republic in a single meeting. Samnite resistance did not cease at once, so Sentinum was not the closing blow of the Third Samnite War. It was the blow that scattered the Celtic partnership on that ground and showed that a consular army could outlive the death of one of its commanders. Sassoferrato still identifies the town beside which that survival was won.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sentinum', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/sentinum/', publisher: 'Livius' },
  ],
  story: {
    cause: "Rome fought Samnites and their Celtic partners in 295 BC. Both sides clashed beside Sentinum, modern Sassoferrato.",
    what: "Consul Decius Mus sacrificed himself leading a fierce attack. Consul Fabius Rullianus pressed on to claim Roman triumph.",
    consequence: "Shattering that combined resistance gave Rome greater control. Central Italy fell firmly under Roman sway.",
  },
};

export const corinth146: EraEvent = {
  id: 'corinth_146',
  date: '-146',
  precision: 'year',
  title: 'Mummius sacks Corinth',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Rome', 'Achaean League'],
  figures: ['lucius_mummius'],
  note: 'Wikipedia calls the fight the Battle of Corinth, or Leucapetra, in 146 BC, names Lucius Mummius, and describes a sack in which the city was burned and the survivors enslaved. Livius records that in 146 BCE the Romans sacked Corinth, which was not completely deserted but was essentially abandoned, and does not print Mummius’s name. World History Encyclopedia names Lucius Mummius and the sack in 146 BCE, and places Corinth on the isthmus between mainland Greece and the Peloponnese. The colony of 44 BC is in that encyclopedia and on the Wikipedia battle page. Scarpheia, Diaeus, and a wait of three days are on the Wikipedia page only.',
  mapNote: 'Corinth, on the isthmus between the Peloponnese and mainland Greece, sacked in 146 BC by the Roman commander Lucius Mummius.',
  levels: {
    primary: {
      cause: 'In 146 BC Rome and the Achaean League were at war, and the fighting came to Corinth, a city on the isthmus of Greece.',
      what: 'Lucius Mummius, the Roman commander, sacked the city of Corinth in 146 BC.',
      consequence: 'The sack left Corinth ruined, and the Achaean League lost its great city on the isthmus.',
    },
    secondary: {
      cause: 'Corinth occupied the isthmus joining the Peloponnese to the rest of mainland Greece, and it had risen to be a chief city of the Achaean League. During 146 BC a Roman army under Lucius Mummius reached that city. The League could not hold its famous crossroads against him.',
      what: 'Mummius sacked Corinth in 146 BC. He is the Roman commander named for that sack. The city was an Achaean capital on the isthmus, and the deed of that year is the sack itself, not a later rebuilding of the town.',
      consequence: 'The city did not soon regain its old rank. In 44 BC a Roman colony was founded on the same site, long after the sack. What 146 BC settled was the ruin of Achaean Corinth under Mummius, on the neck of land between the Peloponnese and the mainland.',
    },
    university: {
      cause: 'Geography made Corinth hard to bypass. It sat where the Peloponnese meets the Greek mainland, and it had become a leading city of the Achaean League before Rome turned against that league. The crisis year was 146 BC. Lucius Mummius arrived as the Roman commander. The league had made the city its capital. Rome could not leave that capital standing. The military object was this city on the isthmus.',
      what: 'The action remembered under his name is the sack of the city. In 146 BC Lucius Mummius, commanding the Roman force, sacked Corinth, then a leading city of the Achaean League on the isthmus. That neck of land, between the Peloponnese and the rest of mainland Greece, is where the city stood and where the sack fell. The league lost the place that had anchored it. A commander, a sacked city, and the year 146 BC are what the episode holds.',
      consequence: 'Achaean power on the isthmus did not survive that sack. Corinth remained a broken site until 44 BC, when a Roman colony was planted there and urban life began again. Between those dates the ruins marked a break in the civic story of that Greek city. Mummius’s name stayed tied to the sack of 146 BC, and the isthmus city is where that name was made.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Corinth_(146_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/Corinth/', publisher: 'World History Encyclopedia' },
    { url: 'https://www.livius.org/articles/place/corinth/', publisher: 'Livius' },
  ],
  story: {
    cause: "War broke out between Rome and the Achaean League. Combat soon reached Corinth on Greece’s narrow isthmus.",
    what: "General Mummius led his victorious legions inside. Soldiers plundered and wrecked Corinth during 146 BC.",
    consequence: "Corinth lay shattered after the brutal raid. The Achaean League had lost its greatest stronghold.",
  },
};

export const publiusDeciusMus: EraFigure = {
  id: 'publius_decius_mus',
  name: 'Publius Decius Mus',
  role: 'consul',
  country: 'Rome',
  allegiance: 'Rome',
  note: 'Wikipedia names him consul with Quintus Fabius Maximus Rullianus and says he performed the devotio at Sentinum in 295 BC. Livius names consul Publius Decius Mus, says he dedicated himself to the gods, and says the enemy killed him. The longer style of his colleague, and the casualty totals, stay on the Wikipedia page.',
  bio: {
    primary: 'Publius Decius Mus was consul in 295 BC. At Sentinum he dedicated himself to the gods, charged the enemy, and was killed.',
    secondary: 'Decius Mus shared the consulship of 295 BC with Quintus Fabius Rullianus in the Third Samnite War. At Sentinum, the town now called Sassoferrato, Samnites and Celtic allies stood against Rome. He vowed his life to the gods and died leading the charge. Fabius completed the victory after that death. The office, the vow, and the fatal charge are the career to keep.',
    university: 'The consul of 295 BC who bound his own death to a religious vow is Publius Decius Mus. At the plain of Sentinum, beside modern Sassoferrato, he faced Samnites and Celtic allies while the Third Samnite War was still open. Etruscan and Umbrian contingents of the hostile combination had been kept off that plain. He spoke the devotio, rode into the ranks opposite him, and was slain there. Quintus Fabius Rullianus, his fellow consul, then carried the remaining Roman formations to a victory. What remains is the man, the vow, the year, and the field.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sentinum', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/sentinum/', publisher: 'Livius' },
  ],
};

export const quintusFabiusRullianus: EraFigure = {
  id: 'quintus_fabius_rullianus',
  name: 'Quintus Fabius Rullianus',
  role: 'consul',
  country: 'Rome',
  allegiance: 'Rome',
  note: 'Livius writes Quintus Fabius Rullianus and says he rounded off the battle successfully after Decius Mus was killed. Wikipedia writes Quintus Fabius Maximus Rullianus and describes him finishing the fight at Sentinum in 295 BC. The added name Maximus is the Wikipedia form.',
  bio: {
    primary: 'Quintus Fabius Rullianus was the other Roman consul at Sentinum in 295 BC. After Decius Mus was killed, he finished the battle and Rome won.',
    secondary: 'Fabius Rullianus held a consulship in 295 BC beside Publius Decius Mus during the Third Samnite War. The enemy at Sentinum, now Sassoferrato, were Samnites and Celtic allies. When Decius fell after dedicating himself, Fabius kept the army in hand, pressed the fight, and completed the Roman success. His part is the recovery of the day, not the vow.',
    university: 'Quintus Fabius Rullianus is the consul who remained alive at Sentinum and closed the engagement. The year was 295 BC, inside the Third Samnite War, on ground now called Sassoferrato. His colleague Publius Decius Mus had already devoted himself and died in the charge against Samnites and Celtic allies. Fabius did not repeat that ritual. He directed the surviving troops, broke the opposing line, and secured the field for Rome. The consulship, his survival, and the completed victory after the other consul’s death are the acts to retain.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sentinum', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/place/sentinum/', publisher: 'Livius' },
  ],
};

export const luciusMummius: EraFigure = {
  id: 'lucius_mummius',
  name: 'Lucius Mummius',
  role: 'commander',
  country: 'Rome',
  allegiance: 'Rome',
  note: 'Wikipedia and World History Encyclopedia name Lucius Mummius as the Roman who sacked Corinth in 146 BC. Livius records the Roman sack of Corinth in 146 BCE and does not print his name. The fire, the killings, and the enslavements are on the Wikipedia battle page. The encyclopedia also dates a colony on the site to 44 BCE.',
  bio: {
    primary: 'Lucius Mummius was the Roman commander who sacked Corinth in 146 BC. The city stood on the isthmus between the Peloponnese and mainland Greece.',
    secondary: 'Mummius commanded the Roman army that reached Corinth in 146 BC. The city lay on the isthmus joining the Peloponnese to the rest of Greece, and it was a chief place of the Achaean League. He sacked it. His name is the one attached to that destruction, and the sack is the act that defines him here.',
    university: 'Lucius Mummius is the Roman commander of 146 BC whose name is joined to the sack of Corinth. The city occupied the isthmus where the Peloponnese meets mainland Greece, and it had been a leading city of the Achaean League. He took it by sack. A Roman colony was founded on the site in 44 BC, long after that year. His reputation rested on the sack of the isthmus city. The commander, the year 146 BC, and Corinth are the three points to retain.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Corinth_(146_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/Corinth/', publisher: 'World History Encyclopedia' },
    { url: 'https://www.livius.org/articles/place/corinth/', publisher: 'Livius' },
  ],
};

const sentinum295Place: EraLine = {
  id: 'sentinum_295_place',
  name: 'Sentinum',
  from: '-295',
  to: '-295',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rome',
  summary: 'In 295 BC the consuls Decius Mus and Fabius Rullianus defeated Samnites and Celtic allies at Sentinum, the town now called Sassoferrato.',
  waypoints: [{ name: 'Sassoferrato', lat: 43.4326191, lng: 12.8572255 }],
  sources: sentinum295.sources,
};

const corinth146Place: EraLine = {
  id: 'corinth_146_place',
  name: 'Corinth',
  from: '-146',
  to: '-146',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rome',
  summary: 'In 146 BC the Roman commander Lucius Mummius sacked Corinth, on the isthmus between the Peloponnese and mainland Greece.',
  waypoints: [{ name: 'Corinth', lat: 37.9385413, lng: 22.9273768 }],
  sources: corinth146.sources,
};

export const carthage146: EraEvent = {
  id: 'carthage_146',
  date: '-146',
  precision: 'year',
  title: 'Rome destroys Carthage',
  kind: 'siege',
  fronts: ['africa'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['scipio_aemilianus'],
  note: 'Wikipedia places Carthage a little northeast of Tunis and dates the final assault to early 146 BC, after which the Romans destroyed the city over one week and sold 50,000 prisoners. It says Scipio Aemilianus was appointed commander in Africa in 147 BC. The 1911 article says the Romans destroyed Carthage for the first time in 146 BC, in the Gulf of Tunis, that P. Scipio Africanus the younger dismantled Byrsa that year, and that the destruction of the city was the work of Scipio Aemilianus. Livius says the Romans sacked Carthage in 146 BCE after a Third Punic War, close to modern Tunis, and that they later refounded it. The week, the 50,000, the landing at Utica, and the appointment in 147 are on the Wikipedia page only.',
  mapNote: 'Carthage, on the Gulf of Tunis and close to the modern city, destroyed by Rome in 146 BC at the end of the Third Punic War.',
  levels: {
    primary: {
      cause: 'The Third Punic War brought Rome to Carthage, a city on the Gulf of Tunis, close to the modern town of that name.',
      what: 'In 146 BC the Romans destroyed Carthage. Scipio Aemilianus is the commander named for the destruction of the city.',
      consequence: 'The sack ended Carthage as a Punic capital and closed the Third Punic War. A later city was founded on the site.',
    },
    secondary: {
      cause: 'Rome and Carthage were locked in the Third Punic War, and the struggle gathered on the city itself. Carthage stood on the north coast of Africa in the Gulf of Tunis, a short way from the modern city. A Roman army had sat down before the walls to besiege the place.',
      what: 'The investment ran on until 146 BC. In that year the Romans destroyed the city and sacked what had been the Punic capital. Scipio Aemilianus is the Roman whose name is joined to that destruction. The fall of the city is the event the year is remembered for on this coast.',
      consequence: 'Carthage did not survive 146 BC as the city it had been. The Third Punic War ended with the sack. Romans later planted a new city on the same ground, but that refounding belongs to a later age. What this year settled was the destruction.',
    },
    university: {
      cause: 'Carthage, founded by Phoenicians on the African shore, had fought Rome through two earlier wars and now faced a third. The city lay in the Gulf of Tunis, close to the modern town. Roman forces came to besiege it. The war that contains the siege is the Third Punic War, and the capital itself was the prize. Ships and walls, rather than an inland plain, defined the ground.',
      what: 'The siege closed in 146 BC, when a Roman assault destroyed Carthage. Scipio Aemilianus is named as the commander of that destruction. The Punic city ceased to stand on the Gulf of Tunis, close to the modern town. Commander, year, and sack belong together. The gulf town did not outlast the assault that ended the Third Punic War between Rome and Carthage on that African shore.',
      consequence: 'With the capital destroyed, the Third Punic War was over and the African coast no longer had a Punic Carthage. The Romans sacked the city in 146 BC and only afterwards refounded a town on the site. Scipio Aemilianus remained the name attached to the destruction. The gulf and the modern neighbour, Tunis, still locate the ground where that Punic city had stood before the sack.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Carthage_(Third_Punic_War)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Carthage', publisher: '1911 Encyclopaedia Britannica' },
    { url: 'https://www.livius.org/articles/place/carthage/', publisher: 'Livius' },
  ],
  story: {
    cause: "During the Third Punic War, Roman legions targeted Carthage. That great port stood beside the Gulf of Tunis.",
    what: "Under Scipio Aemilianus, Roman soldiers levelled Carthage in 146 BC. They wiped out the ancient metropolis.",
    consequence: "Carthage’s Punic era finished, ending the war. Another settlement eventually rose over those ruins.",
  },
};

export const scipioAemilianus: EraFigure = {
  id: 'scipio_aemilianus',
  name: 'Scipio Aemilianus',
  role: 'commander',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia places Carthage a little northeast of Tunis and dates the final assault to early 146 BC, after which the Romans destroyed the city over one week and sold 50,000 prisoners. It says Scipio Aemilianus was appointed commander in Africa in 147 BC. The 1911 article says the Romans destroyed Carthage for the first time in 146 BC, in the Gulf of Tunis, that P. Scipio Africanus the younger dismantled Byrsa that year, and that the destruction of the city was the work of Scipio Aemilianus. Livius says the Romans sacked Carthage in 146 BCE after a Third Punic War, close to modern Tunis, and that they later refounded it. The week, the 50,000, the landing at Utica, and the appointment in 147 are on the Wikipedia page only.',
  story: "Rome’s commander razed Carthage in 146 BC. That act closed the Third Punic War.",
  bio: {
    primary: 'Scipio Aemilianus commanded the Roman destruction of Carthage in 146 BC, at the end of the Third Punic War.',
    secondary: 'Scipio Aemilianus is the Roman named for the fall of Carthage in 146 BC. The city stood on the Gulf of Tunis, and the siege belonged to the Third Punic War. In that year the capital was destroyed. His name stays joined to the sack that ended Punic Carthage.',
    university: 'The commander remembered for the destruction of Carthage is Scipio Aemilianus. He is the Roman attached to the sack of 146 BC, when the Third Punic War closed on the city in the Gulf of Tunis. The capital, close to modern Tunis, was destroyed rather than merely beaten in the field. A later foundation rose on the site, but that was another city’s story. His place in this war is the destruction of the Punic city in 146 BC.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Carthage_(Third_Punic_War)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Carthage', publisher: '1911 Encyclopaedia Britannica' },
  ],
};

const carthage146Place: EraLine = {
  id: 'carthage_146_place',
  name: 'Carthage',
  from: '-146',
  to: '-146',
  domain: 'land',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 146 BC Rome destroyed Carthage, on the Gulf of Tunis, and Scipio Aemilianus is the commander named for that destruction.',
  waypoints: [{ name: 'Carthage', lat: 36.8548083, lng: 10.3309924 }],
  sources: carthage146.sources,
};

export const ecnomus256: EraEvent = {
  id: 'ecnomus_256',
  date: '-256',
  precision: 'year',
  title: 'Rome wins at sea off southern Sicily',
  kind: 'battle',
  fronts: ['mediterranean'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['marcus_atilius_regulus', 'lucius_manlius_vulso', 'hanno_ecnomus', 'hamilcar_ecnomus'],
  note: 'Wikipedia places the interception east of Heraclea Minoa after the Romans left Licata, and says the label Cape Ecnomus is a modern convention not supported by Polybius. Livius places the fight not far from modern Licata, at Ecnomus. Those are not one town, so the fight itself is not pinned. Wikipedia and the Loeb Polybius both send the Carthaginian fleet from Lilybaeum to Heraclea Minoa before the meeting. Wikipedia and the 1911 account of Marsala equate Lilybaeum with Marsala. Both battle accounts print 256 BC, a Roman fleet of 330 ships, a Carthaginian fleet of 350, the consuls Marcus Atilius Regulus and Lucius Manlius, the Carthaginian commanders Hanno and Hamilcar, and a Roman victory that let the fleet continue toward Africa. Crew totals differ and stay out of the account. Wing assignments are in the Livius translation of Polybius only.',
  mapNote: 'The Carthaginian fleet sailed from Lilybaeum, now Marsala, to Heraclea Minoa before meeting Rome’s fleet off the south coast of Sicily in 256 BC.',
  levels: {
    primary: {
      cause: 'In 256 BC Rome sent 330 warships from Sicily toward Africa. Carthage met them with 350 ships off the south coast.',
      what: 'The consuls Marcus Atilius Regulus and Lucius Manlius Vulso beat the Carthaginian fleet, led by Hanno and Hamilcar.',
      consequence: 'Rome won the sea fight, and the fleet sailed on to carry the war into Africa.',
    },
    secondary: {
      cause: 'The First Punic War still centred on Sicily when the republic chose to strike the enemy’s own shore. An armada of 330 decked vessels left the island carrying the army that was meant to land in Africa. Carthage, aware of that plan, placed 350 warships along the southern coast to stop the crossing.',
      what: 'Regulus and his colleague Lucius Manlius led the Roman ships. Hanno and Hamilcar led the Carthaginian ships. The fleets met off the south coast of Sicily in 256 BC. When the fighting ended, the Roman consuls had beaten the Punic commanders, and Carthage had not stopped the crossing.',
      consequence: 'The road to Africa lay open. The expedition went on, while the beaten navy drew back to prepare a later battle in home waters. Sicily was no longer the only coast in danger. Carthage now had to fear a landing on its own ground.',
    },
    university: {
      cause: 'Command of the sea was the prize in 256 BC. Rome fitted out 330 ships, put legionaries aboard, and shaped a course from Sicily toward Carthaginian territory. The African city answered with 350 ships, set on preventing that passage. Both powers understood that a successful crossing would move the danger from the island onto African soil. The fleets therefore had to meet before any landing could begin.',
      what: 'Marcus Atilius Regulus and Lucius Manlius, the consuls, sailed at the head of the Roman force. Hanno and Hamilcar commanded the force sent to intercept them off the south coast of Sicily. The meeting was the battle that would decide whether Rome could cross to Africa. When the day closed, Rome had won a clear success. The Punic interceptors had not turned the armada back.',
      consequence: 'The consuls could rest their crews and continue toward Africa. Carthage had failed to keep the war confined to Sicily. What this day decided is the naval victory itself and the opening of the African coast to a Roman landing. The size of the two fleets, 330 and 350, is why later memory treats the clash as one of the greatest fights of the ancient sea.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cape_Ecnomus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ecnomus-256-bce/', publisher: 'Livius' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/1*.html', publisher: 'Loeb Classical Library' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marsala', publisher: '1911 Encyclopaedia Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Heraclea_Minoa', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "In 256 BC, 330 Roman vessels headed for Africa. Off southern Sicily, 350 Carthaginian craft blocked them.",
    what: "Consuls Regulus and Vulso outfought enemy admirals Hanno and Hamilcar. Roman crews shattered the opposing armada.",
    consequence: "With the ocean clear, Roman ships continued forward. They brought the conflict directly onto African soil.",
  },
};

export const marcusAtiliusRegulus: EraFigure = {
  id: 'marcus_atilius_regulus',
  name: 'Marcus Atilius Regulus',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia and Livius both name him as a consul of 256 BC who commanded the Roman fleet with Lucius Manlius against Hanno and Hamilcar. His later capture in Africa is not the shared account of this battle.',
  story: "In 256 BC this magistrate directed the ships beside his colleague. The African city lost along the island’s south coast.",
  bio: {
    primary: 'Marcus Atilius Regulus, consul in 256 BC, commanded the Roman fleet with Lucius Manlius and defeated Carthage off southern Sicily.',
    secondary: 'Regulus was one of the two consuls of 256 BC, when Rome sent 330 warships from Sicily toward Africa. He and Lucius Manlius led the armada that met 350 Carthaginian ships off the south coast. Hanno and Hamilcar commanded the Punic fleet. The Roman side won, and the expedition was able to continue toward the Carthaginian homeland.',
    university: 'The consul Marcus Atilius Regulus shared this naval command with his colleague Lucius Manlius. Their republic was trying to shift the Punic war from the island onto African soil. The intercepting fleet, under Hanno and Hamilcar, was beaten off the south coast of Sicily. His part in this fight is that consulship, the sea victory of 256 BC, and the opening of the route toward Africa. The expedition could continue once the enemy fleet had been defeated.',
  },
  sources: ecnomus256.sources,
};

export const luciusManliusVulso: EraFigure = {
  id: 'lucius_manlius_vulso',
  name: 'Lucius Manlius Vulso',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia gives him the full name Lucius Manlius Vulso Longus and pairs him with Regulus. Livius names him Lucius Manlius, consul beside Marcus Atilius Regulus, in the leading galleys. The triumph after the battle is on the Wikipedia page only.',
  bio: {
    primary: 'Lucius Manlius Vulso, consul with Regulus in 256 BC, helped command the Roman fleet that defeated Carthage off southern Sicily.',
    secondary: 'Lucius Manlius was the other consul of 256 BC. With Marcus Atilius Regulus he led 330 Roman warships against a Carthaginian fleet of 350, under Hanno and Hamilcar, off the south coast of Sicily. The Roman formation prevailed. The armada could then sail on toward Africa instead of being turned back at the island.',
    university: 'Lucius Manlius Vulso is the colleague named beside Regulus for the great sea fight of 256 BC. The two consuls sailed in the leading galleys of a fleet built to force a crossing from Sicily. Opposite them were the Punic commanders Hanno and Hamilcar. When the action ended, Rome had won. Manlius’s part in the shared story is that joint command and that victory, which left the African coast open to a landing.',
  },
  sources: ecnomus256.sources,
};

export const hannoEcnomus: EraFigure = {
  id: 'hanno_ecnomus',
  name: 'Hanno',
  role: 'commander',
  country: 'Carthage',
  allegiance: 'Carthage',
  note: 'Wikipedia says the Carthaginian fleet was commanded by Hanno and Hamilcar. Livius puts the right wing under the same Hanno who had been worsted near Agrigentum. The Agrigentum detail is Livius only.',
  bio: {
    primary: 'Hanno commanded part of the Carthaginian fleet of 350 ships that Rome defeated off southern Sicily in 256 BC.',
    secondary: 'Hanno was one of the two Punic commanders at the great naval battle of 256 BC. With Hamilcar he led the 350 ships sent to stop a Roman armada of 330 from crossing out of Sicily toward Africa. The consuls Regulus and Lucius Manlius beat that fleet. Hanno’s side lost the day, and the Roman expedition continued.',
    university: 'On the Carthaginian side of this fight, Hanno is named as a commander of the intercepting fleet. The African power had put 350 warships in the path of Rome’s 330, hoping to keep the war from leaving Sicily. He and Hamilcar failed to stop the consuls. The shared record gives him that command and that defeat, after which the enemy could sail on toward Africa.',
  },
  sources: ecnomus256.sources,
};

export const hamilcarEcnomus: EraFigure = {
  id: 'hamilcar_ecnomus',
  name: 'Hamilcar',
  role: 'commander',
  country: 'Carthage',
  allegiance: 'Carthage',
  note: 'Wikipedia names Hamilcar with Hanno in command of the Carthaginian fleet. Livius puts the left wing under Hamilcar, the man who had commanded at Tyndaris. The Tyndaris detail is Livius only. This is not Hamilcar Barca.',
  bio: {
    primary: 'Hamilcar commanded part of the Carthaginian fleet that lost to Regulus and Lucius Manlius off southern Sicily in 256 BC.',
    secondary: 'Hamilcar shared the Punic command with Hanno when Carthage met Rome at sea in 256 BC. Their 350 ships faced 330 Roman warships under the consuls Regulus and Lucius Manlius, off the south coast of Sicily. The Roman side won the battle. The crossing toward Africa, which this fleet had been sent to prevent, went ahead.',
    university: 'Hamilcar is the other Carthaginian leader named for the naval action of 256 BC. Together with Hanno he had the ships that tried to block a Roman passage from Sicily to Africa. The consuls Marcus Atilius Regulus and Lucius Manlius defeated them. What the two accounts agree to give Hamilcar is that command and that loss, not a later campaign. The immediate result was a Roman victory at sea and an open route toward the Punic homeland.',
  },
  sources: ecnomus256.sources,
};

export const agrigentum262: EraEvent = {
  id: 'agrigentum_262',
  date: '-262',
  precision: 'year',
  title: 'Siege of Agrigentum',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['lucius_postumius_megellus', 'quintus_mamilius_vitulus', 'hannibal_agrigentum', 'hanno_ecnomus'],
  note: 'Wikipedia dates the battle to 262 BC, calls the defender Hannibal Gisco, son of Gisgo, and the city modern Agrigento, and says Hanno concentrated at Heraclea Minoa before marching on the siege. Livius puts the siege under the consuls of 262, L. Postumius Megellus and Q. Mamilius Vitulus, with Hannibal defending Acragas, and puts the defeat of Hanno and the fall of the city in 261. The same Livius place article says Hanno used Heraclea Minoa in the war for Acragas, citing Polybius. The Loeb Polybius has Hanno concentrate his troops at Heraclea, then names Lucius Postumius and Quintus Mamilius, the shutting of the Carthaginians within the walls, and Hannibal stealing out by night. The Wikipedia place article gives the Italian name Eraclea Minoa, in the comune of Cattolica Eraclea. Troop numbers, the sale of the population, and the claim that this was the first pitched battle of the war are on the Wikipedia page. The fall year 261 is the Livius chronology. Herbesus is named between the two towns and has no modern name in these accounts.',
  mapNote: 'Hanno brought his relief army from Heraclea Minoa to Agrigentum, now Agrigento, in 262 BC, and Rome took the city after he was beaten.',
  levels: {
    primary: {
      cause: 'In 262 BC, during the First Punic War, Rome and Carthage were fighting in Sicily, and the consuls closed on the city of Agrigentum.',
      what: 'Lucius Postumius Megellus and Quintus Mamilius Vitulus shut Hannibal’s garrison inside the walls, while Hanno brought a relief army up from Africa.',
      consequence: 'Hanno was forced to retreat. Rome occupied Agrigentum, the city now called Agrigento, and Hannibal escaped with the garrison.',
    },
    secondary: {
      cause: 'Carthage had filled a southern Sicilian stronghold with hired soldiers and stores, ready to strike from there. The next pair of Roman magistrates reached the island with their legions, dropped every side task, and drew a ring around that stronghold while the harvest still stood.',
      what: 'Want pressed the men inside and the men outside the ditch. Hannibal, holding the town, signalled that his people could not last. Hanno, the general who had come to save them, at last stood for a fight and was driven back. Under cover of night the garrison commander led his troops out through the Roman lines.',
      consequence: 'The stronghold passed into Roman hands. What the Senate had begun as a Sicilian campaign now looked wider, because so large a Punic city had been taken. The place they occupied is the modern Agrigento, on the south coast of the island.',
    },
    university: {
      cause: 'The war that opened in 264 BC had already put Roman legions on Sicily when 262 BC began. Carthage treated Agrigentum, later Agrigento, as the depot of its island army, the most useful city it still held there. Postumius and Mamilius, the consuls of that year, answered by abandoning the rest of their operations and camping against the walls, so that a blockade, not a raid, would decide who kept the south.',
      what: 'The investment ran on until food failed on both sides of the trench. From within, Hannibal kept calling for rescue as his stores gave out. From Africa, Hanno arrived with the relieving force and, after a long standoff with the besiegers, accepted battle. He lost that fight and fell away. The following night the commander who had stayed in the city got his men clear of the trenches and left the town behind.',
      consequence: 'Occupation followed the flight. A major overseas city, taken in the course of this war, now belonged to Rome, and the defenders who had held it were gone. Later readers meet the same city under the name Agrigento, on the southern shore. The capture did not end the struggle with Carthage, yet it fixed a Roman victory on that Sicilian ground in the consular year of the siege.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Agrigentum', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
    { url: 'https://www.livius.org/articles/place/acragas-agrigento/', publisher: 'Livius' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/1*.html', publisher: 'Loeb Classical Library' },
    { url: 'https://www.livius.org/articles/place/heraclea-minoa/', publisher: 'Livius' },
    { url: 'https://en.wikipedia.org/wiki/Heraclea_Minoa', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "Rome and Carthage battled across Sicily in 262 BC. Two Roman consuls marched to surround Agrigentum.",
    what: "Roman lines trapped Hannibal’s defenders inside. Hanno arrived from Africa with troops to break the siege.",
    consequence: "Hanno withdrew, leaving Rome to seize modern Agrigento. Still, Hannibal slipped away with his soldiers.",
  },
};

export const tunes255: EraEvent = {
  id: 'tunes_255',
  date: '-255',
  precision: 'year',
  title: 'Defeat of Regulus near Tunis',
  kind: 'battle',
  fronts: ['maghreb'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['xanthippus', 'marcus_atilius_regulus'],
  note: 'Wikipedia calls the fight the Battle of the Bagradas River, the ancient name of the Medjerda, and also the Battle of Tunis, and dates it to the spring of 255 BC, with Xanthippus capturing Regulus. Livius, under 255, says Regulus was defeated and captured near Tunes, and the place article equates Tunes with modern Tunis. That place article also prints a spring defeat in 355, which is not the year in the chronology, so 355 is left aside. The Loeb Polybius names Xanthippus of Lacedaemon, the town Tunis, and Regulus among the prisoners. Strengths and the river name Bagradas are not in the Livius chronology. The city marked is Tunis. Regulus already has a life from the sea fight of 256 BC.',
  mapNote: 'Tunis, the modern name of ancient Tunes, is where Xanthippus defeated and captured Marcus Atilius Regulus in 255 BC.',
  levels: {
    primary: {
      cause: 'In 255 BC, during the First Punic War, a Roman army under Marcus Atilius Regulus was still in Africa, near the city of Tunis.',
      what: 'The Spartan Xanthippus led the Carthaginian army and defeated Regulus near Tunis. Regulus was taken prisoner.',
      consequence: 'Rome’s African commander was a captive, and the expedition he had led against Carthage had failed.',
    },
    secondary: {
      cause: 'After the sea fight that opened the way from Sicily, Regulus stayed on with a Roman force in the Carthaginian homeland. He had already beaten a Punic army and seized Tunes, the town beside the capital. Harsh terms then ended any talk of peace, and Carthage handed its remaining soldiers to a Spartan officer.',
      what: 'That officer was Xanthippus. In 255 BC he gave battle near Tunes, which is modern Tunis, and broke the Roman army. Regulus, who got away from the field with a few men, was caught soon afterwards and held as a prisoner.',
      consequence: 'The African landing, which had carried a consul to the edge of Carthage, ended in his captivity. Xanthippus’s victory near Tunis threw the war back towards Sicily. Rome would have to rebuild the campaign that this defeat had undone.',
    },
    university: {
      cause: 'Regulus was the consul left behind when the fleet sailed for home, with orders to keep a foothold in Africa. From that foothold he stormed open towns, sat down before Adys, and then made Tunes his base, within reach of Carthage itself. Peace talks collapsed because the demands he set were too hard for the Punic senate to bear, and a Spartan with experience of war was given the army.',
      what: 'Xanthippus of Lacedaemon drew that army up outside the capital and fought there in the open field. The year was 255 BC, and the ground lay near Tunes, the same city that is now called Tunis. The Roman line failed under his command. Those who fled with their general were overtaken after the rout, and Regulus himself was among the prisoners taken off the field.',
      consequence: 'A consul who had expected to receive the surrender of Carthage left the field as a captive instead. The town he had seized, Tunes, remained the landmark of the defeat, and later ages know it as Tunis. Carthage, spared the peace he had offered, fought on. The long war for Sicily was not finished by this disaster in Africa, and the invasion he had led was over.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Bagradas_River_(255_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
    { url: 'https://www.livius.org/articles/place/tunes/', publisher: 'Livius' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/1*.html', publisher: 'Loeb Classical Library' },
  ],
  story: {
    cause: "Roman soldiers remained on African soil in 255 BC. General Regulus led his expedition close to Tunis.",
    what: "Spartan general Xanthippus guided Carthaginian troops into battle. They crushed the Roman force and captured Regulus.",
    consequence: "With their leader locked up, Rome’s invasion collapsed. Carthage had saved itself from the Roman threat.",
  },
};

export const drepana249: EraEvent = {
  id: 'drepana_249',
  date: '-249',
  precision: 'year',
  title: 'Battle of Drepana',
  kind: 'battle',
  fronts: ['mediterranean'],
  countries: ['Roman Republic', 'Carthage'],
  figures: ['publius_claudius_pulcher', 'adherbal'],
  note: 'Wikipedia places the naval battle in 249 BC off Drepana, modern Trapani, between Adherbal and Publius Claudius Pulcher, and says the Roman fleet sailed by night from the siege of Lilybaeum, modern Marsala. Livius says P. Claudius Pulcher lost the battle off Drepana in 249. The Loeb Polybius has Pulcher leave the siege of Lilybaeum to attack Drepana, and Adherbal lead his ships out at daybreak. The 1911 account of Marsala says the town occupies the site of Lilybaeum. ToposText equates Drepanum with Trapani and says the Romans were defeated by Aderbal near Drepana in the summer of 249 B.C. Ship counts and the night sailing are not in every account.',
  mapNote: 'Drepana, the port now called Trapani, is where Adherbal defeated Publius Claudius Pulcher in 249 BC, after the Roman fleet sailed from Lilybaeum, now Marsala.',
  levels: {
    primary: {
      cause: 'In 249 BC, during the First Punic War, the consul Publius Claudius Pulcher took the Roman fleet from the siege of Lilybaeum to attack Drepana.',
      what: 'Adherbal, who commanded the Carthaginian ships at Drepana, led them out and defeated the Roman fleet off the city.',
      consequence: 'Claudius lost the battle at sea. Drepana, the port now called Trapani, stayed in Carthaginian hands.',
    },
    secondary: {
      cause: 'Rome was already investing Lilybaeum, the last great Punic harbour on Sicily besides Drepana, when fresh crews reached the consular camp. Pulcher judged the moment right to strike the fleet that Adherbal kept in the neighbouring port, and he sailed against it with the ships he had.',
      what: 'At Drepana the Carthaginian commander did not wait to be shut in. He took his galleys out into open water and turned on the Romans, whose line was still tangled from the approach. The fight went against Claudius, and the Roman fleet was beaten.',
      consequence: 'The naval defeat off Drepana was a sharp reverse for Rome in 249 BC. Adherbal’s success left the western port, modern Trapani, in Carthaginian hands. Claudius had lost the fleet action he had begun from the siege of Lilybaeum.',
    },
    university: {
      cause: 'The siege of Lilybaeum had worn down the blockading crews, and Rome sent new oarsmen across to Sicily to fill the ships. Once they arrived, Publius Claudius Pulcher told his officers that Adherbal, the Carthaginian general at Drepana, was unready for a sudden blow. The consul then embarked the fleet and steered for that harbour, hoping to catch the enemy before they could put to sea.',
      what: 'Adherbal was surprised at daybreak and still chose to fight rather than suffer a blockade. He led his ships out past the entering Romans, formed them with the open sea at his back, and outsailed the heavier line. The attackers were still in disorder as they arrived. Claudius, who had come to trap a fleet in port, found his own squadrons pinned against the shore.',
      consequence: 'The Roman fleet, pinned against that shore, was beaten, and the consul who had brought it there had lost. Adherbal kept the harbour he had been attacked in. The place of the fight is ancient Drepana, the modern city of Trapani, on the western tip of Sicily, and the year of the loss was 249 BC, in the same Punic war that had drawn Rome to the island.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Drepana', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius' },
    { url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/1*.html', publisher: 'Loeb Classical Library' },
    { url: 'https://topostext.org/place/380125UDre', publisher: 'ToposText' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marsala', publisher: '1911 Encyclopaedia Britannica' },
  ],
  story: {
    cause: "In 249 BC, Consul Pulcher left the Lilybaeum siege. He sailed his Roman warships to raid Drepana.",
    what: "Carthaginian leader Adherbal sailed out to fight. His crews crushed the Roman attackers off the harbour.",
    consequence: "Pulcher suffered a stinging naval loss. Carthage kept firm hold of modern Trapani.",
  },
};

export const luciusPostumiusMegellus: EraFigure = {
  id: 'lucius_postumius_megellus',
  name: 'Lucius Postumius Megellus',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia gives Lucius Postumius Megellus as a consul who focused his forces on Agrigentum in 262 BC. Livius lists L. Postumius L.f. Megellus among the consuls of 262, who lay siege to Acragas. The Loeb Polybius names Lucius Postumius as the successor who shut the Carthaginians up within the walls. The fall of the city in 261 is the Livius year.',
  bio: {
    primary: 'Lucius Postumius Megellus, consul in 262 BC with Quintus Mamilius Vitulus, led the Roman force that besieged Agrigentum and took the city from Carthage.',
    secondary: 'Postumius shared the consulship of 262 BC with Quintus Mamilius Vitulus while Rome and Carthage fought the First Punic War. The two magistrates brought their legions to Sicily and closed on Agrigentum, the city Hannibal was holding. Hanno’s relief army was beaten, and the place fell. His record for that year is the siege he shared and the capture that ended it.',
    university: 'This consul of 262 BC carried a Roman army against the chief Punic depot on the south coast of Sicily. With his colleague Mamilius he invested Agrigentum, later Agrigento, and kept the ring closed until hunger and a lost relief battle broke the defence. Hannibal, who had commanded inside, got away by night after Hanno was driven off. The walls then belonged to the besiegers. Postumius is named for that investment and for the city it delivered.',
  },
  sources: agrigentum262.sources,
};

export const quintusMamiliusVitulus: EraFigure = {
  id: 'quintus_mamilius_vitulus',
  name: 'Quintus Mamilius Vitulus',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia names Quintus Mamilius Vitulus beside Postumius at Agrigentum. Livius lists Q. Mamilius Q.f. Vitulus as his colleague in 262. The Loeb Polybius calls him Quintus Mamilius. The shared life is that consulship and the siege.',
  bio: {
    primary: 'Quintus Mamilius Vitulus, consul in 262 BC with Lucius Postumius Megellus, joined in the siege that took Agrigentum from Hannibal and Carthage.',
    secondary: 'Mamilius was the other consul of 262 BC. Beside Postumius he led the legions that shut Agrigentum in during the First Punic War. Hannibal held the city for Carthage until Hanno’s attempt to relieve it failed. The town, now Agrigento, was then occupied by Rome. Mamilius’s share is that joint siege and that capture.',
    university: 'The colleague who stood with Postumius before Agrigentum was Quintus Mamilius Vitulus. Their consular year was 262 BC, and the enemy holding the southern city was Hannibal, with Hanno marching to its rescue from Africa. The rescue failed. After the garrison slipped out, Roman soldiers occupied the town later ages call Agrigento. Vitulus’s part is that shared command on the Sicilian campaign, not a separate victory of his own.',
  },
  sources: agrigentum262.sources,
};

export const hannibalAgrigentum: EraFigure = {
  id: 'hannibal_agrigentum',
  name: 'Hannibal',
  role: 'commander',
  country: 'Carthage',
  allegiance: 'Carthage',
  note: 'Wikipedia calls him Hannibal Gisco, son of Gisgo, commander of Agrigentum, and says he escaped after Hanno was forced to retreat. Livius says Acragas was defended by Hannibal. The Loeb Polybius has Hannibal signal from the city and later steal out of Agrigentum by night. Gisco and Gisgo are on the Wikipedia page. This is not the Hannibal who later fought in Italy.',
  bio: {
    primary: 'Hannibal commanded the Carthaginian garrison of Agrigentum in 262 BC, and he escaped when Rome took the city after defeating Hanno.',
    secondary: 'Hannibal was the Punic commander inside Agrigentum when the consuls Postumius and Mamilius began the siege in 262 BC. He held the walls while food ran short and called on Carthage for help. Hanno’s relief army was beaten. Hannibal then led the garrison out by night and got clear, leaving the city to Rome.',
    university: 'The man who kept Agrigentum for Carthage through the long blockade was Hannibal, not the later general of the same name who fought Rome in Italy. In 262 BC he was shut inside by Postumius and Mamilius, signalled for rescue, and watched Hanno’s relieving force lose the battle outside. When that hope failed he took his mercenaries through the Roman lines after dark and abandoned the town. The occupation that followed was Rome’s, and his escape is the end of his command there.',
  },
  sources: agrigentum262.sources,
};

export const xanthippus: EraFigure = {
  id: 'xanthippus',
  name: 'Xanthippus',
  role: 'commander',
  country: 'Carthage',
  allegiance: 'Carthage',
  note: 'Wikipedia calls him a Spartan mercenary general who defeated and captured Regulus in the spring of 255 BC near Tunis. The Loeb Polybius calls him Xanthippus of Lacedaemon, brought up in the Spartan discipline, and puts Regulus among the prisoners. Livius records the defeat and capture near Tunes and does not print the Spartan’s name. The mercenary label and the spring are on the Wikipedia page.',
  story: "A Spartan serving Carthage beat Regulus near Tunis in 255 BC. The consul left as a captive.",
  bio: {
    primary: 'Xanthippus, a Spartan in Carthaginian service, defeated Marcus Atilius Regulus near Tunis in 255 BC and took him prisoner.',
    secondary: 'Xanthippus of Lacedaemon was the soldier to whom Carthage gave its army after Regulus had seized Tunes and refused an easy peace. In 255 BC, near that city, now Tunis, he defeated the Roman force. Regulus was captured. The victory undid the African expedition and is the deed for which this Spartan is named.',
    university: 'A recruiting officer brought this Lacedaemonian to Carthage with a band of hired troops, at the moment when a Roman consul was camped within reach of the capital. Xanthippus told the Punic generals that their earlier losses came from how they had fought, not from want of courage, and they gave him the command. He then beat Regulus near Tunes in 255 BC. The consul who fled the field was caught and held. That battle, beside the city now called Tunis, is his place in the war.',
  },
  sources: tunes255.sources,
};

export const publiusClaudiusPulcher: EraFigure = {
  id: 'publius_claudius_pulcher',
  name: 'Publius Claudius Pulcher',
  role: 'consul',
  country: 'Roman Republic',
  allegiance: 'Roman Republic',
  note: 'Wikipedia names Publius Claudius Pulcher as the Roman commander in 249 BC who sailed from Lilybaeum to Drepana. Livius writes P. Claudius Ap.f. Pulcher and says he lost the battle off Drepana. The Loeb Polybius has the consul call his officers and attack Drepana with the whole fleet. The story of the sacred chickens is not in these shared lines.',
  bio: {
    primary: 'Publius Claudius Pulcher, consul in 249 BC, led the Roman fleet from Lilybaeum to Drepana and lost the naval battle to Adherbal.',
    secondary: 'Pulcher was the consul who, in 249 BC, judged that Adherbal’s ships at Drepana could be surprised. He sailed from the siege of Lilybaeum and attacked. The Carthaginian commander put to sea instead and defeated him. The port is the modern Trapani. The loss was the naval reverse of that consular year.',
    university: 'This Roman consul of 249 BC took the blockading fleet off Lilybaeum and steered it against Drepana, expecting Adherbal to be trapped in harbour. Daybreak showed the Punic crews still able to sail. Adherbal led them out, gained the open water, and defeated the attacking squadrons against the shore. Pulcher had lost the fleet action. The harbour he failed to close is ancient Drepana, today’s Trapani, on the west of Sicily.',
  },
  sources: drepana249.sources,
};

export const adherbal: EraFigure = {
  id: 'adherbal',
  name: 'Adherbal',
  role: 'commander',
  country: 'Carthage',
  allegiance: 'Carthage',
  note: 'Wikipedia names Adherbal as the Carthaginian commander at Drepana. The Loeb Polybius calls him the Carthaginian general who commanded there and led the ships out. ToposText spells him Aderbal and says he defeated the Romans near Drepana in the summer of 249 B.C. Livius does not print his name in the 249 line. Summer is the ToposText detail.',
  bio: {
    primary: 'Adherbal commanded the Carthaginian fleet at Drepana in 249 BC and defeated the Roman consul Publius Claudius Pulcher at sea.',
    secondary: 'Adherbal was the Punic admiral stationed at Drepana, the port now called Trapani, when Pulcher sailed to attack him in 249 BC. He refused to be shut inside the harbour, led his ships out, and beat the Roman fleet. The victory kept that western base in Carthaginian hands.',
    university: 'The general who held Drepana for Carthage met Pulcher’s sudden approach at dawn and chose a sortie over a siege. He put the crews aboard, slipped out of the harbour, and formed his line towards the open sea. The Roman squadrons, still disordered from the entry, were then beaten and largely taken. Adherbal’s reputation at Carthage rested on that boldness. The city of the fight is the modern Trapani.',
  },
  sources: drepana249.sources,
};

export const ANTIQUITY_300_1_EVENTS: EraEvent[] = [
  agrigentum262,
  tunes255,
  drepana249,
  ecnomus256,
  carthage146,
  ipsus301,
  cannae216,
  pydna168,
  carrhae53,
  pharsalus48,
  actium31,
  mylae260,
  panormus250,
  lilybaeum250,
  aegates241,
  sentinum295,
  corinth146,
];

export const ANTIQUITY_300_1_FIGURES: EraFigure[] = [
  luciusPostumiusMegellus,
  quintusMamiliusVitulus,
  hannibalAgrigentum,
  xanthippus,
  publiusClaudiusPulcher,
  adherbal,
  marcusAtiliusRegulus,
  luciusManliusVulso,
  hannoEcnomus,
  hamilcarEcnomus,
  scipioAemilianus,
  antigonusI,
  demetriusI,
  cassander,
  lysimachus,
  seleucusI,
  hannibal,
  perseus,
  marcusCrassus,
  surena,
  juliusCaesar,
  pompey,
  octavian,
  markAntony,
  marcusAgrippa,
  cleopatraVii,
  gaiusDuilius,
  luciusCaeciliusMetellus,
  gaiusLutatiusCatulus,
  publiusDeciusMus,
  quintusFabiusRullianus,
  luciusMummius,
];

const ipsus301Place: EraLine = {
  id: 'ipsus_301_place',
  name: 'Ipsus',
  from: '-301',
  to: '-301',
  domain: 'land',
  mover: 'Diadochi',
  summary:
    'In 301 BC the armies of Lysimachus and Seleucus met the army of Antigonus and his son Demetrius at Ipsus in Phrygia.',
  waypoints: [{ name: 'Ipsus', lat: 38.95, lng: 30.99 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ipsus', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
  ],
};

const agrigentum262March: EraLine = {
  id: 'agrigentum_262_march',
  name: 'Heraclea Minoa to Agrigentum',
  from: '-262',
  to: '-262',
  domain: 'land',
  mover: 'Carthage',
  routeKind: 'march',
  summary: 'In 262 BC Hanno gathered his relief army at Heraclea Minoa, marched on Agrigentum, now Agrigento, and was beaten outside the city.',
  waypoints: [
    { name: 'Eraclea Minoa', lat: 37.3929767, lng: 13.2906854 },
    { name: 'Agrigento', lat: 37.3122991, lng: 13.5746500 },
  ],
  sources: agrigentum262.sources,
};

const lilybaeum250Place: EraLine = {
  id: 'lilybaeum_250_place',
  name: 'Lilybaeum',
  from: '-250',
  to: '-250',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rome',
  summary:
    'Lilybaeum, modern Marsala, held a nine-year Roman siege from 250 to 241 BC and was evacuated under the peace that followed.',
  waypoints: [{ name: 'Marsala', lat: 37.7979221, lng: 12.4342091 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Lilybaeum_(250%E2%80%93241_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/concept/first-punic-war/', publisher: 'Livius.org' },
  ],
};

const panormus250Place: EraLine = {
  id: 'panormus_250_place',
  name: 'Lilybaeum to Panormus',
  from: '-250',
  to: '-250',
  domain: 'land',
  mover: 'Carthage',
  routeKind: 'march',
  summary: 'In 250 BC Hasdrubal marched from Lilybaeum, now Marsala, to Panormus, now Palermo, where Lucius Caecilius Metellus defeated him.',
  waypoints: [
    { name: 'Marsala', lat: 37.7979221, lng: 12.4342091 },
    { name: 'Palermo', lat: 38.1112268, lng: 13.3524434 },
  ],
  sources: panormus250.sources,
};

const tunes255Place: EraLine = {
  id: 'tunes_255_place',
  name: 'Tunes',
  from: '-255',
  to: '-255',
  domain: 'land',
  mover: 'Carthage',
  routeKind: 'site',
  summary: 'In 255 BC Xanthippus defeated Marcus Atilius Regulus near Tunes, the city now called Tunis, and Regulus was captured.',
  waypoints: [{ name: 'Tunis', lat: 36.8002068, lng: 10.1857757 }],
  sources: tunes255.sources,
};

const mylae260Place: EraLine = {
  id: 'mylae_260_place',
  name: 'Mylae',
  from: '-260',
  to: '-260',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In 260 BC the consul Duilius defeated a Carthaginian fleet in the bay of Mylae, the port now called Milazzo.',
  waypoints: [{ name: 'Milazzo', lat: 38.2208049, lng: 15.2415129 }],
  sources: mylae260.sources,
};

const aegates241Place: EraLine = {
  id: 'aegates_241_place',
  name: 'Aegates Islands',
  from: '-241-03-10',
  to: '-241-03-10',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Roman Republic',
  summary: 'In March 241 BC the Roman fleet under Lutatius Catulus defeated Hanno among the Aegates Islands off western Sicily.',
  waypoints: [{ name: 'Aegates Islands', lat: 37.9298278, lng: 12.3019147 }],
  sources: aegates241.sources,
};

const ecnomus256March: EraLine = {
  id: 'ecnomus_256_march',
  name: 'Lilybaeum to Heraclea Minoa',
  from: '-256',
  to: '-256',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Carthage',
  summary: 'In 256 BC the Carthaginian fleet sailed from Lilybaeum, now Marsala, to Heraclea Minoa, and met the Roman fleet off that coast.',
  waypoints: [
    { name: 'Marsala', lat: 37.7979221, lng: 12.4342091 },
    { name: 'Eraclea Minoa', lat: 37.3929767, lng: 13.2906854 },
  ],
  sources: ecnomus256.sources,
};

const drepana249March: EraLine = {
  id: 'drepana_249_march',
  name: 'Lilybaeum to Drepana',
  from: '-249',
  to: '-249',
  domain: 'sea',
  mover: 'Roman Republic',
  routeKind: 'march',
  summary: 'In 249 BC Publius Claudius Pulcher sailed from Lilybaeum, now Marsala, to Drepana, now Trapani, and Adherbal defeated him there.',
  waypoints: [
    { name: 'Marsala', lat: 37.7979221, lng: 12.4342091 },
    { name: 'Trapani', lat: 38.0173961, lng: 12.5160225 },
  ],
  sources: drepana249.sources,
};

export const ANTIQUITY_300_1_LINES: EraLine[] = [
  agrigentum262March,
  panormus250Place,
  lilybaeum250Place,
  tunes255Place,
  mylae260Place,
  aegates241Place,
  ecnomus256March,
  drepana249March,
  carthage146Place,
  ipsus301Place,
  cannae216Place,
  pydna168Place,
  carrhae53Place,
  pharsalus48Place,
  actium31Place,
  sentinum295Place,
  corinth146Place,
];

export const ANTIQUITY_300_1_LINKS: EraLink[] = [
  { lineId: 'agrigentum_262_march', eventId: 'agrigentum_262', at: 0 },
  { lineId: 'agrigentum_262_march', eventId: 'agrigentum_262', at: 1 },
  { lineId: 'panormus_250_place', eventId: 'panormus_250', at: 0 },
  { lineId: 'panormus_250_place', eventId: 'panormus_250', at: 1 },
  { lineId: 'lilybaeum_250_place', eventId: 'lilybaeum_250', at: 0 },
  { lineId: 'tunes_255_place', eventId: 'tunes_255', at: 0 },
  { lineId: 'mylae_260_place', eventId: 'mylae_260', at: 0 },
  { lineId: 'aegates_241_place', eventId: 'aegates_241', at: 0 },
  { lineId: 'ecnomus_256_march', eventId: 'ecnomus_256', at: 0 },
  { lineId: 'ecnomus_256_march', eventId: 'ecnomus_256', at: 1 },
  { lineId: 'drepana_249_march', eventId: 'drepana_249', at: 0 },
  { lineId: 'drepana_249_march', eventId: 'drepana_249', at: 1 },
  { lineId: 'carthage_146_place', eventId: 'carthage_146', at: 0 },
  { lineId: 'ipsus_301_place', eventId: 'ipsus_301', at: 0 },
  { lineId: 'cannae_216_place', eventId: 'cannae_216', at: 0 },
  { lineId: 'pydna_168_place', eventId: 'pydna_168', at: 0 },
  { lineId: 'carrhae_53_place', eventId: 'carrhae_53', at: 0 },
  { lineId: 'pharsalus_48_place', eventId: 'pharsalus_48', at: 0 },
  { lineId: 'dyrrhachium_48_march', eventId: 'pharsalus_48', at: 1 },
  { lineId: 'actium_31_place', eventId: 'actium_31', at: 0 },
  { lineId: 'sentinum_295_place', eventId: 'sentinum_295', at: 0 },
  { lineId: 'corinth_146_place', eventId: 'corinth_146', at: 0 },
];
