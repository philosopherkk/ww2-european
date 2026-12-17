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
      cause:
        'Leo III, called the Isaurian, held the Byzantine throne, and an Arab force of the Umayyad rulers came against Constantinople.',
      what: 'The siege belongs to 717, the year his reign began. Byzantine crews used Greek fire against the Arab ships.',
      consequence:
        'The Arabs withdrew in August 718. Constantinople remained Byzantine, with Leo III still its emperor.',
    },
    secondary: {
      cause:
        'Leo, the Isaurian, had taken the imperial throne in 717 and then had to meet a full Arab attack on the capital. The attackers were the Umayyads’ soldiers, come by land and by sea. One narrative dates the first assault to 15 August 717. The other uses 15 August for the day the blockade ended in the following year. Those two uses of the same calendar day are not the same event, so neither day is treated as agreed.',
      what: 'Through 717 and into the next year the city stood under siege. Strong walls, named the Theodosian Walls in only one narrative, formed part of the defence, and the weapon both narratives name is Greek fire, turned on the Arab fleet. Hunger and a hard winter appear in the longer narrative beside Bulgar attacks and a commander called Maslama. Those details are not in the shorter imperial life, so the fighting described here stays with the siege, the fire, and Leo’s defence of the capital.',
      consequence:
        'In August 718 the Arab army drew off in disorder, and the capital was not taken. Leo’s reign is given as 717 to 741 in both narratives, so he was still emperor when the fleet and the army left. A claim that the success saved all of eastern Europe from conquest is argued in the shorter life and is not the result stated here. The result they share is the failed siege and the August 718 withdrawal.',
    },
    university: {
      cause:
        'The Arab offensive that reached Constantinople was led under Umayyad rule, and the man who met it had just become Byzantine emperor. Both narratives call him Leo III and the Isaurian, and both set the start of his reign in 717, running on to 741. He had come to the throne amid disorder, a background the longer narrative tells through a revolt against Theodosius and the shorter one through his crowning on 25 March 717. The March day is not in both, so it is not part of the cause. Nor is the calendar day in August. One narrative puts 15 August 717 at the opening of the assault. The other puts 15 August 718 at the raising of the siege. The cause that remains is an Arab siege of the capital begun in 717, against an emperor who already held the throne.',
      what: 'The siege is the long effort to take Constantinople, by land and by sea, while Leo directed the defence. Greek fire, which both narratives treat as a decisive weapon at sea, burned Arab ships and kept the city from being closed off. Fortifications matter in both, though only one narrative gives them the name Theodosian Walls. The longer narrative adds a winter of famine and disease, help from the Bulgars, a second pair of fleets in the spring, and the general Maslama. The shorter narrative praises organisation and the same fire, without those episodes. What both describe is the siege itself, conducted against Leo’s capital, with Greek fire used on the Arab fleet.',
      consequence:
        'The Arabs left in August 718. One narrative says they were forced to lift the siege on the fifteenth day of that month. The other says they withdrew in disarray during August, having begun, on its dating, in the previous August. The shared ending is the August 718 withdrawal, not a single numbered day. Constantinople stayed in Byzantine hands, and Leo, whose reign both run from 717 to 741, was still emperor. Later Arab raids into Asia Minor are mentioned in the shorter narrative and do not cancel the failure of this siege. The consequence is that failure: the capital held, and the besiegers departed in August 718.',
    },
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
  note: 'One account dates the Arab assault from 15 August 717 and the withdrawal to August 718. The other dates the lifting of the siege to 15 August 718, after the army had crossed into Thrace in the early summer of 717. The year 717 and the withdrawal in August 718 are what both state. Greek fire, the Isaurian name, and the reign 717 to 741 are in both. Theodosian Walls, Maslama, and the Bulgars are not.',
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
      cause:
        'In July 751 a Tang army and an Abbasid army met at the Talas River, near today’s border of Kyrgyzstan and Kazakhstan.',
      what: 'Gao Xianzhi led the Tang force, and Ziyad ibn Salih led the Abbasid force. Another spelling of the Tang general is Kao Hsien-chih.',
      consequence:
        'The Tang army lost at the river, and the defeat checked further Chinese expansion across Central Asia.',
    },
    secondary: {
      cause:
        'Two great powers had been pressing into the same inland country, China under the Tang and the Arab caliphate under the Abbasids. In July 751 their hosts came to a river called Talas, close to where Kyrgyzstan and Kazakhstan now meet. One narrative, in a single sentence, sets the banks in present-day Kyrgyzstan, and elsewhere names the Kyrgyz and Kazakh frontier. The place they share is that river borderland.',
      what: 'The Tang leader is Gao Xianzhi in one spelling and Kao Hsien-chih in the other. The Abbasid leader is Ziyad ibn Salih in both. The hosts fought for five days. A Turkic contingent, Karluk in one narrative and Qarluq in the other, is tied to the Abbasid success, yet the narratives split on whether those riders changed sides during the fighting or had started as Abbasid allies. That split is left as it stands. The shared course is the July clash and the Tang defeat.',
      consequence:
        'After the loss, Tang power ceased to spread farther west through Central Asia. A tale that Chinese captives carried paper-making toward the Arab lands is stated as fact in one narrative. The other says prisoners are said to have brought papermaking to West Asia, and that several findings dispute it. The craft is therefore not given as an outcome. The outcome they share is the Abbasid victory and the check upon Tang expansion.',
    },
    university: {
      cause:
        'The Tang dynasty and the Abbasid caliphate were the two empires whose soldiers met in July 751. Each had been reaching into Central Asia, and the collision came on the Talas River near the modern frontier of Kyrgyzstan and Kazakhstan. One narrative spends many paragraphs on a quarrel in Ferghana and on the killing of a local king at Chach before the march. The other lists Ferghana among the Tang allies and does not tell that killing, so the killing is not the reason given here. The reason both actually supply is the meeting of the Tang and Abbasid armies at that river in that month. Troop figures, including a Tang thirty thousand and an Arab report of one hundred thousand Chinese, are likewise unstable between the narratives and are not used.',
      what: 'Command on the Tang side is given to a general whose name is printed Gao Xianzhi and also Kao Hsien-chih. Command on the Abbasid side is given to Ziyad ibn Salih, spelled the same way in both. One narrative adds that the Tang general was of Korean origin. The other does not, so his origin is not stated. Fighting lasted five days. Riders called Karluks, or Qarluqs, enter the Abbasid success in both narratives, but one says the sources differ on a defection, and the other sets a Chinese version of a mid-battle change of side against an Arab version in which those riders were allies from the start. The course that survives the difference is the battle at Talas and the defeat of the Tang army.',
      consequence:
        'The defeat ended the westward push of Tang power in Central Asia, which is the sequel both narratives allow. One of them also says the battle halted Arab advances and fixed a religious boundary. The other speaks only of Tang influence and Tang expansion, not of a matching Arab halt, so that wider halt is not claimed. Paper is a separate dispute. One narrative credits the battle with carrying paper-making from China into the Arab world and then toward Europe. The other reports a claim about captives and papermaking, and it marks the claim as disputed. The consequence retained is the Abbasid victory over the Tang force at Talas in July 751, and the stop it put to further Tang expansion westward.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Talas', publisher: 'Wikipedia' },
    { url: 'https://www.thoughtco.com/the-battle-of-talas-195186', publisher: 'ThoughtCo' },
  ],
  note: 'One account spells the Tang commander Gao Xianzhi. The other spells him Kao Hsien-chih and adds Go Seong-ji. Both name Ziyad ibn Salih on the Abbasid side, place the battle at the Talas River in July 751, and say the Tang army was defeated. Karluk and Qarluq are the two spellings of the riders whose allegiance the accounts do not tell the same way. Paper-making is stated as a result in one account and marked as disputed in the other.',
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
      cause:
        'In August 955 King Otto I brought a German army onto the Lechfeld plain in Bavaria to face Magyar warriors.',
      what: 'The engagement is the Battle of Lechfeld. Otto, also called Otto the Great, commanded the German side against the Magyars.',
      consequence:
        'The Magyars were defeated on the Lechfeld. In 962 Otto was crowned Holy Roman emperor, after the battle rather than before it.',
    },
    secondary: {
      cause:
        'Riders from the Magyar country had been striking Otto’s realm from the east, and he drew contingents from vassals who often quarrelled. One chronicle pins the clash to a single day, the tenth of August in 955. Another lets the fighting run from that tenth day through the twelfth. The ground they share is an open field called the Lechfeld, in the country now called Bavaria.',
      what: 'Otto, styled the Great as well as by his royal name, led the host that met those Magyar riders. The shorter telling says his men kept their order, the enemy line failed, and many were cut down as they fell away. The longer telling is wary of that first afternoon and does not treat the killing as finished before night. The action both narrate is his battle with the Magyars on that field during August 955.',
      consequence:
        'His enemies lost the field. Each telling dates an imperial crowning to 962 and sets it later than the battle, not before it. A further claim, that Hungarian war-parties then stopped riding west for good, stands in only one telling and is not repeated here as settled fact. Counts of men on each side also disagree, so no strength is stated.',
    },
    university: {
      cause:
        'Before the hosts closed, Magyar raiding had been wearing at the German kingdom from the east, and Otto had to bind men from lordships that did not keep an easy peace. The shorter narrative stresses squabbling vassals and a failed attempt to buy off nomads. The longer narrative opens on the Hungarian way of war and on a march toward Augsburg, a town the shorter narrative never names, so that town stays out of the cause. What both give is a meeting of his host and a Magyar host on the Lechfeld in Bavaria during August 955. The day is not stable. One narrative gives 10 August alone. The other gives the span from 10 August to 12 August. The month is therefore the date used for the event.',
      what: 'The battle carries the name Lechfeld, and Otto, called the Great in both narratives, commands the German host. Manoeuvres are not told in one voice. The shorter narrative has his warriors stand fast, refuse a pretended flight by the enemy, and then strike as the Magyars broke. The longer narrative, following Widukind, is unsure how the main clash was won and even treats the first day as unfinished. Those movements are not offered as the description of the fighting. The description both support is a battle on the Lechfeld plain, Otto’s host against the Magyars, from which the German side emerged victorious.',
      consequence:
        'The Magyar army was beaten. Otto’s later imperial rank belongs to both narratives. In 962 he was crowned Holy Roman emperor. The longer narrative says that crown rested largely on the position he held after Lechfeld, while the shorter one simply places the crowning later, once the victory lay behind him. The result stated here is the defeat, together with the crowning of 962 that both locate afterwards. Rough ranges for the armies are printed differently in the two narratives and are omitted. So is any list of Magyar leaders put to death, which only the shorter narrative supplies.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lechfeld', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/forgotten-military-leaders', publisher: 'History.com' },
  ],
  note: 'One account dates the battle to 10 August 955. The other dates it 10–12 August 955. Both place King Otto I, also called Otto the Great, against the Magyars on the Lechfeld plain in Bavaria, and both set his crowning as Holy Roman emperor in 962 after that victory. Augsburg is named in only one account. Army sizes are not the same in both, and the claim that Hungarian campaigns westwards then ceased is in only one.',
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
  ],
  note: 'Both accounts date the battle to 937 and name Æthelstan, also spelled Athelstan, with his brother Edmund, against Constantine II of Scotland, Owain of Strathclyde, and Olaf of Dublin. One spells that Dublin king Guthfrithson and the other Guthfrithsson. One places the field at Bromborough on the Wirral. The other says the site remains uncertain. A claim that five kings were killed is marked as something said, in only one account.',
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
};

