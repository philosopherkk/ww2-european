import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const qarqar853: EraEvent = {
  id: 'qarqar_853',
  date: '-853',
  precision: 'year',
  title: 'Battle of Qarqar',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Assyria', 'Hamath', 'Damascus', 'Israel'],
  figures: ['shalmaneser_iii', 'ahab_israel', 'hadadezer'],
  note: "The battle is dated to 853 BC. Year 5 of Shalmaneser III is also written as April 854–853 BC, so the season touches 854. The Kurkh Stela names Ahab of Israel. Hadadezer, also Adad-idri, and Irhuleni of Hamath lead the allies in a list that says eleven kings and also heads the league as twelve. Contingent totals are not repeated as agreed strengths, and casualties are unknown. Later campaigns in 845 and 841 show why a tactical claim did not end Syrian independence in 853.",
  mapNote: 'Both accounts give the same ordered march: Shalmaneser III left Nineveh, reached Aleppo on the way, and fought at Qarqar on the plain of the Orontes, so the card sits at Qarqar.',
  levels: {
    primary: {
      cause: "In 853 BC Shalmaneser III of Assyria marched against the west, and the Syrian kingdoms stood together to stop him.",
      what: "They fought at the town of Qarqar. Ahab, king of Israel, was in the allied host, and the Kurkh Stela names him there.",
      consequence: "The field did not turn Hamath, Damascus, or Israel into Assyrian provinces in that year.",
    },
    secondary: {
      cause: "Shalmaneser III campaigned constantly against the city-states of the west. In 857 BC he reached the Amanus mountains and the Mediterranean, and the next year he planted Assyrian settlers there. Far from calming the region, the plantation drove the remaining kingdoms into a defensive league. The Kurkh Stela, principal witness for these seasons, also mentions a rebel, Giammu, in the Balikh valley.",
      what: "In 853 BC he met the league at Qarqar. The narrative counts eleven kings, led by Hadadezer of Damascus, called Adad-idri and perhaps Ben-hadad II, and by Irhuleni of Hamath, with Ahab of Israel beside them. Ammon, Gindibu’s Arab riders, Arwad, Que, and other coastal rulers fill the roll. The stela is famous because it records Ahab.",
      consequence: "A clear Assyrian success on the day would still have failed the political test. He had to return through the following decade, engaging Hadadezer six times, with Irhuleni of Hamath beside Damascus at least twice. Ahab died soon afterwards in an unrelated fight. Hadadezer held his throne until at least 841 BC. Whoever had the tactical edge, the coalition had won the strategic round.",
    },
    university: {
      cause: "Western policy under this Assyrian monarch made a coalition rational. After the Amanus and the sea in 857, and a settler plantation in the following year, polities that had stayed independent combined rather than wait for annexation one by one. The Kurkh Stela is the dossier’s centre of gravity, and its fame in biblical history is the appearance of an Israelite ruler inside an Assyrian annal. A certain Giammu on the Balikh may mark trouble inside Assyrian-held country. It is not proven that the western league stirred him. The royal answer was nonetheless to force a pitched encounter and demonstrate mastery.",
      what: "The 853 encounter was a roll-call battle. Prose speaks of eleven kings; the heading of the league counts twelve, among them Hamath, Israel, Aram-Damascus, Ammon, Arabs, Arwad, Que, Irqanata, and Shianu. Named figures include Irhuleni, Ahab, Hadadezer, Baasa of Ammon, Gindibu of Qedar, Matinu-Baal of Arwad, Kate of Que, and Adunu-Baal of Shianu. The year-5 label runs from April 854 into 853, which is why the season can be filed against either calendar edge, though 853 is the year given for the fighting. Casualties are unknown. Modern totals for chariots and infantry compiled from the contingent list are not repeated here as a second tradition’s census.",
      consequence: "Tactical laurels are disputed and perhaps secondary. The need for later Syrian expeditions, six meetings with the Damascene king and at least two in which Hamath still stood with him, shows that 853 did not deliver conquest. Coalition influence even reached toward Carchemish and Arpad. A further clash in 845, and then the campaign of 841 against an isolated Hazael, are what finally broke the league. Tribute from Sidon, Tyre, and Israel in 841, and from Byblos three years later, marks that later collapse. Qarqar was not decisive. In retrospect it opened the long decline of independent Syria, with Assyrian predominance lasting about two centuries, while the rulers who fought in 853 kept their crowns.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Qarqar",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/",
      publisher: "Livius.org",
    },
  ],
  story: {
    cause: "A mighty eastern ruler brought soldiers toward a river. Nearby rulers banded together.",
    what: "Clashing happened beside a little settlement. Two famous leaders shared one battle line.",
    consequence: "The quarrel kept going. Those three lands stayed free kingdoms that season.",
  },
};

export const shalmaneserIii: EraFigure = {
  id: 'shalmaneser_iii',
  name: 'Shalmaneser III',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'One account writes Shalmaneser. The other writes Šalmaneser. Both place him at Qarqar in 853 BCE. A reign of 859–824 BCE is printed in only one of them, so it is not given here.',
  story: "Assyria’s ruler met a western royal league at Qarqar in 853 BCE. That clash left the struggle unfinished.",
  bio: {
    primary: 'Shalmaneser III was king of Assyria. In 853 BCE he fought a league of western kings at the town of Qarqar, and that battle did not end the war.',
    secondary: 'Shalmaneser III ruled Assyria and led the host that met a western league at Qarqar in 853 BCE. One account writes his name with an ordinary S and calls the result inconclusive. The other writes Šalmaneser and says his own inscription claims a great killing, while later fighting shows the league was not broken. The life they share is the king who fought that battle in 853.',
    university: 'Shalmaneser III is the Assyrian king both accounts place at Qarqar in 853 BCE. A battle narrative has him meet Hadadezer of Damascus, Ahab of Israel, and other kings, and it refuses a final Assyrian gain. A reading of the Kurkh stela has him leave home in the spring of that year, enter Hamath, and fight at a town on the Orontes, then argues that he had to campaign against the same league again. The stela’s casualty boast is not adopted, because a later copy of his annals changes the number. A different eponym list, mentioned in only one account, would date the day to 854 BCE, so that year is left out. The life is his command at Qarqar in 853 and a war that outlasted the battle.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Qarqar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/',
      publisher: 'Livius',
    },
  ],
};

export const ahabIsrael: EraFigure = {
  id: 'ahab_israel',
  name: 'Ahab',
  role: 'King of Israel',
  country: 'Israel',
  allegiance: 'Israel',
  note: 'Both accounts name him king of Israel at Qarqar and give him 2,000 chariots and 10,000 men. No other year of his reign is printed by both.',
  bio: {
    primary: 'Ahab was king of Israel. In 853 BCE he fought at Qarqar with 2,000 chariots and 10,000 men in the league against Assyria.',
    secondary: 'Ahab ruled Israel and sent a contingent to Qarqar in 853 BCE. Both accounts give that contingent 2,000 chariots and 10,000 men, and both place him beside the king of Damascus in the league facing Shalmaneser III. One calls him Ahab of Israel. The other calls him Ahab the Israelite. The life they share is that king and that contingent at Qarqar.',
    university: 'Ahab is the king of Israel named by both accounts among the western rulers who faced Shalmaneser III at Qarqar in 853 BCE. Each gives him 2,000 chariots and 10,000 men, a figure taken from the Assyrian inscription and printed alike, so it is kept. One account lists him with Hadadezer of Damascus in a league of eleven kings. The other lists him with Hadad-Ezer of Damascus among the contingents on the Kurkh stela. No birth, no death, and no other campaign of his are dated by both, so none is added. The life supported here is his place in that league, with that force, at Qarqar in 853.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Qarqar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/',
      publisher: 'Livius',
    },
  ],
};

export const hadadezer: EraFigure = {
  id: 'hadadezer',
  name: 'Hadadezer',
  role: 'King of Damascus',
  country: 'Damascus',
  allegiance: 'Damascus',
  note: 'One account writes Hadadezer of Aram-Damascus. The other writes Hadad-Ezer of Damascus. Both place him with the league at Qarqar in 853 BCE.',
  bio: {
    primary: 'Hadadezer was king of Damascus. In 853 BCE he stood with the western league that fought Shalmaneser III at Qarqar.',
    secondary: 'Hadadezer ruled Damascus and was a leader of the kings who met Assyria at Qarqar in 853 BCE. One account writes Hadadezer and links him with Aram-Damascus. The other writes Hadad-Ezer and calls him king of Damascus, listing his chariots and men on the same inscription that names Ahab. The spelling differs. The life they share is the Damascus king in that league.',
    university: 'The king of Damascus who fought at Qarqar in 853 BCE is named in both accounts, though not with the same spelling. A battle narrative writes Hadadezer, calls his realm Aram-Damascus, and sets him at the head of the league with Ahab of Israel. A study of the Kurkh stela writes Hadad-Ezer, also Arad-idri, and counts him among the allied contingents Shalmaneser III faced on the Orontes. Troop numbers attached to him are not the same story in both, so they are omitted. No reign-years are printed together. The life is his command in the league that met Assyria at Qarqar in 853.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Qarqar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/',
      publisher: 'Livius',
    },
  ],
};

export const samaria720: EraEvent = {
  id: 'samaria_720',
  date: '-720',
  precision: 'year',
  title: 'Fall of Samaria',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Assyria', 'Israel'],
  figures: [],
  note: "The life of Sargon II dates the close of the siege of Samaria to 720 BCE, after he defeated a Syrian league that included Damascus and Samaria and burned the fortress of Karkar. The city’s upper class was deported and Israel became an Assyrian province. No strength or casualty total is given. His letter to the god Ashur belongs to the Urartian campaign of 714 BCE. The article on the later Assyrian attack on Jerusalem lists Sargon’s wars and does not narrate Samaria.",
  mapNote:
    'The point is at Sebastia, the West Bank village that stands above the mound of ancient Samaria; the two accounts name Samaria itself as the Israelite capital taken in 720 BCE.',
  levels: {
    primary: {
      cause: "Sargon II of Assyria met a Syrian rising that linked Damascus with Samaria, the capital of Israel, where his soldiers were already camped outside the walls.",
      what: "In 720 BCE he smashed that league, burned the fort called Karkar, and finished the long siege, marching the leading families out of Samaria.",
      consequence: "Israel no longer had a king of its own. Assyria kept the land as a province, with the old capital under imperial officers.",
    },
    secondary: {
      cause: "When Sargon took the throne in 721 BCE the western highlands were not quiet. Damascus and the Israelite royal city had joined one defiant league, and a blockade that had already lasted through more than one reign still sat beneath Samaria’s walls, useless until the allies in the plain were broken.",
      what: "The western war of 720 BCE therefore had two targets. After the league collapsed, Karkar went up in flames, and the investment of the highland capital was closed at last. Deportation, rather than a fresh client prince, stripped out the households that had run palace and sanctuary.",
      consequence: "Annexation followed at once. Israel was entered on the provincial roll instead of being left as a sworn vassal that might rebel under the next heir. Within two years the same crown absorbed Carchemish, in 717 and again in 716 BCE, so the highland victory opened a short run of incorporations.",
    },
    university: {
      cause: "A new Sargonid reign had to prove that oaths sworn to the dead king still bound the Levant. The coalition of the year 720, joining the Damascene plain to the Israelite highlands, was the test. Until those partners were scattered, troops already lodged against the royal city could not convert a weary blockade into a change of sovereignty, and every other western client would read delay as weakness.",
      what: "Ending the blockade and uprooting the civic elite were one constitutional stroke, not two separate punishments. Fire at Karkar announced what happened to a fortress of the league. Emptying the highland capital of its upper rank announced what happened to a kingdom that had bet on the league. No tally of the column, and no roll of the dead, is stated, so the human scale stays unknown. The political scale does not: native kingship ceased, and the territory was administered as a province.",
      consequence: "Provincial rule was sterner than tribute. A vassal dynasty could change its mind when a new emperor was crowned. A province was staffed from the imperial centre and sent no embassy of its own. The same logic soon crossed the Euphrates at Carchemish. Later readers sometimes fold this western season into the Urartian operations recounted in the letter to the god Ashur, yet that dispatch belongs to 714 BCE and to a mountain front, not to the hill country where Israel lost its independence.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Assyrian_siege_of_Jerusalem",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261111160523/https://www.britannica.com/biography/Sargon-II",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Soldiers from a far empire arrived. They hoped to close a long blockade around a hilltop stronghold.",
    what: "That blockade finished. Inhabitants were led off after the walls gave way.",
    consequence: "The hilltop realm vanished. Foreign masters now owned the fallen stronghold.",
  },
};

export const jerusalem701: EraEvent = {
  id: 'jerusalem_701',
  date: '-701',
  precision: 'year',
  title: 'Assyrian siege of Jerusalem',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Assyria', 'Judah'],
  figures: ['sennacherib'],
  note: "The siege is placed in 701 BCE. The Jerusalem article calls the result inconclusive, because both sides claimed victory, and it gives 185,000 only as the biblical toll of killed, imprisoned or injured. Henry W. F. Saggs writes that Jerusalem was besieged and spared on payment of a heavy indemnity. He suggests that Herodotus’ story of mice eating the Assyrian bowstrings, and the destroying angel in 2 Kings 19:35, may reflect plague during the Palestinian campaign. Lachish, besieged in the same season, is a separate action.",
  mapNote: 'Jerusalem, capital of Judah, was besieged by Sennacherib in 701 BCE. The city was not captured.',
  levels: {
    primary: {
      cause: "In 701 BCE a rebellion in Palestine, encouraged from Egypt, brought Sennacherib of Assyria west to punish the towns that had risen against him.",
      what: "His high officers stood before Jerusalem and demanded its surrender. King Hezekiah held the city, and the Assyrian host never broke in.",
      consequence: "Jerusalem remained a city of Judah. The season ended with the capital still standing, so each side could say it had won.",
    },
    secondary: {
      cause: "The Palestinian rising of 701 BCE drew strength from Egypt and from the Babylonian prince Merodach-Baladan, whose embassy to Hezekiah is remembered in the books of Kings and Isaiah. Sennacherib answered by backing loyal vassals and by taking rebel towns, while the royal seat of Judah was shut in rather than ignored.",
      what: "Opposite Hezekiah stood the Rabshakeh, the Rabsaris and the Tartan, with Eliakim, Yoah and Shebna speaking for the palace. The blockade did not become a storm. Hebrew memory later told of a vast Assyrian loss, a figure of 185,000, but the walls were not breached and the king of Judah was not dragged out.",
      consequence: "Hezekiah kept his throne inside an uncaptured capital. Survival had a price in a heavy payment, and the outcome is still best called inconclusive: Assyria had chastised the wider revolt, yet it left the one city that mattered to Judah in Judean hands.",
    },
    university: {
      cause: "The revolt sits where Egyptian military patronage met Babylonian diplomacy. Henry W. F. Saggs reads the embassy of Merodach-Baladan, the episode told in 2 Kings and Isaiah, as the likely spark, with Egypt as the patron that made defiance thinkable. Sennacherib’s reply was selective. Clients who stayed loyal were upheld. Towns that had gone over were reduced. The Davidic capital was isolated and summoned to submit, a siege of nerve as much as of engineering.",
      what: "Sending the Rabshakeh, the Rabsaris and the Tartan, rather than leading the breach himself, let the emperor negotiate from Lachish’s neighbourhood without staking his person on that assault. Herodotus’ tale of field-mice gnawing bowstrings and quivers before an Egyptian adventure, and the Hebrew story of a destroying angel in 2 Kings 19:35, are treated by Saggs as possible memories of plague in that same season. Neither is an Assyrian body-count. The number 185,000 belongs to the biblical telling. Byron’s poem later fixed the angel in English verse. It decides nothing about the wall.",
      consequence: "What changed in Judah was room for manoeuvre, not the identity of the city. The capital was spared, on Saggs’s reading after a heavy indemnity, and the tradition that calls the finish inconclusive is the honest one: Hezekiah still ruled inside Jerusalem, while Assyria could claim that the revolt had been punished and the wider land brought to heel. A delivery that was not a capture became, in later scripture and in English poetry, a deliverance. The military fact is narrower. The city did not fall.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Assyrian_siege_of_Jerusalem",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261103122222/https://www.britannica.com/biography/Sennacherib",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Folks rose up in the southern realm. A fierce ruler brought fighters there.",
    what: "He ringed the palace town. The ring ended early, and nobody seized it.",
    consequence: "The palace town stayed standing. His march home left the chief place unconquered.",
  },
};

export const sennacherib: EraFigure = {
  id: 'sennacherib',
  name: 'Sennacherib',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'Both accounts make him king of Assyria from 705 to 681 BCE. One dates his death to 20 October 681 BC and calls it an assassination. The other dates the death to January 681 BCE. The day and the manner are not shared, so only the year 681 is kept. Both place the siege of Jerusalem in 701 BCE.',
  story: 'Assyria’s ruler invested the holy city in 701 BCE. The walls held, and he never took it.',
  bio: {
    primary: 'Sennacherib was king of Assyria from 705 to 681 BCE. In 701 BCE he besieged Jerusalem and did not capture the city.',
    secondary: 'Sennacherib ruled Assyria from 705 until his death in 681 BCE. In 701 BCE he campaigned in the west and besieged Jerusalem, the capital of Judah, without taking it. One account calls that siege aborted. The other says the city was spared while other rebel cities were taken. A payment, and the month of his death, are not printed alike, so they are omitted. The life they share is the reign from 705 to 681 and the siege of 701.',
    university: 'Sennacherib is the Assyrian king both accounts date from 705 to 681 BCE and both place before Jerusalem in 701. A life of the reign says he died in 681 and that in 701 he answered a Palestinian rebellion, taking rebel cities but sparing Jerusalem after a siege. A siege narrative says he carried out an aborted siege of the Judahite capital in 701 and did not capture it. One dates the death to 20 October and calls it assassination. The other puts the death in January. Those details conflict, so the life keeps only the year 681. The public career they share is the kingship from 705 to 681 and the failure to take Jerusalem in 701.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sennacherib', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261103122222/https://www.britannica.com/biography/Sennacherib',
      publisher: 'Britannica',
    },
  ],
};

export const thebes663: EraEvent = {
  id: 'thebes_663',
  date: '-663',
  precision: 'year',
  title: 'Sack of Thebes',
  kind: 'siege',
  fronts: ['africa'],
  countries: ['Assyria', 'Egypt'],
  figures: ['ashurbanipal', 'tantamani'],
  note: "The sack of Thebes is dated to 663 BCE under Ashurbanipal. The place article adds that Saite governors, vassals of Assyria, rebuilt the city, which never fully recovered, and it sets Homer’s hundred-gated Thebes against the village Strabo later saw. The sack article names Tantamani, his fortifying march through Thebes in 664 BCE, the killing of Necho I at Memphis in April 663, and Psamtik’s flight toward Assyria, and it says the plunderer failed to make his hold on Thebes last.",
  mapNote: 'Thebes was the Egyptian royal city whose ruins lie within modern Luxor. Assyria sacked it in 663 BCE.',
  levels: {
    primary: {
      cause: "Ashurbanipal, king of Assyria, was at war in Egypt with the Kushite dynasty that still held the great cities of the south.",
      what: "In 663 BCE his soldiers sacked Thebes. They plundered the royal city and carried off its wealth.",
      consequence: "Thebes had been looted by an army from Assyria. Governors loyal to that empire rebuilt what they could, but the city never stood as high again.",
    },
    secondary: {
      cause: "Kushite kings of the Twenty-fifth Dynasty still treated Upper Egypt as theirs after Assyria had already reached the Delta. Ashurbanipal’s war was meant to finish that rivalry, and Thebes, rich in temples, was the southern prize that proved how far an army from the Tigris could go.",
      what: "The sack came in 663 BCE. Assyrian troops plundered the city while the Kushite court was the declared enemy. The blow did not plant a garrison that stayed. What it did was strip a sacred capital whose fame, for Greek listeners, Homer had already set in the phrase hundred-gated Thebes.",
      consequence: "Saite governors, holding Egypt as vassals of Assyria, raised the buildings again. Recovery of walls was not recovery of rank. In Strabo’s day the place had shrunk toward a village that travellers visited for the old temples. Loot, not a new imperial capital on the Nile, was the lasting Assyrian mark.",
    },
    university: {
      cause: "Thebes fell near the end of a struggle over who might wear an Egyptian crown: Kushite kings pushing north, Assyria answering from the Delta, and local dynasts learning to live as clients. The immediate occasion was Ashurbanipal’s campaign against the Twenty-fifth Dynasty. A southern capital that could still host a Kushite restoration was incompatible with the claim, won at Memphis a few years earlier, that a Mesopotamian king was also king of Egypt. The sack was the argument carried upriver.",
      what: "In 663 BCE the city was plundered. The sack narrative names the Kushite opponent Tantamani, traces his dash north through Napata, Elephantine, Thebes and Heliopolis in 664, and has him kill Necho I outside Memphis in April 663 before Ashurbanipal’s counter-stroke emptied Thebes. Those marching details are fuller than the short tradition, which is content to say that Ashurbanipal’s Assyrians sacked the city in 663 and that Saite vassals rebuilt it. Both leave the same scar. Occupation was not made permanent. The Assyrian presence failed to bed itself in the south.",
      consequence: "Material rebirth under the Saite governors, explicitly as vassals, disguises a political demotion. Homer’s hundred gates had stood for wealth beyond ordinary cities. Strabo, writing between the late first century BCE and the early first century CE, found a village of temple tourists. The distance between those two pictures is the real consequence of 663: Thebes remained holy ground, and it ceased to be a seat from which Kush or a native pharaoh could defy the powers of the north. Later memory kept the temples. It did not restore the power that the sack had broken.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Sack_of_Thebes",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261015235632/https://www.britannica.com/place/Thebes-ancient-Egypt",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A far-off monarch brought fighters toward the Nile. He came to face a southern ruler.",
    what: "His men looted a rich upriver town during that season.",
    consequence: "Treasures vanished from the looted place. The invaders had touched deep upriver riches.",
  },
};

export const ashurbanipal: EraFigure = {
  id: 'ashurbanipal',
  name: 'Ashurbanipal',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'Both accounts name him as the Assyrian king whose forces sacked Thebes in 663 BCE. A reign of 668–627 BCE is printed in only one life, so it is not given here.',
  story: 'His soldiers looted Thebes, Egypt’s royal seat, during 663.',
  bio: {
    primary: 'Ashurbanipal was king of Assyria. In 663 BCE his army sacked Thebes, a royal city of Egypt, and plundered it.',
    secondary: 'Ashurbanipal ruled Assyria and sent the army that sacked Thebes in 663 BCE. One account sets the sack in his war with the Kushite king Tantamani. The other writes that opponent as Tanutamon and places the sack in an intervention of 664–663 that also took Memphis. The year both print is 663. The life they share is the king who sacked Thebes.',
    university: 'Ashurbanipal is the Assyrian king both accounts credit with the sack of Thebes in 663 BCE. A narrative of the sack says the Neo-Assyrian army under him took the city while Tantamani held the Kushite dynasty in Egypt. His own life says an intervention in 664–663 seized Memphis and sacked Thebes, naming the Kushite king Tanutamon, also Tandamane. The longer span is not substituted for 663, which both pages print for the sack. A reign from 668 to 627 appears in only one life, so it is omitted. The life recorded here is his kingship and the sack of Thebes in 663.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Thebes', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261015235632/https://www.britannica.com/place/Thebes-ancient-Egypt',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Thebes,_Egypt', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260907125217/https://www.britannica.com/biography/Ashurbanipal',
      publisher: 'Britannica',
    },
  ],
};

export const tantamani: EraFigure = {
  id: 'tantamani',
  name: 'Tantamani',
  role: 'Kushite king of Egypt',
  country: 'Egypt',
  allegiance: 'Kush',
  note: 'One account writes Tantamani. The other writes Tanutamon, also Tandamane. Both make him the Kushite king against whom Assyria sacked Thebes in 663 BCE.',
  bio: {
    primary: 'Tantamani was the Kushite king in Egypt when Ashurbanipal’s Assyrians sacked Thebes in 663 BCE. He is also written Tanutamon.',
    secondary: 'Tantamani was the Kushite ruler of Egypt in the war that reached Thebes. One account writes Tantamani and says Ashurbanipal sacked the city in 663 BCE while fighting him. The other writes Tanutamon, also Tandamane, and says the sack fell in an Assyrian intervention of 664–663. The life they share is the Kushite king who lost Thebes in 663.',
    university: 'The Kushite king facing Assyria at the sack of Thebes is named in both accounts, under two spellings. A sack narrative writes Tantamani, places him over the Twenty-fifth Dynasty, and dates Ashurbanipal’s capture of Thebes to 663 BCE. A life of the Assyrian king writes Tanutamon, also Tandamane, and sets the sack of Thebes inside an intervention of 664–663 that also took Memphis. No birth and no death are dated by both, so none is stated. The spelling in this life is Tantamani, with Tanutamon recorded beside it. What the pages share is his kingship in Egypt when Thebes was sacked in 663.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Thebes', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261015235632/https://www.britannica.com/place/Thebes-ancient-Egypt',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Thebes,_Egypt', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260907125217/https://www.britannica.com/biography/Ashurbanipal',
      publisher: 'Britannica',
    },
  ],
};

