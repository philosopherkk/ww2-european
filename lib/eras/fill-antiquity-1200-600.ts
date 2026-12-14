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
  note: 'Both accounts date the battle to 853 BCE. One writes Shalmaneser and also notes that a different copy of the eponym list would put the day in 854 BCE, so that rival year is not used. The other writes Šalmaneser and dates the march to the spring of 853. One calls the king of Damascus Hadadezer, the other Hadad-Ezer. Both give Ahab of Israel 2,000 chariots and 10,000 men.',
  mapNote: 'Both accounts give the same ordered march: Shalmaneser III left Nineveh, reached Aleppo on the way, and fought at Qarqar on the plain of the Orontes, so the card sits at Qarqar.',
  levels: {
    primary: {
      cause: 'Shalmaneser III, king of Assyria, marched to the Orontes in 853 BCE. Kings from Hamath, Damascus, and Israel had joined against him.',
      what: 'They fought at the town of Qarqar. Ahab, king of Israel, stood with the allies, and the king of Damascus fought on that same side.',
      consequence: 'Qarqar did not end the western war. Assyria had not turned Hamath, Damascus, or Israel into provinces in that year.',
    },
    secondary: {
      cause: 'In the spring of 853 BCE Shalmaneser III brought an Assyrian host west to the Orontes valley. One account calls the enemy a league of eleven kings and names Hadadezer of Damascus with Ahab of Israel. The other writes the Damascus ruler as Hadad-Ezer and says Hamath was the first kingdom entered on that road. The shared cause is the march against that western league.',
      what: 'The meeting came at Qarqar. Ahab is credited with 2,000 chariots and 10,000 men. One account calls the field inconclusive and says the Assyrian advance paused. The other says the royal inscription boasts of a slaughter, then judges that boast unsafe, because the same enemies had to be faced again. The shared action is the battle itself.',
      consequence: 'No lasting conquest of Hamath, Damascus, or Israel is dated to that day. One account treats the result as a temporary halt. The other calls it a strategic success for the league, since Assyria had to return. What remains is an unfinished war after the fight at Qarqar.',
    },
    university: {
      cause: 'Shalmaneser III opened the campaigning season of 853 BCE by leaving the Assyrian heartland for the west. A battle narrative dates the encounter to that year and places an allied host of kings, Hadadezer of Damascus and Ahab of Israel among them, at Qarqar. A study of the Kurkh stela dates the departure, by the eponym list, to the spring of 853, and it has the column enter Hamath before reaching a town on the Orontes plain. Those pages differ in spelling the Damascus king. They agree on the year, the Assyrian monarch, and the decision to seek a battle.',
      what: 'Combat took place at Qarqar. Both pages give Ahab 2,000 chariots and 10,000 men. The stela, as the study quotes it, claims a decisive slaughter from Qarqar as far as Gilzau and then breaks off. The battle narrative prints an inconclusive verdict and a pause in the Assyrian push. Casualty totals in the inscription are not repeated as settled fact, because the study itself notes a later annals copy that changes the figure. The action common to both is the engagement at that town.',
      consequence: 'The western kingdoms were not absorbed in 853 BCE. The battle narrative stops the Assyrian advance short of a final gain. The stela study argues that later campaigns against the same league show Qarqar was not decisive, whoever held the field that day. A rival date of 854 BCE appears in only one discussion of the eponym list, so the year kept here is 853, which both pages print. The outcome they support is a famous battle that left the war unfinished.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Qarqar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/',
      publisher: 'Livius',
    },
  ],
};

export const shalmaneserIii: EraFigure = {
  id: 'shalmaneser_iii',
  name: 'Shalmaneser III',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'One account writes Shalmaneser. The other writes Šalmaneser. Both place him at Qarqar in 853 BCE. A reign of 859–824 BCE is printed in only one of them, so it is not given here.',
  bio: {
    primary: 'Shalmaneser III was king of Assyria. In 853 BCE he fought a league of western kings at the town of Qarqar, and that battle did not end the war.',
    secondary: 'Shalmaneser III ruled Assyria and led the host that met a western league at Qarqar in 853 BCE. One account writes his name with an ordinary S and calls the result inconclusive. The other writes Šalmaneser and says his own inscription claims a great killing, while later fighting shows the league was not broken. The life they share is the king who fought that battle in 853.',
    university: 'Shalmaneser III is the Assyrian king both accounts place at Qarqar in 853 BCE. A battle narrative has him meet Hadadezer of Damascus, Ahab of Israel, and other kings, and it refuses a final Assyrian gain. A reading of the Kurkh stela has him leave home in the spring of that year, enter Hamath, and fight at a town on the Orontes, then argues that he had to campaign against the same league again. The stela’s casualty boast is not adopted, because a later copy of his annals changes the number. A different eponym list, mentioned in only one account, would date the day to 854 BCE, so that year is left out. The life is his command at Qarqar in 853 and a war that outlasted the battle.',
  },
  sources: qarqar853.sources,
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
  sources: qarqar853.sources,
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
  sources: qarqar853.sources,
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
  note: 'Both accounts date the fall of Samaria to 720 BCE. One names Sargon II as the king who closed the siege. The other says the Assyrian army captured the city and does not name him. No king is named by both, so none is credited.',
  mapNote:
    'The point is at Sebastia, the West Bank village that stands above the mound of ancient Samaria; the two accounts name Samaria itself as the Israelite capital taken in 720 BCE.',
  levels: {
    primary: {
      cause: 'The northern kingdom of Israel still held Samaria, its capital, when an Assyrian army came to finish a siege.',
      what: 'In 720 BCE that siege ended. Samaria was captured, and people of Israel were taken away from the city.',
      consequence: 'Israel no longer stood as its own kingdom. Samaria passed under Assyrian rule in that year.',
    },
    secondary: {
      cause: 'Samaria was the seat of the northern kingdom when Assyria closed in. One account, a life of Sargon II, says that in 720 BCE he ended a long siege of the city after fighting in Syria. The other says the Assyrian army captured Samaria, capital of Israel, in that same year. The cause they share is the Assyrian attack on that capital.',
      what: 'The city fell in 720 BCE. One account says the upper class was deported and Israel was made a province. The other says many Israelites were carried into captivity. No number of the exiles is printed alike, so none is given. The shared course is the capture of Samaria and the removal of its people.',
      consequence: 'The northern kingdom was finished. One telling names Sargon II as the king who closed the siege. The other speaks only of the Assyrian army. Because those tellings do not agree on the man, no single king is given the victory. What they share is Assyrian possession of Samaria from 720 BCE.',
    },
    university: {
      cause: 'By the late eighth century the northern kingdom’s capital was Samaria, and Assyria was the power pressing it. A royal life states that in 720 BCE, after a Syrian rising that drew in Damascus and Samaria, the king brought a long siege to a close. A notice of a later war at Jerusalem states that in 720 BC the Assyrian army captured Samaria and carried many Israelites away. The king’s name is not in that second notice. The cause both allow is the Assyrian decision to take the capital.',
      what: 'Samaria was taken in 720 BCE. The royal life says the upper class was deported and the land became an Assyrian province. The other notice says many people were led into captivity and calls Samaria the capital of the northern kingdom. A burning of a fortress called Karkar is told only in the royal life, in that same year, and is not the capture described here. The action printed by both is the fall of the city and the exile of inhabitants.',
      consequence: 'The northern kingdom ended as a separate state once its capital was in Assyrian hands. A life of the Assyrian king gives that success to Sargon II and says Israel was made a province. A notice of the Jerusalem campaign gives the capture to the Assyrian army and never names him. People were removed in both tellings, one of them the upper class, the other many Israelites. Those differences stay aside. The result printed by both is Assyrian rule at Samaria from 720 BCE and the end of that kingdom.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assyrian_siege_of_Jerusalem', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Samaria', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261111160523/https://www.britannica.com/biography/Sargon-II',
      publisher: 'Britannica',
    },
  ],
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
  note: 'Both accounts date the siege to 701 BCE and say Sennacherib did not take the city. One also writes c. 701 BC in a single sentence, and its infobox still prints 701 BC. A payment that spared the city is in only one account, so it is not stated as common fact. Lachish is not in the account that dates the 701 campaign in Palestine.',
  mapNote: 'Jerusalem, capital of Judah, was besieged by Sennacherib in 701 BCE. The city was not captured.',
  levels: {
    primary: {
      cause: 'Sennacherib, king of Assyria, led an army into Judah in 701 BCE after a rebellion had broken out in that land.',
      what: 'He besieged Jerusalem, the royal city of Judah. The siege stopped short, and the Assyrians did not capture the city.',
      consequence: 'Jerusalem remained a city of Judah. Sennacherib’s campaign of 701 BCE closed without the capital falling.',
    },
    secondary: {
      cause: 'A rising in the west drew Assyria into Judah. One account dates the siege of Jerusalem to 701 BC and names Sennacherib as the king who undertook it. The other says that in 701 a rebellion backed by Egypt broke out in Palestine and that he answered by taking rebel cities. The cause they share is that rising and his march on Judah.',
      what: 'Jerusalem was besieged and not taken. One account calls the operation an aborted siege of the Judahite capital and says he did not capture the city. The other says the rebel cities fell, except Jerusalem, which was besieged and then spared. A payment is named in only one account, so it is left out. The shared course is a siege that failed to win the city.',
      consequence: 'Judah kept Jerusalem. One account ends the campaign with both sides claiming a victory. The other goes on to a later war and does not make the city Assyrian. The result they share is that Sennacherib left Jerusalem untaken in 701 BCE.',
    },
    university: {
      cause: 'Sennacherib’s western war reached Judah in 701 BCE. A siege narrative dates an Assyrian operation against Jerusalem to that year and calls him king of the empire. A life of the king says a rebellion, backed by Egypt, broke out in Palestine in 701 and that he reacted by supporting loyal vassals and taking rebel cities. The Egyptian part and the vassals are fuller in that life than in the siege narrative. The cause both describe is his armed answer to the rising, aimed at Judah’s capital.',
      what: 'The capital was invested and survived. The siege narrative calls the work an aborted siege and states that Sennacherib did not capture Jerusalem. The royal life excepts Jerusalem from the cities he took, says it was besieged, and says it was spared. One sentence in the siege narrative adds a cautious c. before 701, while the dated heading of that same account prints 701 BC, which is also the year in the royal life. The indemnity named only in the life is omitted. The action both describe is the siege of 701 that did not take the city.',
      consequence: 'Judah still held Jerusalem when the campaign closed. The siege narrative leaves the result inconclusive, with each side claiming victory, and does not hand the city to Assyria. The royal life moves onward to other wars and never records a capture. No second campaign against Jerusalem is printed by both, so none is added. The political result is narrower: in 701 BCE Sennacherib besieged the capital of Judah and went away without it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assyrian_siege_of_Jerusalem', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261103122222/https://www.britannica.com/biography/Sennacherib',
      publisher: 'Britannica',
    },
  ],
};