export const khalidIbnAlWalid: EraFigure = {
  id: 'khalid_ibn_al_walid',
  name: 'Khalid ibn al-Walid',
  role: 'commander',
  country: 'Arabs',
  allegiance: 'Arabs',
  note: 'Both accounts name him as the Arab commander at the Yarmouk in August 636 and say the fight lasted six days. Both place Heraclius at Antioch. One calls the defeated army Roman and the other Byzantine.',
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
      cause:
        'In July 711 Tariq ibn Ziyad led Berber invaders from North Africa into Spain against Roderic, also written Roderick, and the Visigoths.',
      what:
        'The Battle of Guadalete was fought in Spain that July. Tariq’s force defeated Roderic and the Visigoths.',
      consequence:
        'The Visigoths were defeated. One account ends their kingdom with the battle, and the other looks onward to a capital taken later, so only the defeat is kept.',
    },
    secondary: {
      cause:
        'A call for help from North Africa brought Tariq ibn Ziyad into Spain in July 711. He is a Berber general in the shorter record and the commander of a mainly Berber force in the longer one. Opposite him stood Roderic, spelled Roderick in the shorter record, with the Visigoths. A numbered day inside July is printed once, so the month and the year are the date. The cause both records give is that invasion and that meeting.',
      what:
        'Guadalete is the name of the fight in both records, and Spain is the country. Tariq’s invaders defeated Roderic and the Visigothic host. The shorter record calls the water a river and stops at the defeat. The longer record says the spot in the south is unidentified, and it adds Arabs beside the Berbers. The river, the unnamed spot, and the Arabs are not in both, so they are not the description. The description they share is Tariq’s victory over the Visigoths.',
      consequence:
        'Roderic and the Visigoths lost. The shorter record says their kingdom collapsed and that Muslim power afterwards reached the mountains. The longer record says the king was killed and that the capital could then be taken, and it treats the day as the start of a new realm in the peninsula. Those sequels are each single. The result kept is the Visigothic defeat at Guadalete in July 711.',
    },
    university: {
      cause:
        'The Iberian battle of July 711 set Tariq ibn Ziyad against the Visigoths gathered with Roderic, whose name is also printed Roderick. Tariq’s people are Berbers in both narratives, and the shorter one gives him the rank of general. The longer one says the host was mainly Berber and adds some Arabs, a mixture the shorter narrative does not state. North Africa is the quarter from which the shorter narrative has him invade, and from which the longer narrative has earlier raids come. A day of the month is confined to the shorter narrative. A ducal title dated to the previous year is likewise single. The cause retained is the July meeting in Spain between Tariq’s Berber invasion and Roderic’s Visigoths.',
      what:
        'Wherever the fight is told, Tariq commands the invaders and they beat Roderic’s Visigoths at the battle named Guadalete. The shorter narrative identifies a river in the name and does not locate a town. The longer narrative refuses a precise spot and says only that the ground lay in the south of Spain. Those geographies are not the same sentence, so no town and no river are required. Strengths of the armies are printed in the longer narrative alone and are omitted. The course both narratives describe is his victory over that Visigothic host in July 711.',
      consequence:
        'The Visigothic side was beaten, and that is the result both narratives allow. Collapse of the kingdom, a march onward to the mountains, the death of Roderic, the fall of a capital, and the opening of a successor realm are each told once. They are not asserted together. No troop totals are shared, and none is repeated. What remains after those sequels fall away is a finished battle in July 711, won by Tariq ibn Ziyad, in which Roderic and the Visigoths did not hold Spain against him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Guadalete', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts place the battle in July 711 and say Tariq ibn Ziyad defeated Roderic, also spelled Roderick, and the Visigoths in Spain. One gives 19 July, calls Tariq a Berber general, and says the Visigothic kingdom collapsed. The other calls Roderic king, says he was killed, and places the field at an unidentified spot in southern Spain. The chronology calls him Duke of Baetica in 710.',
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
      cause:
        'In 841 Lothair, also written Lothar, fought Charles the Bald and Louis the German, his brothers, at Fontenoy.',
      what:
        'The brothers defeated Lothair. One account numbers them Louis II and Charles II, and the other uses the bynames the German and the Bald.',
      consequence:
        'Lothair’s defeat left their war unfinished. The Treaty of Verdun followed, later than the year of Fontenoy.',
    },
    secondary: {
      cause:
        'Fontenoy, in 841, was a battle among sons of the Frankish house. The eldest is Lothair in one record and Lothar in the other. Charles stands against him, called the Bald or numbered II. Louis stands with Charles, called the German or given that numeral. A calendar day is printed in a single record and is not the date used. The cause the records share is the brothers’ meeting at that place in that year.',
      what:
        'Charles and Louis won, and Lothair lost. The shorter record says the brothers defeated him and names Fontenoy. The longer record calls the same outcome a victory for Charles and Louis, and it adds that the fighting did not end with the day. A companion, Pepin of Aquitaine, is placed beside Lothair in the longer record only. The action both records describe is the defeat of Lothair by those two.',
      consequence:
        'The battle did not take the place of a settlement. Both records carry the quarrel on to the Treaty of Verdun. One says hostility continued after the fighting. The other dates a treaty of that name to a later year and divides lands among the three. The later year and the division are single, so they are not the result. What remains is Lothair beaten in 841, with Verdun still ahead.',
    },
    university: {
      cause:
        'The collision called Fontenoy falls in 841 and set the senior sibling against the other two. His name is printed Lothair and also Lothar. Charles is marked by the epithet Bald or by the numeral II. Louis is marked by the epithet German or by that same numeral. Motives are not told twice in one form. The shorter narrative states the defeat and the year. The longer narrative spends its opening on marches, a camp, and a refused partition, none of which the shorter narrative contains, so those preliminaries are not the cause. A numbered day is likewise confined to the longer narrative. An ally named beside Lothair there is missing from the shorter narrative and is omitted. The cause retained is the siblings’ battle at Fontenoy in 841.',
      what:
        'Command of the winning side rests, in both narratives, with Charles and with Louis, and the beaten leader is Lothair. The longer narrative calls their success incomplete, because the war went on, while the shorter narrative stops at the defeat itself. Neither difference changes who prevailed. A district beside the place-name, and an older spelling of Fontenoy, occur in the longer narrative alone and are not stated. Troop numbers are absent from both. The course they share is a completed fight in 841 in which those two defeated Lothair.',
      consequence:
        'Beating Lothair did not finish the quarrel among the siblings. The settlement named afterwards, in both narratives, is the Treaty of Verdun. One narrative measures a gap after the fighting and does not print a year for the treaty. The other attaches a year to that treaty and parcels the Frankish lands among the three sons. The gap, the treaty’s year, and the parcels are not all present twice, so none of them is asserted. No claim is offered that Fontenoy fixed a language frontier or a national border. The consequence allowed is Lothair’s defeat in 841, and a treaty of Verdun that still lay ahead.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy_(841)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts date the battle to 841 and say Lothair, also spelled Lothar, was defeated by Charles the Bald, also Charles II, and Louis the German, also Louis II. One gives 25 June, names Pepin II of Aquitaine beside Lothair, places the field in the Yonne, and says the victory was not decisive. The other dates the Treaty of Verdun to 843.',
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
      cause:
        'On 8 October 876 Louis the Younger, also called Louis III, met his uncle Charles the Bald, also called Charles II, at Andernach.',
      what:
        'Louis defeated Charles at Andernach. The day and the nephew’s victory over his uncle are in both accounts.',
      consequence:
        'Charles lost. Louis the German, father of the victor, was already dead. The month of that death is given in only one account.',
    },
    secondary: {
      cause:
        'After Louis the German died, his son Louis, called the Younger and also Louis III, faced Charles, called the Bald and also Charles II. The meeting both records date is 8 October 876, and the place both name is Andernach. Charles was the uncle, and Louis the nephew. A village southeast of the town is named in a single record, so no village is used. The cause they share is that October meeting of uncle and nephew.',
      what:
        'Louis won and Charles was beaten. The shorter record says the son defeated his uncle and gives the day. The longer record calls Louis the East Frankish king and Charles the West Frankish king, and it sets the ground near a village. Those royal styles and that village are not in both, so the host is simply theirs and the place is Andernach. The shared event is the nephew’s defeat of his uncle on that day.',
      consequence:
        'Charles’s attempt on the lands of the dead Louis the German failed at Andernach. One record dates the father’s death more finely than the year and does not call the fight decisive. The other omits that finer date and calls the success decisive, then sends Charles away after the day. The finer date, the praise, and the departure are single. The result kept is Charles beaten by his nephew on 8 October 876.',
    },
    university: {
      cause:
        'The engagement of 8 October 876 brought Louis, printed the Younger and also as Louis III, against his uncle Charles, printed the Bald and also as Charles II. Both narratives place it at Andernach, and both set it after the death of Louis the German, the father of the younger Louis. The month of that death is named in the shorter narrative and unnamed in the longer one, so no month is stated for it. A nearby hamlet appears in the longer narrative only. Why Charles had come is told with different emphasis, one stressing a failed grab at the dead father’s territory and the other an eastward push. Those motives are not the same sentence. The cause retained is the uncle and the nephew at Andernach on that October day.',
      what:
        'On the field called Andernach the nephew commanded the side that won, and the uncle was defeated. Finer names for their kingdoms, East Frankish and West Frankish, are in the longer narrative and absent from the shorter, and are not insisted on. The struggle is not given blow by blow in both places. A modern village is likewise unstable, present once, so no hamlet is stated. Army strengths are not supplied in matching figures. The action both narratives support is the defeat of Charles by Louis the Younger on 8 October 876.',
      consequence:
        'The uncle lost, and the nephew’s victory stood. A claim that the day was decisive, a departure after the fighting, and a count of the fallen appear in the longer narrative and are omitted. The shorter narrative’s finer date for Louis the German’s death is likewise single and is dropped. Nothing stable is said about a hamlet. What remains is a completed battle on 8 October 876, won by Louis the Younger, in which Charles the Bald did not take the eastern lands he had come against.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Andernach_(876)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts date the battle to 8 October 876 and say Louis the Younger, also Louis III, defeated his uncle Charles the Bald, also Charles II, at Andernach, after Louis the German had died. One account says that death fell in August and does not name a village. The other places the field near Kettig, southeast of Andernach, and calls the victory decisive.',
};