export const nineveh612: EraEvent = {
  id: 'nineveh_612',
  date: '-612',
  precision: 'year',
  title: 'Fall of Nineveh',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Media', 'Babylonia', 'Assyria'],
  figures: ['cyaxares', 'nabopolassar'],
  note: "Nineveh fell in 612 BCE to the Medes and the Babylonians. The life of Cyaxares says the Medes occupied and sacked it, after taking Ashur in 614. A Companion to Assyria describes a two-month siege. Encyclopaedia Iranica describes three months and a storm in August, with the Medes doing most of the work. The battle record dates the action from May to 10 August 612 BCE and marks Sinsharishkun as killed. No casualty total is shared.",
  mapNote: 'Nineveh, Assyria’s capital, is the city a battle account places in modern Mosul. The Medes and Babylonians took it in 612 BCE.',
  levels: {
    primary: {
      cause: "After Ashur had fallen, Cyaxares of Media and the Babylonian king Nabopolassar brought their armies against Nineveh, the city from which Assyria was ruled.",
      what: "In 612 BCE the allies besieged that capital, broke in, and sacked it. The Median share of the assault was the larger one.",
      consequence: "Nineveh, seat of the Assyrian kings, was occupied and destroyed as a capital. The empire’s heart had been torn out.",
    },
    secondary: {
      cause: "Cyaxares had already reopened the Assyrian war and, in 614 BCE, had taken the holy city of Ashur. Nabopolassar’s Babylonians, after a decade of pushing imperial garrisons out of their own land, now had a partner willing to attack the capital itself. Nineveh was no longer a distant threat. It was the last great seat that could organise a return.",
      what: "The joint host closed on the city in 612 BCE. How many months the works lasted is disputed: a companion history of Assyria says two, and Encyclopaedia Iranica says three, ending when Medes and Babylonians stormed the town in August. Iranica gives the Medes the chief role in the downfall. Cyaxares’ own tradition is content to say that his people occupied and sacked the place.",
      consequence: "With the capital gone, Assyrian kingship lost the city that had anchored it. The battle tradition dates the crisis from May to 10 August 612 BCE and records King Sinsharishkun among the dead. What remains above argument is the political fact those details serve: Median and Babylonian arms together put an end to Nineveh as an imperial seat.",
    },
    university: {
      cause: "Nineveh’s fall was the second stroke of a Median-Babylonian partnership, not an isolated storm. The holy city had gone in 614 BCE. The capital was the logical sequel once Cyaxares, having reformed Media into spearmen, bowmen and cavalry, was willing to stay in the field, and once Nabopolassar no longer feared an Assyrian counter-march through the border he had spent a decade clearing. Alliance changed the war’s aim from survival to the capture of the enemy’s throne-city.",
      what: "Chronology inside the year is where the authorities part. The battle is dated across May to 10 August 612 BCE. A Companion to Assyria compresses the crisis into a siege of two months before Babylonian and Median troops conquered the city, and calls that conquest the decisive blow. Encyclopaedia Iranica lengthens the leaguer to three months and places the storm in August, insisting that the greater part belonged to the Medes. Ctesias’ later Greek account of the fall is a further literary layer, not a third calendar. Cyaxares’ biographical tradition omits the count of months and keeps the verbs occupy and sack.",
      consequence: "However long the ditches were open, the constitutional result is stable. Assyria lost the capital from which its last kings had answered Babylon and Media. Sinsharishkun’s death, marked on the battle record, fits a city taken by assault rather than handed over by treaty, but it is not what the Iranian notice or the Median biography chooses to stress. They stress the Median arm. The empire that remained after August 612 was a remnant, important still at places such as Harran, but no longer a power ruling from Nineveh.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Nineveh_(612_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A highland monarch arrived outside a huge walled home. River friends came too.",
    what: "Together they ringed it, smashed the walls, and set the place ablaze.",
    consequence: "The huge home was ruined. Rulers no longer sat there.",
  },
};

export const cyaxares: EraFigure = {
  id: 'cyaxares',
  name: 'Cyaxares',
  role: 'King of the Medes',
  country: 'Media',
  allegiance: 'Media',
  note: 'Both accounts name him king of the Medes and place his army at the sack of Nineveh in 612 BCE. Reign years are not printed by both, so none is given.',
  story: "The Median ruler’s host joined Babylon’s men in 612 BCE. Together they seized Assyria’s capital, Nineveh.",
  bio: {
    primary: 'Cyaxares was king of the Medes. In 612 BCE his army joined the Babylonians and took Nineveh, the capital of Assyria.',
    secondary: 'Cyaxares ruled the Medes and led them against Nineveh in 612 BCE. One account says the Babylonians camped with him and that the city was then stormed and burned. His life says that in 612 the Medes occupied and sacked Nineveh. A history of the city names the Medes among those who destroyed it. The life they share is the Median king at that sack.',
    university: 'Cyaxares is the Median king both a battle narrative and his own life place at Nineveh in 612 BCE. The narrative says the Babylonians joined him, encamped against the city, broke in, and burned it. The life says he renewed the Assyrian war, that the Medes took Ashur in 614, and that in 612 they occupied and sacked Nineveh. The Ashur campaign is not required for the later sack, and it is not copied as part of every account. A city history adds the Medes to the coalition that destroyed Nineveh in 612, without a separate biography. No birth and no death are dated alike, so neither is stated. The life is his kingship of the Medes and the sack of Nineveh in 612.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nineveh_(612_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares',
      publisher: 'Britannica',
    },
    {
      url: 'https://web.archive.org/web/20261111092824/https://www.worldhistory.org/nineveh/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const nabopolassar: EraFigure = {
  id: 'nabopolassar',
  name: 'Nabopolassar',
  role: 'King of Babylon',
  country: 'Babylonia',
  allegiance: 'Babylonia',
  note: 'One account lists him among the commanders at Nineveh in 612 BCE. Another writes Nabopolasser and says the Medes and Babylonians stormed Nineveh in 612. The spelling without the final a is kept only as a variant.',
  story: "Babylon’s ruler sent his host with the Medes. In 612 BCE they broke into Nineveh, Assyria’s capital.",
  bio: {
    primary: 'Nabopolassar was king of Babylon. In 612 BCE Babylonian forces and the Medes stormed Nineveh, the Assyrian capital.',
    secondary: 'Nabopolassar ruled Babylon in the war that took Nineveh. One account names him, with Cyaxares, among the commanders when the city fell in 612 BCE. Another writes Nabopolasser, calls him king of Babylonia, and says that in 612 the Medes and Babylonians joined to storm Nineveh. The life they share is the Babylonian king in that storm.',
    university: 'Nabopolassar is the Babylonian king named when Nineveh fell in 612 BCE. A battle narrative lists him with the Median king Cyaxares as a commander of the allied army that besieged and took the city in that year. An Iranian encyclopaedia writes Nabopolasser, calls him king of Babylonia, and says that in 612 the Medes and Babylonians joined forces to storm Nineveh, after a treaty with Cyaxares. The missing letter in that spelling is noted and not adopted. His own longer reign is not dated by both of these accounts, so no accession year is given. The life is his kingship in Babylon and the Babylonian part in the storm of Nineveh in 612.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nineveh_(612_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/cyaxares-gk', publisher: 'Encyclopaedia Iranica' },
  ],
};

export const carchemish605: EraEvent = {
  id: 'carchemish_605',
  date: '-605',
  precision: 'year',
  title: 'Battle of Carchemish',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Babylonia', 'Egypt'],
  figures: ['nebuchadnezzar_ii', 'necho_ii'],
  note: "The battle is dated to 605 BCE at Carchemish on the Euphrates. The battle article has Necho II meet Nebuchadnezzar II at or near the city, while Nabopolassar was still king, and it mentions Median allies, heavy Egyptian and Assyrian losses, and slight Babylonian losses. Necho’s life calls the winner the crown prince Nebuchadrezzar, describes a Syrian city on the middle Euphrates, and says the defeat forced Egypt out of Syria and Palestine. That life also dates a Syrian campaign to 608 BCE and an Egyptian victory over Babylon to 606, years the battle article does not use. The son’s biography places Nabopolassar’s death on 16 August 605.",
  mapNote: 'Carchemish was the Euphrates city where Nebuchadnezzar defeated Necho II of Egypt in 605 BCE.',
  levels: {
    primary: {
      cause: "Egypt, still standing with what remained of Assyria, held the Euphrates crossing at Carchemish, and Babylon sent an army to drive that force off the river.",
      what: "In 605 BCE Nebuchadnezzar, son of the Babylonian king, met Pharaoh Necho II there. The Babylonian army beat the Egyptians and won the field.",
      consequence: "Necho’s soldiers fell back from Syria. Babylon, not Egypt, left Carchemish as the power on the Euphrates crossing.",
    },
    secondary: {
      cause: "Carchemish mattered because it was both a refuge of the last Assyrian resistance and a trading city where armies crossed the middle Euphrates. Necho had brought Egypt north to shore up those allies. Babylon, unwilling to leave an Egyptian army on the river, gave the command to Nebuchadnezzar while his father Nabopolassar was still the reigning king.",
      what: "The hosts met at Carchemish in 605 BCE, or in the ground immediately beside it. Necho led the Egyptian contingent and the Assyrian remnant. Nebuchadnezzar, called Nebuchadrezzar in the Egyptian king’s tradition and remembered there as crown prince, broke that combined force. Losses on the Egyptian side were heavy. The Babylonian loss was slight.",
      consequence: "The defeat pushed Egyptian troops out of Syria and Palestine and ended Egypt’s intervention in the Near East. Babylon’s reach ran westward toward the border of Egypt. A success Necho had won against Babylon in 606, and the Syrian march of 608, were overtaken by this single river battle. The crown prince returned to take his father’s throne within the same year, secure enough to go back to Syria.",
    },
    university: {
      cause: "Carchemish was strategy condensed into a ford. Whoever held the middle Euphrates decided whether Egypt could still feed an Assyrian remnant or whether Babylon would monopolise the Syrian roads. Necho’s presence followed from earlier policy: fleets on two seas, a Syrian campaign to assist battered Assyrian armies, and a recent claim, dated by his biographers to 606, to have routed the Neo-Babylonians. Those preliminaries made a defensive stand at the crossing rational. They also made it dangerous, because Babylon could now answer with a prince rather than with a distant garrison.",
      what: "Command arrangements deserve as much weight as the clash. Nabopolassar remained king in Babylon. His son was given the field army, a status his opponents’ tradition renders as crown prince and spells Nebuchadrezzar. The form Nebuchadnezzar II names the same man. Where exactly the lines formed is softly drawn: at Carchemish, or near it, on the banks of the Euphrates, in the region the Egyptian tradition simply calls a Syrian city. Median contingents are named on one side of the tradition and passed over on the other, so they remain an open question beside a Babylonian victory that is not open at all. Egyptian and Assyrian losses are described as heavy, Babylonian losses as minimal.",
      consequence: "The geopolitical sequel is sharper than the spelling of the victor’s name. Egyptian influence in the Levant collapsed, and the pharaoh’s troops were forced off Syria and Palestine. Babylon expanded toward Egypt’s own border. Inside the year, Nabopolassar’s death, dated to 16 August 605 in the son’s biography, brought the victor home. He took the throne within three weeks and could return to Syria, proof that the river victory had not loosened his grip on Babylonia. Carchemish thus did two kinds of work. It ended Egypt’s Assyrian policy, and it blooded the king who would spend the next decades enforcing the settlement that followed.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Carchemish",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20251213225437/https://www.britannica.com/biography/Necho-II",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Nile troops plus leftover eastern friends waited by a riverside spot. A new power answered.",
    what: "Two famous leaders clashed. Fighters of the new power beat the Nile host.",
    consequence: "Crushed Nile troops pulled away. The new power departed as victors.",
  },
};

export const nebuchadnezzarIi: EraFigure = {
  id: 'nebuchadnezzar_ii',
  name: 'Nebuchadnezzar II',
  role: 'King of Babylon',
  country: 'Babylonia',
  allegiance: 'Babylonia',
  note: 'One account writes Nebuchadnezzar II. Another writes Nebuchadrezzar and calls him crown prince at Carchemish. Both date his defeat of the Egyptian army there to 605 BCE, and both date his accession to 605 BCE, after his father died. The day of that death is printed in only one account.',
  story: 'He crushed Necho’s soldiers beside the river city. Accession followed his father’s death that same season.',
  bio: {
    primary: 'Nebuchadnezzar commanded the Babylonian army that defeated Egypt at Carchemish in 605 BCE. He became king of Babylon in that same year.',
    secondary: 'Nebuchadnezzar led Babylon’s army at Carchemish in 605 BCE and defeated the Egyptians under Necho II. One account says he did so while his father, Nabopolassar, was still king. The other calls him the crown prince and writes Nebuchadrezzar. Both say he became king in 605 after his father’s death. The day of that death is not in both, so it is omitted. The life they share is the victory and the accession in 605.',
    university: 'The man who took the Babylonian throne in the same season as the Euphrates fight is Nebuchadnezzar II. A royal biography has him smash the pharaoh’s host beside that river, ride home once Nabopolassar was dead, and receive the crown before 605 BCE ended. A field account has the clash at or beside the crossing while the older ruler still lived in the capital, and calls the Egyptian loss crushing. Necho’s notice spells the winner Nebuchadrezzar and styles him heir, not yet crowned. Only one notice pins the father’s last day to 16 August, so that calendar day stays out. Shared ground is the river victory of 605 and the new reign that began once the father was gone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nebuchadnezzar_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261005134210/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carchemish', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20251213225437/https://www.britannica.com/biography/Necho-II',
      publisher: 'Britannica',
    },
  ],
};

export const nechoIi: EraFigure = {
  id: 'necho_ii',
  name: 'Necho II',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Both accounts name him king of Egypt and say his army was defeated at Carchemish in 605 BCE. One dates his accession to 610 BCE. The other says he became king around 610 or 609 BCE. That year is not shared exactly, so it is omitted.',
  story: "Egypt’s ruler lost at Carchemish in 605 BCE. Nebuchadnezzar’s Babylonian host beat his men.",
  bio: {
    primary: 'Necho II was king of Egypt. At Carchemish in 605 BCE his army was defeated by the Babylonians under Nebuchadnezzar.',
    secondary: 'Necho II ruled Egypt and led the army that lost at Carchemish in 605 BCE. One account says he met Nebuchadnezzar II there and was defeated, with the remnant of Assyria beside him. The other says the crown prince Nebuchadrezzar defeated Necho’s troops and forced a withdrawal from Syria and Palestine. The life they share is the Egyptian king beaten at Carchemish.',
    university: 'Necho II is the Egyptian king both accounts place at Carchemish in 605 BCE, on the losing side. A battle narrative says he led the Egyptian and Assyrian forces, met Nebuchadnezzar II at or near the city, and was defeated, ending Egyptian influence in the Levant. His own life says that at the battle in 605 the Babylonian crown prince soundly defeated his troops and drove them from Syria and Palestine. One account has him become king around 610 or 609. The other dates the reign from 610. Those openings do not match exactly, so no accession year is stated. The life they share is his kingship in Egypt and the defeat at Carchemish in 605.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carchemish', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20251213225437/https://www.britannica.com/biography/Necho-II',
      publisher: 'Britannica',
    },
    {
      url: 'https://web.archive.org/web/20261026114026/https://www.britannica.com/place/Carchemish',
      publisher: 'Britannica',
    },
  ],
};

