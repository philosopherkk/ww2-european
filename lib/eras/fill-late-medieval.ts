import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

const ankara1402: EraEvent = {
  id: 'ankara_1402',
  date: '1402-07',
  precision: 'month',
  title: 'Battle of Ankara',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Timurid Empire', 'Ottoman Empire'],
  figures: ['timur', 'bayezid_i'],
  note: "Some writers date the collision to 20 July 1402. The battle narrative also places it in mid-summer 1402, after Bayezid abandoned the blockade of Constantinople. The Columbia life of Beyazid gives the year 1402, records the rout and his death as Timur’s prisoner, and dates his life 1347–1403. His sons fought until 1413, when Muhammad I won. Spellings include Bayezid, Beyazid, and Bajazet.",
  levels: {
    primary: {
      cause: "Timur brought his conquering army against the Ottoman sultan Bayezid I, and the two powers met at Ankara.",
      what: "In the summer of 1402 Timur’s host routed the Ottoman force and captured the sultan.",
      consequence: "Bayezid died a prisoner. His sons then fought one another for the vacant throne.",
    },
    secondary: {
      cause: "Bayezid, sultan since 1389, had besieged Manuel II at Constantinople, beaten the Anatolian beys, and crushed Sigismund of Hungary at Nikopol. Ottoman growth then collided with Timur. In 1400–01 the conqueror took Sivas from the Ottomans and slices of Syria from the Mamluks, then pointed his columns into Anatolia. A demand for tribute from an emir loyal to Timur had already been taken as a personal insult.",
      what: "During 1402 the sultan was still campaigning in Europe. He lifted the blockade of Constantinople and marched to Ankara once Timur shifted southeast in the summer. On the field the Tatars and most Turkish vassals deserted. Serbs and Janissaries remained. Anatolian beyliks and the Black Tatars went over in the course of the fighting. The Ottoman line was routed.",
      consequence: "The captive sultan died in Timur’s hands. No earlier Ottoman ruler had been taken in person. His sons warred from 1402 until 1413, eleven years of civil strife, until Muhammad I emerged. A grandson and heir of Timur, Muhammad Sultan Mirza, died in March 1403 of wounds from the campaign.",
    },
    university: {
      cause: "Chronology is softer than the political fact. Mid-summer 1402 is the season the operational narrative prefers, and some writers pin the collision to 20 July. A life of the sultan is content with the year. The quarrel’s pretext, tribute demanded from a client emir, sits inside a larger collision of two expansionist monarchies, one fresh from Nikopol and a siege of the Byzantine capital, the other fresh from Sivas and Syria. Insult supplied the occasion. Geography supplied the inevitability.",
      what: "Loyalty, not manoeuvre diagrams, decides how the rout is explained. If vassal Turks and Tatars had already abandoned the sultan, the remaining core of Serbian allies and Janissary infantry was too narrow for the plain. If beyliks and Black Tatars changed side during the action, the collapse was sequential, a battle lost by defection under stress rather than by a desertion completed before the first arrow. Both readings agree that Bayezid did not fight with the coalition he had marched out believing he possessed.",
      consequence: "Interregnum followed capture. Princes of the house fought one another until 1413, and Muhammad I collected the realm that his father had overextended. The sultan’s own dates, 1347 to 1403, put his death in the victor’s custody rather than on the field itself. Ottoman historians remember Ankara as the unique day a reigning sultan was a prisoner of war. The Timurid victory was personal, spectacular, and, because the sons survived, not the end of the dynasty.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ankara",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/beyazid-i",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "A steppe conqueror marched to confront the eastern monarch.",
    what: "In midsummer his fighters smashed the other host and seized its ruler.",
    consequence: "The seized ruler perished while still a captive.",
  },
};

const grunwald1410: EraEvent = {
  id: 'grunwald_1410',
  date: '1410-07-15',
  precision: 'day',
  title: 'Battle of Grunwald',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Poland', 'Lithuania', 'Teutonic Order'],
  figures: ['wladyslaw_ii_jagiello', 'vytautas', 'ulrich_von_jungingen'],
  note: "Medievalists.net dates Queen Jadwiga’s marriage to Jagiello in 1386 and gives the German name Tannenberg and the Lithuanian name Zalgiris. The battle article uses Władysław II Jagiełło and Vytautas, places the field between Grünfelde and Ludwigsdorf, and prints strengths of 16,000–39,000 against 11,000–27,000. Sven Ekdahl is central to the dispute over a Lithuanian feigned retreat. Jan Długosz supplies the classic narrative. The Peace of Thorn followed in February 1411.",
  levels: {
    primary: {
      cause: "King Władysław II Jagiełło and Grand Duke Vytautas led Polish and Lithuanian armies against the Teutonic Order.",
      what: "On 15 July 1410 they defeated Grand Master Ulrich von Jungingen at Grunwald, and he was killed.",
      consequence: "The Polish-Lithuanian victory broke the Order’s field army and left its grand master dead on the ground.",
    },
    secondary: {
      cause: "The military order, German in composition and born in the Holy Land, had long since turned its crusading energy onto the Baltic, campaigning through the thirteenth century against pagan Lithuanians. Jadwiga’s marriage to Jagiello in 1386 created a Polish-Lithuanian union and brought those Lithuanians into Christian obedience, undercutting the Order’s old justification for permanent war.",
      what: "The armies met on 15 July between Grünfelde, that is Grunwald, and Ludwigsdorf, or Łodwigowo. Jagiełło held supreme command. Vytautas led the Lithuanian wing. Khan Jalal al-Din commanded Tatars. Opposite them Ulrich von Jungingen, the Grand Master, was killed, as were Marshal Friedrich von Wallenrode and Kuno von Lichtenstein. Allied contingents on the winning side included Masovians, Moldavians, and Smolensk men.",
      consequence: "Marienburg’s siege was lifted on 19 September. Garrisons were left in captured forts, yet the Order soon retook most castles. By late October only four border strongholds remained in Polish hands. A fresh host under the king won again at Koronowo on 10 October. Negotiations produced the Peace of Thorn in February 1411.",
    },
    university: {
      cause: "Eastern European memory gives this collision a mythical status in Poland, Lithuania, and Germany together, which is why three names survive: Grunwald, Tannenberg, and Žalgiris. Myth attaches because the battle seemed to puncture an order that had claimed religious superiority over neighbours it could no longer honestly call pagan. Conversion after the union of 1386 did not bring peace. It removed a pretext and left land, trade, and prestige to quarrel over. The Polish–Lithuanian–Teutonic War was the political harvest of that unfinished argument.",
      what: "The liveliest technical dispute is whether Vytautas’s Lithuanians executed a feigned retreat or simply broke and rallied. Sven Ekdahl’s scholarship, and a letter tradition discussed beside Jan Długosz’s classic narrative, keeps that question open. It changes any reconstruction of the Grand Master’s fatal charge. Paper strengths are equally elastic, sixteen to thirty-nine thousand on the allied side against eleven to twenty-seven thousand in the Order’s host. Brother-knights’ deaths, 203 to 211 out of about 270, are more precise than the totals and better express how leadership, not merely manpower, was gutted.",
      consequence: "Strategic disappointment followed tactical triumph. Failure to keep Marienburg, and the rapid loss of most seized castles, show that a dead grand master was not a conquered state. Thorn in 1411 stabilised a bruised order rather than erasing it. Koronowo proved the royal host could win twice in a season, yet the political map moved less than patriotic painting later implied. Grunwald became a symbol of the Polish–Lithuanian union long before it became a settled lesson in medieval logistics.",
    },
  },
  sources: [
    {
      url: "https://www.medievalists.net/2011/07/the-battle-of-grunwald/",
      publisher: "Medievalists.net",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Grunwald",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A crowned ally and a northern cousin brought their peoples. They faced warrior monks.",
    what: "On a midsummer day they crushed the chief of the monks.",
    consequence: "The allied peoples triumphed. The chief of the monks perished where he stood.",
  },
};

const granada1492: EraEvent = {
  id: 'granada_1492',
  date: '1492-01-02',
  precision: 'day',
  title: 'Surrender of Granada',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Spain', 'Granada'],
  figures: ['ferdinand', 'isabella_i', 'muhammad_xi'],
  note: 'One account calls him King Ferdinand V and Queen Isabella I, and names King Boabdil on 2 January 1492. Another calls him Ferdinand II of Aragon and Isabella I of Castile. A life of the sultan calls him Muhammad XI, also Boabdil, and prints January 1492 without the day. Forced conversion in 1502, and a flight to Morocco, are each in only one account.',
  levels: {
    primary: {
      cause: 'Granada was the last refuge of the Moors in Spain, and the forces of Ferdinand and Isabella stood against it.',
      what: 'On 2 January 1492 King Boabdil, also called Muhammad XI, surrendered Granada to Ferdinand and Isabella.',
      consequence: 'The surrender ended Moorish rule in Spain, and Ferdinand and Isabella held Granada.',
    },
    secondary: {
      cause: 'For generations Granada had been the last Moorish kingdom left in Spain, a refuge while Christian realms grew around it. By the late fifteenth century Ferdinand and Isabella were strong enough to press that kingdom to a finish. One account speaks of internal feuds inside Granada as well as of their stronger monarchy. Another speaks of a Castilian siege opened in 1491. Those particulars are not in every account. The shared cause is the assault on this last Moorish refuge by Ferdinand and Isabella.',
      what: 'On 2 January 1492 the city was handed over. One account says King Boabdil surrendered Granada to the Spanish forces on that day. Another says Granada surrendered to Ferdinand and Isabella on 2 January 1492, without printing the sultan’s popular name in that sentence. A third calls him Muhammad XI, also Boabdil, and places the surrender in January 1492. The day, the monarchs, and the sultan’s yielding of the city are the action the accounts support together.',
      consequence: 'Moorish rule in Spain ended with the surrender. One account calls the loss the Moors’ last foothold. Another calls Granada their last refuge during the reconquest, and says the sultan’s surrender marked the end of that rule. Later orders of conversion, and a flight to Morocco, are each told in a single account, so they are not the result given here. The result is the fall of Granada on 2 January 1492 into the hands of Ferdinand and Isabella.',
    },
    university: {
      cause: 'Granada’s position as the final Moorish state in Spain is the setting both the short history and the reference articles use. Ferdinand and Isabella are the monarchs named against it. One narrative calls him King Ferdinand V and her Queen Isabella I, and speaks of a strengthened Spanish monarchy after internal feuds. Another uses Ferdinand and Isabella without regnal numbers and sets the city in the reconquest. A third, of the war as a whole, calls them Isabella I of Castile and Ferdinand II of Aragon. The numbers and the realm-titles are not one wording, so the cause does not depend on a numeral. It depends on their joint pressure against the last Moorish refuge, which every one of these accounts places before the surrender.',
      what: 'The handover is dated 2 January 1492 where a day is printed, and January 1492 where a life of the sultan gives only the month. King Boabdil and Muhammad XI are the same man: one page uses the Spanish name on the day itself, another glosses Muhammad XI as Boabdil and says he surrendered in January, and the war narrative uses both names together. Ferdinand and Isabella are the recipients in the day-dated sentences. A siege begun in April 1491, and the Alhambra as the palace given up, are richer details from single narratives. The course stated here is his surrender of Granada to those monarchs in January 1492, on the second day where the day is given.',
      consequence: 'The political result is the end of Moorish rule in Spain. One narrative says the Moors lost their last foothold and that, years later, Muslims were ordered to convert. Another says the surrender marked the end of Moorish rule, and that the sultan fled to Morocco. The war narrative says the defeat of Granada ended the last remnant of Islamic rule on the Iberian peninsula and that the emirate was annexed. Conversion, exile, and the peninsula’s wider map are not repeated as the result, because they are not in every narrative. The result they share is that Granada passed to Ferdinand and Isabella on 2 January 1492 and that Moorish rule in Spain was over.',
    },
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/january-2/reconquest-of-spain', publisher: 'History.com' },
    { url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/granada-spain', publisher: 'Encyclopedia.com' },
    { url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/muhammad-xi-sultan-granada', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Granada_War', publisher: 'Wikipedia' },
  ],
};

const timur: EraFigure = {
  id: 'timur',
  name: 'Timur',
  role: 'ruler',
  country: 'Timurid Empire',
  allegiance: 'Timurid Empire',
  note: 'One account calls him Tamerlane. The day is printed as 28 July 1402 and as 20 July 1402. The month used here is July 1402.',
  bio: {
    primary: 'In July 1402 Timur defeated the Ottoman sultan Bayezid I at Ankara, and Bayezid died as his prisoner.',
    secondary: 'Timur, called Tamerlane in one account, defeated the Ottoman sultan Bayezid I at Ankara in July 1402. The sultan’s army was routed, and Bayezid died as Timur’s prisoner. One account dates the battle to 28 July and says the victory slowed the growth of Ottoman power. Another article dates the same battle to 20 July. The day is therefore not fixed in this life. The month, the place, the victory, and the sultan’s death in captivity are the points the accounts share.',
    university: 'Timur is the commander who broke Bayezid I at Ankara. One life of him, under the name Tamerlane, places that victory on 28 July 1402 and treats it as a check on the Ottoman empire. The battle narrative also prints 28 July, then notes that other writers prefer 20 July, and a separate article uses 20 July outright. Those days are recorded and not chosen between. July 1402 remains the agreed month. Both the battle narrative and the sultan’s life say Bayezid was defeated and died a prisoner. Desertions inside the Ottoman host are described, but not with the same list of troops, so they are not part of this life. Timur’s part is the victory at Ankara and the captivity in which the sultan died.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ankara', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/empires-timurid', publisher: 'Encyclopedia.com' },
    { url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/beyazid-i', publisher: 'Encyclopedia.com' },
  ],
};

const bayezidI: EraFigure = {
  id: 'bayezid_i',
  name: 'Bayezid I',
  role: 'ruler',
  country: 'Ottoman Empire',
  allegiance: 'Ottoman Empire',
  note: 'One account spells him Beyazid. One says he died about three months after the battle. Another says he died as Timur’s prisoner and that his sons then fought over the succession.',
  bio: {
    primary: 'In July 1402 the Ottoman sultan Bayezid I was defeated by Timur at Ankara and died as Timur’s prisoner.',
    secondary: 'Bayezid I, also spelled Beyazid, was the Ottoman sultan who fought Timur at Ankara in July 1402. His army was routed. He was captured and died as Timur’s prisoner. One account says Tatars and most of his Turkish vassals had deserted, and that his sons afterwards contended for the throne. Another describes the desertion in different words and dates a day the first account does not use. The life here keeps the defeat, the captivity, and the death, and leaves the troop list and the sons’ quarrel aside.',
    university: 'Bayezid I, spelled Beyazid in one account, was the Ottoman sultan who faced Timur at Ankara in July 1402. Timur is also called Tamerlane. The battle narrative and the sultan’s own life agree that his force was defeated and that he died in the victor’s hands. They do not agree on a single day inside July: 28 July and 20 July both appear in the pages read for this life. They also describe men leaving his army, but one places that loss before the battle and the other during it, and the kinds of soldiers named are not the same. Because those details differ, this life does not repeat a troop list or a calendar day. It keeps the sultan who met Timur at Ankara, lost, and died a prisoner.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ankara', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/beyazid-i', publisher: 'Encyclopedia.com' },
    { url: 'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/empires-timurid', publisher: 'Encyclopedia.com' },
  ],
};

const wladyslawIiJagiello: EraFigure = {
  id: 'wladyslaw_ii_jagiello',
  name: 'Władysław II Jagiełło',
  role: 'ruler',
  country: 'Poland',
  allegiance: 'Poland',
  note: 'One account spells him Jagiello. The other spells him Władysław II Jagiełło and records the Lithuanian name Jogaila. They do not agree the year of his marriage to Queen Jadwiga.',
  bio: {
    primary: 'On 15 July 1410 King Władysław II Jagiełło led the Polish army that defeated the Teutonic Order at Grunwald.',
    secondary: 'Władysław II Jagiełło, called Jagiello in one account and Jogaila in the other, was king in Poland and led its host at Grunwald. On 15 July 1410 he and Grand Duke Vytautas faced the Teutonic Order under Ulrich von Jungingen. The allied armies defeated the order. One account spells the duke Vytautus. His marriage to Queen Jadwiga is in both accounts, but they do not agree on the year, so the year is not part of this life.',
    university: 'The Polish king at Grunwald is the same man under more than one name. One account, which spells him Jagiello, says that by 1409 he and the Lithuanian grand duke opened a major campaign against the Teutonic Order, and that on 15 July 1410 their armies won. The other account spells him Władysław II Jagiełło, records the Lithuanian name Jogaila, and calls him king of Poland at the head of the allied host beside Grand Duke Vytautas. Both make him a commander of the victory, not a bystander, and both leave the grand master of the order dead. Years given for his wedding to Jadwiga differ, so the wedding year is not part of this life. What the life keeps is his command on 15 July 1410 and the defeat of the order.',
  },
  sources: [
    { url: 'https://www.medievalists.net/2011/07/the-battle-of-grunwald/', publisher: 'Medievalists.net' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Grunwald', publisher: 'Wikipedia' },
  ],
};

const vytautas: EraFigure = {
  id: 'vytautas',
  name: 'Vytautas',
  role: 'ruler',
  country: 'Lithuania',
  allegiance: 'Lithuania',
  note: 'One account spells him Vytautus and calls him the king’s cousin. The other spells him Vytautas and does not call him cousin.',
  bio: {
    primary: 'On 15 July 1410 Grand Duke Vytautas led the Lithuanian army beside the Polish king at Grunwald, and the Teutonic Order was defeated.',
    secondary: 'Vytautas was grand duke of Lithuania. One account spells him Vytautus and calls him cousin of the king. The other spells him Vytautas and does not call him cousin. On 15 July 1410 he led the Lithuanian part of the allied army at Grunwald beside the Polish king. Together they defeated the Teutonic Order commanded by Ulrich von Jungingen. The grand master was killed. The spelling of the duke’s name, and the cousinship, are the points on which the accounts differ.',
    university: 'The Lithuanian leader at Grunwald is Grand Duke Vytautas. A shorter account spells that name Vytautus, describes him as the king’s cousin, and says the Lithuanians were routed early and later came back. The longer account spells him Vytautas, places him in command of the Lithuanian host beside King Władysław II Jagiełło, and records the same allied victory on 15 July 1410. The early rout and the cousinship are not in both, so they are not the life stated here. Both accounts do place him with the king against Grand Master Ulrich von Jungingen, and both treat the day as a defeat of the Teutonic Order in which the Lithuanian troops returned to the fight. His part is that joint command and that victory.',
  },
  sources: [
    { url: 'https://www.medievalists.net/2011/07/the-battle-of-grunwald/', publisher: 'Medievalists.net' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Grunwald', publisher: 'Wikipedia' },
  ],
};

const ulrichVonJungingen: EraFigure = {
  id: 'ulrich_von_jungingen',
  name: 'Ulrich von Jungingen',
  role: 'commander',
  country: 'Teutonic Order',
  allegiance: 'Teutonic Order',
  note: 'One account says most of the order’s leaders were killed with him. The other says most of the leadership was killed or taken prisoner.',
  bio: {
    primary: 'On 15 July 1410 Grand Master Ulrich von Jungingen led the Teutonic army at Grunwald, was defeated, and was killed.',
    secondary: 'Ulrich von Jungingen was grand master of the Teutonic Order and commanded its army at Grunwald. On 15 July 1410 he met the Polish and Lithuanian hosts led by King Władysław II Jagiełło and Grand Duke Vytautas. The allies defeated him. He was killed in the battle, and most of the order’s leaders were killed or taken prisoner. One account spells the king Jagiello and the duke Vytautus. The outcome for the grand master does not depend on those spellings.',
    university: 'Grand Master Ulrich von Jungingen led the Teutonic Order at the battle fought on 15 July 1410. One account says the knights were trapped and that he and most of their leaders were killed, after an early success against the Lithuanians. The other account marks him as killed, says most of the leadership was killed or taken prisoner, and names the opposing commanders as King Władysław II Jagiełło and Grand Duke Vytautas. The early success against the Lithuanians is not repeated as a shared fact, so the life does not rest on it. What both state is his command of the order, his defeat by the allied armies, and his death on that day. The castle of Malbork was not taken afterwards, which belongs to the campaign rather than to the manner of his death.',
  },
  sources: [
    { url: 'https://www.medievalists.net/2011/07/the-battle-of-grunwald/', publisher: 'Medievalists.net' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Grunwald', publisher: 'Wikipedia' },
  ],
};

const ferdinand: EraFigure = {
  id: 'ferdinand',
  name: 'Ferdinand',
  role: 'ruler',
  country: 'Spain',
  allegiance: 'Spain',
  note: 'One account calls him King Ferdinand V. Another calls him Ferdinand II of Aragon. A third gives the name Ferdinand without a number.',
  bio: {
    primary: 'On 2 January 1492 Ferdinand received the surrender of Granada from Boabdil, with Isabella, and Moorish rule in Spain ended.',
    secondary: 'Ferdinand was the king to whom Granada was surrendered on 2 January 1492, together with Isabella. One account calls him King Ferdinand V. Another calls him Ferdinand II of Aragon. A third gives the name Ferdinand without a number. Boabdil, also called Muhammad XI, was the sultan who yielded the city. The surrender ended Moorish rule in Spain and closed the last refuge of the Moors there. The numeral after Ferdinand’s name is not the same in every account, so this life uses the name alone.',
    university: 'Ferdinand stands, with Isabella, as a Christian monarch who received Granada. On 2 January 1492 the city was surrendered to them. One account gives him the style King Ferdinand V and names King Boabdil as the man who handed the city over, adding that the Moors then lost their last foothold in Spain. Another speaks of Ferdinand and Isabella without a regnal number and calls Granada the last refuge of the Moors. A further account calls him Ferdinand II of Aragon and the sultan Muhammad XI. Those titles are printed, and they are not forced into one form. What the accounts share is his place, beside Isabella, at the surrender of 2 January 1492, and the end of Moorish rule in Spain.',
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/january-2/reconquest-of-spain', publisher: 'History.com' },
    { url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/granada-spain', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Granada_War', publisher: 'Wikipedia' },
  ],
};

const isabellaI: EraFigure = {
  id: 'isabella_i',
  name: 'Isabella I',
  role: 'ruler',
  country: 'Spain',
  allegiance: 'Spain',
  note: 'One account calls her Queen Isabella I. Another calls her Isabella I of Castile.',
  bio: {
    primary: 'On 2 January 1492 Isabella, with Ferdinand, received Boabdil’s surrender of Granada, the last Moorish foothold in Spain.',
    secondary: 'Isabella was the queen beside Ferdinand when Granada surrendered on 2 January 1492. One account calls her Queen Isabella I. Another calls her Isabella I of Castile. Boabdil, also known as Muhammad XI, gave up the city to their forces. The act ended Moorish rule in Spain. One account speaks of a last foothold, and another of the last refuge of the Moors. Both treat Granada as the final Moorish possession, and as a city that passed to these monarchs on that day.',
    university: 'Isabella received Granada with Ferdinand. The day in the dated accounts is 2 January 1492. One account styles her Queen Isabella I and says King Boabdil surrendered the city to the Spanish forces, after which the Moors had lost their last foothold. Another names Isabella beside Ferdinand and calls Granada the last refuge of the Moors during the reconquest. A third calls her Isabella I of Castile and the sultan Muhammad XI, or King Boabdil. Castile as her particular crown is not the wording of every account, so the life does not hang on that realm-name. It hangs on her presence at the surrender and on the end of Moorish rule in Spain.',
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/january-2/reconquest-of-spain', publisher: 'History.com' },
    { url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/granada-spain', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Granada_War', publisher: 'Wikipedia' },
  ],
};

const muhammadXi: EraFigure = {
  id: 'muhammad_xi',
  name: 'Muhammad XI',
  role: 'ruler',
  country: 'Granada',
  allegiance: 'Granada',
  note: 'Also called Boabdil. One account dates his surrender to 2 January 1492. Another prints January 1492 and says he fled to Morocco.',
  bio: {
    primary: 'On 2 January 1492 Muhammad XI, called Boabdil, surrendered Granada to Ferdinand and Isabella, ending Moorish rule in Spain.',
    secondary: 'Muhammad XI, whom the Spanish called Boabdil, was the last sultan of Granada. He surrendered the city to Ferdinand and Isabella in January 1492. One account prints the full day, 2 January, with the name King Boabdil. Another prints January 1492 without that day’s number, and says he then fled to Morocco. The flight is not in every account, so the life stays with the surrender itself. That surrender ended Moorish rule in Spain.',
    university: 'The sultan who gave up Granada is Muhammad XI, called Boabdil. One account has King Boabdil surrender the city to Spanish forces on 2 January 1492, and names Ferdinand and Isabella as the monarchs who received it. Another, which uses Muhammad XI and the Spanish nickname together, says he surrendered in January 1492 after a siege begun the previous year, and that the act ended Moorish rule in Spain. A third calls him King Boabdil and Muhammad XI in one phrase and dates the handover to January 1492, while the war’s closing date on that same page is 2 January. The siege’s opening month and a flight to Morocco are not shared by every account. The life they do share is his surrender of Granada to Ferdinand and Isabella in January 1492, and the end of Moorish rule.',
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/january-2/reconquest-of-spain', publisher: 'History.com' },
    { url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/muhammad-xi-sultan-granada', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Granada_War', publisher: 'Wikipedia' },
  ],
};

export const LATE_MEDIEVAL_FILL_EVENTS: EraEvent[] = [
  ankara1402,
  grunwald1410,
  granada1492,
];

export const LATE_MEDIEVAL_FILL_FIGURES: EraFigure[] = [
  timur,
  bayezidI,
  wladyslawIiJagiello,
  vytautas,
  ulrichVonJungingen,
  ferdinand,
  isabellaI,
  muhammadXi,
];


const poitiers1356: EraEvent = {
  id: 'poitiers_1356',
  date: '1356-09-19',
  precision: 'day',
  title: 'Battle of Poitiers',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['edward_the_black_prince', 'john_ii_of_france'],
  note: "The battle article dates Poitiers to 19 September 1356, names Edward the Black Prince and King John II, and places the field about five miles south of Poitiers, with roughly 6,000 Anglo-Gascons against 14,000 to 16,000 French. British Battles gives the same day and commanders, an English and Gascon victory, the king’s surrender, and a march toward Bordeaux, and it cites Froissart’s 60,000 French against its own guess of about 35,000 and a Black Prince’s force of some 7,000.",
  levels: {
    primary: {
      cause: "In the Hundred Years’ War, Edward the Black Prince campaigned in western France with English and Gascon troops, and King John II came to stop him.",
      what: "On 19 September 1356 the Black Prince’s army defeated the French near Poitiers.",
      consequence: "King John II was taken prisoner. The English and Gascons kept the field.",
    },
    secondary: {
      cause: "The Black Prince’s chevauchée had burned its way north from Aquitaine. John II gathered a larger host and caught the raiders south of Poitiers before they could slip away toward Bordeaux. Talks failed, and the king chose battle.",
      what: "Anglo-Gascon men-at-arms and archers held a prepared position. French knights came on in succession, many on foot, and the attacks broke. John, with his young son Philip beside him, was surrounded and surrendered. The pursuit reached the closed gates of Poitiers.",
      consequence: "France lost its king to an English camp. The Black Prince entertained John and Philip, then marched the prisoners toward Bordeaux. Ransom and political crisis, not a march on Paris, followed the victory.",
    },
    university: {
      cause: "Poitiers belongs to the Edwardian phase of the Hundred Years’ War, a raid grown into a pitched battle because John II could not let the Black Prince leave Aquitaine unpunished. The chevauchée’s logic was economic: burn, ransom and humiliate, then withdraw. Interception south of the city turned a raid into a fight the smaller army did not have to seek.",
      what: "Froissart’s huge French total, 60,000, still circulates beside later estimates near 35,000 or 14,000 to 16,000, against roughly 6,000 or 7,000 Anglo-Gascons. The tactical picture is stabler than the arithmetic. Archers and a hedge of dismounted men broke successive French divisions, and the king’s own division was the last to fail. Capture, not death, was the day’s political fact.",
      consequence: "John’s imprisonment shifted authority onto the Dauphin Charles and fed the constitutional crisis of the later 1350s, through to the treaty that followed. Ransom demands far beyond ready revenue exposed how a battlefield capture could govern a kingdom. English warfare in these years kept proving that a raiding column, well posted, could unseat a larger host.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Poitiers",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-poitiers/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "The Black Prince led English and Gascon men in western France.",
    what: "On 19 September 1356 they defeated King John near Poitiers.",
    consequence: "John was captured, and the English held the field.",
  },
};

const aljubarrota1385: EraEvent = {
  id: 'aljubarrota_1385',
  date: '1385-08-14',
  precision: 'day',
  title: 'Battle of Aljubarrota',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Portugal', 'Castile'],
  figures: ['nuno_alvares_pereira', 'john_i_of_castile', 'john_i_of_portugal'],
  note: "The Columbia Encyclopedia calls Aljubarrota a village in the Leiria district and names Nuno Álvares Pereira as the Portuguese hero, with English archers decisive against John I of Castile. The battle article adds John I of Portugal, the ground at Calvaria de Cima in Porto de Mós, about 6,600 men against about 31,000, fewer than 1,000 Portuguese casualties against 4,000–5,000 killed and 5,000 more in the aftermath, and Castilian recognition only in the Treaty of Ayllón in 1411.",
  levels: {
    primary: {
      cause: "John I of Castile marched to crush Portugal, and English archers stood with the Portuguese near Leiria.",
      what: "On 14 August 1385 those defenders defeated the Castilian king at Aljubarrota.",
      consequence: "The victory protected Portuguese independence, and Nuno Álvares Pereira was the hero of the day.",
    },
    secondary: {
      cause: "The 1383–85 crisis left the Portuguese crown contested, and John of Aviz had to survive a Castilian invasion that also drew French heavy cavalry and Aragonese support. Nuno Álvares Pereira arrayed the smaller host where the ground favoured waiting men. English longbowmen, only a couple of hundred, stood inside a mix of foot, lances, and crossbows.",
      what: "Fighting on 14 August took place at Calvaria de Cima, in Porto de Mós, central Portugal, the village name Aljubarrota supplying the label history kept. Castilian numbers, if the larger roll is believed, ran to about thirty-one thousand, with thousands of cavalry, masses of crossbowmen, French knights, and even mortars. The smaller line held. John of Castile’s attack failed.",
      consequence: "John of Aviz emerged as uncontested king, and the house of Aviz took the crown. In October Pereira struck pre-emptively at Mérida and won again at Valverde. Border brawls lasted until the Castilian John died in 1390. Formal recognition waited for the Treaty of Ayllón, at Segovia, in 1411.",
    },
    university: {
      cause: "Iberian succession crises of the later Middle Ages were dynastic and international at once. A Castilian king who could swallow Portugal would have reshaped the Atlantic fringe of the peninsula. English participation, modest in headcount, imported the archery habit of the northern war into a Lusitanian civil-foreign struggle. Pereira’s reputation as the hero, rather than a royal communiqué, is what shorter references choose to remember, a hint that command on the day was credited to the noble beside the king.",
      what: "Scale is the unstable variable. A detailed order of battle offers about 6,600 defenders — 4,000 foot, 1,700 lances, 800 crossbowmen, 200 English longbowmen — against about 31,000, including 15,000 foot, 6,000 lances, 8,000 crossbowmen, more than 2,000 French heavy knights, and 15 mortars. Those figures dramatise asymmetry so sharply that they function almost as a morality of the few. They should be read as a late compilation, not as two sealed payrolls. The topography between Leiria’s district and the ridge at Porto de Mós matters more than any single integer.",
      consequence: "Independence was a political fact before it was a treaty. Five further years of skirmish did not undo the verdict, and the victor could even raid towards Mérida. Casualty talk of fewer than a thousand on the winning side, four to five thousand dead on the other, and five thousand more in the aftermath, if accepted, explains why Castile could still raid and yet not reverse the crown. Only Ayllón in 1411 converted battlefield possession into neighbourly recognition. Aviz kingship dates its security from that August, not from the parchment.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Aljubarrota",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/aljubarrota",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "A neighbouring crown marched in. Bowmen from overseas stood with the smaller realm.",
    what: "Together they beat the invading monarch beside a village.",
    consequence: "The smaller realm stayed free. One local captain became its champion.",
  },
};

const castillon1453: EraEvent = {
  id: 'castillon_1453',
  date: '1453-07-17',
  precision: 'day',
  title: 'Battle of Castillon',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['john_talbot', 'jean_bureau', 'charles_vii_of_france'],
  note: "Both the Wikipedia summary and British Battles date the battle to 17 July 1453, record the death of John Talbot, Earl of Shrewsbury, and of his son, and tie the defeat to the end of English Gascony and of the Hundred Years’ War. The son is Viscount Lisle in the Wikipedia order of battle and Lord de L’Isle in British Battles. Strengths differ sharply: about 3,000 Anglo-Gascons and 9,000 French in British Battles, against wider ranges of 5,000 to 10,000 and 7,000 to 9,000, plus a Breton contingent and 300 guns, in the Wikipedia table. French losses are about 100, or a few hundred. British Battles dates Bordeaux’s submission to October 1453 and says the English link had lasted some 300 years.",
  levels: {
    primary: {
      cause: "John Talbot, Earl of Shrewsbury, led an Anglo-Gascon force against a French camp at Castillon in Gascony, where Jean Bureau had posted his guns.",
      what: "On 17 July 1453 Talbot attacked that fortified camp, believing the French were slipping away. He was killed on the ground, and the attack failed.",
      consequence: "The English lost their last field force in Gascony. French victory at Castillon brought the Hundred Years’ War to a close.",
    },
    secondary: {
      cause: "Bureau had dug his pieces into a fortified camp beside the Dordogne, east of Bordeaux. At dawn on 17 July the earl’s column seized a nearby priory and paused to eat. During the meal a message from the Gascon town, still sympathetic to his side, claimed the enemy was abandoning the works and moving off eastward. He advanced at once with only part of his men, meaning to catch a retreat rather than to storm a prepared position.",
      what: "The camp was not empty. Entrenched cannon met the advance. The earl and his son died in front of the works. Loss on the winning side stayed comparatively light, and the remainder of the beaten force gave up the struggle the next day. Direction among the victors sat with the gunner-general, with Peter II of Brittany, Jacques de Chabannes and Jean V de Bueil also present.",
      consequence: "Bordeaux could not be held once the last protecting column was gone, and in October the city submitted to the French king. Gascony ceased to be a dominion of the English crown. The long war of the two kingdoms closed on this riverbank, not in another open ride of the old kind.",
    },
    university: {
      cause: "The earl’s decision is the classic case of a captain acting on a false report of withdrawal. He had not planned an immediate assault after the dawn seizure of the priory. His soldiers were eating when the town’s news arrived, and he then committed a fraction of the host against works organised as a gun position, without waiting for the rest. Whether the master of ordnance was merely a technician or the effective director among several leaders is told differently, but the architecture of the camp was his. Three hundred pieces are credited in one list, enough to make the place an artillery fortress rather than a linear array of the older sort.",
      what: "The charge ran into entrenched cannon, not into the rear of a marching column. Father and son were killed in the space before the works. Published strengths refuse to settle: the attacking total sits somewhere between about three thousand and as high as ten thousand, the defending total somewhere between seven and nine thousand, with a Breton contingent added in one list. Dead and wounded on the winning side are put at about one hundred, or at a few hundred. The losing side is put near four thousand killed or captured. Those spreads are wide enough that only the shape of the defeat, not a precise butcher’s bill, should be repeated as settled fact.",
      consequence: "With no field army of the old Anglo-Gascon sort left, English possession of the duchy ended and the Hundred Years’ War is closed at this battle rather than at a later congress. The technical moral travelled further than the province. Guns behind works, laid out by a commander whose authority rested on ordnance, had killed a famous captain who still sought his decision in the open. Practice after the mid-fifteenth century increasingly assumed that such a camp could refuse a chivalric charge. The double death, father beside son, gave that change a memorable pair of victims. Bordeaux’s submission that autumn, and the end of an English dominion some three centuries old, followed because no field army remained to prevent them.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Castillon",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-castillon/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "An island noble brought mixed fighters into the southwest. A specialist ran the cannon.",
    what: "The cannon side beat him, and he perished where he stood.",
    consequence: "The southwest slipped from the islanders. People mark this clash as the finish of the long quarrel.",
  },
};

const edwardTheBlackPrince: EraFigure = {
  id: 'edward_the_black_prince',
  name: 'Edward the Black Prince',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'The distance from Poitiers and the size of each army differ from account to account. All three date his victory to 19 September 1356 and record the capture of King John II.',
  bio: {
    primary: 'On 19 September 1356 Edward the Black Prince defeated King John II of France near Poitiers and took the French king prisoner.',
    secondary: 'Edward the Black Prince commanded the English and Gascon army at Poitiers in the Hundred Years’ War. On 19 September 1356 he defeated King John II. One account has him stand on the defensive a few miles from the town after a march he could not push across the Loire. Another calls the day his great victory and has French cavalry break on his archers. A third has the raid begin from Aquitaine in August. What the three share is his command, the victory near Poitiers, and John II’s capture.',
    university: 'The English commander at Poitiers is Edward, the Black Prince, eldest son of the English king in one account and a veteran of Crécy in another. Every account gives him the victory of 19 September 1356 over King John II in the Hundred Years’ War, with English and Gascon troops, in western France near Poitiers. One account sets his strength near 6,000 and the French near twice that or more. Another puts his force near 7,000 and the French far higher, and quotes Froissart higher still. A third says the hosts were unusually close in size. The numbers are rejected because they clash. Marches from Bergerac, from Bordeaux, or from Aquitaine are likewise each told once. His part is the command of that army, the defeat of John II, and the captivity in which the French king left the field.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Poitiers', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-poitiers/', publisher: 'British Battles' },
    { url: 'https://www.newworldencyclopedia.org/entry/Battle_of_Poitiers', publisher: 'New World Encyclopedia' },
  ],
};

const johnIiOfFrance: EraFigure = {
  id: 'john_ii_of_france',
  name: 'John II of France',
  role: 'ruler',
  country: 'France',
  allegiance: 'France',
  note: 'One account says a ransom worth twice the kingdom’s yearly income was demanded and not paid. The other two name his son Philip among the prisoners and do not tell that ransom. Army sizes differ.',
  bio: {
    primary: 'On 19 September 1356 King John II of France was defeated near Poitiers by Edward the Black Prince and was taken prisoner.',
    secondary: 'John II was king of France and commanded the army that fought Edward the Black Prince at Poitiers on 19 September 1356, in the Hundred Years’ War. He was defeated and captured. One account says he surrendered with his son Philip. Another lists him among the French prisoners and calls the day a great English victory. A third says the king of France was captured and that the ransom asked of the kingdom was never paid. The life keeps the king who gave battle near Poitiers, lost, and passed into English hands.',
    university: 'King John II is the French commander each narrative of Poitiers names, and 19 September 1356 is the day each gives for his defeat by Edward the Black Prince. One narrative has him gather an unusually mobile army, pursue the prince towards Poitiers, and at the last attack in person until he was captured with his youngest son. Another has him refuse terms, demand the prince’s surrender, and then lose the battle, so that he and his son Philip were among the prisoners. A third names him John II of France, has him try to catch the prince’s raid, and says the king was captured with his immediate company, a ransom later going unpaid. The youngest son, the refused terms, and the unpaid ransom each belong to one narrative. What remains is the king who fought at Poitiers, was beaten, and was captured.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Poitiers', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-poitiers/', publisher: 'British Battles' },
    { url: 'https://www.newworldencyclopedia.org/entry/Battle_of_Poitiers', publisher: 'New World Encyclopedia' },
  ],
};

const nunoAlvaresPereira: EraFigure = {
  id: 'nuno_alvares_pereira',
  name: 'Nuno Álvares Pereira',
  role: 'commander',
  country: 'Portugal',
  allegiance: 'Portugal',
  note: 'One account calls him constable under King John I of Portugal. The other calls him the Portuguese hero and does not name that king.',
  bio: {
    primary: 'On 14 August 1385 Nuno Álvares Pereira was the Portuguese hero when his side defeated King John I of Castile at Aljubarrota and kept Portugal independent.',
    secondary: 'Nuno Álvares Pereira is the Portuguese name both accounts give for Aljubarrota. On 14 August 1385 the Portuguese, with English archers, defeated King John I of Castile, and the victory safeguarded Portugal’s independence. One account calls Nuno the hero of that battle. The other calls him constable and places him in command beside a Portuguese king, at São Jorge near Leiria. The office of constable and the Portuguese king’s name are not in both accounts. This life keeps the man both name, the victory over John I of Castile, and the independence that followed.',
    university: 'The Portuguese figure shared by the two accounts of Aljubarrota is Nuno Álvares Pereira. The shorter account, of the village in the Leiria district, calls him the hero of the battle in which the Portuguese and English archers defeated the Spanish king, John I of Castile, and thereby assured Portuguese independence. The longer account calls him constable, pairs him with King John I of Portugal, and says their force, with English allies, opposed John I of Castile on 14 August 1385 at São Jorge. Constable, the Portuguese king, and São Jorge occur once. English longbowmen are the longer account’s detail beside the shorter account’s archers. What remains, without those single titles, is his place on the winning side on 14 August 1385, the defeat of the Castilian king, and Portugal’s independence.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aljubarrota', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/aljubarrota', publisher: 'Encyclopedia.com' },
  ],
};

const johnIOfCastile: EraFigure = {
  id: 'john_i_of_castile',
  name: 'John I of Castile',
  role: 'ruler',
  country: 'Castile',
  allegiance: 'Castile',
  note: 'One account calls him the Spanish king. The other calls his realm the Crown of Castile and names Aragonese, French, and Genoese allies. Both record his defeat on 14 August 1385.',
  bio: {
    primary: 'On 14 August 1385 King John I of Castile was defeated at Aljubarrota by the Portuguese and English archers, and Portugal stayed independent.',
    secondary: 'John I of Castile was the king whose army the Portuguese defeated at Aljubarrota on 14 August 1385. English archers fought with the Portuguese. One account calls him the Spanish king and says the defeat assured Portuguese independence, naming Nuno Álvares Pereira as the hero of the other side. The other account calls the realm the Crown of Castile and adds allies from Aragon, France, and Genoa, plus a Portuguese king and a constable, none of which the shorter account lists. The life here is the king who lost at Aljubarrota.',
    university: 'King John I of Castile is named in both accounts as the leader who failed at Aljubarrota. The date they share is 14 August 1385. One account, describing a village in the Leiria district, calls him the Spanish king and says Portuguese fighters, aided by English archers, defeated his forces and so assured their independence. The other places his crown over Castile, sets the field at São Jorge between Leiria and Alcobaça, and gives him companions from Aragon, France, and Genoa. Spanish, as a word beside King of Castile, and the list of companions, are not both required. Nor is any figure for the size of his host, which is printed once. His part in the battle is the defeat: he brought his army against Portugal, lost it at Aljubarrota, and left Portuguese independence standing.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aljubarrota', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/aljubarrota', publisher: 'Encyclopedia.com' },
  ],
};

const johnTalbot: EraFigure = {
  id: 'john_talbot',
  name: 'John Talbot',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'One account spells his son Lisle and names a Frenchman who struck Talbot after a cannon shot killed the horse. The other spells the son L’Isle and says an artillery round brought the horse down. Both say Talbot and his son were killed on 17 July 1453.',
  bio: {
    primary: 'On 17 July 1453 John Talbot, Earl of Shrewsbury, was defeated and killed at Castillon, and England’s hold on Gascony ended.',
    secondary: 'John Talbot, Earl of Shrewsbury, commanded the Anglo-Gascon army at Castillon on 17 July 1453, in the last phase of the Hundred Years’ War. The French, with artillery under Jean Bureau, defeated him. Talbot was killed, and his son died with him. One account says he mistook a French movement for a retreat and pressed the attack. The other describes the horse struck by artillery and the earl killed on the ground. The life is the commander who lost Castillon and died there, after which English Gascony was lost.',
    university: 'John Talbot, Earl of Shrewsbury, is the English commander both narratives place at Castillon on 17 July 1453. He led Anglo-Gascon troops in the war for Gascony and was killed when the French defeated that army. One narrative says he was old and famous, landed near Bordeaux in 1452, believed the French were drawing off, and died after a cannon shot killed his horse, an archer finishing him with an axe, his son dying too. The other calls him an iconic commander, says an artillery round threw the horse, and names a Frenchman as the killer, while spelling the dead son L’Isle rather than Lisle. Jean Bureau’s guns are the French arm both narratives give. After Talbot’s death, English dominion in Gascony ended, and the Hundred Years’ War is taken to have closed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Castillon', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-castillon/', publisher: 'British Battles' },
  ],
};

const jeanBureau: EraFigure = {
  id: 'jean_bureau',
  name: 'Jean Bureau',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account calls him an ordnance officer under a committee and does not give him sole command. The other says he commanded the artillery and exerted overall command among several French leaders.',
  bio: {
    primary: 'On 17 July 1453 Jean Bureau’s French artillery defeated John Talbot’s Anglo-Gascon army at Castillon, and Talbot was killed.',
    secondary: 'Jean Bureau is the French officer both accounts name with the artillery at Castillon. On 17 July 1453 that artillery helped defeat John Talbot, Earl of Shrewsbury, who was killed, and his son with him. One account says Bureau laid out the camp for the guns, while command of the army sat with a committee. The other says he commanded the artillery and, among several French commanders, held the overall direction. The life is his direction of the guns in the victory that ended English Gascony and closed the Hundred Years’ War.',
    university: 'Jean Bureau’s part at Castillon is the French artillery, which both narratives credit in the defeat of John Talbot on 17 July 1453. One narrative calls Bureau Charles VII’s ordnance officer, says the army was run by a committee, and describes an artillery park built beyond the reach of the town’s own guns. It then has him keep firing at the castle the next day. The other calls him the artillery general and says that among several French commanders he exerted overall command. The committee, the next day’s siege, and the phrase overall command are not one description. What both narratives give him is direction of the artillery in a French victory at Castillon, Talbot’s death, the loss of English Gascony, and the close of the Hundred Years’ War.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Castillon', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-castillon/', publisher: 'British Battles' },
  ],
};

export const LATE_MEDIEVAL_ROUND2_EVENTS: EraEvent[] = [
  poitiers1356,
  aljubarrota1385,
  castillon1453,
];

const johnIOfPortugal: EraFigure = {
  id: 'john_i_of_portugal',
  name: 'John I of Portugal',
  role: 'ruler',
  country: 'Portugal',
  allegiance: 'Portugal',
  note: 'One account spells him João I and does not place him on the field. The other says the Portuguese force was commanded by King John I of Portugal. The August day is in the battle narrative only.',
  bio: {
    primary:
      'In 1385 John I of Portugal was king when the Portuguese defeated Castile at Aljubarrota and his rule was secured.',
    secondary:
      'John I of Portugal, written João in one account, was the Portuguese king at Aljubarrota. In 1385 his side defeated Castilian forces. One account says he commanded that host, with a constable beside him, and that the success assured his throne. The other says the victory helped him gather authority in the monarchy, and it prints the year without an August day. Only one account puts him at the head of the troops, so this life does not claim that he arrayed the line. It keeps the king and the victory that settled his reign.',
    university:
      'The Portuguese monarch tied to Aljubarrota is John I, whom a biographical account spells João and calls founder of a new royal house. A battle narrative says forces under King John I of Portugal, together with his constable, opposed King John I of Castile and won on a dated day in August 1385. The biography instead folds the battle into the year 1385 and says that, through the Portuguese defeat of Castilian forces, he drew power toward the crown. The constable, the Castilian king’s name, the August day, and the house he founded are each in a single account. So they are not part of the life stated here. What both accounts allow is his kingship in Portugal and a victory at Aljubarrota in 1385 that confirmed it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aljubarrota', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/joao-i-portugal-1357-1433',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const charlesVii: EraFigure = {
  id: 'charles_vii_of_france',
  name: 'Charles VII',
  role: 'ruler',
  country: 'France',
  allegiance: 'France',
  note: 'One account has him turn to Gascony after Normandy. The other has his armies take Bordeaux and then move on that city again. Neither makes him the officer of the guns at Castillon.',
  bio: {
    primary:
      'Charles VII was king of France when the French defeated John Talbot at Castillon on 17 July 1453 and English Gascony was lost.',
    secondary:
      'Charles VII was the French king in the struggle for Gascony. One account says that once Normandy had been recovered he turned to Gascony, the broadest land England still held. The other says armies of his had taken Bordeaux and that he sent armies toward that city. On 17 July 1453 French troops defeated John Talbot at Castillon, and Talbot was killed. English authority over Gascony did not survive the defeat. Orders on the field that day are credited to other men, so this life stays with the king and the province that was lost.',
    university:
      'Charles VII’s reign is the French setting of Castillon. Both narratives name him as king while the war moved into Gascony, and both date the battle to 17 July 1453, when John Talbot’s army was destroyed and Talbot died. One narrative has him look to Gascony after Normandy was recovered, still England’s largest holding there. The other has his forces take Bordeaux, then prepare through a winter and send armies back toward the city. Neither page makes him the officer who sited the guns. One gives that work to Jean Bureau under a committee, and the other gives Bureau the artillery among several French captains. Those posts are not his. The life left to him is the crown, the campaign in Gascony, Talbot’s death, and the end of English rule there.',
  },
  sources: [
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-castillon/', publisher: 'British Battles' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Castillon', publisher: 'Wikipedia' },
  ],
};

export const LATE_MEDIEVAL_ROUND2_FIGURES: EraFigure[] = [
  edwardTheBlackPrince,
  johnIiOfFrance,
  nunoAlvaresPereira,
  johnIOfCastile,
  johnTalbot,
  jeanBureau,
  johnIOfPortugal,
  charlesVii,
];

const halidon1333: EraEvent = {
  id: 'halidon_hill_1333',
  date: '1333-07-19',
  precision: 'day',
  title: 'Battle of Halidon Hill',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['archibald_douglas'],
  note: "James Ross’s tally, 55 knights, 1,100 men-at-arms, and 13,500 common soldiers, 14,655 in all, sits beside a rounder figure of 15,000 Scots and fewer than 10,000 English. British Battles presents massed longbows as an early English use and ties Berwick’s surrender to 20 July 1333 unless Douglas won. The battle article marks Sir Archibald Douglas as killed and names Edward Balliol beside Edward III. Sumption’s Trial by Battle and Strickland and Hardy’s study of the warbow are among the works cited for the campaign.",
  levels: {
    primary: {
      cause: "Edward III lay with an English army by Berwick-upon-Tweed, and Sir Archibald Douglas brought the Scots out to attack him.",
      what: "On 19 July 1333 the English on Halidon Hill heavily defeated the Scottish attack.",
      consequence: "Douglas’s assault failed, and Edward III’s soldiers remained masters of the hill above the border town.",
    },
    secondary: {
      cause: "Berwick’s garrison was bound to yield on the morrow, 20 July, unless a relieving host won a field that same season. Douglas, Guardian and Lord of Galloway, could not wait the English out. After a long pause in which neither line would move first, his men left high ground, crossed a boggy valley, and climbed towards the defenders.",
      what: "Massed longbows, among the earliest English uses of that weapon in such density, met the climb. Edward III commanded the host on the ridge. Edward Balliol was present with the invading interest that the campaign was meant to restore. The uphill struggle collapsed into a heavy Scottish rout outside the border port.",
      consequence: "The town became English, though it would change owners several times until 1482, when English control finally stuck, leaving Berwickshire in Scotland and its old county town outside it. Contemporaries read the day as revenge for Bannockburn. Balliol did homage to Edward III for the Scottish throne.",
    },
    university: {
      cause: "James Ross’s reading of contemporary records produces a curiously precise Scottish paper strength: 55 knights, 1,100 men-at-arms, and 13,500 common soldiers, 14,655 altogether, plus earls and other great lords. A rounder order of battle speaks of 15,000 northerners against fewer than 10,000 southerners. Neither total is a payroll that can be audited man by man. Both, however, imply that the attackers accepted combat at a disadvantage because a civic deadline, not a chosen killing ground, compelled them.",
      what: "Tactical memory concentrates on the slope and the bow rather than on a cavalry melee. Men who had waited on a height surrendered that advantage, floundered through wet ground, and met arrow fire as they laboured upward. The Guardian fell in the defeat, a death the campaign narrative marks on its command list. Scholarship on the great warbow, including Strickland and Hardy, and Jonathan Sumption’s opening volume, Trial by Battle, sits behind modern retellings of this afternoon as an early demonstration of massed archery.",
      consequence: "Politically the ridge decided more than a siege. It propped Edward Balliol’s homage and gave the English king a border fortress, yet the fortress’s later oscillations until 1482 warn against treating 1333 as a permanent ethnic frontier. A stone on the summit, cut with the date, shows how local memory fossilised one July afternoon. The Second War of Scottish Independence had found, at its outset, a pattern of defensive archery that later French campaigns would magnify.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Halidon_Hill",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-halidon-hill/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A young southern monarch stood by a border town. Northern fighters came at him.",
    what: "His fighters smashed the northern charge on the slope.",
    consequence: "The northern captain perished. The young monarch kept the slope.",
  },
};

const formigny1450: EraEvent = {
  id: 'formigny_1450',
  date: '1450-04-15',
  precision: 'day',
  title: 'Battle of Formigny',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['thomas_kyriell', 'arthur_de_richemont', 'jean_de_clermont'],
  note: "British Battles dates the Cherbourg landing to 15 March 1450 and the fall of Valognes to 18 April, a day later than the battle it also dates to 15 April, so that Valognes date cannot stand. It gives Clermont about 3,000 men before Richemont arrived. The Wikipedia summary gives a combined French and Breton strength near 4,200 against about 4,000 to 4,300 English, and it preserves both a contemporary claim of eight dead, cited through David Nicolle, and a later range of 500 to 1,000 killed or wounded. Jean Chartier’s chronicle, illuminated about 1470–1479, is the nearest French narrative. Nicolle treats the Breton cavalry as more decisive than the guns, while allowing that the cannon noise guided Richemont to the fighting.",
  levels: {
    primary: {
      cause: "In the closing years of England’s long war with France, King Charles VII was winning Normandy back. Sir Thomas Kyriell sailed from home to stiffen the men holding Bayeux.",
      what: "On 15 April 1450 French foot soldiers and Breton riders broke Kyriell’s force at Formigny. They seized the English commander, and most of his men were killed or scattered.",
      consequence: "Normandy then had no large English army left in the open. Towns still flying the English flag could not be rescued by any fresh column.",
    },
    secondary: {
      cause: "Portsmouth saw the expedition embark, and Cherbourg received it in March 1450. Orders pointed the column towards the coast road, yet it halted to reduce Valognes before going on. That pause let the Comte de Clermont, eldest son of the Duke of Bourbon, stand with some three thousand soldiers near the shore. Arthur de Richemont, Constable of France, was bringing mounted Bretons in from the west, so the relief met two bodies rather than one.",
      what: "Clermont’s cannon opened against a prepared line of bills and bows. The report of those pieces carried across country and drew the constable onto the flank. Once the horsemen struck, the defenders left their chosen ground. The position folded, the English leader was taken, and the charge completed a rout the ordnance had only started.",
      consequence: "Caen, Falaise and Cherbourg thereafter faced siege without hope of a marching rescue. Royal officers could reduce fortress after fortress. English power in the duchy shrank to isolated garrisons, because the instrument that might have linked them had ceased to exist.",
    },
    university: {
      cause: "Lancastrian occupation had reached a terminal crisis once the Valois crown exchanged truce-making for a systematic recovery of walled towns. Intercepting a reinforcement bound for the Bessin fitted that design better than any chivalric search for a pitched encounter. Gunpowder already belonged to siegecraft. Whether cannon yet belonged on an open European battlefield is the question this afternoon is always asked to answer. A captain serving the Bourbon heir afterwards insisted his comrades would have suffered irreparable damage had the constable failed to appear, and the bombardment’s sharpest service may have been acoustic: its noise told the distant riders where to come.",
      what: "Jean Chartier’s chronicle, later illuminated as the Cronicque of the Most Christian Charles the Seventh, remains the near-contemporary French picture, painted up between about 1470 and 1479. Pierre de Brézé engaged with the first line. The mounted reserve decided matters. Robert Vere, Matthew Gough and Henry Norbury could not hold. Modern reckonings place the winning side near four thousand two hundred, cavalry included, against roughly four thousand to four thousand three hundred on the other. Dead and wounded among the victors are estimated between five hundred and one thousand, although a boast recorded by David Nicolle admitted only eight killed. The defeated side is described as suffering the vast majority killed or taken, a formula that matches the political result even where the arithmetic stays soft.",
      consequence: "Removal of the last significant field force available to the occupiers changed the Norman problem from movement into engineering. Strongholds became a programme of ditches, batteries and starvation rather than a season of linked marches. The wider struggle of the two kingdoms did not stop that April. Gascony still had fighting ahead. What ended was any realistic prospect of restoring the Lancastrian duchy by a battle in open country. Nicolle’s reading, privileging the mounted reserve over the guns, keeps the episode inside a transitional art of war in which cannon could shape a position and horsemen still decided whether it survived.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Formigny",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A knight guided island fighters in a coastal duchy. He faced the local captains.",
    what: "Those captains crushed his band and seized him.",
    consequence: "The final island band in that duchy was wiped out. The local triumph remained.",
  },
};

const towton1461: EraEvent = {
  id: 'towton_1461',
  date: '1461-03-29',
  precision: 'day',
  title: 'Battle of Towton',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['edward_iv', 'duke_of_somerset', 'andrew_trollope', 'earl_of_northumberland'],
  note: 'One account places the field near Towton in North Yorkshire. The other places it south of Tadcaster in Yorkshire. One says the victory secured the English throne. The other says it led to his coronation. One calls Fauconberg a baron and the other a lord. One prints the name Henry Beaufort for the Duke of Somerset. Troop numbers are not the same, and the clock times are in one account only. One says the Earl of Northumberland was killed. The other says he died of his wounds.',
  levels: {
    primary: {
      cause: 'During the Wars of the Roses, Edward, Earl of March, led the Yorkists against a Lancastrian army under the Duke of Somerset.',
      what: 'On 29 March 1461, Palm Sunday, those armies fought for ten hours in snow at Towton in Yorkshire, and the Yorkists won.',
      consequence: 'Somerset’s host was beaten. The victory left Edward IV king of England, and Sir Andrew Trollope was killed.',
    },
    secondary: {
      cause: 'England’s civil struggle, the Wars of the Roses, had already set York against Lancaster. Edward, Earl of March, commanded the Yorkist side, and both accounts afterwards speak of him as Edward IV. The Duke of Somerset commanded the Lancastrians. The Earl of Northumberland and Sir Andrew Trollope are named with Somerset in each account. One account sets the ground near Towton in North Yorkshire. The other sets it south of Tadcaster, still in Yorkshire. The quarrel they share is that meeting of the two factions on a Yorkshire field.',
      what: 'Both accounts date the fighting to 29 March 1461 and call the day Palm Sunday. Snow was falling. One account calls it a snowstorm. The other says snow began as the Yorkists came on, and that the struggle in those snowy fields lasted ten hours. The first account also gives ten hours. The clock times of the start and the finish appear in only one account, so they are not repeated. The action both describe is a long snow fight at Towton, closed by a decisive success for the Yorkists.',
      consequence: 'The Lancastrian army under Somerset lost. Sir Andrew Trollope was killed. The Earl of Northumberland died as well, though one account says he was killed and the other that he died of his wounds. Edward IV’s success is joined to the crown in different words. One account says the victory secured the English throne for him. The other says it led to his coronation. The ceremony itself is not in both. The shared result is the Yorkist win, those two deaths, and Edward IV as king of England.',
    },
    university: {
      cause: 'Readers of the two narratives meet this battle inside the Wars of the Roses, an English civil war of York against Lancaster. They name Edward, Earl of March, at the head of the Yorkist force, and the Duke of Somerset at the head of the Lancastrian force. Northumberland and Sir Andrew Trollope stand among Somerset’s officers in each narrative, beside other men the narratives do not list in the same way. Warwick, Fauconberg, and the Duke of Norfolk are named with Edward. One narrative styles Fauconberg a baron and the other a lord, so the rank-word is not fixed here. A personal name for Somerset is printed once, so the cause keeps the ducal title both narratives share. The cause stated is the armed meeting itself.',
      what: 'The day printed in each narrative is 29 March 1461. Each also gives the feast name Palm Sunday, winter weather, and a struggle measured at ten hours. One speaks of a snowstorm and of an estimated host on either side. The other speaks of wind, of snow on the fields, and of a fight from morning into evening, with the hours of the clock given only there. Strengths are not the same figure, so no total of men is stated. The place-name Towton is the battle’s own title in both. One adds North Yorkshire. The other says the ground lay south of Tadcaster in Yorkshire. What the narratives support together is the day, the snow, the length of the fighting, and a Yorkist success on that Yorkshire ground.',
      consequence: 'Victory belonged to the Yorkists, and it was decisive in both narratives. Sir Andrew Trollope’s death is explicit in each. Northumberland’s end is death in each, but one marks him killed and the other says he died of wounds, which is why the manner is not collapsed into a single verb. The political sequel is Edward on the English throne. One narrative says the victory secured that throne. The other says the same success led on to a coronation, and that he was soon to be crowned. A crowning rite, a count of the slain, and any later reign are omitted, because the narratives do not tell them alike. The result kept is the Yorkist victory, Trollope dead, Northumberland dead, and Edward IV king.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Towton', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-towton/', publisher: 'British Battles' },
  ],
};

const edwardIv: EraFigure = {
  id: 'edward_iv',
  name: 'Edward IV',
  role: 'ruler',
  country: 'England',
  allegiance: 'York',
  note: 'One account says the victory secured the English throne. The other says it led to his coronation. One calls Fauconberg a baron and the other a lord. Troop numbers differ.',
  bio: {
    primary: 'On 29 March 1461 Edward, Earl of March, commanded the Yorkists at Towton, defeated the Duke of Somerset, and was king of England as Edward IV.',
    secondary: 'Edward IV is the Yorkist king both accounts set at Towton, and each also calls him Earl of March. On 29 March 1461, Palm Sunday, he commanded the army that fought the Duke of Somerset’s Lancastrians for ten hours in the snow and beat them. One account says the victory secured the throne. The other says it led to his coronation, and that he was soon to be crowned. This life is his command that day and the crown that followed the victory.',
    university: 'The Yorkist commander at Towton is Edward, Earl of March, whom both narratives also call Edward IV. They date his battle to 29 March 1461, name it Palm Sunday, and give him the victory over the Duke of Somerset after ten hours in the snow. One narrative has him declared king and marching north before the fight, and says the result secured the English throne. The other has Parliament name him rightful king in place of Henry VI, and says the victory led to a coronation still ahead of him. No strength is repeated, because the figures differ. What remains is the earl who won at Towton and held the throne as Edward IV.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Towton', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-towton/', publisher: 'British Battles' },
  ],
};

const dukeOfSomerset: EraFigure = {
  id: 'duke_of_somerset',
  name: 'Duke of Somerset',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'One account prints the name Henry Beaufort. The other does not. One says the Earl of Northumberland was killed. The other says he died of his wounds. Neither account says the duke himself was killed.',
  bio: {
    primary: 'On 29 March 1461 the Duke of Somerset commanded the Lancastrian army at Towton and was defeated by Edward, Earl of March.',
    secondary: 'The Duke of Somerset is the Lancastrian commander both accounts name at Towton. On 29 March 1461 his army met Edward, Earl of March, later called Edward IV, and lost a fight of ten hours in the snow, on Palm Sunday. The Earl of Northumberland and Sir Andrew Trollope are recorded as officers of his. Trollope was killed, and Northumberland died, one account saying killed and the other dying of wounds. A given name, Henry Beaufort, appears for the duke in only one account. This life keeps the title, the command, and the defeat.',
    university: 'Both narratives give the Duke of Somerset command of the Lancastrian host at Towton on 29 March 1461. Edward, Earl of March, whom they also call Edward IV, beat that host. The day was Palm Sunday, the weather snow, and the fighting ten hours, in Yorkshire. One narrative places the field near Towton in North Yorkshire and calls Somerset Henry Beaufort, an experienced leader. The other places the field south of Tadcaster and does not print a personal name, while listing Northumberland, Sir Andrew Trollope, and Lord Dacre as immediate subordinates. Trollope’s death and Northumberland’s death are in both, with the manner of Northumberland’s death unsettled. Whether Somerset himself was killed is not a claim these narratives share, so this life does not end him on the field. It keeps the duke who led the Lancastrians and lost.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Towton', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-towton/', publisher: 'British Battles' },
  ],
};

const thomasKyriell: EraFigure = {
  id: 'thomas_kyriell',
  name: 'Sir Thomas Kyriell',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'One account dates the fall of Valognes to 27 March and says the army set out to relieve Caen. The other dates Valognes to 18 April and says his orders were to reinforce Bayeux. Both date the landing at Cherbourg to 15 March 1450 and the battle to 15 April 1450.',
  bio: {
    primary: 'On 15 April 1450 Sir Thomas Kyriell commanded the English army at Formigny, was defeated by the French, and was captured.',
    secondary: 'Sir Thomas Kyriell commanded the English army in Normandy during the Hundred Years’ War. He landed at Cherbourg on 15 March 1450, took Valognes on the way toward Bayeux, and fought at Formigny on 15 April 1450. Clermont and Arthur de Richemont, Constable of France, were the French leaders against him. The French defeated his army and captured him. The life is his command, the defeat at Formigny, and his capture, after which the last English army in Normandy was destroyed.',
    university: 'Sir Thomas Kyriell is the English commander both narratives name at Formigny. Each dates his landing at Cherbourg to 15 March 1450 and the battle to 15 April 1450, and each has him take Valognes while moving toward Bayeux before the French beat him at Formigny. Clermont met him first. Arthur de Richemont, the constable, brought another force. One narrative calls Clermont Jean. The other calls him the Comte de Clermont and does not use Jean. Kyriell was captured. One narrative folds him into a majority killed or taken. The other says the French captured him and killed or dispersed the army. Numbers of his men are unlike and are omitted. His life here is the general who landed, lost at Formigny, and was taken, with the last English army in Normandy destroyed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Formigny', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/', publisher: 'British Battles' },
  ],
};

const arthurDeRichemont: EraFigure = {
  id: 'arthur_de_richemont',
  name: 'Arthur de Richemont',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account has him arrive at Saint-Lô and move on to Formigny. The other says he came up on the English flank and spells the town St Lo. A Breton label for his men is in one account only.',
  bio: {
    primary: 'Arthur de Richemont, Constable of France, brought a force to Formigny, where the French defeated and captured Sir Thomas Kyriell on 15 April 1450.',
    secondary: 'Arthur de Richemont was Constable of France. Both accounts name him at Formigny beside Clermont, in the Hundred Years’ War. On 15 April 1450 the French defeated Sir Thomas Kyriell’s English army in Normandy and captured Kyriell. One account has Richemont arrive at Saint-Lô and move on to the field. The other says he came up on the English flank, and spells the town St Lo. The constable’s life here is that he brought a French force to the victory which destroyed the last English army in Normandy.',
    university: 'The constable of France in both narratives of Formigny is Arthur de Richemont. One narrative also styles him a count and says the men he commanded came up on the English flank after he had reached St Lo. The other calls him Constable of France, Arthur de Richemont, and has him come into Saint-Lô with a force before moving on Formigny. Clermont is the officer who first engaged Sir Thomas Kyriell. Richemont’s part is the force that joined the French attack. The day both narratives give the battle is 15 April 1450. Kyriell was captured, and the defeat destroyed the last English army in Normandy. A Breton label for Richemont’s men, and any total of their strength, belong to single narratives and are left out. What remains is the constable whose arrival helped the French win at Formigny.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Formigny', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/', publisher: 'British Battles' },
  ],
};

const jeanDeClermont: EraFigure = {
  id: 'jean_de_clermont',
  name: 'Jean de Clermont',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account calls him Jean de Clermont. The other calls him the Comte de Clermont, son of the Duc de Bourbon, and does not print the personal name.',
  bio: {
    primary: 'Clermont led the French who first fought Sir Thomas Kyriell at Formigny on 15 April 1450, and the English army was defeated and Kyriell captured.',
    secondary: 'Clermont is the French commander both accounts place against Sir Thomas Kyriell at the opening of Formigny. One account calls him Jean de Clermont. The other calls him the Comte de Clermont, son of the Duc de Bourbon, and does not print Jean. On 15 April 1450, in the Hundred Years’ War, his men and those of Arthur de Richemont, Constable of France, defeated Kyriell in Normandy. Kyriell was captured. This life is Clermont’s command in the first part of a French victory that destroyed the last English army in Normandy.',
    university: 'The French officer who confronted the English in the first part of Formigny is Clermont in both narratives. They do not share one style for him. Jean de Clermont is the form in a single narrative, which also links him onward to a ducal title. The Comte de Clermont, son of the Duc de Bourbon, is the form in the other, which gives him the army that halted before Kyriell and then attacked. Arthur de Richemont, constable of France, is the second French leader, whose force came up afterwards. Sir Thomas Kyriell, who commanded the English, was captured, and the last English army in Normandy was destroyed. His part is command of the French who first engaged Kyriell and shared in that victory.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Formigny', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/', publisher: 'British Battles' },
  ],
};

const archibaldDouglas: EraFigure = {
  id: 'archibald_douglas',
  name: 'Sir Archibald Douglas',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'One account says he was killed. The other says he was mortally wounded and captured, and calls him Guardian and Lord of Galloway. One uses Second for the war of independence. The other does not.',
  bio: {
    primary: 'On 19 July 1333 Sir Archibald Douglas led the Scottish army at Halidon Hill, was heavily defeated by King Edward III, and died.',
    secondary: 'Sir Archibald Douglas commanded the Scots at Halidon Hill, near Berwick-upon-Tweed. On 19 July 1333 he attacked the English army of King Edward III and was heavily defeated. He died. One account says the Scottish commander was killed. The other says the Guardian, Douglas, was mortally wounded and captured, and it calls him Lord of Galloway. One account names a Second War of Scottish Independence. The other does not use Second. English longbows are in both accounts. This life is his command of the attack, the defeat, and his death.',
    university: 'Two narratives name one Scottish captain for this border fight, Sir Archibald Douglas, opposite the English king. They print a single July day in 1333 and a single hill. They divide on his office and on the manner of his end. A shorter telling says the commander was slain and that many nobles fell with him. A longer telling adds a guardianship and a Galloway lordship, then says he was carried off mortally hurt and already a prisoner. Only the shorter telling numbers that war as Second. Archery is present in each, yet a claim of early massed use is not, and it is dropped. Balliol remains a marginal name, assigned no common post. Counts of soldiers clash and are discarded. Douglas is the man who delivered the attack, lost it to Edward III, and did not survive.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Halidon_Hill', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/scottish-war-of-independence/battle-of-halidon-hill/', publisher: 'British Battles' },
  ],
};

const valognesFormigny1450: EraLine = {
  id: 'valognes_formigny_1450',
  name: 'English march from Cherbourg to Formigny',
  from: '1450-04-15',
  to: '1450-04-15',
  domain: 'land',
  mover: 'England',
  summary: 'Sir Thomas Kyriell’s English army landed at Cherbourg, took Valognes, passed Carentan, and was defeated at Formigny on 15 April 1450.',
  waypoints: [
    { name: 'Cherbourg', lat: 49.6425343, lng: -1.6249565 },
    { name: 'Valognes', lat: 49.5090696, lng: -1.4706243 },
    { name: 'Carentan', lat: 49.2947660, lng: -1.2523119 },
    { name: 'Formigny', lat: 49.3326678, lng: -0.8925427 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Formigny', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/', publisher: 'British Battles' },
  ],
};

const valognesFormignyLinks: EraLink[] = [
  { lineId: 'valognes_formigny_1450', eventId: 'formigny_1450', at: 0 },
  { lineId: 'valognes_formigny_1450', eventId: 'formigny_1450', at: 1 },
  { lineId: 'valognes_formigny_1450', eventId: 'formigny_1450', at: 2 },
  { lineId: 'valognes_formigny_1450', eventId: 'formigny_1450', at: 3 },
];

const portsmouthCherbourg1450: EraLine = {
  id: 'portsmouth_cherbourg_1450',
  name: 'English crossing from Portsmouth to Cherbourg',
  from: '1450-03-15',
  to: '1450-03-15',
  domain: 'sea',
  mover: 'England',
  summary:
    'Sir Thomas Kyriell’s English army assembled at Portsmouth and on 15 March 1450 landed at Cherbourg.',
  waypoints: [
    { name: 'Portsmouth', lat: 50.8000310, lng: -1.0906023 },
    { name: 'Cherbourg', lat: 49.6425343, lng: -1.6249565 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Formigny', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/', publisher: 'British Battles' },
  ],
};

const portsmouthCherbourg1450Links: EraLink[] = [
  { lineId: 'portsmouth_cherbourg_1450', eventId: 'formigny_1450', at: 0 },
  { lineId: 'portsmouth_cherbourg_1450', eventId: 'formigny_1450', at: 1 },
];

export const LATE_MEDIEVAL_ROUND3_EVENTS: EraEvent[] = [
  halidon1333, formigny1450, towton1461,
];

export const LATE_MEDIEVAL_ROUND3_FIGURES: EraFigure[] = [
  edwardIv, dukeOfSomerset, thomasKyriell, arthurDeRichemont, jeanDeClermont, archibaldDouglas,
];

const towton1461Place: EraLine = {
  id: 'towton_1461_place',
  name: 'Lancastrian march from Tadcaster to the field at Towton',
  from: '1461-03-29',
  to: '1461-03-29',
  domain: 'land',
  mover: 'England',
  summary: 'The Lancastrian army came south from Tadcaster, and on 29 March 1461 the Yorkists defeated it between Towton and Saxton.',
  waypoints: [
    { name: 'Tadcaster', lat: 53.8852975, lng: -1.2595975 },
    { name: 'Towton', lat: 53.8498331, lng: -1.26347 },
    { name: 'Saxton', lat: 53.8254783, lng: -1.2770117 },
  ],
  sources: towton1461.sources,
};

const towton1461Links: EraLink[] = [
  { lineId: 'towton_1461_place', eventId: 'towton_1461', at: 0 },
  { lineId: 'towton_1461_place', eventId: 'towton_1461', at: 1 },
  { lineId: 'towton_1461_place', eventId: 'towton_1461', at: 2 },
];

const ferrybridgeTowton1461: EraLine = {
  id: 'ferrybridge_towton_1461',
  name: 'Yorkist march from Ferrybridge to Towton',
  from: '1461-03-29',
  to: '1461-03-29',
  domain: 'land',
  mover: 'England',
  summary:
    'The Yorkist army crossed the Aire at Ferrybridge and at Castleford, and on 29 March 1461 fought the Lancastrians at Towton.',
  waypoints: [
    { name: 'Ferrybridge', lat: 53.7106701, lng: -1.2751652 },
    { name: 'Castleford', lat: 53.7262305, lng: -1.3517218 },
    { name: 'Towton', lat: 53.8498331, lng: -1.26347 },
  ],
  sources: towton1461.sources,
};

const ferrybridgeTowton1461Links: EraLink[] = [
  { lineId: 'ferrybridge_towton_1461', eventId: 'towton_1461', at: 0 },
  { lineId: 'ferrybridge_towton_1461', eventId: 'towton_1461', at: 1 },
  { lineId: 'ferrybridge_towton_1461', eventId: 'towton_1461', at: 2 },
];

const nevillesCross1346: EraEvent = {
  id: "nevilles_cross_1346",
  date: "1346-10-17",
  precision: "day",
  title: "Battle of Neville’s Cross",
  kind: "battle",
  fronts: ["british_isles"],
  countries: ["England", "Scotland"],
  figures: ["david_ii", "ralph_neville", "henry_percy"],
  note: "The archbishop of York is William Zouche in the battle article and Walter de la Zouche in the British Battles narrative, which also places the muster at Richmond and a clash at Ferryhill. Strengths are given as 12,000 Scots against 6,000–7,000 English, and elsewhere as about 10,000 against about 6,000. Scottish dead are put at 1,000–3,000, with David II among the prisoners. He was the son of Robert the Bruce.",
  levels: {
    primary: {
      cause: "David II led a Scottish invasion into northern England while Ralph Neville stood among the leaders gathered to stop him.",
      what: "On 17 October 1346 the English destroyed that invasion at Neville’s Cross and took the king of Scots prisoner.",
      consequence: "Scotland’s attack failed outside Durham. David II remained a captive, and the northern English force held the field.",
    },
    secondary: {
      cause: "Percy and Neville, commanders of the border, shared the watch with the Archbishop of York, warden of the Eastern March. Spies had already warned them. A northern assembly formed at Richmond in Yorkshire, about four thousand from the border counties, while some three thousand more Yorkshiremen were still marching up from the south of the shire.",
      what: "The archbishop did not wait. He shifted the array from Richmond to Barnard Castle, formed three divisions, and pushed on towards Durham. On the day itself William Douglas, raiding south of the city with a small party, met two English divisions at Ferryhill and was driven in with heavy loss. Longbowmen were thick in the English ranks, twelve hundred of them raised in Lancashire. Moray was killed and Douglas of Liddesdale taken.",
      consequence: "David, son of Robert the Bruce, fell into English hands, and other Scottish leaders fell with him. The kingdom he left behind was stripped of its war leadership for years. English losses were light beside a Scottish toll running, in one reckoning, from one thousand to three thousand dead, with many more captured.",
    },
    university: {
      cause: "The October invasion sits on the same campaign spine as Crécy, a reminder that the northern war and the French war were politically coupled even when the English king was not personally on the Wear. David’s plunge south was the act of a sovereign, not a border reiver, and it presumed that a depleted northern shire could be broken before reinforcements matured. Intelligence in Percy’s and Neville’s hands shows the defence was not an improvised posse but a watched frontier with its own officers.",
      what: "Naming the prelate is a small but real crack in the record. One tradition calls him William Zouche. Another, describing the same office, calls him Walter de la Zouche. The military role is stable even if the baptismal name is not: he mustered men, divided them, and advanced. Paper strengths hover around twelve thousand invaders against six or seven thousand defenders, or about ten thousand against about six thousand. The gap is too narrow to change the story of an outnumbered local victory, and too wide to pretend the rolls are exact.",
      consequence: "Capture of a king outweighed the ordinary arithmetic of a border fight. John Randolph, Earl of Moray, dead, and William Douglas, Lord of Liddesdale, a prisoner, joined David in a single catastrophe of leadership. Subsequent years of Scottish weakness follow from that decapitation more than from any annexation of territory. The field itself, half a mile west of Durham, remained a local marker. The strategic prize was the person of the king, held while the French war continued.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Neville%27s_Cross",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-nevilles-cross/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A northern monarch marched south. Local lords stood ready near a city.",
    what: "Those lords beat his fighters and seized the monarch himself.",
    consequence: "The raid collapsed. The seized monarch stayed a captive while the lords kept the ground.",
  },
};

const barnet1471: EraEvent = {
  id: "barnet_1471",
  date: "1471-04-14",
  precision: "day",
  title: "Battle of Barnet",
  kind: "battle",
  fronts: ["british_isles"],
  countries: ["England"],
  figures: ["earl_of_warwick"],
  note: "One account calls 14 April Easter Day. The other says Edward left London on Easter Saturday and reached Barnet that evening. One says Yorkist soldiers killed Warwick while he retreated. The other says he was killed trying to reach his horse. One calls him the kingmaker. Troop numbers differ, and Lord Montagu’s death is in one account.",
  levels: {
    primary: {
      cause: "In the Wars of the Roses the Earl of Warwick led a Lancastrian army against King Edward IV near Barnet.",
      what: "On 14 April 1471 the armies clashed in thick fog at Barnet, north of London, and Edward IV’s Yorkists defeated the Earl of Warwick.",
      consequence: "The Yorkists won decisively. The Earl of Warwick was killed, and Edward IV’s army held the field.",
    },
    secondary: {
      cause: "Warwick had stood with Edward IV and then turned to Lancaster during the Wars of the Roses. He brought an army against the king who had come back to England. One page calls him the kingmaker and a former ally. The other says he changed sides after the king’s secret marriage and his policy. Richard, Duke of Gloucester, was with Edward. The cause they share is Warwick’s Lancastrian army facing Edward IV near Barnet, north of London.",
      what: "Both pages date the fighting to 14 April 1471 and place it at Barnet in Hertfordshire, north of London. Edward IV commanded the Yorkists. The Earl of Warwick commanded the Lancastrians. Fog lay over the ground. One page says the hosts clashed in a thick fog at dawn. The other says guns fired in the night did little because of the fog, the Yorkist camp being closer than the gunners had reckoned. The shared action is that day’s battle in the fog, closed by Edward’s defeat of Warwick.",
      consequence: "The Yorkist success was decisive, and Warwick was killed. One page says Yorkist soldiers killed him while he retreated. The other says he died trying to reach his horse. The manner is not the same, so this result keeps the death and not a chosen blow. A further fight at Tewkesbury is used by one page to explain the throne, and it is not repeated as Barnet’s own result. What remains is the Yorkist victory and Warwick dead on the field.",
    },
    university: {
      cause: "Each narrative sets 14 April 1471 inside the Wars of the Roses, with Edward IV at the head of the Yorkist host and the Earl of Warwick at the head of the Lancastrian host. One narrative calls the Sunday Easter Day and the place a small Hertfordshire town north of London. The other has the king leave London on Easter Saturday and reach Barnet that evening, so the feast-word is not fixed to a single sentence. Richard, Duke of Gloucester, is named beside Edward in each narrative, and one adds that this brother later reigned as Richard III. Counts of men differ and are omitted. The cause the narratives allow is the armed meeting itself, Warwick against the king who had returned.",
      what: "Fog belongs to both narratives, but not to the same hour. One describes a dawn clash in thick fog after the armies had drawn close in the dark. The other describes a night bombardment that failed, the fog and a nearer Yorkist camp spoiling the aim. Oxford, Hastings, Somerset and Exeter are named in the arrays, yet the two lists are not the same roster, so no full order of battle is stated. Easter wording and any clock of the first shot stay out for the same reason. The course supported here is the fight at Barnet on 14 April 1471 and Edward IV’s defeat of Warwick’s army.",
      consequence: "Both narratives end the day as a decisive Yorkist victory and record Warwick’s death. They do not record it alike. Soldiers of the winning side, striking him in the retreat, are one version. A death while he tried to reach his horse, with Lord Montagu also slain, is the other. Montagu, the horse, and the retreat are therefore left out of the result, and only the killing of Warwick remains. One narrative then ties the throne to a later victory at Tewkesbury. That sequel is a different battle. The result stated for Barnet is narrower: the Yorkists won, and the earl who had led the Lancastrians was killed.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Barnet",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-barnet/",
      publisher: "British Battles",
    },
  ],
};

const tewkesbury1471: EraEvent = {
  id: "tewkesbury_1471",
  date: "1471-05-04",
  precision: "day",
  title: "Battle of Tewkesbury",
  kind: "battle",
  fronts: ["british_isles"],
  countries: ["England"],
  figures: ["edward_prince_of_wales", "margaret_of_anjou"],
  note: "The British Battles fact line prints 4 May 1461. The heading of that page, and the Wikipedia page, print 4 May 1471. One account says the prince was killed during the battle or executed afterwards. The other gives a tradition that he was captured and stabbed, and a report that he died in the fighting. One account calls Henry VI’s death murder in the Tower. The other says he was likely murdered, and that the official cause was melancholy. Margaret’s landing at Weymouth is in one account. Troop numbers differ.",
  levels: {
    primary: {
      cause: "In the Wars of the Roses King Edward IV led the Yorkists against a Lancastrian army that included Edward, Prince of Wales.",
      what: "On 4 May 1471 Edward IV’s army defeated the Lancastrians at Tewkesbury, and the Prince of Wales died.",
      consequence: "The Yorkist victory was decisive. Queen Margaret of Anjou was captured, and King Henry VI died soon afterwards in the Tower.",
    },
    secondary: {
      cause: "After Barnet, Queen Margaret of Anjou and the Lancastrian lords still had an army in the field, and Edward IV marched to meet it. The prince with that army was Edward, Prince of Wales, son of Henry VI. One page sets the ground at Tewkesbury in Gloucestershire on the Severn. The other sets it at Tewkesbury in Gloucestershire. The cause they share is Edward IV’s pursuit of that Lancastrian army to Tewkesbury in the Wars of the Roses.",
      what: "Both pages place a decisive battle at Tewkesbury on 4 May 1471, and both treat the year 1471 as the year of the heading and the narrative. Edward IV commanded the Yorkists and completely defeated the Lancastrians. Edward, Prince of Wales, died. One page says he was killed in the battle or executed afterwards. The other repeats a tradition that he was captured and stabbed, and also a report that he died in the fighting. The shared action is the Yorkist victory that day and the prince’s death.",
      consequence: "Margaret of Anjou was captured after the defeat. Henry VI, already a prisoner, died in the Tower soon afterwards. One page calls that death murder. The other says he was likely murdered, while an official account blamed melancholy, and it also names the Tower. The manner is not one agreed sentence, so the result keeps the death in the Tower and not a verdict. The shared result is the Yorkist win, the prince dead, Margaret a captive, and Henry VI dead in the Tower.",
    },
    university: {
      cause: "The campaign sits in the Wars of the Roses, after Warwick’s defeat, with Margaret of Anjou and a Lancastrian army still to be fought. Edward IV is the Yorkist king in each narrative. Edward, Prince of Wales, is named with the Lancastrian side, and one narrative calls his leadership nominal beside the Duke of Somerset, Lord Wenlock and the Earl of Devonshire. The other names those lords with him as well. A fact line on one page prints 4 May 1461, while the same page’s heading, and the other page throughout, print 4 May 1471. The stray year is recorded and not used. The cause kept is Edward’s march against that Lancastrian army at Tewkesbury.",
      what: "The day used here is 4 May 1471, the date on which the narratives agree once the single fact-line year is set aside. Tewkesbury in Gloucestershire is the place. One narrative adds the River Severn and the nearness of Wales. The other describes a position south of the town, with the Avon and the Severn in rear. Those river details are richer than the shared sentence, so the action stays with the town and the day. Edward IV’s army won. The Prince of Wales died, whether in the press of the fight or by execution after capture: the pages do not choose one manner between them. That death, and the Yorkist victory, are the action both support.",
      consequence: "Margaret of Anjou passed into Yorkist hands after the battle. One narrative shows her captured and names the picture of that capture. The other has the captive queen beside Edward when he entered London. The chariot and the day of that entry are in a single narrative, so they are not the result. Henry VI died in the Tower shortly after the field. One narrative states murder. The other says the death was likely murder, gives melancholy as the official cause, and in a later sentence has him die in the Tower that night. Because the manner is hedged on one side and plain on the other, this result says only that he died there soon afterwards. The result they share is the decisive Yorkist victory, the prince dead, Margaret captured, and Henry VI dead in the Tower.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tewkesbury",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-tewkesbury/",
      publisher: "British Battles",
    },
  ],
};

const earlOfWarwick: EraFigure = {
  id: "earl_of_warwick",
  name: "Earl of Warwick",
  role: "commander",
  country: "England",
  allegiance: "Lancaster",
  note: "One account calls him Warwick the Kingmaker. The other calls him Richard Neville, Earl of Warwick. One says Yorkist soldiers killed him while he retreated. The other says he was killed trying to reach his horse.",
  bio: {
    primary: "On 14 April 1471 the Earl of Warwick led the Lancastrian army at Barnet, was defeated by Edward IV, and was killed.",
    secondary: "The Earl of Warwick commanded the Lancastrians at Barnet in the Wars of the Roses. One page calls him the kingmaker and Edward’s former ally. The other gives him the name Richard Neville and says he had left the Yorkist cause. On 14 April 1471 his army met Edward IV north of London, in fog, and was beaten. He was killed. One page says Yorkist soldiers killed him as he retreated. The other says he died trying to reach his horse. This life is his command that day, the defeat, and his death.",
    university: "Warwick is the Lancastrian commander both narratives set against Edward IV at Barnet on 14 April 1471. One styles him the kingmaker and a man who had once been the king’s ally. The other calls him Richard Neville, Earl of Warwick, and traces his breach with Edward to marriage and policy before the return from exile. Those paths into the battle are not one story, so the life does not pick a single motive. Fog is present in each narrative. The Yorkists won. Warwick was killed, either by soldiers in the retreat or while making for his horse, and the two manners are left unresolved. Richard, Duke of Gloucester, is named on the king’s side and is not this life. What remains is the earl who led the Lancastrians at Barnet and died in their defeat.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Barnet",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-barnet/",
      publisher: "British Battles",
    },
  ],
};

const edwardPrinceOfWales: EraFigure = {
  id: "edward_prince_of_wales",
  name: "Edward, Prince of Wales",
  role: "commander",
  country: "England",
  allegiance: "Lancaster",
  note: "One account says he was killed during the battle or executed after it. The other gives a tradition that he was captured and stabbed, and a report that he died in the fighting. A fact line on one page prints 4 May 1461. The heading of that page, and the other page, print 4 May 1471.",
  bio: {
    primary: "On 4 May 1471 Edward, Prince of Wales, was with the Lancastrian army at Tewkesbury, and he died when Edward IV won.",
    secondary: "Edward, Prince of Wales, was the Lancastrian heir, son of Henry VI, at Tewkesbury in the Wars of the Roses. On 4 May 1471 King Edward IV defeated that army. The prince died. One page says he was killed during the battle or executed after it. The other tells a tradition that he was captured and stabbed, and another report that he died in the fighting. A fact line on one page prints 1461, while the narrative uses 1471. This life keeps 4 May 1471, his place with the Lancastrians, and his death.",
    university: "The prince named with the Lancastrian army at Tewkesbury is Edward, Prince of Wales, son of Henry VI and Margaret of Anjou. Both narratives put him at the battle that Edward IV won. One calls his command nominal and sets Somerset, Wenlock and Devonshire over the divisions. The other names him among the Lancastrian leaders who were killed in the battle or executed afterwards. A single fact line prints 4 May 1461, against 4 May 1471 in the heading of that same page and throughout the other. The life uses 1471. How he died is not a shared sentence: the press of battle, a later execution, or a stabbing after capture all appear. The life therefore says he died, and it does not choose the blow. His part is the heir who stood with Lancaster at Tewkesbury and did not survive the defeat.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tewkesbury",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-tewkesbury/",
      publisher: "British Battles",
    },
  ],
};

const margaretOfAnjou: EraFigure = {
  id: "margaret_of_anjou",
  name: "Margaret of Anjou",
  role: "ruler",
  country: "England",
  allegiance: "Lancaster",
  note: "One account has her land at Weymouth. The other has her sail from France and later enter London as a captive. Both say she was captured after the Yorkist victory.",
  bio: {
    primary: "Queen Margaret of Anjou was with the Lancastrian cause at Tewkesbury, and after Edward IV’s victory on 4 May 1471 she was captured.",
    secondary: "Margaret of Anjou was queen to Henry VI and with the Lancastrian army that Edward IV defeated at Tewkesbury on 4 May 1471. Her son, Edward, Prince of Wales, died there. She was captured after the battle. One page shows that capture in the account of the campaign. The other says the captive queen was beside Edward when he later passed through London. The port where she landed, and the day of the London entry, are not told in both. This life is her place with that army and her capture after the Yorkist victory.",
    university: "Margaret of Anjou is the Lancastrian queen both narratives attach to the Tewkesbury campaign. One has her land at Weymouth after Barnet, gather men, and march with Somerset. The other has her sail from France, hear of Barnet, and stay with the army that Edward IV then beat. A harbour and a night’s lodging appear in a single narrative, so they are not the life. On 4 May 1471 the Yorkists won at Tewkesbury and her son, the Prince of Wales, died. Margaret was taken. One narrative labels the capture itself. The other shows her a captive at Edward’s side in London, without making that procession the only proof. Henry VI’s death in the Tower is a separate end and is not retold as hers. Her part is the queen who stood with the Lancastrian army and was captured after its defeat.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tewkesbury",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-tewkesbury/",
      publisher: "British Battles",
    },
  ],
};

const davidIi: EraFigure = {
  id: "david_ii",
  name: "David II",
  role: "ruler",
  country: "Scotland",
  allegiance: "Scotland",
  note: "One account calls him the son of Robert the Bruce. The other does not. One calls the war the Second War of Scottish Independence. Troop numbers differ. A story that he was found under a bridge is in one account.",
  bio: {
    primary: "On 17 October 1346 King David II led a Scottish army to Durham, was defeated at Neville’s Cross, and was captured.",
    secondary: "David II was king of Scots. He invaded northern England and fought at Neville’s Cross, by Durham, on 17 October 1346. Ralph Neville was among the English commanders, with Henry Percy also named. The English defeated David’s army and captured him. One page calls him the son of Robert the Bruce. The other does not use that parentage in the same sentence. Troop numbers differ. This life is the king who invaded, lost at Durham, and was taken prisoner.",
    university: "The Scottish king at Neville’s Cross is David II. Both narratives date his defeat to 17 October 1346 and place it at Durham, and both say he was captured. One calls the field Neville’s Cross, just west of the city, and the war a second war of independence. The other says Durham in the north of England and calls him, in that telling alone, the son of Robert the Bruce. The numeral and the parentage are therefore not part of the life. Ralph Neville and Henry Percy are the English names the pages share. A story of the king found under a bridge, a long imprisonment, and a ransom belong to single narratives and are omitted. What remains is the king who led the invasion, lost the battle, and passed into English hands.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Neville%27s_Cross",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-nevilles-cross/",
      publisher: "British Battles",
    },
  ],
};

const ralphNeville: EraFigure = {
  id: "ralph_neville",
  name: "Ralph Neville",
  role: "commander",
  country: "England",
  allegiance: "England",
  note: "One account says he led the English army and calls him Lord Neville. The other names him with Henry Percy and the archbishop of York. The archbishop is William Zouche in one account and Walter de la Zouche in the other.",
  bio: {
    primary: "On 17 October 1346 Ralph Neville was an English commander at Neville’s Cross, where David II was defeated and captured.",
    secondary: "Ralph Neville commanded on the English side at Neville’s Cross, near Durham, on 17 October 1346. King David II had invaded with a Scottish army. One page says Neville led the English. The other names him with Henry Percy and the archbishop of York. The archbishop is not given the same personal name on both pages. The English won, and David was captured. This life is Neville’s command in that victory, not a list of every officer beside him.",
    university: "Ralph Neville is the English captain both narratives name at the fight by Durham on 17 October 1346. One narrative says he led the army and calls him Lord Neville. The other sets him with Henry Percy and with an archbishop of York, William in one spelling and Walter in the other, so the archbishop’s name is not fixed and is left out. David II, king of Scots, was defeated and captured. A cross built to mark the day is told once and is not this life. Nor is any total of men, the figures being unlike. Neville’s part is the command he held when the English broke David’s invasion and took the king.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Neville%27s_Cross",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-nevilles-cross/",
      publisher: "British Battles",
    },
  ],
};

const henryPercy: EraFigure = {
  id: "henry_percy",
  name: "Henry Percy",
  role: "commander",
  country: "England",
  allegiance: "England",
  note: "One account calls him Lord Henry Percy. The other says Henry Percy. Both name him with Ralph Neville among the English commanders.",
  bio: {
    primary: "Henry Percy was an English commander at Neville’s Cross on 17 October 1346, when David II was defeated and captured.",
    secondary: "Henry Percy is named with Ralph Neville among the English commanders at Neville’s Cross, by Durham, on 17 October 1346. One page calls him Lord Henry Percy. The other says Henry Percy. David II’s Scottish army was defeated and the king was captured. The archbishop of York is also listed, under personal names that do not match, so he is not part of this life. Percy’s life here is that shared command in the English victory.",
    university: "Both narratives of Neville’s Cross include Henry Percy on the English side with Ralph Neville. One styles him Lord Henry Percy in the list of captains. The other writes Henry Percy beside Neville and the archbishop of York. The battle they describe is 17 October 1346 at Durham, a defeat of King David II and his capture. Percy is not given a separate exploit that both pages tell, so this life does not invent one. It keeps the office they do share: he was one of the English commanders when the invasion failed and the king of Scots was taken. Strengths, the archbishop’s disputed personal name, and any later ransom stay out.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Neville%27s_Cross",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-nevilles-cross/",
      publisher: "British Battles",
    },
  ],
};

const saintLoFormigny1450: EraLine = {
  id: 'saint_lo_formigny_1450',
  name: 'French march from Saint-Lô to Formigny',
  from: '1450-04-14',
  to: '1450-04-15',
  domain: 'land',
  mover: 'France',
  summary: 'Arthur de Richemont, Constable of France, reached Saint-Lô and marched on to Formigny, where the French defeated Sir Thomas Kyriell on 15 April 1450.',
  waypoints: [
    { name: 'Saint-Lô', lat: 49.115808, lng: -1.0909278 },
    { name: 'Formigny', lat: 49.3326678, lng: -0.8925427 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Formigny', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-formigny/', publisher: 'British Battles' },
  ],
};

export const saintVaastCrecy1346: EraLine = {
  id: 'saint_vaast_crecy_1346',
  name: 'English chevauchée from Saint-Vaast-la-Hougue to Crécy',
  from: '1346-08-26',
  to: '1346-08-26',
  domain: 'land',
  mover: 'England',
  summary: 'Edward III’s English army landed at Saint-Vaast-la-Hougue, took Caen, reached Poissy on the Seine, and on 26 August 1346 defeated the French at Crécy-en-Ponthieu.',
  waypoints: [
    { name: 'Saint-Vaast-la-Hougue', lat: 49.5877016, lng: -1.2662184 },
    { name: 'Caen', lat: 49.1813403, lng: -0.3635615 },
    { name: 'Poissy', lat: 48.9274192, lng: 2.0426301 },
    { name: 'Crécy-en-Ponthieu', lat: 50.2521463, lng: 1.8840662 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cr%C3%A9cy', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-crecy/', publisher: 'British Battles' },
  ],
};

export const harfleurAzincourt1415: EraLine = {
  id: 'harfleur_azincourt_1415',
  name: 'English march from Harfleur to Azincourt',
  from: '1415-10-25',
  to: '1415-10-25',
  domain: 'land',
  mover: 'England',
  summary: 'Henry V’s English army marched from Harfleur towards Calais and on 25 October 1415 defeated the French at Azincourt.',
  waypoints: [
    { name: 'Harfleur', lat: 49.5075158, lng: 0.200141 },
    { name: 'Azincourt', lat: 50.4632937, lng: 2.1284519 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Agincourt', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-agincourt/', publisher: 'British Battles' },
  ],
};


const andrewTrollope: EraFigure = {
  id: "andrew_trollope",
  name: "Sir Andrew Trollope",
  role: "commander",
  country: "England",
  allegiance: "Lancaster",
  note: "One account says he fell in battle. The other says he was killed, and names other knights with him. One account adds an earlier career in Calais and a change of side. The other does not.",
  bio: {
    primary: "On 29 March 1461 Sir Andrew Trollope served with the Lancastrian army at Towton, and he was killed when the Yorkists won.",
    secondary: "Sir Andrew Trollope was an officer of the Duke of Somerset’s Lancastrian army at Towton, in the Wars of the Roses. The Earl of Northumberland is named beside him. On 29 March 1461, Palm Sunday, the armies fought for ten hours in the snow, and Edward, Earl of March, won. Trollope was killed. One account says he fell in battle. The other lists him among the Lancastrian knights who were killed. This life is that place in the army and that death.",
    university: "Both narratives of Towton put Sir Andrew Trollope on the Lancastrian side on 29 March 1461. One calls him an experienced commander who had served in Calais and then changed sides, a career the other does not tell, so the earlier service stays out. What they share is his place with the Duke of Somerset’s army, beside the Earl of Northumberland, and his death in the defeat. The day was Palm Sunday. Snow fell, and the fighting lasted ten hours, in Yorkshire. One narrative says he fell in battle. The other says he was killed, with other named knights. No strength is repeated, because the figures differ. His life here is the Lancastrian officer who fought at Towton and did not survive the Yorkist victory.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Towton",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-towton/",
      publisher: "British Battles",
    },
  ],
};

const earlOfNorthumberland: EraFigure = {
  id: "earl_of_northumberland",
  name: "Earl of Northumberland",
  role: "commander",
  country: "England",
  allegiance: "Lancaster",
  note: "One account says he fell in battle. The other says he died of his wounds. One account prints the name Henry Percy. The other does not. He is not the Henry Percy named at Neville’s Cross in 1346.",
  bio: {
    primary: "On 29 March 1461 the Earl of Northumberland served with the Lancastrian army at Towton, and he died in the Yorkist victory.",
    secondary: "The Earl of Northumberland was a Lancastrian commander under the Duke of Somerset at Towton, named with Sir Andrew Trollope. On 29 March 1461, Palm Sunday, Edward, Earl of March, defeated that army after ten hours in the snow. Northumberland died. One account says he fell in battle. The other says he died of his wounds. The manner is not the same, so this life keeps the death and not a single verb for it.",
    university: "Readers meet this earl on the losing side of a Yorkshire fight dated 29 March 1461. Each narrative gives him a command in the Lancastrian host and records that he did not live past the defeat. They do not describe the end alike. A shorter telling groups him with lords who fell during the fighting. A longer telling says the wounds killed him afterwards, while other nobles were cut down on the spot. The life therefore stops at his death and refuses to pick one of those endings. Henry Percy is a personal name printed once, so the title is what this life uses. What remains is the earl who took the Lancastrian side that day and died because his side lost.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Towton",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/wars-of-the-roses/battle-of-towton/",
      publisher: "British Battles",
    },
  ],
};

export const bannockburnPlace: EraLine = {
  id: "bannockburn_1314_place",
  name: "Berwick-upon-Tweed to Bannockburn",
  from: "1314-05",
  to: "1314-06-24",
  domain: "land",
  routeKind: "march",
  mover: "England",
  summary: "Edward II mustered his English army at Berwick-upon-Tweed in May 1314, reached Falkirk on 22 June, and was defeated by Robert the Bruce at Bannockburn on 23 and 24 June.",
  waypoints: [
    { name: "Berwick-upon-Tweed", lat: 55.7692442, lng: -2.0026472 },
    { name: "Falkirk", lat: 55.9991959, lng: -3.7843760 },
    { name: "Bannockburn", lat: 56.0908921, lng: -3.9132272 },
  ],
  sources: [
    { url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-bannockburn/", publisher: "British Battles" },
    { url: "https://www.battlefieldstrust.com/resource-centre/battleview.asp?BattleFieldId=57", publisher: "UK Battlefields Trust" },
  ],
};

const bannockburnDunbarBerwick1314: EraLine = {
  id: "bannockburn_dunbar_berwick_1314",
  name: "Edward II’s flight from Bannockburn to Berwick-upon-Tweed",
  from: "1314-06-24",
  to: "1314-06-24",
  domain: "land",
  routeKind: "march",
  mover: "England",
  summary: "After his defeat at Bannockburn on 24 June 1314, King Edward II fled to Dunbar and took a boat from there to Berwick-upon-Tweed.",
  waypoints: [
    { name: "Bannockburn", lat: 56.0908921, lng: -3.9132272 },
    { name: "Dunbar", lat: 56.0021385, lng: -2.5158237 },
    { name: "Berwick-upon-Tweed", lat: 55.7692442, lng: -2.0026472 },
  ],
  sources: [
    { url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-bannockburn/", publisher: "British Battles" },
    { url: "https://portal.historicenvironment.scot/designation/BTL4", publisher: "Historic Environment Scotland" },
  ],
};

export const castillon1453Place: EraLine = {
  id: "castillon_1453_place",
  name: "English relief march from Bordeaux to Castillon",
  from: "1453-07-16",
  to: "1453-07-17",
  domain: "land",
  mover: "England",
  summary:
    "On 16 July 1453 John Talbot marched his Anglo-Gascon army out of Bordeaux through Libourne to raise the French siege of Castillon, and was defeated there the next day.",
  waypoints: [
    { name: "Bordeaux", lat: 44.841225, lng: -0.5800364 },
    { name: "Libourne", lat: 44.9133742, lng: -0.2427217 },
    { name: "Castillon-la-Bataille", lat: 44.8533324, lng: -0.0450873 },
  ],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Castillon", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-castillon/", publisher: "British Battles" },
  ],
};

const halidonPlace: EraLine = {
  id: "halidon_hill_1333_place",
  name: "English move from Berwick to Halidon Hill",
  from: "1333-07-19",
  to: "1333-07-19",
  domain: "land",
  mover: "England",
  summary: "Edward III’s English army, besieging Berwick-upon-Tweed, took position on Halidon Hill and defeated Sir Archibald Douglas there on 19 July 1333.",
  waypoints: [
    { name: "Berwick-upon-Tweed", lat: 55.7692442, lng: -2.0026472 },
    { name: "Halidon Hill", lat: 55.7869057, lng: -2.0513887 },
  ],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Halidon_Hill", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-halidon-hill/", publisher: "British Battles" },
  ],
};

const nevillesCrossPlace: EraLine = {
  id: "nevilles_cross_1346_place",
  name: "Scottish march from Carlisle to Neville’s Cross",
  from: "1346-10-17",
  to: "1346-10-17",
  domain: "land",
  mover: "Scotland",
  summary: "King David II’s Scottish army spared Carlisle for an indemnity, halted at Hexham, and was defeated at Neville’s Cross, by Durham, on 17 October 1346.",
  waypoints: [
    { name: "Carlisle", lat: 54.8948478, lng: -2.9362311 },
    { name: "Hexham", lat: 54.9714780, lng: -2.1017927 },
    { name: "Neville’s Cross", lat: 54.7720023, lng: -1.5941791 },
  ],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Neville%27s_Cross", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/scottish-war-of-independence/battle-of-nevilles-cross/", publisher: "British Battles" },
  ],
};

const richmondNevillesCross1346: EraLine = {
  id: 'richmond_nevilles_cross_1346',
  name: 'English march from Richmond to Neville’s Cross',
  from: '1346-10-17',
  to: '1346-10-17',
  domain: 'land',
  mover: 'England',
  summary:
    'An English army assembled at Richmond, marched by Barnard Castle, and on 17 October 1346 met the Scots at Neville’s Cross.',
  waypoints: [
    { name: 'Richmond', lat: 54.4030680, lng: -1.7374542 },
    { name: 'Barnard Castle', lat: 54.5448091, lng: -1.9246420 },
    { name: 'Neville’s Cross', lat: 54.7720023, lng: -1.5941791 },
  ],
  sources: nevillesCross1346.sources,
};

const richmondNevillesCross1346Links: EraLink[] = [
  { lineId: 'richmond_nevilles_cross_1346', eventId: 'nevilles_cross_1346', at: 0 },
  { lineId: 'richmond_nevilles_cross_1346', eventId: 'nevilles_cross_1346', at: 1 },
  { lineId: 'richmond_nevilles_cross_1346', eventId: 'nevilles_cross_1346', at: 2 },
];

export const LATE_MEDIEVAL_OPENING_BATTLE_LINKS: EraLink[] = [
  { lineId: 'bannockburn_1314_place', eventId: 'bannockburn_1314', at: 0 },
  { lineId: 'bannockburn_1314_place', eventId: 'bannockburn_1314', at: 1 },
  { lineId: 'bannockburn_1314_place', eventId: 'bannockburn_1314', at: 2 },
  { lineId: 'bannockburn_dunbar_berwick_1314', eventId: 'bannockburn_1314', at: 0 },
  { lineId: 'bannockburn_dunbar_berwick_1314', eventId: 'bannockburn_1314', at: 1 },
  { lineId: 'bannockburn_dunbar_berwick_1314', eventId: 'bannockburn_1314', at: 2 },
  { lineId: 'saint_vaast_crecy_1346', eventId: 'crecy_1346', at: 0 },
  { lineId: 'saint_vaast_crecy_1346', eventId: 'crecy_1346', at: 1 },
  { lineId: 'saint_vaast_crecy_1346', eventId: 'crecy_1346', at: 2 },
  { lineId: 'saint_vaast_crecy_1346', eventId: 'crecy_1346', at: 3 },
  { lineId: 'harfleur_azincourt_1415', eventId: 'agincourt_1415', at: 0 },
  { lineId: 'harfleur_azincourt_1415', eventId: 'agincourt_1415', at: 1 },
];

export const castillon1453Links: EraLink[] = [
  { lineId: 'castillon_1453_place', eventId: 'castillon_1453', at: 0 },
  { lineId: 'castillon_1453_place', eventId: 'castillon_1453', at: 1 },
  { lineId: 'castillon_1453_place', eventId: 'castillon_1453', at: 2 },
];

const round4Links: EraLink[] = [
  { lineId: 'nevilles_cross_1346_place', eventId: 'nevilles_cross_1346', at: 0 },
  { lineId: 'nevilles_cross_1346_place', eventId: 'nevilles_cross_1346', at: 1 },
  { lineId: 'nevilles_cross_1346_place', eventId: 'nevilles_cross_1346', at: 2 },
];

export const LATE_MEDIEVAL_ROUND4_EVENTS: EraEvent[] = [
  nevillesCross1346, barnet1471, tewkesbury1471,
];

export const LATE_MEDIEVAL_ROUND4_FIGURES: EraFigure[] = [
  davidIi, ralphNeville, henryPercy, earlOfWarwick, edwardPrinceOfWales, margaretOfAnjou,
  andrewTrollope, earlOfNorthumberland,
];

const tewkesbury1471Place: EraLine = {
  id: 'tewkesbury_1471_place',
  name: 'Lancastrian march from Bristol to Tewkesbury',
  from: '1471-05-04',
  to: '1471-05-04',
  domain: 'land',
  mover: 'England',
  summary: 'Margaret’s Lancastrian army left Bristol, was refused the crossing at Gloucester, and was defeated at Tewkesbury on 4 May 1471.',
  waypoints: [
    { name: 'Bristol', lat: 51.4538022, lng: -2.5972985 },
    { name: 'Gloucester', lat: 51.8653705, lng: -2.2458192 },
    { name: 'Tewkesbury', lat: 51.9937857, lng: -2.1549574 },
  ],
  sources: tewkesbury1471.sources,
};

const tewkesbury1471Links: EraLink[] = [
  { lineId: 'tewkesbury_1471_place', eventId: 'tewkesbury_1471', at: 0 },
  { lineId: 'tewkesbury_1471_place', eventId: 'tewkesbury_1471', at: 1 },
  { lineId: 'tewkesbury_1471_place', eventId: 'tewkesbury_1471', at: 2 },
];

const barnet1471Place: EraLine = {
  id: 'barnet_1471_place',
  name: 'Edward IV’s march from London to Barnet',
  from: '1471-04-14',
  to: '1471-04-14',
  domain: 'land',
  mover: 'England',
  summary: 'Edward IV entered London and on 14 April 1471 defeated the Earl of Warwick at Barnet.',
  waypoints: [
    { name: 'London', lat: 51.5156177, lng: -0.0919983 },
    { name: 'Chipping Barnet', lat: 51.65309, lng: -0.2002261 },
  ],
  sources: barnet1471.sources,
};

const barnet1471Links: EraLink[] = [
  { lineId: 'barnet_1471_place', eventId: 'barnet_1471', at: 0 },
  { lineId: 'barnet_1471_place', eventId: 'barnet_1471', at: 1 },
];

const windsorTewkesbury1471: EraLine = {
  id: 'windsor_tewkesbury_1471',
  name: 'Edward IV’s march from Windsor to Tewkesbury',
  from: '1471-05-04',
  to: '1471-05-04',
  domain: 'land',
  mover: 'England',
  summary: 'Edward IV’s army left Windsor and on 4 May 1471 defeated the Lancastrians at Tewkesbury.',
  waypoints: [
    { name: 'Windsor', lat: 51.4800285, lng: -0.6125716 },
    { name: 'Tewkesbury', lat: 51.9937857, lng: -2.1549574 },
  ],
  sources: tewkesbury1471.sources,
};

const windsorTewkesbury1471Links: EraLink[] = [
  { lineId: 'windsor_tewkesbury_1471', eventId: 'tewkesbury_1471', at: 0 },
  { lineId: 'windsor_tewkesbury_1471', eventId: 'tewkesbury_1471', at: 1 },
];

export const LATE_MEDIEVAL_OPENING_BATTLE_LINES: EraLine[] = [
  bannockburnPlace,
  bannockburnDunbarBerwick1314,
  saintVaastCrecy1346,
  harfleurAzincourt1415,
];

const bamburghHalidon1333: EraLine = {
  id: 'bamburgh_halidon_1333',
  name: 'Scottish march from Bamburgh to Halidon Hill',
  from: '1333-07-19',
  to: '1333-07-19',
  domain: 'land',
  routeKind: 'march',
  mover: 'Scotland',
  summary:
    'Douglas marched to Bamburgh, then brought the Scottish army to Halidon Hill, where Edward III defeated the Scots on 19 July 1333.',
  waypoints: [
    { name: 'Bamburgh', lat: 55.6074722, lng: -1.7141346 },
    { name: 'Halidon Hill', lat: 55.7869057, lng: -2.0513887 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Halidon_Hill', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/scottish-war-of-independence/battle-of-halidon-hill/', publisher: 'British Battles' },
  ],
};

const bamburghHalidon1333Links: EraLink[] = [
  { lineId: 'bamburgh_halidon_1333', eventId: 'halidon_hill_1333', at: 0 },
  { lineId: 'bamburgh_halidon_1333', eventId: 'halidon_hill_1333', at: 1 },
];

export const LATE_MEDIEVAL_ROUND3_LINES: EraLine[] = [
  halidonPlace,
  bamburghHalidon1333,
  valognesFormigny1450,
  saintLoFormigny1450,
  portsmouthCherbourg1450,
  towton1461Place,
  ferrybridgeTowton1461,
];

export const LATE_MEDIEVAL_ROUND3_LINKS: EraLink[] = [
  { lineId: 'halidon_hill_1333_place', eventId: 'halidon_hill_1333', at: 0 },
  { lineId: 'halidon_hill_1333_place', eventId: 'halidon_hill_1333', at: 1 },
  ...bamburghHalidon1333Links,
  ...valognesFormignyLinks,
  { lineId: 'saint_lo_formigny_1450', eventId: 'formigny_1450', at: 0 },
  { lineId: 'saint_lo_formigny_1450', eventId: 'formigny_1450', at: 1 },
  ...portsmouthCherbourg1450Links,
  ...towton1461Links,
  ...ferrybridgeTowton1461Links,
];

export const LATE_MEDIEVAL_ROUND4_LINES: EraLine[] = [
  nevillesCrossPlace,
  richmondNevillesCross1346,
  tewkesbury1471Place,
  windsorTewkesbury1471,
  barnet1471Place,
];

export const LATE_MEDIEVAL_ROUND4_LINKS: EraLink[] = [
  ...round4Links,
  ...richmondNevillesCross1346Links,
  ...tewkesbury1471Links,
  ...windsorTewkesbury1471Links,
  ...barnet1471Links,
];

export const ankara1402Place: EraLine = {
  id: 'ankara_1402_place',
  name: 'Timur’s march from Sivas to Ankara',
  from: '1400',
  to: '1402-07',
  domain: 'land',
  mover: 'Timurid Empire',
  summary: 'Timur took Sivas, and in July 1402 his army defeated Bayezid I at Ankara.',
  waypoints: [
    { name: 'Sivas', lat: 39.7503574, lng: 37.0145173 },
    { name: 'Ankara', lat: 39.9207759, lng: 32.8540497 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ankara', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20161012002735/https://www.britannica.com/event/Battle-of-Ankara',
      publisher: 'Britannica',
    },
  ],
};

export const ankara1402Links: EraLink[] = [
  { lineId: 'ankara_1402_place', eventId: 'ankara_1402', at: 0 },
  { lineId: 'ankara_1402_place', eventId: 'ankara_1402', at: 1 },
];

export const granada1492Place: EraLine = {
  id: 'granada_1492_place',
  name: 'Santa Fe to Granada',
  from: '1492-01-02',
  to: '1492-01-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Spain',
  summary: 'A Christian camp was raised at Santa Fe, and on 2 January 1492 the army entered Granada.',
  waypoints: [
    { name: 'Santa Fe', lat: 37.1895171, lng: -3.7183561 },
    { name: 'Granada', lat: 37.1734995, lng: -3.5995337 },
  ],
  sources: [
    {
      url: 'https://historia.nationalgeographic.com.es/a/conquista-granada-gran-triunfo-reyes-catolicos_6778',
      publisher: 'National Geographic Historia',
    },
    {
      url: 'https://historiaespana.es/edad-media/guerra-de-granada',
      publisher: 'Historia de España',
    },
  ],
};

export const granada1492Links: EraLink[] = [
  { lineId: 'granada_1492_place', eventId: 'granada_1492', at: 0 },
  { lineId: 'granada_1492_place', eventId: 'granada_1492', at: 1 },
];

export const grunwald1410Place: EraLine = {
  id: 'grunwald_1410_place',
  name: 'Grunwald',
  from: '1410-07-15',
  to: '1410-07-15',
  domain: 'land',
  mover: 'Poland',
  summary: 'On 15 July 1410 the Polish and Lithuanian armies defeated the Teutonic Order between Grunwald and Stębark.',
  waypoints: [
    { name: 'Grunwald', lat: 53.4852657, lng: 20.0915287 },
    { name: 'Stębark', lat: 53.4953662, lng: 20.1335477 },
  ],
  sources: [
    { url: 'https://www.medievalists.net/2011/07/the-battle-of-grunwald/', publisher: 'Medievalists.net' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Grunwald', publisher: 'Wikipedia' },
  ],
};

export const grunwald1410Links: EraLink[] = [
  { lineId: 'grunwald_1410_place', eventId: 'grunwald_1410', at: 0 },
  { lineId: 'grunwald_1410_place', eventId: 'grunwald_1410', at: 1 },
];

export const poitiers1356Place: EraLine = {
  id: 'poitiers_1356_place',
  name: 'Poitiers',
  from: '1356-09-19',
  to: '1356-09-19',
  domain: 'land',
  mover: 'England',
  summary: 'On 19 September 1356 the Black Prince’s men defeated King John II’s army near Poitiers.',
  waypoints: [{ name: 'Poitiers', lat: 46.5802596, lng: 0.340196 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Poitiers', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-poitiers/', publisher: 'British Battles' },
    { url: 'https://www.newworldencyclopedia.org/entry/Battle_of_Poitiers', publisher: 'New World Encyclopedia' },
  ],
};

export const poitiers1356Links: EraLink[] = [
  { lineId: 'poitiers_1356_place', eventId: 'poitiers_1356', at: 0 },
];

export const poitiersBordeaux1356: EraLine = {
  id: 'poitiers_bordeaux_1356',
  name: 'March from Poitiers to Bordeaux',
  from: '1356-09-19',
  to: '1356-09-19',
  domain: 'land',
  mover: 'England',
  summary: 'After the battle on 19 September 1356 the Black Prince’s army marched on from Poitiers to Bordeaux.',
  waypoints: [
    { name: 'Poitiers', lat: 46.5802596, lng: 0.340196 },
    { name: 'Bordeaux', lat: 44.841225, lng: -0.5800364 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Poitiers', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-poitiers/', publisher: 'British Battles' },
  ],
};

export const poitiersBordeaux1356Links: EraLink[] = [
  { lineId: 'poitiers_bordeaux_1356', eventId: 'poitiers_1356', at: 0 },
  { lineId: 'poitiers_bordeaux_1356', eventId: 'poitiers_1356', at: 1 },
];

export const toursPoitiers1356: EraLine = {
  id: 'tours_poitiers_1356',
  name: 'English retreat from Tours to Poitiers',
  from: '1356-09-19',
  to: '1356-09-19',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary:
    'The Black Prince’s army reached the Loire at Tours, marched south, and on 19 September 1356 was brought to battle near Poitiers.',
  waypoints: [
    { name: 'Tours', lat: 47.3900474, lng: 0.6889268 },
    { name: 'Poitiers', lat: 46.5802596, lng: 0.340196 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Poitiers', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Battle_of_Poitiers', publisher: 'New World Encyclopedia' },
  ],
};

export const toursPoitiers1356Links: EraLink[] = [
  { lineId: 'tours_poitiers_1356', eventId: 'poitiers_1356', at: 0 },
  { lineId: 'tours_poitiers_1356', eventId: 'poitiers_1356', at: 1 },
];

export const chartresPoitiers1356: EraLine = {
  id: 'chartres_poitiers_1356',
  name: 'French pursuit from Chartres to Poitiers',
  from: '1356-09-19',
  to: '1356-09-19',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary:
    'King John II’s army gathered at Chartres, pursued the Black Prince south, and caught the English near Poitiers on 19 September 1356.',
  waypoints: [
    { name: 'Chartres', lat: 48.4438601, lng: 1.4881434 },
    { name: 'Poitiers', lat: 46.5802596, lng: 0.340196 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Poitiers', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Battle_of_Poitiers', publisher: 'New World Encyclopedia' },
  ],
};

export const chartresPoitiers1356Links: EraLink[] = [
  { lineId: 'chartres_poitiers_1356', eventId: 'poitiers_1356', at: 0 },
  { lineId: 'chartres_poitiers_1356', eventId: 'poitiers_1356', at: 1 },
];

export const aljubarrota1385Place: EraLine = {
  id: 'aljubarrota_1385_place',
  name: 'Leiria to Alcobaça',
  from: '1385-08-14',
  to: '1385-08-14',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Portugal',
  summary: 'On 14 August 1385 the Portuguese defeated King John I of Castile at Aljubarrota, on the road between Leiria and Alcobaça.',
  waypoints: [
    { name: 'Leiria', lat: 39.7437902, lng: -8.8071119 },
    { name: 'Aljubarrota', lat: 39.5663818, lng: -8.9305256 },
    { name: 'Alcobaça', lat: 39.5519199, lng: -8.9763396 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aljubarrota', publisher: 'Wikipedia' },
    { url: 'https://fundacao-aljubarrota.pt/entry-panel/', publisher: 'Fundação Batalha de Aljubarrota' },
  ],
};

export const aljubarrota1385Links: EraLink[] = [
  { lineId: 'aljubarrota_1385_place', eventId: 'aljubarrota_1385', at: 0 },
  { lineId: 'aljubarrota_1385_place', eventId: 'aljubarrota_1385', at: 1 },
  { lineId: 'aljubarrota_1385_place', eventId: 'aljubarrota_1385', at: 2 },
];

export const varna1444: EraEvent = {
  id: 'varna_1444',
  date: '1444-11-10',
  precision: 'day',
  title: 'Battle of Varna',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Poland', 'Hungary', 'Ottoman Empire'],
  figures: ['wladyslaw_iii', 'john_hunyadi', 'murad_ii'],
  note: "The battle article dates Varna to 10 November 1444 near Varna in eastern Bulgaria, names Murad II, King Władysław III of Poland and Hungary, and John Hunyadi, and says neither the king’s head nor his body was ever found. Encyclopaedia Britannica dates a Turkish victory over a Hungarian force to 10 November 1444 and says the king was killed and his head displayed on a pike. The death is used. The pike is not stated as fact.",
  levels: {
    primary: {
      cause: "A crusading army under King Władysław III of Poland and Hungary, with John Hunyadi, marched against the Ottomans and met them at Varna.",
      what: "On 10 November 1444 Sultan Murad II’s army defeated the crusaders at Varna.",
      consequence: "Władysław was killed. The campaign broke up, and the Ottoman victory stood.",
    },
    secondary: {
      cause: "Pope Eugene IV had called a crusade after Murad II renewed Ottoman pressure in the Balkans. Hunyadi won earlier fights, then a truce was sworn. The Christian princes broke it in 1444, counting on galleys to stop Murad recrossing from Anatolia. The blockade failed.",
      what: "Near Varna, on the Black Sea, the crusaders faced a larger Ottoman host on 10 November 1444. Władysław charged the centre against advice, trying to reach the sultan. Elite guards threw the charge back and the king was killed. Hunyadi could not hold the field.",
      consequence: "The Crusade of Varna ended on that shore. Poland lacked a king for years afterwards. Ottoman control of the Balkans was confirmed, and the road toward Constantinople lay clearer than it had before the battle.",
    },
    university: {
      cause: "Varna closed the last large papal attempt to break Ottoman Europe before 1453. The campaign’s diplomacy was already compromised: a truce sworn on the Gospels was set aside as void because it had been made with a non-Christian ruler, a casuistry associated with Cardinal Cesarini. Venetian and papal ships were supposed to seal the straits. They did not, and Murad returned with the army the plan had hoped to isolate.",
      what: "The fighting on 10 November turned when the king left the defensive line Hunyadi had formed and rode at the Ottoman centre. Guards around Murad stopped him. Ottoman court memory has the royal head raised on a pike. A report from the Christian side says neither head nor body was ever found. Both traditions agree that Władysław died in the charge and that the crusader host then collapsed.",
      consequence: "Without the Jagiellon king, Poland waited three years for a successor, and Hungary’s defence passed more fully to Hunyadi, who won at Belgrade in 1456 and died soon after. Ottoman narrative treated Varna as the end of a dangerous coalition. The fall of Constantinople nine years later sits in that shadow, even though the 1444 battle did not itself take the city.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Varna",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.britannica.com/event/Battle-of-Varna",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "King Władysław and John Hunyadi led a crusade to the coast.",
    what: "On 10 November 1444 Murad’s army defeated them at Varna.",
    consequence: "The king was killed, and the crusade ended in defeat.",
  },
};

export const johnHunyadi: EraFigure = {
  id: 'john_hunyadi',
  name: 'John Hunyadi',
  role: 'commander',
  country: 'Hungary',
  allegiance: 'Hungary',
  note: 'One life says he narrowly escaped and was briefly imprisoned by Vlad II Dracul. The battle page names him as commander and does not tell that escape. Later offices are left out of the life.',
  bio: {
    primary: 'John Hunyadi commanded the Christian army at Varna on 10 November 1444. Sultan Murad II’s Ottomans defeated that army, and King Władysław was killed.',
    secondary: 'He was the general who led the Christian soldiers of the crusade that ended at Varna. On 10 November 1444 he faced the Ottoman army of Sultan Murad II. The king, Władysław III, had left him the conduct of the fighting and then charged with his own guards. That charge failed, the king was killed, and the Christian host was routed. One life says Hunyadi himself got away. The battle page does not make his escape the result it shares. The life told here is his command at Varna and the defeat of the army he led.',
    university: 'John Hunyadi is the commander both narratives place over the Christian troops at the Battle of Varna. The day is 10 November 1444. The enemy was the Ottoman army of Murad II, and the royal leader beside him was Władysław III. Hunyadi directed the battle until the king took the head of a charge against the sultan’s guards and was killed. The ranks then broke. A single life adds that Hunyadi escaped and was later imprisoned on the road home, and that he afterwards governed Hungary. Those later chapters are not the common account of this day. His life, as the two pages support it, is the general who commanded at Varna and lost.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Varna',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.newworldencyclopedia.org/entry/John_Hunyadi',
      publisher: 'New World Encyclopedia',
    },
  ],
};

export const wladyslawIii: EraFigure = {
  id: 'wladyslaw_iii',
  name: 'Władysław III',
  role: 'ruler',
  country: 'Poland',
  allegiance: 'Poland',
  note: 'One page calls him king of Poland and Hungary, says he was reportedly killed, and says the body was never found. The other calls him king of Poland, says the Janissaries killed him, and says his head was shown on a pole.',
  bio: {
    primary: 'Władysław III, king of Poland, led the crusaders at Varna on 10 November 1444. He was killed when Murad II’s army defeated them.',
    secondary: 'He was the king of Poland who took the field with John Hunyadi against the Ottomans. The armies met at Varna on 10 November 1444. Hunyadi had been conducting the battle. Władysław then charged the sultan’s guards with his own men and was killed. The Christian army broke. One page also calls him king of Hungary and says the body was never found. The other says the Janissaries killed him. The life they share is the king who died in the defeat at Varna.',
    university: 'Władysław III of Poland is the king both accounts name at the head of the crusade which ended at Varna. One of them adds the Hungarian crown and calls his death presumed, because the body was not recovered and the killing is reported rather than witnessed in a single agreed way. The other describes Janissaries cutting him down and displaying his head, and it spells out that he seized the command from Hunyadi for that last charge. Those details of the body are not copied into the life as one story. What both pages do say is that on 10 November 1444, at Varna, the Ottoman army of Murad II defeated the crusaders and that Władysław died in the battle.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Varna',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikipedia.org/wiki/W%C5%82adys%C5%82aw_III_of_Poland',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.newworldencyclopedia.org/entry/John_Hunyadi',
      publisher: 'New World Encyclopedia',
    },
  ],
};

export const muradIi: EraFigure = {
  id: 'murad_ii',
  name: 'Murad II',
  role: 'ruler',
  country: 'Ottoman Empire',
  allegiance: 'Ottoman Empire',
  note: 'One page says he had abdicated earlier in 1444 and returned to command. The other does not give that resignation. Both place his army at Varna on 10 November 1444 as the force that defeated the crusaders.',
  bio: {
    primary: 'Sultan Murad II commanded the Ottoman army that defeated the crusaders at Varna on 10 November 1444. King Władysław was killed in that defeat.',
    secondary: 'He was the Ottoman sultan whose army met the crusade of Władysław III and John Hunyadi at Varna. The battle fell on 10 November 1444. His troops broke the Christian host after the king charged the guards around the sultan and was killed. One page calls Murad a former sultan who had given up the throne earlier that year and then returned. The other calls him sultan and does not tell that abdication. The life they share is his command of the victory at Varna.',
    university: 'Murad II is the Ottoman ruler both narratives set against the crusaders at Varna. The Christian leaders were King Władysław III and John Hunyadi. On 10 November 1444 Murad’s army won. The king died in a charge against the troops nearest the sultan, and the crusader ranks gave way. A single page says Murad had abdicated and come back for the campaign, and it calls him a former sultan. The other page names him sultan in the months before the battle and gives the victory to the Ottoman side without that resignation. The abdication is left out. What remains is Murad as the sultan whose army defeated the crusade at Varna and in whose victory the Polish king was killed.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Varna',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.newworldencyclopedia.org/entry/John_Hunyadi',
      publisher: 'New World Encyclopedia',
    },
  ],
};


export const varna1444Place: EraLine = {
  id: 'varna_1444_place',
  name: 'Nicopolis to Varna',
  from: '1444-11-10',
  to: '1444-11-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Hungary',
  summary: 'The crusaders were joined by allies at Nicopolis, and on 10 November 1444 Murad II’s army defeated them at Varna.',
  waypoints: [
    { name: 'Nikopol', lat: 43.7070803, lng: 24.8996563 },
    { name: 'Varna', lat: 43.2073873, lng: 27.9166653 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Crusade_of_Varna', publisher: 'Wikipedia' },
    {
      url: 'https://www.hungarianottomanwars.com/1372-1490/varna-1444-were-hunyadi-and-the-king-oathbreakers-part-one/',
      publisher: 'Hungarian History',
    },
  ],
};

export const varna1444Links: EraLink[] = [
  { lineId: 'varna_1444_place', eventId: 'varna_1444', at: 0 },
  { lineId: 'varna_1444_place', eventId: 'varna_1444', at: 1 },
];

export const mohi1241: EraEvent = {
  id: 'mohi_1241',
  date: '1241-04-11',
  precision: 'day',
  title: 'Battle of Mohi',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Hungary', 'Mongol Empire'],
  figures: [],
  note: "The battle summary places Muhi, then Mohi, southwest of the Sajó, names Batu Khan against Béla IV, and calls the destruction of the royal army a costly Mongol victory in 1241. Gernet is cited for firearms there; D’Ohsson allows catapults and ballistae, while Chinese notices mention fire-catapults. Béla’s life records the Battle of Mohi, his reign from 1235 to 1270, and a second Mongol invasion turned back in 1261. No sentence in this pair prints a day in April.",
  mapNote:
    'Muhi marks the field on the Sajó, where Béla IV’s army was destroyed in April 1241. The march continues to Esztergom. Pest, on the same pursuit, is not drawn here.',
  levels: {
    primary: {
      cause: "Batu Khan led the Mongols into Hungary, and King Béla IV called out his royal army to hold the kingdom.",
      what: "In 1241 the Mongols destroyed that army at Muhi, also called Mohi, southwest of the Sajó river.",
      consequence: "Hungary’s defeat shifted power in eastern Europe, and the heavy Mongol losses helped bring their campaign to a halt.",
    },
    secondary: {
      cause: "The Mongol Empire under Batu Khan was pushing its frontier into Europe. The Kingdom of Hungary, ruled by Béla IV of the Árpád house, stood on that road and tried to keep the invaders off its own lands. Béla had been king since 1235. The ground where he chose to fight was the town of Muhi, then known as Mohi, lying southwest of the Sajó in present-day Hungary.",
      what: "The royal host was destroyed. Mongol victory came at a heavy cost, heavy enough that the price is linked to the decision to stop the campaign rather than march on without limit. This was not a skirmish on a border track. It broke the field army of the Hungarian crown and left the balance of power in the east visibly changed.",
      consequence: "Béla survived the reign: he died on 3 May 1270, and in 1261 he turned back a second Mongol invasion of Hungary. He also had to resist a new Bohemian empire of the Přemyslids, built on former Babenberg lands and pressing towards his own frontier. Mohi was therefore a disaster that did not end the kingdom, and a Mongol triumph that did not become a lasting occupation.",
    },
    university: {
      cause: "Two ways of explaining the Mongol method at Muhi sit side by side, and they change what kind of battle this was. Jacques Gernet’s history of Chinese civilisation is cited for the claim that gunpowder and firearms were used in Europe as early as 1241 on this Hungarian field. D’Ohsson’s European version allows the Mongols catapults and ballistae only. Chinese notices, by contrast, speak of pao and fire-catapults. A further Chinese report of fire weapons is tied to a later attack on Strigonium, where refugees had fled, not to the hour of the river fight itself. The weapon question is therefore open, and it should not be folded into a single story of novel guns deciding the day.",
      what: "What the political narratives do agree on is the destruction of Béla’s royal army and a Mongol success bought at severe loss. That cost is given a strategic job: it contributed to halting the campaign. No reliable head-count of either host appears, so the severity has to be read from the outcome and from the decision to stop, not from a table of dead. Placing the town southwest of the Sajó fixes the geography more firmly than any engine of war. Batu’s aim was expansion into Europe; Béla’s was the defence of a kingdom that still had a king after the host was gone.",
      consequence: "The longer life of the king stops a simple tale of national extinction. Béla held the crown from 1235 until 1270, turned a second invasion in 1261, and spent the same decades watching the Přemyslids absorb Babenberg Austria and lean on Hungary. Mohi remains the turning point in the eastern balance, because the royal field army had been wiped out and the Mongols had reached deep into the kingdom. It is equally a battle after which the winners paused and the loser kept his throne, rebuilt enough to fight them again, and faced a second, different empire on his western marches.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Mohi",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://www.britannica.com/biography/Bela-IV",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "When the snows melted, steppe riders crossed high gaps. The royal leader summoned his men.",
    what: "They broke across the water and smashed the royal men.",
    consequence: "The royal leader fled toward the sunset sea. Towns behind him were burned during the chase.",
  },
};

export const mohi1241Place: EraLine = {
  id: 'mohi_1241_place',
  name: 'Mongol march from Muhi to Esztergom',
  from: '1241-04-11',
  to: '1241-04-11',
  domain: 'land',
  mover: 'Mongol Empire',
  summary:
    'After the royal army was destroyed at Muhi, the Mongols went on to Esztergom.',
  waypoints: [
    { name: 'Muhi', lat: 47.9795924, lng: 20.9288979 },
    { name: 'Esztergom', lat: 47.7856939, lng: 18.7403377 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mohi', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261011191018/https://www.worldhistory.org/article/1453/the-mongol-invasion-of-europe/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const mohi1241Links: EraLink[] = [
  { lineId: 'mohi_1241_place', eventId: 'mohi_1241', at: 0 },
  { lineId: 'mohi_1241_place', eventId: 'mohi_1241', at: 1 },
];

export const legnica1241: EraEvent = {
  id: 'legnica_1241',
  date: '1241-04',
  precision: 'month',
  title: 'Battle of Legnica',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Poland', 'Mongol Empire'],
  figures: [],
  note: 'One account fights the battle at Legnickie Pole, some ten kilometres southeast of the city, on 9 April 1241, names the Mongol princes, divides the Christian host into four parts, and follows the head of Henry II on a spear before the town of Legnica. The other places the fight at the Battle of Liegnitz, or Legnica, on April 15, 1241, and calls the beaten army a Polish one under Henry II, prince of Lower Silesia. Both name Legnica, both name Henry II, both keep the Mongol victory and the month and year. The day is left in April because the two accounts differ by a week.',
  mapNote: 'Both accounts name Legnica for this battle, so the point sits on the city itself. The field lies a few kilometres southeast at Legnickie Pole, a name only the longer account gives.',
  levels: {
    primary: {
      cause: 'A Mongol army was sweeping through Silesia, so Duke Henry II of Lower Silesia met it with Polish and Moravian troops near Legnica.',
      what: 'The Mongols defeated the Polish army near Legnica. Henry was struck down and killed, and his head was paraded before the town.',
      consequence:
        'Silesia lay open to the raiders, and two days later the same Mongol command crushed the kingdom of Hungary at Mohi.',
    },
    secondary: {
      cause: 'The sweep that reached Silesia had begun further east, when the Cumans fled west into Hungary and King Béla IV refused Batu Khan’s demand to surrender them. A Mongol column then defeated a Polish force at Chmielnik, seized and burnt Kraków on 24 March 1241, and failed to take Wrocław, the Silesian capital. While the Mongol commanders debated whether to besiege that city, word came that King Wenceslaus I of Bohemia was two days away with a much larger host, so they turned to intercept Henry before the two armies could join.',
      what: 'The two accounts give different days, one naming 9 April 1241 and the other 15 April 1241, while both agree on the Silesian ground and the outcome. Henry divided his force into four parts, among them the Bavarian miners under Boleslav of Moravia, the conscripts of Greater Poland, the men of Opole, and his own Silesians, Moravians and Templars. Silesian cavalry struck the Mongol advance guard first. The attackers then drew the mounted men away from the infantry and destroyed the parts in turn. Henry and Boleslav were killed, and the army was lost almost entire.',
      consequence:
        'The defeat scattered what had been assembled to stop the invasion. Wenceslaus fell back to gather more men from Thuringia and Saxony and was overtaken by the Mongol vanguard at Kłodzko. Silesia was given over to plunder, and the Mongol detachment moved on to join the main invasion of Hungary, where the royal army of Béla IV was destroyed at Mohi on 11 April 1241. The Templar master in France reported losses to King Louis IX, and Henry’s head, carried on a spear before Legnica, long served as the image of the day in Silesia.',
    },
    university: {
      cause: 'Scholarship treats Legnica as the western wing of a single operation, a detachment of one or two tumens detached from the army directed by Subutai and led by princes including Baidar and Kadan, whose aim was to keep the Polish and Bohemian forces apart while Batu Khan closed on Hungary. Henry II the Pious had spent his reign pressing the Silesian and Polish duchies towards a single rule, and his army was therefore a feudal assembly rather than a standing host, reinforced by a small contingent of military-order knights recruited under papal pressure from Gregory IX. The strategic logic the two accounts support is identical: a Mongol force operating far from its base chose to defeat the nearest enemy field army before a larger one could arrive.',
      what: 'The narrative is thin and the sources are late and quarrelsome, which shapes what can be said. The longer account sets the field at Legnickie Pole, some ten kilometres southeast of the city, and assigns a day in early April, while the shorter gazetteer-style notice prints a mid-April date, and the difference is left standing rather than reconciled. Strengths are given as ranges rather than totals. Henry’s line division into four battalions, an initial cavalry shock on the Mongol van, a feigned withdrawal that pulled the horsemen off their infantry, and a piecemeal destruction are the elements that recur. Medieval chroniclers so often conflated the commander Kadan with Kaidu that the leadership is corrected in modern work, and the claim that Hospitallers or Teutonic knights fought is treated as a later fabrication.',
      consequence:
        'Interpretation of the result turns on scale. The engagement is read as a rearguard action that failed: it cost Silesia its ruling duke, left the duchy exposed, and did nothing to prevent the Hungarian catastrophe two days later, after which the western wing of the invasion withdrew with the rest of the Mongol armies in 1242. Henry’s death also ended the prospect of a unified Polish principality under his house, and the fragmentation that followed is normally traced to this battlefield. What the shorter notice supplies, and the longer one does not stress, is the later history of the place itself: Legnica took municipal rights in 1252, kept its Piast dynasty until 1675, and carried the German form Liegnitz under Prussian rule from 1741, which is why two names still sit on the same ground.',
    },
}
  ,
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Legnica', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Legnica',
      publisher: 'Britannica',
    },
  ],
  story: {
    cause: "Riders raced across a border land, so a local prince gathered men.",
    what: "The riders beat his men, slew him, and showed his skull.",
    consequence: "That border land stood bare. Soon those riders smashed another realm.",
  },
};

export const legnica1241Place: EraLine = {
  id: 'legnica_1241_place',
  name: 'Mongol march from Kraków to Legnica',
  from: '1241-04',
  to: '1241-04',
  domain: 'land',
  mover: 'Mongol Empire',
  summary:
    'A Mongol column took Kraków, came on to Wrocław, and in April 1241 destroyed Duke Henry II’s army near Legnica.',
  waypoints: [
    { name: 'Kraków', lat: 50.0619474, lng: 19.9368564 },
    { name: 'Wrocław', lat: 51.1089776, lng: 17.0326689 },
    { name: 'Legnica', lat: 51.2081617, lng: 16.1603187 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Legnica', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/20261011191018/https://www.worldhistory.org/article/1453/the-mongol-invasion-of-europe/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const legnica1241Links: EraLink[] = [
  { lineId: 'legnica_1241_place', eventId: 'legnica_1241', at: 0 },
  { lineId: 'legnica_1241_place', eventId: 'legnica_1241', at: 1 },
  { lineId: 'legnica_1241_place', eventId: 'legnica_1241', at: 2 },
];

export const nicopolis1396: EraEvent = {
  id: 'nicopolis_1396',
  date: '1396-09-25',
  precision: 'day',
  title: 'Battle of Nicopolis',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Hungary', 'Ottoman Empire'],
  figures: [],
  note: "The date is 25 September 1396 at the Danube fortress of Nicopolis in Bulgaria. Sigismund escaped and Bayezid executed most prisoners. A published tally gives crusader losses as most of 12,000 to 15,000 dead or captured, and Ottoman losses as considerable out of 25,000. Venetian ships and the end of the Second Bulgarian Empire are recorded beside the battle, and the crusade of Varna in 1443 is the next great effort.",
  mapNote: "The Danube fortress of Nicopolis in Bulgaria, where the last great crusade of the Middle Ages was destroyed by Bayezid I on 25 September 1396; the point sits on the modern town.",
  levels: {
    primary: {
      cause: "After Kosovo in 1389 Bayezid I held much of south-eastern Europe, and Pope Boniface IX’s appeal in 1394 drew French, Burgundian, and Magyar nobles under Sigismund toward the lower river.",
      what: "On 25 September 1396 the western host abandoned the blockade of Nicopolis in Bulgaria, and the French vanguard’s rush at Bayezid’s relieving host was shattered.",
      consequence: "The international effort to stop Turkish expansion into the peninsula and central Europe failed. Sigismund was among the few who got away, and Bayezid ordered most prisoners killed.",
    },
    secondary: {
      cause: "The Thunderbolt’s swift marches after Kosovo alarmed the Latin west. Boniface IX preached, and contingents from France, Burgundy, Hungary, Bohemia, Croatia, Germany, and the Hospitallers gathered under the Hungarian crown. From the start, quarrels of precedence meant many leading officers would not accept that crown’s orders.",
      what: "The host reached the Danubian fortress late in the summer, poorly equipped for a storm, and sat before it for weeks. When scouts learned the sultan was only hours away, counsel collapsed into haste. The French insisted on leading the charge without a clear view of the enemy strength, and the allied line did not move as one body.",
      consequence: "The day ended in destruction for the Christian knights. Sigismund escaped. Afterwards the sultan had most of his prisoners put to death. A printed tally counts Ottoman losses as considerable out of 25,000 and crusader losses as most of 12,000 to 15,000 dead or captured. Massive joint expeditions against the Ottoman advance in the Balkans did not resume.",
    },
    university: {
      cause: "Nicopolis belongs to the Ottoman consolidation of the Balkans after Kosovo in 1389 and to a papal appeal of 1394 that still imagined a general Christian host. Bayezid I was famed for speed of movement. The host was composite: French and Burgundian above all, beside Hungarians, Bohemians, Croatians, Germans, and Hospitallers, commanded in name by Sigismund and pulled apart by rank. Venetian ships are also named among the helpers, and the defeat is tied to the end of the Second Bulgarian Empire, claims that widen the story past the fortress itself.",
      what: "The day is 25 September 1396, at the Danube fortress of Nicopolis in Bulgaria. The crusaders abandoned an unfinished siege, and a French charge against Bayezid’s relieving army ended in rout. The knights were ill equipped to take the fortress by assault, learned late that the sultan was close, and let precedence dictate the order of attack. Johann Schiltberger, a German follower who saw the battle, stands among witnesses whose versions diverge after the first charge. The charge and the destruction are the firm core.",
      consequence: "The political result is the collapse of a large international effort to halt Ottoman expansion into the Balkans and central Europe. Sigismund escaped, and most prisoners were executed. Figures of loss are a published tally, not a payroll: most of a crusader host numbered at 12,000 to 15,000, and considerable Ottoman dead out of 25,000. The next great effort of this kind was the crusade of Varna in 1443, about half a century later. That gap is why the defeat is remembered as closing a generation of joint expeditions.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Nicopolis",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/event/Battle-of-Nicopolis",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/event/Battle-of-Nicopolis",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The Ottoman sultan had seized most of the Balkans. Hungary’s king begged the west for knights.",
    what: "Those knights left a Danube fort and charged the sultan. His soldiers destroyed the attack.",
    consequence: "The crusade collapsed into a rout. Most of the captives were put to death.",
  },
};

export const nicopolis1396Place: EraLine = {
  id: 'nicopolis_1396_place',
  name: 'Crusader march from Vidin to Nicopolis',
  from: '1396-09-25',
  to: '1396-09-25',
  domain: 'land',
  mover: 'Hungary',
  summary:
    'The crusaders received the surrender of Vidin and then of Oryahovo, and were destroyed before the Danube fortress of Nicopolis.',
  waypoints: [
    { name: 'Vidin', lat: 43.9857242, lng: 22.8772194 },
    { name: 'Oryahovo', lat: 43.7346254, lng: 23.9591325 },
    { name: 'Nikopol', lat: 43.7070803, lng: 24.8996563 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nicopolis', publisher: 'Wikipedia' },
    {
      url: 'https://www.medievalists.net/2025/11/le-boucicaut-medieval-french-marshal-byzantium/',
      publisher: 'Medievalists.net',
    },
  ],
};

export const nicopolis1396Links: EraLink[] = [
  { lineId: 'nicopolis_1396_place', eventId: 'nicopolis_1396', at: 0 },
  { lineId: 'nicopolis_1396_place', eventId: 'nicopolis_1396', at: 1 },
  { lineId: 'nicopolis_1396_place', eventId: 'nicopolis_1396', at: 2 },
];

export const kosovo1389: EraEvent = {
  id: 'kosovo_1389',
  date: '1389',
  precision: 'year',
  title: "Both armies are destroyed at the Kosovo field",
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Serbia', 'Ottoman Empire'],
  figures: [],
  note: "The date is unsettled. The longer telling names 15 June 1389 and notes that anniversaries are still kept on that day in the Julian calendar, while adding that anniversaries are kept on 15 June in the Julian calendar, which answers to 28 June now. The shorter life gives the sultan’s death as 20 or 28 June, or as 28 August, so the card keeps the year alone. One reading concludes that the day was a draw because both sides withdrew; another says the Ottomans prevailed late in the day and routed the Serbian infantry. The flight of Vuk Brankovic is treated as a practical saving of his men in the narrative of the fighting and as betrayal in a later oral tradition first written down in 1601, which most readers now reject. No first-hand report from anyone present survives.",
  levels: {
    primary: {
      cause: "Sultan Murad I had spent a reign of taking Serbian and Bulgarian towns, and the Serbian prince Lazar now faced an army marching into the lands of his neighbours. The two forces met on the Kosovo field in June 1389.",
      what: "Lazar led the Serb centre, and Murad led the Ottoman centre behind the Janissaries. The Serbian charge broke the Ottoman left, but the wings gave way, and the sultan was killed by a noble who had pretended to go over to his camp.",
      consequence: "Both armies were destroyed, and their survivors walked off the field. Lazar’s land lost the men to defend itself, the Serbian lords who were not already subjects became subjects in the following years, and Bayezid stood sole heir to the throne.",
    },
    secondary: {
      cause: "Murad I had ruled the Ottomans since 1360 and had taken Adrianople and Philippopolis, crushed Serbian princes at the Maritsa in 1371, and taken Sofia and Nish. In 1389 he led an army to Kosovo, a crossroads of the Balkans, from which the lands of either Prince Lazar or his neighbour Vuk Brankovic could be attacked.",
      what: "The Serbian host came up to the field and took position about three miles from Pristina, Lazar in the centre, Brankovic on the right and the Bosnians of Vlatko Vukovic on the left. Murad put Janissaries in the middle with his own cavalry behind them and his sons on the wings. The Serb charge broke the Ottoman left and did heavy damage there, yet the armour slowed the horsemen once the counterattack came, and Bayezid turned the day. A Serbian noble who had feigned desertion was brought before the sultan and killed him with a dagger.",
      consequence: "Each army was destroyed on the day it met. Serbia was left with too few men to hold its lands while the Ottomans had reserves in the east, and the campaign was renewed within two years. Lazar’s son Stefan Lazarevic grew up a loyal ally of Bayezid; Bayezid had his brother Yakub killed and stood alone as heir. One retelling made Brankovic a betrayer, which later readers largely reject.",
    },
    university: {
      cause: "Kosovo was not a border skirmish but the collision of a mature Ottoman state with the last capable Serbian lord. Murad I had governed from Adrianople shortly after his accession, had forced the Byzantine emperor to become a vassal, had made northern Serbian princes his subjects, and had been checked only at Plocnik and Bileca. Lazar ruled Moravian Serbia as the strongest of the regional lords and gathered at Nish on the South Morava once he learned which way the Ottoman army had moved.",
      what: "Both armies reached the same crossroads and neither declined the fight. Reports written on either side differ enough that the sequence is unsettled: a wedge-shaped cavalry charge that broke the Ottoman left and wounded Yakub’s wing, a counterattack by light cavalry and infantry in which heavy armour became a liability, and a hold in the centre where Bayezid barely kept his ground against the Bosnians. The sultan’s death is reported as a feigned deserter with a hidden dagger, though another telling has him stabbed while walking over the field, and the moment of the killing is itself disputed.",
      consequence: "The result was ruin for both sides rather than decision. The Serbian feudal class divided between a northern party that courted the Ottomans and a southern party that looked to Hungary; lords were married into the new sultan’s household, and Lazar’s son Stefan Lazarevic became an ally whose lands eventually exceeded his father’s. Bayezid made himself sole heir by killing his brother. Because an Ottoman sultan died on the field, the battle was remembered as a national story long after its political results had been reversed.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Kosovo", publisher: "Wikipedia" },
    { url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Murad-I", publisher: "Britannica" },
  ],
  story: {
    cause: "An eastern ruler had grabbed several places. He confronted a local leader on open ground.",
    what: "The local rush smashed one wing. The other side folded soon after.",
    consequence: "Each host was wrecked. Later chiefs had to obey. One son was the only successor.",
  },
};

export const kosovo1389Place: EraLine = {
  id: 'kosovo_1389_place',
  name: 'Kosovo field',
  from: '1389',
  to: '1389',
  domain: 'land',
  mover: 'Ottoman Empire',
  summary: "Kosovo field, a crossroads of the Balkans about five kilometres northwest of Pristina, held by the Serbian nobleman Vuk Brankovic in 1389; the Ottoman army reached it from the south through Kratovo and Gjilan.",
  waypoints: [{ name: 'Kosovo field', lat: 42.6374516, lng: 21.0931456 }],
  sources: kosovo1389.sources,
};

export const kosovo1389Links: EraLink[] = [
  { lineId: 'kosovo_1389_place', eventId: 'kosovo_1389', at: 0 },
];

export const kumanovoPristina1389: EraLine = {
  id: 'kumanovo_pristina_1389',
  name: 'Ottoman march from Kumanovo to Pristina',
  from: '1389',
  to: '1389',
  domain: 'land',
  mover: 'Ottoman Empire',
  summary:
    'Sultan Murad I’s army marched through Kumanovo to Pristina before the armies met on the Kosovo field.',
  waypoints: [
    { name: 'Kumanovo', lat: 42.1359130, lng: 21.7185474 },
    { name: 'Pristina', lat: 42.6638771, lng: 21.1640849 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kosovo', publisher: 'Wikipedia' },
    {
      url: 'https://www.medievalists.net/2026/12/battle-kosovo-ottoman-conquest-balkans/',
      publisher: 'Medievalists.net',
    },
  ],
};

export const kumanovoPristina1389Links: EraLink[] = [
  { lineId: 'kumanovo_pristina_1389', eventId: 'kosovo_1389', at: 0 },
  { lineId: 'kumanovo_pristina_1389', eventId: 'kosovo_1389', at: 1 },
];

const sluys1340: EraEvent = {
  id: 'sluys_1340',
  date: '1340-06-24',
  precision: 'day',
  title: 'Battle of Sluys',
  kind: 'battle',
  fronts: ['france_and_low_countries', 'north_sea'],
  countries: ['England', 'France'],
  figures: ['edward_iii', 'hugues_quieret', 'nicolas_behuchet'],
  note: 'Ship counts differ, so none is given. Wikipedia says Quiéret was beheaded after capture. British Battles records Béhuchet as captured and hanged and does not describe Quiéret’s death. The sailing from the Orwell is in the Wikipedia account only.',
  mapNote: 'Sluis marks the harbour of Sluys, now inland in Zeeland, where Edward III’s fleet defeated the French on 24 June 1340.',
  levels: {
    primary: {
      cause: 'Edward III brought an English fleet to the harbour of Sluys, where Hugues Quiéret and Nicolas Béhuchet held a French fleet across the roadstead.',
      what: 'On 24 June 1340 Edward III’s seamen defeated that French fleet in the harbour of Sluys.',
      consequence: 'The English victory was decisive, and Nicolas Béhuchet was hanged when the fighting ended.',
    },
    secondary: {
      cause: 'England and France were already at war when their fleets met in an inlet between Zeeland and West Flanders. The port, called Sluys and later Sluis, could still take a large gathering of ships. Quiéret served as admiral on the French side and Béhuchet as constable, and Castilian and Genoese craft lay with them. Edward came to force that anchorage. The collision was fought afloat, inside the harbour, rather than on a beach.',
      what: 'The day of the action was 24 June 1340. Edward’s line of ships closed on the French formation in the roadstead and broke it. Quiéret and Béhuchet had drawn their vessels up to bar the entrance, and the English attack carried the anchorage. The fight stayed on the water until the French order of ships gave way. Sluys remained the name of the harbour in which that fleet was beaten.',
      consequence: 'Edward left the inlet with a clear win. Béhuchet, taken in the defeat, was hanged. French control of that roadstead did not outlast the day. The harbour fight closed the opening naval clash of the war in England’s favour, with the constable dead by the rope.',
    },
    university: {
      cause: 'England and France met at sea because Edward’s fleet had to pass a hostile gathering of ships. Sluys, the Flemish harbour on a silted inlet between Zeeland and West Flanders, was the anchorage where that gathering waited. Quiéret held the admiral’s rank and Béhuchet the constable’s, and ships from Castile and Genoa rode with the French line. Edward’s purpose was to break that block and take the roadstead. The battle grew from that closed harbour and from the fleet waiting inside it.',
      what: 'Fighting fell on 24 June 1340. The English came into the roadstead and closed on the French ships. Those ships had been bound into a defensive line inside the harbour, and they were then struck and boarded. Edward commanded the attacking fleet in person. The French formation was destroyed as a fighting force, and the inlet passed into English hands. The action is the Battle of Sluys, fought in the harbour later called Sluis.',
      consequence: 'Victory gave Edward command of the crossing he had come to force. Béhuchet was captured and hanged. The wider war did not end in the inlet, and coastal raids returned in later months, yet those raids sit outside this day’s result. What the day itself settled is narrower. The French fleet at Sluys was destroyed as a battle line, and the constable died by hanging after the defeat.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Sluys',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-sluys/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "English King Edward III sailed warships toward Sluys harbour. French admirals Quiéret and Béhuchet blocked the waters.",
    what: "English mariners shattered the French vessels on 24 June 1340. Fierce combat filled Sluys harbour.",
    consequence: "England won complete naval control. Victors hanged captured French commander Nicolas Béhuchet afterward.",
  },
};

const shrewsbury1403: EraEvent = {
  id: 'shrewsbury_1403',
  date: '1403-07-21',
  precision: 'day',
  title: 'Battle of Shrewsbury',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['henry_iv', 'henry_hotspur'],
  note: 'Wikipedia sets part of the fighting at Battlefield, three miles north of Shrewsbury, and sends Hotspur through Chester. British Battles names the battle at Shrewsbury and has him raise his army in Cheshire. The arrow in Hotspur’s face is the British Battles wording. Wikipedia says he was killed by an arrow, and says the prince was hit in the face.',
  mapNote: 'Shrewsbury is the western English town where King Henry IV’s army defeated Henry Hotspur Percy on 21 July 1403.',
  levels: {
    primary: {
      cause: 'Henry Hotspur Percy rose against King Henry IV and brought a rebel army to meet the king at Shrewsbury.',
      what: 'On 21 July 1403 Henry IV’s army defeated Hotspur at Shrewsbury, and Hotspur was killed by an arrow.',
      consequence: 'The royal victory ended Hotspur’s rising, and King Henry IV remained on the throne.',
    },
    secondary: {
      cause: 'The Percy family turned against the king they had once supported. In July 1403 Sir Henry Percy, called Hotspur, raised men in Cheshire and came to fight. King Henry IV, with his son Henry of Monmouth, reached Shrewsbury to face that rebel host. The Earl of Worcester, Hotspur’s uncle, stood on the rebel side. The cause is Hotspur’s armed challenge to the crown, brought to a battle at that western town.',
      what: 'The armies fought on 21 July 1403 at Shrewsbury, in the west of England. Henry IV commanded the royal side, with the prince beside him. Hotspur commanded the rebels and was killed by an arrow while the struggle was still being decided. The rebel line broke once his death was known. The king’s soldiers kept the field.',
      consequence: 'Hotspur’s death ended the immediate Percy challenge in the field. Henry IV’s victory kept him on the throne. The Earl of Douglas, who had come with the rebels, was taken prisoner. The rising gathered in Cheshire did not pull the crown from Henry IV.',
    },
    university: {
      cause: 'Henry IV’s hold on the crown was challenged in 1403 by Sir Henry Percy, known as Hotspur, a lord of the north whose family had turned against the king. Hotspur came south into Cheshire and raised a rebel army there. His uncle the Earl of Worcester was joined to the project, and Archibald, Earl of Douglas, was among the men who stood with the rebels. The king did not wait in the midlands. He and Prince Henry of Monmouth brought a royal army to Shrewsbury, the western town where the two hosts met. The cause is that armed bid to pull Henry IV from the throne.',
      what: '21 July 1403 is the day of the battle. The place is Shrewsbury. Henry IV directed the royal army. Hotspur directed the rebels until an arrow killed him. Prince Henry of Monmouth fought on his father’s side and was wounded in the face during the struggle. Once Hotspur fell, the rebel ranks lost heart and left the ground. The royal army remained in possession. The killing of the rebel leader is the action the day contains.',
      consequence: 'The victory settled the rising in Henry IV’s favour. Hotspur was dead, brought down by an arrow, and his army dissolved. Douglas was captured on the field. Worcester did not escape the aftermath, for he was executed for treason after the battle. Henry of Monmouth survived his wound and stayed beside the king. The throne remained with Henry IV, and the challenge carried out of Cheshire finished on the field at Shrewsbury.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Shrewsbury',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-shrewsbury/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Hotspur launched an armed revolt against England’s monarch. Insurgent fighters gathered outside Shrewsbury to confront royal troops.",
    what: "Royal soldiers beat Hotspur’s forces on 21 July 1403. An arrow struck and killed Hotspur.",
    consequence: "Hotspur’s rebellion collapsed upon his death. King Henry IV securely kept England’s crown.",
  },
};

const bauge1421: EraEvent = {
  id: 'bauge_1421',
  date: '1421-03-22',
  precision: 'day',
  title: 'Battle of Baugé',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France', 'Scotland'],
  figures: ['duke_of_clarence', 'john_stewart_buchan'],
  note: 'Wikipedia places the fight at Baugé, east of Angers. British Battles places it at Baugé, north of Tours, and sends Clarence past Le Mans on the way toward Angers. Those relative towns are not one shared march. The personal name Thomas is in the Wikipedia account. Troop numbers differ.',
  mapNote: 'Baugé is the town in France where the Earl of Buchan’s Franco-Scottish army defeated the Duke of Clarence on 22 March 1421.',
  levels: {
    primary: {
      cause: 'The Duke of Clarence, younger brother of King Henry V, led an English army against the Franco-Scottish force of the Earl of Buchan.',
      what: 'On 22 March 1421 that Franco-Scottish army defeated the English at Baugé, and the Duke of Clarence was killed.',
      consequence: 'The defeat was a heavy English loss in the Hundred Years’ War, and Clarence did not survive the field.',
    },
    secondary: {
      cause: 'Henry V’s campaigns had left an English army deep in France, and in 1421 his younger brother Clarence took a column into the country. John Stewart, Earl of Buchan, commanded Scots who were serving with the Dauphin’s host, and French soldiers stood with them. The two sides met at Baugé. Clarence was seeking a fight with that Franco-Scottish army, and Buchan was already in the field to stop the English advance.',
      what: 'The battle was fought on 22 March 1421 at Baugé. Buchan’s Franco-Scottish soldiers broke Clarence’s men in a sharp fight. The duke was killed during the action, and the English attack failed. The town gives the engagement its name. What the day contains is that defeat and the death of Henry V’s brother at the head of the English column.',
      consequence: 'Buchan’s victory stopped that English column. Clarence’s death removed the king’s brother from the war in France. The Hundred Years’ War did not end at Baugé, but the field was a clear reverse for the English and a success for the Franco-Scottish army the earl commanded.',
    },
    university: {
      cause: 'By 1421 the English war in France was being carried by captains who answered to Henry V, and the Duke of Clarence was the brother sent with a field force into the country south of the English holdings. The Dauphin’s defence drew on Scottish soldiers as well as French ones. John Stewart, Earl of Buchan, was the Scot placed over that combined army. Clarence’s march brought him against Buchan at Baugé. The cause is that meeting of an English column with a Franco-Scottish army already posted to resist it.',
      what: '22 March 1421 is the date of the collision. The ground is the town of Baugé. Clarence led the English into the fight and was killed before it ended. Buchan’s soldiers held and turned the attack back on the column that had offered it. The duke’s death and the failure of his assault are the course of the day. The engagement takes its name from the town where the two hosts met.',
      consequence: 'The reverse cost England the duke who had been conducting this southern stroke, and it heartened the Dauphin’s party, whose Scottish contingent under Buchan had beaten a royal brother. Henry V remained king, and the war in France continued under other English captains, but those later campaigns are not the result of this afternoon. The result is the Franco-Scottish victory at Baugé on 22 March 1421 and the death of the Duke of Clarence in that defeat.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Baug%C3%A9',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-bauge/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Clarence commanded English soldiers on campaign in France. Allied French and Scottish warriors marched out under Buchan.",
    what: "Franco-Scottish troops routed Clarence’s soldiers at Baugé on 22 March 1421. Clarence died fighting.",
    consequence: "England suffered a painful Hundred Years’ War setback. Losing Clarence shook English morale.",
  },
};

const huguesQuieret: EraFigure = {
  id: 'hugues_quieret',
  name: 'Hugues Quiéret',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia says he was beheaded after capture. British Battles names him as a French commander and does not describe that death.',
  bio: {
    primary: 'Hugues Quiéret, admiral of France, commanded the French fleet with Nicolas Béhuchet at Sluys on 24 June 1340. Edward III’s English fleet defeated them.',
    secondary: 'Quiéret held the French admiral’s place in the harbour fight at Sluys. On 24 June 1340 he and Béhuchet, the constable, had a fleet lying in the inlet between Zeeland and West Flanders when Edward III attacked. The English broke that fleet. Quiéret’s command is the part of the day that belongs to him: he was the admiral of the force Edward defeated in the roadstead.',
    university: 'Hugues Quiéret was the Breton knight who served as Admiral of France when the fleets met at Sluys. The harbour, later called Sluis, stands on the old inlet between Zeeland and West Flanders. On 24 June 1340 he shared the French command with Nicolas Béhuchet, and Edward III brought the English ships into the roadstead against them. The French line was broken and the English kept the anchorage. He is the admiral who lost that opening naval battle of the war.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Sluys',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-sluys/',
      publisher: 'British Battles',
    },
  ],
};

const nicolasBehuchet: EraFigure = {
  id: 'nicolas_behuchet',
  name: 'Nicolas Béhuchet',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  bio: {
    primary: 'Nicolas Béhuchet commanded the French fleet with Hugues Quiéret at Sluys on 24 June 1340. He was captured and hanged after Edward III’s victory.',
    secondary: 'Béhuchet was constable of France and one of the two French leaders in the harbour at Sluys. On 24 June 1340 the English fleet under Edward III defeated the ships he and Admiral Quiéret had drawn up in the inlet. Béhuchet was taken in that defeat and hanged. That command, and the hanging that followed it, are the life that belongs to the day.',
    university: 'Nicolas Béhuchet held the constable’s rank in the French fleet that waited at Sluys, the harbour between Zeeland and West Flanders which later ages call Sluis. He shared the command with Admiral Hugues Quiéret. On 24 June 1340 Edward III attacked in the roadstead and destroyed the French battle line. Béhuchet was captured and hanged after the fight, a punishment set down for the constable who had lost the anchorage. The life these accounts share is the commander who was hanged when the English fleet won at Sluys.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Sluys',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-sluys/',
      publisher: 'British Battles',
    },
  ],
};

const henryIv: EraFigure = {
  id: 'henry_iv',
  name: 'Henry IV',
  role: 'ruler',
  country: 'England',
  allegiance: 'England',
  bio: {
    primary: 'King Henry IV defeated the rebel army of Henry Hotspur Percy at Shrewsbury on 21 July 1403. Hotspur was killed by an arrow.',
    secondary: 'Henry IV was the king Hotspur rose against in 1403. He brought a royal army to Shrewsbury, with his son Henry of Monmouth beside him, and on 21 July fought the rebels Hotspur had raised in Cheshire. The king’s side won, and Hotspur was killed by an arrow. Henry IV kept the throne. The win at Shrewsbury is what this day adds to his reign.',
    university: 'Henry IV met the Percy rising at Shrewsbury, in the west of England, on 21 July 1403. Hotspur had raised a rebel army in Cheshire, with the Earl of Worcester and the Earl of Douglas among those who stood against the crown. The king commanded the royal host in person, and Prince Henry of Monmouth fought with him and was wounded. Hotspur fell to an arrow, the rebel army broke, and Henry IV remained king. His life in this battle is the monarch who crushed that rising and kept his crown.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Shrewsbury',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-shrewsbury/',
      publisher: 'British Battles',
    },
  ],
};

const henryHotspur: EraFigure = {
  id: 'henry_hotspur',
  name: 'Henry Hotspur Percy',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  bio: {
    primary: 'Henry Hotspur Percy led a rebel army against King Henry IV at Shrewsbury on 21 July 1403. He was killed by an arrow, and the rising failed.',
    secondary: 'Hotspur, Sir Henry Percy, turned against Henry IV and raised men in Cheshire in July 1403. He brought that rebel army to Shrewsbury, where the king and Prince Henry of Monmouth met him on 21 July. An arrow killed Hotspur during the battle, and his men gave way. The life is the rebel captain who died at Shrewsbury and did not unseat the king.',
    university: 'Sir Henry Percy, called Hotspur, was the Percy lord who challenged Henry IV in 1403. He came south, raised a rebel army in Cheshire, and stood at Shrewsbury with his uncle the Earl of Worcester and with Archibald, Earl of Douglas. On 21 July the king’s army brought him to battle. Hotspur was killed by an arrow, the rebel ranks dissolved, and the bid to pull Henry from the throne failed. He is the captain who died by that arrow on the field at Shrewsbury.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Shrewsbury',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-shrewsbury/',
      publisher: 'British Battles',
    },
  ],
};

const dukeOfClarence: EraFigure = {
  id: 'duke_of_clarence',
  name: 'Duke of Clarence',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia names him Thomas, Duke of Clarence, the king’s brother. British Battles calls him the Duke of Clarence, King Henry V’s younger brother. Both record his death at Baugé.',
  bio: {
    primary: 'The Duke of Clarence, younger brother of King Henry V, led the English at Baugé on 22 March 1421. He was killed when the Earl of Buchan’s army defeated them.',
    secondary: 'Clarence was the brother Henry V sent with an English column into France in 1421. On 22 March he met the Franco-Scottish army of John Stewart, Earl of Buchan, at Baugé. The attack failed, and Clarence was killed on the field. His command and that death are the loss of a royal brother in the defeat at Baugé.',
    university: 'The Duke of Clarence was King Henry V’s younger brother and the English captain at Baugé. In 1421 he carried a field force against the Dauphin’s defenders, among them the Scottish soldiers commanded by the Earl of Buchan. The armies fought on 22 March 1421. Clarence was killed before the day ended, and his column was beaten. The Hundred Years’ War went on under other English leaders, but those later years are not this life. The life is the duke who died at Baugé when Buchan’s Franco-Scottish army won.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Baug%C3%A9',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-bauge/',
      publisher: 'British Battles',
    },
  ],
};

const johnStewartBuchan: EraFigure = {
  id: 'john_stewart_buchan',
  name: 'John Stewart, Earl of Buchan',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  bio: {
    primary: 'John Stewart, Earl of Buchan, commanded the Franco-Scottish army that defeated the English at Baugé on 22 March 1421. The Duke of Clarence was killed in that defeat.',
    secondary: 'Buchan led Scots who were serving with the Dauphin when the Duke of Clarence brought an English column to Baugé. On 22 March 1421 his Franco-Scottish army broke that column and killed the duke. The victory was his as commander of the side that held the field. The life told of him is that command and that success against Henry V’s brother.',
    university: 'John Stewart, Earl of Buchan, was the Scottish lord placed over the Franco-Scottish army at Baugé. He commanded men who had come to strengthen the Dauphin’s defence of France against the English. On 22 March 1421 the Duke of Clarence, Henry V’s younger brother, attacked, and Buchan’s soldiers defeated him. Clarence died in the fight. Buchan’s life on that day is the commander whose army won at Baugé and ended the duke’s campaign.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Baug%C3%A9',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-bauge/',
      publisher: 'British Battles',
    },
  ],
};

const sluys1340Place: EraLine = {
  id: 'sluys_1340_place',
  name: 'English approach from Blankenberge to Sluys',
  from: '1340-06-24',
  to: '1340-06-24',
  domain: 'sea',
  routeKind: 'march',
  mover: 'England',
  summary:
    'Edward III’s fleet came off Blankenberge and on 24 June 1340 defeated the French fleet in the harbour of Sluys.',
  waypoints: [
    { name: 'Blankenberge', lat: 51.3112589, lng: 3.1323429 },
    { name: 'Sluis', lat: 51.3083996, lng: 3.3874159 },
  ],
  sources: sluys1340.sources,
};

const sluys1340Links: EraLink[] = [
  { lineId: 'sluys_1340_place', eventId: 'sluys_1340', at: 0 },
  { lineId: 'sluys_1340_place', eventId: 'sluys_1340', at: 1 },
];

const shrewsbury1403Place: EraLine = {
  id: 'shrewsbury_1403_place',
  name: 'Shrewsbury',
  from: '1403-07-21',
  to: '1403-07-21',
  domain: 'land',
  routeKind: 'site',
  mover: 'England',
  summary: 'On 21 July 1403 King Henry IV’s army defeated Henry Hotspur Percy at Shrewsbury, and Hotspur was killed by an arrow.',
  waypoints: [
    { name: 'Shrewsbury', lat: 52.707755, lng: -2.7540658 },
  ],
  sources: shrewsbury1403.sources,
};

const shrewsbury1403Links: EraLink[] = [
  { lineId: 'shrewsbury_1403_place', eventId: 'shrewsbury_1403', at: 0 },
];

const bauge1421Place: EraLine = {
  id: 'bauge_1421_place',
  name: 'Baugé',
  from: '1421-03-22',
  to: '1421-03-22',
  domain: 'land',
  routeKind: 'site',
  mover: 'Scotland',
  summary: 'On 22 March 1421 the Franco-Scottish army of the Earl of Buchan defeated the Duke of Clarence at Baugé, and Clarence was killed.',
  waypoints: [
    { name: 'Baugé', lat: 47.5422732, lng: -0.1040831 },
  ],
  sources: bauge1421.sources,
};

const bauge1421Links: EraLink[] = [
  { lineId: 'bauge_1421_place', eventId: 'bauge_1421', at: 0 },
];

const chesterBerwick1403: EraLine = {
  id: 'chester_berwick_1403',
  name: 'Hotspur’s march from Chester to Berwick',
  from: '1403-07-21',
  to: '1403-07-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary:
    'In July 1403 Hotspur marched south from Chester, found Shrewsbury held against him, and fought near the village of Berwick.',
  waypoints: [
    { name: 'Chester', lat: 53.1908873, lng: -2.8908955 },
    { name: 'Shrewsbury', lat: 52.707755, lng: -2.7540658 },
    { name: 'Berwick', lat: 52.7281619, lng: -2.7808323 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Shrewsbury', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/shrewsbury-battle',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const chesterBerwick1403Links: EraLink[] = [
  { lineId: 'chester_berwick_1403', eventId: 'shrewsbury_1403', at: 0 },
  { lineId: 'chester_berwick_1403', eventId: 'shrewsbury_1403', at: 1 },
  { lineId: 'chester_berwick_1403', eventId: 'shrewsbury_1403', at: 2 },
];

const lemansVieilBauge1421: EraLine = {
  id: 'lemans_vieil_bauge_1421',
  name: 'Clarence’s march from Le Mans to Vieil-Baugé',
  from: '1421-03-22',
  to: '1421-03-22',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary:
    'In March 1421 the Duke of Clarence marched past Le Mans to Angers, turned to Beaufort-en-Vallée, and rode on through Baugé to Vieil-Baugé, where he was killed.',
  waypoints: [
    { name: 'Le Mans', lat: 48.0073849, lng: 0.1967849 },
    { name: 'Angers', lat: 47.4739884, lng: -0.5515588 },
    { name: 'Beaufort-en-Vallée', lat: 47.4399966, lng: -0.216218 },
    { name: 'Baugé', lat: 47.5422732, lng: -0.1040831 },
    { name: 'Vieil-Baugé', lat: 47.5315105, lng: -0.1199307 },
  ],
  sources: [
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-bauge/', publisher: 'British Battles' },
    { url: 'https://www.historyofwar.org/articles/battles_bauge.html', publisher: 'History of War' },
  ],
};

const lemansVieilBauge1421Links: EraLink[] = [
  { lineId: 'lemans_vieil_bauge_1421', eventId: 'bauge_1421', at: 0 },
  { lineId: 'lemans_vieil_bauge_1421', eventId: 'bauge_1421', at: 1 },
  { lineId: 'lemans_vieil_bauge_1421', eventId: 'bauge_1421', at: 2 },
  { lineId: 'lemans_vieil_bauge_1421', eventId: 'bauge_1421', at: 3 },
  { lineId: 'lemans_vieil_bauge_1421', eventId: 'bauge_1421', at: 4 },
];

export const LATE_MEDIEVAL_ROUND11_EVENTS: EraEvent[] = [
  sluys1340, shrewsbury1403, bauge1421,
];

export const LATE_MEDIEVAL_ROUND11_FIGURES: EraFigure[] = [
  huguesQuieret, nicolasBehuchet, henryIv, henryHotspur, dukeOfClarence, johnStewartBuchan,
];

export const LATE_MEDIEVAL_ROUND11_LINES: EraLine[] = [
  sluys1340Place, shrewsbury1403Place, chesterBerwick1403, bauge1421Place, lemansVieilBauge1421,
];

export const LATE_MEDIEVAL_ROUND11_LINKS: EraLink[] = [
  ...sluys1340Links, ...shrewsbury1403Links, ...chesterBerwick1403Links, ...bauge1421Links, ...lemansVieilBauge1421Links,
];

const verneuil1424: EraEvent = {
  id: 'verneuil_1424',
  date: '1424-08-17',
  precision: 'day',
  title: 'Battle of Verneuil',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France', 'Scotland'],
  figures: ['duke_of_bedford', 'archibald_earl_douglas', 'john_stewart_buchan'],
  note: 'British Battles calls Henry V’s son Richard II. Wikipedia names him Henry VI. Troop numbers differ, so none is given. British Battles sends Bedford from Ivry through Évreux and Damville. Wikipedia has him march to Verneuil after the siege of Ivry and does not name Évreux or Damville.',
  mapNote: 'After the siege of Ivry, Bedford marched to Verneuil-sur-Avre, where his English army defeated a Franco-Scottish army on 17 August 1424.',
  levels: {
    primary: {
      cause: 'John, Duke of Bedford, led an English army in France against a Franco-Scottish army whose Scots were commanded by the Earl of Douglas and the Earl of Buchan.',
      what: 'On 17 August 1424 Bedford’s men defeated that Franco-Scottish army at Verneuil, and Douglas and Buchan were killed.',
      consequence: 'The English victory destroyed the Scottish contingent, and Bedford’s army held the field at Verneuil.',
    },
    secondary: {
      cause: 'Henry V’s brother John, Duke of Bedford, stayed in France as regent and carried the war against the Dauphin. Through the summer of 1424 a Franco-Scottish army came up against him. Archibald, Earl of Douglas, and John Stewart, Earl of Buchan, led the Scots in that host. Bedford’s soldiers had been pressing the siege of Ivry. The allies seized Verneuil, and Bedford marched his army there to fight them.',
      what: 'The armies fought on 17 August 1424 at Verneuil. Bedford commanded the English on the field. The Franco-Scottish host was beaten on the open ground beside the town, and the struggle ended with Douglas dead and Buchan dead beside him. English soldiers remained in possession when the allied ranks broke.',
      consequence: 'Bedford’s success cost the Dauphin the Scottish earls who had headed that contingent, and it scattered the Scots who had marched with them. Fighting in France continued under other captains after this day. What the day itself left was an English army still at Verneuil, and two Scottish earls slain.',
    },
    university: {
      cause: 'After Henry V died, the English effort in France rested with his brother John, Duke of Bedford, who ruled as regent for the king’s young son and was expected to hold Normandy. The Dauphin’s party drew on Scottish soldiers who had already been serving in France. In 1424 those Scots were headed by Archibald, Earl of Douglas, and by John Stewart, Earl of Buchan, inside a larger Franco-Scottish host. Bedford’s campaign that summer included the siege of Ivry. The allies did not bring him to battle there. They occupied Verneuil instead, and he turned his field army against that town. The move from Ivry to Verneuil is how the two hosts came to fight.',
      what: 'The date of the collision is 17 August 1424, and the place is Verneuil. Bedford directed the English battle. The allies stood in open country by the town and were defeated there. Douglas fell during the fighting, and Buchan was killed in the same defeat, so the Scottish command did not outlast the day. The allied army had occupied Verneuil only a short time before, after Bedford had been at the siege of Ivry and had brought his men on. The action is his victory on that August day, and the deaths of the two earls.',
      consequence: 'The result stripped the Dauphin of the Scottish captains who had given him this field army. Douglas was dead, Buchan was dead, and the Scottish contingent ceased to be a formed body of troops. Bedford was still the English commander in France when the fighting stopped, and Verneuil was no longer an allied possession. Later sieges and later battles belong to other campaigns. The settlement of 17 August 1424 is the English win at Verneuil and the loss of those two earls.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Verneuil',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-verneuil/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Bedford guided English troops across French soil. Combined French and Scottish regiments opposed him under Douglas and Buchan.",
    what: "Bedford’s soldiers crushed their opponents at Verneuil on 17 August 1424. Both Scottish earls perished.",
    consequence: "Verneuil wiped out Scotland’s fighting force in France. Bedford’s English troops dominated the battlefield.",
  },
};

const patay1429: EraEvent = {
  id: 'patay_1429',
  date: '1429-06-18',
  precision: 'day',
  title: 'Battle of Patay',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['la_hire', 'john_fastolf', 'john_talbot'],
  note: 'Wikipedia says Joan of Arc was not present at the fighting and stayed with the main body. British Battles places her in the rear-guard and spells La Hire’s companion Xantrailles. Army sizes differ, so none is given. Fastolf joined Talbot at Meung-sur-Loire in the Wikipedia account and at Janville in the British Battles account. Both have him leave Paris before the fight at Patay.',
  mapNote: 'A French army took Jargeau and Beaugency, and on 18 June 1429 defeated the English near Patay. Sir John Fastolf’s men had left Paris and were brought to that fight.',
  levels: {
    primary: {
      cause: 'After the English siege of Orléans failed, the Duke of Alençon led a French army against the Loire towns the English still held.',
      what: 'On 18 June 1429 La Hire’s vanguard defeated the English near Patay, north of Orléans, and Lord Talbot was captured.',
      consequence: 'Sir John Fastolf’s men were driven off the field, and the French held the ground by Patay.',
    },
    secondary: {
      cause: 'The English siege of Orléans collapsed in May 1429, and English garrisons remained in Loire towns that included Jargeau and Beaugency. The Duke of Alençon’s army then went against those places. On 12 June the French stormed Jargeau. On 18 June the garrison of Beaugency surrendered. Sir John Fastolf had brought up an English reinforcement, and Lord Talbot was with that force when Beaugency was not saved.',
      what: 'That same day the French followed the retreating English and caught them near Patay, a town north of Orléans. La Hire led the mounted vanguard that struck the English archers. Talbot was taken prisoner in the fight. Fastolf’s portion of the army left the ground. Joan of Arc was with the French and was kept to the rear, so the charge that broke the English line was La Hire’s.',
      consequence: 'French soldiers held the field near Patay, Talbot was a prisoner, and the English battle order had gone. Jargeau and Beaugency were already in French hands during that June. The Loire fighting that followed the relief of Orléans now included a victory in the open. Fastolf did not keep his men standing on the ground at Patay.',
    },
    university: {
      cause: 'When the English siege of Orléans ended in May 1429, English garrisons still held posts along the Loire and a French army was free to attack them. The Duke of Alençon commanded that army. Its first town in this run was Jargeau, stormed on 12 June 1429. The French then moved on Beaugency, and the English garrison there surrendered on 18 June, the morning of the battle that followed. Sir John Fastolf had come with a relieving column, and Lord Talbot joined the attempt to save the Loire posts, but Beaugency was not recovered. Once the English turned away, the French pursued. The fight at Patay came out of that pursuit, hard on the loss of Jargeau and the surrender at Beaugency.',
      what: 'The battle was fought on 18 June 1429 at Patay, north of Orléans. A mounted French advanced guard under La Hire, with Poton de Xaintrailles beside him, charged the English archers and broke their line. Talbot, who had been posted in front of the English main body, was captured. When that English order collapsed, Fastolf’s men quit the field. Joan of Arc stayed with the French rear and did not lead the vanguard that struck. The day’s action is that charge, Talbot’s capture, and the English flight from Patay.',
      consequence: 'Patay set a field victory beside the relief of Orléans and the taking of Jargeau and Beaugency. Talbot’s capture took a senior English captain out of the Loire fighting. Fastolf’s column did not restore the posts he had marched to support. Alençon’s army was the force left with the ground. The outcome on 18 June 1429 is a French victory near Patay, an English army beaten in the open, and Talbot a prisoner of the French.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Patay',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-patay/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Following Orléans’s rescue, the Duke of Alençon attacked Loire strongholds. French troops targeted English garrisons.",
    what: "French scouts crushed English defenders outside Patay. Troops seized Lord Talbot alive on 18 June 1429.",
    consequence: "Fastolf’s surviving soldiers fled the battlefield. French forces controlled the area north of Orléans.",
  },
};

const orleans1429: EraEvent = {
  id: 'orleans_1429',
  date: '1429-05-08',
  precision: 'day',
  title: 'Siege of Orléans',
  kind: 'siege',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['joan_of_arc', 'dunois', 'john_talbot'],
  note: 'Wikipedia dates the siege from 12 October 1428. British Battles has an English force at Orléans on 7 October and the Earl of Salisbury joining on 12 October. The relief left Blois on 27 or 28 April in the Wikipedia account and on 17 April in the British Battles account. Salisbury’s death is dated 3 November 1428 only in the British Battles account. Both put his camp at Olivet. Wikipedia has him there on 7 October 1428 and British Battles on 12 October. De la Pole took Jargeau on 5 October in both, then Châteauneuf, which Wikipedia names Châteauneuf-sur-Loire. Wikipedia has Salisbury recover the area around Chartres and does not say the army entered the city.',
  mapNote: 'Joan of Arc came from Chinon to the relief at Blois, which set out for Orléans, and on 8 May 1429 the English abandoned the siege. Salisbury’s army took Janville, Meung and Beaugency, and camped at Olivet. Another column took Jargeau and Châteauneuf.',
  levels: {
    primary: {
      cause: 'In October 1428 an English army besieged Orléans, the Loire city held for the Dauphin and defended by Dunois.',
      what: 'Joan of Arc came with a relief that set out from Blois, and on 8 May 1429 the English abandoned the siege.',
      consequence: 'The English failed to take Orléans, and the city remained in French hands under Dunois.',
    },
    secondary: {
      cause: 'Orléans stood on the Loire between the English hold on northern France and the Dauphin’s country south of the river. In October 1428 an English army invested the city, with the Earl of Salisbury at the opening of the operation. Dunois commanded the defenders inside the walls. The blockade ran through the winter. In the spring a French relief was gathered to break it.',
      what: 'That relief set out from Blois with Joan of Arc in the army, and she reached Orléans while the English were still outside. French attacks then loosened the ring of forts. On the morning of 8 May 1429 the English drew up beyond the walls. The French stayed inside the city and did not accept a battle. The English marched away, and the siege ended.',
      consequence: 'Orléans was still a French city when the English left. The withdrawal on 8 May 1429 closed a siege that had begun the previous October. Joan’s arrival with the column from Blois, and Dunois’s command of the defence, are the French leadership of that relief. The wider war went on, but the attempt to take Orléans had failed.',
    },
    university: {
      cause: 'Orléans was the crossing of the Loire that lay between English power in northern France and the Dauphin’s lands to the south. In October 1428 an English army opened a siege. The Earl of Salisbury conducted the first weeks, and he was wounded and died before the operation was over. Other English captains, among them Lord Talbot, carried the siege on through the winter while forts closed the approaches to the city. Inside the walls, Dunois prepared the defence and watched the ring tighten. The crisis was that siege: an English army determined to take Orléans, and a French garrison determined to keep it.',
      what: 'Joan of Arc joined the relief column that left Blois to reach the besieged city. Dunois was already the captain of the defence she came to strengthen. After the relief reached Orléans, the French pressed the English works around the city. On the morning of 8 May 1429 the English assembled outside the fortifications and offered battle. The French remained within the city. The English then marched away and gave up the siege. The action of the day is the relief that had come from Blois and the English departure on 8 May.',
      consequence: 'The siege had failed, and Orléans stayed French once the English were no longer camped about it. Joan left the city with the credit of the leader who had come from Blois and seen the besiegers depart. Dunois remained the captain who had held the defence. English commanders who had stood outside on that last morning, Talbot among them, left with the withdrawing army. Later fighting along the Loire is another campaign. What this siege decided is the English abandonment of Orléans on 8 May 1429.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Orléans_(1428–1429)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/siege-of-orleans/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Enemy soldiers surrounded a vital river town. Inside, royal defenders waited for rescue.",
    what: "Young Joan rode from Blois with fresh helpers. Soon, the attackers packed up and marched away.",
    consequence: "The town stayed free. Cheers rang out because the invaders could not break inside.",
  },
};

const dukeOfBedford: EraFigure = {
  id: 'duke_of_bedford',
  name: 'John, Duke of Bedford',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'British Battles calls Henry V’s son Richard II. Wikipedia names him Henry VI.',
  bio: {
    primary: 'John, Duke of Bedford, brother of Henry V, commanded the English at Verneuil on 17 August 1424 and defeated the Franco-Scottish army.',
    secondary: 'Bedford was Henry V’s brother and the regent who kept the English war in France. On 17 August 1424 he led the army that fought a Franco-Scottish host at Verneuil, after campaigning at the siege of Ivry. Douglas and Buchan were killed in the defeat. His part in the battle is that command and that victory.',
    university: 'John, Duke of Bedford, is the English regent who fought at Verneuil. He was Henry V’s brother, and after the king’s death he directed the war in France for the young heir. In the summer of 1424 his army was at the siege of Ivry, then marched to Verneuil when the allies occupied the town. On 17 August he defeated them. The Earl of Douglas and the Earl of Buchan died in that defeat. Bedford’s life in this battle is the regent who won the field and survived as the English commander in France.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Verneuil',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-verneuil/',
      publisher: 'British Battles',
    },
  ],
};

const archibaldEarlDouglas: EraFigure = {
  id: 'archibald_earl_douglas',
  name: 'Archibald, Earl of Douglas',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'British Battles calls him the fourth earl. Wikipedia calls him Earl of Douglas.',
  bio: {
    primary: 'Archibald, Earl of Douglas, led the Scots in the Franco-Scottish army at Verneuil on 17 August 1424 and was killed in the defeat.',
    secondary: 'Douglas brought a Scottish contingent to the Dauphin’s side in France. On 17 August 1424 he stood with the Earl of Buchan in the army Bedford defeated at Verneuil. He was killed on the field. The life is the Scottish earl who died in that English victory.',
    university: 'Archibald, Earl of Douglas, was a Scottish lord serving with the Dauphin when the armies met at Verneuil. He and John Stewart, Earl of Buchan, headed the Scots in the Franco-Scottish host. Bedford’s English army brought them to battle on 17 August 1424, after the allies had taken the town and the English had come on from Ivry. Douglas was killed before the day ended, and the Scottish contingent was destroyed with him. His life here is the earl who fell at Verneuil in the service of that French cause.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Verneuil',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-verneuil/',
      publisher: 'British Battles',
    },
  ],
};

const laHire: EraFigure = {
  id: 'la_hire',
  name: 'La Hire',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'British Battles spells his companion at Patay Xantrailles. Wikipedia spells the name Xaintrailles.',
  bio: {
    primary: 'La Hire led the French vanguard at Patay on 18 June 1429, defeated the English, and saw Lord Talbot captured.',
    secondary: 'La Hire commanded the mounted advanced guard in the Duke of Alençon’s army during the Loire fighting of June 1429. On 18 June, after Jargeau had been stormed and Beaugency had surrendered, he led the charge near Patay that broke the English archers. Talbot was captured. La Hire’s life in the battle is that vanguard command and that blow.',
    university: 'La Hire is the captain of the French vanguard at Patay. He served in the army the Duke of Alençon led along the Loire after Orléans was relieved. The French took Jargeau on 12 June 1429 and received Beaugency’s surrender on 18 June, then pursued the English. At Patay, north of Orléans, La Hire’s mounted men struck the English line. Lord Talbot was taken, and Sir John Fastolf’s men left the field. Joan of Arc remained with the rear and did not lead this charge. La Hire’s part is the attack that decided the day.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Patay',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-patay/',
      publisher: 'British Battles',
    },
  ],
};

const johnFastolf: EraFigure = {
  id: 'john_fastolf',
  name: 'Sir John Fastolf',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia has him join Talbot at Meung-sur-Loire. British Battles has the join at Janville.',
  bio: {
    primary: 'Sir John Fastolf commanded English troops at Patay on 18 June 1429. La Hire’s vanguard defeated them, and Fastolf’s men left the field.',
    secondary: 'Fastolf brought an English reinforcement toward the Loire towns after the siege of Orléans failed. He was with Lord Talbot when Beaugency surrendered on 18 June 1429 and the French pursued. At Patay his men did not hold. They quit the ground after La Hire’s charge, while Talbot was captured. The life is the English commander whose troops were driven off that day.',
    university: 'Sir John Fastolf is the English captain who tried to support the Loire garrisons in June 1429 and lost at Patay. He had marched with a relieving force after Orléans fell to the French relief. Lord Talbot joined him, and together they failed to save Beaugency, which surrendered on 18 June. The French pursuit caught the English near Patay. When La Hire’s vanguard broke the archers, Fastolf’s men left the field and Talbot was taken. His life in this fight is the commander who could not hold the English line.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Patay',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-patay/',
      publisher: 'British Battles',
    },
  ],
};

const joanOfArc: EraFigure = {
  id: 'joan_of_arc',
  name: 'Joan of Arc',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia has the relief leave Blois on 27 or 28 April 1429. British Battles dates that departure 17 April 1429.',
  story: 'She joined the column that left Blois to save the city. On 8 May 1429 the besiegers marched off.',
  bio: {
    primary: 'Joan of Arc came with the French relief from Blois to Orléans, and on 8 May 1429 the English abandoned the siege.',
    secondary: 'Joan joined the army that set out from Blois to relieve Orléans in the spring of 1429. She reached the city while the English were still encamped outside. On 8 May the English drew up for battle, the French stayed within the walls, and the besiegers marched away. Her life in this siege is the relief she accompanied and the English departure that ended it.',
    university: 'Joan of Arc is the French leader who arrived with the column from Blois during the English siege of Orléans. The siege had been open since October 1428, with Dunois commanding the defence inside the city. Joan’s company reached Orléans, and in the first days of May the French pressed the English works. On the morning of 8 May 1429 the English offered battle outside the walls. The French did not come out. The English then abandoned the siege and marched off. Joan’s part is the relief from Blois and the failure of the English to take the city.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Orléans_(1428–1429)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/siege-of-orleans/',
      publisher: 'British Battles',
    },
  ],
};

const dunois: EraFigure = {
  id: 'dunois',
  name: 'Dunois',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia also calls him Jean de Dunois and the Bastard of Orléans. British Battles calls him the Bastard of Orléans.',
  bio: {
    primary: 'Dunois commanded the French defence of Orléans during the English siege, which the English abandoned on 8 May 1429.',
    secondary: 'Dunois was the captain inside Orléans when the English invested the city in October 1428. He held the defence through the winter. Joan of Arc then arrived with a relief that had set out from Blois. On 8 May 1429 the English marched away. His life in the siege is that command of the city and the survival of Orléans.',
    university: 'Dunois is the French commander who prepared Orléans for siege and held it until the English left. From October 1428 an English army, opened under the Earl of Salisbury, closed the city with forts. Dunois watched that ring from inside the walls and kept the garrison in the field of the defence. The relief column that included Joan of Arc came from Blois. On 8 May 1429 the English formed outside the fortifications, were not fought in the open, and abandoned the siege. Dunois’s life here is the captain whose city was still French when they departed.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Orléans_(1428–1429)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/siege-of-orleans/',
      publisher: 'British Battles',
    },
  ],
};

const verneuil1424Place: EraLine = {
  id: 'verneuil_1424_place',
  name: 'Ivry to Verneuil',
  from: '1424-08-17',
  to: '1424-08-17',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 17 August 1424 Bedford left the siege of Ivry, marched to Verneuil, and defeated a Franco-Scottish army there. Douglas and Buchan were killed.',
  waypoints: [
    { name: 'Ivry-la-Bataille', lat: 48.8852099, lng: 1.4579416 },
    { name: 'Verneuil-sur-Avre', lat: 48.7373168, lng: 0.9434229 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Verneuil',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-verneuil/',
      publisher: 'British Battles',
    },
  ],
};

const verneuil1424PlaceLinks: EraLink[] = [
  { lineId: 'verneuil_1424_place', eventId: 'verneuil_1424', at: 0 },
  { lineId: 'verneuil_1424_place', eventId: 'verneuil_1424', at: 1 },
];

const jargeauBeaugencyPatay1429: EraLine = {
  id: 'jargeau_beaugency_patay_1429',
  name: 'French march from Jargeau to Patay',
  from: '1429-06-12',
  to: '1429-06-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In June 1429 a French army took Jargeau, received the surrender of Beaugency, and on 18 June defeated the English near Patay.',
  waypoints: [
    { name: 'Jargeau', lat: 47.8649447, lng: 2.1242805 },
    { name: 'Beaugency', lat: 47.7778775, lng: 1.6311944 },
    { name: 'Patay', lat: 48.0485312, lng: 1.6938455 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Patay',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-patay/',
      publisher: 'British Battles',
    },
  ],
};

const jargeauBeaugencyPatay1429Links: EraLink[] = [
  { lineId: 'jargeau_beaugency_patay_1429', eventId: 'patay_1429', at: 0 },
  { lineId: 'jargeau_beaugency_patay_1429', eventId: 'patay_1429', at: 1 },
  { lineId: 'jargeau_beaugency_patay_1429', eventId: 'patay_1429', at: 2 },
];

const bloisOrleans1429: EraLine = {
  id: 'blois_orleans_1429',
  name: 'French relief from Chinon to Orléans',
  from: '1429-04',
  to: '1429-05-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'Joan of Arc came from Chinon to the French relief at Blois, which set out for Orléans, and on 8 May 1429 the English abandoned the siege.',
  waypoints: [
    { name: 'Chinon', lat: 47.1667182, lng: 0.2402095 },
    { name: 'Blois', lat: 47.5876861, lng: 1.3337639 },
    { name: 'Orléans', lat: 47.9030936, lng: 1.9085115 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Orléans_(1428–1429)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/siege-of-orleans/',
      publisher: 'British Battles',
    },
  ],
};

const bloisOrleans1429Links: EraLink[] = [
  { lineId: 'blois_orleans_1429', eventId: 'orleans_1429', at: 0 },
  { lineId: 'blois_orleans_1429', eventId: 'orleans_1429', at: 1 },
  { lineId: 'blois_orleans_1429', eventId: 'orleans_1429', at: 2 },
];

const janvilleOlivetOrleans1428: EraLine = {
  id: 'janville_olivet_orleans_1428',
  name: 'English approach from Janville to Olivet',
  from: '1428',
  to: '1428-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'In 1428 the Earl of Salisbury’s English army took Janville, then Meung and Beaugency, and camped at Olivet for the siege of Orléans.',
  waypoints: [
    { name: 'Janville', lat: 48.2002444, lng: 1.8820510 },
    { name: 'Meung-sur-Loire', lat: 47.8268972, lng: 1.6968055 },
    { name: 'Beaugency', lat: 47.7778775, lng: 1.6311944 },
    { name: 'Olivet', lat: 47.8650984, lng: 1.9015752 },
  ],
  sources: orleans1429.sources,
};

const janvilleOlivetOrleans1428Links: EraLink[] = [
  { lineId: 'janville_olivet_orleans_1428', eventId: 'orleans_1429', at: 0 },
  { lineId: 'janville_olivet_orleans_1428', eventId: 'orleans_1429', at: 1 },
  { lineId: 'janville_olivet_orleans_1428', eventId: 'orleans_1429', at: 2 },
  { lineId: 'janville_olivet_orleans_1428', eventId: 'orleans_1429', at: 3 },
];

const jargeauChateauneuf1428: EraLine = {
  id: 'jargeau_chateauneuf_1428',
  name: 'English column from Jargeau to Châteauneuf',
  from: '1428-10-05',
  to: '1428-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 5 October 1428 an English column took Jargeau and went on to Châteauneuf.',
  waypoints: [
    { name: 'Jargeau', lat: 47.8649447, lng: 2.1242805 },
    { name: 'Châteauneuf-sur-Loire', lat: 47.8641162, lng: 2.2192237 },
  ],
  sources: orleans1429.sources,
};

const jargeauChateauneuf1428Links: EraLink[] = [
  { lineId: 'jargeau_chateauneuf_1428', eventId: 'orleans_1429', at: 0 },
  { lineId: 'jargeau_chateauneuf_1428', eventId: 'orleans_1429', at: 1 },
];

const parisPatay1429: EraLine = {
  id: 'paris_patay_1429',
  name: 'English march from Paris to Patay',
  from: '1429-06',
  to: '1429-06-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'In June 1429 Sir John Fastolf’s English army left Paris and was brought to battle near Patay on 18 June.',
  waypoints: [
    { name: 'Paris', lat: 48.8534951, lng: 2.3483915 },
    { name: 'Patay', lat: 48.0485312, lng: 1.6938455 },
  ],
  sources: patay1429.sources,
};

const parisPatay1429Links: EraLink[] = [
  { lineId: 'paris_patay_1429', eventId: 'patay_1429', at: 0 },
  { lineId: 'paris_patay_1429', eventId: 'patay_1429', at: 1 },
];

export const LATE_MEDIEVAL_ROUND12_EVENTS: EraEvent[] = [
  verneuil1424, orleans1429, patay1429,
];

export const LATE_MEDIEVAL_ROUND12_FIGURES: EraFigure[] = [
  dukeOfBedford, archibaldEarlDouglas, laHire, johnFastolf, joanOfArc, dunois,
];

export const LATE_MEDIEVAL_ROUND12_LINES: EraLine[] = [
  verneuil1424Place, jargeauBeaugencyPatay1429, bloisOrleans1429,
  janvilleOlivetOrleans1428, jargeauChateauneuf1428, parisPatay1429,
];

export const LATE_MEDIEVAL_ROUND12_LINKS: EraLink[] = [
  ...verneuil1424PlaceLinks,
  ...jargeauBeaugencyPatay1429Links,
  ...bloisOrleans1429Links,
  ...janvilleOlivetOrleans1428Links,
  ...jargeauChateauneuf1428Links,
  ...parisPatay1429Links,
];

const auray1364: EraEvent = {
  id: "auray_1364",
  date: "1364-09-29",
  precision: 'day',
  title: "Battle of Auray",
  kind: 'battle',
  fronts: ["france_and_low_countries"],
  countries: ["England", "France", "Brittany"],
  figures: ["john_de_montfort", "charles_of_blois", "bertrand_du_guesclin"],
  note: "Wikipedia records that John de Montfort’s father had already died, and treats the victor as John IV. British Battles calls the commander John de Montfort. Both date the fight to 29 September 1364, record the death of Charles of Blois, and record that Bertrand du Guesclin was taken. Strengths differ, so none is given.",
  mapNote: "On 29 September 1364 John de Montfort’s army defeated and killed Charles of Blois at Auray, and Bertrand du Guesclin was captured.",
  levels: {
    primary: {
      cause: "John de Montfort, with English captains beside him, besieged Auray in the struggle over who should rule Brittany.",
      what: "On 29 September 1364 his army defeated Charles of Blois outside Auray, and Charles was killed.",
      consequence: "Bertrand du Guesclin was taken prisoner, and Montfort’s side held the field.",
    },
    secondary: {
      cause: "Brittany’s ducal succession had already divided the duchy between John de Montfort and Charles of Blois. In 1364 Montfort, helped by English soldiers, attacked Auray and besieged it. Charles marched to the relief with French troops under Bertrand du Guesclin. The two hosts met outside the town when the relief came up and the besiegers turned out to face it.",
      what: "The battle was fought on 29 September 1364 outside Auray. Charles of Blois led the Franco-Breton line and was struck down and killed when that line broke. Du Guesclin, who had commanded French troops in Charles’s army, surrendered and was taken. John de Montfort’s Anglo-Breton army remained in possession when the fighting stopped.",
      consequence: "Charles of Blois was dead, and the captain who had brought the French contingent was a prisoner of the winners. John de Montfort’s claim to Brittany had the victory of that day behind it. The killing of Charles and the capture of du Guesclin are the losses the Franco-Breton side took at Auray.",
    },
    university: {
      cause: "The duchy of Brittany was contested by John de Montfort and by Charles of Blois, and each drew soldiers from the Anglo-French war. Montfort’s attack on Auray in 1364 was backed by English captains. Charles answered with a Franco-Breton army that included French troops under Bertrand du Guesclin. He came to raise the siege. Montfort, who had been pressing Auray, drew his men out to meet that relief. The battle grew out of the siege and out of the army that arrived to break it.",
      what: "On 29 September 1364 the armies fought outside the town of Auray. Charles of Blois arrayed his men and ordered the attack. The struggle went against him. His line broke, he was struck down, and he was killed on the field. Bertrand du Guesclin, fighting with the French contingent, was forced to surrender and was taken prisoner. John de Montfort’s men, with their English companions, held the ground when the Franco-Breton ranks fled.",
      consequence: "The day ended the open fight for Auray in Montfort’s favour. Charles of Blois, the rival claimant, was dead and could not renew the battle. Du Guesclin’s capture removed the French captain who had come with the relief. Montfort’s army was the force left outside the town. The settlement of 29 September 1364 is a victory for John de Montfort, the death of Charles of Blois, and Bertrand du Guesclin in enemy hands.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Auray",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-auray/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Rivals fought over Brittany’s rulership. John de Montfort and English allies surrounded Auray.",
    what: "Combat raged beyond Auray’s walls on 29 September 1364. Victors overwhelmed Charles of Blois, who fell dead.",
    consequence: "Montfort’s coalition dominated Brittany’s battlefield. Soldiers also captured famous knight Bertrand du Guesclin.",
  },
};

const najera1367: EraEvent = {
  id: "najera_1367",
  date: "1367-04-03",
  precision: 'day',
  title: "Battle of Nájera",
  kind: 'battle',
  fronts: ["iberia"],
  countries: ["England", "Castile", "France"],
  figures: ["edward_the_black_prince", "peter_of_castile", "henry_of_trastamara", "bertrand_du_guesclin"],
  note: "British Battles spells the king Pedro and the rival Henry of Trastamara, and spells the French captain Guescelin. Wikipedia uses Peter of Castile, Henry of Trastámara, and Bertrand du Guesclin. British Battles says du Guesclin was captured. Wikipedia says men who fought for Henry were captured and later ransomed, without naming him in that sentence, so his capture is not stated for this battle. A dawn move is dated 1467 in one sentence of the British Battles page, while that page and Wikipedia date the battle to 3 April 1367. Troop numbers differ, so none is given.",
  mapNote: "The Black Prince’s army came on from Vitoria, crossed the Ebro at Logroño, moved through Navarrete, and on 3 April 1367 defeated Henry of Trastámara at Nájera.",
  levels: {
    primary: {
      cause: "Edward, the Black Prince, brought an English army into Castile to uphold King Peter against Henry of Trastámara, his half-brother.",
      what: "On 3 April 1367 that army defeated Henry at Nájera, after crossing the Ebro at Logroño and moving on through Navarrete.",
      consequence: "Henry escaped the defeat, and the English victory at Nájera did not put him in King Peter’s hands.",
    },
    secondary: {
      cause: "Castile’s crown was disputed by King Peter and by Henry of Trastámara, the sibling who had French troops at his side. Bertrand du Guesclin led those troops. The prince of Wales brought an army for Peter over the Ebro at Logroño, then along the road to the village of Navarrete. Henry left the Najerilla to face that column. The meeting was the clash of the king’s party with the challenger’s French men.",
      what: "The fight fell on 3 April 1367 at Nájera. From Navarrete the prince’s column left the straight road before dawn and came upon Henry’s host. His men broke that French and Castilian line. Du Guesclin had commanded the challenger’s French contingent in the front of the host. Henry himself was not taken.",
      consequence: "The field belonged to the prince of Wales and to King Peter’s side. Henry of Trastámara left the ground a free man. The French contingent that had stood with him was broken with the rest of his host. What this April day decided was a beaten army at Nájera and a challenger who had slipped away.",
    },
    university: {
      cause: "King Peter of Castile and Henry of Trastámara were half-brothers at war for the same realm, and the wider Anglo-French struggle supplied each of them with outside soldiers. Peter’s ally was Edward, prince of Wales, who brought an army into Castile. Henry’s ally was Bertrand du Guesclin, whose French soldiers stood with him. When the invaders crossed the Ebro at Logroño they were making for the interior. Henry answered by leaving the river line of the Najerilla and offering battle rather than letting them pass. The cause of the day is that choice: a prince’s army on the road from Logroño through Navarrete, and a challenger who came out to stop it.",
      what: "Navarrete lay on that road, short of the ground where Henry had drawn up, and the prince formed his men there before the final move. On the morning of 3 April 1367 he did not march straight at the waiting line. He took his soldiers by a flanking path and struck Henry’s army near Nájera. The French men-at-arms under du Guesclin met the attack and were overcome. By the end of the fighting the challenger’s order had collapsed. Henry was neither killed nor captured. The action is that flanking march from Navarrete, the collapse at Nájera, and the escape of the man who had claimed the crown.",
      consequence: "Nájera was a clear success for the prince of Wales and for the king he had come to support, and a clear defeat for Henry of Trastámara. Because the challenger got away, the victory did not put him in Peter’s hands. Du Guesclin’s French contingent did not save the day, and the host it had stiffened was routed. The result that stands from 3 April 1367 is the rout at Nájera, the freedom of the man who had come out from the Najerilla, and an English-led army still in possession of the ground.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_N%C3%A1jera",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-najera/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Castile’s throne sparked bitter conflict between two half-brothers. England’s heir led warriors south to defend King Peter.",
    what: "Crossing the Ebro, English troops crushed Henry’s men. They triumphed at Nájera on 3 April 1367.",
    consequence: "Henry fled safely despite his Nájera loss. King Peter failed to capture his rival half-brother.",
  },
};

const cravant1423: EraEvent = {
  id: "cravant_1423",
  date: "1423-07-31",
  precision: 'day',
  title: "Battle of Cravant",
  kind: 'battle',
  fronts: ["france_and_low_countries"],
  countries: ["England", "France", "Burgundy", "Scotland"],
  figures: ["thomas_montagu", "john_stewart_of_darnley"],
  note: "Wikipedia’s background names John Stewart, Earl of Buchan, as commander of the mixed Franco-Scottish force. The same page’s account of the fighting, and British Battles, name Sir John Stewart of Darnley, who was captured and lost an eye. Salisbury is Thomas Montagu on the British Battles page. Wikipedia also spells him Montacute. Strengths differ, so none is given. British Battles names a captured Comte de Ventadour where Wikipedia names the Comte de Vendôme, so that prisoner is not stated here.",
  mapNote: "An English and Burgundian army assembled at Auxerre and on 31 July 1423 defeated a Franco-Scottish force at Cravant on the Yonne.",
  levels: {
    primary: {
      cause: "Thomas Montagu, Earl of Salisbury, led an English and Burgundian army to relieve Cravant from a Franco-Scottish siege.",
      what: "The allies left Auxerre, and on 31 July 1423 they defeated that force at Cravant on the Yonne.",
      consequence: "Sir John Stewart of Darnley was captured and lost an eye, and Salisbury’s army held the town.",
    },
    secondary: {
      cause: "In the summer of 1423 a Franco-Scottish army besieged the town of Cravant on the River Yonne, south of Auxerre. Thomas Montagu, Earl of Salisbury, came with English troops, and Burgundian soldiers joined him. The two contingents assembled at Auxerre on 29 July. Their errand was to break the siege and reach the garrison.",
      what: "On 30 July Salisbury’s army marched south from Auxerre toward Cravant. The next day, 31 July 1423, the allies crossed the Yonne and defeated the besiegers. Sir John Stewart of Darnley, who commanded the Franco-Scottish host, was taken and lost an eye in the fight. The relief then held the town it had marched to save.",
      consequence: "Cravant stayed with the English and Burgundian side. Darnley was a prisoner, and the Franco-Scottish siege had failed. Salisbury’s relief, begun at Auxerre and finished on the Yonne, is the success of 31 July 1423. The captain who had invested the town did not leave it free.",
    },
    university: {
      cause: "Cravant stood on the Yonne south of Auxerre, and in 1423 a Franco-Scottish army sat down before it for the Dauphin. Sir John Stewart of Darnley commanded that besieging host. Thomas Montagu, Earl of Salisbury, brought the English soldiers of the relief, while Burgundy added a contingent of its own. Auxerre was the meeting place. On 29 July the two allied bodies were there together, and a council in the cathedral settled how they would fight. The cause of the march is that siege, and the decision at Auxerre to go and raise it.",
      what: "The army left Auxerre on 30 July 1423 and marched along the Yonne toward the besieged town. On 31 July it found the Franco-Scottish host between the river and Cravant. Salisbury took his men across the Yonne and broke the besiegers on the far bank. Darnley was captured in the defeat and lost an eye. The allies went into the town they had come to save. The day’s action is that march from Auxerre, the crossing, and the capture of the Scottish commander.",
      consequence: "The siege of Cravant was over. An English and Burgundian army under the Earl of Salisbury held the town, and the Franco-Scottish force that had invested it was beaten. Sir John Stewart of Darnley did not leave a free man: he was a prisoner and he had lost an eye. The relief that had mustered at Auxerre on 29 July had done what it came to do. The result of 31 July 1423 is the rescue of Cravant and the loss of the captain who had besieged it.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cravant",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-cravant/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Franco-Scottish troops besieged Cravant. The Earl of Salisbury marched English and Burgundian rescuers from Auxerre.",
    what: "Allied fighters smashed the besiegers beside the River Yonne. Victory came on 31 July 1423.",
    consequence: "Allied defenders kept control of Cravant. Enemy commander Darnley became a prisoner and suffered a blinded eye.",
  },
};

const henryOfTrastamara: EraFigure = {
  id: "henry_of_trastamara",
  name: "Henry of Trastámara",
  role: "commander",
  country: "Castile",
  allegiance: "Castile",
  note: "British Battles spells him Henry of Trastamara and calls him king. Wikipedia calls him Count Henry of Trastámara.",
  bio: {
    primary: "Henry of Trastámara led the host that Edward, the Black Prince, defeated at Nájera on 3 April 1367, and he escaped the field.",
    secondary: "Henry of Trastámara was the half-brother who fought King Peter of Castile for the crown, with French troops under Bertrand du Guesclin beside him. He left the Najerilla to meet the prince of Wales. On 3 April 1367 his army was beaten at Nájera after the prince came on from Logroño and Navarrete. Henry was not killed and he was not taken.",
    university: "Henry of Trastámara is the challenger for Castile at Nájera. He had French soldiers commanded by Bertrand du Guesclin, and he chose to come out from the Najerilla rather than let the prince of Wales pass into the interior. The prince had crossed the Ebro at Logroño and formed at Navarrete. Before dawn on 3 April 1367 that column left the straight road and struck Henry’s host near Nájera. The line collapsed. Henry got away, so the defeat did not make him a prisoner. His part in the battle is the decision to fight, the loss of the field, and the escape.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_N%C3%A1jera",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-najera/",
      publisher: "British Battles",
    },
  ],
};

const peterOfCastile: EraFigure = {
  id: "peter_of_castile",
  name: "Peter of Castile",
  role: "commander",
  country: "Castile",
  allegiance: "Castile",
  note: "British Battles calls him Pedro and Pedro the Cruel, and describes him as displaced. Wikipedia calls him King Peter of Castile.",
  bio: {
    primary: "King Peter of Castile was the ruler the Black Prince came to support, and on 3 April 1367 their army defeated Henry of Trastámara at Nájera.",
    secondary: "Peter was king of Castile and the half-brother of Henry of Trastámara, who fought him with French help. Edward, prince of Wales, brought an army onto Peter’s side, crossed the Ebro at Logroño, and went on by Navarrete. At Nájera on 3 April 1367 that army broke Henry’s host. Peter’s rival escaped, so the day was a victory without a captured challenger.",
    university: "King Peter of Castile is the monarch for whom the prince of Wales fought at Nájera. His rival was his half-brother Henry of Trastámara, whose French contingent was led by Bertrand du Guesclin. Peter’s allies entered by the Ebro crossing at Logroño and took the road through Navarrete. On 3 April 1367 they defeated Henry near Nájera after leaving the straight approach. The challenger fled the field. Peter’s life in this battle is the king whose army won the ground and whose rival was not brought back a prisoner.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_N%C3%A1jera",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-najera/",
      publisher: "British Battles",
    },
  ],
};

const bertrandDuGuesclin: EraFigure = {
  id: "bertrand_du_guesclin",
  name: "Bertrand du Guesclin",
  role: "commander",
  country: "France",
  allegiance: "France",
  note: "British Battles spells the name Guescelin. Wikipedia spells it Guesclin. His capture is stated for Auray. At Nájera, British Battles names him among the captured captains, and Wikipedia does not name him in that sentence.",
  bio: {
    primary: "Bertrand du Guesclin commanded French troops for Henry of Trastámara at Nájera and for Charles of Blois at Auray, and he was captured in the defeat at Auray.",
    secondary: "Du Guesclin led the French contingent that stood with Henry of Trastámara when the Black Prince defeated that host at Nájera on 3 April 1367. He later commanded French troops in the army of Charles of Blois. On 29 September 1364, outside Auray, that army was beaten, Charles was killed, and du Guesclin surrendered and was taken prisoner.",
    university: "Bertrand du Guesclin is the French commander who served Henry of Trastámara at Nájera and Charles of Blois at Auray. At Nájera, on 3 April 1367, his contingent met the army the prince of Wales had brought from Logroño through Navarrete, and Henry’s host was routed. At Auray, on 29 September 1364, he fought in the relief of the town John de Montfort was besieging. Charles of Blois was killed there, and du Guesclin was forced to surrender. His life in these two fields is the captain whose men lost at Nájera and who himself became a prisoner at Auray.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_N%C3%A1jera",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-najera/",
      publisher: "British Battles",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Auray",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-auray/",
      publisher: "British Battles",
    },
  ],
};

const johnDeMontfort: EraFigure = {
  id: "john_de_montfort",
  name: "John de Montfort",
  role: "commander",
  country: "Brittany",
  allegiance: "Brittany",
  note: "Wikipedia says his father had already died and calls this commander John IV. British Battles calls him John de Montfort.",
  bio: {
    primary: "John de Montfort besieged Auray and on 29 September 1364 defeated Charles of Blois there, in the struggle for Brittany.",
    secondary: "John de Montfort claimed Brittany against Charles of Blois. In 1364 he attacked Auray with English captains in his army and pressed the siege. Charles came to relieve the town with French troops under Bertrand du Guesclin. On 29 September the armies fought outside Auray. Montfort’s side won, Charles was killed, and du Guesclin was captured.",
    university: "John de Montfort is the Breton claimant who took Auray by siege and by battle in 1364. English soldiers served with him. Charles of Blois marched to raise the siege, bringing Bertrand du Guesclin and a Franco-Breton host. Montfort drew his men out and fought on 29 September outside the town. Charles was struck down and killed. Du Guesclin surrendered. Montfort’s life in this action is the besieger who turned to meet the relief and left the field as the winner.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Auray",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-auray/",
      publisher: "British Battles",
    },
  ],
};

const charlesOfBlois: EraFigure = {
  id: "charles_of_blois",
  name: "Charles of Blois",
  role: "commander",
  country: "France",
  allegiance: "France",
  note: "Wikipedia says he was finished off by an English soldier after a lance strike. British Battles says he was killed when his army was routed.",
  bio: {
    primary: "Charles of Blois led the Franco-Breton army at Auray on 29 September 1364, was defeated by John de Montfort, and was killed.",
    secondary: "Charles of Blois was John de Montfort’s rival for Brittany. He brought an army, with Bertrand du Guesclin among the French captains, to relieve Auray in September 1364. On 29 September he attacked outside the town. His line broke. He was struck down and killed, and du Guesclin was taken prisoner in the same defeat.",
    university: "Charles of Blois is the claimant who died at Auray. He opposed John de Montfort for the duchy and answered the siege of Auray with a Franco-Breton army that included French troops under Bertrand du Guesclin. On 29 September 1364 he ordered the attack outside the town. The fight turned against him. He was killed on the field after his ranks broke, and the French captain who had come with him surrendered. His life here is the leader of that relief, and the man who did not survive the day.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Auray",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-auray/",
      publisher: "British Battles",
    },
  ],
};

const thomasMontagu: EraFigure = {
  id: "thomas_montagu",
  name: "Thomas Montagu, Earl of Salisbury",
  role: "commander",
  country: "England",
  allegiance: "England",
  note: "Wikipedia spells him Thomas Montacute. British Battles spells him Thomas Montagu and also Montague.",
  bio: {
    primary: "Thomas Montagu, Earl of Salisbury, led the English and Burgundian army from Auxerre and defeated a Franco-Scottish force at Cravant on 31 July 1423.",
    secondary: "Salisbury commanded the English soldiers sent to relieve Cravant, a town on the Yonne south of Auxerre that a Franco-Scottish army was besieging. Burgundian troops joined him. They assembled at Auxerre on 29 July 1423, marched on 30 July, and on 31 July crossed the river and beat the besiegers. Sir John Stewart of Darnley, who led that host, was captured.",
    university: "Thomas Montagu, Earl of Salisbury, is the English commander of the relief of Cravant. A Franco-Scottish army under Sir John Stewart of Darnley had invested the town on the Yonne. Salisbury’s men and a Burgundian contingent met at Auxerre on 29 July 1423 and held their council there. They left the next day and on 31 July fought their way across the river into the face of the besiegers. Darnley was taken and lost an eye. Salisbury’s life in this campaign is the march from Auxerre and the victory that raised the siege.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cravant",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-cravant/",
      publisher: "British Battles",
    },
  ],
};

const johnStewartOfDarnley: EraFigure = {
  id: "john_stewart_of_darnley",
  name: "Sir John Stewart of Darnley",
  role: "commander",
  country: "Scotland",
  allegiance: "Scotland",
  note: "Wikipedia’s background also names John Stewart, Earl of Buchan, as commander of the mixed force. The battle narrative names Darnley, as does British Battles.",
  bio: {
    primary: "Sir John Stewart of Darnley commanded the Franco-Scottish army at Cravant on 31 July 1423, where he was defeated, captured, and lost an eye.",
    secondary: "Darnley led the Franco-Scottish host that besieged Cravant on the Yonne in the summer of 1423. Thomas Montagu, Earl of Salisbury, brought an English and Burgundian relief from Auxerre. On 31 July that relief crossed the river and broke Darnley’s army. He was taken prisoner and he lost an eye in the fighting.",
    university: "Sir John Stewart of Darnley is the commander of the Franco-Scottish siege of Cravant. His army sat before the town, south of Auxerre, until an allied relief under the Earl of Salisbury came down the Yonne. The allies had mustered at Auxerre on 29 July 1423 and marched on 30 July. On 31 July they crossed the river and defeated the besiegers. Darnley was captured and lost an eye. His life in the battle is the captain who invested Cravant and did not keep either his army or his freedom.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cravant",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/one-hundred-years-war/battle-of-cravant/",
      publisher: "British Battles",
    },
  ],
};

const auray1364Place: EraLine = {
  id: 'auray_1364_place',
  name: 'Auray',
  from: '1364-09-29',
  to: '1364-09-29',
  domain: 'land',
  routeKind: 'site',
  mover: 'Brittany',
  summary: "On 29 September 1364 John de Montfort’s army defeated Charles of Blois outside Auray, and Charles was killed.",
  waypoints: [
    { name: 'Auray', lat: 47.6664485, lng: -2.9833718 },
  ],
  sources: auray1364.sources,
};

const auray1364Links: EraLink[] = [
  { lineId: 'auray_1364_place', eventId: 'auray_1364', at: 0 },
];

const logronoNajera1367: EraLine = {
  id: 'logrono_najera_1367',
  name: 'Vitoria to Nájera',
  from: '1367-04-03',
  to: '1367-04-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: "In 1367 the Black Prince’s army came on from Vitoria, crossed the Ebro at Logroño, went on to Navarrete, and on 3 April defeated Henry of Trastámara at Nájera.",
  waypoints: [
    { name: 'Vitoria', lat: 42.8465088, lng: -2.6724025 },
    { name: 'Logroño', lat: 42.4661196, lng: -2.4396676 },
    { name: 'Navarrete', lat: 42.4289697, lng: -2.5616234 },
    { name: 'Nájera', lat: 42.4167450, lng: -2.7336874 },
  ],
  sources: najera1367.sources,
};

const logronoNajera1367Links: EraLink[] = [
  { lineId: 'logrono_najera_1367', eventId: 'najera_1367', at: 0 },
  { lineId: 'logrono_najera_1367', eventId: 'najera_1367', at: 1 },
  { lineId: 'logrono_najera_1367', eventId: 'najera_1367', at: 2 },
  { lineId: 'logrono_najera_1367', eventId: 'najera_1367', at: 3 },
];

const auxerreCravant1423: EraLine = {
  id: 'auxerre_cravant_1423',
  name: 'Auxerre to Cravant',
  from: '1423-07-30',
  to: '1423-07-31',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: "An English and Burgundian army left Auxerre on 30 July 1423 and on 31 July defeated a Franco-Scottish force at Cravant.",
  waypoints: [
    { name: 'Auxerre', lat: 47.7961287, lng: 3.5705790 },
    { name: 'Cravant', lat: 47.6839937, lng: 3.6897071 },
  ],
  sources: cravant1423.sources,
};

const auxerreCravant1423Links: EraLink[] = [
  { lineId: 'auxerre_cravant_1423', eventId: 'cravant_1423', at: 0 },
  { lineId: 'auxerre_cravant_1423', eventId: 'cravant_1423', at: 1 },
];

export const LATE_MEDIEVAL_ROUND13_EVENTS: EraEvent[] = [
  auray1364, najera1367, cravant1423,
];

export const LATE_MEDIEVAL_ROUND13_FIGURES: EraFigure[] = [
  henryOfTrastamara, peterOfCastile, bertrandDuGuesclin, johnDeMontfort, charlesOfBlois, thomasMontagu, johnStewartOfDarnley,
];

export const LATE_MEDIEVAL_ROUND13_LINES: EraLine[] = [
  auray1364Place, logronoNajera1367, auxerreCravant1423,
];

export const LATE_MEDIEVAL_ROUND13_LINKS: EraLink[] = [
  ...auray1364Links, ...logronoNajera1367Links, ...auxerreCravant1423Links,
];

const homildon1402: EraEvent = {
  id: 'homildon_1402',
  date: '1402',
  precision: 'year',
  title: 'Battle of Homildon Hill',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['henry_hotspur', 'archibald_earl_douglas', 'earl_of_northumberland_1402'],
  note: 'Wikipedia dates the fight 14 September 1402. British Battles dates it 7 May 1402, so the year alone is kept. Wikipedia calls the ground Humbleton Hill, and British Battles calls it Homildon Hill. Both set the fight at Wooler in Northumberland. Strengths differ, so none is stated.',
  mapNote: 'In 1402 Douglas’s Scottish army reached Newcastle, then met Northumberland and Hotspur at Wooler, where Douglas was captured.',
  levels: {
    primary: {
      cause: 'Archibald, Earl of Douglas, brought a Scottish army into Northumberland in 1402, and an English force moved to meet those raiders as they turned for home.',
      what: 'At Wooler, Henry Hotspur and the Earl of Northumberland defeated that army. Douglas was taken prisoner.',
      consequence: 'Douglas had five wounds and had lost an eye. The raid ended with its leader in English hands.',
    },
    secondary: {
      cause: 'A recent reverse on the border gave the Earl of Douglas his pretext for a punitive march into England. The column went as far as Newcastle and burned across the county. On the road back toward Scotland, Northumberland and his son Hotspur had soldiers waiting.',
      what: 'Contact came at Wooler. Scottish infantry stood in tight ranks on Homildon Hill, where the ground favoured the defenders until the shooting began. English archers broke those ranks, and the men-at-arms then scattered what was left. Douglas was captured in the rout.',
      consequence: 'The man who had led the invasion left the ground a captive, cut five times and missing an eye. The English commanders kept the field. A raid that had touched Newcastle did not return to Scotland as a formed host.',
    },
    university: {
      cause: 'Scotland’s answer to the slaughter at Nesbit Moor was a retaliatory expedition under Archibald, fourth Earl of Douglas, the soldier on whom Albany’s administration depended. He crossed into England, pushed the wasting of the countryside as far as Newcastle, and only then swung back, burdened with loot, toward the border. Rather than pursue from a distant base, the Percy earl and Hotspur posted a northern host across the homeward road, so the returning column would have to fight before it reached Scottish ground.',
      what: 'Wooler was where that interception happened. The invaders halted and arrayed themselves on the higher slope. Arrows into the packed ranks tore the formation apart, a small party that charged the archers was destroyed, and the main body, when it finally advanced, met fresh English men-at-arms and was routed. The Scottish commander fell into enemy hands there, bearing five wounds, one of them the loss of an eye.',
      consequence: 'Captivity removed the raid’s general from the border war, and the nobles taken beside him left Scotland short of experienced captains. The Percy father and son were the English leaders who had closed the road. What 1402 decided at that Northumberland town was the failure of the invasion: a maimed prisoner instead of a successful return, and an English army still in possession of the ground at Wooler when the fighting stopped.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Homildon_Hill',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-homildon-hill/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Scottish warriors plundered northern England during 1402. As Douglas’s men marched homeward, defenders blocked their path.",
    what: "Henry Hotspur and Northumberland’s earl crushed the Scots near Wooler. Soldiers captured wounded Douglas alive.",
    consequence: "Douglas suffered five wounds and lost one eye. England imprisoned the Scottish raid’s commander.",
  },
};

const earlOfNorthumberland1402: EraFigure = {
  id: 'earl_of_northumberland_1402',
  name: 'Earl of Northumberland',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia names him Henry Percy, 1st Earl of Northumberland. British Battles calls him the Earl of Northumberland and Hotspur’s father, and does not print the personal name. He is that father in 1402, not the earl who died at Towton in 1461.',
  bio: {
    primary: 'The Earl of Northumberland, father of Henry Hotspur, led the English army that in 1402 defeated the Scots at Wooler and captured the Earl of Douglas.',
    secondary: 'Northumberland commanded the northern force raised to intercept Douglas’s raiders on their way back from Newcastle. With Hotspur he brought that force to Wooler, where the Scottish column was broken and its earl taken. The life is the father who shared that command and that success.',
    university: 'The Earl of Northumberland is the senior English commander at Wooler in 1402, and Hotspur served with him as his son. He assembled the army that barred the Scots after they had wasted the county as far as Newcastle, and he fought the action in which the Earl of Douglas was wounded five times, lost an eye, and was made a prisoner. His part in the battle is that interception on the road home and the victory which ended the raid before the column could regain Scotland.',
  },
  sources: homildon1402.sources,
};

const homildon1402Place: EraLine = {
  id: 'homildon_1402_place',
  name: 'Newcastle to Wooler',
  from: '1402',
  to: '1402',
  domain: 'land',
  routeKind: 'march',
  mover: 'Scotland',
  summary: 'In 1402 Douglas’s Scottish army reached Newcastle, then met Northumberland and Hotspur at Wooler, where Douglas was captured.',
  waypoints: [
    { name: 'Newcastle', lat: 54.9738474, lng: -1.6131572 },
    { name: 'Wooler', lat: 55.5458505, lng: -2.0147556 },
  ],
  sources: homildon1402.sources,
};

const homildon1402Links: EraLink[] = [
  { lineId: 'homildon_1402_place', eventId: 'homildon_1402', at: 0 },
  { lineId: 'homildon_1402_place', eventId: 'homildon_1402', at: 1 },
];

export const LATE_MEDIEVAL_ROUND14_EVENTS: EraEvent[] = [homildon1402];

export const LATE_MEDIEVAL_ROUND14_FIGURES: EraFigure[] = [
  earlOfNorthumberland1402, henryHotspur, archibaldEarlDouglas,
];

export const LATE_MEDIEVAL_ROUND14_LINES: EraLine[] = [homildon1402Place];

export const LATE_MEDIEVAL_ROUND14_LINKS: EraLink[] = [...homildon1402Links];

const otterburn1388: EraEvent = {
  id: 'otterburn_1388',
  date: '1388-08',
  precision: 'month',
  title: 'Battle of Otterburn',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['james_douglas_1388', 'henry_hotspur'],
  note: 'Wikipedia dates the battle to 5 August 1388 from Scottish sources and to 19 August 1388 from English sources. British Battles dates it 5 August 1388, so only the month is kept. Strengths differ, so none is stated. British Battles calls Hotspur Earl of Northumberland. Wikipedia calls him Sir Henry Percy, a son of the earl.',
  mapNote: 'In August 1388 James, Earl of Douglas, was killed at Otterburn in Northumberland, and Henry Hotspur was captured.',
  levels: {
    primary: {
      cause: 'James, 2nd Earl of Douglas, led a Scottish army into Northumberland in August 1388, and Henry Hotspur brought English soldiers from Newcastle to meet that raid.',
      what: 'The two forces fought at Otterburn. Douglas was killed there, and Hotspur was wounded and taken prisoner.',
      consequence: 'Scotland held the ground after its earl was killed, and the English captain of that day was a captive.',
    },
    secondary: {
      cause: 'Border war in the summer of 1388 sent a Scots host south under James Douglas, the second earl of that house. His raiders pressed on until they had passed the town where Sir Henry Percy kept the English garrison. Percy, long called Hotspur, would not let the column slip home unfought, and he rode with his men to bar the road back toward Scotland.',
      what: 'Otterburn, in Northumberland near the Scottish border, was the ground where the two hosts clashed. James Douglas was slain while the fighting still went on. Hotspur was wounded, fell prisoner to the Earl of Moray, and what remained of the English army fled the field.',
      consequence: 'The ground stayed with the invaders, but the earl who had brought them south was dead. Percy’s captivity was the English loss set beside that death. A raid which had reached Newcastle closed with its pursuer in Scottish hands and with no English victory to carry home.',
    },
    university: {
      cause: 'August 1388 found the Anglo-Scottish frontier in one of its sharper seasons of invasion. James Douglas, second earl of his line, was the noble who took a Scottish army across that frontier and drove the destruction of the countryside onward until Newcastle lay behind the column. Sir Henry Percy, the captain whom soldiers called Hotspur, commanded the English garrison of that town. He chose pursuit. Rather than remain behind the walls while the raiders turned for home, he led his men out to cut the road by which they meant to regain Scotland. The meeting that followed was the result of that choice, a garrison riding after an army already on its return.',
      what: 'Otterburn is the Northumberland village where the pursuers came up with the men they had followed. The struggle there cost the Scottish command its leader: Douglas was killed before the fighting had finished. His fall did not hand the ground to the English. Percy was wounded in the same fight, the Earl of Moray took him prisoner, and the English ranks broke and ran. What the village saw was a beaten pursuit and a dead earl, not a siege and not a parade of counted spears.',
      consequence: 'When the fighting stopped, the Scottish army was the force still in possession, and the English effort to turn the raid had failed. Possession of the field did not restore the man who had led the invasion, because Douglas was dead. Nor did it leave Percy free: the captain who had ridden from Newcastle was a wounded prisoner. The border war kept both of those facts. A successful Scottish stand at Otterburn, a slain earl, and Hotspur in enemy hands are the close of August 1388.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Otterburn', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-otterburn/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Earl James of Douglas raided Northumberland in August 1388. Henry Hotspur marched from Newcastle to intercept him.",
    what: "Rival troops clashed at Otterburn. Douglas died in combat, while wounded Hotspur became a prisoner.",
    consequence: "Despite losing Douglas, Scottish warriors kept the field. England’s commander left Otterburn as a captive.",
  },
};

const northampton1460: EraEvent = {
  id: 'northampton_1460',
  date: '1460-07-10',
  precision: 'day',
  title: 'Battle of Northampton',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_warwick_1460', 'edward_iv', 'duke_of_buckingham_1460'],
  note: 'Wikipedia has Warwick enter London on 2 July. British Battles has him march north from London on 4 July. The day he left the city is not shared, so it is not stated above. The battle on 10 July 1460 is in both. Strengths differ, so none is stated. Rain spoiled the Lancastrian guns in both accounts. British Battles spells Lord Egremont as Egrement.',
  mapNote: 'On 10 July 1460 the Earl of Warwick came from London, defeated the Duke of Buckingham at Northampton, and captured King Henry VI.',
  levels: {
    primary: {
      cause: 'Richard Neville, Earl of Warwick, and Edward, Earl of March, brought a Yorkist army from London toward the Lancastrian camp at Northampton.',
      what: 'On 10 July 1460 they defeated the Duke of Buckingham there. Buckingham was killed, and King Henry VI was captured.',
      consequence: 'The Yorkists held both the field and the king, and the Lancastrian commander of the day was dead.',
    },
    secondary: {
      cause: 'In July 1460 Warwick and the Earl of March were already inside London with a Yorkist host, and the king’s men under Humphrey Stafford, Duke of Buckingham, stood at Northampton. Warwick advanced from the capital toward that town. Buckingham was the lord who refused him a peaceful meeting with Henry VI and kept the royal army in its lines by the River Nene.',
      what: 'The battle fell on 10 July 1460 at Northampton. Rain put the Lancastrian cannon out of use as Warwick’s men closed. Buckingham, the Earl of Shrewsbury, Lord Egremont and Lord Beaumont were killed trying to keep the king from the attackers. Henry VI was taken, and the royal line gave way.',
      consequence: 'A Yorkist army that had come from London left Northampton with the king in its hands. Buckingham’s death removed the captain who had barred the way to Henry. The day did not end in a negotiation. It ended in a captured monarch, a broken Lancastrian camp, and Warwick’s side in possession of the ground.',
    },
    university: {
      cause: 'The Yorkist return of 1460 put Warwick and Edward, Earl of March, in London before it put them in front of the king. From that city Warwick advanced on Northampton, where Humphrey Stafford, Duke of Buckingham, commanded the Lancastrian army and held Henry VI in camp. Buckingham would not let the earl into the royal presence, and he answered the offer of talks by keeping his soldiers in the fortified lines they had built on the edge of the town, beside the River Nene. The march from the capital and that refusal are what made a battle instead of an audience.',
      what: 'On 10 July 1460 the attack went in at Northampton. A squall of rain soaked the powder and left the guns along the Lancastrian fence useless, so the defence depended on men and not on cannon. Warwick’s soldiers broke the position. Buckingham died in the struggle to shield Henry, and with him the Earl of Shrewsbury, Lord Egremont and Lord Beaumont. The king himself was captured. The day’s work is that assault from the London road, the failure of the guns, the death of the royal commander, and Henry VI taken alive.',
      consequence: 'Northampton handed the Yorkists the person of the king and the ground on which his army had stood. Buckingham, who had commanded that army and had blocked every approach to Henry, was dead and could not rally it. Warwick and the Earl of March were the leaders left with a captive monarch and a dispersed royal camp. The result of 10 July 1460 is a Yorkist victory at Northampton, a Lancastrian captain killed in defence of his king, and Henry VI no longer free.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Northampton_(1460)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-northampton/', publisher: 'British Battles' },
  ],
};

const wakefield1460: EraEvent = {
  id: 'wakefield_1460',
  date: '1460-12',
  precision: 'month',
  title: 'Battle of Wakefield',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['richard_duke_of_york', 'earl_of_salisbury_1460'],
  note: 'Wikipedia’s revised account dates the deaths to 29 December 1460 and treats the action as an ambush as the duke left the town, not a pitched fight at Sandal Castle. History of War dates a battle on 30 December 1460 and places York at Sandal, south of Wakefield. The month and the town are kept. Strengths differ, so none is stated.',
  mapNote: 'In December 1460 a Lancastrian victory at Wakefield killed Richard, Duke of York, together with Edmund of Rutland and the Earl of Salisbury.',
  levels: {
    primary: {
      cause: 'Richard, Duke of York, marched north in December 1460 against Lancastrian forces and made for his manor at Wakefield.',
      what: 'A Lancastrian army defeated him there. York was killed, and so were Edmund, Earl of Rutland, and the Earl of Salisbury.',
      consequence: 'The Lancastrian side held the ground, and York’s claim was left without the duke who had marched to Wakefield.',
    },
    secondary: {
      cause: 'Late in 1460 the duke who had been pressing a claim to England’s crown took the road north to face Lancastrian power. Pontefract was already in Lancastrian hands. York’s own move was toward Wakefield, the manor he made for once that castle stood against him, and a larger royalist host was gathering in the same part of Yorkshire.',
      what: 'December 1460 is the month of the Lancastrian success at Wakefield. Richard of York was killed in the defeat. His son Edmund, Earl of Rutland, died as well, and Richard Neville, Earl of Salisbury, the ally who had come with the duke, did not survive the collapse of that side.',
      consequence: 'Yorkist hopes in the north broke with the duke’s death. The royalist army remained the force in possession at Wakefield, and the three men who had stood at the head of the losing side were gone. What December decided was a Lancastrian field and a house of York stripped of its duke, his son, and Salisbury.',
    },
    university: {
      cause: 'The winter campaign of 1460 grew out of a crown that York meant to secure and that the Lancastrian lords meant to deny him. He marched north to deal with their strength. Because Pontefract Castle was held for the king, he did not try to lodge himself there. He made instead for the manor at Wakefield, in Yorkshire, and the royalist army that opposed him was based a short way off, at Pontefract. The approach is that northern march and that choice of Wakefield, with the enemy already posted in the same district and ready to fight.',
      what: 'Wakefield is the town both reports give for the disaster. A Lancastrian force defeated the duke’s men there in December 1460. Richard of York was killed. Edmund, Earl of Rutland, his son, died in the same ruin. Richard Neville, Earl of Salisbury, who had shared the campaign, was also among the dead. The action is that defeat in the town’s name, and the killing of the three leaders, without a troop total and without a single agreed morning for the slaughter.',
      consequence: 'The political wreck of the month was the removal of York himself. A duke who had marched north to settle the quarrel was dead at Wakefield, and the Lancastrian army had the success. Rutland’s death took his son with him. Salisbury’s death took the ally who had stood beside the claim. Nothing in the result restored the marchers to the ground they had lost. December 1460 left a Lancastrian victory at Wakefield and three corpses where a Yorkist command had been.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wakefield', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_wakefield.html', publisher: 'History of War' },
  ],
};

const jamesDouglas1388: EraFigure = {
  id: 'james_douglas_1388',
  name: 'James, 2nd Earl of Douglas',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'Wikipedia calls him James, 2nd Earl of Douglas. British Battles calls him James, Second Earl of Douglas. Both say he was killed at Otterburn.',
  bio: {
    primary: 'James, 2nd Earl of Douglas, led the Scottish army at Otterburn in August 1388 and was killed there, while Henry Hotspur was captured.',
    secondary: 'Douglas was the earl who brought a Scottish army south in August 1388, past Newcastle, and met Sir Henry Percy at Otterburn in Northumberland. He was slain in that fight. The Scottish side still won the ground, and Percy left it as a wounded prisoner rather than as the man who had saved the border.',
    university: 'James Douglas, second earl of his house, is the Scottish commander at Otterburn. In August 1388 he led the invasion that reached Newcastle and then turned for home, and it was on that return that Hotspur caught him in Northumberland. Douglas was killed while the armies were still engaged. His death did not reverse the field: the Scots remained the victors, and the English captain was taken. The life that belongs to this battle is the earl who carried the raid to Otterburn and did not survive the clash that stopped it.',
  },
  sources: otterburn1388.sources,
};

const richardDukeOfYork: EraFigure = {
  id: 'richard_duke_of_york',
  name: 'Richard, Duke of York',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Wikipedia calls him Richard of York, 3rd Duke of York. History of War calls him Richard, duke of York. Both record his death at Wakefield in December 1460.',
  bio: {
    primary: 'Richard, Duke of York, marched to Wakefield in December 1460, was defeated by a Lancastrian army, and was killed.',
    secondary: 'York was the duke who took an army north in December 1460 and made for Wakefield once Pontefract was held against him. A Lancastrian force defeated his men there. He was killed in the ruin, and his son Edmund of Rutland died with the same collapse, as did the Earl of Salisbury.',
    university: 'Richard, Duke of York, is the Yorkist leader whose northern march ended at Wakefield. In December 1460 he left the south to confront Lancastrian strength, found Pontefract already in royal hands, and made for his manor at the town where the disaster is named. The royalist army defeated him. He was killed, and the command he had brought north died with him in the persons of Rutland and Salisbury as well. His life in this campaign is the duke who marched to Wakefield and was killed in the Lancastrian victory there.',
  },
  sources: wakefield1460.sources,
};

const earlOfSalisbury1460: EraFigure = {
  id: 'earl_of_salisbury_1460',
  name: 'Richard Neville, Earl of Salisbury',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Wikipedia calls him Richard Neville, 5th Earl of Salisbury, and records his death with York’s. History of War calls him Richard Neville, earl of Salisbury, and says he was executed at Pontefract the day after the battle. The execution place and the next day are not in the life.',
  bio: {
    primary: 'Richard Neville, Earl of Salisbury, stood with the Duke of York at Wakefield in December 1460 and was killed after the Lancastrian victory.',
    secondary: 'Salisbury was the earl who shared York’s northern campaign and was with him when a Lancastrian army won at Wakefield in December 1460. The duke was killed. Salisbury did not outlive that defeat, and Edmund of Rutland was lost in the same collapse of the Yorkist command.',
    university: 'Richard Neville, Earl of Salisbury, is the ally who accompanied Richard of York on the march that ended at Wakefield. He was not a spectator of the duke’s quarrel. He was in the force the Lancastrians defeated in December 1460, and he died because of that defeat, as York died and as Rutland died. Later offices and the separate career of his son Warwick belong to other days. The life kept here is Salisbury’s place beside York at Wakefield and his death in the Lancastrian success.',
  },
  sources: wakefield1460.sources,
};

const earlOfWarwick1460: EraFigure = {
  id: 'earl_of_warwick_1460',
  name: 'Richard Neville, Earl of Warwick',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Wikipedia and British Battles both call him Richard Neville, Earl of Warwick. British Battles also calls him Warwick the Kingmaker. Edward, Earl of March, already has a life as Edward IV and is not given another.',
  bio: {
    primary: 'Richard Neville, Earl of Warwick, led the Yorkist army from London and on 10 July 1460 defeated the Duke of Buckingham at Northampton, capturing King Henry VI.',
    secondary: 'Warwick commanded the Yorkists who advanced from London against the Lancastrian camp at Northampton. On 10 July 1460 his army broke Buckingham’s lines in the rain, killed the duke who held them, and took Henry VI. Edward, Earl of March, was with that army. The success of the day was Warwick’s capture of the king.',
    university: 'Richard Neville, Earl of Warwick, is the Yorkist captain of the march from London to Northampton and of the victory on 10 July 1460. Edward, Earl of March, served beside him, but the advance on the town, the attack through the rain that spoiled the royal guns, and the seizure of Henry VI are the work placed under Warwick’s command. Humphrey Stafford, Duke of Buckingham, died trying to keep the king. Warwick left the field with Henry in Yorkist hands. His life in this battle is that march from the capital and the capture which followed the duke’s death.',
  },
  sources: northampton1460.sources,
};

const dukeOfBuckingham1460: EraFigure = {
  id: 'duke_of_buckingham_1460',
  name: 'Humphrey Stafford, Duke of Buckingham',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'History of War and the Wikipedia infobox name him Humphrey Stafford. British Battles and the Wikipedia narrative call him the Duke of Buckingham. Both narratives say he was killed at Northampton on 10 July 1460.',
  bio: {
    primary: 'Humphrey Stafford, Duke of Buckingham, commanded the Lancastrian army at Northampton on 10 July 1460, was killed there, and failed to keep King Henry VI from capture.',
    secondary: 'Buckingham led the king’s army at Northampton and refused Warwick a meeting with Henry VI. On 10 July 1460 the Yorkists who had come from London broke his camp. He was killed trying to save the king, and Henry was captured when the line collapsed.',
    university: 'Humphrey Stafford, Duke of Buckingham, is the Lancastrian commander at Northampton. He kept Henry VI in the lines by the River Nene and turned away the attempt to speak with the king before the fighting. On 10 July 1460 Warwick’s army, advancing from London, stormed that position after rain had silenced the guns. Buckingham died in the effort to protect Henry, and the king was taken. The life is the duke who barred the road from the capital, fell in the defence of his monarch, and left Northampton as a Yorkist victory.',
  },
  sources: northampton1460.sources,
};

const otterburn1388Place: EraLine = {
  id: 'otterburn_1388_place',
  name: 'Durham to Otterburn',
  from: '1388-08',
  to: '1388-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'Scotland',
  summary: 'In August 1388 James, Earl of Douglas, marched from Durham to Ponteland and on to Otterburn, where he was killed and Henry Hotspur was captured.',
  waypoints: [
    { name: 'Durham', lat: 54.7770139, lng: -1.5756205 },
    { name: 'Ponteland', lat: 55.0498798, lng: -1.7435142 },
    { name: 'Otterburn', lat: 55.2319953, lng: -2.1809191 },
  ],
  sources: otterburn1388.sources,
};

const otterburn1388Links: EraLink[] = [
  { lineId: 'otterburn_1388_place', eventId: 'otterburn_1388', at: 0 },
  { lineId: 'otterburn_1388_place', eventId: 'otterburn_1388', at: 1 },
  { lineId: 'otterburn_1388_place', eventId: 'otterburn_1388', at: 2 },
];

const londonNorthampton1460: EraLine = {
  id: 'london_northampton_1460',
  name: 'London to Northampton',
  from: '1460-07-10',
  to: '1460-07-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 10 July 1460 the Earl of Warwick’s army came from London, defeated the Duke of Buckingham at Northampton, and captured King Henry VI.',
  waypoints: [
    { name: 'London', lat: 51.5156177, lng: -0.0919983 },
    { name: 'Northampton', lat: 52.2378853, lng: -0.8963639 },
  ],
  sources: northampton1460.sources,
};

const londonNorthampton1460Links: EraLink[] = [
  { lineId: 'london_northampton_1460', eventId: 'northampton_1460', at: 0 },
  { lineId: 'london_northampton_1460', eventId: 'northampton_1460', at: 1 },
];

const canterburyLondon1460: EraLine = {
  id: 'canterbury_london_1460',
  name: 'Canterbury to London',
  from: '1460-06',
  to: '1460-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'In June 1460 the Earl of Warwick’s army arrived at Canterbury and went on to London.',
  waypoints: [
    { name: 'Canterbury', lat: 51.2800275, lng: 1.0802533 },
    { name: 'London', lat: 51.5156177, lng: -0.0919983 },
  ],
  sources: [
    { url: 'https://www.historyofwar.org/articles/battles_northampton.html', publisher: 'History of War' },
    {
      url: 'https://northantsbattles.com/2016/07/08/battle-of-northampton-timeline-1/',
      publisher: 'Northamptonshire Battlefields Society',
    },
  ],
};

const canterburyLondon1460Links: EraLink[] = [
  { lineId: 'canterbury_london_1460', eventId: 'northampton_1460', at: 0 },
  { lineId: 'canterbury_london_1460', eventId: 'northampton_1460', at: 1 },
];

const wakefield1460Place: EraLine = {
  id: 'wakefield_1460_place',
  name: 'Wakefield to York',
  from: '1460-12',
  to: '1460-12',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'In December 1460 a Lancastrian army defeated Richard, Duke of York, at Wakefield, the Earl of Salisbury was taken on to Pontefract, and the heads of the dead were set up at York.',
  waypoints: [
    { name: 'Wakefield', lat: 53.6829541, lng: -1.4967286 },
    { name: 'Pontefract', lat: 53.6917422, lng: -1.3105722 },
    { name: 'York', lat: 53.9590555, lng: -1.0815361 },
  ],
  sources: wakefield1460.sources,
};

const wakefield1460Links: EraLink[] = [
  { lineId: 'wakefield_1460_place', eventId: 'wakefield_1460', at: 0 },
  { lineId: 'wakefield_1460_place', eventId: 'wakefield_1460', at: 1 },
  { lineId: 'wakefield_1460_place', eventId: 'wakefield_1460', at: 2 },
];

export const LATE_MEDIEVAL_ROUND18_EVENTS: EraEvent[] = [
  otterburn1388, northampton1460, wakefield1460,
];

export const LATE_MEDIEVAL_ROUND18_FIGURES: EraFigure[] = [
  jamesDouglas1388, earlOfWarwick1460, dukeOfBuckingham1460, richardDukeOfYork, earlOfSalisbury1460,
];

export const LATE_MEDIEVAL_ROUND18_LINES: EraLine[] = [
  otterburn1388Place, canterburyLondon1460, londonNorthampton1460, wakefield1460Place,
];

export const LATE_MEDIEVAL_ROUND18_LINKS: EraLink[] = [
  ...otterburn1388Links, ...canterburyLondon1460Links, ...londonNorthampton1460Links, ...wakefield1460Links,
];


const boroughbridge1322: EraEvent = {
  id: 'boroughbridge_1322',
  date: '1322-03-16',
  precision: 'day',
  title: 'Battle of Boroughbridge',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['edward_ii', 'andrew_harclay', 'thomas_of_lancaster'],
  note: 'Wikipedia calls the royal commander Sir Andrew Harclay and places the fight near Boroughbridge, north-west of York. History of War calls him Andrew Harclay. Both date the battle 16 March 1322, name Thomas, Earl of Lancaster, as the rebel leader, record his defeat, and record his execution afterwards. Strengths differ, so none is stated.',
  mapNote: 'On 16 March 1322 Andrew Harclay’s royal army defeated Thomas, Earl of Lancaster, at Boroughbridge, and Lancaster was executed afterwards.',
  levels: {
    primary: {
      cause: 'Thomas, Earl of Lancaster, led barons opposed to King Edward II and was drawing his men north. Andrew Harclay brought royal soldiers to Boroughbridge to stop that column.',
      what: 'On 16 March 1322 Harclay’s force defeated Lancaster’s army at Boroughbridge. The earl was executed after the fighting ended.',
      consequence: 'The rebel earl was dead, and the army he had led against Edward II had lost at Boroughbridge.',
    },
    secondary: {
      cause: 'Edward II’s cousin, Thomas, Earl of Lancaster, stood at the head of the lords who resisted the crown. In the days before the battle those rebels were moving north, away from the king, rather than closing with the royal army. Andrew Harclay led soldiers loyal to Edward and met that column at Boroughbridge.',
      what: 'The date of the action was 16 March 1322, and the ground was Boroughbridge. Harclay’s loyal troops defeated the rebel army Lancaster had brought there. Once the engagement was over, the earl was executed, so the rising lost both the field and the man who had led it.',
      consequence: 'Edward II’s side kept Boroughbridge, and Lancaster did not live to rally another host. Execution after the defeat removed the cousin who had given the revolt its noble leader. The king’s soldiers were the force left in possession when that earl was dead.',
    },
    university: {
      cause: 'Thomas, Earl of Lancaster, was Edward II’s cousin and the noble who led resistance to the king. In March 1322 the followers still with him were moving north and away from the royal army, not closing the distance. Andrew Harclay met that movement with troops loyal to Edward and brought them to Boroughbridge, where the road the rebels were taking could be barred. The fight did not begin as a siege or as a chase across the whole kingdom. It began because a loyal commander stood in the path of a column that was trying to leave the king behind. Boroughbridge is the town where that path was closed and the two forces had to meet.',
      what: 'On 16 March 1322 Harclay’s loyal soldiers and Lancaster’s rebels fought at Boroughbridge. The king’s men won the action. Lancaster, who had led the opposition, was not left alive to repair the loss: he was executed after the battle. The result is therefore both a battlefield defeat and the death of the earl who had given the rising its head. Edward II’s authority faced that day without this cousin still in arms against him.',
      consequence: 'The political effect of Boroughbridge was the removal of Thomas, Earl of Lancaster, from the struggle against Edward II. A rebel army had been defeated on 16 March 1322, and the noble who commanded it was afterwards put to death. Harclay’s loyal troops were the soldiers who had won the ground. With Lancaster dead, the rising no longer had the cousin of the king at its head, and the royal side held the town where the column had been stopped. The reign continued with that opponent gone.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Boroughbridge',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_boroughbridge.html',
      publisher: 'History of War',
    },
  ],
  story: {
    cause: "Rebel barons under the Earl of Lancaster marched north. Royalist commander Andrew Harclay blocked them at Boroughbridge.",
    what: "Harclay’s troops beat Lancaster’s rebels on 16 March 1322. Victors executed the captured earl soon afterward.",
    consequence: "Lancaster’s uprising against King Edward II collapsed. Boroughbridge crushed the barons’ northern rebellion.",
  },
};

const andrewHarclay: EraFigure = {
  id: 'andrew_harclay',
  name: 'Andrew Harclay',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia calls him Sir Andrew Harclay. History of War calls him Andrew Harclay. Both say he led the troops loyal to Edward II who defeated Thomas, Earl of Lancaster, at Boroughbridge on 16 March 1322.',
  bio: {
    primary: 'Andrew Harclay led the royal army that on 16 March 1322 defeated Thomas, Earl of Lancaster, at Boroughbridge.',
    secondary: 'Harclay commanded soldiers loyal to Edward II and brought them against Lancaster’s rebels, who were moving north away from the king. On 16 March 1322 he defeated that army at Boroughbridge. The earl was executed after the loss. Harclay’s part is the loyal command that stopped the column and won the fight.',
    university: 'Andrew Harclay is the royal commander at Boroughbridge. He did not wear the crown. He led the troops who stayed with Edward II and placed them on the road Thomas, Earl of Lancaster, was using as the rebels moved north. On 16 March 1322 those soldiers defeated Lancaster’s army. The earl was afterwards executed. Harclay’s life in this battle is that interception, the victory over the rebel host, and the defeat which ended with the earl’s death.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Boroughbridge',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_boroughbridge.html',
      publisher: 'History of War',
    },
  ],
};

const thomasOfLancaster: EraFigure = {
  id: 'thomas_of_lancaster',
  name: 'Thomas, Earl of Lancaster',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia calls him Thomas, Earl of Lancaster, and the king’s most powerful subject. History of War calls him Thomas, earl of Lancaster, and the king’s cousin. Both record his defeat at Boroughbridge on 16 March 1322 and his execution afterwards.',
  bio: {
    primary: 'Thomas, Earl of Lancaster, led the rebels against Edward II, was defeated at Boroughbridge on 16 March 1322, and was executed.',
    secondary: 'Lancaster, cousin of Edward II, headed the lords who resisted the king and was moving north with his men when Andrew Harclay barred the way. On 16 March 1322 the royal army defeated him at Boroughbridge. He was executed after the battle. The life is the rebel earl who lost that field and then his life.',
    university: 'Thomas, Earl of Lancaster, is the noble who led the opposition to Edward II into the fight at Boroughbridge. He was the king’s cousin, and the men still with him were drawing north, away from the royal army, when Harclay’s loyal troops met them. On 16 March 1322 that army was beaten. Execution followed the defeat, so the earl did not survive the failure of his rising. His life here is the command of the rebel column, the loss at Boroughbridge, and the death that came after it.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Boroughbridge',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_boroughbridge.html',
      publisher: 'History of War',
    },
  ],
};

const sempach1386: EraEvent = {
  id: 'sempach_1386',
  date: '1386-07-09',
  precision: 'day',
  title: 'Battle of Sempach',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Switzerland', 'Austria'],
  figures: ['leopold_iii'],
  note: 'Wikipedia calls him Leopold III, Duke of Austria, and the victors the Old Swiss Confederacy. History of War calls him Duke Leopold of Hapsburg and the victors the Swiss Confederation. Both date the battle 9 July 1386, set it at Sempach, and record that Leopold was killed. Wikipedia gives unequal strengths. History of War says the two sides appear to have had similar numbers. Neither figure is stated.',
  mapNote: 'On 9 July 1386 a Swiss army defeated Duke Leopold near Sempach, and the duke was killed.',
  levels: {
    primary: {
      cause: 'Duke Leopold led an Austrian army against the Swiss, and the two hosts met near the town of Sempach.',
      what: 'On 9 July 1386 the Swiss defeated Leopold’s men near Sempach. The duke was killed in that fight.',
      consequence: 'The Swiss held the field. Leopold’s death left the Austrian army without the duke who had brought it there.',
    },
    secondary: {
      cause: 'Conflict between the Swiss confederacy and Duke Leopold’s Austrians was already open when both armies took the road. Leopold brought his host forward, and the Swiss moved to meet him. The collision came near Sempach, the town whose name the battle still carries, on the day the two forces met.',
      what: 'The fighting fell on 9 July 1386. Confederate soldiers defeated the Austrians near Sempach. Duke Leopold was killed among the Austrian dead, and other nobles of his army fell with him. The action is that Swiss success and the death of the duke who had marched against them.',
      consequence: 'Sempach left the confederacy in possession of the ground and the Austrian command without its duke. Leopold’s death was the loss set beside the defeat of his men. A meeting of two armies on the road ended with the Swiss still there and Leopold dead.',
    },
    university: {
      cause: 'The quarrel that produced Sempach was the clash of the Swiss confederacy with the Austrian power Duke Leopold led. He gathered troops and put them on the road. The confederates came out rather than let that host pass unfought. The meeting came near the town of Sempach, with Leopold’s Austrians on one side and the Swiss on the other, and a battle followed because those two bodies of men had found each other on the road.',
      what: 'On 9 July 1386 the struggle was decided near Sempach. The Swiss won. Duke Leopold did not survive the defeat: he was killed, and Austrian nobles died with him. The confederate victory fell on that July day, in the shadow of the town, with the duke who had led the Austrians among the dead. No later rally restored him to the army he had led onto that road.',
      consequence: 'When the fighting stopped, the Swiss were the army still in possession, and the Austrian enterprise had lost its leader. Leopold’s death removed the duke who had brought the host to Sempach. The confederacy’s success was not only a field held for an afternoon. It was a victory joined to the killing of the man who had commanded the other side. July 1386 closed with that pair of facts: a Swiss win near Sempach, and Duke Leopold dead.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Sempach',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_sempach.html',
      publisher: 'History of War',
    },
  ],
  story: {
    cause: "Austrian Duke Leopold marched troops into Swiss territory. Both sides confronted each other outside Sempach.",
    what: "Swiss fighters routed Austrian soldiers on 9 July 1386. Duke Leopold perished during the battle.",
    consequence: "Victorious Swiss troops controlled the ground. Leaderless Austrian survivors retreated without their fallen duke.",
  },
};

const leopoldIii: EraFigure = {
  id: 'leopold_iii',
  name: 'Duke Leopold',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia calls him Leopold III, Duke of Austria. History of War calls him Duke Leopold of Hapsburg. Both say he was killed at Sempach on 9 July 1386.',
  bio: {
    primary: 'Duke Leopold led the Austrian army at Sempach on 9 July 1386, was defeated by the Swiss, and was killed.',
    secondary: 'Leopold commanded the Austrians who met the Swiss confederacy near Sempach. On 9 July 1386 his army was beaten. He was killed in the defeat, and nobles of his following died with him. The life is the duke who brought that host to the town and did not leave the field alive.',
    university: 'Duke Leopold is the Austrian commander at Sempach. He gathered the army that took the road against the Swiss confederacy, and the meeting near the town on 9 July 1386 was the battle that army fought. The Swiss won. Leopold was killed, so the defeat took the leader as well as the field. His life in this action is the decision to march against the confederates, the loss near Sempach, and his death among the Austrian fallen.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Sempach',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_sempach.html',
      publisher: 'History of War',
    },
  ],
};

const dupplin1332: EraEvent = {
  id: 'dupplin_1332',
  date: '1332-08',
  precision: 'month',
  title: 'Battle of Dupplin Moor',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland', 'England'],
  figures: ['edward_balliol', 'donald_earl_of_mar'],
  note: 'Wikipedia dates the battle 11 August 1332 and places it a little to the south-west of Perth. British Battles dates it 9 August 1332 and places it south of Perth, so only August 1332 is kept. Both say Edward Balliol’s force marched from Dunfermline towards Perth, defeated Donald, Earl of Mar, and that Mar was killed. Wikipedia calls the landing Wester Kinghorn and equates it with Burntisland. British Battles says the army landed near Kinghorn. Strengths differ, so none is stated.',
  mapNote: 'In August 1332 Edward Balliol marched from Dunfermline towards Perth and defeated Donald, Earl of Mar, who was killed south of the town.',
  levels: {
    primary: {
      cause: 'Edward Balliol brought an English-backed army into Scotland, marched from Dunfermline, and made towards Perth. Donald, Earl of Mar, led a Scottish army to face him.',
      what: 'In August 1332 Balliol’s soldiers defeated Mar’s Scots south of Perth. The earl who commanded that army was killed.',
      consequence: 'The invaders held the victory. Scotland’s host had been beaten south of Perth, and Mar was dead.',
    },
    secondary: {
      cause: 'Edward Balliol, a claimant to the Scottish throne with English backing, landed in Fife and carried his small army on to Dunfermline. From that town he marched north towards Perth. Donald, Earl of Mar, gathered the Scottish host and stood south of the town, where the newcomers would have to be met.',
      what: 'August 1332 is the month of the fight south of Perth. The men who had come from Dunfermline under Balliol defeated the Scottish army Mar commanded. The earl was killed on the ground. The invaders were the winners, and the leader of the army that had tried to stop them did not survive.',
      consequence: 'Dupplin left Balliol’s force with the victory and left Scotland without the earl who had commanded against him. The march from Dunfermline ended in a Scottish defeat south of Perth. Mar’s death was the centre of that loss, and the invaders remained the side that had won the ground.',
    },
    university: {
      cause: 'Edward Balliol returned to Scotland at the head of an English-backed company, pressing his claim to the Scottish throne. The landing was in Fife. The army then reached Dunfermline and turned north towards Perth. Donald, Earl of Mar, did not wait inside the town. He brought the Scottish host out and arrayed it to the south of Perth, on the approach the invaders were using. The battle grew from that march and from the decision to fight the column before it could enter the city.',
      what: 'The collision came in August 1332, south of Perth. Balliol’s soldiers, fewer than the host in front of them, defeated Mar’s army. The earl was killed in the fighting, so the Scottish command died on the same ground where its men were beaten. The force that had marched from Dunfermline held the victory, and Donald, Earl of Mar, was among the dead south of the town.',
      consequence: 'The campaign’s first great shock went to Balliol. An army that had come ashore in Fife, passed through Dunfermline, and pointed itself at Perth had beaten the Scottish host sent to stop it. Mar’s death meant the realm’s commander on that day was gone. The invaders held a victory south of the town they had been marching towards. August 1332 is remembered for that defeat and for the killing of the earl who had tried to prevent it.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Dupplin_Moor',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/scottish-war-of-independence/battle-of-dupplin-moor/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Backed by England, Edward Balliol marched from Dunfermline toward Perth. Scotland’s Earl of Mar assembled defenders.",
    what: "Invaders crushed the defenders below Perth in August 1332. Scotland’s commanding nobleman perished in the clash.",
    consequence: "With Mar slain, Scottish resistance crumbled. Edward Balliol’s invading force controlled the region.",
  },
};

const edwardBalliol: EraFigure = {
  id: 'edward_balliol',
  name: 'Edward Balliol',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'Wikipedia calls him Edward Balliol, son of King John I of Scotland. British Battles calls him Edward Balliol, claimant to the Scottish throne. Both say his army marched from Dunfermline towards Perth in August 1332 and defeated Donald, Earl of Mar.',
  bio: {
    primary: 'Edward Balliol led an English-backed army from Dunfermline towards Perth in August 1332 and defeated Donald, Earl of Mar, who was killed.',
    secondary: 'Balliol claimed the Scottish throne and landed in Fife with English backing. He took his men to Dunfermline and then north towards Perth. In August 1332 he defeated the Scottish army under Donald, Earl of Mar, south of the town. Mar was killed. The life is the invader who won that march and that field.',
    university: 'Edward Balliol is the commander of the English-backed invasion that fought at Dupplin. He brought a small force ashore in Fife, moved it to Dunfermline, and from there marched towards Perth. Donald, Earl of Mar, arrayed a larger Scottish army south of the town. In August 1332 Balliol’s men defeated that host, and Mar was killed. Balliol’s life in the campaign is the landing, the road from Dunfermline, and the victory south of Perth in which the opposing earl died.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Dupplin_Moor',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/scottish-war-of-independence/battle-of-dupplin-moor/',
      publisher: 'British Battles',
    },
  ],
};

const donaldEarlOfMar: EraFigure = {
  id: 'donald_earl_of_mar',
  name: 'Donald, Earl of Mar',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'Wikipedia calls him Donald, Earl of Mar, and says he died on the field. British Battles calls him the Scottish regent, Donald, Earl of Mar, and lists him among the slain. The day is 11 August on the Wikipedia page and 9 August on the British Battles page.',
  bio: {
    primary: 'Donald, Earl of Mar, commanded the Scottish army south of Perth in August 1332, was defeated by Edward Balliol, and was killed.',
    secondary: 'Mar led the Scots who stood south of Perth against Balliol’s invaders. Those invaders had come from Dunfermline. In August 1332 Balliol defeated Mar’s army, and the earl was killed. The life is the commander who tried to stop the march on Perth and died in the attempt.',
    university: 'Donald, Earl of Mar, is the Scottish commander at Dupplin. He brought the host out of the approach to Perth and faced Edward Balliol’s English-backed column, which had marched from Dunfermline and was making for the town. The fight came in August 1332, south of Perth. Balliol’s men won. Mar was killed on the field, so the army and its leader fell together. His life in the battle is that stand on the southern side of the town and his death in the defeat.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Dupplin_Moor',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/scottish-war-of-independence/battle-of-dupplin-moor/',
      publisher: 'British Battles',
    },
  ],
};

const boroughbridge1322Place: EraLine = {
  id: 'boroughbridge_1322_place',
  name: 'Burton upon Trent to Boroughbridge',
  from: '1322-03-16',
  to: '1322-03-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'In March 1322 Thomas, Earl of Lancaster, withdrew north from Burton upon Trent, and on 16 March Andrew Harclay’s army defeated him at Boroughbridge.',
  waypoints: [
    { name: 'Burton upon Trent', lat: 52.8027420, lng: -1.6299170 },
    { name: 'Boroughbridge', lat: 54.0943398, lng: -1.3947113 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Burton_Bridge_(1322)', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Boroughbridge', publisher: 'Wikipedia' },
    {
      url: 'https://historyofparliament.com/2023/03/16/earl-of-lancasters-defeat-at-the-battle-of-boroughbridge-16-march-1/',
      publisher: 'The History of Parliament',
    },
  ],
};

const boroughbridge1322Links: EraLink[] = [
  { lineId: 'boroughbridge_1322_place', eventId: 'boroughbridge_1322', at: 0 },
  { lineId: 'boroughbridge_1322_place', eventId: 'boroughbridge_1322', at: 1 },
];

const sempach1386Place: EraLine = {
  id: 'sempach_1386_place',
  name: 'Brugg to Sempach',
  from: '1386-07-09',
  to: '1386-07-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'Austria',
  summary: 'Duke Leopold marched from Brugg through Zofingen and Willisau to Sursee and on to Sempach, where on 9 July 1386 a Swiss army defeated him and he was killed.',
  waypoints: [
    { name: 'Brugg', lat: 47.4824633, lng: 8.2085662 },
    { name: 'Zofingen', lat: 47.2884910, lng: 7.9458259 },
    { name: 'Willisau', lat: 47.1215184, lng: 7.9965900 },
    { name: 'Sursee', lat: 47.1725301, lng: 8.1067781 },
    { name: 'Sempach', lat: 47.1353737, lng: 8.1920262 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sempach', publisher: 'Wikipedia' },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008871/2012-12-18/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};

const sempach1386Links: EraLink[] = [
  { lineId: 'sempach_1386_place', eventId: 'sempach_1386', at: 0 },
  { lineId: 'sempach_1386_place', eventId: 'sempach_1386', at: 1 },
  { lineId: 'sempach_1386_place', eventId: 'sempach_1386', at: 2 },
  { lineId: 'sempach_1386_place', eventId: 'sempach_1386', at: 3 },
  { lineId: 'sempach_1386_place', eventId: 'sempach_1386', at: 4 },
];

const dunfermlinePerth1332: EraLine = {
  id: 'dunfermline_perth_1332',
  name: 'Dunfermline to Perth',
  from: '1332-08',
  to: '1332-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'Scotland',
  summary: 'In August 1332 Edward Balliol marched from Dunfermline towards Perth and defeated Donald, Earl of Mar, who was killed south of the town.',
  waypoints: [
    { name: 'Dunfermline', lat: 56.0713724, lng: -3.4616183 },
    { name: 'Perth', lat: 56.3958757, lng: -3.4303103 },
  ],
  sources: dupplin1332.sources,
};

const dunfermlinePerth1332Links: EraLink[] = [
  { lineId: 'dunfermline_perth_1332', eventId: 'dupplin_1332', at: 0 },
  { lineId: 'dunfermline_perth_1332', eventId: 'dupplin_1332', at: 1 },
];

export const LATE_MEDIEVAL_ROUND19_EVENTS: EraEvent[] = [
  boroughbridge1322, dupplin1332, sempach1386,
];

export const LATE_MEDIEVAL_ROUND19_FIGURES: EraFigure[] = [
  andrewHarclay, thomasOfLancaster, edwardBalliol, donaldEarlOfMar, leopoldIii,
];

export const LATE_MEDIEVAL_ROUND19_LINES: EraLine[] = [
  boroughbridge1322Place, dunfermlinePerth1332, sempach1386Place,
];

export const LATE_MEDIEVAL_ROUND19_LINKS: EraLink[] = [
  ...boroughbridge1322Links, ...dunfermlinePerth1332Links, ...sempach1386Links,
];

const stAlbans1455: EraEvent = {
  id: 'st_albans_1455',
  date: '1455-05-22',
  precision: 'day',
  title: 'First Battle of St Albans',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['richard_duke_of_york', 'earl_of_salisbury_1460', 'earl_of_warwick_1460', 'henry_vi', 'edmund_beaufort', 'lord_clifford_1455'],
  note: 'Wikipedia and British Battles both date the fight 22 May 1455 and place it in the streets of St Albans in Hertfordshire. Both have the Yorkists at Royston on 20 May, and both bring the royal party from London to the city. The day that party left the capital is 21 May on the Wikipedia page only. Strengths differ. Wikipedia names Henry Percy as the Earl of Northumberland who fell. British Battles lists that earl among the dead and does not print the personal name. He is not the earl of 1402, and not the earl who died at Towton.',
  mapNote: 'On 22 May 1455 King Henry VI’s army came from London to St Albans, where Richard, Duke of York, defeated it in the streets and the king was captured.',
  levels: {
    primary: {
      cause: 'Richard, Duke of York, marched south with the Earls of Salisbury and Warwick to face King Henry VI and Edmund Beaufort, Duke of Somerset.',
      what: 'On 22 May 1455 the struggle was fought through the streets of St Albans. York’s soldiers overcame the royal host, Somerset died there, and Henry VI was taken prisoner.',
      consequence: 'The king remained with the Yorkist lords, and the duke who had stood for the crown at St Albans was dead.',
    },
    secondary: {
      cause: 'Guidance of Henry VI had already ranged Richard, Duke of York, with the Neville earls of Salisbury and Warwick, against Edmund Beaufort. In May 1455 those lords came south in arms and wrote from Royston on the 20th. Henry VI, until then in London with Beaufort, brought the royal household out towards the Hertfordshire city where the companies would meet.',
      what: 'The collision fell on 22 May 1455 inside St Albans, along lanes the royal soldiers tried to bar. York’s following forced those barriers. When the fighting stopped, Beaufort, the Earl of Northumberland and Lord Clifford were dead. Henry VI had been wounded and was held. The Yorkist lords kept the town and the monarch.',
      consequence: 'Holding Henry VI, and the deaths of Beaufort, Northumberland and Clifford, left the Yorkist lords with the day’s outcome. The household that had marched from the capital lost the nobles who led it in the lanes. A town fight had moved the king out of his own company and into York’s keeping.',
    },
    university: {
      cause: 'The quarrel behind this fight was a contest for direction of Henry VI’s government. Richard, Duke of York, acted with Richard Neville, Earl of Salisbury, and with Salisbury’s son Richard, Earl of Warwick. Opposite them stood Edmund Beaufort, Duke of Somerset, the noble nearest the king. By the middle of May 1455 York’s company was moving south. A message went from Royston on 20 May. The royal party, until then in the capital, set out for the same Hertfordshire city the Yorkists were approaching, so that the meeting would be at St Albans rather than on the open road.',
      what: 'Combat on 22 May 1455 stayed inside St Albans. Royal soldiers reached the city first and tried to hold the lanes. York’s men came in from the east and broke that defence in the streets. Edmund Beaufort was slain. So were the Earl of Northumberland and Lord Clifford. Henry VI was wounded and then held. The day’s work was a town fight, with the monarch among the living captives and the three lords who had stiffened the royal side lying dead in the same streets.',
      consequence: 'After the lanes fell quiet, Henry VI was no longer free to travel with Beaufort’s circle. York held the advantage of possessing the king’s person. The deaths of Somerset, Northumberland and Clifford removed the nobles who had formed the core of that household’s military leadership on the day. The result fixed on 22 May is a Yorkist win inside St Albans, a captive monarch, and three Lancastrian lords dead where the barriers had stood.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/First_Battle_of_St_Albans',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/first-battle-of-st-albans/',
      publisher: 'British Battles',
    },
  ],
};

const bloreHeath1459: EraEvent = {
  id: 'blore_heath_1459',
  date: '1459-09-23',
  precision: 'day',
  title: 'Battle of Blore Heath',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_salisbury_1460', 'lord_audley_1459'],
  note: 'Wikipedia and British Battles both date the battle 23 September 1459. Both set it at Blore Heath, on the road between Newcastle-under-Lyme and Market Drayton, and both say Lord Audley was killed. Wikipedia spells him James Tuchet. British Battles spells him James Touchet. Each gives about 5,000 Yorkists and about 10,000 Lancastrians. The fight lay on the road between those two towns.',
  mapNote: 'On 23 September 1459 the Earl of Salisbury’s Yorkists met Lord Audley’s Lancastrians at Blore Heath, between Newcastle-under-Lyme and Market Drayton, and Audley was killed.',
  levels: {
    primary: {
      cause: 'The Earl of Salisbury was taking his Yorkist force south-west to join the Duke of York at Ludlow, and Lord Audley led Lancastrians sent to stop that march.',
      what: 'On 23 September 1459 the two hosts met at Blore Heath, on the road between Newcastle-under-Lyme and Market Drayton. Salisbury’s men won, and Audley was killed.',
      consequence: 'The heath stayed with the Yorkists, the Lancastrian captain was dead, and Salisbury’s road towards Ludlow was open again.',
    },
    secondary: {
      cause: 'Queen Margaret had ordered Lord Audley to cut off the Earl of Salisbury before that earl could reach the Duke of York at Ludlow. Salisbury was already moving south-west through the Midlands. Audley drew up on the heath beside the road that runs from Newcastle-under-Lyme towards Market Drayton, and waited for the Yorkist column.',
      what: 'The meeting was on 23 September 1459 at Blore Heath in Staffordshire, near the Shropshire town. A brook lay between the lines, and Audley’s men stood behind a hedge. Salisbury’s smaller company still attacked. The Lancastrian charge failed, Audley himself was killed, and the field remained with the earl who had been marching to Ludlow.',
      consequence: 'Salisbury was free to continue towards the Duke of York, while the army sent to stop him had lost its commander. Audley’s death on the heath ended the interception. The Yorkist march to Ludlow went on, and the queen’s attempt to take Salisbury on that road had failed.',
    },
    university: {
      cause: 'After the uneasy years that followed St Albans, the Earl of Salisbury still had to bring his retainers from the north to the Duke of York, who lay at Ludlow. Queen Margaret did not mean to let those two Yorkist forces join. She ordered Lord Audley, whose lands lay around Market Drayton, to intercept the column. Audley chose the open heath on the road between Newcastle-under-Lyme and that Shropshire town, so that Salisbury, approaching from the Newcastle side, would have to fight before he could pass.',
      what: 'On 23 September 1459 the armies met at Blore Heath. Audley’s larger host held rising ground behind a hedge, with a brook in front, facing the direction of Newcastle-under-Lyme. Salisbury did not turn aside. His men crossed to the attack. The Lancastrian horse was driven back, intense fighting followed, and Lord Audley was killed on the heath. Command on that side passed to others, but the Yorkist earl kept the ground.',
      consequence: 'The interception failed with its commander’s death. Salisbury camped near Market Drayton and then resumed the journey to Ludlow and the Duke of York. Queen Margaret’s order to stop him on that road had not been carried out. A cross was later set up near the spot where Audley fell. Blore Heath left a Yorkist column still moving south-west, a Lancastrian host beaten, and the lord who had waited on the heath dead between Newcastle-under-Lyme and Market Drayton.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Blore_Heath',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-blore-heath/',
      publisher: 'British Battles',
    },
  ],
};

const mortimersCross1461: EraEvent = {
  id: 'mortimers_cross_1461',
  date: '1461-02',
  precision: 'month',
  title: 'Battle of Mortimer’s Cross',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['edward_iv', 'owen_tudor', 'jasper_tudor'],
  note: 'Wikipedia dates the battle 2 February 1461 and places it near Kingsland in Herefordshire. British Battles dates it 3 February 1461 and places it south-west of Ludlow. Only February 1461 is kept. Wikipedia and British Battles both name Mortimer’s Cross and the River Lugg. BBC also sets the fight between Mortimer’s Cross and Kingsland. Ludlow is on the British Battles page only. Wikipedia says Owen Tudor was beheaded at Hereford. British Battles says he was executed.',
  mapNote: 'In February 1461 Edward, Earl of March, defeated Jasper Tudor’s Lancastrians at Mortimer’s Cross on the River Lugg, and Owen Tudor was executed afterwards.',
  levels: {
    primary: {
      cause: 'Edward, Earl of March, set out to meet a Lancastrian army commanded by Jasper Tudor, Earl of Pembroke, in which Jasper’s father, Owen Tudor, also served.',
      what: 'In February 1461 Edward’s Yorkists broke that army at Mortimer’s Cross, beside the River Lugg. Owen Tudor was taken and afterwards executed.',
      consequence: 'The Lancastrian column did not pass the crossing, and the elder Tudor did not survive his capture.',
    },
    secondary: {
      cause: 'Jasper Tudor, Earl of Pembroke, brought a Lancastrian force in which his father Owen Tudor and the Earl of Wiltshire also served. Edward, Earl of March, moved forward to intercept that army. The ground of the meeting was Mortimer’s Cross, where the road comes to the River Lugg.',
      what: 'The battle was in February 1461. Edward’s soldiers defeated the Lancastrians at the crossing. As the sun rose, three suns were seen, and the sight alarmed his men. Owen Tudor was among the leaders taken, and he was later put to death. Jasper’s command did not carry the field.',
      consequence: 'A Yorkist success at Mortimer’s Cross stopped the column Owen and Jasper had led. Owen’s execution removed the elder Tudor from the war. Edward, Earl of March, kept the victory on the Lugg, and the Lancastrian march he had gone out to bar did not get past him.',
    },
    university: {
      cause: 'Edward, Earl of March, was the Yorkist commander who went to meet a Lancastrian army under Jasper Tudor, Earl of Pembroke. Owen Tudor, Jasper’s father, was with that host, and so was the Earl of Wiltshire. Edward moved forward and intercepted them at Mortimer’s Cross, on the River Lugg. The place of the fight is Mortimer’s Cross on the River Lugg, in February 1461. He chose to fight them there rather than let the column pass unopposed.',
      what: 'February 1461 is the month the fight at Mortimer’s Cross keeps. Edward arrayed his men by the Lugg. Before the clash, a parhelion showed three suns and frightened the Yorkist ranks. The battle itself went to Edward. The Lancastrian host was broken at the crossing. Owen Tudor was among the leaders taken on the field. He was executed after the defeat, while the day’s victory remained with the Earl of March.',
      consequence: 'Mortimer’s Cross left Edward’s army in possession and the Lancastrian column from the west broken. Owen Tudor, taken on the field, did not live long after the rout: execution followed the capture. Jasper Tudor had commanded and had not won. The political sequel, a crown for Edward, lies beyond this month. What February settled is the defeat on the Lugg and the death of Owen Tudor after it.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mortimer%27s_Cross',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-mortimers-cross/',
      publisher: 'British Battles',
    },
  ],
};

const henryVi: EraFigure = {
  id: 'henry_vi',
  name: 'King Henry VI',
  role: 'ruler',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'Wikipedia and British Battles both call him King Henry VI, place him with the Lancastrian army at St Albans on 22 May 1455, and record that the Yorkists captured him. Both also say he was wounded.',
  bio: {
    primary: 'King Henry VI commanded the Lancastrian army at St Albans on 22 May 1455, was defeated by Richard, Duke of York, and was captured.',
    secondary: 'Henry VI was the Lancastrian king whose household met the Yorkist lords in the Hertfordshire city. He had come from London with Edmund Beaufort. On 22 May 1455 the fighting in the streets went against his soldiers. He was wounded and taken, so the day ended with the monarch in his enemies’ keeping rather than beside his own duke.',
    university: 'Henry VI is the king present at the First Battle of St Albans. Richard, Duke of York, with the Neville earls, had come south against the influence of Edmund Beaufort, Duke of Somerset. The royal company left the capital and entered the city, where the struggle was fought along the lanes on 22 May 1455. York’s side won. Henry was wounded in that fight and then held. His part is the crown that left London, the loss inside the town, and the captivity that followed once Somerset was dead beside him.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/First_Battle_of_St_Albans',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/first-battle-of-st-albans/',
      publisher: 'British Battles',
    },
  ],
};

const edmundBeaufort: EraFigure = {
  id: 'edmund_beaufort',
  name: 'Edmund Beaufort, Duke of Somerset',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'Wikipedia calls him Edmund Beaufort, Duke of Somerset, and says he commanded the royal army. British Battles calls him Edmund Beaufort, Second Duke of Somerset, and lists him among the senior commanders killed. He is not the Duke of Somerset who commanded at Towton in 1461.',
  bio: {
    primary: 'Edmund Beaufort, Duke of Somerset, led the royal side against Richard, Duke of York, at St Albans on 22 May 1455, and was killed.',
    secondary: 'Beaufort was the duke beside Henry VI when York, Salisbury and Warwick came south in arms. The royal household left London and stood in the Hertfordshire city. On 22 May 1455 the street fight went to the Yorkists. Beaufort died there, with the Earl of Northumberland and Lord Clifford. His life is the noble who met that advance and did not survive it.',
    university: 'Edmund Beaufort is the Duke of Somerset at St Albans, a different man from the duke who later commanded at Towton. He stood with Henry VI against Richard, Duke of York, and against the Neville earls who marched south in May 1455. The royal party came from the capital into the city. On 22 May the struggle in the lanes ended in a Yorkist success. Beaufort was killed, and Northumberland and Clifford fell with him. His part is the command on the king’s side and a death in the streets that left Henry a captive.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/First_Battle_of_St_Albans',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/first-battle-of-st-albans/',
      publisher: 'British Battles',
    },
  ],
};

const lordClifford1455: EraFigure = {
  id: 'lord_clifford_1455',
  name: 'Lord Clifford',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'Wikipedia says Lord Clifford fell during the rout. British Battles says he was killed in the street fighting, and lists him with Somerset and Northumberland. Neither page prints a personal name.',
  bio: {
    primary: 'Lord Clifford commanded royal troops in the streets of St Albans on 22 May 1455 and was killed when the Yorkist army broke through.',
    secondary: 'Clifford was one of the Lancastrian nobles with Henry VI and Edmund Beaufort inside St Albans. He had men on the barriers in the lanes. On 22 May 1455 Richard, Duke of York’s soldiers forced that defence. Clifford was killed before the fighting ended. His life is the lord who held a street and died when the Yorkists took the town.',
    university: 'Lord Clifford is a royal commander at the First Battle of St Albans, named without a personal name in either telling. He served with Henry VI and Edmund Beaufort when the household came from London and tried to hold the city. On 22 May 1455 the struggle was in the lanes. York’s men broke the barriers. Clifford was killed, as were Somerset and the Earl of Northumberland. His part is that stand in the streets and his death in the same defeat that left the king a captive of the Yorkist lords.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/First_Battle_of_St_Albans',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/first-battle-of-st-albans/',
      publisher: 'British Battles',
    },
  ],
};

const lordAudley1459: EraFigure = {
  id: 'lord_audley_1459',
  name: 'Lord Audley',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'Wikipedia spells him James Tuchet, Baron Audley. British Battles spells him James Touchet, Lord Audley. Both say he commanded the Lancastrian army at Blore Heath on 23 September 1459 and was killed.',
  bio: {
    primary: 'Lord Audley led the Lancastrian army that tried to stop the Earl of Salisbury at Blore Heath on 23 September 1459, and was killed.',
    secondary: 'Audley was the noble Queen Margaret sent to cut the Earl of Salisbury off from Ludlow. He drew his men up at Blore Heath, on the road between Newcastle-under-Lyme and Market Drayton. On 23 September 1459 Salisbury’s Yorkists defeated that host. Audley died on the heath. His life is the commander of the interception and the death that ended it.',
    university: 'Lord Audley is the Lancastrian commander at Blore Heath. His estates lay around Market Drayton, and Queen Margaret ordered him to prevent the Earl of Salisbury from joining the Duke of York at Ludlow. He posted his army on the heath beside the Newcastle-under-Lyme road and waited. On 23 September 1459 Salisbury attacked. The larger Lancastrian force was beaten, and Audley was killed in the fighting. His part is that attempt to bar the road and his death on the ground where the two hosts met.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Blore_Heath',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-blore-heath/',
      publisher: 'British Battles',
    },
  ],
};

const owenTudor: EraFigure = {
  id: 'owen_tudor',
  name: 'Owen Tudor',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'Wikipedia says Owen Tudor was captured and beheaded at Hereford. British Battles says the senior Lancastrians taken in the battle were executed, including Owen Tudor, father of Jasper Tudor. The place of the execution is not in both, so it is not stated.',
  bio: {
    primary: 'Owen Tudor fought at Mortimer’s Cross in February 1461 in the Lancastrian army of his son Jasper, was defeated by Edward, Earl of March, and was executed.',
    secondary: 'The elder Tudor stood in the host his son had raised for the Lancastrian king, with the Earl of Wiltshire also named on that side. Edward brought the column to battle where a road meets the Lugg. The Yorkists won the ground. Owen was among the leaders taken, and he was put to death once the field was lost. What remains of him here is that presence in the beaten host and the penalty that followed it.',
    university: 'Owen Tudor is the Lancastrian leader executed after Mortimer’s Cross. He was Jasper’s father and was with the army Jasper, Earl of Pembroke, commanded, the Earl of Wiltshire being named on that side as well. Edward, Earl of March, fought them by the River Lugg in February 1461 and won. Owen was among the senior men taken. Execution followed. His part is that place in the defeated host and the death after the capture, not a further campaign.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mortimer%27s_Cross',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-mortimers-cross/',
      publisher: 'British Battles',
    },
  ],
};

const jasperTudor: EraFigure = {
  id: 'jasper_tudor',
  name: 'Jasper Tudor, Earl of Pembroke',
  role: 'commander',
  country: 'England',
  allegiance: 'Lancaster',
  note: 'Wikipedia calls him Jasper, Earl of Pembroke, and Owen Tudor’s son. British Battles calls him Jasper Tudor, Earl of Pembroke, and says he commanded the Lancastrian army. Neither says he was killed at Mortimer’s Cross.',
  bio: {
    primary: 'Jasper Tudor, Earl of Pembroke, commanded the Lancastrian army that Edward, Earl of March, defeated at Mortimer’s Cross in February 1461.',
    secondary: 'Jasper led the Lancastrian host in which his father Owen Tudor also fought, with the Earl of Wiltshire named beside them. Edward, Earl of March, met that host at Mortimer’s Cross on the River Lugg. In February 1461 the Yorkists won. Jasper’s command did not hold the crossing. His life is the earl who brought the army to the Lugg and lost the fight.',
    university: 'Pembroke is the title Jasper Tudor carried when he headed the Lancastrian soldiers in this February action. Owen, his father, served in that company, and Wiltshire is listed with them. The Earl of March barred their way at the Lugg crossing. Yorkist arms carried the day. The father was afterwards put to death. Jasper’s part is the leadership of a host that could not hold Mortimer’s Cross against Edward, and the defeat that left the crossing in Yorkist hands.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mortimer%27s_Cross',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/wars-of-the-roses/battle-of-mortimers-cross/',
      publisher: 'British Battles',
    },
  ],
};

const londonStAlbans1455: EraLine = {
  id: 'london_st_albans_1455',
  name: 'London to St Albans',
  from: '1455-05-22',
  to: '1455-05-22',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 22 May 1455 King Henry VI’s army came from London to St Albans, where Richard, Duke of York, defeated it in the streets and the king was captured.',
  waypoints: [
    { name: 'London', lat: 51.5156177, lng: -0.0919983 },
    { name: 'St Albans', lat: 51.7530510, lng: -0.3379675 },
  ],
  sources: stAlbans1455.sources,
};

const londonStAlbans1455Links: EraLink[] = [
  { lineId: 'london_st_albans_1455', eventId: 'st_albans_1455', at: 0 },
  { lineId: 'london_st_albans_1455', eventId: 'st_albans_1455', at: 1 },
];

const newcastleDrayton1459: EraLine = {
  id: 'newcastle_drayton_1459',
  name: 'Newcastle-under-Lyme to Market Drayton',
  from: '1459-09-23',
  to: '1459-09-23',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'England',
  summary: 'On 23 September 1459 the Earl of Salisbury’s Yorkists met Lord Audley’s Lancastrians at Blore Heath, between Newcastle-under-Lyme and Market Drayton, and Audley was killed.',
  waypoints: [
    { name: 'Newcastle-under-Lyme', lat: 53.0102824, lng: -2.2261012 },
    { name: 'Market Drayton', lat: 52.9045385, lng: -2.4918410 },
  ],
  sources: bloreHeath1459.sources,
};

const newcastleDrayton1459Links: EraLink[] = [
  { lineId: 'newcastle_drayton_1459', eventId: 'blore_heath_1459', at: 0 },
  { lineId: 'newcastle_drayton_1459', eventId: 'blore_heath_1459', at: 1 },
];

const mortimersCross1461Place: EraLine = {
  id: 'mortimers_cross_1461_place',
  name: 'Kingsland to Hereford',
  from: '1461-02',
  to: '1461-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'In February 1461 Edward, Earl of March, defeated Owen Tudor’s army at Kingsland, and Owen was taken to Hereford and executed.',
  waypoints: [
    { name: 'Kingsland', lat: 52.2495981, lng: -2.8146415 },
    { name: 'Hereford', lat: 52.0553813, lng: -2.7151735 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mortimer%27s_Cross', publisher: 'Wikipedia' },
    {
      url: 'https://www.bbc.com/herefordandworcester/content/articles/2008/06/09/mortimer_event.shtml',
      publisher: 'BBC',
    },
    {
      url: 'https://www.bbc.co.uk/herefordandworcester/content/articles/2008/06/09/mortimer_sides.shtml',
      publisher: 'BBC',
    },
  ],
};

const mortimersCross1461Links: EraLink[] = [
  { lineId: 'mortimers_cross_1461_place', eventId: 'mortimers_cross_1461', at: 0 },
  { lineId: 'mortimers_cross_1461_place', eventId: 'mortimers_cross_1461', at: 1 },
];

export const LATE_MEDIEVAL_ROUND20_EVENTS: EraEvent[] = [
  stAlbans1455, bloreHeath1459, mortimersCross1461,
];

export const LATE_MEDIEVAL_ROUND20_FIGURES: EraFigure[] = [
  henryVi, edmundBeaufort, lordClifford1455, lordAudley1459, owenTudor, jasperTudor,
];

export const LATE_MEDIEVAL_ROUND20_LINES: EraLine[] = [
  londonStAlbans1455, newcastleDrayton1459, mortimersCross1461Place,
];

export const LATE_MEDIEVAL_ROUND20_LINKS: EraLink[] = [
  ...londonStAlbans1455Links, ...newcastleDrayton1459Links, ...mortimersCross1461Links,
];

const hexham1464: EraEvent = {
  id: 'hexham_1464',
  date: '1464-05-15',
  precision: 'day',
  title: 'Battle of Hexham',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['john_neville_montagu', 'duke_of_somerset'],
  note: 'Wikipedia says the rebel leaders were executed, and names Henry Beaufort, Duke of Somerset, among them. History of War says Somerset was captured in the pursuit and beheaded. The shared result is that he was captured and put to death. Linnels Bridge and the Devil’s Water are on the Wikipedia page only. Bywell Castle and a later execution at Newcastle are on the History of War page only. Wikipedia gives a Yorkist strength the other page does not, so no figure is stated.',
  mapNote: 'On 15 May 1464 John Neville, Lord Montagu, defeated Henry Beaufort, Duke of Somerset, at Hexham in Northumberland, and Somerset was captured and put to death.',
  levels: {
    primary: {
      cause: 'Henry Beaufort, Duke of Somerset, led Lancastrian soldiers in Northumberland, and John Neville, Lord Montagu, brought a Yorkist army to meet them.',
      what: 'On 15 May 1464 Montagu’s soldiers defeated Somerset’s army at Hexham. Somerset was captured and put to death.',
      consequence: 'The Yorkists held the ground at Hexham, the Lancastrian army was beaten, and Somerset did not survive his capture.',
    },
    secondary: {
      cause: 'Somerset carried a Lancastrian force into Northumberland and gathered men there for a fresh trial of arms. Montagu, serving the Yorkist king, marched to stop that force before it could settle. Hexham was the town where the two bodies of soldiers came face to face, Somerset commanding one and Montagu the other.',
      what: 'The collision fell on 15 May 1464. Montagu’s Yorkists broke Somerset’s line at Hexham and drove the Lancastrians from the ground. In the pursuit Somerset was taken. He was then put to death, so the duke who had led the army did not leave Northumberland alive.',
      consequence: 'Hexham ended with a Yorkist army in possession and a Lancastrian captain dead after capture. Somerset’s soldiers had been scattered. Montagu’s success removed the noble who had headed that northern effort, and the field stayed with the side that had won it.',
    },
    university: {
      cause: 'The northern war of the 1460s still had a Lancastrian captain in Henry Beaufort when Montagu came against him. Somerset’s soldiers were operating in Northumberland, and the Yorkist answer was to fight them rather than leave that country in their hands. Hexham became the meeting place because Montagu chose to bring his men onto the Lancastrian position instead of waiting farther off. That choice of ground brought the armies together.',
      what: '15 May 1464 is the day of the rout. Montagu directed the attack at Hexham. Somerset’s order gave way, and the men he had posted beside the town fled. Pursuit caught the duke himself. Death followed the capture, so his command ended on the same morning the line had broken, with the Yorkist soldiers still standing on the ground they had won. The flight did not save the duke.',
      consequence: 'What remained after the rout was a Yorkist hold on Hexham and a Lancastrian leadership stripped of Somerset. His death after capture meant the army he had brought into Northumberland no longer had its duke. Montagu left the ground as the winning captain. Later gifts and later castles belong to other weeks. The day’s settlement is the beaten host and the dead duke. Nothing restored him to command.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hexham', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_hexham.html', publisher: 'History of War' },
  ],
};

const johnNevilleMontagu: EraFigure = {
  id: 'john_neville_montagu',
  name: 'John Neville, Lord Montagu',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Wikipedia calls him John Neville, later 1st Marquess of Montagu. History of War calls him John Neville, Lord Montagu, and also spells the title Montague once. Both place him in command of the Yorkists at Hexham on 15 May 1464. The earldom of Northumberland granted on 27 May is on the History of War page only.',
  bio: {
    primary: 'John Neville, Lord Montagu, commanded the Yorkist army that on 15 May 1464 defeated the Duke of Somerset at Hexham, where Somerset was captured and put to death.',
    secondary: 'Montagu was the Yorkist captain who took the field at Hexham against Henry Beaufort, Duke of Somerset. On 15 May 1464 his soldiers broke the Lancastrian line and scattered it. Somerset was caught in the pursuit and put to death. Montagu’s part is that command, that victory, and the capture which ended the duke’s life.',
    university: 'John Neville is the lord who headed the winning side at Hexham. Somerset had brought Lancastrian soldiers into Northumberland, and Neville met them there on 15 May 1464. The attack he directed broke their order. Flight followed, and the duke was taken and killed. Neville’s reward later in the month, and any new title, is a sequel this life does not carry. What belongs here is the captain who fought at Hexham and left Somerset dead.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hexham', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_hexham.html', publisher: 'History of War' },
  ],
};

const hexham1464Place: EraLine = {
  id: 'hexham_1464_place',
  name: 'Newcastle to Hexham',
  from: '1464-05-15',
  to: '1464-05-15',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 15 May 1464 Lord Montagu led his army from Newcastle along the Tyne and defeated the Duke of Somerset at Hexham.',
  waypoints: [
    { name: 'Newcastle upon Tyne', lat: 54.9738474, lng: -1.6131572 },
    { name: 'Hexham', lat: 54.971478, lng: -2.1017927 },
  ],
  sources: [
    { url: 'https://www.historyofwar.org/articles/battles_hexham.html', publisher: 'History of War' },
    {
      url: 'https://richardiii.net/richard-iii-his-world/the-war-of-the-roses/the-battles/the-battle-of-hexham/',
      publisher: 'Richard III Society',
    },
  ],
};

const hexham1464Links: EraLink[] = [
  { lineId: 'hexham_1464_place', eventId: 'hexham_1464', at: 0 },
  { lineId: 'hexham_1464_place', eventId: 'hexham_1464', at: 1 },
];

export const LATE_MEDIEVAL_ROUND21_EVENTS: EraEvent[] = [hexham1464];

export const LATE_MEDIEVAL_ROUND21_FIGURES: EraFigure[] = [johnNevilleMontagu, dukeOfSomerset];

export const LATE_MEDIEVAL_ROUND21_LINES: EraLine[] = [hexham1464Place];

export const LATE_MEDIEVAL_ROUND21_LINKS: EraLink[] = [...hexham1464Links];

const secondStAlbans1461: EraEvent = {
  id: 'second_st_albans_1461',
  date: '1461-02-17',
  precision: 'day',
  title: 'Second Battle of St Albans',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_warwick_1460', 'henry_vi', 'margaret_of_anjou', 'duke_of_somerset'],
  note: 'British Battles has Warwick leave London for St Albans on 12 February. Wikipedia has him move from the south-east to block the road and does not give that departure day. The night march from Dunstable is dated 16 February on the Wikipedia page. Strengths differ, so none is stated.',
  mapNote: 'Queen Margaret’s army took Dunstable and on 17 February 1461 defeated the Earl of Warwick at St Albans, where King Henry VI was released.',
  levels: {
    primary:     {
        cause: 'Queen Margaret of Anjou led a Lancastrian host south during the Wars of the Roses, and Richard Neville, Earl of Warwick, stood in its way at St Albans.',
        what: 'On 17 February 1461 that host came from Dunstable, beat Warwick’s men in the town, and set King Henry VI free.',
        consequence: 'Henry VI was restored to the Lancastrian camp, Warwick’s soldiers left the ground, and the queen’s side remained in possession of St Albans.',
    },
    secondary:     {
        cause: 'Richard Neville kept Henry VI in his train while a queen’s column descended from the north towards the capital. He took position north of that Hertfordshire town to stop the column reaching London. The column did not come straight down that road. It swung west, seized Dunstable, and only then turned for the town.',
        what: 'Fighting fell on 17 February 1461 inside and just north of the town. Margaret’s soldiers, arriving from Dunstable along Watling Street, struck before the Yorkist line could face them. Warwick’s array was driven out. The captive king, whom Warwick had brought with him, passed back into Lancastrian hands.',
        consequence: 'Possession of St Albans stayed with Margaret’s party after the February fighting, and the Yorkist defence of the northern approach had collapsed. Henry VI was no longer a prisoner of the earl who had held him. Warwick’s force was beaten, and the road he had tried to hold was lost.',
    },
    university:     {
        cause: 'By February 1461 the English civil war had a Lancastrian queen moving south and a Yorkist earl trying to keep her out of the capital. Richard Neville had the king in his keeping and posted men on the northern edge of St Albans, in Hertfordshire, where the road from the midlands entered the town. Queen Margaret of Anjou did not offer the head-on meeting that post invited. Her soldiers left the expected line, went west to Dunstable, scattered a small local resistance there, and only afterwards bent back towards St Albans. That sideways move brought the hosts together.',
        what: 'The collision is dated 17 February 1461. Margaret’s men had spent the night on the road from Dunstable and reached the town sooner than the Yorkist dispositions allowed. They came in from the west, along Watling Street, and hit a force still facing north. The earl’s line gave way. Henry VI, carried with that army as a captive, was released to the victors. The day’s action is that outflanking arrival, the broken Yorkist post, and the king’s return to the queen’s party.',
        consequence: 'St Albans remained with the Lancastrian side when the fighting stopped. The earl who had tried to seal the road to London did not keep either the ground or the king. Henry VI left Yorkist custody. Later campaigning, including the much larger fight at Towton, belongs to other weeks. What this February day settled is a queen’s victory in the Hertfordshire town, a beaten Yorkist array, and a king no longer held by the earl.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Battle_of_St_Albans', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/wars-of-the-roses/second-battle-of-st-albans/', publisher: 'British Battles' },
  ],
};

const edgcote1469: EraEvent = {
  id: 'edgcote_1469',
  date: '1469-07-24',
  precision: 'day',
  title: 'Battle of Edgcote',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['william_herbert_pembroke', 'humphrey_stafford_devon', 'edward_iv', 'earl_of_warwick_1460'],
  note: 'The History of War page title prints 26 July 1469. The same page’s opening, and the Wikipedia page, print 24 July 1469. Pembroke’s execution is the day after the battle in one telling and 27 July in the other, so no day is given. Devon’s later execution is placed at Bridgwater on 17 August by Wikipedia and in Somerset a few weeks later by History of War. Strengths differ, so none is stated.',
  mapNote: 'On 24 July 1469 rebels backed by the Earl of Warwick defeated the Earl of Pembroke at Edgcote, near Banbury, and Pembroke was later beheaded at Northampton.',
  levels: {
    primary:     {
        cause: 'Supporters of the Earl of Warwick brought a rebel army against a royal force led by the earls of Pembroke and Devon.',
        what: 'On 24 July 1469 the rebels defeated that royal force at Edgcote, near Banbury. The Earl of Pembroke was captured.',
        consequence: 'Pembroke was afterwards beheaded at Northampton, and the rebel victory gave the Earl of Warwick the advantage.',
    },
    secondary:     {
        cause: 'Richard Neville, Earl of Warwick, had broken with Edward IV, and a rising in his interest took the field under the name of Robin of Redesdale. Edward looked to William Herbert, Earl of Pembroke, and to Humphrey Stafford, Earl of Devon, to form a royal army. Those two earls separated before the fight. Only Herbert’s men stood at Edgcote, a place near Banbury, when the rebels came on.',
        what: 'The battle opened on the morning of 24 July 1469. Herbert’s Welsh soldiers met the rebel host by the river at Edgcote. The royal line was beaten. Herbert and his brother were taken. Devon’s contingent was not in the fight that decided the ground, having already parted from Pembroke after a quarrel over quarters at Banbury.',
        consequence: 'Herbert was beheaded at Northampton after the defeat, and his brother Sir Richard Herbert was beheaded there with him. Devon escaped the field and was put to death later. The July victory belonged to the rebels Warwick had encouraged, and Pembroke did not survive his capture.',
    },
    university:     {
        cause: 'The second phase of the civil war opened when Warwick, no longer content to stand behind Edward IV, gave his backing to a rebel host. That host was led in the field by men using the name Robin of Redesdale. The king’s answer was an army raised by William Herbert, Earl of Pembroke, and Humphrey Stafford, Earl of Devon. Herbert brought his Welsh contingent. Devon was expected to bring the archers. On the eve of the fight the two parts of the royal army split, after a dispute over billets in Banbury, and only Herbert’s detachment was present when contact came at Edgcote.',
        what: 'Contact came on the evening of 23 July, and the battle itself was fought on 24 July 1469 at Edgcote, near Banbury. The morning opened with a struggle for the river crossings. Herbert’s Welshmen held for a time and were then beaten. He was captured, as was his brother Sir Richard Herbert. Devon’s men, already separated, did not restore the royal line. The rebel success on that ground is the action the day contains.',
        consequence: 'The aftermath was severe for the royal captains. Pembroke and Sir Richard Herbert were beheaded at Northampton after the defeat. Devon got away from Edgcote and was put to death in a later week. The rebel victory near Banbury handed the advantage to Warwick. What 24 July settled is that victory, the capture of Pembroke, and the loss of the army he had brought to Edgcote.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Edgcote', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_edgecote.html', publisher: 'History of War' },
  ],
};

const stokeField1487: EraEvent = {
  id: 'stoke_field_1487',
  date: '1487-06-16',
  precision: 'day',
  title: 'Battle of Stoke Field',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['henry_tudor', 'earl_of_lincoln_1487', 'lambert_simnel'],
  note: 'Wikipedia names East Stoke in Nottinghamshire. History of War calls it the village of East Stoke, south-west of Newark, and does not print the county. Lincoln is among the dead in the History of War narrative. Wikipedia marks him killed with the other Yorkist commanders. Troop numbers differ, so none is stated.',
  mapNote: 'On 16 June 1487 Henry VII’s army, moving towards Newark, defeated the Earl of Lincoln and Lambert Simnel at East Stoke, and Lincoln was killed.',
  levels: {
    primary:     {
        cause: 'The Earl of Lincoln and the pretender Lambert Simnel brought a Yorkist army against Henry VII, who had taken the crown at Bosworth.',
        what: 'On 16 June 1487 Henry’s soldiers defeated that army at East Stoke, while he was moving towards Newark.',
        consequence: 'Lincoln was killed. Simnel was captured and pardoned, and the Wars of the Roses had no further great battle.',
    },
    secondary:     {
        cause: 'After Bosworth a Yorkist party still refused Henry VII. John de la Pole, Earl of Lincoln, left the court and backed Lambert Simnel, a youth put forward as a rival king. Irish support and mercenaries came with them. Henry, learning that the invaders were moving, advanced towards Newark to meet them before they could settle.',
        what: 'The armies met on 16 June 1487 at the village of East Stoke, by the Trent. Henry’s soldiers found Lincoln’s men already drawn up. The rebel line was broken, and Lincoln was among the dead. Simnel, the pretender in whose name they had fought, was taken alive.',
        consequence: 'Henry’s victory was crushing, and this engagement is the last great battle of the Wars of the Roses. Lincoln did not survive it. Simnel was pardoned, given kitchen work, and not treated as the author of the plot. The crown Henry had won at Bosworth stayed with him once East Stoke was over.',
    },
    university:     {
        cause: 'Henry VII’s hold on the throne was still contested two years after Bosworth. The male-line Yorkist claim had passed, in the eyes of the rebels, to a pretence built around Lambert Simnel. John de la Pole, Earl of Lincoln, Richard’s nephew and once named as heir, left England in March 1487, gathered help from Margaret of Burgundy, and had Simnel crowned in Dublin before sailing. Henry watched their landing and, once their direction was clear, moved his own army towards Newark rather than wait for them in the midlands.',
        what: 'On 16 June 1487 the king’s vanguard, under the Earl of Oxford, met Lincoln’s army at the village of East Stoke, by the Trent. Henry’s men broke the Yorkist order. Lincoln was killed there with other captains of the rebel side. Simnel was captured on the field he had been brought to decorate. The fighting is that morning’s rout beside the river at East Stoke.',
        consequence: 'The rout ended the last major battle between claimants in the Wars of the Roses. Lincoln’s death removed the noble who had organised the invasion. Simnel, judged a figurehead, was pardoned and set to turn a spit in the royal kitchen, later rising to falconer. Irish lords who had crowned him were also spared. Henry knighted supporters after the day, but those honours are a sequel. The settlement of 16 June 1487 is a Tudor victory at East Stoke, a dead earl, and a pretender kept alive as a servant.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stoke_Field', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_stoke.html', publisher: 'History of War' },
  ],
};

const williamHerbertPembroke: EraFigure = {
  id: 'william_herbert_pembroke',
  name: 'William Herbert, Earl of Pembroke',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Wikipedia calls him William Herbert, 1st Earl of Pembroke. History of War calls him William Herbert, earl of Pembroke. The day of the beheading is 27 July on the Wikipedia page and the day after the battle on the History of War page.',
  bio: {
    primary: 'William Herbert, Earl of Pembroke, led the royal army that the rebels defeated at Edgcote on 24 July 1469. He was captured and later beheaded at Northampton.',
    secondary: 'Herbert was the earl Edward IV trusted to raise royal troops against Warwick’s rebels in July 1469. He brought that force to Edgcote, near Banbury, after parting from the Earl of Devon. On 24 July the rebels beat his men. He and his brother Sir Richard Herbert were taken, and both were afterwards beheaded at Northampton. His life in this fight is that command, that defeat, and that death.',
    university: 'William Herbert is the royal captain at Edgcote. He held the earldom of Pembroke and was sent, with Humphrey Stafford, Earl of Devon, to form the army Edward IV needed against a rebel host backed by Warwick. Devon’s archers never stood with him in the battle: the two earls had split after a quarrel over quarters in Banbury. On 24 July 1469 Herbert’s Welsh soldiers fought at Edgcote and were beaten. He was captured. Northampton saw him beheaded after the field, together with his brother. The life is the earl who brought the Welsh contingent to Edgcote and did not leave it a free man.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Edgcote', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_edgecote.html', publisher: 'History of War' },
  ],
};

const humphreyStaffordDevon: EraFigure = {
  id: 'humphrey_stafford_devon',
  name: 'Humphrey Stafford, Earl of Devon',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Wikipedia says he was beheaded at Bridgwater on 17 August. History of War says he was captured and executed in Somerset a few weeks after the battle.',
  bio: {
    primary: 'Humphrey Stafford, Earl of Devon, was ordered to raise troops with the Earl of Pembroke. He was not in the defeat at Edgcote, and he was put to death afterwards.',
    secondary: 'Devon was the other royal earl named for the summer campaign of 1469. He was to bring the archers, while Pembroke brought the Welsh troops. The two men parted before the battle, after a dispute over billets, and Devon’s soldiers did not fight at Edgcote on 24 July. He escaped the field. He was captured later and executed. The life is that missed battle and the execution which followed the rebel victory.',
    university: 'Humphrey Stafford, Earl of Devon, shares the royal commission of 1469 with William Herbert and does not share the field. His portion of the army included the archers. A quarrel over quarters at Banbury separated him from Pembroke on the eve of Edgcote, and only Herbert’s detachment met the rebels on 24 July. Devon got clear of that defeat. Execution came afterwards, in a later week, away from the field at Edgcote. What remains is the earl who was meant to fight at Edgcote, who was absent when the royal line broke, and who was put to death after the rebels had won.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Edgcote', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_edgecote.html', publisher: 'History of War' },
  ],
};

const earlOfLincoln1487: EraFigure = {
  id: 'earl_of_lincoln_1487',
  name: 'John de la Pole, Earl of Lincoln',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'History of War says Lincoln was amongst the dead. Wikipedia marks the Earl of Lincoln as killed beside the other Yorkist commanders and says the leading Yorkists were killed.',
  bio: {
    primary: 'John de la Pole, Earl of Lincoln, led the Yorkist army of Lambert Simnel against Henry VII at East Stoke on 16 June 1487, and he was killed.',
    secondary: 'Lincoln was the Yorkist noble who left Henry’s court and backed the pretender Simnel. He gathered men in Ireland and mercenaries abroad, then met the king’s army at East Stoke. On 16 June 1487 his line was broken. He died in the rout by the Trent. The life is that invasion and that death at East Stoke.',
    university: 'John de la Pole, Earl of Lincoln, is the organiser of the 1487 invasion. Richard III had named him heir, and after Bosworth he had seemed reconciled to Henry VII before he fled the court. He joined the pretence around Lambert Simnel, took help from Burgundy, and crossed from Ireland with the crowned boy. At East Stoke on 16 June 1487 his army stood against Henry and was destroyed. Lincoln was among the dead. Simnel lived. Lincoln’s life in this battle is the earl who brought the rebel army to the Trent and did not survive the morning.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stoke_Field', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_stoke.html', publisher: 'History of War' },
  ],
};

const lambertSimnel: EraFigure = {
  id: 'lambert_simnel',
  name: 'Lambert Simnel',
  role: 'commander',
  country: 'England',
  allegiance: 'York',
  note: 'Both pages say he was captured and pardoned, and both set him to work in the royal kitchens. Wikipedia also calls the first task a spit-turner.',
  bio: {
    primary: 'Lambert Simnel was the pretender in whose name the Earl of Lincoln fought Henry VII at East Stoke. He was captured and pardoned.',
    secondary: 'Simnel was a youth of humble birth whom a priest put forward as a Yorkist claimant. Lincoln adopted the pretence, and Simnel was crowned in Dublin before the army sailed. At East Stoke on 16 June 1487 the army raised in his name was destroyed. He was taken, pardoned, and set to work in the royal kitchen. The life is the figurehead who survived the battle that killed his noble backer.',
    university: 'Lambert Simnel is the boy used as a rival king in 1487, not the captain of the army. A priest first hoped to pass him off as a prince, then as the Earl of Warwick. Lincoln, who can have had little doubt of the fraud, still had him crowned in Dublin and brought him to England. The battle at East Stoke on 16 June destroyed the force that had sailed with that crown. Simnel was captured. Henry pardoned him as a figurehead, gave him kitchen work as a spit-turner, and later made him a falconer. His life here is the pretender who lived because the king chose not to treat him as the author of the plot.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stoke_Field', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_stoke.html', publisher: 'History of War' },
  ],
};

const dunstableStAlbans1461: EraLine = {
  id: 'dunstable_st_albans_1461',
  name: 'Dunstable to St Albans',
  from: '1461-02-17',
  to: '1461-02-17',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 17 February 1461 Queen Margaret’s army came from Dunstable to St Albans, defeated the Earl of Warwick, and released King Henry VI.',
  waypoints: [
    { name: 'Dunstable', lat: 51.8861316, lng: -0.5209341 },
    { name: 'St Albans', lat: 51.753051, lng: -0.3379675 },
  ],
  sources: secondStAlbans1461.sources,
};

const dunstableStAlbans1461Links: EraLink[] = [
  { lineId: 'dunstable_st_albans_1461', eventId: 'second_st_albans_1461', at: 0 },
  { lineId: 'dunstable_st_albans_1461', eventId: 'second_st_albans_1461', at: 1 },
];

const edgcote1469Place: EraLine = {
  id: 'edgcote_1469_place',
  name: 'Edgcote to Northampton',
  from: '1469-07-24',
  to: '1469-07-24',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 24 July 1469 a rebel army defeated the Earl of Pembroke at Edgcote, and he was taken to Northampton and beheaded.',
  waypoints: [
    { name: 'Edgcote', lat: 52.1268365, lng: -1.2629449 },
    { name: 'Northampton', lat: 52.2378853, lng: -0.8963639 },
  ],
  sources: edgcote1469.sources,
};

const edgcote1469Links: EraLink[] = [
  { lineId: 'edgcote_1469_place', eventId: 'edgcote_1469', at: 0 },
  { lineId: 'edgcote_1469_place', eventId: 'edgcote_1469', at: 1 },
];

const stokeField1487Place: EraLine = {
  id: 'stoke_field_1487_place',
  name: 'Nottingham to East Stoke',
  from: '1487-06-16',
  to: '1487-06-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 16 June 1487 Henry VII’s army left Nottingham and defeated the Earl of Lincoln at East Stoke.',
  waypoints: [
    { name: 'Nottingham', lat: 52.9534193, lng: -1.1496461 },
    { name: 'East Stoke', lat: 53.039252, lng: -0.8759021 },
  ],
  sources: stokeField1487.sources,
};

const stokeField1487Links: EraLink[] = [
  { lineId: 'stoke_field_1487_place', eventId: 'stoke_field_1487', at: 0 },
  { lineId: 'stoke_field_1487_place', eventId: 'stoke_field_1487', at: 1 },
];

export const LATE_MEDIEVAL_ROUND22_EVENTS: EraEvent[] = [
  secondStAlbans1461, edgcote1469, stokeField1487,
];

export const LATE_MEDIEVAL_ROUND22_FIGURES: EraFigure[] = [
  williamHerbertPembroke, humphreyStaffordDevon, earlOfLincoln1487, lambertSimnel,
];

export const LATE_MEDIEVAL_ROUND22_LINES: EraLine[] = [
  dunstableStAlbans1461, edgcote1469Place, stokeField1487Place,
];

export const LATE_MEDIEVAL_ROUND22_LINKS: EraLink[] = [
  ...dunstableStAlbans1461Links, ...edgcote1469Links, ...stokeField1487Links,
];


const grandson1476: EraEvent = {
  id: 'grandson_1476',
  date: '1476-03-02',
  precision: 'day',
  title: 'Battle of Grandson',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Burgundy', 'Switzerland'],
  figures: ['charles_the_bold'],
  note: 'Wikipedia and the Swiss National Museum both give the garrison as 412 men, hanged or drowned after a promise that they would be spared. Casualty totals for the field are not the same, so none is stated. The museum sets the fight at Concise in northwestern Switzerland. Wikipedia sets it near Concise and names Grandson in Vaud.',
  mapNote: 'On 2 March 1476 a Swiss army took Vaumarcus and defeated Charles the Bold outside Concise, after he had seized Grandson Castle.',
  levels: {
    primary: {
      cause: 'Charles the Bold, Duke of Burgundy, seized Grandson Castle, had its surrendered garrison killed, and awaited the Swiss Confederacy.',
      what: 'On 2 March 1476 the Swiss took Vaumarcus and then defeated his army outside Concise. Their main body appeared, his ranks broke, and he fled.',
      consequence: 'The Burgundian army left the field. The Swiss kept that ground and carried off the booty of the camp he had abandoned.',
    },
    secondary: {
      cause: 'In the Burgundian Wars the duke answered pressure along the lake by investing the fortress above Grandson. Defenders inside yielded only once they were promised their lives. He broke the promise and sent all 412 of them to be hanged or drowned. That slaughter, and the host he kept beside the captured fortress, drew the cantonal relief down upon him.',
      what: 'The relief began by capturing Vaumarcus, farther along the same shore. On 2 March 1476 it met the Burgundians posted outside Concise. Contact with the vanguard did not halt the confederates. While the duke tried to shift his men, the larger part of the cantonal mass came into sight. Panic followed. A withdrawal turned into flight, and he went with the runners.',
      consequence: 'Once the flight started, little of the ducal order remained. The confederates did not require a distant pursuit to own the place. They entered the deserted encampment and removed the treasure left there, the booty Charles could not carry off.',
    },
    university: {
      cause: 'Grandson’s citadel was his reply to confederate gains beside the water. Its company capitulated under an assurance that nobody would be harmed. The assurance was false. Hanging or drowning then ended every life in that company, 412 soldiers in all. After the killing he stayed near the prize with his troops, so a meeting with the approaching columns could not be avoided. The relief was already on the road.',
      what: 'Vaumarcus fell before those columns reached the collision. The collision came on 2 March 1476 beside Concise. A first Swiss body held its place. During the Burgundian change of position the remainder of the cantonal army stepped forward. Disorder was immediate. Soldiers who had started to retire began to run, and no command from their duke could restore them. He escaped inside the rout, and the flight carried him clear of Concise.',
      consequence: 'Possession of the field passed to the confederates when the ducal host collapsed. The camp, no longer defended, was theirs to strip. What they took away was the rich spoil left in that encampment, the booty of Grandson. Charles did not rally the men who had run. The day closed on a Swiss victory and an empty Burgundian camp, with the spoil in confederate hands.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Grandson',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://blog.nationalmuseum.ch/en/2020/06/the-battle-of-grandson/',
      publisher: 'Swiss National Museum',
    },
  ],
};

const morat1476: EraEvent = {
  id: 'morat_1476',
  date: '1476-06-22',
  precision: 'day',
  title: 'Battle of Morat',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Burgundy', 'Switzerland'],
  figures: ['charles_the_bold'],
  note: 'The French article in the Historical Dictionary of Switzerland calls the place Morat and records a siege as well as the battle. The English Wikipedia article equates Morat with Murten and does not describe a siege, so the siege is not stated here. The German life of Charles uses Murten for the same day. Wikipedia also places the town about 30 kilometres from Bern, a distance the dictionary article does not give.',
  mapNote: 'On 22 June 1476 a Swiss army defeated Charles the Bold, Duke of Burgundy, at Morat, also called Murten.',
  levels: {
    primary: {
      cause: 'Charles the Bold, Duke of Burgundy, met an army of the Swiss Confederacy at Morat in the Burgundian Wars.',
      what: 'On 22 June 1476 the Swiss defeated him at Morat, which is also called Murten.',
      consequence: 'The defeat was severe, and the army he had brought to Morat was badly damaged.',
    },
    secondary: {
      cause: 'The Burgundian Wars were still being fought when the duke and the Swiss Confederacy met at Morat. The German name of that town is Murten. Charles the Bold commanded the Burgundian side. The confederates were the army opposite him. They fought at that town in the summer of 1476.',
      what: 'The date is 22 June 1476. On that day the Swiss army defeated the Burgundian force Charles had at Morat. The town is the place the French name and the German name both identify. The struggle ended with the confederates victorious and the duke’s soldiers beaten where they had stood.',
      consequence: 'The defeat was a crippling one. Losses left the Burgundian army badly damaged, and the military effort Charles was carrying did not come through the day intact. Morat, or Murten, is the place of that damage. The Swiss kept the victory.',
    },
    university: {
      cause: 'Charles the Bold remained Duke of Burgundy and remained at war with the Swiss Confederacy. The ground of this meeting was Morat, the town whose German name is Murten. He and the confederate army were the two sides. The war was the Burgundian Wars. The day belongs to that conflict in June 1476, at that town, and to those two parties rather than to some other realm.',
      what: 'Fighting took place on 22 June 1476. Confederate troops met the Burgundian array Charles commanded and overthrew it at Morat. The German spelling Murten names the same town. No later hour of that date reversed the result. When the fighting stopped, the Swiss were the victors and the men he had brought were the defeated party. The action of the day is that overthrow at the town.',
      consequence: 'What followed from the overthrow was a Burgundian army no longer equal to the work still in front of it. The losses were severe. A victory Charles needed did not occur. Murten, under the French name Morat, is the place where the Swiss inflicted that damage and kept the field. The duke did not repair the harm on the day itself, and he left the town beaten.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Morat',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/fr/articles/008881/2011-03-17/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};

const nancy1477: EraEvent = {
  id: 'nancy_1477',
  date: '1477-01-05',
  precision: 'day',
  title: 'Battle of Nancy',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Burgundy', 'Lorraine', 'Switzerland'],
  figures: ['charles_the_bold', 'rene_ii'],
  note: 'Wikipedia says Charles’s body was found two days after the battle. The Historical Dictionary of Switzerland counts him among the dead of 5 January and does not give that delay, so the delay is not stated. Strengths differ, so none is given. Wikipedia styles the duke of Lorraine René II. The dictionary styles him Duke René of Lorraine.',
  mapNote: 'On 5 January 1477 René, Duke of Lorraine, and a Swiss force defeated Charles the Bold outside Nancy, and Charles was killed.',
  levels: {
    primary: {
      cause: 'Charles the Bold had been besieging Nancy since 22 October 1476, and René, Duke of Lorraine, brought a Swiss relief to raise that siege.',
      what: 'On 5 January 1477 René’s army defeated Charles south of Nancy. The Burgundian line broke, and Charles was killed.',
      consequence: 'René held the field outside Nancy. The siege ended with the duke of Burgundy dead and his army beaten.',
    },
    secondary: {
      cause: 'From 22 October 1476 the Burgundian duke sat before Nancy, the capital of Lorraine, which René had taken back earlier that year. René gathered a relieving host, Swiss soldiers among it, and marched to drive the besiegers off. Charles knew the relief was coming and drew his men into a defensive post on the southern side of the city.',
      what: 'The collision is dated 5 January 1477. Lorraine’s soldiers, with the Swiss, struck the right of the Burgundian post and its centre. The guns Charles had placed there achieved little. His array gave way and ran. He died in that defeat, outside the walls.',
      consequence: 'The relief succeeded. Nancy was no longer under Burgundian siege, and the army that had invested it was a fugitive host. René’s victory that January day is also the death of Charles the Bold, which closed his siege of the city.',
    },
    university: {
      cause: 'Nancy, capital of Lorraine, was again in René’s hands when the Burgundian duke returned and shut it in, beginning on 22 October 1476. Through the last weeks of the year René assembled help, including men of the Swiss Confederacy, and set that column on the road to the city. Charles, expecting the relief, posted the bulk of his remaining strength in a defensive position on the southern side of Nancy.',
      what: 'Contact came on 5 January 1477, beyond the walls of Nancy. René’s soldiers and the Swiss with them struck the right of the Burgundian array and its centre. The guns posted there did little harm. Charles’s formation loosened and then fled. He was killed in that rout, outside the city he had been besieging since October. The defensive post south of the city failed to hold.',
      consequence: 'With the duke dead and his soldiers gone, the siege of Nancy could not continue. René’s party remained in possession outside the city. The army that had invested the capital of Lorraine was beaten and in flight. Later questions about who would inherit Burgundy belong to other months. What 5 January 1477 settled is a victory for Lorraine and the Swiss, a broken besieging force, and the death of Charles the Bold.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Nancy',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008885/2010-04-20/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};

const charlesTheBold: EraFigure = {
  id: 'charles_the_bold',
  name: 'Charles the Bold',
  role: 'ruler',
  country: 'Burgundy',
  allegiance: 'Burgundy',
  note: 'Wikipedia names the battles Grandson and Morat. The Historical Dictionary of Switzerland names Grandson and Murten, and gives the days 2 March 1476, 22 June 1476, and 5 January 1477. The English numeral for René is on the Wikipedia page.',
  bio: {
    primary: 'Charles the Bold, Duke of Burgundy, was beaten by the Swiss at Grandson and at Morat, and on 5 January 1477 he was killed at Nancy while fighting René of Lorraine.',
    secondary: 'He held the duchy of Burgundy and spent his last campaigns against the Swiss Confederacy and the allies who stood with it. At Grandson the confederates routed the army he had brought. At Morat they beat him a second time. He was killed at Nancy on 5 January 1477, fighting René of Lorraine and the Swiss who had come with that duke. Those three fields are the close of his life as a commander.',
    university: 'Charles the Bold is the Burgundian duke whose last campaigns are three lost battles against the Swiss and their partners. Grandson was the first: the confederates broke the host he commanded there and he left the field. Murten, the German name of Morat, followed, and again the Swiss were the victors. Nancy, on 5 January 1477, was the last. He fought René of Lorraine and a Swiss contingent, and he did not survive the day. The life is that run of defeats and the death at Nancy which ended it.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Charles_the_Bold',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/029226/2008-08-26/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};

const reneIi: EraFigure = {
  id: 'rene_ii',
  name: 'René, Duke of Lorraine',
  role: 'ruler',
  country: 'Lorraine',
  allegiance: 'Lorraine',
  note: 'Wikipedia styles him René II. The Historical Dictionary of Switzerland styles him Duke René of Lorraine and does not print the numeral. Wikipedia says Charles’s body was found two days later. The dictionary counts Charles among the fallen of the day, so the delay is not part of this life.',
  bio: {
    primary: 'René, Duke of Lorraine, led the relief that on 5 January 1477 defeated Charles the Bold outside Nancy, and Charles was killed.',
    secondary: 'René was the duke of Lorraine whose city Charles the Bold had been besieging since 22 October 1476. He brought a relieving army, with Swiss soldiers in it, against that siege. On 5 January 1477 his men struck the Burgundian post south of Nancy, the guns did little, and the besieging army fled. Charles died in the defeat. René’s part is the relief, the victory, and the death of the duke who had shut Nancy in.',
    university: 'The duke of Lorraine is the captain of the January relief, not a spectator of a Swiss war. After he had recovered Nancy, Charles closed on the city from 22 October 1476. René answered with a column that included confederate troops and brought it up to the southern side, where the Burgundians were posted. On 5 January 1477 that column broke the post. Artillery failed to stop the attack. The besiegers ran, and Charles was among those who did not leave the field alive. René’s life in this battle is the duke who raised the siege of his capital and survived the man who had laid it.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Nancy',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008885/2010-04-20/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};

const vaumarcusConcise1476: EraLine = {
  id: 'vaumarcus_concise_1476',
  name: 'Vaumarcus to Concise',
  from: '1476-03-02',
  to: '1476-03-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Switzerland',
  summary: 'On 2 March 1476 a Swiss army took Vaumarcus and defeated Charles the Bold outside Concise.',
  waypoints: [
    { name: 'Vaumarcus', lat: 46.8772258, lng: 6.7525002 },
    { name: 'Concise', lat: 46.8511242, lng: 6.7205199 },
  ],
  sources: grandson1476.sources,
};

const vaumarcusConcise1476Links: EraLink[] = [
  { lineId: 'vaumarcus_concise_1476', eventId: 'grandson_1476', at: 0 },
  { lineId: 'vaumarcus_concise_1476', eventId: 'grandson_1476', at: 1 },
];

const grandsonConcise1476: EraLine = {
  id: 'grandson_concise_1476',
  name: 'Grandson to Concise',
  from: '1476-03-02',
  to: '1476-03-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Burgundy',
  summary: 'After taking Grandson Castle on 28 February 1476, Charles the Bold moved from Grandson towards Concise, where the Swiss routed him on 2 March.',
  waypoints: [
    { name: 'Grandson', lat: 46.8086306, lng: 6.6417532 },
    { name: 'Concise', lat: 46.8511242, lng: 6.7205199 },
  ],
  sources: grandson1476.sources,
};

const grandsonConcise1476Links: EraLink[] = [
  { lineId: 'grandson_concise_1476', eventId: 'grandson_1476', at: 0 },
  { lineId: 'grandson_concise_1476', eventId: 'grandson_1476', at: 1 },
];

const morat1476Place: EraLine = {
  id: 'morat_1476_place',
  name: 'Lausanne to Morat',
  from: '1476-06-22',
  to: '1476-06-22',
  domain: 'land',
  routeKind: 'march',
  mover: 'Burgundy',
  summary: 'Charles the Bold rebuilt his army at Lausanne and marched to besiege Morat from 9 June 1476, where the Swiss defeated him on 22 June.',
  waypoints: [
    { name: 'Lausanne', lat: 46.5218269, lng: 6.6327025 },
    { name: 'Murten', lat: 46.9288643, lng: 7.1163909 },
  ],
  sources: [
    { url: 'https://hls-dhs-dss.ch/de/articles/008884/', publisher: 'Historical Dictionary of Switzerland' },
    { url: 'https://blog.nationalmuseum.ch/en/2024/06/the-battle-of-murten/', publisher: 'Swiss National Museum' },
    { url: 'https://de.wikipedia.org/wiki/Schlacht_bei_Murten', publisher: 'Wikipedia' },
  ],
};

const morat1476Links: EraLink[] = [
  { lineId: 'morat_1476_place', eventId: 'morat_1476', at: 0 },
  { lineId: 'morat_1476_place', eventId: 'morat_1476', at: 1 },
];

const nancy1477Place: EraLine = {
  id: 'nancy_1477_place',
  name: 'Saint-Nicolas-de-Port to Nancy',
  from: '1477-01-05',
  to: '1477-01-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'Lorraine',
  summary: 'On 5 January 1477 René, Duke of Lorraine, led his relief force from Saint-Nicolas-de-Port to Nancy and defeated Charles the Bold.',
  waypoints: [
    { name: 'Saint-Nicolas-de-Port', lat: 48.6310196, lng: 6.3022451 },
    { name: 'Nancy', lat: 48.6937223, lng: 6.1834097 },
  ],
  sources: [
    { url: 'https://fr.wikipedia.org/wiki/Bataille_de_Nancy', publisher: 'Wikipedia' },
    { url: 'https://saintnicolasdeport.com/fr/nw/1263056/2718796/549eme-anniversaire-de-la-bataille-de-nancy', publisher: 'Ville de Saint-Nicolas-de-Port' },
    { url: 'https://warfarehistorynetwork.com/article/charles-the-bold/', publisher: 'Warfare History Network' },
  ],
};

const nancy1477Links: EraLink[] = [
  { lineId: 'nancy_1477_place', eventId: 'nancy_1477', at: 0 },
  { lineId: 'nancy_1477_place', eventId: 'nancy_1477', at: 1 },
];

export const LATE_MEDIEVAL_ROUND23_EVENTS: EraEvent[] = [
  grandson1476, morat1476, nancy1477,
];

export const LATE_MEDIEVAL_ROUND23_FIGURES: EraFigure[] = [
  charlesTheBold, reneIi,
];

export const LATE_MEDIEVAL_ROUND23_LINES: EraLine[] = [
  vaumarcusConcise1476, grandsonConcise1476, morat1476Place, nancy1477Place,
];

export const LATE_MEDIEVAL_ROUND23_LINKS: EraLink[] = [
  ...vaumarcusConcise1476Links, ...grandsonConcise1476Links, ...morat1476Links, ...nancy1477Links,
];


const myton1319: EraEvent = {
  id: 'myton_1319',
  date: '1319-09-20',
  precision: 'day',
  title: 'Battle of Myton',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['james_douglas_1319', 'william_melton'],
  note: 'Wikipedia’s lead and History of War both date the battle 20 September 1319. A chronicle quoted on the Wikipedia page says 12 October, so that day is not used. Wikipedia also names Thomas Randolph, Earl of Moray, beside Douglas, and calls the fight the White Battle. History of War names Douglas alone and does not use that nickname. Wikipedia places the ground at Myton-on-Swale. History of War names Myton in Yorkshire and does not add the longer form.',
  mapNote: 'On 20 September 1319 Scots under Sir James Douglas defeated Archbishop William Melton at Myton in Yorkshire, and Edward II abandoned the siege of Berwick.',
  story: {
    cause: 'Edward II was besieging Berwick when Scots came into Yorkshire.',
    what: 'On 20 September 1319 they crushed Archbishop Melton at Myton.',
    consequence: 'After that defeat Edward II dropped the siege of Berwick.',
  },
  levels: {
    primary: {
      cause: 'Sir James Douglas brought Scottish raiders into Yorkshire while Edward II was still trying to recover Berwick.',
      what: 'On 20 September 1319 those Scots defeated the raw force William Melton, archbishop of York, had led to Myton.',
      consequence: 'Melton’s men were broken. Edward II then gave up the siege he had opened at Berwick.',
    },
    secondary: {
      cause: 'Berwick was under English attack in 1319, and the king was with that operation. While the siege went on, a Scottish raid crossed into Yorkshire. Sir James Douglas was the captain named at its head. The north of England had few trained soldiers left to bar a raid of that kind.',
      what: 'William Melton, archbishop of York, gathered what men he could, many of them unused to war, and met the raiders at Myton on 20 September 1319. The Scottish onset scattered his array. Men who were not soldiers could not stand against the raid, and the archbishop’s host ceased to be a formed body.',
      consequence: 'Edward II abandoned the siege of Berwick after the defeat at Myton. A king who had come north to recover that port left the operation unfinished because of a fight in Yorkshire. Douglas’s success against Melton is why the siege ended.',
    },
    university: {
      cause: 'Recovery of Berwick occupied Edward II in September 1319, with his host committed to that port. While the siege continued, a Scottish raid went into Yorkshire. Sir James Douglas is the leader that raid is credited to. Little professional strength remained in the county to receive it, so the men who met the raiders at Myton were not a trained field army. William Melton, archbishop of York, was the man who brought them there.',
      what: 'The archbishop of York, William Melton, put himself at the head of that improvised muster and brought it to Myton. The date of the collision is 20 September 1319. His followers were not a field army in the ordinary sense. When the Scots struck, the improvised ranks came apart. The archbishop could not hold them, and the encounter ended as a rout of the side he had raised.',
      consequence: 'The result at Myton is why the siege of Berwick ended. Edward II had been engaged against that port. After William Melton’s followers were scattered by the Scots under Sir James Douglas, the king abandoned the siege. The Yorkshire defeat was enough to make him give the operation up. What 20 September 1319 decided, beyond the rout of the archbishop’s muster, was that Berwick was not taken by the army he had brought against it.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Myton',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_myton.html',
      publisher: 'History of War',
    },
  ],
};

const laupen1339: EraEvent = {
  id: 'laupen_1339',
  date: '1339-06-21',
  precision: 'day',
  title: 'Battle of Laupen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Bern', 'Freiburg'],
  figures: [],
  note: 'Wikipedia names Rudolf von Erlach as the Bernese commander, calls the hill the Bramberg, and dates Bern’s later entry into the confederacy to 1353. History of War does not name Erlach, does not name the Bramberg, and does not give 1353. History of War says many horsemen drowned in the Sense after the fight. Wikipedia does not, so the river is not stated. Both give 21 June 1339, Laupen, Bern, Freiburg, and a victory of Bern with the cantons.',
  mapNote: 'On 21 June 1339 Bern and the Forest Cantons defeated a league that was besieging Laupen, and Freiburg’s infantry was broken.',
  story: {
    cause: 'Local lords and Freiburg shut Laupen in during 1339.',
    what: 'On 21 June Bern and the cantons overthrew that host.',
    consequence: 'The attackers scattered, and Bern’s men kept Laupen.',
  },
  levels: {
    primary: {
      cause: 'A league of district nobles, Freiburg’s infantry among them, was pressing the Bernese garrison inside Laupen. The city called out its levy and the Forest Cantons came with that levy.',
      what: 'Those allies stood on high ground on 21 June 1339 and broke the enemy. Freiburg’s foot was shattered, and the remaining infantry of the league ran.',
      consequence: 'Possession stayed with Bern and the cantons. A feudal muster that had tried to take Laupen left the ground beaten.',
    },
    secondary: {
      cause: 'Bern’s growth had stirred the feudal nobility round the city, and those nobles answered by assembling a combined host. Freiburg contributed the steady contingent of infantry inside it. Their effort settled on Laupen, still occupied by soldiers of the city. The urban levy did not march alone: the rural cantons sent men to act with it against the force outside the walls.',
      what: 'Contact came on 21 June 1339. Bernese and cantonal soldiers took a hilltop, and the league formed below them, Freiburg’s infantry the firmest part of its foot. That Freiburg body was smashed in the fight. The rest of the league’s infantry left the slope, and the investing host did not recover the ground.',
      consequence: 'With the investing infantry gone, the blockade of Laupen failed. Bern and the cantons remained the side in possession. Freiburg’s soldiers, who had been the reliable portion of the enemy foot, shared the rout. The June day is a relief of a besieged town and a beaten feudal array.',
    },
    university: {
      cause: 'Laupen lay inside the reach of Bern when neighbouring lords judged that the city’s expansion had to be answered in arms. They gathered a coalition. The city of Freiburg placed a dependable body of infantry in that coalition, beside a wider feudal muster of uneven quality. The coalition then invested Laupen, where troops of Bern were still the occupants. Bern answered by calling its own manpower and by bringing the Forest Cantons into the same movement, so two allied bodies advanced on the investment together.',
      what: 'The collision is dated 21 June 1339. Allied soldiers established themselves on rising ground before the investing host closed. Freiburg’s infantry, the solid element opposite them, was broken when the fight was joined. Other foot on the coalition side gave way after that break. Nothing in the rest of the coalition’s order restored the line once that infantry had gone. The action of the day is an allied success on that slope and the collapse of the foot that had come to keep Laupen shut.',
      consequence: 'An investment cannot continue once the infantry that maintained it has fled. Laupen stayed with the garrison’s party, and the coalition that had sat before it was no longer an army on that ground. Freiburg’s contingent, meant to stiffen the attack, had failed with the rest. What remains of 21 June 1339 is a defended town still held and a feudal offensive dispersed under the hill where it had been met.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Laupen',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_laupen.html',
      publisher: 'History of War',
    },
  ],
};

const mauron1352: EraEvent = {
  id: 'mauron_1352',
  date: '1352-08-14',
  precision: 'day',
  title: 'Battle of Mauron',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France', 'Brittany'],
  figures: ['walter_bentley', 'guy_de_nesle'],
  note: 'Wikipedia places the meeting at Brambily, which it identifies with the modern town of Saint-Léry, near Mauron castle, and styles the French commander Guy II de Nesle. History of War names the battle Mauron in Brittany and styles him Guy de Nesle, and does not name Saint-Léry. Troop numbers differ, so none is stated. Wikipedia names Tanguy du Chastel beside Bentley. History of War does not.',
  mapNote: 'On 14 August 1352 Sir Walter Bentley’s English army defeated and killed Guy de Nesle at Mauron in Brittany.',
  story: {
    cause: 'Guy de Nesle led a French army into Brittany in 1352.',
    what: 'On 14 August Walter Bentley’s men beat that army at Mauron.',
    consequence: 'De Nesle was killed, and Bentley’s side held the field.',
  },
  levels: {
    primary: {
      cause: 'In the Breton succession struggle a French host under Guy de Nesle entered Brittany, and Sir Walter Bentley brought English soldiers to meet it near Mauron.',
      what: 'On 14 August 1352 Bentley’s men fought from a hill and defeated the French. Guy de Nesle was killed in that defeat.',
      consequence: 'The English and their Breton partners kept the ground at Mauron. The French commander was dead, and the party of Charles of Blois had lost the day.',
    },
    secondary: {
      cause: 'The Hundred Years War had a Breton face in 1352, with Charles of Blois’s claim still drawing French help. Marshal Guy de Nesle brought that help into the duchy and moved against the places the other claim still held. Sir Walter Bentley, the English captain on the spot, chose to stand rather than let the column pass, and he posted his men where the ground rose.',
      what: 'The armies met at Mauron on 14 August 1352. Bentley’s dismounted men-at-arms held the centre of a hilltop line, with archers on the flanks. De Nesle’s attack, made with horse and with men on foot, did not break that line. The French effort failed, and de Nesle himself was killed as his men gave way.',
      consequence: 'Mauron left Bentley’s side in possession and the French command without its marshal. The Blois party, which the invading host had come to serve, was badly hurt by the loss of that leader and of the knights who fell with him. Brittany was not settled for good, but this August day belonged to the English captain.',
    },
    university: {
      cause: 'Rival claims to Brittany were being fought with English and French soldiers in the middle of the wider Anglo-French war. In 1352 the French contribution was a column under Guy de Nesle, sent into the peninsula against strongpoints still held for the opposing claim. Sir Walter Bentley was the English officer who gathered a force to intercept that column. He did not offer an open meeting on flat country. He chose rising ground near Mauron and waited there.',
      what: '14 August 1352 is the day the intercept happened. Bentley’s arrangement put dismounted armoured men in the middle and bowmen out on either wing, the hill itself part of the defence. De Nesle sent horse and foot against that crest. The push did not unseat the men who held it. The attack collapsed, the French retired in disorder, and their commander was among the dead.',
      consequence: 'A dead marshal and a broken column were the price of the attack on Mauron. Bentley remained the captain on the field. The cause associated with Charles of Blois lost the soldiers who had marched in to support it, and the English hold on that part of Brittany was firmer after the fight than before it. Later campaigns would reopen the duchy. What this date settled is an English success, a slain French leader, and Mauron as the place of both.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mauron',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_mauron.html',
      publisher: 'History of War',
    },
  ],
};

const williamMelton: EraFigure = {
  id: 'william_melton',
  name: 'William Melton',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'History of War calls his men untrained levies. Wikipedia says the muster included many clergy and very few men-at-arms. The nickname White Battle is on the Wikipedia page only.',
  bio: {
    primary: 'William Melton, archbishop of York, led an untrained English force that the Scots defeated at Myton on 20 September 1319.',
    secondary: 'Melton was archbishop of York when a Scottish raid entered Yorkshire in 1319, while Edward II was occupied at Berwick. He mustered men who were not trained soldiers and took them to Myton. On 20 September Sir James Douglas’s Scots broke that muster. The archbishop’s part in the war is the leader of a raw host that failed to stop the raid.',
    university: 'The see of York supplied the man who tried to bar a Scottish raid in Yorkshire. William Melton raised a following short of professional men-at-arms and brought it to the meeting at Myton. The date is 20 September 1319. Sir James Douglas’s Scots shattered the following he had raised. His life in this campaign is not a commander’s victory. It is the prelate whose improvised array was dispersed, and whose defeat was followed by Edward II abandoning the siege of Berwick.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Myton',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_myton.html',
      publisher: 'History of War',
    },
  ],
};

const jamesDouglas1319: EraFigure = {
  id: 'james_douglas_1319',
  name: 'Sir James Douglas',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'Wikipedia also names Thomas Randolph, Earl of Moray, as Douglas’s partner on the raid. History of War names Douglas alone. A chronicle quoted on the Wikipedia page dates the fight 12 October. The article lead and History of War both give 20 September 1319.',
  bio: {
    primary: 'Sir James Douglas led the Scots who on 20 September 1319 defeated Archbishop Melton at Myton and forced Edward II to abandon Berwick.',
    secondary: 'Douglas commanded the Scottish raid into Yorkshire while an English army was committed to Berwick. At Myton on 20 September 1319 his men crushed the raw host William Melton had gathered. That defeat forced Edward II to give up the siege. Douglas’s life in this year is the captain whose Yorkshire blow lifted an English king off that port.',
    university: 'Scotland’s effort against the English siege of Berwick in 1319 included a raid into Yorkshire, and Sir James Douglas is the leader named for it. He carried that raid to Myton, where on 20 September the archbishop of York’s improvised followers were scattered. Edward II then abandoned the siege. The life is the Scottish captain who won at Myton and, by that win, prised a king away from a port he had hoped to recover.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Myton',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_myton.html',
      publisher: 'History of War',
    },
  ],
};

const walterBentley: EraFigure = {
  id: 'walter_bentley',
  name: 'Sir Walter Bentley',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia also names Tanguy du Chastel as Bentley’s Breton colleague and places the field at Saint-Léry near Mauron. History of War names Bentley and Mauron and does not name Tanguy or Saint-Léry.',
  bio: {
    primary: 'Sir Walter Bentley commanded the English at Mauron on 14 August 1352 and defeated the French army of Guy de Nesle, who was killed.',
    secondary: 'Bentley was the English captain in Brittany when Guy de Nesle brought a French column into the duchy in 1352. He posted dismounted men-at-arms and archers on a hill at Mauron. On 14 August that post held, the French attack failed, and de Nesle was killed. Bentley’s life in this battle is the officer whose hilltop line won the day and left the French marshal dead.',
    university: 'In the Breton fighting of the Hundred Years War, Sir Walter Bentley was the English officer who chose to intercept Guy de Nesle rather than yield the ground near Mauron. He arranged armoured men on foot in the centre and bowmen on the wings, using the slope as part of the defence. The French push on 14 August 1352 did not shift them. De Nesle died in the repulse. Bentley remained the captain in possession. His life here is that intercept, that crest, and a slain opposing commander.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mauron',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_mauron.html',
      publisher: 'History of War',
    },
  ],
};

const guyDeNesle: EraFigure = {
  id: 'guy_de_nesle',
  name: 'Guy de Nesle',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Guy II de Nesle and marshal. History of War styles him Guy de Nesle and records that he was killed. Wikipedia names the field Saint-Léry near Mauron. History of War names Mauron.',
  bio: {
    primary: 'Guy de Nesle commanded the French at Mauron on 14 August 1352, and he was killed when Sir Walter Bentley’s men defeated him.',
    secondary: 'De Nesle was the French marshal sent into Brittany in 1352 in support of Charles of Blois. He found Sir Walter Bentley posted on a hill at Mauron and attacked that post on 14 August. The attack failed. De Nesle was killed as his men fell back, and the host he had brought did not survive him as a formed army.',
    university: 'French help for the Blois claim in Brittany arrived in 1352 under Guy de Nesle. He tried to deal with an English position near Mauron by a flank of horse and a push of dismounted men, the hilltop having been occupied by Sir Walter Bentley. On 14 August the position held. Nesle died in the failure, and the column that had marched to restore Blois’s party in that quarter was ruined with its commander. His life in the battle is the marshal who attacked the crest and did not leave it alive.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mauron',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_mauron.html',
      publisher: 'History of War',
    },
  ],
};

const myton1319Place: EraLine = {
  id: 'myton_1319_place',
  name: 'York to Myton',
  from: '1319-09-20',
  to: '1319-09-20',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 20 September 1319 Archbishop William Melton’s force marched north from York and was routed at Myton.',
  waypoints: [
    { name: 'York', lat: 53.9590555, lng: -1.0815361 },
    { name: 'Myton', lat: 54.0928225, lng: -1.3306632 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Myton',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.york.ac.uk/news-and-events/events/public-lectures/autumn-2019/battle-myton/',
      publisher: 'University of York',
    },
  ],
};

const laupen1339Place: EraLine = {
  id: 'laupen_1339_place',
  name: 'Bern to Laupen',
  from: '1339-06-21',
  to: '1339-06-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Bern',
  summary: 'On 21 June 1339 the Bernese army marched from Bern to Laupen and defeated the force that was besieging the town.',
  waypoints: [
    { name: 'Bern', lat: 46.9484742, lng: 7.4521749 },
    { name: 'Laupen', lat: 46.9033021, lng: 7.2396420 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Laupen',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008728/2007-12-04/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};

const mauron1352Place: EraLine = {
  id: 'mauron_1352_place',
  name: 'Rennes to Mauron',
  from: '1352-08-14',
  to: '1352-08-14',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 14 August 1352 Guy de Nesle’s army left Rennes and was defeated at Mauron, where he was killed.',
  waypoints: [
    { name: 'Rennes', lat: 48.1113387, lng: -1.6800198 },
    { name: 'Mauron', lat: 48.0834653, lng: -2.2839530 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Mauron',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-mauron/',
      publisher: 'British Battles',
    },
  ],
};

const myton1319Links: EraLink[] = [
  { lineId: 'myton_1319_place', eventId: 'myton_1319', at: 0 },
  { lineId: 'myton_1319_place', eventId: 'myton_1319', at: 1 },
];

const laupen1339Links: EraLink[] = [
  { lineId: 'laupen_1339_place', eventId: 'laupen_1339', at: 0 },
  { lineId: 'laupen_1339_place', eventId: 'laupen_1339', at: 1 },
];

const mauron1352Links: EraLink[] = [
  { lineId: 'mauron_1352_place', eventId: 'mauron_1352', at: 0 },
  { lineId: 'mauron_1352_place', eventId: 'mauron_1352', at: 1 },
];

export const LATE_MEDIEVAL_ROUND24_EVENTS: EraEvent[] = [
  myton1319, laupen1339, mauron1352,
];

export const LATE_MEDIEVAL_ROUND24_FIGURES: EraFigure[] = [
  williamMelton, jamesDouglas1319, walterBentley, guyDeNesle,
];

export const LATE_MEDIEVAL_ROUND24_LINES: EraLine[] = [
  myton1319Place, laupen1339Place, mauron1352Place,
];

export const LATE_MEDIEVAL_ROUND24_LINKS: EraLink[] = [
  ...myton1319Links, ...laupen1339Links, ...mauron1352Links,
];


const morgarten1315: EraEvent = {
  id: 'morgarten_1315',
  date: '1315-11-15',
  precision: 'day',
  title: 'Battle of Morgarten',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Swiss Confederacy', 'Austria'],
  figures: ['werner_stauffacher', 'leopold_i_of_austria'],
  note: 'Wikipedia, Medievalists.net, and Warfare History Network all date the battle to 15 November 1315 and name Werner Stauffacher and Leopold I, Duke of Austria. Troop and casualty figures differ sharply — Wikipedia cites modern estimates of roughly 1,000 Swiss against 2,000 to 3,000 Austrians, Warfare History Network prints 2,000 cavalry and 6,000 foot, and Medievalists.net cites chronicler John of Winterthur’s estimate of up to 1,500 dead — so counts are omitted from reader prose. Wikipedia sets the field near Sattel and notes that the monument village on Lake Ägeri was renamed Morgarten in 1908.',
  mapNote: 'On 15 November 1315 Duke Leopold I of Austria marched from Zug along Lake Ägeri and was ambushed by Swiss infantry at Morgarten.',
  story: {
    cause: 'Schwyz raided Einsiedeln Abbey in 1314. Duke Leopold marched against the cantons.',
    what: 'On 15 November 1315 Swiss mountaineers ambushed Leopold’s column beside Lake Ägeri.',
    consequence: 'Austrian knights panicked and fled. The Forest Cantons strengthened their alliance.',
  },
  levels: {
    primary: {
      cause: 'A quarrel over Einsiedeln Abbey brought Habsburg Austria into war with Schwyz, Uri, and Unterwalden, and Duke Leopold I raised an army to subdue them.',
      what: 'At Morgarten on 15 November 1315, hidden highlanders led by Werner Stauffacher struck Leopold’s stretched column with rocks and halberds beside Lake Ägeri.',
      consequence: 'The trapped Habsburg horsemen suffered a shattering rout, many drowned in the lake, and the victorious Swiss cantons cemented their confederacy.',
    },
    secondary: {
      cause: 'Longstanding friction between the Alpine valley of Schwyz and Habsburg-protected Einsiedeln Abbey erupted into open conflict after Schwyz men raided the monastery in 1314. Rivalries over the imperial crown further sharpened hostility between the House of Habsburg and the Three Forest Cantons of Schwyz, Uri, and Unterwalden. In autumn 1315 Duke Leopold I of Austria assembled a feudal host of mounted knights and foot soldiers to crush the defiant communities and enforce dynastic authority.',
      what: 'Leaving the town of Zug on 15 November 1315, Leopold’s column threaded the tight corridor hemmed between steep wooded heights and Lake Ägeri near Morgarten. Expecting little resistance, the strung-out vanguard ran into a roadblock prepared under Werner Stauffacher. Confederates concealed along the ridge loosed boulders and logs into the packed ranks, then charged downhill wielding halberds. Unable to wheel or deploy their warhorses in the bottleneck, the armoured riders broke apart in terror.',
      consequence: 'What followed was a devastating defeat for Habsburg chivalry. Hundreds of knights and foot soldiers perished under Swiss polearms or drowned after plunging into Lake Ägeri, while Duke Leopold barely escaped the carnage. The triumph preserved the autonomy of Schwyz, Uri, and Unterwalden, led the Forest Cantons to renew their league, and announced across Europe that determined peasant footmen exploiting rugged ground could destroy noble heavy cavalry.',
    },
    university: {
      cause: 'Imperial politics and local agrarian friction converged in central Switzerland during the early fourteenth century. Settlers from Schwyz disputed pasture and woodland rights with the wealthy Benedictine abbey of Einsiedeln, whose political protector was the House of Habsburg. Following a nocturnal Schwyz raid on the monastery in January 1314, tensions intersected with a contested imperial election pitting Frederick of Habsburg against Louis IV of Bavaria, whom the Forest Cantons favoured to safeguard their local autonomy. Determined to punish the defiant valleys of Schwyz, Uri, and Unterwalden, Frederick’s brother Duke Leopold I of Austria mobilised a knightly expeditionary force in November 1315.',
      what: 'On the morning of 15 November 1315 Leopold’s army marched south from Zug along the narrow lakeside track skirting Lake Ägeri towards Morgarten. Forewarned of the approach, Confederates directed by Werner Stauffacher fortified secondary entries and barred the constricted defile between the mountainside and the water. Once the Austrian vanguard halted before the barricade, trailing horsemen and infantry compressed tightly behind them. Swiss fighters hidden upon the upper slope hurled rocks and felled timber into the stalled column, terrifying mounts and shattering cohesion. Dense bands of halberdiers then plunged downhill into the disordered knights, whose heavy armour and lances proved useless in the cramped pass.',
      consequence: 'The ambush wrecked Leopold’s expedition within hours. Trapped between precipitous hillsides and deep water, retreating cavalry trampled their own footmen, driving panic-stricken soldiers into Lake Ägeri to drown while the Confederates pressed the slaughter without quarter. Leopold fled the debacle, leaving the field entirely to the mountain cantons. Politically, the victory consolidated the League of the Three Forest Cantons — the nucleus of the Old Swiss Confederacy — and encouraged neighbouring communities to align with them over subsequent decades. Militarily, Morgarten demonstrated the vulnerability of aristocratic cavalry when confronted by resolute infantry fighting on chosen terrain.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Morgarten',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.medievalists.net/2015/11/the-700th-anniversary-of-the-battle-of-morgarten/',
      publisher: 'Medievalists.net',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/ambush-at-morgarten/',
      publisher: 'Warfare History Network',
    },
  ],
};

const montiel1369: EraEvent = {
  id: 'montiel_1369',
  date: '1369-03-14',
  precision: 'day',
  title: 'Battle of Montiel',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Castile', 'France', 'Granada'],
  figures: ['henry_of_trastamara', 'bertrand_du_guesclin', 'peter_of_castile'],
  note: 'Wikipedia and Warfare History Network both date the Battle of Montiel to 14 March 1369, whereas Medievalists.net prints 13 March 1369; both Wikipedia and Medievalists.net date Peter’s death outside the castle to 23 March 1369. Wikipedia names Granadine troops fighting for Peter, and Warfare History Network credits Bertrand du Guesclin with 600 veteran soldiers; those single-publisher particulars are kept out of reader text.',
  mapNote: 'On 14 March 1369 Henry of Trastámara and Bertrand du Guesclin defeated King Peter of Castile at Montiel, ending the Castilian Civil War.',
  story: {
    cause: 'After Nájera, English backing faded. Henry of Trastámara returned with French soldiers.',
    what: 'On 14 March 1369 Henry and du Guesclin attacked at Montiel. They defeated King Peter.',
    consequence: 'Peter fled into Montiel castle. Days later Henry killed him and claimed Castile.',
  },
  levels: {
    primary: {
      cause: 'When King Peter failed to pay the Black Prince after Nájera, the English withdrew, allowing Henry of Trastámara and Bertrand du Guesclin to renew the Castilian Civil War.',
      what: 'Near Montiel on 14 March 1369, Franco-Castilian troops defeated Peter’s royal host and drove the king inside the hilltop fortress.',
      consequence: 'Trapped in Montiel castle, Peter was lured into a parley on 23 March 1369, killed by Henry, and succeeded as King Henry II of Castile.',
    },
    secondary: {
      cause: 'The Castilian throne remained contested between King Peter and his illegitimate half-brother, Henry of Trastámara. Although Edward, the Black Prince, had restored Peter by winning at Nájera in 1367, that alliance quickly collapsed when Peter delayed promised payments and the English retired northwards. Seizing the shift in fortune, Henry rebuilt his coalition in Castile and secured veteran French companies under Bertrand du Guesclin to challenge his rival once more.',
      what: 'On 14 March 1369 the Franco-Castilian army struck and routed Peter’s forces outside Montiel in Castile. Unable to hold the open field against Henry and du Guesclin, the defeated monarch scrambled with a small following into the castle of Montiel. Besieged behind its walls as food and water dwindled, Peter opened secret talks with du Guesclin, offering riches to buy safe passage away from the fortress.',
      consequence: 'Du Guesclin’s camp proved a deadly trap. Lured out of Montiel castle under cover of night on 23 March 1369, Peter came face to face with his half-brother in the French commander’s tent, where Henry stabbed him to death. Peter’s killing closed the Castilian Civil War, established Henry II firmly on the throne, and aligned Castile closely with King Charles V of France against England.',
    },
    university: {
      cause: 'Control of Castile carried strategic weight across the wider Hundred Years’ War because both England and France coveted the kingdom’s wealth and naval power. The dynastic struggle pitted King Peter of Castile — widely known as Peter the Cruel — against his half-brother, Henry of Trastámara. English intervention under Edward, the Black Prince, had crushed Henry and his French auxiliaries at Nájera in April 1367, yet Peter squandered that triumph by failing to remunerate his English allies, who withdrew from the peninsula. Left exposed as Castilian towns swung back toward his rival, Peter faced a resurgent Franco-Castilian offensive spearheaded by Henry and the Breton commander Bertrand du Guesclin.',
      what: 'The decisive field encounter took place at Montiel on 14 March 1369. Attacking Peter’s royal army, Henry of Trastámara and Bertrand du Guesclin shattered the opposing host and forced the Castilian sovereign to flee into the nearby castle of Montiel. Henry’s besieging forces promptly encircled the stronghold, cutting off relief and exhausting its garrison’s provisions. Desperate to break out, Peter sent an emissary to du Guesclin offering territory and gold in exchange for escape. Instead, du Guesclin disclosed the proposal to Henry, setting up a clandestine rendezvous outside the walls.',
      consequence: 'On the night of 23 March 1369 Peter slipped down from Montiel castle into du Guesclin’s tent, where Henry confronted him directly. In the ensuing struggle Henry repeatedly stabbed his half-brother, killing the reigning king on the spot. The assassination abruptly terminated the Castilian Civil War and secured the crown for Henry II, founding the Trastámara line. Geopolitically, the outcome reversed the verdict of Nájera: Castile moved decisively out of England’s orbit and entered a firm alliance with King Charles V of France, strengthening French maritime and continental prospects for the next decade.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Montiel',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/bertrand-du-guesclin/',
      publisher: 'Warfare History Network',
    },
    {
      url: 'https://www.medievalists.net/2024/03/dramatic-moment-middle-ages/',
      publisher: 'Medievalists.net',
    },
    {
      url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/peter-cruel',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const roosebeke1382: EraEvent = {
  id: 'roosebeke_1382',
  date: '1382-11-27',
  precision: 'day',
  title: 'Battle of Roosebeke',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Flanders'],
  figures: ['olivier_de_clisson', 'philip_van_artevelde'],
  note: 'Wikipedia and The Hundred Years War both date the battle to 27 November 1382; Encyclopedia.com prints 1382 and explicitly equates Roosebeke with modern Westrozebeke, matching Wikipedia’s location line. Wikipedia calls the ridge the Goudberg, while Froissart’s chronicle excerpt on The Hundred Years War calls it the Golden Mount. Strength and casualty estimates (10,000 French against 30,000–40,000 Flemings, or Froissart’s 26,000 dead) vary across accounts and are excluded from reader text. Wikipedia notes that Ghent’s wider revolt ended only with the Peace of Tournai in 1385.',
  mapNote: 'On 27 November 1382 the French royal army defeated Philip van Artevelde’s Flemish militia at Roosebeke (modern Westrozebeke), where Artevelde was killed.',
  story: {
    cause: 'Rebellious Flemish towns beat their count in May 1382. He called on France.',
    what: 'On 27 November 1382 French soldiers hemmed in the Flemings at Roosebeke.',
    consequence: 'Philip van Artevelde died in the rout, and comital rule returned.',
  },
  levels: {
    primary: {
      cause: 'Ghent’s rebels under Philip van Artevelde had defeated Count Louis II of Flanders at Beverhoutsveld, prompting the count to summon King Charles VI’s French army.',
      what: 'On 27 November 1382 at Roosebeke — today Westrozebeke — French forces under Olivier de Clisson enveloped the tight Flemish pike ranks and broke them.',
      consequence: 'The Flemish urban host was shattered, Philip van Artevelde was slain, and the count recovered authority over Flanders.',
    },
    secondary: {
      cause: 'Urban revolt swept Flanders as Ghent and allied towns defied Count Louis II of Flanders to defend their municipal autonomy. After Philip van Artevelde led the citizens of Ghent to victory over the count at Beverhoutsveld in May 1382, Louis appealed to the French crown for military rescue. Eager to stamp out popular insurrection and protect noble rule, the royal government of young King Charles VI assembled a seasoned expeditionary force and marched north into Flanders.',
      what: 'The armies collided on 27 November 1382 on rising ground at Roosebeke, modern Westrozebeke in West Flanders. Relying on dense pike formations, the Flemish weavers and guild levies advanced together as a compact block. French men-at-arms directed by Olivier de Clisson absorbed the frontal push and swung round both exposed flanks, compressing the citizen infantry into an immobile press where men could scarcely raise their weapons. The enclosed formation disintegrated, and Philip van Artevelde was killed amid the collapse.',
      consequence: 'Roosebeke delivered a decisive triumph for the French monarchy and nobility. With Philip van Artevelde dead — his stripped corpse displayed after the fighting — the rebel field army ceased to exist as a coherent threat. Count Louis’s control over Flanders was restored in the aftermath, dealing a severe setback to radical urban defiance across the Low Countries and sobering restless townsmen in France itself.',
    },
    university: {
      cause: 'Social and political conflict in the County of Flanders reached crisis point during the Ghent Rebellion, as guild workers and weavers resisted the fiscal and jurisdictional demands of Count Louis II. In May 1382 the townsmen of Ghent, rallied by Philip van Artevelde, routed the count’s army at the Battle of Beverhoutsveld and threatened aristocratic dominance across the region. Alarmed that civic rebellion in Flanders might embolden restive urban populations within France, the regency acting for the young King Charles VI answered Count Louis’s plea for intervention. In late autumn 1382 a professional French royal army, stiffened by aristocratic men-at-arms under Olivier de Clisson, crossed into Flanders to confront the rebel host.',
      what: 'Contact occurred on 27 November 1382 near the village of Roosebeke — modern Westrozebeke in West Flanders — where Philip van Artevelde’s citizen militia marched out in a densely packed formation of interlocked pikes. Although the sheer weight of the Flemish advance initially drove back the opposing centre, the disciplined French wings pivoted round both flanks and enclosed the massed footmen on three sides. Hammered inward by armoured men-at-arms, the Flemish ranks were squeezed so tightly that soldiers lost room to wield their pikes or even breathe. Panic swept the rear, the compressed body broke apart, and Philip van Artevelde perished in the crush.',
      consequence: 'The victory broke the field strength of the Flemish urban coalition in a single afternoon. After the fighting, Artevelde’s body was located among the dead and publicly displayed, symbolising the defeat of commoner resistance to noble overlordship. Comital authority under Count Louis was re-established across most of Flanders, while the shock of the rout reverberated among restive municipal movements in Paris and other towns. Even though Ghent did not immediately lay down arms, Roosebeke decisively tilted the balance of power back toward the French crown and the princely houses contending for the Low Countries.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Roosebeke',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/roosebeke-battle',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://thehundredyearswar.co.uk/battle-of-roosebeke/',
      publisher: 'The Hundred Years War',
    },
  ],
};

const wernerStauffacher: EraFigure = {
  id: 'werner_stauffacher',
  name: 'Werner Stauffacher',
  role: 'commander',
  country: 'Swiss Confederacy',
  allegiance: 'Swiss Confederacy',
  note: 'Wikipedia, Medievalists.net, and Warfare History Network all name Werner Stauffacher as the Schwyz leader at Morgarten on 15 November 1315. Wikipedia and Warfare History Network also credit him with leading the January 1314 raid on Einsiedeln Abbey.',
  bio: {
    primary: 'Werner Stauffacher led the men of Schwyz against the Habsburgs, preparing the hillside ambush that shattered Duke Leopold’s army at Morgarten on 15 November 1315.',
    secondary: 'A leader of the valley community of Schwyz, Werner Stauffacher stood at the centre of Swiss resistance to Habsburg authority. After directing a raid against Einsiedeln Abbey in 1314, he organised the defence of Schwyz when Duke Leopold I marched south in November 1315. Blocking other approaches, Stauffacher drew the Austrian column into the narrow pass beside Lake Ägeri and sprang the devastating ambush at Morgarten on 15 November.',
    university: 'Werner Stauffacher served as the prominent magistrate and military leader of Schwyz during the early struggle between the Forest Cantons and the House of Habsburg. Friction over monastic lands prompted him to lead Schwyz men in the January 1314 raid on Einsiedeln Abbey, an episode that helped ignite open war with Austria. Anticipating Duke Leopold I’s punitive expedition in November 1315, Stauffacher supervised defensive preparations across the mountain approaches so that the Habsburg host would be channelled along the constricted road beside Lake Ägeri. On 15 November 1315 his concealed Confederates hurled rocks and timber from the heights at Morgarten before charging down with halberds, destroying Leopold’s knightly column and securing the nascent Swiss Confederacy.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Morgarten',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.medievalists.net/2015/11/the-700th-anniversary-of-the-battle-of-morgarten/',
      publisher: 'Medievalists.net',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/ambush-at-morgarten/',
      publisher: 'Warfare History Network',
    },
  ],
};

const leopoldIOfAustria: EraFigure = {
  id: 'leopold_i_of_austria',
  name: 'Leopold I, Duke of Austria',
  role: 'ruler',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Distinct from Duke Leopold III of Austria, who fell at Sempach in 1386. Wikipedia, Medievalists.net, and Warfare History Network all name Leopold I, Duke of Austria, as the Habsburg commander defeated at Morgarten on 15 November 1315.',
  bio: {
    primary: 'Leopold I, Duke of Austria, led the Habsburg expedition against the Forest Cantons and suffered a crushing ambush by Swiss infantry at Morgarten on 15 November 1315.',
    secondary: 'Brother of the Habsburg imperial claimant Frederick, Duke Leopold I of Austria marched from Zug on 15 November 1315 to punish Schwyz and its allies after the raid on Einsiedeln Abbey. Leading heavy cavalry along the constricted track beside Lake Ägeri, he rode straight into a Swiss trap at Morgarten. His army was slaughtered or driven into the water, and Leopold himself narrowly escaped the rout.',
    university: 'A senior prince of the House of Habsburg and brother to Frederick the Handsome, Duke Leopold I of Austria spearheaded dynastic efforts to enforce lordship over the Alpine valleys of central Switzerland. Provoked by Schwyz’s attack on Habsburg-protected Einsiedeln Abbey and by the Forest Cantons’ alignment with Louis IV of Bavaria, Leopold mustered an army of knights and footmen in late 1315. Marching out from Zug on 15 November 1315 along the narrow shoreline pass by Lake Ägeri, his elongated column struck a roadblock at Morgarten and came under a sudden avalanche of boulders, logs, and halberd-armed mountaineers. Though Leopold escaped alive, the disaster broke his campaign and entrenched Swiss autonomy.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Morgarten',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.medievalists.net/2015/11/the-700th-anniversary-of-the-battle-of-morgarten/',
      publisher: 'Medievalists.net',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/ambush-at-morgarten/',
      publisher: 'Warfare History Network',
    },
  ],
};

const olivierDeClisson: EraFigure = {
  id: 'olivier_de_clisson',
  name: 'Olivier de Clisson',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia and Encyclopedia.com both name Olivier de Clisson as the French commander who defeated the Flemish militia under Philip van Artevelde at Roosebeke in 1382.',
  bio: {
    primary: 'Olivier de Clisson commanded the French army at Roosebeke on 27 November 1382, flanking and crushing Philip van Artevelde’s Flemish militia.',
    secondary: 'A leading French military commander during the reign of young King Charles VI, Olivier de Clisson led the royal expedition sent to suppress the Ghent-led rising in Flanders. At Roosebeke on 27 November 1382 he countered the compact Flemish pike mass by launching armoured attacks against its exposed flanks. That manoeuvre hemmed in the rebel weavers and guild levies, securing a sweeping victory for France.',
    university: 'Olivier de Clisson served as one of the premier commanders of the French crown during the late fourteenth century and directed the royal field army sent into Flanders in November 1382 to aid Count Louis II. Facing a formidable citizen militia gathered from Ghent and allied towns under Philip van Artevelde, Clisson refused to let French chivalry repeat earlier frontal disasters against Flemish pikemen. At Roosebeke on 27 November 1382 he engaged the massed infantry in front while driving men-at-arms around their unsecured flanks, compressing the Flemings into a helpless crush. His victory killed Artevelde, broke the rebel army, and re-established comital rule across Flanders.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Roosebeke',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/roosebeke-battle',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const philipVanArtevelde: EraFigure = {
  id: 'philip_van_artevelde',
  name: 'Philip van Artevelde',
  role: 'commander',
  country: 'Flanders',
  allegiance: 'Flanders',
  note: 'Wikipedia, Encyclopedia.com, and The Hundred Years War all name Philip van Artevelde as the Flemish commander defeated at Roosebeke in 1382; Wikipedia and The Hundred Years War record his death there on 27 November 1382 and the display of his corpse.',
  bio: {
    primary: 'Philip van Artevelde led Ghent’s rebel militia against Count Louis II of Flanders, won at Beverhoutsveld, and was killed when France defeated him at Roosebeke on 27 November 1382.',
    secondary: 'Chosen to lead Ghent during the urban rebellion against Count Louis II of Flanders, Philip van Artevelde achieved a dramatic victory over the count’s army at Beverhoutsveld in May 1382. That triumph drew royal French intervention into the Low Countries. Commanding the Flemish weavers and guild soldiers at Roosebeke on 27 November 1382, Artevelde formed his men in a tight pike block, only to be flanked, crushed, and killed as the rebel army collapsed.',
    university: 'Philip van Artevelde emerged as the foremost leader of Ghent and the insurgent Flemish towns in their violent conflict with Count Louis II of Flanders. Rallying citizens who rejected the count’s harsh demands, he marched out of Ghent in May 1382 and routed Louis’s forces at the Battle of Beverhoutsveld, briefly overturning comital rule. When King Charles VI’s French royal army intervened on the count’s behalf, Artevelde led the Flemish guild levies onto high ground at Roosebeke on 27 November 1382. Relying on a closely packed pike formation, his force was enveloped on both flanks by French men-at-arms, compressed until it could not fight, and destroyed; Artevelde died in the crush, and his body was displayed after the battle.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Roosebeke',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/roosebeke-battle',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://thehundredyearswar.co.uk/battle-of-roosebeke/',
      publisher: 'The Hundred Years War',
    },
  ],
};

const morgarten1315Place: EraLine = {
  id: 'morgarten_1315_place',
  name: 'Zug to Morgarten',
  from: '1315-11-15',
  to: '1315-11-15',
  domain: 'land',
  routeKind: 'march',
  mover: 'Austria',
  summary: 'On 15 November 1315 Duke Leopold I of Austria marched his column out of Zug and was ambushed by Swiss infantry at Morgarten.',
  waypoints: [
    { name: 'Zug', lat: 47.1679898, lng: 8.5173652 },
    { name: 'Morgarten', lat: 47.1045090, lng: 8.6415298 },
  ],
  sources: [
    {
      url: 'https://www.medievalists.net/2015/11/the-700th-anniversary-of-the-battle-of-morgarten/',
      publisher: 'Medievalists.net',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/ambush-at-morgarten/',
      publisher: 'Warfare History Network',
    },
  ],
};

const montiel1369Place: EraLine = {
  id: 'montiel_1369_place',
  name: 'Montiel',
  from: '1369-03-14',
  to: '1369-03-14',
  domain: 'land',
  routeKind: 'site',
  mover: 'Castile',
  summary: 'On 14 March 1369 Henry of Trastámara and Bertrand du Guesclin defeated King Peter of Castile at Montiel.',
  waypoints: [
    { name: 'Montiel', lat: 38.6981136, lng: -2.8652537 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Montiel',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/bertrand-du-guesclin/',
      publisher: 'Warfare History Network',
    },
  ],
};

const roosebeke1382Place: EraLine = {
  id: 'roosebeke_1382_place',
  name: 'Westrozebeke',
  from: '1382-11-27',
  to: '1382-11-27',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 27 November 1382 the French royal army defeated Philip van Artevelde’s Flemish militia at Roosebeke, modern Westrozebeke.',
  waypoints: [
    { name: 'Westrozebeke', lat: 50.9310188, lng: 3.0121528 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Roosebeke',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/roosebeke-battle',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const morgarten1315Links: EraLink[] = [
  { lineId: 'morgarten_1315_place', eventId: 'morgarten_1315', at: 0 },
  { lineId: 'morgarten_1315_place', eventId: 'morgarten_1315', at: 1 },
];

const montiel1369Links: EraLink[] = [
  { lineId: 'montiel_1369_place', eventId: 'montiel_1369', at: 0 },
];

const roosebeke1382Links: EraLink[] = [
  { lineId: 'roosebeke_1382_place', eventId: 'roosebeke_1382', at: 0 },
];

export const LATE_MEDIEVAL_ROUND25_EVENTS: EraEvent[] = [
  morgarten1315, montiel1369, roosebeke1382,
];

export const LATE_MEDIEVAL_ROUND25_FIGURES: EraFigure[] = [
  wernerStauffacher, leopoldIOfAustria, olivierDeClisson, philipVanArtevelde,
];

export const LATE_MEDIEVAL_ROUND25_LINES: EraLine[] = [
  morgarten1315Place, montiel1369Place, roosebeke1382Place,
];

export const LATE_MEDIEVAL_ROUND25_LINKS: EraLink[] = [
  ...morgarten1315Links, ...montiel1369Links, ...roosebeke1382Links,
];


const visby1361: EraEvent = {
  id: 'visby_1361',
  date: '1361-07-27',
  precision: 'day',
  title: 'Battle of Visby',
  kind: 'battle',
  fronts: ['scandinavia'],
  countries: ['Denmark', 'Gotland'],
  figures: [],
  note: 'Wikipedia and Medievalists.net both set the fight on 27 July 1361 near Visby on Gotland, with a Danish victory and about 1,800 dead among the local defenders. Medievalists.net calls the Hanseatic League a partner of Denmark in the battle. Wikipedia has the Danish king against Gutnish yeomen, and has the town of Visby surrender afterwards. The king’s name, Valdemar IV, appears in the Wikipedia account. Medievalists.net also records 1,185 skeletons from the mass graves.',
  mapNote: 'On 27 July 1361 a Danish army defeated the men of Gotland near the town of Visby.',
  story: {
    cause: 'In July 1361 a Danish army came against the men of Gotland.',
    what: 'On 27 July 1361 the Danes defeated those men near Visby.',
    consequence: 'About 1,800 local defenders were killed. The Danish army kept the field.',
  },
  levels: {
    primary: {
      cause: 'Denmark brought an army to the Swedish island of Gotland in July 1361 to fight the island’s own defenders.',
      what: 'On 27 July the battle was fought near the town of Visby, and the Danish force won.',
      consequence: 'Around 1,800 of the local Gotlanders were killed before the fighting on that ground came to an end.',
    },
    secondary: {
      cause: 'Gotland is a Swedish island, and Visby is the town beside which this battle was fought. In July 1361 the forces of Denmark came against the local defenders of that island. The defenders were Gotlanders. The army that attacked them was Danish. Their collision was a Danish attack delivered near Visby, not a fight in some other country.',
      what: 'The day of the battle was 27 July 1361. Near the town of Visby the local men met the Danish army and were beaten. The result was a decisive victory for the Danish force on that ground. The fight is remembered by the town’s name because that is where the defenders stood and fell. When the struggle ended, the Danes had won it.',
      consequence: 'About 1,800 of the local Gotlanders were killed. That toll is the measure of the defeat beside Visby. The Danish army remained the victor when the killing stopped. The islanders who had faced them did not keep the field. What the day left was a Danish victory and a very heavy loss among the defenders of Gotland.',
    },
    university: {
      cause: 'The Swedish island of Gotland was the place Denmark chose to fight in July 1361. Visby, the island’s town, gave the battle its name because the clash was fought near it. The men who opposed the invaders were the local defenders of Gotland, people of the island rather than a hired host brought from another realm. Denmark supplied the attacking army. The cause of the collision, as far as the battle itself shows, was that Danish onset against those defenders beside their town.',
      what: 'On 27 July 1361 the two sides met near Visby. The local defenders stood against the Danish army and were overwhelmed. The victory was Denmark’s, and it was decisive: the defenders lost the ground. Visby, on Gotland, is the town that names the fight and the place where it was fought. Danish success on that day is the military result of the meeting.',
      consequence: 'The local Gotlanders suffered about 1,800 killed, a loss large enough to destroy them as a formed body of fighters. The Danish force kept the victory when the battle ended. Visby remained the place-name of the defeat, marking where the island’s defenders had been beaten. The day is remembered for that Danish win and for the scale of the dead among the Gotlanders who stood near the town.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Visby',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.medievalists.net/2024/03/medieval-battle-injuries/',
      publisher: 'Medievalists.net',
    },
  ],
};


const nafels1388: EraEvent = {
  id: 'nafels_1388',
  date: '1388-04-09',
  precision: 'day',
  title: 'Battle of Näfels',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Austria', 'Glarus'],
  figures: ['donat_von_toggenburg', 'peter_von_thorberg'],
  note: 'Wikipedia and the Historical Dictionary of Switzerland both date the battle 9 April 1388 and name Count Donat von Toggenburg and Knight Peter von Thorberg. Both give the Austrian main body about 5,000 men and the Glarus side about 400, and both record 54 confederate dead buried at Mollis. Wikipedia also prints an upper estimate of 1,700 Habsburg dead. Count Hans von Werdenberg-Sargans led a second column by the Kerenzerberg that turned back near Mollis.',
  mapNote: 'On 9 April 1388 the men of Glarus defeated an Austrian army at Näfels after it had broken through the valley fortifications.',
  story: {
    cause: 'Austria had retaken Weesen. In April 1388 its army marched into Glarus.',
    what: 'On 9 April 1388 Glarus defeated that Austrian army at Näfels.',
    consequence: 'The Austrians fled toward Weesen. Many drowned when its bridge collapsed.',
  },
  levels: {
    primary: {
      cause: 'After an Austrian night attack recovered Weesen, Count Donat von Toggenburg and Peter von Thorberg led the main column toward Näfels.',
      what: 'On 9 April 1388 they broke the valley fortifications, then scattered to plunder, and the Glarus men struck them in snow and fog.',
      consequence: 'A short fight became a rout toward Weesen, where the bridge failed and many of the fugitives drowned.',
    },
    secondary: {
      cause: 'During the Sempach war, Glarus and the confederates held the small town of Weesen, which Austria treated as a rebel valley’s outpost. On the night of 21–22 February 1388 an Austrian force stormed that town and drove the occupiers out. Early in April two columns set off to cut Glarus off from help. The larger, about 5,000 strong, marched under Count Donat von Toggenburg and the knight Peter von Thorberg.',
      what: 'On 9 April 1388 that column smashed the letzi around Näfels. Roughly 400 men of Glarus, with a few dozen from Schwyz and Uri, fell back onto the western slope. Fog and driving snow hid them while the knights spread out to loot farms. They then rushed the disordered plunderers and broke the column in a brief struggle.',
      consequence: 'The survivors ran for Weesen. The bridge there gave way, and a great number were thrown into the river and drowned. A second column, which had come over the Kerenzerberg, saw the wreck and turned about near Mollis. Fifty-four of the valley’s dead were buried in the parish church there.',
    },
    university: {
      cause: 'The Habsburg reply to Glarus, after the valley council had declared itself free and after Weesen had been occupied in the wake of Sempach, was a night assault on 21–22 February 1388 that restored the lakeside town to Austria. From that base the main blow was planned for the spring. Count Donat von Toggenburg and Knight Peter von Thorberg were to bring some 5,000 men against the valley, while another 1,500 under Count Hans von Werdenberg-Sargans advanced by the Kerenzerberg so that Glarus could not be reinforced from the confederate side.',
      what: 'On 9 April 1388 the principal column carried the Letzi of Näfels. The garrison, about 400 from Glarus plus small parties from Schwyz and Uri, retired to the western flank of the valley. Snow and fog covered the ground as the mounted force scattered to pillage. Out of that cover the Glarus men attacked the looters, and a short decisive fight shattered the column before it could reform.',
      consequence: 'Pursuit carried the rout to Weesen, where the collapse of the bridge dropped large numbers into the water. The Kerenzerberg column, watching from Beglingen by Mollis, went home without fighting. Fifty-four fallen men of Glarus and the confederacy were laid in the parish church at Mollis, and the enemy dead were reckoned at several hundred. The victory became the valley’s founding memory of freedom from Austrian lordship.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_N%C3%A4fels',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008873/2021-01-15/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};


const arbedo1422: EraEvent = {
  id: 'arbedo_1422',
  date: '1422-06-30',
  precision: 'day',
  title: 'Battle of Arbedo',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Milan', 'Swiss Confederacy'],
  figures: ['francesco_carmagnola'],
  note: 'Wikipedia and the Historical Dictionary of Switzerland both date the fight 30 June 1422 and name Francesco Bussone da Carmagnola. Wikipedia’s strength line runs from 8,000 to 16,000 on the Milanese side, and one chronicle it cites puts Swiss dead near 400. The dictionary prints 16,000 Milanese, including 5,000 horse, against 2,500 Swiss, and several hundred dead on each side. Filippo Maria Visconti is named in the dictionary. History of War gives the same day and the dismounted attack.',
  mapNote: 'On 30 June 1422 a Milanese army under Carmagnola defeated the Swiss at the village of Arbedo, north of Bellinzona.',
  story: {
    cause: 'Uri and Unterwalden refused to sell Bellinzona. Milan then sent a captain to seize it.',
    what: 'On 30 June 1422 Carmagnola defeated those Swiss at Arbedo.',
    consequence: 'The confederates left the ground. Milan held Bellinzona afterwards.',
  },
  levels: {
    primary: {
      cause: 'Uri and Unterwalden had purchased Bellinzona from the House of Sax and turned down Milan’s offer to buy the fortress back.',
      what: 'On 30 June 1422 dismounted men-at-arms and flanking crossbowmen drove the Swiss halberdiers back at Arbedo.',
      consequence: 'Both sides took heavy losses. The Swiss withdrew, and Milan remained master of Bellinzona.',
    },
    secondary: {
      cause: 'Bellinzona was the stronghold Uri and Unterwalden had acquired in 1419 from the lords of Sax, and they declined when the duchy asked to repurchase it. Milan answered by dispatching the condottiere Francesco Bussone da Carmagnola, who overran the garrison and occupied the town. Contingents from Lucerne and Zug then joined the bid to win the fortress again, and the hosts came together a short distance to the north.',
      what: 'The clash of 30 June 1422 began with the confederates beating off cavalry charges. Carmagnola next posted crossbowmen against their sides and told his men-at-arms to dismount and fight with lances, which outreached the halberds. That pressure pushed the Swiss onto a slope. Foragers then appeared. The Milanese, mistaking them for reinforcements, paused to dress ranks, and in that interval the confederates quitted the ground.',
      consequence: 'Losses were severe for the duchy and for the cantons. Carmagnola’s success left Bellinzona in Milanese hands and restored the Leventina, and the reverse cooled confederate ambitions farther south for a long time.',
    },
    university: {
      cause: 'Control of the fortified town bought from the House of Sax in 1419 gave Uri and Unterwalden a grip on the southern approaches, including the Leventina. A Milanese proposal to purchase that town was rejected in 1422. The duchy then committed a professional company under Francesco Bussone da Carmagnola, who took the place from its garrison within a few days. Only after that occupation did Lucerne, Zug and the original holders gather for a counterstroke, which brought them to a village a little way north of the fortress.',
      what: 'On 30 June 1422 Carmagnola struck the confederates in their camp at Arbedo. Halberd formations initially repelled mounted assaults, yet crossbow fire into the flanks and a line of men-at-arms fighting on foot with longer lances reversed the momentum and drove the defenders uphill. A band that had gone off to plunder was mistaken, as it returned, for a fresh contingent. While the attackers halted to reorder, the defenders broke contact and left the valley fight rather than renew it.',
      consequence: 'Losses on both sides were heavy. What the day settled was possession: Bellinzona and the Leventina stayed with Milan, and the conquests south of the town were given up. The defeat checked confederate expansion in that direction for a long time. Uri and Unterwalden did not recover the fortress they had refused to sell. The battle closed the southern campaign that Carmagnola had opened by occupying Bellinzona.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Arbedo',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/articles/008899/2015-06-16/',
      publisher: 'Historical Dictionary of Switzerland',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_arbedo.html',
      publisher: 'History of War',
    },
  ],
};


const francescoCarmagnola: EraFigure = {
  id: 'francesco_carmagnola',
  name: 'Francesco Bussone da Carmagnola',
  role: 'commander',
  country: 'Milan',
  allegiance: 'Milan',
  note: 'Wikipedia names him Francesco Bussone da Carmagnola. The Historical Dictionary of Switzerland names him Francesco di Carmagnola. They are the same condottiere.',
  bio: {
    primary: 'Francesco Bussone da Carmagnola commanded the Milanese army that occupied Bellinzona and defeated the Swiss at Arbedo on 30 June 1422.',
    secondary: 'A professional condottiere in the service of Milan, Francesco Bussone da Carmagnola was given the army that retook Bellinzona in 1422 after Uri and Unterwalden refused to sell the fortress. At Arbedo on 30 June he met the cantonal counter-attack, set crossbowmen on the flanks, and sent dismounted men-at-arms forward with lances. The Swiss left the field, and Bellinzona remained his master’s.',
    university: 'Francesco Bussone da Carmagnola was the condottiere Milan entrusted with recovering Bellinzona from Uri and Unterwalden in 1422. He seized the fortress from its garrison, then gathered a much larger host and struck the confederate camp at Arbedo on 30 June. When halberdiers threw back his cavalry, he answered with flanking crossbows and with men-at-arms who had got down from their horses to fight on foot. A pause, caused when foragers were taken for reinforcements, let the Swiss disengage, but the day was his: the town and the Leventina stayed Milanese, and the southern push of the cantons stopped.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Arbedo',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/articles/008899/2015-06-16/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};


const donatVonToggenburg: EraFigure = {
  id: 'donat_von_toggenburg',
  name: 'Donat von Toggenburg',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia calls him Count Donat von Toggenburg. The Historical Dictionary of Switzerland calls him Graf Donat von Toggenburg.',
  bio: {
    primary: 'Count Donat von Toggenburg led the Austrian column that broke into Näfels on 9 April 1388 and was then routed by the men of Glarus.',
    secondary: 'Count Donat von Toggenburg commanded the larger Austrian column in the spring attack on Glarus. With the knight Peter von Thorberg he brought about 5,000 men from the recovered town of Weesen, carried the fortifications at Näfels on 9 April 1388, and let the force scatter to plunder. Glarus men, hidden by snow and fog, broke that column, and the flight ended at the fallen bridge of Weesen.',
    university: 'Count Donat von Toggenburg was the nobleman placed over the main Habsburg column in the Näfels campaign of 1388. After Austria’s February recapture of Weesen, he and Peter von Thorberg were to isolate Glarus with some 5,000 soldiers while a second column used the Kerenzerberg. On 9 April he forced the valley’s Letzi. The attack then lost order as men dispersed to loot, and the Glarus counterstroke in snow and fog turned his column into a rout that died at the bridge of Weesen. His command that day is the noble leadership of the column Glarus destroyed.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_N%C3%A4fels',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008873/2021-01-15/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};


const peterVonThorberg: EraFigure = {
  id: 'peter_von_thorberg',
  name: 'Peter von Thorberg',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia calls him Knight Peter von Thorberg. The Historical Dictionary of Switzerland calls him Ritter Peter von Thorberg.',
  bio: {
    primary: 'Peter von Thorberg, with Count Donat von Toggenburg, led the Austrian army that stormed the Näfels fortifications on 9 April 1388 and was defeated.',
    secondary: 'Knight Peter von Thorberg shared command of the main Austrian column sent against Glarus in April 1388. Beside Count Donat von Toggenburg he brought the force that broke the Letzi at Näfels on 9 April. Once the knights dispersed to pillage, men of Glarus attacked out of the snow and routed them, and the pursuit ended in drownings at the Weesen bridge.',
    university: 'Peter von Thorberg was the knight who, with Count Donat von Toggenburg, directed the principal Habsburg column against Glarus in the spring of 1388. Their men, about 5,000, carried the Letzi of Näfels on 9 April and then spread through the valley to loot. Fog and snow hid a Glarus force of a few hundred, reinforced by small bands from Schwyz and Uri, which struck the plunderers and broke the column. Thorberg’s part in the day is that joint command of the army which forced the fortifications and did not survive the counter-attack as a formed body. The flight ran to Weesen, where the bridge collapsed.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_N%C3%A4fels',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://hls-dhs-dss.ch/de/articles/008873/2021-01-15/',
      publisher: 'Historical Dictionary of Switzerland',
    },
  ],
};


const visby1361Place: EraLine = {
  id: 'visby_1361_place',
  name: 'Mästerby to Visby',
  from: '1361-07-27',
  to: '1361-07-27',
  domain: 'land',
  routeKind: 'march',
  mover: 'Denmark',
  summary: 'In July 1361 a Danish army defeated Gotlanders at Mästerby, then fought them outside Visby on 27 July.',
  waypoints: [
    { name: 'Mästerby', lat: 57.4712661, lng: 18.3026112 },
    { name: 'Visby', lat: 57.6379361, lng: 18.2979820 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Visby',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://popularhistoria.se/krig/svenska-krig/slaget-vid-visby-1361/',
      publisher: 'Populär Historia',
    },
  ],
};

const nafels1388Place: EraLine = {
  id: 'nafels_1388_place',
  name: 'Näfels to Weesen',
  from: '1388-04-09',
  to: '1388-04-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'Austria',
  summary: 'On 9 April 1388 the men of Glarus routed an Austrian army at Näfels, and the fugitives ran on to Weesen, where the bridge collapsed.',
  waypoints: [
    { name: 'Näfels', lat: 47.0997753, lng: 9.0630051 },
    { name: 'Weesen', lat: 47.1346737, lng: 9.0973561 },
  ],
  sources: nafels1388.sources,
};

const arbedo1422Place: EraLine = {
  id: 'arbedo_1422_place',
  name: 'Arbedo',
  from: '1422-06-30',
  to: '1422-06-30',
  domain: 'land',
  routeKind: 'site',
  mover: 'Milan',
  summary: 'On 30 June 1422 Francesco Bussone da Carmagnola’s Milanese army defeated the Swiss at the village of Arbedo.',
  waypoints: [
    { name: 'Arbedo', lat: 46.2153221, lng: 9.0447596 },
  ],
  sources: arbedo1422.sources,
};

const visby1361Links: EraLink[] = [
  { lineId: 'visby_1361_place', eventId: 'visby_1361', at: 0 },
  { lineId: 'visby_1361_place', eventId: 'visby_1361', at: 1 },
];

const nafels1388Links: EraLink[] = [
  { lineId: 'nafels_1388_place', eventId: 'nafels_1388', at: 0 },
  { lineId: 'nafels_1388_place', eventId: 'nafels_1388', at: 1 },
];

const arbedo1422Links: EraLink[] = [
  { lineId: 'arbedo_1422_place', eventId: 'arbedo_1422', at: 0 },
];

export const LATE_MEDIEVAL_ROUND26_EVENTS: EraEvent[] = [
  visby1361, nafels1388, arbedo1422,
];

export const LATE_MEDIEVAL_ROUND26_FIGURES: EraFigure[] = [
  francescoCarmagnola, donatVonToggenburg, peterVonThorberg,
];

export const LATE_MEDIEVAL_ROUND26_LINES: EraLine[] = [
  visby1361Place, nafels1388Place, arbedo1422Place,
];

export const LATE_MEDIEVAL_ROUND26_LINKS: EraLink[] = [
  ...visby1361Links, ...nafels1388Links, ...arbedo1422Links,
];


const laRochelle1372: EraEvent = {
  id: 'la_rochelle_1372',
  date: '1372-06-22',
  precision: 'day',
  title: 'Battle of La Rochelle',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'Castile'],
  figures: ['john_hastings_pembroke', 'ambrosio_boccanegra'],
  note: 'Wikipedia’s lead dates the fight 22 and 23 June 1372. British Battles heads the page 22 June and then says the Castilians renewed the battle the next day. British Battles calls Boccanegra a Genoese admiral. The battle article calls him the Castilian admiral. Ship counts differ, so none is given. One account has Pembroke die on the journey back to England. The other has him die at Curiel in 1374. The life keeps the capture and the death after harsh captivity.',
  mapNote: 'La Rochelle is the Atlantic harbour where a Castilian fleet defeated the Earl of Pembroke on 22 June 1372.',
  story: {
    cause: 'In June 1372 an English fleet sailed for La Rochelle. The Earl of Pembroke commanded it.',
    what: 'On 22 June Boccanegra’s Castilian ships met them. They fought off the town.',
    consequence: 'The next day the English fleet was taken. Pembroke surrendered.',
  },
  levels: {
    primary: {
      cause: 'John Hastings left England in a small squadron, bound for the Gascon harbour where he was to take command.',
      what: 'On the afternoon of 22 June 1372 the ships of Boccanegra closed with that squadron, and the fight went on the next morning.',
      consequence: 'Castile captured or burned the opposing vessels, and Hastings yielded himself a prisoner.',
    },
    secondary: {
      cause: 'French pressure on Gascony led the English crown to dispatch John Hastings, Earl of Pembroke, with a modest squadron whose task was the defence of that province. The anchorage he sought stood at La Rochelle, beside the Bay of Biscay, and a Castilian squadron lay there already.',
      what: 'Contact came on 22 June 1372. Boccanegra’s galleys and taller sailing ships closed with the English vessels outside the harbour. Darkness parted the squadrons. When light returned, Castilian crews renewed the attack, poured oil on Pembroke’s flagship, and set it alight.',
      consequence: 'By the end of that second day every English hull had been sunk or seized. The earl gave himself up. Survivors were carried off as prisoners. The Castilian victory stood complete, and the sea road meant to keep Gascony supplied had failed.',
    },
    university: {
      cause: 'After the renewal of the French war, the province of Gascony needed a captain and pay more than it needed another ride through the countryside. John Hastings, the Earl of Pembroke, was the noble chosen to cross from England in a handful of transports and take up that command. La Rochelle, the Atlantic harbour still holding for the English while a French army sat before it, was the port his squadron had to reach.',
      what: 'Ambrosio Boccanegra, commanding the Castilian ships sent to intercept that crossing, was already off the inlet. On 22 June 1372 the two forces engaged among sandbanks. Night halted the exchange of bolts and arrows. The following morning the larger Castilian vessels grappled the English flagship, drenched its decks in oil, and fired them. Resistance collapsed under flame and weight of numbers before any landing could be made.',
      consequence: 'Pembroke yielded. His squadron ceased to exist as a fighting force, burned or in enemy hands, and the men who lived were prisoners. The landing that was to have stiffened Gascony never happened. Control of the Biscay passage, and with it the safety of English supply toward the south-west of France, passed to Castile and to the French ally that had called those ships in.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_La_Rochelle',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-la-rochelle/',
      publisher: 'British Battles',
    },
  ],
};


const johnHastingsPembroke: EraFigure = {
  id: 'john_hastings_pembroke',
  name: 'John Hastings, Earl of Pembroke',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia names him John Hastings, 2nd Earl of Pembroke. British Battles names him John Hastings, Earl of Pembroke. They are the same commander in 1372.',
  bio: {
    primary: 'John Hastings, Earl of Pembroke, commanded the English fleet defeated off La Rochelle in June 1372. He surrendered, and he later died after harsh imprisonment.',
    secondary: 'Pembroke was the English earl sent in 1372 to take charge of the defence of Gascony. Off La Rochelle his small fleet met a Castilian squadron under Ambrosio Boccanegra. The fight began on 22 June and was renewed the next day, when his flagship was burned and he was forced to give himself up. Harsh captivity followed, and he died before he saw England again.',
    university: 'John Hastings held the earldom of Pembroke and, in 1372, the command of the squadron England sent toward Gascony. He reached La Rochelle on 22 June and found Boccanegra’s Castilian ships waiting in the approaches. A night’s pause did not save him. The next morning fire took his flagship, the rest of the squadron was lost, and he surrendered. The imprisonment that followed broke him. He died without completing the return to England, a captive of the victory he had sailed into.',
  },
  sources: laRochelle1372.sources,
};


const ambrosioBoccanegra: EraFigure = {
  id: 'ambrosio_boccanegra',
  name: 'Ambrosio Boccanegra',
  role: 'commander',
  country: 'Castile',
  allegiance: 'Castile',
  note: 'Wikipedia calls him the Castilian admiral Ambrosio Boccanegra. British Battles calls him the Genoese admiral Ambrosio Boccanegra. Both give him command of the Castilian fleet off La Rochelle.',
  bio: {
    primary: 'Ambrosio Boccanegra commanded the Castilian fleet that defeated the Earl of Pembroke off La Rochelle in June 1372.',
    secondary: 'Boccanegra was the admiral of the Castilian squadron lying off La Rochelle when Pembroke’s English fleet arrived on 22 June 1372. He engaged that fleet, broke off at nightfall, and struck again the next day. Fire and heavier ships destroyed or captured the English force, and Pembroke surrendered to him.',
    university: 'Ambrosio Boccanegra directed the Castilian warships sent to close the harbour of La Rochelle against an English relief. On 22 June 1372 he met the Earl of Pembroke in the approaches and fought until dark. The next day his crews returned, fastened galleys to the English flagship, and burned it. The squadron that had come to save Gascony was finished, and the earl who led it became his prisoner. That interception is the command these accounts give him.',
  },
  sources: laRochelle1372.sources,
};


const laRochelle1372Place: EraLine = {
  id: 'la_rochelle_1372_place',
  name: 'La Rochelle',
  from: '1372-06-22',
  to: '1372-06-22',
  domain: 'sea',
  routeKind: 'site',
  mover: 'Castile',
  summary: 'On 22 June 1372 a Castilian fleet under Ambrosio Boccanegra defeated the Earl of Pembroke’s English fleet off La Rochelle.',
  waypoints: [
    { name: 'La Rochelle', lat: 46.1597320, lng: -1.1515951 },
  ],
  sources: laRochelle1372.sources,
};

const laRochelle1372Links: EraLink[] = [
  { lineId: 'la_rochelle_1372_place', eventId: 'la_rochelle_1372', at: 0 },
];

export const LATE_MEDIEVAL_ROUND27_EVENTS: EraEvent[] = [laRochelle1372];

export const LATE_MEDIEVAL_ROUND27_FIGURES: EraFigure[] = [
  johnHastingsPembroke, ambrosioBoccanegra,
];

export const LATE_MEDIEVAL_ROUND27_LINES: EraLine[] = [laRochelle1372Place];

export const LATE_MEDIEVAL_ROUND27_LINKS: EraLink[] = [...laRochelle1372Links];

const winchelsea1350: EraEvent = {
  id: 'winchelsea_1350',
  date: '1350-08-29',
  precision: 'day',
  title: 'Battle of Winchelsea',
  kind: 'battle',
  fronts: ['british_isles', 'north_sea'],
  countries: ['England', 'Castile'],
  figures: ['edward_iii', 'charles_de_la_cerda'],
  note: 'Wikipedia gives the English 50 ships and the Castilians 47. British Battles gives Edward about 50 and de la Cerda around 30, so no total is stated. British Battles calls him Charles of Spain and Constable of France at the battle. Wikipedia says he was made constable shortly after the fight. Sandwich, as the place the fleet gathered, and an English position off Dungeness, are in the Wikipedia narrative. British Battles has the English lying off Winchelsea while the Castilians passed Dungeness.',
  mapNote: 'Winchelsea is the English port off which Edward III defeated a Castilian fleet on 29 August 1350.',
  story: {
    cause: 'Edward III took an English fleet to sea off Winchelsea.',
    what: 'On 29 August 1350 he fought Charles de la Cerda’s Castilian ships.',
    consequence: 'The English fleet won the fight. Cerda’s ships were beaten.',
  },
  levels: {
    primary: {
      cause: 'King Edward III commanded the English ships gathered off the southern coast. A Castilian fleet under Charles de la Cerda was the enemy he meant to meet.',
      what: 'The fleets met off Winchelsea on 29 August 1350. Edward’s seamen defeated the Castilian vessels Cerda had brought against them.',
      consequence: 'England kept the victory at sea. The Castilian fleet did not pass that coast unbeaten.',
    },
    secondary: {
      cause: 'Castilian hulls had been seizing English merchantmen while the French war still depended on the sea. Edward III therefore stood in person with a royal squadron off the southern shore of England. Charles de la Cerda led the Castilian ships the king meant to stop. Winchelsea marked the coastal water where that meeting was chosen. The cause is the decision to intercept Cerda rather than leave the passage unchallenged.',
      what: 'Contact came on 29 August 1350, off the port of Winchelsea. English and Castilian crews closed and fought afloat. Edward III’s squadron overcame the ships Cerda commanded. The action stayed on the water, and the day ended with the Castilian force beaten.',
      consequence: 'The English king left the coast with the victory. Cerda’s fleet had failed to carry the day against him. Control of that meeting off Winchelsea passed to England. The Castilian cruise, which had preyed on merchant shipping, was checked in that encounter, and the royal squadron remained the force that had won.',
    },
    university: {
      cause: 'England’s effort in the French war leaned on ships, and Castilian vessels hired into that struggle had been taking English traders at sea. Edward III answered by gathering a fleet and waiting off the southern English coast, near the port of Winchelsea. Opposite him was a Castilian squadron under Charles de la Cerda. The cause of 29 August 1350 is that choice: a king putting his own ships across the path of the Castilian fleet, instead of ignoring the damage those ships had already done to English seaborne trade.',
      what: 'The meeting was a sea fight off Winchelsea. On 29 August 1350 Edward’s English fleet engaged the Castilian ships Cerda commanded. Boarding and close fighting, rather than a battle on shore, decided the exchange. The English squadron prevailed. The Castilian line was defeated in the same water where it had been met, and the king’s fleet was the one still in possession of the fight when it ended.',
      consequence: 'Victory off Winchelsea belonged to Edward III. Charles de la Cerda’s Castilian fleet was beaten and did not break the English squadron. The immediate result was naval: a royal fleet had stopped the Castilian force on the southern coast. Merchant losses already suffered were not undone, yet the encounter itself closed as an English success, with Cerda’s ships the ones that failed to win the day.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Winchelsea',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-winchelsea/',
      publisher: 'British Battles',
    },
  ],
};

const charlesDeLaCerda: EraFigure = {
  id: 'charles_de_la_cerda',
  name: 'Charles de la Cerda',
  role: 'commander',
  country: 'Castile',
  allegiance: 'Castile',
  note: 'British Battles calls him Charles of Spain and Constable of France. Wikipedia names Charles de la Cerda and says he was made constable shortly after the battle. The life keeps the command at Winchelsea.',
  bio: {
    primary: 'Charles de la Cerda commanded the Castilian fleet that Edward III defeated off Winchelsea on 29 August 1350.',
    secondary: 'Cerda led the Castilian squadron which met King Edward III’s English fleet off Winchelsea. The date of that sea fight was 29 August 1350. His ships were the ones the English king defeated. He is the Castilian commander of that losing fleet, off the southern English coast.',
    university: 'Charles de la Cerda is the Castilian captain whose fleet Edward III beat off Winchelsea. On 29 August 1350 he brought those ships against an English squadron the king commanded in person. The fight was at sea, along the southern coast, and it ended in an English victory. Cerda’s part is the command of the Castilian side that failed to win. What the day gives him is that leadership and that defeat, off the port of Winchelsea.',
  },
  sources: winchelsea1350.sources,
};

const winchelsea1350Place: EraLine = {
  id: 'winchelsea_1350_place',
  name: 'Winchelsea',
  from: '1350-08-29',
  to: '1350-08-29',
  domain: 'sea',
  routeKind: 'site',
  mover: 'England',
  summary: 'On 29 August 1350 Edward III’s English fleet defeated Charles de la Cerda’s Castilian fleet off Winchelsea.',
  waypoints: [{ name: 'Winchelsea', lat: 50.9243896, lng: 0.7086362 }],
  sources: winchelsea1350.sources,
};

const winchelsea1350Links: EraLink[] = [
  { lineId: 'winchelsea_1350_place', eventId: 'winchelsea_1350', at: 0 },
];

const kulikovo1380: EraEvent = {
  id: 'kulikovo_1380',
  date: '1380-09-08',
  precision: 'day',
  title: 'Battle of Kulikovo',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Moscow', 'Golden Horde'],
  figures: ['dmitry_donskoy', 'mamai'],
  note: 'Wikipedia places the field in present-day Tula Oblast. Encyclopedia.com places it between the Don and the Nepryadva and does not name that oblast. Troop figures differ and are omitted. Wikipedia says Tokhtamysh burned Moscow. Encyclopedia.com says his army pillaged the city. The shared point is that he took Moscow in 1382.',
  mapNote: 'Kulikovo Field, near the Don, is where Dmitry of Moscow defeated Mamai on 8 September 1380.',
  story: {
    cause: 'Mamai brought a Mongol army to the Don. Dmitry, prince of Moscow, faced him.',
    what: 'On 8 September 1380 they fought at Kulikovo Field. Dmitry’s men won.',
    consequence: 'Mamai was defeated. Moscow grew stronger, yet Horde rule went on.',
  },
  levels: {
    primary: {
      cause: 'Prince Dmitry of Moscow went against Mamai, whose Mongol host had come to the Don. The ground of their meeting was Kulikovo Field, beside that river.',
      what: 'On 8 September 1380 Dmitry’s army defeated Mamai at Kulikovo Field. The victory gave Dmitry the name Donskoy, from the Don.',
      consequence: 'Moscow’s position grew after the day. Mongol lordship was not finished, and in 1382 Tokhtamysh took the city.',
    },
    secondary: {
      cause: 'Mamai, a Mongol lord, brought an army toward the Don while Moscow was pressing its own claims among the Russian lands. Prince Dmitry chose to meet that host rather than yield the field. Kulikovo Field, near the Don and the Nepryadva, was the place fixed for the clash. The cause is Dmitry’s refusal to leave Mamai unanswered on that river ground.',
      what: 'The armies met on 8 September 1380. Dmitry’s Muscovite force broke Mamai’s host at Kulikovo Field, and the defeated commander’s men left the ground. From the Don, Dmitry took the byname Donskoy. The fighting itself is that September victory, not a later campaign.',
      consequence: 'The day strengthened Moscow among the Russian principalities. It did not end Mongol domination. In 1382 Tokhtamysh seized Moscow, and Dmitry had to accept that lord’s authority again. Kulikovo remained a famous win whose political gain did not outlast the Horde’s return.',
    },
    university: {
      cause: 'By 1380 Mamai was the Mongol leader whose army stood near the Don, and Moscow under Prince Dmitry had grown bold enough to face him in the open. Kulikovo Field, set by the Don and the tributary Nepryadva, was where the two hosts would meet. Dmitry’s choice was to fight rather than to pay and withdraw. That decision, and Mamai’s advance to the river, is the cause of the battle on 8 September 1380.',
      what: 'On that September day the Muscovite army and Mamai’s force fought at Kulikovo Field. Dmitry won. Mamai’s soldiers gave way, and the prince who had beaten them beside the Don became known as Donskoy. The Nepryadva, a tributary of the Don, bordered the same ground. The action is Moscow’s field victory over Mamai’s Mongol command on 8 September 1380. Mamai did not keep the field after the clash.',
      consequence: 'Kulikovo lifted Moscow’s standing, yet Mongol overlordship survived the victory. In 1382 Tokhtamysh took Moscow, and Dmitry submitted to him. The battle’s fame rests on the defeat of Mamai and on the name Donskoy, not on an end to Horde power. What remained was a prince stronger in reputation, and a city that still had to answer a Mongol lord. The Don victory had clear limits.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Kulikovo',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/donskoy-dmitry-ivanovich',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const kulikovo1380Place: EraLine = {
  id: 'kulikovo_1380_place',
  name: 'Kulikovo Field',
  from: '1380-09-08',
  to: '1380-09-08',
  domain: 'land',
  routeKind: 'site',
  mover: 'Moscow',
  summary: 'On 8 September 1380 Dmitry of Moscow defeated Mamai on Kulikovo Field near the Don River.',
  waypoints: [{ name: 'Kulikovo Field', lat: 53.646148, lng: 38.6112142 }],
  sources: kulikovo1380.sources,
};

const dmitryDonskoy: EraFigure = {
  id: 'dmitry_donskoy',
  name: 'Dmitry Donskoy',
  role: 'commander',
  country: 'Moscow',
  allegiance: 'Moscow',
  note: 'Wikipedia calls him Grand Prince Dmitry of Moscow and also Dmitri. Encyclopedia.com calls him prince of Moscow and grand prince of Vladimir, and Dmitry Donskoy. The life uses prince of Moscow and Donskoy.',
  story: 'The river fight raised his city’s standing, yet Mongol lordship continued. Tokhtamysh took the city two years later.',
  bio: {
    primary: 'Prince Dmitry of Moscow defeated Mamai at Kulikovo Field on 8 September 1380 and was afterwards called Donskoy.',
    secondary: 'Dmitry ruled in Moscow when he faced Mamai’s Mongol army beside the Don. On 8 September 1380 he won at Kulikovo Field, and the river gave him the name Donskoy. The victory raised Moscow’s standing and did not end Mongol rule. In 1382 Tokhtamysh took the city, and Dmitry had to accept that lord. The life is the prince who beat Mamai and still lived under the Horde.',
    university: 'Dmitry, prince of Moscow, is the commander who chose battle with Mamai near the Don. Kulikovo Field, by that river and the Nepryadva, was where his army won on 8 September 1380. The byname Donskoy records the victory. Moscow stood higher among the Russian lands after the day, yet the Horde’s power returned. Tokhtamysh seized Moscow in 1382, and Dmitry submitted. His life in this war is the win over Mamai, the name taken from the Don, and the later submission that showed the victory had not made Moscow free.',
  },
  sources: kulikovo1380.sources,
};

const mamai: EraFigure = {
  id: 'mamai',
  name: 'Mamai',
  role: 'commander',
  country: 'Golden Horde',
  allegiance: 'Golden Horde',
  note: 'Encyclopedia.com calls him Emir Mamai. Wikipedia calls him a Mongol military commander of the Golden Horde and does not use emir in the battle text. Both give him the army Dmitry defeated.',
  bio: {
    primary: 'Mamai led the Mongol army that Prince Dmitry of Moscow defeated at Kulikovo Field on 8 September 1380.',
    secondary: 'Mamai commanded the Mongol host which met Dmitry near the Don. The fight was at Kulikovo Field on 8 September 1380, and his army was beaten. Dmitry’s victory did not finish Mongol lordship. Tokhtamysh later overcame Mamai’s position and, in 1382, took Moscow. The life is the commander who lost at Kulikovo and did not keep the Horde’s hold by that battle.',
    university: 'Mamai is the Mongol leader whose army Prince Dmitry faced at Kulikovo Field. On 8 September 1380 that host was defeated beside the Don, and the Muscovite prince took the name Donskoy from the victory. Mamai’s defeat on the field did not abolish Mongol power over the Russian lands. Tokhtamysh displaced him and in 1382 seized Moscow, which Dmitry then had to acknowledge. Mamai’s part is the command that lost at Kulikovo, and the collapse of his authority which followed that day.',
  },
  sources: kulikovo1380.sources,
};

const herrings1429: EraEvent = {
  id: 'herrings_1429',
  date: '1429-02',
  precision: 'month',
  title: 'Battle of the Herrings',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France', 'Scotland'],
  figures: ['john_fastolf'],
  note: 'British Battles dates the fight 11 February 1429. History of War dates it 12 February 1429. The card keeps February 1429. British Battles names the Comte de Clermont, Sir John Stewart of Darnley, and Dunois. History of War does not name them. British Battles doubts whether the Rouvray of the fight is Rouvray-Saint-Denis. The Earl of Salisbury is named on the British Battles page as the commander whose army was being supplied.',
  mapNote: 'Rouvray, in France, is where Sir John Fastolf’s convoy of herrings was attacked in February 1429.',
  story: {
    cause: 'Sir John Fastolf led an English convoy of herrings toward Orléans.',
    what: 'In February 1429 French and Scottish troops attacked it at Rouvray.',
    consequence: 'Fastolf’s men held. The attackers were defeated in France.',
  },
  levels: {
    primary: {
      cause: 'An English column under Sir John Fastolf was carrying herrings to the army that was attacking Orléans. The road passed Rouvray, in France.',
      what: 'French and Scottish soldiers struck that convoy at Rouvray in February 1429. Fastolf’s men defended it, and the attack failed.',
      consequence: 'The English convoy was saved. The French and Scottish assault at Rouvray was beaten off.',
    },
    secondary: {
      cause: 'Orléans was under English attack, and the army there needed supplies. Sir John Fastolf commanded a convoy of herrings sent toward that force. The wagons reached the neighbourhood of Rouvray, a place in France on the way. French troops and a Scottish contingent moved to cut the column off before it could finish the journey.',
      what: 'In February 1429 the attackers found the convoy at Rouvray. Fastolf kept his men with the wagons and met the assault there. French and Scottish soldiers pressed the column and were thrown back. The fight is that defence of the herring convoy, not a battle inside Orléans itself.',
      consequence: 'Fastolf’s column survived the attack. The French and Scottish force was defeated at Rouvray, and the herrings were not taken from the English. The supply effort toward the army at Orléans had passed its danger on the road. Rouvray, rather than the city under attack, is where that February clash was decided.',
    },
    university: {
      cause: 'During the English siege of Orléans, supply was as urgent as another assault on the walls. Sir John Fastolf had charge of a convoy carrying herrings for the army engaged there. The route ran by Rouvray in France. A mixed force of French and Scottish soldiers set out to stop those wagons. The cause of the fight is that attempt to cut the food column before it reached the besiegers.',
      what: 'The clash came in February 1429 at Rouvray. Fastolf’s English soldiers stayed with the convoy and resisted. The French and Scottish attack did not break them. Herrings, the load the wagons carried, give the fight its familiar name. What happened is a successful roadside defence, outside the city of Orléans, by the commander who kept the column from being taken. Rouvray stayed the place of the fight.',
      consequence: 'The attackers left Rouvray beaten. Fastolf still had the convoy, and the English army before Orléans was not stripped of that cargo by this action. The result is narrower than the later fate of the siege: a February victory on the road, won by an English escort over French and Scottish troops who had tried to seize the herrings and failed. The herrings stayed in English hands.',
    },
  },
  sources: [
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-the-herrings/',
      publisher: 'British Battles',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_herrings.html',
      publisher: 'History of War',
    },
  ],
};

export const LATE_MEDIEVAL_ROUND28_EVENTS: EraEvent[] = [
  winchelsea1350,
  kulikovo1380,
  herrings1429,
];

export const LATE_MEDIEVAL_ROUND28_FIGURES: EraFigure[] = [
  charlesDeLaCerda,
  dmitryDonskoy,
  mamai,
];

export const LATE_MEDIEVAL_ROUND28_LINES: EraLine[] = [winchelsea1350Place, kulikovo1380Place];

export const LATE_MEDIEVAL_ROUND28_LINKS: EraLink[] = [
  ...winchelsea1350Links,
  { lineId: 'kulikovo_1380_place', eventId: 'kulikovo_1380', at: 0 },
];

const calais1346: EraEvent = {
  id: 'calais_1346',
  date: '1346-09-04',
  precision: 'day',
  title: 'Siege of Calais',
  kind: 'siege',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['edward_iii', 'philip_vi_of_france', 'jean_de_vienne'],
  note: 'Both Wikipedia and British Battles date the siege from 4 September 1346 to 3 August 1347, though British Battles has isolated slips printing September 1347 and 3rd August 1357 in lower paragraphs. Troop and garrison figures diverge across sources and are omitted. British Battles also names Enguerrand de Beaulo and Jean de Fosseux alongside Jean de Vienne, and adds the burghers’ nooses, city keys, and Vienne’s dispatch to England for ransom.',
  mapNote: 'Edward III marched north from Crécy-en-Ponthieu to invest Calais on 4 September 1346, taking the Channel port on 3 August 1347.',
  story: {
    cause: 'After winning at Crécy, Edward III marched north. He wanted Calais as a harbour.',
    what: 'English soldiers surrounded Calais from September 1346. In spring they sealed its sea entry.',
    consequence: 'Philip VI withdrew without fighting. Calais fell on 3 August 1347.',
  },
  levels: {
    primary: {
      cause: 'King Edward III had beaten the French army at Crécy in August 1346. Needing a Channel harbour close to England and Flanders, he marched north to seize Calais.',
      what: 'His army surrounded the walled port on 4 September 1346 while Jean de Vienne defended it. By April 1347 English works closed the harbour entrance and cut off French food.',
      consequence: 'King Philip VI approached in July 1347 but pulled back without giving battle. Starved of supplies, Calais surrendered on 3 August 1347 and stayed English until 1558.',
    },
    secondary: {
      cause: 'Following the Normandy landing of July 1346, the sack of Caen, and the triumph at Crécy on 26 August, Edward III needed a secure continental base. Calais offered a short Channel crossing and stood beside his Flemish allies, so the victorious English column pushed north to invest the town on 4 September 1346.',
      what: 'Strong walls, moats, and stubborn defence under Jean de Vienne defied early English assaults. Philip VI tried to assemble a relief host at Compiègne in October 1346, yet funding failed and the force dispersed. French ships kept victualling the garrison through winter until English fortifications in April 1347 commanded the harbour mouth and starved the town.',
      consequence: 'After Vienne warned in June that provisions had run out, Philip marched north in July 1347 only to retreat before the entrenched English and Flemish lines. On 3 August 1347 Calais capitulated. Six leading burghers gave themselves up before Queen Philippa begged for their lives; the French residents were expelled, English settlers arrived, and England held Calais until 1558.',
    },
    university: {
      cause: 'Edward III’s chevauchée through northern France in summer 1346 had devastated Normandy, taken Caen, and broken Philip VI’s royal host at Crécy on 26 August, yet raiding alone gave England no permanent bridgehead on the northern coast. Within days of that victory, the English crown pivoted toward Calais—a fortified harbour far closer to English ports than Normandy and directly adjacent to Flanders, whose towns supported Edward against the Valois monarchy. The besieging force reached the perimeter on 4 September 1346 to open an eleven-month blockade.',
      what: 'Calais’s defensive ring of double ditches, masonry walls, and surrounding wetlands frustrated direct escalade and mining, while Jean de Vienne kept the garrison firm. On the French side, financial exhaustion and competing emergencies wrecked Philip VI’s initial October muster at Compiègne, leaving the relief effort paralysed through winter while maritime convoys still slipped into port. The decisive shift arrived in April 1347, when English engineers fortified the spit guarding the seaward approach, sealing the anchorage against resupply. By late June Vienne reported utter famine, and although Philip brought a fresh field army northward in July, the entrenched Anglo-Flemish cordon deterred an assault and forced a French withdrawal.',
      consequence: 'Abandoned by its king, Calais capitulated on 3 August 1347. Edward demanded harsh submission from six prominent townsmen whom he meant to execute, before yielding to Queen Philippa’s pleas to spare their lives. Most French inhabitants were evicted and replaced by English settlers and merchants as the crown made Calais an English stronghold. The conquest gave England a fortified continental harbour and military entry point that endured throughout the Hundred Years’ War and beyond, remaining under the English crown until French forces finally recovered the port in 1558.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Calais_(1346%E2%80%931347)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/siege-of-calais/',
      publisher: 'British Battles',
    },
  ],
};

const jeanDeVienne: EraFigure = {
  id: 'jean_de_vienne',
  name: 'Jean de Vienne',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'British Battles describes Jean de Vienne as a Burgundian knight who shared initial command with Enguerrand de Beaulo and was later sent to England for ransom. Wikipedia notes his experienced command of the Calais garrison and his 25 June 1347 letter to Philip VI.',
  bio: {
    primary: 'Jean de Vienne commanded the French garrison that held Calais against King Edward III from September 1346 until famine forced surrender on 3 August 1347.',
    secondary: 'An experienced captain in French service, Jean de Vienne took charge of defending Calais when Edward III’s victorious army invested the port on 4 September 1346. He held the fortified town through eleven months of bombardment and blockade, writing to King Philip VI in June 1347 once every provision was exhausted, before negotiating the city’s capitulation on 3 August.',
    university: 'Jean de Vienne led the French garrison inside Calais during the eleven-month English siege of 1346–1347. Relying on the port’s walls, moats, and winter resupply by sea, he repulsed repeated English attempts to storm the perimeter after Edward III arrived on 4 September 1346. Once English harbour fortifications cut off maritime relief in April 1347, Vienne kept the town standing until late June, when he informed King Philip VI that no food remained. After the French relief army marched away without fighting, Vienne negotiated the town’s surrender on 3 August 1347.',
  },
  sources: calais1346.sources,
};

const crecyCalais1346: EraLine = {
  id: 'crecy_calais_1346',
  name: 'Crécy to Calais',
  from: '1346-08-26',
  to: '1346-09-04',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'After defeating Philip VI at Crécy on 26 August 1346, Edward III marched his English army north to besiege Calais on 4 September 1346.',
  waypoints: [
    { name: 'Crécy-en-Ponthieu', lat: 50.2521463, lng: 1.8840662 },
    { name: 'Calais', lat: 50.9524769, lng: 1.8538446 },
  ],
  sources: calais1346.sources,
};

const crecyCalais1346Links: EraLink[] = [
  { lineId: 'crecy_calais_1346', eventId: 'calais_1346', at: 0 },
  { lineId: 'crecy_calais_1346', eventId: 'calais_1346', at: 1 },
];

const vitkovHill1420: EraEvent = {
  id: 'vitkov_hill_1420',
  date: '1420-07',
  precision: 'month',
  title: 'Battle of Vítkov Hill',
  kind: 'battle',
  fronts: ['german_lands', 'eastern_europe'],
  countries: ['Bohemia', 'Holy Roman Empire'],
  figures: ['jan_zizka', 'sigismund'],
  note: 'Wikipedia’s header and Warfare History Network date the main assault on Vítkov Hill to 14 July 1420, whereas Wikipedia’s narrative text dates the crusaders’ crossing of the Vltava to 13 July, and Encyclopedia.com gives 1420. The event keeps July 1420. Žižka’s arrival in Prague is dated 21 May in Warfare History Network and 22 May in Wikipedia. Army strengths vary widely (Warfare History Network prints 80,000 crusaders; Wikipedia cites a modern estimate around 8,000) and are omitted. Wikipedia records that Vítkov Hill was later named Žižkov in honour of Jan Žižka.',
  mapNote: 'Vítkov Hill stood on the eastern edge of Prague, where Jan Žižka’s Hussites broke King Sigismund’s crusader assault in July 1420.',
  story: {
    cause: 'King Sigismund marched crusaders to take Prague. Jan Žižka fortified Vítkov Hill.',
    what: 'In July 1420 horsemen charged the ridge. Hussite defenders and a flank attack broke them.',
    consequence: 'The knights fled downhill in panic. Sigismund’s siege of Prague collapsed.',
  },
  levels: {
    primary: {
      cause: 'After Pope Martin V proclaimed a crusade against Bohemian Hussites in 1420, King Sigismund besieged Prague. Jan Žižka fortified Vítkov Hill east of the city.',
      what: 'In July 1420 crusader cavalry attacked the narrow ridge. Hussite defenders held firm until a flank counter-attack from Prague threw the horsemen back.',
      consequence: 'Panicking riders streamed downhill toward the Vltava River. The defeat shattered the crusader siege and forced Sigismund to abandon his assault on Prague.',
    },
    secondary: {
      cause: 'Following the execution of reformer Jan Hus and the death of Bohemia’s King Wenceslas in 1419, his brother Sigismund sought the Bohemian throne by arms. In March 1420 Pope Martin V authorised an anti-Hussite crusade. Entering Prague in May, Jan Žižka seized Vítkov Hill, whose crest commanded the eastern approaches to the Hussite-held New Town.',
      what: 'Sigismund’s crusading host surrounded Prague in June 1420 and needed the ridge to tighten its blockade. When heavy cavalry assaulted the timber-and-earth defences in July, the cramped hilltop prevented the knights from using their superior numbers. Žižka’s garrison resisted until reinforcements striking from the flank and the New Town caught the attackers in disorder.',
      consequence: 'Unable to rally on the steep slopes, the mounted crusaders broke and fled downhill toward the Vltava River. With Vítkov Hill still firmly in Hussite hands, the besiegers could neither isolate nor starve the capital. The crusading army soon dissolved, compelling Sigismund to withdraw from Prague and leaving Bohemia’s chief city secure.',
    },
    university: {
      cause: 'The burning of Jan Hus at Constance and the death of King Wenceslas in August 1419 plunged Bohemia into religious and dynastic war. Wenceslas’s brother Sigismund, ruler of Hungary and the Empire, prepared to claim the Bohemian crown by conquest, backed in March 1420 by Pope Martin V’s bull calling a crusade against the Hussites. Facing encirclement, Prague’s defenders summoned Jan Žižka, who marched into the capital in May and immediately strengthened Vítkov Hill—a narrow eminence east of the walled New Town that controlled the approaches vital to maintaining the city’s external communications.',
      what: 'Once Sigismund’s multinational crusading host invested Prague in June 1420, reducing Vítkov Hill became essential to closing the ring around the New Town. In July a substantial cavalry force drove against the hilltop palisades and tower, yet the constricted crest channelled the horsemen into a tight frontage where numerical superiority counted for little against determined infantry armed with flails and early firearms. Before the defenders could be overwhelmed, a sudden flanking counter-stroke combined with a sortie from the New Town struck the crowded riders, turning the stalled assault into a sudden rout across the steep slopes.',
      consequence: 'Knights and men-at-arms tumbled back downhill toward the Vltava River in confusion, breaking the tactical cohesion of the entire blockade. Holding Vítkov Hill kept the eastern roads into Prague open, ending any prospect of starving the capital into submission. Disheartened and divided, the crusading coalition disintegrated; Sigismund withdrew from Prague, and Žižka’s victory established the military credibility of the Hussite movement against imperial and knightly armies across Bohemia.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_V%C3%ADtkov_Hill',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/soldiers-hussite-jan-zizka/',
      publisher: 'Warfare History Network',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/jan-zizka',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const janZizka: EraFigure = {
  id: 'jan_zizka',
  name: 'Jan Žižka',
  role: 'commander',
  country: 'Bohemia',
  allegiance: 'Hussites',
  note: 'Warfare History Network and Encyclopedia.com both record that Žižka pioneered wagon-fort tactics at Sudoměř in 1420, later lost his remaining eye during fighting in 1421, and died in 1424. Both English texts often spell his name John Zizka or Jan Zizka.',
  story: 'He fortified the height above the capital. Besieging horse were driven off that July.',
  bio: {
    primary: 'Jan Žižka was the Bohemian commander who led Hussite forces against King Sigismund’s crusaders and won the defence of Vítkov Hill outside Prague in July 1420.',
    secondary: 'A seasoned Bohemian soldier who joined the radical Hussites after King Wenceslas’s death in 1419, Jan Žižka forged peasant and townspeople levies into a formidable force using fortified war wagons and firearms. In May 1420 he brought troops to defend Prague, fortified Vítkov Hill, and in July defeated Sigismund’s crusader cavalry there, forcing the besiegers to give up the capital.',
    university: 'Jan Žižka emerged as the foremost Hussite general after Bohemia rose in revolt following the death of King Wenceslas in 1419. Having demonstrated the defensive power of chained war wagons against mounted knights at Sudoměř early in 1420, he answered Prague’s call in May to meet the imperial crusade led by King Sigismund. Recognising that Vítkov Hill guarded the New Town’s eastern approaches, Žižka entrenched the ridge and in July 1420 orchestrated the repulse and flank rout of Sigismund’s horsemen. Even after losing his sight completely in 1421, he continued to outmanoeuvre imperial armies until his death in 1424.',
  },
  sources: vitkovHill1420.sources,
};

const sigismund: EraFigure = {
  id: 'sigismund',
  name: 'Sigismund',
  role: 'ruler',
  country: 'Holy Roman Empire',
  allegiance: 'Holy Roman Empire',
  note: 'Wikipedia calls him King Sigismund and Emperor Sigismund in the same article; Warfare History Network calls him Holy Roman Emperor Sigismund, king of the Germans, Hungarians, and Romans, noting he claimed Bohemia after his brother Wenceslas died in 1419.',
  bio: {
    primary: 'Sigismund claimed the Bohemian crown after his brother King Wenceslas died in 1419 and led the 1420 crusade defeated by Jan Žižka at Vítkov Hill outside Prague.',
    secondary: 'Brother of Bohemia’s King Wenceslas and already ruler of Hungary and the German realm, Sigismund sought to claim Bohemia by force after Wenceslas died in 1419. Backed by Pope Martin V’s March 1420 crusading bull, he brought a large army against Prague that summer, only to see his cavalry routed at Vítkov Hill in July and his siege collapse.',
    university: 'Sigismund of Luxembourg, ruler of Hungary and king of the Romans before later becoming Holy Roman Emperor, claimed the Bohemian throne upon the death of his brother Wenceslas in 1419. Widely blamed by Czech reformers for the burning of Jan Hus at Constance, he relied on papal backing—secured in March 1420 through Pope Martin V’s crusading bull—to bring a multinational army into Bohemia. Investing Prague in June 1420, Sigismund ordered the July cavalry assault on Vítkov Hill to seal off the New Town; when Jan Žižka’s defenders broke that attack, Sigismund’s crusading host fell apart and he was forced to withdraw from the capital.',
  },
  sources: vitkovHill1420.sources,
};

const vitkovHill1420Place: EraLine = {
  id: 'vitkov_hill_1420_place',
  name: 'Prague to Kutná Hora',
  from: '1420-07',
  to: '1420-07',
  domain: 'land',
  routeKind: 'march',
  mover: 'Holy Roman Empire',
  summary: 'After Jan Žižka’s Hussites repulsed his crusader assault on Vítkov Hill at Prague in July 1420, King Sigismund withdrew to Kutná Hora.',
  waypoints: [
    { name: 'Prague', lat: 50.0874654, lng: 14.4212535 },
    { name: 'Kutná Hora', lat: 49.9486561, lng: 15.2681123 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_V%C3%ADtkov_Hill',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://bellum.cz/en/battles-of-vitkov-hill-and-vysehrad.html',
      publisher: 'Bellum.cz',
    },
  ],
};

const vitkovHill1420Links: EraLink[] = [
  { lineId: 'vitkov_hill_1420_place', eventId: 'vitkov_hill_1420', at: 0 },
  { lineId: 'vitkov_hill_1420_place', eventId: 'vitkov_hill_1420', at: 1 },
];

const belgrade1456: EraEvent = {
  id: 'belgrade_1456',
  date: '1456-07-22',
  precision: 'day',
  title: 'Siege of Belgrade',
  kind: 'siege',
  fronts: ['danube', 'balkans'],
  countries: ['Hungary', 'Ottoman Empire'],
  figures: ['john_hunyadi', 'mehmed_ii', 'john_of_capistrano', 'michael_szilagyi'],
  note: 'Wikipedia dates the siege 4–22 July 1456 and History Today dates the Ottoman repulse to 22 July 1456; HistoryNet agrees on 14 July for the Danube river battle and 21 July for the night assault, while placing the final crusader sortie on the day after the morning of 22 July. Estimates of Ottoman strength range from 30,000 to over 100,000 across the sources, and casualty figures likewise conflict, so none is printed in reader prose. HistoryNet spells the leaders Mehmet II and Mihaly Szilagyi, and notes that John of Capistrano died two months after Hunyadi.',
  mapNote: 'Belgrade, on the Danube, is the Hungarian border fortress where John Hunyadi and his allies repulsed Sultan Mehmed II on 22 July 1456.',
  story: {
    cause: 'After taking Constantinople, Sultan Mehmed II marched against Belgrade. John Hunyadi rushed to defend it.',
    what: 'Hunyadi broke the Danube blockade on 14 July 1456. Defenders repelled a fierce Ottoman assault.',
    consequence: 'A crusader counter-attack routed Mehmed’s camp. Ottoman expansion into Hungary paused for decades.',
  },
  levels: {
    primary: {
      cause: 'In July 1456 Ottoman Sultan Mehmed II besieged Belgrade, Hungary’s chief Danube fortress. Michael Szilágyi held the walls while John Hunyadi and John of Capistrano hurried to relieve him.',
      what: 'On 14 July Hunyadi smashed the Ottoman river blockade to reinforce the citadel. Defenders threw back Mehmed’s great assault on 21 July, and crusaders then stormed the Turkish camp.',
      consequence: 'Wounded in the fighting, Mehmed II lifted the siege on 22 July 1456 and retreated. Hunyadi died of plague on 11 August, yet Hungary stayed free of major Ottoman invasion for seventy years.',
    },
    secondary: {
      cause: 'Three years after capturing Constantinople in 1453 and campaigning through Serbia in 1454 and 1455, Sultan Mehmed II advanced north in July 1456 to seize Belgrade, the fortified Danube stronghold blocking the road into Hungary. Inside stood a garrison led by Michael Szilágyi, while John Hunyadi gathered a relief army joined by peasant crusaders whom the Franciscan friar John of Capistrano had rallied.',
      what: 'Ottoman ships sealed the Danube while heavy siege guns battered Belgrade’s outer masonry. On 14 July 1456 Hunyadi’s river flotilla shattered that blockade, pouring fresh troops and provisions into the fortress. When Janissaries stormed the ruined walls on 21 July and pushed into the lower town, Hunyadi’s defenders trapped and slaughtered them. Crusader units then surged outside toward the Ottoman lines, sparking a general counter-attack led by Capistrano and Hunyadi.',
      consequence: 'Taken off guard, the Ottoman army broke in panic, and Mehmed II himself suffered a serious wound before retreating under darkness. The repulse of 22 July 1456 halted major Ottoman advances into Hungary for roughly seventy years and was celebrated across Christendom. Triumph quickly turned to mourning when plague struck the victorious camp and claimed John Hunyadi on 11 August 1456.',
    },
    university: {
      cause: 'Having conquered Constantinople in May 1453 and subdued Serbian strongholds across 1454 and 1455, Sultan Mehmed II targeted Belgrade—then Hungarian Nándorfehérvár—as the indispensable river bastion guarding the Danube frontier and the route toward Buda. In July 1456 his army deployed heavy artillery and a Danube flotilla to isolate the fortress. Facing royal paralysis in Hungary, John Hunyadi strengthened the garrison under his brother-in-law Michael Szilágyi and assembled a field force supplemented by thousands of peasant volunteers inspired by Pope Calixtus III’s envoy, the Franciscan preacher John of Capistrano.',
      what: 'The siege turned first on the water. On 14 July 1456 Hunyadi’s river craft broke the chained Ottoman vessels blocking the Danube, reopening supply and bringing reinforcements straight into the citadel. Continuous Ottoman bombardment nevertheless reduced parts of the perimeter to rubble, and on 21 July Mehmed unleashed an all-out assault spearheaded by his Janissaries. As Turkish troops penetrated the lower city, Hunyadi’s defenders cut them off with fire and fierce street fighting, clearing the interior. Soon afterwards, irregular crusaders skirmishing beyond the broken ramparts escalated into an unplanned general advance that Capistrano and Hunyadi drove straight into the Ottoman camp.',
      consequence: 'Thrown into sudden confusion, the besieging host fled, leaving artillery and baggage behind while the wounded sultan withdrew from the Danube frontier. The victory of 22 July 1456 reverberated through Europe, marked by papal thanksgiving and the noon ringing of church bells, and it stalled Ottoman expansion into the Kingdom of Hungary for some seventy years. Neither its chief architect nor its preacher long survived the campaign: plague swept the fortress environs, killing John Hunyadi on 11 August 1456 and leaving Hungary without its most formidable frontier commander.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Belgrade_(1456)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://historynet.com/ottoman-hungarian-wars-siege-of-belgrade-in-1456/',
      publisher: 'HistoryNet',
    },
    {
      url: 'https://www.historytoday.com/archive/ottomans-defeated-belgrade',
      publisher: 'History Today',
    },
  ],
};

const johnOfCapistrano: EraFigure = {
  id: 'john_of_capistrano',
  name: 'John of Capistrano',
  role: 'commander',
  country: 'Hungary',
  allegiance: 'Hungary',
  note: 'Wikipedia also gives his Italian name Giovanni da Capistrano. HistoryNet notes he died two months after John Hunyadi, and both pages record him shouting ‘The Lord who made the beginning will take care of the finish!’ as he led crusaders toward the Ottoman camp.',
  bio: {
    primary: 'John of Capistrano was the Franciscan friar who preached a crusade in Hungary and led peasant volunteers beside John Hunyadi during the defence of Belgrade in July 1456.',
    secondary: 'Sent to Hungary by the papacy as Sultan Mehmed II threatened the Danube frontier, the Franciscan preacher John of Capistrano roused thousands of peasants and commoners to take the cross and march to Belgrade in July 1456. After Ottoman assaults failed, he first tried to recall skirmishing crusaders outside the walls before leading them forward against the Ottoman lines.',
    university: 'John of Capistrano, an Italian Franciscan friar dispatched to Hungary by the papacy, became the spiritual mobiliser of the 1456 relief campaign for Belgrade. Where magnates hesitated to muster troops against Sultan Mehmed II, Capistrano’s preaching drew thousands of lightly armed peasants and townsmen into a crusading host that reached the Danube alongside John Hunyadi’s regulars. When eager crusaders crept beyond Belgrade’s ruined ramparts after the repulse of the Janissaries and refused recall, Capistrano placed himself at their head, driving a charge into the Ottoman camp that helped turn the siege into a decisive rout.',
  },
  sources: belgrade1456.sources,
};

const michaelSzilagyi: EraFigure = {
  id: 'michael_szilagyi',
  name: 'Michael Szilágyi',
  role: 'commander',
  country: 'Hungary',
  allegiance: 'Hungary',
  note: 'Wikipedia names him Michael Szilágyi and Mihály Szilágyi, giving his garrison 5,000–7,000 men. HistoryNet spells him Mihaly Szilagyi and puts the garrison at 6,000 troops. Both identify him as John Hunyadi’s brother-in-law and commander of Belgrade.',
  bio: {
    primary: 'Michael Szilágyi, brother-in-law of John Hunyadi, commanded the Hungarian garrison that defended Belgrade against Sultan Mehmed II’s siege in July 1456.',
    secondary: 'Brother-in-law to Hungarian war leader John Hunyadi, Michael Szilágyi was entrusted with holding the fortress of Belgrade when Sultan Mehmed II’s army arrived in July 1456. Commanding the outnumbered city garrison before relief arrived, he sustained the initial defence under Ottoman bombardment until Hunyadi broke the Danube blockade and brought reinforcements inside.',
    university: 'Michael Szilágyi, a Hungarian nobleman and brother-in-law of Captain-General John Hunyadi, held direct command of Belgrade’s garrison when Ottoman Sultan Mehmed II opened his siege in July 1456. Because Mehmed’s army reached the Danube fortress ahead of Hungarian expectations, Szilágyi had to hold the perimeter with a modest defending force against heavy artillery and encirclement until Hunyadi and John of Capistrano reached the river. His steady defence kept Belgrade standing long enough for Hunyadi’s flotilla to shatter the Turkish naval blockade on 14 July and turn the battle inside the city walls.',
  },
  sources: belgrade1456.sources,
};

const belgrade1456Place: EraLine = {
  id: 'belgrade_1456_place',
  name: 'Belgrade',
  from: '1456-07-22',
  to: '1456-07-22',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ottoman Empire',
  summary: 'On 22 July 1456 John Hunyadi’s Hungarian defenders and crusaders repulsed Sultan Mehmed II’s Ottoman besiegers at Belgrade.',
  waypoints: [
    { name: 'Belgrade', lat: 44.8153318, lng: 20.4456588 },
  ],
  sources: belgrade1456.sources,
};

const belgrade1456Links: EraLink[] = [
  { lineId: 'belgrade_1456_place', eventId: 'belgrade_1456', at: 0 },
];

export const LATE_MEDIEVAL_ROUND29_EVENTS: EraEvent[] = [
  calais1346,
  vitkovHill1420,
  belgrade1456,
];

export const LATE_MEDIEVAL_ROUND29_FIGURES: EraFigure[] = [
  jeanDeVienne,
  janZizka,
  sigismund,
  johnOfCapistrano,
  michaelSzilagyi,
];

export const LATE_MEDIEVAL_ROUND29_LINES: EraLine[] = [
  crecyCalais1346,
  vitkovHill1420Place,
  belgrade1456Place,
];

export const LATE_MEDIEVAL_ROUND29_LINKS: EraLink[] = [
  ...crecyCalais1346Links,
  ...vitkovHill1420Links,
  ...belgrade1456Links,
];

const auberoche1345: EraEvent = {
  id: 'auberoche_1345',
  date: '1345-10-21',
  precision: 'day',
  title: 'Battle of Auberoche',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['England', 'France'],
  figures: ['henry_earl_of_derby', 'louis_of_poitiers'],
  note: 'Wikipedia dates the fight 21 October 1345 at the village of Auberoche near Périgueux and says Louis of Poitiers died of his wounds. British Battles dates it 21 October 1345, calls the place Auberoche Castle in Périgord, and says he was wounded and captured but died soon after. Troop figures of 400 men-at-arms, 800 archers and about 7,000 French are shared. British Battles alone names the village of Le Change.',
  mapNote: 'Auberoche, near Périgueux, is the castle where Henry, Earl of Derby, broke the French siege on 21 October 1345.',
  story: {
    cause: 'Louis of Poitiers besieged the castle of Auberoche. Henry, Earl of Derby, marched to relieve it.',
    what: 'On 21 October 1345 Derby’s column struck the French camp. The besiegers were driven away.',
    consequence: 'Auberoche stayed with the English side. Louis of Poitiers died of his wounds.',
  },
  levels: {
    primary: {
      cause: 'In the Gascon fighting of 1345, Louis of Poitiers brought a French army against the castle of Auberoche, near Périgueux.',
      what: 'Henry, Earl of Derby, attacked that army on 21 October 1345 with men-at-arms and archers. The French camp was overrun.',
      consequence: 'The siege ended in an English and Gascon victory. Poitiers was wounded in the fight and died soon afterwards.',
    },
    secondary: {
      cause: 'French commanders in Périgord were trying to take back castles held for England. Louis of Poitiers led a field army to Auberoche, near Périgueux, and opened a siege of its English and Gascon garrison before any relief could reach the walls.',
      what: 'Henry, Earl of Derby, came against that camp on 21 October 1345 with 400 men-at-arms and 800 archers. The assault broke the much larger French host, put at about 7,000 men, and cleared the ground around the castle. The garrison inside was no longer cut off.',
      consequence: 'The blockade was lifted. Louis of Poitiers, wounded in the action, died soon afterwards, and viscounts and barons from his army were taken prisoner. French plans to reduce other Gascon-held castles were dropped. Derby’s soldiers kept the castle that day.',
    },
    university: {
      cause: 'By autumn 1345 the English war in south-western France turned on whether small mounted columns could keep Gascon castles from a French recovery. Périgueux and the roads around it were the local prize. Louis of Poitiers therefore settled a substantial royal army on Auberoche, a castle a few miles from that city, and began a siege meant to starve the garrison out before help could arrive.',
      what: 'Henry, Earl of Derby, the English captain in Gascony, answered with 400 men-at-arms and 800 archers. On 21 October 1345 he struck the besieging host, reckoned at about 7,000, while it lay in the valley beside the castle. Surprise and the narrow ground did the work: the French array collapsed, and the men who had been conducting the blockade were driven off the position they had occupied.',
      consequence: 'Auberoche remained in English and Gascon hands, and the wider French design of reducing neighbouring garrisons was abandoned. Louis of Poitiers did not outlive the defeat: he was wounded in the fighting and died soon afterwards. Among those taken were viscounts and barons. The day left Derby free to press the war in Périgord without that field army in his path, and the castle garrison was no longer surrounded.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Auberoche',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-auberoche/',
      publisher: 'British Battles',
    },
  ],
};

const henryEarlOfDerby: EraFigure = {
  id: 'henry_earl_of_derby',
  name: 'Henry, Earl of Derby',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'British Battles calls him Henry of Lancaster, Earl of Derby, and later Duke of Lancaster. Wikipedia’s battle narrative calls him Henry, Earl of Derby, and a caption names Henry of Grosmont, 1st Duke of Lancaster. The life uses the title both pages give him at the battle.',
  bio: {
    primary: 'Henry, Earl of Derby, led the English and Gascon soldiers who defeated Louis of Poitiers at Auberoche on 21 October 1345.',
    secondary: 'Henry, Earl of Derby, was the English commander in Gascony when Louis of Poitiers besieged Auberoche, near Périgueux. On 21 October 1345 he brought 400 men-at-arms and 800 archers against that French army and drove it from the castle. The victory lifted the siege.',
    university: 'Henry, Earl of Derby, commanded the English and Gascon column that broke the French siege of Auberoche on 21 October 1345. Facing Louis of Poitiers outside the castle near Périgueux, he attacked with 400 men-at-arms and 800 archers and scattered a host put at about 7,000. The castle stayed in his side’s hands, the French field army ceased to threaten the neighbouring garrisons, and Poitiers, wounded that day, died soon afterwards.',
  },
  sources: auberoche1345.sources,
};

const louisOfPoitiers: EraFigure = {
  id: 'louis_of_poitiers',
  name: 'Louis of Poitiers',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia says he died of his wounds. British Battles says he was wounded and captured, but died soon after the battle.',
  bio: {
    primary: 'Louis of Poitiers commanded the French army defeated by Henry, Earl of Derby, at Auberoche on 21 October 1345, and died of wounds soon afterwards.',
    secondary: 'Louis of Poitiers led the French army that besieged the castle of Auberoche, near Périgueux, in October 1345. Henry, Earl of Derby, broke that siege on 21 October. Poitiers was wounded in the fighting and died soon after the battle, while viscounts and barons from his army were taken.',
    university: 'Louis of Poitiers was the French commander who brought a field army, put at about 7,000, against the English and Gascon garrison of Auberoche, near Périgueux. On 21 October 1345 Henry, Earl of Derby, attacked the siege camp with 400 men-at-arms and 800 archers and drove it off. Poitiers was wounded in that defeat and died soon afterwards. The blockade ended with him, and the French attempt on the neighbouring castles was given up.',
  },
  sources: auberoche1345.sources,
};

const cocherel1364: EraEvent = {
  id: 'cocherel_1364',
  date: '1364-05-16',
  precision: 'day',
  title: 'Battle of Cocherel',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Navarre', 'England'],
  figures: ['bertrand_du_guesclin', 'jean_de_grailly'],
  note: 'Wikipedia and British Battles date the battle 16 May 1364 and name Cocherel, with Jean de Grailly, the Captal de Buch, captured by Bertrand du Guesclin’s army. English Wikipedia locates it near Houlbec-Cocherel in the Eure. French Wikipedia locates it near Hardencourt-Cocherel. British Battles says the village of Cocherel in Normandy, at a crossing of the River Eure on the road from Évreux to Paris, and does not choose between those communes. Troop figures differ and are omitted. British Battles spells the French captain du Guescelin.',
  mapNote: 'Cocherel is where Bertrand du Guesclin’s French army captured the Captal de Buch on 16 May 1364.',
  story: {
    cause: 'The Captal de Buch led Charles of Navarre’s army. Bertrand du Guesclin led the French.',
    what: 'They fought at Cocherel on 16 May 1364. Du Guesclin’s men won the field.',
    consequence: 'The Captal de Buch was captured. Navarre’s army lost its commander.',
  },
  levels: {
    primary: {
      cause: 'Jean de Grailly, the Captal de Buch, commanded an army raised for Charles of Navarre. Bertrand du Guesclin commanded the French army sent against him.',
      what: 'The two forces met at Cocherel on 16 May 1364. A French reserve struck the Navarrese flank after they left their hill, and du Guesclin’s side won.',
      consequence: 'The Captal de Buch was wounded and captured. The victory at Cocherel belonged to the French crown.',
    },
    secondary: {
      cause: 'Charles of Navarre was contesting French royal authority while King John II was in English hands. His field commander was the Gascon captain Jean de Grailly, called the Captal de Buch. King Charles V’s army in reply was led by Bertrand du Guesclin.',
      what: 'On 16 May 1364 the armies fought at Cocherel. French troops drew the Navarrese down from their defensive hill, and a reserve then struck them in the flank. The move turned the fight, and du Guesclin’s men carried the day.',
      consequence: 'Jean de Grailly was wounded and taken prisoner. With the Captal captured, Charles of Navarre’s army at Cocherel was beaten, and the French crown kept the advantage won on that ground. The Gascon captain who had held the hill was no longer free to rally his men.',
    },
    university: {
      cause: 'The French succession struggle of the 1360s had left Charles of Navarre holding claims and garrisons while King John II remained an English prisoner. Charles V, acting for the crown, needed a field victory against the Navarrese captains. Command of the royal army went to Bertrand du Guesclin. Opposite him stood Jean de Grailly, the Captal de Buch, a Gascon leader in Navarrese service, with English and Gascon soldiers in his ranks.',
      what: 'The meeting came at Cocherel on 16 May 1364. Grailly’s men began on a hill, in the defensive posture long used by English archers and men-at-arms. Du Guesclin’s troops then drew them down by a withdrawal. Once the Navarrese had left the high ground, a French reserve swung into their flank. That blow decided the engagement, and the royal army held the field when the hillside stand collapsed.',
      consequence: 'The Captal de Buch stayed with a small company until he was wounded and captured. His loss left the Navarrese force without its commander, and the fight ended as a French victory. Cocherel did not end every quarrel between Charles of Navarre and the crown, but it stopped this army and confirmed du Guesclin’s reputation as the captain who could beat a defensive hillside position.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Cocherel',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/one-hundred-years-war/battle-of-cocherel/',
      publisher: 'British Battles',
    },
  ],
};

const jeanDeGrailly: EraFigure = {
  id: 'jean_de_grailly',
  name: 'Jean de Grailly',
  role: 'commander',
  country: 'Navarre',
  allegiance: 'Navarre',
  note: 'Wikipedia calls him Jean de Grailly and Jean III de Grailly, Captal de Buch. British Battles calls him Jean III de Grailly, the Captal de Buch. Both say he was captured at Cocherel on 16 May 1364.',
  bio: {
    primary: 'Jean de Grailly, the Captal de Buch, commanded Charles of Navarre’s army at Cocherel on 16 May 1364, where Bertrand du Guesclin defeated and captured him.',
    secondary: 'Jean de Grailly, a Gascon captain known as the Captal de Buch, led the army of Charles of Navarre against Bertrand du Guesclin. At Cocherel on 16 May 1364 the French drew his men off their hill and struck their flank. Grailly was wounded and taken, and his army was beaten.',
    university: 'Jean de Grailly, the Captal de Buch, was the Gascon commander of the Navarrese army that met Bertrand du Guesclin at Cocherel on 16 May 1364. He opened the day on a hill with English and Gascon troops. When the French withdrawal pulled his line downhill, a reserve struck the flank and the position collapsed. Grailly remained until he was wounded and captured, and the victory went to du Guesclin and the French crown.',
  },
  sources: cocherel1364.sources,
};

const bramham1408: EraEvent = {
  id: 'bramham_1408',
  date: '1408-02',
  precision: 'month',
  title: 'Battle of Bramham Moor',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_rokeby', 'earl_of_northumberland_1402', 'henry_iv'],
  note: 'Wikipedia and History of War date the battle 19 February 1408. Encyclopedia.com, in the Oxford Companion to British History, dates it 20 February 1408. The card keeps February 1408. Wikipedia places Bramham Moor south of Wetherby; Encyclopedia.com says near Wetherby. Both name Sir Thomas Rokeby, sheriff of Yorkshire, and the death of Henry Percy, Earl of Northumberland. History of War names the sheriff of York and the death, and titles the article Bramham Moor, but does not name Rokeby or Wetherby. Baron Bardolf and a march toward York are on the Wikipedia page only. A march to Thirsk is on the Encyclopedia.com page only.',
  mapNote: 'Bramham, near Wetherby, is the village by the moor where Sir Thomas Rokeby’s force killed the Earl of Northumberland in February 1408.',
  story: {
    cause: 'The Earl of Northumberland rebelled again against Henry IV. He came south into Yorkshire.',
    what: 'In February 1408 Sir Thomas Rokeby met him at Bramham Moor. The rebel army was beaten.',
    consequence: 'Northumberland was killed on the field. The rising in the north ended there.',
  },
  levels: {
    primary: {
      cause: 'Henry Percy, Earl of Northumberland, rose against King Henry IV again in 1408, after his son Hotspur had been killed at Shrewsbury in 1403.',
      what: 'Sir Thomas Rokeby, sheriff of Yorkshire, met the rebels at Bramham Moor, near Wetherby, in February 1408. The sheriff’s force defeated them.',
      consequence: 'Northumberland was killed in the defeat. The Percy challenge to Henry IV, renewed after Shrewsbury, ended on that moor.',
    },
    secondary: {
      cause: 'The Earl of Northumberland had survived the collapse of his son Hotspur’s revolt at Shrewsbury in 1403. In 1408 he raised rebellion against Henry IV once more and brought a following south into Yorkshire, where local support proved thin and few fresh allies joined him.',
      what: 'Sir Thomas Rokeby, sheriff of Yorkshire, gathered levies and met Northumberland at Bramham Moor, near Wetherby, in February 1408. The sheriff’s men defeated the rebel company on the moor and would not let the column pass any further south at all.',
      consequence: 'Northumberland died in the rout. With his death, the Percy rising that had troubled Henry IV since the years after Shrewsbury lost its leader, and the crown’s side held Yorkshire. That earl did not take the field again. His rising was over.',
    },
    university: {
      cause: 'Henry Percy, Earl of Northumberland, had backed Henry IV and then turned against him. In 1403 his son Hotspur was killed when a rebel army failed at Shrewsbury, and Northumberland himself escaped that disaster. In 1408 he tried once more, gathering a following and moving south into Yorkshire in the hope of raising the country against the king. The season and the lack of allies left him with only a small company.',
      what: 'The answer was local rather than a great royal host. Sir Thomas Rokeby, sheriff of Yorkshire, assembled levies and retainers and brought them onto Bramham Moor, near Wetherby, in February 1408. There he met Northumberland. The fight was a straight defeat of the rebel company: Rokeby’s men broke it on the moor, and the earl’s attempt to carry the rising further south stopped on that ground.',
      consequence: 'Northumberland was killed in the defeat. His death removed the Percy lord who had kept northern rebellion alive after Hotspur’s fall at Shrewsbury. Henry IV was rid of that particular challenge, and the sheriff’s victory at Bramham Moor closed the rising that had begun when Northumberland came south in February 1408. No second Percy host replaced the company destroyed on the moor that same February.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Bramham_Moor',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/bramham-moor-battle',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_bramham.html',
      publisher: 'History of War',
    },
  ],
};

const thomasRokeby: EraFigure = {
  id: 'thomas_rokeby',
  name: 'Sir Thomas Rokeby',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia calls him High Sheriff of Yorkshire Sir Thomas Rokeby and dates the battle 19 February 1408. Encyclopedia.com calls him Sir Thomas Rokeby, sheriff of Yorkshire, and dates it 20 February 1408. History of War says only that the sheriff of York defeated and killed Northumberland.',
  bio: {
    primary: 'Sir Thomas Rokeby, sheriff of Yorkshire, defeated and killed the Earl of Northumberland at Bramham Moor, near Wetherby, in February 1408.',
    secondary: 'When Henry Percy brought rebellion south against King Henry IV, Rokeby was the Yorkshire officer who stood in his path. Local levies under that officer met the rebel company beside Wetherby in the second month of 1408, broke the attack, and left Percy dead on the ground.',
    university: 'Sir Thomas Rokeby, sheriff of Yorkshire, was the royal officer who met Henry Percy, Earl of Northumberland, at Bramham Moor in February 1408. Northumberland had rebelled against Henry IV again after surviving his son Hotspur’s death at Shrewsbury in 1403. Rokeby gathered Yorkshire levies, fought the earl near Wetherby, and broke that small rebel force. Northumberland was killed, and the rising that had reached the moor ended with the sheriff’s victory.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Bramham_Moor',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/bramham-moor-battle',
      publisher: 'Encyclopedia.com',
    },
  ],
};

const bramham1408Place: EraLine = {
  id: 'bramham_1408_place',
  name: 'Bramham',
  from: '1408-02',
  to: '1408-02',
  domain: 'land',
  routeKind: 'site',
  mover: 'England',
  summary: 'In February 1408 Sir Thomas Rokeby’s Yorkshire levies killed the Earl of Northumberland at Bramham Moor, near Wetherby.',
  waypoints: [{ name: 'Bramham', lat: 53.8814121, lng: -1.3535869 }],
  sources: bramham1408.sources,
};

const bramham1408Links: EraLink[] = [
  { lineId: 'bramham_1408_place', eventId: 'bramham_1408', at: 0 },
];

const cocherel1364Place: EraLine = {
  id: 'cocherel_1364_place',
  name: 'Cocherel',
  from: '1364-05-16',
  to: '1364-05-16',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 16 May 1364 Bertrand du Guesclin’s French army defeated the army of Navarre at Cocherel in Normandy and captured the Captal de Buch.',
  waypoints: [{ name: 'Cocherel', lat: 49.0734909, lng: 1.3642682 }],
  sources: cocherel1364.sources,
};

export const LATE_MEDIEVAL_ROUND30_EVENTS: EraEvent[] = [
  auberoche1345,
  cocherel1364,
  bramham1408,
];

export const LATE_MEDIEVAL_ROUND30_FIGURES: EraFigure[] = [
  henryEarlOfDerby,
  louisOfPoitiers,
  jeanDeGrailly,
  thomasRokeby,
];

export const LATE_MEDIEVAL_ROUND30_LINES: EraLine[] = [bramham1408Place, cocherel1364Place];

export const LATE_MEDIEVAL_ROUND30_LINKS: EraLink[] = [
  ...bramham1408Links,
  { lineId: 'cocherel_1364_place', eventId: 'cocherel_1364', at: 0 },
];

const losecoat1470: EraEvent = {
  id: 'losecoat_1470',
  date: '1470-03-12',
  precision: 'day',
  title: 'Battle of Losecoat Field',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['edward_iv', 'robert_welles'],
  note: 'Wikipedia, History of War, the Richard III Society and the Victoria County History all date the fight 12 March 1470 and place it at Empingham, with Edward IV defeating Sir Robert Welles. History of War and the Richard III Society both have the king reach Stamford that morning and find the rebels about five miles on. Spellings differ: Losecoat, Losecote, Loosecoat and Lose-coat. History of War derives the name from discarded coats. The Richard III Society reports that later local usage points to a pigsty cottage, so the coat story is not repeated here. The execution of the rebels a week later, on 19 March, is on the Wikipedia page.',
  mapNote: 'Empingham, five miles from Stamford, is where Edward IV broke Sir Robert Welles’s rebel army on 12 March 1470.',
  story: {
    cause: 'Sir Robert Welles led Lincolnshire rebels against King Edward IV.',
    what: 'On 12 March 1470 the king defeated that force at Empingham.',
    consequence: 'Welles was captured in the rout. The Lincolnshire rising collapsed.',
  },
  levels: {
    primary: {
      cause: 'In March 1470 Sir Robert Welles gathered Lincolnshire men against King Edward IV after a quarrel with the crown.',
      what: 'On 12 March Edward reached Stamford and struck the rebels at Empingham, five miles on. Their line gave way at once.',
      consequence: 'Sir Robert Welles was taken during the flight. Edward IV still held the throne when that morning ended.',
    },
    secondary: {
      cause: 'A private feud in the shire had grown into defiance of Yorkist rule while Warwick still hoped to steer the monarch. The baron already sat in royal custody, and his son called out the county as its captain. That son pointed the muster toward the royal approach instead of waiting until the earl could bring household soldiers to the same ground.',
      what: 'On the morning of the fight the royal column stood in Stamford, the market town on the Great North Road. Scouts found the opposing array five miles ahead at the Rutland village, drawn up beside that highway. The monarch closed at once. A brief shock scattered the county levies before they could come to grips with the household men.',
      consequence: 'Custody closed on the captain while his followers fled across the fields. Papers taken with the baggage, and the confession he then made, named Warwick and the Duke of Clarence as the men behind the muster. The Yorkist monarch remained in possession, and the shire challenge that had hoped for those allies was finished on Rutland ground.',
    },
    university: {
      cause: 'Edgcote had already shown how far the kingmaker could push a Yorkist court. By early 1470 he was again seeking a county willing to rise. A winter attack on a manor in Lincolnshire, followed by spoken pardons, gave him that opening. The local captain’s father was then kept close, as a pledge that the son would send people home. Sir Robert did the opposite. He issued a summons, warned the commons that forgiven men would hang, and looked for Clarence, the king’s brother, to arrive with the earl’s trained retinues. The progress north was meant to smash that shire host before the retinues could join it.',
      what: 'The meeting on the twelfth was brief. Cannon threw one storm of shot across the open space, and household knights were ordered forward. Lord Welles, the captain’s father, had already been put to death where both hosts could see him. Before the knights reached the front rank the shire array came apart. Cries for Clarence and for the earl died as men turned away. Royal soldiers held the heath beside the road, and the long struggle a seasoned rebel body might have forced never started.',
      consequence: 'Sir Robert was seized in the pursuit. Letters in the captured baggage, together with the admission he made, identified Warwick and Clarence as the partners who had provoked the county. Warwick was driven into exile. The Yorkist king kept his throne, the Lincolnshire muster was destroyed, and the alliance those two magnates later made with Lancaster belongs to the months after this rout, not to the morning itself.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Losecoat_Field',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.historyofwar.org/articles/battles_losecote_field.html',
      publisher: 'History of War',
    },
    {
      url: 'https://richardiii.net/richard-iii-his-world/the-war-of-the-roses/the-battles/the-battle-of-empingham-aka-lose-coat-field/',
      publisher: 'Richard III Society',
    },
  ],
};

const cassel1328: EraEvent = {
  id: 'cassel_1328',
  date: '1328-08-23',
  precision: 'day',
  title: 'Battle of Cassel',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Flanders'],
  figures: ['philip_vi_of_france', 'nicolaas_zannekin'],
  note: 'Wikipedia and the Larousse life of Philip VI both date the victory 23 August 1328 at Cassel. Wikipedia places the town 30 km south of Dunkirk in present-day France. Battles of France places it in the county of Flanders, now Nord. Wikipedia and Battles of France both name Nicolaas Zannekin as the rebel leader who was killed. The Johnes translation of Froissart dates the fight to St Bartholomew’s day in 1328 and calls the captain Colin Dannequin, so that day and that spelling stay out of the retelling. Strengths and casualty totals differ and are omitted. The fleurs-de-lis jupon is on the Wikipedia page.',
  mapNote: 'Cassel, in what is now northern France, is where Philip VI defeated Flemish rebels on 23 August 1328.',
  story: {
    cause: 'Flemish rebels defied their count. King Philip VI marched against them.',
    what: 'On 23 August 1328 he defeated that host at Cassel.',
    consequence: 'Nicolaas Zannekin was killed. The French victory stood.',
  },
  levels: {
    primary: {
      cause: 'Flemish towns and country people had risen against Louis of Nevers, their count. Philip VI brought a French army to restore him.',
      what: 'On 23 August 1328 that army defeated the rebels at Cassel, in what is now northern France. Nicolaas Zannekin, their leader, was killed.',
      consequence: 'The French victory broke the rising. Philip VI’s authority over Flanders was reasserted at Cassel.',
    },
    secondary: {
      cause: 'Cloth towns along the Flemish coast refused the taxes their count was gathering for the French crown, and the revolt spread until Louis of Nevers could no longer govern them. He asked his new lord, Philip of Valois, for soldiers. A royal host was assembled and sent toward the hill town where the rebels had gathered.',
      what: 'The collision came on 23 August 1328 at Cassel. Rebel infantry left their hill and struck the French camp. Knights under Philip VI rallied, rode back into the fight and surrounded the Flemish circle. Zannekin’s men could not break out, and their captain died on the ground.',
      consequence: 'With the rebel leader dead, the French king held the field. Cassel submitted, and the rising that had driven the count from most of Flanders was finished. Later reprisals and the confiscation of rebel land belong to the aftermath, not to the afternoon’s decision.',
    },
    university: {
      cause: 'Philip of Valois had only just been accepted as king when the Flemish coast rose again. Louis I of Nevers, count of Flanders and a loyal vassal, had been collecting royal dues. Bailiwicks and cloth towns, among them Bruges, Ypres, Furnes and Cassel, refused. A farmer-captain, Nicolaas Zannekin, led the refusal, seized towns and for a time held the count himself. After the king’s coronation Louis asked for help. Philip treated the restoration of order as a way to show that the new reign could master a provincial revolt, and he brought the host to the hill above the rebel country.',
      what: 'On 23 August 1328 the two sides met at Cassel, in the Flanders that is now northern France. The Flemish stood on the mount and then came down against a camp that was not braced for them. That first rush disordered the French. Philip gathered his horsemen and led the counterstroke in person. The rebels were pressed into a tight ring and could not retire. Their captain was killed in that press, and the royal army remained the force in possession when the fighting stopped.',
      consequence: 'The afternoon ended the open revolt. Cassel passed back under royal control, and other towns that had backed the rising came to terms. Zannekin’s death removed the popular leader. Philip VI left Flanders with a victory that announced his kingship, while the count returned to a county no longer in rebel hands. Cloth towns that had shut their gates against Louis of Nevers did not keep them shut after this defeat.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Cassel_(1328)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.larousse.fr/archives/grande-encyclopedie/page/10558',
      publisher: 'Larousse',
    },
    {
      url: 'https://bataillesdefrance.fr/en/battle/cassel-1328/',
      publisher: 'Battles of France',
    },
  ],
};

const beverhoutsveld1382: EraEvent = {
  id: 'beverhoutsveld_1382',
  date: '1382-05-03',
  precision: 'day',
  title: 'Battle of Beverhoutsveld',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Flanders'],
  figures: ['philip_van_artevelde', 'louis_ii_of_flanders'],
  note: 'Wikipedia dates the battle 3 May 1382 and places the field between Beernem, Oostkamp and Assebroek, with the Ghent army an hour’s march outside Bruges. HistoryNet dates it 3 May 1382 and places Beverhoutsveld near Bruges in present-day Belgium. Both say the Ghent army under Philip van Artevelde marched on Bruges, defeated Louis II, occupied the city and that Louis escaped. Strengths are given as a range of 4,000 to 8,000 on both pages and are not repeated. Beernem, Oostkamp and Assebroek are on the Wikipedia page only, so the line uses Ghent and Bruges.',
  mapNote: 'On 3 May 1382 Philip van Artevelde led Ghent’s army to Beverhoutsveld, outside Bruges, and defeated Louis II of Flanders.',
  story: {
    cause: 'Ghent rebelled against Louis II of Flanders and marched on Bruges.',
    what: 'On 3 May 1382 they fought outside Bruges. Artevelde’s men won.',
    consequence: 'Ghent’s men occupied Bruges. Louis II escaped the rout.',
  },
  levels: {
    primary: {
      cause: 'Ghent had risen against Louis II, Count of Flanders, and Bruges was helping him blockade the rebel city. Philip van Artevelde led a Ghent army toward Bruges.',
      what: 'On 3 May 1382 that army met the count’s men at Beverhoutsveld, outside Bruges, and routed them. Artevelde’s soldiers then entered the city.',
      consequence: 'Ghent held Bruges after the victory. Louis II got away, and his blockade of the rebel city was broken.',
    },
    secondary: {
      cause: 'The guild city had been cut off by its count, who used Bruges, an old commercial rival, to close the roads. Artevelde, captain of the Ghent rebellion, chose to carry the war to that rival rather than wait behind the walls. His column left the besieged city and made for the count’s stronghold on the coast.',
      what: 'On 3 May 1382 the Ghent men halted within an hour’s march of Bruges and formed on a rise, with light guns on a flank. Louis II led the militia out of the city. A sudden volley stopped that advance, and a Ghent charge turned it into flight. The same day the victors passed the gates and took possession.',
      consequence: 'Occupation of Bruges followed the rout at once. The count escaped with his life, but he no longer held the town that had upheld his blockade. Other Flemish towns then joined the revolt. The later French march that killed Artevelde at Roosebeke is a separate campaign.',
    },
    university: {
      cause: 'Since 1379 the great guild city had rejected Count Louis II, wanting fewer orders from his court and a freer hand in trade. He answered with a blockade, and Bruges, long jealous of its neighbour, supplied the men who kept the roads shut. Negotiations failed. Artevelde, already the rebel captain, judged that only a stroke against Bruges could reopen a path to the sea. He therefore brought the Ghent host out of its walls and pointed it at the count’s loyal city, accepting a field battle rather than another hungry month inside the blockade.',
      what: 'The armies met on 3 May 1382 at Beverhoutsveld, on ground outside Bruges. Ghent’s soldiers drew up in a defensive line an hour’s walk from the walls and set light cannon where they could rake an approach. The count’s militia came out from the city after a religious feast and in poor order. When the guns fired, that column halted and lost its shape. Ghent infantry then charged, and the larger host broke. Pursuit carried the victors through the gates before night.',
      consequence: 'Bruges was in Ghent’s hands the same day, and Louis II escaped the town he had just left. The blockade that was supposed to starve the rebel city collapsed with his flight. Towns across Flanders took the revolt’s side, while the count lived to seek help elsewhere. Artevelde’s death at Westrozebeke later that year, and the French intervention it provoked, do not belong to this afternoon. What 3 May decided was the fall of Bruges and the count’s escape.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Beverhoutsveld',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://historynet.com/gunpowder-weapons-medieval-europe/',
      publisher: 'HistoryNet',
    },
  ],
};

const robertWelles: EraFigure = {
  id: 'robert_welles',
  name: 'Sir Robert Welles',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia calls him Sir Robert Welles, son of Richard Welles, 7th Baron Welles, and says he was captured and executed on 19 March. History of War calls him Sir Robert, son of Lord Welles, and says he was captured and confessed. The Richard III Society calls him Sir Robert Welles and says the leaders were captured and executed. The life keeps the command and the capture.',
  bio: {
    primary: 'Sir Robert Welles led the Lincolnshire rebels whom King Edward IV defeated at Empingham on 12 March 1470, and he was captured in the rout.',
    secondary: 'Son of a baron whom the court held as surety, he called the shire out and set his column on the road toward Stamford. On 12 March 1470 the royal army found that column at Empingham and broke it. He was taken in the pursuit and named the Earl of Warwick and the Duke of Clarence as the partners who had pushed the rising.',
    university: 'Sir Robert Welles is the captain of the Lincolnshire muster that met Edward IV near Empingham. His father had been summoned, pardoned and then kept close, so the son would send his people home. Welles turned back toward Stamford instead. On 12 March 1470 royal scouts found the array five miles off, beside the Great North Road, and the king’s charge scattered the county men. Welles was captured in that flight. The confession he gave, with letters in the baggage, tied Warwick and Clarence to the plot the field had already lost.',
  },
  sources: losecoat1470.sources,
};

const nicolaasZannekin: EraFigure = {
  id: 'nicolaas_zannekin',
  name: 'Nicolaas Zannekin',
  role: 'commander',
  country: 'Flanders',
  allegiance: 'Flanders',
  note: 'Wikipedia calls him a wealthy farmer from Lampernisse and says he and about 3,200 rebels were killed. Battles of France calls him a rich farmer and a popular leader, and puts the Flemish dead above 9,000, including Zannekin. The shared points are the command and the death. Lampernisse and the two totals stay here. Froissart’s Colin Dannequin is not equated with this name in the life.',
  bio: {
    primary: 'Nicolaas Zannekin led the Flemish rebels whom Philip VI defeated at Cassel on 23 August 1328, and he was killed in the battle.',
    secondary: 'A prosperous farmer who became the popular head of the coastal revolt, he held the rising against Louis of Nevers until the French king intervened. On 23 August 1328 he brought his men against Philip VI at Cassel. The royal counter-attack surrounded them, and Zannekin died in the defeat.',
    university: 'Nicolaas Zannekin is the rebel captain of Cassel. A rich farmer, he led the Flemish militias against Philip VI and had already carried the refusal of the count’s taxes through the coastal towns. On 23 August 1328 his host left the hill and struck the French camp. Knights rallied under the king, closed the circle, and killed the captain among his men. The life that belongs to the day is that leadership and that death. Later seizure of rebel land, and the count’s return to towns that had shut him out, followed the battle and are not the work of this captain.',
  },
  sources: cassel1328.sources,
};

const louisIiOfFlanders: EraFigure = {
  id: 'louis_ii_of_flanders',
  name: 'Louis II of Flanders',
  role: 'commander',
  country: 'Flanders',
  allegiance: 'Flanders',
  note: 'Wikipedia calls him Louis II, Count of Flanders, and says he managed to escape after Ghent occupied Bruges. HistoryNet calls him Louis II of Flanders, says his army marched from the city and was routed, and says he barely escaped after Artevelde occupied Bruges. Philip van Artevelde already has a life in this era.',
  bio: {
    primary: 'Louis II, Count of Flanders, led the army from Bruges that Philip van Artevelde’s Ghent force defeated outside the city on 3 May 1382.',
    secondary: 'He was the overlord against whom Ghent had risen, and he used Bruges to blockade that city. On 3 May 1382 he marched his militia out to Beverhoutsveld. Artevelde’s men routed them, occupied Bruges the same day, and left the count alive but driven from the town.',
    university: 'Louis II of Flanders is the count whose blockade Ghent broke at Beverhoutsveld. He had tried to starve the rebel guilds into surrender, with Bruges supplying the loyal militia. On 3 May 1382 he led that militia out of the city against Philip van Artevelde’s army, drawn up nearby. Gunfire and a Ghent charge destroyed the column’s order. The victors occupied Bruges before night, and Louis escaped. His life in this battle is the lord who brought his men out of the loyal city and did not keep either the field or the town.',
  },
  sources: beverhoutsveld1382.sources,
};

const stamfordEmpingham1470: EraLine = {
  id: 'stamford_empingham_1470',
  name: 'Stamford to Empingham',
  from: '1470-03-12',
  to: '1470-03-12',
  domain: 'land',
  routeKind: 'march',
  mover: 'England',
  summary: 'On 12 March 1470 Edward IV marched from Stamford and defeated Sir Robert Welles at Empingham.',
  waypoints: [
    { name: 'Stamford', lat: 52.6519973, lng: -0.4804579 },
    { name: 'Empingham', lat: 52.6664827, lng: -0.5966682 },
  ],
  sources: losecoat1470.sources,
};

const stamfordEmpingham1470Links: EraLink[] = [
  { lineId: 'stamford_empingham_1470', eventId: 'losecoat_1470', at: 0 },
  { lineId: 'stamford_empingham_1470', eventId: 'losecoat_1470', at: 1 },
];

const cassel1328Place: EraLine = {
  id: 'cassel_1328_place',
  name: 'Cassel',
  from: '1328-08-23',
  to: '1328-08-23',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 23 August 1328 Philip VI’s French army defeated Flemish rebels at Cassel, and Nicolaas Zannekin was killed.',
  waypoints: [{ name: 'Cassel', lat: 50.8000011, lng: 2.4868314 }],
  sources: cassel1328.sources,
};

const cassel1328Links: EraLink[] = [
  { lineId: 'cassel_1328_place', eventId: 'cassel_1328', at: 0 },
];

const ghentBruges1382: EraLine = {
  id: 'ghent_bruges_1382',
  name: 'Ghent to Bruges',
  from: '1382-05-03',
  to: '1382-05-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'Ghent',
  summary: 'On 3 May 1382 Philip van Artevelde led Ghent’s army to Bruges and defeated Louis II of Flanders outside the city.',
  waypoints: [
    { name: 'Ghent', lat: 51.0538286, lng: 3.7250121 },
    { name: 'Bruges', lat: 51.2085526, lng: 3.2267720 },
  ],
  sources: beverhoutsveld1382.sources,
};

const ghentBruges1382Links: EraLink[] = [
  { lineId: 'ghent_bruges_1382', eventId: 'beverhoutsveld_1382', at: 0 },
  { lineId: 'ghent_bruges_1382', eventId: 'beverhoutsveld_1382', at: 1 },
];

export const LATE_MEDIEVAL_ROUND31_EVENTS: EraEvent[] = [
  cassel1328,
  beverhoutsveld1382,
  losecoat1470,
];

export const LATE_MEDIEVAL_ROUND31_FIGURES: EraFigure[] = [
  nicolaasZannekin,
  louisIiOfFlanders,
  robertWelles,
];

export const LATE_MEDIEVAL_ROUND31_LINES: EraLine[] = [
  cassel1328Place,
  ghentBruges1382,
  stamfordEmpingham1470,
];

export const LATE_MEDIEVAL_ROUND31_LINKS: EraLink[] = [
  ...cassel1328Links,
  ...ghentBruges1382Links,
  ...stamfordEmpingham1470Links,
];

const pontvallain1370: EraEvent = {
  id: 'pontvallain_1370',
  date: '1370-12-04',
  precision: 'day',
  title: 'Battle of Pontvallain',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'England'],
  figures: ['bertrand_du_guesclin', 'thomas_grandison', 'robert_knolles'],
  note: 'Wikipedia and Warfare History Network both set Bertrand du Guesclin’s defeat of Sir Thomas Grandison at Pontvallain on 4 December 1370, after Sir Robert Knolles had left. Wikipedia has Knolles propose a withdrawal into Brittany and then records him as gone to the west. Warfare History Network says he took his troops to Brittany. The retelling keeps only that he had gone west. Wikipedia treats Vaas as a same-day action by Louis de Sancerre against Fitzwalter. Warfare History Network sends Grandison’s remnants to the abbey at Vaas. Those are not one shared road, so the line stays on the village. Strengths differ and are omitted.',
  mapNote: 'Pontvallain, in north-western France, is where Bertrand du Guesclin defeated Sir Thomas Grandison on 4 December 1370.',
  story: {
    cause: 'Knolles left the army and went west. Grandison stayed in Maine with his men.',
    what: 'On 4 December 1370 du Guesclin defeated him at Pontvallain.',
    consequence: 'That English force was destroyed. Knolles was not on the field.',
  },
  levels: {
    primary: {
      cause: 'An English host that had raided across northern France split when winter quarters were chosen. One captain marched west. Another kept soldiers in Maine.',
      what: 'The French constable brought his soldiers to Pontvallain on the fourth of December 1370 and broke the men who had remained there.',
      consequence: 'The company caught there did not leave as a fighting body. The captain who had gone west escaped this particular rout.',
    },
    secondary: {
      cause: 'English companies had been living off northern France. When the cold season arrived their leaders quarrelled and parted. The senior captain led his followers toward Brittany, expecting the rest to follow. They did not. A separate body stayed in Maine, no longer under one command and too scattered to watch every road.',
      what: 'Bertrand du Guesclin, constable of France, used that opening. On 4 December 1370 he came upon Sir Thomas Grandison at Pontvallain and attacked before a steady line could form. The fight was a sudden defeat of the force that had refused to leave Maine.',
      consequence: 'Grandison’s men were smashed on the ground where they were found. Knolles, already making for the west, was not among them. The fragment that had stayed behind ceased to be an army in the field, and France kept the advantage of that December morning.',
    },
    university: {
      cause: 'The English war in France still depended on companies that could move fast and live off the country. In the winter of 1370 those companies ceased to act as one. Sir Robert Knolles wanted Brittany as a refuge. Sir Thomas Grandison would not abandon what he held in Maine. The army therefore broke into pieces, and the piece left in the open was the one a French constable could reach before the captains joined again.',
      what: 'Bertrand du Guesclin had lately been given command of the French effort. He did not wait for a summer campaign. On 4 December 1370 he brought his men to Pontvallain and fell on Grandison’s force. The English were caught where they stood. There was no long approach and no second English host on that ground. The constable’s soldiers destroyed the body in front of them.',
      consequence: 'Pontvallain removed the English company that had stayed in Maine when Knolles went west. Grandison’s defeat did not take the absent captain, and it did not clear every English garrison from the west of France. Garrisons farther south were a later task. What ended on that December morning was the hope that a divided host could still stand in the open against the constable. France held the village when the fighting stopped.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Pontvallain',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://warfarehistorynetwork.com/article/bertrand-du-guesclin/',
      publisher: 'Warfare History Network',
    },
  ],
};

const thomasGrandison: EraFigure = {
  id: 'thomas_grandison',
  name: 'Sir Thomas Grandison',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia names Thomas Grandison among the English commanders and says the French attacked his army at Pontvallain with no warning on 4 December 1370. Warfare History Network says du Guesclin smashed Grandison there on December 4, after Grandison refused to give up Maine. Neither page is used for a claim that he was killed.',
  bio: {
    primary: 'Sir Thomas Grandison commanded the English soldiers Bertrand du Guesclin defeated at Pontvallain on 4 December 1370. He had refused to go west with Sir Robert Knolles and had stayed in Maine.',
    secondary: 'Grandison shared the leadership of an English raiding army until the captains parted for the winter. He would not follow Knolles westward. His own men remained in Maine, spread where they could still take supplies. On 4 December 1370 the French constable found that body at Pontvallain and destroyed it. Grandison is the officer whose choice to stay put his soldiers in front of that attack.',
    university: 'Sir Thomas Grandison is the English commander beaten at Pontvallain. He had been one of the lieutenants beside Sir Robert Knolles on the raid through northern France. When the host divided, Grandison kept a force in Maine instead of going west. Bertrand du Guesclin, constable of France, moved against that separated body. On 4 December 1370 the French struck at Pontvallain and the English there were overwhelmed. His life in this battle is the command of the men who remained, and the defeat they met when the constable arrived.',
  },
  sources: pontvallain1370.sources,
};

const robertKnolles: EraFigure = {
  id: 'robert_knolles',
  name: 'Sir Robert Knolles',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Wikipedia says an English force had broken away from an army commanded by Sir Robert Knolles, that he proposed withdrawing westward into Brittany, and that he was already gone to the west by the evening of 3 December. Warfare History Network says he took his troops to Brittany and left Grandison in Maine. The life keeps the departure, not an arrival inside Brittany.',
  bio: {
    primary: 'Sir Robert Knolles commanded the English army that divided before Pontvallain. By 4 December 1370 he had gone west, and he was not with the force du Guesclin destroyed.',
    secondary: 'Knolles was the veteran captain of the raid that had come across northern France. He wanted winter quarters farther west and left the army that would not follow. On 4 December 1370, while he was already away, Bertrand du Guesclin defeated Sir Thomas Grandison at Pontvallain. Knolles’s part in the day is the departure that split the host, not a stand on the village ground.',
    university: 'Sir Robert Knolles is the English captain who was no longer with the men defeated at Pontvallain. He had led the raid and then moved to take the army west for the winter. The captains who stayed would not go. Knolles himself left. On 4 December 1370 the French constable destroyed Grandison’s separated force at the village. Knolles was not captured there and did not fight that action. His life in the episode is the command he gave up by leaving, and the army that broke apart after he had gone.',
  },
  sources: pontvallain1370.sources,
};

const othee1408: EraEvent = {
  id: 'othee_1408',
  date: '1408-09-23',
  precision: 'day',
  title: 'Battle of Othée',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Burgundy', 'Liège'],
  figures: ['john_the_fearless'],
  note: 'Wikipedia dates the battle 23 September 1408 and names John the Fearless against the citizens of Liège at Othée, a sub-municipality of Awans in present-day Belgium. The Freelance History Writer titles the fight 1408 and says the armies met on a field at Othée on September 23, with the Burgundians prevailing. Wikipedia places the militia between Othée, Rutten and Herstappe. The Freelance History Writer places Othée between Maastricht and Liège, just south of Tongeren, and has the duke open a siege of Tongeren that day. Those extra towns are not a shared march. Casualty totals differ and are omitted.',
  mapNote: 'Othée, in present-day Belgium, is where John the Fearless defeated the militia of Liège on 23 September 1408.',
  story: {
    cause: 'Liège rebelled against its prince-bishop. The duke of Burgundy came to stop it.',
    what: 'On 23 September 1408 the armies met at Othée.',
    consequence: 'Burgundy won the field. The militia of Liège was broken.',
  },
  levels: {
    primary: {
      cause: 'Townsmen of Liège had driven out their bishop and would not yield to him. John the Fearless brought a Burgundian army against that civic host.',
      what: 'The two sides met on open ground at Othée on 23 September 1408. Burgundian soldiers broke the militia in a short fight.',
      consequence: 'Liège’s armed citizens lost the day. The duke remained the commander in possession when the killing stopped.',
    },
    secondary: {
      cause: 'The prince-bishop of Liège could not master his own city. After another expulsion he turned to his brother-in-law, John, Duke of Burgundy. The duke welcomed a chance to show that a professional army could finish a civic revolt, and he marched toward the rebels rather than leave them inside their walls.',
      what: 'On 23 September 1408 the hosts met in the open at Othée. Burgundian foot, with archers and a mounted reserve, faced the militia of the city. The fight was brief. The civic line was broken, and the duke’s men remained the force on the ground.',
      consequence: 'The militia of Liège suffered a heavy defeat and did not carry the field. John the Fearless left Othée as the winning commander. Later punishment inside the city belongs to the days after this fight, not to the hour in which the militia broke.',
    },
    university: {
      cause: 'Liège had a long habit of resisting its prince-bishops. John of Bavaria’s harsh rule drove him out again, and the city would not take him back on his own terms. He asked Burgundy for soldiers. John the Fearless, already deep in the French feud, treated the request as a campaign he could win in person. A trained host, not another urban levy, was what he brought against the rebels.',
      what: 'The meeting was on 23 September 1408, on the field at Othée. The duke arrayed dismounted men with wings of horse and bowmen, and he rode the line himself before the clash. Liège’s militia came forward and was stopped. When the Burgundian advance went in, the civic formation did not hold. The struggle was short, and the professional army was the one still formed when it ended.',
      consequence: 'Othée was a Burgundian victory over the armed citizens of Liège. The duke’s reputation as John the Fearless was bound to this success in the telling of the campaign. The bishop’s return and the executions that followed are the political sequel, not the fight. No second civic army replaced the militia destroyed on that ground. Burgundy’s soldiers were the ones who left as victors, and the city’s revolt had lost its field force.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Oth%C3%A9e',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://thefreelancehistorywriter.com/2017/08/04/the-battle-of-othee-1408/',
      publisher: 'The Freelance History Writer',
    },
  ],
};

const johnTheFearless: EraFigure = {
  id: 'john_the_fearless',
  name: 'John the Fearless',
  role: 'commander',
  country: 'Burgundy',
  allegiance: 'Burgundy',
  note: 'Wikipedia calls him John the Fearless and says he commanded the army that defeated Liège on 23 September 1408. The Freelance History Writer calls him John, Duke of Burgundy, says the Burgundians prevailed at Othée on September 23, and says he earned the name the Fearless. The life uses that name.',
  bio: {
    primary: 'John the Fearless, Duke of Burgundy, led the professional army that defeated the militia of Liège at Othée on 23 September 1408.',
    secondary: 'Called in by the expelled prince-bishop of Liège, the duke brought trained soldiers against a civic revolt. On 23 September 1408 he met the militia in the open at Othée and broke it. He left the field as the winning commander. The name the Fearless is the one this victory fixed on him.',
    university: 'John the Fearless is the Burgundian duke who crushed the Liège militia at Othée. The city’s bishop had been driven out and asked his brother-in-law for an army. John answered in person. On 23 September 1408 he arrayed his men on the field at Othée, rode the line, and sent them forward. The civic host did not hold. His life in the battle is that command and that victory over the armed citizens, before the punishments that came later in the city.',
  },
  sources: othee1408.sources,
};

const lipany1434: EraEvent = {
  id: 'lipany_1434',
  date: '1434-05-30',
  precision: 'day',
  title: 'Battle of Lipany',
  kind: 'battle',
  fronts: ['german_lands', 'eastern_europe'],
  countries: ['Bohemia'],
  figures: ['prokop_the_great'],
  note: 'Wikipedia and Bellum.cz both date the fight 30 May 1434 at the village of Lipany near Český Brod, and both record the death of Prokop the Great. Wikipedia also calls it the Battle of Český Brod and says it was fought at Lipany, Vitice. Bellum.cz’s regional label, the South Bohemian Region, does not match that village east of Prague, so the label is not used. Army sizes and the number of dead differ and are omitted. The pretended retreat from the wagons is in both narratives. Kolín, as the town a cavalry captain fled to, is on the Wikipedia page only.',
  mapNote: 'Lipany, near Český Brod, is the Bohemian village where Prokop the Great was killed on 30 May 1434.',
  story: {
    cause: 'Radical Hussites still made war in Bohemia. Moderate nobles joined Catholics against them.',
    what: 'On 30 May 1434 the armies fought at Lipany.',
    consequence: 'The radicals were beaten. Prokop the Great was killed.',
  },
  levels: {
    primary: {
      cause: 'After years of Hussite war, moderate Utraquists and Catholic lords formed a league to stop the radical field armies.',
      what: 'On 30 May 1434 that league fought Prokop the Great at Lipany, near Český Brod, and defeated the radical host.',
      consequence: 'Prokop was killed as his side collapsed. The radical armies did not leave Lipany as a force that could renew the war.',
    },
    secondary: {
      cause: 'Long years of fighting had exhausted Bohemia, and the radical captains who lived by campaigning would not accept a compromise. Moderate Utraquists, with Catholic nobles beside them, gathered a league to end that field army. The radicals, still led in the field by Prokop the Great, came out to meet them rather than wait behind walls.',
      what: 'On 30 May 1434 the hosts stood near the village of Lipany, not far from Český Brod. Both used wagons. The league pretended to fall back. The radicals left their wagons to chase, and the league turned and broke them in the open. Prokop the Great died in that collapse.',
      consequence: 'The radical field force was destroyed as a body that could keep the war going on its own terms. Prokop’s death removed its best-known leader. A later settlement with emperor and church followed this defeat, and that bargain is not the fight itself.',
    },
    university: {
      cause: 'The Hussite movement had split between those who wanted a settlement and those whose armies still lived from war. In 1434 the moderates lost their last hold in Prague and then joined Catholic lords against the Taborites and the Orphans. Prokop the Great, the radical commander, brought that field host east to face the league. The cause of the day is that choice: a last battle by the men who would not make peace.',
      what: 'They met on 30 May 1434 at Lipany, the village near Český Brod. Wagons stood on both sides. After a harmless cannonade the league drew its wagons back as if in flight. The radicals opened their own line and pursued. The retreat was a trap. The league stopped, fired, and sent hidden cavalry into the abandoned wagons. The radical order came apart, and Prokop the Great was killed in the last stand.',
      consequence: 'Lipany ended the radical armies as an independent power in Bohemia. Prokop’s death, with the ruin of the Taborite and Orphan host, left the moderates free to treat with church and emperor. The compacts that followed, and the emperor’s return, belong to the years after this afternoon. No radical host of the same kind stood in its place the next morning. What 30 May decided was the defeat of that field army and the death of its commander.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Lipany',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://bellum.cz/en/battle-of-lipany.html',
      publisher: 'Bellum.cz',
    },
  ],
};

const prokopTheGreat: EraFigure = {
  id: 'prokop_the_great',
  name: 'Prokop the Great',
  role: 'commander',
  country: 'Bohemia',
  allegiance: 'Bohemia',
  note: 'Wikipedia calls him the overall commander of the radical Taborites and Orphans and says he was killed at Lipany on 30 May 1434. Bellum.cz calls him the informal leader of Hussite Bohemia and says death found him among the radical leaders at Lipany. The life keeps the command and the death.',
  bio: {
    primary: 'Prokop the Great led the radical Hussite army that was defeated at Lipany on 30 May 1434, and he was killed there.',
    secondary: 'He was the field commander of the Taborites and Orphans when moderate Utraquists and Catholic lords combined against them. On 30 May 1434 he faced that league at Lipany, near Český Brod. A feigned retreat drew his men out of their wagons, and the league broke them. Prokop was killed in the collapse.',
    university: 'Prokop the Great is the radical captain who died at Lipany. After the Hussite movement split, he kept the field armies that would not accept a compromise. In May 1434 he brought them to the village near Český Brod to fight the league of moderates and Catholics. On the 30th the league pretended to withdraw. His soldiers left their wagons and were routed. He was killed in the last stand among the wagons. The life that belongs to the day is that command and that death, which finished the radical host as an independent army.',
  },
  sources: lipany1434.sources,
};

const pontvallain1370Place: EraLine = {
  id: 'pontvallain_1370_place',
  name: 'Pontvallain to Bressuire',
  from: '1370-12-04',
  to: '1370-12-04',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 4 December 1370 Bertrand du Guesclin defeated Sir Thomas Grandison at Pontvallain and pursued the English remnants to Bressuire.',
  waypoints: [
    { name: 'Pontvallain', lat: 47.7516432, lng: 0.1916242 },
    { name: 'Bressuire', lat: 46.8425572, lng: -0.4929017 },
  ],
  sources: pontvallain1370.sources,
};

const pontvallain1370Links: EraLink[] = [
  { lineId: 'pontvallain_1370_place', eventId: 'pontvallain_1370', at: 0 },
  { lineId: 'pontvallain_1370_place', eventId: 'pontvallain_1370', at: 1 },
];

const othee1408Place: EraLine = {
  id: 'othee_1408_place',
  name: 'Othée',
  from: '1408-09-23',
  to: '1408-09-23',
  domain: 'land',
  routeKind: 'site',
  mover: 'Burgundy',
  summary: 'On 23 September 1408 John the Fearless defeated the militia of Liège at Othée.',
  waypoints: [{ name: 'Othée', lat: 50.7159281, lng: 5.4680939 }],
  sources: othee1408.sources,
};

const othee1408Links: EraLink[] = [
  { lineId: 'othee_1408_place', eventId: 'othee_1408', at: 0 },
];

const lipany1434Place: EraLine = {
  id: 'lipany_1434_place',
  name: 'Lipany',
  from: '1434-05-30',
  to: '1434-05-30',
  domain: 'land',
  routeKind: 'site',
  mover: 'Bohemia',
  summary: 'On 30 May 1434 Prokop the Great was killed when moderates and Catholics defeated the radical Hussites at Lipany.',
  waypoints: [{ name: 'Lipany', lat: 50.0346926, lng: 14.9389802 }],
  sources: lipany1434.sources,
};

const lipany1434Links: EraLink[] = [
  { lineId: 'lipany_1434_place', eventId: 'lipany_1434', at: 0 },
];

export const LATE_MEDIEVAL_ROUND32_EVENTS: EraEvent[] = [
  pontvallain1370,
  othee1408,
  lipany1434,
];

export const LATE_MEDIEVAL_ROUND32_FIGURES: EraFigure[] = [
  thomasGrandison,
  robertKnolles,
  johnTheFearless,
  prokopTheGreat,
];

export const LATE_MEDIEVAL_ROUND32_LINES: EraLine[] = [
  pontvallain1370Place,
  othee1408Place,
  lipany1434Place,
];

export const LATE_MEDIEVAL_ROUND32_LINKS: EraLink[] = [
  ...pontvallain1370Links,
  ...othee1408Links,
  ...lipany1434Links,
];