export const tariqIbnZiyad: EraFigure = {
  id: 'tariq_ibn_ziyad',
  name: 'Tariq ibn Ziyad',
  role: 'commander',
  country: 'Berbers',
  allegiance: 'Berbers',
  note: 'Both accounts say he defeated Roderic, also spelled Roderick, and the Visigoths at Guadalete in Spain in July 711. One calls him a Berber general and gives 19 July. The other says his force was mainly Berber, with some Arabs, and that Roderic was killed.',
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
      cause:
        'In 687 Pepin II, called Pepin of Herstal and also Pepin of Heristal, fought the Neustrians at Tertry, spelled Tetry in one account.',
      what:
        'He defeated the Neustrians. One account sets Burgundy beside Neustria, and the other does not, so the shared enemy is the Neustrian host.',
      consequence:
        'After the victory Pepin became mayor of the palaces of Austrasia and Neustria. A decade of wider union is told in only one account.',
    },
    secondary: {
      cause:
        'The battle of 687 is Tertry in the longer record and Tetry in the shorter. Pepin II is the winner both records name, of Herstal on one page and of Heristal on the other. The men he beat are the Neustrians. A grandfather, Pepin of Landen, is printed only in the shorter record. Two opposing leaders are printed only in the longer record. Those names are not the cause. The cause both records give is Pepin’s fight with the Neustrians at that place in 687.',
      what:
        'Pepin defeated the Neustrian host and his own side held the result. The shorter record stops at the defeat of the Neustrians and at the office he then took. The longer record adds Burgundy to the losing side and names the rivals he routed. Burgundy and those rivals are single, so they are not the description of the fighting. The description they share is Pepin’s victory over the Neustrians at Tertry in 687.',
      consequence:
        'The office that followed is mayor of the palaces of Austrasia and Neustria, which both records give him. The shorter record also says he unified the northern Frankish kingdom across the next decade. The longer record extends the same mayorship to Burgundy and does not tell that decade. The decade and Burgundy are each single. The result kept is the Neustrian defeat and Pepin’s mayorship over Austrasia and Neustria.',
    },
    university: {
      cause:
        'The Frankish battle of 687 set Pepin II against the Neustrians. His name is printed Pepin of Herstal and also Pepin of Heristal, and the place is printed Tertry and also Tetry. A shorter narrative adds his grandfather, Pepin of Landen, and a longer one adds the enemy mayor and the king who came with that mayor. Neither the grandfather nor those two opponents is named twice, so neither enters the cause. Nor does a claim that the war grew from an old feud, which one narrative alone supplies. The cause retained is Pepin’s meeting with the Neustrians at that battle in 687.',
      what:
        'Command on the winning side rests with Pepin in both narratives, and the beaten people are the Neustrians. One narrative calls the success a routing and says his Austrasians held the field, adding Burgundy to the losers. The other states the defeat and moves on to the office he gained. The Somme is named beside the place in the longer narrative alone. No strength is printed in both. The course they share is a completed fight in 687 in which Pepin defeated the Neustrians.',
      consequence:
        'Beating the Neustrians brought Pepin the mayorship of Austrasia and Neustria, the sequel both narratives allow. One narrative then stretches his authority across a decade and calls the result a unification of the northern kingdom. The other stretches the same office over Burgundy and is silent on that decade. The decade, the extra realm, and any later marriage are not asserted together. What remains is the Neustrian defeat at Tertry in 687 and the mayorship over Austrasia and Neustria that Pepin held afterwards.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tertry', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts date the battle to 687 and say Pepin II, of Herstal and also of Heristal, defeated the Neustrians at Tertry, spelled Tetry in one account, and became mayor of Austrasia and Neustria. Burgundy and two rival names are in one account. A grandfather and a decade of union are in the other.',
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
      cause:
        'In 838 Ecgberht, also called Egbert, defeated Vikings and their Cornish allies at Hingston Down.',
      what:
        'The Vikings are also called Danes. One account calls Ecgberht king of Wessex and the victory West Saxon. The other calls the success a major victory.',
      consequence:
        'The Cornish and the Viking army were beaten. A probable site in Cornwall, and a sea journey before the fight, are told in only one account.',
    },
    secondary: {
      cause:
        'Hingston Down, in 838, set Ecgberht against Vikings who had Cornish allies. One record spells him Egbert and calls the Vikings Danes as well. The other spells him Ecgberht, calls him king of Wessex, and calls his men West Saxons. A sea landing among the Cornish, and a probable placing of the down inside Cornwall, are in the longer record only. The cause both records give is his battle with those Viking and Cornish allies in 838.',
      what:
        'Ecgberht won. The shorter record calls the result a major victory over invading Vikings and their Cornish Briton allies. The longer record calls it a West Saxon victory and says both the Cornish and the Danes were put to flight. A chronicle sentence inside the longer record supplies the flight. The Briton label and the flight are each fuller than the overlap. The action both records describe is his defeat of the Vikings and the Cornish at Hingston Down.',
      consequence:
        'The allied force lost the field. Neither record names a Cornish king or a Viking captain, so no enemy commander is given. One record ends at the victory. The other says the fight was the last recorded battle between the Cornish and the West Saxons, a sequel the shorter record does not tell. That sequel is omitted. The result they share is Ecgberht’s victory at Hingston Down in 838.',
    },
    university: {
      cause:
        'The West Saxon victory of 838 is the Battle of Hingston Down. The winner is Ecgberht in one narrative and Egbert in the other. He is called king of Wessex where the longer narrative introduces him, and the shorter narrative uses the name Egbert for the man who won. The enemies are Vikings, also called Danes, together with Cornish allies, called Cornish Britons in the shorter narrative and West Welsh inside a chronicle passage of the longer one. A voyage to the Cornish coast, and doubt about which down was the field, belong to the longer narrative alone. The cause retained is Ecgberht’s battle, in 838, with that Viking and Cornish alliance.',
      what:
        'Both narratives give Ecgberht the victory over the combined force. One calls the success major and stops. The other says the West Saxons put the Cornish and the Danes to flight, and it quotes a year-entry for that flight. Flight, a West Saxon label, and the quotation are not required for the shared course, because the shorter narrative does not print them. No count of ships or of men is shared. The course both narratives describe is the defeat, at Hingston Down in 838, of the Vikings and their Cornish allies.',
      consequence:
        'The alliance was beaten, and that is the result both narratives allow. A longer narrative adds that this was the last recorded battle of its kind between the Cornish and the West Saxons, and that a later Cornish king was subject to Wessex. The shorter narrative has none of that sequel. Enemy personal names are absent from both. A claim about where in the south-west the down lay is confined to the longer narrative and is marked there as probable, so it is not stated. What remains is Ecgberht’s victory at Hingston Down in 838.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hingston_Down', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts date the battle to 838 and say Ecgberht, also Egbert, defeated Vikings, also called Danes, and their Cornish allies at Hingston Down. One calls him king of Wessex and says the site was probably in Cornwall. The other calls the victory major and does not name a county.',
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
      cause:
        'In 933 King Henry I, called the Fowler, defeated the Magyars at Riade on the Unstrut River.',
      what:
        'One account calls him a German king. The other places him over East Francia and also calls that realm the Kingdom of Germany. The Magyars lost.',
      consequence:
        'The Magyar army was beaten at Riade. A day in March, a huge invading number, and two German armies are each told in only one account.',
    },
    secondary: {
      cause:
        'Riade, in 933, is the field where King Henry I, the Fowler, met a Magyar army. Both records place that field on the Unstrut. One calls him a German king and says the Magyars had invaded. The other calls him king in East Francia, a realm it also styles the Kingdom of Germany, and it adds further names for the battle. A day in March is printed once. The cause both records give is Henry’s battle with the Magyars at Riade on the Unstrut in 933.',
      what:
        'Henry defeated the Magyars. The shorter record says they were crushed. The longer record says they fled when his horsemen came on, and that the place of the fighting is unidentified even though the river is named. An unknown town, a night withdrawal, and a camp at Riade rather than the field itself are in the longer record only. The action both records describe is his victory over the Magyars at Riade on the Unstrut.',
      consequence:
        'The Magyars lost. One record gives them a strength of nearly one hundred thousand and says two German armies crushed them. The other gives no shared figure and does not count the German hosts. The number and the pair of armies are single, so they are not the result. A March day is likewise single. The result kept is the Magyar defeat at Riade in 933.',
    },
    university: {
      cause:
        'The Magyar defeat of 933 was fought at Riade on the Unstrut under King Henry I, whom both narratives call the Fowler. One narrative styles him a German king and begins from an invasion. The other styles him king of East Francia, notes that the same realm can be called the Kingdom of Germany, and opens on a refused tribute of the previous year. That tribute, a synod, and a nine-year truce are absent from the shorter narrative, so they are not the cause. A numbered day in March is likewise confined to the longer narrative. The cause retained is Henry’s meeting with the Magyars at Riade on the Unstrut in 933.',
      what:
        'Henry’s army beat the Magyars. The shorter narrative calls the success a crushing defeat by German forces and does not describe the manoeuvres. The longer narrative, following a contemporary writer, has light troops screen a charge of heavy horse and has the Magyars flee. Those movements, an unidentified town, and rival claims to the spot are not in the shorter narrative, so they are not the description. Further names, Merseburg among them, occur in the longer narrative alone. The course both narratives describe is the victory at Riade on the Unstrut in 933.',
      consequence:
        'The Magyar host was defeated, and that is the sequel both narratives allow. One narrative adds a vast total of invaders and a pair of German armies. The other withholds a common total, treats the exact ground as unknown, and even has the victors hail Henry as emperor on the field, a salute the shorter narrative does not print. The total, the pair of armies, the imperial shout, and the March day are each single. No Magyar captain is named in both. What remains is Henry’s defeat of the Magyars at Riade on the Unstrut in 933.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Riade', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
  note: 'Both accounts date the battle to 933 and say King Henry I, the Fowler, defeated the Magyars at Riade on the Unstrut. One gives 15 March, calls the ground unidentified, and places him over East Francia. The other calls him a German king and gives the Magyars a strength the first account does not share.',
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
      cause:
        'From 885 to 886 Vikings, also called Norsemen, besieged Paris. Count Odo, written Eudes in one account, defended the city.',
      what:
        'The siege ran through those two years on the Seine. Charles III, called the Fat, failed to aid Odo in one account.',
      consequence:
        'Paris held. A later election of Odo as king of the West Franks is told in only one account.',
    },
    secondary: {
      cause:
        'The years 885 and 886 belong to a Viking siege of Paris on the Seine. One record calls the attackers Norsemen and names Count Eudes, the same man the other prints as Odo, as the defender. Charles III the Fat enters the longer record as a failing relief. A day late in November is printed once, so only the span of years is kept.',
      what:
        'Odo refused demands on Paris with only a few hundred men in the longer record, a detail the chronology does not state. Both records still treat the city as defended through the siege. Charles’s failed aid appears in the chronology and in the longer record alike. A payment to buy off raiders later in Kent is unrelated single matter.',
      consequence:
        'The city was not taken during the siege. The chronology carries on to Odo’s election as king of the West Franks in 888, a sequel the longer record does not state in that form. Tribute, ships dragged to the Marne, and victories elsewhere are each told once. What remains is the defended capital through 885 and 886.',
    },
    university: {
      cause:
        'Viking forces closed on Paris across 885 and 886, and the man who met them at the walls is named Odo in one narrative and Eudes in the other. Both tie defence to him as count. Charles III, called the Fat, is the king who fails to help in the chronology and in the longer narrative. Motives of the raiders, counts of ships, and numbered days in November or October are not shared and drop out. The cause kept is the siege of Paris on the Seine through those years, with Odo holding the city.',
      what:
        'The course both allow is a long blockade of Paris that Odo’s garrison survived. One narrative adds his refusal of terms with only a few hundred soldiers. The other stresses his return into the city after fighting outside. Those scenes are not the same sentence. Charles’s relief attempt fails in both, though one frames it as a failed march north. No shared tally of Norse dead is printed.',
      consequence:
        'Paris remained in Frankish hands when the siege lifted. One narrative says the Parisians and Odo blocked the Seine and forced boats overland to the Marne. The chronology names Odo’s election as king of the West Franks in 888, a sequel the longer siege narrative does not state in that form. Payments, later Kent, and tribute after other fights are each told once. What both allow is a defended capital through 885 and 886.',
    },
  },
  note: 'One account spells the defender Odo and the other Eudes. Both say Vikings, also Norsemen, besieged Paris in 885–886 and that Odo defended the city. Both say Charles III the Fat failed to aid him. A 25 November start is in only one account. Odo’s election as king in 888 is in only one account.',
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Paris_(885%E2%80%93886)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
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
      cause:
        'In August 991 a Viking invasion met English forces near Maldon in Essex beside the River Blackwater.',
      what:
        'The Battle of Maldon is commemorated in an Old English poem in one account. The Viking raiders won.',
      consequence:
        'The English were defeated. A numbered day early in August is given in only one account.',
    },
    secondary: {
      cause:
        'August 991 sets a clash in Essex near Maldon and the Blackwater in the longer record. The shorter record names Essex alone and calls the fight a conflict between Saxons and Viking raiders. Earl Byrhtnoth appears only in the longer record. Because he is not named twice, no commander is listed on the card.',
      what:
        'The Vikings, or Viking raiders, took the victory. One account calls the losers Saxons. The other calls them English led by an earl who was killed, a fate the shorter record does not state. An Old English poem about the fight is tied to the shorter record. That poem is not required for the shared course.',
      consequence:
        'The English side lost. The longer record moves on to tribute paid to the Danes after the earl’s death. That tribute figure is not in both. A date of 10 or 11 August is single. The result kept is a Viking victory near Maldon in 991.',
    },
    university: {
      cause:
        'The late summer of 991 brought raiders against defenders in Essex. One narrative places the field near Maldon beside the Blackwater during the reign of Æthelred the Unready. The other calls the same year a conflict between Saxons and victorious Viking raiders without naming a river mouth or a king. Byrhtnoth is confined to the longer narrative, so he is not treated as a commander both records share.',
      what:
        'Where the accounts overlap, Viking raiders beat the English, or Saxons, in Essex near Maldon. One narrative names Earl Byrhtnoth and his thegns, says he was killed, and sets the clash by the Blackwater. The other prints no commander, no death, and no river, yet still records a Viking victory in 991. A celebrated Old English poem survives in the shorter tradition and is not part of the shared military description.',
      consequence:
        'Defeat fell on the English host. Sequels in a single narrative include tribute paid after the earl’s death and the part of Archbishop Sigeric in deciding that payment. Those figures and sums are not in both. Poem, topography, and a precise numbered day are likewise single. No shared commander is named. The consequence allowed by the pair is a Viking victory at Maldon in August 991.',
    },
  },
  note: 'One account gives 10 or 11 August 991 near Maldon beside the Blackwater in Essex and names Earl Byrhtnoth, killed in the fight. The other calls it a 991 conflict between Saxons and victorious Viking raiders and ties it to an Old English poem. Byrhtnoth is not in both.',
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maldon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20201030174844/https://www.britannica.com/event/Battle-of-Maldon', publisher: 'Britannica' },
  ],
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
      cause:
        'In September 891 East Francia met Viking forces at the Battle of the Dyle in present-day Belgium.',
      what:
        'Arnulf commanded the Frankish side. One account calls him Arnulf of Carinthia and the other Arnulf of Germany.',
      consequence:
        'The Vikings were defeated. A day in June is told in only one account.',
    },
    secondary: {
      cause:
        'The fight belongs to September 891 on the Dyle in what is now Belgium, in one record’s wording. The other places a Frankish army against Vikings that month. Arnulf is the leader both name, though one styles him king in Germany and the other Arnulf of Carinthia. A date late in June appears only in the longer record, so September is the month used.',
      what:
        'Frankish forces beat the Viking host. The chronology states outright that the Norsemen were defeated at the Dyle by Arnulf. The longer record tells manoeuvres on a swamp edge without a shared sentence of victory, yet it still carries a Frankish victory in its summary line.',
      consequence:
        'The Viking army lost on the Dyle. Later raids, Magyar help against Moravia, and revenge motives for earlier Frankish losses are each confined to one narrative. No shared count of standards captured is required. The shared ending is Arnulf’s defeat of the Vikings at the Battle of the Dyle in September 891.',
    },
    university: {
      cause:
        'September 891 set Arnulf’s East Frankish power against a Viking fleet and army on the Dyle near later Leuven. The chronology equates the ground with present-day Belgium and calls him Arnulf of Germany. The longer record names Arnulf of Carinthia and says the battle is known through several chronicles. A June day before the main clash is single. The cause kept is the September meeting at the Dyle.',
      what:
        'Arnulf commanded the winning Franks in September 891. One narrative describes rear guards of mounted soldiers against ambush from a nearby swamp and tells of Viking commanders killed in the fight. The chronology does not narrate those moves and simply records defeat of the Norsemen at the Dyle by Arnulf of Germany. Sigfred and Gotfred appear only in the longer record, so they are not named here.',
      consequence:
        'The Vikings were beaten and withdrew from the field. Claims of thousands killed, many standards captured, and a June day before the clash are in the longer record alone. The chronology’s plain sentence of Norse defeat at the Dyle is enough for both. No shared count of the fallen is printed. The result they share is a Frankish victory under Arnulf at the Battle of the Dyle in September 891.',
    },
  },
  note: 'One account says the battle was fought in September 891 between East Francia and the Vikings and names Arnulf of Carinthia. The other says the Vikings are defeated at the Battle of the Dyle in present-day Belgium by Arnulf of Germany. A 26 June day is in only one account.',
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leuven_(891)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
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
      cause:
        'In the winter of 636 a Muslim army marched on Jerusalem and shut the city in. The Byzantine field army had already lost the battle of Yarmouk that year, and no relief came.',
      what:
        'The siege lasted about six months. The patriarch Sophronius gave up the city to the caliph Umar, who came to Jerusalem himself to take its surrender. The handover fell in 637 or 638.',
      consequence:
        'Jerusalem passed from the Byzantine Empire to the Rashidun Caliphate and stayed there. Muslim armies went on from the city to take the rest of Palestine and Syria.',
    },
    secondary: {
      cause:
        'Two accounts agree that the fall of Jerusalem followed the battle of Yarmouk in 636, which left the garrison in Palestine without hope of rescue. The longer account names the commander who invested the city, Abu Ubayda, and puts the siege in motion in November 636. The shorter account simply sets the city down as besieged once the Muslim armies had entered Palestine. Neither gives a reason inside the walls for the delay, and the strength of the two hosts is not settled.',
      what:
        'The blockade ran for roughly six months, and then the patriarch Sophronius agreed to surrender. Both accounts make him hand the city to the caliph rather than to a general, and the longer account says Umar travelled to Jerusalem in person to receive it. The shorter account dates that act to March or April 638, while the longer one prints 637 or 638, so only the pair of years is kept. One account adds terms about worship and a tax; the other does not print them, so they are left out.',
      consequence:
        'The city changed hands without being sacked, and the shorter account finds no sign that the conquest damaged it. The longer account sends other Muslim columns on from Jerusalem to finish the occupation of Palestine, and Caesarea held out until 640. Under the new rulers Jerusalem became a provincial town, and its name in official use stayed the old Roman-Byzantine one for generations.',
    },
    university: {
      cause:
        'The siege belongs to the first Muslim conquest of the Byzantine Levant, and both accounts tie it to the battle of Yarmouk of 636, which broke the field force that might have relieved the cities of Palestine. The longer account is precise about the investing commander, Abu Ubayda, and dates the blockade from November 636. The shorter one is content with the sequence: invasion of Palestine, siege of Jerusalem, surrender to the caliph. Details that sit inside a single account, such as the size of the host or the condition of the walls, are not carried forward here, and the year of the surrender is left open because the two accounts differ.',
      what:
        'The account that keeps the course of the siege gives it about six months and names Patriarch Sophronius as the man who negotiated the surrender, on the condition that he submit to the caliph alone. That condition explains the unusual feature both accounts keep, the caliph Umar crossing from Arabia to Jerusalem to receive the city himself rather than taking it through a deputy. The shorter account, a town history, records the same surrender to the caliph Omar and dates it to March or April 638. Its own chronology elsewhere allows 637, and the longer account prints 637 or 638, so the surrender is kept as an act of those two years, without pressing a season.',
      consequence:
        'What the conquest settled was sovereignty, not the shape of the city. The shorter account, writing from excavations, reports no destruction layer for the Muslim conquest of 638, and says the city went on under its Roman-Byzantine name before Arabic usage fixed on Bayt al-Maqdis and later al-Quds. The longer account follows the armies outward instead, with columns completing the occupation of Palestine and Caesarea resisting until 640. Read together the two give a transfer that left the population and the buildings in place while moving the city, and the road north to Syria, into Muslim hands.',
    },
  },
  note: 'One account dates the blockade from November 636 and the surrender to 637 or 638. The other has the city besieged from 637 and surrendered in March or April 638, so the year is kept open and only 637 is used on the timeline, the one year both accounts give the siege. The surrender terms are in the longer account only.',
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(636%E2%80%93637)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/places/asia/israeli-political-geography/jerusalem', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'Both accounts place the fight at Roncesvalles in the Pyrenees in 778 and set Basques against Charlemagne’s returning army. One gives the day, 15 August, names Roland, and makes the ruined walls of Pamplona the motive. The other gives the year alone in a list of world events. The day is kept out of the date for that reason.',
  mapNote: 'Roncesvalles is the Pyrenean pass where a Basque attack destroyed the Frankish rearguard in 778, on the road back from Pamplona.',
  levels: {
    primary: {
      cause: 'In 778 Charlemagne led a Frankish army across the Pyrenees into Spain and failed to take the city he came for. On the way home he pulled down the walls of a Basque town, and the army stretched out again through the mountains.',
      what: 'Basque fighters fell on the rear of the retreating army in the pass. The Frankish rearguard was cut off, held its ground, and was killed to the last man, among them a commander named Roland. The attackers won.',
      consequence: 'Charlemagne never led an army in Spain again and left later campaigns to his generals. Roland’s death made him a legend, and a French epic poem about the fight was sung long afterwards.',
    },
    secondary: {
      cause: 'Charlemagne crossed the Pyrenees in 778 after envoys from Zaragoza offered submission if he would help them against a rival. The Frankish king came, took no city, and turned back after more than a month before the walls. Before crossing home he pulled down the walls of Pamplona, the Basque capital, an act one account names as the reason the Basques came down on his column. The retreat spread the army out over the passes, and the rear was left with few men and no room to form up.',
      what: 'The blow fell on the rearguard of Frankish lords as the army moved back across the Pyrenees. That rearguard was cut off, made a stand, and every man in it was killed, among them Roland, a Frankish commander whose name later writers set at the centre of the poem. The attackers were Basques, and one account gives their motive as the ruined walls of Pamplona, their capital. Casualties on the winning side are unknown, and the size of the force that crossed the pass is only a modern estimate, some three thousand men.',
      consequence: 'The pass became the only serious reverse of Charlemagne’s career, and he is said to have stopped leading armies in Spain himself, leaving such work to generals. Nothing was settled there: Frankish counts were set over border lands to the east in later years. What the field decided was remembered in verse rather than in charters. The Song of Roland, written by an unknown poet in the eleventh century, turned a mountain ambush into a feat of Christian knighthood and shaped how later knights thought of honour.',
    },
    university: {
      cause: 'The campaign of 778 sits inside a quarrel among Muslim rulers of the upper Ebro, and the sources differ over how far Charlemagne was invited, how far he improvised, and what he hoped to gain. One account has envoys from Zaragoza offering submission and gold; the deal struck at the end left him paid and the city untaken. His destruction of the walls of Pamplona is given by one account as the provocation for the rising in the pass, while older notices record only the loss of the rearguard. The character of the attackers is also disputed: later tradition recast the Basques as a vast Saracen host, though the Basques of the period were mainly pagans and Charlemagne had been allied to some Muslim powers.',
      what: 'Reconstructing the fight means separating an annal note from an epic. Early notices say the rearguard of the Frankish army was killed at Roncevaux on 15 August 778 and name no topography beyond the pass. The Song of Roland, some three centuries later, multiplies the enemy, adds a traitor at its centre, and gives Roland a set-piece action; readers treat its numbers as invention. A modern estimate puts three thousand Franks in the column against an unknown but large force. The tactical account that can be defended is short: a retreating column strung through a defile, a rear party cut off, a stand made where it stood, and annihilation, with no losses reported on the attacking side.',
      consequence: 'Historiography treats Roncevaux twice over, once as a military episode and once as a memory. As an episode it closed nothing: Charlemagne kept his interest in the northern Spanish border, counts were installed in the March, and a second battle at the same pass followed in 824. As memory it mattered more than the loss, since the eleventh-century poem made Roland the model of the loyal knight, a figure said to have been recited before Hastings and rewritten across Europe as Orlando. Charlemagne’s own practice is the clearest military consequence reported, since he is said to have led no further Spanish campaign in person. Casualty figures for the victors are not given, and the names offered as their leaders remain speculation.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Roncevaux_Pass', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'Both accounts put the battle in central Greece on the Spercheios river and name Samuil against Nikephoros Ouranos. One gives 16 July 997, the year 997, and ground near the city of Lamia. The other enters the fight under the year 996. The card carries the year alone, and the disputed year and the day are recorded here.',
  mapNote: 'The Spercheios is the river in central Greece where Nikephoros Ouranos crossed at night and broke the Bulgarian army of Samuil in 997.',
  levels: {
    primary: {
      cause: 'Bulgarian raiders had been crossing into Greece for years, and in 996 a Bulgarian army pushed far south. A Byzantine army under the general Nikephoros Ouranos came after them and caught them beside the Spercheios river.',
      what: 'The two armies faced each other across the river for days. The Bulgarian tsar believed the Byzantines could not cross and left his camp unguarded. Ouranos found a ford, crossed at night, and attacked at dawn. Most of that army was destroyed or captured.',
      consequence: 'The Bulgarian army was broken, and its raids into southern Greece stopped. The tsar and his son escaped by lying among the dead. Byzantine control of Greece was secure for the next phase of the war.',
    },
    secondary: {
      cause: 'After the Bulgarian victory at the Gates of Trajan in 986 the Byzantine empire fell into civil war, and its Syrian frontier took what strength was left. Tsar Samuil used those years to raid south into Greece. When a Bulgarian army came back in 996, Basil II left the pursuit to Nikephoros Ouranos, a trusted general, who followed the raiders as they withdrew north with their plunder. The two hosts met on the Spercheios, a river in central Greece near the city of Lamia, where an army returning north had to pass.',
      what: 'The Spercheios divided the two camps, and for several days neither general offered battle. Samuil judged the river impossible to force and stopped guarding his camp. Ouranos searched for a crossing, found a ford, led his army over during the night and fell on the Bulgarian camp at dawn. Resistance collapsed before it could form. The larger part of the Bulgarian army was killed or taken, and around twelve thousand prisoners are reported. Samuil, wounded, escaped with his son Gavril Radomir by pretending to be dead among the bodies until dark.',
      consequence: 'The victory broke the Bulgarian field army in the south and ended its long raids into Greece and the southern Balkans, a result one account describes as the virtual destruction of that army. It left Basil II free to press the western frontier at his own pace, and the war ran on for another generation. Nothing in the battle ended Bulgarian statehood, and the tsar survived the field, so its weight in the longer war rests on reading rather than on the day’s result.',
    },
    university: {
      cause: 'The date is not settled. The fullest narrative puts the battle on 16 July 997, while a chronology of world events enters it under 996, and the two readings turn on whether the raiding season or the battle is being dated. The strength of either army is not given by any account, and the prisoner count of about twelve thousand is reported as what was said rather than as a settled tally. The grounds of the campaign are better documented: the Bulgarian success at the Gates of Trajan in 986, the civil war that followed for Basil II, and pressure from the Fatimids in Syria, all of which left Greece exposed to raids for a decade.',
      what: 'Ouranos’ night crossing is the pivot of every account, and its details come from John Skylitzes, whose eleventh-century synopsis is the main narrative. That narrative is compressed and moralising, and the topography cannot now be fixed with confidence, which is why the crossing place goes unnamed in modern discussions. The tactical sequence is consistent: a river line held for days, confidence that a crossing was impossible, a ford found, a dawn assault on an unguarded camp, and a collapse. The reported capture of twelve thousand prisoners has been questioned as inflated, and losses on the Byzantine side are simply not recorded. Samuil’s escape by feigning death is the kind of anecdote that travels between accounts and is repeated with his son.',
      consequence: 'Readers of the war disagree about what the Spercheios decided. One reading follows the sources’ own language and treats the battle as the end of Bulgarian offensive power in Greece, since the raids that had made Thessaly unsafe for a decade did not begin again. Another stresses continuity: Samuil recovered, held his own in the following years, and accounts still describe hard campaigning deep in Bulgaria afterwards. The institutional consequence is better attested than the battle’s rank, since Ouranos is reported to have been given charge of the Bulgarian lands later conquered, which suggests the field is remembered for the administration it made possible. No count of the dead survives, and the twelve thousand prisoners are handed down as a number said, not measured.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spercheios', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'Both accounts agree on August 843 and on the three sons of Louis I; the tenth day of the month is printed by one account only, so the date stays at the month. Fontenoy and Aix-la-Chapelle belong to the war that preceded the meeting and are told by other cards, so no line of advance is drawn here.',
  mapNote: 'Verdun on the Meuse, in present northeastern France, where the three brothers divided the Carolingian empire in August 843.',
  levels: {
    primary: {
      cause: 'When Emperor Louis I died in 840, his surviving sons fought for his empire, and in August 843 they met at Verdun to divide it.',
      what: 'The treaty partitioned the Carolingian empire among Lothar I, Louis the German, and Charles the Bald, with Lothar confirmed in the imperial title.',
      consequence: 'The single realm of Charlemagne was divided into three kingdoms, a first partition that foreshadowed the countries of western Europe.',
    },
    secondary: {
      cause: 'Louis I, called the Pious, had planned inheritances for his elder sons, but from 829 onward his attempts to carve out territory for his younger son Charles led the elder brothers into revolt. After the emperor died in 840, open warfare broke out. Louis the German allied with Charles, and the two defeated the eldest brother, the emperor Lothar I, at Fontenoy in June 841. Driven from Aix-la-Chapelle, Lothar sued for peace, and the settlement took more than a year of negotiating to reach.',
      what: 'The agreement reached at Verdun in August 843 split the empire into three shares. Lothar I kept the imperial title and received a long central strip of territory, a middle kingdom running from the Low Countries through western Germany and eastern France into much of Italy. Louis the German took the lands east of the Rhine, and Charles the Bald the west. One account dates the signing to the tenth day of the month; the other gives only the month itself.',
      consequence: 'The treaty was the first stage in the dissolution of the empire Charlemagne had built, and it foreshadowed the formation of the modern countries of western Europe. Further partitions followed at Prüm, Meerssen, and Ribemont, yet the threefold division of 843 left the lasting outline of a western kingdom, an eastern kingdom, and a contested middle strip between them.',
    },
    university: {
      cause: 'The division grew out of the Frankish habit of sharing inheritance among sons, sharpened by one emperor’s attempt to rewrite the shares late in his reign. One account presents the treaty as the formal end of a civil war among the sons of Louis I and dates the agreement to the tenth of August 843. The other locates the same settlement in August of that year, reached after the victory of the younger brothers over Lothar at Fontenoy and his expulsion from Aix-la-Chapelle. Both make the partition a negotiated close to a dynastic war rather than a conquest, and both keep the imperial title with the defeated elder brother.',
      what: 'The shared act is a three-way partition of a united empire, agreed at Verdun in northeastern France. One account describes it as the first of four treaties that carved the Carolingian realm into pieces, followed by Prüm, Meerssen, and Ribemont, and names the three recipients as the surviving sons of the emperor. The other supplies the geography of the shares in fuller colour: a middle kingdom of imperial dignity, an eastern kingdom beyond the Rhine, and a western kingdom under Charles. The day of the month survives in only one account, while the year, the place, and the three names stand in both.',
      consequence: 'Both accounts call the treaty the opening stage of dissolution, the first breaking of the empire Charlemagne created, and both see in its lines a foreshadowing of the modern countries of western Europe. That judgment is easy to over-read, since the frontiers shifted at once and Lothar’s middle kingdom soon fractured again; yet the two western and eastern cores proved durable enough to be remembered as beginnings. The middle strip, wealthy and undefended, became the recurring prize and battlefield of later European diplomacy, which is perhaps the sharpest thing the partition bequeathed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Treaty_of_Verdun', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Treaty-of-Verdun', publisher: 'Britannica' },
  ],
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
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Zab', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/topic/Abbasid-caliphate', publisher: 'Britannica' },
  ],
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
  mapNote: "The field lies at al-Qadisiyyah in the Iraqi alluvium south-west of the old Arab capital al-Hirah, where no settlement gives the map a point; Britannica locates the battle near al-Hirah and Wikipedia carries coordinates for the site.",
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
    { url: 'https://en.wikipedia.org/wiki/Battle_of_al-Qadisiyyah', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/event/Battle-of-al-Qadisiyyah', publisher: 'Britannica' },
  ],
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
  note: 'Both families give the year 507 and both name the field the sources call Campus Vogladensis near Poitiers, so the pin follows the traditional identification at Vouille in the modern Vienne. One account reports the field has long been placed at Vouille but is now often held to lie at Voulon, also near Poitiers, and the site article itself prints Vouille, so the older name carries the pin and the revision is left on the record here. The killing of the Visigothic king Alaric by the Frankish king in the melee is printed only as an allegation, so the retelling keeps it as an allegation. The consulship granted from Constantinople afterwards appears in only one family, and no march is drawn: neither account orders the route by which either king reached the field.',
  mapNote: 'Vouillé, in the modern department of Vienne near Poitiers, the plain the sources call Campus Vogladensis; Toulouse lies to the south. Some modern scholarship places the fighting instead at Voulon, also near Poitiers.',
  levels: {
    primary: {
      cause: 'The Frankish king Clovis wanted the rich land of Aquitaine, which the Visigoths held. He called their faith wrong and marched west with a large army to take it.',
      what: 'In the spring of 507 the two hosts met near Vouillé, close to Poitiers. The Franks drove straight into the Visigothic line in hard hand-to-hand fighting, and King Alaric went down dead.',
      consequence: 'The Visigoths lost their best land and gave up Toulouse. Clovis kept the south-west of Gaul, and the emperor far away sent him a great honour.',
    },
    secondary: {
      cause: 'Clovis had already broken the Alemanni and pressed the Burgundians in the Rhône valley, so his growing power menaced the territory Alaric II governed from Toulouse. Alaric tried to keep the treaty his father had made with the Franks, yet Clovis turned Visigothic Arian Christianity into an excuse for invasion, and churchmen later presented the war as an assault on heresy. The Ostrogothic king Theodoric the Great brokered no lasting settlement; his mediation collapsed, and the Frankish army moved into Aquitaine aiming at Alaric’s centre of power.',
      what: 'The fighting belongs to the spring of 507 on the plain the notices call Campus Vogladensis, near Poitiers in the Vienne. Frankish columns were slowed by a rain-swollen Vienne river, yet they closed with the enemy south of Vouillé. Clovis held his missile troops at the rear and sent the rest forward to fight hand to hand. The Visigothic host was larger and better equipped, but every Auvergnat commander except Apollinaris of Clermont was killed, the line wavered, and Alaric fell in the press, by one account at Clovis’s own hand.',
      consequence: 'Vouillé handed the Franks the whole of Gallia Aquitania. Clovis pushed on and plundered the royal treasure at Toulouse, while the shattered Visigothic army fell back on Septimania, the narrow Mediterranean strip that they still held. Alaric’s illegitimate son Gesalec tried to organise a counterstrike at Narbonne and was deposed and killed when Burgundian allies of the Franks took the town. In Constantinople the emperor Anastasius I named Clovis an honorary consul and patrician, folding the Frankish court into Roman ceremonial rank.',
    },
    university: {
      cause: 'The campaign of 507 sits where confession and law meet. Alaric II, heir to the arrangements his father Euric had imposed on Gaul, had issued the Lex Romana Visigothorum in 506 and preferred to preserve the Frankish treaty; the Frankish king instead made Visigothic Arianism a pretext for war, a framing Gregory of Tours later moralised into a campaign against heresy, with Clovis giving gifts to churches and invoking St Martin of Tours before the battle. Recent work on Clovis complicates that picture, since he may have leaned toward Arianism before accepting Catholic baptism. Strategic logic was plainer than the pious language: success over the Alemanni in 496 and the humiliation of the Burgundians in 500 had enclosed the Visigothic heartland, whose capital lay at Toulouse, and Ostrogothic diplomacy under Theodoric the Great proved too slow to guard the frontier.',
      what: 'Gregory of Tours wrote more than fifty years after the event and cast it as a Christian victory, so the tactical record reaches us wrapped in hagiography. Topography is contested: the field was long identified with Vouillé, the Campus Vogladensis of the notices, while recent scholarship relocates the fighting at Voulon near Poitiers. What survives of the operational narrative is comparatively concrete. A rain-swollen Vienne delayed the Frankish approach; missile troops were massed behind the main block; the decision was forced at close quarters. The Visigothic army, superior in numbers and equipment, lost nearly all its Auvergnat officer corps apart from Apollinaris of Clermont, whose survival hints at how contingent the collapse was. Royal death decided the issue: Alaric fell in the melée, and the tradition that Clovis struck the blow is transmitted as allegation rather than fact.',
      consequence: 'Frankish mastery of Gallia Aquitania redrew the successor map of the west. Toulouse and its movable wealth passed to Clovis; the Visigothic kingdom contracted to Septimania and the Hispanic plateau, and Alaric’s illegitimate son Gesalec failed to rebuild an army at Narbonne before Burgundian auxiliaries in Frankish interest destroyed him. Ostrogothic arms eventually arrested further Frankish expansion, so Vouillé fixed a frontier rather than annulling a rival kingdom. For Constantinople the outcome was diplomatic capital: Anastasius I conferred an honorary consulship and the patriciate, binding the Frankish court into Roman ceremonial hierarchy without conceding territory. The battle then acquired a second life as narrative infrastructure, since modern scholarship has marketed it as the moment France began, a framing resting on later ideas of national origin rather than on the thin Merovingian evidence.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vouille', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Alaric-II', publisher: 'Britannica' },
    { url: 'https://www.britannica.com/biography/Clovis-I', publisher: 'Britannica' },
  ],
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
    { url: 'web/2026/https://www.britannica.com/biography/Theophilus-Byzantine-emperor', publisher: 'Britannica' },
    { url: 'https://www.encyclopedia.com/arts/culture-magazines/ode-conquest-amorium', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'One page spells the Arab commander An-Numan ibn Muqarrin and gives the Sasanian army to King Yazdegerd, who escaped toward Merv. The other calls the Arab commander Numan and names Firuzan as the man in the fortified camp. Both say about thirty thousand Arabs fought, and both say Numan and Firuzan died. A Sasanian total of one hundred and fifty thousand is called alleged in the shorter page and is only the top of a range in the longer one. The shorter page dates the king’s death to 651, after the conquest, and that year is not the year of this battle.',
  mapNote: 'Nahavand, in the Iranian province of Hamadan, the town where an Arab army under Numan destroyed a Sasanian host in 642.',
  levels: {
    primary: {
      cause: 'After Iraq had fallen, the Sasanian court still held the Iranian plateau and gathered a host to stop any further Arab advance. In 642 that host and an Arab army met at Nahavand.',
      what: 'Numan, who commanded the Arabs, drew the Sasanian troops out of a fortified position by retiring. Their pursuit lost its order, the Arabs turned, and the Sasanian host was destroyed. Numan and the Sasanian commander Firuzan were killed.',
      consequence: 'The Sasanian army was destroyed. The Arab conquest of Iran followed from the victory, and the plateau lay open to the armies that had won at Nahavand.',
    },
    secondary: {
      cause: 'The loss of Iraq had pushed the Sasanian king back onto the plateau, where a fresh army was assembled to bar the roads into central Iran. Arab forces under Numan came up to Nahavand in 642. Both accounts give that Arab force about thirty thousand men. The Sasanian side waited in a strong position rather than offering battle on open ground.',
      what: 'Numan would not storm the position. He skirmished, then fell back as if beaten, and the Sasanian commander Firuzan left the defences to chase him. The chase stretched the horsemen through rough ground and narrow passes. The Arabs rallied, closed in, and cut the pursuers down. Numan died in the fighting, and so did Firuzan.',
      consequence: 'The host that had stood on the plateau was gone, and the Arab advance into Iran continued from the victory. One telling calls the battle the opening of a lasting religious change in the country. The other stresses the disastrous defeat of the army and the conquest that followed. The king’s own end is not placed on this field by both, so it is left aside. What the day settled was the loss of that army.',
    },
    university: {
      cause: 'Nahavand sits in the second stage of the Arab conquest, once the war had moved off the Iraqi plain and onto the Iranian plateau. Both pages date the clash to 642 and place it at Nahavand in Iran. Arab command is given to Numan. The man opposite him in the fighting, in both tactical accounts, is Firuzan, posted inside a fortified camp that the Arabs did not try to carry by assault.',
      what: 'The shared operational picture is a deliberate retirement. Firuzan’s troops held favourable ground. Numan skirmished, then withdrew in order, and the Sasanian horse left the camp to follow. Once that column was extended through broken country and between defiles, the Arab force turned about and attacked from the flanks. Neither page supports a settled Sasanian headcount: one calls a very large figure alleged, and the other prints a range, so the only strength kept is the Arab thirty thousand. The melee killed Numan and Firuzan alike.',
      consequence: 'The political result is the collapse of the field army that had shielded the plateau. Later fighting in outlying provinces is a separate story and is not required to explain the day. What both pages allow is narrower: a pitched battle won by drawing the enemy off strong ground, the death of both commanders, and a victory from which the Arab conquest of Iran went on.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nahavand', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Nahavand', publisher: 'Britannica' },
  ],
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
  note: 'Both pages give 3 September 863, Petronas, and the emir of Melitene, also called Malatya, and both say the Arab army was destroyed and the emir killed. The longer page also calls the battle the Lalakaon, says the site has not been identified, and places it near the Halys about 130 kilometres south-east of Amisos. The shorter page calls the ground Poson, west of the Halys, which it names as the river now called the Kızıl, and says the emir had taken Amisus, now Samsun, on the way. Those modern town-names and the distance are in one page only.',
  mapNote: 'The fight of 3 September 863 is placed near Poson, by the Halys in northern Asia Minor. The exact ground has not been identified, so no town is marked.',
  levels: {
    primary: {
      cause: 'Umar, emir of Melitene, led an Arab army as far as the Black Sea. On the march home in 863 a Byzantine force under the general Petronas stood in his way near the Halys.',
      what: 'On 3 September the Byzantines surrounded the smaller Arab army near Poson and annihilated it. Umar was killed on the field.',
      consequence: 'Melitene lost its emir and the army he had brought to the sea. The border war then turned, and Byzantine forces carried the fighting back toward the Arab lands.',
    },
    secondary: {
      cause: 'Melitene, the city one account also calls Malatya, was the base of the emir Umar, who in 863 pushed an Arab raid through Asia Minor until the Black Sea stopped him. Byzantine forces were gathered under Petronas and moved to cut the raiders off as they withdrew. The meeting ground lies near the Halys, at a place called Poson.',
      what: 'The engagement fell on 3 September. Petronas had the larger host and closed the roads around the Arab column. The army was surrounded and destroyed in the fighting. Umar died there. Both pages set that fight near Poson, by the Halys.',
      consequence: 'The raid that had reached the sea ended with the death of the emir and the loss of his men. Byzantine arms then took the war back toward the frontier. One account calls the victory a turning point that prepared later conquests. The other follows it with a counterstroke across the border. The shared result is the destruction of that army on 3 September 863.',
    },
    university: {
      cause: 'The campaign of 863 is a raid that outran its retreat. Umar of Melitene reached the Black Sea, which both accounts treat as the furthest point of the incursion, and turned back into a countryside the Byzantines had had time to fill with troops. Petronas is the general both name at the head of that concentration. The ground they name is Poson, near the Halys. Neither page identifies a modern town on that ground.',
      what: 'The battle itself was an encirclement, not a meeting of equal lines. On 3 September Petronas’s forces had already joined and held the exits. The Arab column, smaller and coming back from the coast, was surrounded and then annihilated. Umar was killed in the action. A report that the emperor stood with the army in person belongs to one tradition only and is left out. What the two pages share is the date, the name Poson, the Byzantine general, and the death of the emir inside a destroyed army.',
      consequence: 'The day removed the principal raiding army of this frontier and the emir who had led it. Both pages treat the victory as more than a local repulse: one as the start of a counteroffensive across the border, the other as the opening of Byzantine gains later in the century. Those horizons are not the same sentence, so neither list of later gains is adopted. The consequence retained is the annihilation at Poson and the shift of the frontier war onto the attack.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lalakaon', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Poson', publisher: 'Britannica' },
  ],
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
  note: 'Both pages put the battle in 917 near Pomorie on the Bulgarian Black Sea, after a Byzantine fleet landed Leo Phocas at Anchialos, and both give the victory to the Bulgarian ruler, spelled Simeon in one page and Symeon in the other. The longer page dates the morning to 20 August, sets the fight on the Achelous near the fortress Tuthom, and names a village eight kilometres north of Anchialus, which it calls modern Pomorie. The Byzantine general is Phokas in that page and Phocas in the other. The day, the river, and the village are not in both.',
  mapNote: 'Pomorie, on the Bulgarian Black Sea, where Simeon defeated the Byzantine army in 917.',
  levels: {
    primary: {
      cause: 'In 917 Bulgaria and Byzantium were at war again. A Byzantine army came ashore on the Black Sea, and the Bulgarian ruler Simeon brought his own army down to meet it.',
      what: 'The battle was fought near Pomorie. Simeon’s Bulgarians broke the Byzantine force. The general who had landed that force was Leo Phocas.',
      consequence: 'The victory left Simeon the stronger ruler in the Balkans. The Byzantine army that had come by sea was beaten, and the landing on that coast had failed.',
    },
    secondary: {
      cause: 'Peace between the two powers had failed before 917. Tribute and a proposed marriage, which both accounts mention, had been repudiated, and Bulgarian troops had already been raiding in Thrace. Byzantium answered by sea. A fleet put an army under Leo Phocas ashore at Anchialos, while Simeon kept his own host in the hills above the landing. The fight that followed is placed by both accounts near the modern town of Pomorie.',
      what: 'Simeon came down from the heights against the army that had just landed. The battle near Pomorie ended in a Bulgarian victory and a heavy loss for the Byzantine side. Leo Phocas is the Byzantine commander both name. A numbered day in August, and a village north of the town, appear in only one account, so neither is part of the battle as both tell it.',
      consequence: 'The landing failed, and the army brought to the coast was broken. Simeon, whose name the other account spells Symeon, remained the dominant power in the Balkans after the battle. One page goes on to an advance toward Constantinople. That march is not in the shorter account. The result both pages support is the defeat of the seaborne army near Pomorie in 917.',
    },
    university: {
      cause: 'The war of 917 grew out of a broken settlement. Tribute and a proposed marriage had held the Bulgarian and Byzantine courts together after the previous fighting, and both were repudiated before this campaign. Simeon, spelled Symeon in the shorter account, then faced a Byzantine attempt to land a field army on his Black Sea coast. Leo Phocas commanded that landing at Anchialos. Simeon did not wait inland. He held the high ground above the beach and chose the moment to come down.',
      what: 'Topography is only partly shared. Both pages put the fighting near modern Pomorie after the landing at Anchialos, and both date the war to 917. The longer page also names a river, a fortress, and a village to the north, and it prints a morning in August. None of those four details is in the other page. The action both support is a battle beside that coast in which the Bulgarian army defeated the force Leo Phocas had put ashore, with Simeon in command of the winners.',
      consequence: 'The defeat removed the Byzantine field army from the coastal campaign and confirmed Simeon’s advantage in the Balkan wars of these years. How far the victory made him master of the whole peninsula, and whether he marched on the capital afterwards, is argued in the longer narrative and absent from the shorter one. Those claims stay out of the result. The shared sequel is a failed landing and a Bulgarian victory near Pomorie, with Leo Phocas’s army broken and Simeon still in the field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Achelous_(917)', publisher: 'Wikipedia' },
    { url: 'https://www.balkanhistory.org/anchialos-917.html', publisher: 'Balkan Military History' },
  ],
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
  note: 'Both accounts place an Avar attack on Constantinople in 626 and say the city was not taken: one says the Avars nearly succeeded in occupying the capital, the other that the failure of the siege saved the empire. June and July, a Persian army at Chalcedon, and the names Patriarch Sergius and the patrician Bonus are in the longer account only.',
  mapNote: 'Constantinople, capital of the Byzantine Empire, which an Avar army attacked in 626 and failed to occupy.',
  levels: {
    primary: {
      cause: 'In 626 the Avars came from eastern Europe against Constantinople, the capital of the Byzantine Empire.',
      what: 'They attacked the city and nearly occupied it. The siege failed, and the capital remained in Byzantine hands.',
      consequence: 'The attack did not give the Avars the city. Constantinople was still the Byzantine capital after 626.',
    },
    secondary: {
      cause: 'Avar warriors came from eastern Europe and in 626 struck at Constantinople. The shorter account calls them nomads and says the assault nearly occupied the Byzantine capital. The longer account sets their camp on the European side of the walls. The cause the two pages share is that Avar attack on the capital in 626.',
      what: 'The fighting took the form of a siege of the city. Avar troops pressed Constantinople and came close to breaking in. They did not take it. One page reads the failure as the saving of the empire. The other stops at how near the occupation came. Both record an Avar siege in 626 that left the capital unconquered.',
      consequence: 'Byzantine government in Constantinople outlasted the attack. The Avars went away without the city. A Persian army on the Asian shore, named officers inside the walls, and the emperor’s own campaigns are set down in a single account, so they stay out of the result. The result the pair support is the failed Avar assault of 626.',
    },
    university: {
      cause: 'The year 626 brought an Avar offensive to the Byzantine seat of power. A short chronology describes the attackers as nomads out of the east of Europe and credits them with almost seizing Constantinople. A longer narrative adds a Persian host waiting at Chalcedon, across the water, and dates the crisis to June and July. Those extras have no partner sentence. What both authorities establish is narrower: Avars assailed the capital during 626.',
      what: 'Operations were conducted against the fortifications, not on an open field away from the town. The Avar host stood before Constantinople and approached a successful entry. Entry did not follow. Where one writer says the repulse preserved the state, the other is content with how near the city came to falling. The difference is emphasis. Command of the defence, given in one telling to a patriarch and a patrician, is not repeated and is omitted. The action held in common is an unsuccessful Avar siege.',
      consequence: 'No transfer of the capital followed. An occupation that had looked close did not occur, and the Byzantine government kept Constantinople. Subsequent operations by the emperor in the Persian war, and any claim that the city was saved for a later recovery of lost provinces, appear in one narrative only. Those horizons are dropped. The sequel both authorities allow is the survival of the capital after the Avar attack in 626.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(626)', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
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
  note: 'Both accounts give 10 October 680, a march towards Kufa, interception at Karbala in Iraq, and the death of Husayn. One says he and his supporters were all dead and vastly outnumbered, and it prints a distance of twenty miles from Kufa. The other says most of his family and close companions were killed, that some of the family were taken captive, and it prints numbered contingents and a camp date of 2 October. Those counts and that earlier day are not part of the battle as both tell it.',
  mapNote: 'Karbala in Iraq, where a Umayyad force intercepted Husayn on 10 October 680 and where he was killed.',
  levels: {
    primary: {
      cause: 'Husayn marched towards Kufa to press his family’s claim to rule. Yazid sent a Umayyad force to intercept him.',
      what: 'That force met him at Karbala in Iraq. On 10 October 680 Husayn was killed in the fight.',
      consequence: 'His march never reached Kufa. The killing at Karbala on 10 October 680 ended the attempt.',
    },
    secondary: {
      cause: 'Yazid’s accession pushed Husayn to assert the claim of his house, and he set off towards Kufa with a few followers. The Umayyad ruler heard of the journey and dispatched a large body of troops to cut it off. They caught him at Karbala, in Iraq, before he could enter the city he had been making for.',
      what: 'The meeting became a battle on 10 October 680. Husayn was killed at Karbala. One page says every supporter died with him and that his side was vastly outnumbered. The other says most of his kin and close companions fell, while some relatives were led away alive. No common sentence settles the number of the dead or the size of either host. The death both fix is his.',
      consequence: 'The bid to raise Kufa collapsed when Husayn fell. One account turns at once to a sect and a day of mourning. The other turns to later avengers in Kufa. Those paths diverge, and neither is taken as the result. The result retained is his death at Karbala on 10 October 680.',
    },
    university: {
      cause: 'The quarrel was over who should rule. Husayn held that his house, not Yazid’s, ought to govern, and with a handful of followers he took the road for Kufa. Yazid answered by sending troops to stop that journey. Interception came at Karbala in Iraq, a place both pages name, short of the city he sought. A distance in miles is printed once and is not used. The cause kept is the march on Kufa and the decision to cut it off before he arrived.',
      what: 'Combat followed on 10 October 680. Husayn died on the ground at Karbala. How many died around him is not agreed: total destruction of his party in the shorter account, most of the relatives and companions in the longer one, with captives carried off. Strengths are likewise unsettled, a large force and a claim of being vastly outnumbered against numbered contingents that the other page alone prints. No figure for either side enters the account. What the day contains, on both pages, is his death in that fight.',
      consequence: 'Kufa was not raised, and the man who would have led that rising was dead. Later memory, a holiday, a new religious identity, and campaigns of revenge are each developed on a single page. They explain how the killing was remembered, not what the two narratives jointly make the outcome. The outcome they jointly make is the failure of the march and the death of Husayn at Karbala on 10 October 680.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Karbala', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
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
  note: 'Both accounts give 737, Charles Martel, Avignon and then Narbonne, and a defeat of Muslim armies. One says he recaptured Avignon and also defeated them at Corbieres. The other says he took Avignon but did not retain it, besieged Narbonne, beat a relieving force on the river Berre, and calls the political result inconclusive. Corbieres and the Berre are each named once, so neither is marked.',
  mapNote: 'Avignon, then Narbonne, the towns Charles Martel reached in that order in 737 when he defeated Muslim armies.',
  levels: {
    primary: {
      cause: 'In 737 Charles Martel opened a campaign in the south against Muslim armies, and he came first to Avignon.',
      what: 'He took Avignon, then moved on to Narbonne, where those Muslim armies were defeated.',
      consequence: 'The Muslim forces he met at Narbonne lost. His attack along that road in 737 had succeeded.',
    },
    secondary: {
      cause: 'Muslim armies were established in the south of Gaul when Charles Martel campaigned in 737. He began by taking Avignon. One account says he recaptured it. The other says he took it and did not keep it. From Avignon he went on to Narbonne, still in that same year, against the Muslim forces there.',
      what: 'At Narbonne he defeated Muslim armies. The shorter account says that in one clause, and adds a further defeat at Corbieres. The longer account says he besieged the city and that a relieving force was beaten, and it calls the political outcome inconclusive. The beating of Muslim troops in the Narbonne operation is what both records give. The extra town and the unfinished politics are not.',
      consequence: 'Martel’s campaign of 737 beat the Muslim armies he fought between Avignon and Narbonne. Whether Narbonne itself was occupied, and whether Avignon stayed in his hands, is not agreed, so neither claim is made. The consequence the two accounts allow is the defeat of those armies on that road in 737.',
    },
    university: {
      cause: 'The operations of 737 belong to Charles Martel’s pressure on Muslim power in southern Gaul. Both accounts put Avignon first and Narbonne after it, in that year. One verb for Avignon is recaptured, the other is took, and only the second adds that he did not retain the place. The order of the towns does not depend on that argument. He reached Avignon, and he then carried the war to Narbonne. A third town, named only after Narbonne and only once, is not a stage both pages share.',
      what: 'The engagement at the second town is told in two shapes. A brief chronology has Muslim armies defeated at Narbonne. A fuller page has a siege of the city, a relief column beaten on a river it alone names, and a success that was militarily real and politically unfinished. Troop lists and the names of the Muslim governors are likewise on one page. None of those particulars is required for the shared event, which is Martel’s defeat of Muslim forces at Narbonne after Avignon.',
      consequence: 'The road from Avignon to Narbonne was a Frankish success against the Muslim armies engaged there in 737. Holding either city afterwards is a separate question, answered differently or not at all, and it is left open. A further place named in a single chronology is omitted from the result. What stands is the defeat itself, won by Charles Martel, along that road from Avignon to Narbonne in the year 737.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Narbonne_(737)', publisher: 'Wikipedia' },
    {
      url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200',
      publisher: 'Encyclopedia.com',
    },
  ],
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
};


export const pelayo: EraFigure = {
  id: 'pelayo',
  name: 'Pelayo',
  role: 'ruler',
  country: 'Asturias',
  allegiance: 'Asturias',
  note: 'One account spells him Pelagius and dates the fight to 722, with his election in 718. Another spells him Pelayo, dates his election around 718, and places the clash in about 720. A survey heads the episode 722 and treats huge chronicle numbers as legend.',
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
  note: 'Both accounts put the battle in December 627 near the ruins of Nineveh. One gives the day as 12 December, names the Persian general Rhahzadh, and says he was slain. The other describes single combats from horseback and a march from the Armenian highlands. Khosrow’s overthrow by his son, a restored cross in Jerusalem in 630, and a civil war in Persia are each told once.',
  mapNote: 'The ruins of Nineveh, where Heraclius defeated a Persian army in December 627 and the Persian commander was killed.',
  levels: {
    primary: {
      cause: 'Heraclius had carried the war onto Persian ground. In December 627 he met a Persian army near the ruins of Nineveh.',
      what: 'The emperor defeated that army beside the ruins. The Persian commander was killed, and the rest of the host retreated.',
      consequence: 'The Persian force that stood at Nineveh was broken. Heraclius held the advantage in the war after the battle.',
    },
    secondary: {
      cause: 'The war with Persia was still open when Heraclius invaded the Tigris plain late in 627. He met a Persian army near the ruins of Nineveh. One narrative has him cross a river and camp by those ruins at the start of December. The other brings the march down from the Armenian highlands. The meeting place named in both is Nineveh.',
      what: 'The battle was fought near those ruins in December 627. Heraclius’s men defeated the Persian host. The enemy commander was slain in the fighting, and the survivors fell back. One account adds single combats fought from horseback. The other names the slain general and gives the twelfth day of the month. The action described in common is the December battle and the Persian retreat.',
      consequence: 'The Persian host that fought at Nineveh was scattered, and its commander was dead. One account follows the emperor, a month later, into a royal seat rich in treasure, and then to Jerusalem to restore a cross. The other speaks of civil war in Persia and a Roman frontier in western Asia set back in place for a time. Those sequels are not the same story. The result held in common is the broken army at the ruins.',
    },
    university: {
      cause: 'Heraclius brought the Persian war to a head in the winter of 627 by invading Mesopotamia, a risk one narrative calls surprising, and by coming onto the Tigris plain. A Persian army drew up near the ruins of Nineveh. The month given for the collision is December of that year. One page names the general and says Khosrow II sent him. The other has the emperor kill the Persian commander in the press of the fighting, along with other generals, from horseback.',
      what: 'The fight broke the Persian line of battle. Their commander fell, and the remainder withdrew. Details that travel in only one book stay outside the common account: a feigned retreat, three divisions, and a numbered day inside December. The ground is the ruins rather than a living town. Neither narrative offers a counted strength for either host that the other repeats, so no figure for the armies is stated. The event is the defeat beside Nineveh.',
      consequence: 'The victory left the Persian field force shattered and the road into the royal cities open. One narrative follows Heraclius to a treasure-house a month later and then to the restoration of a holy cross in Jerusalem in 630. The other stresses civil war in Persia and a short-lived return of the Roman frontier in western Asia. Those endings diverge. What remains common is a broken Persian army and an emperor who left Nineveh with the war turned in his favour.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nineveh_(627)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Heraclius-Byzantine-emperor', publisher: 'Britannica' },
  ],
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
  note: 'Both accounts place the fall of Carthage in 698 and say Muslim forces took it from the Byzantines. One calls it the last major stronghold in North Africa. The other names Hasan ibn al-Nu’man, a Byzantine return under John the Patrician, a second siege, and the razing of the walls. A strength of 40,000 is printed once.',
  mapNote: 'Carthage, on the African coast, the Byzantine city that Muslim forces captured in 698.',
  levels: {
    primary: {
      cause: 'Byzantine power in North Africa still stood on Carthage. In 698 Muslim forces took that city, the last major stronghold on the coast.',
      what: 'The city fell. Arab troops captured Carthage, and the Byzantine side lost the place that had held the African shore.',
      consequence: 'Muslim hands held Carthage after 698. Byzantine rule no longer had its last major city in North Africa.',
    },
    secondary: {
      cause: 'The Muslim advance into Africa reached the coast while Carthage was still a Byzantine city. A dated list of world events calls it the last major stronghold of that empire and places the fall in 698. A battle narrative sets the same year at Carthage and records that Arab forces captured it. The cause both pages allow is the decision to take that city from the Byzantines in 698.',
      what: 'The capture itself is told at two lengths. The short notice says the city falls to the Muslims. The longer page says Arab troops took the walls and opened the gates, and that the old city was then destroyed. A named Arab general, a Byzantine officer who retook the harbour and then abandoned it, and a fight at a neighbouring town are all in that longer page alone. The action kept is the Muslim capture of Carthage in 698.',
      consequence: 'Byzantine Africa lost the city that one page calls its last major stronghold. The other page calls the fall the end of control over Carthage and, with it, over North Africa. Those two endings are not worded alike, and the destruction of walls, water, and harbours is told once. What remains is a city that had been Byzantine and was Muslim after 698.',
    },
    university: {
      cause: 'The loss of Carthage belongs to 698, when the city was still the Byzantine holding in North Africa that Muslim forces came to take. A chronology of the wider world dates 698 and describes Carthage as the last major Byzantine stronghold in North Africa, then says it falls to the Muslims. A narrative of the fighting dates the same year, locates the city, and records an Arab capture after a siege. Names of the Arab commander and of the Byzantine officer sent to recover the place, a first yielding of the town, a return by sea, and a second investment are particulars of that narrative alone. None of them is required for the shared cause. The cause is the Muslim effort, in 698, to take the Byzantine city of Carthage.',
      what: 'How the city changed hands is fuller in one book than in the other. The short notice is a single clause: Carthage falls to the Muslims. The battle narrative has Arab forces at the gates, a population that yielded, a Byzantine squadron that broke back in, and a later assault in which the defenders left by ship and the attackers took the walls. Troop totals, the chaining of the harbour, and the order to level the city travel with that narrative and have no partner sentence. They are left out of the common account. What both authorities describe is the capture of Carthage by Muslim forces in 698.',
      consequence: 'The result is the end of Byzantine possession of the city. One page stops at the fall of the last major stronghold in North Africa. The other follows the capture with the destruction of the old city and treats the day as the close of imperial authority there and across that coast. A later completion of the inland conquest, dated years afterwards, is likewise on one page. Those sequels are not adopted. The consequence the two accounts support is that Carthage, Byzantine at the start of 698, was in Muslim hands when the year was done, and that North Africa no longer had that stronghold.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carthage_(698)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'Both accounts give 860 and an unsuccessful Russian attack on Constantinople by sea. One sends the fleet down the Dnieper from Kiev. The other dates the raid from 18 June to 4 August, counts about 200 vessels, and treats Askold and Dir, with a Kievan start in 866, as a later chronicle error. Those days, that count, and Kiev stay out of the year.',
  mapNote: 'Constantinople, the Byzantine capital, which a Russian fleet attacked from the sea in 860 and failed to take.',
  levels: {
    primary: {
      cause: 'In 860 a Russian fleet came by sea against Constantinople, the capital of the Byzantine Empire.',
      what: 'The attackers pillaged the suburbs of the city. The naval assault did not take Constantinople, and it failed.',
      consequence: 'The capital remained Byzantine. The Russian attack of 860 ended without the fall of Constantinople.',
    },
    secondary: {
      cause: 'Constantinople was the Byzantine capital when a seaborne attack arrived in 860. A chronology says the Russians launched an unsuccessful naval attack on the city after reaching the Black Sea. A siege narrative dates the same year and describes a fleet that entered the straits and began to plunder the suburbs. A departure from Kiev, and a pair of named captains, are not stable across the two pages, so they are not the cause. The cause is the Russian decision to strike the capital from the sea in 860.',
      what: 'The fighting was a raid on the city rather than a battle in an open field. One page calls the attack unsuccessful. The other has the fleet burn and kill in the suburbs, pass on beyond the city, and then withdraw, with a thanksgiving that the capital had been relieved. A count of ships, the emperor’s absence, and the dates inside June and August are printed once. The action both allow is a naval assault on Constantinople in 860 that did not capture it.',
      consequence: 'Byzantine government in the capital outlasted the raid. The Russians left without the city. One account is content to call the attack unsuccessful. The other thanks heaven for the city’s relief and does not settle why the fleet went. Later legend about a storm is on that page alone. The result retained is the failed naval attack of 860 and a capital that stayed Byzantine.',
    },
    university: {
      cause: 'The raid of 860 is a naval stroke against the Byzantine seat of power, not a march from a province both pages name. A short chronology has the Russians launch an unsuccessful attack on Constantinople in that year, after a voyage that reached the Black Sea. A longer account of the siege has a fleet in the straits at the opening of the summer, with the emperor and the navy away, and with the suburbs exposed. The route from Kiev, the names attached to the captains, and a rival year in a later chronicle are arguments of single pages, and the longer account itself treats the Kievan names as a faulty memory. Those disputes are not the cause. What both pages establish is that a Russian fleet attacked Constantinople by sea in 860.',
      what: 'Operations stayed on the water and in the outskirts. The chronology’s word for the outcome is unsuccessful. The siege page narrates pillage of houses, a move into the sea beyond the city, and a withdrawal, then records a sermon of thanks that the capital had been relieved of the threat. No shared sentence gives the size of the fleet, the weapons of the absent navy, or a calendar day. Islands, a patriarch in exile, and the cruelty of the raid are likewise told once. The event held in common is the naval attack on Constantinople and the failure to take the city.',
      consequence: 'No change of capital followed. Constantinople was still the Byzantine city it had been, and the Russian fleet was gone. One page needs only the word unsuccessful. The other ends the invasion when the threat was lifted and leaves the reason for the retreat open, while later writers supply a storm. That later explanation is not treated as the result. Nor is any claim that the raid began a lasting war, which neither page settles in the same words. The consequence both support is the survival of Constantinople after the naval attack of 860.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Constantinople_(860)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'Both accounts put the battle in 625 at Uhud, near Medina, with Muhammad leading the Muslims and Khalid ibn al-Walid counterattacking for Mecca. One dates January and gives him seven hundred men against three thousand Meccans. The other dates 23 March and places the camp in a valley north of the city. The month, the day, and those strengths stay out of the year.',
  mapNote: 'Medina, then Mount Uhud, the road Muhammad’s army took in 625 before Khalid’s Meccan counterattack.',
  levels: {
    primary: {
      cause: 'In 625 Muhammad led a Muslim army out from Medina to meet a Meccan force at Uhud.',
      what: 'Khalid ibn al-Walid rallied the Meccans, counterattacked, and defeated the Muslims. The victory at Uhud went to Mecca.',
      consequence: 'The Muslims lost at Uhud. Muhammad was wounded and lived, and the Meccan side left with the victory.',
    },
    secondary: {
      cause: 'After an earlier success against Mecca, Muslim fighters wanted an open battle. In 625 Muhammad led them to Uhud, near Medina, against a Meccan army. One page dates the meeting to January and gives him a numbered band of his own. The other dates a Saturday in March and sets the ground in a valley north of the city, beside the mount. The month is not agreed, so the year alone is kept. The cause is his decision to fight the Meccans at Uhud in 625.',
      what: 'The Meccan line was checked, and then the Muslim order broke. Khalid ibn al-Walid, on the Meccan side, counterattacked and defeated the Muslims. One page says victory went to Mecca and that Muhammad suffered wounds before he reached the safety of the mount. The other says the Muslims did not win, that he was injured, and that the Meccans failed to destroy him and his followers. The fight both describe is Khalid’s counterattack and a Muslim defeat at Uhud.',
      consequence: 'Mecca had the victory, and Muhammad’s army did not. He survived, wounded, and his community was not wiped out. One account follows him into further raids and a ban on mutilating the dead. The other notes later skirmishes and the Meccan withdrawal. Those sequels differ. The result retained is the defeat at Uhud in 625 and a leader who lived through it.',
    },
    university: {
      cause: 'Uhud sits in the war between Medina and Mecca, after the Muslims had already beaten a Meccan force and while that war was still open. Both accounts put the battle in 625 at Uhud, near Medina, and both give Muhammad command of the Muslim side. A survey dates the day to January and speaks of young fighters who insisted on leaving the safety of the town. A battle narrative dates a Saturday in March and places the camp in a valley north of Medina, under the mount. A count of either army, and the personal name of the Meccan chief who set out, are not printed in both. The cause that survives is Muhammad’s choice to meet the Meccans at Uhud in 625 rather than to stay behind the walls.',
      what: 'The combat turned on a counterattack. Both pages put Khalid ibn al-Walid on the Meccan side and credit him with the blow that defeated the Muslims. A survey has the Muslim archers leave their post to loot, and then Khalid rallying the Meccans. A battle page has the flank uncovered once the archers moved, and then the same commander’s emergence as the man who turned the day. Muhammad was hurt: wounds in one telling, an injury that took him aside to rest in the other. No common sentence fixes how many fell or how long the melee lasted. The action kept is the Muslim defeat at Uhud and Khalid’s counterattack in 625.',
      consequence: 'The political result was a Meccan victory that did not end Muhammad’s leadership. One page says victory went to Mecca, that he escaped to the mount, and that he afterwards swore revenge for a kinsman and went on raiding. The other says the Muslims did not win, yet the Meccans had not destroyed him or his followers, and that they withdrew. A kinsman’s death and a dispute over mutilation are developed on a single page. They explain the memory of the day, not a result both narratives state. What they state together is a beaten Muslim force, a wounded leader who survived, and the advantage left with Mecca in 625.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Uhud', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
};

export const muhammad: EraFigure = {
  id: 'muhammad',
  name: 'Muhammad',
  role: 'commander',
  country: 'Medina',
  allegiance: 'Muslims',
  note: 'One page dates 23 March 625 and says he was taken aside after an injury. The other dates January 625 and says he suffered multiple wounds. Both have him lead the Muslims at Uhud and survive Khalid’s counterattack.',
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
  note: 'One account names Duke Odo, also called Eudes, and says he broke the siege on 9 June 721 and that al-Samh died soon after. The other records a Moorish defeat at Toulouse in 721 and then a governor named Anbasa. The day, the duke, and the slain governor stay out of the year.',
  mapNote: 'Toulouse, in the south of France, where a Muslim army was defeated in 721.',
  levels: {
    primary: {
      cause: 'Muslim forces had carried a war into the south of France. In 721 that effort met a defeat at the city of Toulouse.',
      what: 'The Muslim army was defeated at Toulouse. The fight in 721 went against the attackers, and the Moorish force lost.',
      consequence: 'Toulouse remained beyond that Muslim army after 721. The defeat halted the attempt on the city.',
    },
    secondary: {
      cause: 'A Moorish campaign was pressing through the south of France when the year 721 brought a reverse at Toulouse. One record is a full battle narrative of an army outside the walls. The other is a later survey that mentions the Moorish defeat in a single clause, while explaining why a governor then looked for a victory somewhere else. The cause both allow is the Muslim presence at Toulouse in 721.',
      what: 'The result at the city was a defeat of the Muslim force. The longer page describes a siege that was broken and names a duke and a slain governor. The shorter page says only that the Moors were defeated at Toulouse. Those extra names and the day inside June are not repeated, so they are not the action. What both pages give is the Moorish defeat at Toulouse in 721.',
      consequence: 'The Muslim attempt on Toulouse failed. One page follows the survivors and a new governor who wanted to restore morale by a different fight. The other stops once the defeat has been noted, and turns to a rebellion in the mountains. Those sequels are not the same story. The result they both support is that the Muslim army lost at Toulouse in 721.',
    },
    university: {
      cause: 'The clash belongs to the Muslim push out of Iberia into the lands north of the Pyrenees, and both authorities locate a defeat at Toulouse during 721. A battle write-up sets an Umayyad host against the city and treats the year as the moment that host was stopped. A survey of the Islamic centuries uses the same year and the same city as the moment Moorish arms failed, then moves on to a governor’s search for a success that would lift his troops. Command of the defence, a three-month investment, and a calendar day are developed on the battle page alone. They are not required for the cause. The cause is the Muslim operation against Toulouse in 721 and its failure.',
      what: 'How the day was fought is full in one book and almost bare in the other. The battle narrative has engines, a camp grown careless, and a return that struck the besiegers from outside and from the walls. The survey needs only the clause that the Moors were defeated. Troop tales running into the hundreds of thousands, a letter to a pope, and a miracle of blessed bread travel with the longer book and have no partner sentence. They stay out. The action retained is the defeat of the Muslim army at Toulouse in 721.',
      consequence: 'Politically the loss closed that road for the attackers. The battle page says the expansion northwards was halted and that raids still touched the south of Gaul afterwards, while serious campaigns toward the north-west were avoided. The survey treats the defeat as the reason a governor sought an easier victory over a mountain revolt. Those endings diverge, and neither is adopted as the whole result. What remains is a Muslim army beaten at Toulouse in 721.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Toulouse_(721)', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'One page dates 8 December 656 and gives the Meccan rebels about six to nine hundred men. The other dates Ali’s march to the autumn of 656 and gives the rebels three thousand. The day, the autumn, and those strengths stay out of the year. One page has Talha killed in the fight and Zubayr assassinated after he left the field. The other says both men died. Aisha is returned to Medina in one account and escorted toward the Hejaz in the other.',
  mapNote: 'Mecca, then Basra, the road rebels took in 656 before Ali defeated them near Basra at the Battle of the Camel.',
  levels: {
    primary: {
      cause: 'Rebels set out from Mecca toward Basra in 656. Ali marched to face them, and the quarrel became a battle near the city.',
      what: 'The Battle of the Camel was fought near Basra. Aisha was with the rebels on the camel that names the day. Ali defeated them, and Talha and Zubayr died in the course of the revolt.',
      consequence: 'Ali’s victory ended the revolt near Basra. The march from Mecca had failed, and he remained the victor in 656.',
    },
    secondary: {
      cause: 'Companions who had turned against Ali left Mecca and made for Basra in 656. A survey of the Islamic centuries dates his own move toward Iraq to the autumn of that year. A battle narrative places the fighting outside Basra and gives a day in December. The month is not agreed, so the year alone is kept. The cause both pages allow is that rebel march from Mecca toward Basra, and Ali’s choice to meet it.',
      what: 'The combat takes its name from the camel. Both pages put Aisha with the rebels and connect her with that animal: one says she encouraged the troops from a litter, and the other says she rode the camel for which the day is named. Talks failed and the fighting began. Ali won. Talha and Zubayr died in the course of the revolt, though the pages do not tell the same death for Zubayr. The action kept is Ali’s victory near Basra in 656.',
      consequence: 'The revolt that had started at Mecca collapsed once Ali had won near Basra. Aisha was sent off afterwards. One page returns her to Medina. The other escorts her toward the Hejaz, so the destination is not one place. A survey says the fall of the camel marked the end of the rebellion. The result they share is Ali’s victory in 656 and a march from Mecca that did not unseat him.',
    },
    university: {
      cause: 'The Battle of the Camel sits inside the crisis that followed Uthman’s killing, when Ali was caliph and a party of companions refused to leave that death unavenged. Both accounts name Zubayr, Talha, and Aisha among those who opposed him, and both send the rebels out of Mecca toward Basra in 656. A survey speaks of an autumn march and of additional supporters waiting in southern Iraq. A battle narrative speaks of Meccan rebels marching on the garrison city, and of the ground outside Basra. Strengths differ sharply and are not repeated, so no figure for either host is stated. The cause that survives is the decision to carry a revolt from Mecca to Basra and Ali’s decision to fight it there in 656.',
      what: 'The engagement is a civil battle, not a siege of the town. Both authorities place it near or outside Basra, name it for the camel, and give Ali the victory. Aisha’s presence on that animal is common, whether as a woman encouraging her side from a litter or as the rider of the beast the day is called after. Negotiations are said to have failed. Talha’s death and Zubayr’s death are both recorded, yet one narrative has Zubayr leave the field and die afterwards, while the other simply has both men die. Those particulars of the killing stay in the margin. The action held in common is Ali’s defeat of the rebels near Basra in 656.',
      consequence: 'No change of caliph followed. Ali remained the victor, and the Meccan march on Basra had not removed him. One account sends Aisha back to Medina and treats the hamstrung camel as the signal that the rebellion was over. The other escorts her toward the Hejaz after the fighting and does not use that signal. A later capital at Kufa is developed on the battle page alone. Those sequels are not adopted. What the two authorities support together is a failed revolt, a victory for Ali near Basra, and the year 656.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Camel', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/expansion-islam-600-1200', publisher: 'Encyclopedia.com' },
  ],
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
  note: 'One page dates July 552 and calls the ground Busta Gallorum, near a village of Taginae somewhere north of modern Gualdo Tadino, and says the exact spot is unknown. The other dates the summer of 552 and places the battle in the Apennines near present-day Fabriano. The month and the modern town are not agreed, so the year alone is kept and no town is marked.',
  mapNote: 'The Battle of Taginae in 552, where Narses defeated the Gothic army and Totila was mortally wounded.',
  levels: {
    primary: {
      cause: 'In 552 Justinian’s general Narses led an army into Italy against Totila, king of the Ostrogoths.',
      what: 'At the Battle of Taginae the Gothic army was defeated. Totila was mortally wounded in the fighting.',
      consequence: 'The Gothic force that stood at Taginae was broken. Totila did not survive his wound, and the battle belonged to Narses.',
    },
    secondary: {
      cause: 'Totila had recovered much of Italy for the Ostrogoths when Justinian sent Narses against him. A battle narrative dates the collision to July 552 and has Narses come south after reaching Ravenna. A life of the king dates a decisive engagement to the summer of 552. The month is narrower in one book than in the other, so the year alone is kept. The cause both allow is Narses’s campaign against Totila in 552.',
      what: 'The fight is the Battle of Taginae. Narses’s army defeated the Goths, and Totila was mortally wounded. One page also calls the ground Busta Gallorum, near a village of Taginae. The other places the same battle in the Apennines near a present-day town that the first page does not use. The modern spot is therefore not the action. What both describe is the Gothic defeat and the king’s mortal wound in 552.',
      consequence: 'The Gothic army that fought at Taginae did not hold. Totila’s wound was mortal. One page follows Narses on to Rome, which then fell with little resistance, and speaks of the Gothic kingdom dissolving. The other stops at the defeat and the wound. Those sequels are not told twice. The result retained is a broken Gothic host and a king who did not survive Taginae.',
    },
    university: {
      cause: 'Taginae is the engagement that ended Totila’s recovery of Italy. Both accounts give 552, name Narses as the general Justinian sent, and name Totila as the Ostrogoth king on the other side. A battle history has the imperial army assembled on the Adriatic and brought down the peninsula after Ravenna. A royal biography has Narses march around that sea to approach Ravenna from the north, and then fight in the summer. July is printed once. The approaches are not worded as one itinerary, so no road is treated as settled. The cause is Justinian’s decision to send Narses against Totila, and the battle that followed in 552.',
      what: 'The combat broke the Gothic line. Both pages say the Gothic army was defeated and that Totila was mortally wounded. A longer narrative adds cavalry, a panic in the infantry, and a pursuit. It also offers a second name, Busta Gallorum, and a village of Taginae lying somewhere north of one modern town, while admitting that the exact ground is unknown. The biography instead sets the field in the Apennines near a different present-day town. Because those modern names are not the same, neither is used as the place of the fighting. The event kept is the defeat at Taginae and the mortal wound.',
      consequence: 'The victory left the Gothic field army shattered and the king dying of his wound. One narrative opens the road to Rome and treats the day as a step toward the end of the Gothic kingdom in Italy. The biography is content with the defeat and the mortal wound, after a reign that had begun when the Goths chose Totila king. Rome’s later fall, a counted slaughter in the pursuit, and the dissolution of the kingdom are not repeated in both books. They stay outside the result. What remains is Narses’s victory at Taginae in 552 and a king who did not leave the field alive.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Taginae', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Totila', publisher: 'Britannica' },
  ],
};


export const aliIbnAbiTalib: EraFigure = {
  id: 'ali_ibn_abi_talib',
  name: 'Ali',
  role: 'commander',
  country: 'Rashidun Caliphate',
  allegiance: 'Ali',
  note: 'One page calls him the fourth Rashidun caliph and dates 8 December 656. The other calls him the fourth caliph and dates his march to the autumn of 656. Both have him defeat the rebels near Basra at the Battle of the Camel. Strengths stay out of the life.',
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
  note: 'One account dates the battle to June 530 and places Dara in Mardin Province. The other gives the year 530 and the victory, without a month or a province. A stated size of the Persian host, two days of skirmishing, and the general Perozes are told once. Both record a Byzantine defeat the following year.',
  mapNote: 'Dara, where Belisarius won a Byzantine victory over a Sasanian army in 530.',
  levels: {
    primary: {
      cause: 'Sasanian Persia and the Byzantines were already at war. In 530 Belisarius met a Sasanian army at Dara and commanded the Byzantine side.',
      what: 'The battle ended as a Byzantine victory. Belisarius defeated the Sasanian army at Dara.',
      consequence: 'That success did not end the Persian war. The next year Belisarius was defeated, and Justinian later negotiated a finish to the fighting.',
    },
    secondary: {
      cause: 'War against Sasanian Persia had already drawn Belisarius onto the empire’s eastern frontier when 530 produced a battle at Dara. About twenty-five, and holding a senior command for the first time, he faced a Persian host that advanced on the fortified city. One account lingers on trenches outside the walls. The other only places his opening laurels on the Mesopotamian front against that rival. Both support the clash at Dara in 530.',
      what: 'The engagement went to the Byzantines. Belisarius defeated the Sasanian army at Dara, called a brilliant victory in one telling and a Byzantine success after the main fighting in the other. A named Persian general, a counted host, and the work of the ditches are each printed once, so none of them is the action. What remains is his defeat of that Sasanian force at Dara in 530.',
      consequence: 'Dara left the Persian struggle unfinished. The following year Belisarius suffered a defeat, placed at Callinicum in one account and at Sura, also called Callinicum, in the other. Justinian afterwards negotiated an end. A named treaty, and a summer in 532, appear on a single page. The shared result is an unfinished war, a reverse the next year, and a later negotiated close.',
    },
    university: {
      cause: 'Justinian’s war with Sasanian Persia supplies the setting, and Belisarius supplies the commander, but the two books do not build the same approach to the field. The longer one has talks that failed, a fortified city under a second ancient name, and a young general sent back to the frontier with colleagues ordered to obey him. The shorter one has a man of about twenty-five given a command, then a brilliant success on the Mesopotamian front against the eastern rival. June, a province, and the trench line are not common property. The cause that survives is Belisarius at Dara in 530, facing a Sasanian army.',
      what: 'How the hours were spent is full in one narrative and almost bare in the other. Trenches, a refused courtesy, mounted squadrons, and a named enemy general belong to the battle history alone, together with a counted host and a rout of the wings. The life of the victor needs only the victory at Dara in 530, and a defeat the next year at a place it also calls Sura. No strength is steady enough to repeat. The action held in common is a Byzantine success at Dara under Belisarius, against the Sasanian army, in 530.',
      consequence: 'Politically the day made a reputation and did not make a peace. One account follows the Sasanians back onto the offensive and ends the war with a treaty in the summer of 532, after payment bought an indefinite truce. The other has the same general beaten at Sura the next year and then emerging as the hero by the time Justinian negotiated the finish. The payment, the treaty’s name, and the summer are single-page matter. What both leave standing is a victory that did not close the war, a defeat in the following year, and a negotiated ending afterwards.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dara', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Belisarius', publisher: 'Britannica' },
  ],
};


export const belisarius: EraFigure = {
  id: 'belisarius',
  name: 'Belisarius',
  role: 'commander',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'One page calls him about twenty-five and on his first senior campaign, and names a Persian general. The other appoints him to a command at about that age and calls the Dara success his first laurels, then a defeat at Sura the next year. The general’s name and the ditches stay out of the life.',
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
  note: 'One account dates the siege from August 877 to 21 May 878, calls Syracuse the Byzantine capital of Sicily, and names the governor who opened it. The other dates the Arab capture to 878, calls the city Siracusa, and does not name a day or a governor. The day, the start in 877, and the governor stay out of the year.',
  mapNote: 'Syracuse, on the east coast of Sicily, the city the Arabs captured in 878.',
  levels: {
    primary: {
      cause: 'Syracuse stood on the east coast of Sicily in Byzantine hands. In 878 the Arabs captured the city.',
      what: 'The city fell to the Arabs. Their capture of Syracuse in 878 ended Byzantine possession of that place.',
      consequence: 'After 878 Syracuse was no longer Byzantine. The Arab capture left the city in their hands.',
    },
    secondary: {
      cause: 'The city on Sicily’s eastern shore had remained a Byzantine place into the later ninth century. In 878 the Arabs took Syracuse. One account calls it the island’s Byzantine capital and begins a siege in August of the previous year. The other speaks only of a prosperity that lasted until the Arab capture in 878, and gives the city its Italian name. The cause they share is that capture of Syracuse.',
      what: 'Arab forces took the city. One narrative has a breach in the seaward wall, a day in May, and a governor who had opened the siege and then left it to his son. The other needs none of that machinery, only the fact of the capture in 878. Famine inside the walls, a delayed fleet, and the execution of the defenders are told once. The action retained is the Arab taking of Syracuse in 878.',
      consequence: 'Byzantine Syracuse ended with the capture. One page follows the city into decline and a later shift of weight toward Palermo. The other turns to Norman, Swabian, and Spanish centuries and an earthquake long afterwards, without a word on who governed next. Those sequels are not the same story. The result both support is that the Arabs held Syracuse after 878 and Byzantine possession had ceased.',
    },
    university: {
      cause: 'The fall of Syracuse belongs to the Arab conquest of Sicily, and the two authorities do not tell the approach in the same way. A siege history has repeated failures against the city, a new governor appointed a few years before, and an investment opened in the summer of the previous year while the capital still held the east of the island. A city history has earlier damage, a recovery, and then the Arab capture in 878, during centuries it also calls late Roman and Byzantine. Governors, the opening month, and a fleet busy elsewhere are not shared. The cause kept is the Arab capture of Syracuse in 878.',
      what: 'The taking of the city is a siege in one book and a date in the other. The siege book has hunger, a wall broken on the seaward side, and a May day on which the attackers entered, with the commander of the defence killed after a week. The city book has the Arab capture in 878 and does not describe a wall, a fleet, or a day. No common sentence names the governor or counts the dead. The action held in common is that the Arabs took Syracuse in 878.',
      consequence: 'What changed is possession of the city. The siege narrative treats the fall as the moment Syracuse declined and Palermo rose in its place, and it follows prisoners carried away. The urban history moves on through later rulers of the island and a modern earthquake, and it does not name the next government. Prisoners, Palermo, and the later centuries are not a shared ending. What remains is an Arab capture in 878 that ended Byzantine Syracuse.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Syracuse_(877%E2%80%93878)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Syracuse-Italy', publisher: 'Britannica' },
  ],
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
  note: 'One account calls the target an Arab fortress whose site has not been identified, and runs a siege from June into August. The other dates the defeat to August 915 and names Theophylactus beside the pope and Alberic. June, the senator, and the unidentified fort stay out of the month.',
  mapNote: 'The Garigliano River, where Pope John X’s army defeated the Saracens in August 915.',
  levels: {
    primary: {
      cause: 'Saracens held a place on the Garigliano River. In August 915 Pope John X led a Christian army against them.',
      what: 'John’s forces defeated the Saracens on the Garigliano. Duke Alberic of Spoleto was with the pope in that fight.',
      consequence: 'The defeat broke the Saracen hold on the river in August 915. Pope John X’s army had won.',
    },
    secondary: {
      cause: 'An Arab presence on the Garigliano River had threatened central Italy. In August 915 Pope John X personally led a Christian army against it. One account calls the target a fortress near an old coastal city and gathers a long list of southern dukes. The other names the pope with the duke of Spoleto and a Roman senator, and dates the defeat to that August. The cause both allow is John’s attack on the Saracens along the river in August 915.',
      what: 'The Christian army won. John’s forces defeated the Saracens on the Garigliano, and Duke Alberic of Spoleto was with him. One page adds a siege of several months, earlier skirmishes at named towns, and a sally toward the coast in which the defenders were killed. The other stops at the August victory on the river. Those extra scenes are not repeated. The action kept is the defeat of the Saracens on the Garigliano in August 915.',
      consequence: 'The river fight removed that Saracen foothold. One account says central Italy was rid of the raiders, and then follows honours granted to allies. The other has John crown a king emperor in December of the same year, a sequel it alone dates. That crowning, and the pope’s later imprisonment, are not the result of the battle. What both support is the August victory on the Garigliano under John X.',
    },
    university: {
      cause: 'The Garigliano fight of August 915 is the moment a Christian league, with the pope at its head, struck a Saracen base on that river. The battle narrative assembles Lombard and Greek princes, a force from Spoleto, and a Byzantine contingent, and it calls the base a fortified settlement whose exact site is still unknown. The papal biography names John with Theophylactus and Duke Alberic I, allied also to an emperor and a king, and it does not list those southern princes. The roll of allies is therefore not one list. The cause that both pages will bear is Pope John X leading an army to victory over the Saracens on the Garigliano in August 915.',
      what: 'The combat itself is told at length once and in a sentence once. The longer account has preliminary victories farther north, a siege through the summer, resistance on the nearby hills under Alberic and another prince, and an August sally that ended in capture and execution. The biography has the August victory and the names of the pope, the senator, and the duke of Spoleto, and it does not describe hills or a sally. Executions and the northern skirmishes stay aside. The action retained is the defeat of the Saracens on the Garigliano, with John and Alberic present, in August 915.',
      consequence: 'The political harvest is not the same in the two books. One sends the duke of Gaeta a Byzantine title and gives the victor of the hills a future in Rome, and it says the raid on central Italy was over. The other crowns Berengar in December 915 and, years later, has the pope imprisoned. December, the imperial coronation, and the prison are not a result both state. What they state together is that John’s army, with Alberic of Spoleto, defeated the Saracens on the Garigliano in August 915.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Garigliano_(915)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/John-X', publisher: 'Britannica' },
  ],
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
};

export const nikephorosIi: EraFigure = {
  id: 'nikephoros_ii',
  name: 'Nikephoros Phokas',
  role: 'commander',
  country: 'Byzantine Empire',
  allegiance: 'Byzantine Empire',
  note: 'The siege history calls him Nikephoros Phokas, general and future emperor, and dates the fall of Chandax to 6 March 961. The imperial life spells him Nicephorus, says he was born in 912 in Cappadocia, was emperor from 963 to 969, and died in Constantinople on 10 or 11 December 969. It dates the capture of Chandax, now Iráklion, to 7 March 961.',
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
};

export const rollo: EraFigure = {
  id: 'rollo',
  name: 'Rollo',
  role: 'ruler',
  country: 'Normandy',
  allegiance: 'Franks',
  note: 'The treaty page gives a baptismal name Robert, after Robert, count of Paris, and calls Rollo the first duke. The raid narrative says he was born in Denmark or Norway, married Charles’s daughter, and fortified Rouen. The chronology gives the baptismal name Robert and the vassal bond, and it spells the king Charles III (the Simple). Birthplace, the marriage, and the ducal title stay out of the life. The baptismal name is kept.',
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
};

export const hughCapet: EraFigure = {
  id: 'hugh_capet',
  name: 'Hugh Capet',
  role: 'ruler',
  country: 'France',
  allegiance: 'France',
  note: 'The royal life adds a birth about 941, a death on 24 October 996, a father Hugh the Great, and crownings at Noyon and Paris. The chronology has the death of Louis V and the succession in 987, and calls Hugh the first Capetian king of France. The birth, the death-day, the father, and the churches stay out of the life.',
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
};

export const muawiya: EraFigure = {
  id: 'muawiya',
  name: 'Mu’awiya',
  role: 'commander',
  country: 'Syria',
  allegiance: 'Syria',
  note: 'The battle page calls him the Umayyad governor of Syria. The survey calls him the threat from the Umayyads and later an unofficial caliph in Damascus after Ali rejected the judges. The governorship, Damascus, and that later rank stay out of the life.',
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
};

export const anLushan: EraFigure = {
  id: 'an_lushan',
  name: 'An Lushan',
  role: 'commander',
  country: 'Tang dynasty',
  allegiance: 'An Lushan',
  note: 'The rebellion page makes him jiedushi of Taiyuan and has his own son among those who killed him. The chronology makes him governor of three frontier provinces and has his own men assassinate him in 757. The office, the killer, and 757 stay out of the life.',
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
  note: 'The battle page dates September 825, names Beornwulf of Mercia, calls the ground the Battle of Wroughton, and places it near Swindon in Wiltshire while saying the exact site has not been determined. The chronology dates 825, spells the winner Egbert, names Beorhtric as king of Mercia, spells the fight Ellendune, and adds that Kent, Sussex, Surrey, and Essex then accepted him. September, Beornwulf, Beorhtric, Wroughton, Swindon, Wiltshire, and those four kingdoms stay out of the year.',
  mapNote: 'Ellendun, also called Ellendune, where Ecgberht of Wessex defeated the king of Mercia in 825.',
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
      url: 'https://www.encyclopedia.com/history/news-wires-white-papers-and-books/chapter-one-world-events-selected-occurrences-outside-muslim-world',
      publisher: 'Encyclopedia.com',
    },
  ],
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
};

export const haroldI: EraFigure = {
  id: 'harold_i',
  name: 'Harold I',
  role: 'ruler',
  country: 'Norway',
  allegiance: 'Norway',
  note: 'The battle page calls him Harald Fairhair and King Harald I, and says he proclaimed himself the first king of the Norwegians after Hafrsfjord. The chronology calls him King Harold I and says the battle let him consolidate control of Norway. Fairhair and the proclamation stay out of the life.',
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
};

export const amrIbnAlAs: EraFigure = {
  id: 'amr_ibn_al_as',
  name: 'Amr ibn al-As',
  role: 'commander',
  country: 'Arabs',
  allegiance: 'Arabs',
  note: "The life page calls him an Arab commander, dates the capture of Alexandria to the summer of 646, and names Manuel’s expedition of 645. The chronology calls him an Arab general, spells him ’Amr ibn al-’As, and says that in 646 he defeats an uprising in Alexandria. The summer, Manuel, the governorship, and the two titles stay out of the life, which keeps the Arab victory at Alexandria in 646.",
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
  note: 'The battle page dates 654 or 655 and places the fight off the Lycian coast at Phoenice, which it calls modern Finike. The chronology places the destruction of a Byzantine fleet by an Arab fleet in 655 and calls it the Battle of Attaleia, or the Battle of the Masts, off the coast of Asia Minor. Phoenice and Attaleia are not the same town, so no point is marked. The year kept is 655. Commanders named on the battle page alone stay out of the year.',
  mapNote: 'The Battle of the Masts in 655, when an Arab fleet destroyed a Byzantine fleet at sea.',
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
  ],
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
  mapNote: 'Saucourt, in the Vimeu, where Louis III of West Francia defeated a Viking force in August 881.',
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
};

export const alMansur: EraFigure = {
  id: 'al_mansur',
  name: 'Al-Mansur',
  role: 'ruler',
  country: 'Abbasid Caliphate',
  allegiance: 'Abbasid Caliphate',
  note: 'One account dates the start of building to 2 August 762 and the finish to 766. The other dates the foundation to 762 and names him the second Abbasid caliph. The day, the later year, and that ordinal stay out of the life.',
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
  note: 'The royal life anoints him a first time in 751 at Soissons and a second time in 754 at Saint-Denis, names Pope Stephen II for the later rite, and says Childeric was confined to a monastery. The chronology, under 751, says Pepin the Short deposed Childeric III and became king of the Franks, and it names no town. Soissons, Saint-Denis, and the monastery stay out of the year.',
  mapNote: 'The Frankish kingdom, where Pepin the Short deposed Childeric III and became king in 751.',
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
  ],
};

export const pepinTheShort: EraFigure = {
  id: 'pepin_the_short',
  name: 'Pepin the Short',
  role: 'ruler',
  country: 'Franks',
  allegiance: 'Franks',
  note: 'One page anoints him at Soissons in 751 and at Saint-Denis in 754, and it calls him mayor of the palace before the deposition. The chronology says that in 751 he deposed Childeric III and became king of the Franks. The town, the second rite, and the mayoral title stay out of the life.',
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
  mapNote: 'Sicily, the Byzantine island whose conquest by Muslim forces was completed in 902.',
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
  note: 'The life page says that around 982 Erik was exiled from Iceland for three years, explored Greenland, and founded the first successful European settlement on the island. It also places an estate at Brattahlíð near present-day Narsarsuaq, in what is known today as Qassiarsuk. The chronology dates 982 and says he was banished from Iceland for manslaughter and settled on the island he later calls Greenland. The three-year term, the claim to be first, the manslaughter, the estate, and the modern town stay out of the year.',
  mapNote: 'Greenland, the island Erik the Red settled in 982 after he was exiled from Iceland.',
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
  mapNote: 'Lands taken from the Lombards, which Pepin the Short gave to the pope in 756.',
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
  note: 'The empire page dates a peace treaty to 681, says the Byzantines acknowledged Bulgaria as an independent state, and cedes territories north of the Balkan Mountains. Its opening dates the foundation to 680–681 and spells the leader Asparuh. A western chronicle it cites prefers 680. The khan’s page spells Asparukh as a redirect. The chronology dates 681 and says the empire recognises by treaty that the land between the Balkans and the Danube is under Asparukh’s horde. The tribute, the 680 reading, and any town of the signing stay out of the year.',
  mapNote: 'The land between the Balkans and the Danube, recognised as Asparukh’s by treaty in 681.',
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
  note: 'The iconoclasm page says Emperor Leo V the Armenian instituted a second period of Iconoclasm in 815, and that a synod in the Hagia Sophia rendered the revival official. The chronology says that under Emperor Leo V (the Armenian) the Council of St. Sophia revives Iconoclasm in the Byzantine Church. The second period, the word official, and the two church names stay out of the retelling. The year, the emperor, and the council’s revival are what the year keeps. The church names are not the same string, and Constantinople is not in the chronology sentence, so no point is marked.',
  mapNote: 'Leo V revived Iconoclasm in 815 through a council of the Byzantine Church.',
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
  mapNote: 'Amblève, where Charles Martel defeated the Neustrian king Chilperic II in 716.',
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
  note: 'The Peace of God page says the peace was first proclaimed in 989 at the Council of Charroux, and it places a Benedictine abbey of Charroux in La Marche, on the borders of Aquitaine. It also says the bishops who signed sat in the west of France, beyond the limited jurisdiction of King Hugh Capet. The chronology, under 989, says the Council of Charroux, a synod sanctioned by Hugh Capet, issues the Peace of God. The sanction, La Marche, and Aquitaine stay out of the retelling. A search for Charroux returned two villages, one in the Allier and one in the Vienne, and the chronology names no province that would choose between them.',
  mapNote: 'Charroux, where a council proclaimed the Peace of God in 989.',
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
  note: 'The parliament page says the original Althing was founded in 930 at Þingvellir, anglicised as Thingvellir, east of what later became Reykjavík. The chronology says a parliament, the Althing, was established in Iceland in 930, and that representatives meet yearly in a natural amphitheatre. Thingvellir, Reykjavík, the yearly meeting, and the amphitheatre stay out of the retelling, which keeps the founding, the name, the year, and Iceland.',
  mapNote: 'Iceland, where the Althing was established as a parliament in 930.',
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
  note: 'The edict page says the code was the first written compilation of Lombard law, codified and promulgated on 22 November 643 by King Rothari in Pavia. The chronology says that in 643 King Rothari codifies the laws of the Lombards. The day in November, the claim that the code was the first, and the city of Pavia stay out of the retelling, because the chronology names no town. The year, the king, and the written laws remain.',
  mapNote: 'Lombard Italy, where King Rothari codified the laws in 643.',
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
  note: 'The bishop’s life says Edwin and many followers were baptised at York in 627, and that Paulinus came to Northumbria with Æthelburg of Kent and converted Edwin. The chronology, under 627, says Bishop Paulinus of Kent goes on a mission to Northumbria, where he converts King Edwin and many of his subjects. York, Æthelburg, and the palace at Yeavering stay out of the retelling. The shared ground is Northumbria, not a town both name.',
  mapNote: 'Northumbria, where Paulinus converted King Edwin in 627.',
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
