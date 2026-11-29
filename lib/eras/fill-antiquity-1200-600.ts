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
  mapNote: 'Qarqar was a town on the Orontes plain, where Shalmaneser III met the western kings in 853 BCE.',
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
  mapNote: 'Samaria was the capital of the northern kingdom of Israel, taken by an Assyrian army in 720 BCE.',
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
  note: 'Both accounts date the battle to 605 BCE. One writes Nebuchadnezzar II and says the armies met at or near Carchemish. The other writes Nebuchadrezzar, calls him the crown prince, and calls Carchemish a Syrian city on the Euphrates. One account also says the city is in what is now southern Turkey, near the border with Syria. The other places the crossing in modern Syria. The country of the ruins is not agreed, so no modern town is chosen.',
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

const thebes663Place: EraLine = {
  id: 'thebes_663_place',
  name: 'Thebes',
  from: '-663',
  to: '-663',
  domain: 'land',
  mover: 'Assyria',
  summary: 'In 663 BCE Ashurbanipal’s Assyrians sacked Thebes, whose ruins lie in modern Luxor.',
  waypoints: [{ name: 'Thebes', lat: 25.702096, lng: 32.647186 }],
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

export const ANTIQUITY_1200_600_EVENTS: EraEvent[] = [
  qarqar853,
  samaria720,
  jerusalem701,
  thebes663,
  nineveh612,
  carchemish605,
];

export const ANTIQUITY_1200_600_FIGURES: EraFigure[] = [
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
];

export const ANTIQUITY_1200_600_LINES: EraLine[] = [jerusalem701Place, thebes663Place, nineveh612Place];

export const ANTIQUITY_1200_600_LINKS: EraLink[] = [
  { lineId: 'jerusalem_701_place', eventId: 'jerusalem_701', at: 0 },
  { lineId: 'thebes_663_place', eventId: 'thebes_663', at: 0 },
  { lineId: 'nineveh_612_place', eventId: 'nineveh_612', at: 0 },
];
