import type { EraEvent, EraFigure } from '@/lib/eras/types';

/** Cards for 501–1000 whose batch passed era_gate.py. Quotes stay in cursor-pack/out/world. */

export const arabSiege717: EraEvent = {
  id: 'arab_siege_constantinople_717',
  date: '0717',
  precision: 'year',
  title: 'Arab siege of Constantinople',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Umayyad'],
  figures: ['leo_iii'],
  levels: {
    primary: {
      cause: "Leo III, called the Isaurian, had just become Byzantine emperor when an Umayyad army and fleet attacked Constantinople in 717.",
      what: "The Arabs struck by land and by sea. Greek fire, strong walls and careful organisation let the defenders hold the city through a year of siege.",
      consequence: "The besiegers withdrew in disorder in August 718. Constantinople stayed Byzantine, and Leo ruled on until 741.",
    },
    secondary: {
      cause: "Leo was crowned on 25 March 717 after he and his son-in-law Artavasdus removed Theodosius III. He had almost no time to prepare. Since 695, Arab columns had driven deep into Asia Minor whenever the Heraclian house stumbled. Anastasius II had already sent Daniel of Sinope to Damascus, officially to seek peace and in fact to spy on the gathering attack.",
      what: "On 15 August 717 the caliphate threw its land and sea forces at the capital. The campaign record names Maslama ibn Abd al-Malik at the head of the army, with Sulayman and then Umar ibn Abd al-Aziz as caliphs during the operation, and gives Theophanes’ count of one thousand eight hundred ships. Fortifications and Greek fire, the same means that had saved the city under Constantine IV forty years before, again decided the fighting.",
      consequence: "Withdrawal in August 718 ended the great attempt on the capital. Leo’s authority was confirmed by the victory. Arab offensives into Asia Minor resumed in the 720s and 730s, but the city itself was not taken, and Isaurian rule had a foundation.",
    },
    university: {
      cause: "The siege closed a generation of Umayyad expansion that had already reached Hispania, Transoxiana and India, and it punished Byzantine civil war. Leo’s path to the throne, from Germanicea through a resettlement in Thrace, command of the Anatolikon, and a pact with Artavasdus, meant the man on the walls was a usurper of a few months. Anastasius II’s embassy under Daniel of Sinope shows that Constantinople had seen the fleet building and had tried to measure it under cover of diplomacy. There was no long mobilisation. The defence was an emergency government using an existing system of walls, magazines and incendiary weapons.",
      what: "Chronology is split at the start and shared at the end. A life of Leo opens the assault on 15 August 717. The campaign span allows 15 July or August 717 and closes on 15 August 718. Al-Masudi’s 120,000 men and Theophanes’ 1,800 ships are the familiar large figures. Decker’s estimate of about 15,000 Byzantine troops, and a Bulgarian contingent estimated near 12,000, try to replace those round numbers with a garrison that the walls could actually hold. Reported dead, 150,000 in Muslim sources and 300,000 in Western ones, are casualty rhetoric. Haldon, Brooks and the editors of Theophanes are the modern chain for that scepticism. Tervel of Bulgaria and a Byzantine–Bulgarian victory are campaign claims. The biographical account defeats the Arabs without naming the khan.",
      consequence: "Survival of the capital in August 718 halted the seaborne offensive against eastern Europe’s imperial city. It did not end raids into Asia Minor in the following two decades, so containment, not annihilation, is the sober result. Leo’s later iconoclasm is a separate policy, begun by an emperor whose reputation had been made on the walls. Maslama’s failure, and the death or replacement of Caliph Sulayman by Umar ibn Abd al-Aziz during the operation, also mark a pause in Umayyad grand strategy. Paper losses in the hundreds of thousands should not be used as a body count.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Constantinople_(717%E2%80%93718)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/people/history/ancient-history-late-roman-and-byzantine-biographies/leo-iii",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "The life of Leo III starts the assault on 15 August 717 and the withdrawal in August 718, and credits Greek fire, fortifications and organisation, comparing the victory with Constantine IV’s siege forty years earlier. Leo was crowned on 25 March 717 and ruled to 741. The campaign span is 15 July or August 717 to 15 August 718, with a Byzantine–Bulgarian victory, Maslama, Tervel, al-Masudi’s 120,000, Theophanes’ 1,800 ships, and estimates near 15,000 Byzantines and 12,000 Bulgars. Cited dead run to 150,000 in Muslim sources and 300,000 in Western sources. Those casualty totals are not a shared census.",
  story: {
    cause: "A new emperor sat in the great city. Arab ships and soldiers came against him.",
    what: "His sailors sprayed burning liquid onto the enemy fleet.",
    consequence: "The attackers left the next summer. The emperor kept his city.",
  },
};

export const battleOfTalas: EraEvent = {
  id: 'battle_of_talas_751',
  date: '0751-07',
  precision: 'month',
  title: 'Battle of Talas',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Tang', 'Abbasid'],
  figures: ['gao_xianzhi', 'ziyad_ibn_salih'],
  levels: {
    primary: {
      cause: "By 751 Tang soldiers and Abbasid troops were both pushing into Central Asia, and their hosts met beside the Talas River.",
      what: "Gao Xianzhi led the Chinese side and Ziyad ibn Salih the Arab side, until Turkic riders joined the Abbasids and the Tang line broke.",
      consequence: "The defeat ended Tang power beyond the river and stopped a further Chinese advance across the steppe.",
    },
    secondary: {
      cause: "Governor-General Kao Hsien-chih, also remembered as Go Seong-ji, had intervened for Ferghana, taken Chach, and beheaded its ruler after promising safe passage. The new caliphate, risen in place of the fallen Umayyads, sent its general to punish that officer and to plant fresh authority on the frontier.",
      what: "Near the Kyrgyz and Kazakh border the empires struggled for five days. Qarluq Turks then came in on the caliphal flank. Notices from China hint those horsemen had served the imperial army and switched during the combat, sealing its doom.",
      consequence: "Westward pressure from China ceased. Diplomacy resumed when an envoy reached the imperial court in December 752. The steppe frontier no longer offered an easy road for further garrisons from the east.",
    },
    university: {
      cause: "Dating stays loose. A dynastic span runs from May to September, while July is the sharper claim for the clash. Christopher Beckwith and David Graff have been cited for a modern estimate of about thirty thousand fighters on each side, against Chinese notices of a vast host and Arab notices that put the Tang contingent at one hundred thousand. Kallie Szczepanski records the Chinese figure of thirty thousand Tang soldiers and the Arab figure of one hundred thousand Chinese.",
      what: "The tactical crux was Karluk allegiance. Some readings make those mercenaries partners of the caliphate from the outset. Others, following a Chinese implication of treachery, make them turncoats who changed sides after several days and thereby doomed Gao’s corps. Tibetan contingents are also placed against him. None of the tallies is firm enough to restore a reliable order of battle.",
      consequence: "Territory is clearer than the killing. Rule in Transoxania was consolidated for the Abbasids and presence from China ended, which halted further expansion toward the west. A famous claim that captives taught papermaking to West Asia is disputed by other findings. Manufacture across the Islamic world is safer to date from the first Baghdad mill of 794 to 795, when paper began to replace papyrus.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Talas",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.thoughtco.com/the-battle-of-talas-195186",
      publisher: "ThoughtCo",
    },
  ],
  note: "Gao Xianzhi, Kao Hsien-chih, and Go Seong-ji are spellings of the Tang commander. Ziyad ibn Salih, the Talas River, the year 751, and a Tang defeat that ended Chinese expansion there are shared. July is the narrower date. The dynastic span is May to September. Karluk and Qarluq name the same riders, cast either as defectors or as Abbasid allies from the start. Papermaking by prisoners is asserted by Kallie Szczepanski and marked disputed where Beckwith’s battlefield narrative is fuller. A Baghdad mill in 794 to 795 is the firmer date for Islamic paper.",
  story: {
    cause: "Chinese soldiers and Arab soldiers faced each other by a far river.",
    what: "Each side had its own captain on that riverbank.",
    consequence: "The Chinese soldiers were beaten. Their push farther into inner Asia halted.",
  },
};

export const battleOfLechfeld: EraEvent = {
  id: 'battle_of_lechfeld_955',
  date: '0955-08',
  precision: 'month',
  title: 'Battle of Lechfeld',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Germany', 'Magyars'],
  figures: ['otto_i'],
  levels: {
    primary: {
      cause: "In August 955 Magyar forces campaigned in Bavaria, and King Otto I brought a German army against them on the Lechfeld plain.",
      what: "The Battle of Lechfeld was Otto’s victory. His host defeated the Magyar warriors on that ground.",
      consequence: "The Magyars lost the battle, and their leaders were put to death. In 962 Otto was crowned Holy Roman emperor.",
    },
    secondary: {
      cause: "Years of steppe incursions had left the duchies ready, at last, to follow one monarch into a major action. He gathered vassals by alliance and pressure instead of trusting a single tribal contingent, and the plain he fought on lies in Bavaria.",
      what: "German ranks held when the horse-archers closed, and the Magyar onset failed. Flight became a pursuit, and captains who lived through the field were afterwards executed. Otto commanded in person on the Lechfeld.",
      consequence: "The stopped invasion made him the ruler who had met a great raid in Bavaria and broken it. Coronation as Holy Roman emperor in 962 followed that stronger standing and tied the plain to the story of the empire.",
    },
    university: {
      cause: "Neil MacGregor, discussing why the king is now less famous than Charlemagne, stresses a political decision: payments to the nomads had failed, so coercion and old alliances had to produce an army large enough for a head-on meeting. That is a thesis about coalition management inside a quarrelsome realm. It fits a battle fought by a composite host on a Bavarian plain in August 955, whatever the precise roll of contingents.",
      what: "Head-counts refuse to settle. A popular estimate sets about eight to ten thousand Germans against a Magyar body of similar size. The campaign tradition prefers seven to nine thousand heavy horse and foot, a garrison, and siege gear, against eight to ten thousand mounted archers led by the harka Bulcsú and the chiefs Lél and Súr. The calendar likewise splits between a single dated day early in August and a three-day sequence, with storms and floodwater punishing the withdrawal in the extended telling. Widukind of Corvey and a life of Ulrich of Augsburg carry the Latin narrative from the German side.",
      consequence: "Execution of the captured chiefs was meant as a warning, and imperial anointing in 962 was the constitutional prize. Some modern summaries stop at that warning. The Latin tradition goes further and treats the plain as the end of major nomad invasions of the western kingdoms. How final the halt was can be argued. A Magyar defeat in Bavaria, followed by Otto’s coronation, is the sequence that does not depend on the argument.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Lechfeld",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/articles/forgotten-military-leaders",
      publisher: "History.com",
    },
  ],
  note: "The campaign narrative dates 10 to 12 August 955 on the Lechfeld near Augsburg, names Otto I against Bulcsú, Lél, and Súr, and describes rain, pursuit, hangings, and an imperial coronation in 962, with Widukind and a life of Ulrich as guides. Strengths there are about 7,000 to 9,000 against 8,000 to 10,000 horse-archers. Neil MacGregor, in a History.com account, dates 10 August 955, gives roughly 8,000 to 10,000 a side, and also links the executions to the coronation of 962. August 955, Bavaria, the defeat, the executions, and 962 are shared. The extra days and the rain are not.",
  story: {
    cause: "A mighty ruler led his men across a flat meadow.",
    what: "That clash is remembered there. The mighty ruler directed his men.",
    consequence: "The horse-riders lost on that meadow. Years later he received a higher crown.",
  },
};

export const leoIii: EraFigure = {
  id: 'leo_iii',
  name: 'Leo III',
  role: 'ruler',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'Both accounts call him the Isaurian and give the reign as 717 to 741. One dates the Arab attack from 15 August 717. The other dates the end of the siege to 15 August 718.',
  bio: {
    primary:
      'Leo III, the Isaurian, was Byzantine emperor from 717, and he held Constantinople when an Arab siege failed in August 718.',
    secondary:
      'Leo III, called the Isaurian, took the Byzantine throne in 717 and met an Arab siege of Constantinople led under Umayyad rule. Greek fire, named in both lives, was used against the attackers’ ships. In August 718 the Arabs withdrew. His reign is counted to 741. One life dates 15 August 717 as the start of the assault, and the other dates 15 August 718 as the day the siege was lifted, so those days stay out of his story.',
    university:
      'Leo III is the Isaurian emperor whose reign both accounts run from 717 to 741, and who faced the Arab siege of Constantinople. He had gained the throne in that opening year, before the city was enclosed. The weapon both credit in the fighting at sea is Greek fire. Walls protected the capital, though only one account calls them Theodosian. In August 718 the besieging army withdrew, and he was still emperor. A numbered day in August is not stable: one account puts 15 August at the beginning in 717, and the other puts 15 August at the end in 718. Bulgar allies, a general named Maslama, and a winter of famine are told in only one account. His life here is the reign, the defence of the capital, and the Arab withdrawal in August 718.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(717%E2%80%93718)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/people/history/ancient-history-late-roman-and-byzantine-biographies/leo-iii',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const gaoXianzhi: EraFigure = {
  id: 'gao_xianzhi',
  name: 'Gao Xianzhi',
  role: 'commander',
  country: 'Tang',
  allegiance: 'Tang',
  note: 'One account spells him Gao Xianzhi. The other spells him Kao Hsien-chih and adds Go Seong-ji. Only that second account calls him Korean and tells of a king killed at Chach.',
  bio: {
    primary:
      'Gao Xianzhi, also spelled Kao Hsien-chih, commanded the Tang army that the Abbasids defeated at the Talas River in July 751.',
    secondary:
      'Gao Xianzhi led China’s western army at Talas in July 751. The other spelling of his name is Kao Hsien-chih. Ziyad ibn Salih commanded the Abbasid army that beat him. The fight lay near the modern border of Kyrgyzstan and Kazakhstan. One account calls Gao a man of Korean origin. The other does not, so that origin is not part of this life. The life they share is his command of the Tang force and its defeat.',
    university:
      'The Tang commander at the Talas River in July 751 is named Gao Xianzhi in one account and Kao Hsien-chih in the other, with a further form, Go Seong-ji, added beside the second spelling. He led the Tang army against the Abbasid force of Ziyad ibn Salih and was defeated. One account alone says he was Korean by origin and that he had betrayed a king at Chach on the way to the battle. Those episodes are omitted. Riders called Karluks or Qarluqs figure in the defeat, but the accounts do not agree whether they changed sides or were already with the Abbasids, so his life does not settle that question. What remains is his command of the losing Tang army at Talas in July 751, and the check that loss placed on further Tang expansion in Central Asia.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Talas', publisher: 'Wikipedia' },
    { url: 'https://www.thoughtco.com/the-battle-of-talas-195186', publisher: 'ThoughtCo' },
  ],
};

export const ziyadIbnSalih: EraFigure = {
  id: 'ziyad_ibn_salih',
  name: 'Ziyad ibn Salih',
  role: 'commander',
  country: 'Abbasid',
  allegiance: 'Abbasid',
  note: 'Both accounts spell his name Ziyad ibn Salih and place him in command of the Abbasid army at Talas in July 751. They do not agree how the Karluk, or Qarluq, riders joined him.',
  bio: {
    primary:
      'Ziyad ibn Salih commanded the Abbasid army that defeated Gao Xianzhi’s Tang force at the Talas River in July 751.',
    secondary:
      'Ziyad ibn Salih led the Abbasid host at Talas in July 751, and that host defeated the Tang army. The Tang general opposite him is Gao Xianzhi, also spelled Kao Hsien-chih. Both accounts place the river near present-day Kyrgyzstan and Kazakhstan. A Turkic contingent is connected with his success, under the spellings Karluk and Qarluq, but the accounts differ on whether those riders defected or began as his allies. His life here is the command and the victory.',
    university:
      'Ziyad ibn Salih is the Abbasid commander named in both accounts at the Battle of Talas. In July 751 his army defeated the Tang force led by Gao Xianzhi, whose name the other account spells Kao Hsien-chih. The ground was the Talas River, near the border of today’s Kyrgyzstan and Kazakhstan. One account calls Ziyad a brilliant tactician and gives him Tibetan and Uighur allies before the battle. The other names him as the Abbasid leader without that praise or that list, so the praise and the list are not required for his life. Karluk or Qarluq riders are part of the victory in both accounts, with an open disagreement about the moment they joined him. The life they share is his command of the Abbasid army and its defeat of the Tang army at Talas.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Talas', publisher: 'Wikipedia' },
    { url: 'https://www.thoughtco.com/the-battle-of-talas-195186', publisher: 'ThoughtCo' },
  ],
};

export const ottoI: EraFigure = {
  id: 'otto_i',
  name: 'Otto I',
  role: 'king',
  country: 'Germany',
  allegiance: 'Germany',
  note: 'Both accounts call him Otto the Great as well as Otto I. One dates Lechfeld to 10 August 955. The other dates it 10–12 August 955. Both place the imperial crowning in 962 after the battle.',
  story: 'The German king beat the Magyars on the Lechfeld in August 955. He received the imperial crown in 962.',
  bio: {
    primary:
      'King Otto I, also called Otto the Great, defeated the Magyars on the Lechfeld in August 955 and was crowned Holy Roman emperor in 962.',
    secondary:
      'Otto ruled the German kingdom when Magyar horsemen struck his lands. At the Battle of Lechfeld, in August 955, his host beat them on a Bavarian plain. One chronicle limits the fighting to 10 August, and another extends it to 12 August. In 962 he received the imperial crown, and each account sets that honour after the victory. He is the king both name as the victor.',
    university:
      'Otto I is the king, called the Great in both accounts, who commanded at Lechfeld in Bavaria during August 955 and defeated the Magyar army there. The day of the fighting is given as 10 August in one account and as 10 to 12 August in the other, so his life is tied to the month, not to one morning. Army strengths are printed, but they do not match, and are omitted. In 962 he was crowned Holy Roman emperor. The longer account says the crown followed from the authority the victory gave him. The shorter account places the crowning later in his story, once Lechfeld was behind him. A report that Hungarian campaigns toward the west then ceased is not in both accounts. The life they share is the kingship, the victory over the Magyars, and the imperial crowning of 962.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lechfeld', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/forgotten-military-leaders', publisher: 'History.com' },
  ],
};

export const battleOfYarmouk: EraEvent = {
  id: 'battle_of_yarmouk_636',
  date: '0636-08-15',
  precision: 'day',
  title: 'Battle of Yarmouk',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Arabs'],
  figures: ['khalid_ibn_al_walid', 'heraclius'],
  levels: {
    primary: {
      cause:
        'On 15 August 636 a Byzantine army sent by Emperor Heraclius met an Arab army beside the Yarmouk River, where Syria and Jordan now meet.',
      what:
        'The fighting lasted six days. Khalid ibn al-Walid led the Arabs, and they defeated the larger Byzantine force.',
      consequence:
        'The Arabs were victorious, and Syria passed from Byzantine rule. One telling names the defeated empire Roman and counts Syria among the eastern lands it lost.',
    },
    secondary: {
      cause:
        'Arab soldiers were already in Syria when the imperial court gathered a new host. Heraclius was the emperor behind that muster, and both reports place him at Antioch rather than in the line. Both set the collision on the Yarmouk, along the present frontier of Syria and Jordan, and both open the action on 15 August in the year 636.',
      what:
        'Khalid ibn al-Walid is the Arab commander named in each report. Imperial numbers were greater than his. An early push by that greater host is drawn in only one report, so the push is not treated as the story of the fight. The story they share is a contest of six days that closed with the Arab side holding the ground and the imperial side broken.',
      consequence:
        'Syria did not stay an imperial possession. The compact statement says Byzantine government there ended with the victory. The longer statement speaks of a Roman withdrawal from eastern provinces, naming Syria and also Egypt across later years. Egypt appears only once, and is omitted. The result retained is Arab success and the loss of Syria.',
    },
    university: {
      cause:
        'The engagement called Yarmouk, and also Yarmuk, falls in August 636 and opened on the fifteenth day of that month. Arab fighters stood on one side. Opposite them stood troops of the empire styled Byzantine in one report and Roman in the other, the army of Emperor Heraclius. Both reports place him at Antioch, supervising or staying clear of the field, so he is not described as a man in the ranks. Counts of the armies do not match, and none is repeated. The cause is the meeting of his soldiers and the Arabs beside the river that now forms part of the frontier between Syria and Jordan.',
      what:
        'Wherever the fight is told, Khalid ibn al-Walid commands the Arabs. His opponents were more numerous, and the contest ran for six days instead of ending at the first onset. One report sketches an early imperial breakthrough, a pause, and a later mounted attack that sealed the ways off the plain. The other report splits the same span into successive days without that mounted story. Those movements are not told twice, so they are not offered as the description. What both describe is Khalid’s command, a six-day battle at the river, and the ruin of the imperial army.',
      consequence:
        'Victory lay with the Arabs. Imperial authority in Syria did not outlast the battle. One report says the clash effectively finished that authority. The other folds the loss of Syria into a broader retirement from the east, and it adds Egypt, which is missing from the first report and is therefore dropped. No claim is made about a religious redrawing of the continent, a theme only the longer report pursues. The consequence the pair allow is the beating of the imperial army at the Yarmouk in August 636, and Syria no longer counted as its province.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Yarmouk', publisher: 'Wikipedia' },
    { url: 'https://www.thecollector.com/why-is-the-battle-of-yarmouk-so-important/', publisher: 'TheCollector' },
  ],
  note: 'Both accounts open the battle on 15 August 636 and say it lasted six days. One also prints the span 15–20 August. Both place Emperor Heraclius at Antioch, not in the ranks, and both name Khalid ibn al-Walid on the Arab side. One calls the empire Roman and the other Byzantine. Troop figures are not the same in both. Egypt is named among later losses in only one.',
  story: {
    cause: "The emperor’s huge host faced Arab fighters beside a dry riverbed.",
    what: "The clash ran six days. A clever captain beat the bigger host.",
    consequence: "The winners took Syria out of the old empire’s hands.",
  },
};

export const battleOfBrunanburh: EraEvent = {
  id: 'battle_of_brunanburh_937',
  date: '0937',
  precision: 'year',
  title: 'Battle of Brunanburh',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland', 'Strathclyde', 'Dublin'],
  figures: ['athelstan', 'edmund', 'constantine_ii', 'owain_of_strathclyde', 'olaf_of_dublin'],
  levels: {
    primary: {
      cause:
        'In 937 King Æthelstan, also called Athelstan, faced Constantine II of Scotland, Owain of Strathclyde, and Olaf of Dublin.',
      what:
        'The armies met at Brunanburh. Æthelstan and his brother Edmund led the English, and the coalition was defeated.',
      consequence:
        'The victory was Æthelstan’s. The coalition he faced at Brunanburh did not overthrow his rule in England.',
    },
    secondary: {
      cause:
        'Enemies combined to check Æthelstan after his power had reached towards the north. Constantine II stood for the Scots, Owain for Strathclyde, and Olaf for Dublin. One spelling of Olaf’s name is Guthfrithson, and the other is Guthfrithsson. A month of August is attached, in a single record, to a sailing from Dublin, so no month is used. The cause both records give is that alliance, drawn up against the English king in 937.',
      what:
        'Brunanburh is the name of the fight in both records. Edmund, brother of the king, is set beside him in the host that won. One record calls that host West Saxon and Mercian, and the other speaks of the king and the prince together. The labels differ, so the host is simply theirs. One record calls the fighting savage, and the other calls a fierce struggle lasting through the day. The shared event is their defeat of the coalition.',
      consequence:
        'Æthelstan prevailed, and the allied attack failed. A tale of five young kings slain, among them a son of Constantine, is marked in one record as what people said, not as a fixed total, so no death count is given. Neither record supplies a matching number of soldiers. The result kept is the English success of 937, and the failure of Olaf, Constantine, and Owain.',
    },
    university: {
      cause:
        'The battle of 937 brought the English king, written Æthelstan and also Athelstan, against a joint enemy. Scotland’s Constantine II, Strathclyde’s Owain, and Dublin’s Olaf entered that alliance, the Dublin leader’s name taking an extra s in one printing. Why they combined is told with different emphasis. One side stresses a bid to hold the king at bay after advances into the north. The other side stresses a pact formed once it seemed he could be beaten only by several foes at once. Those motives are not the same sentence, so the cause stays with the pact itself and with the year.',
      what:
        'On the field called Brunanburh the king and his brother Edmund commanded the side that won. Finer names for their followers, West Saxons and Mercians in one telling, are absent from the other, and are not insisted on. The struggle is described as savage, or as fierce and day-long, but the blows are not itemised in both places. A modern town is likewise unstable. One telling prints Bromborough on the Wirral, and the other says the site remains uncertain, so no town is stated. The action both support is the defeat of the allied kings by Æthelstan and Edmund.',
      consequence:
        'The coalition lost, and the English king’s victory stood. Claims that the day forged a national identity, or that it was the greatest Saxon triumph ever won, appear in single tellings and are not repeated as fact. Casualty talk of several kings and earls is hedged or poetic, and is omitted, as are any figures for the armies. What remains after those extras fall away is a completed battle in 937, won by Æthelstan, in which Constantine, Owain, and Olaf did not gain the overthrow they had sought.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brunanburh', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/british-and-irish-history/battle-brunanburh', publisher: 'Encyclopedia.com' },
    { url: 'https://www.nottingham.ac.uk/news/new-book-by-nottingham-academics-paves-the-way-for-ending-the-debate-on-location-of-historic-british-battle', publisher: 'University of Nottingham' },
  ],
  note: 'Wikipedia’s infobox identifies Bromborough on the Wirral as the battle location. The University of Nottingham’s study says the evidence points to Bromborough and explains the place-name evidence. The Oxford Companion says the site remains uncertain and names Brough or Aldborough as possibilities if the Dublin fleet used the Humber. Bromborough is therefore the identification used here, with that uncertainty retained.',
  mapNote: 'Bromborough, Wirral, the place-name identification used for Æthelstan’s victory in 937.',
  story: {
    cause: "A southern ruler stood up to three northern and seaborne chiefs.",
    what: "His men and his sibling broke the joined chiefs there.",
    consequence: "The southern ruler stayed in charge. The joined chiefs could not throw him down.",
  },
};

export const battleOfBachDang: EraEvent = {
  id: 'battle_of_bach_dang_938',
  date: '0938',
  precision: 'year',
  title: 'Battle of Bạch Đằng',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Vietnam', 'China'],
  figures: ['ngo_quyen'],
  levels: {
    primary: {
      cause:
        'In 938 Ngô Quyền, also spelled Ngo Quyen, faced a Chinese force at the Bạch Đằng River in Vietnam.',
      what:
        'He commanded the defenders and defeated the Chinese on that river. One record calls the losers the Southern Han.',
      consequence:
        'Chinese rule in that part of Vietnam ended with his victory. One record says he then proclaimed an independent Vietnam.',
    },
    secondary: {
      cause:
        'A Chinese force stood against the Vietnamese leader whose name is also written Ngo Quyen. The water named for the meeting is the Bach Dang, printed Bạch Đằng in the longer record, and that record places it in the north of Vietnam. It dates the clash to late 938, and its dated line says December, while the shorter record gives the year alone. The year 938 is the date used. A bay called Hạ Long is named only once, and stays out.',
      what:
        'Ngô Quyền led his own men, and he beat the Chinese beside the river. The shorter record calls this the Battle of Bach Dang River and stops at the defeat. The longer record adds a naval character, and it names the Southern Han as the Chinese state involved. Those extras are not in both, so they are not the description. The description they share is his victory over the Chinese force at the river in 938.',
      consequence:
        'Government of the country by the Chinese did not survive the success. The shorter record has him proclaim an independent Vietnam. The longer record says he closed an era of Chinese domination, and it calls the success a turning point, a judgement the shorter record does not make. What they share is the Chinese defeat and the end of Chinese rule there.',
    },
    university: {
      cause:
        'The river battle of 938 set Ngô Quyền, the form Ngo Quyen beside it, against soldiers described in both places as Chinese. He is a Vietnamese leader in the shorter place and a Viet lord of a local domain in the longer one, so the local title is not required for the cause. Nor is the month. Late in the year, and December on a dated line, occur in a single place, while the other place prints 938 and nothing finer. A northern bay is likewise single. The cause retained is the meeting with a Chinese force at the Bach Dang, or Bạch Đằng, River during that year.',
      what:
        'Command of the defenders rested with Ngô Quyền, and the Chinese were defeated. One place identifies their polity as the Southern Han and treats the action as a fight on the water. The other place does not name that polity or that element, and it does not need them. Strengths and losses are printed in one place only, and are omitted. The course both places describe is simple: his force won at the river against the Chinese who had come against him.',
      consequence:
        'The Chinese hold on the country ended. Independence is the word of the shorter place, which says he proclaimed an independent Vietnam. The longer place says the victory put an end to a long spell of Chinese domination and treats the day as a turning point in Vietnamese history. The proclamation, the named era, and the turning point are not all in both, so they are not all asserted. The consequence asserted is the one they both allow: after Bạch Đằng, Chinese rule in that land was finished.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_(938)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts date the battle to 938 and say Ngô Quyền, also spelled Ngo Quyen, defeated a Chinese force at the Bạch Đằng River, also written Bach Dang, and that Chinese rule there ended. One account says late 938, and December on its dated line, calls the enemy the Southern Han, and describes a naval battle. The other says he proclaimed an independent Vietnam.',
  story: {
    cause: "A local captain met northern fighters beside the wide water.",
    what: "He led the home fighters and beat the northern men.",
    consequence: "Foreign control in that land stopped after his win.",
  },
};

export const khalidIbnAlWalid: EraFigure = {
  id: 'khalid_ibn_al_walid',
  name: 'Khalid ibn al-Walid',
  role: 'commander',
  country: 'Arabs',
  allegiance: 'Arabs',
  note: 'Both accounts name him as the Arab commander at the Yarmouk in August 636 and say the fight lasted six days. Both place Heraclius at Antioch. One calls the defeated army Roman and the other Byzantine.',
  story: 'The Arab commander beat Heraclius’s larger host at the Yarmouk. The struggle lasted six days in August 636.',
  bio: {
    primary:
      'Khalid ibn al-Walid led the Arab army that defeated Emperor Heraclius’s larger Byzantine force at the Yarmouk River in August 636, after six days of fighting.',
    secondary:
      'Khalid ibn al-Walid is the Arab commander named for the Yarmouk, where Syria and Jordan now meet. In August 636 his host beat the imperial soldiers of Emperor Heraclius, a host one report calls Roman and the other Byzantine. Heraclius himself was at Antioch, not in the line. The life they share is Khalid’s command and the six-day victory.',
    university:
      'The Arab leader at the river battle of August 636 is Khalid ibn al-Walid, and both reports give him command against the larger army of Emperor Heraclius. That army is Byzantine in one report and Roman in the other, two styles for the same empire. Heraclius remained at Antioch, so Khalid’s opponent on the ground was the imperial host rather than the emperor in person. Army totals do not agree and are omitted. What the two reports give him is command of the Arabs, a fight of six days from 15 August, and the defeat that cost the empire Syria.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Yarmouk', publisher: 'Wikipedia' },
    { url: 'https://www.thecollector.com/why-is-the-battle-of-yarmouk-so-important/', publisher: 'TheCollector' },
  ],
};

export const athelstan: EraFigure = {
  id: 'athelstan',
  name: 'Æthelstan',
  role: 'king',
  country: 'England',
  allegiance: 'England',
  note: 'One account spells him Æthelstan and the other Athelstan. Both place his victory at Brunanburh in 937, with his brother Edmund, over Constantine II, Owain, and Olaf. The site is Bromborough in one account and uncertain in the other.',
  story: 'With his brother Edmund he broke the coalition at Brunanburh in 937.',
  bio: {
    primary:
      'Æthelstan, also called Athelstan, was the English king who in 937, with his brother Edmund, defeated the coalition of Constantine, Owain, and Olaf at Brunanburh.',
    secondary:
      'Æthelstan ruled in England when Constantine II of Scotland, Owain of Strathclyde, and Olaf of Dublin combined against him. At Brunanburh in 937 he and Edmund won. One record spells the Dublin king Guthfrithson, and another Guthfrithsson. The field’s modern town is not stable, one record offering Bromborough and the other leaving the site uncertain, so his life is tied to the battle’s name and the year, not to a map point.',
    university:
      'The king written Æthelstan, and Athelstan in the other printing, met a triple alliance at Brunanburh in 937 and defeated it. Constantine II, Owain, and Olaf are the allied leaders both printings name, with Olaf’s byname varying by a letter. Edmund, his brother, stood with him in the host that won. Praise that makes the day the summit of the reign, or that makes it the birth of an English nation, is each confined to one printing and is not part of the life. Nor is a burial place or a count of the dead. The life they share is the kingship, the brother beside him, and the victory over that alliance.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brunanburh', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/british-and-irish-history/battle-brunanburh', publisher: 'Encyclopedia.com' },
  ],
};

export const ngoQuyen: EraFigure = {
  id: 'ngo_quyen',
  name: 'Ngô Quyền',
  role: 'ruler',
  country: 'Vietnam',
  allegiance: 'Vietnam',
  note: 'One account spells him Ngô Quyền and the other Ngo Quyen. Both say he defeated the Chinese at the Bach Dang, or Bạch Đằng, River in 938 and that Chinese rule ended. Southern Han, a naval fight, and December are in only one.',
  story: 'A force from China lost on that river in 938. Outside rule in that land then closed.',
  bio: {
    primary:
      'Ngô Quyền, also spelled Ngo Quyen, defeated a Chinese force at the Bạch Đằng River in 938, and Chinese rule in that part of Vietnam ended.',
    secondary:
      'Ngô Quyền is the Vietnamese leader who beat the Chinese at the Bach Dang River in 938. The longer spelling of the water is Bạch Đằng, and the shorter form of his name is Ngo Quyen. One record alone calls the defeated state the Southern Han and dates the fight to late 938, so the life uses the year and the Chinese defeat. It also records that Chinese domination of the country finished with him.',
    university:
      'The victor at the river in 938 is named Ngô Quyền and also Ngo Quyen. Both accounts make him the leader who defeated a Chinese force there, and both tie that defeat to the end of Chinese rule, whether by a proclamation of an independent Vietnam or by the close of a long domination. A naval setting, the Southern Han, a December date, and a northern bay appear in one account and are omitted. No army totals are shared. The life retained is his command in 938, the victory at Bạch Đằng, and the finish of Chinese government in that land.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_(938)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const heraclius: EraFigure = {
  id: 'heraclius',
  name: 'Heraclius',
  role: 'emperor',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'Both accounts place him at Antioch during the Yarmouk, not in the ranks, and both date the battle to August 636 with six days of fighting. One calls the defeated army Roman and the other Byzantine. One says he was unable to fight and names Theodore and Vahan. The other says he supervised the expedition from Antioch.',
  story: 'He remained off the field in the Syrian city. Imperial Syria was lost when the river struggle ended.',
  bio: {
    primary:
      'Emperor Heraclius stayed at Antioch while Khalid ibn al-Walid’s Arabs defeated his army at the Yarmouk in August 636, after six days of fighting.',
    secondary:
      'Heraclius was the emperor behind the host that met the Arabs beside the river now lying on the frontier of Syria and Jordan. Both reports leave him in Antioch and keep him off the field itself. Command of the Arabs rested with Khalid ibn al-Walid. The struggle ran for six days from the middle of August 636 and ended in an Arab success, and Syria ceased to be an imperial possession. One report calls that empire Roman. The other calls it Byzantine.',
    university:
      'The imperial ruler named for the river battle of 636 is Heraclius, and both reports place him at Antioch while the fighting went on, so he is not described as a man standing in the line. Khalid ibn al-Walid commanded the Arabs opposite the larger imperial host. The opening day is the fifteenth of August, and the contest lasted six days. One report says Heraclius was unable to fight and names two generals, Theodore and Vahan, as the men who held the command on the ground. The other says he supervised the expedition from Antioch and does not name those generals, so the life does not assign the field command to them. Troop totals disagree and are omitted. What both reports give him is the imperial rank, a station at Antioch, and the defeat that cost his government Syria.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Yarmouk', publisher: 'Wikipedia' },
    { url: 'https://www.thecollector.com/why-is-the-battle-of-yarmouk-so-important/', publisher: 'TheCollector' },
  ],
};

export const edmund: EraFigure = {
  id: 'edmund',
  name: 'Edmund',
  role: 'commander',
  country: 'England',
  allegiance: 'England',
  note: 'Both accounts name him with Æthelstan, also spelled Athelstan, at Brunanburh in 937, on the side that won. One calls him the king’s brother. The other names his army beside Æthelstan and does not use that kinship word.',
  bio: {
    primary:
      'Edmund is named with King Æthelstan, also called Athelstan, in the English host that defeated Constantine, Owain, and Olaf at Brunanburh in 937.',
    secondary:
      'At Brunanburh in 937 Edmund appears beside Æthelstan, the English king whose name is also printed Athelstan. The enemies were Constantine II of Scotland, Owain of Strathclyde, and Olaf of Dublin. One printing of Olaf’s byname is Guthfrithson and the other is Guthfrithsson. The English host won. One account alone calls Edmund the king’s brother, so that kinship is not treated as settled here. The life they share is his place in the winning host and the year of the battle.',
    university:
      'Edmund is the man both accounts set with the English king at Brunanburh in 937, written Æthelstan in one and Athelstan in the other. The coalition they faced was Constantine II, Owain, and Olaf, the Dublin leader’s byname differing by a letter. The English side prevailed. A kinship word, brother, is printed in only one account, and a verse there calls the pair king and prince, so neither title for Edmund is required. West Saxons and Mercians are named for their followers in only one account. A count of slain kings is marked as something said, and the modern town of the field is Bromborough in one account and uncertain in the other. Those extras fall away. What remains is Edmund’s presence with the king in the host that won.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brunanburh', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/british-and-irish-history/battle-brunanburh', publisher: 'Encyclopedia.com' },
  ],
};

export const constantineIi: EraFigure = {
  id: 'constantine_ii',
  name: 'Constantine II',
  role: 'king',
  country: 'Scotland',
  allegiance: 'Scotland',
  note: 'Both accounts name him king of Scotland in the coalition with Owain of Strathclyde and Olaf of Dublin that Æthelstan, also spelled Athelstan, defeated at Brunanburh in 937. A report that his son was killed is marked as something said, in only one account.',
  bio: {
    primary:
      'Constantine II, king of Scotland, joined Owain of Strathclyde and Olaf of Dublin against Æthelstan at Brunanburh in 937, and the coalition was defeated.',
    secondary:
      'Constantine II ruled in Scotland when he entered an alliance with Owain of Strathclyde and with Olaf, the king from Dublin, against the English king Æthelstan, also called Athelstan. The fight was Brunanburh, in 937. Olaf’s byname is Guthfrithson in one account and Guthfrithsson in the other. The alliance lost. A tale that a son of Constantine was killed is marked as what people said, not as a fixed fact, so no death is stated. His life here is the Scottish kingship, the alliance, and the defeat.',
    university:
      'The Scottish king at Brunanburh in 937 is Constantine II. Both accounts place him in the coalition with Owain of Strathclyde and with Olaf of Dublin, whose byname gains a letter in one printing, and both record that Æthelstan, also written Athelstan, defeated that coalition. Edmund is named on the English side beside the king. Motives for the alliance are not told in the same words, one stressing a check upon northern advances and the other a pact formed because several foes were needed, so the cause stays with the pact and the year. A report that five young kings died, among them a son of Constantine, is hedged as something said and is omitted. The field’s modern town is likewise unstable. The life retained is his kingship in Scotland, his part in the alliance, and the loss at Brunanburh.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brunanburh', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/british-and-irish-history/battle-brunanburh', publisher: 'Encyclopedia.com' },
  ],
};

export const owainOfStrathclyde: EraFigure = {
  id: 'owain_of_strathclyde',
  name: 'Owain',
  role: 'king',
  country: 'Strathclyde',
  allegiance: 'Strathclyde',
  note: 'Both accounts call him Owain of Strathclyde and place him with Constantine II and Olaf of Dublin in the alliance Æthelstan defeated at Brunanburh in 937. One account also writes Owen.',
  bio: {
    primary:
      'Owain, king of Strathclyde, joined Constantine II of Scotland and Olaf of Dublin against Æthelstan at Brunanburh in 937, and the allied attack failed.',
    secondary:
      'Owain led Strathclyde in the coalition that faced the English king at Brunanburh in 937. Constantine II stood for Scotland, and Olaf, also called by a patronymic that ends in one s or two, stood for Dublin. The English king is Æthelstan in one spelling and Athelstan in the other. Their attack did not overthrow him. One later sentence in a single account writes the Strathclyde king as Owen, so this life keeps the form Owain, which both accounts use for him. No separate fate after the defeat is given in both.',
    university:
      'The Strathclyde king named for the battle of 937 is Owain. Both accounts set him with Constantine II of Scotland and with Olaf of Dublin in the alliance that Æthelstan, also printed Athelstan, defeated at Brunanburh. A second spelling, Owen, appears in one account beside Owain, and is not required. Edmund is named with the English king in the host that won. Nothing stable is said about where the field lay: one account offers Bromborough on the Wirral, and the other says the site remains uncertain, so no town is stated. Casualty lists and army strengths are likewise single or poetic. What both accounts allow is his kingship in Strathclyde, his place in the losing alliance, and the English victory of that year.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brunanburh', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/british-and-irish-history/battle-brunanburh', publisher: 'Encyclopedia.com' },
  ],
};

export const olafOfDublin: EraFigure = {
  id: 'olaf_of_dublin',
  name: 'Olaf',
  role: 'king',
  country: 'Dublin',
  allegiance: 'Dublin',
  note: 'One account spells his byname Guthfrithson and the other Guthfrithsson. Both place him, with Constantine II and Owain, in the alliance defeated at Brunanburh in 937. A sailing from Dublin in August is in only one account.',
  bio: {
    primary:
      'Olaf of Dublin joined Constantine II of Scotland and Owain of Strathclyde against Æthelstan at Brunanburh in 937, and the coalition he entered was defeated.',
    secondary:
      'Olaf came from Dublin into the alliance that fought Æthelstan, also called Athelstan, at Brunanburh in 937. Constantine II of Scotland and Owain of Strathclyde were the other allied kings both accounts name. One account spells the Dublin king’s byname Guthfrithson. The other spells it Guthfrithsson. The alliance failed. A voyage from Dublin in a stated month, and a landing on the Humber, are not affirmed in both accounts, so his life is tied to Dublin, the year, and the defeat rather than to a route.',
    university:
      'The Dublin king at Brunanburh in 937 is Olaf, and both accounts place him with Constantine II and Owain against the English king written Æthelstan and also Athelstan. The patronymic is Guthfrithson in one printing and Guthfrithsson in the other. Edmund stood with the English king in the host that won, and the coalition did not gain the overthrow it sought. One account says Olaf sailed from Dublin in August. The other mentions a Dublin fleet on the Humber only as a possibility, and it says the site of the battle remains uncertain, so no sailing and no river mouth enter this life. Praise of the victory as a national beginning is confined to single tellings. The life they share is the Dublin kingship, the alliance, and the defeat in 937.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brunanburh', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/modern-europe/british-and-irish-history/battle-brunanburh', publisher: 'Encyclopedia.com' },
  ],
};


export const battleOfGuadalete: EraEvent = {
  id: 'battle_of_guadalete_711',
  date: '0711-07',
  precision: 'month',
  title: 'Battle of Guadalete',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Visigoths', 'Berbers'],
  figures: ['tariq_ibn_ziyad', 'roderic'],
  levels: {
    primary: {
      cause: "In 711 Tariq ibn Ziyad led a Berber and Arab force out of North Africa against Roderic and the Visigothic kingdom in Spain.",
      what: "They fought in the south of the peninsula, near a stretch of water whose exact site is still unknown. Tariq’s men defeated the Visigoths, and the king was killed.",
      consequence: "The defeat opened Iberia to the Umayyad conquest. It was the first major battle of that conquest, and the Visigothic kingdom could not hold the south.",
    },
    secondary: {
      cause: "Raids across the Strait of Gibraltar had already sacked southern towns, and Berber ships had probably harried the coast since Tangier fell in 705 or 706. A later memory also recalls a crossing by a certain Tarif in 710. Roderic then faced Tariq’s landing in person rather than leaving the shore to a local duke.",
      what: "The July battle caught the Visigothic host near an unidentified river or inlet. Noble casualties were heavy. Collins pictures a small encounter, about two thousand five hundred against about one thousand nine hundred. Lewis pictures a large one, thirty-three thousand against twelve thousand. About three thousand of Tariq’s men are reported dead.",
      consequence: "This was not a lone corsair raid that happened to kill a king. It began the conquest of the peninsula, and the Visigothic realm ceased to be a power that could defend the south. Towns inland fell in the campaigns that followed the royal death.",
    },
    university: {
      cause: "Guadalete, or whatever southern water the fight was fought beside, comes after a decade of pressure from the African shore. Tangier’s fall in 705 or 706, probable seaborne harassment, and a Tarif raid remembered for 710 form a prologue. One Christian recension, the Ad Sebastianum text of the Chronicle of Alfonso III, even alleges an Arab attack stirred by Erwig in the reign of Wamba, between 672 and 680, which most historians leave as legend rather than as an operational cause. The immediate cause is Tariq’s 711 landing and Roderic’s decision to meet it with the royal host.",
      what: "Location is the first scholarly problem: an unidentified site in what is now southern Spain, so the traditional name Guadalete is a label for a region, not a surveyed grid. Scale is the second. Collins’s roughly 2,500 Visigoths and 1,900 invaders describe a large raid that destroyed a royal retinue. Lewis’s 33,000 and 12,000 describe a pitched battle of armies. About 3,000 dead on Tariq’s side, and heavy Visigothic losses including many nobles and the king, are compatible with either picture only in the vaguest way. The composition of the invading force, mainly Berbers with some Arabs under an Umayyad commander, is clearer than the arithmetic.",
      consequence: "Politically the kingdom’s southern defence ended with Roderic’s death, and the conquest moved on to Écija, Córdoba and beyond. Later argument about still earlier landings, including a tale set in Wamba’s reign, does not remove the hinge: after this defeat the Visigothic monarchy no longer controlled the invasion coast. The conquest of Iberia proceeds from that fact, whichever head-count is preferred, and the unidentified river keeps the traditional battle-name from pretending to be a surveyed site.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Guadalete",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "Shaikh’s chronology lists 710 and 711 without a month, a river or Roderic’s death. The battle narrative dates Guadalete to July 711 at an unidentified spot in southern Spain, between Roderic and Tariq ibn Ziyad’s mainly Berber force, and records that the king and many nobles were killed. Collins’s figures are about 2,500 Visigoths and 1,900 invaders. Lewis’s are 33,000 and 12,000. About 3,000 of Tariq’s men are given as dead. Raids since Tangier in 705–706, a Tarif crossing in 710, and a doubtful attack under Wamba in the Ad Sebastianum recension of the Chronicle of Alfonso III, belong to that narrative.",
  story: {
    cause: "Fighters from Africa crossed into Spain against the Gothic ruler.",
    what: "They beat him and his people in a summer clash.",
    consequence: "The Gothic people lost that summer clash badly on their own soil.",
  },
};

export const battleOfFontenoy: EraEvent = {
  id: 'battle_of_fontenoy_841',
  date: '0841',
  precision: 'year',
  title: 'Battle of Fontenoy',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Franks'],
  figures: ['lothair_i', 'charles_the_bald', 'louis_the_german'],
  levels: {
    primary: {
      cause: "In 841 Lothar and his two brothers fought for the Frankish realm, and their armies met at Fontenoy.",
      what: "Charles the Bald and Louis the German defeated Lothar, who had claimed the leading place among the heirs.",
      consequence: "The killing did not finish the civil war. The brothers kept struggling until a later division of the empire.",
    },
    secondary: {
      cause: "Lothar I, already emperor and king in Italy, was chasing every Carolingian land. Louis II, called the German, and Charles II, called the Bald, joined to stop the eldest from swallowing the whole inheritance.",
      what: "On that ground their hosts collided and the elder brother’s force was broken. He abandoned the spot to the younger pair, whose followers still held it when evening came. Dust, thirst, and panic finished what the first charges had opened.",
      consequence: "Success that afternoon did not close the quarrel. Further seasons of marching and wasting followed before the siblings partitioned the inheritance among themselves. Neither oaths nor stored treasure could yet force a lasting settlement on the eldest.",
    },
    university: {
      cause: "Fighting fell on 25 June 841 at Fontenoy in the Puisaye, within the Yonne. Older books say Fontenay. Pepin II of Aquitaine stood beside Lothair I of Italy. The year and the brothers’ names are the firm spine. The June day and Pepin’s presence belong to the longer battle tradition rather than to the bare annal.",
      what: "Angelbert, who served on Lothair’s side, left Latin verses that Eleanor Shipley Duckett called the most striking record of the day: a fountain and a manor known to peasants, then slaughter of kindred blood, plains and forest shuddering. Another image has the meadows white with linen habits of corpses, as if with autumn birds. Lothair fought bravely, lost, and fled toward his capital at Aachen.",
      consequence: "The result was not final. With fresh companies he turned to plunder, then, finding the siblings too strong, gathered what treasure he could and gave up that capital. Two further years of warfare led toward the partition at Verdun. A later obelisk claims the Bald brother’s success separated a French realm from the western empire and founded a nationality, a modern moral laid upon Franks killing Franks.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Fontenoy_(841)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "The battle is dated 841. Lothar, also spelled Lothair, was defeated by Charles the Bald, also Charles II, and Louis the German, also Louis II. The battle narrative gives 25 June, Pepin II of Aquitaine beside Lothair, Fontenoy in the Yonne, and says the victory was not decisive, with the Treaty of Verdun two years later. Angelbert’s verses are quoted by Eleanor Shipley Duckett. Munir A. Shaikh’s chronology has the year, the three brothers, and the defeat.",
  story: {
    cause: "Three siblings quarrelled. A lone man faced the remaining pair at a country place.",
    what: "The pair beat the lone man. Each winner had a well-known nickname.",
    consequence: "His loss did not finish their quarrel. A following peace split their lands.",
  },
};

export const battleOfAndernach: EraEvent = {
  id: 'battle_of_andernach_876',
  date: '0876-10-08',
  precision: 'day',
  title: 'Battle of Andernach',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Franks'],
  figures: ['louis_the_younger', 'charles_the_bald'],
  levels: {
    primary: {
      cause: "Charles the Bald wanted territory held by his nephew Louis the Younger. In 876 that royal quarrel became a battle at Andernach.",
      what: "On 8 October Louis defeated his uncle. The East Frankish host won, and Charles the Bald was driven off the field.",
      consequence: "The western attack failed. Louis the Younger kept his kingdom, and his uncle did not conquer it.",
    },
    secondary: {
      cause: "Partible rule among the Carolingians left an ageing western monarch eyeing an eastern inheritance already in a younger kinsman’s hands. Talks produced no bargain. He had hoped to enlarge West Francia by marching, and the kinsman chose to resist rather than cede a province.",
      what: "East Frankish warriors broke the invading column beside Andernach once the western monarch had committed his men on open ground. The clash on 8 October 876 was brief, and Charles the Bald quit the plain when his line gave way.",
      consequence: "For the rest of his reign the beaten monarch made no further conquest of the eastern realm. Louis III kept that inheritance intact, and the October repulse closed this war between the two branches.",
    },
    university: {
      cause: "Carolingian kingship in the 870s was a mosaic of sons’ shares, and an uncle who had worn an imperial title could still treat Louis III’s eastern portion as negotiable. The question was whether West Francia would grow by pressure on that court or whether the younger ruler would answer in arms. Andernach is the armed answer. Bargaining had already failed, so the day was a succession fight between kinsmen rather than a raid by outsiders.",
      what: "The defending host did not need a long blockade to finish the matter. Once the western column was committed on the plain, resistance turned a royal progress into a rout. The October dating sits in the season when horses were still fit and local grain had not yet failed. Formations go almost unrecorded. Success is clear, and the order of squadrons is not.",
      consequence: "Kinship did not become a larger western realm. Prestige accrued to Louis III because he had protected a share, not because he had subdued foreign peoples. Later dynastic splits continued, yet this particular project died on the October ground. Survival of the eastern kingdom is the political result that still governs the map of 876.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Andernach_(876)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "Munir A. Shaikh records that Louis II the German died in August 876 and that his son Louis III the Younger defeated Charles II the Bald at Andernach on 8 October. The campaign narrative places the field near Kettig after a meeting at Sinzig failed, and it has Charles flee toward Italy and die at Avrieux about a year later. The October victory at Andernach is the common fact. The August death, Kettig, and the Italian flight are not in both notices.",
  story: {
    cause: "A young prince faced his parent’s brother on a field.",
    what: "The young prince won the clash and the older man fled.",
    consequence: "The older man went away beaten. The winner’s parent was long gone.",
  },
};

export const tariqIbnZiyad: EraFigure = {
  id: 'tariq_ibn_ziyad',
  name: 'Tariq ibn Ziyad',
  role: 'commander',
  country: 'Berbers',
  allegiance: 'Berbers',
  note: 'Both accounts say he defeated Roderic, also spelled Roderick, and the Visigoths at Guadalete in Spain in July 711. One calls him a Berber general and gives 19 July. The other says his force was mainly Berber, with some Arabs, and that Roderic was killed.',
  story: 'His Berber force beat Roderic and the Visigoths in Spain. Guadalete fell to him in July 711.',
  bio: {
    primary:
      'Tariq ibn Ziyad led the Berber force that defeated Roderic, also written Roderick, and the Visigoths at Guadalete in Spain in July 711.',
    secondary:
      'Tariq ibn Ziyad is the commander who beat the Visigoths at Guadalete in July 711. Roderic, spelled Roderick in one record, led the side that lost. One record calls Tariq a Berber general and dates a day inside July. The other says the host was mainly Berber and adds Arabs, and it leaves the southern spot unnamed. His life here is the command, the month, and the victory in Spain.',
    university:
      'The invader who won at Guadalete in July 711 is Tariq ibn Ziyad. Both narratives make him the leader against Roderic, also printed Roderick, and against the Visigoths, and both place that victory in Spain. Berber is the word they share for his people. The shorter narrative adds the rank of general, a river in the battle’s name, and a day of the month. The longer narrative adds a mixed host, an unnamed southern field, and the death of the Visigothic leader. Those extras are omitted. North Africa is the direction of the invasion in the shorter narrative. The life retained is his command of the Berber invasion, the July victory, and the defeat of Roderic’s Visigoths.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Guadalete', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const roderic: EraFigure = {
  id: 'roderic',
  name: 'Roderic',
  role: 'commander',
  country: 'Visigoths',
  allegiance: 'Visigoths',
  note: 'One account spells him Roderic and calls him king. The other spells him Roderick, calls him Duke of Baetica when he claimed the throne in 710, and says Tariq ibn Ziyad defeated him and the Visigoths at Guadalete on 19 July 711. His death is in only one account.',
  story: "A longer spelling names him too. In July 711 his people lost in Spain. Guadalete was the field, and Tariq’s men won.",
  bio: {
    primary:
      'Roderic, also written Roderick, led the Visigoths whom Tariq ibn Ziyad defeated at the Battle of Guadalete in Spain in July 711.',
    secondary:
      'Roderic is the Visigothic leader beaten at Guadalete in July 711. Tariq ibn Ziyad commanded the invaders who defeated him. One record spells the Visigoth Roderick and calls him a duke who had claimed the throne the year before. The other spells him Roderic and calls him king, and it says he was killed. The royal title, the ducal title, and the death are not all in both. The life they share is his place with the Visigoths and the defeat.',
    university:
      'The Visigothic leader at Guadalete in July 711 is named Roderic and also Roderick. Both narratives set him against Tariq ibn Ziyad and record that Tariq’s force won. One narrative, under the previous year, calls him Duke of Baetica and says he claimed the throne. The other calls him king on the day and says he died there. A collapsed kingdom and an unnamed southern field are likewise single. No army total is shared. The life retained is his command of the Visigoths in Spain, the July battle, and the loss to Tariq.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Guadalete', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const lothairI: EraFigure = {
  id: 'lothair_i',
  name: 'Lothair',
  role: 'commander',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One account spells him Lothair and the other Lothar. Both say his brothers Charles the Bald and Louis the German defeated him at Fontenoy in 841, and that the Treaty of Verdun followed. A day in June, Pepin of Aquitaine, and the title king of Italy are in only one account.',
  bio: {
    primary:
      'Lothair, also written Lothar, was defeated by his brothers Charles the Bald and Louis the German at Fontenoy in 841. The Treaty of Verdun followed.',
    secondary:
      'Lothair is the brother who lost at Fontenoy in 841. One record spells him Lothar and numbers the victors Louis II and Charles II. The other spells him Lothair and uses the bynames the German and the Bald. A calendar day, and a companion named Pepin, occur in a single record. His life here is the defeat by those brothers, the year, and the later Treaty of Verdun.',
    university:
      'The senior brother beaten at Fontenoy in 841 is the man printed Lothair and also Lothar. Both narratives give the victory to Charles, called the Bald or Charles II, and to Louis, called the German or Louis II, and both carry the quarrel forward to the Treaty of Verdun. A numbered day, an Aquitanian ally, and an Italian title are confined to the longer narrative, so none of them enters this life. Nor does a later year for the treaty, which the shorter narrative prints and the longer one only implies by a gap after the battle. The life they share is his place at the head of the losing side, the brothers who beat him, and the treaty that still lay ahead.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy_(841)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const charlesTheBald: EraFigure = {
  id: 'charles_the_bald',
  name: 'Charles the Bald',
  role: 'commander',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One account calls him Charles the Bald and the other Charles II. Both say he and his brother Louis the German defeated Lothair, also spelled Lothar, at Fontenoy in 841. The same chronology later has his nephew Louis the Younger defeat him at Andernach on 8 October 876.',
  story: "Beside the German Louis he overcame Lothair in 841. Fontenoy was the ground, and Verdun’s pact followed.",
  bio: {
    primary:
      'Charles the Bald, also called Charles II, and his brother Louis the German defeated Lothair at Fontenoy in 841. The Treaty of Verdun followed that victory.',
    secondary:
      'Charles is one of the two brothers who beat Lothair, also spelled Lothar, at Fontenoy in 841. Louis the German, or Louis II, stood with him. One record numbers Charles as Charles II. The other uses the byname the Bald. A day in the longer record, and Pepin beside Lothair, are not in both. The life they share is Charles’s part in that victory and the Treaty of Verdun that came afterwards.',
    university:
      'The brother who shares the Fontenoy victory of 841 with Louis is Charles, printed the Bald and also Charles II. Lothair, printed also as Lothar, was the brother they defeated. Both narratives leave the war unfinished and name the Treaty of Verdun as what followed. A calendar day, an ally of Lothair, and a district for the field are each in one narrative only and are omitted. No troop total is shared, and none is repeated. What both Fontenoy narratives give him is the victory with Louis, over Lothair, in 841.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy_(841)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const louisTheGerman: EraFigure = {
  id: 'louis_the_german',
  name: 'Louis the German',
  role: 'commander',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One account calls him Louis the German and the other Louis II. Both say he and Charles the Bald, also Charles II, defeated their brother Lothair, also Lothar, at Fontenoy in 841. His death before Andernach is in the Andernach accounts, not required for this life.',
  bio: {
    primary:
      'Louis the German, also called Louis II, and his brother Charles the Bald defeated Lothair at Fontenoy in 841. The Treaty of Verdun followed.',
    secondary:
      'Louis the German is the brother who, with Charles the Bald, beat Lothair at Fontenoy in 841. One record numbers him Louis II and numbers Charles as Charles II. The other uses the bynames the German and the Bald, and it spells the loser Lothair rather than Lothar. A single record adds a day and a companion of Lothair. The life they share is Louis’s part in the victory and the Treaty of Verdun afterwards.',
    university:
      'The brother paired with Charles at Fontenoy in 841 is Louis, printed the German and also Louis II. The man they defeated is Lothair, also printed Lothar. Both narratives treat the success as theirs together, and both name the Treaty of Verdun as the settlement that followed a war the battle had not closed. Marches before the day, a numbered date, and an Aquitanian ally of the loser are in the longer narrative only. No total of the fallen is shared. What the Fontenoy pair give him is joint victory with Charles over Lothair in 841.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy_(841)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const louisTheYounger: EraFigure = {
  id: 'louis_the_younger',
  name: 'Louis the Younger',
  role: 'commander',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One account calls him Louis the Younger and the other Louis III. Both say he defeated his uncle Charles the Bald, also Charles II, at Andernach on 8 October 876, after the death of his father Louis the German. August, Kettig, and a decisive victory are each in only one account.',
  bio: {
    primary:
      'Louis the Younger, also called Louis III, defeated his uncle Charles the Bald at Andernach on 8 October 876, after the death of Louis the German.',
    secondary:
      'Louis the Younger is the son of Louis the German who beat his uncle Charles, called the Bald and also Charles II, at Andernach on 8 October 876. One record numbers the victor Louis III and dates the father’s death to August. The other calls the success decisive and names a village near the town. The month, the village, and that praise are single. The life they share is the nephew’s victory over Charles on that day.',
    university:
      'Louis, byname the Younger and numeral III, won at Andernach on 8 October 876. Both tellings make him the child of Louis the German and set Charles, the Bald, numbered II, against him as the father’s brother. The father was already dead when the hosts met. A summer month for that death, a nearby hamlet, a ride away from the field, and praise of the success as decisive each occur once and drop out. East and West as kingdom labels occur once. No separate fate after the day is given twice. What the pair allow is his command on that October date and Charles beaten at Andernach.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Andernach_(876)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const battleOfTertry: EraEvent = {
  id: 'battle_of_tertry_687',
  date: '0687',
  precision: 'year',
  title: 'Battle of Tertry',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Franks'],
  figures: ['pepin_ii'],
  levels: {
    primary: {
      cause: "In 687 the Austrasian mayor Pepin II, called Pepin of Herstal, met the Neustrian army at Tertry on the Somme.",
      what: "Pepin defeated Berchar. Neustria and Burgundy were on the losing side, and the Austrasians took charge of the rival palace.",
      consequence: "From then on a mayor of Pepin’s own clan stood above the Frankish courts. His son Charles Martel later inherited that power.",
    },
    secondary: {
      cause: "Peace with the Neustrian mayor Waratton in 680 or 681, sealed by an exchange of hostages, did not last. Waratton’s successors reopened the quarrel between the eastern and western kingdoms, and Pepin brought an Austrasian army to the Somme crossing.",
      what: "The Annales mettenses priores tell the day in heroic style. Berchar’s Neustrians, with Burgundy beside them, were beaten, and the victors dictated the political future of the western kingdom instead of merely raiding its lands and going home.",
      consequence: "Pepin spent the rest of the seventh century and the opening of the eighth forcing Frisians, Saxons, Alemanni, Suebians, Thuringians and Bavarians to admit Frankish supremacy. A mayor from his clan remained the senior figure in Francia, and the ground was laid for Charles Martel.",
    },
    university: {
      cause: "Merovingian kingship had already shrunk toward a palace in which the mayor, not the long-haired king, moved armies. Austrasia’s mayor could therefore treat a broken truce as a chance to settle who would speak for the western kingdom. Hostage exchange under Waratton shows the earlier peace was a diplomatic instrument, not a merger of the realms. When that instrument failed, campaigning returned to the Somme, where one engagement could decide which mayor appointed counts and controlled the royal household.",
      what: "The Annales mettenses priores dress the success as heroism, which warns readers that glory may outrun the tactical record. No strength and no casualty list survive in the short notices. What the political result requires is only that Berchar lost and that Austrasian officers then spoke for Neustria. Burgundy’s presence on the defeated side indicates a coalition of the western courts rather than a private feud. The place-name Tertry, in the Somme valley, fixes the field more firmly than the chronicle’s praise. A heroic register is not the same thing as a muster.",
      consequence: "Seniority of Pepin’s clan inside Francia is dated from this success. Subjection of Frisians, Saxons, Alemanni, Suebians, Thuringians and Bavarians belongs to the same mayor’s long supremacy, not to the battle hour. Charles Martel, his illegitimate son, inherited both the office and the habit of fighting on the frontier. J. M. Wallace-Hadrill’s judgement that Martel’s rule begins Carolingian power makes Tertry a prelude, not yet that dynasty’s coronation. Michael Frassetto’s handbook places the engagement in the same late Merovingian sequence.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tertry",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "Munir A. Shaikh’s chronology registers 687 among occurrences outside the Muslim world and does not name the field. The Merovingian narrative places Pepin II of Herstal’s Austrasian victory over Berchar at Tertry on the Somme in that year, with Neustria and Burgundy defeated, after Waratton’s peace of 680/681 had failed. The Annales mettenses priores give a heroic telling. No troop totals are recorded. Wallace-Hadrill treats Charles Martel’s later rule, not this battle, as the start of Carolingian power.",
  story: {
    cause: "A strong palace chief fought another kingdom’s men at a small town.",
    what: "His fighters beat the other kingdom’s men on that field.",
    consequence: "After winning he ran the palaces of both peoples.",
  },
};

export const battleOfHingstonDown: EraEvent = {
  id: 'battle_of_hingston_down_838',
  date: '0838',
  precision: 'year',
  title: 'Battle of Hingston Down',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Wessex', 'Vikings'],
  figures: ['ecgberht'],
  levels: {
    primary: {
      cause: "In 838 Viking crews and Cornish allies came against the West Saxons, and King Egbert met them at Hingston Down.",
      what: "Danes and Cornish Britons fought on one side. Egbert’s soldiers won a clear victory on the down.",
      consequence: "The allied attack failed, and the West Saxon king kept the upper hand over those seaborne and Cornish enemies.",
    },
    secondary: {
      cause: "Ecgberht, ruler of Wessex, faced a joint threat: Danish sea-rovers paired with Britons from the south-western peninsula. The likely ground lies in that peninsula, though the precise slope stays probable rather than fixed by a surveyor’s mark.",
      what: "The clash came that same season and the men of Wessex carried the field. No captain of the Brittonic or Danish side is recorded, and the dead of neither host were ever counted.",
      consequence: "Observers could treat the day as a major success against invaders and their Brittonic partners. It stiffened control in the south-west at a moment when foreign hulls were already probing the island’s coasts.",
    },
    university: {
      cause: "Spelling of the king shifts between Ecgberht and Egbert, and the sea-raiders between Vikings and Danes, without changing the coalition he faced. A peninsula setting is probable, not a surveyed grid reference. The alliance itself, his household troops against Danish crews and western Britons, does not depend on pinning one hillside or inventing a lost fort.",
      what: "Nothing useful survives of tactics. There is no speech, no formation, and no named enemy leader. The result line is simply victory for his house. Unknown losses on either side forbid any tale of massacre or of a heroic last stand invented to fill the silence. Silence here is evidence of a thin record, not of a bloodless field.",
      consequence: "Inside the Scandinavian wars in Britain the fight sits early, before the Great Heathen Army. Its weight is political. A ruler who had already broken Mercian dominance at Ellendun in 825, and been accepted in Kent, Sussex, Surrey, and Essex, now beat a western coalition as well. The success of 838 belongs to that gathering of southern kingdoms under his dynasty.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Hingston_Down",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "The battle is dated 838. Ecgberht, also called Egbert, defeated Vikings, also called Danes, and their Cornish allies at Hingston Down. The battle narrative makes him king of Wessex, places the down probably in Cornwall, and calls the result a West Saxon victory. Munir A. Shaikh’s chronology, in the same year-entry, calls it a major victory over invading Danes and Cornish Britons and does not name a county. Casualties are unknown. His earlier defeat of Mercia at Ellendun in 825 is a separate event in that chronology.",
  story: {
    cause: "A western ruler faced ship raiders and local partners. They met on a hill.",
    what: "The ship raiders fought the western ruler’s men. His side won a huge success.",
    consequence: "The locals and the ship raiders lost. Their clash on the hill was finished.",
  },
};

export const battleOfRiade: EraEvent = {
  id: 'battle_of_riade_933',
  date: '0933',
  precision: 'year',
  title: 'Battle of Riade',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Germany', 'Magyars'],
  figures: ['henry_the_fowler'],
  levels: {
    primary: {
      cause: "Magyar horsemen invaded the German kingdom in 933. King Henry I, called the Fowler, met them at Riade on the Unstrut River.",
      what: "Henry’s army defeated the Magyars. The Battle of Riade was a clear victory for the king.",
      consequence: "The invasion failed on the Unstrut. Henry had shown that a German king could beat the Magyar raiders in battle.",
    },
    secondary: {
      cause: "Mounted archers out of the Carpathian basin had been crossing into East Frankish country for a generation, striking and leaving before a heavy levy could form. Henry prepared a fight instead of another purchased truce, and in 933 he brought a royal host into the Unstrut country.",
      what: "Heavy cavalry was the arm he trusted against those archers. A forward screen of lighter men covered the deployment, then the armoured riders charged and the Magyar host gave way. The combat is placed at Riade on the Unstrut, inside the German kingdom.",
      consequence: "Henry left the river as a king who had beaten the invaders in person. The 933 campaign closed in his favour, and the realm he handed on had just seen a royal success rather than another unchecked ride.",
    },
    university: {
      cause: "Saxon memory, chiefly Widukind of Corvey, presents a king who had studied earlier defeats and now refused to meet light horse with a clumsy mass. A purchased peace had been the usual answer to a Magyar summer. Riade is told as the moment when armoured riders, properly screened, were trusted instead. Whether that lesson was as novel as the praise suggests is open, but the choice of method is the chronicler’s point.",
      what: "Widukind has the enemy flee at the mere onset of the royal horse, and he lets the victors hail Henry as emperor on the spot, a battlefield acclamation rather than a Roman coronation. He also warns that the name Riade marks a camp. Municipalities still compete for the meadow. A brief regal chronology is louder about scale, setting a huge invading host against two German armies, and quieter about ground. Minor casualties in the Saxon telling sit badly beside a picture of annihilation. Strength and butchery should stay unsettled.",
      consequence: "If Widukind is followed, no further Magyar ride struck East Francia while Henry lived, and the next great test waited for his son Otto at the Lech. That pause is a Saxon claim, not a shared statistic. A stopped invasion in 933, and a defender’s reputation made on the Unstrut, remain once the quarrel over numbers is set aside.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Riade",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  note: "Widukind of Corvey, as retold in the campaign narrative, dates 15 March 933, has Henry screen his heavy cavalry and then charge, and treats Riade as the camp rather than a proven meadow. Kalbsrieth and the Hunnenfeld near Riethgen both claim the ground. Losses are called minor, and no further raid is said to have struck East Francia in Henry’s lifetime. Munir A. Shaikh dates 933, places Riade on the Unstrut, and gives nearly one hundred thousand Magyars crushed by two German armies. Year, king, river, and victory are shared. The March day and the huge figure are not.",
  story: {
    cause: "Horse-riders swept in, and a local ruler stood against them.",
    what: "He beat the horse-riders beside a quiet waterway nearby.",
    consequence: "Those horse-riders broke and rode away from his land.",
  },
};

export const pepinIi: EraFigure = {
  id: 'pepin_ii',
  name: 'Pepin II',
  role: 'ruler',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One account spells the place Tetry and the name Heristal, and it adds a grandfather. The other spells Herstal and Tertry, and it adds Burgundy. Both give him the Neustrian defeat in 687 and the mayorship of Austrasia and Neustria.',
  bio: {
    primary:
      'Pepin II, also called Pepin of Herstal and Pepin of Heristal, defeated the Neustrians at Tertry in 687 and became mayor of Austrasia and Neustria.',
    secondary:
      'Pepin II is the commander who beat the Neustrians in 687 at the battle called Tertry and also Tetry. One record styles him Pepin of Heristal and says he then became mayor of the palaces of Austrasia and Neustria. The other styles him Pepin of Herstal and says the king had to recognise that mayorship, while also naming Burgundy. The grandfather, the decade of union, and Burgundy are each single. The life they share is the victory over the Neustrians and the mayorship of Austrasia and Neustria.',
    university:
      'Pepin II, printed of Herstal and also of Heristal, won at Tertry in 687, a place one narrative spells Tetry. Both narratives make him the man who defeated the Neustrians and then held the mayorship of Austrasia and Neustria. A shorter narrative adds his grandfather and a decade spent unifying the northern kingdom. A longer narrative adds Burgundy, an enemy mayor, and a king in the losing host, and it says the king was forced to recognise the office. Those extras are not all present twice. What the pair allow is his command in 687, the Neustrian defeat, and the mayorship over Austrasia and Neustria.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tertry', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const ecgberht: EraFigure = {
  id: 'ecgberht',
  name: 'Ecgberht',
  role: 'ruler',
  country: 'Wessex',
  allegiance: 'Wessex',
  note: 'One account spells him Egbert and calls the victory major. The other spells him Ecgberht, king of Wessex, and says the site was probably in Cornwall. Both give him the victory over Vikings and Cornish allies at Hingston Down in 838.',
  bio: {
    primary:
      'Ecgberht, also called Egbert, defeated the Vikings and their Cornish allies at Hingston Down in 838.',
    secondary:
      'Ecgberht is the leader who won at Hingston Down in 838. One record spells him Egbert and calls the beaten men invading Vikings, or Danes, with Cornish Briton allies. The other spells him Ecgberht, king of Wessex, and says the West Saxons put Cornish men and Danes to flight. A sea journey and a probable Cornish down are in the longer record only. The life they share is his victory over the Vikings and the Cornish at Hingston Down.',
    university:
      'The victor at Hingston Down in 838 is Ecgberht, also printed Egbert. Both narratives give him the defeat of a Viking force, called Danes as well, that fought with Cornish allies. One narrative styles the success major and does not give him a royal title in that sentence. The other calls him king of Wessex and says his West Saxons drove the allies off. A landing from the sea, doubt about the hillside, and a claim that the war then ended are in the longer narrative alone. What both affirm is his command and his victory at Hingston Down in 838.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hingston_Down', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const henryTheFowler: EraFigure = {
  id: 'henry_the_fowler',
  name: 'Henry the Fowler',
  role: 'ruler',
  country: 'Germany',
  allegiance: 'Germany',
  note: 'One account calls him a German king and gives the Magyars a number. The other calls him king of East Francia, dates a day in March, and says the spot is unknown. Both call him Henry I, the Fowler, and say he defeated the Magyars at Riade on the Unstrut in 933.',
  bio: {
    primary:
      'King Henry I, called the Fowler, defeated the Magyars at Riade on the Unstrut in 933.',
    secondary:
      'Henry I, the Fowler, is the king who beat the Magyars at Riade on the Unstrut in 933. One record calls him a German king and says the invaders were crushed, giving them a strength the other record does not share. The other calls him king in East Francia, also styled a German kingdom, and says the exact spot is unknown. A March day is single. The life they share is his victory over the Magyars at Riade in 933.',
    university:
      'Henry I, whom both narratives call the Fowler, commanded the army that defeated the Magyars at Riade on the Unstrut in 933. A shorter narrative makes him a German king and crushes a vast invading host with two armies. A longer narrative makes him king of East Francia, withholds a common total, and treats the ground as unidentified while still naming the river. A day in March, an imperial shout on the field, and the tale of a refused tribute belong to single narratives. What both affirm is his kingship, the byname, and the Magyar defeat at Riade in 933.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Riade', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const odoTheGreat: EraFigure = {
  id: 'odo_the_great',
  name: 'Odo the Great',
  role: 'ruler',
  country: 'Aquitaine',
  allegiance: 'Aquitaine',
  note: 'One account calls him duke of Aquitaine and a leader beside Charles Martel. The other places the duchy under him and says Charles led the victory. Both name Odo the Great at Tours in October 732, when Abd al-Rahman was killed and the Umayyad army retreated.',
  bio: {
    primary:
      'Odo the Great is named with Aquitaine at the Battle of Tours in October 732, when Charles Martel’s force defeated and killed Abd al-Rahman al-Ghafiqi.',
    secondary:
      'Odo the Great stands with the Aquitanian side at Tours in October 732. One record calls him duke of Aquitaine and says he led that side beside Charles Martel. The other says the duchy stood under him and lists him among the commanders, while the sentence of victory names Charles. Abd al-Rahman al-Ghafiqi was killed, and the Umayyad army retreated. A later weakening of Odo is told once. The life they share is his place with Aquitaine at that October victory.',
    university:
      'Odo the Great is the Aquitanian figure both narratives name at the Battle of Tours in October 732. One narrative calls him duke and says the Christian force was led by Charles Martel and by Odo. The other places an independent duchy under him, near the ground between Tours and Poitiers, and it names Charles Martel as the leader of the victory over Abd al-Rahman al-Ghafiqi, who was killed. The Umayyad army retreated. A claim that Odo came out weakened, and any kinship for Charles, are in single narratives. What both affirm is Odo’s Aquitanian place at the October battle Charles won.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tours', publisher: 'Wikipedia' },
    { url: 'https://www.thecollector.com/battle-of-tours/', publisher: 'TheCollector' },
  ],
};
export const siegeParis885886: EraEvent = {
  id: 'siege_of_paris_885_886',
  date: '0885',
  precision: 'year',
  title: 'Siege of Paris',
  kind: 'siege',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Vikings'],
  figures: ['odo_of_paris'],
  levels: {
    primary: {
      cause: "During 885 and 886 a Viking fleet besieged Paris. Count Odo, also called Eudes, stayed in the city to direct its defence.",
      what: "The siege ran through those two years. Paris did not fall, because Odo held it against the Norsemen outside.",
      consequence: "The city survived the attack. Viking crews went away without taking Paris, and Odo’s defence had lasted the whole siege.",
    },
    secondary: {
      cause: "Ship-armies from the north already treated the Frankish realm as country they could enter at will. In 885 and 886 they invested the river capital itself, and the count who lived there chose a long defence rather than flight from his people.",
      what: "The operation was a holding action, not a melee in open country. Odo kept fighters on the circuit while the besiegers used up time and stores. When the long crisis of those two years ended, the town was still in Frankish hands.",
      consequence: "Denying a northern fleet so rich a prize showed what a resident commander could do with walls and a stubborn garrison. Raiders remained a danger elsewhere in the realm, but this cruise did not sack the city, and the count’s reputation was made.",
    },
    university: {
      cause: "By the 880s the town was large enough, and wealthy enough, that a northern fleet would blockade it rather than slip past. The Frankish bet was that masonry plus a count on the spot could outweigh hulls. Odo made that bet. Charles the Fat, the Carolingian then reigning, is named in the crisis, yet whether he brought relief or failed the defenders is disputed and should not be taught as a single decision.",
      what: "The richest near-contemporary description is the Latin poem of Abbo Cernuus, Bella Parisiacae urbis, crowded with engines, speeches, and a vast tally of hulls. Short chronologies drop that colour and record only a Norse investment, a defending count spelled Eudes as well as Odo, and a city still holding through 885 and 886. Military fact is stable across those genres. Arithmetic is not. No second witness fixes the poet’s tens of thousands, so a cautious telling leaves his muster outside the sentence of what happened.",
      consequence: "Saving the town did not stitch the Carolingian world back together, but it showed that enemies of the dynasty could be stopped at a circuit and not only paid to leave. Reputation gathered around the count who had stayed. Later royal politics drew on that fame. The siege itself supports a narrower claim: the Norsemen did not capture Paris.",
    },
  },
  note: "Munir A. Shaikh dates a Viking, or Norse, siege of Paris to 885-886, names Count Eudes (Odo) as defender, and says Charles III the Fat failed to aid him. The siege narrative dates the attack from 25 November 885 to October 886 on the Seine, quotes Abbo Cernuus on hundreds of ships, and, following R. H. C. Davis, has Charles arrive with an army in October. Paris held in both notices. The November start, Abbo’s numbers, and the judgement on Charles are not shared.",
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Paris_(885%E2%80%93886)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Boat-raiders camped outside a riverside town for many months.",
    what: "Its brave leader guarded the gates during the long wait.",
    consequence: "The riverside town stayed safe. Its brave leader kept the people inside.",
  },
};

export const battleOfMaldon991: EraEvent = {
  id: 'battle_of_maldon_991',
  date: '0991-08',
  precision: 'month',
  title: 'Battle of Maldon',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Vikings'],
  figures: [],
  levels: {
    primary: {
      cause: "Viking ships brought a raiding army to the Essex coast in 991, and an English force stood to meet it near Maldon.",
      what: "The Battle of Maldon ended in a Viking victory. An Old English poem later remembered the warriors who fought on that ground.",
      consequence: "The English were beaten. The raiders won the field, and Maldon passed into the poetic memory of the defeat.",
    },
    secondary: {
      cause: "The late Anglo-Saxon realm was rich enough to draw fleets that preferred a sharp fight and a cargo of silver to a war of occupation. In 991 one such fleet met the men of the locality at Maldon instead of sailing on along the shore.",
      what: "Opposing companies formed on either bank of a stream, which is how the verse opens the episode. Combat followed, and the seaborne side won. The lines keep the day alive through conduct, courage, and flight more than through a surveyor’s plan of the mud.",
      consequence: "A lost afternoon on a tidal channel did not bring the realm down, yet it showed how dangerous one fleet still was. Manuscripts preserved a judgement on loyalty: some men stayed, and some ran. That moral picture outlasted the drill of the levy.",
    },
    university: {
      cause: "Heroic lay and shire defence meet awkwardly at this creek. The poem is interested in choice under pressure, in the shame of desertion and the credit of standing, which is a literary programme as much as a tactical report. Chronicle prose is interested in a royal policy that could not keep every estuary. Reading the verses as a plain minute of orders flattens them. Ignoring the victory and keeping only the speeches floats them free of 991.",
      what: "The Old English poem already places the companies on opposite sides of an Essex stream and keeps the names of men who fled as well as of men who stood. Campaign detail piled on by chronicles specifies an August day, the death of Ealdorman Byrhtnoth, a possible Norwegian commander Olaf Tryggvason, several thousand fighters, and a later render of ten thousand pounds urged by Archbishop Sigeric of Canterbury. The Liber Eliensis, from the monks of Ely in the twelfth century, shrinks the English side to a handful. Those additions are arguable. A Viking win in Essex in 991 does not depend on them.",
      consequence: "Payment after a lost battle became a habit that critics of the reign never forgot, and the poem supplied the moral language for that criticism. Whether the silver was wise insurance or a confession of weakness is a political argument the verses incline but do not settle. The historical floor is the defeat itself. Everything about sums, named earls, and the exact morning can be bracketed without losing Maldon as a Viking success on an Essex stream.",
    },
  },
  note: "Britannica records a fight in 991 in which Viking raiders beat the Saxons, remembered in an Old English poem that sets the sides on either bank of a stream in Essex and names both deserters and men who stood. The chronicle tradition dates 10 or 11 August 991 by the Blackwater, records Ealdorman Byrhtnoth’s death under Æthelred, allows a leader called Olaf, perhaps Olaf Tryggvason, estimates 2,000 to 4,000 Vikings, and notes 10,000 pounds paid after advice from Archbishop Sigeric. The year, the Essex defeat, and the poem are shared. Byrhtnoth and the August day are not.",
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Maldon",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20201030174844/https://www.britannica.com/event/Battle-of-Maldon",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "At summer’s end, sea-borne fighters found local men nearby.",
    what: "The sea-borne fighters triumphed in a bloody clash by that stream.",
    consequence: "The local men were beaten by the dark stream.",
  },
};

export const battleOfDyle891: EraEvent = {
  id: 'battle_of_dyle_891',
  date: '0891-09',
  precision: 'month',
  title: 'Battle of the Dyle',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['East Francia', 'Vikings'],
  figures: ['arnulf_of_carinthia'],
  levels: {
    primary: {
      cause: "Viking forces were campaigning against East Francia. In 891 King Arnulf fought them at the river Dyle, in what is now Belgium.",
      what: "The engagement is called the Battle of the Dyle. Arnulf’s soldiers defeated the Viking force.",
      consequence: "That Viking effort in Belgium was beaten. The victory on the Dyle belonged to Arnulf and to East Francia.",
    },
    secondary: {
      cause: "Seaborne companies had been living off a divided realm and needed a river base for inland strikes. The eastern king treated the Dyle position as a direct threat and brought an army to close it during 891, rather than leave neighbouring districts open to riders from the camp.",
      what: "Frankish troops found the northerners by the watercourse that names the combat and broke their stand. Control of the ranks was firm enough to turn a riverbank struggle into a victory contemporaries recognised. No common sketch of the formations survives, only the outcome and the stream.",
      consequence: "Success on that watercourse strengthened the king’s hand against seaborne enemies and showed his realm could still win a set engagement. Neighbours who had been paying or fleeing could point to a ruler willing to fight. This blow ended that concentration, not every later cruise.",
    },
    university: {
      cause: "Regino’s chronicle and modern readers such as Simon Coupland and Janet Nelson tie a fresh continental offensive to defeats suffered in Britain and to the turmoil after Louis the Stammerer died in 879, when two boys inherited a quarrelling kingdom. That explanation is a hypothesis about motive. The operational fact is simpler. A camp used for raids had become intolerable to Arnulf, who fought it in 891.",
      what: "Annalists close to the eastern court, above all the Annales Fuldenses, with an echo in the Anglo-Saxon Chronicle, supply a September scene near Leuven and severe Norse losses under a king styled Arnulf of Carinthia. A compact regal list styles him Arnulf of Germany and leaves season and town unnamed. No excavation has produced a mass grave, so the scale of killing remains a literary report. Year, river, monarch, and northern defeat are the overlapping core.",
      consequence: "Court writers present the watercourse as a restoration of royal nerve rather than as the expulsion of every fleet. Coupland’s reading, like the annals, allows only a pause before further violence in the Seine basin and the north. Calling the fight the end of the Viking age in Francia overstates a single success. It was a real victory with a short shadow.",
    },
  },
  note: "The battle narrative, drawing on the Annales Fuldenses and the Anglo-Saxon Chronicle, places the fight in September 891 near Leuven on the Dyle, with Arnulf of Carinthia defeating Vikings at heavy cost, and calls the peace short-lived. Munir A. Shaikh’s year 891 records the same defeat in present-day Belgium under the name Arnulf of Germany, without a month. Thousands of dead and sixteen standards are annalistic claims, not a second independent count.",
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Leuven_(891)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "As autumn began, fighters clashed with boat-raiders nearby.",
    what: "A strong chief led the local men against the boat-raiders.",
    consequence: "The boat-raiders lost the clash and many of them fell.",
  },
};

export const odoOfParis: EraFigure = {
  id: 'odo_of_paris',
  name: 'Odo of Paris',
  role: 'ruler',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One account spells him Odo and the other Eudes. Both tie him to the defence of Paris in 885–886 when Charles III the Fat failed to aid him.',
  bio: {
    primary: 'Count Odo, also called Eudes, defended Paris when Vikings besieged the city in 885 and 886.',
    secondary: 'Odo is the Count of Paris, spelled Eudes in the chronology, who held the city when Norsemen laid siege in 885 and 886. Charles III the Fat failed to aid him in both records. One narrative says he refused terms with only a few hundred men. His life here is the defence of Paris through those years.',
    university: 'The defender of Paris in the Viking siege of 885 and 886 is printed Odo in one account and Count Eudes in the other. Both assign him the successful defence of the capital on the Seine. Charles III the Fat is the king whose relief fails in both. A numbered day in late 885, counts of ships, and Odo’s later kingship in 888 are each told once. What both give is his command of the city through the siege.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Paris_(885%E2%80%93886)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const arnulfOfCarinthia: EraFigure = {
  id: 'arnulf_of_carinthia',
  name: 'Arnulf of Carinthia',
  role: 'ruler',
  country: 'East Francia',
  allegiance: 'East Francia',
  note: 'One account names Arnulf of Carinthia at a battle fought in September 891 between East Francia and the Vikings. The other says Arnulf of Germany defeated the Vikings at the Battle of the Dyle in present-day Belgium.',
  bio: {
    primary: 'Arnulf of Carinthia, called Arnulf of Germany in one account, defeated Vikings at the Battle of the Dyle in September 891.',
    secondary: 'Arnulf led the Frankish side that beat Vikings at the Dyle in September 891. One record calls him Arnulf of Carinthia and the other Arnulf of Germany. The ground is placed in present-day Belgium in the chronology. A June day in the longer record is not in both. His life is that victory at the Dyle.',
    university: 'The East Frankish commander at the Dyle in September 891 is Arnulf of Carinthia in one narrative and Arnulf of Germany in the chronology. Both record defeat of the Viking force at that battle. Swamp fighting, named Viking commanders, and a June preliminary day belong to the longer record alone. The life they share is command in September 891 and the Viking defeat on the Dyle.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leuven_(891)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};
export const siegeOfJerusalem637: EraEvent = {
  id: 'siege_of_jerusalem_637',
  date: '0637',
  precision: 'year',
  title: 'Siege of Jerusalem',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Arabs'],
  figures: [],
  levels: {
    primary: {
      cause: "After the imperial army lost at Yarmouk in 636, nobody came to relieve Jerusalem, and a Muslim force shut the city in for a long siege.",
      what: "Patriarch Sophronius handed the city to Caliph Umar in 637, though the final entry may have fallen in the spring of 638.",
      consequence: "Jerusalem passed from the Byzantine Empire to the Rashidun Caliphate and remained under Muslim government.",
    },
    secondary: {
      cause: "Once the clash on the Yarmuk had wrecked any prospect of rescue, investing camps gathered along the Judaean ridge. The prelate who followed Modestus watched the circuit while the ring closed tighter through the cold months, and no Heraclian column appeared on the roads from the coast.",
      what: "Omar received the capitulation in March or April 638. St Sophronius accepted fair and honourable terms after a closure of about four months, and Arab soldiers entered a city whose eastern Roman era had ended.",
      consequence: "The conquered town stayed provincial rather than a princely seat with paid chroniclers. Local Arabic writing on those decades is therefore thin, while church life went on under the new political masters.",
    },
    university: {
      cause: "Michael Avi-Yonah and Shimon Gibson tie the investment to the collapse of imperial resistance in the Levant and see no serious hope of a relieving army after the decisive defeat. A parallel geographical notice ends the Christian imperial period in 636, under the caliph’s own authority, which pulls the opening of the blockade a year earlier than their March or April 638 handover. Between those notices sits a campaign span that opens in November 636. The strategic point is stable even where the months are not: once the field army had gone, the ridge city was isolated, negotiation replaced any expectation of a battle outside the walls, and the besiegers could draw supplies from Syria while the garrison could not be fed from the sea.",
      what: "Akram’s figure of roughly twenty thousand men is attached to the investing corps, a list that also names Abu Ubayda ibn al-Jarrah, Khalid ibn al-Walid, Yazid ibn Abi Sufyan, Shurahbil ibn Hasana and Muawiya beside the caliph. The garrison is simply uncounted. Generous conditions are stressed where the closure is given as four months. The chronological knot is whether entry came in April 637 or in the spring of 638. Because this was not a court that hired historians, Arabic memory of the takeover is largely the single book al-Uns al-Jalil. Scholars treat that scarcity as a problem of evidence, not as a reason to doubt that the patriarch yielded the circuit in person.",
      consequence: "Possession of the shrine city confirmed Rashidun control of inland Palestine and left the patriarchate in place under a new sovereign. The town did not become an imperial capital of the conquerors, which is why later Arabic historiography never accumulated a court chronicle of these months. Church building that Modestus had begun after the Persian occupation ceased to be an imperial programme. The wider Syrian war went on, but the handover is the moment Byzantine Jerusalem ends and Muslim Jerusalem begins, whichever month in 637 or 638 is preferred for the keys.",
    },
  },
  note: "Avi-Yonah and Gibson start the siege in 637 and date Sophronius’s surrender to Caliph Omar to March or April 638, after Yarmuk. The campaign range is November 636 to April 637 or 638. A further notice gives four months, fair terms, and an end to Byzantine Jerusalem in 636 under Umar. Akram’s 20,000 besiegers are not matched by any figure for the garrison. Arabic local history of the city is thin because it was not a princely court; al-Uns al-Jalil is the work named for that tradition.",
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(636%E2%80%93637)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/places/asia/israeli-political-geography/jerusalem",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "After a great defeat, no helpers came. Muslim fighters closed a holy city.",
    what: "They waited many months. The city’s holy man handed it to their leader.",
    consequence: "The holy city changed masters. Muslim fighters then took nearby lands.",
  },
};

export const battleOfRoncevauxPass778: EraEvent = {
  id: 'battle_of_roncevaux_pass_778',
  date: '0778',
  precision: 'year',
  title: 'Battle of Roncevaux Pass',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Frankish Empire', 'Basques'],
  figures: [],
  note: "The fight belongs to 778 at Roncesvalles, or Roncevaux, in the Pyrenees, where Basques attacked Charlemagne’s force as it returned from a failed foray into Spain. The battle tradition adds 15 August, Roland’s death, the razing of Pamplona’s walls, and a rearguard wiped out, with a modern estimate of three thousand in the pass. Munir A. Shaikh’s year-entry records the Basque attack and the later Song of Roland, without the day or the commander’s fall. Refusal to lead another Iberian campaign in person belongs to the longer tradition.",
  mapNote: 'Roncesvalles is the Pyrenean pass where a Basque attack destroyed the Frankish rearguard in 778, on the road back from Pamplona.',
  levels: {
    primary: {
      cause: "In 778 Charlemagne led a Frankish host across the Pyrenees into Spain, failed in his errand, and turned back through the mountains.",
      what: "Basque fighters struck the returning column at Roncevaux and beat the Frankish party trapped in the pass.",
      consequence: "The king left the peninsula without the prize he had sought, and the ambush later fed a French heroic song.",
    },
    secondary: {
      cause: "The foray south of the watershed had already miscarried. On the road home the line of march thinned at Roncesvalles, where hillmen knew every slope and the heavy-armed visitors could not form a proper front.",
      what: "They crashed into the hindmost ranks once the van was already ahead. The trapped lords held their place, and the gorge swallowed them. No Basque captain is named with any certainty.",
      consequence: "Memory of that slaughter grew into the early twelfth-century poem La Chanson de Roland, the Song of Roland, long after the high road had gone quiet. Court singers kept the lament alive for generations.",
    },
    university: {
      cause: "Pamplona’s dismantled walls supply a motive in the Frankish telling: mountain communities had a grievance as the column withdrew. Command on the Basque side stays guesswork, with Lupo II of Gascony, Ximeno the Strong, and Bernardo del Carpio all proposed and none proven. The fifteenth of August belongs to the battle tradition. The bare year 778 is what the short chronology secures.",
      what: "Roland, a commander in the Frankish retinue, stands among the dead in that longer telling, and with him the rearguard is said to have been cut down to the last man. A modern estimate puts some three thousand soldiers on the road through the defile, against an attacking force described only as large. The poem later makes him a paladin and a model of vassal loyalty, far beyond what the ground itself can show.",
      consequence: "Charlemagne never again took personal command of an expedition in Iberia, leaving later campaigns there to his generals. Written versions multiply, and some enlarge or alter the killing. The historical residue is narrower: a Basque success against men at the rear of a failed southern foray, remembered until it became epic. Heroic glory should not be mistaken for a muster roll.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Roncevaux_Pass",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "A great king crossed high mountains into Spain and then turned home.",
    what: "Mountain people struck the back of his line. Every man in that rear party died, one famous captain among them.",
    consequence: "The king never brought fighters back there. Songs afterwards made the dead captain famous.",
  },
};

export const battleOfSpercheios997: EraEvent = {
  id: 'battle_of_spercheios_997',
  date: '0997',
  precision: 'year',
  title: 'Battle of the Spercheios',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Byzantine Empire', 'Bulgarian Empire'],
  figures: [],
  note: "Ioannes Scylitzes’s Synopsis Historion is the history named for this fight, and his chronicle picture shows Ouranos putting the Bulgarians to flight on the Spercheios near Lamia in 997, with Samuil wounded. The heading adds 16 July and about 12,000 captured, and leaves Byzantine losses unknown. Munir A. Shaikh’s year-list prints 996 and 998 among outside events and does not narrate the river, the day, or those captives.",
  mapNote: 'The Spercheios is the river in central Greece where Nikephoros Ouranos crossed at night and broke the Bulgarian army of Samuil in 997.',
  levels: {
    primary: {
      cause: "Samuil of Bulgaria and his son Gavril Radomir led a raid deep into central Greece, and Nikephoros Ouranos marched to stop them.",
      what: "In 997 Ouranos put the Bulgarians to flight on the shores of the Spercheios near Lamia, and Samuil was wounded as the Byzantines won.",
      consequence: "The southern raid collapsed. Bulgarian losses were devastating, and that army could not hold a base in central Greece.",
    },
    secondary: {
      cause: "Long seasons of the Byzantine–Bulgarian wars had already burned through Thrace and repeated assaults on Thessalonica before the offensive dropped into Hellas. During 997 Samuil carried the war to the Spercheios valley, the corridor above Lamia, with Gavril Radomir beside him. Constantinople answered by sending the general Nikephoros Ouranos, who treated the river itself as the line a raiding host must not be allowed to keep.",
      what: "A picture in the chronicle of John Skylitzes shows Bulgarian soldiers running before Ouranos along that water. The prose of the campaign places the rout in 997 on those shores. Samuil left the field wounded, so the tsar had been in the fighting and had survived it. His son stays on the list of Bulgarian leaders who faced the imperial army there.",
      consequence: "Flight at the river ended any chance of turning central Greece into a Bulgarian base. The same war-list still runs onward, with Skopje named after this clash, so the duel did not finish in the valley. What changed was the southern axis: the raid that had reached Lamia went no further as an occupation.",
    },
    university: {
      cause: "Ioannes Scylitzes, in the Synopsis Historion, is the historian named for this campaign, and the Madrid manuscript of his chronicle supplies the scene of Bulgarians breaking before Ouranos. Place is the firmest claim: the shores near Lamia, in central Greece, inside the long struggle of the two empires. The narrative sentence is content with the year 997. A tabular heading compresses the collision into 16 July 997. That extra precision rests on the heading, so the valley and the year can be kept while the exact July day is treated as less secure.",
      what: "Losses survive only as a rough pair of statements, not as a burial roll. The Bulgarian result is called devastating and is linked to about 12,000 men taken prisoner. The imperial column says only that the loss is unknown, and no strength is given for Ouranos. Nothing in the synopsis citation divides the dead from the captives, so the round thousands mark a collapse rather than a counted list of names. The wound recorded for Samuil confirms his presence and his survival. Naming Gavril Radomir with him puts the ruling house inside the camp when the line gave way.",
      consequence: "A broken raiding host handed freedom of movement back to the imperial forces in Hellas. Later battle-names in the same sequence show that the wider war continued, which warns against reading one river rout as the end of Samuil’s power. The blank imperial casualty column also leaves open a real price paid by the winners. Nothing in the summary, however, suggests that Ouranos’s men were the army that left the valley destroyed. The strategic fact is narrower and firmer: the incursion into central Greece stopped here.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Spercheios",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Raiding fighters had gone deep inland. A chasing captain found them.",
    what: "They waited on opposite banks. He slipped over in darkness and struck.",
    consequence: "The raiding band was shattered and later trips ended. The chiefs pretended to be fallen.",
  },
};


export const verdun843: EraEvent = {
  id: 'verdun_843',
  date: '0843-08',
  precision: 'month',
  title: 'Treaty of Verdun',
  kind: 'treaty',
  fronts: ['france_and_low_countries'],
  countries: ['Frankish Empire'],
  figures: ['lothair_i', 'louis_the_german', 'charles_the_bald'],
  note: "August 843 and the three surviving sons of Louis I the Pious are shared. The tenth day is in the signing clause only, so the date stays at the month. The Britannica summary describes a defeat at Fontenoy, which it places in present-day Belgium, and the loss of Aachen in 842, as the path to the meeting. Those earlier events are not drawn as a march for the treaty. Agobard of Lyon opposed the division as a wound to the church. Lothar kept a nominal imperial title over Francia Media, Louis the German took Francia Orientalis east of the Rhine, and Charles took Francia Occidentalis.",
  mapNote: 'Verdun on the Meuse, in present northeastern France, where the three brothers divided the Carolingian empire in August 843.',
  levels: {
    primary: {
      cause: "The surviving sons of Emperor Louis I needed peace, and in August 843 they made it at Verdun.",
      what: "Lothar kept an imperial title and a long middle kingdom. Louis the German took the east. Charles the Bald received the west.",
      consequence: "Charlemagne’s single empire split into three. This first partition began the breaking up of the realm he had built.",
    },
    secondary: {
      cause: "Each sibling already sat in a heartland before the diplomats met: the eldest in Italy, the German Louis in Bavaria, and Charles in Aquitaine. Talks had run for more than a year after battlefield ruin and the loss of Aachen.",
      what: "Rank stayed with Lothar, yet it gave him only nominal overlordship of the others’ lands. He received Francia Media, a central strip through the Low Countries and the Rhineland, Lorraine, Alsace, Burgundy, Provence, and much of Italy. Louis received Francia Orientalis beyond the Rhine. Charles received Francia Occidentalis, essentially the remainder of modern France.",
      consequence: "That middle share was awkward to defend and did not survive as one state. Its failure deepened Italian disunity for centuries, while the Rhine frontier remained a standing argument among Frankish heirs.",
    },
    university: {
      cause: "Agobard, archbishop of Lyon, opposed cutting the patrimony apart, arguing that such a cut would also split the church. The settlement opened a series of four Carolingian partitions, followed by Prüm in 855, Meerssen in 870, and Ribemont in 880. Leopold von Ranke treated the occasion as a beginning of German history in a national sense that later readers have used and have also doubted.",
      what: "The tenth of August stands in the detailed signing clause. August 843 is the date safe to teach. Geography of the central portion runs through present-day Belgium, the Netherlands, western Germany, eastern France, Switzerland, and a large part of Italy. The German brother’s portion lay beyond the great river. The Bald brother’s portion was what remained of the country now called France.",
      consequence: "Imperial rank did not make the eldest master of his siblings’ kingdoms. Later centuries tugged at those central lands, above all Alsace-Lorraine, confirmed as French territory in 1945, more than a thousand years after the oaths. That modern endpoint is a reminder of how long the middle strip stayed contested, not a destiny the brothers could see.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Treaty_of_Verdun",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Treaty-of-Verdun",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The brothers wanted one huge land after their father was gone.",
    what: "They split the wide land into separate pieces and shared the crown.",
    consequence: "The big land became several smaller ones across the west.",
  },
};

export const battleOfTheZab750: EraEvent = {
  id: 'battle_of_the_zab_750',
  date: '0750-01-25',
  precision: 'day',
  title: 'Battle of the Zab',
  kind: 'battle',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Abbasid Caliphate', 'Umayyad Caliphate'],
  figures: ['abu_muslim', 'marwan_ii'],
  note: 'The longer account gives the day as 25 January 750, a bridge of boats, and a flight to a town in the Egyptian delta before the killing. The other prints the year 750 for the battle, dates the rising to 747, and names the river the Great Zab. The day, the bridge, and the pursuit are told once, and the card is dated on the strength of one account.',
  mapNote: 'Fought on the Great Zab river, where the larger Umayyad army broke and was cut off on 25 January 750.',
  levels: {
    primary: {
      cause: 'A rival family called the Abbasids wanted the ruling Umayyad family out of power. A commander named Abu Muslim started an open revolt in 747, and his armies fought their way west.',
      what: 'The two armies met at the Great Zab river on 25 January 750. Caliph Marwan II had the larger army, but his men broke apart and ran toward the river.',
      consequence: 'The Umayyad family lost the caliphate for good that day, and the Abbasid caliphate began, which went on ruling for five hundred years.',
    },
    secondary: {
      cause: 'Descendants of al-Abbas, an uncle of the prophet Muhammad, had spent years winning support from people unhappy with Umayyad rule, including non-Arab Muslims and Shia partisans in the eastern province of Khurasan. In June 747 a commander named Abu Muslim raised black banners near Merv, and Abbasid armies then pushed west across Iran into Iraq.',
      what: 'The last Umayyad caliph, Marwan II, moved his base from Harran to Mosul and offered battle near the Great Zab, in what is now Iraq. After several days of small fights he ordered his men across a bridge of boats on 25 January 750. Tribal quarrels split his bigger army, a charge began before it was ordered, and the Abbasid spearmen held their ground on their knees with archers behind them.',
      consequence: 'Marwan II ran away and was killed months later, which ended the Umayyad caliphate. Abu al-Abbas al-Saffah, already proclaimed at Kufa, became the first Abbasid caliph, and the centre of the caliphate moved east into Iraq, where his family ruled until 1258.',
    },
    university: {
      cause: 'Abbasid agents exploited grievances among non-Arab Muslims, Shia partisans and eastern garrisons that felt second-class in a Syrian-dominated state, and for two decades they circulated propaganda in Khurasan. Abu Muslim, a mawla of Persian origin, raised the black standard in June 747, took Merv in February 748, and sent an army west under Qahtaba ibn Shabib al-Tai, which beat a large Umayyad force near Isfahan and crossed the Euphrates. Kufa came over in 749 and proclaimed Abu al-Abbas, while Marwan II had the movement’s nominal head, Ibrahim al-Imam, die in custody at Harran.',
      what: 'Marwan II shifted his base from Harran to Mosul and chose the Great Zab to defend the Jazira with Syrian veterans, while Abbasid field command passed to Abd Allah ibn Ali, the new caliph’s uncle, sent so the victory would belong to his family. Skirmishes on 15 and 16 January went now to one side and now to the other, and Marwan opened the general battle on 25 January by throwing his army across a bridge of boats. His units were split by tribal feuding, an unauthorised charge set the fight off early, kneeling Abbasid spearmen with archers behind them stopped the Syrian cavalry, and a distribution of gold turned into a rout that ended at a bridge his own men had cut.',
      consequence: 'The Zab ended Umayyad rule. Marwan II, possibly wounded in the fighting, fled to Abusir in the Egyptian delta and was killed within months by a small Abbasid pursuit party, while Abd Allah ibn Ali carried the war into Syria. The new caliph ordered the Umayyad family destroyed, and one prince of note escaped to Spain, where he founded a rival dynasty. The caliphate turned eastward, its capital region now Iraqi, and the Abbasids held the title until 1258.',
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Zab",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/topic/Abbasid-caliphate",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Another clan schemed to topple the reigning house. Its leader rebelled and pushed his columns toward the sunset lands.",
    what: "The clash came on a wide waterway. The ruler’s bigger crowd split and bolted.",
    consequence: "Power changed hands before night. The newcomers’ realm endured for many generations.",
  },
};

export const abuMuslim: EraFigure = {
  id: 'abu_muslim',
  name: 'Abu Muslim',
  role: 'commander',
  country: 'Khurasan',
  allegiance: 'Abbasid Caliphate',
  note: 'One account gives a birth between 718 and 727, either at Merv or near Isfahan, and a death in 755. The other prints only a death in February 755 and calls him a mawla of Persian origin. One says an emissary met him in prison and got him out; the other gives the provinces he won and the governorship he was paid with.',
  bio: {
    primary: 'Abu Muslim was a commander from the eastern province of Khurasan. In 747 he raised the revolt that put a new family, the Abbasids, in charge of the caliphate. The new rulers had him killed in 755.',
    secondary: 'Abu Muslim was a mawla, a Muslim of Persian slave origin, who became the Abbasid family’s agent in Khurasan. He raised the black banners in 747, took Merv, and joined discontented Arabs and Persians into one army that carried the Abbasid cause to Iraq and the caliphate. The success that made him so powerful frightened the second Abbasid caliph, al-Mansur, who stripped him of his province and had him killed.',
    university: 'Abu Muslim, who died in February 755, rose as a missionary and then a commander in Khurasan, where Abbasid agents had worked on non-Arab Muslims and disgruntled Arabs for twenty years. An Abbasid emissary met him in prison in 741 and arranged his release, and he was sent to Khurasan in 745 or 746 to stir a revolt. Overcoming resentment at his obscure birth, he raised the black standard in June 747 and built a coalition of rebellious Arabs and Persians whose distinctions he blurred on purpose. His armies won him the governorship of his home province, and the second caliph al-Mansur, suspicious of so popular a vassal, removed him from it and murdered him at court; his body was cut up and thrown into the Tigris.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Abu_Muslim', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Abu-Muslim', publisher: 'Britannica' },
  ],
};

export const marwanIi: EraFigure = {
  id: 'marwan_ii',
  name: 'Marwan II',
  role: 'ruler',
  country: 'Umayyad Caliphate',
  allegiance: 'Umayyad Caliphate',
  note: 'One account prints a reign from 4 December 744 to 6 August 750 and calls him the fourteenth and last Umayyad caliph. The other gives the reign as 744 to 750, names Egypt as where he died, and dates the battle only to 750. The day of the battle comes from the other account.',
  story: "Final holder of that house’s caliphate, he faced civil war from 744. Flight after the Great Zab in 750 ended in death.",
  bio: {
    primary: 'Marwan II was the last caliph of the Umayyad family, ruling from 744 until he died in 750. His whole reign was a civil war, and he lost the last battle at the Great Zab and was killed while running away.',
    secondary: 'Marwan II had governed Armenia for twelve years and rebuilt the Umayyad army into smaller, quicker divisions of paid soldiers before he became caliph in 744. He finished the reconquest of Syria by 746, and then spent his reign on the Abbasid revolt that broke out in 747. A combined enemy army beat him at the Great Zab River in 750, and he died in Egypt while fleeing.',
    university: 'Marwan II, born about 684 and killed in Egypt in 750, was the fourteenth and last caliph of the Umayyad Caliphate, ruling from 744 to his death, and the last Umayyad to hold the whole caliphate together. As governor of Armenia he had learned war the hard way and replaced clumsy tribal divisions with smaller mobile formations under professional paid commanders. He completed the reconquest of Syria by 746, but the Abbasid rebellion of 747 gathered Abbasids, Persians, Iraqis and Shia into one force that defeated him decisively on the Great Zab River, and he was killed during the flight that followed, which ended his dynasty.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Marwan_II', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Marwan-II', publisher: 'Britannica' },
  ],
};

export const battleOfQadisiyyah636: EraEvent = {
  id: 'battle_of_qadisiyyah_636',
  date: '0636',
  precision: 'year',
  title: 'The Arabs break Persia at al-Qadisiyyah',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Rashidun Caliphate', 'Sasanian Empire'],
  figures: [],
  note: "Both accounts give the battle to the mid 630s and Wikipedia fixes it in November 636, with its article on the battle printing an advance that began on 16 November 636 and fighting over the following days, and its infobox dating the engagement to 636. Britannica prints 636 or 637, so the card keeps the year alone. Wikipedia gives the Sasanian host at about 60,000 with 45,000 infantry in divisions and records 5,000 veterans sent from Syria during the fighting; Britannica gives no figures. Wikipedia dates the fall of Ctesiphon to March 637 after a two-month siege.",
  mapNote: "The point marks Al-Hirah, the ancient capital; Wikipedia places al-Qadisiyyah near Kufah, so the exact battlefield is not claimed.",
  levels: {
    primary: {
      cause: "Arab armies had taken Iraq from the Sasanian kings, and the shah Yazdegerd III sent a great host with war elephants to take it back. The two armies met at al-Qadisiyyah.",
      what: "The fighting lasted three or four days in November 636. The Sasanian general Rustam was killed, his troops lost heart and fled across the river, and the camp with its stores fell to the Arabs.",
      consequence: "With no army left in Iraq the Arabs took the Sasanian capital Ctesiphon the next winter, and Persia lay open to conquest.",
    },
    secondary: {
      cause: "The Sasanians had spent decades at war with Byzantium and had then fought a civil war over the succession, so when the Arab armies pressed into Iraq their answer was slow. Al-Hirah, the old Arab capital of Iraq, had already been lost in 633, and a first Sasanian effort to recover it failed. Yazdegerd III assembled a host, gathering infantry, heavy cavalry and the elephant corps, and the caliph Umar answered by ordering Sa‘d ibn Abi Waqqas to concentrate the Muslim forces in Iraq and give battle before the Sasanians could recover.",
      what: "Al-Qadisiyyah lay on the edge of the Iraqi alluvium, facing the Sasanian camp. The battle ran over several days in November 636, and the Arabs received a reinforcement of some thousands drawn from the victory in Syria. On one of the last days a sandstorm blew into the Sasanian front, and Rustam was found dead, his death kept secret until the fighting exposed it. Sa‘d then ordered a general assault; the Sasanian line broke, the survivors were cut down at the river crossing, and the camp with its treasury was taken.",
      consequence: "The Sasanian field army in Iraq was destroyed and its command killed, so nothing stood between the Arabs and Ctesiphon. The capital fell after a two-month siege in March 637, the royal standard and the treasures of the Sasanians went to Medina, and the garrison town of Kufa was founded to hold the province. Later writers counted Qadisiyyah with Yarmouk as the two battles that decided the succession to the old empires of the Near East.",
    },
    university: {
      cause: "The chronology of the campaign is disputed in detail but not in substance: the Sasanian recovery of Iraq failed in 633, and the Rashidun field army concentrated under Sa‘d ibn Abi Waqqas met the host of Rostam Farrokhzad in 636, the Britannica entry allowing 636 or 637. The Sasanian state entered the war with a depleted fiscal base after the Byzantine war of 602 to 628 and the succession fighting that followed, and its Arab policy had depended on the buffer of al-Hirah, which was gone. Umar’s strategy, as the Arabic accounts present it, was to refuse a second front in Syria and move veteran units from there to Iraq, a reinforcement of 5,000 men that reached Qadisiyyah during the battle.",
      what: "The engagement is reported as a multi-day encounter of attrition rather than a single charge, fought near the canal line that guarded the Sasanian camp, with the sources describing days named for the fighting and a final general attack. Sasanian strength is reported at about 60,000, with the elephant corps central to the tactics of the early days, since the Arab horses would not face the animals; the account also credits Rostam with 45,000 infantry deployed in divisions. The death of the commander, in a sandstorm and under circumstances the sources cannot agree upon, broke the cohesion of an army whose units had been holding their ground. The pursuit at the river did the rest.",
      consequence: "Qadisiyyah opened Mesopotamia: Ctesiphon was invested within months and taken in March 637, and the Sasanian court moved east to the Iranian plateau, where it fought on until 651. The battle became a fixed point in the historiography of the conquests, treated in Arabic and Persian sources as a decisive sign and by modern scholars as one of a small group of engagements whose dating and scale resist precise reconstruction. Numbers for both armies, the length of the fighting and the topography of the site are all argued, and the campaign’s memory was carried by the veterans of Qadisiyyah, who held standing among the settlers of Kufa.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_al-Qadisiyyah",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/event/Battle-of-al-Qadisiyyah",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Persia’s ruler gathered fighting beasts and a vast multitude. He hoped to recover the land of the two rivers.",
    what: "Blows went on for a few sunrises. The enemy chief was slain and his ranks scattered.",
    consequence: "No Persian force remained in that land. The victors entered the royal seat before spring.",
  },
};

export const vouille507: EraEvent = {
  id: 'vouille_507',
  date: '0507',
  precision: 'year',
  title: 'Clovis breaks the Visigoths at Vouille',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Visigoths'],
  figures: ['clovis_i'],
  note: "The year is 507. Gregory of Tours, writing more than fifty years later, sets the meeting on the plain of Vouillé ten miles from Poitiers and says Clovis slew Alaric. Later retellings call that killing an allegation. Encyclopaedia Britannica records the older name Vouillé for Campus Vogladensis and notes that the field is now often placed at Voulon, also near Poitiers. Anastasius afterwards granted an honorary consulship.",
  mapNote: 'The corridor links Vouillé and Poitiers; Vouillé and Voulon remain alternative sites near Poitiers.',
  levels: {
    primary: {
      cause: "Clovis treated Arian worship as a pretext for war and led a Frankish host to seize Aquitaine, the wealthy province Alaric II ruled.",
      what: "In 507 the hosts met on the ground Latin writers call Campus Vogladensis, long identified with Vouillé, and Alaric II died in the Frankish victory.",
      consequence: "Aquitaine passed to the Franks, the Visigothic court forfeited Toulouse, and Anastasius later granted Clovis an honorary consulship.",
    },
    secondary: {
      cause: "Gregory of Tours, writing more than fifty years afterwards, casts the king’s wars after baptism as Christian triumphs and makes Visigothic Arian belief the sermon of this campaign. Alaric II, an Arian like his father Euric, had tried to keep his father’s peace with the Franks and had eased pressure on Catholics before the council at Agde.",
      what: "The armies met in spring 507 on the plain Gregory calls Vouillé, at the tenth milestone from Poitiers. One side wished to fight at a distance and the other to close. When the Goths broke, Gregory says Clovis himself slew their king. Later retellings treat that blow as an allegation made in the melee, while Gregory states it outright.",
      consequence: "Frankish columns then took the royal treasure in the south and took control of the south-western districts, while the Visigoths drew back on Septimania. Anastasius answered the victory with an honorary consulship and the rank of patrician. The older map-name Vouillé remains the usual pin, beside the revision that puts the same field at Voulon.",
    },
    university: {
      cause: "The war’s justification is inseparable from Gregory’s church history. He places Clovis’s baptism in 496, compares him with Constantine, and presents the Visigothic campaign of 507 as a blow against Arian heresy, rewarded because the king had courted St Martin of Tours. Alaric II’s own record is more administrative than theological: he authorised a Catholic council at Agde in 506 and issued the Breviary, the Lex Romana Visigothorum, for his Roman subjects. The Frankish pretext and the Gothic law code belong to the same year-cluster, and the invasion follows the failure of the peace Alaric had tried to maintain.",
      what: "Location is the live scholarly question. Gregory’s plain of Vouillé, ten miles from Poitiers, is the Campus Vogladensis of the Latin name, traditionally glossed as Vouillé in Poitou. A revision now places the same engagement at Voulon, also near Poitiers. The older name remains the usual identification because Gregory prints it, and the revision stands beside it. On the death of Alaric, Gregory is direct: after the Goths fled, Clovis slew the king. Other retellings call that stroke an allegation and do not claim an eyewitness roll.",
      consequence: "The Franks took Aquitaine and Toulouse, plundered the royal treasure, and left the Visigoths Septimania. Gregory records the honorary consulship from Anastasius, and later notices add the title of patrician. Gregory does not set down the roads by which either king reached the field, so the meeting near Poitiers is the located event. The consulship is a diplomatic aftershock, not a second battle, and it shows that Constantinople treated the Frankish victory as politically useful.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Vouille",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Alaric-II",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Clovis-I",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/biography/Clovis-I",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://sourcebooks.fordham.edu/source/gregory-clovisconv.asp",
      publisher: "Fordham Medieval Sourcebook",
    },
    {
      url: "https://sourcebooks.fordham.edu/source/gregory-clovisconv.asp",
      publisher: "Fordham Medieval Sourcebook",
    },
  ],
  story: {
    cause: "King Clovis wanted the rich country the Goths held. He marched west with a big army.",
    what: "Near Poitiers the two sides fought hand to hand. The Gothic king fell dead.",
    consequence: "The Goths lost their best farmland and Toulouse. Clovis kept the southwest of Gaul.",
  },
};


export const siegeOfAmorium838: EraEvent = {
  id: 'siege_of_amorium_838',
  date: '0838',
  precision: 'year',
  title: 'The Abbasids take Amorium',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Abbasid Caliphate', 'Byzantine Empire'],
  figures: [],
  note: 'Three accounts agree that the Abbasid army took the city by assault in 838 after finding a weak point in its wall, and that it was pulled down afterwards. They do not agree on how long that last stage lasted: one account gives the town about a fortnight under investment, another twelve days, and the day of the fall is printed as the twelfth, thirteenth or fifteenth of August, so the entry keeps only the year. Only the longest account dates the opening of the siege to the first of August; the shorter one fixes the battle that preceded it in July and puts the siege a month later without naming a month for the city itself. The scale of the killing is disputed, a tally of thirty to seventy thousand dead against a more cautious thousands, and one account alone counts forty-four towers and three days of street fighting. The emperor who had been in the field is said to have been at one nearby town in one account and at a differently named one in another. The pin sits on the excavated site named by the longest account, the village of Hisar beside Emirdağ; the other two accounts name the city itself and no modern place.',
  mapNote: 'Ancyra, the city now called Ankara, was taken in 838, and the Abbasid army afterwards captured Amorium.',
  levels: {
    primary: {
      cause: 'The emperor Theophilos had raided deep into Arab territory the year before. In August 838 the caliph al-Mu’tasim marched into Asia Minor after the richest prize he could name, the city of Amorium.',
      what: 'His army surrounded the walled city on 1 August. A townsman pointed out a weak place in the rampart, the wall was breached, and after savage fighting in the streets Amorium was carried by assault.',
      consequence: 'The victors killed or enslaved tens of thousands and fired the city. The emperor’s birthplace lay in ruins, and Iconoclasm, which leaned on victory for its credibility, lost its last imperial defender.',
    },
    secondary: {
      cause: 'Amorium stood on the road through western Asia Minor towards Constantinople and had grown rich as the native city of the reigning imperial dynasty; contemporaries ranked it behind no Byzantine town except the capital. When Theophilos led an army across the frontier in 837 and burned a border town almost unopposed, the caliph al-Mu’tasim resolved to answer in kind. Arabic tradition says he asked his advisers which Byzantine stronghold was strongest and most inaccessible, and that they named Amorium, untouched since the rise of Islam.',
      what: 'Several Arab columns penetrated Cappadocia and joined at Ancyra, which the defenders had evacuated and the attackers plundered. Turning south, the united host appeared before Amorium a week later and opened the siege on 1 August. The garrison under the strategos Aetios held the strong defences for about two weeks until a resident disclosed an unstable sector of the wall, where the assault was concentrated until a breach opened. Fighting then moved into the streets; an embassy offering surrender in exchange for safe conduct was refused, and the place was given over.',
      consequence: 'The sack was thorough. The treasury was emptied, the population slaughtered or deported, and the city burned, with only the circuit of walls left standing; it never regained its former standing. No relief army arrived, and the humiliation fell personally on Theophilos, since his house took its name from the town. His death in 842 removed the last emperor willing to back Iconoclasm, and within a generation the Church restored the icons.',
    },
    university: {
      cause: 'Theophilos fought the eastern frontier offensively rather than defensively. His 837 expedition up the Chatys into Upper Mesopotamia met no field army and destroyed the border town of Potamoi, a humiliation the Samarra court could not absorb. Al-Mu’tasim, whose power rested on a purchased Turkish infantry rather than the Arab and Iranian aristocracies of his predecessors, needed a retaliation aimed at the symbolic core of Byzantine Asia Minor. Amorium fitted that purpose exactly: capital of the Anatolic theme, seat of the Amorian dynasty, and by most accounts the second city of the empire. Arabic chronicles preserve the tradition that he consulted advisers on which Byzantine fortress stood strongest and most unreachable, receiving Amorium as the answer, unattacked since Islam appeared.',
      what: 'The invasion of 838 was a coordinated multi-column operation that the Abbasid fiscal and logistical apparatus could sustain only briefly. Ashinas led the van against Kalon-Pegnat; al-Afshin advanced through Cilicia towards Kanithon and Batuas; a further corps moved on Tephrike to mask the eastern approaches; the caliph himself marched by way of Melitene. Theophilos, campaigning with the field army based at Dorylaion, misread the axis of advance, and Anzen collapsed quickly. Ancyra had been emptied. The combined host then crossed the Cappadocian plateau and invested Amorium on 1 August. The strategos Aetios resisted for roughly a fortnight; every surviving account makes betrayal the decisive factor, a local indicating a weak stretch of curtain. Terms were rejected and the population was put to the sword or sold.',
      consequence: 'Amorium never recovered its urban rank, and destruction levels at the excavated site confirm the scale of the firing. The offensive stalled with the city: al-Mu’tasim had to hurry back to Samarra, leaving the surrounding fortresses intact and the imperial field army intact at Dorylaion. Raiding continued until a truce, possibly with a prisoner exchange that expressly excluded the high captives of Amorium, in 841. The execution of prisoners including Aetios, and the cult of the Forty-two Martyrs of Amorium, gave the disaster a long hagiographic afterlife in Greek and Arabic writing alike. Politically the defeat proved fatal to Iconoclasm, a religious programme that had depended on military success for its legitimacy and was abandoned soon after the emperor died.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Amorium', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Theophilus-Byzantine-emperor', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/arts/culture-magazines/ode-conquest-amorium', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "A crowned man had struck far into enemy country. Next warm season a desert ruler advanced for the great reward.",
    what: "His host ringed the walls. A local showed a soft spot. Fighters broke in and tore through the lanes.",
    consequence: "Winners slew or chained vast crowds and burned his hometown. A fierce belief missed its final royal backer.",
  },
};


/**
 * The Synod of Whitby, 664: the Northumbrian assembly at the monastery of Streanæshalch where
 * King Oswiu settled which Easter table and which tonsure his kingdom would keep, with Wilfrid
 * arguing for Rome and Colman for Iona. Wikipedia's account of the assembly and the Britannica
 * article on it are both cached, the first carrying the participants and the Ionan background,
 * the second the wider English and continental consequences of the decision.
 *
 * The site is the one weak point in the record: the identification of Streanæshalch with Whitby
 * is generally accepted rather than certain, and Strensall near York has been offered instead.
 * The pin is therefore placed at Whitby itself, a bare settlement row, and the alternative is
 * recorded only in the card note.
 */
export const synodOfWhitby664: EraEvent = {
  id: 'synod_of_whitby_664',
  date: '0664',
  precision: 'year',
  title: 'Oswiu chooses the Roman Easter at the Synod of Whitby',
  kind: 'diplomacy',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: [],
  note: 'The two narratives split on the year. One puts the meeting in 664; the other prints 663/664, so the year used is 664 and the earlier possibility is left standing. They part company on the site too: Streanæshalch, the monastery of Hilda that later became Whitby Abbey in Yorkshire, is generally accepted, yet Strensall near York remains a candidate. Spelling varies as well, since one narrative writes Colmán with an accent and the other Colman, and the plainer form is kept. Cedd, a bishop on the Celtic side, is named by one narrative only, as are the 84-year and 19-year reckonings, the relics of Aidan carried back to Iona, the choice of new clerics from Ireland, and the method Wilfrid upheld being the one used in Alexandria rather than the one used in Rome. The monastic tonsure is named as part of the question but never described, and no ruling on it is recorded.',
  mapNote: 'The meeting took place at the double monastery of Hilda at Streonshalh, the house later called Whitby Abbey in Yorkshire. That identification is accepted but not absolute, and Strensall near York is another candidate for the same ground.',
  levels: {
    primary: {
      cause: 'In Northumbria two ways of keeping Easter had grown up side by side: one taught by monks from Iona, the other kept in Rome. The royal household was itself divided.',
      what: 'In 664 the king met the bishops and the abbess Hilda at her monastery. Wilfrid argued for Rome; Colman defended Iona. Oswiu heard both sides and chose Rome.',
      consequence: 'Northumbria kept the Roman Easter after that, the bishop’s seat moved from Lindisfarne to York, and Colman with his supporters withdrew to Iona.',
    },
    secondary: {
      cause: 'Northumbria had been mainly converted by Celtic missionaries, yet by 662 a Roman party had formed there, counting Queen Eanfled and Bishop Wilfrid among its supporters. Eanfled of Bernicia kept Easter on another day than Oswiu, so one faction feasted while the other fasted through Lent. When Colman, the third Ionan monk elected bishop of Northumbria, held that see, the quarrel needed a king’s ruling.',
      what: 'The meeting was held at Streanæshalch, a monastery of Hilda, herself a powerful Northumbrian noble who kept the Ionan Easter. Colman rested his case on the practice of Columba and of the apostle John; Wilfrid answered for the churches that remembered Peter and Paul. Oswiu presided, asked whether both sides accepted that Peter held the keys of heaven, and gave his judgment to the holder of the keys.',
      consequence: 'The Roman reckoning became the norm in Northumbria. The see was transferred from Lindisfarne to York, and Wilfrid later held it. Colman was allowed to carry relics of Aidan back to Iona, and the Ionan supporters who would not change went with him. Oswiu filled the vacant places mostly from those parts of Ireland that already kept the Roman Easter.',
    },
    university: {
      cause: 'The disagreement was arithmetic before it was devotion. The monks of Iona and its daughter-houses still worked from an 84-year cycle, while the reckoning kept in Rome used a 19-year cycle adopted from the church of Alexandria, and tables that differed produced Easters on different days. Both reckonings had found royal encouragement in Northumbria, so a divided household followed: one party at feast while the other still fasted. Leaving the question to monks was no longer possible once a third monk from Iona held the Northumbrian see.',
      what: 'The debate itself ran on two sides while the king weighed them. Colman appealed to the standing of Columba and to the tradition of the apostle John; Wilfrid answered with the universal practice of the churches, and with the burial place of Peter and Paul. Oswiu then asked whether both parties agreed that Peter had been given the keys of the kingdom of heaven, heard that they did agree, and awarded the decision to the holder of the keys.',
      consequence: 'The consequences were institutional rather than spiritual. The Northumbrian see moved from Lindisfarne to York, and Wilfrid, who had argued the Roman case, later filled it. Colman retired to Iona, taking relics of Aidan, followed by monks unwilling to alter their practice. New clerics came largely from Irish communities that already kept the Roman Easter, which suggests that Iona’s influence was receding by the 660s. One detail complicates the triumph: the method Wilfrid upheld was the one used in Alexandria, not the one used in Rome.',
    },
  },
  sources: [{ url: 'https://en.wikipedia.org/wiki/Synod_of_Whitby', publisher: 'Wikipedia' }, { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Synod-of-Whitby', publisher: 'Britannica' },],
  story: {
    cause: "In a northern kingdom, people argued. They could not agree the date of a holy feast.",
    what: "The ruler listened inside a nun’s house. He picked the far-off church’s way.",
    consequence: "His kingdom followed that way. Some monks left for a distant island.",
  },
};

export const pavia774: EraEvent = {
  id: 'pavia_774',
  date: '0774',
  precision: 'year',
  title: 'A year of siege ends the Lombard kingdom at Pavia',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Franks', 'Lombards'],
  figures: [],
  note: 'The dates sit two ways. One account gives the reign of Desiderius as 757 to 774 and another as 756 to 774 in the same place, and the card keeps both. The long account prints the fall of the city as 5 June 774 in its table and says in the narrative that Desiderius opened the gates on some Tuesday in June, so the month is taken as certain and the day is not. The statement that the river Ticino rose and flooded the Frankish camp, forcing the siege to be given up, belongs to a painted cycle commissioned at Pavia in 1514 and is recorded here as a later memory of the town, not as anything that happened. Verona is named as the refuge of Adelchis and the household of Carloman, and it is the only other settlement the longer account names in order.',
  mapNote: 'Lombard capital on the Ticino, the older name being Ticinum, encircled from September 773 and surrendered in June 774 after a year of siege; the royal refuge of Verona lay east across the plain.',
  levels: {
    primary: {
      cause: 'The Lombard king Desiderius pressed the papacy, and Pope Hadrian called on the Franks. Charlemagne entered Italy in 773 and shut the Lombard capital at Pavia.',
      what: 'The siege lasted ten months. The defenders were cut off from food, famine bit hard inside the walls, and no Lombard duke came to relieve the city. Desiderius opened the gates and surrendered.',
      consequence: 'Charlemagne took the title King of the Franks and Lombards, a ruling conqueror keeping the name of the conquered people. Franks filled offices in Italy, and the papacy was freed from its nearest threat.',
    },
    secondary: {
      cause: 'Desiderius had held the Lombard kingdom from 756 or 757, keeping the southern duchies in hand and tying his family to the Franks by marriage. In 772 Pope Hadrian I expelled the Lombard officials from the papal curia, and Desiderius answered by invading papal territory and taking Otriculum, modern Otricoli, only a day apart from Rome. Hadrian called on Charlemagne, whose alliance with the Lombards had already come apart when he put aside the daughter of Desiderius. The Frankish army entered Italy in 773.',
      what: 'Pavia was strong and the Frankish king did not storm it. He drew lines of encirclement and held the countryside, so starvation and disease did the work an assault could not. Desiderius stayed inside; his son Adelchis had gone before him to the stronger Verona with the family of Carloman, and a small Frankish force took that city too while Adelchis ran to Constantinople. Through the early months of 774 the country around Pavia was subdued, and the conqueror kept Easter at Rome with the pope. In the tenth month the king opened the gates and surrendered.',
      consequence: 'Desiderius was captured and Charlemagne had himself declared King of the Lombards, the first current ruler in the Germanic west to take the title of a conquered people. He also stood as protector of the Church, and his recognition of temporal papal authority in central Italy helped lay the foundation of medieval papal power. Franks entered positions of power in Italy, while Lombards willing to make peace kept what they held. The Lombard state declined swiftly and the changes in Italy were great, clearing Rome of its most persistent threat.',
    },
    university: {
      cause: 'The end of the Lombard kingdom turns on invitations rather than on arms. Two generations of Frankish intervention had already been paid for by papal appeal, and in 772 the expulsion of Lombard officials from the papal curia and the capture of Otriculum, a day apart from Rome, brought a third appeal to Charlemagne, who had succeeded jointly with his brother Carloman in 768 and had just dissolved his marriage to the daughter of Desiderius. That marriage had been the settlement holding the two kingdoms together, so its collapse removed the only restraint on a Frankish descent into Italy. The Lombard royal line itself was compromised: the household of the dead king Carloman had been sheltered by the Lombards at Verona.',
      what: 'The operation is remarkable for what the attacker declined to do. Against a heavily fortified position the Frankish army relied on vallation and contra-vallation rather than assault, holding the countryside and letting hunger and sickness collapse the garrison. Desiderius remained in the capital while Adelchis withdrew to Verona, the stronger place, with the household of Carloman; a detached Frankish force invested Verona as well, and the prince fled to Constantinople, surrendering both the city and the household. Over the winter and the spring the districts around Pavia were subdued and the king kept Easter at Rome with the pope. In the tenth month, with famine inside the walls and no duke or count attempting relief, the surrender was negotiated.',
      consequence: 'The settlement reorganised kingship, not merely territory. Charlemagne was declared rex Langobardorum and thenceforward titled King of the Franks and Lombards, the first ruling conqueror in the Germanic west to keep the name of the defeated people, the title of the defeated kept alongside that of the victors. Recognition of papal authority in central Italy turned the conquest into the foundation of medieval papal power, and Frankish landholders replaced Lombard ones in office, though those Lombards who accepted Frankish rule kept their standing. The Lombard kingdom ended inside a single year, and the memory of it outlived the kingdom: a painted cycle commissioned at Pavia in 1514 still claimed that the river Ticino had flooded the Frankish camp and forced the siege to be abandoned.',
    },
  },
  sources: [{ url: 'https://en.wikipedia.org/wiki/Siege_of_Pavia_(773%E2%80%93774)', publisher: 'Wikipedia' }, { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Desiderius', publisher: 'Britannica' }, { url: 'https://en.wikipedia.org/wiki/Pavia', publisher: 'Wikipedia' },],
  story: {
    cause: "The Lombard ruler troubled the pope. The pope asked the Franks for help.",
    what: "A Frankish ruler shut their chief city. Hunger grew, and nobody came to save it. The Lombard ruler yielded the town.",
    consequence: "The winner wore the Lombard crown too. Church lands felt safer.",
  },
};

export const battleOfNahavand642: EraEvent = {
  id: 'battle_of_nahavand_642',
  date: '0642',
  precision: 'year',
  title: 'The Arabs break the Sasanian army at Nahavand',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Rashidun Caliphate', 'Sasanian Empire'],
  figures: ['numan_ibn_muqarrin'],
  note: "The year 642, a Rashidun victory at Nahavand near Hamadan, and about 30,000 Arab troops are shared. Encyclopaedia Britannica gives the feigned retreat, Firuzan in a fortified camp, an alleged 150,000 Persians, and 100,000 Iranian dead, and says both Nu’man and Firuzan were killed. The campaign narrative names An-Numan ibn Muqarrin and an army under Yazdegerd III, with Persian strength from 50,000 to 150,000, and Piruz Khosrow among the dead. Yazdegerd was killed by a miller at Merv in 651, before Hepthalite or Turkish help arrived. Peroz died in China.",
  mapNote: 'Nahavand, in the Iranian province of Hamadan, the town where an Arab army under Numan destroyed a Sasanian host in 642.',
  levels: {
    primary: {
      cause: "After Iraq had fallen, the Sasanian court still held the Iranian plateau and in 642 gathered a great host at Nahavand to stop any further Arab advance.",
      what: "Numan, with about thirty thousand men, pretended to retreat, drew the Persians out of their camp, and then destroyed them. He and their commander Firuzan were both killed.",
      consequence: "The Sasanian field army was finished and the plateau lay open. Yazdegerd himself survived this battle and was killed only in 651.",
    },
    secondary: {
      cause: "Ctesiphon and the Mesopotamian cities had already gone. Yazdegerd III still hoped to hold the Zagros approaches, and a mass levy assembled near Hamadan at Nahavand, also spelled Nihavand or Nahawand, before Hepthalite or Turkish help could arrive.",
      what: "Firuzan, remembered also as Piruz Khosrow, kept a fortified position. After an indecisive skirmish Nu’man fell back. The Persians left their earthworks, and between two mountain defiles the pursuit was massacred on unfavourable ground. Both leaders died in the fighting.",
      consequence: "Organised imperial resistance on the plateau collapsed, and the Arab conquest that followed carried Islam into Iran. By 651 a miller at Merv had killed the last Sasanian emperor. His son Peroz died later in China without restoring the realm.",
    },
    university: {
      cause: "Nahavand belongs to the second stage of the conquest, after Iraq, when the remaining military class of the empire tried to make the high ground a barrier. The larger reading of Persian numbers, a host drawn from soldiers, clergy, farmers, artisans and peasants, is offered precisely because seventh-century wars had already thinned the regular ranks, and a vast paper total is therefore both tempting and suspect. Yazdegerd’s search for Hepthalite and Turkish allies shows the battle was also a diplomatic race: the king needed steppe manpower that did not arrive in time for this field.",
      what: "The tactical account gives Nu’man about thirty thousand Arabs against an alleged one hundred and fifty thousand, entrenched until a feigned withdrawal pulled Firuzan into the defiles. That pursuit is judged a major error. The campaign roster names An-Numan ibn Muqarrin against an army under the king and marks heavy losses on both sides, with Persian strength only as a band from fifty thousand to one hundred and fifty thousand. Iranian dead said to number one hundred thousand sit inside the same inflated arithmetic. What survives the arithmetic is the sequence: camp, feint, defile, death of both commanders.",
      consequence: "Later writers treat the defeat as the point at which Arab settlement of Iran became possible, and they connect it with the eventual Islamization of the plateau. Consolidation after the victory, and the completion of the conquest at the emperor’s death in 651, are a nine-year process, not an afternoon. Peroz’s failed restoration, ending in China, shows that dynastic legitimacy outlived the field army without recovering a state. Debates over the paper strength of the levy do not reopen the military result.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Nahavand",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Nahavand",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Persia’s court still ruled the high country. It mustered fighters to block newcomers.",
    what: "The Arab captain pretended to fall back. The chase became a muddle, and his men smashed them.",
    consequence: "Persia’s big host was smashed. The high country then lay open.",
  },
};

export const numanIbnMuqarrin: EraFigure = {
  id: 'numan_ibn_muqarrin',
  name: 'Numan',
  role: 'commander',
  country: 'Rashidun Caliphate',
  allegiance: 'Rashidun Caliphate',
  note: 'One page spells him An-Numan ibn Muqarrin and the other Numan. Both give him the Arab command at Nahavand in 642, about thirty thousand men, and death in the fighting beside Firuzan.',
  bio: {
    primary: 'Numan commanded the Arab army at Nahavand in 642. He drew a fortified Sasanian host into a disordered pursuit, and he was killed as that host was destroyed.',
    secondary: 'Numan led the Arab troops who fought at Nahavand in 642. One page spells him with the Arabic form Numan and the other An-Numan ibn Muqarrin. Both give him about thirty thousand men and the same ruse: a retirement that pulled Firuzan’s Sasanian army off strong ground and into a pursuit. When the pursuers lost their order he counterattacked. He died in the final fighting, and Firuzan died with him.',
    university: 'The Arab general at Nahavand is the commander both accounts credit with refusing a frontal attack on a fortified Sasanian camp. He is called Numan in the shorter article and An-Numan ibn Muqarrin in the longer one, and he is given some thirty thousand men. He skirmished, retired as though beaten, and struck once Firuzan’s horsemen had abandoned their defences and were stretched through the passes. The tradition that he fell in the closing melee is in both pages, as is Firuzan’s death beside him. No shared sentence makes him a caliph or the governor of a named city, so the life stops at the battle he won and did not survive.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nahavand', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Nahavand', publisher: 'Britannica' },
  ],
};

export const battleOfPoson863: EraEvent = {
  id: 'battle_of_poson_863',
  date: '0863-09-03',
  precision: 'day',
  title: 'Petronas destroys the army of Melitene near Poson',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Emirate of Melitene'],
  figures: ['petronas', 'umar_al_aqta'],
  note: "The dated headings and the Britannica article give 3 September 863, Petronas, and the emir of Melitene, also called Malatya. Both say the Arab army was destroyed and Umar killed. The longer narrative also names the fight Lalakaon, says the site has not been identified, and looks near the Halys about 130 kilometres south-east of Amisos. A sentence there has the armies meet on 2 September. Britannica calls the ground Poson, west of the Halys, now the Kızıl, and says the emir had taken Amisus, now Samsun, on the outward march. Michael III, Karbeas, and the Paulicians remain uncertain.",
  mapNote: 'The point marks the Halys (Kızıl) river, the battlefield region named in 863; the exact ground is not identified, so no town is claimed.',
  levels: {
    primary: {
      cause: "Umar, emir of Melitene, led an Arab army to the Black Sea. On the way home in 863, the general Petronas stood against him near the Halys.",
      what: "On 3 September the Byzantines surrounded that army near Poson and destroyed it. Umar was killed on the field.",
      consequence: "Melitene lost its emir and the host he had brought north. The border war turned, and imperial troops carried the fight back toward Arab country.",
    },
    secondary: {
      cause: "Umar al-Aqta pushed through the Armeniac theme and sacked the port of Amisus, turning only when open water stopped the march. A story that he ordered the sea itself whipped is best read as a borrowing from the tale of Xerxes, which modern criticism sets aside.",
      what: "The Byzantine commander brought the larger host to ground west of the river now called the Kızıl. The invaders were encircled and annihilated. During the night both sides raced for a hill that blocked the only escape, and the Romans took it.",
      consequence: "The success counts as a turning point in the long struggle with the caliphate’s border emirs. Follow-up attacks crossed the frontier, permanently breaking that emirate’s power, and they opened a road toward gains late in the tenth century.",
    },
    university: {
      cause: "Names for the engagement include Lalakaon, Poson, and Porson, taken from a stream and a spot most scholars still cannot identify. They share only a setting in Paphlagonia within the Halys basin. A west-bank estimate and a south-eastern estimate, the latter on the road back from the sacked port, both circulate. Neither has produced the riverbed. Sketches of the homeward route still disagree about the bank, and no excavated camp confirms either sketch.",
      what: "A narrative sentence brings the imperial columns together on 2 September to envelop the smaller force, while the dated headings put the fierce engagement on the third. The emperor’s own presence is marked uncertain, as is the death of the Paulician leader Karbeas and any part for Tephrike. Nasar is listed beside the commanding general. The Madrid Skylitzes later painted a combat of this frontier kind, an illustration rather than a locating plan.",
      consequence: "In a single season the eastern commands removed three dangerous opponents, among them the governor Ali al-Armani in Armenia, killed in the autumn. Those successes were decisive. The chief threats along the borderlands were eliminated and the strategic balance shifted. Robert Curley, revising the short life of the battle, calls the general’s win the hinge that paved conquests of the later tenth century.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Lalakaon",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Poson",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A raiding chief took his men out to the coast.",
    what: "Enemy captains trapped the raiders and wiped the whole band out.",
    consequence: "The raiding chief died there. Afterwards his foes pushed into his homeland.",
  },
};

export const petronas: EraFigure = {
  id: 'petronas',
  name: 'Petronas',
  role: 'commander',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'Both pages name him as the Byzantine general at Poson on 3 September 863. Kinship with the emperor is in the longer page only.',
  bio: {
    primary: 'Petronas commanded the Byzantine army that surrounded and destroyed Umar’s Arab force near Poson on 3 September 863.',
    secondary: 'Petronas is the Byzantine general both accounts place at Poson on 3 September 863. He commanded the army that met Umar of Melitene as that emir withdrew from the Black Sea, closed the roads around the smaller Arab force, and annihilated it. Umar was killed in the fighting. The life they share is that command and the victory on the Halys.',
    university: 'Petronas is remembered for a single encirclement. In 863 he gathered the Byzantine field forces against Umar, emir of Melitene, who had reached the Black Sea and was marching home. On 3 September, near Poson by the Halys, those forces surrounded the Arab column and destroyed it, and the emir died in the fighting. Kinship with the reigning emperor is claimed in only one of the pages, so it is not part of the life. What remains is the general who turned a deep raid into a surrounded army and ended it on that September day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lalakaon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Poson', publisher: 'Britannica' },
  ],
};

export const umarAlAqta: EraFigure = {
  id: 'umar_al_aqta',
  name: 'Umar',
  role: 'commander',
  country: 'Emirate of Melitene',
  allegiance: 'Emirate of Melitene',
  note: 'Both pages call him emir of Melitene, also Malatya, and both say he was killed near Poson on 3 September 863 after reaching the Black Sea.',
  bio: {
    primary: 'Umar, emir of Melitene, led the Arab army that reached the Black Sea in 863 and was killed when Petronas destroyed that army near Poson on 3 September.',
    secondary: 'Umar was emir of Melitene, the city also called Malatya, and in 863 he took an Arab army through Asia Minor to the Black Sea. On the return he met the Byzantine general Petronas near Poson, by the Halys. On 3 September his smaller force was surrounded and annihilated, and he was killed. The life is the raid to the sea and the death on the way home, not a longer reign.',
    university: 'The emir who carried the 863 raid to the coast is Umar of Melitene, identified in both accounts with the city also called Malatya. Both send him to the Black Sea and then onto the road home, where Petronas was waiting near Poson by the Halys. The battle of 3 September surrounded his army and killed him. A patronymic and a count of years on the throne are not printed by both pages, so they are omitted. The life is the emir whose march to the sea ended in the destruction of his men and in his own death.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lalakaon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Poson', publisher: 'Britannica' },
  ],
};

export const battleOfAchelous917: EraEvent = {
  id: 'battle_of_achelous_917',
  date: '0917',
  precision: 'year',
  title: 'Simeon breaks a Byzantine landing near Pomorie',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Bulgarian Empire', 'Byzantine Empire'],
  figures: ['simeon_i'],
  note: "The campaign narrative dates the Bulgarian victory of Simeon I over Leo Phokas to 20 August 917 on the Achelous near Tuthom, modern Pomorie, and cites about 15,000 Bulgarians against about 30,000 Byzantines. Balkan Military History places the Battle of Anchialos in 917 near modern Pomorie, spells the ruler Symeon, and describes Leo Phocas landed by the fleet, with Haldon’s picture of a prepared army perhaps 30,000 strong and possibly larger. The year, Pomorie, the Bulgarian victory, and Phocas are shared. The August day and the smaller Bulgarian figure are not.",
  mapNote: 'Pomorie, on the Bulgarian Black Sea, where Simeon defeated the Byzantine army in 917.',
  levels: {
    primary: {
      cause: "In 917 war between Bulgaria and Byzantium was fought again on the Black Sea coast near Pomorie.",
      what: "Simeon’s Bulgarian army defeated the Byzantine force led by Leo Phocas. The fight is also known as Anchialos.",
      consequence: "Bulgaria emerged stronger in the Balkans. Leo Phocas and the Byzantine army were beaten near Pomorie.",
    },
    secondary: {
      cause: "Neither empire could ignore the coastal fortresses that watched the roads between Thrace and the Bulgarian lands. The campaigning season of 917 drew both hosts toward that shore, Simeon at the head of his own men and Phocas at the head of the imperial host.",
      what: "Bulgarian soldiers broke the imperial line near the coast, and Phocas could not restore it. The names Achelous and Anchialos both cling to this Pomorie combat. Descriptions differ in spelling and in scenery, yet the Bulgarian success is constant.",
      consequence: "The success enlarged Simeon’s authority and humiliated a major imperial army. Strategy in the Balkans now had to reckon with a Bulgarian ruler who had won in the open. Titles and marriages could be argued afterwards. The broken host was the immediate fact.",
    },
    university: {
      cause: "John Haldon treats Byzantine forces of this generation as sometimes badly handled and sometimes, as here, carefully assembled: palace tagmata, Asian divisions, and the troops of Thrace and Macedonia, with kataphrakts for the elite horse. A maritime arrival at Anchialos, and a Bulgarian wait in the hills above the beach, belong to that operational picture. Diplomacy before the rupture, including tribute and a proposed marriage, explains why the shore mattered. It is context, not the contact itself.",
      what: "Totals are unstable. Haldon allows a figure perhaps as high as thirty thousand on the imperial side, while some reckonings go higher, and a Bulgarian total of fifteen thousand is cited apart from him. None of these is a closed ledger. A morning in late August, and the fortress-name Tuthom, occur in the long campaign write-up. The year 917, Pomorie, and the pair of commanders survive the spelling shifts between Simeon and Symeon, Phocas and Phokas.",
      consequence: "Victory is read as proof that Bulgarian arms then outmatched imperial field forces across much of the peninsula, while the capital and the far south stayed out of reach. That reading explains Simeon’s later pressure for recognition. It should not be collapsed into a claim that Constantinople fell, which nobody maintains. The defensible result is a broken Byzantine army and a taller Bulgarian predominance after 917.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Achelous_(917)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.balkanhistory.org/anchialos-917.html",
      publisher: "Balkan Military History",
    },
  ],
  story: {
    cause: "Ships put enemy fighters onto a beach. The local chief hurried there.",
    what: "Beside a coastal town the local fighters smashed the ship-borne men.",
    consequence: "The local chief grew mightier. The ship-borne men went home beaten.",
  },
};

export const simeonI: EraFigure = {
  id: 'simeon_i',
  name: 'Simeon',
  role: 'ruler',
  country: 'Bulgarian Empire',
  allegiance: 'Bulgarian Empire',
  note: 'One page spells him Simeon and the Byzantine general Phokas. The other spells him Symeon and the general Phocas. Both put his victory near Pomorie in 917.',
  bio: {
    primary: 'Simeon, ruler of Bulgaria, defeated the Byzantine army of Leo Phocas near Pomorie on the Black Sea in 917.',
    secondary: 'Simeon, spelled Symeon in one account, was the Bulgarian ruler who met a Byzantine landing on the Black Sea in 917. Leo Phocas had brought that army ashore at Anchialos. Simeon kept to the heights, then fought near Pomorie and broke the landed force. A day within August is printed only once, so the life is tied to the year. The victory left him the stronger power in the Balkans.',
    university: 'Simeon is the Bulgarian ruler, Symeon in the other spelling, whose army destroyed a Byzantine landing force near Pomorie in 917. The Byzantine commander was Leo Phocas, put ashore at Anchialos. Simeon’s choice of ground, holding the hills before he came down, is the manoeuvre both accounts allow. A calendar day in August, a river name, and a village north of the town appear in a single narrative and are not part of the life. What remains is the ruler who turned a seaborne invasion into a defeat on the coast and kept the advantage in the Balkan war.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Achelous_(917)', publisher: 'Wikipedia' },
    { url: 'https://www.balkanhistory.org/anchialos-917.html', publisher: 'Balkan Military History' },
  ],
};

export const siegeOfConstantinople626: EraEvent = {
  id: 'siege_of_constantinople_626',
  date: '0626',
  precision: 'year',
  title: 'The Avars attack Constantinople',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Avars'],
  figures: [],
  note: "June and July 626, Shahrbaraz at Chalcedon, the Avar khagan on the European side, Patriarch Sergius, and the patrician Bonus belong to the siege narrative. George of Pisidia’s 80,000, Theodore Synkellos’s fewer than 8,000, and Hurbanič’s estimate near 15,000 do not agree. The navy’s hold on the Bosphorus kept the Persians from crossing. A chronology of events outside the Muslim world marks 626 without describing the attack. The city was not taken.",
  mapNote: 'Constantinople, capital of the Byzantine Empire, which an Avar army attacked in 626 and failed to occupy.',
  levels: {
    primary: {
      cause: "In 626 an Avar host approached Constantinople from Europe while a Persian army stood on the Asian shore.",
      what: "The Avars attacked the land walls. The Persians at Chalcedon could not cross the strait, and the assault failed.",
      consequence: "Constantinople stayed Byzantine. The joint attack of 626 captured neither the city nor a junction of the two enemy armies.",
    },
    secondary: {
      cause: "Khosrau raised fresh troops for a knock-out blow against the capital. Shahin, given 50,000 men, remained in Mesopotamia and Armenia to block Heraclius. Shahrbaraz slipped past the imperial columns and marched to Chalcedon, across the water. The Avar khagan was to strike from Thrace in the same season, pressing the city from both continents at once.",
      what: "Through June and July the Avars camped on the European side and probably ruined the Aqueduct of Valens. Persian skill at formal siege work was famous, yet the navy kept the Bosphorus, so those specialists could not be ferried over to their ally. Word between the two camps travelled badly. Patriarch Sergius and the patrician Bonus directed the defence, with Theodore, brother of the emperor.",
      consequence: "The investment failed, and the capital remained imperial. The same year the empire is credited with recovering Anatolia. Heraclius was not on the ramparts. He was the eastern threat Shahin had been left behind to watch. A plan that needed two armies to touch was broken by a strait the Persians could not cross.",
    },
    university: {
      cause: "Numbers for the host outside the walls are literary before they are statistical, and the spread is wide enough to be a debate rather than a footnote. George of Pisidia speaks of 80,000 troops and a vanguard of 30,000. Theodore Synkellos puts the garrison below 8,000 and the odds beyond ten to one. Martin Hurbanič’s study of the Avar siege prefers a defence nearer 15,000, counting 12,000 cavalry, 1,000 to 2,000 palace guards, and sailors. A court poet, a contemporary homily, and a modern military reconstruction are not offering the same kind of count. Logistics favour the smaller modern garrison: a city that could feed 80,000 attackers for a long blockade is not what the short summer crisis describes.",
      what: "Operationally the Bosphorus was the decisive work, stronger than any single tower. Shahrbaraz at Chalcedon and the khagan in Thrace could look across the water and could not combine. Persian armies of this generation were formidable in formal siegecraft. Denied the European shore, they were spectators of a fight their engineers might have shortened. Ruin of the Aqueduct of Valens is marked as probable, not proven, so thirst should not be written as a certain weapon. The defenders’ advantage was water, masonry, and the absence of a Persian technician on the Thracian bank, not a superior army manoeuvring in the open field.",
      consequence: "Holding the city in that summer did not, by itself, evict Persia from provinces already lost. It did refuse Khosrau the capitulation a fallen capital would have meant, and it left a government in being while Heraclius carried the war into the east. The crisis sits at the end of the great Persian struggle, immediately before the campaign that closed at Nineveh. Its lesson is naval and political at once. Without a crossing, an ally on the Asian shore could not finish a European siege, and the emperor could risk a deep offensive because the palace behind him had not opened the gates. Anatolia’s recovery is claimed for the same year as the failed assault, a reminder that the war was already turning while the khagan was still outside the walls.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Constantinople_(626)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Riders from the wide grasslands swept toward the emperor’s great city.",
    what: "They hammered the walls and almost got inside. The city held.",
    consequence: "The riders never kept that city. It stayed the emperor’s home.",
  },
};

export const battleOfKarbala680: EraEvent = {
  id: 'battle_of_karbala_680',
  date: '0680-10-10',
  precision: 'day',
  title: 'Husayn is killed at Karbala',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Umayyad Caliphate'],
  figures: ['husayn_ibn_ali'],
  note: "The political narrative records Husayn’s march toward Kufa, Yazid’s intercepting army, and the halt at Karbala about twenty miles from the city. It does not give a day or a head-count. The battle narrative dates the killing to 10 October 680 (10 Muharram 61 AH), names Ubayd Allah ibn Ziyad, Umar ibn Sa’d, Shimr, Abbas, Habib and Zuhayr, and gives 4,000–30,000 against 72–145, with dead above 100 and above 72. Shi’i sources prefer the figure 30,000. Wellhausen, Vaglieri, Madelung, Ayoub and Halm are cited for the range.",
  mapNote: 'Karbala in Iraq, where a Umayyad force intercepted Husayn on 10 October 680 and where he was killed.',
  levels: {
    primary: {
      cause: "Husayn ibn Ali set out with a small band toward Kufa to press his family’s claim to rule against the caliph Yazid.",
      what: "Umayyad troops intercepted him at Karbala in Iraq, about twenty miles short of that city, and Husayn was killed in 680.",
      consequence: "The march never reached Kufa. The killing ended this attempt to overthrow Yazid, and Umayyad government in Iraq continued.",
    },
    secondary: {
      cause: "Muawiya had already warned Husayn’s elder brother away from politics. When Yazid inherited the throne, Husayn decided his house should assert the right to govern, and he left for the Iraqi garrison town that had offered support, taking only a small company.",
      what: "Ubayd Allah ibn Ziyad’s officers, among them Umar ibn Sa’d and Shimr ibn Dhi al-Jawshan, stopped the column on the plain. Abbas ibn Ali, Habib ibn Muzahir and Zuhayr ibn al-Qayn were cut down with their leader, and the camp was overwhelmed before it could join the city.",
      consequence: "Kufa never rose for him. The rebellion he had hoped to kindle died on the plain, Yazid’s governors kept Iraq, and the deaths became the centre of later Alid mourning.",
    },
    university: {
      cause: "Karbala is the armed sequel to Siffin and to Muawiya’s exclusion of Ali’s line. The political narrative presents Husayn’s journey as a conscious bid for the empire once Yazid had succeeded, not as a pilgrimage that stumbled into a fight. A promise of support in the garrison city supplied the operational aim. The warning already given to his elder brother shows the Umayyad court understood the danger of that claim and preferred to stop it in open country rather than inside the walls.",
      what: "The battle tradition dates the deaths to 10 October 680, 10 Muharram 61 AH, and names Ubayd Allah ibn Ziyad over Umar ibn Sa’d and Shimr. Strength is unstable: 4,000 to 30,000 on the Umayyad side, with Shi’i authorities at the top of that range, against 72 to 145. Dead are entered as more than 100 and more than 72. Wellhausen, Veccia Vaglieri, Madelung, Ayoub and Halm are among the scholars cited for those bands. The political narrative omits every numeral and every Muharram date, and records only a large intercepting force meeting a small band about twenty miles short of Kufa. The twenty miles matter more for logistics than for piety: the column was halted within a day’s march of the city it needed.",
      consequence: "Failure to enter Kufa aborted the rising and left Umayyad control of Iraq intact. Later Shi’i practice, Ashura and the Arba’in pilgrimage above all, made the killing a liturgical centre rather than only a military report. Captives from the household, noted where the dead are also numbered, carried the story off the field. Disagreement between a huge paper army and a small company does not change the political result: the Alid claim was defeated in one afternoon and remembered for centuries.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Karbala",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "A grandson of the prophet set out to claim the ruler’s place.",
    what: "Enemy fighters stopped him on the plain. They slew him there.",
    consequence: "He never arrived at the city he wanted. His claim died with him.",
  },
};

export const husaynIbnAli: EraFigure = {
  id: 'husayn_ibn_ali',
  name: 'Husayn',
  role: 'commander',
  country: 'House of Ali',
  allegiance: 'House of Ali',
  note: 'One page calls him Husayn ibn Ali and the other Husayn. Both send him towards Kufa against Yazid and have him killed at Karbala on 10 October 680. Whether every supporter died with him is not agreed.',
  bio: {
    primary: 'Husayn led a small following towards Kufa to claim the rule Yazid held, and he was killed at Karbala in Iraq on 10 October 680.',
    secondary: 'Husayn refused Yazid’s succession and marched towards Kufa with a few followers. A Umayyad force sent to stop him caught the party at Karbala. On 10 October 680 he was killed. One page has every supporter die with him. The other has most of his family and companions fall, and some of the family taken captive. The life they share is the march, the interception, and his death that day.',
    university: 'Husayn is the leader both accounts send towards Kufa once Yazid was in power, at the head of a small company, to press his house’s claim. The interception at Karbala in Iraq and his death on 10 October 680 are the same in both. A count of his men, a count of the army sent against him, and the claim that none of his supporters survived are not printed twice, so they are left out. Captives taken onwards appear in one narrative only. The life stops at the man who made that march and died at Karbala when the march was cut off.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Karbala', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const avignonNarbonne737: EraEvent = {
  id: 'avignon_narbonne_737',
  date: '0737',
  precision: 'year',
  title: 'Charles Martel from Avignon to Narbonne',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Umayyad Caliphate'],
  figures: ['charles_martel'],
  note: "Roger Collins writes that Charles Martel took Avignon in 737 but did not retain it, then besieged Narbonne as the centre of Arab control in the march, and that Frankish chronicles show a victory over Uqba’s relief without the fall of the city. The survey of Islamic expansion says he recaptured Avignon and defeated Muslim armies at Narbonne and at Corbieres that year. Corbieres and the Berre are not securely the same ground, and the political result is called inconclusive.",
  mapNote: 'Avignon, then Narbonne, the towns Charles Martel reached in that order in 737 when he defeated Muslim armies.',
  levels: {
    primary: {
      cause: "Muslim garrisons still held the southern coast, so in 737 Charles Martel marched into Provence and struck Avignon first.",
      what: "He captured the city, pressed on to Narbonne, and beat the Muslim armies he found there before the year ended.",
      consequence: "The raid checked attacks out of Septimania, yet the great port itself remained in Muslim hands.",
    },
    secondary: {
      cause: "Andalusian rulers at the Septimanian capital could draw ships and Berber reinforcements, while local aristocrats preferred them to an eastern Frankish mayor. Burgundy had already been pulled into that same contest of allegiance.",
      what: "During the campaign he seized the Rhone strongpoint, then advanced against Yusuf al-Fihri’s base. A relief column under Uqba ibn al-Hajjaj was broken beside the Berre, and inland forts across the march were wrecked.",
      consequence: "Frankish politics, not a mission to reclaim baptised country, drove the operation, and the besieged harbour was never secured. Authority across the south stayed unsettled once the troops had gone home.",
    },
    university: {
      cause: "Roger Collins argues it would be anachronistic to picture Provençal magnates welcoming mayors of the palace from the east, or to treat baptismal solidarity as weightier than realpolitik. The descent of 737 was a raid without a programme of liberation. A wider survey of Islamic expansion instead folds the season into efforts that also mastered Burgundy and sought a Lombard pact, an odd match because those peoples had clashed before and because Lombard pressure touched lands held by the papacy in Italy.",
      what: "Frankish chronicles, in the reading Collins gives, record a win over the relieving force sent by governor Uqba, then fall silent in a way that shows the city itself did not fall. A second geographical memory places another success at Corbieres during that season. Whether the upland name is the riverside fight under a different label, or a separate action, remains open.",
      consequence: "Judged politically, the season is inconclusive: outlying Umayyad posts were ruined and an Andalusian garrison shut inside the walls, but the centre of Arab control in the march endured. Military success against the caliphate therefore did not become occupation. Sea-borne supply could still feed the holdouts, so a blockade without hulls starved nobody. Later pressure on that coast would have to begin again.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Narbonne_(737)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "A Frankish strongman started a southern push against Muslim fighters.",
    what: "He captured one city, then beat those fighters at the next city.",
    consequence: "The Muslim fighters he met lost. His southern push worked.",
  },
};


export const battleOfCovadonga722: EraEvent = {
  id: 'battle_of_covadonga_722',
  date: '0722',
  precision: 'year',
  title: 'Pelayo holds Covadonga',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Asturias', 'Umayyad Caliphate'],
  figures: ['pelayo'],
  note: 'A battle narrative and a survey of the Islamic centuries both place the fight in 722. Another account says it occurred in about 720, and it dates the Moorish force sent into Asturias to that year. That account estimates some 20,000 Moorish fighters against fewer than 500 Asturians. The survey treats an army of around 200,000 as chronicle legend. One page spells the Asturian leader Pelagius. The others spell him Pelayo. Commanders named Alqama and Munuza, a gorge, a cave, and a death in 737 are not in every account.',
  mapNote: 'Covadonga, in the mountains of Asturias, where Pelayo’s Asturians defeated a Moorish force in 722.',
  levels: {
    primary: {
      cause: 'In 722 Pelayo led Asturian fighters against a Moorish force in the mountains of northern Spain, and the fight took its name from Covadonga.',
      what: 'The Asturians defeated that Moorish force at Covadonga. Pelayo’s men kept the mountains, and the attackers were driven off.',
      consequence: 'Asturias remained a Christian foothold in the peninsula. Later memory in Spain treated Covadonga as the beginning of the recovery from the Moors.',
    },
    secondary: {
      cause: 'Muslim governors held most of Iberia after the conquest of 711, and the mountains of Asturias withheld tribute. Pelayo, called Pelagius in one telling, led the Asturians who had gathered there. In 722 he met a Moorish force at Covadonga, and that meeting is the fight named for the place.',
      what: 'The Moorish detachment was defeated. Steep slopes kept the attackers from using their numbers, and the Asturians drove them back down the valley. No strength is steady enough to give: one telling invents a vast host and a tiny band of defenders, while another calls the clash a small encounter that later chronicles enlarged.',
      consequence: 'The northern mountains stayed outside Muslim government, and Asturias remained a district of its own. Spanish tradition afterwards named Covadonga the cradle of the reconquest, the first move toward taking Iberia back. The fame of the day outgrew the clash, which is why later writers still argue over what it settled.',
    },
    university: {
      cause: 'The encounter sits at the edge of the written record. Narratives composed long afterwards in Christian Spain made Covadonga the origin of Asturias and of the long effort to reverse the conquest of 711. A survey of those centuries still heads the episode 722 and still names Pelayo, a nobleman from the Asturian mountains, while judging the enormous armies of the chronicles to be impossible. A separate account places the sending of a Moorish force in about 720 and describes a gorge and a cave. The shared core is narrower than the legend: an Asturian leader, a Moorish opponent, and a fight at Covadonga in the north of the peninsula.',
      what: 'What can be said of the combat itself is short. The Asturians won. One telling has arrows from the heights, a counter-charge, and a rout in which the Moorish leader was killed. Another treats divine arrows, a heavenly cross, and an avalanche that buried the pursuers as the shape of a good story rather than of a report. The action retained is a mountain fight that went against the Moorish side, whatever size later tellers gave it.',
      consequence: 'The political result claimed for the day is the survival of an independent Asturias, a Christian district that later kings enlarged. Whether that year was truly the first act of a reconquest is a question the narratives do not settle in the same way. What they do settle is the memory: Covadonga became the name Spaniards used for the beginning of that recovery. The leader’s later capital, a death in the 730s, and the spelling of his name shift from page to page and are left aside. The consequence kept is the foothold, and the story that was built upon it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Covadonga', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/topic/Battle-of-Covadonga', publisher: 'Britannica' },
  ],
  story: {
    cause: "A mountain chief and his people faced Moorish fighters up north.",
    what: "They beat the attackers and held their high valleys.",
    consequence: "A Christian pocket survived up high. People afterwards called it a fresh beginning.",
  },
};


export const pelayo: EraFigure = {
  id: 'pelayo',
  name: 'Pelayo',
  role: 'ruler',
  country: 'Asturias',
  allegiance: 'Asturias',
  note: 'One account spells him Pelagius and dates the fight to 722, with his election in 718. Another spells him Pelayo, dates his election around 718, and places the clash in about 720. A survey heads the episode 722 and treats huge chronicle numbers as legend.',
  story: "Mountain Asturians chose him in 718. Covadonga in 722 broke a Moorish column. A Christian pocket survived.",
  bio: {
    primary: 'Pelayo led the Asturians of the northern mountains. Chosen in 718, he defeated a Moorish force at Covadonga in 722 and kept a Christian foothold in Spain.',
    secondary: 'Pelayo is the Asturian leader whom one account calls Pelagius, a nobleman elected in 718, and whom another calls Don Pelayo, king of Asturias from about that year. He refused tribute to the Moorish rulers and in 722 fought them at Covadonga. The Asturians won. The mountains of the north stayed outside Muslim government, and later Spanish memory treated his victory as the start of the recovery of the peninsula.',
    university: 'Pelayo stands at the join between a small mountain war and a national legend. Two narratives place his election in 718, one among Visigoths who named him princeps, the other as king of Asturias, already set against Moorish tribute. Both then put him at Covadonga, where his fighters beat a Moorish force. A wider survey dates that fight to 722, names him a nobleman of the Asturian mountains, and strips the chronicle of its impossible hosts, its heavenly cross, and its avalanche, while still granting a real encounter between Asturians and a Moorish company. A third dating, about 720, belongs to the account that also describes a gorge and a cave. His life, on the points the narratives repeat, is the elected leader who won at Covadonga and left Asturias unconquered.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Covadonga', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/topic/Battle-of-Covadonga', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};


export const battleOfAkroinon740: EraEvent = {
  id: 'battle_of_akroinon_740',
  date: '0740',
  precision: 'year',
  title: 'Leo III defeats the Arabs at Akroinon',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Umayyad Caliphate'],
  figures: ['leo_iii'],
  note: 'One page spells the place Akroinon or Akroinos and says it lies near modern Afyon. Another spells it Akroïnos and equates it with Afyonkarahisar. A third names Akroinon and the year 740 and does not give the modern name. A strength of 20,000 for one Arab division, and Constantine V beside his father on the day, appear in the battle narrative only. His own reign is counted from 741.',
  mapNote: 'Afyonkarahisar, the modern name of Akroinon, where the emperor Leo III defeated an Arab army in 740.',
  levels: {
    primary: {
      cause: 'Arab raiding parties had been pressing into Asia Minor for decades. In 740 the emperor Leo III met one of their armies at Akroinon.',
      what: 'Leo won a clear victory over the Arabs. The ground of the fight is the city now called Afyonkarahisar.',
      consequence: 'The raid did not open Asia Minor to an Arab conquest. After 740 the Byzantine hold on that land was steadier.',
    },
    secondary: {
      cause: 'Umayyad columns had crossed into Byzantine Asia Minor year after year. Leo III, who had held the throne through the Arab siege of Constantinople, met an Arab army inland in 740. The place was Akroinon, in Phrygia, on the western side of the Anatolian plateau.',
      what: 'Imperial troops broke the Arab army there. The ancient name of the ground is written Akroinon, Akroinos, and Akroïnos. Two of the accounts identify it with Afyon, or with Afyonkarahisar, the city that stands on the site. The result they describe together is a heavy defeat of the raiders.',
      consequence: 'Asia Minor ceased to face an immediate threat of being overrun. The plateau stayed the country from which the empire drew soldiers and taxes. Leo’s son campaigned there in the following reign, after 741, and that later offensive is a different war from the victory of 740.',
    },
    university: {
      cause: 'The Arab war on the Anatolian frontier was a habit of decades, not a single invasion, and Leo III had already spent the opening of his reign keeping Constantinople from an Umayyad fleet and army. With the capital no longer besieged, he could meet a land raid in the interior. The battle narrative places a large expedition in 740 and splits the Arab force into three columns, only one of which it brings to the field. His biographies put the victory in that same year, at the place whose older name is Akroinon.',
      what: 'The engagement was a Byzantine success against the column that arrived. Command on the Arab side, and the presence of Leo’s son on the day itself, are particulars of the battle narrative alone. What the pages allow together is the emperor’s victory over an Arab army at Akroinon in 740. The modern name is Afyonkarahisar in one life, and Afyon in the battle narrative, which adds that the ancient site lies near the present city.',
      consequence: 'The practical effect was to lift the near-term danger of an Arab occupation of Asia Minor. One life says the victory freed the region from any immediate serious threat and opened the way for a counter-offensive under Constantine V, who reigned from 741. Another says it crippled the Arab position and let the son take the offensive. Those sequels belong to the next reign. For 740 itself the consequence is the failed raid and a plateau that remained in Byzantine hands.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Akroinon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Leo-III', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/people/history/ancient-history-late-roman-and-byzantine-biographies/leo-iii', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Arab bands had long been pushing into the emperor’s Asian lands.",
    what: "The emperor beat one such band. The fight was at a town on the high plain.",
    consequence: "That raid failed to hand over the land. His grip grew firmer.",
  },
};


export const battleOfNineveh627: EraEvent = {
  id: 'battle_of_nineveh_627',
  date: '0627-12',
  precision: 'month',
  title: 'Heraclius defeats the Persians near Nineveh',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Byzantine Empire', 'Sasanian Empire'],
  figures: ['heraclius'],
  note: "Heraclius’s defeat of the main Persian army at Nineveh in 627 is secure. The campaign narrative adds 1 December on the Great Zab, the battle on 12 December, Rhahzadh’s death, and 3,000 approaching reinforcements. Theophanes’s 50 Roman dead and Kaegi’s 6,000 Persian dead should not both be read literally. Strengths of 25,000–50,000 against 12,000 are reported ranges. The imperial life dates the victory to 627 and the return of the True Cross to Jerusalem to 630, without the December day. A duel between Heraclius and Rahzadh is a separate, disputed set-piece.",
  mapNote: 'The ruins of Nineveh, where Heraclius defeated a Persian army in December 627 and the Persian commander was killed.',
  levels: {
    primary: {
      cause: "Heraclius had carried the war onto Sasanian ground. In 627 he faced a Persian army near the ruins of Nineveh.",
      what: "The emperor defeated that army. The Persian commander was killed, and the Byzantine side won the climactic battle.",
      consequence: "The host that stood at Nineveh was broken. Heraclius held the advantage, and the long war turned in his favour.",
    },
    secondary: {
      cause: "On 1 December he crossed the Great Zab and camped beside the ruins of the old Assyrian capital, inside Persian Assyria. The march ran from south to north, against the expected axis, so a reverse would not trap him. Rhahzadh closed on Nineveh by a different approach. News that 3,000 enemy reinforcements were near forced an attack before they could join.",
      what: "The engagement itself is dated 12 December 627. Heraclius won it. Rahzadh, also spelled Rhahzadh, was killed. A tale of single combat between emperor and general is debated, and it is not required to explain the collapse. Afterwards the Persians dropped back on the ruins and then followed him once more as he moved off to the east.",
      consequence: "Nineveh was the decisive field of the war that had run since 602. The imperial summary credits the victory with the restoration of the True Cross to Jerusalem in 630. The same reign later lost Syria, Palestine, Egypt, and Byzantine Mesopotamia to Arab armies. A battle can settle one war and still leave the winner’s provinces open to the next invader.",
    },
    university: {
      cause: "Heraclius had spent the preceding years rebuilding the means to take the offensive. He organised military districts in Asia Minor in which generals held civil authority as well as command, supported cavalry with land grants paid from confiscated wealth, and framed the struggle as a holy war financed in part by the church. Persia had already captured Jerusalem and Alexandria and had penetrated Asia Minor. In 617 the Avars had nearly taken the emperor in person. Nineveh was the payoff of that reorganisation: a winter battle in Assyria, chosen by a ruler who refused to wait out another defensive season in Anatolia. The south-to-north bend after the Zab was a logistic precaution, keeping a line of escape if Rhahzadh proved stronger than expected.",
      what: "Scale is disputed in a way that changes the kind of victory one imagines. Byzantine strength is given as a band from 25,000 to 50,000, and Persian strength as 12,000, the latter drawn from Walter Kaegi. Theophanes the Confessor counts fifty imperial dead, a figure so small that it reads as panegyric rather than a burial list. Kaegi’s tally of about 6,000 Persian dead is the sober modern contrast, still an estimate rather than a grave count. The 3,000 reinforcements said to be approaching explain the decision to fight on 12 December instead of waiting, because delay favoured the enemy. A duel on horseback between Heraclius and Rahzadh remains a set-piece that some discussions isolate from the rest of the engagement. The rout does not need the duel in order to be a Byzantine victory.",
      consequence: "The strategic harvest was the defeat of the main Persian field army and, in 630, the return of the True Cross to Jerusalem, staged as the pious close of a war the church had helped to fund. The military districts founded in Asia Minor were part of the recovery that made a march to Assyria possible; they were not a prize handed out on the battlefield. Politically the triumph was short. The emperor who had camped by the Assyrian ruins lived to see Syria, Palestine, Egypt, and Byzantine Mesopotamia pass to the Arabs. Nineveh ended the great Sasanian war of 602 to 628. It did not freeze the eastern frontier, and it did not make the winner safe from the next decade’s conquests.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Nineveh_(627)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Heraclius-Byzantine-emperor",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The emperor had taken the fighting onto the other kingdom’s land.",
    what: "Beside broken old stones his men beat those fighters. Their chief was slain.",
    consequence: "Those fighters could not stay together. The emperor kept the upper hand.",
  },
};

export const battleOfCarthage698: EraEvent = {
  id: 'battle_of_carthage_698',
  date: '0698',
  precision: 'year',
  title: 'The Muslims take Carthage',
  kind: 'siege',
  fronts: ['maghreb'],
  countries: ['Umayyad Caliphate', 'Byzantine Empire'],
  figures: [],
  note: "Shaikh’s year-list includes 698 and does not describe the siege. The battle narrative dates the Umayyad capture to 698, names Abd al-Malik and Hasan ibn al-Nu’man, gives the attacking strength as 40,000, leaves the Byzantine strength unknown, and records that the walls were torn down, the water supply cut off and the harbours made unusable. John the Patrician was executed. Leontius and Tiberius Apsimar are named on the imperial side. Casualties are not numbered.",
  mapNote: 'Carthage, on the African coast, the Byzantine city that Muslim forces captured in 698.',
  levels: {
    primary: {
      cause: "Byzantine power in North Africa still rested on Carthage. In 698 an Umayyad army came to take the city from the empire.",
      what: "Hasan ibn al-Nu’man captured Carthage. The walls were torn down, the water was cut off, and the harbours were spoiled so ships could not use them.",
      consequence: "The Umayyad Caliphate held the city. Byzantine rule lost the harbour that had anchored its African coast.",
    },
    secondary: {
      cause: "Caliph Abd al-Malik ibn Marwan’s western war had reached the Tunisian shore. Hasan ibn al-Nu’man commanded the investing army, put at forty thousand, while the emperor’s side is left unnumbered. Leontius and Tiberius Apsimar are named with the imperial defence, and John the Patrician with the city itself.",
      what: "The assault of 698 ended in an Umayyad victory. The victors demolished the circuits, severed the water supply, and made the ports unusable. John the Patrician was executed after the fall, so the city lost both its fabric and its senior imperial officer.",
      consequence: "Arab government replaced the Byzantine garrison on this coast. Without walls or a working harbour the ancient metropolis could not serve as a naval base, and later Maghreb campaigning continued under Umayyad governors rather than from a restored Roman capital.",
    },
    university: {
      cause: "Carthage in 698 is the last act of the African war between Damascus and Constantinople, not an isolated sack. Naming Abd al-Malik beside Hasan separates caliphal authority from field command: the sovereign is credited with the war, the general with the siege. An unnumbered imperial defence, set against a round forty thousand, is a familiar asymmetry of early Islamic battle memory and should not be read as a careful muster roll. Leontius and Tiberius Apsimar belong to the unstable imperial succession of these years, which left African outposts poorly reinforced.",
      what: "The decision to slight the city, rather than occupy a Roman capital intact, is the operational fact. Walls down, water cut, harbours spoiled: those three measures aim at denying a future fleet, not at billeting a garrison in comfort. John the Patrician’s execution removes the officer who might have negotiated a reversible surrender. No casualty table is offered for either side. The slighting itself is the evidence that the victors wanted a dead harbour, not a refurbished provincial capital they would have to defend against a returning fleet.",
      consequence: "Once the ports were useless, Byzantine recovery in Africa had no harbour from which to begin. Umayyad rule in the Maghreb could treat the old metropolis as a closed chapter and carry the war toward the west. The political meaning is a change of coast, from an imperial naval station to a conquered African province. Blank loss figures limit what can be said about the human cost. They do not restore the walls.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Carthage_(698)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "The emperor’s last big coastal town in Africa still stood.",
    what: "Muslim fighters broke in and seized that coastal town.",
    consequence: "Afterwards the emperor no longer held a great African base.",
  },
};

export const siegeOfConstantinople860: EraEvent = {
  id: 'siege_of_constantinople_860',
  date: '0860',
  precision: 'year',
  title: 'The Rus attack Constantinople',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Rus'],
  figures: [],
  note: "The year 860 and a Rus or Russian naval attack on Constantinople, which did not take the city, are shared. Munir A. Shaikh sends the fleet down the Dnieper from Kiev to the Black Sea and calls the attack unsuccessful. The siege narrative dates it from 18 June to 4 August, gives about eight thousand men, names Michael III, and reports the suburbs pillaged. Its summary calls the result a Rus victory, while the prose says the outcome is unknown in detail and records a later tradition that the Theotokos saved the city. Askold and Dir, with a Kievan origin placed in 866, are treated there as a chronicle mistake. A motive tied to the fortress Sarkel is not established in that narrative.",
  mapNote: 'Constantinople, the Byzantine capital, which a Russian fleet attacked from the sea in 860 and failed to take.',
  levels: {
    primary: {
      cause: "In 860 a Rus fleet sailed to attack Constantinople, the capital of the Byzantine Empire.",
      what: "The sailors struck the great city from the water. Their naval assault did not capture it.",
      consequence: "The capital stayed Byzantine. When the raid ended, the imperial city was still in the emperor’s hands.",
    },
    secondary: {
      cause: "Michael III’s capital was caught unready. Campaigns against Arab enemies had drawn men away from the walls, and the choice of moment shows the strangers knew how thin that defence had become.",
      what: "Fighters looted the outer quarters, drew off while daylight lasted, and pressed again after nightfall once the garrison was exhausted and disordered. A figure of about eight thousand is given for the attacking host.",
      consequence: "Orthodox memory later credited the Theotokos with delivering the citizens inside the circuit. The empire kept its seat, whether the descent is scored as a blow that humbled the outskirts or as a failed bid to occupy the whole.",
    },
    university: {
      cause: "This was the only major northern expedition that Byzantine and Latin witnesses of the generation record. A proposed cause is the fortress of Sarkel, raised by imperial engineers on the Don and said to have pinched a trade path in favour of the Khazars. That motive is not secure. Contact already existed: a northern presence is noted for 839, and the Life of St George of Amastris, a hagiography whose dating is debated, may speak of them earlier still.",
      what: "Askold and Dir appear in later tradition, yet a chronicle layer seems to have pinned those Varangians, and a start from Kiev, onto 866, mis-dating the first strike. The span from 18 June to 4 August belongs to the detailed siege telling. A chronological survey instead sends the ships down the Dnieper from Kiev to the Black Sea and judges the seaborne attempt a failure.",
      consequence: "Detail of the finish is missing. A brief battle summary scores a northern success, after a capital caught unprepared and outskirts stripped. A later Orthodox story turns the same season into a miracle of rescue by the Mother of God. The city did not fall. That negative result is the point safe to keep, and it matches the judgement that the naval effort failed.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Constantinople_(860)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Boatloads of northern fighters sailed toward the emperor’s great walls.",
    what: "They grabbed goods from homes outside the walls. They could not break inside.",
    consequence: "The strong walls stayed standing. Those boatloads sailed away empty-handed.",
  },
};

export const battleOfUhud625: EraEvent = {
  id: 'battle_of_uhud_625',
  date: '0625',
  precision: 'year',
  title: 'Khalid defeats Muhammad at Uhud',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Mecca', 'Medina'],
  figures: ['muhammad', 'khalid_ibn_al_walid'],
  note: "The year 625, Uhud near Medina, Muhammad at the head of the Muslims, and Khalid ibn al-Walid’s Meccan counter-attack are shared. A January date stands beside Saturday 23 March 625, 7 Shawwal of year 3. Three thousand Meccans appear in both tellings. The figure 754, the archers, the casualty ranges, and Muhammad’s wound belong to the fuller battle record. Khalid’s conversion is placed in 627 or 629, and Mecca surrendered in 630.",
  mapNote: 'Medina, then Mount Uhud, the road Muhammad’s army took in 625 before Khalid’s Meccan counterattack.',
  levels: {
    primary: {
      cause: "In 625 the Muslims of Medina went out to meet a Meccan army at Uhud, still eager after an earlier success.",
      what: "Khalid ibn al-Walid led a Meccan counter-attack. The Muslim line was beaten, and the victory belonged to Mecca.",
      consequence: "Medina itself was not stormed. The Muslims lost the field, yet the oasis stayed in their hands.",
    },
    secondary: {
      cause: "Raiding on the caravans had grown since Badr, so Quraysh sent about three thousand men toward the oasis. High walls, and Meccan ignorance of siege craft, meant the town was not truly besieged. Younger fighters, elated by the previous win, insisted on an open battle and marched to Mount Uhud.",
      what: "Khalid, still a commander for Mecca, was the soldier who turned the day. His counter-stroke smashed the Muslim formation and gave Quraysh the field. Muhammad was wounded and survived. Reported dead run from 62 to 75 on his side and from 22 to 35 among the attackers, beside a Muslim total of 754.",
      consequence: "The loss did not deliver Medina to the old cult, and it did not finish Muhammad’s war. Khalid afterwards changed sides, in 627 or in 629, the year being uncertain, and by 630 he stood with the Muslims when Mecca surrendered. Uhud remained the hour of Meccan revenge and of a community that refused to die of it.",
    },
    university: {
      cause: "Chronology is the sharp disagreement, and it is sharp enough to keep the month out of any plain statement of fact. A January 625 dating stands beside Saturday 23 March 625, 7 Shawwal of year 3 in the intercalated Arabic calendar, in a valley north of Medina. Those cannot be the same morning, so the printable date is the year alone. The military motive is less cloudy. Caravan attacks after Badr provoked a Meccan expedition large enough to frighten the oasis and not skilled enough to invest it. Youthful appetite for a second open success, rather than a threat to the walls, pulled the Muslims out to the mountain.",
      what: "Khalid ibn al-Walid’s counter-attack is the tactical hinge, and it was delivered while he was still serving Quraysh. The fuller roll gives 754 Muslims, of whom 700 were infantry, 50 archers, and 4 cavalry, against 3,000 Meccans composed of 1,450 foot, 1,450 camelry, and 100 horse. Dead are listed as 62 to 75 Muslims and 22 to 35 of the attackers. Muhammad is marked wounded, as are Ali, Abu Bakr, Umar, Talha, Abu Dujana, and Zubayr, while Hamza ibn Abd al-Muttalib was killed. Those names and bands sit in the detailed commander list. The short life of the campaign records the counter-attack and the Meccan three thousand without repeating the roll of the wounded.",
      consequence: "Uhud was a tactical beating inside a struggle the oasis did not lose. The settlement stayed untaken because the attackers had no practical way to conduct a siege, and the new community absorbed a wound to its leader without scattering. Khalid’s conversion, placed either in 627 or in 629 because the tradition itself is unsure, and his presence when Mecca surrendered in 630, show the same officer passing from the winning cavalry of Uhud into the army he had broken. Early Islamic success was reversible on a single afternoon. A lost field by the mountain did not restore the older order in the pilgrimage city, which capitulated five years later.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Uhud",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "The prophet walked his followers outside their city toward Mecca’s fighters.",
    what: "A sharp captain spun his men about and beat the prophet’s followers.",
    consequence: "The prophet was hurt yet stayed alive. Mecca’s fighters marched home cheering.",
  },
};

export const muhammad: EraFigure = {
  id: 'muhammad',
  name: 'Muhammad',
  role: 'commander',
  country: 'Medina',
  allegiance: 'Muslims',
  note: 'One page dates 23 March 625 and says he was taken aside after an injury. The other dates January 625 and says he suffered multiple wounds. Both have him lead the Muslims at Uhud and survive Khalid’s counterattack.',
  story: 'He chose open ground rather than the town walls. A Meccan counter-stroke left him hurt, yet alive.',
  bio: {
    primary: 'Muhammad led the Muslims who fought at Uhud, near Medina, in 625. Khalid’s counterattack defeated them. Muhammad was wounded and survived the loss.',
    secondary: 'Muhammad is the leader both accounts send out from Medina to Uhud in 625, at the head of the Muslim force, against a Meccan army. He chose the open fight rather than the walls of the town. Khalid ibn al-Walid counterattacked for Mecca and beat that force. Muhammad was wounded in the combat and lived. One page dates January. The other dates March. The life they share is his command at Uhud, the defeat, and his survival.',
    university: 'Muhammad stands in these pages as the commander who took a Muslim army to Uhud in 625 and did not die there. Both accounts place the battle near Medina and give him the decision to leave the town’s protection. Both then put Khalid ibn al-Walid’s counterattack against him and record a Muslim defeat. A survey has him wounded and escaped onto the mount, then raiding again. A battle narrative has him injured and rested, with the Meccans gone and his following not destroyed. Months and strengths are not repeated in a form both pages share, so they stay out of the life. What remains is the man who fought at Uhud, lost the day, and kept his leadership.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Uhud', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};


export const battleOfToulouse721: EraEvent = {
  id: 'battle_of_toulouse_721',
  date: '0721',
  precision: 'year',
  title: 'A Muslim army is defeated at Toulouse',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Aquitaine', 'Umayyad Caliphate'],
  figures: [],
  note: "The siege narrative gives 9 June 721, Duke Odo or Eudes, a three-month blockade, siege engines and Basque slingers, and the death of al-Samh ibn Malik al-Khawlani. Ian Meadows describes a plan to take the Garonne valley and open a route to the Atlantic and back through Iberia. The account of the Asturian war records the Moorish defeat at Toulouse in 721, then governor Anbasa’s search for a morale-restoring victory, and Al-Kama’s death against Don Pelayo. Strengths are not numbered. Baker’s note on the River Berre repeats the relief and the governor’s death.",
  mapNote: 'Toulouse, in the south of France, where a Muslim army was defeated in 721.',
  levels: {
    primary: {
      cause: "In 721 an Umayyad army from al-Andalus besieged Toulouse, Aquitaine’s chief city, and tried to force a way up the Garonne valley.",
      what: "Duke Odo, also called Eudes, had gone for help. He returned, broke the siege, and destroyed the besieging army. Their governor, al-Samh, was killed.",
      consequence: "Toulouse stayed in Aquitanian hands. The Moorish defeat of 721 left the next governor, Anbasa, looking for some other victory to restore confidence.",
    },
    secondary: {
      cause: "Al-Samh ibn Malik al-Khawlani, wāli of al-Andalus, brought infantry, a few horsemen, mercenaries, Basque slingers and siege engines against the city. He was not facing a duke who was already inside the walls. Odo had left to collect a relieving force, and the investment ran on for three months while the circuit held.",
      what: "On 9 June 721 Eudes arrived, cut the besiegers apart, killed the governor and drove the survivors out of Aquitaine. The relief, not a sally by the townsmen alone, is the tactical heart of the day. A British archaeologist, Ian Meadows, reads the whole effort as a bid for the Garonne, the Atlantic, and a road south again through Muslim Iberia.",
      consequence: "After the loss, governor Anbasa wanted a success that would lift morale, and he sent Al-Kama, also called Alqama, against a small rising under Don Pelayo. Pelayo fled into the mountains and the general was killed. The setback at Toulouse therefore echoed in the Asturian hills as well as on the Garonne.",
    },
    university: {
      cause: "Toulouse in 721 tests whether Umayyad Spain could convert raiding beyond the Pyrenees into occupation of a river basin. Meadows’s strategic reading, a Garonne corridor to the Atlantic linked back to the Mediterranean through Iberia and North Africa, makes the siege a project of communications, not a pilgrimage of plunder. The composition of the army, engines, foot, a thin mounted arm, mercenaries and Basque slingers, fits an investment more than a cavalry sweep. Odo’s absence at the start is a political fact about Aquitaine: the duke’s military power was regional and had to be assembled, and the city was expected to stand while he did so.",
      what: "Three months of blockade, relief on 9 June, the death of al-Samh ibn Malik al-Khawlani, and the expulsion of the survivors from Aquitaine are the siege narrative’s sequence. Patrick Baker’s short account of the later fight on the River Berre uses the same relief to explain how Eudes lifted the siege and killed the governor. No reliable strength is stated, so decimation in that telling is a verb of destruction, not a ratio. The Asturian narrative knows the defeat, the year and the wound to morale, then moves immediately to Anbasa and does not linger on the Somme of the Garonne, the duke’s name or the June day.",
      consequence: "Aquitaine remained outside al-Andalus, and the governorate needed a restorative victory. The expedition of Al-Kama against Pelayo, and that general’s death in the mountains, is the nearest political sequel in the same generation. It does not make Toulouse a battle in Asturias. It shows how a failed siege on the Garonne redirected Umayyad attention toward a rebellion that could be crushed with fewer troops. Odo’s credit for the relief also sharpened his later rivalry with the Frankish mayors, who were not the army that saved his city in 721.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Toulouse_(721)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Muslim fighters had pushed their campaign into southern France.",
    what: "Beside the river, the town’s defenders beat the attackers.",
    consequence: "The town stayed safe. The attack stopped there.",
  },
};


export const battleOfTheCamel656: EraEvent = {
  id: 'battle_of_the_camel_656',
  date: '0656',
  precision: 'year',
  title: 'Ali wins the Battle of the Camel',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Rashidun Caliphate', 'Mecca'],
  figures: ['ali_ibn_abi_talib', 'aisha', 'talha', 'zubayr'],
  note: "Both traditions place the Battle of the Camel near Basra in 656, with Aisha, Talha and Zubayr against Ali. The political narrative gives three thousand men leaving Mecca, Ali’s autumn march, and a little more than ten thousand on his side. The battle roster dates 8 December 656 (15 Jumada I 36 AH), about ten thousand a side, losses above 400–500 and above 2,500, Talha killed in the fight and Zubayr assassinated after leaving the field. Aisha’s camel litter names the day.",
  mapNote: 'Mecca, then Basra, the road rebels took in 656 before Ali defeated them near Basra at the Battle of the Camel.',
  levels: {
    primary: {
      cause: "In 656 Talha, Zubayr and Aisha left Mecca against Caliph Ali and marched toward Basra, where more supporters were waiting.",
      what: "The Battle of the Camel was fought outside Basra. Aisha encouraged her troops from a camel litter, and Ali’s men won the field.",
      consequence: "The revolt at Basra failed. Ali remained caliph, and the march from the Hejaz did not set up a rival power in Iraq.",
    },
    secondary: {
      cause: "Aisha’s dislike of Ali, and second thoughts among men who had already sworn allegiance, sent Zubayr and Talha from Medina to Mecca. They found ample backing, and three thousand rebels then set off for the southern Iraqi port, counting on friends already there.",
      what: "Ali moved in the autumn with a little more than ten thousand, slightly more than the two companions could field. The day is also given as 8 December, 15 Jumada I. Talha was killed in the fighting. Zubayr was assassinated after he left. Each side is elsewhere reckoned at about ten thousand.",
      consequence: "Victory at the Camel broke the Basran rising in its first season. The Hejazi party did not install another government in Iraq, and the First Fitna continued toward Siffin rather than ending in this single encounter.",
    },
    university: {
      cause: "The Camel sits inside the succession crisis after Uthman’s killing, when personal grievance and a claim to avenge the dead caliph could still raise a Hijazi army. Aisha’s hostility is stated bluntly in the political narrative, beside the more constitutional doubt of men who had sworn to Ali and then withdrew their confidence. Departure from Medina to Mecca, and only then to Basra, shows a rebellion that needed a second base: the holy city for legitimacy, the Iraqi port for manpower. Three thousand men leaving Mecca are a marching cadre, not yet the whole force that fought.",
      what: "Two scales will not collapse into one order of battle. Autumn 656 and a slight numerical advantage for a caliphal column of rather more than ten thousand stand beside a roster of about ten thousand a side on 8 December, 15 Jumada I 36 AH, with rebel losses put above two thousand five hundred and Ali’s above four or five hundred. The name of the battle comes from the litter in which Aisha was carried, a visible standard rather than a tactical arm. Talha’s death in combat and Zubayr’s assassination off the field are roster distinctions. They explain why the revolt lost its two senior companions without requiring every retelling to narrate the blows.",
      consequence: "Ali’s success kept the caliphate in his hands and ended the attempt to anchor an Uthmaniyya regime at Basra. It did not reconcile the empire. The same civil war soon produced Siffin, the arbitration, and the Kharijite break, so this victory is an early chapter rather than a settlement. Later memory, including the paired image of Ali and Aisha, treats the day as the moment when companions fought companions. Disagreement over head-counts does not move that political sequence.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Camel",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Angry people left the holy city toward Basra. Ali went to stop them.",
    what: "They clashed outside Basra. A woman rode a camel, and Ali’s side won.",
    consequence: "The rising collapsed outside the city. Ali stayed the winner.",
  },
};


export const battleOfTaginae552: EraEvent = {
  id: 'battle_of_taginae_552',
  date: '0552',
  precision: 'year',
  title: 'Narses defeats Totila at Taginae',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Byzantine Empire', 'Ostrogoths'],
  figures: ['narses', 'totila'],
  note: "Narses’s defeat of Totila in 552, and Totila’s mortal wound, are secure. July and the names Taginae and Busta Gallorum stand beside a summer date in the Apennines near Fabriano, so no single modern town is fixed. The campaign story gives Salona, the Po, Ravenna, the Via Flaminia, and as many as 6,000 slain. Totila’s capture of Rome in 546, Belisarius’s recall in 549, and a kingship from 541 belong to the longer Italian narrative.",
  mapNote: 'Fabriano and Gualdo Tadino bracket the disputed Taginae battlefield of 552; the corridor avoids choosing one modern field.',
  levels: {
    primary: {
      cause: "In 552 Justinian sent his general Narses into Italy to finish the war against Totila, king of the Ostrogoths.",
      what: "At Taginae the Gothic army was defeated. Totila was mortally wounded, and the Byzantine side won the day.",
      consequence: "The force that stood with the Gothic king was broken. He did not survive the wound, and his kingdom failed with him.",
    },
    secondary: {
      cause: "After Totila had retaken most of the peninsula, including Rome in 546 and again once Belisarius was gone, Justinian appointed Narses, the chamberlain, to end the Gothic War. The new commander gathered his host at Salona in Dalmatia, moved along the Adriatic shore, crossed the Po despite enemy blocks, and entered Ravenna.",
      what: "A nine-day halt, then the Via Flaminia south toward Rome, brought him into the high country where Totila offered battle. The field is called Taginae and also Busta Gallorum. Gothic horsemen did not open a lane and charge home. They turned back into their own mounted comrades, and withdrawal became a rout that the pursuit carried on until night.",
      consequence: "As many as 6,000 were slain by nightfall, prisoners included, and the king was mortally hurt among them. Narses credited heaven with the success and then sent away his Lombard allies, whose arson and rape made them intolerable. The win opened the recovery of Italy and the dissolution of Gothic rule. Totila’s kingship, running from 541, ended in that year.",
    },
    university: {
      cause: "Two seasons are on offer, and they do not lock to one hillside. The summer of 552, in the Apennines near present-day Fabriano, is the placing in the king’s life. July 552, with the names Taginae and Busta Gallorum, is the placing in the campaign story, somewhere on the road the imperial army was using after Ravenna. Because those descriptions do not coincide, the year can be stated firmly and the map-pin cannot. Forcing a coordinate onto Fabriano, or onto a village merely called Taginae, would pretend to a survey the sources have not made. The strategic approach is clearer than the hamlet: a march around the head of the Adriatic, not a landing in the south.",
      what: "The operational narrative supplies Salona, the blocked crossings of the Po, nine days of rest, and the Flaminian march. Its tactical crux is the failed mounted charge. Instead of splitting the imperial array, the Gothic horse retired into its own supports and dragged them into flight. Pursuit, prisoner-killing, and a reported 6,000 dead by nightfall belong to that same story and lack a second tally. The mortal wound is the point on which the July narrative and the summer narrative concur. Where the king was struck, and how many hours he lived, they do not say. Belisarius’s earlier see-saw over Rome, lost in 546 and regained, then lost again after his recall in 549, is the political prologue, not the tactics of this afternoon.",
      consequence: "Justinian’s second great effort in Italy succeeded where the first had been reversed. By the close of 550 the Goths had held everything except Ravenna and a few coastal towns, so an advance from the remaining imperial foothold was the logical axis. Narses used it, then walked into the mountains and removed the ruler who had made the Gothic recovery possible. Dissolution of the kingdom was not completed on the evening of the rout. It became possible once there was no Totila to rally another host. The Lombard allies were dismissed at once, a reminder that the winning coalition was already politically dangerous to the land it had just cleared.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Taginae",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Totila",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A new captain marched into Italy to face the Gothic ruler.",
    what: "His men smashed the Gothic fighters. Their ruler took a deadly hurt.",
    consequence: "Those fighters could not hold together. Their ruler died from the hurt.",
  },
};


export const aliIbnAbiTalib: EraFigure = {
  id: 'ali_ibn_abi_talib',
  name: 'Ali',
  role: 'commander',
  country: 'Rashidun Caliphate',
  allegiance: 'Ali',
  note: 'One page calls him the fourth Rashidun caliph and dates 8 December 656. The other calls him the fourth caliph and dates his march to the autumn of 656. Both have him defeat the rebels near Basra at the Battle of the Camel. Strengths stay out of the life.',
  story: 'The Meccan column lost near Basra in 656. That camel-named fight made him the winner.',
  bio: {
    primary: 'Ali defeated the rebels near Basra in 656 at the Battle of the Camel, after they had marched from Mecca. He was the victor.',
    secondary: 'Ali is the caliph both accounts send against rebels who had left Mecca for Basra in 656. The fight near that city is the Battle of the Camel. He tried to avoid a battle between Muslims, and the talks failed. He then defeated Aisha, Talha, and Zubayr. One page dates a day in December and calls him the fourth Rashidun caliph. The other dates his march to the autumn. The life they share is his command at that victory.',
    university: 'Ali stands in these pages as the caliph who kept his office when companions carried a revolt from Mecca to Basra in 656. Both accounts place the Battle of the Camel near Basra and give him the victory over the party of Aisha, Talha, and Zubayr. A survey has him march in the autumn with a host that slightly outnumbered the rebels, and has him try to avoid a fight of Muslim against Muslim. A battle narrative has him emerge victorious outside the city, with Talha killed in the engagement. Months and strengths are not printed in a form both pages share, so they stay out of the life. What remains is the man who met that march and won at the Camel.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Camel', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};


export const aisha: EraFigure = {
  id: 'aisha',
  name: 'Aisha',
  role: 'commander',
  country: 'Mecca',
  allegiance: 'Rebels',
  note: 'One page says she encouraged the troops from a camel litter and was sent back to Medina. The other says she rode a red camel and was escorted toward the Hejaz. Both place her with the rebels at the Battle of the Camel near Basra in 656, which Ali won.',
  bio: {
    primary: 'Aisha was with the rebels at the Battle of the Camel near Basra in 656, on the camel that gives the day its name. Ali defeated that side.',
    secondary: 'Aisha is the woman both accounts place with the rebels who left Mecca for Basra in 656. The battle is named for her camel. One page says she encouraged the troops from a litter. The other says she rode a red camel and was escorted away after Ali won. She was not killed. The life they share is her place on that camel, on the side Ali defeated near Basra.',
    university: 'Aisha is the companion both narratives set on the camel at the battle near Basra in 656, against Ali. A survey says she disliked him, rode in a litter to encourage her troops, and was sent back to Medina after a warrior hamstrung the animal. A battle narrative says the day is named for the red camel she rode, that the rebel army fought to defend her, and that she was escorted toward the Hejaz once Ali had won. The litter, the hamstringing, and the city she returned to are not worded alike, so none of those details is the life. What both affirm is her presence with the rebels on the camel, and her survival of Ali’s victory.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Camel', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};


export const talha: EraFigure = {
  id: 'talha',
  name: 'Talha',
  role: 'commander',
  country: 'Mecca',
  allegiance: 'Rebels',
  note: 'One page says he was killed in the engagement. The other says he died, with Zubayr, when Ali had won. Both send him from Mecca toward Basra with the rebels in 656.',
  bio: {
    primary: 'Talha left Mecca with the rebels who marched on Basra, and he died in the course of the Battle of the Camel in 656.',
    secondary: 'Talha is one of the companions both accounts name in the revolt against Ali. He left Mecca and went toward Basra with Zubayr and Aisha. At the Battle of the Camel in 656 he died. One page says he was killed in the engagement. The other says he died, without a separate scene. The life they share is that march and his death in the course of the revolt.',
    university: 'Talha stands with Zubayr and Aisha among the companions who carried a rebellion from Mecca toward Basra in 656. Both accounts include him in that party and record his death in the course of the Battle of the Camel, which Ali won near the city. A battle narrative says he was killed in the engagement, and later discussion on that page disputes who struck him. A survey simply says that he died, together with Zubayr, once the fighting was over. The killer, and any claim that he had pledged to Ali under threat, are not in both books. The life is the man who marched from Mecca and died in that revolt.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Camel', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};


export const zubayr: EraFigure = {
  id: 'zubayr',
  name: 'Zubayr',
  role: 'commander',
  country: 'Mecca',
  allegiance: 'Rebels',
  note: 'One page says he left the field and was assassinated afterwards. The other says he died with Talha at Ali’s victory. Both include him in the march from Mecca toward Basra in 656.',
  bio: {
    primary: 'Zubayr marched with the rebels from Mecca toward Basra and died in the course of the Battle of the Camel in 656, which Ali won.',
    secondary: 'Zubayr is named with Talha and Aisha in the revolt that left Mecca for Basra. Both accounts say he died in the course of the Battle of the Camel in 656. One says he left the field before the fighting and was assassinated afterwards. The other says he died, with Talha, when Ali had won. The manner is not agreed. The life they share is the march and his death in that revolt.',
    university: 'Zubayr is one of the companions both pages send from Mecca toward Basra against Ali in 656. The Battle of the Camel near the city ended in Ali’s victory, and both pages include Zubayr among the dead of that revolt. A battle narrative has him leave the field early and die by assassination after he had gone. A survey has him die with Talha at the end, and does not describe a departure. Because those endings disagree, the life does not choose one. What both affirm is that he helped lead the march from Mecca and that he did not survive the revolt of 656.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Camel', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};


export const narses: EraFigure = {
  id: 'narses',
  name: 'Narses',
  role: 'commander',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'One page dates July 552 and a road south from Ravenna. The other dates the summer of 552 and a march around the Adriatic. Both have Justinian send him, and both have his army defeat Totila at Taginae, where the king was mortally wounded.',
  story: "Justinian sent this general against Totila. Taginae in 552 broke the Gothic host. Totila took a mortal wound.",
  bio: {
    primary: 'Narses was the general Justinian sent against Totila. In 552 he defeated the Gothic army at the Battle of Taginae, where Totila was mortally wounded.',
    secondary: 'Narses is the commander both accounts credit with the victory at Taginae in 552. Justinian sent him into Italy against Totila, king of the Ostrogoths. His army defeated the Goths, and Totila was mortally wounded. One page dates July and a road south from Ravenna. The other dates the summer and a march around the Adriatic. The life they share is his command at that defeat.',
    university: 'Narses is the general both books place at the head of the army Justinian sent against Totila. The Battle of Taginae in 552 is his victory: the Gothic host was defeated and the king was mortally wounded. A campaign narrative has him gather men on the Adriatic, reach Ravenna, and come south. A biography of the king he beat has him march around that sea and fight in the summer near a town the campaign page does not name. Those roads are not one itinerary, and the month is not printed twice, so the life keeps neither. What both affirm is that Narses commanded the winning army at Taginae and that Totila’s wound was mortal.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Taginae', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Totila', publisher: 'Britannica' },
  ],
};


export const totila: EraFigure = {
  id: 'totila',
  name: 'Totila',
  role: 'commander',
  country: 'Ostrogoths',
  allegiance: 'Ostrogoths',
  note: 'One page dates July 552 and calls the ground Busta Gallorum near Taginae, north of Gualdo Tadino, with the exact spot unknown. The other dates the summer of 552 near Fabriano and says he died in 552. Both have him mortally wounded when Narses defeated the Goths at Taginae.',
  bio: {
    primary: 'Totila was the Ostrogoth king defeated at the Battle of Taginae in 552. Narses’s army beat his Goths, and Totila was mortally wounded.',
    secondary: 'Totila is the Ostrogoth king both accounts place opposite Narses at Taginae in 552. He had won back much of Italy before that battle. The Gothic army was defeated, and he was mortally wounded. One page says the fight was in July. The other says it was in the summer, and that he died in 552. The life they share is his kingship, the defeat, and the mortal wound.',
    university: 'Totila is the king the Goths chose, and the man both accounts show losing the Battle of Taginae in 552. A battle history has him restore Gothic control, march to meet Narses, and fall mortally wounded when the cavalry attack failed. A biography has him recover central and southern Italy after 541, occupy almost the whole peninsula by the end of 550, and then suffer the defeat in which he was mortally wounded. The month, the village, and the present-day town beside the field are not the same in both books, so the life does not locate him more narrowly than Taginae. What both affirm is the Ostrogoth king whom Narses defeated, and who did not survive that wound.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Taginae', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Totila', publisher: 'Britannica' },
  ],
};

export const battleOfDara530: EraEvent = {
  id: 'battle_of_dara_530',
  date: '0530',
  precision: 'year',
  title: 'Belisarius wins at Dara',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Sasanian Empire'],
  figures: ['belisarius'],
  note: "June 530, Dara or Anastasioupolis in Mardin province, Belisarius, and a Byzantine victory are the core. Procopius, as discussed by Lillington-Martin, supplies the trenches, two days of skirmishing, and the flank rout under Perozes. Strengths of 25,000 against 50,000, and losses under 5,000 against more than 8,000, are reported figures from that narrative. The life of Belisarius records the victory of 530 and the defeat at Callinicum the next year, then the Nika rising in 532.",
  mapNote: 'Dara, where Belisarius won a Byzantine victory over a Sasanian army in 530.',
  levels: {
    primary: {
      cause: "Justinian and the Sasanian shah Kavadh were already at war. In 530 a Persian army advanced on the fortress of Dara.",
      what: "Belisarius met that army with a smaller Byzantine force and won the fight outside the walls.",
      consequence: "Persia was beaten at Dara, but the wider war went on. One field success did not finish the fighting.",
    },
    secondary: {
      cause: "Talks between Justinian I and Kavadh I had already collapsed. The shah’s army came up against the fortifications of Dara, also called Anastasioupolis, in what is now Mardin province. Belisarius drew his infantry up beyond the ramparts and dug trenches so that a larger enemy could not strike him everywhere at once.",
      what: "Skirmishing filled two days, and a further parley failed. When the main engagement opened, cavalry posted on the flanks counter-attacked, broke the Sasanian wings, and turned the day into a rout. The Persian leader Perozes lost the field. Baresmanas was killed. The month attached to the victory is June 530.",
      consequence: "The success made Belisarius’s reputation, yet the Persian war continued. The following year he was defeated at Sura, also called Callinicum. In 532 he helped crush the Nika rising inside Constantinople. Dara showed what a ditch and a flank charge could achieve. It did not dictate the peace.",
    },
    university: {
      cause: "Procopius is the narrative spine, and Christopher Lillington-Martin has set that account of the struggle for Dara in 530 against the surviving landscape. The Iberian War had opened in 527 because Kavadh tried to force the Iberians onto Zoroastrian practice. Their king fled. A scheme for Justin I to adopt the prince Khosrau then failed because Constantinople would offer only a rite reserved for barbarians, an insult the shah would not swallow. Early raids under Sittas and Belisarius had already miscarried inside Persian territory. Dara was the first clear imperial success of Justinian’s Persian war, not the stroke that began it.",
      what: "Published strengths are 25,000 imperial soldiers against 50,000 Sasanians, or 40,000 before a reinforcement came up, with Byzantine losses under 5,000 and Persian losses above 8,000. They are figures carried by the battle story, not a second official return, and their job is to explain how trenches and refused ground offset a numerical advantage. The tactical picture is coherent even if every total is soft: infantry behind ditches, horsemen staged on the wings, a coordinated counter-stroke, then collapse of the Persian flanks into rout. Whether each ditch still traceable at the fort belongs to that June is a question for the landscape study. The victory itself does not depend on drawing the trench line on a modern plan.",
      consequence: "A fortress win could not end a war in which the Sasanian king could replace an army within a season. Callinicum in 531 made the limit obvious: the same commander who had triumphed outside Dara was beaten at Sura. Fame nevertheless stuck. Justinian later used him against the Vandals in 533, sent him to recover Italy from the Ostrogoths beginning in 535, and had already called on him when the Nika rising shook the capital in 532. Those later theatres were not decided on the Mesopotamian ditch. The local lesson remains that fieldworks and a flank counter-attack could break a larger Persian host on a single day of the Iberian War.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Dara",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Belisarius",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Persia’s fighters and the emperor’s men were still quarrelling over the border.",
    what: "At Dara the emperor’s captain beat the other fighters.",
    consequence: "He lost the following clash. Rulers afterwards agreed a peace.",
  },
};


export const belisarius: EraFigure = {
  id: 'belisarius',
  name: 'Belisarius',
  role: 'commander',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'One page calls him about twenty-five and on his first senior campaign, and names a Persian general. The other appoints him to a command at about that age and calls the Dara success his first laurels, then a defeat at Sura the next year. The general’s name and the ditches stay out of the life.',
  story: 'The young officer won on the Mesopotamian front. That opening triumph began his command.',
  bio: {
    primary: 'Belisarius was about twenty-five when he commanded at Dara in 530. He defeated the Sasanian army there, in the first great success of his career.',
    secondary: 'Belisarius is the general both accounts credit with the victory at Dara in 530. He was about twenty-five, on the Mesopotamian front against Sasanian Persia, and the Byzantine army defeated the Persian force. One page makes him a young officer whose colleagues were told to obey, and describes trenches before the walls. The other calls the success brilliant and the opening laurels of his command. The life they share is that first victory at Dara.',
    university: 'Belisarius stands in these pages as the commander who won at Dara in 530 and was not yet finished with the Persian war. Both give him about twenty-five years and a senior command on the eastern front, and both give him the victory over the Sasanian army. A campaign narrative adds a colleague sent to enforce his orders, a Persian general, and a defensive ditch. A biography adds the historian who served on his staff, a later defeat at Sura, and the marriage that tied him to the court. Staff, marriage, and the ditch are not in both books. The life is the young general who beat the Sasanians at Dara.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dara', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Belisarius', publisher: 'Britannica' },
  ],
};


export const siegeOfSyracuse878: EraEvent = {
  id: 'siege_of_syracuse_878',
  date: '0878',
  precision: 'year',
  title: 'The Arabs take Syracuse',
  kind: 'siege',
  fronts: ['italy'],
  countries: ['Byzantine Empire', 'Arabs'],
  figures: [],
  note: "Britannica dates the Arab capture of Syracuse to 878, after a long late Roman and Byzantine prosperity. The siege narrative runs from August 877 to 21 May 878, calls the city the Byzantine capital of Sicily, and names the Aghlabid governor Ja’far ibn Muhammad and his son Abu Ishaq, with a patrikios or Stavarakius among the defenders. The year and the Arab capture are shared. The May day and the commanders are not.",
  mapNote: 'Syracuse, on the east coast of Sicily, the city the Arabs captured in 878.',
  levels: {
    primary: {
      cause: "Syracuse, on the eastern coast of Sicily, was still governed for the Byzantine Empire when Arab forces attacked it in 878.",
      what: "The Arab attackers captured Syracuse. With the city lost, Byzantine government there came to an end.",
      consequence: "From 878 the port belonged to its Arab captors. It ceased to be a Byzantine stronghold on the island.",
    },
    secondary: {
      cause: "For generations the harbour had ridden out Sicily’s wars and remained inside the eastern empire. That continuity snapped in one campaigning season, when a determined assault finally reached the circuit that earlier blows had missed.",
      what: "This was an occupation, not a passing foray. Once the walls were lost, the entrants held quays, churches, and storehouses that had anchored imperial life on the island. The year of the change of masters is 878.",
      consequence: "Merchants and clergy who had looked to the imperial court now answered to new governors. The Greek past of the harbour did not vanish, but Byzantine Syracuse ended as a political fact.",
    },
    university: {
      cause: "Sicily’s passage from imperial province toward Muslim rule is often told as a sequence of towns yielding one after another. The eastern harbour changes the meaning of that sequence. It was a great city of Roman origin, governed for centuries from the east, and in 878 Arab soldiers took it. Geography and campaign writing agree on the year and on Arab captors. They do not share a garrison figure.",
      what: "A fuller blockade story names Aghlabid leadership, a start in the previous summer, and a May morning for the entry, and it stresses that the central government sent no relief. Those particulars are richer than the geographical tradition, which is content to mark a prosperous Byzantine age closing when the Arabs entered. Historians can use the long timetable only with that caution. The weight of the episode is the loss of the city, not a diary of the ramparts.",
      consequence: "Possession of the eastern port made any leftover imperial outpost on the island harder to feed and easier to isolate, even where a pocket of resistance is unrecorded. Arab government in the harbour closed the Byzantine chapter there and announced a different political order on that coast. Later Norman and Swabian rulers inherited a city that had already changed hands in 878.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Syracuse_(877%E2%80%93878)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/place/Syracuse-Italy",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A seaside town on a big island still belonged to distant rulers.",
    what: "Newcomers stormed that town and took it for themselves.",
    consequence: "From then the town stayed with the newcomers. The old rulers were gone.",
  },
};


export const battleOfGarigliano915: EraEvent = {
  id: 'battle_of_garigliano_915',
  date: '0915-08',
  precision: 'month',
  title: 'John X defeats the Saracens on the Garigliano',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Rome', 'Saracens'],
  figures: ['john_x', 'alberic_of_spoleto'],
  note: "Britannica places the defeat in August 915, with the senator Theophylactus and Duke Alberic I of Spoleto, after John allied with a Byzantine emperor it calls Constantine IV and with Berengar, whom he crowned in December 915. The battle narrative dates operations to June 915, has John lead in person against a fortress near Minturnae, and prints strengths of 50,000 and 40,000. The year, the Garigliano, John, Alberic, and the Saracen defeat are shared.",
  mapNote: 'The Garigliano River, where Pope John X’s army defeated the Saracens in August 915.',
  levels: {
    primary: {
      cause: "Saracen forces held a position on the Garigliano River in southern Italy. Pope John X resolved to drive them from that river.",
      what: "In 915 John led a Christian army, with Duke Alberic of Spoleto beside him, and defeated the Saracens on the Garigliano.",
      consequence: "The river position was broken. John’s coalition had won, and the Saracen hold on the Garigliano ended in defeat.",
    },
    secondary: {
      cause: "Fighters based in the south had made the Garigliano a standing danger to Italian princes and to the papacy. John X judged that only a joint expedition would shift them, and he took the field with local dukes, among them Alberic of Spoleto, instead of leaving the raids unanswered.",
      what: "The 915 operation was a direct blow at a river strongpoint, not another year of tribute. Christian contingents converged on the Garigliano, and the Saracen force was beaten there. The pope’s presence gave the league a single figurehead on the day.",
      consequence: "Clearing the waterway did more than settle a skirmish. It removed a camp that had fed attacks into the peninsula and let the bishop of Rome claim a soldier’s success beside his spiritual office. Princes who had lived with the colony now shared the result.",
    },
    university: {
      cause: "The shape of the league is where the dossiers diverge. A campaign telling has the pontiff leading from early summer against a stronghold that had troubled the centre of the peninsula for a generation, after Aghlabid settlers planted a colony beside an ancient coastal town. A papal biography stresses a Byzantine alliance and King Berengar of Italy, then a Roman senator in the line of march. Motive is shared: Saracen power on the river had to be broken. The guest-list is not.",
      what: "Round muster figures in the tens of thousands appear on the campaign side and are too neat to trust as head-counts. The biographical side is silent on numbers and instead dates the success to late summer, with Theophylactus and Alberic I named. June versus August is a real chronological split. Year, river, pontiff, Spoletan duke, and a Saracen defeat do not move.",
      consequence: "Aftermath in the papal life runs on to an imperial coronation of Berengar before the year was out, and later to the pope’s ruin at the hands of the Roman nobility. Those chapters explain why the river fight mattered in city politics. They are not required to establish the military result, which is the breaking of the Saracen position in 915.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Garigliano_(915)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/John-X",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Raiders from the south kept a camp beside a fast stream.",
    what: "A holy leader and a local lord drove those raiders off.",
    consequence: "The camp by the stream was broken. Those raiders lost their spot.",
  },
};


export const johnX: EraFigure = {
  id: 'john_x',
  name: 'John X',
  role: 'commander',
  country: 'Rome',
  allegiance: 'Rome',
  note: 'One page surrounds him with southern princes and a siege from June to August. The other names a senator beside him and a coronation in December. Both have him lead the army that defeated the Saracens on the Garigliano in August 915.',
  bio: {
    primary: 'Pope John X led the Christian forces that defeated the Saracens on the Garigliano River in August 915. Duke Alberic of Spoleto was beside him.',
    secondary: 'John X is the pope both accounts place at the head of the army that beat the Saracens on the Garigliano in August 915. He led the Christian forces in person. Duke Alberic of Spoleto was with him. One page surrounds him with a crowd of southern princes and a three-month siege. The other names a Roman senator beside him and moves on to a coronation in December. The life they share is his command at that August victory.',
    university: 'John X stands here as the pope who took the field, not only the man who later crowned an emperor. Both accounts give him the leadership of the Christian army that defeated the Saracens on the Garigliano in August 915, and both place Duke Alberic of Spoleto with that army. A battle history multiplies the allied princes and keeps him at the head of the men from Rome and the north. A short life of the pope adds a senator, an imperial ally, and a December coronation, then a prison years afterwards. The coronation and the prison are not the battle. The life is the pope who won on the Garigliano in August 915.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Garigliano_(915)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/John-X', publisher: 'Britannica' },
  ],
};


export const albericOfSpoleto: EraFigure = {
  id: 'alberic_of_spoleto',
  name: 'Alberic',
  role: 'commander',
  country: 'Spoleto',
  allegiance: 'Spoleto',
  note: 'One page has a king send him from Spoleto and then has him attack on the hills. The other includes him, with a senator, in the forces that won. Both put the duke with John X at the August 915 defeat on the Garigliano.',
  bio: {
    primary: 'Alberic, duke of Spoleto, was with Pope John X when the Saracens were defeated on the Garigliano in August 915.',
    secondary: 'Alberic is the duke of Spoleto both accounts name in the Christian army on the Garigliano in August 915. He came with the force that fought beside Pope John X, and the Saracens were defeated. One page has him lead attacks on the hills after the camp was forced. The other simply includes him, with a senator, in the forces that won. The life they share is his place in that August victory.',
    university: 'Alberic of Spoleto is one of the lay commanders the two pages will both put on the Garigliano in August 915. The battle narrative has a king send him from Spoleto and the Marche, and then has him attack the Saracens who had fallen back to the hills. The papal biography sets him beside John and a Roman senator at the victory, and does not give him a separate hill fight. The king’s orders and the hill attacks are not shared, so the life does not rest on them. What both affirm is that the duke was with John’s army when the Saracens were defeated on the river.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Garigliano_(915)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/John-X', publisher: 'Britannica' },
  ],
};

export const battleOfCallinicum531: EraEvent = {
  id: 'battle_of_callinicum_531',
  date: '0531',
  precision: 'year',
  title: 'Belisarius is defeated at Callinicum',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Sasanian Empire'],
  figures: ['belisarius'],
  note: 'The battle page dates 19 April 531 and, in the same article, both Easter Saturday and Easter Sunday. The life of Belisarius places the defeat in the year after Dara in 530 and calls the place Sura as well as Callinicum. The town history calls the Roman market Callinicus and sets it at Al-Raqqah. The day, the general Azarethes, and a counted host stay out of the year.',
  mapNote: 'Callinicum, on the Euphrates and now called Raqqa, where Belisarius was defeated in 531.',
  levels: {
    primary: {
      cause: 'Sasanian Persia and the Byzantines were still at war after Dara. In 531 Belisarius fought them again at Callinicum, on the Euphrates.',
      what: 'The Sasanian side won. Belisarius was defeated near Callinicum, the town now called Raqqa.',
      consequence: 'The victory at Callinicum belonged to the Sasanian army. Belisarius left that field defeated.',
    },
    secondary: {
      cause: 'Justinian’s Persian war had already given Belisarius a success at Dara when the next year brought him to the Euphrates. In 531 he fought at Callinicum, a Roman market town in northern Syria. The ground of that town is the modern city of Raqqa. Persian troops and his own command met there, and the clash reversed the result of the earlier battle.',
      what: 'Belisarius did not repeat his success. The Sasanian army beat him at Callinicum, beside the river, at the site now occupied by Raqqa. The general who had won on the Mesopotamian front the year before lost this second encounter. The defeat is the action, and the city is the place.',
      consequence: 'Callinicum handed the Sasanian army a victory and left Belisarius defeated, a reversal of what he had gained at Dara. The town of that loss is the one now called Raqqa. This field did not, by itself, have to carry the whole later course of the Persian war.',
    },
    university: {
      cause: 'Callinicum sits inside Justinian’s struggle with Sasanian Persia and comes straight after Belisarius won at Dara. That earlier success belongs to 530. The defeat belongs to 531, when the Persian force and the army he commanded met at a Roman fortress and market on the Euphrates in northern Syria. Geography identifies that ground with Raqqa, the city also written Al-Raqqah. The site is therefore a known town, not an unnamed bend of the river, and the Byzantine commander is the same man who had prevailed twelve months earlier.',
      what: 'The Sasanian host won and Belisarius lost. Fighting took place at Callinicum in 531, on the Euphrates, where the Roman market stood and where Raqqa stands now. A year before, the same officer had beaten a Persian army at Dara. This meeting turned that result around. The city has also been called Callinicus, and the defeat has been labelled Sura under the Callinicum name. The label does not change the outcome. He was beaten, and the Sasanians carried the day, at that river town.',
      consequence: 'Fortune on this field ran against the Byzantine commander. Belisarius, successful at Dara, was the beaten general at Callinicum, and the Sasanian army held the success. Raqqa, under those older names, is where the loss is set. The empire’s quarrel with Persia was larger than one afternoon, so the battle is not asked to finish that quarrel. Its own result is enough: a Sasanian victory over Belisarius at Callinicum in 531.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Callinicum', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Belisarius', publisher: 'Britannica' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Al-Raqqah', publisher: 'Britannica' },
  ],
  story: {
    cause: "Persia and Byzantium kept fighting after Dara. General Belisarius met Sasanian troops beside the Euphrates in 531.",
    what: "Persian warriors overcame Byzantine resistance near modern Raqqa. Belisarius suffered a rare setback.",
    consequence: "Sasanian commanders celebrated their triumph along the river. Belisarius withdrew with his beaten soldiers.",
  },
};

export const siegeOfConstantinople674: EraEvent = {
  id: 'siege_of_constantinople_674',
  date: '0674',
  precision: 'year',
  title: 'Arab ships besiege Constantinople',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Arabs'],
  figures: [],
  note: 'The chronology prints 674–678 and a truce of thirty years. The siege history prints those years and marks them disputed, and its narrative also speaks of 672–673 and of 677 or 678. It calls the ending a peace treaty and a Byzantine victory. Greek fire, Constantine IV, and Muawiya are in that history alone. The thirty-year length is in the chronology alone.',
  mapNote: 'Constantinople, which Arab naval forces besieged from 674 to 678.',
  levels: {
    primary: {
      cause: 'Arab fleets came against the Byzantine capital. They besieged Constantinople in the years 674 to 678.',
      what: 'The attack was a naval siege of the city. Arab ships kept up the effort against Constantinople through those years.',
      consequence: 'A peace ended the siege. The Arab naval attack on Constantinople had run from 674 to 678.',
    },
    secondary: {
      cause: 'In the later seventh century an Arab seaborne offensive closed on the imperial capital. The years given for the operation against Constantinople are 674 to 678. Ships, rather than a single column of infantry, carried the offensive. The place they threatened was the Byzantine seat itself.',
      what: 'Warships pressed the capital across that span. Constantinople endured an Arab blockade by sea from 674 until 678. The instrument was the fleet. The target remained the imperial city, and the operation lasted through the years rather than ending in a single assault.',
      consequence: 'An agreement brought the naval campaign to a close. Once that peace was made, the Arab siege of Constantinople in 674 to 678 was over. The capital had been the object of the attack, and the settlement is the finish of those years on the water.',
    },
    university: {
      cause: 'The maritime offensive belongs to the long contest between the Arab power and the eastern empire, and its object was the imperial city. Constantinople was besieged from the sea. The stretch of years attached to that investment is 674 to 678. The attack did not depend on an army marching overland, because the forces named for it are naval. The capital on the water was the point of the effort, and the dating of the effort is that span from 674 to 678.',
      what: 'Throughout those years the city lay under naval pressure. Arab fleets besieged Constantinople from 674 to 678, returning the threat to the capital by sea. The action is the siege itself, sustained across the span, with ships as the means. It is not a change of government inside the opening season, and it is not a raid that departed in a week. The capital remained the target while the fleets kept the attack alive.',
      consequence: 'The finish was a peace. After 674 to 678 the Arab naval siege of Constantinople ended by agreement. Ships had carried the attack against the imperial city, and the settlement closed that operation. What stands is a sea siege of the capital across those years, brought to an end when peace was made. The fleet ceased to be the instrument of an ongoing assault once the agreement stood. The consequence is that close: a naval siege of Constantinople, dated across those years, finished by peace.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(674%E2%80%93678)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Arab warships sailed toward Byzantium’s capital in 674. Raiders hoped to starve Constantinople into surrender.",
    what: "Enemy vessels blockaded the city’s waters for years. Constant sea assaults lasted until 678.",
    consequence: "Constantinople held out until both sides agreed to peace. The four-year blockade finally ended.",
  },
};

export const battleOfSoissons923: EraEvent = {
  id: 'battle_of_soissons_923',
  date: '0923-06-15',
  precision: 'day',
  title: 'Robert is killed at Soissons',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['West Francia'],
  figures: ['robert_i', 'charles_the_simple'],
  note: 'The battle page dates 15 June 923 at Soissons, says Robert’s army won though he was killed, and says Herbert II of Vermandois imprisoned Charles until 929. The royal life dates Robert’s death to 15 June 923 at Soissons and says Charles’s army was routed. The chronology says Charles the Simple killed Robert at Soissons in 923 and was then captured by Hebert, count of Vermandois, dying in that custody in 929. The byname the Simple is not in the battle page.',
  mapNote: 'Soissons, where Robert I was killed on 15 June 923 in battle against Charles III.',
  levels: {
    primary: {
      cause: 'Charles III, called the Simple, faced Robert I at the head of a rebel host. On 15 June 923 their armies met at Soissons.',
      what: 'Robert was killed in the fighting. Charles’s army was routed at Soissons on that June day.',
      consequence: 'Robert’s death did not leave Charles free. He was held captive until he died in 929.',
    },
    secondary: {
      cause: 'A short-lived kingship stood behind the collision. Robert I had been raised against Charles III, the Carolingian also called the Simple, and on 15 June 923 the two met at Soissons in France. The quarrel was over the West Frankish crown. The town, the day, and the two leaders are the cause of the fight.',
      what: 'The killing and the rout fell together. Robert died at Soissons while Charles’s men were broken. The king who lost his life had the winning side on the field, and the king who survived the day lost the battle. The day was 15 June 923, and the ground was the town itself.',
      consequence: 'Captivity followed the defeat. Charles was taken by the count of Vermandois and remained a prisoner until his death in 929. Robert’s fall at Soissons ended his own brief reign, and the crown he had held did not pass back to the man his army had beaten.',
    },
    university: {
      cause: 'West Frankish politics in the early tenth century set a newly made king against the Carolingian he had displaced. Robert I reigned only from 922 into 923. Charles III, called the Simple, was the ruler he fought. Their armies met at Soissons on 15 June 923. The place is the town in France, and the date is the day Robert died. The cause is that meeting of the two kings, one of them only a year on the throne.',
      what: 'Death and victory split apart. Robert was killed at Soissons on 15 June 923, and on the same day Charles’s army was routed. The military result favoured the side whose leader fell. The political result did not restore the beaten king to safety, because the fight itself is the killing and the rout, not the later prison. Soissons is where that double outcome occurred. West Francia was the realm at stake.',
      consequence: 'The survivor of the day did not survive as a free king. Charles was imprisoned by the count of Vermandois and died in captivity in 929. Robert’s reign, begun the year before, ended on the field even though his men had broken the opposing host. The battle’s harvest was a dead king, a routed army, and a captive who lived on until 929. The town of the fight was Soissons.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Soissons_(923)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Robert-I-king-of-France', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Robert I led rebels against King Charles the Simple. Both sides clashed at Soissons in June 923.",
    what: "Warriors killed Robert during combat. Yet Charles’s soldiers still fled in defeat on 15 June.",
    consequence: "Despite Robert’s fall, Charles gained no freedom. Enemies imprisoned the king until his death in 929.",
  },
};

export const robertI: EraFigure = {
  id: 'robert_i',
  name: 'Robert I',
  role: 'commander',
  country: 'West Francia',
  allegiance: 'West Francia',
  note: 'The battle page says he was elected king the year before 923, was killed, and that his army won. The royal life says he was king of France, or West Francia, from 922 to 923, died on 15 June 923 at Soissons, and that Charles’s army was routed.',
  bio: {
    primary: 'Robert I, king of West Francia, fought Charles III at Soissons on 15 June 923. He was killed there, and Charles’s army was routed.',
    secondary: 'Robert was the king raised against Charles III, and he held the West Frankish crown only from 922 into 923. On 15 June he met Charles at Soissons. The battle killed him. Charles’s army was still put to rout, so the king who died had the winning side. His death in that town ended the short reign.',
    university: 'Robert I took the throne in opposition to Charles III and wore it only across 922 and 923. The reign closed on the field at Soissons. On 15 June 923 he was killed while the army opposite him was routed, so success and death arrived together. France is the kingdom, and Soissons is the town given for the death. A year of kingship brought him to the fight, and the fight killed him even as Charles’s men broke.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Soissons_(923)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Robert-I-king-of-France', publisher: 'Britannica' },
  ],
};

export const charlesTheSimple: EraFigure = {
  id: 'charles_the_simple',
  name: 'Charles III',
  role: 'commander',
  country: 'West Francia',
  allegiance: 'West Francia',
  note: 'The battle page names King Charles III, dates 15 June 923, and says he was imprisoned by Herbert II until his death in 929. The chronology calls him Charles III the Simple, says he killed Robert at Soissons, and says Hebert of Vermandois held him until 929. The royal life of Robert calls him Charles III the Simple and says his army was routed.',
  bio: {
    primary: 'Charles III, called the Simple, fought Robert I at Soissons on 15 June 923. Robert was killed, and Charles was held captive until he died in 929.',
    secondary: 'Charles the Simple was the Carolingian king on the field against Robert I. At Soissons, on 15 June 923, Robert was killed and Charles’s army was routed. The rout did not save the king’s liberty. The count of Vermandois took him, and he died a prisoner in 929.',
    university: 'Charles III, known as the Simple, was the ruler Robert I opposed for the West Frankish crown. Their collision at Soissons on 15 June 923 killed Robert and broke Charles’s host. Military defeat was followed by imprisonment. The count of Vermandois kept him, and the captivity lasted until his death in 929. The day cost him the battle and, in the years that followed, his freedom.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Soissons_(923)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Robert-I-king-of-France', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const battleOfSimancas939: EraEvent = {
  id: 'battle_of_simancas_939',
  date: '0939',
  precision: 'year',
  title: 'Ramiro defeats the caliph at Simancas',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['León', 'Córdoba'],
  figures: ['ramiro_ii', 'abd_al_rahman_iii'],
  note: 'The battle page dates the opening to 19 July 939, near the walls of Simancas, and names Ramiro II of León against Abd al-Rahman III. The caliph’s life gives 939 at the ditch of Simancas, says Ramiro severely defeated the Muslims, and says the caliph escaped and resolved never to take personal charge of another expedition. A survey of Islamic expansion dates the victory to 1 August 939 and says he never again led an army in person. The day is not shared, so the year alone is kept.',
  mapNote: 'Simancas, the Leonese town where Ramiro II defeated Abd al-Rahman III in 939.',
  levels: {
    primary: {
      cause: 'In 939 Abd al-Rahman III, caliph of Córdoba, marched against León. Ramiro II met that advance at Simancas.',
      what: 'The battle was fought at Simancas. Ramiro’s army defeated the caliph, and León held the victory.',
      consequence: 'Abd al-Rahman afterwards refused to lead an expedition in person. The defeat at Simancas in 939 ended that command.',
    },
    secondary: {
      cause: 'Córdoba’s power in Spain was still on the offensive when 939 opened. Abd al-Rahman III held the caliphate. Opposite him stood Ramiro II, king of León. The campaign of that year brought the caliph to Simancas, a town of the Leonese kingdom, and Ramiro was there with his own host. The cause of the battle is that meeting, a caliphal advance stopped at a town in León.',
      what: 'Fighting at Simancas went against Córdoba. Ramiro II overcame the caliph’s soldiers, and the town saw a Leonese success. Abd al-Rahman had come as the attacker and left beaten. Ramiro’s kingdom kept the ground. Córdoba’s ruler had opened the campaign, and Simancas closed it against him. The year of that result is 939.',
      consequence: 'The caliph drew a personal conclusion from the loss. He would not again take charge of an expedition himself. That resolve is the political sequel of Simancas, beyond the beaten ranks on the day. León had shown it could throw back the ruler of Córdoba in 939, and the caliph’s own later wars were left to other hands.',
    },
    university: {
      cause: 'Simancas sits inside the contest between the caliphate of Córdoba and the northern Christian kingdoms. Abd al-Rahman III had been pressing that frontier for years before 939. In that year his offensive reached the Leonese town of Simancas. Ramiro II, king of León, chose to meet him there rather than let the advance pass the town. The caliph brought the army of Córdoba. The king brought the defence of his own realm. Their arrival at Simancas, in 939, is why the armies stood on that ground. Earlier raids do not have to be rehearsed to explain this collision.',
      what: 'The action was a defeat inflicted on the caliph. At Simancas, Ramiro II’s host overcame the soldiers Abd al-Rahman III had led north. The town gives the fight its name, and the year is 939. Córdoba had opened the campaign. León finished it on the field. The military result is the failure of his army in front of Simancas and the success of the Leonese king who opposed him. The place of the victory is the town itself.',
      consequence: 'The sequel is personal as well as military. Abd al-Rahman III, beaten at Simancas, determined that he would not again take personal charge of an expedition. The army of 939 had failed under his own eye, and he declined to repeat that role. León’s victory therefore did more than clear a town. It removed the caliph from the head of later campaigns. Ramiro II remained the king who had produced that result. The year stays 939, and the place stays Simancas.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Simancas', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Abd-al-Rahman-III', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Córdoba’s ruler launched an invasion northward in 939. León’s monarch assembled warriors at Simancas to stop him.",
    what: "Leonese fighters crushed the caliph’s troops outside Simancas. Ramiro claimed a famous triumph.",
    consequence: "Shaken by his 939 loss, Abd al-Rahman stayed home. He never personally commanded another military campaign.",
  },
};

export const ramiroIi: EraFigure = {
  id: 'ramiro_ii',
  name: 'Ramiro II',
  role: 'king',
  country: 'León',
  allegiance: 'León',
  note: 'The battle page calls him king of León and places his victory at Simancas in 939. The caliph’s life calls him Ramiro II, king of Leon, and says he severely defeated the Muslims there in 939. A death in 950 is in the caliph’s life alone.',
  bio: {
    primary: 'Ramiro II, king of León, defeated the caliph Abd al-Rahman III at Simancas in 939. The victory on that field was his.',
    secondary: 'Ramiro II ruled León when the caliph of Córdoba carried the war to Simancas. In 939 he met Abd al-Rahman III at that town and defeated him. The battle is the centre of his part in this war. He is the Leonese king named for the victory, and Simancas is the ground where his army prevailed.',
    university: 'Ramiro II was the king of León who stood against Abd al-Rahman III in 939. The caliph’s offensive reached Simancas, and Ramiro fought it there. His army defeated the Córdoba host. The result attached to his name is that success, not a later reign or a counted host. Simancas is the town of the victory, and 939 is the year. He is the Christian ruler the defeat of the caliph requires.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Simancas', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Abd-al-Rahman-III', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/abd-al-rahman-iii', publisher: 'Encyclopedia.com' },
  ],
};

export const abdAlRahmanIii: EraFigure = {
  id: 'abd_al_rahman_iii',
  name: 'Abd al-Rahman III',
  role: 'commander',
  country: 'Córdoba',
  allegiance: 'Córdoba',
  note: 'The battle page names the Cordovan caliph Abd al-Rahman III at Simancas. The caliph’s life says that in 939, at the ditch of Simancas, Ramiro severely defeated the Muslims, that the caliph escaped, and that he resolved never to take personal charge of another expedition. The expansion survey says he was defeated at Simancas in 939 and never again led an army in person. The day is 19 July in the battle page and 1 August in the survey.',
  bio: {
    primary: 'Abd al-Rahman III, caliph of Córdoba, was defeated by Ramiro II at Simancas in 939. He then refused to lead another expedition in person.',
    secondary: 'Abd al-Rahman III ruled Córdoba when he marched against León. At Simancas, in 939, Ramiro II defeated him. The caliph came away from that field alive, and afterwards he would not take personal charge of another expedition. The loss at Simancas is the battle attached to his name, and the refusal to command again is the sequel he drew from it.',
    university: 'Abd al-Rahman III was the caliph whose offensive reached Simancas in 939 and failed there. Ramiro II of León defeated the army he had brought. The town and the year fix the defeat. After it, he resolved never again to take personal charge of an expedition, so later campaigns of Córdoba were not his to lead in the field. His part in this war is the advance, the loss, and that withdrawal from command. Escape from the field is recorded with the defeat, and it does not undo it.',
  },
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Abd-al-Rahman-III', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Simancas', publisher: 'Wikipedia' },
  ],
};

export const siegeOfChandax961: EraEvent = {
  id: 'siege_of_chandax_961',
  date: '0961-03',
  precision: 'month',
  title: 'Nikephoros takes Chandax',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Byzantine Empire', 'Emirate of Crete'],
  figures: ['nikephoros_ii', 'abd_al_aziz_crete'],
  note: 'The siege history dates the fall to 6 March 961, opens the operation in autumn 960, and calls the general Nikephoros Phokas. It equates Chandax with modern Heraklion. The imperial life dates the capture of Chandax, now Iráklion, to 7 March 961, spells the name Nicephorus, and says the last emir, Abd al-Aziz, was taken to Constantinople. A host of about 24,000 and a massacre after the fall are in that life alone. The day is not shared. March 961 is.',
  mapNote: 'Heraklion, once Chandax, the Cretan capital Nikephoros Phokas captured in March 961.',
  levels: {
    primary: {
      cause: 'Crete was still a Muslim island in 961, and its capital was Chandax. Nikephoros Phokas brought a Byzantine force to take the city.',
      what: 'In March 961 Phokas captured Chandax, the city now called Heraklion. The emir of Crete was taken prisoner in the fall.',
      consequence: 'The capture returned Crete to the Byzantine Empire. Chandax, once the Muslim capital, was an imperial city after March 961.',
    },
    secondary: {
      cause: 'Muslim rule on Crete had its seat at Chandax, the capital on the north shore, long before 961. Nikephoros Phokas undertook the recovery of the island in that year. The city he came to take is the one now called Heraklion. A Byzantine expedition was aimed at the capital itself, not at an unnamed stretch of coast. Chandax was the reason for the voyage.',
      what: 'The city fell in March 961. Phokas took Chandax, the capital, now called Heraklion. The emir of Crete was taken prisoner as the place changed hands. Byzantine soldiers held the city that had anchored Muslim power on the island. The capture of that capital is the action of the campaign.',
      consequence: 'Crete returned to Byzantine rule when its capital fell. After March 961 the empire held Chandax, the city now called Heraklion, and the emir was a prisoner. The island’s years as a Muslim stronghold ended with that capture. What changed was possession of the capital, and with it the island.',
    },
    university: {
      cause: 'The expedition of 961 was a decision to end Muslim possession of Crete by taking its capital. Chandax, later Heraklion, was that capital, and Nikephoros Phokas was the general sent against it. The island had served as a base off the Aegean approaches. Recovering it meant recovering the city that governed it. Phokas did not come for a skirmish in the countryside. He came for Chandax. The cause is that choice, in 961, to put a Byzantine force against the Cretan capital.',
      what: 'March 961 is when the capital fell. Phokas captured Chandax and, with the city, the centre of Muslim rule on Crete. Heraklion is the modern name of the ground. The emir was taken prisoner in the same collapse. The operation is a siege brought to a capture, not a battle in an open field away from the walls. The general’s success and the emir’s captivity are the two facts of the fall. The city changed hands inside that month.',
      consequence: 'Once Chandax was imperial, Crete was no longer a Muslim island with its own capital. Byzantine possession of Heraklion, the old Chandax, is the result dated to March 961. The captured emir marks the end of the regime that had held the city. Phokas’s name is attached to the recovery because he took the place on which that regime stood. The island’s return follows the capital’s fall, and the capital’s fall is the event.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Chandax', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Nicephorus-II-Phocas', publisher: 'Britannica' },
  ],
  story: {
    cause: "Byzantine commanders aimed to reconquer the island of Crete. Phokas sailed with soldiers toward Chandax in 961.",
    what: "Phokas stormed modern Heraklion during March 961. Byzantine soldiers captured Crete’s emir when the walls fell.",
    consequence: "Crete rejoined Byzantium after March 961. Modern Heraklion became an imperial stronghold once more.",
  },
};

export const nikephorosIi: EraFigure = {
  id: 'nikephoros_ii',
  name: 'Nikephoros Phokas',
  role: 'commander',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'The siege history calls him Nikephoros Phokas, general and future emperor, and dates the fall of Chandax to 6 March 961. The imperial life spells him Nicephorus, says he was born in 912 in Cappadocia, was emperor from 963 to 969, and died in Constantinople on 10 or 11 December 969. It dates the capture of Chandax, now Iráklion, to 7 March 961.',
  story: "March 961 gave him Chandax, today’s Heraklion. Crete’s ruler became a captive, and the purple followed.",
  bio: {
    primary: 'Nikephoros Phokas captured Chandax, now Heraklion, in March 961 and took the emir of Crete prisoner. He later ruled as Byzantine emperor.',
    secondary: 'Nikephoros Phokas was the Byzantine general who took Crete’s capital in March 961. Chandax, the city now called Heraklion, fell to him, and the emir was taken prisoner. The capture is the campaign attached to his name. He afterwards ruled as emperor. The general who recovered the island and the emperor he became are the same man.',
    university: 'Nikephoros Phokas commanded the force that captured Chandax in March 961. The city, now Heraklion, was the capital of Muslim Crete, and its fall gave the island back to the empire. The emir was among the prisoners of that success. Phokas was not only a general of this one siege. He later held the imperial throne. The life that belongs with the capture is the generalship at Chandax and the emperorship that followed it. March 961 is the date of the city, and Heraklion is its modern name.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Chandax', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Nicephorus-II-Phocas', publisher: 'Britannica' },
  ],
};

export const abdAlAzizCrete: EraFigure = {
  id: 'abd_al_aziz_crete',
  name: 'Abd al-Aziz',
  role: 'commander',
  country: 'Emirate of Crete',
  allegiance: 'Emirate of Crete',
  note: 'The siege history names Abd al-Aziz ibn Shuayb among the commanders and marks him a prisoner. The patronymic is in that history alone. The imperial life calls him Abd al-Aziz, the last emir of Crete, and says he was taken to Constantinople as a captive after Chandax fell.',
  bio: {
    primary: 'Abd al-Aziz ruled Muslim Crete when Nikephoros Phokas took Chandax in March 961. He was made a prisoner in that capture.',
    secondary: 'Abd al-Aziz was the emir of Crete at the fall of its capital. In March 961 Nikephoros Phokas captured Chandax, now Heraklion, and Abd al-Aziz was taken prisoner. His rule ended with the city. The captivity, not a later exile or a counted ransom, is what the capture attaches to his name.',
    university: 'Abd al-Aziz was the Muslim ruler of Crete whose capital fell in March 961. Chandax, the city now called Heraklion, was taken by Nikephoros Phokas, and Abd al-Aziz passed into captivity with it. He is not a general who fought on and withdrew. The fall of the city and his own capture are the same event. Crete’s emirate lost its capital and its ruler together. That is the life the siege supports: an emir present at Chandax, and a prisoner when the city was no longer his.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Chandax', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Nicephorus-II-Phocas', publisher: 'Britannica' },
  ],
};

export const ottoRome962: EraEvent = {
  id: 'otto_rome_962',
  date: '0962-02-02',
  precision: 'day',
  title: 'Otto is crowned emperor in Rome',
  kind: 'succession',
  fronts: ['italy'],
  countries: ['Germany'],
  figures: ['otto_i'],
  note: 'The emperor’s page and the imperial life both place the crowning on 2 February 962, in Rome, by Pope John XII. The life says Otto had come to Italy a second time on the pope’s appeal, and that he arrived in Rome that day. A chronology prints 962 and a papal crowning without the day or the city.',
  mapNote: 'Rome, where Pope John XII crowned Otto I emperor on 2 February 962.',
  levels: {
    primary: {
      cause: 'Otto I, king of Germany, entered Italy on the appeal of Pope John XII. In February 962 he arrived in Rome.',
      what: 'On 2 February 962 Pope John XII crowned Otto I emperor in the city of Rome.',
      consequence: 'The ceremony in Rome gave Otto the imperial title. A German king left the city as emperor.',
    },
    secondary: {
      cause: 'Otto I already wore the German crown when Pope John XII asked him into Italy. He came a second time, and the journey ended at Rome. The pope’s appeal is why the king crossed the mountains in 962. Rome, not a German palace, was the city waiting at the end of that road. The cause of the ceremony is that summons and that arrival.',
      what: 'The crowning fell on 2 February 962. In Rome, Pope John XII placed the imperial title on Otto I. The king who had entered Italy stood in the city as emperor. The day, the pope, and Rome belong together in the act. Nothing about the rite is set in another town.',
      consequence: 'Otto left the ceremony as emperor as well as German king. The title was conferred in Rome on 2 February 962, by Pope John XII. His rule now carried an imperial name that the visit had been undertaken to receive. The consequence is that new rank, fixed to the city and the day.',
    },
    university: {
      cause: 'The imperial crowning of 962 grew out of a papal appeal and a second Italian journey. Otto I was king of Germany. Pope John XII, under pressure in Italy, called him south. Otto answered, and the road brought him to Rome. The cause is not a battle outside the walls. It is the king’s decision to come when the pope asked, and to come as far as the city where emperors were made. February 962 is when that journey reached Rome.',
      what: 'On 2 February 962 the appeal became a ceremony. Pope John XII crowned Otto I emperor in Rome. The king was present in the city, and the pope performed the crowning there. The date is the day of the arrival and of the rite, not a season spread across the year. Rome is the setting. The act is the grant of the imperial title to the German king who had come at the pope’s call.',
      consequence: 'From that day Otto held the empire as well as the German kingdom. The crowning in Rome on 2 February 962, at the hands of Pope John XII, is what added the higher title. He had entered Italy as a king answering a summons. He stood, after the rite, as emperor. The political result is that rank, tied to this city and this date, rather than to a later war or a second coronation.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Otto_I,_Holy_Roman_Emperor', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Otto-I', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Answering a papal plea for aid, Germany’s monarch crossed south. His army entered Rome during February 962.",
    what: "Inside Rome, the pope blessed Otto with imperial authority. This grand ceremony occurred on 2 February 962.",
    consequence: "Otto gained lofty imperial rank during the service. He departed Rome not merely king, but emperor.",
  },
};

export const strasbourgOaths842: EraEvent = {
  id: 'strasbourg_oaths_842',
  date: '0842',
  precision: 'year',
  title: 'Charles and Louis swear the Strasbourg Oaths',
  kind: 'diplomacy',
  fronts: ['france_and_low_countries', 'german_lands'],
  countries: ['Franks'],
  figures: ['charles_the_bald', 'louis_the_german', 'lothair_i'],
  note: 'The oaths page dates the pact to 14 February 842 and says Charles and Louis met in February near modern Strasbourg. The chronology gives the year 842 and the name Strasbourg Oaths, without the day or the month. It spells the opponent Lothar. The oaths page spells him Lothair and calls him the older brother. The pages also differ on which man spoke the Romance declaration and which the German one, so the retelling keeps the two tongues and not the assignment.',
  mapNote: 'Strasbourg, where Charles the Bald and Louis the German swore their alliance against Lothair in 842.',
  levels: {
    primary: {
      cause: 'In 842 Charles the Bald and Louis the German renewed their alliance against Lothair, and they swore it at Strasbourg.',
      what: 'The Strasbourg Oaths were a military pact of 842. Charles and Louis each pledged himself against Lothair near that city.',
      consequence: 'The pact left the two allies facing Lothair together. Strasbourg is where that choice was sworn in 842.',
    },
    secondary: {
      cause: 'Quarrels over the Frankish inheritance had already divided the generation that survived Louis the Pious. Lothair held the senior claim. Charles the Bald and Louis the German answered by meeting, rather than by fighting him apart, and the ground they chose was Strasbourg. A spoken alliance, witnessed by their men, was the remedy they wanted before the year went further.',
      what: 'What happened at Strasbourg was a swearing, not a pitched field. Each man gave a pledge against Lothair, and the words were kept. The pact used both a Romance declaration and a German declaration, so soldiers of either tongue could hear it. The meeting of 842 is the pact later called the Strasbourg Oaths. No town was stormed and no border was drawn on that ground.',
      consequence: 'Lothair thereafter faced a coalition instead of two isolated rivals. Charles and Louis had bound themselves in public, and the civil quarrel continued with that bond in force. The oaths settled companionship, not a map of provinces. The division of the inheritance came afterwards, and it belongs to a later settlement.',
    },
    university: {
      cause: 'Carolingian custom split a realm among adult heirs, and by 842 that custom had produced an armed coalition against the man who claimed the first share. Private promises would not carry troops who did not share a vernacular. Charles the Bald and Louis the German therefore staged their renewal where the armies could hear it. Strasbourg was chosen because the pact had to be public, audible, and tied to a named city.',
      what: 'The written document remembered from that meeting records two vernacular declarations, Romance and German, each aimed so that soldiers of the other tongue could follow the promise. Resistance to Lothair is the political content. The linguistic content is incidental to the alliance and famous afterwards because so few early vernacular texts of this kind survive. The place-name Strasbourg is part of the event’s own title.',
      consequence: 'Once the coalition had been heard, Lothair could not treat his rivals as men who might still be peeled apart. The oaths of 842 shaped the last year of the civil war, which ended in a partition the following year. They did not themselves assign the shares. Their durable interest is double: a military friendship, and a rare pair of vernacular texts kept from that city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Oaths_of_Strasbourg', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Two royal brothers joined forces to resist Lothair. They gathered in Strasbourg during 842 to renew ties.",
    what: "Each ruler swore solemn promises near Strasbourg. Their 842 military agreement united them against Lothair.",
    consequence: "Bound by the Strasbourg Oaths, the brothers stood united. Lothair now faced two determined allies.",
  },
};

export const barcelona801: EraEvent = {
  id: 'barcelona_801',
  date: '0801',
  precision: 'year',
  title: 'Charlemagne’s forces take Barcelona',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Franks', 'Córdoba'],
  figures: ['charlemagne'],
  note: 'The siege page dates the surrender to 4 April 801, after operations that began in October 800, and names Louis the Pious, son of Charlemagne, and Harun, the commander who yielded. It also speaks of hunger in the city. The chronology gives the year 801, Charlemagne’s forces, and a Spanish March between the Frankish Empire and Muslim Spain, without the day or those names. The siege page calls the border the Marca Hispanica and records a County of Barcelona.',
  mapNote: 'Barcelona, the city Charlemagne’s forces took from Muslim Spain in 801.',
  levels: {
    primary: {
      cause: 'Charlemagne’s forces were pressing Muslim Spain, and in 801 that pressure reached Barcelona.',
      what: 'Barcelona fell in 801. The Frankish army took the city out of Muslim hands.',
      consequence: 'The capture widened a border march between the Frankish Empire and Muslim Spain. Barcelona anchored that frontier.',
    },
    secondary: {
      cause: 'Barcelona was a city of Muslim Spain when 801 opened. Charlemagne’s forces set themselves to take it, and the Frankish Empire needed a held place between its own lands and the rest of that Muslim territory. The campaign exists because a border without a city will not stand. Barcelona was the city chosen for the attempt, and the year of the attempt is 801.',
      what: 'The Frankish army took Barcelona in 801. Muslim possession of the city ended with that capture. Charlemagne’s soldiers occupied a place that had answered to Muslim Spain, and they kept it. The action is a taking, not a raid that withdrew. Barcelona changed hands inside that year, and the Frankish side was the side that received it.',
      consequence: 'A buffer now lay between the Frankish Empire and Muslim Spain, with Barcelona as its held city. The gain is the march along that border, not a conquest of the whole peninsula. Muslim rule continued beyond the new line. What changed in 801 was the city and the frontier built on its fall. The Frankish realm had a foothold it had not held before.',
    },
    university: {
      cause: 'The contest between the Frankish Empire and Muslim Spain was a border problem as much as a problem of a single field. A realm that only passed through could not keep what it touched. Charlemagne’s forces, in 801, were applied to Barcelona because a city can be occupied and a stretch of open country cannot be kept in the same way. The cause is that choice of object: the place that faced the Frankish lands, rather than a deeper prize with no hope of staying. Muslim Spain still held the peninsula. Barcelona was the piece the Franks could hope to turn into a lasting march.',
      what: 'The capture itself is the military report, stated here as a taking. In 801 Charlemagne’s forces took Barcelona, and the city left Muslim control. The Frankish army remained in possession, so the operation reads as the conquest of a city rather than a passing sack. From that possession a border march was drawn between the Frankish Empire and the Muslim lands beyond it. Barcelona is the seat of the gain as well as the scene of the taking. The year does not stretch. It is 801.',
      consequence: 'The political result is a buffer, not a new kingdom over all of Spain. Barcelona, once taken, gave the Frankish Empire a fixed point on the Muslim frontier and gave that frontier the form of a march. Inland Spain stayed outside the new arrangement. The importance of 801 is therefore local and structural at once: one city changed rulers, and a border zone took its shape from the city. Later wars would press the same coast. They would be pressing a line this capture had already drawn.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Barcelona_(801)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Frankish armies advanced deep into Iberian territory. Their steady push arrived outside Barcelona in 801.",
    what: "Frankish soldiers captured Barcelona in 801. They ended Muslim control over the coastal port.",
    consequence: "Seizing Barcelona expanded Charlemagne’s protective border zone. The city anchored his frontier against Muslim Spain.",
  },
};

export const ravenna751: EraEvent = {
  id: 'ravenna_751',
  date: '0751',
  precision: 'year',
  title: 'The Lombards take Ravenna',
  kind: 'invasion',
  fronts: ['italy'],
  countries: ['Lombards', 'Byzantine Empire'],
  figures: [],
  note: 'The exarchate page names King Aistulf as the Lombard who took Ravenna, and it says the last exarch, Eutychius, was killed in 751. The chronology says the Lombards invaded Ravenna and ended the Byzantine exarchate, and it does not name the king or the exarch. The death and the king’s name stay out of the retelling.',
  mapNote: 'Ravenna, the Byzantine capital the Lombards conquered in 751, ending the exarchate.',
  levels: {
    primary: {
      cause: 'Ravenna was the seat of the Byzantine exarchate in Italy. In 751 the Lombards invaded that city.',
      what: 'The Lombards conquered Ravenna in 751. With the city taken, the exarchate ended.',
      consequence: 'Byzantine government based at Ravenna did not outlast the capture. The year 751 closed the exarchate.',
    },
    secondary: {
      cause: 'For generations an exarch at Ravenna had been the emperor’s officer in Italy, holding the capital the Lombards meant to finish. Their pressure on the remaining Byzantine towns came to a head in 751. That year they invaded Ravenna itself. The cause is the Lombard decision to end the exarchate by taking the city it stood in, rather than by wearing it down from a distance.',
      what: 'The invasion succeeded in the same year it was launched. Lombard forces took Ravenna, and the exarchate fell with the capital. Byzantine command in the city stopped. What had been the imperial headquarters in Italy passed to the Lombards. The date of that passage is 751, and the city of the passage is Ravenna.',
      consequence: 'The fall of the capital was the fall of the government. An exarchate seated at Ravenna could not continue once Ravenna was Lombard. Byzantine Italy lost the city from which that Italy had been directed. The conquest of 751 is the end of the institution, not a temporary occupation. After it, the exarchate is a former government.',
    },
    university: {
      cause: 'Imperial Italy in the eighth century was a remnant, and Ravenna was the remnant’s capital. An exarch there represented the emperor to whatever towns the Lombards had not yet absorbed. That arrangement depended on holding one city. When the Lombards invaded Ravenna in 751, they struck the arrangement at its only centre. The cause of the collapse is the loss of the seat, not a defeat in some other province. Constantinople’s authority in the north of Italy had an address, and the address was Ravenna.',
      what: 'Lombard soldiers conquered the capital, and the exarchate fell in the conquest. The year is 751. Ravenna changed rulers. The office that had governed Byzantine Italy from that city ended when the city did. This was absorption, not a raid that gathered plunder and left. The Lombards remained the holders. The imperial government that had used Ravenna as its Italian capital ceased to have that capital. The event is the coincidence of a captured city and an extinguished office.',
      consequence: 'Northern Italy no longer answered to a Byzantine capital at Ravenna. The exarchate, which had been the empire’s way of holding the region, closed in 751 with the Lombard conquest. The institution that had directed imperial Italy from that city was gone. The conquest rearranged the peninsula by removing its imperial headquarters. Later claimants could argue over the lands only because this year had emptied the capital. The vacancy is the consequence, and Ravenna is where it opened.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Exarchate_of_Ravenna', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Byzantine officials governed northern Italy from Ravenna. Lombard warriors attacked that stronghold in 751.",
    what: "Lombard troops overwhelmed the defences and seized Ravenna. Their conquest abolished the Byzantine exarchate.",
    consequence: "Imperial rule vanished from Ravenna after 751. Lombards controlled the former Byzantine headquarters.",
  },
};

export const conquestOfMecca630: EraEvent = {
  id: 'conquest_of_mecca_630',
  date: '0630',
  precision: 'year',
  title: 'Muhammad takes Mecca',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Mecca', 'Medina'],
  figures: ['muhammad'],
  note: 'A survey of the expansion of Islam dates the march to early 630 and says Mecca surrendered without a fight, then that idols around the Kaaba were smashed. The campaign page allows December 629 or January 630 for the advance, and it names the Quraysh. The bloodless surrender, the idols, and the December alternative stay out of the year.',
  mapNote: 'Mecca, the city Muhammad marched on at the opening of 630, which then passed into his hands.',
  levels: {
    primary: {
      cause: 'Muhammad led the Muslim force against Mecca at the opening of 630, marching on the city himself.',
      what: 'The city fell. Mecca passed to Muhammad in 630, and the march ended in his possession of it.',
      consequence: 'Holding Mecca ended the conflict over that city. Muhammad kept the place his march had been sent to gain.',
    },
    secondary: {
      cause: 'A long quarrel had stood between Muhammad and Mecca when he chose, at the opening of 630, to settle it by going there in person. The Muslim host went with its leader. This was not a message sent ahead, nor a raid that turned aside. The object of the movement was the city itself, and the season of the movement is the start of that year. Everything later hangs on that choice to march.',
      what: 'Possession changed inside the same year. Muhammad’s host arrived, and Mecca became his. The capture is the whole of the action: a city taken by the man who had led the march, in 630. No further town is needed to name the result, because the result is the city. What the year records is that transfer of Mecca into his hands.',
      consequence: 'The quarrel that had kept Muhammad outside Mecca did not survive the capture. He held the city the march had aimed at, and the conflict over it was finished. The political gain of 630 is that possession, not a later war in some other country. Mecca, once his, closed the struggle that the march had been raised to end.',
    },
    university: {
      cause: 'The campaign belongs to the opening of 630 and to a decision taken by Muhammad himself. Mecca was the city at issue. Rather than leave the quarrel to proxies, he put himself at the head of the Muslim host and made the city the destination. A march with that destination is the cause. The year is early 630, when the movement is placed, and the leader is the same man the host followed. Nothing in the cause depends on a battle fought somewhere else, or on a deputy sent in his place.',
      what: 'Arrival and possession are the same report. The host reached Mecca, the city passed to Muhammad, and the advance stopped there. 630 is the year of that passage. The action reads as a taking of the city by the leader who had brought the force, not as a passing blow that left the place in other hands. Mecca is both the scene and the prize. The military fact is the transfer of the city during that year.',
      consequence: 'With the city in his hands, the conflict that had defined his relations with Mecca was over. The consequence is local and final at once: the place he had marched against was his, and the quarrel attached to it did not continue. 630 is remembered for that change of possession. Wider campaigns after the capture belong to later seasons. The result that stands on its own is Muhammad holding Mecca, and the end of the struggle over the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Conquest_of_Mecca', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Early in 630, Muhammad guided Muslim troops toward Mecca. He personally led the expedition.",
    what: "Mecca surrendered without prolonged resistance. Muhammad gained control of the city that year.",
    consequence: "Capture of Mecca settled their long struggle. Muhammad secured lasting authority over the city.",
  },
};

export const saintClair911: EraEvent = {
  id: 'saint_clair_911',
  date: '0911',
  precision: 'year',
  title: 'Rollo and Charles make terms at Saint-Clair-sur-Epte',
  kind: 'treaty',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Vikings'],
  figures: ['rollo', 'charles_the_simple'],
  note: 'The treaty page calls him Charles III, king of West Francia, and the first duke of Normandy, and it dates a Viking settlement at Rouen to 900, before the grant. A narrative of the raids calls him Charles the Simple, has the two men meet and sign at Saint-Clair-sur-Epte, and has Rollo marry the king’s daughter. A chronology writes Charles III (the Simple), the Duchy of the Northmen, baptism as Robert, and the vassal bond, and it does not name the meeting-town. The ducal title, the marriage, and the year 900 stay out of the retelling. Baptism as Robert is kept because the treaty page and the chronology both give it.',
  mapNote: 'Saint-Clair-sur-Epte, where Rollo and Charles the Simple made their treaty in 911.',
  levels: {
    primary: {
      cause: 'In 911 King Charles III, called the Simple, met the Viking leader Rollo to settle the raids by a grant of land.',
      what: 'At Saint-Clair-sur-Epte they made a treaty. Rollo received land that became Normandy and gave Charles his loyalty.',
      consequence: 'Rollo’s new land was Normandy, and he accepted Christianity. The Viking leader was now the king’s man.',
    },
    secondary: {
      cause: 'Raids from the north had worn at the West Frankish coast when Charles III, called the Simple, chose talk instead of another campaign. In 911 he dealt with Rollo, a Viking leader who already held ground by the Seine. The king’s aim was a bargain: land, in return for an end to attacks and for service. Saint-Clair-sur-Epte is where that bargain was made. The cause is the decision to buy peace by a grant.',
      what: 'The two men met and signed. The treaty of Saint-Clair-sur-Epte, in 911, gave Rollo territory that came to be called Normandy, a duchy of the Northmen. In return he pledged allegiance to Charles and agreed to keep the peace. He also accepted Christianity, and in baptism took the name Robert. The act is a grant and an oath, not a field fought over for a day.',
      consequence: 'Normandy, as a duchy under Rollo, is what the grant left behind. Charles had a vassal where he had faced raiders, and Rollo had a recognised land and a Christian name. The settlement of 911 did not invent a kingdom over all of Gaul. It fixed one Viking leader, at Saint-Clair-sur-Epte, as the king’s man on the lower Seine.',
    },
    university: {
      cause: 'By 911 the West Frankish answer to northern raiding had worn thin, and Charles III, called the Simple, tried a different instrument. He treated with Rollo, the Viking leader whose men sat on the Seine, and he offered land rather than another season of pursuit. The meeting that sealed the offer is the treaty named for Saint-Clair-sur-Epte. The cause is therefore political: a king buying quiet on a coast he could not clear, from a leader strong enough to be worth the price. The year is 911, and the place of the bargain is that town.',
      what: 'What was signed was a grant with conditions. Rollo received territory that the age came to call Normandy, the duchy of the Northmen, and he gave Charles allegiance, with a promise to keep other raiders off the river. Baptism belonged to the same settlement. He accepted Christianity and took the baptismal name Robert. Saint-Clair-sur-Epte is the town of the signing. The content is land, loyalty, and a change of religion, recorded as one accord in 911.',
      consequence: 'The coast that had been a raiding ground became a duchy with Rollo at its head and Charles as his lord. Normandy is the name that stuck to the land. The Viking leader who had been an enemy left the treaty as a vassal and a Christian, baptised Robert. Nothing in the accord handed Charles the whole of the north. It did hand him a sworn holder of the lower Seine, and it handed Rollo a country. That double result is the meaning of 911 at Saint-Clair-sur-Epte.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Treaty_of_Saint-Clair-sur-Epte', publisher: 'Wikipedia' },
    { url: 'https://www.thecollector.com/viking-raids-northern-france-duchy-normandy/', publisher: 'TheCollector' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Tired of constant Norse attacks, France’s ruler offered territory. He arranged peace talks with Rollo in 911.",
    what: "Both sides sealed an agreement at Saint-Clair-sur-Epte. Rollo promised faithfulness in exchange for future Normandy.",
    consequence: "Rollo adopted Christianity and ruled Normandy. The former raider now served the French king.",
  },
};

export const rollo: EraFigure = {
  id: 'rollo',
  name: 'Rollo',
  role: 'ruler',
  country: 'Normandy',
  allegiance: 'Franks',
  note: 'The treaty page gives a baptismal name Robert, after Robert, count of Paris, and calls Rollo the first duke. The raid narrative says he was born in Denmark or Norway, married Charles’s daughter, and fortified Rouen. The chronology gives the baptismal name Robert and the vassal bond, and it spells the king Charles III (the Simple). Birthplace, the marriage, and the ducal title stay out of the life. The baptismal name is kept.',
  story: 'The raider pledged allegiance and received baptism. He held the duchy of the Northmen as Robert.',
  bio: {
    primary: 'Rollo was a Viking leader. In 911, at Saint-Clair-sur-Epte, he took land from King Charles III, called the Simple, land that became Normandy. He gave the king his loyalty and accepted Christianity.',
    secondary: 'Rollo is the Viking leader who, in 911, treated with Charles III, called the Simple, at Saint-Clair-sur-Epte. The king ceded him territory that came to be known as Normandy, the duchy of the Northmen. Rollo pledged allegiance, promised peace, and accepted Christianity, taking at baptism the name Robert. The life they share is that bargain: a raider become the king’s vassal, holding Normandy from 911.',
    university: 'Rollo stands here as the Viking leader of the 911 settlement, not as a duke invented by a later title and not as a man with a settled birthplace. At Saint-Clair-sur-Epte he dealt with Charles III, called the Simple, and received the land that became Normandy. Allegiance to the king, and baptism into Christianity under the name Robert, belong to the same accord. What the life keeps is the leader who stopped being only a raider on the Seine and became Charles’s sworn holder of that duchy in 911.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Treaty_of_Saint-Clair-sur-Epte', publisher: 'Wikipedia' },
    { url: 'https://www.thecollector.com/viking-raids-northern-france-duchy-normandy/', publisher: 'TheCollector' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const hughCapet987: EraEvent = {
  id: 'hugh_capet_987',
  date: '0987',
  precision: 'year',
  title: 'Hugh Capet becomes king of the Franks',
  kind: 'succession',
  fronts: ['france_and_low_countries'],
  countries: ['France'],
  figures: ['hugh_capet'],
  note: 'The royal life dates a crowning on 1 June 987 at Noyon and another on 3 July 987 at Paris, and it says he was elected successor of Louis V. The Catholic Encyclopedia crowns him at Noyon on 3 July 987. The chronology gives the year 987, the death of Louis V, the last Carolingian king of the West Franks, and Hugh Capet as the first Capetian king of France, without a town or a day. The days are not shared, so the year alone is kept. Paris is named only in the life, so it is not a second point.',
  mapNote: 'Noyon, where Hugh Capet was crowned king of the Franks in 987.',
  levels: {
    primary: {
      cause: 'In 987 Louis V, the last Carolingian king of the West Franks, died, and the crown passed on.',
      what: 'Hugh Capet succeeded him. He became king of the Franks in 987, the first king of the Capetian line.',
      consequence: 'Carolingian kingship in the west ended with Louis V. Hugh Capet’s accession in 987 opened the Capetian line.',
    },
    secondary: {
      cause: 'The West Frankish crown was still Carolingian when 987 opened, and it was worn by Louis V. His death in that year left the kingship empty. Hugh Capet was the man who followed. The cause of the change is that death, not a battle fought to seize a town. A dynasty that had held the Franks reached its last king, and the year of the vacancy is 987.',
      what: 'Hugh Capet became king of the Franks in 987, following Louis V. The death and the accession belong to the same year. He is the first of the Capetian kings, founder of that royal house. The act is a succession: one king died, and Hugh wore the crown. Who followed whom is the whole of the event.',
      consequence: 'The Carolingian line of West Frankish kings stopped at Louis V. From 987 the king was Hugh Capet, and the house that took the crown was the Capetian house. The political result is a new dynasty on the same throne, not a conquest of a fresh country. France had a different royal family because Louis had died and Hugh had succeeded.',
    },
    university: {
      cause: 'West Frankish kingship in 987 was still a Carolingian inheritance, and Louis V was the last man to hold it in that line. His death is what opened the throne. Hugh Capet did not have to conquer a foreign realm to become king. He followed a king who had died. The cause is therefore a vacancy at the top of the Frankish kingdom, dated to 987, and a successor ready to fill it. Dynastic exhaustion, not a siege, is the setting.',
      what: 'The accession itself is plain. Hugh Capet succeeded Louis V and became king of the Franks in 987. He counts as the first Capetian king, the founder of the third royal house of the Franks. The act is a succession in that year: Louis dead, Hugh king, and a new line begun under Hugh’s name. The content is that name on the throne after the last Carolingian.',
      consequence: 'Carolingian rule over the West Franks ended when Louis V died and Hugh Capet took the crown. The Capetian house, which he founded, is the dynasty that follows. The consequence for the kingdom is a change of family on the throne in 987, with Hugh as its first king. Later Capetian reigns are a sequel. The result that belongs to this year is the ending of the old line and the start of the new one under Hugh.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hugh_Capet', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
    { url: 'https://www.newadvent.org/cathen/07515c.htm', publisher: 'Catholic Encyclopedia' },
  ],
  story: {
    cause: "Louis V, final Carolingian ruler of West Francia, died in 987. Nobles needed a new monarch.",
    what: "Hugh Capet took the Frankish throne that year. He launched the famous Capetian royal dynasty.",
    consequence: "Carolingian rule vanished from western Francia. Hugh Capet’s 987 accession began a new royal dynasty.",
  },
};

export const hughCapet: EraFigure = {
  id: 'hugh_capet',
  name: 'Hugh Capet',
  role: 'ruler',
  country: 'France',
  allegiance: 'France',
  note: 'The royal life adds a birth about 941, a death on 24 October 996, a father Hugh the Great, and crownings at Noyon and Paris. The chronology has the death of Louis V and the succession in 987, and calls Hugh the first Capetian king of France. The birth, the death-day, the father, and the churches stay out of the life.',
  story: 'He took the Frankish crown in 987 after Louis V died. The western Carolingian line ended, and his house began.',
  bio: {
    primary: 'Hugh Capet became king of the Franks in 987, when Louis V, the last Carolingian king of the West Franks, died. Hugh was the first king of the Capetian line.',
    secondary: 'Hugh Capet is the man who followed Louis V in 987. Louis was the last Carolingian king of the West Franks, and his death left the crown to Hugh. Hugh became king of the Franks and the first of the Capetian kings, founder of that royal house. The life they share is the accession of 987, not a birth year or a later reign.',
    university: 'The Frankish throne changed hands in 987. Louis V’s death ended the older dynasty’s hold on the West Frankish kingdom, and Hugh Capet was the successor who took it. His reign opens the Capetian dynasty, so the king of that year is also the start of a new royal family. Kinship before the crown, and the churches of any rite, are not this life. It is the successor who received the kingdom when the Carolingian holder died.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hugh_Capet', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};


export const siegeOfParis845: EraEvent = {
  id: 'siege_of_paris_845',
  date: '0845',
  precision: 'year',
  title: 'Vikings sack Paris',
  kind: 'siege',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Vikings'],
  figures: [],
  note: 'The siege narrative dates a start to 28 or 29 March, names a chieftain Reginherus, possibly the saga figure Ragnar, gives 120 ships, and says Charles the Bald paid 7,000 livres before the raiders withdrew. The chronology records only that Vikings, called Norsemen, sacked Paris in 845. The day, the chieftain, the ships, the ransom, and the king stay out of the year.',
  mapNote: 'Paris, the city Vikings, also called Norsemen, sacked in 845.',
  levels: {
    primary: {
      cause: 'In 845 Viking raiders, also called Norsemen, struck Paris and sacked the city in the course of that raid.',
      what: 'The sack of Paris is the event of 845. Norsemen took the city, and the Viking attack ended with Paris in their hands for the raid.',
      consequence: 'Paris stood sacked after the raid. Viking force had entered the city in 845, and the Norsemen had carried the sack through.',
    },
    secondary: {
      cause: 'During 845 a band of Norse warriors fell on the town of Paris and seized it. Those warriors are the Vikings of the year, and the notice of the sack also gives them the name Norsemen. The action is local and urban. The town itself was the object of the attack, and the seizure of Paris is what that year records. Norsemen and Vikings are the raiders, and the sack is their deed in the city.',
      what: 'Seizure took the form of a sack. Paris was plundered once the attackers were inside, and the town passed under them for the raid. Viking strength, named also as Norsemen, was spent on the city rather than on an empty field outside it. By the end of 845 the sack had been carried through, and Paris was a city that had been taken and stripped.',
      consequence: 'The outcome is a plundered town. Paris in 845 had undergone a Norse sack, and the raiders had completed the taking. The year stands for that blow to the city. Viking success at Paris is the result, with Norsemen holding the town for the attack and the sack finished.',
    },
    university: {
      cause: 'The attack remembered for 845 is a Viking sack of Paris, carried out by raiders whom the year also calls Norsemen. Its weight lies in the target. They struck the city. Urban seizure is the character of the event: warriors entered Paris and the sack followed. The report that fixes this year names the town itself as the place taken. Paris is therefore both scene and prize, and 845 is the date of that taking.',
      what: 'What the year contains is the sack. Norsemen plundered Paris, and the city passed into the hands of the Viking force for the length of the raid. The action reads as occupation joined to pillage, a town stripped because the attackers had got inside it. No field battle outside the walls is required to name the event. The military fact is the seizure of Paris in 845, completed as a sack by the same Norse warriors the year calls Vikings.',
      consequence: 'Once the sack was finished, Paris had been plundered and the raid had done its work. The consequence is the condition of the city after Norsemen took it in 845: a town that had suffered a Viking sack. The attackers’ success is local to that raid. Paris is the place the success marks, and the year is the date attached to the blow. Later seasons of war at the same city are another story. This result stands on the sack alone.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Paris_(845)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Norse sea raiders sailed inland toward Paris in 845. Their warbands targeted the wealthy Frankish settlement.",
    what: "Vikings broke into Paris and looted it thoroughly. Raiders controlled the city throughout their 845 assault.",
    consequence: "Paris lay plundered after the Norsemen departed. The 845 attack showed Viking reach deep inland.",
  },
};

export const siegeOfConstantinople941: EraEvent = {
  id: 'siege_of_constantinople_941',
  date: '0941',
  precision: 'year',
  title: 'Igor attacks Constantinople',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Rus'],
  figures: ['igor_of_kiev'],
  note: 'The chronology calls him Duke of Kiev and says a second attempt in 944 failed as well. The war page calls him Igor of Kiev, places the fighting at Constantinople, equates that city with modern Istanbul, and treats a further offensive in 944 as a success that ended in a treaty. Greek fire, a landing in Bithynia, the month of May, and counted ships are in the war page only. The year kept here is the defeated attack of 941.',
  mapNote: 'Constantinople, where Igor of Kiev’s fleet was defeated in a naval attack in 941.',
  levels: {
    primary: {
      cause: 'In 941 Igor of Kiev launched a naval attack on the city of Constantinople.',
      what: 'Greek forces defeated his fleet. The naval assault on Constantinople was driven off in 941, and the attack failed.',
      consequence: 'Constantinople was not taken. Igor’s fleet had been beaten, and the city remained beyond the raiders in 941.',
    },
    secondary: {
      cause: 'The sea attack of 941 was Igor’s. He ruled from Kiev, and he sent a fleet against Constantinople. The offensive was naval, directed at that city, and it belongs to 941. Greeks held the place he attacked, and the ships he launched were the instrument of the assault.',
      what: 'Defenders met the fleet and beat it. The ships were driven off, and the naval attack failed to break into Constantinople. Igor’s assault ended as a repulse. Greeks defeated the force he brought to the city in 941, and the fighting did not hand him the city he had come to take.',
      consequence: 'Constantinople remained untaken when the fleet had been turned back. The failure of 941 belongs to Igor: a naval offensive defeated, and the city still holding. The Greeks kept Constantinople. His attack had been repulsed, and the year closed on that defeat at the city.',
    },
    university: {
      cause: 'Command of the offensive sits with Igor of Kiev. In 941 he launched ships against Constantinople, and the attack was a naval one aimed at the city. The cause is that decision to strike Constantinople from the water, with a fleet as the weapon and the year 941 as the season. Kiev marks the ruler who sent the force. Constantinople marks the city he meant to reach. The season of the assault is 941, and the weapon is the fleet he launched.',
      what: 'The fleet was defeated. Greeks drove the ships off, and the naval assault on Constantinople failed. Igor did not take the city. The engagement of 941 is a repulse before the city he had attacked, a beating of the force he had brought by sea. Defenders held. The action is the failure of that assault. What the year shows is a fleet turned back from Constantinople.',
      consequence: 'The political result is a city that stayed in Greek hands. Constantinople was not conquered in 941, and Igor’s naval attack ended in defeat. The city he had assailed stayed out of his hands. A beaten fleet is the military residue of the year. His rule at Kiev continued without this prize. The consequence that stands alone is the failed assault and an untaken Constantinople.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(941)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Prince Igor of Kiev sailed warships toward Constantinople in 941. He aimed to raid Byzantium’s capital.",
    what: "Greek sailors smashed Igor’s invading boats. Defenders repelled the sea assault during 941.",
    consequence: "Constantinople stayed safe behind its walls. Igor’s shattered raiders failed to capture the city.",
  },
};

export const igorOfKiev: EraFigure = {
  id: 'igor_of_kiev',
  name: 'Igor',
  role: 'ruler',
  country: 'Kiev',
  allegiance: 'Rus',
  note: 'The chronology styles him Duke of Kiev. The war page styles him Igor of Kiev. A second voyage in 944 is a failure in the chronology and a success that ended in a treaty on the war page, so the life omits it.',
  bio: {
    primary: 'Igor of Kiev led the naval attack on Constantinople in 941. The Greeks defeated his fleet, and the city was not taken.',
    secondary: 'Igor of Kiev commanded the fleet that attacked Constantinople in 941. He is the ruler behind that naval offensive, and the Greeks defeated the ships he had sent. The assault did not take the city. His part in the year is the launch of the attack and the failure that followed, when the defenders drove his fleet away from Constantinople.',
    university: 'Igor stands as the Kievan ruler who sent a fleet against Constantinople in 941 and did not take it. The attack was naval. Greeks defeated the ships, and the city stayed untaken. His life, on the points the year repeats, is command of that failed assault: he launched the offensive, the defenders drove the fleet off, and Constantinople remained beyond him. The life is that command, that defeat, and the city he did not take.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(941)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const arnulfRome896: EraEvent = {
  id: 'arnulf_rome_896',
  date: '0896',
  precision: 'year',
  title: 'Arnulf is crowned emperor in Rome',
  kind: 'succession',
  fronts: ['italy'],
  countries: ['East Francia'],
  figures: ['arnulf_of_carinthia'],
  note: 'The royal life dates the crowning to 22 February 896 and calls the title emperor, conferred in Rome after he invaded Italy again. The chronology calls him Arnulf of Germany, says he captured Rome, and styles the title Holy Roman Emperor. The day, the capture, and the words Holy Roman stay out of the year.',
  mapNote: 'Rome, where Pope Formosus crowned Arnulf emperor in 896.',
  levels: {
    primary: {
      cause: 'In 896 Arnulf invaded Italy and reached Rome, where an imperial crowning awaited him.',
      what: 'Pope Formosus crowned Arnulf emperor in the city of Rome during 896, after the invasion of Italy.',
      consequence: 'Arnulf held the imperial title from that crowning. Rome in 896 was where Pope Formosus made him emperor.',
    },
    secondary: {
      cause: 'Arnulf brought an invasion of Italy to Rome in 896. The road ended in the city, and the act the year records there is an imperial crowning. Pope Formosus was the pope who performed it. Italy was the land he entered, and Rome was the city at the end of that invasion.',
      what: 'The rite took place in Rome. Pope Formosus crowned Arnulf emperor in 896, inside the city the invasion had reached. The man who had entered Italy received the imperial title from the pope there. The act is a crowning, and the setting is Rome in that year.',
      consequence: 'From the crowning, Arnulf was emperor. The title was conferred in Rome in 896, by Pope Formosus. An Italian invasion had produced an imperial rank. The political result is that new dignity, fixed to the city and to the year of the rite.',
    },
    university: {
      cause: 'The imperial crowning of 896 grew out of an invasion of Italy. Arnulf entered that country and the road brought him to Rome. The cause is the arrival in the city where the pope could crown him. Pope Formosus is the bishop attached to the rite. Rome is the setting the year requires. The event is Arnulf’s Italian campaign reaching Rome in 896, with the crowning as its point.',
      what: 'On the ground of that arrival, Pope Formosus crowned Arnulf emperor. The ceremony belongs to 896 and to Rome. The man who had invaded Italy stood in the city as the person the pope crowned. The date is the year of the rite. Rome is the city of the act. The content is the grant of the imperial title to Arnulf by Pope Formosus. The bishop performed that crowning inside the city.',
      consequence: 'From that rite Arnulf held the empire. The crowning in Rome in 896, at the hands of Pope Formosus, is what added the higher title. He had entered Italy as an invader. He stood, after the ceremony, as emperor. The political result is that rank, tied to this city and this year. The dignity and the place are the consequence. Rome in that year is where the new rank began.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Arnulf_of_Carinthia',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Arnulf marched an army into Italy in 896. He pushed on to Rome seeking an imperial crown.",
    what: "Following his Italian campaign, Arnulf entered Rome. Pope Formosus blessed him as emperor there in 896.",
    consequence: "Arnulf gained the lofty imperial rank. His 896 ceremony in Rome confirmed his new status.",
  },
};

export const battleOfSiffin657: EraEvent = {
  id: 'battle_of_siffin_657',
  date: '0657',
  precision: 'year',
  title: 'Ali and Mu’awiya fight at Siffin',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Rashidun Caliphate', 'Syria'],
  figures: ['ali_ibn_abi_talib', 'muawiya'],
  note: 'The battle page dates the fighting to 26–28 July 657 and sets Siffin at Tell Abu Hureyra, near Raqqa in Syria, on the Euphrates. The survey dates a full battle to the middle of summer 657, after a spring crisis, and sets the field near Raqqa in Iraq. It also gives hosts of about fifty thousand, and it has the judges deny the caliphate to both men, a finding Ali then rejected. July, the tell, the river, the country, and those strengths stay out of the year.',
  mapNote: 'Siffin, near the city of Raqqa, where Ali and Mu’awiya fought in 657 until the quarrel passed to arbitration.',
  levels: {
    primary: {
      cause: 'In 657 the caliph Ali and Mu’awiya brought hostile armies to Siffin, near Raqqa, and stood ready to fight.',
      what: 'Mu’awiya’s Syrians demanded arbitration while the battle was still undecided. Ali accepted, and the soldiers stopped.',
      consequence: 'Siffin produced no victor on the ground. The quarrel of 657 left the field and passed to arbitration.',
    },
    secondary: {
      cause: 'Syrian defiance of Ali hardened into a pitched engagement during 657. The ground was Siffin, beside the town of Raqqa. Skirmishes swelled into a general action, and the Syrian side then asked that judges, rather than a final charge, settle who should rule.',
      what: 'That demand halted the killing. Ali consented to arbitration, so the engagement closed with both leaders still alive and no crown awarded by the sword. Men who had come to blows at Siffin handed their dispute to appointed judges, and the immediate slaughter ceased.',
      consequence: 'Nothing on that ground crowned a single master. The question Ali and Mu’awiya carried to Siffin in 657 went out of the soldiers’ hands. Arbitration, not a fallen commander, was the ending the armies accepted, and the year closed without a battlefield king.',
    },
    university: {
      cause: 'A crisis over who should rule set Mu’awiya’s Syrian camp against Ali. In 657 the collision took its name from Siffin, a site beside Raqqa. What began as a refusal to accept the caliph became an armed meeting of two hosts on that ground. Allegiance had split, and each party answered with a formed body of troops rather than with letters alone. The neighbourhood of Raqqa thus held a confrontation that politics had failed to prevent.',
      what: 'Combat did not run on until one leader lay dead. The Syrian contingent called the dispute away from weapons and into arbitration, and Ali agreed to that procedure, closing the engagement. The shift from fighting to judgement is the military fact of the day: a battle interrupted so that others might decide the right to rule. The charge stopped when the call for arbitration overtook the fighting, and the hosts accepted a pause instead of fighting on to a finish.',
      consequence: 'The interrupted clash left no corpse as proof of victory and no diadem conferred by force of arms. Siffin in 657 ended when arbitration replaced the charge, and the right to rule remained a question for judges rather than a prize seized on the spot. The armies departed an unfinished decision. Authority stayed contested once the weapons had been lowered, and the year closed on a proceeding instead of a massacre.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Siffin',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Caliph Ali and Mu’awiya assembled rival troops near Raqqa. Both sides faced off at Siffin in 657.",
    what: "Before either side won, Mu’awiya’s Syrians proposed peaceful talks. Ali agreed, halting the combat.",
    consequence: "Neither leader claimed battlefield triumph. Their dispute moved from weapons to formal negotiation.",
  },
};

export const muawiya: EraFigure = {
  id: 'muawiya',
  name: 'Mu’awiya',
  role: 'commander',
  country: 'Syria',
  allegiance: 'Syria',
  note: 'The battle page calls him the Umayyad governor of Syria. The survey calls him the threat from the Umayyads and later an unofficial caliph in Damascus after Ali rejected the judges. The governorship, Damascus, and that later rank stay out of the life.',
  story: 'Syrian troops under him faced Ali at Siffin in 657. Talks near Raqqa came before a field death.',
  bio: {
    primary: 'Mu’awiya commanded the Syrians who faced the caliph Ali at Siffin, near Raqqa, in 657. He pressed the fight into arbitration before a victor was slain on the field.',
    secondary: 'Mu’awiya led the Syrian host at Siffin in 657, near Raqqa, opposite Ali. While the action was unfinished he insisted on arbitration, and the caliph consented. His part that year is the command of those Syrians and the insistence that judges take the quarrel.',
    university: 'Command of the Syrian army at Siffin belongs to Mu’awiya. The meeting with Ali in 657, beside Raqqa, is his battle. He is the man who moved an open fight into arbitration, and Ali’s agreement ended the killing. Ranks he gathered afterwards, and any verdict announced later, lie outside this life. It keeps the general who brought Syria’s soldiers to Siffin and would not let the sword finish the argument.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Siffin',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const sackOfRome846: EraEvent = {
  id: 'sack_of_rome_846',
  date: '0846',
  precision: 'year',
  title: 'Saracens sack St Peter’s in Rome',
  kind: 'invasion',
  fronts: ['italy'],
  countries: ['Rome', 'Saracens'],
  figures: [],
  note: 'The raid page says the attackers plundered the outskirts, also sacked St Paul’s-Outside-the-Walls, and were kept out of the city itself by the Aurelian Walls. The chronology says they stripped gold and silver from the Basilica of St Peter and names them Saracens. The walls, the second basilica, and the metals stay out of the year.',
  mapNote: 'Rome, where Saracen raiders sacked the Basilica of St Peter in 846.',
  levels: {
    primary: {
      cause: 'In 846 Saracen raiders attacked Rome, the city that held the great shrine of St Peter.',
      what: 'During that attack the raiders sacked the Basilica of St Peter and plundered the holy place.',
      consequence: 'The Basilica of St Peter stood sacked after the raid of 846. Rome had suffered a Saracen blow against that shrine.',
    },
    secondary: {
      cause: 'The year 846 brought a Saracen assault on Rome. Christian shrines were the aim of the raid, and the Basilica of St Peter stood among the buildings the attackers struck and plundered in the course of it, a holy place robbed during the attack on the city.',
      what: 'Plunder at St Peter’s is the deed. Saracen raiders sacked that basilica while Rome endured the assault of 846. The shrine itself, rather than a distant empty frontier, was what they fell upon and robbed, and the church was left stripped by the raid.',
      consequence: 'When the raiders had finished, the Basilica of St Peter lay sacked. The Saracen attack of 846 left that famous church plundered, and the city carried the wound of a strike against its greatest shrine, a loss set at the centre of Rome.',
    },
    university: {
      cause: 'Rome in 846 was the object of a Saracen raid. The attackers fell upon Christian sanctuaries, and the Basilica of St Peter was a principal victim of the plunder. The event is an assault on a holy city, dated to that single year, with the church as its prize. No frontier skirmish at a far river is required to name it. The blow landed on the urban shrine that pilgrims knew as St Peter’s.',
      what: 'What the raiders did at the basilica was sack it. St Peter’s was plundered in the course of the 846 attack, a desecration of a major shrine during a strike on Rome. The military content of the year is that sack, carried through by Saracens against the church. Treasure and reverence alike were violated when the building was robbed, and the raid’s work was the spoliation of that sanctuary.',
      consequence: 'The shrine did not escape. St Peter’s basilica ended the raid plundered, and the Saracen assault of 846 stands as a blow against Rome’s holiest church. Later work to shelter the Vatican is another season. This result is the sack alone, a despoiled basilica and a city that had endured the outrage. The year keeps that wounded church, not a subsequent wall or a later pope.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Sack_of_Rome_(846)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Saracen attackers descended upon Rome in 846. They aimed for St Peter’s famous Christian shrine.",
    what: "Raiders stormed St Peter’s Basilica during the assault. They stripped treasures from the sacred church.",
    consequence: "St Peter’s Basilica lay looted after 846. Rome reeled from this shocking raid on its shrine.",
  },
};

export const anLushanChangan755: EraEvent = {
  id: 'an_lushan_changan_755',
  date: '0755',
  precision: 'year',
  title: 'An Lushan marches on Chang’an',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Tang dynasty'],
  figures: ['an_lushan'],
  note: 'The rebellion page dates a start on 16 December 755, a march out of Fanyang, and the capture of Chang’an in July 756, after the emperor fled to Sichuan. It equates Chang’an with modern Xi’an. The chronology dates 755–756, calls An Lu-shan military governor of three north-western provinces, has him proclaim himself emperor, and names the fleeing emperor Hsüng-tsung. The day, Fanyang, the capture, the proclamation, and Sichuan stay out of the march.',
  mapNote: 'Chang’an, the Tang capital now called Xi’an, which An Lushan marched against in 755.',
  levels: {
    primary: {
      cause: 'In 755 An Lushan marched his soldiers toward Chang’an, the capital of the Tang.',
      what: 'During 755 and 756 the emperor fled as that army pressed on Chang’an, the seat of Tang power.',
      consequence: 'An Lushan was assassinated before the rising ended. The war opened by his march on Chang’an in 755 lasted until 763.',
    },
    secondary: {
      cause: 'A Tang general, An Lushan, turned his soldiers toward the imperial capital in 755. The city was Chang’an. Through 755 and 756 that advance was the blow aimed at the court, and the sovereign left the capital while the movement was under way.',
      what: 'Flight, not a parade of submission, was the court’s answer. The emperor departed as An Lushan’s host pressed toward Chang’an. The capital he abandoned was the target of the march, and the rising did not stop when the ruler had gone.',
      consequence: 'An Lushan did not live to see the war’s end. He was assassinated while the rising continued, and the conflict that began with the march on Chang’an ran on until 763. The capital had been the point of the advance, and the emperor’s departure marked the crisis of those years.',
    },
    university: {
      cause: 'The Tang realm in 755 faced a march by An Lushan against its capital, Chang’an. He led soldiers toward that city, and the movement belongs to 755 and 756. The cause of the crisis is that armed approach to the seat of the dynasty, not a foreign invasion from beyond China. A serving commander turned his host inward, and the capital became the object of the campaign he opened that year.',
      what: 'The sovereign fled while the advance developed. Chang’an remained the city the army was moving against, and the emperor’s departure is the fact joined to the march. No peaceful handover of the palace is claimed. The action is an armed pressure on the capital and a ruler who left it. Flight and approach happened together: the court abandoned the city as the rebel host drew on toward it.',
      consequence: 'Assassination removed An Lushan before the disorders ceased. The rising that opened with the march on Chang’an in 755 continued until 763. What those years retain is a capital under threat, a fugitive emperor, a rebel leader killed during the war, and a conflict that outlasted him. The dynasty survived the man who had marched on its capital, but only after a struggle that filled the years through 763.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/An_Lushan_Rebellion',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://www.encyclopedia.com/places/asia/chinese-political-geography/xian',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Rebel commander An Lushan led troops against Chang’an. His revolt threatened Tang rule in 755.",
    what: "As rebel forces closed in, China’s emperor escaped. Chang’an faced fierce pressure across 755 and 756.",
    consequence: "Assassins killed An Lushan before peace returned. Still, the devastating conflict raged until 763.",
  },
};

export const anLushan: EraFigure = {
  id: 'an_lushan',
  name: 'An Lushan',
  role: 'commander',
  country: 'Tang dynasty',
  allegiance: 'An Lushan',
  note: 'The rebellion page makes him jiedushi of Taiyuan and has his own son among those who killed him. The chronology makes him governor of three frontier provinces and has his own men assassinate him in 757. The office, the killer, and 757 stay out of the life.',
  story: 'The Tang seat emptied in 755 as its emperor fled. Murder took him, yet unrest lasted until 763.',
  bio: {
    primary: 'An Lushan marched on the Tang capital Chang’an in 755, and the emperor fled. He was assassinated while the rising he began continued until 763.',
    secondary: 'An Lushan is the Tang general who, in 755, led soldiers toward Chang’an. The emperor left the capital during 755 and 756 as that advance developed. An Lushan was assassinated before the war ended, and the rising ran on until 763. The life is that march, that flight, and his death during a conflict that outlasted him.',
    university: 'An Lushan stands as the commander who turned an army on Chang’an, capital of the Tang, in 755. The sovereign fled while the movement of 755 and 756 pressed toward the city. Assassination cut An Lushan down before the disorders ended, yet the rising continued until 763. Offices he held on the frontier, and the name of the killer, are not this life. It is the man who marched on the capital, outlived by the war he opened.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/An_Lushan_Rebellion',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://www.encyclopedia.com/places/asia/chinese-political-geography/xian',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const battleOfArdabil730: EraEvent = {
  id: 'battle_of_ardabil_730',
  date: '0730',
  precision: 'year',
  title: 'Khazars defeat an Arab army at Ardabil',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Khazars', 'Arabs'],
  figures: [],
  note: 'The battle page dates the fighting from 7 December 730, names Barjik and al-Jarrah ibn Abdallah, calls the beaten army Umayyad, and has the Khazars sack Ardabil and reach Mosul. The chronology calls the beaten side an Arab army, gives the fight three days, and then has the Khazars conquer Azerbaijan, Armenia, and northern Iraq. The December day, those two names, the Umayyad label, the sack, Mosul, and Armenia stay out of the year.',
  mapNote: 'Ardabil, where a Khazar host defeated an Arab army in 730 after three days of fighting.',
  levels: {
    primary: {
      cause: 'In 730 a Khazar host and an Arab army met at Ardabil and fought across three days.',
      what: 'The Khazars broke that Arab army on the field. Ardabil was a Khazar victory.',
      consequence: 'After the victory the Khazars pushed into Azerbaijan and on into northern Iraq.',
    },
    secondary: {
      cause: 'During 730 a Khazar host stood against an Arab army at the city of Ardabil. The struggle was not over in a morning. It filled three days, and the city, rather than an unnamed stretch of road, is where the fighting belongs. The Arab force had come into that country, and the Khazar side met it there in a pitched battle that gives the year its name.',
      what: 'By the end of those three days the Arab army was broken. The Khazar host remained in possession of the field at Ardabil, and the success was plainly theirs. The fight does not read as a stalemate or as a withdrawal by the side that had answered the Arab advance. Ardabil saw a decided Khazar success against the soldiers who had stood to meet them.',
      consequence: 'Victory did not remain inside the city. From Ardabil the Khazars carried the war into Azerbaijan and onward into northern Iraq, so the result of the three days reached lands the Arab army could no longer defend. The year 730 holds that sequence together: battle at the city, then a Khazar advance beyond it.',
    },
    university: {
      cause: 'The engagement of 730 is fixed at Ardabil, where a Khazar host and an Arab army chose to fight. Duration is part of the cause of its fame: the contest lasted three days, long enough that neither side could treat it as a skirmish. No second town is required to explain why the armies met, because the city itself is the place the battle takes its name from. What opened the year, on this ground, was the decision to settle the quarrel by arms at Ardabil.',
      what: 'Across those three days the Arab army was destroyed and the Khazar host kept the field. The action is a defeat, not a pause and not a bargain. Ardabil is the scene of that destruction. When the fighting stopped, the Arab side no longer had an army on that ground, and the Khazar victory was complete. The military content of 730 is that finished battle, fought at the city and decided for the Khazars.',
      consequence: 'From the city the victors moved on. Azerbaijan lay in their path, and northern Iraq beyond it, so the gain of Ardabil was a wider advance and not a trophy left on one field. The Arab army that had fought there could not bar that road. 730 therefore closes on two linked facts: a Khazar victory at Ardabil after three days, and the spread of that victory into Azerbaijan and northern Iraq.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Ardabil',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Khazar warriors confronted Arab soldiers near Ardabil in 730. Brutal fighting stretched across three full days.",
    what: "Khazar fighters smashed through Arab lines. They claimed a major triumph at Ardabil.",
    consequence: "Victorious Khazars marched deep into Azerbaijan. Their troops even advanced into northern Iraq.",
  },
};


export const councilOfNicaea787: EraEvent = {
  id: 'council_of_nicaea_787',
  date: '0787',
  precision: 'year',
  title: 'Irene’s council at Nicaea restores icons',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire'],
  figures: ['irene'],
  note: 'The council page assembles the meeting in 787 at Nicaea, equates that city with present-day İznik in Bursa, and names Constantine VI beside Irene, with Tarasios presiding. It also names Leo III and the Council of Hieria. The chronology dates 787, names Empress Irene as the person who brought the council about, and says icons may be revered and venerated but not worshipped. Constantine, Tarasios, Leo III, Hieria, and the refusal of worship stay out of the year. The İslâm Ansiklopedisi calls İznik the Turkish form of Nikaia and records that the city hosted the seventh ecumenical council in 787. The chronology does not use the modern name, so the year keeps Nicaea.',
  mapNote: 'İznik, the town where Nicaea stood, and where Irene’s council in 787 restored the veneration of icons.',
  levels: {
    primary: {
      cause: 'In 787 Empress Irene brought a council to Nicaea to settle whether Byzantine churches might venerate icons.',
      what: 'The council restored the veneration of icons. Holy images were received back into the churches.',
      consequence: 'After 787, Byzantine churches could venerate icons again, by the decision taken at Nicaea.',
    },
    secondary: {
      cause: 'Empress Irene caused a council to meet at Nicaea in 787 because the place of icons in Byzantine churches had still to be judged. The gathering was hers to bring about. Nicaea, not some other city, was the seat of that judgement, and the year is the year of the meeting. The question before the bishops was whether holy images might be venerated once more.',
      what: 'The council answered by restoring veneration. Icons were to be honoured in the churches again, and the suppression that had kept them out was lifted at Nicaea. 787 is the date of that restoration. What the meeting did was to put holy images back into the churches of the empire, under Irene’s summons.',
      consequence: 'Churches that had been without icons could show them and venerate them after the council rose. The decision taken at Nicaea in 787 is the turning of that policy. Irene’s gathering did not leave the question open. Veneration of icons, restored by the council, is the change the year keeps, and Nicaea is the city where it was made.',
    },
    university: {
      cause: 'The meeting of 787 belongs to Empress Irene and to the city of Nicaea. She brought the council into being so that the Byzantine church could judge the veneration of icons. The cause is that summons and that place. No army is required to explain the year: a ruler called the bishops to Nicaea, and the subject they were to decide was whether holy images might be honoured in the churches. The year, the empress, and the city are the whole of the cause.',
      what: 'The council restored veneration. Icons, kept out of the churches, were received again, and the act of honouring them was approved at Nicaea. 787 is the year of the approval. The work of the meeting was a ruling on images, given in the city Irene had chosen. What stands as the act itself is the return of icons to veneration in Byzantine churches.',
      consequence: 'Once the council had spoken, Byzantine churches were free to venerate icons. The policy that had excluded the images gave way at Nicaea in 787, and the restoration is the result Irene’s gathering produced. Later quarrels over images belong to other years. This year ends with the council’s decision in force: holy images might be venerated, and the city of Nicaea is where that leave was given.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Second_Council_of_Nicaea',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://islamansiklopedisi.org.tr/iznik',
      publisher: 'TDV İslâm Ansiklopedisi',
    },
  ],
  story: {
    cause: "Byzantine believers argued fiercely over religious paintings. Empress Irene gathered church leaders at Nicaea in 787.",
    what: "Bishops voted to bring back sacred icons. Worshippers welcomed holy pictures into churches once more.",
    consequence: "Following the Nicaea ruling, icon devotion returned. Byzantine congregations honoured sacred images again after 787.",
  },
};

export const irene: EraFigure = {
  id: 'irene',
  name: 'Irene',
  role: 'ruler',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'The council page and the chronology name Empress Irene as the person who brought the council of 787 at Nicaea, and the İslâm Ansiklopedisi records her initiative behind that meeting. The chronology alone gives her regency from 780, a forced retirement in 790, the blinding of Constantine VI in 797, and her deposition in 802. Those later scenes stay out of the life.',
  bio: {
    primary: 'Irene was the Byzantine empress who summoned the council that met at Nicaea in 787. The bishops restored the veneration of icons.',
    secondary: 'Holy images had been kept out of Byzantine churches when Irene used her authority to call the bishops together. Nicaea was the city of that gathering in 787, and the ruling put icons back into the churches as objects of honour. The life is that summons and that restoration. Later struggles over the throne are a different story.',
    university: 'Irene stands as the ruler who reopened the question of icons for the Byzantine church. In 787 she caused a council to sit at Nicaea, and the meeting decided that holy images might be venerated again. What the life keeps is that decision and the empress who obtained it. Years of regency, a forced withdrawal, and harm to her son belong to other seasons of her reign. The council is the act that defines her: a sovereign who brought bishops to Nicaea and left the churches free to honour icons once the session had closed.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Second_Council_of_Nicaea',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const alfredLondon886: EraEvent = {
  id: 'alfred_london_886',
  date: '0886',
  precision: 'year',
  title: 'Alfred takes London',
  kind: 'invasion',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['alfred_of_wessex'],
  note: 'The royal life says that in 886 Alfred began to style himself King of the Anglo-Saxons after reoccupying London from the Vikings. The chronology says that after he repelled a Danish invasion of Kent in 885 he captured London and was acknowledged as king of all England south of the Danelaw. The new style, the Vikings, Kent, 885, and the Danelaw stay out of the year.',
  mapNote: 'London, the city Alfred captured in 886.',
  levels: {
    primary: {
      cause: 'In 886 Alfred set himself to take London, and the city was the prize of that year.',
      what: 'London passed to Alfred. He captured the city during 886 and held it.',
      consequence: 'The taking of London in 886 left the city in Alfred’s hands. That capture is the year’s result.',
    },
    secondary: {
      cause: 'Alfred’s business in 886 was the city of London. He moved to possess it, and the year is dated by that aim. No other town has to be named before the action makes sense, because London itself was what he went to gain. The cause is a king turning his strength on the city, in that single year, with possession of London as the point of the effort.',
      what: 'Possession changed inside 886. Alfred captured London, and the city was his. The action is that capture, not a raid that passed on and left the place to someone else. When the year is described, the deed in it is his taking of London. The city changed hands, and the man who took it was Alfred.',
      consequence: 'London remained with Alfred after the capture. 886 is remembered for that holding of the city, which the effort of the year had been raised to secure. The result is local and plain: the city he had set out to take was in his hands. The capture achieved the possession he had sought.',
    },
    university: {
      cause: 'The year 886 has its centre in Alfred’s design upon London. He made the city his object, and the effort of the year was to take it. A king moving to take London is the shape of the cause, and the date does not stretch beyond that year. London is both the destination and the reason the year is marked. The cause stops at his decision to possess it.',
      what: 'Alfred captured London in 886. The transfer of the city is the action, complete in that year, and it is told as a taking rather than as a visit. He held what he had come to take. No second city shares the report. What the year records is that London passed into Alfred’s hands during 886 and stayed there as his.',
      consequence: 'With London in his possession, the aim of 886 was reached. The city he had moved against was his, and the capture did not have to be repeated for the year to count. What remains is a king holding London because he had taken it. The consequence is that possession, dated to 886, and it stands without a later title or a war fought somewhere else.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Alfred_the_Great',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "King Alfred targeted London as his major goal. He moved to capture the city in 886.",
    what: "Alfred’s forces seized London during 886. His troops secured the town and defended it.",
    consequence: "London remained firmly under Alfred’s control. Taking the city stood as his key achievement of 886.",
  },
};

export const battleOfEllendun825: EraEvent = {
  id: 'battle_of_ellendun_825',
  date: '0825',
  precision: 'year',
  title: 'Ecgberht defeats Mercia at Ellendun',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Wessex', 'Mercia'],
  figures: ['ecgberht'],
  note: 'Wikipedia dates the battle to September 825 and names Beornwulf of Mercia. It calls the ground the Battle of Wroughton, places it near Swindon in Wiltshire, and says the exact site has not been determined. The Oxford Companion entry dates it to 825 and places it just south of Swindon near the modern village of Wroughton. The year and the Wessex victory are shared; the alternative sites remain disputed.',
  mapNote: 'Wroughton, south of Swindon, the traditional site of Ecgberht’s victory over Mercia in 825.',
  levels: {
    primary: {
      cause: 'In 825 Ecgberht, also called Egbert, king of Wessex, met the king of Mercia at Ellendun, also called Ellendune.',
      what: 'The West Saxon host defeated that Mercian king. Their success is the Battle of Ellendun.',
      consequence: 'Mercia’s dominance was destroyed. The victory of 825 left Wessex the kingdom that had broken it.',
    },
    secondary: {
      cause: 'For years the kings of Mercia had pressed their neighbours, and Wessex was one of the kingdoms living under that pressure. In 825 the pressure became a battle. Ecgberht, also called Egbert, brought the West Saxon army against the king who then ruled Mercia. The meeting-place is Ellendun, written also as Ellendune. Nothing smaller than a fight between those two kingdoms explains why the year is remembered. The field’s name is the battle’s name, and the rulers on it were the king of Wessex and the king of Mercia.',
      what: 'The Mercian king lost the field. Ecgberht’s soldiers won, and the encounter is called the Battle of Ellendun. Defeat, rather than a struggle left undecided, is what the day contains. The West Saxons kept the success, and Mercia’s ruler was the man who had been beaten. The year 825 is dated by that result. A clear West Saxon success against the Mercian king is the whole of the fighting.',
      consequence: 'Once the Mercian king had been beaten, the dominance Mercia had exercised was destroyed. Wessex under Ecgberht came out of the battle as the kingdom whose army had done the breaking. The political change is that collapse of an older superiority. What 825 hands on is a West Saxon victory that ended Mercia’s dominance, with Ellendun as the field where the change was made.',
    },
    university: {
      cause: 'The engagement of 825 belongs to a long contest between Mercia and Wessex. Ecgberht, also called Egbert, was the king in Wessex when he faced the king of Mercia. Their armies met at Ellendun, a name also spelled Ellendune. The cause of the meeting is that contest for supremacy, brought at last onto open ground. No invader from outside the Anglo-Saxon kingdoms is required to explain the year. Two neighbouring rulers chose battle, and the place of their choice is the ground that gives the fight its name. The year opens on that decision to settle mastery by arms.',
      what: 'On that ground the West Saxon army defeated the Mercian king. The action is a victory for Ecgberht and a loss for Mercia, and it is known as the Battle of Ellendun. The fighting decided the day rather than leaving the rivals still matched when the armies drew apart. When it ended, the Mercian ruler had been beaten and the West Saxons held the success. The military content of 825 is that finished defeat. The name of the field and the name of the victory are one name, and the beaten side is Mercia.',
      consequence: 'The defeat destroyed Mercia’s dominance. Wessex, led by Ecgberht, left the field as the kingdom that had broken a neighbour’s hold. What 825 keeps is that political reversal, a West Saxon victory standing where Mercian supremacy had stood. The battle is remembered at Ellendun, and the end of Mercia’s dominance is the result the year carries forward. Later lists of subject realms are a sequel. The consequence that belongs with the fighting itself is the collapse of the power Mercia had wielded.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Ellendun',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/ellendun-battle',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "King Egbert of Wessex marched against Mercia’s ruler. Rival Saxon armies clashed at Ellendune in 825.",
    what: "West Saxon warriors crushed the Mercian army. Chroniclers called this clash the Battle of Ellendun.",
    consequence: "Mercia lost its grip over English kingdoms. Wessex rose as the dominant power after 825.",
  },
};

export const cluny910: EraEvent = {
  id: 'cluny_910',
  date: '0910',
  precision: 'year',
  title: 'William founds the abbey of Cluny',
  kind: 'diplomacy',
  fronts: ['france_and_low_countries'],
  countries: ['Aquitaine'],
  figures: ['william_i_aquitaine'],
  note: 'The abbey page calls him William I, Duke of Aquitaine, adds the epithet the Pious and the title Count of Auvergne, and names Berno as first abbot under Pope Sergius III. The chronology says he donates land to found the Benedictine abbey of Cluny in France. The epithet, Auvergne, Berno, and Sergius stay out of the year.',
  mapNote: 'Cluny, in France, where Duke William I of Aquitaine founded a Benedictine abbey in 910.',
  levels: {
    primary: {
      cause: 'In 910 Duke William I of Aquitaine founded a Benedictine abbey at Cluny in France.',
      what: 'The new house followed the Benedictine rule. Cluny, in France, was the place William chose for it.',
      consequence: 'From 910 Cluny stood as that Benedictine abbey. Duke William I of Aquitaine was the man who had founded it.',
    },
    secondary: {
      cause: 'Duke William I of Aquitaine used the year 910 to plant a monastery on his own land in France. The place he chose is Cluny. The house was to live by the Benedictine rule, so the foundation was an abbey of that order rather than a church of some other kind. A duke setting monks on his estate is the shape of the cause. The year, the man, and the French town are enough to explain why Cluny begins when it does.',
      what: 'Cluny received its abbey in 910. William, duke of Aquitaine, was the founder, and the monks were Benedictine. The act is a foundation, not a battle and not a treaty signed between kings. France is the country of the new house. What the year records is that an abbey came into being at Cluny because the duke established it there under the Benedictine rule.',
      consequence: 'After the foundation, Cluny in France was a Benedictine abbey with Duke William I of Aquitaine as its founder. The result of 910 is that house, standing where he had placed it. No later reform has to be added before the year counts. The abbey he established is the change the year keeps, and Cluny is the town that holds it.',
    },
    university: {
      cause: 'The foundation of 910 belongs to Duke William I of Aquitaine and to the town of Cluny in France. He established a Benedictine abbey there, and the cause is that decision to set a monastic house on his land. No army explains the year. A ruler of Aquitaine chose Cluny, chose the Benedictine rule for the monks, and made the abbey his foundation. The year, the duke, and the town are the whole of the cause. What opened 910, on this ground, was his will to found that house.',
      what: 'The abbey was founded at Cluny in 910, and the order of its life was Benedictine. Duke William I of Aquitaine is the founder both the year and the place require. The work of the year is the making of the monastery, not a campaign and not a council. France holds the town. What stands as the act itself is the arrival of a Benedictine abbey at Cluny by the duke’s foundation, dated to that single year.',
      consequence: 'Once the abbey stood, Cluny was a Benedictine house founded by Duke William I of Aquitaine. The policy of a battlefield is not the result here. The result is a monastery in France that began in 910 because he founded it. Later fame of the congregation belongs to other years. This year ends with the abbey in being, the duke as founder, and Cluny as the town where the Benedictine life he established had its seat.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Cluny_Abbey',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Aquitaine’s ruler wanted to establish a religious house. He selected Cluny in 910 for his new monastery.",
    what: "Monks at Cluny lived by the Benedictine rule. William established this religious community there.",
    consequence: "Cluny operated as a Benedictine monastery starting in 910. Duke William’s foundation endured in France.",
  },
};

export const williamIAquitaine: EraFigure = {
  id: 'william_i_aquitaine',
  name: 'William I of Aquitaine',
  role: 'ruler',
  country: 'Aquitaine',
  allegiance: 'Aquitaine',
  note: 'The abbey page calls him the Pious and Count of Auvergne, and names Berno and Pope Sergius III. The chronology calls him Duke William I of Aquitaine and says he donates land for the abbey. The epithet, Auvergne, Berno, and Sergius stay out of the life.',
  bio: {
    primary: 'Duke William I of Aquitaine founded the Benedictine abbey of Cluny in France in 910.',
    secondary: 'William I is the duke of Aquitaine who, in 910, established a Benedictine abbey at Cluny in France. The life is that foundation. He chose the town, he chose the Benedictine rule for the house, and the abbey dates from his act in that year. No campaign is attached to him here. What remains is the ruler who planted a monastery on his land and left Cluny as a Benedictine abbey.',
    university: 'Duke William I of Aquitaine stands as the founder of the abbey at Cluny. In 910 he established a Benedictine house in that French town, and the life does not reach past the foundation. Monks under the Benedictine rule are the community he set there. Titles beyond the ducal name, and the names of the first abbot and of any pope, are not this life. It is the man who, in 910, made Cluny the seat of the abbey he founded in France.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Cluny_Abbey',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const luoyang762: EraEvent = {
  id: 'luoyang_762',
  date: '0762',
  precision: 'year',
  title: 'The eastern capital at Luoyang is taken',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Tang dynasty'],
  figures: [],
  note: 'The rebellion page says that in the winter of 762 Tang forces retook the eastern capital Luoyang for the second time, and earlier in that campaign it names Huige allies beside the Tang. The chronology dates 762–763 and says Uighur Turks sacked the eastern capital at Loyang while attacking Chinese rebel forces. Winter, the second taking, the Tang name, the Huige allies, and the Uighur sack stay out of the year.',
  mapNote: 'Luoyang, also called Loyang, the eastern capital of China taken by force in 762.',
  levels: {
    primary: {
      cause: 'In 762 the eastern capital of China, called Luoyang and also Loyang, was the city an army came to take.',
      what: 'The capital was taken by force. Luoyang passed out of the hands that had been holding it.',
      consequence: 'The eastern capital had been seized. 762 is the year of that taking of Luoyang, also called Loyang.',
    },
    secondary: {
      cause: 'China’s eastern capital stood at a city written Luoyang and also Loyang. In 762 that city was the object of a forcible taking, during the war then being fought inside China. The cause is the decision to seize the capital, not a raid on an unnamed fort. No other town has to be named before the action makes sense, because the eastern capital itself was what the year turned on. The struggle inside the country had reached the seat of power in the east.',
      what: 'Possession of the eastern capital changed in 762. The city was taken by force, and Luoyang, also called Loyang, was the place that changed hands. The action is a seizure of the capital, not a parade and not a peaceful entry. When the year is described, the deed in it is that taking. The eastern capital passed to the side that had come against it, and the name of the city is the name of the event.',
      consequence: 'With the eastern capital taken, the aim of the blow in 762 was reached. Luoyang, also written Loyang, was no longer in the hands that had held it at the start of the seizure. The result is local and plain: the capital had been taken by force. What the year keeps is that loss of the city, dated to 762, inside the war China was then fighting.',
    },
    university: {
      cause: 'The year 762 has its centre in the eastern capital of China. The city is Luoyang, a name also written Loyang, and the effort of the year was to take it by force. A capital under armed seizure is the shape of the cause, and the date does not stretch past that year for the taking itself. Luoyang is both the destination and the reason the year is marked. The cause stops at the armed approach to the eastern seat and at the fact that the city was the prize. Internal war in China is the setting, and the capital in the east is the point of it.',
      what: 'Luoyang was taken by force in 762. The transfer of the eastern capital is the action, complete in that year, and it is told as a seizure rather than as a surrender arranged in quiet. The city, also called Loyang, changed hands because it was taken. No second city shares the report of the taking. What the year records is that the eastern capital passed by force during 762. The military content is that finished seizure of the city that served as China’s capital in the east.',
      consequence: 'Once the eastern capital had been taken, the blow of 762 had done what it was raised to do. Luoyang, also called Loyang, was in new hands, and the seizure did not have to be renamed before the year could count. What remains is a capital lost to force in the course of China’s internal war. The consequence is that possession, dated to 762. The eastern seat had been taken, and the city that bore the names Luoyang and Loyang is where the loss fell.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/An_Lushan_Rebellion',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Armies targeted China’s eastern capital, Luoyang, in 762. Defenders braced for a major assault.",
    what: "Attacking troops stormed Luoyang, also known as Loyang. They wrested control from its defenders.",
    consequence: "Luoyang changed rulers during 762. Losing the eastern capital shook existing control.",
  },
};

export const battleOfHafrsfjord872: EraEvent = {
  id: 'battle_of_hafrsfjord_872',
  date: '0872',
  precision: 'year',
  title: 'Harold I defeats his rivals at Hafrsfjord',
  kind: 'battle',
  fronts: ['scandinavia'],
  countries: ['Norway'],
  figures: ['harold_i'],
  note: 'The battle page calls the fight a naval battle in Hafrsfjord in Rogaland, sometime between 872 and 900, and says the year 872 is a later estimate. It names Harald Fairhair, also King Harald I, and says he proclaimed himself the first king of the Norwegians. It adds that many scholars treat unification as a long process rather than one battle. The chronology dates 872, calls him King Harold I, and says he consolidates control of Norway by defeating his rivals at the Battle of Hafrsfjord. The span to 900, the naval label, Rogaland, Fairhair, the proclamation, and the scholarly caution stay out of the year.',
  mapNote: 'Hafrsfjord, where Harold I, also called Harald, defeated his rivals in 872.',
  levels: {
    primary: {
      cause: 'Rival rulers still shared Norway in 872. Harold I, also called Harald, met them in battle at Hafrsfjord.',
      what: 'Harold’s followers won at Hafrsfjord. The rivals who had come against him were beaten there.',
      consequence: 'The victory left Harold with a firmer hold on Norway. Hafrsfjord is the battle named for that gain in 872.',
    },
    secondary: {
      cause: 'Local chiefs still kept separate followings when Harold, known also as Harald, chose to meet his rivals at Hafrsfjord. Chroniclers set that meeting in 872. The struggle lay inside Norway, the land he meant to bring under a firmer hold, and the fjord was where those rivals faced him. Defeating them there was how he pressed his control of the country.',
      what: 'Harold’s party carried the fighting. Chiefs who opposed him lost the encounter, and the day took the name Battle of Hafrsfjord. What followed was defeat, not a truce left hanging. The man who had sought the clash came off the water as the winner, and the year records his success.',
      consequence: 'Once those chiefs had been beaten, Harold’s command in Norway reached further than it had before the clash. The change kept for 872 is that wider command, with Hafrsfjord as its battle. Norway under Harold was more nearly under one ruler than it had been when the chiefs still stood against him.',
    },
    university: {
      cause: 'Sole command among the Norse is what 872 puts at stake. Harold I, also named Harald, confronted leaders who still governed their own districts and who would not give up that freedom without fighting. The water of the meeting is Hafrsfjord. The cause is a ruler set on replacing several commands with his own, and a fjord where that aim was tested. The name of the water and the date given for the meeting locate the decision. The leaders of those districts brought their forces to Hafrsfjord to resist him, and he met them there.',
      what: 'The fighting produced a clear defeat. At Hafrsfjord Harold’s force overcame the chiefs drawn up against him, and the encounter has been known ever since by the water’s name. Nothing in the day reads as a drawn bargain. Those who opposed him were beaten, and he left as the victor. The military content of 872 is that completed beating, given on the fjord and given to Harold, also named Harald. He was the victor on that water, and the year is the year of the beating.',
      consequence: 'Authority inside Norway shifted towards the winner. Harold came away from Hafrsfjord able to press one rule where several district leaders had stood. The year 872 keeps that shift, and the fjord’s name keeps its place. Open resistance on that water had failed, and his command was larger because it had failed. Norway after the battle was not the Norway of equal chiefs that had entered it. The gain is his enlarged authority, won in the fight and dated to that year.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Hafrsfjord',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Competing chieftains divided Norway into separate lands in 872. King Harald confronted his challengers at Hafrsfjord.",
    what: "Harald’s warriors routed the opposing leaders at Hafrsfjord. His challengers suffered a crushing defeat.",
    consequence: "Triumph in 872 strengthened Harald’s grip across Norway. Hafrsfjord marked a turning point for his kingdom.",
  },
};

export const haroldI: EraFigure = {
  id: 'harold_i',
  name: 'Harold I',
  role: 'ruler',
  country: 'Norway',
  allegiance: 'Norway',
  note: 'The battle page calls him Harald Fairhair and King Harald I, and says he proclaimed himself the first king of the Norwegians after Hafrsfjord. The chronology calls him King Harold I and says the battle let him consolidate control of Norway. Fairhair and the proclamation stay out of the life.',
  story: "A second spelling is Harald. Hafrsfjord in 872 left him firmer control of the northern kingdom.",
  bio: {
    primary: 'Harold I, also called Harald, defeated his rivals at Hafrsfjord in 872 and left with a stronger hold on Norway.',
    secondary: 'Harold I is the ruler, also called Harald, who in 872 broke the chiefs opposed to him at Hafrsfjord. The life is that victory and the wider command in Norway which it brought him. He forced the meeting, he won it, and the year dates the success. The fjord is where the rivals faced him, and the country he strengthened is Norway. What remains is the man who turned a clash with those chiefs into his own stronger rule.',
    university: 'Harold I stands as the man who forced a decision at Hafrsfjord and won it. In 872 he defeated leaders who still kept separate districts, and the victory enlarged his authority in Norway. He is also called Harald. The life stops at that battle and at the stronger rule which followed. It does not draw a later map of provinces. He is the ruler who made that fjord the place where divided power in Norway gave ground to a single command, dated to 872 and remembered with the water’s name.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Hafrsfjord',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const kiev882: EraEvent = {
  id: 'kiev_882',
  date: '0882',
  precision: 'year',
  title: 'Oleg takes Kiev',
  kind: 'siege',
  fronts: ['eastern_europe'],
  countries: ['Rus'],
  figures: ['oleg_of_kiev'],
  note: 'The prince’s life dates the seizure to 881–882, names an earlier taking of Smolensk, and says Oleg tricked and slew Askold and Dir before setting himself up as prince in Kiev. It also calls him Oleg the Wise and a Varangian. The chronology dates 882, calls him the Rus king Oleg, successor of Rurik, and says he captured Kiev and made the town his capital. Smolensk, Askold, Dir, the ruse, the byname, and the opening year 881 stay out of the year.',
  mapNote: 'Kiev, the town Oleg captured in 882 and made his capital.',
  levels: {
    primary: {
      cause: 'In 882 Oleg, a Rus ruler who had succeeded Rurik, set out to take the town of Kiev.',
      what: 'Oleg captured Kiev and made himself prince there. The taking of the town belongs to 882.',
      consequence: 'Kiev became the capital of the Rus ruler who had taken it. From 882 the town was Oleg’s seat.',
    },
    secondary: {
      cause: 'Rurik’s successor among the Rus was Oleg, and in 882 his aim was the town of Kiev. He did not arrive as a visitor hoping for shelter. He arrived in order to possess the place and to rule from it. The year holds that design, and Kiev is the prize the design required. A capital taken, rather than a camp left behind, is the shape of the cause.',
      what: 'Kiev fell to Oleg in 882. He captured the town and established himself as its prince, so the action is a seizure of a city rather than a passing raid. The Rus ruler who had succeeded Rurik was the man in possession when the year closed on that town. Capture, and the princely seat that followed it, are the whole of the deed.',
      consequence: 'With Kiev in his hands, Oleg made the town his capital. The result of 882 is that new seat, not a wandering camp. Rus power now had a town it could call its centre, and the man who had taken it was the ruler there. What the year keeps is the capture and the capital founded upon it.',
    },
    university: {
      cause: 'The year 882 belongs to a change of seat among the Rus. Oleg, already the successor of Rurik, turned towards Kiev and treated that town as the place from which rule should be exercised. The cause is not a border skirmish and not a pilgrimage. It is the decision of a Rus ruler to possess a city and to make possession the basis of his government. Kiev is both the destination and the reason the year is marked. No second city has to be named before the aim is clear. The aim is the town, and the man who wanted it was Oleg.',
      what: 'Oleg captured Kiev in 882 and set himself up as prince in the town he had taken. The transfer is a seizure, complete in that year, and it is told as a capture rather than as a peaceful entry arranged in quiet. When the year is described, the deed in it is that taking. The Rus ruler who had followed Rurik was the prince of Kiev because he had captured it. The military content is that finished seizure of the town, dated to 882 and tied to his name.',
      consequence: 'Once the town had been taken, Oleg made Kiev his capital, and the blow of 882 had done what it was raised to do. Rus government had a fixed seat, and the man who held it was the ruler who had seized the place. Later wars along the river are a sequel. The consequence that belongs with the capture itself is the new capital and the prince installed in it. Kiev, from that year, was Oleg’s town, and the Rus realm he headed had its centre there.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Oleg_of_Novgorod',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Following Rurik, Rus leader Oleg marched south in 882. He aimed to seize control of Kiev.",
    what: "Oleg seized the settlement and became Kiev’s prince. His takeover succeeded during 882.",
    consequence: "Kiev turned into Oleg’s royal capital. He governed his Rus realm from there starting in 882.",
  },
};

export const olegOfKiev: EraFigure = {
  id: 'oleg_of_kiev',
  name: 'Oleg',
  role: 'ruler',
  country: 'Rus',
  allegiance: 'Rus',
  note: 'The prince’s life calls him Oleg the Wise, a Varangian, and dates the Kiev seizure to 881–882 after Smolensk. The chronology calls him the Rus king Oleg, successor of Rurik, and dates the capture to 882. The byname, Smolensk, and the opening year 881 stay out of the life.',
  bio: {
    primary: 'Oleg, a Rus ruler who succeeded Rurik, captured Kiev in 882 and made that town his capital.',
    secondary: 'Oleg is the Rus ruler who, having succeeded Rurik, took Kiev in 882 and made the town his capital. The life is that capture and the seat he founded on it. He came to possess the city, he held it as prince, and the year dates the change. No earlier northern residence is required for the life. What remains is the man who turned Kiev into the capital of his rule.',
    university: 'Oleg stands as the Rus ruler, successor of Rurik, whose capture of Kiev in 882 gave his government a capital. He seized the town and set himself up as its prince, and the life does not reach past that taking and that seat. A patronymic, a byname, and any town he passed on the way are not this life. It is the man who, in 882, made Kiev the place from which he ruled, and who is remembered as the prince that capture installed.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Oleg_of_Novgorod',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const hamburg808: EraEvent = {
  id: 'hamburg_808',
  date: '0808',
  precision: 'year',
  title: 'Charlemagne raises a fortress at Hamburg',
  kind: 'diplomacy',
  fronts: ['german_lands'],
  countries: ['Franks'],
  figures: ['charlemagne'],
  note: 'The city history says that in 808 Charlemagne ordered a castle built against Slavic and Viking intrusions, and that his son Louis built it in 810. It names the fortress Hammaburg and says the city was named after the castle. The chronology says Charlemagne founds a fortress on the Elbe in 808 and that the citadel becomes the town of Hamburg. Louis, the year 810, Hammaburg, the Vikings, and the Elbe stay out of the year.',
  mapNote: 'Hamburg, where Charlemagne had a fortress raised against the Slavs in 808.',
  levels: {
    primary: {
      cause: 'In 808 Charlemagne had a fortress raised at Hamburg, as a defence against the Slavs.',
      what: 'The fortress was set up at Hamburg in that year. Charlemagne was the ruler who provided for the work.',
      consequence: 'From 808 Hamburg held the fortress he had raised. The town and that castle belong to the same year.',
    },
    secondary: {
      cause: 'Slavic pressure gave 808 its military task for Charlemagne. He had a fortress raised at Hamburg so that the town would stand against that danger. The cause is his decision to plant a castle there in that year. A ruler, the Slavs he meant to resist, and the town of Hamburg are what the year contains. The fortress was his answer to them.',
      what: 'Hamburg received its fortress in 808 because Charlemagne had it raised. The work was a castle against the Slavs, not a church and not a treaty. What the year records is the appearance of that fortress, with Hamburg as the place and Charlemagne as the man who caused it to be built. The town is the site of the work, and the year is the year of the building.',
      consequence: 'After 808 the fortress stood at Hamburg, and the town was marked by the castle Charlemagne had raised against the Slavs. The result is local and plain: a strongpoint existed where he had planted it. What this year keeps is the fortress in the town, dated to 808, and the ruler who had it raised. The castle and the town are the joint result.',
    },
    university: {
      cause: 'The foundation of 808 belongs to Charlemagne and to the town of Hamburg. Slavic neighbours pressed his lands, and he answered by having a fortress raised at that town. The cause is that decision: a ruler, the Slavs he meant to resist, and a town chosen to hold a castle. What opened 808 was his will to plant a strongpoint at Hamburg against them. The year, the man, and the town are the whole of the cause. Hamburg is where the fortress was to stand, and Charlemagne is the man who had it raised.',
      what: 'The fortress was raised at Hamburg in 808, and Charlemagne is the man who had it raised. The work of the year is the making of that castle. The town holds the strongpoint. What stands as the act itself is the arrival of a fortress at Hamburg by his provision, dated to that single year, and aimed at the Slavic danger. A church or a market charter would be a different act. The act kept for 808 is the castle he had raised in the town.',
      consequence: 'Once the fortress stood, Hamburg was a town marked by the castle Charlemagne had raised in 808 against the Slavs. The result is that strongpoint, not a new empire and not a treaty line. Later trade and later walls belong to other years. This year ends with the fortress in being, the ruler as the man who had provided for it, and Hamburg as the town where the defence he established had its seat. The Slavs were the danger the castle was meant to meet, and the town was where it stood.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/History_of_Hamburg',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Charlemagne wanted northern defences against Slavic neighbours. He ordered a stronghold built at Hamburg in 808.",
    what: "Workers constructed the new castle during 808. Charlemagne funded and directed the fortification project.",
    consequence: "Hamburg grew beside that 808 stronghold. Both the settlement and its castle shared the same beginning.",
  },
};

export const battleOfOstia849: EraEvent = {
  id: 'battle_of_ostia_849',
  date: '0849',
  precision: 'year',
  title: 'Muslim raiders defeated at Ostia',
  kind: 'battle',
  fronts: ['italy', 'mediterranean'],
  countries: ['Italy', 'Muslims'],
  figures: [],
  note: "The battle page dates 849 and says another attack towards Rome led to the Battle of Ostia. It names Caesar, son of Sergius I of Naples, in command off Ostia, and it names Pope Leo IV and a storm. The chronology dates 849, calls the fight the Battle of Ostia, and says Muslim raiders were defeated by a fleet and army from united Italian seaport cities led by the Duke of Naples. Caesar, the pope, the storm, the fleet, and the ducal title stay out of the year, which keeps Naples and the Italian victory at Ostia.",
  mapNote: "Ostia, where Muslim raiders were defeated in 849 by an Italian force with Naples at its head.",
  levels: {
    primary: {
      cause: "In 849 Muslim raiders were met at Ostia. An Italian force, with Naples at its head, stood against them there.",
      what: "The fight at Ostia went against the Muslim raiders. The Italian force, with Naples at its head, won the battle.",
      consequence: "The raid failed at Ostia in 849. Naples and the Italian force had beaten the Muslim attack.",
    },
    secondary: {
      cause: "Italy in 849 had to answer Muslim raiders, and the answer gathered at Ostia. Naples stood at the head of the Italian force that met them. The cause is that meeting: raiders who had come in aggression, an Italian body of men under Naples, and the place Ostia where the two sides closed. The year holds the decision to fight there rather than to leave the raiders unopposed along the shore.",
      what: "Ostia became a defeat for the Muslim raiders. The Italian force, Naples at its head, carried the day and did not let the attack break through. What 849 records is a won battle, not a landing left standing, and the name of the fight is the Battle of Ostia. The men who had sailed out with Naples were the winners.",
      consequence: "Once the raiders had lost at Ostia, Italy could count 849 as a year the attack failed. Naples had led the force that beat them. The result is plain: a Muslim raid was stopped, and the Italian side that had gone out to meet it was the side left with the victory at that place.",
    },
    university: {
      cause: "The engagement belongs to a year when Muslim raiders tested Italy and found a collected reply. Towns did not wait apart. They gathered a force, and the city that directed it was Naples. The place where that force met the incoming raid is Ostia. The cause is the decision to fight together, under Naples, against those raiders in 849, at the spot the battle name still carries. No further town is required to see why the sides closed.",
      what: "Combat at Ostia ended as a clear loss for the Muslim raiders. The Italian force, Naples supplying its head, was the side that prevailed. No foothold is what the year leaves behind. The military content is that finished beating, given at Ostia and given to the men Naples had led. The fight has kept the name Battle of Ostia, and 849 is its date. That name stays with the battle.",
      consequence: "The shore stayed with the Italian side that had fought. A Muslim raid was turned back at Ostia, and 849 keeps the date of the check. Naples stands as the city that had headed the winning force. The consequence that belongs with the battle itself is the failed raid and the Italian victory at Ostia. Later building elsewhere is another year. This year ends with the raiders beaten.",
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Ostia',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Muslim raiders approached Ostia’s coast in 849. Italian defenders led by Naples gathered to block them.",
    what: "Neapolitan and Italian fighters clashed with the attackers. Defenders drove back the raiders at Ostia.",
    consequence: "The 849 raid collapsed outside Rome’s port. Naples and its allies successfully defended the shore.",
  },
};

export const treatyOfOrihuela713: EraEvent = {
  id: 'treaty_of_orihuela_713',
  date: '0713',
  precision: 'year',
  title: 'A treaty is signed at Orihuela',
  kind: 'treaty',
  fronts: ['iberia'],
  countries: ['Muslims', 'Visigoths'],
  figures: [],
  note: "The treaty page dates 713, places the accord in the city of Orihuela in the Iberian Peninsula, and names Abd al-Aziz and the Visigoth Theodemir. It also lists further towns in the south of Spain. The chronology dates 713, names Orihuela in Spain, and says a treaty between Muslim invaders and Visigoth defenders was signed. It adds that Christians and Jews kept property and religion, paid fairer taxes, and retained local leadership. The personal names, the further towns, and those terms stay out of the year.",
  mapNote: "Orihuela, in Spain, where Muslim invaders and Visigoth defenders signed a treaty in 713.",
  levels: {
    primary: {
      cause: "Muslim invaders had entered Spain. In 713 they and the Visigoth defenders of Orihuela signed a treaty there.",
      what: "The agreement made at Orihuela in 713 bound the Muslim newcomers and the Visigoth defenders of that Spanish town.",
      consequence: "Orihuela, in Spain, had a treaty from 713. Muslim invaders and Visigoth defenders had settled the town by that accord.",
    },
    secondary: {
      cause: "Southern Spain in 713 was no longer only a Visigoth field. Muslim armies had come in, and at Orihuela the defenders of the town chose a written peace rather than a further fight. The cause is that choice: invaders who had arrived, Visigoth holders of the place, and a town in Spain where they agreed to sign.",
      what: "What was signed is the treaty of Orihuela. The year is 713. Muslim invaders and the Visigoth defenders of the town put their agreement into an accord in Spain. The act is a pact, not a siege left open and not a battle told as the main deed. Orihuela is the city of the signing.",
      consequence: "After the signing, Orihuela stood as a Spanish town governed by a treaty between Muslim invaders and Visigoth defenders. The result of 713 is that accord. Later arguments about houses and payments are not required for the outcome. What the year keeps is a peace made in the town.",
    },
    university: {
      cause: "The pact of 713 sits where conquest met a town that still had Visigoth defenders. Muslim invaders were already in Spain, and Orihuela was the place they dealt with those defenders by agreement instead of by a continued assault. The cause is political: newcomers strong enough to demand terms, and local holders who answered with a treaty. No second city has to be named before the aim is clear. The aim is Orihuela, and the year of the bargain is 713.",
      what: "The instrument itself is a treaty signed at Orihuela. Muslim invaders and Visigoth defenders are the parties, Spain is the country, and 713 is the date. Nothing in the record turns the day into a pitched battle or a crowning. The content is the accord: a written settlement made in that town between the invaders and the defenders who still held it. Orihuela is where the document belongs.",
      consequence: "Once the treaty existed, Orihuela was a town in Spain whose relation to the Muslim invaders had been fixed with the Visigoth defenders. The consequence of 713 is that settlement, not a catalogue of every later due. The town remained the place of the bargain, and the two sides remained the parties to it. What lasts from the year is the peace they signed there.",
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Treaty_of_Orihuela',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Muslim armies pushed across Spain in 713. Visigoth leaders defending Orihuela sought peaceful terms.",
    what: "Both sides sealed a formal pact at Orihuela. Newcomers and local Visigoths agreed on clear rules.",
    consequence: "Peaceful terms settled Orihuela’s future without destruction. The 713 pact bound both communities together.",
  },
};

export const alexandria646: EraEvent = {
  id: 'alexandria_646',
  date: '0646',
  precision: 'year',
  title: 'Amr defeats the enemy at Alexandria',
  kind: 'battle',
  fronts: ['africa', 'mediterranean'],
  countries: ['Arabs'],
  figures: ['amr_ibn_al_as'],
  note: "The commander’s life says he besieged and captured Alexandria in the summer of 646, after a Byzantine expedition under Manuel had occupied the city in 645. It calls him an Arab commander and a governor of Egypt. The chronology dates 646 and says the Arab general ’Amr ibn al-’As defeats an uprising in Alexandria. A nearby line dates the Arab conquest of Egypt to 643. The summer, Manuel, the year 645, the governorship, and the word uprising stay out of the year.",
  mapNote: "Alexandria, where Amr ibn al-As defeated the force opposed to him in 646.",
  levels: {
    primary: {
      cause: "In 646 the Arab Amr ibn al-As faced opposition inside Alexandria and moved to put it down.",
      what: "Amr ibn al-As defeated the force opposed to him at Alexandria. The victory belongs to 646.",
      consequence: "Alexandria, after 646, was a city where Amr ibn al-As had beaten the enemy who stood against him.",
    },
    secondary: {
      cause: "Alexandria in 646 was not a quiet port. Opposition had risen inside the city, and the Arab Amr ibn al-As took the task of breaking it. The cause is his decision to fight that resistance where it stood, in Alexandria, during that year. No earlier road has to be drawn before the aim is clear.",
      what: "The action of 646 is the defeat Amr ibn al-As inflicted at Alexandria. He overcame the force that opposed him there. The deed is a victory in the city, dated to that year, and tied to his name. What the record keeps is the beating, not a catalogue of arrivals from the year before.",
      consequence: "With the opposition broken, Alexandria in 646 was a city Amr ibn al-As had mastered by arms. The result is his victory there. What this year keeps is the Arab’s success against the force that had stood against him in the city, a success dated to 646 and located in Alexandria.",
    },
    university: {
      cause: "The crisis of 646 is local to Alexandria and personal to Amr ibn al-As. Resistance inside the city had to be met, and he was the Arab who met it. The cause is not a distant frontier skirmish and not a sermon. It is his decision to crush opposition in the city during that single year. Alexandria is the setting, and it is the reason the year is marked.",
      what: "Fighting produced a clear result. At Alexandria, Amr ibn al-As defeated the force drawn up against him, and 646 is the year of that defeat. The military content is the completed beating, given in the city and given to him. Nothing in the record reads as a drawn bargain. Those who opposed him were beaten, and he left as the victor in Alexandria. The city names the victory.",
      consequence: "Authority in the city shifted towards the winner. Amr ibn al-As came away from the struggle of 646 able to treat Alexandria as a place he had subdued. The year keeps that shift, and the city’s name keeps its place. Open resistance there had failed. The gain is his victory, won in the fight and dated to that year, with Alexandria as the city it changed.",
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Amr_ibn_al-As',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Armed resistance challenged Arab rule inside Alexandria during 646. Amr ibn al-As marched to restore order.",
    what: "Amr’s soldiers crushed the rival troops in battle. They secured Alexandria during 646.",
    consequence: "Opposition inside the Egyptian port collapsed. Amr ibn al-As held unchallenged control there.",
  },
};

export const amrIbnAlAs: EraFigure = {
  id: 'amr_ibn_al_as',
  name: 'Amr ibn al-As',
  role: 'commander',
  country: 'Arabs',
  allegiance: 'Arabs',
  note: "The life page calls him an Arab commander, dates the capture of Alexandria to the summer of 646, and names Manuel’s expedition of 645. The chronology calls him an Arab general, spells him ’Amr ibn al-’As, and says that in 646 he defeats an uprising in Alexandria. The summer, Manuel, the governorship, and the two titles stay out of the life, which keeps the Arab victory at Alexandria in 646.",
  story: "In 646 this Arab leader beat the force facing him. The place was Alexandria.",
  bio: {
    primary: "Amr ibn al-As was the Arab who, in 646, defeated the force opposed to him at Alexandria.",
    secondary: "Amr ibn al-As is the Arab who broke the opposition at Alexandria in 646. The life is that victory in the city. He took the fight to the force that stood against him, he won it, and the year dates the success. Alexandria is where the enemy faced him. What remains is the man who turned resistance in that city into his own triumph.",
    university: "Amr ibn al-As stands as the Arab whose arms decided Alexandria in 646. He defeated the force opposed to him there, and the life does not reach past that victory. It is the man who, in 646, made Alexandria the place where opposition to him failed, and who is remembered for that success in the city. The year and the city are the whole of the life.",
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Amr_ibn_al-As',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const hijrah622: EraEvent = {
  id: 'hijrah_622',
  date: '0622',
  precision: 'year',
  title: 'Muhammad leaves Mecca for Medina',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Mecca', 'Medina'],
  figures: ['muhammad'],
  note: 'The journey page equates the Hijrah with 16 July 622 in the Julian calendar and says Muhammad left his home in Mecca in May 622, with Abu Bakr. The chronology files the migration under 622, calls it the Hegira, and says he was forced to leave Mecca in 619. The day, the May departure, Abu Bakr, and the year 619 stay out of the retelling, which keeps the move from Mecca to Medina in 622 and the calendar that begins there.',
  mapNote: 'Mecca, which Muhammad left in 622, and Medina, also called Yathrib, where he and his followers settled.',
  levels: {
    primary: {
      cause: 'Muhammad and his followers were no longer safe in Mecca. In 622 they left that city for Medina.',
      what: 'The journey ran from Mecca to Medina. Muhammad travelled with his followers, and the move is remembered as their flight.',
      consequence: 'Medina took in Muhammad and his followers. The year 622 is counted as the start of the Muslim calendar.',
    },
    secondary: {
      cause: 'Hostility in Mecca had closed every ordinary path for Muhammad by the opening of 622. The people who adhered to him went too. North of Mecca stood Yathrib, the town afterwards styled Medina, and that town was the refuge they sought. Leaving was an emigration under threat, undertaken because the old city would not keep them.',
      what: 'During 622 the company finished the road and came into Medina, Muhammad among them. Companions made the same passage. Memory later gave the passage the name Hegira. No shared record makes the arrival a storming of gates. The deed is an emigration completed, and a town entered without a sack.',
      consequence: 'Medina thereafter housed Muhammad and the people who had come with him, so the breach with Mecca no longer left them without a home. Muslims reckoned their era from this year. The gain is a community installed at Medina, with 622 as the year of that installation.',
    },
    university: {
      cause: 'The relocation of 622 turns on Muhammad’s own choice of refuge. Mecca had stopped being a place where he and his companions could stay. Medina was selected as the town that would receive the whole company. Fame attaches to the year because a community changed its seat, not because a deputy carried a message or a pitched combat decided a field. The cause is that collective removal, led in person, toward a city willing to shelter them. Nothing in the cause depends on a coronation or on a fortress carried by assault. The destination explains the year.',
      what: 'Settlement and arrival are reported together. The company reached Medina with Muhammad present, and the removal from Mecca ended there. 622 dates that change of address. Readers should see a migration of a leader and his companions, rather than a ruinous capture of the city they had quit. Medina is the scene of the arrival and the base it created. The historical content is the transfer of a living community within a single year, accomplished by travel, and closed when the town received them. No further city has to be conquered before the move is complete.',
      consequence: 'Once the community was installed at Medina, relations with Mecca entered another phase. Muhammad now had a base, and the town he had chosen stood as the home of his following. The year is kept because the Muslim era is reckoned from it, so 622 is not an ordinary date on a king-list. Campaigns that came after the arrival belong to later seasons and do not have to be folded back into this removal. What stands alone is a leader established in Medina, a following gathered around him there, and a calendar that still begins from their coming. The old city remained behind them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hijrah', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Danger threatened Muhammad and early Muslims inside Mecca. They decided to relocate during 622.",
    what: "Believers journeyed northward to Medina together. History remembers this famous migration as their flight.",
    consequence: "Medina welcomed the newcomers warmly. Muslims mark 622 as year one of their calendar.",
  },
};

export const baghdadBuyid945: EraEvent = {
  id: 'baghdad_buyid_945',
  date: '0945',
  precision: 'year',
  title: 'The Buyids seize Baghdad',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Buyids'],
  figures: [],
  note: 'The dynasty page names Ahmad ibn Buya, the youngest brother, and says that in 945 he conquered Iraq and made Baghdad his capital, receiving the title Mu’izz al-Dawla. The chronology says the Buyids seized Baghdad, established a Shiite state over central Iraq, and ruled until 1055, while Abbasid caliphs remained as puppets. The personal name, the title, the creed, the puppet caliphs, and the closing year stay out of the retelling, which keeps the Buyid seizure of Baghdad in 945.',
  mapNote: 'Baghdad, seized by the Buyids in 945, the city from which they held Iraq.',
  levels: {
    primary: {
      cause: 'Baghdad was the great city of Iraq when 945 opened. The Buyids came to take it.',
      what: 'The Buyids seized Baghdad in 945. Possession of the city changed inside that year.',
      consequence: 'From 945 Baghdad lay in Buyid hands. The seizure gave them the chief city of Iraq.',
    },
    secondary: {
      cause: 'Urban Iraq in the middle of the tenth century still turned on Baghdad, and the Buyid house was strong enough to demand that city. They did not pause for a negotiated handover. Their aim was to enter by force and to plant a new mastery where the former government had sat, rather than to leave the metropolis untouched.',
      what: 'The capture itself is the military report of 945. Buyid troops occupied Baghdad, and the metropolis answered to them. This was absorption of a city, not a raid that gathered plunder and withdrew. The year does not stretch past that taking. Baghdad changed masters inside it.',
      consequence: 'Once the occupation stood, Baghdad was a Buyid metropolis in Iraq. The dynasty had a fixed urban base it had not held at the opening of the year. Former authority in the city did not survive the entry. What lasts from 945 is that installed power, seated in the town the troops had taken.',
    },
    university: {
      cause: 'The contest for Iraq in 945 was a problem of headquarters. Armies that only crossed the plain could not govern what they touched. Buyid power was applied to Baghdad because the city contained the offices, the magazines, and the audience from which the region was directed. Choosing that address, rather than a frontier fort with no chancery, is the cause. Prestige of the older court still hung over the Tigris. The town was the instrument by which newcomers could convert a victory into administration.',
      what: 'The operation of 945 is a taking that stayed. Buyid forces received Baghdad and did not march off with loot. From that possession a dominion was drawn over central Iraq, with the city as its hinge. Inland districts remained a separate question. The importance of the year is local and structural at once: one city changed rulers, and a government took its shape from the city. The date does not blur into the next decade. Walls were kept, and the newcomers remained.',
      consequence: 'Central Iraq no longer answered to the arrangements that had preceded the Buyid entry. Baghdad gave them a fixed point and gave their dominion the form of a governed region. An older title could linger in the palace while command sat with the newcomers. Later wars would press the same river. They would be pressing a settlement this year had already assigned. The loss that matters is the older command, and Baghdad is where it closed. Administration, not a passing camp, is what 945 left behind.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Buyid_dynasty', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "At the start of 945, Baghdad stood as Iraq’s jewel. Buyid forces marched in to conquer it.",
    what: "Buyid troops captured Baghdad during 945. Control over the metropolis shifted to new rulers.",
    consequence: "Buyids governed Iraq’s leading city starting in 945. Baghdad became the centre of their power.",
  },
};

export const nara710: EraEvent = {
  id: 'nara_710',
  date: '0710',
  precision: 'year',
  title: 'Nara becomes the capital of Japan',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Japan'],
  figures: [],
  note: 'The period page says Empress Genmei established the capital of Heijō-kyō, present-day Nara, and that in 710 the capital moved from Fujiwara-kyō. It also says the court later went to Nagaoka-kyō in 784. The chronology calls Nara a Buddhist centre made the capital of Japan in 710, an honour it held until 784. The empress, the older capitals, and the Buddhist wording stay out of the retelling, which keeps Nara as Japan’s capital from 710 until 784.',
  mapNote: 'Nara, made the capital of Japan in 710 and kept until 784.',
  levels: {
    primary: {
      cause: 'Japan needed a fixed royal seat. In 710 that seat was placed at Nara.',
      what: 'Nara was made the capital of Japan. The choice belongs to the year 710.',
      consequence: 'From 710 until 784, Nara remained Japan’s capital. The city held the court through those years.',
    },
    secondary: {
      cause: 'For generations the Japanese court had shifted its residence. In 710 the shift stopped at Nara, and the town was declared the royal capital. The cause is that decision to settle the government in one city, rather than to keep moving the palace whenever a reign changed. Japan’s political life gained an address.',
      what: 'The founding of the capital succeeded in the same year it was announced. Nara received the court, and the title of capital attached to the town. Imperial business was thereafter conducted from that city. What had been a wandering palace became a fixed headquarters. The date of the change is 710, and the city of the change is Nara.',
      consequence: 'The new capital outlasted the year of its creation. Nara kept the court until 784, so the choice of 710 was not a brief encampment. Japanese government had a home that subjects could name. The institution of a stable capital begins here, and the town is where it opened.',
    },
    university: {
      cause: 'Classical Japan before 710 governed from residences that could be abandoned. A permanent seat required a planned city, avenues, and offices that would not travel with the sovereign. Nara was raised to be that seat, and the year marks the moment the court accepted it. The era takes its character from the city, not from a clash in another province. Authority in the islands had an address, and the address was Nara. Without that acceptance, later law codes and temple works would have lacked a centre.',
      what: 'Officials and households shifted into Nara, and the capital operated from 710. The city acquired a role it had not carried. Direction of the realm now had streets, gates, and a palace that stayed when a sovereign died. This was foundation, not a progress that collected tribute and departed. The court remained in occupation. Provincial messengers who had chased a moving camp ceased to have that camp. The occurrence is a founded city joined to a settled crown.',
      consequence: 'Thereafter the islands answered to a capital at Nara. Temporary palaces, the older pattern, gave way in 710 to an installation that lasted until 784. Direction of Japan from that city was new, and it proved durable. Subsequent sovereigns could transfer the seat only because this year had shown a capital could endure. Durability is the result, and Nara is where it was shown. Subjects could name the royal city, which is the political change the decades rest on.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nara_period', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Japanese rulers wanted one permanent home for government. Leaders selected Nara in 710.",
    what: "Officials established Nara as Japan’s official capital. Royal builders shaped the new centre.",
    consequence: "Nara hosted the imperial court until 784. Emperors governed Japan from there for decades.",
  },
};

export const nagaoka784: EraEvent = {
  id: 'nagaoka_784',
  date: '0784',
  precision: 'year',
  title: 'Kammu moves the capital from Nara to Nagaoka',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Japan'],
  figures: ['kammu'],
  note: 'The emperor’s page says that in 784 Kammu shifted his capital from Nara to Nagaoka-kyō in order to encumber the powerful Buddhist establishments of Nara, and the article title spells him Kanmu. The chronology says the Japanese emperor Kammu moved the capital from Nara to Nagaoka to lessen the influence of the Buddhist priests. The title spelling, the word establishments, and the word priests stay out of the retelling, which keeps Kammu’s move from Nara to Nagaoka in 784 to reduce Buddhist weight on the throne.',
  mapNote: 'Nara, which Kammu left in 784, and Nagaoka, where he placed Japan’s capital that year.',
  levels: {
    primary: {
      cause: 'Buddhist strength beside the palace at Nara had grown heavy. In 784 Emperor Kammu resolved to take the capital elsewhere.',
      what: 'The court left Nara and settled at Nagaoka. Kammu made that town Japan’s capital in 784.',
      consequence: 'Rule now issued from Nagaoka. Nara kept its temples, but it was no longer the city of the court.',
    },
    secondary: {
      cause: 'Clerical institutions inside the old royal metropolis could crowd a sovereign who wanted a freer hand. Kammu chose a transfer of residence in 784, putting ground between government and those foundations rather than fighting them street by street. The motive was political distance from the monks’ quarter.',
      what: 'Officials, households, and the imperial person shifted north to ground newly called Nagaoka. This was the foundation of a capital, completed within the year, not a campaign of burning or plunder. The emperor who ordered the shift occupied the fresh site while the former metropolis stayed behind.',
      consequence: 'Decrees afterwards carried a residence at Nagaoka, and the clerical quarter ceased to be the neighbourhood of command. Influence from the monks did not vanish from the islands, yet it no longer leaned on the sovereign’s door. The gain of that year was a government with space around it.',
    },
    university: {
      cause: 'Eighth-century Japanese kingship had a problem armies could not cut through. Monasteries standing inside the royal city had become landlords, patrons, and voices in appointments, so a ruler who remained among them governed in their shadow. Kammu’s remedy in 784 was geographical. He would plant the seat somewhere else, on purpose, and let mileage do what a scolding of the clergy would not. Location itself was the instrument, and the year is when that instrument was taken up. No pitched field is required to explain the decision. The old city had simply become too thick with sacred power.',
      what: 'What followed was a founding, not a sack. Households, clerks, and the sovereign moved onto a planned ground that received the name Nagaoka, and the apparatus of rule was stood up there before the year closed. The older metropolis was not stormed, looted, or renamed out of spite. It was left in place while business migrated. The historical content is a completed relocation of the administrative heart, dated to 784, with the emperor as the man who ordered the workmen and then lived in the result. A capital, in this telling, is a city occupied by government, and occupation is what the year achieved.',
      consequence: 'Thereafter the islands took direction from a different address. The clerical landlords of the abandoned metropolis still held estates and ceremonies, but they no longer shared a wall with the audience hall. Later reigns could move again, and within a decade they did, yet that sequel does not erase the political fact of 784: kingship had shown it could pick up its offices and set them down beyond the reach of an over-mighty temple quarter. The gain is institutional mobility, proved by a capital that existed where none had stood at the opening of the year. Subjects who sought the sovereign now travelled to Nagaoka.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Emperor_Kanmu', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Buddhist temples wielded huge influence inside Nara. Emperor Kammu decided to relocate Japan’s government in 784.",
    what: "Royal officials packed up and moved to Nagaoka. Kammu declared the town his new capital.",
    consequence: "Nagaoka became Japan’s political centre. Nara stayed famous for temples but lost the royal court.",
  },
};

export const kammu: EraFigure = {
  id: 'kammu',
  name: 'Kammu',
  role: 'ruler',
  country: 'Japan',
  allegiance: 'Japan',
  note: 'The emperor’s page calls the move of 784 his decision and spells the sentence Kammu while the article title reads Kanmu. The chronology calls him the Japanese emperor Kammu and gives the same transfer, from Nara to Nagaoka, to lessen Buddhist influence. Birth, death, and the later shift of 794 stay out of the life, which keeps the emperor who moved the capital in 784.',
  bio: {
    primary: 'Kammu was the emperor of Japan who, in 784, moved the capital from Nara to Nagaoka so Buddhist influence would weigh less on the throne.',
    secondary: 'Kammu is the sovereign who took the Japanese residence out of Nara in 784 and planted it at Nagaoka. He acted to loosen the grip of the Buddhist clergy on government, and the life is that transfer. A later removal, a tomb, and a regnal count of years are not required for the man who ordered this one change of seat.',
    university: 'Kammu stands as the ruler who treated the location of the capital as a political weapon. In 784 he shifted the Japanese seat from Nara to Nagaoka in order to put distance between the throne and the Buddhist establishments that had crowded the old city. The life does not need a birth year, a death day, or the further removal that came ten years afterward. What it keeps is the emperor who, in a single year, made government travel away from an over-mighty temple quarter and occupy a capital he had chosen.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Emperor_Kanmu', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const heian794: EraEvent = {
  id: 'heian_794',
  date: '0794',
  precision: 'year',
  title: 'The court settles at Kyoto',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Japan'],
  figures: [],
  note: 'The period page says the Heian period began in 794 after the capital moved to Heian-kyō, which it calls modern Kyoto, and it names Emperor Kanmu. It also orders a first move to Nagaoka-kyō and a second move to Heian. A survey of the Heian age dates 794 to the move from Nagaoka to the site of modern Kyoto. The chronology says that in 794 the imperial court was moved to Kyoto, the traditional start of the Heian period, and it does not name an emperor or Nagaoka. The personal name and the spelling Heian-kyō stay out of the retelling, which keeps the settlement at Kyoto in 794 and the opening of the Heian period.',
  mapNote: 'Nagaoka, which the court left in 794, and Kyoto, where that move opened the Heian period.',
  levels: {
    primary: {
      cause: 'Japan’s court still needed a lasting home after earlier changes of seat. In 794 that home was placed at Kyoto.',
      what: 'The capital moved to Kyoto. The shift opened the Heian period, the age of Japanese history that starts in 794.',
      consequence: 'From 794 the imperial court lived at Kyoto. The Heian period, named from the new capital, begins in that year.',
    },
    secondary: {
      cause: 'A decade of experiment with royal residences had not yet given the islands a city they would keep. In 794 the household and its officers chose Kyoto and treated the choice as final enough to name an era. The cause is that decision to stop shifting and to let one city carry the crown.',
      what: 'Occupation and the new age arrive together. Kyoto received the court in 794, and historians mark the Heian period from the same arrival. The deed is a settlement, not a siege and not a raid that gathered tribute and left. Government stayed where it had sat down.',
      consequence: 'Kyoto thereafter was the city subjects named when they meant the sovereign’s home. The Heian period is the label of the centuries that open here, so 794 is not an ordinary entry on a king-list. A classical age of the islands has a start, and the start is this installation.',
    },
    university: {
      cause: 'Japanese kingship by the last years of the eighth century had already tried more than one address, and a durable metropolis was still the missing institution. Kyoto was selected in 794 because a court that keeps moving cannot build the offices, avenues, and memory a long reign needs. The cause is administrative, not military. No foreign army had to be beaten before the year mattered. What mattered was the willingness to treat one city as the permanent face of the crown, and to let a historical period take its name from that willingness. Earlier experiments had shown the cost of a wandering palace.',
      what: 'The installation of 794 is a change of address that stuck in the record. The court entered Kyoto, and the Heian period is reckoned from that entry. Readers should see a founded capital and the opening of an era, rather than a battle outside the walls or a dynasty dying in a single afternoon. The city is the scene, and the period-name is the intellectual consequence attached to the scene. Nothing further has to be conquered before the year is complete. Officials who had chased a moving camp now had streets that would still be there when a sovereign died.',
      consequence: 'Once Kyoto held the court, the political geography of Japan had a centre later centuries could argue with but not easily ignore. The Heian period, which begins in 794, is the name given to the long classical stretch that follows this installation. Subsequent soldiers and regents would rule in the capital’s shadow, which is possible only because this year had made a shadow worth standing in. The result is a city joined to an era. Temporary palaces, the older habit, give way here to a residence that defines the age. Subjects could point to Kyoto and mean the crown.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Heian_period', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://www.educationaboutasia.org/article/id/679/', publisher: 'Education About Asia' },
  ],
  story: {
    cause: "After shifting capitals twice, Japan sought a permanent seat. Leaders picked Kyoto in 794.",
    what: "Emperors transferred government to Kyoto that year. This relocation launched Japan’s celebrated Heian era.",
    consequence: "Kyoto remained home to Japan’s rulers starting in 794. The Heian age took its name from there.",
  },
};

export const cairo969: EraEvent = {
  id: 'cairo_969',
  date: '0969',
  precision: 'year',
  title: 'The Fatimids make Cairo their capital',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Fatimids'],
  figures: [],
  note: 'The conquest page dates the campaign from 6 February to 9 July 969, names the general Jawhar, sets the fighting at Fustat, and lists the foundation of Cairo among the results. The chronology, under 969, says the Fatimids conquered Egypt and made Cairo their capital, in a year-entry that also mentions John Tzimisces and Antioch. The day span, the general, Fustat, and those other sentences stay out of the retelling, which keeps the Fatimid conquest of Egypt in 969 and Cairo as the capital.',
  mapNote: 'Cairo, which the Fatimids made their capital when they conquered Egypt in 969.',
  levels: {
    primary: {
      cause: 'Egypt in 969 lay open to a new master. The Fatimids came to take the country and to rule it from a city of their own.',
      what: 'They conquered Egypt that year. Cairo was established as the capital of their government.',
      consequence: 'From 969 Cairo was the Fatimid seat. Egypt had passed into their hands, and the new city held the power.',
    },
    secondary: {
      cause: 'North African conquerors with a dynasty already formed looked at the Nile valley and judged it ready. The Fatimids did not come to raid and sail away. Their aim in 969 was possession of Egypt and a headquarters grand enough to match that possession. Cairo was the city they meant to build for the purpose.',
      what: 'The military report of the year is a completed conquest. Fatimid forces took Egypt, and the foundation of Cairo belonged to the same success. This was absorption of a country, paired with the planting of a capital, not a summer expedition that gathered booty and withdrew. The old arrangements of the valley did not survive the entry.',
      consequence: 'Once the occupation stood, Egypt answered to Fatimid masters and Cairo was the city those masters used as home. A government that had lived elsewhere now had an Egyptian address. The gain of 969 is that double result: a country taken, and a capital raised to hold it. Later wars would press the same river from a city this year had founded.',
    },
    university: {
      cause: 'The Fatimid problem in 969 was how to turn a victory on the Nile into a state people could see. Armies that only crossed a valley could not govern what they touched unless they sat down in a city built for sitting down. Egypt was the prize, wealthy and already urban, and Cairo was conceived as the instrument that would convert conquest into administration. Choosing a new capital, rather than merely camping in someone else’s palace, is the cause. Prestige of an older river-port still hung over the country. The newcomers needed an address that was theirs. Without that address the year would have been a raid.',
      what: 'The operation of 969 is a taking that stayed. Fatimid power received Egypt and did not march off with loot. From that possession a capital was drawn, and the capital was Cairo. Inland districts and older harbours remained part of the country, but the hinge of government was the city founded for the conquerors. The importance of the year is local and structural at once: one land changed rulers, and a government took its shape from a city that had not existed as their seat when the year opened. Walls were begun, and the newcomers remained. The date does not blur into a vague decade of influence.',
      consequence: 'Egypt no longer answered to the arrangements that had preceded the Fatimid entry. Cairo gave them a fixed point and gave their dominion the form of a governed country with a named head. An older title could linger in a former palace while command sat with the newcomers in the city they had founded. Later centuries of the Islamic world would treat Cairo as a centre, which is possible only because this year had assigned the country and founded the city together. The loss that matters is the older command. Administration, not a passing camp, is what 969 left on the Nile.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fatimid_conquest_of_Egypt', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Weakened Egypt faced invasion in 969. Fatimid rulers arrived seeking a brand-new royal headquarters.",
    what: "Fatimid forces took over Egypt that year. They founded Cairo to house their government.",
    consequence: "Cairo served as the Fatimid centre from 969. Power across Egypt flowed from that new metropolis.",
  },
};

export const muawiyaDamascus661: EraEvent = {
  id: 'muawiya_damascus_661',
  date: '0661',
  precision: 'year',
  title: 'Mu’awiyah makes Damascus the Umayyad capital',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Umayyad Caliphate'],
  figures: ['muawiya'],
  note: 'The chronology dates 661, records that Mu’awiyah becomes caliph and establishes the Umayyad dynasty, and says he makes Damascus his capital. The same year-entry also mentions the Khariji break with Ali and Ali’s assassination, and the creation of the Shia, none of which the royal life dates to the founding of the capital. The life gives a reign from January 661, says he established his court in Damascus, and adds that the caliphal treasury was moved there from Kufa. January, Kufa, and the treasury stay out of the year.',
  mapNote: 'Damascus, which Mu’awiyah made the Umayyad capital when he became caliph in 661.',
  levels: {
    primary: {
      cause: 'In 661 Mu’awiyah became caliph and established the Umayyad dynasty, with Damascus as the capital of his rule.',
      what: 'His court stood in Damascus. That city held the household and the government of the new caliph.',
      consequence: 'From 661 the Umayyad caliphate was seated at Damascus. Mu’awiyah ruled from that city.',
    },
    secondary: {
      cause: 'Taking the caliphate in 661 required more than a title. Mu’awiyah founded a dynasty, and a dynasty that means to last must name the city where orders are issued. Damascus was the city he raised to be that capital. The accession and the choice of seat belong together in the same year.',
      what: 'Government gathered in Damascus. The new caliph kept his court there, so the Umayyad house had a visible home in the same year it began. Subjects who asked where the sovereign lived could be answered with one city. The act is an installation, a court planted in a city already standing, and a dynasty given an address.',
      consequence: 'Damascus thereafter named the Umayyad centre. Mu’awiyah’s caliphate and the capital he assigned it are the paired result of 661. A reign that might have remained a personal claim now had a city. Later governors would write to that city because this year had made it the seat.',
    },
    university: {
      cause: 'The political problem of 661 was location. Mu’awiyah had become caliph and had founded the Umayyad dynasty, yet a title without a residence is only a claim. Damascus was the city selected to carry the new rank. Choosing a capital is how a fresh dynasty tells subjects where obedience is owed. The year matters because accession and installation happened together, and because the city named for that installation was Damascus rather than a camp that would move with the next season.',
      what: 'What occurred was an establishment, not a siege and not a field won in an afternoon. The caliph set his court in Damascus and thereby made that city the capital of the dynasty he had just established. Administration, ceremony, and the name of the sovereign collected in one place. The Umayyad house now had a city of its own. A court installed in a standing city is a different deed from a raid that gathers tribute and leaves, and 661 is the date of the installation.',
      consequence: 'The caliphate Mu’awiyah headed now had a fixed address. Damascus was the Umayyad capital, and the dynasty that began in 661 is remembered from that city. Subsequent holders of the same house inherited a seat as well as a title, which is possible only because this year had joined the two. The result is geographic and dynastic at once: a sovereign, a new ruling house, and a capital that subjects could name.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Muawiyah_I', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Taking power in 661, Mu’awiyah launched a new ruling line. He picked Damascus to be his headquarters.",
    what: "The new ruler’s household and officials gathered in Damascus. Government business ran from there.",
    consequence: "Damascus served as Umayyad headquarters starting in 661. Mu’awiyah governed his empire from that hub.",
  },
};

export const constansSyracuse668: EraEvent = {
  id: 'constans_syracuse_668',
  date: '0668',
  precision: 'year',
  title: 'Constans II is killed at Syracuse',
  kind: 'succession',
  fronts: ['italy'],
  countries: ['Byzantine Empire'],
  figures: ['constans_ii'],
  note: 'The chronology dates 668 and says Constans II is killed during a mutiny of his troops in Syracuse, and that his son Constantine IV succeeds him and reigns until 685. The imperial life dates the death to 15 July 668 at Syracuse in Sicily, and says he was assassinated in his bath by his chamberlain, either with a bucket or a knife. The day, the bath, the chamberlain, and the weapon stay out of the year. The life also says he had moved from Constantinople to Syracuse, with stops at Thessalonica and Athens, which the chronology does not order, so no road is drawn.',
  mapNote: 'Syracuse, where the emperor Constans II was killed in 668.',
  levels: {
    primary: {
      cause: 'In 668 the Byzantine emperor Constans II was at Syracuse, the city where his reign would end.',
      what: 'He was killed in that city during the year. The killing ended his reign at Syracuse.',
      consequence: 'His son Constantine IV succeeded him. The throne passed to the son after the death at Syracuse.',
    },
    secondary: {
      cause: 'The emperor was in Syracuse in 668. Constans II was at that city when the reign was about to close. No distant frontier has to be imagined before the year makes sense. The sovereign was present there, and the danger that ended him was there with him.',
      what: 'Death came inside Syracuse. Constans II was killed, and the killing is the whole of the action the year contains. A reign stopped in the city where the emperor then was. The setting and the violent end are one event, dated 668, and told as a death rather than as a battle between two hosts.',
      consequence: 'Constantine IV, his son, took the throne once Constans was dead. Succession followed the killing without a long vacancy in the telling. The empire had a new emperor because the old one had been killed at Syracuse. What 668 leaves is that death and that son on the throne.',
    },
    university: {
      cause: 'Imperial presence, not a foreign army at the gates, explains why 668 is remembered at Syracuse. Constans II, the Byzantine emperor, was in that city when the year turned fatal. A monarch can die where he is staying, and the political system must then name a successor. The cause of the crisis is his being killed where he was, in Syracuse, rather than a defeat on some other shore. The city locates the reign’s last hour.',
      what: 'The deed is a killing. Constans II died at Syracuse in 668, and the manner of a private murder is less settled than the fact of the death. What the year securely holds is that the emperor was killed in the city. No pitched battle is required. The action is the end of a reign inside Syracuse, sudden enough that the succession becomes the next sentence of the same story.',
      consequence: 'Constantine IV succeeded his father. The throne did not stay empty after the killing at Syracuse. A son’s accession is the institutional answer to an emperor’s death, and 668 couples those two facts: Constans gone, Constantine IV in his place. Later pressures on the empire belong to the new reign. The consequence that belongs with the killing itself is the transfer of the crown to the son.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Constans_II', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Byzantine ruler Constans II stayed in Syracuse during 668. Trouble awaited him inside the Sicilian port.",
    what: "Assassins murdered Constans II inside Syracuse that year. His rule came to a sudden end.",
    consequence: "Constantine IV inherited his father’s imperial crown. Power shifted smoothly to the young successor.",
  },
};

export const constansIi: EraFigure = {
  id: 'constans_ii',
  name: 'Constans II',
  role: 'ruler',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'Both pages name Constans II, the death at Syracuse in 668, and the succession of his son Constantine IV. Kinship details beyond that son, the day 15 July, and the bath stay out of the life.',
  bio: {
    primary: 'Constans II, the Byzantine emperor, was killed at Syracuse in 668. His son Constantine IV succeeded him.',
    secondary: 'Constans II is the emperor whose reign ended at Syracuse in 668, when he was killed there. The life is that death in the city and the son who followed him. Constantine IV took the throne after his father. No earlier campaign is required for the man this year removes from rule.',
    university: 'Constans II stands as the Byzantine emperor who was killed at Syracuse in 668, and whose son Constantine IV succeeded him on the throne. The life does not need a birth, a private weapon, or a catalogue of earlier wars. It keeps the monarch whose death in that city opened the succession, and the son who received the crown because the father had been killed. Syracuse is the place of the ending, and 668 is its year.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Constans_II', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const olegConstantinople907: EraEvent = {
  id: 'oleg_constantinople_907',
  date: '0907',
  precision: 'year',
  title: 'Oleg attacks Constantinople',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Rus', 'Byzantine Empire'],
  figures: ['oleg_of_kiev'],
  note: 'The chronology dates 907 and says the Kievan prince Oleg defeats Constantinople and obtains an indemnity, then a trade agreement in 911. The prince’s life says that in 907 the Drevlians took part in the Kievan campaign against Constantinople, and that Oleg launched a successful attack on the city. It also records historians who doubt that the chronicle victory was a real defeat of the empire, and it mentions a treaty of 911. The indemnity, the Drevlians, the 911 agreement, and that doubt stay out of the year, which keeps Oleg’s attack on Constantinople in 907.',
  mapNote: 'Constantinople, which Oleg of Kiev attacked in 907 in a campaign counted a Kievan success.',
  levels: {
    primary: {
      cause: 'In 907 Oleg, prince of Kiev, led a Kievan campaign against the city of Constantinople.',
      what: 'The attack on Constantinople is counted a success for the Kievan prince. Oleg’s force had come against the city.',
      consequence: 'The year 907 left Oleg with a remembered victory at Constantinople. The Kievan campaign had struck that city.',
    },
    secondary: {
      cause: 'Kiev’s prince turned toward the great city in 907. Oleg carried a Kievan offensive to Constantinople, the capital his soldiers meant to challenge. The cause is that decision to take the war to the city itself, rather than to linger on a nearer river. A Kievan ruler and the imperial metropolis met in the same year.',
      what: 'The offensive is remembered as a success. Oleg attacked Constantinople, and the campaign of 907 is told as a blow that went his way. The prince’s soldiers were the instrument. The city was the target. What the year contains is that attack and the credit given to the prince who led it.',
      consequence: 'Constantinople had been faced by a Kievan host, and the host’s leader kept the fame of the success. Oleg’s name stays tied to 907 because the offensive is counted as his. The imperial city had felt a Kievan campaign, and the prince of Kiev was the man the year names for it.',
    },
    university: {
      cause: 'Distance is the point of 907. Oleg, already prince at Kiev, did not spend the year on a border hamlet. He directed a Kievan campaign at Constantinople, the imperial city. A northern ruler attacking that city is making a claim about reach. The cause is ambition aimed at the capital, dated to 907, and attached to Oleg by name. No lesser harbour has to be conquered in the telling before the aim is clear.',
      what: 'The operation is an attack that the record counts as a success. Oleg’s men came against Constantinople, and the campaign is not described as a repulse. Credit for the blow stays with the Kievan prince. The military content of the year is that offensive and the favourable result assigned to it. A city challenged by a distant ruler, and a ruler credited with the challenge, are the two halves of the same deed.',
      consequence: 'What 907 bequeaths is a reputation. Oleg is remembered as the prince whose campaign against Constantinople succeeded. The imperial city had been the object of a Kievan attack, and the attack is kept as a victory on the Kievan side. Later bargains along the same sea are a sequel. The consequence that belongs with the campaign itself is the success attached to Oleg’s name in that year.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Oleg_of_Novgorod', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Prince Oleg of Kiev launched a military expedition in 907. His forces marched toward Constantinople.",
    what: "Kievan troops assaulted Constantinople that year. Chroniclers recorded the raid as a triumph for Oleg.",
    consequence: "Oleg won lasting fame from his 907 strike. Constantinople had felt the power of Kiev.",
  },
};

export const massacreOfVerden782: EraEvent = {
  id: 'massacre_of_verden_782',
  date: '0782',
  precision: 'year',
  title: 'Charlemagne puts 4,500 Saxons to death at Verden',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Franks', 'Saxons'],
  figures: ['charlemagne', 'widukind'],
  note: 'The massacre page dates October 782 and places the killing at Verden in Lower Saxony. History.com dates 782, calls it the Massacre of Verden, and says Charlemagne ordered the slaughter of some 4,500 Saxons during a war of about three decades, after which he forced their conversion. Medievalists.net dates 782 and calls the killing a massacre at Verden, after Widukind had persuaded Saxons who had submitted to rebel. October, the flight to Denmark, and the word hostages stay out of the year.',
  mapNote: 'Verden on the Aller, where Charlemagne ordered the death of 4,500 Saxons in 782.',
  levels: {
    primary: {
      cause: 'In 782 Charlemagne, king of the Franks, was still at war with the pagan Saxons, and that war brought him to Verden.',
      what: 'He ordered the death of 4,500 Saxons there. The killing is remembered as the Massacre of Verden.',
      consequence: 'The Saxon war did not stop at that killing. Charlemagne kept pressing the Saxons towards Christianity.',
    },
    secondary: {
      cause: 'For many seasons the Frankish monarch had been campaigning along his northern border, where Saxon communities still held to older rites and refused his rule. The struggle was already long when 782 arrived. Verden, a town on the Aller, became the place at which that border war turned into a mass execution rather than another march through open country.',
      what: 'Charlemagne ordered about 4,500 Saxons put to death at Verden. The slaughter is the whole of the action the year is known for, a punishment carried out in the town, not a victory won by a charge on an open field. Later readers gave the killing the name Massacre of Verden.',
      consequence: 'Submission and baptism remained unfinished business after the bodies were buried. The Frankish king continued the northern war and in time compelled the Saxons to accept the Christian faith. Verden stands as the year of the great killing, inside a conflict that ran on for decades.',
    },
    university: {
      cause: 'Saxon independence had survived earlier Frankish campaigns, and 782 belongs to that unfinished conquest. Charlemagne ruled the Franks and was determined that the pagan communities beyond his northern marches should lose both their political freedom and their old worship. Verden, standing on the Aller, is the town in which that determination produced a punishment rather than a siege of a walled capital. The cause is a border war that had already lasted years, brought to a head when rebellion again answered his demand for obedience.',
      what: 'The deed was an execution on a counted scale. About 4,500 Saxons were put to death at Verden by Charlemagne’s order. Nothing in the year reads as a battle of equal hosts manoeuvring for a flank. The action is a king’s penalty, inflicted in one town, and remembered under the name Massacre of Verden. The number is large enough that the killing, more than any skirmish of the same season, is what the year retains.',
      consequence: 'A mass execution did not by itself close the Saxon question. Charlemagne’s northern war continued, and the pressure to accept Christianity continued with it, until the Saxons were compelled into the faith he required. What 782 leaves is the killing at Verden, set inside a conquest measured in decades, and a king whose name is bound to that penalty as well as to his later imperial rank.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Massacre_of_Verden', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/charlemagne', publisher: 'History.com' },
    { url: 'https://www.medievalists.net/2023/07/charlemagne-mass-murderer/', publisher: 'Medievalists.net' },
  ],
  story: {
    cause: "Ongoing conflict pitted Charlemagne against Saxony’s pagan tribes. Campaigns led the Frankish monarch toward Verden in 782.",
    what: "Charlemagne commanded soldiers to execute 4,500 Saxon captives. History calls this grim act the Massacre of Verden.",
    consequence: "Bloodshed at Verden failed to end Saxon resistance. Charlemagne kept forcing Christianity upon the region.",
  },
};

export const widukind: EraFigure = {
  id: 'widukind',
  name: 'Widukind',
  role: 'commander',
  country: 'Saxons',
  allegiance: 'Saxons',
  note: 'Medievalists.net says that by 782 Widukind had persuaded Saxons who had submitted to rebel, and that Charlemagne then carried out the massacre at Verden. The massacre page says the Saxons blamed Widukind and that he had fled, so he was not among those put to death. The flight stays out of the life.',
  bio: {
    primary: 'Widukind was the Saxon leader tied to the revolt of 782, the year Charlemagne put 4,500 Saxons to death at Verden.',
    secondary: 'Widukind is the Saxon figure both the revolt and the killing at Verden bring forward for 782. He had stood over Saxons who rose against Charlemagne. The monarch answered that rising with the death of 4,500 people in the town. The life is that leadership in the year of the massacre, not a reign with a counted length.',
    university: 'Widukind belongs to the Saxon side of 782, the year Verden became the scene of Charlemagne’s mass killing. He is the leader associated with Saxons who had turned against the Frankish king, and the penalty of 4,500 deaths is the answer that year gave. No birth, no later baptism, and no count of followers enters the life. What remains is the Saxon chief whose revolt is joined to the Massacre of Verden, and to the monarch who ordered the killing.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Massacre_of_Verden', publisher: 'Wikipedia' },
    { url: 'https://www.medievalists.net/2023/07/charlemagne-mass-murderer/', publisher: 'Medievalists.net' },
  ],
};

export const siegeOfDorostolon971: EraEvent = {
  id: 'siege_of_dorostolon_971',
  date: '0971',
  precision: 'year',
  title: 'Tzimiskes takes Silistra from Svyatoslav',
  kind: 'siege',
  fronts: ['balkans', 'danube'],
  countries: ['Byzantine Empire', 'Kievan Rus'],
  figures: ['john_i_tzimiskes', 'sviatoslav_i'],
  note: 'The siege page dates 971, calls the place Dorostolon and modern Silistra in Bulgaria, and gives the victory to John I Tzimiskes over Svyatoslav of Kiev. The chronology dates 971, spells the emperor Tzimisces, calls the prince Duke Svyatoslav, and places the siege at Dristra, after which he gave up Balkan territory. The Turkish encyclopaedia spells the emperor Ioannis Tzimiskes, calls the city Silistre, derives that name from Drǎstǎr, and says the city was taken in 971. Troop counts and the length of the siege stay out of the year.',
  mapNote: 'Silistra, on the Danube, where John Tzimiskes besieged Svyatoslav in 971 and took the city.',
  levels: {
    primary: {
      cause: 'In 971 the Byzantine emperor John Tzimiskes marched against Svyatoslav of Kiev, who held Silistra.',
      what: 'Tzimiskes besieged Svyatoslav at Silistra, and the Byzantine force took the city in 971.',
      consequence: 'Svyatoslav lost Silistra and gave up the Balkan lands he had held. The victory of 971 belonged to Tzimiskes.',
    },
    secondary: {
      cause: 'A Kievan prince had carried his war into the Balkans and was holding the Danube fortress of Silistra, the city older writers call Dorostolon or Dristra. In 971 the Byzantine emperor John Tzimiskes came against that fortress in person. The cause is his decision to finish Svyatoslav’s stay on the river by attacking the town the prince occupied.',
      what: 'The emperor besieged Silistra and the city fell. Svyatoslav, the Kievan leader inside the walls, could not keep the fortress. Byzantine soldiers took the place that had anchored his Balkan venture. The action of 971 is that siege brought to a capture, with Tzimiskes in command and the Kievan prince the man who lost the town.',
      consequence: 'Once Silistra was Byzantine, Svyatoslav’s hold on the Balkans was finished. He gave up the territory he had taken there. The year leaves a captured fortress, an emperor in possession, and a Kievan ruler turned out of the lands he had occupied south of the Danube.',
    },
    university: {
      cause: 'The crisis of 971 was a contest for a Danube fortress and for the Balkan country behind it. Svyatoslav of Kiev had pushed into that country and was shut up at Silistra, known also as Dorostolon and as Dristra. John Tzimiskes, emperor in Constantinople’s service, chose to go against him there rather than leave a Kievan garrison on the river. The cause is imperial recovery of a city that had become the hinge of a foreign occupation.',
      what: 'Tzimiskes besieged the fortress and took it. Silistra passed out of Svyatoslav’s hands in 971. The operation is a siege ending in capture, not a raid that gathered plunder and withdrew. The emperor’s presence marks the seriousness of the effort, and the Kievan prince’s failure to hold the walls marks the military result. Dristra, Dorostolon, and Silistra are names of that one city, and the city is what changed hands.',
      consequence: 'The fall of the fortress ended Svyatoslav’s Balkan venture. He surrendered the territory he had seized, and Byzantine authority replaced the Kievan occupation at Silistra. What 971 keeps is that transfer: an emperor who had come to the Danube, a prince who could not remain, and a city restored to the empire that had determined to recover it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Dorostolon', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://islamansiklopedisi.org.tr/silistre', publisher: 'TDV İslâm Ansiklopedisi' },
  ],
  story: {
    cause: "Kievan troops controlled Silistra along the river. Byzantium’s ruler led soldiers there in 971 to reclaim it.",
    what: "Byzantine soldiers surrounded Silistra and forced Svyatoslav’s surrender. Tzimiskes captured the town during 971.",
    consequence: "Svyatoslav abandoned Silistra and his Balkan conquests. Tzimiskes celebrated a decisive imperial triumph.",
  },
};

export const johnITzimiskes: EraFigure = {
  id: 'john_i_tzimiskes',
  name: 'John Tzimiskes',
  role: 'ruler',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'The siege page spells him John I Tzimiskes and gives him the victory at Dorostolon, modern Silistra, in 971. The chronology spells him John I Tzimisces and says he besieged Svyatoslav at Dristra. The Turkish encyclopaedia calls him the Byzantine emperor Ioannis Tzimiskes and says he took Silistre. The spellings stay in this note.',
  bio: {
    primary: 'John Tzimiskes, the Byzantine emperor, besieged Svyatoslav at Silistra in 971 and took the city from him.',
    secondary: 'John Tzimiskes is the emperor who in 971 carried the Byzantine attack to Silistra, the Danube fortress Svyatoslav of Kiev was holding. He besieged the city and captured it. The Kievan prince lost the town and the Balkan territory that depended on it. The life they share is that command and that capture.',
    university: 'John Tzimiskes stands as the Byzantine emperor who recovered Silistra in 971. Svyatoslav of Kiev held the fortress, also called Dorostolon and Dristra, and the emperor came against him, besieged the place, and took it. The Balkan occupation collapsed with the city. No birth, no path to the throne, and no later campaign enters the life. What remains is the sovereign who turned a Kievan garrison out of a Danube fortress in that year.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Dorostolon', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://islamansiklopedisi.org.tr/silistre', publisher: 'TDV İslâm Ansiklopedisi' },
  ],
};

export const sviatoslavI: EraFigure = {
  id: 'sviatoslav_i',
  name: 'Svyatoslav',
  role: 'ruler',
  country: 'Kiev',
  allegiance: 'Kievan Rus',
  note: 'The siege page calls him Svyatoslav I of Kiev. The chronology calls him Duke Svyatoslav I and says the peace forced him to give up Balkan territory. The Turkish encyclopaedia calls him the Rus leader Svjatoslav and says he was pursued to Silistre. His death on the road home is in the chronology only and stays out of the life.',
  bio: {
    primary: 'Svyatoslav of Kiev held Silistra in 971 until John Tzimiskes besieged him there and took the city.',
    secondary: 'Svyatoslav is the Kievan ruler whom the emperor John Tzimiskes besieged at Silistra in 971. He had carried a war into the Balkans and was holding that Danube fortress. The siege ended with the city lost and with his Balkan territory given up. The life is the occupation that failed in that year.',
    university: 'Svyatoslav of Kiev is the prince whose Balkan venture ended at Silistra in 971. He held the fortress when John Tzimiskes came against it, and he could not keep it. The capture turned him out of the city and out of the territory he had seized south of the Danube. No count of his earlier victories, and no death on a later road, enters the life. What remains is the Kievan ruler whom an emperor besieged and defeated at that fortress.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Dorostolon', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://islamansiklopedisi.org.tr/silistre', publisher: 'TDV İslâm Ansiklopedisi' },
  ],
};

export const battleOfTheMasts655: EraEvent = {
  id: 'battle_of_the_masts_655',
  date: '0655',
  precision: 'year',
  title: 'An Arab fleet destroys a Byzantine fleet',
  kind: 'battle',
  fronts: ['mediterranean', 'anatolia_and_levant'],
  countries: ['Arabs', 'Byzantine Empire'],
  figures: [],
  note: 'Wikipedia places the battle off the Lycian coast at Phoenice, modern Finike. Sirah Atlas also dates it to July 655 in the basin of Phoenix near modern Finike. The Encyclopedia.com chronology instead calls it the Battle of Attaleia off the coast of Asia Minor. Finike is therefore the identification used here, with the Attaleia alternative retained in the note.',
  mapNote: 'Finike, the identification used for the 655 Battle of the Masts; Attaleia remains an alternative in the chronology.',
  levels: {
    primary: {
      cause: 'In 655 a Byzantine fleet put to sea against an Arab fleet in the waters of the eastern Mediterranean.',
      what: 'The Arab fleet destroyed the Byzantine fleet. The fight is called the Battle of the Masts.',
      consequence: 'Byzantine sea power suffered a heavy defeat in 655. The Arab fleet had won the Battle of the Masts.',
    },
    secondary: {
      cause: 'Naval rivalry in the Mediterranean had reached a trial of fleets by 655. An Arab squadron and a Byzantine squadron met at sea. The empire still treated the water as its own, and the Arab ships had come far enough to challenge that claim. The year is the season of that meeting, whatever harbour later writers prefer for the coast nearby.',
      what: 'The Arab fleet destroyed the Byzantine fleet. Ships were lost in a fight that took the name Battle of the Masts, a title also given as the Battle of Attaleia. The action is a victory at sea for the Arab side and a disaster for the emperor’s ships. No town has to be agreed before the destruction itself is clear.',
      consequence: 'Byzantine command of these waters did not survive the day intact. An Arab fleet had beaten an imperial fleet in 655, and the Battle of the Masts became the name of that beating. The empire’s ships had been destroyed, and the sea fight stands as a marked reverse.',
    },
    university: {
      cause: 'The naval balance of the eastern Mediterranean was still an imperial presumption when 655 brought an Arab fleet against a Byzantine one. Constantinople’s rulers had long answered threats with ships. An Arab squadron now offered battle at sea rather than only along a beach. The cause is that challenge: an Arab fleet meeting the empire’s ships in open water, in a year both reports allow.',
      what: 'The Arab ships destroyed the Byzantine fleet. The engagement is remembered as the Battle of the Masts. Losses fell on the imperial side in a fight that was decided afloat, not by a storming of a harbour town. The name attaches to the masts of the vessels lashed into the combat, and the result is the ruin of the emperor’s squadron. What the year shows is a fleet wiped out.',
      consequence: 'Sea power shifted in that encounter. A Byzantine fleet had been destroyed, and an Arab fleet had done the destroying, so 655 is kept as a naval defeat for the empire. Later raids and later recoveries belong to other seasons. The consequence that stands with the battle is the loss of the imperial squadron and the fame of the fight called the Battle of the Masts.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Masts', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://sirah-atlas.com/en/battles/uthman-dhat-al-sawari', publisher: 'Sirah Atlas' },
  ],
  story: {
    cause: "Byzantine warships sailed into the eastern Mediterranean in 655. They confronted an Arab navy.",
    what: "Arab sailors shattered the imperial ships at sea. Chroniclers named this clash the Battle of the Masts.",
    consequence: "Byzantium’s naval dominance took a severe blow. Arab mariners proved their strength on open water.",
  },
};


export const sackOfThessaloniki904: EraEvent = {
  id: 'sack_of_thessaloniki_904',
  date: '0904',
  precision: 'year',
  title: 'Leo of Tripoli sacks Thessaloniki',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Byzantine Empire', 'Muslims'],
  figures: ['leo_of_tripoli'],
  note: 'Both place the sack in 904, name Leo of Tripoli, a convert to Islam, a fleet of 54 ships from Syria, and 22,000 captives from Thessaloniki, the city second only to Constantinople. One dates the fall of the city to 29 July and calls him a privateer who had first aimed at the capital. The other dates the sighting of the ships to 29 July, carries the assault into the next morning, and alone calls him Greek by birth. The day, the first target, and that origin stay out of the year.',
  mapNote: 'Thessaloniki, the Byzantine harbour city that Leo of Tripoli’s fleet sacked in 904.',
  levels: {
    primary: {
      cause: 'Leo of Tripoli brought a Muslim fleet of 54 ships against Thessaloniki in 904, while that Byzantine harbour city was still unready for an attack from the sea.',
      what: 'His crews broke in through the harbour side and sacked the city. They led away 22,000 people as captives.',
      consequence: 'Thessaloniki was left stripped of inhabitants and goods. The captives of 904 were the mark of Leo of Tripoli’s success.',
    },
    secondary: {
      cause: 'Years of quiet had left the empire’s second port careless about its waterfront. During the summer of 904 a convert to Islam approached from the Syrian coast with fifty-four vessels, aimed at the harbour city that stood next after the imperial capital.',
      what: 'Work on a stronger quay was unfinished when the galleys closed in. Boarders climbed from the water, forced a portal, and swept the lanes of that great port. Twenty-two thousand inhabitants were seized before the raiders drew off with their prisoners.',
      consequence: 'A proud Aegean harbour, next in rank after the imperial capital, had lost a mass of its residents to the squadron. The shame belonged to 904, and the prisoners travelled with the victors when those ships left the port behind.',
    },
    university: {
      cause: 'Ranked immediately behind the imperial capital, this great harbour was a prize worth a long voyage from the Syrian shore. Prolonged peace had dulled watchfulness along the waterfront. The officer who arrived in 904 was a convert to Islam at the head of fifty-four vessels. He directed that naval enterprise against a city that had felt secure behind its land walls, while the seaward side remained the weak face.',
      what: 'The blow fell on the weak seaward curtain. Ladders, fire set against the gates, and hulls brought up to the wall let the attackers cross onto the rampart. Inside, they killed along the streets and herded citizens aboard the ships. The crowd carried away is numbered at twenty-two thousand, a loss taken from the city itself before the ships withdrew. The harbour side was the face that failed.',
      consequence: 'What remained was a plundered port and a column of prisoners bound for distant anchorages. Imperial standing suffered in that same season, because the city next after the capital had been entered from the water and emptied of so many of its own. The year 904 keeps that wound: a fleet had come from Syria, and Thessaloniki had not held. Goods went with the prisoners.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Thessalonica_(904)', publisher: 'Wikipedia' },
    { url: 'https://www.medievalists.net/2022/12/sack-thessaloniki/', publisher: 'Medievalists.net' },
  ],
  story: {
    cause: "Leo of Tripoli sailed 54 warships toward Thessaloniki in 904. The Byzantine port lacked coastal defences.",
    what: "Raiders breached the waterfront and looted Thessaloniki. They carried off 22,000 prisoners.",
    consequence: "Thessaloniki lay emptied of wealth and residents. Capturing 22,000 people proved Leo’s devastating triumph.",
  },
};

export const leoOfTripoli: EraFigure = {
  id: 'leo_of_tripoli',
  name: 'Leo of Tripoli',
  role: 'commander',
  country: 'Muslims',
  allegiance: 'Muslims',
  note: 'One account calls him Greek by birth and a captive in youth. The other calls him a renegade and a privateer who first steered for Constantinople. Both make him a convert to Islam who brought 54 ships from Syria and took 22,000 captives at Thessaloniki in 904.',
  bio: {
    primary: 'Leo of Tripoli commanded the Muslim fleet of 54 ships that sacked Thessaloniki in 904 and took 22,000 captives.',
    secondary: 'Leo of Tripoli had accepted Islam before he held a fleet command. In 904 he sailed from Syria with fifty-four vessels, fell upon Thessaloniki, the city next after the imperial capital, and carried off twenty-two thousand of its people. The harbour city fell to him.',
    university: 'The commander remembered for the disaster of 904 had become a convert to Islam before he held this fleet. His enterprise that year was the naval descent on the empire’s second city. He brought fifty-four ships from the Syrian shore, forced the harbour, and left with a vast train of prisoners numbered at twenty-two thousand. The life is that command and that sack of Thessaloniki.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Thessalonica_(904)', publisher: 'Wikipedia' },
    { url: 'https://www.medievalists.net/2022/12/sack-thessaloniki/', publisher: 'Medievalists.net' },
  ],
};

export const battleOfSaucourt881: EraEvent = {
  id: 'battle_of_saucourt_881',
  date: '0881-08',
  precision: 'month',
  title: 'Louis III defeats the Vikings at Saucourt',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['West Francia', 'Vikings'],
  figures: ['louis_iii'],
  note: 'Both place a Frankish victory over Vikings at Saucourt in the Vimeu in August 881 and name Louis III. One dates the day to 3 August, sets his brother Carloman beside him, and repeats a chronicle tally of 9,000 dead. The other gives only the month, calls the ground a lieu-dit in the commune of Nibas, and traces his line to Charles the Bald. The day, the brother, the tally, and Nibas stay out of the retelling.',
  mapNote: 'The point marks Nibas, the commune named in the Annales de Normandie; Wikipedia gives Saucourt-en-Vimeu nearby, so the exact field is not claimed.',
  levels: {
    primary: {
      cause: 'In August 881 Louis III, king of West Francia, brought his army against Vikings who were raiding through the Vimeu.',
      what: 'The armies met at Saucourt. Louis’s soldiers defeated the Viking force in a pitched fight.',
      consequence: 'The success at Saucourt did not finish the Viking wars, yet August 881 gave West Francia a rare win under Louis III.',
    },
    secondary: {
      cause: 'Scandinavian bands had been striking towns across the north of the Frankish kingdom when the young ruler gathered a host. August 881 found those raiders in the Vimeu, and Louis III moved to meet the Viking company before it slipped away.',
      what: 'Contact came at the place called Saucourt. Frankish troops broke the Viking party in open combat, one of the few clear field victories that kingdom won against the northern pirates. The king’s soldiers held the ground when the clash ended.',
      consequence: 'The August fight checked that Viking company and cost them the haul they were carrying home. It still left the wider scourge unfinished, a local triumph for Louis III rather than the end of the northern invasions of West Francia.',
    },
    university: {
      cause: 'West Frankish government in the early 880s faced repeated northern landings, and Louis III was the king who answered one of them in person. The ground lay in the Vimeu, the district named in the longer form of the place. August 881 is the month of his march against a Viking company that had been raiding the Frankish north and was still abroad. He went himself, and no deputy stood in for the king.',
      what: 'Saucourt was where the collision occurred. Louis’s followers caught the raiders and beat them in the open. A praise-poem in the Frankish tongue, known in German as the Ludwigslied, celebrated the living king’s success. Annals and that poem keep this August fight in memory. The Vimeu was the countryside of the ground, and the Frankish host was the side that prevailed. The raiders did not hold.',
      consequence: 'Strategically the result was limited. The northerners were checked at Saucourt and lost the advantage of that raid, while the Viking problem in West Francia did not disappear with one field. August 881 remains a Frankish victory under Louis III. Memory kept the month, the king, and the Vimeu place together as one success the kingdom could name. The month stayed with that named victory.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Saucourt-en-Vimeu', publisher: 'Wikipedia' },
    { url: 'https://www.persee.fr/doc/annor_0003-4134_2003_num_53_4_1453', publisher: 'Annales de Normandie' },
  ],
  story: {
    cause: "Norse warbands plundered across Vimeu in August 881. West Francia’s ruler marched his soldiers out to intercept.",
    what: "Both sides fought a fierce battle at Saucourt. Louis’s troops defeated the Norse warband.",
    consequence: "Viking raids continued elsewhere after August 881. Still, Saucourt handed West Francia a rare triumph.",
  },
};

export const louisIii: EraFigure = {
  id: 'louis_iii',
  name: 'Louis III',
  role: 'commander',
  country: 'West Francia',
  allegiance: 'West Francia',
  note: 'One account dates 3 August, names Carloman beside him, and gives a tally of 9,000. The other gives August 881, the lieu-dit Saucourt, and his descent from Charles the Bald. The life keeps the August victory at Saucourt.',
  bio: {
    primary: 'Louis III, king of West Francia, defeated a Viking force at Saucourt in the Vimeu in August 881.',
    secondary: 'Louis III ruled West Francia when northern raiders were striking its towns. In August 881 he led a host into the Vimeu and beat a Viking company at Saucourt, a rare open-field success for the Frankish crown in that month.',
    university: 'The king who fought at Saucourt was Louis III, ruler in the West Frankish kingdom. August 881 is the month of his victory over Vikings in the Vimeu. A Frankish praise-song, the Ludwigslied, remembered him alive after the fight, which fixes the battle inside his reign. The life kept here is that command and that August success at Saucourt, a field the kingdom could name.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Saucourt-en-Vimeu', publisher: 'Wikipedia' },
    { url: 'https://www.persee.fr/doc/annor_0003-4134_2003_num_53_4_1453', publisher: 'Annales de Normandie' },
  ],
};

export const baghdad762: EraEvent = {
  id: 'baghdad_762',
  date: '0762',
  precision: 'year',
  title: 'Al-Mansur founds Baghdad',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Abbasid Caliphate'],
  figures: ['al_mansur'],
  note: 'Both date the foundation to 762, name the caliph al-Mansur, and call Baghdad the City of Peace. One says construction began on 2 August 762 and continued until 766. The other gives the year 762 and the official foundation of the capital. The August day and the later completion stay out of the year.',
  mapNote: 'Baghdad, the city the Abbasid caliph al-Mansur founded in 762 as his capital.',
  levels: {
    primary: {
      cause: 'In 762 the Abbasid caliph al-Mansur resolved to plant a new seat of government for his dynasty.',
      what: 'He founded Baghdad that year. The fresh city became the home of the Abbasid court.',
      consequence: 'From 762 Baghdad stood as al-Mansur’s capital, and the caliphate had a centre built for his own rule.',
    },
    secondary: {
      cause: 'After the change of dynasty the caliph needed a residence that was his, not a borrowed town. In 762 al-Mansur began Baghdad, the city that would carry the Abbasid household and take the official name City of Peace. Older residences no longer suited the court.',
      what: 'The foundation is that capital. Work opened in 762, and the round seat rose around the ruler’s house and the chief mosque. Baghdad was raised for the court, a new metropolis rather than a camp left over from an earlier power.',
      consequence: 'Once the caliph had his capital, Abbasid government had an address of its own. Baghdad, begun in 762 under the name City of Peace, grew into the metropolis later ages mean when they name that caliphate and its court. The choice of that year gave the dynasty its home.',
    },
    university: {
      cause: 'Abbasid sovereignty still lacked a purpose-built capital when al-Mansur fixed on a site for a new city. The year 762 is when that decision became brick and labour. He meant the place to house the court, and the foundation of Baghdad was the means. A capital ordered by the caliph, rather than inherited from a fallen rival, is what the year opened. Hired hands raised the walls he had commanded.',
      what: 'Baghdad rose as Madinat al-Salam, the City of Peace, a round city whose walls enclosed the ruler’s residence and the congregational mosque. An older village-name survived in the popular name of the ground. The act that matters is the caliph’s foundation of that seat in 762. The round plan set the palace amid the new walls, and the mosque stood inside them with the court.',
      consequence: 'For centuries afterwards the Abbasid caliphs were at home in the city he had ordered. The foundation of 762 shifted the weight of their government onto Baghdad and gave the dynasty a capital identified with al-Mansur. City of Peace was the official style, and Baghdad was the name that lasted. The court had a home from that year onward, and the caliphate took its address there.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Round_city_of_Baghdad', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/', publisher: 'Encyclopaedia Iranica' },
  ],
  story: {
    cause: "Abbasid ruler al-Mansur wanted a brand-new imperial headquarters. He began planning his capital in 762.",
    what: "Builders laid out Baghdad that same year. Royal courtiers and officials soon moved inside.",
    consequence: "Baghdad became the Abbasid dynasty’s heart from 762. Al-Mansur ruled his realm from this purpose-built centre.",
  },
};

export const alMansur: EraFigure = {
  id: 'al_mansur',
  name: 'Al-Mansur',
  role: 'ruler',
  country: 'Abbasid Caliphate',
  allegiance: 'Abbasid Caliphate',
  note: 'One account dates the start of building to 2 August 762 and the finish to 766. The other dates the foundation to 762 and names him the second Abbasid caliph. The day, the later year, and that ordinal stay out of the life.',
  story: 'The caliph raised a new capital in 762. Baghdad, also called the City of Peace, held his court.',
  bio: {
    primary: 'Al-Mansur, the Abbasid caliph, founded Baghdad in 762 and made the new city his capital.',
    secondary: 'Al-Mansur held the Abbasid caliphate when he decided the dynasty needed a capital of its own. In 762 he founded Baghdad, called also the City of Peace, and settled the court in the new city he had ordered built for his household.',
    university: 'The caliph who gave the Abbasids their famous capital was al-Mansur. In 762 he ordered Baghdad built as the official seat, under the name City of Peace, a round city for the court and its mosque. The foundation, rather than a later seizure of a metropolis already standing, is his act. What the life retains is the ruler who planted that city and made it the home of his government in the year the capital began.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Round_city_of_Baghdad', publisher: 'Wikipedia' },
    { url: 'https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/', publisher: 'Encyclopaedia Iranica' },
  ],
};

export const antioch969: EraEvent = {
  id: 'antioch_969',
  date: '0969',
  precision: 'year',
  title: 'The Byzantines take Antioch',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Arabs'],
  figures: [],
  note: 'Both date the recovery of Antioch to 969 and say Byzantine forces ended Arab rule there. One dates the siege from November 968 and the fall to 28 October, names the Hamdanid dynasty, and equates the city with modern Antakya. The other says three centuries of Arab rule ended and names no commander and no day. The October day, the Hamdanid name, Antakya, and the count of centuries stay out of the year.',
  mapNote: 'Antioch, the Syrian city Byzantine forces took back from Arab rule in 969.',
  levels: {
    primary: {
      cause: 'Arab rule still held Antioch when Byzantine forces set out, in 969, to take the Syrian city back.',
      what: 'The attackers took the city that year. Antioch left Arab hands and returned to the empire that had come for it.',
      consequence: 'Arab government in Antioch was finished. The Byzantine recovery of the city dates from 969.',
    },
    secondary: {
      cause: 'Antioch had remained an Arab possession along the Syrian coast, beyond the ordinary reach of the imperial court. Commanders in Byzantine service judged 969 the moment to close that distance. Their object was the city itself, a harbour and a stronghold whose loss had left the empire without its old Syrian seat. The operation exists because that seat was still held by others.',
      what: 'Byzantine soldiers entered Antioch and the Arab tenure ended. The taking was the work of imperial officers acting for the throne, and the city changed masters in 969. Walls that had sheltered an Arab garrison became imperial again. No neighbouring port has to be named before the change of possession is clear. The deed is the recovery of this one city.',
      consequence: 'Once Antioch was Byzantine, the long Arab hold on that Syrian city was over. Imperial authority stood where another power had stood. The year 969 marks the transfer, a restored possession rather than a raid that gathered plunder and left. Later governors would write of an Antioch inside the empire because this season had put it there.',
    },
    university: {
      cause: 'Strategic value, not a private quarrel, explains why 969 is remembered at Antioch. The empire wanted its Syrian city returned from Arab possession, and Byzantine commanders were the instrument of that wish. A metropolis on the Orontes plain had spent generations outside imperial obedience. Recovering it meant more than a border skirmish: it meant planting the throne’s authority in a place subjects of both powers could name. The year is the season chosen for that restoration.',
      what: 'What occurred was a capture. Antioch was taken, and Arab rule there ceased. Imperial officers carried the operation through, so the credit sits with the Byzantine side rather than with a nameless crowd. The city, not a camp in open country, is what changed hands. Siegecraft and a final entry belong to the same result: a fortified place compelled to receive its new masters. The military content of 969 is that compulsion and the surrender it produced.',
      consequence: 'The political map of northern Syria shifted with the city. Antioch, recovered, could again serve as an imperial centre rather than as an Arab stronghold facing the plateau. Byzantine power held it after 969, and Arab power did not. Subsequent campaigns along the same coast rest on that possession. A harbour city had changed sovereigns, and the empire could treat the place as its own once more.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Antioch_(968%E2%80%93969)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Imperial soldiers set their minds on a famous Syrian town.",
    what: "During 969 they broke into Antioch and kept it.",
    consequence: "The town’s old masters were gone. Imperial power remained.",
  },
};

export const seville913: EraEvent = {
  id: 'seville_913',
  date: '0913',
  precision: 'year',
  title: 'Abd al-Rahman III takes Seville',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Córdoba'],
  figures: ['abd_al_rahman_iii'],
  note: 'Both date the taking of Seville to 913 and name Abd al-Rahman III, also written Abd ar-Rahman. One dates the capitulation to 20 December and describes the lords of Seville and Carmona. The other says the capture left him controlling the Iberian Peninsula, a reach the longer telling does not grant for that single city. The December day and that peninsula-wide claim stay out of the year.',
  mapNote: 'Seville, the Andalusian city that capitulated to Abd al-Rahman III in 913.',
  levels: {
    primary: {
      cause: 'In 913 Abd al-Rahman III, emir of Córdoba, required Seville to accept his authority and sent men to obtain it.',
      what: 'Seville capitulated. The city that had stood against him yielded, and his officers took possession in 913.',
      consequence: 'From that surrender Seville belonged with Córdoba. The emir’s hold on the city is the result the year records.',
    },
    secondary: {
      cause: 'Córdoba’s young emir spent the opening of his reign bringing proud Andalusian towns to heel. Seville was among them. In 913 Abd al-Rahman III turned his strength on that city and demanded submission. Local lords had treated the place as their own. The cause of the operation is his refusal to leave so large a city outside the obedience he claimed.',
      what: 'Resistance at Seville ended in capitulation. The city opened to the emir’s authority during 913, and Córdoba’s men were in possession. What had been a defiant urban lordship became a place governed from the capital. The action is a surrender compelled by force, not a treaty signed between equals and not a battle fought in open country far from the walls.',
      consequence: 'Seville’s submission enlarged the territory Abd al-Rahman III could actually command. A great Andalusian city had acknowledged the emir, and Córdoba could treat the place as its own. The year 913 keeps that capitulation. Later marches against other strongholds belong to other seasons. What this season settled was the city on the river.',
    },
    university: {
      cause: 'The political problem of 913 was a city that had not yet bowed. Abd al-Rahman III ruled in Córdoba as emir, yet lordship on parchment is not lordship in a walled town. Seville still had men who answered to their own houses. Bringing that city to submission was how a new reign showed it could reach beyond the capital. The cause is that demonstration, dated to 913, and aimed at Seville by name.',
      what: 'The city gave way. Seville capitulated, and the emir’s authority replaced the local refusal. Officers sent from Córdoba took up the government of the place. Gates that had shut against the capital now opened to his men. No open-field slaughter has to be imagined before the result is clear: a fortified city accepted a master it had been withholding. The military content of the year is that compelled acceptance.',
      consequence: 'Córdoba’s reach now included Seville. Abd al-Rahman III had turned a reluctant city into a possession of his emirate, and the name of the sovereign could be spoken there without irony. Subsequent governors would collect what the city owed because this year had joined Seville to his rule. The consequence is geographic and dynastic at once: an emir, a surrendered metropolis, and a capital that could point to a new obedience.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Abd_al-Rahman_III', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "In 913 a Cordoban prince still wanted a great river town.",
    what: "Seville opened to him. His soldiers stayed inside the walls.",
    consequence: "From then the river town obeyed the prince at Córdoba.",
  },
};

export const justinianConstantinople705: EraEvent = {
  id: 'justinian_constantinople_705',
  date: '0705',
  precision: 'year',
  title: 'Justinian II retakes Constantinople',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire', 'Bulgaria'],
  figures: ['justinian_ii'],
  note: 'Both date 705, name Justinian II, a Bulgarian army, and the capture of Constantinople, after which Leontius and Tiberius were put to death. One gives the spring, a strength of 15,000, entry by a water conduit, and the day 21 August. The other says he beheaded Tiberius III Apsimar and killed Leontius, without a day or a number. The spring, the tally, the conduit, and the August day stay out of the year.',
  mapNote: 'Constantinople, which Justinian II seized in 705 with the help of a Bulgarian army.',
  levels: {
    primary: {
      cause: 'In 705 Justinian II advanced on Constantinople with a Bulgarian army, set on recovering the throne he had lost.',
      what: 'He seized the city. Constantinople came into his hands, and he was emperor within its walls again.',
      consequence: 'Leontius and Tiberius, the men who had ruled while he was away, were put to death after the capture.',
    },
    secondary: {
      cause: 'A deposed emperor does not regain a capital by title alone. Justinian II returned in 705, and a Bulgarian army came with him to the walls of Constantinople. The imperial city was held by others. His purpose was to enter it and to wear the crown again. The cause is that return, an exile turned into an attack on his own former seat.',
      what: 'Constantinople was seized. Justinian took control of the city, and the throne was his once more. Bulgarian help had brought him to the walls; the capture itself put him inside. The operation of 705 is that taking, a city compelled to accept the man it had driven out. He did not remain a claimant camped beyond the gates.',
      consequence: 'Power inside the capital changed hands with the capture. Leontius and Tiberius, who had governed during the absence, were put to death once Justinian was master again. The year leaves a restored emperor and two dead rivals. Bulgarian arms had served the entry. What endured was Justinian on the throne he had come to reclaim.',
    },
    university: {
      cause: 'Restoration, not a foreign conquest for its own sake, is the point of 705. Justinian II had been removed from rule, and he meant to have Constantinople back. A Bulgarian army supplied the force that stood before the walls while he pressed the claim. The capital of the empire was the prize, because an emperor without that city is only a wanderer with a title. The cause is his decision to retake the seat of power in that year.',
      what: 'The city was taken. Justinian seized Constantinople and resumed the imperial office inside it. Bulgarian soldiers had accompanied the attempt, and the result was a capital in his possession rather than a repulse at the rampart. The walls had failed to keep him outside. The deed is a capture followed by a restoration, two halves of one event. Subjects who asked who ruled could again be answered with his name.',
      consequence: 'The men who had occupied the throne in his absence did not survive the restoration. Leontius and Tiberius were put to death after Constantinople fell to him. A second reign opened on those killings and on the recovered city. Later quarrels with the same Bulgarian allies belong to another season. What 705 bequeaths is Justinian restored, the capital his, and the two displaced rulers dead.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Justinian_II', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "A banished ruler came back in 705. Bulgarian riders rode beside him.",
    what: "Together they seized the capital. He wore the crown inside it again.",
    consequence: "Leontius and Tiberius then lost their heads after the taking.",
  },
};

export const justinianIi: EraFigure = {
  id: 'justinian_ii',
  name: 'Justinian II',
  role: 'ruler',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'Both name Justinian II, the capture of Constantinople in 705 with a Bulgarian army, and the deaths of Leontius and Tiberius. One adds the spring, 15,000 horsemen, a water conduit, and 21 August. The other says he beheaded Tiberius III Apsimar and killed Leontius. Those extras stay out of the life.',
  bio: {
    primary: 'Justinian II regained Constantinople in 705 with a Bulgarian army, and afterwards had Leontius and Tiberius put to death.',
    secondary: 'Justinian II is the emperor who, in 705, came back to Constantinople with a Bulgarian army and seized the city. He had been driven from the throne. The return put him inside the capital again. Leontius and Tiberius, rulers of the interval, were then put to death. What remains is the restoration of 705 and the deaths of those two men.',
    university: 'The ruler who recovered his capital in 705 was Justinian II. Exile had taken the crown from him, and a Bulgarian army accompanied the attempt to win it back. Constantinople, the seat he had lost, was seized, and the imperial office was his again inside those walls. Leontius and Tiberius, the men who had governed while he was absent, were put to death once the city was his. A deposed sovereign, a foreign host before the capital, a city taken, and two rivals killed after the restoration: that is the reign’s return in this year. Later defeats against the same allies lie beyond the capture.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Justinian_II', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const theodoreCanterbury669: EraEvent = {
  id: 'theodore_canterbury_669',
  date: '0669',
  precision: 'year',
  title: 'Theodore of Tarsus becomes archbishop of Canterbury',
  kind: 'diplomacy',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['theodore_of_tarsus'],
  note: 'The life dates his consecration in Rome to 26 March 668 and his arrival in England, with Hadrian, to 27 May 669, and it gives his death as 19 September 690. The chronology dates Pope Vitalian’s appointment to 669, calls him the first archbishop of Canterbury, in Kent, and says he received authority over all English churches. The March day, the companion, the death year, the word first, and that claim of authority stay out of the year.',
  mapNote: 'Canterbury, the English see where Pope Vitalian made Theodore of Tarsus archbishop in 669.',
  story: {
    cause: 'Rome’s bishop had to fill an empty English see.',
    what: 'A man from Tarsus received Canterbury in 669.',
    consequence: 'That English church then stood under Theodore’s care.',
  },
  levels: {
    primary: {
      cause: 'Pope Vitalian had the naming of an archbishop, and the church that needed one was Canterbury.',
      what: 'He appointed Theodore of Tarsus to that office, and the year of the appointment is 669.',
      consequence: 'Canterbury gained its archbishop from the pope, and Theodore held the metropolitan chair.',
    },
    secondary: {
      cause: 'An archbishop is the bishop set over the other bishops of a church, and Canterbury was the church in England that held that rank. When the office stood open, the choice did not stay with a local king. Pope Vitalian, bishop of Rome, was the man who could name the next holder. The person he selected carried the name of his birthplace in his title: Theodore of Tarsus. The cause of the event is that vacancy at the English metropolitan church and a pope ready to fill it.',
      what: 'The appointment itself is the whole of the action. In 669 Pope Vitalian made Theodore of Tarsus archbishop of Canterbury. No army marched, and no city was stormed. A pope conferred the highest English bishopric on a man from Tarsus, and that man became the archbishop. The year is 669, the see is Canterbury, and the two names that belong with the grant are Vitalian and Theodore.',
      consequence: 'After the grant, the English church had an archbishop again, and the man in the office was Theodore of Tarsus. Canterbury was his see. The pope who had named him was Vitalian. The result that belongs to 669 is the filling of that metropolitan chair by the man the pope had chosen, and the English church had a head once more.',
    },
    university: {
      cause: 'Church order in early England ran through a metropolitan bishop at Canterbury, and a metropolitan chair cannot govern while it is empty. Filling it was a papal act, not a battle and not a royal election. Pope Vitalian held the power to name the next archbishop. The candidate who received the name was Theodore of Tarsus, identified by the city of his origin rather than by an English kingdom. The cause is therefore institutional: an open English archbishopric, and a pope who answered it by an appointment dated to 669.',
      what: 'What happened was the conferral of office. Theodore of Tarsus became archbishop of Canterbury because Pope Vitalian appointed him, and the year kept for that appointment is 669. The action has no siege and no slain king. It is the seating of one man in the senior bishopric of the English church, by authority that came from the pope. Canterbury is the church. Theodore is the archbishop. Vitalian is the pope who made the grant. Those three names, and the year, are the event.',
      consequence: 'The English dioceses thereafter had a metropolitan in place, and the metropolitan was the Tarsian whom Rome’s bishop had named. Canterbury, rather than a royal hall, was the seat of that authority. The appointment did not move a frontier or crown a new dynasty. It settled who would stand at the head of the English church from 669. The consequence that the year itself will bear is that Theodore of Tarsus was archbishop of Canterbury by the act of Pope Vitalian.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Theodore_of_Tarsus', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const theodoreOfTarsus: EraFigure = {
  id: 'theodore_of_tarsus',
  name: 'Theodore of Tarsus',
  role: 'archbishop',
  country: 'England',
  allegiance: 'Canterbury',
  note: 'One page dates the Roman consecration to 26 March 668, the landing in England to 27 May 669, and the death to 19 September 690, and it names Hadrian as his companion. The chronology dates the appointment to 669 and calls him the first archbishop, with authority over all English churches. The life keeps the office, the pope, and the year 669.',
  bio: {
    primary: 'Theodore of Tarsus is the archbishop whom Pope Vitalian appointed to Canterbury in 669.',
    secondary: 'The archbishop who received Canterbury in 669 was Theodore of Tarsus. Pope Vitalian made that appointment, and the church he was given is the metropolitan see of the English. The life is the office, the pope who conferred it, and the year of the grant. He is the man who stood at the head of that church because Vitalian had named him, not a king and not a general.',
    university: 'Theodore of Tarsus is remembered here for one appointment. In 669 Pope Vitalian made him archbishop of Canterbury, the senior bishopric of the English church. The name records his origin, and the office records what the pope gave him. No battle is attached to the life, and no royal title. What remains is the archbishop whom Vitalian placed over Canterbury in 669, and the metropolitan chair he then held for the English church by that papal grant.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Theodore_of_Tarsus', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const pepinKing751: EraEvent = {
  id: 'pepin_king_751',
  date: '0751',
  precision: 'year',
  title: 'Pepin the Short becomes king of the Franks',
  kind: 'succession',
  fronts: ['france_and_low_countries'],
  countries: ['Franks'],
  figures: ['pepin_the_short'],
  note: 'Wikipedia says Pepin was anointed a first time in 751 in Soissons and a second time in 754 at Saint-Denis. The Annals of Lorsch translation says Pipin was named king of the Franks in 751 and anointed in the city of Soissons. The chronology dates the deposition of Childeric III and Pepin’s kingship to 751. The year, kingship and Soissons are shared; the later Saint-Denis rite remains separate.',
  mapNote: 'Soissons, where Pepin was first anointed king in 751.',
  story: {
    cause: 'Childeric still wore the crown of the Franks.',
    what: 'In 751 Pepin deposed him and took the kingship.',
    consequence: 'The Franks had Pepin as king from that year.',
  },
  levels: {
    primary: {
      cause: 'Childeric III was king of the Franks when Pepin the Short moved to replace him.',
      what: 'Pepin deposed Childeric in 751 and was made king of the Franks in his place.',
      consequence: 'From 751 the Frankish crown belonged to Pepin the Short, and Childeric III no longer held it.',
    },
    secondary: {
      cause: 'Childeric III was still king of the Franks when Pepin the Short brought that kingship to an end. The change was not a war against a foreign people. It was the removal of one king by the man who then took the title. The cause of 751 is Pepin’s decision to depose Childeric and to become king of the Franks himself, so that the royal name and the leading man of the realm would be the same person.',
      what: 'The year holds two linked acts. Pepin the Short deposed Childeric III, and he became king of the Franks. The deposition and the accession belong to 751. Childeric left the throne. Pepin took it. The kingdom in which this happened is the kingdom of the Franks, and the men are named Pepin the Short and Childeric III. That substitution of one king for another is the whole of the event.',
      consequence: 'The Frankish kingdom had a new king. Pepin the Short ruled as king from 751, and Childeric III did not. The crown had changed hands inside the same realm, from the man who had worn it to the man who deposed him. The result kept here is the kingship of Pepin and the removal of Childeric, dated to 751, with the Frankish monarchy continuing under its new king.',
    },
    university: {
      cause: 'The Frankish king at the opening of 751 was Childeric III. Pepin the Short did not leave him in that office. The cause of the year is the removal of Childeric from the throne so that Pepin himself could be king. The realm is the same kingdom of the Franks before and after the change. Only the man who bore the royal title changed, and the change was a deposition. No foreign enemy had to be beaten before the crown moved.',
      what: 'Deposition and accession are one event. Pepin the Short put Childeric III off the Frankish throne and took the kingship. The year of that double act is 751. He is remembered as Pepin the Short, and the king he replaced is remembered as Childeric III. The realm is the kingdom of the Franks. There is no pitched battle that gives the year its name. The political content is the substitution of one king for another inside an existing monarchy, accomplished by Pepin and suffered by Childeric.',
      consequence: 'After 751 the Frankish king was Pepin the Short. Childeric III was no longer king. The monarchy continued, but its occupant had changed by removal rather than by a quiet inheritance from father to son. That is the result the year has to carry: a deposed king, a new king, and a Frankish crown that had passed from Childeric to Pepin. The kingdom he then ruled is the kingdom of the Franks, and the year of the passage is 751.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pepin_the_Short', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://sourcebooks.fordham.edu/source/lorsch1.asp', publisher: 'Fordham University' },
  ],
};

export const pepinTheShort: EraFigure = {
  id: 'pepin_the_short',
  name: 'Pepin the Short',
  role: 'ruler',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One page anoints him at Soissons in 751 and at Saint-Denis in 754, and it calls him mayor of the palace before the deposition. The chronology says that in 751 he deposed Childeric III and became king of the Franks. The town, the second rite, and the mayoral title stay out of the life.',
  story: 'He removed Childeric III in 751 and took the Frankish crown.',
  bio: {
    primary: 'Pepin the Short deposed Childeric III in 751 and became king of the Franks.',
    secondary: 'Pepin the Short is the Frankish king who took the crown in 751 by deposing Childeric III. The life is that removal and that accession. He ended Childeric’s kingship and began his own in the same year, inside the kingdom of the Franks. The man and the year and the deposed king are the whole of what the two reports share.',
    university: 'The king who replaced Childeric III was Pepin the Short, and the year of the replacement was 751. He deposed the reigning Frankish king and became king himself. The life does not rest on a battlefield. It rests on a change of occupant in an existing monarchy: Childeric put off the throne, and Pepin set upon it, in the kingdom of the Franks. That deposition and that accession are the reign’s opening as the two reports give it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pepin_the_Short', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const sicilyConquest902: EraEvent = {
  id: 'sicily_conquest_902',
  date: '0902',
  precision: 'year',
  title: 'Muslim forces complete the conquest of Sicily',
  kind: 'invasion',
  fronts: ['italy', 'mediterranean'],
  countries: ['Muslims', 'Byzantine Empire'],
  figures: [],
  note: 'The conquest page dates the war from June 827 to August 902 and says the last major Byzantine stronghold, Taormina, fell, which it calls the effective end of Byzantine Sicily. It also uses the Aghlabid name. The chronology says the Byzantine island of Sicily fell to the Muslims in 902 after raids that began in 827. Taormina, the months, and the Aghlabid name stay out of the year.',
  mapNote: 'The point marks Sicily, the island whose conquest was completed in 902; Taormina is not used as a separate point.',
  story: {
    cause: 'Muslim forces had been attacking Byzantine Sicily since 827.',
    what: 'In 902 they completed the conquest of the island.',
    consequence: 'Sicily passed from Byzantine rule into Muslim hands.',
  },
  levels: {
    primary: {
      cause: 'Raids that opened in 827 had left Byzantine Sicily under a long Muslim assault.',
      what: 'The conquest reached its end in 902, and the island was no longer a Byzantine possession.',
      consequence: 'Muslim rule replaced Byzantine government in Sicily once that long war closed.',
    },
    secondary: {
      cause: 'Sicily was a Byzantine island when Muslim forces began a series of attacks in 827. The fighting did not finish in a single season. Year after year the invaders pressed a possession that the empire still counted as its own, and the island did not fall at the first landing. The cause of the final year is that unfinished conquest: a war opened in 827 and still short of completion when 902 began.',
      what: 'Completion came in 902. Muslim forces brought the conquest of Sicily to an end, and the Byzantine island passed out of imperial hands. The action is the close of a war, not a new landing and not the first siege. What 902 adds to the long assault is the finish. Sicily, which had been Byzantine, was conquered by the Muslims who had been attacking it since 827.',
      consequence: 'The island’s government changed with that finish. Byzantine Sicily had a Muslim master once the conquest was complete, and 902 is the year of the completion. The attacks that started in 827 had a last season. Afterwards the island was no longer a Byzantine possession. The result is a conquered Sicily and the end of imperial government there.',
    },
    university: {
      cause: 'Islands change masters slowly when the defender still holds ground and the attacker must keep returning. Sicily was such a case. Muslim expeditions had been striking the Byzantine island since 827, and imperial government had not ended at the first landing. The cause of 902 is the length of that effort: attacks under way since 827, and a Byzantine island not yet fully conquered. The attacker was Muslim. The possessor, until the end, was the Byzantine Empire, and the unfinished war is what made a final year necessary.',
      what: 'The last season is 902. In that year the Muslim conquest of Sicily was completed, and the Byzantine island fell. The event stated in common is the fall of the island, after attacks that had begun in 827. Muslim forces finished what they had started. Sicily ceased to be a Byzantine possession. The military content of the year is that ending, the close of a conquest rather than the opening of one.',
      consequence: 'Possession of the island is the consequence. A territory that had belonged to the Byzantine Empire was, from 902, in Muslim hands, the conquest having run from 827 to that final year. Imperial authority on Sicily did not survive the completion. What 902 settled is the end of Byzantine Sicily and the success of the Muslim conquest that had opened in 827, a change of master for the whole island.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Muslim_conquest_of_Sicily', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};


export const domeOfTheRock691: EraEvent = {
  id: 'dome_of_the_rock_691',
  date: '0691',
  precision: 'year',
  title: 'The Dome of the Rock is completed in Jerusalem',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Jerusalem'],
  figures: ['abd_al_malik'],
  note: 'The building page dates Abd al-Malik’s order to 691–692, during the Second Fitna, and it reads an inscription as the year the monument was first completed, 72 AH (691/2). It places the Dome on the Temple Mount in the Old City of Jerusalem. The chronology dates 691 and says the Dome of the Rock in Jerusalem, built by Abd al-Malik ibn Marwan, was completed. The span into 692, the Fitna, the inscription, and the Temple Mount stay out of the year.',
  mapNote: 'Jerusalem, where the Dome of the Rock was completed in 691 for Abd al-Malik.',
  story: {
    cause: 'Abd al-Malik wanted a Muslim shrine in Jerusalem.',
    what: 'The Dome of the Rock was completed there in 691.',
    consequence: 'That shrine has marked Jerusalem since the year closed.',
  },
  levels: {
    primary: {
      cause: 'Abd al-Malik had the Dome of the Rock raised in Jerusalem, and 691 is the year of its completion.',
      what: 'The Dome of the Rock was finished over the sacred rock inside Jerusalem during 691.',
      consequence: 'Jerusalem kept the finished shrine, and Abd al-Malik’s name stayed with the work.',
    },
    secondary: {
      cause: 'Older sanctuaries already stood in Jerusalem when a Muslim patron chose to finish a monument upon the rock itself. The year attached to that finish is 691. The work was pressed on until a building whose name is the Dome of the Rock covered the stone, rather than leave it without a Muslim shelter. Nothing smaller than that decision explains why the year is remembered in the city.',
      what: 'Completion, not a siege and not a coronation, is the deed. During 691 the Dome of the Rock was brought to a finish in Jerusalem for Abd al-Malik. The structure rose over the rock and took the form that still carries his patronage. What the year records is a finished monument, dated to 691, standing in the city under the name he gave the work.',
      consequence: 'After that finish Jerusalem possessed a Muslim monument on the rock, and the man linked with it is Abd al-Malik. The Dome of the Rock remained the building the year had completed. Later repairs belong to other centuries. What 691 handed the city is the completed shrine and the patron whose order produced it.',
    },
    university: {
      cause: 'Sacred ground in Jerusalem already crowded the rock before any shell was closed over it. A patron with the means to command the work, Abd al-Malik, elected to bring a Muslim edifice to completion there. The chronological anchor is 691. The motive that the year itself will bear is architectural and devotional at once: a finished covering for the rock, undertaken so that a Muslim monument would occupy that ground. No army has to be imagined before the undertaking makes sense.',
      what: 'The fabric was closed. In 691 the Dome of the Rock reached completion in Jerusalem, the work associated with Abd al-Malik. A sanctuary stood over the stone, and the building took the title by which it is still known. The action is the ending of construction, a patron’s monument finished in that year, not a battle joined outside the walls and not a treaty signed in a hall. Craft, stone, and a date are the content.',
      consequence: 'The skyline of Jerusalem thereafter included the completed Dome of the Rock, and Abd al-Malik remained the patron joined to 691. Possession of a finished sanctuary, rather than a promise of one, is what the year settled. Later hands might repair the shell. They would be repairing a monument this completion had already given the city. The durable result is that building, on that rock, dated to 691.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Dome_of_the_Rock', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const abdAlMalik: EraFigure = {
  id: 'abd_al_malik',
  name: 'Abd al-Malik',
  role: 'ruler',
  country: 'Jerusalem',
  allegiance: 'Jerusalem',
  note: 'The building page calls him the man whose orders began the Dome during the Second Fitna in 691–692, and the builder named on the inscription. The chronology calls him Abd al-Malik ibn Marwan and says he built the Dome of the Rock in Jerusalem, completed in 691. The Fitna, the patronymic, and the inscription stay out of the life.',
  story: 'This caliph receives credit for the shrine’s finish. The monument stood complete for him that year.',
  bio: {
    primary: 'Abd al-Malik is the patron for whom the Dome of the Rock in Jerusalem was completed in 691.',
    secondary: 'Abd al-Malik is remembered here for one building. In 691 the Dome of the Rock was completed in Jerusalem, and he is the man the reports join to that finish. The life is the patron and the shrine, not a reign told year by year. Jerusalem holds the monument. He holds the credit for its completion in that year.',
    university: 'The figure these reports will both carry is Abd al-Malik, and the deed they will both give him is the Dome of the Rock. Jerusalem is the city, and 691 is the year of completion. No battle is attached to the life, and no second city. What remains is the patron whose monument was finished on the rock in Jerusalem in 691, and the building that still bears the association with his name.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Dome_of_the_Rock', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const lateran649: EraEvent = {
  id: 'lateran_649',
  date: '0649',
  precision: 'year',
  title: 'Pope Martin condemns Monothelitism at the Lateran',
  kind: 'diplomacy',
  fronts: ['italy'],
  countries: ['Rome'],
  figures: ['martin_i'],
  note: 'The council page holds the synod of 649 in the Basilica of St John Lateran, to condemn Monothelitism, and a caption places that basilica in medieval Rome. It also names Maximus the Confessor beside Pope Martin I. The chronology dates 649, calls the meeting the Lateran Synod in Rome, and says Pope Martin I condemned Monothelitism as heretical. The basilica’s full dedication, Maximus, and the word heretical stay out of the year.',
  mapNote: 'Rome, where Pope Martin I held the Lateran synod of 649 and condemned Monothelitism.',
  story: {
    cause: 'A quarrel over Christ’s nature divided the churches.',
    what: 'Pope Martin held a Lateran synod at Rome in 649.',
    consequence: 'That Roman synod condemned the teaching called Monothelitism.',
  },
  levels: {
    primary: {
      cause: 'Pope Martin I summoned a synod to the Lateran in Rome against Monothelitism.',
      what: 'In 649 the Lateran synod condemned Monothelitism before the bishops gathered at Rome.',
      consequence: 'Rome’s Lateran had rejected that teaching, and Martin’s synod of 649 stood.',
    },
    secondary: {
      cause: 'Eastern teaching about the person of Christ had reached a point where Rome would not stay silent. Pope Martin I brought bishops to the Lateran, inside the city, so that Monothelitism could be faced in public. The year of that gathering is 649. A doctrine, a pope, and a Roman meeting-place are what opened the session.',
      what: 'The synod did what it had been called to do. At the Lateran in Rome, in 649, Monothelitism was condemned. Pope Martin I presided over a censure, not over a battlefield. The bishops’ answer was a rejection of that teaching. What the year keeps is the condemnation issued in the city.',
      consequence: 'Once the censure had been spoken, Monothelitism stood condemned by the Lateran synod of 649. Rome, through Pope Martin I, had given its answer. The result is a rejected doctrine and a pope whose name belongs with the meeting. Later trials of the man are another season. This year ends with the condemnation.',
    },
    university: {
      cause: 'Christological argument had split churches that still claimed one faith. Monothelitism was the formula under challenge, and Pope Martin I was the bishop who would not leave it unanswered. He assembled a synod at the Lateran in Rome. The year is 649. The cause is institutional: a disputed account of Christ, a Roman see prepared to judge it, and a pope willing to put that judgement into a formal session rather than into a letter alone.',
      what: 'Judgement was delivered in the session. The Lateran synod of 649 condemned Monothelitism, with Pope Martin I at its head, and the place of the condemnation was Rome. No city was stormed. The instrument was an assembly of bishops and a spoken rejection. What the meeting produced is a censure attached to that year, that pope, and that Roman church. The teaching under the ban is Monothelitism.',
      consequence: 'The doctrinal result is a condemnation that Rome could cite. Monothelitism had been rejected at the Lateran in 649, and Pope Martin I was the pontiff of the synod. Authority in the argument shifted towards the see that had hosted the meeting. The year does not have to narrate the pope’s later captivity before its own result is clear. What 649 settled is the Lateran censure, given in Rome, against that teaching.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Lateran_Council_of_649', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const martinI: EraFigure = {
  id: 'martin_i',
  name: 'Pope Martin I',
  role: 'pope',
  country: 'Rome',
  allegiance: 'Rome',
  note: 'The council page names Pope Martin I among those who took part, and it says he was later abducted and tried. The chronology says that in 649 he condemned Monothelitism at the Lateran Synod in Rome, and it calls the doctrine heretical. The abduction and the word heretical stay out of the life.',
  bio: {
    primary: 'Pope Martin I held the Lateran synod at Rome in 649 and condemned Monothelitism.',
    secondary: 'Pope Martin I is the bishop who brought the Lateran synod together at Rome in 649. The life is that meeting and the condemnation of Monothelitism which it issued. He stands as the pope of the censure, not as a general and not as a king. Rome is the city, the Lateran is the church, and 649 is the year.',
    university: 'The pontiff these reports share is Pope Martin I. In 649 he held a synod at the Lateran in Rome, and the synod condemned Monothelitism. The life does not reach past that condemnation. It is the pope who put a disputed teaching before an assembly in Rome and who is remembered for the censure the assembly gave. The year, the city, and the doctrine are the whole of the life.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Lateran_Council_of_649', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const olgaConstantinople957: EraEvent = {
  id: 'olga_constantinople_957',
  date: '0957',
  precision: 'year',
  title: 'Olga of Kiev is baptised in Constantinople',
  kind: 'diplomacy',
  fronts: ['eastern_europe', 'anatolia_and_levant'],
  countries: ['Kiev', 'Constantinople'],
  figures: ['olga_of_kiev'],
  note: 'The princess’s page says Church Slavonic sources place her baptism in Constantinople in 957, and it adds that Byzantine sources make her a Christian before that visit, with a possible earlier rite in Kiev. The chronology dates 957, calls her the widow of Prince Igor of Kiev and regent for their son Svyatoslav, and says she was baptised in Constantinople. The earlier rite, the widowhood, the regency, the son’s name, and the Byzantine disagreement stay out of the year.',
  mapNote: 'Constantinople, where Olga of Kiev was baptised in 957.',
  story: {
    cause: 'Olga of Kiev sought Christian baptism in the east.',
    what: 'In 957 she was baptised at Constantinople itself.',
    consequence: 'A ruler from Kiev had entered the Christian faith.',
  },
  levels: {
    primary: {
      cause: 'Olga of Kiev received Christian baptism in the city of Constantinople during 957.',
      what: 'The rite was performed at Constantinople in 957, and Olga of Kiev was the woman baptised.',
      consequence: 'After 957 Olga of Kiev was a Christian, baptised in the city of Constantinople.',
    },
    secondary: {
      cause: 'A princess whose power lay in Kiev came to a distant city for a religious change. The city was Constantinople. The year was 957. Olga of Kiev is the woman the reports name. The cause is her arrival at that city in order to pass into the Christian faith, not a campaign and not a treaty about trade.',
      what: 'Baptism is the act. In 957 Olga of Kiev was baptised in Constantinople. Water and a new allegiance, rather than a sword, are what the year contains. The woman from Kiev became a Christian in that city. Constantinople alone is where the rite is placed.',
      consequence: 'Once the rite was done, Olga of Kiev could be spoken of as a Christian, and Constantinople was the place of that change in 957. The faith she had entered was the faith of the city that had baptised her. What the year leaves is a baptised princess and the city of the baptism.',
    },
    university: {
      cause: 'Religious allegiance in the north was still open when a woman who ruled from Kiev presented herself for baptism. Olga of Kiev is that woman. Constantinople is the city that received her. The year kept for the rite is 957. The cause is personal and political together: a northern ruler seeking Christian initiation in that city, rather than a war fought along a river. No army has to march before the purpose of the year is plain.',
      what: 'Initiation took place in the city. Olga of Kiev was baptised at Constantinople in 957, and the baptism is the whole of the action. The day is not told as a siege or a coronation. It is told as a rite: a woman from Kiev received into the Christian faith inside Constantinople. The name, the city, and the year are the event.',
      consequence: 'A Christian princess is the result the year will bear. Olga of Kiev left the rite of 957 as one who had been baptised, and Constantinople remained the city of that baptism. Northern rule and imperial religion had touched in a single ceremony. Later conversions of her people are another generation. What 957 settled is her own passage into the faith, accomplished in that city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Olga_of_Kiev', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const olgaOfKiev: EraFigure = {
  id: 'olga_of_kiev',
  name: 'Olga of Kiev',
  role: 'ruler',
  country: 'Kiev',
  allegiance: 'Kiev',
  note: 'The princess’s page reports a Church Slavonic baptism in Constantinople in 957 and a Byzantine reading that she was already Christian. The chronology calls her the widow of Prince Igor and regent for Svyatoslav, and it dates the Constantinople baptism to 957. The life keeps the baptism, the city, and the year.',
  bio: {
    primary: 'Olga of Kiev was baptised in the city of Constantinople in the year 957.',
    secondary: 'Olga of Kiev is the ruler whose baptism the reports place in Constantinople in 957. The life is that rite and that city. She came from Kiev and was received into the Christian faith there during that year. No battle is attached to her, and no second town.',
    university: 'The woman these reports share is Olga of Kiev. In 957 she was baptised in Constantinople, and the life does not reach past that baptism. It is the ruler from Kiev who received Christian initiation in that city, and who is remembered for the rite dated to that year. The city and the faith are the whole of what the two reports give her.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Olga_of_Kiev', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const quinisext692: EraEvent = {
  id: 'quinisext_692',
  date: '0692',
  precision: 'year',
  title: 'Justinian II holds the Quinisext Council',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire'],
  figures: ['justinian_ii'],
  note: 'The council page says the Quinisext Council, often called the Council in Trullo, was held in 692 at Constantinople under Justinian II, in a domed hall of the Imperial Palace, to supply disciplinary canons the fifth and sixth councils had omitted. The chronology says Byzantine emperor Justinian II convenes the Quinisext Council at Constantinople, and that it settles the biblical canon and other doctrinal matters. The hall, the palace, the omitted canons, the biblical canon, and the name Trullo stay out of the year.',
  mapNote: 'Constantinople, where Justinian II held the Quinisext Council in 692.',
  story: {
    cause: 'Justinian II called churchmen to the imperial city.',
    what: 'They held the Quinisext meeting there in 692.',
    consequence: 'The city kept that council under his name.',
  },
  levels: {
    primary: {
      cause: 'In 692 Justinian II summoned the Quinisext Council to meet at Constantinople.',
      what: 'The council sat in Constantinople. Churchmen attended the Quinisext assembly during that year.',
      consequence: 'Constantinople had received the Quinisext Council, and Justinian II remained the emperor who called it.',
    },
    secondary: {
      cause: 'Church order in the empire still wanted a formal sitting, and the man who could command one was the emperor. He chose his own capital. Justinian II is that emperor, Constantinople is that capital, and 692 is the year. The sitting he obtained is known as the Quinisext Council. A hall in the imperial city, not a camp outside a fortress, is where the churchmen were asked to gather.',
      what: 'The assembly did take place. During 692 the Quinisext Council was held at Constantinople, with Justinian II as the emperor under whom it sat. Churchmen came to the capital for a council, and the council was held. What the year records is that meeting in the city, a gathering of the church under the emperor who had called it, not a siege and not a coronation.',
      consequence: 'Once the sitting had been held, Constantinople was the city of the Quinisext Council and 692 was its year. Justinian II remained the emperor joined to the assembly. The capital had hosted the churchmen. Later quarrels about any decrees belong to other seasons. What this year leaves is the council itself, held in the imperial city under that emperor.',
    },
    university: {
      cause: 'Imperial capitals collect unfinished church business as well as armies. In 692 the emperor who chose to face that business was Justinian II, and the city he chose was Constantinople. A council, rather than a campaign, was the instrument. The name the meeting carries is Quinisext. He did not ask a frontier town to host it. The purpose that the year will bear is institutional: an emperor, a capital, and a formal church assembly convened in that place during that year. No fleet has to be imagined before the purpose is plain.',
      what: 'The assembly was held. At Constantinople in 692 the Quinisext Council sat under Justinian II. Churchmen gathered in the imperial city because an emperor had summoned them there. The action is the holding of the council, a session in the capital, not a battle joined on a river and not a treaty signed in a camp. The name, the city, the emperor, and the year are the event. Decrees may follow a sitting. The year itself is the council in session at the capital.',
      consequence: 'A council that has actually sat is the result the year will bear. The Quinisext Council had been held at Constantinople in 692, and Justinian II was the emperor of that sitting. Authority to address the church’s business had been exercised in the capital. A later answer from Rome is a further season. What 692 settled is that the council met, in that city, under that emperor, as a finished assembly rather than a plan.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Quinisext_Council', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const ottoItaly982: EraEvent = {
  id: 'otto_italy_982',
  date: '0982',
  precision: 'year',
  title: 'A Muslim force defeats Otto II in Italy',
  kind: 'battle',
  fronts: ['italy', 'german_lands'],
  countries: ['Germany', 'Italy'],
  figures: ['otto_ii'],
  note: 'The battle page titles the fight the Battle of Stilo, also the Battle of Cape Colonna and the Battle of Crotone, and says it was fought on 13 or 14 July 982 near Crotone in Calabria. It calls Otto II Holy Roman Emperor and names the emir Abu’l-Qasim. The chronology files 982 and says German king Otto II’s troops are defeated by Muslim forces near Stilo in southern Italy. The July days, Calabria, Crotone, Cape Colonna, Stilo, the imperial title, and the emir stay out of the year, which keeps the defeat in Italy.',
  mapNote: 'Italy, where a Muslim force defeated Otto II’s German army in 982.',
  story: {
    cause: 'Soldiers from Germany crossed south into the peninsula.',
    what: 'Muslim fighters then crushed Otto’s host during 982.',
    consequence: 'The southern expedition then closed without a victory.',
  },
  levels: {
    primary: {
      cause: 'Otto II brought German troops into Italy, and 982 is the year a Muslim force faced them.',
      what: 'The Muslim force defeated Otto II. His German army lost the fight in Italy during 982.',
      consequence: 'Italy remained beyond the German army. Otto II’s campaign of 982 had ended in defeat.',
    },
    secondary: {
      cause: 'A German ruler took his soldiers into Italy, and the year of that effort is 982. Otto II is the ruler. Muslim fighters met an army that had come from Germany, and the peninsula was the ground of the meeting. The cause is that armed entry: German troops in Italy, in a year when a Muslim force was ready to give battle. Italy itself is where the sides closed.',
      what: 'Combat went against the Germans. In 982 the Muslim force defeated the troops Otto II had brought into Italy. The action is a lost battle, not a siege that ended in surrender and not a parade into a friendly city. German soldiers were beaten. What the year keeps is that defeat, suffered in Italy by the army of Otto II.',
      consequence: 'The campaign closed on a loss. Otto II did not come away from 982 as the victor in Italy, and the Muslim force was the side that had won. A German army had been beaten, and the year ends on that reverse. Later visits by German kings to the peninsula are another season. What 982 leaves is a defeated German army and a Muslim victory in Italy.',
    },
    university: {
      cause: 'German power tested Italy in a year when Muslim arms were already present in the south of the peninsula. Otto II is the ruler who brought the host. The year is 982. He did not stay beyond the Alps. The cause is an expedition: German soldiers sent into Italy, and a Muslim adversary able to meet them there. A crown worn at home does not fight the battle. The men who marched, and the year they marched, are what open the event.',
      what: 'The encounter was a beating. Muslim fighters defeated the German troops of Otto II in Italy during 982. No city has to be captured for the military result to be clear, and none is claimed here. The content of the year is a field lost by the army that had come from Germany. Otto II’s soldiers did not hold. The Muslim force left the field as the winner of that fight.',
      consequence: 'Failure of the expedition is the political residue. In 982 a German army under Otto II was defeated in Italy by a Muslim force, and the campaign did not deliver Italy to him. The reverse belongs to that year and to that ruler. Later emperors might return to the peninsula. They would be returning after a loss this year had already recorded. What stands is the defeated host and the Muslim victory.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stilo', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const ottoIi: EraFigure = {
  id: 'otto_ii',
  name: 'Otto II',
  role: 'ruler',
  country: 'Germany',
  allegiance: 'Germany',
  note: 'The battle page calls him Holy Roman Emperor Otto II and places his defeat on 13 or 14 July 982 near Crotone. The chronology calls him German king Otto II and says his troops were defeated by Muslim forces near Stilo in the 982 entry. The titles, the July days, and the two town names stay out of the life, which keeps the German ruler defeated in Italy in 982.',
  bio: {
    primary: 'Otto II is the German ruler whose army a Muslim force defeated in Italy in 982.',
    secondary: 'Otto II is remembered here for a lost campaign. In 982 he led German troops into Italy, and a Muslim force defeated them. The life is that defeat, not a coronation and not a reign told year by year. Italy is the land. He is the ruler whose army lost. What remains is the man who took Germans into Italy in 982 and did not win.',
    university: 'The figure these reports will both carry is Otto II, and the deed they will both give him is a defeat in Italy. The year is 982. A Muslim force beat the German army he had brought into the peninsula. No town is attached to the life. What remains is the ruler whose soldiers lost in Italy in 982, and the campaign that closed on that loss. He stands as the leader of a beaten host, not as the winner of a siege and not as the founder of a city. The life stops at the reverse.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stilo', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const erikGreenland982: EraEvent = {
  id: 'erik_greenland_982',
  date: '0982',
  precision: 'year',
  title: 'Erik the Red settles Greenland',
  kind: 'invasion',
  fronts: ['scandinavia'],
  countries: ['Iceland', 'Greenland'],
  figures: ['erik_the_red'],
  note: 'Wikipedia dates Erik’s exile and exploration to around 982 and says he returned with colonists in 985, when the Eastern Settlement was established. It places Brattahlíð near present-day Narsarsuaq in Qassiarsuk. NASA identifies Qassiarsuk as the site of Brattahlíð, founded by Erik the Red, with settlers arriving in 985. The chronology dates 982 and calls it settlement. The year kept is 982 for the exile and exploration; the later settlement date is noted.',
  mapNote: 'Qassiarsuk, the present site of Brattahlíð, Erik the Red’s Greenland estate.',
  story: {
    cause: 'Erik the Red was driven out of Iceland.',
    what: 'In 982 he explored Greenland and settled there.',
    consequence: 'A Norse settlement then stood on that island.',
  },
  levels: {
    primary: {
      cause: 'Exiled from Iceland, Erik the Red turned toward Greenland, and 982 is the year of that departure.',
      what: 'During 982 Erik the Red explored Greenland and made a settlement on the island.',
      consequence: 'After 982 Greenland held a settlement begun by Erik the Red, the man exiled from Iceland.',
    },
    secondary: {
      cause: 'A man no longer allowed to remain in Iceland looked west for a place to live. Erik the Red is that man. The year of his exile and of his sailing is 982. Greenland is the island he reached. The cause is the banishment from Iceland and the decision to go on, not a war declared against a king and not a treaty signed in a hall.',
      what: 'Exploration became a settlement. In 982 Erik the Red travelled about Greenland and settled on the island. The deed is a founding of a home, not a sack and not a coronation. He had left Iceland under exile. What the year records is his arrival and his staying, a Norse household planted on Greenland during 982.',
      consequence: 'Greenland was no longer only a rumour once Erik the Red had settled there. The island held a settlement dated to 982, begun by a man exiled from Iceland. Later voyages by his children belong to other years. What this year leaves is Erik on Greenland, and a Norse settlement standing where he had chosen to remain.',
    },
    university: {
      cause: 'Exile is a political fact as well as a personal one. Erik the Red could not remain in Iceland, and 982 is the year attached to that exclusion and to the voyage that followed. Greenland was the island beyond. The cause is his departure under banishment, undertaken so that a man shut out of Iceland might live somewhere else. No army has to be raised before the purpose of the year is plain. An exile, a ship, and an island are enough.',
      what: 'The voyage ended in occupation. During 982 Erik the Red explored Greenland and settled upon it, making a home on the island after Iceland had expelled him. The action is that settlement, a Norse presence established where he had landed, not a battle fought for a walled town. What the year contains is the passage from exile to a dwelling. Greenland is the place of the dwelling. Erik the Red is the man who made it.',
      consequence: 'An inhabited island is the result the year will bear. Greenland, after 982, held a settlement founded by Erik the Red, the exile from Iceland. Norse life had a foothold on the island he had reached from that exile. What 982 settled is his own passage: out of Iceland, onto Greenland, and into a settlement that the year can date. He remained on Greenland after the voyage.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Erik_the_Red', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
    { url: 'https://science.nasa.gov/earth/earth-observatory/brattahlid-norse-greenland-5548/', publisher: 'NASA' },
  ],
};

export const erikTheRed: EraFigure = {
  id: 'erik_the_red',
  name: 'Erik the Red',
  role: 'explorer',
  country: 'Greenland',
  allegiance: 'Greenland',
  note: 'The life page says that around 982 he was exiled from Iceland for three years and founded a settlement on Greenland. The chronology says that in 982 he was banished from Iceland for manslaughter and settled on the island he later calls Greenland. The three-year term, the manslaughter, and the naming stay out of the life.',
  bio: {
    primary: 'Erik the Red is the exile from Iceland who settled on Greenland in the year 982.',
    secondary: 'Erik the Red is remembered here for one voyage. In 982 he left Iceland under exile, explored Greenland, and settled on the island. The life is that passage and that settlement, not a reign and not a battle. Iceland is the country that sent him away. Greenland is the island that received him. What remains is the man who made a home there in 982.',
    university: 'The man these reports share is Erik the Red. In 982 he was exiled from Iceland and settled on Greenland, after exploring the island. The life does not reach past that settlement. It is the exile who turned banishment into a dwelling, and who is remembered for the year he did so. No town on the island is attached to him here. The island, the year, and the fact of settlement are the whole of the life these reports will both support.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Erik_the_Red', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};


export const battleOfBaekgang663: EraEvent = {
  id: 'battle_of_baekgang_663',
  date: '0663',
  precision: 'year',
  title: 'Tang China defeats Japan on the Geum',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Tang China', 'Japan', 'Korea'],
  figures: [],
  note: 'The battle page dates the fighting to 27–28 August 663 on the lunar calendar, or 4–5 October on the Julian calendar, and places it on the Baengma, or Baek, River, the lower reach of the Geum in Jeollabuk-do. It names Paekche, Silla, and a Japanese withdrawal from Korean affairs. Nippon.com calls the fight Baekgang, and Hakusukinoe, on the Geum River in Korea between Tang China and Yamato Japan in 663, and does not give the days or the Korean allies. The chronology says Japanese troops were withdrawn from Korea in 663 after a Chinese defeat, and does not name the river. The days, the province, Paekche, and Silla stay out of the year.',
  mapNote: 'The Geum River in Korea, where Tang China defeated Yamato Japan in 663.',
  story: {
    cause: 'Japanese fighters crossed to Korea to aid an ally.',
    what: 'Chinese forces crushed them on the Geum during 663.',
    consequence: 'The beaten fighters then left the Korean shore.',
  },
  levels: {
    primary: {
      cause: 'In 663 Yamato Japan had forces in Korea, and Tang China met them in battle there.',
      what: 'Tang China defeated Yamato Japan on the Geum River. The fight in Korea that year is the Battle of Baekgang.',
      consequence: 'After the defeat, Japanese troops were withdrawn from Korea. The Chinese victory on the Geum closed that expedition.',
    },
    secondary: {
      cause: 'A Japanese expedition was still on the Korean peninsula when 663 opened. Tang China chose to meet it with arms rather than to leave the peninsula to that expedition. The water of the meeting is the Geum. The cause is a Chinese decision to fight Yamato Japan there, in a year when Japanese troops were still committed across the sea.',
      what: 'The meeting went against Japan. On the Geum River, Tang China defeated Yamato Japan, and the encounter has been known as the Battle of Baekgang. Nothing in the year reads as a truce. Japanese forces were beaten on that Korean river, and the Chinese side left the water as the winner of the fight.',
      consequence: 'Withdrawal followed the loss. Japanese troops were taken out of Korea once the Chinese had beaten them. The peninsula no longer held that expedition. What 663 leaves is a defeated Japanese force, a Chinese success on the Geum, and an end to the crossing that the year had opened.',
    },
    university: {
      cause: 'East Asian power in the seventh century turned on who could keep soldiers on the Korean peninsula. Yamato Japan had committed men there. Tang China, already the great court of the mainland, treated that commitment as something to be broken rather than tolerated. The year 663 is when that judgement became a battle. The Geum River is the water named for the meeting. No coronation and no council explain the collision. An expedition from the islands stood in Korea, and a Chinese court decided it would not stand.',
      what: 'Combat produced a clear Chinese success. Tang China defeated the Japanese on the Geum, and the name Battle of Baekgang has stayed with that success. The action is a finished beating, not a siege that ended in a bargain and not a raid that gathered plunder and sailed off with the prize still in dispute. Japan’s men did not hold the river. The military content of 663 is that completed defeat, given on Korean water and given to Tang China.',
      consequence: 'The political residue is a withdrawal, not a new Japanese province. Once the Chinese had won, Japanese troops left Korea. The expedition that had crossed the sea did not become an occupation. Later centuries of contact between the islands and the mainland would have other causes. What 663 settled is narrower and firmer: a Japanese force beaten on the Geum, and a departure from Korea that followed the defeat.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Baekgang', publisher: 'Wikipedia' },
    { url: 'https://www.nippon.com/en/articles/-/15573', publisher: 'Nippon.com' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const vladimirCherson988: EraEvent = {
  id: 'vladimir_cherson_988',
  date: '0988',
  precision: 'year',
  title: 'Vladimir is baptised at Cherson',
  kind: 'diplomacy',
  fronts: ['eastern_europe'],
  countries: ['Kievan Rus', 'Byzantine Empire'],
  figures: ['vladimir_i'],
  note: 'The conversion page says the traditional year is about 988 and that the year is disputed. It spells him Vladimir the Great, places the baptism at Chersonesus, also called Korsun, and then has him baptise his people in Kiev. Medievalists.net spells him Volodymyr, prince of Kyiv, dates the bargain with Basil II to 988, and says he was baptised at the Byzantine city of Cherson in the Crimea. It names the emperor’s sister Anna. The chronology spells him Vladimir I, dates 988, and says he converts when he marries Anne, sister of the Eastern emperor Basil II. The dispute over the year, Korsun, the Crimea wording, and the Kiev baptism stay out of the retelling, which keeps 988, the baptism at Cherson, and the marriage to Anne.',
  mapNote: 'Cherson, the Byzantine city where Vladimir was baptised in 988.',
  story: {
    cause: 'A Kiev prince wanted a bride from the imperial house.',
    what: 'At Cherson in 988 he accepted baptism and married Anne.',
    consequence: 'His conversion then tied his people to Byzantium.',
  },
  levels: {
    primary: {
      cause: 'Vladimir, prince of Kiev, made a bargain with the emperor Basil II, and 988 is the year of that bargain.',
      what: 'He was baptised at Cherson. In the same year he married Anne, the sister of Basil II, and converted to Christianity.',
      consequence: 'The baptism at Cherson and the marriage to Anne opened his land to Byzantine Christianity. Vladimir remained the prince joined to that change.',
    },
    secondary: {
      cause: 'A Rus ruler seeking a Byzantine bride had to accept the faith of her court. Vladimir is that ruler, prince of Kiev. Basil II is the emperor whose sister was the bride. The year of the bargain is 988. Cherson is the Byzantine city where the baptism was given. The cause is that exchange: a marriage into the imperial house, paid for by a conversion.',
      what: 'The bargain was kept in the same year it was struck. Vladimir was baptised at Cherson and married Anne, sister of Basil II. The action is a baptism and a wedding, not a siege left unfinished and not a raid that turned aside. Christianity was the faith he took. Anne was the bride. Cherson was the city of the baptism.',
      consequence: 'Once the baptism and the wedding had been completed, Vladimir’s people stood nearer the Byzantine church. The prince who had sought a bride had accepted the emperor’s faith. Later quarrels about rites belong to other seasons. What 988 leaves is a baptised prince, a marriage to Anne, and a conversion dated to that year at Cherson.',
    },
    university: {
      cause: 'Imperial marriage was a political instrument, and in 988 Vladimir used it. He was prince of Kiev. Basil II held the Byzantine throne and had a sister, Anne, whose marriage could bind a northern ruler to Constantinople. The price of that marriage was conversion. Cherson, a Byzantine city, was the place appointed for the baptism that made the bargain visible. No army has to be imagined before the purpose is plain. A prince wanted an imperial bride, and the emperor’s house required a Christian husband.',
      what: 'The year records a completed exchange. Vladimir was baptised at Cherson and married Anne. The baptism is the religious act. The wedding is the dynastic act. They belong to 988 and to one another. He did not remain outside the faith and still take the bride. The content of the year is that double act in the Byzantine city: a prince of Kiev received baptism at Cherson and became the husband of the emperor’s sister.',
      consequence: 'A conversion joined to a marriage is the result the year will bear. Vladimir had accepted Christianity at Cherson, and Anne was his wife. His land was opened toward Byzantine influence because its prince had entered the emperor’s church and the emperor’s family in the same season. Later bishops and later rites are a further story. What 988 settled is the baptism, the wedding, and the prince who underwent both.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Christianization_of_Kievan_Rus%27', publisher: 'Wikipedia' },
    { url: 'https://www.medievalists.net/2026/12/volodymyr-and-basil-ii-the-alliance-that-forged-the-varangian-guard/', publisher: 'Medievalists.net' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const vladimirI: EraFigure = {
  id: 'vladimir_i',
  name: 'Vladimir',
  role: 'ruler',
  country: 'Kievan Rus',
  allegiance: 'Kievan Rus',
  note: 'Medievalists.net spells him Volodymyr of Kyiv and says he was baptised at Cherson. The chronology spells him Vladimir I and pairs the conversion with his marriage to Anne. The conversion page spells him Vladimir the Great. The life keeps Vladimir, the baptism at Cherson, and the marriage in 988.',
  story: 'The Kievan ruler accepted baptism at Cherson in 988. His bride was the emperor’s sister Anne.',
  bio: {
    primary: 'Vladimir was the prince of Kiev who, in 988, was baptised at Cherson and married Anne, sister of the emperor Basil II.',
    secondary: 'Vladimir is the prince of Kiev remembered for a baptism and a marriage in the same year. In 988 he was baptised at Cherson and took as his wife Anne, the sister of Basil II. The life is that conversion and that wedding, not a reign told battle by battle. Cherson is the city of the baptism. He is the prince who accepted Christianity there and entered the emperor’s family.',
    university: 'The figure these reports will carry is Vladimir, prince of Kiev, and the deed they will give him is a baptism joined to a marriage. The year is 988. The city of the baptism is Cherson. Anne, sister of the emperor Basil II, is the bride. He stands as the ruler who accepted Christianity in a Byzantine city in order to wed into the imperial house. No later campaign is required for the life. What remains is the prince baptised at Cherson, and the husband of Anne, in the year the bargain was kept.',
  },
  sources: [
    { url: 'https://www.medievalists.net/2026/12/volodymyr-and-basil-ii-the-alliance-that-forged-the-varangian-guard/', publisher: 'Medievalists.net' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const donationOfPepin756: EraEvent = {
  id: 'donation_of_pepin_756',
  date: '0756',
  precision: 'year',
  title: 'Pepin gives the pope lands taken from the Lombards',
  kind: 'diplomacy',
  fronts: ['italy'],
  countries: ['Franks', 'Lombards', 'Papacy'],
  figures: ['pepin_the_short'],
  note: 'The donation page dates the transfer to 756, names Pope Stephen II and the Lombard king Aistulf, and says the written guarantee was placed on the altar of Old St Peter’s in Rome. It also recalls a promise of 754 that included Ravenna. The chronology dates 756, says Pepin the Short defeats the Lombards, and says the Papal States are declared an independent territory under the pope. In the same entry it says he gives the pope control of Ravenna. Rome is on the donation page only. Ravenna as the 756 gift is on the chronology only. The pope’s personal name, Aistulf, Rome, and Ravenna stay out of the year.',
  mapNote: 'The point marks Ravenna, the city named in the 756 donation; the separate document at Old St Peter’s in Rome is not used as the point.',
  story: {
    cause: 'Lombard power still pressed hard upon the pope.',
    what: 'In 756 Pepin broke that power and endowed the pope.',
    consequence: 'The pope then held lands the Lombards had ruled.',
  },
  levels: {
    primary: {
      cause: 'In 756 Pepin the Short faced the Lombards, who held lands the pope did not.',
      what: 'Pepin defeated the Lombards. He then gave the pope an independent territory taken from that defeat.',
      consequence: 'The pope held lands of his own after 756. Pepin’s defeat of the Lombards had supplied that territory.',
    },
    secondary: {
      cause: 'A Frankish king answered a papal danger by fighting the Lombards. Pepin the Short is that king. The year of the campaign and of the gift is 756. The Lombards are the power he broke. The cause is his decision to defeat them and to place what he gained under the pope, rather than to keep every conquered district for himself.',
      what: 'Victory and donation arrived together. Pepin defeated the Lombards in 756, and the lands concerned were declared an independent territory under the pope. The action is a conquest turned into a gift, not a raid that withdrew and not a coronation in a distant city. The pope received a territory. The Lombards were the side that lost it.',
      consequence: 'Papal rule over a territory of its own begins in that gift. After 756 the pope was not only a bishop seeking protectors. He held lands Pepin had taken from the Lombards and had assigned to him. Later confirmations by later kings are another season. What this year leaves is a defeated Lombard power and a pope endowed with territory.',
    },
    university: {
      cause: 'Frankish power and papal weakness met in 756. The Lombards were the armed neighbour. Pepin the Short was the king who could break them. A bishop without soldiers could not clear his own frontier, so the campaign existed because the pope needed a protector who would fight and then give. The cause is that bargain of arms and gift: Pepin would defeat the Lombards, and the territory would not remain a Frankish province in the ordinary sense. It would be set under the pope.',
      what: 'The operation of 756 is a defeat followed by a donation. Pepin broke the Lombards and the pope received an independent territory. Nothing further has to be conquered before the year is complete. The military fact is the Lombard defeat. The political fact is the assignment of lands to the pope. Readers should see a king who won and then gave, rather than a king who only annexed. The year does not stretch. It is 756, and Pepin is the giver.',
      consequence: 'The papacy thereafter held territory as a temporal power, not only as a church. That change is the harvest of Pepin’s victory over the Lombards. A protector who keeps every district does not create a papal state. Pepin did not keep the gift for himself. What 756 settled is a pope endowed with lands, and a Lombard defeat that made the endowment possible. Later arguments about borders belong to other reigns.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Donation_of_Pepin', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};


export const ganjinNara753: EraEvent = {
  id: 'ganjin_nara_753',
  date: '0753',
  precision: 'year',
  title: 'Ganjin brings Ritsu Buddhism to Nara',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Japan', 'Tang China'],
  figures: ['ganjin'],
  note: 'The monk’s page names him Jianzhen and also Ganjin, dates the arrival to 753, and says he founded Tōshōdai-ji in Nara. The same page later says the ship landed at Kagoshima on 20 December and that Nara was reached the next spring. The chronology, under 753, says Ganjin arrives at the Japanese court in Nara and establishes the Ritsu sect. The temple name, the December landing, the spring reading, and the loss of sight stay out of the year.',
  mapNote: 'Nara, the Japanese capital where Ganjin established the Ritsu sect in 753.',
  story: {
    cause: 'A Tang monk was still bound for Japan’s court.',
    what: 'In 753 Ganjin reached Nara and set up Ritsu.',
    consequence: 'The capital then kept China’s teacher of that sect.',
  },
  levels: {
    primary: {
      cause: 'Nara was already the royal seat, and a teacher from Tang China could be housed there. The court stood ready for that monk.',
      what: 'The year 753 brought Ganjin into the city. At the Japanese court he established the Ritsu sect of Buddhism.',
      consequence: 'Thereafter Nara held a Tang master of Ritsu Buddhism, and Japan’s court had the foreign teacher the capital had taken in.',
    },
    secondary: {
      cause: 'A fixed royal city can receive a guest a wandering camp cannot keep. Japan’s government sat at Nara, and the learning it still wanted came out of Tang China. The monk who carried that learning is Ganjin. What opens 753 is not a siege and not a change of dynasty. It is a capital prepared to house a Chinese master, and a court that had a place for him to stay.',
      what: 'Arrival and foundation belong to the same year. Ganjin came to the Japanese court at Nara in 753 and established the Ritsu sect of Buddhism there. The deed is a teaching planted in the capital, not a raid that gathered gifts and sailed off, and not a coronation in another country. The city received him. The sect he set up is Ritsu. The court is the Japanese one.',
      consequence: 'Once the monk was in the capital, Nara was no longer only a royal address. It held a Chinese teacher of Ritsu Buddhism, and the court had taken in the master it had room for. Later temples and later ordinations are another season. What 753 leaves is a Tang monk resident at Nara, and a sect of Buddhism established at that court.',
    },
    university: {
      cause: 'Eighth-century Japan governed from a capital that could host a foreign master, and Nara was that capital. Tang China remained the reservoir of Buddhist learning the court still drew upon. Ganjin is the monk those two facts concern. The cause of his reception is institutional rather than military: a settled seat, a Chinese teacher, and a year in which the court could keep him. No frontier had to move before the purpose of 753 was plain. A capital that only shifted with each reign could not have housed the same guest.',
      what: 'The reception itself is the action. In 753 Ganjin reached the Japanese court at Nara and established the Ritsu sect of Buddhism. He did not come as a general and he did not leave as a raider. The capital is the scene. The sect is the thing founded. Readers should see a monk installed, and a form of Buddhism given a place at court, rather than a battle joined and decided. The year does not blur into a vague decade of influence. It is 753, and Nara is the city.',
      consequence: 'Japan’s capital thereafter possessed a Tang teacher, and Ritsu Buddhism had been established where the court sat. That is a change in the religious furniture of the royal city, not a new province and not a fallen dynasty. Nara remained the seat. Ganjin remained the monk the year had brought. Later journeys and later buildings can be told elsewhere. What this year settled is his presence at the Japanese court and the Ritsu sect founded there.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Jianzhen',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const ganjin: EraFigure = {
  id: 'ganjin',
  name: 'Ganjin',
  role: 'monk',
  country: 'Tang China',
  allegiance: 'Japan',
  note: 'The monk’s page spells him Jianzhen and gives Ganjin as the Japanese name, with the 753 arrival and the Ritsu school. The chronology spells him Ganjin and dates the Nara arrival and the Ritsu sect to 753. The life keeps Ganjin, Nara, Ritsu, and that year.',
  bio: {
    primary: 'Ganjin is the Tang monk who, in 753, reached the Japanese court at Nara and established the Ritsu sect of Buddhism.',
    secondary: 'The monk these reports share is Ganjin, a teacher out of Tang China. In 753 he reached Nara, where Japan’s court sat, and established the Ritsu sect of Buddhism. The life is that arrival and that foundation. He is not a king and not a general. Nara is the city. Ritsu is the sect. The year is the whole of the biography these pages will support.',
    university: 'Ganjin stands here as a Tang monk received at the Japanese capital. The year kept for him is 753. The city is Nara. The work attached to his name is the establishment of the Ritsu sect of Buddhism at that court. Nothing further is required: no battle, no crown, no second capital. He is the foreign master the royal seat took in, and the founder of that sect in the city where the court already sat. Later Japanese Buddhism has other chapters. This life stops at the monk, the year, the city, and the sect.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Jianzhen',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const councilConstantinople869: EraEvent = {
  id: 'council_constantinople_869',
  date: '0869',
  precision: 'year',
  title: 'A council at Constantinople sits against Photius',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire'],
  figures: ['photius'],
  note: 'The council page dates the sitting at Constantinople from 5 October 869 to 28 February 870, says Photius was condemned, and says he was deposed while Ignatius was reinstated. The chronology heads the entry 869–870 and says the Council of Constantinople excommunicates Photius, then that friction with the Roman Church remains. The October and February days, the name Ignatius, and the two verbs stay out of the retelling, which keeps the council, the city, the span, and Photius.',
  mapNote: 'Constantinople, where a council sat against Photius from 869 to 870.',
  story: {
    cause: 'Photius still occupied the patriarchal see in the capital.',
    what: 'From 869 a council in the capital sat against him.',
    consequence: 'That sitting left Photius under the council’s censure.',
  },
  levels: {
    primary: {
      cause: 'Photius held the patriarchal office when a council was called. The city of the sitting was Constantinople.',
      what: 'From 869 into 870 the Council of Constantinople sat against Photius. The assembly took him as its object.',
      consequence: 'Photius came out of that council under censure. Constantinople had been the place of the sitting.',
    },
    secondary: {
      cause: 'A patriarch can be challenged only by an assembly that outranks a private quarrel. Photius was the man in the office. Constantinople was the city able to hold such an assembly. The cause of the years 869 and 870 is that challenge: a council summoned where the patriarchal see had its centre, with Photius as the person the fathers had come to judge. No army had to march before the purpose was plain.',
      what: 'The Council of Constantinople sat from 869 to 870, and it sat against Photius. The action is an ecclesiastical judgement in the imperial city, not a siege and not a coronation. The span covers both years. The person named is Photius. The place is Constantinople. When the sitting is described, the deed in it is the council’s case against that patriarch.',
      consequence: 'After the sitting, Photius stood under the council’s censure, and the quarrel the assembly had opened with Rome was not finished. Constantinople remained the city of the council. The result that belongs to 869 and 870 is a patriarch judged in his own capital, and a friction with the Roman Church that the sitting did not erase. Later restorations are another season.',
    },
    university: {
      cause: 'Church order in the Byzantine capital ran through the patriarchal see, and a see can be challenged by a council in a way a rumour cannot. Photius occupied that office. Constantinople was the city where such a council could sit. The cause of 869 is therefore institutional: an assembly called in the capital, aimed at the patriarch, and long enough to run into the following year. No lost battle is required to explain why the fathers met. The meeting itself is the cause the years will bear.',
      what: 'What happened was the sitting. From 869 to 870 the Council of Constantinople took Photius as its business. The action has no assault on a wall and no slain king. It is an assembly in the imperial city, occupied with one patriarch. The two years are the span. Constantinople is the scene. Photius is the man the council sat against. Those three facts, and no further campaign, are the event.',
      consequence: 'The patriarch thereafter stood under the censure of a council that had met in his city, and the differences with the Roman Church that the sitting had hoped to smooth were still there when it ended. Constantinople had done the hosting. Photius had been the object. What 869 and 870 settled is that judgement in the capital, not a new dynasty and not a moved frontier. Later years could restore or condemn again. This span ends with the council’s case against him already heard.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Fourth_Council_of_Constantinople_(Eastern_Orthodox)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const photius: EraFigure = {
  id: 'photius',
  name: 'Photius',
  role: 'patriarch',
  country: 'Byzantine Empire',
  allegiance: 'Constantinople',
  note: 'The council page says a sitting at Constantinople from October 869 to February 870 condemned Photius and deposed him. The chronology says the Council of Constantinople excommunicates him in the entry headed 869–870. The life keeps the council, the city, the span, and his name.',
  bio: {
    primary: 'Photius is the patriarch against whom the Council of Constantinople sat from 869 to 870.',
    secondary: 'Photius is remembered here for a council, not for a reign told year by year. From 869 to 870 the Council of Constantinople sat against him in the imperial city. The life is that sitting and that censure. He is the patriarch the assembly took as its object. No battle is attached to the name in these reports, and no second city.',
    university: 'The figure these reports will carry is Photius, patriarch at Constantinople. What they give him is the council of 869 to 870, held in that city and aimed at him. He stands as the man an assembly judged, rather than as a general or a king. The life does not reach past that sitting. Later restorations, if they came, are another chapter. What remains is the patriarch the Council of Constantinople sat against, in the city of his see, across those two years.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Fourth_Council_of_Constantinople_(Eastern_Orthodox)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const asparukhTreaty681: EraEvent = {
  id: 'asparukh_treaty_681',
  date: '0681',
  precision: 'year',
  title: 'The empire recognises Asparukh by treaty',
  kind: 'treaty',
  fronts: ['balkans', 'danube'],
  countries: ['Bulgaria', 'Byzantine Empire'],
  figures: ['asparukh'],
  note: 'Wikipedia’s First Bulgarian Empire page dates the peace treaty to 681 and says the Byzantines acknowledged Bulgaria as an independent state. Turkic Atlas says the state was recognised by treaty in 681 and that its first capital was set up at Pliska, near present-day Aboba. The chronology also dates the recognition to 681 and places Asparukh’s horde between the Balkans and the Danube. The year, treaty and Pliska as the first capital are shared; the precise signing place is not asserted.',
  mapNote: 'Pliska, the first capital of the Bulgarian state recognised by treaty in 681.',
  story: {
    cause: 'Bulgar riders had pressed the empire’s Balkan edge.',
    what: 'In 681 Byzantium recognised Asparukh’s horde by treaty.',
    consequence: 'His horde then held the land toward the Danube.',
  },
  levels: {
    primary: {
      cause: 'Asparukh’s Bulgars had come to the edge of the Balkans, and the empire could no longer ignore them.',
      what: 'In 681 the Byzantine Empire recognised his hold by treaty. The land lay between the Balkans and the Danube.',
      consequence: 'After that treaty the horde had a recognised place on the Danube side of the Balkans. Bulgaria’s later state grew from that acknowledgement.',
    },
    secondary: {
      cause: 'A horde settled against an old empire forces a choice between endless war and a written peace. Asparukh led the Bulgars. The Balkans and the Danube were the bounds of the country in question. The cause of 681 is the empire’s decision to recognise that hold by treaty, rather than to keep fighting for every mile between the mountains and the river. No coronation is required to explain the year.',
      what: 'The recognition was put into a treaty. In 681 the Byzantine Empire acknowledged the Bulgars under Asparukh on the land between the Balkans and the Danube. The action is a pact, not a sack and not a marriage. The year is 681. The leader named is Asparukh. The ground described is that belt of country. What the year contains is the acknowledgement itself.',
      consequence: 'Once the treaty stood, Asparukh’s horde was no longer only a band the empire hoped to push back. It held a recognised tract between the Balkans and the Danube, and the later Bulgarian state was delimited from that acknowledgement. Further wars could reopen the border. What 681 leaves is a horde accepted by treaty, and a stretch of country the empire had agreed to name as theirs.',
    },
    university: {
      cause: 'Imperial frontiers in the late seventh century were negotiated as often as they were stormed. The Bulgars under Asparukh stood on the Balkan edge, with the Danube as the other bound of the country they claimed. Constantinople’s government, the Byzantine Empire in these reports, faced a hold it had not erased. The cause of 681 is the decision to turn that stalemate into a treaty, and to recognise the horde on the land between the mountains and the river. A battle won or lost is not what the year has to explain.',
      what: 'Recognition took written form. In 681 the empire acknowledged Asparukh’s Bulgars by treaty, on the land between the Balkans and the Danube. The deed is diplomatic. It makes a horde into a neighbour the empire had agreed to name. No city has to fall before the year is complete, and no crown has to change hands. The content is the pact, the leader, the year, and the belt of country the pact described. Readers should see an acknowledgement, not a conquest dressed up as peace.',
      consequence: 'The political residue is a recognised tract, not a vanished people. Asparukh’s horde remained between the Balkans and the Danube because the empire had accepted that hold in 681. Later Bulgarian kings would fight over wider borders. They would be enlarging a settlement this treaty had already marked out. What the year settled is narrower and firmer: a Byzantine acknowledgement, a Bulgar leader, and a country between the mountains and the river that the pact had assigned to his horde.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/First_Bulgarian_Empire',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikipedia.org/wiki/Asparuh_of_Bulgaria',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
    {
      url: 'https://turkicatlas.org/places/pliska',
      publisher: 'Turkic Atlas',
    },
  ],
};

export const asparukh: EraFigure = {
  id: 'asparukh',
  name: 'Asparukh',
  role: 'ruler',
  country: 'Bulgaria',
  allegiance: 'Bulgars',
  note: 'The empire page spells him Asparuh in the narrative and Asparukh among the rulers, and it dates the treaty to 681. The khan’s page records Asparukh as a redirect to Asparuh. The chronology spells Asparukh and places his horde, by the 681 treaty, between the Balkans and the Danube. The life keeps Asparukh, the treaty, and that year.',
  bio: {
    primary: 'Asparukh is the Bulgar leader whose hold between the Balkans and the Danube the Byzantine Empire recognised by treaty in 681.',
    secondary: 'Asparukh led the Bulgar horde the empire chose to recognise. In 681 a treaty placed that hold on the land between the Balkans and the Danube. The life is the leader and the pact, not a string of later reigns. He is the man whose people the empire acknowledged. The year is 681. The country is that belt between mountains and river.',
    university: 'The figure these reports share is Asparukh, leader of the Bulgars. What they give him is the treaty of 681, by which the Byzantine Empire recognised his horde on the land between the Balkans and the Danube. He stands as the man whose presence forced that acknowledgement, not as a bishop and not as a monk. No second capital is required. The life stops at the leader, the year, and the country the pact assigned. Later Bulgarian rulers inherit a settlement this treaty had already named.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/First_Bulgarian_Empire',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikipedia.org/wiki/Asparuh_of_Bulgaria',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
};

export const martinConstantinople653: EraEvent = {
  id: 'martin_constantinople_653',
  date: '0653',
  precision: 'year',
  title: 'Pope Martin is carried to Constantinople',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire'],
  figures: ['martin_i'],
  note: 'The biography dates the arrest to 17 June 653 in the Lateran at Rome, then a voyage by way of Naxos, and arrival at Constantinople on 17 September 653, with a later banishment to Cherson. The chronology, under 653, says the exarch of Ravenna arrests Pope Martin I for his condemnation of Monothelitism and sends him to Constantinople, where he dies in exile in 655. The June and September days, the Lateran, Rome, Naxos, Ravenna, Cherson, and the death in 655 stay out of the year, which keeps the arrest, the condemnation, and Constantinople.',
  mapNote: 'Constantinople, the city to which Pope Martin I was carried after his arrest in 653.',
  story: {
    cause: 'A pope had defied the court over a doctrine.',
    what: 'In 653 soldiers seized him and took him east.',
    consequence: 'His captivity then lay in the imperial capital.',
  },
  levels: {
    primary: {
      cause: 'Pope Martin I had condemned Monothelitism, and that stand brought the imperial government to seize him.',
      what: 'In 653 Martin was arrested for his condemnation of Monothelitism and was carried off to Constantinople.',
      consequence: 'The pope’s person was then in Constantinople, the city to which the arrest had sent him.',
    },
    secondary: {
      cause: 'A public condemnation is not a private letter. Pope Martin I had condemned Monothelitism, and the imperial government treated that condemnation as a reason to take the man himself. A court that will not live with such a censure does not leave the speaker where he spoke. The seizure belongs to that quarrel. No province had to fall before the year makes sense. The cause is a pope’s condemnation, and an empire ready to answer it by laying hands on the pope.',
      what: 'The year 653 is when the answer came. Martin was arrested because he had condemned Monothelitism, and he was carried off to Constantinople. The deed is a removal, not a fight outside a wall and not a crowning. The imperial city received a pope who had been taken from his church. What the year contains is that arrest and that journey’s end, with the condemnation as the charge that travelled with him.',
      consequence: 'Once the journey was finished, the pope was in Constantinople rather than in the church where he had spoken. The capital held the man the government had seized. Monothelitism stayed the charge attached to a captive in the imperial city. The result of 653 is that change of place: a pope removed, and Constantinople the city of his captivity. Debate at a distance had become custody in the capital.',
    },
    university: {
      cause: 'Resistance by a pope to an imperial teaching is a political fact as well as a matter of doctrine. Pope Martin I had condemned Monothelitism, and a condemnation issued in his name is a public act the court cannot pretend not to have heard. The cause of 653 is that act and the decision to answer it by force against the man, rather than by another letter. No lost province is required to explain the seizure. A doctrine, a pope, and a government that chose arrest over further argument are enough. The year opens on that choice.',
      what: 'What followed was custody, not a campaign. In 653 Martin was arrested for the condemnation and carried to Constantinople. The action has no siege train and no slain king. It is the transfer of a bishop from the church that had heard his censure into the city that governed the empire. Constantinople is the destination the year will bear. The charge that travels with him is Monothelitism, already condemned by him and now the reason he is a prisoner. The event is that arrest and that arrival.',
      consequence: 'The institutional result is a pope held in the imperial capital. Constantinople, not the church of the condemnation, was where Martin’s person stood after 653. A see can be argued with from a distance. A bishop who has been carried to the capital is no longer only a writer of censures. He is a prisoner of the government he defied. Later exile and later death are another season. What this year settled is the arrest, the journey, and the city that received him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Pope_Martin_I', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const leoIconoclasm815: EraEvent = {
  id: 'leo_iconoclasm_815',
  date: '0815',
  precision: 'year',
  title: 'Leo V revives Iconoclasm',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire'],
  figures: ['leo_v'],
  note: 'Wikipedia dates Leo V’s revival of Iconoclasm to 815 and places the synod in the Hagia Sophia. The Prosopography of the Byzantine Empire identifies that church as Hagia Sophia (Constantinople) and dates Theodotos’s council to shortly after Easter 815. The chronology also dates the Council of St. Sophia’s revival to 815. The year, emperor, council and Constantinople are shared.',
  mapNote: 'Constantinople, where Leo V’s 815 synod met in the Hagia Sophia.',
  story: {
    cause: 'Pictures of the holy had crept back into worship.',
    what: 'The Armenian emperor forbade them again that year.',
    consequence: 'A council then set the prohibition down as law.',
  },
  levels: {
    primary: {
      cause: 'Leo V, called the Armenian, held the Byzantine throne and turned again against the veneration of icons.',
      what: 'In 815 he revived Iconoclasm. A council of the Byzantine Church enacted that revival.',
      consequence: 'Iconoclasm was again the rule of the Byzantine Church. Leo V was the emperor of that revival.',
    },
    secondary: {
      cause: 'The veneration of icons had returned to Byzantine churches, and an emperor who rejects that veneration must say so in public. Leo V, the Armenian, was the emperor on the throne in 815. The cause of the year is his decision to revive Iconoclasm, the ban on holy images. No foreign army has to be named before the purpose is clear. A ruler, a church, and a policy of images are what opened the year.',
      what: 'The revival was the work of a council. In 815 Leo V brought Iconoclasm back as the rule of the Byzantine Church. The action is an ecclesiastical decision under an emperor, not a sack and not a change of dynasty. The council is the instrument. The policy is the ban on icons. What the year contains is that return of Iconoclasm.',
      consequence: 'After the council, Iconoclasm again governed images in the Byzantine Church. Leo V’s name stays tied to 815 because the revival is his. Churches that had kept icons were again under a ban the emperor had restored. Later emperors could loosen or tighten that ban. The result that belongs with this year is the revival itself, under Leo V the Armenian.',
    },
    university: {
      cause: 'Imperial religious policy in Byzantium was never only a matter of private taste. Images in churches had become a public question, and an emperor could forbid them again. Leo V the Armenian revived Iconoclasm in 815. The cause kept here is that decision by the reigning emperor, not a catalogue of earlier defeats. A throne, a ban on icons, and a year in which the ban was renewed are enough to open the story. The church would have to speak for the renewal to bind the clergy.',
      what: 'The speaking was a council. In 815 a council under Leo V revived Iconoclasm in the Byzantine Church. The ban returned as a rule, not as a rumour in the palace. No city wall was stormed. The deed is the council’s act and the emperor’s policy joined in the same year. Icons, which had been venerated, were again the object of a prohibition. Leo V is the emperor of that prohibition. The council is the body that carried it.',
      consequence: 'The church’s rule on images had changed back. Iconoclasm, revived in 815, stood as the position under Leo V the Armenian. A policy that had lapsed was again the law of worship the emperor would own. Later reigns could restore the icons, and some did. Those restorations are another chapter. What 815 settled is the renewed ban, the council that carried it, and the emperor whose name the renewal carries.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Byzantine_Iconoclasm', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
    { url: 'https://pbe.kcl.ac.uk/data/D78/F13.htm', publisher: 'Prosopography of the Byzantine Empire' },
  ],
};

export const leoV: EraFigure = {
  id: 'leo_v',
  name: 'Leo V',
  role: 'ruler',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'Both reports call him Leo V the Armenian, or Leo V (the Armenian), and both place a revival of Iconoclasm in 815 under a council. The life keeps that name, that year, and that revival. The church’s two English names stay out of the life.',
  bio: {
    primary: 'Leo V, called the Armenian, was the Byzantine emperor who revived Iconoclasm in 815 and had a council enact that ban.',
    secondary: 'Leo V the Armenian is the emperor whose name belongs with the revival of Iconoclasm in 815. He held the Byzantine throne and turned the church back against the veneration of icons. A council carried the revival. The life is that policy and that year. He is not remembered here for a birth, a battle, or a later death. The ban on images, restored under his authority, is the whole of the biography these reports will support.',
    university: 'Leo V stands as the Armenian emperor of Byzantium who, in 815, revived Iconoclasm. The life does not need a childhood or a catalogue of wars. It keeps the ruler who brought back the ban on icons and the council that carried the revival in the Byzantine Church. Images in worship were again forbidden under his authority. Later restorations of those images belong to other reigns. What remains is the emperor, the year, the ban, and the council that made the ban the church’s rule.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Byzantine_Iconoclasm', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const photiusPatriarch858: EraEvent = {
  id: 'photius_patriarch_858',
  date: '0858',
  precision: 'year',
  title: 'Photius is named patriarch of Constantinople',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Byzantine Empire'],
  figures: ['photius'],
  note: 'The patriarchal page says that in 858 Photius, still a layman, was appointed to replace Ignatius, and that he was Ecumenical Patriarch of Constantinople from 858 to 867 and again from 877 to 886. The chronology, in the entry headed 858, says Photius is named patriarch of Constantinople, replacing Ignatius. The lay status, the later term, and the name Ignatius stay out of the year, which keeps the appointment, the city, and 858. The page also spells him Photios. The retelling keeps Photius.',
  mapNote: 'Constantinople, where Photius was named patriarch in 858.',
  story: {
    cause: 'The great church of the capital lacked a named head.',
    what: 'A new man was given that chair during the year.',
    consequence: 'Worship in the city then answered to its new head.',
  },
  levels: {
    primary: {
      cause: 'Constantinople’s patriarchal see was the office to be filled, and 858 was the year a new holder was named.',
      what: 'Photius was named patriarch of Constantinople. The appointment put him in that see in the imperial city.',
      consequence: 'From 858 the patriarch of Constantinople was Photius. The capital’s church had its new holder.',
    },
    secondary: {
      cause: 'A patriarchal see cannot sit without a name if the capital’s church is to have a voice. Constantinople was that capital, and the office was the patriarch’s. The year 858 is when a new holder was given to the see. No army is required to explain the choice. A church in the imperial city needed a patriarch, and the man chosen for the office was Photius. The cause is that need and that naming.',
      what: 'The appointment itself is the action. Photius was named patriarch of Constantinople in 858. He did not win a field and he did not found a city. He received the patriarchal office in the city where that office sat. The deed is an installation. The year does not blur into a long reign told battle by battle. It is the moment the see and the man were joined.',
      consequence: 'Constantinople thereafter had Photius as patriarch. The church of the capital could name its holder, and the holder was the man appointed in 858. Later quarrels about his right to the see are another season. What this year leaves is the appointment itself: Photius in the patriarchal office, and Constantinople the city of that office. A see that had wanted a name now had one.',
    },
    university: {
      cause: 'Church order in the imperial capital runs through the patriarchal see, and a see without a named holder is an office in suspense. Constantinople was the city of that see. The cause of 858 is the decision to fill it. Photius is the man the appointment names. No frontier had to move before the purpose was plain. A capital church, a title awaiting a name, and a year in which a patriarch was designated are the whole of the cause. The political life of the court can be told elsewhere. This year begins with the office.',
      what: 'What occurred was a naming, not a siege and not a crowning of an emperor. In 858 Photius was appointed patriarch of Constantinople. The action places a man in the highest church office of the imperial city. Doctrine, ceremony, and the patriarch’s name collected on him. No other capital is in question. This is an installation inside the eastern empire. The city is Constantinople. The office is the patriarchate. The man is Photius. The year is 858.',
      consequence: 'The patriarchate Photius now headed had a fixed person. Constantinople was the city of the see, and the man installed in 858 is the man the office carried. Subsequent holders and subsequent condemnations are possible only because an appointment had first been made. The result is institutional and geographic at once: a patriarch, a capital church, and a year that joined them. What remains after the naming is Photius in that see.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Photios_I_of_Constantinople', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const orsoVeniceDoge: EraEvent = {
  id: 'orso_venice_doge',
  date: '0727',
  precision: 'year',
  title: 'Orso Ipato is elected doge of Venice',
  kind: 'succession',
  fronts: ['italy'],
  countries: ['Venice'],
  figures: ['orso_ipato'],
  note: 'The biography says Orso was elected doge in 726, calls him the third doge of Venice and the first historically known, and gives his death as 737 in Venice. The chronology, under 727, says Orso Ipato becomes the first elected doge of Venice. The years 726 and 727, the word first, the number third, and the death in 737 stay out of the retelling, which keeps the election and the city.',
  mapNote: 'Venice, the city where Orso Ipato was elected doge.',
  story: {
    cause: 'The dogeship at Venice was an office filled by election.',
    what: 'Orso Ipato was the man elected to it.',
    consequence: 'That election left Orso Ipato as doge of Venice.',
  },
  levels: {
    primary: {
      cause: 'Venice conferred its highest civic title by an election, and the person who received the dogeship was Orso Ipato.',
      what: 'He entered the dogeship of Venice once the election was complete, and the city could name its holder.',
      consequence: 'Thereafter the doge of Venice was Orso Ipato, the man the election had set over the city.',
    },
    secondary: {
      cause: 'Venice filled the dogeship by election, and the man elected was Orso Ipato. A title handed on by election is not a crown that passes to a son. The city did not have to be stormed, and no enemy had to be driven away, before that office could be filled. The cause is the election itself, held at Venice, with Orso Ipato as the man it named.',
      what: 'The election did its work. Orso Ipato became doge of Venice, the holder of the city’s highest civic title. Nothing in the deed reads as a siege brought to a surrender or as a battle decided in a field. A city named its doge. The man it named was Orso Ipato. The action is that naming, completed by election, inside Venice.',
      consequence: 'Once the election stood, Venice had Orso Ipato as doge. The office was no longer empty of a named holder, and the holder was the man the election had produced. Later quarrels about how long he sat, or how he died, belong to another season. What remains is a doge in place at Venice, and the election that put Orso Ipato there.',
    },
    university: {
      cause: 'Civic headship in Venice ran through the dogeship, and the dogeship was filled by election. Orso Ipato is the man that election produced. A crown that drops to an heir needs a death in a royal house. An elected doge needs a city willing to name him. Venice was that city. No province had to be conquered before the purpose was plain, and no fleet had to burn before the office could be filled. The cause is institutional. An election at Venice was used to place Orso Ipato in the dogeship, and that choice is the whole of the beginning.',
      what: 'What followed was an installation, not a campaign. Orso Ipato was elected doge of Venice. The action puts a named man into the highest civic office of the city. There is no wall breached and no slain rival required for the election to be complete. Venice is the place. The office is the dogeship. The man is Orso Ipato. The means is election. Readers should see a city conferring its own headship, not a conquest dressed up as a vote. The content of the event is that completed election.',
      consequence: 'The dogeship now had a fixed person. Venice was the city of the office, and Orso Ipato was the man the election had set in it. Later holders would be possible only because an election had first produced a doge. The result is civic and geographic at once: a doge, a city, and an election that joined them. What remains after the naming is Orso Ipato in the dogeship of Venice, the holder the election had supplied.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Orso_Ipato', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ]
};

export const orsoIpato: EraFigure = {
  id: 'orso_ipato',
  name: 'Orso Ipato',
  role: 'ruler',
  country: 'Venice',
  allegiance: 'Venice',
  note: 'Both reports name Orso Ipato and an election to the dogeship of Venice. The biography dates the election to 726 and calls him the third doge and the first historically known. The chronology dates 727 and calls him the first elected doge. The life keeps the name, the election, and Venice.',
  bio: {
    primary: 'Orso Ipato was elected doge of Venice, and the dogeship he held was the city’s highest civic office.',
    secondary: 'Orso Ipato is the man Venice elected to the dogeship. The life is that election and that office, not a reign told battle by battle. He stands as the doge an election placed over the city. Venice is the city of the office. The dogeship is the title. He is the holder the election named, and the biography these reports will support is that naming.',
    university: 'The figure these reports will carry is Orso Ipato, and the deed they will give him is an election to the dogeship of Venice. He is not remembered here for a birth, a fleet, or a death. He is the man an election made doge. The city is Venice. The office is the dogeship. What remains is the elected doge, the city that elected him, and the title the election conferred. Later years of the office belong to other seasons. This life stops at the election that put Orso Ipato in the dogeship.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Orso_Ipato', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ]
};

export const bedeJarrow703: EraEvent = {
  id: 'bede_jarrow_703',
  date: '0703',
  precision: 'year',
  title: 'Bede writes on time at Jarrow',
  kind: 'diplomacy',
  fronts: ['british_isles'],
  countries: ['Northumbria'],
  figures: ['bede'],
  note: 'The life says De temporibus, or On Time, was written in about 703, and that Bede served at the monastery of Monkwearmouth–Jarrow and later joined Abbot Ceolfrith at Jarrow. The chronology, under 703, says the Venerable Bede, a monk at the monastery of Jarrow in Northumbria, writes On Times. Another chronology on the same site says he was ordained at Jarrow in 703. The ordination, the abbot’s name, the double monastery’s longer name, and the hedge about stay in this note. The retelling keeps Bede, Jarrow, 703, and a book on time.',
  mapNote: 'Jarrow in Northumbria, where Bede wrote a book on time in 703.',
  story: {
    cause: 'A book on time was wanted from the monk at Jarrow.',
    what: 'Bede wrote that book at Jarrow in 703.',
    consequence: 'Jarrow then kept the book Bede had written.',
  },
  levels: {
    primary: {
      cause: 'Bede was at the monastery of Jarrow in Northumbria, and 703 was the year for a book on time.',
      what: 'He wrote the book on time at Jarrow. The writing belongs to 703, and the monastery is the place of it.',
      consequence: 'After 703 the book on time stood to Bede’s name, written at the monastery of Jarrow.',
    },
    secondary: {
      cause: 'Reckoning time is a scholar’s task when a monastery asks for it. Bede was the monk at Jarrow, in Northumbria, and 703 is the year attached to his book on time. No army explains the task. A monk, a monastery, and a book are enough. The cause is that task at Jarrow, given to Bede, in the year 703.',
      what: 'The writing itself is the action. Bede produced a book on time at the monastery of Jarrow in 703. He did not take a city and he did not win a field. He set down a work on time while he was at Jarrow. Northumbria is the kingdom of that monastery. The deed is a book, finished in 703, by Bede, at Jarrow.',
      consequence: 'Jarrow thereafter had Bede’s book on time. The monastery could point to a work written in 703 by the monk who served there. Later arguments about Easter, and later fame for other writings, are another season. What this year leaves is the book, the monk, and Jarrow as the place where Bede wrote on time.',
    },
    university: {
      cause: 'Learning in a Northumbrian monastery was a kind of work, and in 703 that work was a book on time. Bede is the monk the year names, and Jarrow is the monastery where he served. A treatise on time is not a raid and not a crowning. It is a decision to set the reckoning of time into writing, inside a house of religion. No lost province is required to explain the task. A monk, a year, and a monastery ready to hold the book are the cause. Jarrow in Northumbria is where that cause sits.',
      what: 'Bede wrote the book at Jarrow in 703. The action is composition, not a march and not a siege. Time is the subject. The monastery of Jarrow is the room in which the subject was written down. Northumbria is the kingdom that held the monastery. Nothing in the year has to be a council or a battle before it is complete. The content is a monk at his writing: Bede, the book on time, the year 703, and Jarrow as the place.',
      consequence: 'A written reckoning of time is the residue. After 703, Bede’s book belonged with the monastery of Jarrow, and Jarrow belonged in Northumbria. Later readers could argue the calculations. They would be arguing a book this year had already produced. What the year settled is narrower and firmer: a monk named Bede, a book on time, a monastery at Jarrow, and the year 703 in which the writing is placed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bede', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ]
};

export const bede: EraFigure = {
  id: 'bede',
  name: 'Bede',
  role: 'monk',
  country: 'Northumbria',
  allegiance: 'Northumbria',
  note: 'The life places him at the monastery of Jarrow and dates a book on time, De temporibus or On Time, to about 703. The chronology calls him the Venerable Bede, a monk at Jarrow in Northumbria, and says he writes On Times in 703. The life keeps Bede, Jarrow, Northumbria, 703, and a book on time.',
  bio: {
    primary: 'Bede was the monk at Jarrow, in Northumbria, who wrote a book on time in 703.',
    secondary: 'Bede is the monk of Jarrow remembered for a book on time in 703. He served at that monastery in Northumbria, and the year is the year of the writing. The life is the book and the place, not a catalogue of every later treatise. Jarrow is the monastery. Northumbria is the kingdom. He is the monk who wrote on time there in 703.',
    university: 'The figure these reports will carry is Bede, monk at the monastery of Jarrow in Northumbria. The deed they will give him is a book on time, written in 703. He stands as the scholar of that house, not as a king and not as a general. The monastery is Jarrow. The kingdom is Northumbria. The year of the book is 703. No later journey is required for the life. What remains is the monk who wrote on time at Jarrow in that year.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bede', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ]
};

export const battleOfAmbleve716: EraEvent = {
  id: 'battle_of_ambleve_716',
  date: '0716',
  precision: 'year',
  title: 'Charles Martel defeats Chilperic at Amblève',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Franks', 'Neustria'],
  figures: ['charles_martel', 'chilperic_ii'],
  note: 'The battle page says the fight took place in 716 near Amel, and that Charles Martel, mayor of the palace of Austrasia, defeated Neustrian and Frisian rivals led by King Chilperic II, his mayor Ragenfrid, and Redbad, king of the Frisians. The chronology, inside the entry headed 716, says the newly crowned king of the Neustrians, Chilperic II, was defeated by forces of Charles Martel at the Battle of Ambleve, and that he was recalled from exile in 719. Amel, Austrasia, the Frisians, Ragenfrid, Redbad, the new crowning, and 719 stay out of the retelling. A village row named Amel was not used, because the chronology does not give that name. A query for Amblève returned the river, not a town of that battle’s name.',
  mapNote: 'The point marks the Amblève river, the battlefield named in 716; no village is claimed.',
  story: {
    cause: 'A king from Neustria came against Charles Martel.',
    what: 'Martel beat Chilperic II at Amblève during 716.',
    consequence: 'The king’s side failed, and Martel won the encounter.',
  },
  levels: {
    primary: {
      cause: 'The year 716 brought a Neustrian ruler and a Frankish captain onto the same ground. Chilperic II held the kingship. Charles Martel brought the opposing force. Their collision carries the name Amblève.',
      what: 'Martel’s men broke the Neustrian side. Chilperic II was overcome at Amblève, and the fight of 716 ended with the Frankish captain on top.',
      consequence: 'The beating left Chilperic II beneath Charles Martel. Amblève in 716 was a Frankish success, and the Neustrian kingship had been checked on that ground.',
    },
    secondary: {
      cause: 'A king of the Neustrians and a Frankish leader came to blows in 716. Chilperic II was that king. Charles Martel was the leader whose forces met him. Amblève is the battle’s name. No treaty explains the collision. Two armed sides, a king, and a year are enough. The cause is that meeting at Amblève in 716.',
      what: 'The fight went against the Neustrian king. Charles Martel defeated Chilperic II at the Battle of Amblève in 716. The action is a finished beating, not a siege left unfinished and not a raid that gathered plunder and sailed off. Chilperic II did not hold the field. Martel’s side left Amblève as the winner of the fight.',
      consequence: 'Defeat is what 716 leaves to Chilperic II. Charles Martel had beaten the Neustrian king at Amblève. A king who has lost a battle is no longer only a name at the head of a realm. He is a king who met Martel and was overcome. Later recalls and later crowns are another season. What remains is the defeat at Amblève.',
    },
    university: {
      cause: 'Frankish politics in 716 turned on who could beat a Neustrian king in the field. Chilperic II was that king. Charles Martel was the man whose forces took the field against him. Amblève is the name of that battle. The cause is not a marriage and not a council. It is a decision to fight, in 716, between Martel and the Neustrian king. No city has to be founded before the collision makes sense. A king, a Frankish leader, and a battle name are the opening.',
      what: 'Combat produced a clear result. At Amblève in 716, Charles Martel defeated Chilperic II, king of the Neustrians. The action is a completed defeat, given at the battle that carries the name Amblève. Chilperic did not leave the field as the winner. Martel’s forces did. Nothing in the year reads as a truce signed on the ground or as a siege bargained down to a surrender. The military content is that beating of the Neustrian king.',
      consequence: 'The political residue is a lost battle, not a vanished kingdom told in full. Chilperic II had been defeated by Charles Martel at Amblève in 716. A Neustrian king overcome in that fight could not pretend the year had been empty. Later struggles between the same houses would have other fields. They would be struggles that followed a defeat this battle had already inflicted. What 716 settled is the beating of Chilperic II by Charles Martel at Amblève.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ambl%C3%A8ve', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ]
};

export const chilpericIi: EraFigure = {
  id: 'chilperic_ii',
  name: 'Chilperic II',
  role: 'ruler',
  country: 'Neustria',
  allegiance: 'Neustria',
  note: 'Both reports call him Chilperic II, king of the Neustrians, and both place his defeat by Charles Martel at Amblève in 716. The battle page adds Amel, Ragenfrid, and Redbad. The chronology adds a recall from exile in 719. The life keeps the king, the defeat, Amblève, and 716.',
  bio: {
    primary: 'Chilperic II was the Neustrian king whom Charles Martel defeated at Amblève in 716.',
    secondary: 'Chilperic II is the king of the Neustrians whose name belongs with the defeat at Amblève. In 716 Charles Martel beat him there. The life is that loss, not a birth and not a later crowning. He is the Neustrian king overcome at Amblève. Martel is the victor. The year is 716. The battle is the whole of the biography these reports will support.',
    university: 'Chilperic II stands as the Neustrian king whom Charles Martel defeated at Amblève in 716. The life does not need a childhood or a catalogue of later laws. It keeps the ruler who met Martel in that fight and lost. Amblève is the battle. The year is 716. Neustria is the kingship. What remains is the king beaten by Charles Martel, and the field whose name is Amblève.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ambl%C3%A8ve', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ]
};

export const secondCouncilSeville619: EraEvent = {
  id: 'second_council_seville_619',
  date: '0619',
  precision: 'year',
  title: 'Isidore presides at the second council of Seville',
  kind: 'diplomacy',
  fronts: ['iberia'],
  countries: ['Spain'],
  figures: ['isidore_of_seville'],
  note: 'The council page says the second council of Seville was a synod held in 619 in the metropolis, under Archbishop Isidore. The archbishop’s life says he presided over that council, begun on 13 November 619, and that in 619 he pronounced anathema against any ecclesiastic who should molest the monasteries. The chronology says the Spanish prelate Isidore of Seville presides at the second Council of Seville in Spain and promotes the protection of monasteries throughout Europe. The day in November, King Sisebut, the count of other bishops, the word anathema, and the claim that the protection ran throughout Europe stay out of the retelling.',
  mapNote: 'Seville, the city where Isidore presided at the second council in 619.',
  story: {
    cause: 'The monasteries of Seville needed defence from hostile clerics.',
    what: 'Isidore led the city’s second council during 619.',
    consequence: 'Monasteries gained a stated protection from that council.',
  },
  levels: {
    primary: {
      cause: 'Clerics had been free to trouble monastic houses, so Seville called a formal church gathering in 619.',
      what: 'Archbishop Isidore took the chair at that second council and stood up for the safety of the houses.',
      consequence: 'The sitting left monastic houses in the city with a protection the church had announced.',
    },
    secondary: {
      cause: 'Monastic communities in southern Spain could lose land and quiet when neighbouring clerics treated them as fair game. A metropolitan see that meant those communities to last needed a public act rather than a private rebuke. Isidore was the archbishop able to summon the bishops of his province. The year 619 is the year of that summons. The cause is a church deciding to put monasteries beyond casual interference.',
      what: 'The second council of Seville met with Isidore presiding. Its business included the safety of monasteries, and the archbishop’s name is the name attached to that business. This was a synod, not a siege and not a crowning. Bishops sat, a rule about monastic houses was the point of the sitting, and Seville was the city that held them. The year did not blur into a long reign.',
      consequence: 'Once the sitting closed, monasteries in Seville had a protection spoken by a council and carried under Isidore’s presidency. Later quarrels about land and liturgy belong to other seasons. What 619 leaves is a second council, an archbishop in the chair, and monastic houses placed under a church defence that the year had made public.',
    },
    university: {
      cause: 'Church order around Seville ran through the metropolitan and the bishops he could gather. Monasteries were part of that order, and they were exposed when other clerics treated their goods and their inmates as open to seizure. Seville was the metropolis. Isidore was its archbishop. The year 619 is when a second council of that metropolis was the instrument chosen to answer the exposure. No lost province is required to explain the task. A synod, a city, and a set of monastic houses in need of a public shield are the whole of the beginning.',
      what: 'Isidore presided, and the second council of Seville did its work in 619. The action is a sitting of bishops, not a march and not a battle. Monasteries are the subject the year keeps: their protection was promoted in the same season as the council, and the archbishop in the chair is Isidore. Nothing in the year has to be a coronation before it is complete. The content is an ecclesiastical act inside one city. Seville held the council. Isidore directed it. The houses of monks were the interest it served.',
      consequence: 'A public church defence of monasteries is the residue. After 619, the second council of Seville stood as the meeting in which that defence was promoted, and Isidore stood as the archbishop who presided. Later readers could argue the canons line by line. They would be arguing a council this year had already held. What the year settled is narrower and firmer: a second council, a named archbishop, a city, and a protection for monastic houses that the sitting had made an act of the church.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Council_of_Seville', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Isidore_of_Seville', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const isidoreOfSeville: EraFigure = {
  id: 'isidore_of_seville',
  name: 'Isidore of Seville',
  role: 'bishop',
  country: 'Spain',
  allegiance: 'Spain',
  note: 'The life says he presided over the Second Council of Seville, begun on 13 November 619, and that in 619 he pronounced anathema against ecclesiastics who molested monasteries. The chronology calls him a Spanish prelate and says he presides at the second Council of Seville and promotes the protection of monasteries. The life keeps the name, the see, the council, and the year.',
  bio: {
    primary: 'Isidore of Seville was the archbishop who, in 619, presided at the city’s second council and defended its monasteries.',
    secondary: 'Isidore of Seville is the archbishop remembered for the second council of his city in 619. He presided, and the same year is the year in which he stood for the protection of monasteries. The life is that presidency and that defence, not a catalogue of every later book. Seville is the see. The council is the second one. He is the man in the chair.',
    university: 'The figure these reports will carry is Isidore of Seville, archbishop of that metropolis. The deed they will give him is the second council of 619, which he presided, together with a public defence of monasteries in the same year. He stands as the churchman of that sitting, not as a general and not as a king. The city is Seville. The year is 619. No later treatise is required for the life. What remains is the archbishop who directed the second council and who spoke for the safety of monastic houses.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Isidore_of_Seville', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
  ],
};

export const councilOfCharroux989: EraEvent = {
  id: 'council_of_charroux_989',
  date: '0989',
  precision: 'year',
  title: 'Charroux proclaims the Peace of God',
  kind: 'diplomacy',
  fronts: ['france_and_low_countries'],
  countries: ['France'],
  figures: [],
  note: 'Wikipedia’s Peace of God page dates the first proclamation to 989 at the Council of Charroux and places a Benedictine abbey in La Marche, on the Aquitaine border. The Poitou heritage site identifies Charroux as a village in southern Vienne, about forty kilometres south of Poitiers, and dates the first council to 989. The chronology also dates the Council of Charroux and the Peace of God to 989. The year, council and Vienne are shared; the Allier homonym is not used.',
  mapNote: 'Charroux, Vienne, where the first Peace of God council met in 989.',
  story: {
    cause: 'Attacks on churches called for a public restraint.',
    what: 'Charroux proclaimed the Peace of God in 989.',
    consequence: 'Churches and their clergy received a named protection.',
  },
  levels: {
    primary: {
      cause: 'Raids on holy buildings had grown hard to bear, and churchmen gathered to hold armed men back.',
      what: 'In 989 the council at Charroux proclaimed the Peace of God over churches and clergy.',
      consequence: 'That proclamation gave altars and priests a protection the council had spoken aloud.',
    },
    secondary: {
      cause: 'Armed men had made sacred buildings an easy prey in the lands around the churches. Bishops wanted a rule that would keep swords off altars, priests, and the unarmed people of the church. A council could say that rule in a way a single sermon could not. Charroux is the place named for the meeting. The year is 989. The cause is harm done to holy places, and the choice to answer it with a proclaimed peace.',
      what: 'The council at Charroux proclaimed the Peace of God in 989. The act covers churches and the clergy who served them. It is a proclamation, not a battle left unfinished and not a siege bargained down to a surrender. The name of the peace is the name the year gives. Charroux is the council. The year is the year of the speaking. Nothing in the deed reads as a crown passed to a son.',
      consequence: 'Churches and clergy thereafter had a protection announced at Charroux under the title Peace of God. A holy place that had been open to raid could be pointed to as covered by that proclamation. Later truces about which days of the week allowed fighting are another season. What 989 leaves is the council, the peace, and a stated cover for churches and their clergy.',
    },
    university: {
      cause: 'Disorder fell heavily on buildings that could not fight back. Churches, their goods, and the clergy inside them were exposed to local armed men who answered to no distant court. A council was the instrument churchmen still had when a king’s writ did not run to every village. Charroux is the council the year names. The year is 989. The cause is not a marriage and not a conquest. It is a decision to restrain violence against sacred places by a proclamation the bishops could publish.',
      what: 'What the council did was to proclaim the Peace of God. Charroux is where that proclamation was first made, and 989 is the year. The content is protective: churches and clergy were the people and the buildings the peace was meant to cover. No wall was breached and no rival king was slain for the act to be complete. Readers should see a synod setting a limit on violence, not a campaign dressed up as a prayer. The peace is the measure. The council is the speaker. The year is 989.',
      consequence: 'A named peace for churches and clergy is the result the year will bear. After the council at Charroux, the Peace of God stood as a rule that sacred places and their priests were not fair game. Later meetings would widen the rule, and later centuries would argue how far it reached. They would be arguing a proclamation this council had already issued. What 989 settled is the first speaking of that peace, at Charroux, in favour of churches and the clergy who belonged to them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Peace_of_God', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://poitou.org/charroux/', publisher: 'Poitou' },
  ],
};

export const althing930: EraEvent = {
  id: 'althing_930',
  date: '0930',
  precision: 'year',
  title: 'The Althing is established in Iceland',
  kind: 'diplomacy',
  fronts: ['scandinavia'],
  countries: ['Iceland'],
  figures: [],
  note: 'Wikipedia dates the original Althing to 930 at Þingvellir, anglicised as Thingvellir. The Icelandic Thingvellir site says Alþingi was founded around 930 and met there until 1798. The chronology also dates the Althing’s establishment to 930 in Iceland. The year and the founding are shared; the official site supplies the place name.',
  mapNote: 'Thingvellir, where the original Althing was founded in 930.',
  story: {
    cause: 'Iceland’s settlers needed one assembly for the whole land.',
    what: 'The Althing was established there in the year 930.',
    consequence: 'Iceland then had a parliament of its own.',
  },
  levels: {
    primary: {
      cause: 'Scattered settlers in Iceland had no single meeting in which the land could choose and judge.',
      what: 'In 930 the settlers established the Althing, a parliament for the whole island.',
      consequence: 'From that year Iceland possessed an assembly that could speak for the country.',
    },
    secondary: {
      cause: 'A land settled by many households still needed a place where law and leadership could be settled in common. Iceland had the households. It did not yet have that common meeting. An assembly, rather than a crown inherited by a son, was the form the settlers used. The year 930 is the year the meeting was established. The cause is a country ready to govern itself by a parliament.',
      what: 'The Althing was established in Iceland in 930. The act is the founding of a parliament, not a battle and not the capture of a town. Representatives could gather, choose leaders, and hear disputes. Iceland is the country. The Althing is the assembly. The year is the year of the founding. Nothing in the deed reads as a fleet burned in a harbour.',
      consequence: 'Iceland thereafter had a parliament. The Althing was the assembly the year had established, and the country could point to a meeting that belonged to it. Later moves of the meeting place, and later centuries of union with other crowns, are another season. What 930 leaves is the founding itself: an Icelandic parliament, set up in that year.',
    },
    university: {
      cause: 'Political life on a newly settled island cannot rest forever on separate farmsteads. Iceland’s households needed a common law and a common choice of leaders, and they needed a meeting that was theirs rather than a court imposed from overseas. The form they used was an assembly. The year kept for its establishment is 930. The cause is constitutional. No province had to be conquered before the purpose was plain, and no king had to die before the office could exist. An island ready to judge and to elect is the beginning.',
      what: 'The Althing was established in Iceland in 930, and the establishment is the whole of the action. It is a parliament: a meeting for law, for the choice of leaders, and for disputes among the settlers. The country is Iceland. The name of the meeting is the Althing. There is no wall breached and no slain rival required for the founding to be complete. Readers should see a people conferring a legislature on themselves. The content of the year is that completed founding.',
      consequence: 'A national assembly is the residue. After 930, Iceland had the Althing, and the Althing was the parliament the settlers had established. Later sessions would argue cases and choose men. They would be sessions of a body this year had already created. What the year settled is narrower and firmer: an island, a parliament, and the year in which that parliament was established. The Althing is the institution 930 leaves behind.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Althing', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-imperial-china', publisher: 'Encyclopedia.com' },
    { url: 'https://www.thingvellir.is/', publisher: 'Thingvellir' },
  ],
};

export const nestorianChangan635: EraEvent = {
  id: 'nestorian_changan_635',
  date: '0635',
  precision: 'year',
  title: 'A Christian missionary is received at Chang’an',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Tang dynasty'],
  figures: [],
  note: 'The stele account says Alopen arrived at the Tang capital of Chang’an in 635, was accepted by Emperor Taizong, and, with sixty-seven others, received permission to work as a missionary in Sian-fu. The chronology says a Nestorian missionary arrives in the Chinese capital of Ch’ang-an, is allowed to preach, and is given a church in 638. The name Alopen, the emperor, the companions, Sian-fu, and the church of 638 stay out of the retelling. The year kept is 635. Both name that capital Chang’an.',
  mapNote: 'Chang’an, the Tang capital where a Christian missionary was received in 635 and allowed to preach.',
  story: {
    cause: 'A Christian missionary sought a hearing in the Tang capital.',
    what: 'He was received at Chang’an in 635 and allowed to preach.',
    consequence: 'The capital then kept a Christian mission it had admitted.',
  },
  levels: {
    primary: {
      cause: 'Until 635 the Tang seat of power had no recorded Christian preacher inside its walls.',
      what: 'That year a missionary was taken in at Chang’an. The court gave him leave to speak his faith.',
      consequence: 'Chang’an thereafter contained a Christian presence the dynasty had agreed to house.',
    },
    secondary: {
      cause: 'Foreign teachers sometimes reached the imperial seat with a doctrine the government had not yet licensed. In 635 a Christian envoy presented himself at Chang’an, the city that held the Tang administration. His church had its strength in Persia, and China was the empire whose capital he approached. The cause is that request for a hearing, made in a year when the metropolis could still have turned him away.',
      what: 'Reception, not combat, is the deed of 635. The missionary was accepted at Chang’an and permitted to preach. No rampart was stormed and no rival prince was unseated. The capital let a Christian teacher speak. Chang’an is the city of the permission. The action is an admission to religious work inside the imperial seat, given to a man who had come there to ask for it.',
      consequence: 'After that season Chang’an was a capital that had let a Christian teacher preach. The confession he brought was no longer only a rumour from further west. It had a footing the government had granted, in the city where Tang power sat. Later closures of foreign chapels belong to other reigns. What this season leaves is the admission: a missionary received, and preaching allowed, at the capital.',
    },
    university: {
      cause: 'Imperial metropolises decide which foreign rites may be spoken in public. The Tang seat faced that decision in 635 when a Christian messenger arrived and sought leave to teach. The political question is not a frontier war. It is whether a confession formed in the Persian world would be tolerated inside the Chinese metropolis. A refusal would have kept the doctrine beyond the walls. An acceptance would place a new religious voice under the dynasty’s eye, in the very city that issued law.',
      what: 'The government chose admission. At the capital in 635 the messenger was received and allowed to preach. The measure is a licence for religious speech, not a treaty ceding a province and not a siege ending in surrender. Readers should see a metropolis regulating a foreign faith by letting its envoy speak. Nothing in the year requires a finished shrine before the act is complete. The content is the reception and the permission, located in the Tang seat and dated to 635.',
      consequence: 'A licensed Christian voice inside the metropolis is the residue. Once the capital had received the messenger and allowed his preaching, the Tang seat was no longer a city that had only heard of that faith at a distance. Later grants of a building, and later suppressions, are sequels. They would follow an admission this year had already made. What 635 settled is narrower: a missionary taken in at the imperial capital, and a permission to preach that the court had given.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Alopen', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const edictRothari643: EraEvent = {
  id: 'edict_rothari_643',
  date: '0643',
  precision: 'year',
  title: 'Rothari codifies the Lombard laws',
  kind: 'diplomacy',
  fronts: ['italy'],
  countries: ['Lombards'],
  figures: ['rothari'],
  note: 'Wikipedia dates the code to 22 November 643 and places its promulgation at Pavia. The University of Cologne’s Leges Langobardorum also says it was accepted in November 643 in Pavia by an assembly of the army. The chronology dates Rothari’s law code to 643. The year, king, written laws and Pavia are shared; the exact day is kept out of the retelling.',
  mapNote: 'Pavia, where Rothari’s Lombard law code was accepted in 643.',
  story: {
    cause: 'The Lombards needed their laws put into a written code.',
    what: 'King Rothari codified those laws in the year 643.',
    consequence: 'The people then had a written law under Rothari’s name.',
  },
  levels: {
    primary: {
      cause: 'A Lombard realm that judged disputes still lacked one written code its officers could cite.',
      what: 'In 643 King Rothari issued a written compilation of the laws of his people.',
      consequence: 'From that year the Lombards possessed a law book published under Rothari’s name.',
    },
    secondary: {
      cause: 'A king who meant his officers to apply one rule needed that rule written down. Rothari was king of the Lombards, and 643 is the year attached to his code. No invasion explains the task. A monarch, a people, and a body of law not yet fixed in a book are enough. The cause is the decision to give the Lombards a compilation they could cite when a dispute arose.',
      what: 'Rothari codified the Lombard laws in 643. The act is promulgation, not a battle and not a coronation. A king caused the customs of his people to be set down as a compilation. The year did not blur into a long reign of unnamed statutes. What the year contains is that code, issued while Rothari ruled, and addressed to the Lombards whose disputes it was meant to govern.',
      consequence: 'Once the code existed, Lombard justice had a written instrument carrying the king’s name. Officers could point to a compilation made in 643 rather than to habit alone. Later additions by other rulers are another season. What this year leaves is the setting-down of those laws under Rothari, a king who turned custom into a book his realm could cite.',
    },
    university: {
      cause: 'Royal authority grows when a people can be judged by a text the crown has issued. Rothari was the Lombard king who chose to give his realm a compilation. No lost province is required to explain the task. A monarchy, a body of rules, and a decision to write them down are the whole of the beginning. The year 643 is the year he made that decision public, and the people bound by it were his own.',
      what: 'The promulgation itself is the action. In 643 Rothari codified Lombard law and had it issued as a written compilation. Readers should see legislation, not a campaign dressed up as a statute. No city has to fall for the code to be real. The content is a king giving his people a book of rules. Rothari is the legislator. The Lombards are the people bound. The year 643 is the date of the issue.',
      consequence: 'A citable law is the residue. After 643 the Lombard kingdom possessed a compilation made in Rothari’s name, and disputes could be answered from that text. Later kings would add chapters and later readers would argue the penalties. They would be arguing a code this year had already promulgated. What the year settled is a written Lombard law, a named king, and the season in which that law was codified.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Edictum_Rothari', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
    { url: 'https://www.leges.uni-koeln.de/en/lex/leges-langobardorum/', publisher: 'University of Cologne' },
  ],
};

export const rothari: EraFigure = {
  id: 'rothari',
  name: 'Rothari',
  role: 'ruler',
  country: 'Lombards',
  allegiance: 'Lombards',
  note: 'The edict page calls him King Rothari and dates the written Lombard code to 22 November 643 at Pavia. The chronology says King Rothari codifies the laws of the Lombards in 643. The life keeps the king, the code, and the year.',
  bio: {
    primary: 'Rothari was the Lombard king who, in 643, set his people’s laws down as a written code.',
    secondary: 'Rothari is the Lombard king remembered for codifying his people’s laws in 643. The life is that legislation, not a birth and not a catalogue of every later war. He stands as the ruler who turned custom into a compilation his officers could cite. The kingdom is the Lombard realm. The year of the code is 643. He is the king whose name the written law carries.',
    university: 'The figure these reports will carry is Rothari, king of the Lombards. The deed they will give him is the written code of 643, in which the laws of his people were codified and issued. He stands as a legislator, not as a general whose fame rests on a single field. No childhood is required for the life. The realm is Lombard. The year is 643. What remains is the king who gave that people a compilation of law they could cite by his name.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Edictum_Rothari', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const paulinusNorthumbria627: EraEvent = {
  id: 'paulinus_northumbria_627',
  date: '0627',
  precision: 'year',
  title: 'Paulinus converts Edwin in Northumbria',
  kind: 'diplomacy',
  fronts: ['british_isles'],
  countries: ['Northumbria', 'Kent'],
  figures: ['paulinus', 'edwin_of_northumbria'],
  note: 'Wikipedia says Edwin and many followers were baptised at York in 627. Bede’s Fordham translation dates Edwin’s baptism to 12 April 627 and places it in the church of St Peter at York, where Paulinus was bishop. The chronology also dates Paulinus’s mission to Northumbria in 627. The year, Paulinus, Edwin and the conversion are shared; York is the baptism site.',
  mapNote: 'York, where Edwin was baptised by Paulinus in 627.',
  story: {
    cause: 'A Kentish churchman went north to win a ruler.',
    what: 'In 627 Edwin and many subjects accepted Christianity.',
    consequence: 'That northern realm then followed the faith its ruler took.',
  },
  levels: {
    primary: {
      cause: 'Northumbria’s ruler still stood outside Christianity when a bishop arrived from Kent on a mission.',
      what: 'In 627 Paulinus converted King Edwin and many of the people who followed him.',
      consequence: 'The mission left that northern kingdom with a Christian king and a converted following.',
    },
    secondary: {
      cause: 'Royal conversion in seventh-century Britain often began when a bishop travelled from a kingdom already Christian into one that was not. Paulinus was the bishop who came from Kent. Edwin was the king who ruled Northumbria. The year 627 is the year of the mission that joined those names. The cause is a churchman sent to win a northern ruler, and the subjects who would follow a king’s change of faith.',
      what: 'Paulinus converted Edwin in Northumbria in 627, and many of the king’s subjects with him. The act is a change of religion, not a siege and not a treaty signed on a frontier. A bishop from Kent did the teaching. A Northumbrian king received it. The year did not stretch into a long episcopate told in full. What it contains is that conversion, of the ruler and of many who belonged to his realm.',
      consequence: 'Northumbria thereafter had a king who had accepted Christianity under Paulinus, and a body of subjects converted in the same season. A realm whose ruler had changed faith could not pretend the year had been empty of religion. Later flights, later bishops, and later synods are another season. What 627 leaves is the mission, the converted king, and the people who turned with him.',
    },
    university: {
      cause: 'Christianity spread among Anglo-Saxon kingdoms when a mission attached itself to a king rather than to a nameless crowd. Kent already had a bishop in Paulinus. Northumbria had a king in Edwin. The year 627 is when the bishop’s mission reached that king. The cause is political as well as religious: a ruler’s conversion would carry his household and many of his people. No province had to be conquered before the purpose was plain.',
      what: 'What Paulinus did was to convert Edwin and many of Edwin’s subjects. Northumbria is the kingdom of that work, and 627 is the year. The content is a ruler’s acceptance of the Christian faith, accomplished by a bishop who had come from Kent. No wall was breached and no rival monarch was slain for the mission to be complete. Readers should see a churchman winning a king, and a king’s people turning with him, inside a single year.',
      consequence: 'A Christian kingship in the north is the result the year will bear. After 627 Edwin stood as a ruler converted by Paulinus, and many of his subjects stood with that change. Later loss of the kingdom, and later rebuilding of the church, would be chapters that followed a conversion this mission had already achieved. What the year settled is the turning of a Northumbrian king and of many who obeyed him, under a bishop who had come from Kent.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Paulinus_of_York', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
    { url: 'https://sourcebooks.fordham.edu/basis/bede-book2.asp', publisher: 'Fordham University' },
  ],
};

export const paulinus: EraFigure = {
  id: 'paulinus',
  name: 'Paulinus',
  role: 'bishop',
  country: 'Kent',
  allegiance: 'Northumbria',
  note: 'The life page places his mission in Northumbria and the baptism of Edwin at York in 627. The chronology calls him Bishop Paulinus of Kent and says that in 627 he converts King Edwin in Northumbria. The life keeps the bishop, the king, the mission, and the year.',
  bio: {
    primary: 'Paulinus was the bishop from Kent who, in 627, converted King Edwin on a mission to Northumbria.',
    secondary: 'Paulinus is the bishop remembered for converting King Edwin of Northumbria in 627. He came from Kent on that mission, and many of the king’s subjects turned with their ruler. The life is that conversion, not a catalogue of every later see. Northumbria is the kingdom he won to the faith. Edwin is the king. The year is 627. He is the churchman whose mission carried the change.',
    university: 'The figure these reports will carry is Paulinus, a bishop whose mission left Kent for Northumbria. The deed they will give him is the conversion of King Edwin in 627, together with many of the people who followed that king. He stands as a missionary churchman, not as a general. The northern realm is Northumbria. The year of the conversion is 627. No later exile is required for the life. What remains is the bishop who brought Edwin, and many of Edwin’s subjects, into the Christian faith.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Paulinus_of_York', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};

export const edwinOfNorthumbria: EraFigure = {
  id: 'edwin_of_northumbria',
  name: 'Edwin',
  role: 'ruler',
  country: 'Northumbria',
  allegiance: 'Northumbria',
  note: 'Both reports call him King Edwin and place his conversion by Paulinus in 627, in Northumbria. The life page adds a baptism at York. The chronology adds that many of his subjects were converted. The life keeps the king, the conversion, Northumbria, and the year.',
  bio: {
    primary: 'Edwin was the Northumbrian king whom Paulinus converted to Christianity in 627.',
    secondary: 'Edwin is the king of Northumbria whose conversion belongs to 627. Paulinus, a bishop come from Kent, is the churchman who brought him over, and many of Edwin’s subjects changed with him. The life is that turning, not a birth and not a later defeat. He stands as the ruler who accepted the faith. The kingdom is Northumbria. The year is 627. The bishop of the mission is Paulinus.',
    university: 'The figure these reports will carry is Edwin, king of Northumbria. The deed they will give him is his conversion in 627, when Paulinus, on a mission from Kent, brought the king and many of his subjects into Christianity. Edwin stands as the ruler who accepted that change, not as a bishop and not as a lawgiver. The realm is Northumbria. The year is 627. No childhood is required. What remains is the king whose conversion, with that of many who followed him, dates to the mission Paulinus led.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Paulinus_of_York', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
};