export const sennacherib: EraFigure = {
  id: 'sennacherib',
  name: 'Sennacherib',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'Both accounts make him king of Assyria from 705 to 681 BCE. One dates his death to 20 October 681 BC and calls it an assassination. The other dates the death to January 681 BCE. The day and the manner are not shared, so only the year 681 is kept. Both place the siege of Jerusalem in 701 BCE.',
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
  note: 'Both accounts date the sack to 663 BCE and name Ashurbanipal. One writes the Kushite king Tantamani. The other writes Tanutamon, also Tandamane, and frames the sack inside a campaign of 664–663. The year both print is 663. One says the ruins lie within modern Luxor. The other says the modern city of Luxor occupies part of the ancient site.',
  mapNote: 'Thebes was the Egyptian royal city whose ruins lie within modern Luxor. Assyria sacked it in 663 BCE.',
  levels: {
    primary: {
      cause: 'Ashurbanipal, king of Assyria, carried a war into Egypt in 663 BCE against the Kushite king who held the south.',
      what: 'His soldiers sacked Thebes in 663 BCE. The royal city of Egypt was plundered by the Assyrian army.',
      consequence: 'Thebes was left plundered. Assyria had reached a great city of Upper Egypt and taken its wealth.',
    },
    secondary: {
      cause: 'Assyria and a Kushite king were at war for Egypt. One account says Ashurbanipal’s army sacked Thebes in 663 BC while that king, written Tantamani, held the Kushite dynasty. The other says an Assyrian intervention in 664–663 seized Memphis and sacked Thebes, and it writes the Kushite king as Tanutamon. The cause they share is that war, brought to Thebes in 663.',
      what: 'Thebes was sacked by Ashurbanipal’s Assyrians in 663 BCE. One account places the blow in the city itself during the war with Tantamani. The other pairs it with the taking of Memphis in the same intervention. No list of the treasure is printed by both, so none is copied. The shared course is the sack of the city.',
      consequence: 'Thebes was plundered and did not keep the standing it had held. One account goes on to the Kushite realm farther south. The other says the city was rebuilt by later governors and never fully recovered. The result they share is an Assyrian sack of Thebes in 663 BCE.',
    },
    university: {
      cause: 'The war that brought Assyria to Thebes was a struggle with the Kushite house in Egypt. A sack narrative dates the event to 663 BC and names Ashurbanipal against Tantamani of the Twenty-fifth Dynasty. A life of Ashurbanipal dates another intervention to 664–663, when Memphis was taken and Thebes sacked, and it writes the Kushite opponent as Tanutamon, also Tandamane. The span 664–663 is wider than the single year in the sack narrative. The year both print for the sack is 663. The cause is Ashurbanipal’s campaign against that Kushite king.',
      what: 'Assyrian troops sacked Thebes. The sack narrative says the city fell to the Neo-Assyrian Empire under Ashurbanipal in 663. The royal life says the same intervention that took Memphis also sacked Thebes. A description of the site says its ruins lie within the modern Egyptian city of Luxor, and the other description says the modern city of Luxor occupies part of the ancient site. The spoil is itemised in only one telling, so the items are left out. The action both describe is the sack itself.',
      consequence: 'Thebes came out of 663 BCE plundered. The sack narrative sets the loss inside the war that pushed the Kushite king south. The royal life records the sack and then a later peace that let Assyria fight elsewhere, without claiming that Thebes returned to its old rank. Rebuilding by later governors is told in only one account. The result they share is that Ashurbanipal’s army sacked Thebes in 663 and the city was despoiled.',
    },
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

export const ashurbanipal: EraFigure = {
  id: 'ashurbanipal',
  name: 'Ashurbanipal',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'Both accounts name him as the Assyrian king whose forces sacked Thebes in 663 BCE. A reign of 668–627 BCE is printed in only one life, so it is not given here.',
  bio: {
    primary: 'Ashurbanipal was king of Assyria. In 663 BCE his army sacked Thebes, a royal city of Egypt, and plundered it.',
    secondary: 'Ashurbanipal ruled Assyria and sent the army that sacked Thebes in 663 BCE. One account sets the sack in his war with the Kushite king Tantamani. The other writes that opponent as Tanutamon and places the sack in an intervention of 664–663 that also took Memphis. The year both print is 663. The life they share is the king who sacked Thebes.',
    university: 'Ashurbanipal is the Assyrian king both accounts credit with the sack of Thebes in 663 BCE. A narrative of the sack says the Neo-Assyrian army under him took the city while Tantamani held the Kushite dynasty in Egypt. His own life says an intervention in 664–663 seized Memphis and sacked Thebes, naming the Kushite king Tanutamon, also Tandamane. The longer span is not substituted for 663, which both pages print for the sack. A reign from 668 to 627 appears in only one life, so it is omitted. The life recorded here is his kingship and the sack of Thebes in 663.',
  },
  sources: thebes663.sources,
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
  sources: thebes663.sources,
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
  note: 'Both accounts date the fall to 612 BCE. One says the Medes and the Babylonians besieged Nineveh and took it, and places the city in modern Mosul. A history of the city also calls Nineveh modern Mosul and says it was destroyed in 612 BCE by the Babylonians and the Medes. A life of Cyaxares says the Medes occupied and sacked Nineveh in 612. No shared length of the siege is printed, so none is given.',
  mapNote: 'Nineveh, Assyria’s capital, is the city a battle account places in modern Mosul. The Medes and Babylonians took it in 612 BCE.',
  levels: {
    primary: {
      cause: 'In 612 BCE the Median king Cyaxares brought his army to Nineveh, and the Babylonians joined him against that city.',
      what: 'The allies besieged Nineveh, broke through the defences, and burned the Assyrian capital to the ground.',
      consequence: 'Nineveh fell in 612 BCE. Assyria lost the city that had been the seat of its kings.',
    },
    secondary: {
      cause: 'Assyria’s capital was Nineveh, and in 612 BCE enemies arrived together. One account says the Babylonians joined Median king Cyaxares and camped against the city. The other, a life of Cyaxares, says he renewed the war and that in 612 the Medes occupied Nineveh. A city history adds that Babylonians and Medes destroyed it in that year. The cause they share is the joint attack of 612.',
      what: 'Nineveh was besieged and taken. One account says the allies broke in, plundered, and burned the city. The life of Cyaxares says the Medes occupied and sacked it. The city history says the coalition destroyed Nineveh. No length of the siege is stated. The shared course is the capture and the burning.',
      consequence: 'Nineveh ceased to be the seat of Assyrian power. One account says the fall began the end of Assyria as the leading state of the Near East. The others record the sack and the ruin of the city. The result they share is the loss of the capital in 612 BCE.',
    },
    university: {
      cause: 'The war that finished Nineveh joined Media and Babylonia against Assyria. A battle narrative says that in 612 BC the Babylonians mustered again and camped against the city with Median king Cyaxares. A life of Cyaxares says he had already taken Ashur in 614 and that in 612 the Medes occupied and sacked Nineveh. A history of the city says a coalition led by the Babylonians and the Medes destroyed it in 612 BCE. The earlier Median success at Ashur is not in every account, so it is not required. The cause they share is the allied assault of 612.',
      what: 'The capital was taken by siege and then destroyed. The battle narrative says the allies broke through, plundered, and burned Nineveh, and it places the city in modern-day Mosul. The royal life says the Medes occupied and sacked it. The city history says Nineveh, modern Mosul, was completely destroyed. No count of months is copied from these accounts. The action common to them is the fall and the sack of the Assyrian capital.',
      consequence: 'With Nineveh gone, Assyria no longer held its great capital. The battle narrative treats the loss as the climax of the conquest and the start of Assyria’s collapse as the dominant power. The life of Cyaxares goes on to the division of Assyrian land and to later wars, without restoring the city. The city history stops at the destruction of 612. No single successor capital is named by all three, so none is added. The result they share is the sack of Nineveh in 612 BCE.',
    },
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

export const cyaxares: EraFigure = {
  id: 'cyaxares',
  name: 'Cyaxares',
  role: 'King of the Medes',
  country: 'Media',
  allegiance: 'Media',
  note: 'Both accounts name him king of the Medes and place his army at the sack of Nineveh in 612 BCE. Reign years are not printed by both, so none is given.',
  bio: {
    primary: 'Cyaxares was king of the Medes. In 612 BCE his army joined the Babylonians and took Nineveh, the capital of Assyria.',
    secondary: 'Cyaxares ruled the Medes and led them against Nineveh in 612 BCE. One account says the Babylonians camped with him and that the city was then stormed and burned. His life says that in 612 the Medes occupied and sacked Nineveh. A history of the city names the Medes among those who destroyed it. The life they share is the Median king at that sack.',
    university: 'Cyaxares is the Median king both a battle narrative and his own life place at Nineveh in 612 BCE. The narrative says the Babylonians joined him, encamped against the city, broke in, and burned it. The life says he renewed the Assyrian war, that the Medes took Ashur in 614, and that in 612 they occupied and sacked Nineveh. The Ashur campaign is not required for the later sack, and it is not copied as part of every account. A city history adds the Medes to the coalition that destroyed Nineveh in 612, without a separate biography. No birth and no death are dated alike, so neither is stated. The life is his kingship of the Medes and the sack of Nineveh in 612.',
  },
  sources: nineveh612.sources,
};

export const nabopolassar: EraFigure = {
  id: 'nabopolassar',
  name: 'Nabopolassar',
  role: 'King of Babylon',
  country: 'Babylonia',
  allegiance: 'Babylonia',
  note: 'One account lists him among the commanders at Nineveh in 612 BCE. Another writes Nabopolasser and says the Medes and Babylonians stormed Nineveh in 612. The spelling without the final a is kept only as a variant.',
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
  note: 'Both accounts date the battle to 605 BCE. One writes Nebuchadnezzar II and says the armies met at or near Carchemish. The other writes Nebuchadrezzar, calls him the crown prince, and calls Carchemish a Syrian city on the Euphrates. One account also says the city is in what is now southern Turkey, near the border with Syria, and names the modern town of Jarābulus. The other places the crossing in modern Syria and prints the site’s coordinates. The two pages put the ruins on opposite sides of the modern border, so the map shows the printed crossing point and the name both agree on, Carchemish on the Euphrates near Jarābulus.',
  mapNote: 'Carchemish was the Euphrates city where Nebuchadnezzar defeated Necho II of Egypt in 605 BCE.',
  levels: {
    primary: {
      cause: 'In 605 BCE Egypt, with what remained of Assyria, stood at Carchemish, and Babylon sent an army to that city.',
      what: 'Nebuchadnezzar met Necho II at Carchemish. The Babylonian army defeated the Egyptian force and won the field.',
      consequence: 'Egypt’s army was beaten and drew back. Babylon left Carchemish in 605 BCE as the side that had won.',
    },
    secondary: {
      cause: 'Egypt had come north to the Euphrates, and Babylon marched to stop it. One account says Necho II and Nebuchadnezzar II met at or near Carchemish in 605 BCE, with Egypt allied to what remained of Assyria. The other calls the place a Syrian city on the middle Euphrates and says the battle was fought in 605. The cause they share is that meeting of the two armies.',
      what: 'The Babylonian army won. One account says the Egyptian and Assyrian forces were defeated and that Babylon took the field. The other says the crown prince, written Nebuchadrezzar, soundly defeated Necho’s troops and forced them to withdraw from Syria and Palestine. The spelling of the victor differs. The shared course is his defeat of Necho at Carchemish.',
      consequence: 'Egypt lost the fight and pulled back from those lands. One account says Egyptian influence in the Levant ended. The other says the troops withdrew from Syria and Palestine, while Egypt itself was threatened only later. The result they share is a Babylonian victory at Carchemish in 605 BCE.',
    },
    university: {
      cause: 'Carchemish, on the Euphrates, was the place where Egypt and Babylon fought for the lands between them. A battle narrative says that in 605 BCE Necho II, king of Egypt, and Nebuchadnezzar II met at or near the city, Egypt being allied with the remnant of Assyria, while Nabopolassar was still king in Babylon. A life of Necho says that in 605 the Neo-Babylonian crown prince defeated him at Carchemish, a Syrian city on the middle Euphrates. One page also calls the ancient city a site in southern Turkey. The other places the battle in modern Syria. That disagreement is not settled here. The cause both allow is the battle at Carchemish in 605.',
      what: 'Nebuchadnezzar defeated Necho. The battle narrative says the Egyptian and Assyrian force was beaten and that Babylon won. The life of Necho writes the victor as Nebuchadrezzar, calls him crown prince rather than king, and says he soundly defeated Necho’s troops. No strength and no count of the dead are printed by both, so none is given. The action they describe is the Babylonian victory on that field in 605 BCE.',
      consequence: 'The Egyptian army withdrew. The battle narrative says the defeat ended Egyptian influence in the Levant and let Babylon expand toward Egypt. The life of Necho says the troops were forced out of Syria and Palestine, and that Egypt itself held off a threat in 601. That later year is not part of the battle. A place article puts the ruins in southern Turkey, beside Syria. The battle narrative puts the crossing in modern Syria. That disagreement is left unresolved. The result they share is Babylon’s victory over Necho at Carchemish in 605 BCE.',
    },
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

export const nebuchadnezzarIi: EraFigure = {
  id: 'nebuchadnezzar_ii',
  name: 'Nebuchadnezzar II',
  role: 'King of Babylon',
  country: 'Babylonia',
  allegiance: 'Babylonia',
  note: 'One account writes Nebuchadnezzar II. Another writes Nebuchadrezzar and calls him crown prince at Carchemish. Both date his defeat of the Egyptian army there to 605 BCE, and both date his accession to 605 BCE, after his father died. The day of that death is printed in only one account.',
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
  bio: {
    primary: 'Necho II was king of Egypt. At Carchemish in 605 BCE his army was defeated by the Babylonians under Nebuchadnezzar.',
    secondary: 'Necho II ruled Egypt and led the army that lost at Carchemish in 605 BCE. One account says he met Nebuchadnezzar II there and was defeated, with the remnant of Assyria beside him. The other says the crown prince Nebuchadrezzar defeated Necho’s troops and forced a withdrawal from Syria and Palestine. The life they share is the Egyptian king beaten at Carchemish.',
    university: 'Necho II is the Egyptian king both accounts place at Carchemish in 605 BCE, on the losing side. A battle narrative says he led the Egyptian and Assyrian forces, met Nebuchadnezzar II at or near the city, and was defeated, ending Egyptian influence in the Levant. His own life says that at the battle in 605 the Babylonian crown prince soundly defeated his troops and drove them from Syria and Palestine. One account has him become king around 610 or 609. The other dates the reign from 610. Those openings do not match exactly, so no accession year is stated. The life they share is his kingship in Egypt and the defeat at Carchemish in 605.',
  },
  sources: carchemish605.sources,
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
  note: 'One account dates the fall to the summer of 587 BCE and also discusses 586 BCE. The other prints 587/586 for the capture. That rival year stays here. Zedekiah’s capture and punishment are told at length in only one account, so they are not stated as common fact.',
  mapNote: 'Jerusalem was Judah’s capital when Nebuchadnezzar took and destroyed it in 587 BCE.',
  levels: {
    primary: {
      cause: 'Zedekiah, king of Judah, rebelled against Babylon, and Nebuchadnezzar marched to punish that rising.',
      what: 'In 587 BCE Nebuchadnezzar besieged Jerusalem. The city was taken and its temple was destroyed.',
      consequence: 'Judah’s capital fell and many of its people were carried away to Babylon.',
    },
    secondary: {
      cause: 'After an earlier siege in 597 BCE, Nebuchadnezzar had put Zedekiah on the throne in Jerusalem as a vassal king. One account says Zedekiah then stopped paying tribute and allied with Egypt. The other says the siege of Jerusalem ended in its capture in 587/586. The cause they share is rebellion and a return of the Babylonian army.',
      what: 'Jerusalem was besieged and captured. One account says the city fell in the summer of 587 BCE and that the Babylonians destroyed Jerusalem and razed Solomon’s Temple. The other says Nebuchadnezzar destroyed the Temple of Jerusalem and began the Babylonian captivity. The year is also written 586 in some reckonings, so that rival year stays in the note only.',
      consequence: 'Judah lost its capital. One account says the kingdom was dissolved and prominent citizens were deported. The other links the capture to the captivity of the Jewish population. What they share is Babylonian rule from that fall and the ruin of the temple.',
    },
    university: {
      cause: 'The second war for Jerusalem followed Zedekiah’s kingship after the deportation of 597 BCE. A siege narrative names Zedekiah among the commanders, says he revolted by ceasing tribute, and dates Nebuchadnezzar’s return to Judah. A royal life says the siege of Jerusalem ended in its capture in 587/586. Egypt’s part in encouraging the revolt is fuller in the siege narrative than in the life, and is not required here. The cause both describe is Nebuchadnezzar’s assault on the capital once Judah had broken away.',
      what: 'The city was invested and taken. The siege narrative places the fall in the summer of 587 BCE and records the systematic destruction of Jerusalem and Solomon’s Temple. The life of Nebuchadnezzar says he destroyed the Temple of Jerusalem and initiated the Babylonian captivity. Scholars still dispute 586 against 587 for the final month; that debate is left in the note. No single exile total is printed alike, so none is copied. The action common to both is capture, ruin of the temple, and deportation.',
      consequence: 'Judah ceased to stand as an independent kingdom at its old capital. The siege narrative says the state was dissolved and exiles were sent to Babylonia. The royal life treats the captivity as the long result of the same capture. Zedekiah’s fate is told at length in only one account, so it is not repeated as shared fact. The political result they allow is Babylonian control of Jerusalem after 587 BCE and the start of the exile.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(587_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261005134210/https://www.britannica.com/biography/Nebuchadnezzar-II',
      publisher: 'Britannica',
    },
  ],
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
  note: 'Both accounts date the siege to 701 BCE. One writes 701 BC. The other writes 701 BCE. Both place Sennacherib at the siege. One says Jerusalem was not captured in that same year.',
  mapNote: 'Lachish was a Judahite town besieged and taken by Sennacherib’s Assyrians in 701 BCE.',
  levels: {
    primary: {
      cause: 'In 701 BCE Judah and Philistine towns rebelled, and Sennacherib of Assyria marched west to crush them.',
      what: 'Assyrian troops besieged and took the town of Lachish in Judah that year.',
      consequence: 'Lachish fell to Assyria. Sennacherib went on to besiege Jerusalem without capturing it.',
    },
    secondary: {
      cause: 'A rising in Judah drew Assyria back into the Levant. One account says the Neo-Assyrian Empire besieged and conquered the town of Lachish in 701 BC during Sennacherib’s campaign. The other says that in 701 BCE Sennacherib marched into the region after Ekron and Lachish in Canaan revolted. The cause they share is the revolt and the Assyrian march of 701.',
      what: 'Lachish was taken by siege. One account calls it the empire’s siege and conquest of the town. The other says Sennacherib concentrated on reducing Lachish by siege, then took the city and slaughtered part of the population while deporting others. The shared course is the Assyrian capture of Lachish in 701 BCE.',
      consequence: 'Judah lost a fortified town. One account says Sennacherib then sent envoys to Jerusalem while the siege at Lachish was still in hand. The other says he failed to take the capital Jerusalem in the same year. What they share is Assyrian success at Lachish and no capture of Jerusalem in 701.',
    },
    university: {
      cause: 'The 701 BCE campaign belonged to Sennacherib’s answer to western revolts. A siege narrative dates the Neo-Assyrian siege and conquest of Lachish to 701 BC and ties it to his campaign in the Levant. A life of the king says Philistine Ekron and Lachish rebelled, that he marched in 701 BCE, and that he later sent envoys to Jerusalem while busy with the siege of Lachish. The order of towns is not identical in both, so no march is drawn. The cause they share is rebellion and Sennacherib’s return to Judah in 701.',
      what: 'Assyrian forces stormed Lachish. The siege narrative states plainly that the empire besieged and conquered the town in 701 BC. The royal life says Lachish was taken, that the population was slaughtered or deported, and that reliefs record the siege. It also notes that Jerusalem does not appear among those reliefs as a captured city. Casualty totals are not printed alike, so none is given. The action both describe is the fall of Lachish in 701 BCE.',
      consequence: 'With Lachish gone, Judah faced Assyria from a weaker frontier. The siege narrative places the event inside the wider Levant campaign of 701. The royal life pairs the sack with the later aborted siege of Jerusalem in the same year. No treaty terms for Lachish are shared, so none is added. The result they allow is Assyrian possession of Lachish in 701 and Jerusalem still uncaptured.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Lachish', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261011013348/https://www.worldhistory.org/sennacherib/',
      publisher: 'World History Encyclopedia',
    },
  ],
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
  note: 'Both accounts date the sack to 614 BCE. One writes Ashur. The other writes Assur. Both make the Medes the force that took the city.',
  mapNote: 'Ashur, equated with Qal’at Sherqat on the Tigris, was sacked by the Medes in 614 BCE.',
  levels: {
    primary: {
      cause: 'In 614 BCE the Medes and Babylonians were at war with Assyria, and their armies moved against the old Assyrian heartland.',
      what: 'Median forces took the city of Ashur in 614 BCE. The religious centre of Assyria was sacked.',
      consequence: 'Ashur fell before Nineveh. Assyria lost a sacred capital city in that year.',
    },
    secondary: {
      cause: 'The coalition against Assyria was pressing deeper into its homeland. One life of the Median king says that in 614 the Medes took Ashur. Another account of the Babylonian rise says that in 614 BC the Medes brutally sacked the city of Assur, the religious and ceremonial heart of Assyria. The spelling Ashur and Assur differs. The cause they share is the Median attack of 614.',
      what: 'Ashur was captured and plundered. One account says the Medes took the city. The other says the Medes sacked Assur before the assault on Nineveh in 612 BC. No length of the fighting is printed by both, so none is given. The shared course is the Median sack of Ashur in 614.',
      consequence: 'Assyria’s old capital on the Tigris was lost. One account goes on to the sack of Nineveh in 612. The other places the fall of Assur inside Nabopolassar’s war against Assyria. What they share is that Ashur was taken in 614 BCE, two years before Nineveh.',
    },
    university: {
      cause: 'The Medo-Babylonian war had already reached Assyrian territory when the attack on Ashur came. A life of Cyaxares says he renewed the war with Assyria and that in 614 the Medes took Ashur. A life of Nabopolassar says that in 614 BC the Medes brutally sacked Assur, the religious and ceremonial heart of Assyria. The Babylonian army’s part at Ashur in that year is fuller in some narratives than in these two pages, and is not required. The cause both name is the Median sack of Assur in 614.',
      what: 'The city on the Tigris was taken by the Medes. Cyaxares’s life records the capture in 614. Nabopolassar’s life calls the event a brutal sack of Assur before the 612 assault on Nineveh. A place article equates Assur with Qal’at Sherqat in modern Iraq, and a survey of Mesopotamian cities gives the same modern name; those lines support the map point only. No booty list is shared, so none is copied. The action both describe is the Median taking of Assur in 614 BCE.',
      consequence: 'Ashur no longer stood as Assyria’s ceremonial centre once the Medes had sacked it. The Median life links that success to later operations, including the occupation of Nineveh in 612 BCE. The Babylonian life treats the sack of Assur as an early stage in the same war that ended with Nineveh’s fall. Neither page restores Assur as a living capital afterward. The political result they share is that Assur passed to the Medes in 614 BCE, two years before Nineveh was lost in 612.',
    },
  },
  sources: [
    {
      url: 'https://web.archive.org/web/20261028183030/https://www.britannica.com/biography/Cyaxares',
      publisher: 'Britannica',
    },
    { url: 'https://en.wikipedia.org/wiki/Nabopolassar', publisher: 'Wikipedia' },
  ],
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
  note: 'The year, the town, and the fleeing king stand in both accounts with no disagreement to note. The first, failed attempt of 673 BC is printed on both sides as the prelude; Taharqa’s return and the later sack of Thebes belong to the years after this stroke.',
  mapNote: 'Memphis, the Egyptian capital, seized and plundered by the Assyrian army in 671 BC after two battles won on the march.',
  levels: {
    primary: {
      cause: 'Taharqa of Egypt had beaten back a first attempt by Esarhaddon, but the Assyrian king came again.',
      what: 'In 671 BC Esarhaddon won two battles, seized and plundered Memphis, the Egyptian capital, and drove Taharqa south out of the country.',
      consequence: 'For the first time a ruler from Mesopotamia wrote king of Egypt among his titles.',
    },
    secondary: {
      cause: 'The two kings had met before: Taharqa of Egypt defeated Esarhaddon’s planned invasion in 673 BC, and the road into Egypt had cost the Assyrians dear. Two years later Esarhaddon tried the march again, this time with better fortune. Both accounts begin at that failed first attempt, which makes the success of 671 the second stroke, not the first.',
      what: 'Esarhaddon is most famous for his conquest of Egypt in 671 BC. The army defeated the Egyptians in two additional battles and successfully seized and plundered the Egyptian capital of Memphis, while the parallel telling says he had little success until 671, when he seized Memphis and defeated the Egyptian king Taharqa, who fled south, leaving the entire country to him. The year, the town, and the fleeing king stand in both tellings, with no disagreement to note.',
      consequence: 'The flight left all Egypt open. For the first time a Mesopotamian ruler included “king of Egypt” among his royal titles, a claim carved into inscriptions as well as printed in modern accounts. Taharqa’s successors and the Assyrian garrisons that later fell out with them belong to the years after this stroke.',
    },
    university: {
      cause: 'Esarhaddon’s first descent on Egypt, planned for 673 BC, ended in rebuff at Taharqa’s hands, an opening both accounts allow. The second attempt, in 671 BC, rested on a changed march and field results: two pitched battles won on the way, and the delta road forced. The essays frame the motive differently, one as fame earned by conquest, the other as a stubborn second effort after little success, yet the train of events is common to both.',
      what: 'Shared action: the fall of Memphis. One account states plainly the capture and plunder of the Egyptian capital by an Assyrian army that had earlier beaten the Egyptians twice in battle; the other narrates the year as the turn from little success to the seizure of Memphis and the defeat of Taharqa, whose southward flight surrendered the whole land. The regnal year and the town match exactly between the two, with no variant chronology attached to either sentence in their texts.',
      consequence: 'The title was the novel part: for the first time a Mesopotamian ruler included “king of Egypt” among his royal titles, binding the Nile valley to the crown of Assur on stone for a generation. The next age reversed the picture, with Taharqa’s line returning and Assyria answering again, and the sack of Thebes in 663 BC belongs to that later reckoning, not to this year.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Esarhaddon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Esarhaddon', publisher: 'Encyclopaedia Britannica' },
  ],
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
  sources: jerusalem701.sources,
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
  sources: samaria720.sources,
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
  sources: thebes663.sources,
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
  sources: nineveh612.sources,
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

const jerusalem587Place: EraLine = {
  id: 'jerusalem_587_place',
  name: 'Jerusalem',
  from: '-587',
  to: '-587',
  domain: 'land',
  mover: 'Babylonia',
  summary: 'In 587 BCE Nebuchadnezzar took Jerusalem and destroyed its temple.',
  waypoints: [{ name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 }],
  sources: jerusalem587.sources,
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
  sources: lachish701.sources,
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
  sources: lachish701.sources,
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
  sources: ashur614.sources,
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
  sources: memphis671.sources,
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
  note: 'The eclipse date is the longer account’s own reasoning, and it prints the day as 28 May 585 BC; the shorter account gives only the year, which is also the death year of the Median king. The length of the war is stated differently: the longer account has the battle in the sixth year after five years of fighting, the shorter prints five years, 590 to 585 BC. Thales, the marriage, the named bride and groom, and the later retellings are all one-sided. No place is printed by either account for the battle itself, so nothing is pinned.',
  mapNote: 'Neither account gives a place for this fight: the longer one prints the historian declining to name the battlefield, and the identifications offered elsewhere are not in either text used here. The Halys is a boundary, not a site, so no point is pinned and no line is drawn.',
  levels: {
    primary: {
      cause: 'Media under its king Cyaxares and Lydia under Alyattes had been fighting in Anatolia for years with no advantage to either side, and a battle in the sixth year of the war was still undecided.',
      what: 'As that battle grew warm, daylight suddenly changed into night and both armies stopped fighting at once. The longer account identifies the darkness with the total solar eclipse of 28 May 585 BC, and says each side then wanted peace.',
      consequence: 'Peace was sealed by a marriage, Alyattes’ daughter given to Cyaxares’ son, and the Halys River was declared the boundary of the two kingdoms. The Median king died in the same year the war ended.',
    },
    secondary: {
      cause: 'Herodotus’ story is preserved at length on one side. Alyattes refused to hand over suppliants, war broke out, and five years passed with victories for both peoples, including a night engagement. In the sixth year another battle was fought, and this is where the daylight failed. The shorter account gives the same war a span of five years, 590 to 585 BC, ending when both countries accepted the Halys as their boundary.',
      what: 'The darkness was taken as an omen, and the longer account reports that the loss of daylight had been foretold by Thales of Miletus, who fixed the very year in which it happened; if that is right, it is the earliest eclipse recorded as known in advance. The same account then argues the identification is the total solar eclipse of 28 May 585 BC, the only one matching the place, era and conditions of visibility needed to explain the event, while noting that scholars doubt the prediction and some prefer other dates.',
      consequence: 'The peace was arranged by marriage and by a frontier: Alyattes’ daughter Aryenis was given to Cyaxares’ son Astyages, and the Halys, the present-day Kızılırmak, became the boundary of the two kingdoms. The shorter account prints the same boundary and the same closing year, since its Median king died in 585 BC. The longer account adds that Cicero and Pliny later repeated the prediction, so the fight survived in writing as a story about an eclipse rather than about territory.',
    },
    university: {
      cause: 'The evidential base of this episode is unusual, because the date rests on an astronomical argument rather than on a document. Herodotus names no place for the battle and, as the longer account notes, no exact date or season either, only the year, and the year he gives is attached to a prediction attributed to Thales that modern scholars doubt. The identification of 28 May 585 BC is reached by asking which total eclipse fits the presumed place, era and visibility; the result is therefore a calculation constrained by an assumption, and a reader should notice that the year both accounts print depends in part on the assumption holding.',
      what: 'Two asymmetries should be visible. First, the battle is a siteless event: the longer account prints Herodotus declining to name the place, and the alternative identifications that circulate in the literature belong to other traditions, not to either account used here, so the map carries nothing for it. Second, the shorter account is a political biography of the Median king, built on Median expansion, army reform, the fall of Ashur in 614 and of Nineveh in 612, and the settlement of Assyria after 609, and it compresses the Anatolian war into one sentence about the Halys. The eclipse, the prediction and the marriage therefore appear on only one side, and the agreement between the two is narrow and exact.',
      consequence: 'This episode is used in two literatures for different reasons. Historians of Greek science use it to test whether a sixth-century Ionian could have predicted an eclipse, a claim carried by authors writing centuries later, and the debate over dates and interpretation continues. Historians of Anatolia and the Median kingdom use it as frontier evidence: the Halys boundary and the dynastic marriage explain how the two kingdoms faced each other down to the generation that met Cyrus. Because the eclipse supplies a fixed point in a chronology otherwise built from king lists and eponyms, a battle whose place is unknown still earns a place in the sequence.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Halys', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Cyaxares',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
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
  mapNote: 'The raid fell on the cities of the Babylonian plain, Babylon, Sippar and Eshnunna, carried out from the Elamite highland capital at Susa, whose later burning by Assyria is shown on this map.',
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
    { url: 'https://en.wikipedia.org/wiki/Shutruk-Nahhunte', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Shutruk-Nahhunte', publisher: 'Encyclopaedia Britannica' },
  ],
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
  note: 'Wikipedia’s own article on the site says Cyrus conquered Sardis around 547 BC, while the same encyclopaedia ends the reign of Croesus in 546 and the other account prints 546 twice, once in the sentence that describes the assault; the year is kept as 546 and the wobble recorded rather than harmonized. Both accounts name an earlier action at Pteria before the fall of the capital, but neither fixes where it was fought, so nothing is drawn upstream of the city.',
  mapNote: 'Sardis, ruined Lydian capital about fifty miles east of modern İzmir, stormed by Cyrus after a short siege; the acropolis spur above the Hermus plain is the ground both accounts describe, and the earlier action at Pteria is not fixed.',
  levels: {
    primary: {
      cause: 'Croesus of Lydia feared the growing power of Persia and attacked a town that owed Persia its allegiance, starting a war.',
      what: 'In 546 BC the Persian king Cyrus marched on Sardis, the Lydian capital, and took the city by storm after a short siege.',
      consequence: 'The kingdom of Lydia came to an end, and Sardis became a Persian seat; its ruins lie beside the modern village of Sart.',
    },
    secondary: {
      cause: 'Croesus had built a rich kingdom in western Anatolia and was related by marriage to the Median court that Persia overthrew in 550 BC. Alarmed by Cyrus, he struck first at Pteria, a Phrygian town held for Persia. The battle that followed was, in one account’s judgement, inconclusive, and Croesus rode home to Sardis to muster his allies, a decision that handed his enemy the opening.',
      what: 'Cyrus followed faster than anyone expected. He fell on Sardis by surprise and stormed it after a short siege; another account tells how the Persians pursued the broken Lydian army back to the capital and sacked it after a brief investment, leaving clear traces in the excavated soil. One account dates that end to 547 BC, but the year printed twice, once beside the assault itself, is 546.',
      consequence: 'Lydia ceased to be an independent kingdom and became a Persian province governed from Sardis, later the western end of the royal road. What became of Croesus was argued over in antiquity, burnt, spared, or given a governorship far away, and the disagreement has never been settled. The city changed hands many times afterwards, and its ruins near Sart are protected today.',
    },
    university: {
      cause: 'The chronology of the Lydian war is bound up with the fall of Media, which both accounts fix at 550 BC and treat as the shock that dissolved the system of alliances Croesus had built. A life of the king stresses his conquest of mainland Ionia and his preference for alliance over conquest in the islands, and then his need to face a Persia that had inherited Median vassals; an article on the city frames the same crisis as a succession of defeats inflicted in open country. Neither narrative depends on the other, and each supplies its motive from a different archive.',
      what: 'Both accounts agree on the sequence and on the act: an inconclusive action at Pteria, a withdrawal to the capital, a rapid pursuit, and the storming of Sardis after a short siege, followed by a sack. Dating is where they wobble. One publisher prints 546 BC twice, including in the sentence that describes the assault, while the Wikipedia article on the site states that Cyrus conquered the city around 547 BC, even though the same encyclopaedia ends the reign of Croesus in 546. The year kept here is 546, and the discrepancy is recorded rather than smoothed away.',
      consequence: 'The capture handed the gold-working tradition, the mint and the diplomatic reach of the Lydian court to the Achaemenid chancellery, and made Sardis the anchor of Persian power in western Anatolia, later the western terminus of the royal road. Ancient writers diverge irreconcilably on the fate of Croesus: Bacchylides has him nearly burnt on a pyre, Herodotus has him spared by Apollo, and Ctesias gives him a governorship in Media. The destruction layer excavated at the site is the least contested part of the whole story.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Croesus', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Sardis', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Croesus', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Sardis', publisher: 'Encyclopaedia Britannica' },
  ],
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
  sources: sardis546.sources,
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
  note: 'The year is shared, the month is not. Wikipedia dates the fight to 609 BC and gives June or July in its infobox; the other family gives Josiah’s death in 609 without a year in the sentence about the fight, and dates the Egyptian march itself to a Syrian campaign of 608 BC, so the card keeps the bare year and drops the month. The longer account also records a doubt about whether a pitched battle happened at all, and its other place names, Magdolos and Cadytis, come from Herodotus and appear in only that family, so nothing else is attached to the map. Both families agree on the two things that matter here: the Egyptians met Josiah’s force at Megiddo, and the king of Judah was killed there.',
  mapNote: 'Megiddo, a town and small rise in the land of Judah, was the place where the Egyptian host of Necho II met the force of King Josiah in 609 BCE and the king was killed. No second town is named by both accounts as part of this fight.',
  levels: {
    primary: {
      cause: 'In 609 BCE the Egyptian army of Pharaoh Necho II marched north through the land of Judah to join its Assyrian allies.',
      what: 'King Josiah of Judah met that army at Megiddo. The Egyptians won the fight, and Josiah was killed there.',
      consequence: 'Judah lost its king. Egypt took control of the land and soon set a new king on its throne.',
    },
    secondary: {
      cause: 'The Assyrian empire was coming apart. Babylon had sacked Nineveh, and what was left of Assyria needed help. Necho II of Egypt meant to give it, and the road north ran across territory held by Judah. One telling says he led his army toward Carchemish to join his Assyrian allies against the rising Babylonian power. A second telling says he landed a force in the north to aid the hard-pressed Assyrian armies. Josiah, king of Judah, would not let that host pass.',
      what: 'The two forces met at Megiddo. One telling says the Judahite troops battled the Egyptians there, that the king died, and that his kingdom then became a vassal state of Egypt. The other telling says Josiah challenged the pharaoh to battle and leans on the old report that Necho slew him at Megiddo when he saw him. One account prints the month as well as the year for the fight, the other prints only the year for the death. No strength figure and no count of the fallen appear in both, so neither is given here.',
      consequence: 'Judah lost its king and its freedom to act on its own. One telling says the land fell under the control and influence of the twenty-sixth dynasty, and that on his way home the pharaoh captured and deposed the man who had just succeeded Josiah. The other says Necho replaced the chosen successor with his own nominee and imposed a payment on Judah. Both make this defeat the end of independent judgment at Jerusalem for a generation.',
    },
    university: {
      cause: 'The clash belongs to the last years of Assyrian power in the Levant. A campaign narrative states that Necho II led his host to Carchemish in northern Syria in order to join the remnant of the Neo-Assyrian empire against the surging Neo-Babylonian one, that such a movement required passage through territory controlled by the Kingdom of Judah, and that the Judahite king refused that passage. A royal life frames the same advance more widely: after the death of Ashurbanipal Assyria fell into disorder, Egypt was weak as well, and Judah briefly enjoyed unusual independence. In that telling the pharaoh set out to keep Mesopotamia divided, landed a force on the territory of the northern kingdom of Israel, and found Josiah hoping to reunite Judah and Israel under Babylonian protection.',
      what: 'The fighting itself is thinly attested. The campaign narrative records a battle at Megiddo, the death of the Judahite king, and the descent of his kingdom into vassalage, and its reconstruction of the field speaks of Judahites on high ground with bows, Egyptian chariot charges, archers aiming at the royal standard, and a rout once that standard withdrew. The royal life is briefer, says the king offered battle, and quotes the scriptural report of the killing at Megiddo rather than describing tactics. One page dates the engagement to June or July of 609 BC and calls the outcome an Egyptian victory; the other dates only the royal death, to 609. Casualty figures are absent from both, so none is repeated.',
      consequence: 'The outcome reordered Judah. The campaign narrative says the land passed under the control and influence of Dynasty XXVI, and that returning from Syria and Mesopotamia the pharaoh captured and deposed Jehoahaz, the son who had just taken the throne, laid a heavy exaction in silver and gold on the population, and installed another son under a new name. The royal life records the same substitution of a nominee and the same tribute, then presses on: Assyria was soon eliminated, the Egyptians fell back, and that client ruler had to submit to Babylon. The length of Egyptian mastery is told differently, so it is not settled here. What stands in both is that Josiah’s reign ended at Megiddo and Judah passed into the Egyptian orbit.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Megiddo_(609_BC)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Josiah', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Necho-II', publisher: 'Encyclopaedia Britannica' },
  ],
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
  sources: megiddo609.sources,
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
  note: 'Both pages print 776 BCE and both name Coroebus of Elis as the first champion on the list. Wikipedia calls 776 the traditional date and prints the view that major games at the sanctuary arose around 700 BCE; Britannica calls any earlier start myth rather than evidence. The truce in both is the ekecheiria proclaimed from Elis, which granted safe passage rather than a general peace; the truce is carried here because the agreement proclaimed from Elis is the documented institution that made the meeting possible. Britannica alone calls Coroebus a cook. Wikipedia alone names the town of Pisa as a rival for the sanctuary and credits Pheidon of Argos with seizing the games in 668 BCE, so those details stay out of the reader text. The pin is the bare settlement node at Ancient Olympia, the town beside the sanctuary; the archaeological park polygon is not a settlement row and neither page prints coordinates. No lines are drawn: every account places the meeting at one fixed ground.',
  mapNote: 'Ancient Olympia in Elis, in the northwestern Peloponnese, is the town beside the sanctuary where the festival ran every four years. Elis sent its truce runners out from here toward the cities beyond. No army route belongs to a season of meetings: every account places the contest on this single ground.',
  levels: {
    primary:
    {
      cause: 'Greek city-states met at the sanctuary of Olympia in Elis to honour Zeus with contests, and the truce of the festival kept the roads open for travelers.',
      what: 'In 776 BCE the record names one victor: Coroebus of Elis, who won the stade, a short straight sprint run at Olympia. One race, one name, the first on the list.',
      consequence: 'Four years became a counting block. Greeks later dated treaties, wars, and histories by the Olympiad, so 776 BCE became the calendar anchor for Greek chronology.',
    },
    secondary:
    {
      cause: 'Olympia lay in the territory of Elis, in the northwestern Peloponnese, and the Eleans ran the sanctuary festival held for Zeus. Rival towns fought over that sanctuary, so control of the games carried prestige. Before each festival, runners went out from Elis to announce the truce, which let athletes and pilgrims cross hostile territory safely and without armed interference. That proclaimed truce bound the participating city-states around the meeting.',
      what: 'The recorded meeting of 776 BCE had a single contest: the stade, a straight sprint of about 192 meters along one length of the track. Coroebus of Elis, described by one source as a cook, is the first champion carried in the victor list. He is the earliest name there, the entry that opens the dating system. The truce closed the sacred ground to armies and suspended lawsuits and executions while the contests ran.',
      consequence: 'The four-year interval became the Olympiad, and historians measured Greek time by it, naming whole eras after the victor of each opening race. More contests joined later, the diaulos, the long-distance race, wrestling, and chariot events, but the count always ran back to 776 BCE. The festival and its truce kept the road open between fighting cities, a shared season inside a divided Greece.',
    },
    university:
    {
      cause: 'The festival at the sanctuary of Olympia stood in the territory of Elis, which kept administrative control of the site, and the Games formed part of a religious observance for Zeus. The truce tradition is documented as procedure: three spondophoroi carried the announcement of the ekecheiria from Elis to the participating cities, forbidding armies from entering the sanctuary and halting legal proceedings during the festival. This truce granted safe passage to competitors and pilgrims rather than a general peace; one account records that it did not halt every war. The chronographic tradition fixes the opening of the reliable victor record at 776 BCE.',
      what: 'The earliest entry in the victor list, on which Greek chronography depends, names Coroebus of Elis as winner of the stade at the first recorded Olympiad. The stade measured roughly 192 meters, a single length of the track, and it remained the only event listed for the first thirteen Olympiads. Later sources add that Elis and the neighbouring town of Pisa competed for control of the sanctuary, and that Pheidon of Argos briefly seized the games for Pisa in 668 BCE. The Games carried political weight throughout their history: city-states announced alliances at Olympia and treated the contests as standing argument between rivals.',
      consequence: 'Because the Olympiad cycle was anchored to the stadion victor of 776 BCE, that year became the fixed point of Greek historical reckoning, and later writers dated archives, treaties, and wars by numbered Olympiads. The sanctuary programme expanded steadily: the diaulos in 724, the dolichos and pentathlon soon after, boxing and chariot racing in the seventh century. The truce, narrowly enforced, protected travelers and the sacred ground but did not restrain armies in the field, a limit visible in the fines imposed for attacks during the truce season. The record itself begins only with 776; archaeology of the sanctuary points to large-scale competition developing later, around 700 BCE, so the date marks the surviving chronology rather than a certain foundation.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ancient_Olympic_Games', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/sports/ancient-Olympic-Games', publisher: 'Britannica' },
  ],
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
  sources: olympia776.sources,
};

export const ANTIQUITY_1200_600_EVENTS: EraEvent[] = [
  qarqar853,
  samaria720,
  jerusalem701,
  lachish701,
  memphis671,
  thebes663,
  susa647,
  halys585,
  olympia776,
  pheidonOlympia668,
  ashur614,
  nineveh612,
  carchemish605,
  jerusalem587,
  elamKassite1158,
  sardis546,
  ecbatana550,
  megiddo609,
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
  sources: qarqar853.sources,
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
  sources: carchemish605.sources,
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
  name: 'Babylon',
  from: '-1158',
  to: '-1158',
  domain: 'land',
  mover: 'Elam',
  summary: "The Elamite army under Shutruk-Nahhunte fell on the Babylonian plain and the Kassite line ended at Babylon, where he set his eldest son on the throne.",
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shutruk-Nahhunte', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2023/https://www.worldhistory.org/Elam/', publisher: 'World History Encyclopedia' },
  ],
};

export const ANTIQUITY_1200_600_LINES: EraLine[] = [
  olympia776Place,
  elamKassitePlace,
  megiddo609Place,
  carchemish605Place,
  qarqar853Place,
  jerusalem701Place,
  lachish701Place,
  lachishJerusalem701,
  memphis671Place,
  thebes663Place,
  susa647Place,
  ashur614Place,
  nineveh612Place,
  ashurNineveh612,
  jerusalem587Place,
  samaria720Place,
  sardis546Place,
  ecbatana550Place,
];

export const ANTIQUITY_1200_600_LINKS: EraLink[] = [
  { lineId: 'olympia_776_place', eventId: 'olympia_776', at: 0 },
  { lineId: 'olympia_776_place', eventId: 'pheidon_olympia_668', at: 0 },
  { lineId: 'elam_kassite_place', eventId: 'elam_kassite_1158', at: 0 },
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
  { lineId: 'memphis_671_place', eventId: 'memphis_671', at: 0 },
  { lineId: 'susa_647_place', eventId: 'susa_647', at: 0 },
  { lineId: 'qarqar_853_place', eventId: 'qarqar_853', at: 0 },
  { lineId: 'qarqar_853_place', eventId: 'qarqar_853', at: 1 },
  { lineId: 'qarqar_853_place', eventId: 'qarqar_853', at: 2 },
  { lineId: 'carchemish_605_place', eventId: 'carchemish_605', at: 0 },
  { lineId: 'samaria_720_place', eventId: 'samaria_720', at: 0 },
  { lineId: 'sardis_546_place', eventId: 'sardis_546', at: 0 },
  { lineId: 'ecbatana_550_place', eventId: 'ecbatana_550', at: 0 },
];