export const jerusalem597: EraEvent = {
  id: 'jerusalem_597',
  date: '-597',
  precision: 'year',
  title: 'Nebuchadnezzar captures Jerusalem and carries off its king',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Babylonia', 'Judah'],
  figures: ['nebuchadnezzar_ii'],
  note: 'Wikipedia quotes the Babylonian Chronicle for the march and prints the captive as Jeconiah; Britannica prints Jehoiachin and dates the capture to 16 March 597, a month the chronicle’s Addaru does not print. Jehoiakim is said to have died during the siege, and the open challenge to Babylonian authority is dated by the dynasty history to 601 BC, a year the life does not print. The captive appears among the recipients of food at the palace as late as 592 or 591 BC, still titled king of the land of Judah.',
  mapNote: 'Jerusalem is the city of Judah taken in 597 BC. Babylon is the city to which the captured king and the tribute were carried.',
  levels: {
    primary: {
      cause: 'Judah’s king had begun openly to challenge Babylonian authority, counting on Egypt to lend support, and the new king of Babylon marched to answer.',
      what: 'In 597 BC Nebuchadnezzar took Jerusalem, captured its king, and carried him off to Babylon; the chronicle says he collected the city’s massive tribute and went back.',
      consequence: 'A king of Babylon’s choosing ruled in Judah, and the deportation opened the road to the final war that destroyed the city.',
    },
    secondary: {
      cause: 'The challenge had opened years before the march: Judah’s king Jehoiakim had begun openly to defy Babylonian authority, counting on Egypt to lend support to his cause, and the king of Babylon answered with a march.',
      what: 'The dynasty history dates the capture to the month of Addaru, early in 597 BC, on the second day: the city was taken, the king captured, and the captive carried to Babylonia. The life names the deportee Jehoiachin; the dynasty history prints Jeconiah, the son who replaced his father during the siege. A king of the victor’s choice was installed, the massive tribute collected, and the army went home.',
      consequence: 'The captive king survived in Babylonia, fed at the palace and still titled king of the land of Judah in the latest records of the dynasty history; the uncle Zedekiah, installed by the victor, ruled in his place until the revolt that brought the destruction.',
    },
    university: {
      cause: 'The two accounts agree on the capture and disagree on the details around it. The dynasty history frames the war as the answer to a vassal who had begun openly to challenge Babylonian authority while counting on Egypt, and it quotes the Babylonian Chronicle for the march itself; the life ties the same capture to a campaign season that began with an attack on the Arab tribes of northwestern Arabia made in preparation for the occupation of Judah.',
      what: 'The chronicle, quoted by the dynasty history, is the oldest dated witness: the seventh year, the month of Kislimu, the king of Akkad musters his troops, marches to the Levant, and quarters facing the city of Judah; in Addaru, early in 597 BC, on the second day, he takes the city, captures the king, installs a king of his choice, collects its massive tribute, and returns to Babylon. The life names the deportee Jehoiachin; the dynasty history prints Jeconiah, son of Jehoiakim, who had replaced his father during the siege, and adds that the captive survived in Babylonia, fed at the palace, titled king of the land of Judah. Zedekiah, the captive’s uncle, was installed in his place as king of Judah.',
      consequence: 'The capture did not end Judah’s defiance; it postponed it. The installed king revolted, and the city that had paid the tribute was destroyed and its temple razed in the war that followed. What the 597 campaign establishes is the mechanism: a vassal who counts on a foreign protector is brought to heel, his king is carried off, and the empty throne is filled by the overlord’s choice — a template his Assyrian predecessors had used before him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nebuchadnezzar_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'Judah’s king turned against Babylon. He counted on Egypt’s help.',
    what: 'Nebuchadnezzar marched and took Jerusalem in 597. The king was carried off to Babylon.',
    consequence: 'A new king ruled Judah. The tribute went to Babylon.',
  },
};

export const jerusalem587: EraEvent = {
  id: 'jerusalem_587',
  date: '-587',
  precision: 'year',
  title: 'Fall of Jerusalem to Babylon',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Babylonia', 'Judah'],
  figures: ['nebuchadnezzar_ii', 'zedekiah'],
  note: "Nebuchadnezzar II captured Jerusalem and deported a king of Judah. The siege narrative dates the fall to the summer of 587 BC after about thirty months, beginning in 589, names Zedekiah, and says the city was destroyed and Solomon’s Temple razed, the kingdom dissolved, and many people exiled. A figure of 4,200 taken into captivity stands in that narrative’s tally and is not treated as a shared total. The king’s biography instead dates a capture to 16 March 597 and the exile of Jehoiachin, and it does not describe a later burning of the temple. The year 586 is not printed in either text.",
  mapNote: 'Jerusalem is Judah’s capital, taken and destroyed in 587 BCE. Babylon is the city to which the deported king and people were carried.',
  levels: {
    primary: {
      cause: "Judah broke with Babylon after years as its vassal, and King Nebuchadnezzar marched to punish the royal city for that defiance.",
      what: "He besieged Jerusalem, took it, and ended the reign of the king who had held it against him.",
      consequence: "The capital of Judah passed to Babylon. Its king was led into exile, and the kingdom no longer stood on its own.",
    },
    secondary: {
      cause: "Babylon’s hold on Syria had been built by submission as much as by battle. Judah was among the kingdoms that had bowed, alongside the capture of Ashkelon. When a Judean king reopened defiance, the answer was not another demand for gifts but a march on Jerusalem, the city without which the vassal court could not pretend to be free.",
      what: "Nebuchadnezzar besieged the capital and captured it. The king was deported to Babylonia, the act that emptied the palace of a ruler who might hire Egypt or reopen the gates. Which king, and in which year, is a real disagreement: one telling removes Jehoiachin on 16 March 597, and the siege telling has the city fall in the summer of 587, with Zedekiah as the defender and the blockade lasting about thirty months from 589.",
      consequence: "Either dating leaves the same political corpse. Judah ceased to be a kingdom and became a Babylonian province. A large part of the population was driven into exile in the longer telling, which also has Solomon’s Temple razed. An exact convoy of 4,200 is printed beside that disaster and is too lone a figure to treat as settled. What is settled is the direction of the road: people and kingship travelled east, and Jerusalem stayed behind under Babylon.",
    },
    university: {
      cause: "Deportation was Babylon’s inherited instrument for a client that had tasted independence. After Egypt had been shattered at Carchemish and Hamath, Syrian and Palestinian states, Judah among them, had submitted, and Ashkelon had been made an example by capture. A later revolt, urged against by the prophet Jeremiah in the case of Jehoiakim, reopened the Levantine question. Nebuchadnezzar’s reply was a siege of the Davidic capital rather than a fine. The strategic point was to make restoration depend on Babylon’s court, not on a palace still issuing orders inside Jerusalem.",
      what: "The military outline is a blockade followed by capture, destruction in the city, and exile. The calendar is not a single line, and it should not be smoothed. A siege narrative runs from 589 to a fall in the summer of 587 BC, about thirty months, names Zedekiah opposite Nebuchadnezzar, and has the victors systematically destroy Jerusalem and raze Solomon’s Temple, dissolving the kingdom and exiling a large segment of its people. A royal biography instead dates the taking of the city to 16 March 597 and names the exile Jehoiachin, son of the king who had revolted, without describing that temple’s end. These read as two crises a decade apart, a first submission by deporting the young king and a later annihilation of the sanctuary, rather than as two captions for one afternoon.",
      consequence: "Historians who collapse the dates lose the structure of Babylonian control, which worked by repeated intervention: submission in the wake of the Euphrates victory, a deportation when Judah wavered, and a harsher destruction when vassalage failed again. The temple’s ruin, where it is told, is the cultic half of the same policy that removed the king. Provincial status replaced negotiation. Later generations remembered the loss of Zion as the national break, precisely because king, sanctuary and capital were not all struck on one undisputed day, but were stripped across a short and carefully remembered sequence. The shared fact underneath the sequence is enough to anchor the map: Nebuchadnezzar took Jerusalem, and Judah’s king went to Babylon.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(587_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261005134210/https://www.britannica.com/biography/Nebuchadnezzar-II",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A bold ruler defied his overlord. A mighty monarch came to strike the revolt.",
    what: "He ringed the holy town. Walls crumbled and the sacred house burned.",
    consequence: "The chief place of that realm was lost. Crowds were led off to a distant river home.",
  },
};

export const lachish701: EraEvent = {
  id: 'lachish_701',
  date: '-701',
  precision: 'year',
  title: 'Siege of Lachish',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Assyria', 'Judah'],
  figures: ['sennacherib'],
  note: "The siege and capture of Lachish are dated to 701 BCE, with Sennacherib present. A Nineveh palace relief of about 700 to 692 BCE shows a siege-engine at the wall, and its text seats the king as the spoils of Lachish are paraded before him. Joshua J. Mark, citing Bauer, says the general, chief officer and field commander went to Jerusalem with a large army while the king finished Lachish. Assyrian writers and the Bible agree that Jerusalem was not taken. The total of 46 towns of Judah is the figure those writings share, not a separate count.",
  mapNote: 'Lachish was a Judahite town besieged and taken by Sennacherib’s Assyrians in 701 BCE.',
  levels: {
    primary: {
      cause: "Towns in the west threw off Assyrian rule in 701 BCE, and Sennacherib brought his own army to crush the revolt before it spread further.",
      what: "He put his strength into the siege of Lachish, a strong town of Judah, and his men took it. Senior officers went on to call for Jerusalem’s surrender.",
      consequence: "Lachish was in Assyrian hands, and its goods were later shown to the king. Jerusalem, threatened in that same year, was not captured.",
    },
    secondary: {
      cause: "The western revolt of 701 BCE reached from Philistine Ekron into Judah. Hezekiah was holding the Assyrian-appointed king of Ekron in chains inside Jerusalem, so the imperial answer had to hit a Judean fortress and the Davidic capital in one season. Sennacherib chose to conduct the fortress siege himself.",
      what: "While the king pressed the attack on Lachish, he sent his general, his chief officer and his field commander toward Jerusalem at the head of a large column, demanding both the prisoner and the city’s submission. Joshua J. Mark follows Bauer in stressing that these were not minor messengers. The fortress, meanwhile, was reduced by a formal siege, the kind of assault later cut in palace stone.",
      consequence: "Lachish fell, and a Nineveh relief seated Sennacherib on a throne as the town’s spoils were paraded past him. The biblical count of forty-six Judean towns taken, a total the king’s own inscription also claimed, does not include Jerusalem. Chroniclers and scripture agree the capital was not among the captures, whatever the relief boasts about Lachish.",
    },
    university: {
      cause: "Command arrangements reveal the political shape of the 701 BCE western war. An imperial appointee at Ekron had been kidnapped to Jerusalem, so Hezekiah’s defiance was personal as well as territorial. Sennacherib could not be in both places. He kept the set-piece reduction of Lachish, the operation that would yield pictures, prisoners and spoil fit for a palace, and he delegated the speaking war at Jerusalem to the three officers who embodied the state: general, chief officer and field commander.",
      what: "The visual record is unusually direct. A carved panel from the palace at Nineveh, cut in the years 700 to 692 BCE and now associated with the British Museum, shows an engine against the wall. Its caption, as read from the relief, has the king of the universe seated while Lachish’s booty passes before him. That image fixes capture, not a negotiated pause. Mark’s retelling, following Bauer, keeps the king on that siege while the envoys argue under the other city’s wall. The division of labour is the tactic: one sovereign, two missions, one season.",
      consequence: "Reception afterwards split the two towns apart. Repetition of the Hebrew story taught audiences that the god of Judah had beaten the emperor, yet the royal annals and the Bible itself withhold Jerusalem from the list of places taken, even while granting the forty-six other towns of Judah. The palace never gave Jerusalem a comparable picture. Lachish, by contrast, became the siege Assyria chose to remember in stone. The campaign’s true trophy was a captured Judean fortress, displayed at court, not the unfallen capital.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Lachish",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261011013348/https://www.worldhistory.org/sennacherib/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Coastal settlements and a hill kingdom defied their overlord. So he hurried westward.",
    what: "His fighters surrounded a walled settlement and broke inside. The walls came down that season.",
    consequence: "That settlement was lost. Next he ringed the royal home yet never seized it.",
  },
};

export const ashur614: EraEvent = {
  id: 'ashur_614',
  date: '-614',
  precision: 'year',
  title: 'Sack of Ashur',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Media', 'Assyria'],
  figures: ['cyaxares'],
  note: "The Median capture of Ashur, spelled Assur in the Babylonian narrative, is dated to 614 BCE. That narrative calls the city the religious and ceremonial heart of Assyria, places the siege after attacks on Nimrud, Nineveh and Tarbisu in July or August, and quotes chronicle language about a terrible defeat, pillage and robbery. The life of Cyaxares gives the same year, sets Herodotus’ Scythian domination of Media in 653 to 625, and doubts that Phraortes rather than Cyaxares united the tribes of Iran. Nineveh’s sack is placed two years later.",
  mapNote: 'Ashur, equated with Qal’at Sherqat on the Tigris, was sacked by the Medes in 614 BCE.',
  levels: {
    primary: {
      cause: "Media and Babylonia were at war with Assyria, and the Median host moved against the old sacred city that stood at the empire’s heart.",
      what: "In 614 BCE the Medes took Ashur, also called Assur. They sacked it, plundered the people, and killed many who lived there.",
      consequence: "Assyria lost the ceremonial capital where its kings had honoured their god. Nineveh still stood, but the religious centre had already fallen.",
    },
    secondary: {
      cause: "Cyaxares renewed war on Assyria after years in which Scythian power had sat over Media. Herodotus, whose Median story this campaign still has to answer, said those riders had smashed an earlier attempt on Nineveh and then ruled until their chiefs died at a royal feast. With that pause over, the Median spear, bow and horse Cyaxares had separated into distinct arms could be turned west.",
      what: "In July or August 614 BCE the Medes struck Nimrud and Nineveh, took Tarbisu, and only then closed on Ashur. The siege worked. They captured the ancient heart of the land, plundered it, and killed many inhabitants. Babylonian writers, no friends of Assyria, still called the ruin excessive: a terrible defeat, pillage, and robbery inflicted on a great people.",
      consequence: "Nabopolassar’s long fight to push Assyria out of Babylonia changed character once Cyaxares joined him. Securing a border was no longer the limit of the war. The fall of the ceremonial city in 614 BCE, two years before Nineveh, showed that the Median ally meant to tear out holy places, not merely to raid the frontier. Shock ran across the Near East.",
    },
    university: {
      cause: "Median intervention is what turned Nabopolassar’s defensive war into a war against the Assyrian homeland. Herodotus supplies the prelude and also the dispute inside it. He has Cyaxares resume the conflict after Phraortes died in battle, then has a Scythian host wreck the siege of Nineveh and dominate Media from 653 to 625, until a banquet removed their chiefs. The same Greek account lets Phraortes unite the Iranian tribes. A more cautious reading gives that union to Cyaxares, together with the reform that split the host into spearmen, bowmen and cavalry and altered dress and weapons. Either prelude ends at the same point: a rearmed Media was free to cross into the Assyrian heartland.",
      what: "The capture itself is dated to 614 BCE, under the name Ashur and under the name Assur. July or August is the narrower window given for the surrounding blows, which included Nimrud, a brush with Nineveh, and the taking of Tarbisu before the siege of the holy city. Success there was complete enough to be remembered as slaughter and theft, not as a change of garrison. The Babylonian chronicle tradition, though hostile to the fallen power, still flinched: the Medes had inflicted a terrible defeat on a great people, pillaged and looted them, and robbed them. Brutality, not merely victory, is part of the contemporary reaction.",
      consequence: "Losing the ceremonial capital two years before the political capital changed what kind of empire Assyria still was. Kingship could linger at Nineveh. The cultic centre that had justified kingship had been looted by an ally whom Babylon could not fully control. That imbalance, Median hands on Ashur, Babylonian hands still reaching for Nineveh, is the diplomatic fact of 614. It also explains the shock. Even enemies of Assyria had expected the old city to be fought over, not emptied with a fury their own annals called needless.",
    },
  },
  sources: [
    {
      url: "https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/Nabopolassar",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Highland fighters and riverland allies struck the ancient core. They hit a tired empire.",
    what: "Highland fighters captured the holy settlement and wrecked it.",
    consequence: "The holy settlement collapsed earlier than the bigger seat. A revered home was gone that season.",
  },
};

export const zedekiah: EraFigure = {
  id: 'zedekiah',
  name: 'Zedekiah',
  role: 'King of Judah',
  country: 'Judah',
  allegiance: 'Judah',
  note: 'One account makes him vassal king after the siege of 597 BCE and says he revolted against Nebuchadnezzar. The other records the second capture of Jerusalem in 587 or 586 without naming him as a commander.',
  bio: {
    primary: 'Zedekiah was king of Judah. After he rebelled, Nebuchadnezzar besieged Jerusalem in 587 BCE and captured the city.',
    secondary: 'Zedekiah ruled Judah as a Babylonian vassal until he revolted. One account says Nebuchadnezzar installed him after the siege of 597 BCE and that he later ceased paying tribute. The other mentions a second capture in 587 or 586 without naming him as commander. The life they share is the Judahite king who lost Jerusalem to Nebuchadnezzar.',
    university: 'Zedekiah is the king of Judah named when Nebuchadnezzar returned to the capital. A siege narrative lists him beside Nebuchadnezzar as a commander, says he was made vassal king after 597 BCE, and dates the fall of Jerusalem to the summer of 587 BCE. A life of Nebuchadnezzar records the capture in 587/586 and the deportation without giving Zedekiah’s personal fate. Details of his escape and punishment appear in only one of those accounts, so they stay out of the life. What both allow is his kingship in Judah and the Babylonian capture of Jerusalem in 587 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(587_BC)', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/person/nebuchadnezzar-ii/', publisher: 'Livius' },
  ],
};

export const memphis671: EraEvent = {
  id: 'memphis_671',
  date: '-671',
  precision: 'year',
  title: 'Esarhaddon takes Memphis',
  kind: 'battle',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Assyria', 'Egypt'],
  figures: [],
  note: "Both lives of Esarhaddon date the seizure of Memphis and the defeat of Taharqa to 671 BCE, and both give the victor a title as king of Egypt. Taharqa fled south. The failed opening is dated to 673 BCE, when Taharqa stopped a planned invasion, and also to 675, when the Britannica life connects the attack with a revolt at Tyre. That life adds his return after the army withdrew, and Esarhaddon’s death in 669 on the march to suppress it. A further passage names two later battles and the eunuch Ashur-nasir as likely commander while ritual kept the king from his ordinary duties. The victory stele is dated 671 BCE.",
  mapNote: 'Memphis, the Egyptian capital, seized and plundered by the Assyrian army in 671 BC after two battles won on the march.',
  levels: {
    primary: {
      cause: "Taharqa, the Kushite pharaoh, had already thrown back an Assyrian attempt on Egypt, but Esarhaddon refused to leave the Nile alone.",
      what: "In 671 BCE the Assyrian king defeated Taharqa, seized Memphis, and drove the pharaoh south, away from the capital.",
      consequence: "A ruler from Mesopotamia now wrote king of Egypt among his titles. The Nile capital had been taken, even if the south was not yet quiet.",
    },
    secondary: {
      cause: "Egypt had stirred trouble among the Phoenician cities, and Tyre’s revolt gave Esarhaddon a reason to strike at the pharaoh who stood behind it. An earlier march had failed. Taharqa, the Kushite ruler whom Assyrian monuments call a black pharaoh, remained the enemy who had to be beaten inside Egypt itself, not merely chastised on the coast.",
      what: "Success came in 671 BCE. Esarhaddon took Memphis, plundered the capital, and defeated Taharqa, who fled south and left the country in Assyrian hands. The blow was remembered on a victory stele of that same year. For a time the entire land, not a border fort, was claimed for the invader.",
      consequence: "No earlier king from Mesopotamia had set king of Egypt, or king of the kings of Egypt and Kush, among his styles. The boast outran the occupation. Once the imperial army drew off, Taharqa gathered followers again, and in 669 BCE Esarhaddon died on the road back to put that rising down. The throne in Memphis had been won, and then it had to be won twice.",
    },
    university: {
      cause: "The Egyptian war was the western face of a reign also busy in Sidon, Cilicia and, by 673 BCE, Urartu. Causation for the Nile campaign is told in two rhythms. One places Taharqa’s repulse of a planned invasion in 673 BCE. The other ties the attack to 675 and to an Egyptian hand in Tyre’s revolt, with little gained until the fourth year of trying. Those openings disagree. They agree that Memphis was the prize that had not yet fallen, and that a Kushite king, not a Delta vassal, was the opponent who mattered.",
      what: "The year 671 BCE is the shared hinge. Esarhaddon seized and plundered Memphis. Taharqa was defeated and fled south, leaving the country, for the moment, to the invader. A victory stele of 671 BCE, the monument whose detail is now in Berlin, advertises that success in pictures. Less settled is who directed the later fighting. The king may have been detained by ritual for long stretches, civil work passing to his crown princes, and the Egyptian field army left under the chief eunuch Ashur-nasir, who is credited with two further victories. That chain of command is not required to accept the capture itself.",
      consequence: "Titulary was the ideological payoff. King of the kings of Egypt and Kush, and the shorter style king of Egypt, announced a Mesopotamian supremacy that tribute from the Levant had never claimed. The aftermath shows the limit of a title. Withdrawal let Taharqa return and find a following. Esarhaddon’s death in 669 BCE, while he marched to suppress that recovery, handed the Egyptian problem to his heirs. In 672 he had already written a double succession, one son for Assyria and one for Babylonia, which is why the crown passed smoothly even though the Nile war had not ended.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Esarhaddon",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Esarhaddon",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The defender had repelled one push. Yet the invader returned.",
    what: "Twice he triumphed and looted the river seat. He chased the defender away.",
    consequence: "A man from between the rivers newly listed himself. He stood as lord of that land.",
  },
};

export const taharqaMemphis690: EraEvent = {
  id: 'taharqa_memphis_690',
  date: '-690',
  precision: 'year',
  title: 'Taharqa crowned king at Memphis',
  kind: 'succession',
  fronts: ['africa'],
  countries: ['Egypt', 'Kush'],
  figures: [],
  note: "Both records place the coronation at Memphis and the year at 690 BC: Wikipedia gives the reign as 690 to 664 BC and quotes the Kawa stela in which Taharqa says he received the crown in Memphis after the Falcon flew to heaven, while Livius.org prints that he was crowned king in c.690 in Memphis. The stela never names the predecessor; the identification of Shabaka is the modern reading, and the silence has fed the view that Taharqa seized the throne rather than inherited it. The map keeps the single Memphis point already drawn for the Assyrian capture of 671 BC.",
  mapNote:
    'Memphis is where Taharqa received the crown, the ancient capital of the Egyptian kingdom; the single point already drawn for the Assyrian capture of 671 BC marks the same city.',
  levels: {
    primary: {
      cause: 'The Kushite kingdom ruled Egypt from the south, and its king Shabaka was dead. Taharqa, a prince of that royal house, moved north to claim the throne.',
      what: 'Taharqa received the crown at Memphis, the ancient capital of the Egyptian kingdom, and ruled both Egypt and Kush under one king.',
      consequence: 'His dynasty held the two lands for twenty-six years, and its kings restored old temples and raised new ones from Nubia to the delta.',
    },
    secondary: {
      cause: 'Kush ruled Egypt from its southern capital, and the throne changed hands when Shabaka died. The Kawa stela says Taharqa received the crown after the falcon flew to heaven, yet the stone leaves the dead king unnamed, and the silence has fed the reading that he seized the throne rather than inherited it.',
      what: 'Taharqa, son of Piye the first Kushite pharaoh, came north and was crowned at Memphis. From that city he ruled Egypt and Nubia as one kingdom, restoring old temples and raising new sanctuaries, among them the rock-cut temple at Kawa above the river.',
      consequence: 'Taharqa reigned to 664 BC and became the best known of the Kushite rulers. His pyramids at Nuri and his temples in the two lands outlived the dynasty, and when Assyria finally broke its power in Egypt, the monuments he had raised still stood.',
    },
    university: {
      cause: 'The accession of Taharqa sits on contested ground. The Kawa stela V, the fullest native account of his reign, states that he received the crown in Memphis after the falcon flew to heaven, but it leaves the predecessor unnamed, and scholars have read the silence as evidence that Taharqa took the throne in irregular fashion rather than by inheritance. The Serapeum stele fixes the length of the reign at twenty-six years and a fraction, giving 690 to 664 BC, and the crown was received at the ancient capital of the Egyptian kingdom.',
      what: 'The coronation at Memphis bound the Kushite dynasty to the oldest symbols of Egyptian kingship, and Taharqa ruled the two lands as one kingdom, with authority running from the Egyptian delta into the Kushite heartland near the fourth cataract. His building programme is the best documented part of the reign: temples restored in Egypt and Nubia, new sanctuaries such as Kawa, and the first Kushite pyramid raised at Nuri for the southern royal cemetery.',
      consequence: 'The dynasty ended in war. Esarhaddon of Assyria took Memphis in 671 BC and carried the royal family off as hostages, Taharqa fled south, and though he reoccupied Memphis in 669 BC, his last years were spent holding the two lands against Assyria. He died in 664 BC, was buried at Nuri, and his monuments kept the memory of Kushite Egypt alive long after the Assyrians had driven his successors out of the delta.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Taharqa', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/dynasty/25-dynasty-nubians/', publisher: 'Livius' },
  ],
  story: {
    cause: 'Shabaka died. Taharqa, a Kushite prince, came north to Egypt for its throne.',
    what: 'He took the throne at Memphis, the old capital. Egypt and Kush answered to one king.',
    consequence: 'His family ruled on for a generation. New temples rose in the two lands.',
  },
};

export const taharqaMemphis669: EraEvent = {
  id: 'taharqa_memphis_669',
  date: '-669',
  precision: 'year',
  title: 'Taharqa reoccupies Memphis',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Egypt', 'Kush'],
  figures: [],
  note: "The two records agree on the year and the city: Wikipedia says that in 669 BC Taharqa reoccupied Memphis as well as the Delta and recommenced intrigues with the king of Tyre, and Livius.org says that Taharqo fought back, reoccupied Memphis in 669 and forced the princes into submission. The event sits between the Assyrian capture of Memphis in 671 BC and the withdrawal that Esarhaddon’s death broke off; the sources split on the year of that death, 668 on the Wikipedia page and 669 in the Britannica life behind the 671 card, so no year is claimed here. The map keeps the single Memphis point already drawn for that earlier capture.",
  mapNote:
    'Memphis is the city Taharqa reoccupied in 669 BC, the capital the Assyrians had taken two years before; the single point already drawn for that capture marks it.',
  levels: {
    primary: {
      cause: 'Esarhaddon of Assyria had taken Memphis in 671 BC and carried the royal family away as hostages. Taharqa, the Kushite king, had fled south, but he was still fighting for the two lands.',
      what: 'In 669 BC Taharqa reoccupied Memphis and the delta, and forced the local princes back into submission.',
      consequence: 'The Assyrians returned, and the recovery did not last; Egypt was finally lost to the Kushite house.',
    },
    secondary: {
      cause: 'After the Assyrian capture of Memphis in 671 BC, Esarhaddon left native princes as governors in the delta and carried Taharqa’s relatives off to Assyria as hostages. The Kushite king withdrew south, but his authority never left the field, and he kept working for a return.',
      what: 'In 669 BC Taharqa reoccupied Memphis and the delta and recommenced his intrigues with the king of Tyre, fanning revolt in Lower Egypt. The governors he had displaced submitted, and for a season the Kushite rule was whole again.',
      consequence: 'Esarhaddon led his army to Egypt again, but death broke off the campaign and command passed to Ashurbanipal. The Assyrians defeated Taharqa once more and pushed south as far as Thebes, and the delta never returned to Kushite hands.',
    },
    university: {
      cause: 'The reoccupation of 669 BC reverses the settlement Esarhaddon imposed after the capture of Memphis in 671. The Assyrian king left native governors in the delta, among them Necho of Sais, and drew hostages and tribute from the Kushite court; the horses and gold headdresses sent back to Assyria are recorded on cuneiform tablets. Taharqa’s return therefore reads as an attempt to undo that settlement before the Assyrian grip could harden.',
      what: 'Taharqa reoccupied Memphis and the delta in 669 BC and recommenced his intrigues with Tyre, fanning revolt in Lower Egypt while the Assyrians held the strong points they had taken. The episode shows the Kushite capacity to rally the delta again even after the royal family had been carried off, and it forced Assyria to campaign a third time.',
      consequence: 'The reversal was short. Esarhaddon died during the campaign, and his successor Ashurbanipal carried the war to its end, taking Memphis, sacking Thebes, and handing Egypt to the Assyrian-backed house of Necho. Taharqa’s line held Kush itself, and the two lands still remembered the Kushite kings long after the delta had slipped from their hands.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Taharqa', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/dynasty/25-dynasty-nubians/', publisher: 'Livius' },
  ],
  story: {
    cause: 'Assyria had taken Memphis. The Kushite king Taharqa was in the south, ready to strike back.',
    what: 'In 669 BC Taharqa retook Memphis and the delta. The local princes submitted to him again.',
    consequence: 'The recovery was short. Assyria came again, and Egypt was lost for good.',
  },
};

export const ashkelon604: EraEvent = {
  id: 'ashkelon_604',
  date: '-604',
  precision: 'year',
  title: 'Nebuchadnezzar captures Ashkelon',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Babylonia', 'Ashkelon'],
  figures: ['nebuchadnezzar_ii'],
  note: "Wikipedia prints the name Ascalon and dates the conquest to 604 BC: the Babylonian Chronicle records the city’s king captured and taken to Babylon, the city plundered and levelled to the ground, with modern excavation confirming destruction at this horizon. The archived Britannica life prints Ashkelon and places expeditions in Syria and Palestine from June to December of 604, with the submission of local states including Judah. The two names are the same coastal city. The map reuses the cached Nominatim town row for Ashkelon, the same coordinates the high-medieval Ascalon pin uses.",
  mapNote:
    'Ashkelon is the great port city on the Mediterranean coast that Nebuchadnezzar captured in 604 BC; the point marks its modern site in Israel.',
  levels: {
    primary: {
      cause: 'Egypt had been broken at Carchemish, and Babylonian power now pressed on the coast. Ashkelon, a great port city, stood in the way.',
      what: 'In 604 BC Nebuchadnezzar marched into the Levant and captured Ashkelon. The chronicle says the city’s king was taken to Babylon, and the city itself was plundered and levelled.',
      consequence: 'The coastal cities submitted, and further Babylonian campaigns followed in the three succeeding years.',
    },
    secondary: {
      cause: "Nebuchadnezzar had defeated the Egyptian army at Carchemish in 605 BC and taken the throne of Babylon in the same season. His father Nabopolassar’s death opened the reign, and the Levantine states, Judah among them, submitted and paid tribute, while the great port cities of the coast still held out.",
      what: 'The Babylonian Chronicle records that in 604 BC Nebuchadnezzar campaigned in the Levant and conquered Ascalon, whose king was captured and taken to Babylon while the city was plundered and levelled to the ground. The campaign followed oaths of fealty from the rulers of Phoenicia, and excavation has confirmed that the city was destroyed at this point.',
      consequence: 'The fall of Ashkelon opened the Levantine coast to Babylon. The submission of the local states, Judah among them, is recorded for the same season, and further campaigns to extend Babylonian control followed in the three succeeding years.',
    },
    university: {
      cause: 'The Babylonian Chronicle preserves brief accounts of Nebuchadnezzar’s military activities in his first eleven years as king, and the entry for 604 BC is the fullest notice of his early Levantine policy. Egypt had been broken at Carchemish the year before, and the rulers of the coast had sworn fealty, but the great port cities remained the weak point of Babylonian control, and the chronicle’s account of the siege of an unnamed city shows how much of this reign rests on fragmentary stones.',
      what: 'The chronicle says that in 604 BC Nebuchadnezzar campaigned in the Levant and conquered Ashkelon, whose king was captured and taken to Babylon while the city was plundered and levelled to the ground; modern excavation at the site has confirmed destruction at this horizon. The archived Britannica life places the expedition between June and December of 604, records the submission of the local states, Judah among them, and names the capture of the city. The campaign followed oaths of fealty from the rulers of Phoenicia.',
      consequence: 'The fall of the port turned the Levantine shore over to Babylonian control, and the fate of its king, captured and carried to Babylon, became a standing image of the young reign. The chronicle’s brief entry for 604 anchors the modern chronology of Nebuchadnezzar’s early wars, from the fealty of Phoenicia to the clash with Egypt in 601 BC, when the Babylonian army suffered heavy losses and some vassals, Judah among them, slipped away.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nebuchadnezzar_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261005134210/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'Babylon had beaten Egypt at Carchemish. The coast now looked to the new king.',
    what: 'In 604 BC Nebuchadnezzar took Ashkelon. Its king was carried off to Babylon.',
    consequence: 'The coastal cities submitted. Babylon held the road to Egypt.',
  },
};

export const babylon648: EraEvent = {
  id: 'babylon_648',
  date: '-648',
  precision: 'year',
  title: 'The siege of Babylon ends the civil war',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: ['ashurbanipal'],
  note: 'Wikipedia dates the rebellion to 652 and the death of Shamash-shum-ukin to Ashurbanipal’s siege of Babylon in 648; the survey prints the fall of the city as 648/647 BCE and names Kandalu, an Assyrian official, placed on the Babylonian throne. The tradition of suicide by fire or self-immolation in the palace is reported as traditional belief, while the contemporary records say only that he met a cruel death and that the gods consigned him to fire and destroyed his life.',
  mapNote: 'The point sits at Babylon, the city the siege closed and the fire gutted; the line marks where the civil war ended.',
  levels: {
    primary: {
      cause: 'Ashurbanipal and his brother Shamash-shum-ukin ruled Assyria and Babylon as partners, but the brother grew restless and gathered enemies of the crown.',
      what: 'In 652 BC the revolt opened; Ashurbanipal marched south, and the war ended with the siege of Babylon, the fall of the city, and the death of the rebel king in 648 BC.',
      consequence: 'Babylon answered to Assyria alone, and the civil war drained the two kingdoms that had fought as one.',
    },
    secondary: {
      cause: 'Esarhaddon had decreed that his youngest son Shamash-shum-ukin should be king of Babylon, and Ashurbanipal ordered a great coronation festival for his ascension, with the statue of the god Marduk returned to the people. The partnership did not hold: the brother took Assyrian villages and outposts and claimed them in the name of Babylon.',
      what: 'In 652 BCE he openly rebelled, and when Ashurbanipal marched his army to the region the war that followed ended at Babylon. The city fell, and a great fire also spread within Babylon. The manner of the rebel’s death is preserved as tradition: the belief that he stepped into the flames or set himself and his family on fire in his palace, against the older records, which say only that he met a cruel death and that the gods consigned him to fire and destroyed his life.',
      consequence: 'The survey says Ashurbanipal then set an Assyrian government official named Kandalu on the throne of Babylon, ending the rebel line without restoring a king of the rebel’s own house.',
    },
    university: {
      cause: 'The dossier of the civil war is thin where it matters most. The dynasty history dates the rebellion to 652 and the king’s death to the siege of Babylon in 648; the survey prints the fall of the city as 648/647 BCE. The coalition the brother assembled is named only in general terms, and the manner of his death survives as tradition rather than as a text.',
      what: 'Three details survive the silence. The first is the fire, which also spread within Babylon at the time of the city’s fall. The second is the appointment: the survey says Ashurbanipal set an Assyrian government official named Kandalu on the throne of Babylon, turning the rebel’s capital into a province answered from Nineveh. The third is the timing: at the same time Babylon fell, Elam erupted in civil war, the king of Elam had died and factions fought for the throne, and Ashurbanipal drove his army again into Elam, where Elamite cities burned.',
      consequence: 'The civil war is the hinge between the empire’s height and its fall. Ashurbanipal came out of it the stronger king, but the war had broken the partnership that held Babylonia, and the rebel’s capital answered now to an Assyrian official. At the same time Babylon fell, Elam erupted in civil war, and Ashurbanipal drove his army again into Elam, where Elamite cities burned.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ashurbanipal', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Ashurbanipal/',
      publisher: 'World History Encyclopedia',
    },
  ],
  story: {
    cause: 'The brother kings quarrelled. Shamash-shum-ukin rebelled against Assyria.',
    what: 'Ashurbanipal besieged Babylon. The city fell in 648, and the rebel king died.',
    consequence: 'The civil war ended. Babylon answered to Assyria now.',
  },
};

export const susa647: EraEvent = {
  id: 'susa_647',
  date: '-647',
  precision: 'year',
  title: 'Ashurbanipal burns Susa',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Assyria', 'Elam'],
  figures: ['ashurbanipal'],
  note: 'Both prose accounts date the leveling of the city to 647 BC; a chronology chart beside one essay prints c. 646 BCE, a year adrift, so the variant is noted rather than harmonized. A further Britannica life of the king gives 639 for the war, a chronology kept out of this pair entirely.',
  mapNote: 'Susa, the great Elamite city at modern Shush, leveled by Ashurbanipal in 647 BC; its people had joined the war against Assyria.',
  levels: {
    primary: {
      cause: 'Elam and Assyria had been at war for generations, and the king of Assyria now saw his chance to finish the feud.',
      what: 'In 647 BC Ashurbanipal drove his army into Elam and leveled Susa, the great Elamite city, in a war its people joined.',
      consequence: 'He left behind a tablet boasting of his triumph over the Elamites, and the ruin was carved into his palace walls.',
    },
    secondary: {
      cause: 'Elam stood on Assyria’s eastern flank, and its quarrels with Assyrian kings ran back through many reigns. When a fresh opening came, Ashurbanipal saw an opportunity to finally defeat his old enemy and drove his army again into Elam. The people of Susa, the great city of that land, apparently took up the war on the losing side.',
      what: 'In 647 BC the Assyrian king leveled the city, in a war its people joined against him, and the violence of that campaign was later carved into palace relief to boast of it. He left behind a tablet which recorded his triumph over the Elamites, set up to be read centuries later. One site’s chronology chart prints the burning as c. 646 BCE, a year adrift of the two accounts, so the year stands only as 647 with that wobble in view.',
      consequence: 'The blow did more than burn one city; it broke Elam as a power able to menace Assyria’s eastern road. A chronology page still lists the destruction of the Elamite city of Susa by Ashurbanipal in its timeline of the empire’s height. His campaigns down the Nile at Thebes belong to other years and other pages, and are not folded in here.',
    },
    university: {
      cause: 'Assyrian-Elamite hostility was old, recurrent, and personal to the court at Nineveh. An encyclopedia life tells how the king judged the moment ripe to settle the matter outright and led his troops back into Elam, while an article on the engagement itself reports that the population of Susa sided actively with the resisting Elamites, drawing the city into the reckoning. Neither text depends on the other, and each keeps to its own record of provocation.',
      what: 'The act both sources share is the fall and burning of Susa under Ashurbanipal of the Neo-Assyrian Empire, dated by both prose accounts to 647 BC. A reference timeline beside one essay prints c. 646 BCE instead; since that is one sidebar against two bodies of text, the year is kept as 647 BC and the variant noted rather than harmonized. A sculpted panel from his palace celebrates the same campaign in triumphal terms, and the king himself set up a tablet to record the triumph over the Elamites.',
      consequence: 'Susa never again challenged Assyria, and the campaign stands as the signal act of the reign: the destruction of the Elamite city is what later summaries of the empire’s height print among its great deeds, a ruin remembered in brick and tablet. What came after, the sack of Egyptian Thebes and the quarrels of Ashurbanipal’s sons, lies beyond the war with Elam and beyond these sentences.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Susa', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Ashurbanipal/', publisher: 'World History Encyclopedia' },
  ],
  story: {
    cause: "Two old enemies had quarrelled for ages. The eastern monarch spotted a last opening.",
    what: "During that season he smashed the enemy’s chief settlement. Locals stood beside their friends.",
    consequence: "A clay boast recorded the win. Pictures of wreckage covered his home.",
  },
};

const jerusalem701Place: EraLine = {
  id: 'jerusalem_701_place',
  name: 'Jerusalem',
  from: '-701',
  to: '-701',
  domain: 'land',
  mover: 'Assyria',
  summary: 'In 701 BCE Sennacherib besieged Jerusalem and did not take the city.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assyrian_siege_of_Jerusalem', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261103122222/https://www.britannica.com/biography/Sennacherib',
      publisher: 'Britannica',
    },
  ],
};

const samaria720Place: EraLine = {
  id: 'samaria_720_place',
  name: 'Samaria',
  from: '-720',
  to: '-720',
  domain: 'land',
  mover: 'Assyria',
  summary:
    'In 720 BCE an Assyrian army took Samaria, the capital of the northern kingdom of Israel; the ancient mound lies above the West Bank village of Sebastia.',
  waypoints: [{ name: 'Samaria', lat: 32.2758129, lng: 35.1952115 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assyrian_siege_of_Jerusalem', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Samaria', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261111160523/https://www.britannica.com/biography/Sargon-II',
      publisher: 'Britannica',
    },
  ],
};

const thebes663Place: EraLine = {
  id: 'thebes_663_place',
  name: 'Memphis to Thebes',
  from: '-663',
  to: '-663',
  domain: 'land',
  routeKind: 'march',
  mover: 'Assyria',
  summary:
    'In 663 BCE Ashurbanipal’s Assyrians took Memphis, then marched south and sacked Thebes, whose ruins lie in modern Luxor.',
  waypoints: [
    { name: 'Memphis', lat: 29.8544582, lng: 31.2615188 },
    { name: 'Thebes', lat: 25.702096, lng: 32.647186 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Thebes', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261015235632/https://www.britannica.com/place/Thebes-ancient-Egypt',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Thebes,_Egypt', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260907125217/https://www.britannica.com/biography/Ashurbanipal',
      publisher: 'Britannica',
    },
  ],
};

const nineveh612Place: EraLine = {
  id: 'nineveh_612_place',
  name: 'Nineveh',
  from: '-612',
  to: '-612',
  domain: 'land',
  mover: 'Media',
  summary: 'In 612 BCE the Medes and Babylonians took Nineveh, the Assyrian capital at modern Mosul.',
  waypoints: [{ name: 'Nineveh', lat: 36.3415843, lng: 43.1291386 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nineveh_(612_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares',
      publisher: 'Britannica',
    },
    {
      url: 'https://web.archive.org/web/20261111092824/https://www.worldhistory.org/nineveh/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const ashurNineveh612: EraLine = {
  id: 'ashur_nineveh_612',
  name: 'Ashur to Nineveh',
  from: '-614',
  to: '-612',
  domain: 'land',
  routeKind: 'march',
  mover: 'Media',
  summary:
    'The Median army took Ashur in 614 BCE and two years later the Medes and Babylonians together stormed Nineveh, the Assyrian capital.',
  waypoints: [
    { name: 'Ashur', lat: 35.4548366, lng: 43.2607784 },
    { name: 'Nineveh', lat: 36.3415843, lng: 43.1291386 },
  ],
  sources: [
    {
      url: 'https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Nabopolassar', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Nineveh_(612_BC)',
      publisher: 'Wikipedia',
    },
  ],
};

const jerusalem597Place: EraLine = {
  id: 'jerusalem_597_place',
  name: 'Jerusalem to Babylon',
  from: '-597',
  to: '-597',
  domain: 'land',
  routeKind: 'march',
  mover: 'Babylonia',
  summary:
    'Nebuchadnezzar took Jerusalem in 597 BC, captured its king, and carried the massive tribute back to Babylon.',
  waypoints: [
    { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nebuchadnezzar_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
  ],
};

const josiahReformPlace: EraLine = {
  id: 'josiah_reform_place',
  name: 'Jerusalem',
  from: '-621',
  to: '-621',
  domain: 'land',
  routeKind: 'site',
  mover: 'Judah',
  summary:
    'Josiah’s renewal centred on the temple in Jerusalem, where a book found during repairs turned the king’s reign.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Josiah', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Josiah',
      publisher: 'Britannica',
    },
  ],
};

const jerusalem587Place: EraLine = {
  id: 'jerusalem_587_place',
  name: 'Jerusalem to Babylon',
  from: '-587',
  to: '-587',
  domain: 'land',
  routeKind: 'march',
  mover: 'Babylonia',
  summary: 'In 587 BCE Nebuchadnezzar took Jerusalem, destroyed its temple, and carried the deported king and people to Babylon.',
  waypoints: [
    { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(587_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261005134210/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
  ],
};

const lachish701Place: EraLine = {
  id: 'lachish_701_place',
  name: 'Lachish',
  from: '-701',
  to: '-701',
  domain: 'land',
  mover: 'Assyria',
  summary: 'In 701 BCE Sennacherib’s Assyrians besieged and took Lachish in Judah.',
  waypoints: [{ name: 'Lachish', lat: 31.5655212, lng: 34.8491898 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Lachish', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261011013348/https://www.worldhistory.org/sennacherib/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const lachishJerusalem701: EraLine = {
  id: 'lachish_jerusalem_701',
  name: 'Lachish to Jerusalem',
  from: '-701',
  to: '-701',
  domain: 'land',
  routeKind: 'march',
  mover: 'Assyria',
  summary:
    'In 701 BCE Sennacherib reduced Lachish in Judah and from there turned on Jerusalem, sending his officers to demand its surrender.',
  waypoints: [
    { name: 'Lachish', lat: 31.5655212, lng: 34.8491898 },
    { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Lachish', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261011013348/https://www.worldhistory.org/sennacherib/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const ashur614Place: EraLine = {
  id: 'ashur_614_place',
  name: 'Ashur',
  from: '-614',
  to: '-614',
  domain: 'land',
  mover: 'Media',
  summary: 'In 614 BCE the Medes sacked Ashur, the Assyrian city at Qal’at Sherqat.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: [
    {
      url: 'https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Nabopolassar', publisher: 'Wikipedia' },
  ],
};

const memphis671Place: EraLine = {
  id: 'memphis_671_place',
  name: 'Memphis',
  from: '-671',
  to: '-671',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Esarhaddon seized and plundered Memphis in 671 BC, and Taharqa fled south, leaving Egypt open.',
  waypoints: [{ name: 'Memphis', lat: 29.8544582, lng: 31.2615188 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Esarhaddon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Esarhaddon', publisher: 'Encyclopaedia Britannica' },
  ],
};

const taharqaMemphis690Place: EraLine = {
  id: 'taharqa_memphis_690_place',
  name: 'Memphis',
  from: '-690',
  to: '-690',
  domain: 'land',
  routeKind: 'site',
  mover: 'Kush',
  summary: 'Taharqa received the crown at Memphis in 690 BC and ruled Egypt and Kush as one kingdom.',
  waypoints: [{ name: 'Memphis', lat: 29.8544582, lng: 31.2615188 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Taharqa', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/dynasty/25-dynasty-nubians/', publisher: 'Livius' },
  ],
};

const taharqaMemphis669Place: EraLine = {
  id: 'taharqa_memphis_669_place',
  name: 'Memphis',
  from: '-669',
  to: '-669',
  domain: 'land',
  routeKind: 'site',
  mover: 'Kush',
  summary: 'Taharqa reoccupied Memphis and the delta in 669 BC, reversing the Assyrian capture of 671.',
  waypoints: [{ name: 'Memphis', lat: 29.8544582, lng: 31.2615188 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Taharqa', publisher: 'Wikipedia' },
    { url: 'https://www.livius.org/articles/dynasty/25-dynasty-nubians/', publisher: 'Livius' },
  ],
};

const ashkelon604Place: EraLine = {
  id: 'ashkelon_604_place',
  name: 'Ashkelon',
  from: '-604',
  to: '-604',
  domain: 'land',
  routeKind: 'site',
  mover: 'Babylonia',
  summary:
    'Nebuchadnezzar captured Ashkelon in 604 BC; its king was taken to Babylon and the city was plundered.',
  waypoints: [{ name: 'Ashkelon', lat: 31.673851, lng: 34.5752428 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nebuchadnezzar_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261005134210/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
  ],
};

const babylon648Place: EraLine = {
  id: 'babylon_648_place',
  name: 'Babylon',
  from: '-648',
  to: '-648',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary:
    'The siege of Babylon ended the civil war in 648 BC; the city fell and a great fire spread within it.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ashurbanipal', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Ashurbanipal/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const susa647Place: EraLine = {
  id: 'susa_647_place',
  name: 'Susa',
  from: '-647',
  to: '-647',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Ashurbanipal drove his army into Elam in 647 BC and leveled Susa, recording the triumph on tablet and wall.',
  waypoints: [{ name: 'Susa', lat: 32.2003687, lng: 48.2489839 }],
  sources: susa647.sources,
};

export const halys585: EraEvent = {
  id: 'halys_585',
  date: '-585',
  precision: 'year',
  title: 'An eclipse stops the Median-Lydian battle',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Media', 'Lydia'],
  figures: [],
  note: "Herodotus, followed by Pliny, ties the truce to a solar eclipse dated 28 May 585 BC, and Leloux discusses that day as the battle of the eclipse. Specialists doubt that Thales truly predicted it. A lunar reading would shift the clash toward 3 September 609 BC or 4 July 587 BC. Five seasons of war, 590 to 585, end on the Halys, with Cyaxares dead soon after. No battlefield town is named.",
  mapNote: 'Neither account gives a place for this fight: the longer one prints the historian declining to name the battlefield, and the identifications offered elsewhere are not in either text used here. The Halys is a boundary, not a site, so no point is pinned and no line is drawn.',
  levels: {
    primary: {
      cause: "The Medes and the Lydians had fought for years across Anatolia, and neither side could break the other. Season after season the border stayed in arms.",
      what: "During a battle the daylight failed and the field went dark. Both hosts stopped at once, taking the sudden night as a sign to cease.",
      consequence: "The rivals made peace and accepted a river as the boundary of their lands. The Median ruler died not long after that settlement.",
    },
    secondary: {
      cause: "Cyaxares held the Median throne from about 625 BC until his death in 585. His troops had already crushed Mannai, overrun Urartu in the Armenian highlands, and in 612–609 helped Babylon destroy Assyria, keeping Harran when the victors split the spoil. Only then did he turn west. The struggle with Lydia occupied the five seasons 590 to 585, a frontier war of raids and pitched meetings with no decisive trophy.",
      what: "Whatever sign appeared in the sky, the campaign closed when both crowns agreed to stop. They fixed the Halys as the line that would divide Median power from the Lydian kingdom. No town is named as the battlefield, so the peace is a water frontier, not a pin on a ridge. Cyaxares died shortly after the swords were sheathed.",
      consequence: "The Halys line was a negotiated border, not the prize of a sack. Each kingdom kept its own bank, and the long inland fighting ceased. His death in that same season made the truce the last act of his reign. No list of the slain has come down from either court.",
    },
    university: {
      cause: "Herodotus, writing the Histories about a hundred and fifty years later, is the ancient author who connects a change of day into night with a clash between those two inland powers. He names Thales of Miletus as the man who predicted the shadow. If that claim holds, this is the earliest eclipse said to have been known before it happened. Astronomers who test the tale against visibility find one solar match for the region and the age: 28 May 585 BC, a date Pliny also reached from the eclipse rather than from a palace diary. Kevin Leloux’s essay in Polemos takes that May day as the working date of the battle of the eclipse.",
      what: "The forecast is the weak joint. Nothing in the surviving Milesian tradition shows a method by which Thales could have timed a total solar eclipse, and many specialists now treat the prediction as legend wrapped around a real darkening. An alternative drops the solar event. Some argue that the historian described a dusk-time lunar eclipse, which would move the fighting off 585 and toward 3 September 609 BC or 4 July 587 BC, nights when such eclipses did occur. Those lunar candidates satisfy a different sky and dissolve the link to Pliny’s solar year.",
      consequence: "If the solar dating stands, the oath that ended hostilities belongs in 585, the same year the Median throne changed hands. If a lunar dating stands, the soldiers stopped a generation earlier and the famous May eclipse is only a later synchronism. Either way the political result reported for the end of the war is a fixed river frontier, while the heavenly sign remains a problem in early Greek science. Robin Waterfield’s translation still supplies the narrative spine, but the omen, the sage, and the calendar do not all have to be true together.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Halys",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Cyaxares",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Highland folk and a western realm kept clashing across many seasons. Neither gained ground, while one clash stayed unfinished.",
    what: "Mid-fight, sunshine flipped to gloom. Every fighter froze. Later writers tie that gloom to a full sun-hiding.",
    consequence: "A wedding locked the truce. A girl wed the other ruler’s boy. A stream split the lands, and the highland ruler perished.",
  },
};

export const elamKassite1158: EraEvent = {
  id: 'elam_kassite_1158',
  date: '-1158',
  precision: 'year',
  title: 'Elam ends the Kassite kingdom',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Elam', 'Babylon'],
  figures: [],
  note: 'The chronology is not settled. Wikipedia gives the reign as about 1184 to 1155 BC on the middle chronology and dates the invasion of Kassite Babylonia to 1158 BC, while Britannica dates the destruction of the Kassite dynasty to about 1155 BC. Both accounts agree the campaign was led by Shutruk-Nahhunte and that the Kassite line ended in it.',
  mapNote: 'The march runs from Susa, the Elamite highland capital, to Babylon on the plain; the raid fell on Babylon, Sippar and Eshnunna, and the later Assyrian burning of Susa is shown by its own line.',
  levels: {
    primary: {
      cause: 'A king of Elam, whose capital was Susa, went to war with the Kassite kings of Babylonia. His wife came from the Kassite royal family, and a change of king in Babylon gave him a reason to march.',
      what: 'The Elamite army invaded Babylonia in 1158 BC. It took the great cities of the plain, and the soldiers carried off statues and old royal steles back to Elam as offerings to their god.',
      consequence: 'The Kassite dynasty fell, and Elam held a short empire over Mesopotamia. Babylonian kings recovered the land within about forty years and wrote the Elamite empire out.',
    },
    secondary: {
      cause: 'Shutruk-Nahhunte founded the Shutrukid dynasty of Elam and turned against Kassite Babylonia, whose throne had passed from Meli-Shipak II to Zababa-shuma-iddin. The Elamite royal house had married into the Kassites for decades, so the change of dynasty in Babylon gave a claim of kinship to press.',
      what: 'Wikipedia dates the invasion of Kassite Babylonia to 1158 BC and says the army carried off monuments from cities including Babylon, Sippar and Eshnunna, among them the victory stele of Naram-Sin, on which the king added his own Elamite inscription. Britannica, in its account of Elam, says the Elamite kings took many ancient monuments and destroyed the Kassite dynasty about 1155 BC.',
      consequence: 'Elam installed its own rule in Babylonia for a generation, the only time an Elamite king sat over the southern plain. Nebuchadnezzar I of Babylon reversed the conquest within about forty years, and later Babylonian poets lamented the fall of the Kassites as a catastrophe.',
    },
    university: {
      cause: 'The Elamite invasion is the hinge between two weak centuries, and the chronology is built from king lists, economic tablets and a royal genealogy rather than annals. Kassite Babylonia had been exhausted by Assyrian pressure and internal disputes; the Elamite throne under the Shutrukids was newly aggressive, and its kings styled themselves rulers of Anshan and Susa, with the highland grain and manpower behind them.',
      what: 'Shutruk-Nahhunte invaded in 1158 BC by the middle chronology and defeated the Kassites. The plunder is unusually well documented, because his Elamite dedication on the victory stele of Naram-Sin names the campaign, and Babylonian and Elamite sources preserve the same practice of carrying off divine and royal images. Britannica dates the final destruction of the Kassite dynasty to about 1155 BC. The stele of the law of Hammurabi is named among the same loot, so the campaign is documented by the objects it moved as much as by the battles it won.',
      consequence: 'The Elamite empire of Mesopotamia lasted only a few decades, since Nebuchadnezzar I of Babylon recovered the south around 1120 BC and, by Babylonian claim, brought back the cult statue of Marduk. What the raid changed was ideology more than borders, because the removal of gods, steles and royal monuments became a standard claim of legitimacy in later Babylonian and Assyrian writing, and the Elamite kings had shown exactly how such a claim was made.',
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Shutruk-Nahhunte",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.iranicaonline.org/articles/elam-i/",
      publisher: "Encyclopaedia Iranica",
    },
  ],
  story: {
    cause: "The Elamite king had married a Babylonian princess. A palace coup gave him a pretext.",
    what: "His soldiers grabbed the plain’s great cities. They hauled old statues home for their god.",
    consequence: "The old royal line was finished. Babylon’s own kings won the land back within a lifetime.",
  },
};

export const sardis546: EraEvent = {
  id: 'sardis_546',
  date: '-546',
  precision: 'year',
  title: 'Sardis falls to Cyrus, and Lydia ends',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Lydia', 'Persia'],
  figures: [],
  note: "The storm of Sardis is dated 546 after fighting at Pteria. Herodotus adds a defeat at Thymbra and a burning of that first town. The Nabonidus Chronicle may point to a Persian campaign about 547, but its verb can mean that the enemy king was killed or only that his power was destroyed. Leloux argues for execution. Bacchylides and Herodotus tell a pyre, with Apollo and a later journey beside Cambyses.",
  mapNote: 'Sardis, ruined Lydian capital about fifty miles east of modern İzmir, stormed by Cyrus after a short siege; the acropolis spur above the Hermus plain is the ground both accounts describe, and the earlier action at Pteria is not fixed.',
  levels: {
    primary: {
      cause: "Croesus, king of Lydia, feared Persia’s rising power and chose to strike first, marching into Cappadocia to force a war on his own terms.",
      what: "The armies clashed at Pteria. Croesus fell back on his capital, and Cyrus followed, besieged the city, and took it in 546 BC.",
      consequence: "Lydia’s independence ended with that capture. The last native dynasty lost the throne, and the royal seat passed into Persian hands.",
    },
    secondary: {
      cause: "Once Cyrus had overthrown the Medes in 550, the Lydian crown faced a neighbour more dangerous than the old inland empire. Croesus did not wait to be invaded. He crossed into Cappadocia, the upland that lay between his rich capital and the new Persian realm, hoping a forward battle would keep the war off his own gates.",
      what: "Pteria did not end the contest. The Lydian king withdrew toward Sardis, looking for time to gather strength. Cyrus refused the pause, pursued him home, and stormed the city after a short siege in 546. Greek storytellers add a second defeat at Thymbra on that retreat, and a burning of Pteria so the pursuer could not use it as a base.",
      consequence: "The storm of Sardis finished Mermnad rule. The kingdom that had minted famous gold did not recover its freedom, and the western seat of power became Persian. Whatever happened to the captive himself, the dynasty was over and Lydia remained inside the empires that followed.",
    },
    university: {
      cause: "The Delphic oracle, as Herodotus gives it in Book 1, told Croesus that if he marched against the Persians he would destroy a great empire. The ambiguity is the classic trap: the empire destroyed was his own. Behind the riddle is a real diplomatic moment. He formed a coalition with Nabonidus of Babylon, while Egypt and Sparta promised troops they did not deliver in time. The offensive was an attempt to break Persian momentum in the Cappadocian uplands before a king fresh from the Median overthrow could choose the hour.",
      what: "Disagreement begins at the first battlefield. One ancient line has the Lydian king beaten, the town burned to deny a base, then a further rout at Thymbra. Another leaves that opening clash inconclusive and stresses the surprise at the capital in 546, a brief siege of a ruler who thought he had a season to recruit. The Nabonidus Chronicle is read by some as a Persian march about 547 in which Cyrus killed the enemy king, took his goods, and planted a garrison. The verb can mean kill or only destroy as a military power, so the tablet cannot by itself prove a death.",
      consequence: "Kevin Leloux keeps the chronicle as a Lydian campaign and concludes that Cyrus did execute his prisoner. Greek imagination, on that view, built the pyre from fires in the wooden lower town. Bacchylides has the king try to burn himself and then be seized. Herodotus has a sentence of death by fire, a rescue by Apollo, and a survivor who later accompanies Cambyses II into Egypt. Those endings cannot all be true. What stands is the political result: independence did not return, and the Mermnad house was finished. Cyrus even took up gold coinage, the conquered mint outliving the conquered throne.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Croesus",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Croesus",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A wealthy ruler dreaded a rising neighbour and struck a loyal settlement.",
    what: "The neighbour’s chief stormed the hill stronghold after a brief blockade.",
    consequence: "The wealthy realm finished. Winners kept the stronghold as their base.",
  },
};

export const ecbatana550: EraEvent = {
  id: 'ecbatana_550',
  date: '-550',
  precision: 'year',
  title: 'Cyrus takes Ecbatana, and the Median kingdom ends',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Media', 'Persia'],
  figures: [],
  note: 'The two accounts give the end of Media in different keys: one has the Median troops mutiny after three years of fighting and the king handed over to Cyrus, the other dates the war from 553 and records a rebellion and a capture without the mutiny story. Both fix the year at 550 BC and both name Ecbatana. The Babylonian Chronicle quoted on both sides carries the booty the other way, from Ecbatana back to Anshan, so the direction of the march is disputed and no line is drawn.',
  mapNote: 'Median capital of Astyages, seized by Cyrus II in 550 BC; the citadel mound lies within modern Hamadān, which the sources equate with the ancient city.',
  levels: {
    primary: {
      cause: 'Astyages was the great king of the Medes, and the Persians obeyed him. Cyrus, a Persian prince said by Greek historians to be his grandson, grew strong and rebelled against his overlord.',
      what: 'In 550 BC, after three years of war, Astyages’ own troops mutinied and handed him over to Cyrus. Cyrus then captured the Median capital, Ecbatana, and carried off its silver and gold.',
      consequence: 'The Median kingdom came to an end, and its lands and treasure passed to Persia. Cyrus founded the Achaemenid Empire, which ruled for more than two centuries afterwards.',
    },
    secondary: {
      cause: 'Astyages had ruled the Median kingdom from 585 BC, holding sway over many peoples of western Iran, including the Persians centred on Anshan. Around 553 BC Cyrus II, king of Anshan, refused to submit any longer and rose in revolt. Greek historians claimed Cyrus was Astyages’ grandson through his daughter Mandane, yet modern scholars usually treat that tale as legend, so the quarrel was above all between an overlord and an ambitious vassal.',
      what: 'Fighting lasted three years. The Babylonian Chronicle records that in 550 BC Astyages called out his army, that his troops revolted against him and delivered him in fetters into Cyrus’ hands, and that Cyrus then marched on Ecbatana, the great Median capital, seized the royal residence and plundered it, carrying its silver, gold and other valuables away to Anshan.',
      consequence: 'The defeat ended the Median kingdom, and its territory, army and treasury passed to the Persians, while Ecbatana itself became an Achaemenid summer capital and royal storehouse of wealth. Ancient writers agree that Cyrus treated the captive Astyages with clemency, though Herodotus and Ctesias disagree about his later fate. The conquest turned the Achaemenid house from Median subjects into masters of the largest realm the region had yet seen.',
    },
    university: {
      cause: 'Under Astyages, who reigned from 585 BC according to the Median king-list, the Median kingdom exercised hegemony over the Iranian tribes and over the Persian clan of Anshan, whose rulers had long intermarried with the Median house. Herodotus presented Cyrus II as Astyages’ grandson through Mandane; modern scholarship generally rejects the genealogy as dynastic propaganda, and the Neo-Babylonian evidence casts the conflict instead as a revolt of a subordinate ruler. Cyrus broke with Media in 553 BC.',
      what: 'The fall of Media is fixed by the Nabonidus Chronicle, whose entry for the sixth year of Nabonidus, read as 550/549 BC, records that Astyages mobilised against Cyrus, king of Anshan, that his own army revolted and surrendered him in fetters to Cyrus, and that Cyrus marched against the land of Ecbatana, seized the royal residence, and transported its silver, gold and other valuables as booty to Anshan. Herodotus instead places the decisive mutiny at Pasargadae after three years of fighting, and most modern reconstructions adopt 550 BC for the capture of the Median capital.',
      consequence: 'The capture of Ecbatana transferred the Median heartland, its accumulated treasury and its military manpower to the Persians, converting an overlord and vassal relationship into a single monarchy that Greek authors long still associated with the Medes. All sources agree the deposed Astyages was spared and treated with clemency, whether retained at Cyrus’ court or appointed as a governor in Parthia, though the circumstances of his death remain unknown. The conquered capital kept lasting fiscal weight as an Achaemenid and later Parthian royal residence and treasury until Alexander seized it in 330 BC.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ecbatana', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Medes', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Astyages', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Ecbatana', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "A subject noble turned on the master his folk once served.",
    what: "His soldiers switched sides and gave him up. The winner seized the hill city.",
    consequence: "The old realm finished. Its soil and shining hoard went to fresh rulers.",
  },
};

const sardis546Place: EraLine = {
  id: 'sardis_546_place',
  name: 'Sardis',
  from: '-546',
  to: '-546',
  domain: 'land',
  mover: 'Persia',
  summary:
    'Sardis, the Lydian capital on the spur above the Hermus plain about fifty miles east of modern Izmir, stormed by Cyrus II of Persia after a short siege; the modern village at the mound is Sart.',
  waypoints: [{ name: 'Sardis', lat: 38.4884501, lng: 28.0401682 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Croesus', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Sardis', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Croesus', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Sardis', publisher: 'Encyclopaedia Britannica' },
  ],
};

const ecbatana550Place: EraLine = {
  id: 'ecbatana_550_place',
  name: 'Ecbatana',
  from: '-550',
  to: '-550',
  domain: 'land',
  mover: 'Persia',
  summary:
    'Ecbatana, the Median capital whose citadel mound lies inside modern Hamadan in western Iran, seized by Cyrus II in 550 BC, after which its silver and gold were carried off to Persia.',
  waypoints: [{ name: 'Ecbatana', lat: 34.80639, lng: 48.51611 }],
  sources: ecbatana550.sources,
};

export const megiddo609: EraEvent = {
  id: 'megiddo_609',
  date: '-609',
  precision: 'year',
  title: 'Necho II kills King Josiah at Megiddo',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Judah'],
  figures: [],
  note: "Josiah was killed at Megiddo by Necho II, who then made Jehoiakim his vassal. The battle tradition dates the fight to June or July 609 BC and sends Necho toward Carchemish to join fading Assyria against Babylon. The life of Josiah quotes 2 Kings 23:29, that Necho slew him at Megiddo when he saw him, and it does not put a year in that sentence. It dates the pharaoh’s Syrian campaign to 608 BCE. The verse’s wording is abrupt enough that a formal pitched battle is not certain. Figures for a silver and gold tribute are marked as needing a citation, so they are left out of the narrative.",
  mapNote: 'Megiddo, a town and small rise in the land of Judah, was the place where the Egyptian host of Necho II met the force of King Josiah in 609 BCE and the king was killed. No second town is named by both accounts as part of this fight.',
  levels: {
    primary: {
      cause: "Pharaoh Necho II led Egypt north to help the hard-pressed Assyrians, and his road crossed land that Josiah, king of Judah, meant to deny him.",
      what: "Josiah challenged the pharaoh at Megiddo. The Egyptians won, and Necho slew the king of Judah there.",
      consequence: "Judah lost Josiah. Necho set Jehoiakim on the throne as his own vassal, and the little kingdom had to serve Egypt.",
    },
    secondary: {
      cause: "Assyria was failing and Babylon was rising, so Necho marched to keep Mesopotamia divided by saving the older empire. He brought his force onto the ground of the old northern kingdom of Israel. Josiah, hoping to bind Israel and Judah together under Babylon’s protection, chose to stand in the pharaoh’s way rather than let an Egyptian army pass.",
      what: "The meeting was at Megiddo. The Hebrew verse, 2 Kings 23:29, says Necho slew him there when he saw him, a line so sudden that readers still ask whether a drawn battle was fought or whether the king was killed at the first encounter. The Egyptian side is recorded as victorious, and Josiah is marked among the dead. Judah’s chosen successor did not keep the crown.",
      consequence: "Necho replaced that successor with Jehoiakim and laid tribute on the kingdom, turning Judah into an Egyptian vassal. The arrangement was brief in the wider war. Assyria was soon wiped out, Egypt drew back, and the king Necho had planted in Jerusalem had to bow to Babylon instead.",
    },
    university: {
      cause: "Egyptian intervention in the last Assyrian crisis was a policy of balance. If Babylon swallowed the whole of Mesopotamia, Egypt’s flank in the Levant would face one empire rather than two exhausted rivals. Necho’s northward march, remembered as help for the hard-pressed Assyrians and as a Syrian campaign, followed from that calculation. Judah’s interest ran the other way. Josiah’s reformers’ kingdom had room to imagine Israel and Judah reunited if Babylon, not Egypt, were patron of the highlands. Blocking the pharaoh at Megiddo was the military expression of that hope.",
      what: "The killing is better attested than the shape of the combat. Second Kings 23:29 reports that Necho slew Josiah at Megiddo when he saw him. The words when he saw him have invited the reading that this was a death at a meeting, not a day-long engagement of formed lines. Against that, the tradition of the clash still calls it a battle, gives the victory to the Twenty-sixth Dynasty, and sets a dagger beside Josiah’s name. June or July 609 BCE is the date attached to the battle tradition. A life of the king dates the wider Syrian effort to 608 BCE and leaves the verse undated. Until those calendars are reconciled, the year is the fragile part of the story, and the place and the death are the firm part.",
      consequence: "Succession shows who won, more clearly than any lost order of battle. Josiah’s own nominee was removed. Jehoiakim, Necho’s nominee, received the throne and a demand for tribute, the talents of silver and gold stated beside that appointment remaining too weakly cited to fix as quantities. Egyptian vassalage was real and short. Once Assyria disappeared and the pharaoh’s army left Syria, the king installed at Megiddo’s aftermath had to accept Babylonian supremacy. Josiah’s death thus opened a brief Egyptian decade in Judah and closed it in the same generation.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Megiddo_(609_BC)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Josiah",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A Nile ruler led fighters northward across a small kingdom. He hoped to help distant friends.",
    what: "The local ruler blocked them on the road. Nile fighters triumphed, and he died.",
    consequence: "The small kingdom lacked its ruler. Nile masters planted another upon the seat.",
  },
};

const megiddo609Place: EraLine = {
  id: 'megiddo_609_place',
  name: 'Megiddo',
  from: '-609',
  to: '-609',
  domain: 'land',
  mover: 'Egypt',
  summary: 'In 609 BC the Egyptian host of Necho II met and defeated the force of King Josiah of Judah at Megiddo, where the king was killed.',
  waypoints: [{ name: 'Megiddo', lat: 32.5786915, lng: 35.1806937 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Megiddo_(609_BC)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Josiah', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Necho-II', publisher: 'Encyclopaedia Britannica' },
  ],
};

/**
 * The first recorded Olympic festival, -776, from Wikipedia "Ancient Olympic Games" and
 * Britannica "ancient-Olympic-Games" (Wayback capture; the live URL 403s). Neither page
 * prints coordinates, so the pin is the Nominatim place=town node for Ancient Olympia, the
 * settlement that grew beside the sanctuary; the archaeological-park polygon was rejected.
 */
export const olympia776: EraEvent = {
  id: 'olympia_776',
  date: '-776',
  precision: 'year',
  title: 'First Recorded Olympic Festival at Olympia',
  kind: 'treaty',
  fronts: ['greece_and_aegean'],
  countries: ['Elis'],
  figures: [],
  note: "The traditional date 776 BC is shared, as are Olympia, Elis, Zeus, and the four-year Olympiad used as a chronological unit. Coroebus of Elis, called a cook and winner of the sprint, is the first name on the champion list. Earlier beginnings are treated as myth rather than evidence. The August–September window and the abolition about 394 AD by Theodosius I or his son belong to the long history of the festival. Cynisca, Ladas, and later victors illustrate the catalogue; they are not claims about the meeting of 776 BC. No sacred-truce clauses are set out in these passages.",
  mapNote: 'Ancient Olympia in Elis, in the northwestern Peloponnese, is the town beside the sanctuary where the festival ran every four years. Elis sent its truce runners out from here toward the cities beyond. No army route belongs to a season of meetings: every account places the contest on this single ground.',
  levels: {
    primary: {
      cause: "Greek cities met at the sanctuary of Olympia in Elis to honour Zeus, and athletic contests were part of that worship.",
      what: "The recorded series begins in 776 BC, when Coroebus of Elis won the short sprint called the stade.",
      consequence: "The four-year gap between meetings, an Olympiad, became a block by which Greeks later dated their history.",
    },
    secondary: {
      cause: "These meetings were a religious festival before they were a sporting circuit. The city-state of Elis, in the northwestern Peloponnese, staged them at Olympia for Zeus, among the Panhellenic gatherings of the Greek world. Myth offered tales of a foundation far older than any written list. Historical reckoning sets those tales aside and starts from the catalogue of victors.",
      what: "The catalogue opens in 776 BC with Coroebus of Elis, called a cook, winner of the sprint. Later writers identified a year by the stadion champion of its Olympiad, using formulae such as the third year of the eighteenth Olympiad, when Ladas of Argos won. The gathering itself fell every four years, between 6 August and 19 September.",
      consequence: "That four-year interval became a chronological unit so familiar that late historians measured time by it. Celebration continued after Rome ruled Greece in the second century BC. The festival was abolished about 394 AD by Theodosius I or by his son, because the cult was pagan. Cynisca of Sparta shows another face of the rules: she did not run, yet she was listed as a victor as owner of a winning four-horse team.",
    },
    university: {
      cause: "The date 776 BC is an entry in a victor catalogue, not the bottom of an excavation trench. Claims of a much earlier Olympics are filed as myth rather than evidence, although Greek tradition itself supplied a mythic origin for the sanctuary games. Administration belonged to Elis, in the northwestern Peloponnese, and the divine honourand was Zeus. As with nearly all Greek athletic meetings, competition was intrinsic to a religious festival, not an attachment to one. The season occupied late summer, every fourth year, between the sixth of August and the nineteenth of September. Naming years from the stadion winner shows how far the meeting entered public chronography.",
      what: "Coroebus, a cook from Elis, stands first, for the sprint of 776 BC. The catalogue’s later method is visible in set phrases that locate a year inside a numbered Olympiad by the man who took the stade, Ladas of Argos being the stock illustration. Other famous lines display the range of events across centuries rather than the contents of the first gathering: Cynisca of Sparta, first woman entered, as proprietor of a tethrippon; Pheidolas of Corinth and the mare Aura, victorious in 512 BC after throwing her rider at the start; the horse Pherenikos in the 470s BC; the emperor Tiberius steering a four-horse chariot; Nero with a ten-horse team; Herodorus of Megara, ten times trumpet champion; and Varastades, an Armenian prince, boxing victor of the 291st Olympiad in the fourth century AD.",
      consequence: "Roman government from the second century BC did not extinguish the festival, which is why an emperor could drive a team there centuries afterward. Suppression came about 394 AD, when Theodosius I or his son closed the games over their pagan associations. By then the Olympiad was a historian’s measuring rod. Imitation meetings under the same name, planted in other Greek cities, show that the Elean original had become the pattern. What the first recorded gathering contained beyond a sprint, a sanctuary, and a god is thinner than the later roll of champions. The secure statement is the year, the place, the cult, and the four-year rhythm.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Ancient_Olympic_Games",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/sports/ancient-Olympic-Games",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "People from many towns gathered at a holy place. A special pause let visitors travel safely.",
    what: "The oldest winner written down was a local sprinter. Only his dash heads the roll.",
    consequence: "Every fourth summer turned into a clock. Writers afterwards numbered seasons by those meetings.",
  },
};

export const pheidonOlympia668: EraEvent = {
  id: 'pheidon_olympia_668',
  date: '-668',
  precision: 'year',
  title: 'Pheidon of Argos seizes the games at Olympia',
  kind: 'invasion',
  fronts: ['greece_and_aegean'],
  countries: ['Argos', 'Elis'],
  figures: ['pheidon'],
  note:
    'The longer record dates the reign to the first half of the 7th century BC, perhaps 680 to 660, resting on a story in Herodotus that carries no date, with the later Eusebius and Pausanias argued to show control of the festival passing to the Pisatans in 668 BC. The shorter record prints flourished in the 7th century BC, notes that Herodotus implied about 600 BC and that some later writers gave the 8th century BC, then places most scholars in the early 7th century, and dates the seizure of the games to perhaps 672 or 668 BC. The year used here, 668 BC, is where those two lines of argument meet; the older claim that Pheidon struck the first silver coinage is printed only to be rejected, since mainland coinage begins late in the 7th century BC.',
  mapNote:
    'Olympia in Elis, in the northwestern Peloponnese, the town beside the sanctuary where the games were run and where he took the presidency.',
  levels: {
    primary: {
      cause: 'Argos grew strong under Pheidon and pushed outward over the Argolid, while Sparta rose beside it.',
      what:
        'Pheidon marched across the Peloponnese and seized Olympia, taking the presidency of the games away from the officials of Elis.',
      consequence:
        'He set standard weights and measures across the Peloponnese, and later Greeks called them Pheidonian after him.',
    },
    secondary: {
      cause:
        'Pheidon ruled Argos in the first half of the 7th century BC. Argive expansion ran into Sparta, and in 669/8 the Argives won at Hysiae and took the plain of Thyrea on the frontier, possibly the farthest edge of his reach southwards.',
      what:
        'Herodotus reports that Pheidon expelled the Elean officers who presided at Olympia and judged the contests himself. Later writers are read to show that in 668 BC control of the festival passed to the Pisatans, and historians tie that takeover to him. The shorter record adds that he united the region of Temenus and marched across the Peloponnese to seize Olympia.',
      consequence:
        'The Elean presidency slipped only briefly, but the measures lasted: they remained in effect in the Peloponnese long after his death and were used at Athens before the reforms of Solon. Aristotle kept the memory of a king who became a tyrant, perhaps for the display of power at the festival.',
    },
    university: {
      cause:
        'Every dating of this reign is argued. The reign sits near 680 to 660 BC where the takeover falls in 668, yet Herodotus implied about 600 BC and some later writers gave the 8th century BC. Ephorus set Pheidon ten generations after Temenus, founder of the line, the Dorian dynasty claiming Heraclid descent; Tomlinson reads an anti-Spartan coalition behind the growth, answering the Spartan conquest of Messenia.',
      what:
        'He expelled the Elean presiding officers and judged the games himself, an act Herodotus handed down as the peak of pride among the Greeks. The seizure sits with the win at Hysiae in 669/8 BC and the taking of Thyrea toward Sparta. The shorter record dates it to perhaps 672 or 668 BC, stresses the march across the Peloponnese, and calls him ruler of the whole Argolid peninsula, tenth in descent from Temenus.',
      consequence:
        'Two legacies outlasted the rule: weights and measures kept in the Peloponnese and used at Athens before Solon, and a name for tyranny, read by some as a memory of display like Gyges of Lydia. Ephorus called him first to strike silver money, a claim now set aside since mainland coinage begins late in the 7th century BC, and the Argive recovery broke against an alliance of Sparta and Elis.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pheidon_of_Argos', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Pheidon', publisher: 'Encyclopaedia Britannica' },
  ],
  story: {
    cause: "One bold ruler swelled in power. He spread through nearby hills as a rival people climbed too.",
    what: "He crossed the southern peninsula and grabbed the festival. He stripped local hosts of control.",
    consequence: "He fixed matching sizes for trade goods. Neighbours afterwards named those sizes for him.",
  },
};

export const pheidon: EraFigure = {
  id: 'pheidon',
  name: 'Pheidon',
  role: 'King of Argos',
  country: 'Argos',
  allegiance: 'Argos',
  note:
    'The two records part on dates and stay together on deeds. The longer one places the reign in the first half of the 7th century BC, perhaps 680 to 660, on a story in Herodotus that gives no date, with Eusebius and Pausanias used to fix the takeover of the festival at 668 BC. The shorter one prints flourished in the 7th century BC, rejects the 600 BC implied by Herodotus and the 8th century of some later writers, sides with most scholars in the early 7th century, and dates the seizure to perhaps 672 or 668 BC. Both hand down the tyranny reputation and the measures; only the shorter one preserves the coinage claim, and only to reject it.',
  bio: {
    primary:
      'Pheidon was a strong king of Argos in the 7th century BC. He marched across the Peloponnese, seized the games at Olympia, and fixed the weights and measures later Greeks called Pheidonian.',
    secondary:
      'Pheidon ruled Argos, probably near 680 to 660 BC. He reunited the Argolid, held the line of descent from Temenus, and won over Sparta at Hysiae in 669/8, taking the plain of Thyrea. He expelled the Elean officers at Olympia and judged the games himself, in most readings in 668 BC. His measures outlived him, and Aristotle remembered a king who turned to tyranny.',
    university:
      'Pheidon, tenth after Temenus in Ephorus, led the Dorian dynasty of Argos, which claimed Heraclid descent. His chronology rests on an undated story in Herodotus, corrected toward 668 BC by Eusebius and Pausanias, against the 600 BC implied by Herodotus and the 8th century of later writers; most scholars keep him in the early 7th century. At Olympia he expelled the Elean presiding officers and judged the contests, an act Herodotus handed down as the peak of pride among the Greeks. Ephorus named him first to strike silver money, rejected now because mainland coinage begins late in the 7th century BC. Some read his tyranny as a memory of display like Gyges of Lydia, and the Argive recovery ended against the alliance of Sparta and Elis.',
  },
  sources: pheidonOlympia668.sources,
};

export const olympia776Place: EraLine = {
  id: 'olympia_776_place',
  name: 'Olympia',
  from: '-776',
  to: '-776',
  domain: 'land',
  mover: 'Elis',
  summary: 'In 776 BCE the record names one victor: Coroebus of Elis, who won the stade, a short straight sprint run at Olympia. One race, one name, the first on the list. Four years became a counting block. Greeks later dated treaties, wars, and histories by the Olympiad, so 776 BCE became the calendar anchor for Greek chronology.',
  waypoints: [{ name: 'Olympia', lat: 37.6441431, lng: 21.6252677 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ancient_Olympic_Games', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/sports/ancient-Olympic-Games', publisher: 'Britannica' },
  ],
};

export const babylon689: EraEvent = {
  id: 'babylon_689',
  date: '-689',
  precision: 'year',
  title: 'Sennacherib destroys Babylon',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: ['sennacherib'],
  note: 'Livius calls the sack an act of impiety and says the people were moved to Nineveh. The Britannica life records the plundering and levelling of the temples in 689 BCE and does not describe that deportation.',
  mapNote: 'Babylon on the Euphrates is the city Sennacherib sacked in 689 BCE, the same ruin later rebuilt by Esarhaddon.',
  levels: {
    primary: {
      cause: 'The Assyrian king had already marched south more than once, because Babylon kept choosing rulers of its own.',
      what: 'In 689 BCE he took the city, broke it, and let his soldiers strip the temples.',
      consequence: 'Babylon lay ruined. Its crowds were sent away, and no friendly prince was left on the throne.',
    },
    secondary: {
      cause: 'Sennacherib’s early years were spent answering southern revolts. Chaldean leaders and city factions crowned rivals, so each Assyrian victory was followed by another rising. Babylon was not a border fort that could be ignored. It was the cult centre of the land he meant to rule, and a rebel king there undid the last campaign.',
      what: 'The decisive blow came in 689 BCE. He conquered the city and destroyed it. Temples were plundered and levelled rather than left as a loyal shrine. Livius records the sack as a religious outrage, because the bond he broke was the one Babylonians believed tied heaven to the ground.',
      consequence: 'Ruin replaced a vassal court. People were removed toward Nineveh, and the site was left quiet until a later Assyrian ruler repaired what this campaign had smashed. The year did not end the Babylonian problem. It only showed how far the king would go when milder settlements failed.',
    },
    university: {
      cause: 'Southern Mesopotamia had resisted incorporation since Sennacherib succeeded his father. Local dynasts, especially Chaldean chiefs, treated the throne of Babylon as theirs to fill, and Assyrian garrisons never made that claim stick. A king who wanted one realm from the Tigris to the Persian Gulf therefore faced a political centre that could enthrone an enemy whenever his field army went home.',
      what: 'Chronicles and later handbooks place the catastrophe in 689 BCE. The Britannica account says he conquered and destroyed Babylon, plundering and levelling its temples. A Near Eastern survey on Livius describes the same sack, adding that inhabitants were shifted to the Assyrian capital and that the broken axis between heaven and earth made the deed impious in Babylonian eyes. The two reports agree on the year, the conqueror, and the wrecking of the city.',
      consequence: 'What remained was an empty capital and a warning. Deportation punished the population, and the unoccupied ground advertised that rebellion could cost a holy city its walls and its gods. The quiet did not last into the next reign: Esarhaddon restored the ruins, which shows that even the victor’s house soon judged permanent destruction too costly to keep.',
    },
  },
  story: {
    cause: 'Southern rebels kept crowning their own ruler. Nineveh’s king lost patience.',
    what: 'His soldiers wrecked the great city in 689 BCE. Holy houses were looted.',
    consequence: 'People were driven out. The broken town stood empty until a later king repaired it.',
  },
  sources: [
    {
      url: 'https://web.archive.org/web/20261103122222/https://www.britannica.com/biography/Sennacherib',
      publisher: 'Encyclopaedia Britannica',
    },
    { url: 'https://www.livius.org/articles/place/babylon/', publisher: 'Livius' },
  ],
};

export const babylon626: EraEvent = {
  id: 'babylon_626',
  date: '-626-11-23',
  precision: 'day',
  title: 'Nabopolassar takes the throne of Babylon',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Babylon', 'Assyria'],
  figures: ['nabopolassar'],
  note: 'Britannica dates the seizure of Babylon’s throne and the start of the Neo-Babylonian kingdom to 626 BCE. Livius, citing chronicle ABC 2, gives the day he was recognised as king as 23 November 626. A Wikipedia infobox prints the same coronation day.',
  mapNote: 'The route links Uruk, where Nabopolassar resisted the Assyrian siege, with Babylon, where he was crowned on 23 November 626 BCE.',
  levels: {
    primary: {
      cause: 'Assyrian governors still held Babylon, but the south was already restless after years of hard rule.',
      what: 'On 23 November 626 BCE Nabopolassar was accepted as king there and founded a new Babylonian realm.',
      consequence: 'A Chaldean house now ruled from Babylon. The change began the wars that later brought Assyria down.',
    },
    secondary: {
      cause: 'After Ashurbanipal’s death the Assyrian crown was unsteady, and Babylon’s people had little love for governors sent from the north. Revolt was already in the air before any single chief took the title. The city wanted a king of its own rather than another viceroy.',
      what: 'Nabopolassar, a Chaldean, seized that opening. Britannica says that in 626 BCE he took Babylon’s throne and established the Neo-Babylonian Empire. A chronicle notice used by Livius dates the recognition to 23 November 626, the day the new reign is reckoned to begin.',
      consequence: 'From that November the south had a dynasty that would outlast Assyria. His son Nebuchadnezzar later widened the same kingdom. The first step was not a siege of Nineveh but a coronation inside Babylon, which turned a provincial rising into a royal house.',
    },
    university: {
      cause: 'The late Assyrian empire ruled Babylon through appointed governors, yet the southern plain had a long habit of rejecting that arrangement. When the great king Ashurbanipal died, rival claimants and local soldiers made the dual monarchy fragile. A Chaldean leader could present himself as the restorer of Babylon’s own kingship rather than as one more northern official.',
      what: 'Reference works place the founding act in 626 BCE. Encyclopaedia Britannica states that Nabopolassar seized the throne of Babylon in that year and established the Neo-Babylonian Empire. Livius, following the Babylonian chronicle ABC 2, says he was recognised as king on 23 November 626, and treats the date as the start of the insurrections against Assyria. The year and the city are the shared core, while the November day is the chronicle’s finer dating.',
      consequence: 'Recognition in the city mattered more than a single battlefield. It created a court able to hire allies, including the Medes, and to carry the war north in the following decade. Nineveh’s fall in 612 sits downstream of this November accession. Without a king in Babylon, the later sack of the Assyrian capital would have lacked a Babylonian throne to receive the spoils.',
    },
  },
  story: {
    cause: 'Northern governors still sat over Babylon. The south wanted a king of its own.',
    what: 'On 23 November 626 BCE Nabopolassar was hailed king. A new realm began that day.',
    consequence: 'His house ruled from the old city. Later wars from that throne finished Assyria.',
  },
  sources: [
    {
      url: 'https://web.archive.org/web/20260427001559/https://www.britannica.com/biography/Nabopolassar',
      publisher: 'Encyclopaedia Britannica',
    },
    { url: 'https://www.livius.org/articles/place/babylon/', publisher: 'Livius' },
    { url: 'https://en.wikipedia.org/wiki/Nabopolassar', publisher: 'Wikipedia' },
  ],
};

export const babylon689Place: EraLine = {
  id: 'babylon_689_place',
  name: 'Babylon',
  from: '-689',
  to: '-689',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary: 'In 689 BCE Sennacherib sacked Babylon, plundered its temples, and left the city ruined.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: babylon689.sources,
};

export const babylon626Place: EraLine = {
  id: 'babylon_626_place',
  name: 'Uruk to Babylon',
  from: '-626-10',
  to: '-626-11-23',
  domain: 'land',
  routeKind: 'march',
  mover: 'Nabopolassar',
  summary: 'Nabopolassar drove the Assyrians from Uruk and was crowned king of Babylon in November 626 BCE.',
  waypoints: [
    { name: 'Uruk', lat: 31.3231771, lng: 45.6384763 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: babylon626.sources,
};

export const tiglathPileserReforms: EraEvent = {
  id: 'tiglath_pileser_reforms',
  date: '-745',
  precision: 'year',
  title: 'Tiglath-Pileser III seizes the throne and remakes Assyria',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Assyria'],
  figures: [],
  note: 'The dynasty history dates the reign 745 to 727 BC and records a revolt around the accession; many historians read him as a usurper who took the throne from Ashur-nirari V, his brother or father, while others read the same records as legitimate inheritance. He used the name Pulu as a young co-regent, and the eponym list makes him eponym holder only in his third regnal year, an anomaly the dynasty history connects to the disturbed accession. The place article prints his full title list, beginning with the great king and ending with king of the four corners of the world. The life of the king adds that in 729 or 728 BC he united the kingdoms of Assyria and Babylonia, and that his campaigns brought Syria and Palestine under his control.',
  mapNote: 'The point sits at Ashur, the old city on the Tigris that gave the kingdom its name; the provinces and the moved populations belonged to the whole realm.',
  levels: {
    primary: {
      cause: 'Assyria had been weak for generations, hemmed in by its enemies, and the throne changed hands in a revolt.',
      what: 'Tiglath-Pileser III took the kingship in 745 BC, then remade the state: provinces replaced conquests, governors answered to the king, and conquered peoples were moved across the empire.',
      consequence: 'The remaking opened the last and most remarkable age of Assyrian expansion, and the provinces he created outlived him.',
    },
    secondary: {
      cause: 'Before Tiglath-Pileser, Assyria had been politically and militarily weak, restricted to its heartland after the collapse of the old empire. The throne passed to him amid a rebellion in 745 BC, and the chronology of the dynasty history prints his reign as 745 to 727 BC.',
      what: 'He reorganised the territorial governorships, dividing larger provinces and appointing Assyrian officials answerable to him. His reign saw the beginning of frequent mass deportations: groups were moved from troublesome border regions to break local identities and supply labour where the empire needed them. In the Levant his campaigns brought Syria and Palestine under his control and ended the kingdom of Aram-Damascus, and in 729 BC he conquered Babylonia, becoming the first king to rule both kingdoms as sovereign.',
      consequence: 'The reorganisation held. The provinces he created, staffed from the imperial centre, outlasted many of the conquests that made them, and the deportation policy continued under his successors until the empire itself fell.',
    },
    university: {
      cause: 'The sources disagree about how he took the throne, not about when. The dynasty history records a revolt around the accession and notes that many historians conclude he was a usurper who seized the kingship from Ashur-nirari V, who was either his brother or his father, while others read the same records as legitimate inheritance. He had used the name Pulu as a young co-regent under previous kings, and in the last two years of his life he won the kingship of Babylon, under which name he is also known in that city.',
      what: 'The royal inscriptions quoted by the dynasty history run the full imperial list: the great king, the mighty king, king of the universe, king of Assyria, king of Sumer and Akkad, king of the four corners of the world. The administrative revolution is the better attested half: governorships were reorganised, larger provinces divided, and Assyrian officials appointed to oversee local rulers. Mass deportation began with this reign, first to reduce local identities in conquered regions and second to recruit and move labourers, and it became common practice under his successors. The Levantine campaigns annexed territory and ended the kingdom of Aram-Damascus, and in 729 BC he conquered Babylonia.',
      consequence: 'The reign is the hinge of the neo-Assyrian age. The expansion that followed ran on the provincial machine he built and on the labour that machine moved, and it carried the kingdom beyond the heartland its rivals had long held. The deportation policy outlived the empire itself, and the imperial titles he claimed became standard for the great kings who followed him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tiglath-Pileser_III', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Tiglath-pileser-III',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'Assyria was weak, and a rebellion emptied the throne. Tiglath-Pileser seized it.',
    what: 'He remade the kingdom into provinces. Whole peoples moved to new homes.',
    consequence: 'Assyria entered its most remarkable age under his remake.',
  },
};

export const josiahReform: EraEvent = {
  id: 'josiah_reform',
  date: '-621',
  precision: 'year',
  title: 'Josiah launches a renewal centred on the temple of Jerusalem',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Judah'],
  figures: [],
  note: 'The biography dates the renewal to about 621; the life of Josiah counts the 18th year of the reign, and both accounts print the reign as c. 640 to 609, so the year used here follows the biography inside that shared span. The book is named the Book of the Law by the life of Josiah, quoting 2 Kings, and found by Hilkiah the high priest during the ordered temple repairs; the biography calls it a book believed to contain covenantal provisions of premonarchic times. The reinstitution of the Passover is on the life of Josiah alone, and the label Deuteronomic Reform belongs to the biography. A seal of Nathan-melech, an official under Josiah, was discovered in situ in Jerusalem, the only extra-biblical find the life of Josiah prints.',
  mapNote: 'The point sits at Jerusalem, the capital the renewal centred on and the city where the book was found; the temple repairs belong to the same campaign.',
  levels: {
    primary: {
      cause: 'The Assyrian Empire was beginning to disintegrate and Egypt was still recovering from Assyrian rule, a power vacuum in which Jerusalem could govern itself, and King Josiah turned to the worship of his own house.',
      what: 'In the 18th year of his reign a book found during temple repairs gave a decisive turn to his rule: the shrines were purged of foreign cults, and worship was centralised in Jerusalem.',
      consequence: 'The renewal bore Josiah’s name and left a mark on religious tradition that outlived the king and the kingdom.',
    },
    secondary: {
      cause: 'Josiah had become king at age eight after his father’s assassination, his reign running c. 640 to 609; the empire that had kept Judah in vassalage was collapsing, and the biography ties the renewal to the years when Assyrian authority could no longer be asserted in Jerusalem.',
      what: 'The life of Josiah counts the 18th year of the reign: Hilkiah the high priest, sent to repair the temple with tax money, found a scroll during the work, the Book of the Law of 2 Kings, whose provisions on the covenant impressed the king deeply and gave a decisive turn to the reforms. The temple was purged of foreign cults and dedicated wholly to the worship of Yahweh, other shrines and idols were destroyed, worship was centralised in Jerusalem, and the reforms reached north, even to the bones of the dead priests of Bethel.',
      consequence: 'Josiah also reinstituted Passover celebrations, on the life of Josiah alone, and the biography labels the whole program the Deuteronomic Reform; the king died in 609 at Megiddo, and the renewal outlived him.',
    },
    university: {
      cause: 'The life of Josiah is candid that the evidence for the renewal is biblical: no direct reference to Josiah appears in contemporary texts from Egypt or Babylon, no inscriptions bear his name, and the accuracy of the depictions of the reforms is widely debated. The frame around the book is political: the Assyrian Empire beginning to disintegrate, Egypt still recovering, and a power vacuum in which Jerusalem governed itself.',
      what: 'The book is the hinge. The life of Josiah names it the Book of the Law and tells the finding scene: Hilkiah the high priest, clearing the treasure room during the king’s ordered repairs, allegedly discovered a scroll described in 2 Kings 22:8 as a scroll of the Teaching, and the biography adds that its covenantal provisions of premonarchic times gave a decisive turn to the reforms. The temple lost its foreign cults and was dedicated wholly to the worship of Yahweh; the local sanctuaries were abolished and sacrifice concentrated at Jerusalem; the north felt the reach of the program, with the bones of the Bethel priests exhumed and burned on their altars. The Passover was reinstituted, and the biography labels the age’s answer the Deuteronomic Reform.',
      consequence: 'The reform is the reason Josiah is studied at all: the biography says a reformation bears his name and left an indelible mark on religious tradition, and the life of Josiah measures the same reign by the book. The king died at Megiddo in 609, and the book-driven renewal outlived the kingdom that produced it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Josiah', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Josiah',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: 'Assyria was fading, and Judah governed itself. King Josiah looked inward.',
    what: 'A book was found in the temple. Josiah purged the shrines and kept one worship.',
    consequence: 'The renewal bore his name. Jerusalem kept the worship.',
  },
};

export const carthage814: EraEvent = {
  id: 'carthage_814',
  date: '-814',
  precision: 'year',
  title: 'Settlers from Tyre found Carthage',
  kind: 'rising',
  fronts: ['mediterranean'],
  countries: ['Tyre', 'Carthage'],
  figures: [],
  note: 'The founding year is traditional. Timaeus, quoted by Livius, gives 814 or 813 BC, and Justin gives 825 BC. Excavation dating once looked younger than the texts, because the oldest pottery seemed to postdate the foundation, but radiocarbon dates applied from the 1990s place the oldest finds in the last quarter of the ninth century BC. Wikipedia credits the legendary queen Dido, also called Elissa, a fugitive from Tyre; Livius reads the first settlers as merchants and farmers rather than refugees.',
  mapNote: 'Carthage on the coast of North Africa, east of the Lake of Tunis, is the site of the Phoenician foundation; the line runs from Tyre in Phoenicia, which the sources name as the home of the first settlers.',
  levels: {
    primary: {
      cause: 'Tyre on the Phoenician coast was a trading city with colonies to spare, and its merchants sought new ground across the central Mediterranean.',
      what: 'Settlers from Tyre crossed the sea and founded a new city on the African coast near modern Tunis, which the tradition dates to 814 BC.',
      consequence: 'Carthage grew into the leading Phoenician city of the west and later built an empire of its own, rivalled only by Rome.',
    },
    secondary: {
      cause: 'Tyre was among the great trading cities of Phoenicia, and its merchants ran family enterprises with fleets of their own. The search for new ground and safe trading posts pushed settlement westward across the central sea to the coast of North Africa.',
      what: 'The first settlers came from Tyre, and legend made their leader the princess Elissa, also called Dido, who fled her brother the king after his murder of her husband. Timaeus dates the foundation to 814 or 813 BC, and Justin gives 825 BC. The city took a Phoenician name meaning the new city, because it was younger than nearby Utica.',
      consequence: 'After Tyre fell to Babylon in 585 BC, Carthage led the Phoenician colonies of the west and built a maritime empire, whose struggle with Sicily and then Rome shaped the western Mediterranean for centuries.',
    },
    university: {
      cause: 'Phoenician expansion was a network of family trading houses rather than a single royal programme, and Tyre held a practical monopoly over its western routes in the early first millennium BC. The settlement of Carthage grew out of that network: a colonial foundation that stayed tied to the mother city by trade, language, and cult, and that later inherited Tyre’s leading position once Babylon destroyed the old Phoenician capital in 585 BC.',
      what: 'The chronology of the foundation is the contested part. Timaeus of Tauromenion gives 814 or 813 BC and Justin 825 BC, and for a time the excavations seemed to contradict the texts, because the oldest pottery looked younger than the traditional date. Radiocarbon dating applied from the 1990s placed the earliest finds in the last quarter of the ninth century BC, which reconciles the material record with the ancient chronology, though the figure of 814 remains a traditional anchor rather than a measured date. The legend of Elissa or Dido, a fugitive princess who bought as much land as an oxhide could cover and cut it into strips, belongs to the same foundation story; Livius reads the settlers as merchants and farmers rather than refugees.',
      consequence: 'The colony became the head of the western Phoenician network after 585 BC and built a maritime dominion of its own, whose wars with Sicilian Greek cities and then with Rome decided the fate of the western Mediterranean. The foundation therefore matters less as a single date than as the opening move of a Carthaginian civilisation that outlived its mother city by three centuries.',
    },
  },
  story: {
    cause: 'Merchants of Tyre wanted new ground across the sea.',
    what: 'They crossed the water. They built a new city on the African coast.',
    consequence: 'The new city grew strong. It led the Phoenician towns of the west for ages.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Carthage',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.livius.org/articles/place/carthage/',
      publisher: 'Livius.org',
    },
  ],
};

export const solon594: EraEvent = {
  id: 'solon_594',
  date: '-594',
  precision: 'year',
  title: 'Solon is chosen archon and remakes the laws of Athens',
  kind: 'rising',
  fronts: ['greece_and_aegean'],
  countries: ['Athens'],
  figures: [],
  note: 'The year of the archonship rests on Diogenes Laertius via Sosicrates and is confirmed, the older encyclopedia notes, by statements in the Aristotelian Constitution of Athens; historians have also suggested 592, 591 and even 590 BC. The content of the reforms is argued: the Constitution of Athens says the Seisachtheia cancelled all debts public and private, whereas Androtion denies this and reads it as a reduction of interest rates and a debasement of the coinage.',
  mapNote: 'Athens in Attica, the city whose laws Solon remade as chief magistrate in 594 BC; the reforms belong to the city itself, so a single site is marked and no route is drawn.',
  levels: {
    primary: {
      cause: 'Athens was torn between rich landowners and poor farmers bound to the land, and the old law of Draco answered only part of the distress.',
      what: 'In 594 BC the Athenians chose Solon as chief magistrate and gave him power to settle the crisis. He cancelled debts, freed the enslaved, and rewrote the laws.',
      consequence: 'The shaking off of burdens eased the crisis without giving either side all it wanted. Athens kept arguing, but Solon’s laws stood as the base Athens built on.',
    },
    secondary: {
      cause: 'In the late seventh century BC the distress in Attica reached its height: small farmers mortgaged their harvests and themselves, and Draco’s code, remembered for its severity, had proved inadequate for the poorer classes. Both sides summoned Solon, a poet and statesman of moderate standing, to find a remedy.',
      what: 'Chosen archon in 594 BC, Solon received powers to settle the body politic. He repealed all of Draco’s laws except those on homicide, cancelled debts in the act later called the Seisachtheia, and opened the sovereign assembly to classes that had held no political existence before, while the archonship and treasurership stayed with the wealthiest. He also left Athens for ten years, visiting Egypt and Cyprus.',
      consequence: 'The reforms met opposition and were not a democracy: offices stayed with the top classes, and the office of general was not yet part of them. Yet the debt relief earned Solon the name first champion of the people, and Demosthenes credited his laws with starting a golden age.',
    },
    university: {
      cause: 'The evidence for Solon is late and scattered: his poems survive in fragments with interpolations, and documentation is scarce, so the reforms are reconstructed from later authors who disagree on details. The distress that called him in is real enough in the tradition — debt bondage, sold harvests, and a code of Draco remembered as harsh — but the shape of the answer is argued from the Constitution of Athens, Plutarch, and fragments rather than from a Solonian archive.',
      what: 'The date of the archonship is usually fixed at 594 BC on the evidence of Diogenes Laertius drawing on Sosicrates, confirmed by the Constitution of Athens, though 592, 591 and 590 have been suggested. The central act, the Seisachtheia or shaking off of burdens, is disputed in its content: the Constitution says it cancelled all debts public and private, while Androtion, an elder contemporary, denies this and reads it as a reduction of interest rates and a debasement of the coinage, and the Constitution denies any connection between the coinage reform and relief of debtors. Solon’s classification of citizens by wealth opened the assembly and some offices to the second and third classes, while the archonship and treasurership stayed with the richest.',
      consequence: 'What stands is a settlement, not a democracy: Solon gave the poorest a body against bondage and opened the assemblies, but kept the highest offices for the wealthy, and the office of general is not connected with his reform at all. His laws outlived the crisis. Aristotle called him the first champion of the people, Demosthenes tied a golden age to his codes, and later Athens counted its constitution back to the archon of 594 BC.',
    },
  },
  story: {
    cause: 'Poor farmers owed everything. The old law punished them. Athens called a wise man to judge.',
    what: 'Solon became chief judge of the city. He wiped the debt boards. Enslaved people went free.',
    consequence: 'The land eased. Athens argued on. Later Greeks honoured the wise judge.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Solon',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solon',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const nabonidus556: EraEvent = {
  id: 'nabonidus_556',
  date: '-556',
  precision: 'year',
  title: 'Nabonidus becomes the last native king of Babylon',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Babylon'],
  figures: [],
  note: 'Wikipedia gives the reign as 25 May 556 BC to 13 October 539 BC and says Nabonidus was proclaimed king, to his own apparent surprise, after the deposition and murder of Labashi-Marduk in a plot likely led by his son Belshazzar. The Iranica account of the Babylonian chronicles says the Nabonidus Chronicle narrates events beginning with the accession of 556 BC, and that the chronicle was composed, at least in part, under Cyrus, in a tone hostile to Nabonidus.',
  mapNote: 'Babylon on the Euphrates is where Nabonidus was proclaimed king in 556 BC, opening the last reign of the Neo-Babylonian empire; the city kept its temples and its throne through the change.',
  levels: {
    primary: {
      cause: 'The Neo-Babylonian throne had passed to Labashi-Marduk after Assyria fell, but his reign was short, and Babylon needed a king of stronger standing.',
      what: 'In 556 BC Nabonidus was proclaimed king in Babylon. He began a reign of seventeen years, the last reign of the empire, and the last rule of a native Mesopotamian dynasty.',
      consequence: 'The reign ended with the fall of Babylon to Cyrus in 539 BC. Nabonidus was the last native ruler of Mesopotamia, and with him closed thousands of years of Sumero-Akkadian kingship.',
    },
    secondary: {
      cause: 'Nabonidus came to the throne after Labashi-Marduk, a short reign that ended quickly, in a plot likely led by Nabonidus’ own son Belshazzar. Nabonidus made no genealogical claims of kinship to previous kings, and his origins and title to the throne remain unclear in the surviving records, though he is known to have had a prominent career of some kind before he became king.',
      what: 'The Nabonidus Chronicle, composed at least in part under Cyrus and hostile in tone, narrates events beginning with the accession of Nabonidus in 556 BC and ending after the Persian conquest of 539 BC. Wikipedia gives the reign as 25 May 556 to 13 October 539 BC. The king raised the status of the moon god Sîn, spent years in self-imposed exile at Tayma in Arabia from 552 to 543/542 BC, and left Belshazzar as regent in Babylonia.',
      consequence: 'The reign closed the line of native Mesopotamian kings. In 539 BC Cyrus defeated the Babylonians at Opis, took Sippar, and occupied Babylon without a battle, and the chronicle records that the rites of the temples went on without interruption. Nabonidus was taken prisoner, and the last chapter of Sumero-Akkadian rule began with a conquest that left the city’s institutions intact.',
    },
    university: {
      cause: 'Nabonidus is the hardest throne of the Neo-Babylonian house to place. He made no genealogical claim to the Chaldean dynasty, and the chronicle that records his accession was written, at least in part, under his conqueror Cyrus, in a tone hostile to him. What survives is a career of some kind before the kingship, a long reign broken by a self-chosen exile at Tayma in Arabia, and religious policies that later tradition read as unorthodoxy.',
      what: 'The chronology rests on the Nabonidus Chronicle, which Iranica summarises as narrating events from the accession of 556 BC to the Persian conquest of 539 BC, with a campaign of Cyrus in the ninth regnal year, 547 BC, probably against Lydia, and a defeat at Opis in the seventeenth year. Wikipedia dates the reign 25 May 556 to 13 October 539 BC and names Belshazzar among his children, acting as regent during the years at Tayma. The king’s devotion to Sîn, set against the older Babylonian cult of Marduk, is the trait later sources single out, and his mother Adad-guppi came from Harran, where she served as a priestess of the moon god.',
      consequence: 'The fall of 539 BC ended the last native dynasty of the region, and the chronicle’s notice that temple rites continued without interruption marks the Persian entry as a change of overlordship rather than a sack. Nabonidus himself was taken prisoner, and his fate after 539 is uncertain, with one tradition placing his death after 522 BC in Carmania. The reign is therefore the hinge between the old Mesopotamian temple economies and the Persian provincial order that replaced them, and the king’s religious unorthodoxy became a later proof that even the last native kings could be judged from the inside.',
    },
  },
  story: {
    cause: 'A new king sat on Babylon’s throne. The old royal house had no kin of his.',
    what: 'In 556 BC Babylon accepted him as king. His reign was the last of its kind.',
    consequence: 'Foreigners took the city in 539 BC. The temples kept their rites. The old line ended.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Nabonidus',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.iranicaonline.org/articles/babylonian-chronicles/',
      publisher: 'Encyclopaedia Iranica',
    },
  ],
};

export const gyges680: EraEvent = {
  id: 'gyges_680',
  date: '-680',
  precision: 'year',
  title: 'Gyges seizes the Lydian throne and founds the Mermnad dynasty',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Lydia'],
  figures: [],
  note: 'Wikipedia places the reign at c. 680–644 BC; the 1911 Britannica prints Geizer’s 687–652 and Winckler’s 690–657, and says the Assyrian inscriptions show the Lydian chronology of Herodotus about twenty years in excess. The accession year used here sits at the head of the tighter modern pair, and no source prints a year for the founding of the dynasty as a separate act.',
  mapNote: 'Sardis in Lydia is the seat of the Mermnad dynasty Gyges founded; the citadel mound at Sart still carries the capital’s remains, so a single point is marked.',
  levels: {
    primary: {
      cause: 'Gyges fell from the Lydian king’s favour and feared the punishment that awaited him.',
      what: 'He seized the throne, won Delphi’s backing, and founded the Mermnad dynasty at Sardis.',
      consequence: 'Lydia became a military power under a new royal line that ruled for generations.',
    },
    secondary: {
      cause: 'Gyges rose during the turmoil after the Cimmerian invasions, and the oracle of Apollo at Delphi confirmed his kingship immediately after he seized the throne, which he sealed with lavish offerings of gold and silver.',
      what: 'He attacked the Ionian cities of Miletus, Smyrna, and Colophon to fill the power vacuum, could not take Miletus, and made peace with the city instead, while the Troad was conquered and Colophon captured from the Greeks.',
      consequence: 'The consolidations made Lydia a military power, and in his later years Gyges sent an embassy to Assur-bani-pal at Nineveh, hoping for help against the barbarians who had overrun Asia Minor.',
    },
    university: {
      cause: 'The documentation for Gyges is unusually rich for early Lydia: Greek tradition preserves the rise and the legends around it, the Assyrian annals name a Gu(g)gu king of Luddi whom scholars identify with him, and Delphi kept his dedications into the classical age, where Herodotus still saw most of the silver at Delphi coming from them.',
      what: 'The 1911 Britannica prints two modern reign pairs, 687–652 and 690–657, and notes that the chronology of the Lydian kings given by Herodotus runs about twenty years long against the Assyrian records; the Wikipedia record places the reign at c. 680–644. Gyges attacked Miletus, Smyrna, and Colophon, held the Troad, and in his later years sent an embassy to Assur-bani-pal at Nineveh for help against the invaders.',
      consequence: 'In 644 BC the Cimmerians returned under their king Lygdamis, Sardis was sacked, and Gyges was killed; Assyrian records blamed his defeat on his decision to act independently from Assyria, and the dynasty he founded nevertheless outlasted him by generations, carrying Lydia to the height of wealth and power that later Greek tradition remembered for centuries.',
    },
  },
  story: {
    cause: 'A favourite fell from the king’s grace. The throne looked empty.',
    what: 'Gyges seized it. Delphi said he should rule.',
    consequence: 'Lydia grew strong under his line. Sardis kept his name.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gyges_of_Lydia', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gyges',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const omriSamaria: EraEvent = {
  id: 'omri_samaria',
  date: '-880',
  precision: 'year',
  title: 'Omri makes Samaria the capital of Israel',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel'],
  figures: [],
  note: 'Neither source prints a year for the building, and the middle of the reign 885–874 BC on the Wikipedia record is used; the 1911 Britannica calls Omri the first great king of Israel after the separation of the two kingdoms and records the purchase of Samaria, which became the capital of his dynasty.',
  mapNote: 'Tirzah and Samaria mark Omri’s move of the royal capital; Samaria became the seat of his dynasty.',
  levels: {
    primary: {
      cause: 'After years of rivalry the northern kingdom needed a stable capital, and Omri held the throne alone.',
      what: 'He built Samaria and established it as his capital, the seat of the House of Omri.',
      consequence: 'The city carried the northern kingdom’s royal power for generations, and Assyria remembered the land as the house of Omri.',
    },
    secondary: {
      cause: 'Omri was elected king by the army at Gibbethon after Zimri’s short and violent reign, and after fresh disturbance and rivalry with Tibni ben Ginath he remained in sole possession of the throne of Israel.',
      what: 'The biblical compiler records briefly his purchase of Samaria, which became the capital of his dynasty; the 1911 Britannica adds that the inscription of Mesha throws welcome light upon his conquest of Moab, and that the land continued to be known to the Assyrians as the house of Omri down to the time of Sargon.',
      consequence: 'Israel under Omri and his son Ahab held a strong position in the region, and the reputation of the dynasty outlived the biblical narrative’s silence about other actions of his reign.',
    },
    university: {
      cause: 'The record for Omri is thin in the Bible itself and full elsewhere: the Mesha inscription speaks of his conquest of Moab, the Assyrians kept calling the land the house of Omri down to the time of Sargon, and the capital he chose outlived the dynasty, so a king the compiler treats briefly stands at the head of a remembered line.',
      what: 'The Wikipedia record gives the reign as 885–874 BC and credits Omri with the construction of Samaria and establishing it as his capital, while calling him a successful military campaigner who extended the northern kingdom of Israel. The 1911 Britannica prints the same arc: election at Gibbethon, the fall of Zimri, the defeat of Tibni, the purchase of Samaria, and the Moabite inscription as later confirmation.',
      consequence: 'Samaria remained the capital of the northern kingdom after Omri, and the house name outlived both the city’s royal age and the kingdom itself when Assyria ended it; that persistence is how a king the Bible treats briefly kept his place in later memory, in the Assyrian records, and in the history of the land he had extended.',
    },
  },
  story: {
    cause: 'The army chose a new king. The old capital was not enough.',
    what: 'Omri built a new city. He called it Samaria.',
    consequence: 'Kings ruled from there for ages. Assyria knew his house.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Omri', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Omri',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const hezekiahTunnel: EraEvent = {
  id: 'hezekiah_tunnel',
  date: '-701',
  precision: 'year',
  title: 'Hezekiah’s tunnel brings water into Jerusalem',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Judah'],
  figures: [],
  note: 'Neither source prints a construction year; the Wikipedia record ties the tunnel to Jerusalem’s preparation for the impending siege by the Assyrians under Sennacherib, and the 1911 Britannica fixes the crisis of 701 BC as the earliest date that could safely be chosen in the reign, so 701 BC is used.',
  mapNote: 'Jerusalem in Judah is the city whose water supply the tunnel secured, drawing from the spring of Shiloam to the pool within the city; a single point is marked at the city.',
  levels: {
    primary: {
      cause: 'Jerusalem faced a siege, and the water outside the walls could fall into enemy hands.',
      what: 'Hezekiah cut a tunnel through the rock and brought the water of Shiloam into the city, safely inside the walls.',
      consequence: 'The supply held through the crisis, and the tunnel’s inscription still records the two teams that met in the middle.',
    },
    secondary: {
      cause: 'Sennacherib had come to the throne in 705, vassal kings plotted across the west, and Judah was drawn into a general rising; the Assyrian king turned against Hezekiah, who had imprisoned Padi, its vassal king of Ekron.',
      what: 'The biblical text says the waters of Shiloam were gathered by the aqueduct into the pool; the Wikipedia record adds that by diverting the waters of the Gihon, Hezekiah prevented the enemy forces under Sennacherib from gaining access to water, while the Siloam inscription says the tunnel was carved out of the living rock by two teams, one starting at each end and then meeting in the middle.',
      consequence: 'The tunnel kept its place in memory as a work of Hezekiah, and the 1911 Britannica notes the common belief that he constructed the conduit of Siloam, famous for its Hebrew inscription.',
    },
    university: {
      cause: 'The tunnel sits at the meeting point of text and stone: the Bible describes a water works in Hezekiah’s reign, the Siloam inscription commemorates the carving, and the channel itself can still be measured by anyone who walks it today, with the engineers managing to convey the water from the spring to the pool across a very slight gradient.',
      what: 'The engineering is recorded by the channel itself: according to the Siloam inscription, the tunnel was carved out of the living rock by two teams, one starting at each end of the tunnel and then meeting in the middle, with several directional errors made during its construction. The 1911 Britannica, cautious about the biblical chronology, fixes the crisis of 701 BC as the earliest safe date in Hezekiah’s reign and treats the securing of a good water supply for Jerusalem as part of his preparations before the invasion.',
      consequence: 'Scholarship has weighed the dating and the older Canaanite channel, and recent work has discredited the idea that the tunnel was formed by natural processes; the conduit of Siloam remains famous for its Hebrew inscription, and the city’s water story still tells of a siege met with engineering rather than with surrender, and of a king who moved his people’s water inside the walls.',
    },
  },
  story: {
    cause: 'An army came against the city. The water stood outside.',
    what: 'Hezekiah cut a tunnel through rock. The water ran inside.',
    consequence: 'Jerusalem held. The stone still tells the story.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hezekiah%27s_tunnel', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hezekiah',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const solomonTemple: EraEvent = {
  id: 'solomon_temple',
  date: '-966',
  precision: 'year',
  title: 'Solomon builds the temple at Jerusalem',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel', 'Judah'],
  figures: [],
  note: 'The Wikipedia record prints the reign as c. 970–931 BCE and marks it hypothesised, and no source prints a year for the temple itself; the year used here places the building early in that reign, following the traditional fourth-year count of the biblical text.',
  mapNote: 'Jerusalem is the city where Solomon built the temple, the permanent home gathered for the Ark of the Covenant; a single point is marked at the city.',
  levels: {
    primary: {
      cause: 'David gathered materials for a house of the Ark, and the building passed to his son.',
      what: 'Solomon built the temple at Jerusalem, with help and materials sent by Hiram of Tyre.',
      consequence: 'The temple became the centre of worship for the kingdom and for later ages.',
    },
    secondary: {
      cause: 'Solomon succeeded David on the regnal pair the Wikipedia record prints as c. 970–931 BCE and marks hypothesised, and his reign gathered the traditions of wisdom, wealth, and building into a single figure remembered across the region.',
      what: 'The temple account occupies considerable space in the book of Kings, and the 1911 Britannica notes that the description of the magnificent temple of Jerusalem appears in more elaborate form in the chronicler’s later work; the palace and the temple stood adjoining, separated only by a wall.',
      consequence: 'The 1911 Britannica sets the whole reign as the age under which the throne of Israel reached its highest glory, and later tradition magnified the figure far beyond the builders’ record.',
    },
    university: {
      cause: 'The temple sits between text and silence: the biblical books give a detailed building account, while excavations in Jerusalem have uncovered no monumental architecture from the era and no remains of the temple or the palace, a gap the Wikipedia record states plainly, so the building is known from literature first and from archaeology only through later traces.',
      what: 'The Wikipedia record says Solomon is described as undertaking the construction of the temple with the help of an architect also named Hiram, and other materials sent from King Hiram of Tyre, while David had collected materials for a permanent home for the Ark. The 1911 Britannica stresses that the temple and palace were adjoining buildings and that the temple did not originally hold the prominence later ascribed to it.',
      consequence: 'The temple gave Jerusalem its cultic centre and its name in later history; the 1911 Britannica finds the biblical records full of incongruous elements that make a just estimate of the reign difficult, and the Wikipedia record keeps the debate open between minimal and maximal readings of the building and its place in the united monarchy.',
    },
  },
  story: {
    cause: 'David stored the materials. His son took the work.',
    what: 'Solomon built the temple. Hiram of Tyre sent cedar.',
    consequence: 'The house stood at Jerusalem. Writers prized it for ages.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Solomon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solomon',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const jehu842: EraEvent = {
  id: 'jehu_842',
  date: '-842',
  precision: 'year',
  title: 'Jehu seizes the throne of Israel',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel'],
  figures: [],
  note: 'The Wikipedia record prints the reign as 28 years, c. 841–814 BCE on Thiele’s count and c. 842–815 on Albright’s; the year used here follows the later of the two accessions, and the coup sits beside the expedition against Hazael in 842 at which the Assyrian records name Ya-u-a son of Omri paying tribute.',
  mapNote: 'Samaria is the capital Jehu’s line ruled from and the city where the record says he was buried; a single point is marked there.',
  levels: {
    primary: {
      cause: 'Jehoram of Israel fell at Ramoth-Gilead, and Jehu, a military commander, was anointed king by a son of the prophets.',
      what: 'He killed the kings of Israel and Judah, exterminated the royal family, and seated a new dynasty at Samaria.',
      consequence: 'The house of Jehu ruled for four generations, and Assyrian records still called the land the house of Omri.',
    },
    secondary: {
      cause: 'Jehoram was wounded at Ramoth-Gilead and tended at Jezreel by Ahaziah of Judah, and the writer of Kings says Elisha’s school sent a student to anoint Jehu captain over the people of Israel.',
      what: 'Jehu drove through Jezreel, killed Jehoram, pursued Ahaziah, and ended the line of Ahab with Jezebel’s death; the 1911 Britannica records that he slew both kings and proceeded to exterminate the whole of the royal family, while the royal princes of Judah shared the fate.',
      consequence: 'In 842 Shalmaneser II received tribute of silver and gold from Ya-u-a son of Omri, Tyre, and Sidon on an expedition against Hazael, and the Israelite story reads the whole rising as a religious revolution inspired by Elijah.',
    },
    university: {
      cause: 'The Jehu record is unusually double: the books of Kings give a prophetic drama of anointing, slaughter at Jezreel, and the fall of Jezebel, while the Black Obelisk of Shalmaneser III carries the only known ancient Near Eastern portrayal of an Israelite or Judaean monarch, and the Assyrian annals tie the scene to tribute paid in 842.',
      what: 'The Wikipedia record says Jehu was anointed king by one of the sons of the prophets at the behest of Elisha, that he killed Jehoram and Ahaziah, and that his descendants Jehoahaz, Jehoash, Jeroboam II, and Zachariah ruled Israel for 102 years; the 1911 Britannica adds that Israelite historians viewed the events as a great religious revolution inspired by Elijah and initiated by Elisha.',
      consequence: 'The dynasty held the throne for four generations and survived the Omri name in Assyrian usage, yet the Book of Hosea ties punishment to the massacre at Jezreel; Samaria kept the royal seat until the Assyrian conquest ended the northern kingdom, and the city remained a provincial capital under foreign rule long after the house of Jehu passed from it.',
    },
  },
  story: {
    cause: 'The king fell in battle. A commander was anointed.',
    what: 'Jehu took the throne. The royal family fell.',
    consequence: 'His line ruled long. Assyria knew his name.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Jehu', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Jehu',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const hezekiahReform: EraEvent = {
  id: 'hezekiah_reform',
  date: '-715',
  precision: 'year',
  title: 'Hezekiah purges Judah and renews the temple cult',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Judah'],
  figures: [],
  note: 'No source prints a year for the purge; the Wikipedia record gives sole rule c. 716/15–687/86 BCE and places the renewal early in the reign, while the 1911 Britannica dates the reforms attributed to the early reign much later, so the year used here opens the reign on the modern count.',
  mapNote: 'Jerusalem is the city where the temple stood and where the high places and the bronze serpent were destroyed; a single point is marked at the city.',
  levels: {
    primary: {
      cause: 'Idols and high places had spread through Judah, and the worship of Jerusalem needed a single centre.',
      what: 'Hezekiah destroyed the high places and the bronze serpent, purged the temple, and centralised worship at Jerusalem.',
      consequence: 'The renewed cult bound the kingdom to one temple, and the Passover drew the tribes back to Jerusalem.',
    },
    secondary: {
      cause: 'Hezekiah ruled Judah as sole ruler from c. 716/15, after the northern kingdom had fallen to Assyria, and the biblical record places his renewal in the early part of the reign, with the temple purified and the priesthood reformed.',
      what: 'He destroyed the high places and the bronze serpent recorded as made by Moses, which had become objects of idolatrous worship, centralised the worship of the sole God at the temple, and resumed the Passover pilgrimage, inviting the tribes of Israel to keep it; the Wikipedia record ties the whole program to consolidating power and temple resources in a turbulent time.',
      consequence: 'The 1911 Britannica cautions that the reforms attributed to the early reign were doubtless much later and must not be overestimated, fixing the crisis of 701 as the earliest safe date in the reign.',
    },
    university: {
      cause: 'The renewal is a test case for how Judah’s history is written: the books of Kings and Chronicles date it to Hezekiah’s early reign and tie it to the prophet Isaiah, while the 1911 Britannica reads the same texts as projecting a later movement backwards, and the archaeological record offers no decisive marker either way.',
      what: 'The Wikipedia record says Hezekiah purified and repaired Solomon’s temple, purged its idols, and reformed the priesthood, destroyed the high places and the bronze serpent, centralised worship at the temple in Jerusalem, and resumed the Passover pilgrimage; the 1911 Britannica, working from the same biblical books, finds the Deuteronomic language of the account and dates the movement to a later age, while still naming the crisis of 701 as the reign’s fixed point.',
      consequence: 'The two readings leave the temple at the centre either way: Judah’s cult stayed unified at Jerusalem through the siege of Sennacherib, and the renewal remained a landmark in later memory, quoted by reformers and readers who saw in Hezekiah’s purge a pattern for their own age, long after the high places had returned and the temple stood again.',
    },
  },
  story: {
    cause: 'Many shrines burned with incense. One temple called.',
    what: 'Hezekiah broke the idols. He kept the Passover.',
    consequence: 'Jerusalem’s worship stood renewed. Later reformers remembered it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hezekiah', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hezekiah',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const harran609: EraEvent = {
  id: 'harran_609',
  date: '-609',
  precision: 'year',
  title: 'Harran serves as the last capital of the Neo-Assyrian Empire',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Assyria'],
  figures: [],
  note: 'The Wikipedia record places Harran as the final capital of the Neo-Assyrian Empire for 612–609 and prints no single year for the transfer; the year used here closes that range, and the 1911 Britannica gives no Assyrian capital date at all, printing instead the road junction and the moon-temple.',
  mapNote: 'Harran in upper Mesopotamia sits where the road from Damascus joins the highway between Nineveh and Carchemish; the site served as the last Assyrian seat, so a single point is marked.',
  levels: {
    primary: {
      cause: 'Nineveh had fallen, and the Assyrian king carried the broken empire south to the road junction.',
      what: 'Harran served as the final capital of the Neo-Assyrian Empire for a few years after 612.',
      consequence: 'With Harran the Assyrian state ended, and the moon-city passed to newer powers.',
    },
    secondary: {
      cause: 'The empire collapsed between Babylon and Media after 612, and the last Assyrian king held the remnant of the state at Harran, the town the Wikipedia record calls the final capital for 612–609.',
      what: 'The town stood where the road from Damascus joins the highway between Nineveh and Carchemish, and the 1911 Britannica gives it considerable military and commercial value from that position; its moon-temple of Sin had been rebuilt by kings including Assur-bani-pal and Nabonidus, and many Mesopotamian rulers consulted and renovated it.',
      consequence: 'The last capital held only a few years; the 1911 Britannica records the town later as a ruin and the seat of a sect called the Haranite Sabaeans, its old commerce gone with the empire.',
    },
    university: {
      cause: 'Harran is rare among Assyrian seats: it is attested as a strategic position as early as the time of Tiglath Pileser I, about 1100 BC, restored by Sargon II, and only at the very end raised to capital rank, which is why the moon-city outlived every empire that tried to hold it, and kept its name on the road.',
      what: 'The Wikipedia record says Harran briefly served as the final capital of the Neo-Assyrian Empire, 612–609, while the 1911 Britannica prints the older layers: Terah halting there after leaving Ur, the road junction of some military and commercial value, the chief home of the moon-god Sin with a temple rebuilt by Assur-bani-pal and Nabonidus, and the odoriferous gum among its specialties.',
      consequence: 'After the empire ended the town kept its name and its moon-cult long enough to be noted as the seat of the Haranite Sabaeans; the 1911 Britannica saw it wholly in ruins by the period of Arab ascendancy, the last capital of Assyria remembered only as a road junction and a ruined moon-city on the highway.',
    },
  },
  story: {
    cause: 'Nineveh had fallen. The king ran south with what remained.',
    what: 'Harran took the crown. The road met there.',
    consequence: 'The empire ended at Harran. The moon-city stayed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Harran', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Harran',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const damascus732: EraEvent = {
  id: 'damascus_732',
  date: '-732',
  precision: 'year',
  title: 'Tiglath-Pileser III reduces Damascus',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Damascus', 'Assyria'],
  figures: [],
  note: 'The 1911 Britannica dates the reduction to 732 and names Rezon (Raṣun, Rezin) as king at the time; the Wikipedia record ties the subjugation to the wide-scale campaign of Tiglath-Pileser III quelling revolts throughout Syria, with a later revolt in 727 put down by Assyrian forces.',
  mapNote: 'Damascus is the Aramean kingdom that Tiglath-Pileser III reduced in 732, the city on the desert road that kept its name through every power that followed; a single point is marked there.',
  levels: {
    primary: {
      cause: 'Rezin of Damascus joined the revolt against Assyria, and Ahaz of Judah bought help from Tiglath-Pileser instead.',
      what: 'Tiglath-Pileser invaded Syria and in 732 reduced Damascus, ending the independent Aramean kingdom.',
      consequence: 'The city became an Assyrian provincial centre and kept the spice and incense trade.',
    },
    secondary: {
      cause: 'In 734 Ahaz became king of Judah, and Rezin, the king of Damascus, came up against him while the Edomites and the Philistines revolted; Ahaz sent gifts to Tiglath-Pileser III and asked for protection.',
      what: 'The 1911 Britannica says Tiglath-Pileser invaded Syria and in 732 succeeded in reducing Damascus; the Wikipedia record adds that after the wide-scale campaign of quelling revolts throughout Syria, Damascus became subjugated by Assyrian rule, with stability and the benefit of the spice and incense trade with Arabia following.',
      consequence: 'Nothing more is heard of Damascus for a long period except the abortive rising under Sargon in 720, after which the city served the empire as a provincial centre on the trade roads.',
    },
    university: {
      cause: 'Damascus carries one of the oldest city claims in the region, and the 1911 Britannica notes the popular belief that it is the oldest city in the world still inhabited, a belief it says has much to recommend it; the Assyrian records make the city the hinge of western politics from Hazael through Rezin to the provincial age.',
      what: 'The Wikipedia record says that in 727 a revolt took place in the city but was put down by Assyrian forces, after Tiglath-Pileser III had quelled revolts throughout Syria and Damascus became subjugated; the 1911 Britannica prints the same sequence for 732, names Rezon (Raṣun, Rezin) as the king at the time, and records David’s earlier expedition against the city, which garrisoned it.',
      consequence: 'The reduction ended the independent Aramean kingdom and fixed the city inside the Assyrian system, yet Damascus kept its population, its trades, and its name under every later power, from Sargon’s rising in 720 to the Roman and Arab periods the 1911 Britannica goes on to describe, long after the kingdom was gone from the map.',
    },
  },
  story: {
    cause: 'Rezin rose against Assyria. Ahaz called the king.',
    what: 'Tiglath-Pileser came with his army. Damascus fell in 732.',
    consequence: 'The kingdom ended. The old city lived on.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Damascus', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Damascus',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const athaliah841: EraEvent = {
  id: 'athaliah_841',
  date: '-841',
  precision: 'year',
  title: 'Athaliah seizes the throne of Judah',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Judah'],
  figures: [],
  note: 'The Wikipedia infobox gives the reign as c. 841–835 BC with queen-mother tenure c. 842–841; the year used here opens the reign, and the 1911 Britannica prints the same arc from 2 Kings and Chronicles without dates.',
  mapNote: 'Jerusalem is the city where Athaliah seized the throne of Judah and where Jehoiada crowned Joash in the temple; a single point is marked there.',
  levels: {
    primary: {
      cause: 'Ahaziah of Judah died after Jehu’s massacre, and Athaliah, his mother, moved against the royal children.',
      what: 'She seized the throne of Judah, killed the claimants, and reigned as queen for six years.',
      consequence: 'The hidden Joash was crowned by Jehoiada, and Athaliah was killed outside the temple.',
    },
    secondary: {
      cause: 'Jehu killed Jezebel and the rest of Athaliah’s extended family, and upon hearing of Ahaziah’s death she seized the throne of Judah and killed all possible claimants to the throne, including the sons of Ahaziah.',
      what: 'One infant escaped the purge: Joash, son of Ahaziah and Zibiah, was concealed in the temple by his aunt Jehosheba, wife of the priest Jehoiada, and raised in secret; the 1911 Britannica says the sole survivor was concealed there, and that they raised the revolution in favour of Joash.',
      consequence: 'Six years later Jehoiada crowned Joash king in Solomon’s temple; Athaliah was killed by the captains outside the temple under Jehoiada’s orders, and the house of Omri lost Judah with it.',
    },
    university: {
      cause: 'Athaliah is the only queen regnant the records give Judah, and her story sits at the hinge of two dynastic collapses: the house of Omri in Israel under Jehu, and the house of David in Judah, whose heir alone survives to the throne, which is why the later books read her reign as the near-end of David’s line.',
      what: 'The Wikipedia record says Athaliah, of the house of Omri, seized the throne on Ahaziah’s death, killed the claimants, and used her power to establish the Baalist cult in Judah; the 1911 Britannica prints the same story from 2 Kings and Chronicles, adds the concealment of Joash by Jehosheba and the priest Jehoida, and notes that the story later became the subject of a tragedy by Racine and was treated by Handel and Mendelssohn.',
      consequence: 'The purge ended with Athaliah’s death outside the temple and the coronation of the boy Joash, and the Davidic line held Judah through the reigns that followed; the 1911 Britannica’s note on the story’s afterlife shows how far the six-year reign travelled, from the books of Kings to the stage and the oratorio of later ages.',
    },
  },
  story: {
    cause: 'The royal family fell. One child was hidden.',
    what: 'Athaliah took the throne. Joash grew in the temple.',
    consequence: 'The priest crowned the boy. The queen died.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Athaliah', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Athaliah',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const tiglathPileserBabylon729: EraEvent = {
  id: 'tiglath_pileser_babylon_729',
  date: '-729',
  precision: 'year',
  title: 'Tiglath-Pileser III takes Babylonia and its kingship',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: [],
  note: 'Wikipedia prints that in 729 Tiglath-Pileser captured Babylon and proclaimed himself as both king of Assyria and king of Babylon, the first Assyrian king to be recognised as such by the Babylonians; the 1911 Britannica prints that the next year Tiglath-Pileser entered Babylonia, but it was not until 729 B.C. that the Chaldaean prince Ukin-zer (Chinzirus) was driven from Babylon and Tiglath-Pileser acknowledged as its legitimate ruler. The year 729 is the year both records give.',
  mapNote: 'Babylon: the city Tiglath-Pileser captured in 729 BC, where the Chaldaean prince Ukin-zer was driven out and he was acknowledged as the city’s legitimate ruler. The point marks the same Babylon ground the earlier Babylonian cards pin.',
  levels: {
    primary: {
      cause: 'The Chaldaean prince Ukin-zer held Babylon, and Tiglath-Pileser of Assyria had entered the country to reduce the tribes and win the priests.',
      what: 'In 729 Ukin-zer was driven from Babylon, and Tiglath-Pileser was acknowledged as the city’s legitimate ruler, proclaiming himself king of Babylon.',
      consequence: 'He became the first Assyrian king recognised as king of Babylon, joining the two oldest crowns under one ruler.',
    },
    secondary: {
      cause: 'Tiglath-Pileser’s first task, the 1911 Britannica prints, was to reduce the Aramaean tribes to order and so win the gratitude of the Babylonian priests; the next year he entered Babylonia, where the Chaldaean prince Ukin-zer held the city.',
      what: 'It was not until 729 B.C., the 1911 Britannica records, that Ukin-zer was driven from Babylon and Tiglath-Pileser acknowledged as its legitimate ruler. Wikipedia prints the same year with the wider claim: he captured Babylon and proclaimed himself as both king of Assyria and king of Babylon, the first Assyrian king to be recognised as such by the Babylonians.',
      consequence: 'The dual kingship changed the map of the Near East: Babylonia, long outside Assyrian rule since the fall of the older dynasty, passed to the Assyrian king, who ruled as sovereign of both countries.',
    },
    university: {
      cause: 'Tiglath-Pileser III, or IV, was, in the words of the 1911 Britannica, a successful general who usurped the Assyrian throne in 745 B.C. after the fall of the older dynasty, changing his name of Pulu (Pul) to that of the famous conqueror of earlier times; in Babylonia he continued to be known as Pulu. His first task was to reduce the Aramaean tribes to order and so win the gratitude of the Babylonian priests, and the next year he entered Babylonia, the country whose priests and chronicles remembered a king by the older name.',
      what: 'The decisive year is 729 in both records. The 1911 Britannica prints that it was not until 729 B.C. that the Chaldaean prince Ukin-zer, called Chinzirus, was driven from Babylon and Tiglath-Pileser acknowledged as its legitimate ruler. Wikipedia prints the same year and the same act with the wider consequence: Tiglath-Pileser captured Babylon and proclaimed himself as both king of Assyria and king of Babylon, the first Assyrian king to be recognised as such by the Babylonians, becoming the first ruler of the two countries in his own person.',
      consequence: 'The capture made Assyria a bi-national monarchy and gave the Assyrian kings a claim, echoed later in the titles of their successors, to the kingship of Babylon, the oldest crown of the region. The 1911 Britannica closes the notice with the king’s death in the early part of Tebet 727 B.C., after he had built two palaces, one at Nineveh and the other at Calah; the Babylonian kingship he had won in 729 outlasted him by generations.',
    },
  },
  story: {
    cause: 'A rival prince held Babylon. Tiglath-Pileser marched into the country.',
    what: 'In 729 the prince was driven out. Tiglath-Pileser was named its ruler.',
    consequence: 'Two old crowns passed to one king. Assyria gained Babylon.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tiglath-Pileser_III', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tiglath-Pileser', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const tiglathPileserThrone745: EraEvent = {
  id: 'tiglath_pileser_throne_745',
  date: '-745',
  precision: 'year',
  title: 'Tiglath-Pileser III usurps the Assyrian throne',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Assyria'],
  figures: [],
  note: 'The 1911 Britannica prints that Tiglath-Pileser III, or IV, a successful general, usurped the Assyrian throne on the 13th of Iyyar 745 B.C. after the fall of the older dynasty, and changed his name of Pulu (Pul) to that of the famous conqueror of earlier times; Wikipedia prints that if Tiglath-Pileser became king in 745 the eponym chronology follows, and it records a revolt in Nimrud, the capital of the Assyrian Empire, in 746/745 as part of the accession turmoil. The year 745 is the year both records give for the usurpation.',
  mapNote: 'Nineveh: the great city of Assyria and the seat of the throne Tiglath-Pileser usurped in 745 BC. Neither record prints the city of the usurpation; the 1911 Britannica notes the palace he later built at Nineveh, and Wikipedia places the 746/745 BC revolt at Nimrud. The point marks Nineveh as the throne’s seat.',
  levels: {
    primary: {
      cause: 'The older dynasty had fallen, the court was in revolt at the capital, and a successful general named Tiglath-Pileser stood in the line of succession.',
      what: 'On the 13th of Iyyar in 745 B.C., the 1911 Britannica prints, he usurped the Assyrian throne and took the name of the famous earlier conqueror.',
      consequence: 'The usurper ruled for two decades, and his new name carried the old conqueror’s fame into a new reign.',
    },
    secondary: {
      cause: 'The 1911 Britannica prints that Tiglath-Pileser III, or IV, was a successful general who rose after the fall of the older dynasty; Wikipedia connects the accession with a revolt in Nimrud, the capital of the Assyrian Empire, in 746/745, and with the replacement of numerous officials and governors after 745.',
      what: 'He usurped the throne on the 13th of Iyyar 745 B.C., the 1911 Britannica records, and changed his name of Pulu (Pul) to that of the famous conqueror of earlier times; in Babylonia, the same notice adds, he continued to be known as Pulu. Wikipedia’s eponym discussion prints the year 745 as the year he became king.',
      consequence: 'The usurpation began a reign of massive expansion and centralization, the 1911 Britannica’s notice of palaces at Nineveh and Calah marking the builder-king, and some researchers considering his reign the actual transition of Assyria into an empire.',
    },
    university: {
      cause: 'The accession sits on a chronologists’ fault. The 1911 Britannica prints the traditional date without hesitation: Tiglath-Pileser III, or IV, a successful general, usurped the Assyrian throne on the 13th of Iyyar 745 B.C. after the fall of the older dynasty, and changed his name of Pulu, the name by which he was known in Babylonia, to that of the famous conqueror of earlier times. Wikipedia’s article preserves the modern argument: the Eponym Chronicle suggests Ashur-nirari ruled until 744, with Tiglath-Pileser counted from 745, and the chronicle confirms a revolt in Nimrud, the capital of the empire, the year before Tiglath-Pileser became king, with numerous officials and governors replaced after 745.',
      what: 'The story the two records tell together is a general’s seizure at a moment of revolt. The throne passed to him in the year both records print, 745, and the capital he had to secure was the city the Wikipedia article names as the empire’s seat at the time, Nimrud, where the revolt of 746/745 burned. He took the throne name of the famous earlier conqueror, Tiglath-Pileser, while Babylonia knew him by the older Pulu, and the eponym lists, by the Wikipedia discussion, place his regnal years from 745 or 744 depending on the reading of Ashur-nirari’s ten-year reign.',
      consequence: 'The usurper became an empire-builder. Because of the massive expansion and centralization of Assyrian territory and the establishment of a standing army, some researchers, as the Wikipedia article prints it, consider Tiglath-Pileser’s reign to mark the actual transition of Assyria into an empire. The 1911 Britannica closes his notice with two palaces, one at Nineveh and the other at Calah, and a death in the early part of Tebet 727 B.C.; the throne he seized in 745 passed to Shalmaneser and then, by the article’s family table, to Sargon II.',
    },
  },
  story: {
    cause: 'The old dynasty fell. The empire’s cities rose in revolt.',
    what: 'A general seized the throne in 745. He took an older king’s name.',
    consequence: 'The usurper ruled for twenty years. Assyria became an empire.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tiglath-Pileser_III', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tiglath-Pileser', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const tiglathPileserBabylon729Place: EraLine = {
  id: 'tiglath_pileser_babylon_729_place',
  name: 'Babylon',
  from: '-729',
  to: '-729',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary: 'In 729 BC Tiglath-Pileser drove the Chaldaean prince Ukin-zer from Babylon and was acknowledged as the city’s legitimate ruler.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tiglath-Pileser_III', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tiglath-Pileser', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

const tiglathPileserThrone745Place: EraLine = {
  id: 'tiglath_pileser_throne_745_place',
  name: 'Nineveh',
  from: '-745',
  to: '-745',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary: 'In 745 BC Tiglath-Pileser usurped the Assyrian throne on the 13th of Iyyar, taking the name of the famous earlier conqueror.',
  waypoints: [{ name: 'Nineveh', lat: 36.3415843, lng: 43.1291386 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tiglath-Pileser_III', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tiglath-Pileser', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const essarhaddonNineveh680: EraEvent = {
  id: 'essarhaddon_nineveh_680',
  date: '-680',
  precision: 'year',
  title: 'Esarhaddon claims the Assyrian throne at Nineveh',
  kind: 'succession',
  fronts: ['asia'],
  countries: ['Assyria'],
  figures: [],
  note: 'The archived Britannica prints that Sennacherib was murdered in 681 by one or more of Esarhaddon’s brothers, that the rebel leaders fled, and that Esarhaddon continued on to Nineveh, where he claimed the throne without opposition. The Wikipedia article gives the accession as 680 BC and the reign 680 to 669, and counts a six-week war of succession raised by Arda-Mulissu and Nabu-sharru-usur before Esarhaddon could ascend; its page illustrates his recognition as king at Nineveh. The year used here is 680 BC, the accession year both records converge on.',
  mapNote: 'Nineveh, the Assyrian capital on the Tigris, is where Esarhaddon claimed the throne in 680 BC after his father’s murder; the point marks the capital on the Tigris, and a single point is marked.',
  levels: {
    primary: {
      cause: 'Sennacherib was murdered in 681 BC by one or more of his sons, and the empire’s succession fell open.',
      what: 'Esarhaddon marched against the rebels, and the leaders fled; he then went on to Nineveh and claimed the throne.',
      consequence: 'The accession at 680 BC began a twelve-year reign that conquered Egypt and handed the empire to two sons.',
    },
    secondary: {
      cause: 'The assassination at Nineveh in 681 BC left the Neo-Assyrian Empire with a contested succession: Esarhaddon was proclaimed heir by his father Sennacherib, but other sons, among them Arda-Mulissu and Nabu-sharru-usur, drew the sword in the palace and in the streets.',
      what: 'The archived Britannica records that Esarhaddon marched quickly, that the rebel leaders fled, and that he continued on to Nineveh, where he claimed the throne without opposition. The Wikipedia article gives the accession as 680 BC and counts a six-week war of succession before Esarhaddon could ascend; its account of the royal proclamation has the brothers drawing swords in the middle of Nineveh and the gods looking on with wrath.',
      consequence: 'Esarhaddon ruled twelve years, conquered Egypt, and in 672 bound his vassals and sons to a planned succession that his two heirs carried out smoothly at his death in 669, a transition neither record doubts.',
    },
    university: {
      cause: 'The assassination of Sennacherib in 681 BC threw the Neo-Assyrian Empire’s succession into the open: the elder sons who had been designated or expected to rule instead drew the sword against the heir Esarhaddon, whom Sennacherib had proclaimed and appointed governor of Babylon after sacking that city. The empire’s southern provinces were already restless, and a Chaldean chief attacked the Assyrian governor at Ur in the south.',
      what: 'The two records agree on the shape and differ on the texture. The archived Britannica prints the quick march, the flight of the rebel leaders, and the acclamation at Nineveh without opposition. The Wikipedia article prints the regnal arithmetic — accession 681 by one reckoning, reign 680 to 669 — and a six-week war of succession; it quotes Esarhaddon’s own proclamation, in which the brothers “drew their swords, godlessly, in the middle of Nineveh” and Ashur, Shamash, Bel, Nabu and Ishtar looked on with wrath, before naming the sons who would inherit. The year used here is 680 BC, the accession year of the Wikipedia table and the year the Britannica narrative implies.',
      consequence: 'Esarhaddon held the throne twelve years: he took Egypt, rebuilt Babylon to win the south, and in 672 proclaimed the succession of Ashurbanipal over Assyria and Shamash-shumu-ukin over Babylonia, binding vassals including the Median ruler Ramataia of Urakazabarna with treaties and oaths. At his death in 669 the arrangement held long enough for the transfer, though Shamash-shumu-ukin’s Babylon would rise in revolt under Ashurbanipal.',
    },
  },
  story: {
    cause: 'Sennacherib was murdered. His sons drew swords in Nineveh.',
    what: 'Esarhaddon marched. Brothers rose and fell in six weeks.',
    consequence: 'He claimed the throne at Nineveh. Two sons inherited later.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Esarhaddon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Esarhaddon', publisher: 'Britannica' },
  ],
};

export const ANTIQUITY_1200_600_EVENTS: EraEvent[] = [
  harran609,
  damascus732,
  athaliah841,
  solomonTemple,
  jehu842,
  hezekiahReform,
  gyges680,
  omriSamaria,
  hezekiahTunnel,
  qarqar853,
  babylon689,
  babylon626,
  samaria720,
  jerusalem701,
  lachish701,
  memphis671,
  taharqaMemphis690,
  taharqaMemphis669,
  ashkelon604,
  thebes663,
  susa647,
  babylon648,
  halys585,
  olympia776,
  pheidonOlympia668,
  ashur614,
  nineveh612,
  carchemish605,
  jerusalem587,
  jerusalem597,
  elamKassite1158,
  sardis546,
  ecbatana550,
  megiddo609,
  tiglathPileserReforms,
  josiahReform,
  carthage814,
  solon594,
  nabonidus556,
  tiglathPileserBabylon729,
  tiglathPileserThrone745,
  essarhaddonNineveh680,
];

export const ANTIQUITY_1200_600_FIGURES: EraFigure[] = [
  pheidon,
  shalmaneserIii,
  ahabIsrael,
  hadadezer,
  sennacherib,
  ashurbanipal,
  tantamani,
  cyaxares,
  nabopolassar,
  nebuchadnezzarIi,
  nechoIi,
  zedekiah,
];

const qarqar853Place: EraLine = {
  id: 'qarqar_853_place',
  name: 'Shalmaneser III from Nineveh to Qarqar',
  from: '-853',
  to: '-853',
  domain: 'land',
  routeKind: 'march',
  mover: 'Assyria',
  summary:
    'Shalmaneser III left Nineveh, received the submission of Aleppo on the march, and met the league of twelve kings at Qarqar, a town on the plain of the Orontes.',
  waypoints: [
    { name: 'Nineveh', lat: 36.3415843, lng: 43.1291386 },
    { name: 'Aleppo', lat: 36.19924, lng: 37.1637253 },
    { name: 'Qarqar', lat: 35.742082, lng: 36.3308454 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Qarqar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/',
      publisher: 'Livius',
    },
  ],
};

const carchemish605Place: EraLine = {
  id: 'carchemish_605_place',
  name: 'Carchemish',
  from: '-605',
  to: '-605',
  domain: 'land',
  mover: 'Babylonia',
  summary:
    'Carchemish, where the Babylonians under Nebuchadnezzar II broke the last Assyrian field army in 605 BC, was a crossing city on the Euphrates, near the modern town of Jarābulus on the border of Syria and Turkey.',
  waypoints: [{ name: 'Carchemish', lat: 36.8297, lng: 38.015 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carchemish', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20251213225437/https://www.britannica.com/biography/Necho-II',
      publisher: 'Britannica',
    },
    {
      url: 'https://web.archive.org/web/20261026114026/https://www.britannica.com/place/Carchemish',
      publisher: 'Britannica',
    },
  ],
};

/**
 * Elam ends the Kassite kingdom (-1158), pinned at Babylon. Wikipedia's Shutruk-Nahhunte
 * page speaks of his invasion of Babylon and his defeat of the Kassites; the World History
 * Encyclopedia Elam page has him defeat the Kassites who controlled Babylonia and place his
 * eldest son on Babylon's throne. Sippar and Eshnunna are named only as places he stripped of
 * monuments, so no march is drawn. Coordinates reuse the Babylon row already shipped in two
 * other chapters of this atlas.
 */
export const elamKassitePlace: EraLine = {
  id: 'elam_kassite_place',
  name: 'Susa to Babylon',
  from: '-1158',
  to: '-1158',
  domain: 'land',
  routeKind: 'march',
  mover: 'Elam',
  summary:
    'Shutruk-Nakhunte’s Elamite army advanced from Susa into Babylonia; the Kassite line ended at Babylon, where he set his eldest son on the throne.',
  waypoints: [
    { name: 'Susa', lat: 32.2003687, lng: 48.2489839 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shutruk-Nahhunte', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2023/https://www.worldhistory.org/Elam/', publisher: 'World History Encyclopedia' },
  ],
};

const tiglathPileserReformsPlace: EraLine = {
  id: 'tiglath_pileser_reforms_place',
  name: 'Ashur',
  from: '-745',
  to: '-745',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary:
    'Tiglath-Pileser III remade Assyria after taking the throne in 745 BC; the anchor point is Ashur, the old city at the heart of the kingdom.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tiglath-Pileser_III', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Tiglath-pileser-III',
      publisher: 'Britannica',
    },
  ],
};

/**
 * Tyre to Carthage (-814), a sea march: Livius names Tyre as the home of the first
 * settlers and Carthage as their foundation, and Wikipedia names Dido/Elissa of Tyre
 * as the legendary founder. Coordinates reuse the cached Nominatim rows for Tyre
 * (South Governorate) and Carthage (Tunis).
 */
const carthage814Place: EraLine = {
  id: 'carthage_814_place',
  name: 'Tyre to Carthage',
  from: '-814',
  to: '-814',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Tyre',
  summary:
    'Settlers from Tyre crossed the central Mediterranean and founded Carthage on the coast of North Africa, the colony the tradition dates to 814 BC.',
  waypoints: [
    { name: 'Tyre', lat: 33.2721211, lng: 35.1964023 },
    { name: 'Carthage', lat: 36.8548083, lng: 10.3309924 },
  ],
  sources: [
    { url: 'https://www.livius.org/articles/place/carthage/', publisher: 'Livius.org' },
    { url: 'https://en.wikipedia.org/wiki/Carthage', publisher: 'Wikipedia' },
  ],
};

/**
 * Solon (-594), pinned at Athens: both the archon year and the reforms belong to the
 * city itself, so a single site is marked. Coordinates reuse the cached Nominatim row
 * for Athens, Attica.
 */
const solon594Place: EraLine = {
  id: 'solon_594_place',
  name: 'Athens',
  from: '-594',
  to: '-594',
  domain: 'land',
  routeKind: 'site',
  mover: 'Athens',
  summary:
    'Solon was chosen archon of Athens in 594 BC and used his powers to cancel debts and rewrite the laws of the city.',
  waypoints: [{ name: 'Athens', lat: 37.9755648, lng: 23.7348324 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Solon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solon',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Nabonidus (-556), pinned at Babylon: the accession and the last reign of the
 * Neo-Babylonian empire belong to the city. Coordinates reuse the Babylon row already
 * shipped in other chapters of this atlas.
 */
const nabonidus556Place: EraLine = {
  id: 'nabonidus_556_place',
  name: 'Babylon',
  from: '-556',
  to: '-556',
  domain: 'land',
  routeKind: 'site',
  mover: 'Babylon',
  summary:
    'Nabonidus was proclaimed king in Babylon in 556 BC, opening the last reign of the Neo-Babylonian empire.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nabonidus', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/babylonian-chronicles/', publisher: 'Encyclopaedia Iranica' },
  ],
};

/**
 * Gyges' Sardis (-680), pinned at the citadel mound: the Mermnad seat. The
 * coordinate reuses the cached Nominatim row for Sardis, Sart, Salihli.
 */
const gyges680Place: EraLine = {
  id: 'gyges_680_place',
  name: 'Sardis',
  from: '-680',
  to: '-680',
  domain: 'land',
  routeKind: 'site',
  mover: 'Lydia',
  summary:
    'Gyges seized the Lydian throne and founded the Mermnad dynasty with Sardis as its seat, the citadel city on the Hermus plain.',
  waypoints: [{ name: 'Sardis', lat: 38.4884501, lng: 28.0401682 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gyges_of_Lydia', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gyges',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Omri's Samaria (-880), pinned at the hill-country capital: the omrid seat.
 * The coordinate reuses the Samaria row already shipped by this chapter.
 */
const omriSamariaPlace: EraLine = {
  id: 'omri_samaria_place',
  name: 'Tirzah to Samaria',
  from: '-880',
  to: '-880',
  domain: 'land',
  routeKind: 'march',
  mover: 'Israel',
  summary:
    'Omri moved the royal capital from Tirzah to Samaria, where he built a new seat for his dynasty.',
  waypoints: [
    { name: 'Tirzah', lat: 32.2873439, lng: 35.3376269 },
    { name: 'Samaria', lat: 32.2758129, lng: 35.1952115 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Omri', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Omri',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Hezekiah's tunnel (-701), pinned at Jerusalem: the city the water works
 * served. The coordinate reuses the Jerusalem row already shipped by the
 * siege and reform lines of this chapter.
 */
const hezekiahTunnelPlace: EraLine = {
  id: 'hezekiah_tunnel_place',
  name: 'Jerusalem',
  from: '-701',
  to: '-701',
  domain: 'land',
  routeKind: 'site',
  mover: 'Judah',
  summary:
    'Hezekiah’s tunnel brought the water of Shiloam inside the walls of Jerusalem ahead of the Assyrian siege under Sennacherib.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hezekiah%27s_tunnel', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hezekiah',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Solomon's temple (-966), pinned at Jerusalem: the city the biblical text
 * and the 1911 Britannica both name as the temple's site. The coordinate
 * reuses the Jerusalem row already shipped by this chapter.
 */
const solomonTemplePlace: EraLine = {
  id: 'solomon_temple_place',
  name: 'Jerusalem',
  from: '-966',
  to: '-966',
  domain: 'land',
  routeKind: 'site',
  mover: 'Israel',
  summary:
    'Solomon built the temple at Jerusalem, gathering the materials his father had stored and the cedar and help sent by Hiram of Tyre.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Solomon', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solomon',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Jehu's Samaria (-842), pinned at the northern capital: the seat of the
 * house of Jehu and the burial place the record names. The coordinate reuses
 * the Samaria row already shipped by this chapter.
 */
const jehu842Place: EraLine = {
  id: 'jehu_842_place',
  name: 'Samaria',
  from: '-842',
  to: '-842',
  domain: 'land',
  routeKind: 'site',
  mover: 'Israel',
  summary:
    'Jehu seized the throne of Israel after the fall of Jehoram at Ramoth-Gilead, and his line ruled from Samaria for four generations.',
  waypoints: [{ name: 'Samaria', lat: 32.2758129, lng: 35.1952115 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Jehu', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Jehu',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Hezekiah's renewal (-715), pinned at Jerusalem: the city of the temple he
 * purged. The coordinate reuses the Jerusalem row already shipped by this
 * chapter.
 */
const hezekiahReformPlace: EraLine = {
  id: 'hezekiah_reform_place',
  name: 'Jerusalem',
  from: '-715',
  to: '-715',
  domain: 'land',
  routeKind: 'site',
  mover: 'Judah',
  summary:
    'Hezekiah destroyed the high places and the bronze serpent, and centralised the worship of Jerusalem at the temple.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hezekiah', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hezekiah',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Harran's last-capital year (-609), pinned at the road junction: the final
 * Assyrian seat. The coordinate reuses the cached Nominatim row for the
 * Harran district of Şanlıurfa.
 */
const harran609Place: EraLine = {
  id: 'harran_609_place',
  name: 'Harran',
  from: '-609',
  to: '-609',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary:
    'Harran served as the final capital of the Neo-Assyrian Empire after the fall of Nineveh, on the road junction between Damascus and the upper highway.',
  waypoints: [{ name: 'Harran', lat: 36.8710059, lng: 39.0251364 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Harran', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Harran',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Damascus reduced (-732), pinned at the Aramean capital: the hinge of western
 * politics. The coordinate reuses the cached Nominatim city row for Damascus.
 */
const damascus732Place: EraLine = {
  id: 'damascus_732_place',
  name: 'Damascus',
  from: '-732',
  to: '-732',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary:
    'Tiglath-Pileser III reduced Damascus in 732, ending the independent Aramean kingdom and fixing the city inside the Assyrian system.',
  waypoints: [{ name: 'Damascus', lat: 33.5130695, lng: 36.3095814 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Damascus', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Damascus',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

/**
 * Athaliah's usurpation (-841), pinned at Jerusalem: the temple where Joash
 * was hidden and crowned. The coordinate reuses the Jerusalem row already
 * shipped by this chapter.
 */
const athaliah841Place: EraLine = {
  id: 'athaliah_841_place',
  name: 'Jerusalem',
  from: '-841',
  to: '-841',
  domain: 'land',
  routeKind: 'site',
  mover: 'Judah',
  summary:
    'Athaliah seized the throne of Judah after Jehu’s massacre, and six years later Joash was crowned in the temple by the priest Jehoiada.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Athaliah', publisher: 'Wikipedia' },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Athaliah',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

const essarhaddonNineveh680Place: EraLine = {
  id: 'essarhaddon_nineveh_680_place',
  name: 'Esarhaddon claims the throne at Nineveh',
  from: '-680',
  to: '-680',
  domain: 'land',
  routeKind: 'site',
  mover: 'Assyria',
  summary: 'Esarhaddon claimed the Assyrian throne at Nineveh in 680 BC after his father’s murder; the point marks the capital on the Tigris.',
  waypoints: [{ name: 'Nineveh', lat: 36.3415843, lng: 43.1291386 }],
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Esarhaddon', publisher: 'Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Esarhaddon', publisher: 'Wikipedia' },
  ],
};

export const ANTIQUITY_1200_600_LINES: EraLine[] = [
  harran609Place,
  damascus732Place,
  athaliah841Place,
  solomonTemplePlace,
  jehu842Place,
  hezekiahReformPlace,
  gyges680Place,
  omriSamariaPlace,
  hezekiahTunnelPlace,
  olympia776Place,
  elamKassitePlace,
  megiddo609Place,
  carchemish605Place,
  qarqar853Place,
  jerusalem701Place,
  lachish701Place,
  lachishJerusalem701,
  memphis671Place,
  taharqaMemphis690Place,
  taharqaMemphis669Place,
  ashkelon604Place,
  thebes663Place,
  susa647Place,
  babylon648Place,
  ashur614Place,
  nineveh612Place,
  ashurNineveh612,
  jerusalem587Place,
  jerusalem597Place,
  samaria720Place,
  sardis546Place,
  ecbatana550Place,
  babylon689Place,
  babylon626Place,
  tiglathPileserReformsPlace,
  josiahReformPlace,
  carthage814Place,
  solon594Place,
  nabonidus556Place,
  tiglathPileserBabylon729Place,
  tiglathPileserThrone745Place,
  essarhaddonNineveh680Place,
];

export const ANTIQUITY_1200_600_LINKS: EraLink[] = [
  { lineId: 'olympia_776_place', eventId: 'olympia_776', at: 0 },
  { lineId: 'olympia_776_place', eventId: 'pheidon_olympia_668', at: 0 },
  { lineId: 'elam_kassite_place', eventId: 'elam_kassite_1158', at: 0 },
  { lineId: 'elam_kassite_place', eventId: 'elam_kassite_1158', at: 1 },
  { lineId: 'megiddo_609_place', eventId: 'megiddo_609', at: 0 },
  { lineId: 'jerusalem_701_place', eventId: 'jerusalem_701', at: 0 },
  { lineId: 'lachish_701_place', eventId: 'lachish_701', at: 0 },
  { lineId: 'lachish_jerusalem_701', eventId: 'lachish_701', at: 0 },
  { lineId: 'lachish_jerusalem_701', eventId: 'jerusalem_701', at: 1 },
  { lineId: 'thebes_663_place', eventId: 'thebes_663', at: 0 },
  { lineId: 'thebes_663_place', eventId: 'thebes_663', at: 1 },
  { lineId: 'ashur_614_place', eventId: 'ashur_614', at: 0 },
  { lineId: 'nineveh_612_place', eventId: 'nineveh_612', at: 0 },
  { lineId: 'ashur_nineveh_612', eventId: 'ashur_614', at: 0 },
  { lineId: 'ashur_nineveh_612', eventId: 'nineveh_612', at: 1 },
  { lineId: 'jerusalem_587_place', eventId: 'jerusalem_587', at: 0 },
  { lineId: 'jerusalem_587_place', eventId: 'jerusalem_587', at: 1 },
  { lineId: 'jerusalem_597_place', eventId: 'jerusalem_597', at: 0 },
  { lineId: 'jerusalem_597_place', eventId: 'jerusalem_597', at: 1 },
  { lineId: 'memphis_671_place', eventId: 'memphis_671', at: 0 },
  { lineId: 'taharqa_memphis_690_place', eventId: 'taharqa_memphis_690', at: 0 },
  { lineId: 'taharqa_memphis_669_place', eventId: 'taharqa_memphis_669', at: 0 },
  { lineId: 'ashkelon_604_place', eventId: 'ashkelon_604', at: 0 },
  { lineId: 'susa_647_place', eventId: 'susa_647', at: 0 },
  { lineId: 'babylon_648_place', eventId: 'babylon_648', at: 0 },
  { lineId: 'qarqar_853_place', eventId: 'qarqar_853', at: 0 },
  { lineId: 'qarqar_853_place', eventId: 'qarqar_853', at: 1 },
  { lineId: 'qarqar_853_place', eventId: 'qarqar_853', at: 2 },
  { lineId: 'carchemish_605_place', eventId: 'carchemish_605', at: 0 },
  { lineId: 'samaria_720_place', eventId: 'samaria_720', at: 0 },
  { lineId: 'sardis_546_place', eventId: 'sardis_546', at: 0 },
  { lineId: 'ecbatana_550_place', eventId: 'ecbatana_550', at: 0 },
  { lineId: 'babylon_689_place', eventId: 'babylon_689', at: 0 },
  { lineId: 'babylon_626_place', eventId: 'babylon_626', at: 0 },
  { lineId: 'babylon_626_place', eventId: 'babylon_626', at: 1 },
  { lineId: 'tiglath_pileser_reforms_place', eventId: 'tiglath_pileser_reforms', at: 0 },
  { lineId: 'josiah_reform_place', eventId: 'josiah_reform', at: 0 },
  { lineId: 'carthage_814_place', eventId: 'carthage_814', at: 0 },
  { lineId: 'carthage_814_place', eventId: 'carthage_814', at: 1 },
  { lineId: 'solon_594_place', eventId: 'solon_594', at: 0 },
  { lineId: 'nabonidus_556_place', eventId: 'nabonidus_556', at: 0 },
  { lineId: 'gyges_680_place', eventId: 'gyges_680', at: 0 },
  { lineId: 'omri_samaria_place', eventId: 'omri_samaria', at: 0 },
  { lineId: 'omri_samaria_place', eventId: 'omri_samaria', at: 1 },
  { lineId: 'hezekiah_tunnel_place', eventId: 'hezekiah_tunnel', at: 0 },
  { lineId: 'solomon_temple_place', eventId: 'solomon_temple', at: 0 },
  { lineId: 'jehu_842_place', eventId: 'jehu_842', at: 0 },
  { lineId: 'hezekiah_reform_place', eventId: 'hezekiah_reform', at: 0 },
  { lineId: 'harran_609_place', eventId: 'harran_609', at: 0 },
  { lineId: 'damascus_732_place', eventId: 'damascus_732', at: 0 },
  { lineId: 'athaliah_841_place', eventId: 'athaliah_841', at: 0 },
  { lineId: 'tiglath_pileser_babylon_729_place', eventId: 'tiglath_pileser_babylon_729', at: 0 },
  { lineId: 'tiglath_pileser_throne_745_place', eventId: 'tiglath_pileser_throne_745', at: 0 },
  { lineId: 'essarhaddon_nineveh_680_place', eventId: 'essarhaddon_nineveh_680', at: 0 },
];
