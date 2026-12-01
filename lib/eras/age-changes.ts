import type { EraPeriodId } from '@/lib/eras/types';
import type { ReadingLevel } from '@/lib/reading-level';

export interface AgeChange {
  id: string;
  periodId: EraPeriodId;
  /** Set for a band inside antiquity. The other ages use the period alone. */
  spanId?: string;
  next: string;
  story: string;
  primary: string;
  secondary: string;
  university: string;
  note?: string;
  sources: { url: string; publisher: string }[];
}

const AGE_CHANGES: AgeChange[] = [
  {
    id: 'cities',
    periodId: 'antiquity',
    spanId: 'cities',
    next: 'Bronze Age',
    story: 'Elam destroyed Ur in 2004 BCE. The age of those city-kings ended, and other kingdoms took the plain.',
    primary:
      'In 2004 BCE an Elamite army destroyed Ur and overthrew its Third Dynasty. The city was no longer the seat of that kingdom. The next age is the one of later kingdoms, opening with Hammurabi’s wars.',
    secondary:
      'The first cities on this atlas end at Ur. In 2004 BCE Elam overthrew the Third Dynasty and destroyed the capital. The great brick tombs and temples of those kings were sacked. Later houses restored the temples, and Ur kept its trade and its worship, but it was no longer the capital. The houses of Hammurabi’s century stood on a plain of rival kingdoms. The next age opens with those kingdoms, and with his wars against Larsa and Mari.',
    university:
      'Ur under its Third Dynasty was the capital of a kingdom that reached toward Elam. Both accounts of that dynasty place its end at about 2004 BCE, when an Elamite army destroyed the city and overthrew the house. A survey of the ruins says the Elamites sacked the mausoleums and temples of those kings, and that the kings of Isin and Larsa afterwards restored the temples, while Ur ceased to be the capital and kept only its religious and commercial weight. The same survey sets the comfortable houses of the Larsa period in the time of Hammurabi. The change of age is that break: the city-kingdom whose victory stele opens this atlas is finished, and the next wars are the wars of the kingdoms that replaced it.',
    note: 'One account also prints about 2000 beside 2004, and says the order of the collapse is poorly understood. The year kept is 2004 BCE, the end both accounts of the dynasty print. No day is shared.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
      { url: 'https://www.britannica.com/place/Ur', publisher: 'Britannica' },
    ],
  },
  {
    id: 'bronze',
    periodId: 'antiquity',
    spanId: 'bronze',
    next: 'Assyria and Babylon',
    story: 'Kadesh in 1274 BCE is the last bronze battle here. The next age is Assyria and Babylon.',
    primary:
      'Egypt and the Hittites fought their great battle at Kadesh in 1274 BCE. After that, this atlas has a long quiet. The next age opens when Assyria meets the western kings at Qarqar in 853 BCE, and Babylon rises after Assyria.',
    secondary:
      'The bronze kingdoms on this atlas close with Kadesh. In 1274 BCE Ramesses II and the Hittite king fought there, and that is the last battle of those palace kingdoms filed here. No later bronze battle is on the map. When the wars resume, the power is Assyria, at Qarqar in 853 BCE, with Babylon and then the fall of Nineveh to follow. The age changes because the kingdoms that fought at Kadesh are no longer the ones at war. The iron empires have taken their place.',
    university:
      'Kadesh, in 1274 BCE, is the last encounter this atlas records between the great bronze powers, Egypt under Ramesses II and the Hittites under Muwatalli. The years after it are not filled with another battle of those courts. The next war that is filed is Qarqar in 853 BCE, where Shalmaneser III of Assyria met a league of western kings, Ahab of Israel among them. From there the age runs through the fall of Samaria, Sennacherib at Jerusalem, the sack of Thebes, the fall of Nineveh in 612 BCE, and Nebuchadnezzar at Carchemish in 605. The change is that succession. The bronze courts leave the record, and the wars of Assyria and Babylon become the story.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
      {
        url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/',
        publisher: 'World History Encyclopedia',
      },
      {
        url: 'https://web.archive.org/web/20260925030940/https://www.livius.org/articles/battle/qarqar-853-bce/',
        publisher: 'Livius',
      },
    ],
  },
  {
    id: 'assyria',
    periodId: 'antiquity',
    spanId: 'assyria',
    next: 'Persia and Greece',
    story: 'Cyrus took Babylon in 539 BCE. Persia replaced Babylon, and then met the Greek cities.',
    primary:
      'In 539 BCE Cyrus took Babylon and that kingdom ended. The Persian empire stood in its place. The next age is Persia’s, and it meets the Greek cities at Marathon, Thermopylae, Salamis, and Plataea.',
    secondary:
      'Assyria and Babylon fill the age that is ending. Nineveh fell in 612 BCE, and in 605 Nebuchadnezzar defeated Egypt at Carchemish, so Babylon held the west. That kingdom did not last out the century. In 539 BCE Cyrus took Babylon, and the Persian empire replaced it. The next age is the one in which that empire fights the Greek cities: Marathon in 490, Thermopylae and Salamis in 480, and Plataea in 479. The change is Cyrus’s capture of Babylon. A new empire, based in Persia, becomes the power the Greeks have to meet.',
    university:
      'The iron empires close when Babylon, the winner of the age, loses the city that was its capital. Nineveh’s fall in 612 BCE had already ended Assyria. Carchemish in 605 left Nebuchadnezzar dominant over the Egyptian attempt to inherit the Assyrian west. The dynasty that then ruled Babylon lasted until Cyrus entered the city in October 539 BCE. Both the battle of the age and the life of the city treat that capture as the end of Nabonidus’s kingdom and the start of Persian rule. Ur itself, long past its greatness, saw Cyrus as the last king who still built there. The next age is therefore not another Mesopotamian house. It is the Persian empire, and the Greek resistance to it, from Marathon to Plataea, until Alexander breaks that empire at Gaugamela.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Fall_of_Babylon', publisher: 'Wikipedia' },
      { url: 'https://www.britannica.com/place/Ur', publisher: 'Britannica' },
    ],
  },
  {
    id: 'persia',
    periodId: 'antiquity',
    spanId: 'persia',
    next: 'The heirs of Alexander, and then Rome',
    story: 'At Gaugamela in 331 BCE Alexander broke Persia. His generals then fought over the lands he left.',
    primary:
      'Alexander defeated the Persian king at Gaugamela in 331 BCE, and that empire fell. In 301 his generals fought at Ipsus and divided the lands. Rome’s own great wars, from Cannae on, come later in the same age.',
    secondary:
      'This age runs from Cyrus at Babylon to the Greek stand against Persia. It ends when Alexander defeats Darius at Gaugamela in 331 BCE and the Persian empire falls. He does not rule it for long. In 301 BCE his generals meet at Ipsus and split the lands. The next stretch begins with that split and runs on until Rome, not Macedon, is the power that matters. The change is the fall of Persia, and the fight over what Alexander left.',
    university:
      'This age begins when Cyrus takes Babylon in 539 BCE and the Greek cities then fight his successors, at Marathon, Salamis, and Plataea. It ends when Alexander of Macedon defeats Darius III at Gaugamela in 331 BCE, the last Persian defeat filed here, and the finish of the empire Cyrus built. Alexander left no single heir in power. At Ipsus in 301 BCE his generals fought one another and divided the lands. The next age is that world turning Roman. Cannae and the later civil wars sit inside it. The door itself is Gaugamela, and then Ipsus.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Gaugamela', publisher: 'Wikipedia' },
      { url: 'https://www.livius.org/articles/battle/gaugamela-331-bce/', publisher: 'Livius' },
      { url: 'https://www.livius.org/articles/battle/ipsus/', publisher: 'Livius' },
    ],
  },
  {
    id: 'republic',
    periodId: 'antiquity',
    spanId: 'republic',
    next: 'Early Empire',
    story: 'On 2 September 31 BCE Octavian won at Actium. He was left master of the Roman world.',
    primary:
      'The republic’s last battle here is Actium, on 2 September 31 BCE. Octavian defeated Antony and Cleopatra and was left master of Rome. The next age is the empire. Its first battle on this atlas is the Teutoburg Forest in the year 9.',
    secondary:
      'Rome’s rise here runs from the wars with Carthage to the civil wars of the late republic. It ends at sea. On 2 September 31 BCE, off Actium, Octavian’s fleet defeated Antony and Cleopatra, and he was left master of the Roman world. The next age is the empire. The first battle filed in it is not another war of succession. It is the loss of three legions in the Teutoburg Forest in the year 9.',
    university:
      'Actium is the hinge. Two accounts date the battle to 2 September 31 BCE and agree that Octavian, with Agrippa, defeated Antony and Cleopatra. A history of the battle adds the consequence: by that victory he became the undisputed master of the Roman world. The republic on this atlas is Cannae, Pydna, Carrhae, Pharsalus, and Actium, wars in which Roman commanders fight foreign kings and then each other. After Actium there is one master. The early empire begins with that fact. The atlas next shows the year 9, when Arminius destroyed Varus’s army in Germany.',
    note: 'The title Augustus, taken in 27 BCE, is in one account of the battle’s aftermath. The defeat at Actium on 2 September 31 BCE is the fact both battle narratives share.',
    sources: [
      { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
      { url: 'https://www.britannica.com/event/Battle-of-Actium-ancient-Roman-history', publisher: 'Britannica' },
    ],
  },
  {
    id: 'empire',
    periodId: 'antiquity',
    spanId: 'empire',
    next: 'Late Empire',
    story: 'Diocletian became emperor in 284 and restored order after a long crisis. The later empire begins there.',
    primary:
      'Diocletian ruled from 284 to 305. He restored government after a long run of weak emperors and shared the rule among four men. The next age is that later empire. Its first battle here is Constantine’s, at the Milvian Bridge in 312.',
    secondary:
      'The early empire runs from the Teutoburg Forest in the year 9 through the third century, when emperors rose and fell. That crisis is why the age changes. Diocletian ruled from 284 to 305. He restored a working government and divided the rule among four men. The scheme did not last. Constantine reunited the empire at the Milvian Bridge in 312, the first battle of the next age. The change is Diocletian’s repair, and then Constantine’s single rule.',
    university:
      'Both accounts agree on the man and the years. Diocletian was emperor from 284 to 305. One says he brought stability after nearly half a century of chaos and shared power among four rulers. The other says that after 249 the empire endured decades of weak rulers, and that in 284 he changed the face of the state. Both describe that four-man rule, and both mark its limit. Constantine reunited the empire at the Milvian Bridge in 312. The early empire ends at Diocletian’s repair. The late empire begins when that repair gives way to a single reign.',
    sources: [
      { url: 'https://www.britannica.com/biography/Diocletian', publisher: 'Britannica' },
      { url: 'https://www.worldhistory.org/Diocletian/', publisher: 'World History Encyclopedia' },
    ],
  },
  {
    id: 'late',
    periodId: 'antiquity',
    spanId: 'late',
    next: 'Kingdoms after Rome',
    story: 'In 476 the last western emperor was set aside. The next age is the kingdoms after Rome.',
    primary:
      'In 476 Romulus Augustulus was deposed. He is remembered as the last emperor in the west. Clovis still fights at Soissons in 486, inside this age. The next age, from 501, is the kingdoms that followed Rome.',
    secondary:
      'The late empire runs from Constantine to the wars of the fifth century. Its end in the west is a deposition. In 476 the boy Romulus Augustulus, set up by his father, was removed. He is remembered as the last western emperor, though the east had not recognised him. This atlas still keeps Clovis at Soissons in 486 inside the old age, the last Roman hold in Gaul falling to a Frankish king. The next age opens in 501, the kingdoms that stood where the western empire had been.',
    university:
      'Two accounts fix 476 as the end of the western imperial line. One calls Romulus Augustulus the last western emperor, a boy the eastern court did not recognise, spared after his father’s death. The other names 476 as the fall of the Western Roman Empire, after which the east continues. The atlas does not stop the Roman age that day. Clovis’s defeat of Syagrius at Soissons in 486 is still filed here, the last Roman hold in Gaul taken by a Frankish king. The next age begins in 501. The change is the one 476 and 486 had made: power in the west belongs to kings.',
    note: 'One account dates Orestes’s death to 28 August 476 and says Romulus was spared because he was a child. The other names 476 as the fall and does not tell the boy’s pension. His lack of recognition in the east is in the first account.',
    sources: [
      { url: 'https://www.britannica.com/biography/Romulus-Augustulus', publisher: 'Britannica' },
      { url: 'https://www.worldhistory.org/Diocletian/', publisher: 'World History Encyclopedia' },
    ],
  },
  {
    id: 'early-medieval',
    periodId: 'early-medieval',
    next: 'Castles and crusades',
    story: 'This age ends in the year 1000. The next age is castles, and the crusades called in 1095.',
    primary:
      'The atlas closes this age at the end of the year 1000. The next age holds the crusades, called at Clermont on 27 November 1095, and the wars of castles and kingdoms that surround them.',
    secondary:
      'The kingdoms after Rome fill 501 to 1000. The year 1000 is not a battle. It is the door this atlas uses. What changes is the kind of war that follows. The next age opens with the call at Clermont on 27 November 1095, when Urban II preached the crusade, and it includes Jerusalem in 1099 and the sack of Constantinople in 1204. The story moves from the founding kingdoms to the crusading ones.',
    university:
      'Nothing in the year 1000 itself overthrew a named kingdom on a named day. The cut is the atlas’s, so the next age can hold a different kind of war. The early age is the settlement of the post-Roman kingdoms. The next age opens, on this atlas, with the Council of Clermont on 27 November 1095, Urban II’s call to the crusade. From that call come Jerusalem on 15 July 1099 and the sack of Constantinople in 1204. Those wars are about the holy places and the Latin attack on the eastern empire. That difference is why the age changes at 1000.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Council_of_Clermont', publisher: 'Wikipedia' },
      { url: 'https://www.newworldencyclopedia.org/entry/First_Crusade', publisher: 'New World Encyclopedia' },
    ],
  },
  {
    id: 'high-medieval',
    periodId: 'high-medieval',
    next: 'The later Middle Ages',
    story: 'This age ends in 1300. The next one runs on to the fall of Constantinople in 1453.',
    primary:
      'The crusades dominate this age, from Clermont in 1095 to the wars of the thirteenth century. The next age begins in 1301. It includes Timur’s victory at Ankara in 1402 and the Ottoman capture of Constantinople in 1453.',
    secondary:
      'This is the crusading age, from Clermont in 1095 through Jerusalem and the sack of Constantinople in 1204 by a crusade that never reached the Holy Land. The atlas ends it in 1300. The next age is the later medieval world. Its great eastern wars include Timur’s defeat of the Ottoman sultan at Ankara in July 1402 and the Ottoman capture of Constantinople in 1453. The change is from the crusades to the wars that remade the empire at the straits.',
    university:
      'This age is bounded by the crusade. Clermont in November 1095 is the call. Jerusalem falls on 15 July 1099, Acre is recovered in 1191, and Constantinople is taken by the fourth crusade in 1204. The atlas closes the age in 1300. The next age keeps the map and changes the plot. Ankara in July 1402 is Timur’s defeat of the Ottoman sultan, and Constantinople in 1453 is the Ottoman capture of the city the crusaders had once seized. The crusader offensive is no longer the story. The story is the later struggle for the empire at the straits.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Fall_of_Constantinople', publisher: 'Wikipedia' },
      { url: 'https://www.newworldencyclopedia.org/entry/Crusades', publisher: 'New World Encyclopedia' },
      {
        url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/beyazid-i',
        publisher: 'Encyclopedia.com',
      },
    ],
  },
  {
    id: 'late-medieval',
    periodId: 'late-medieval',
    next: 'Oceans and empires',
    story: 'Constantinople fell in 1453. The next age crosses the ocean, and Spain takes Tenochtitlán in 1521.',
    primary:
      'In 1453 the Ottoman Turks took Constantinople, and the eastern empire ended. The next age begins in 1500. It is the oceanic one: on 13 August 1521 Spain captured Tenochtitlán, and later colonies followed, among them St Augustine, Jamestown, and Quebec.',
    secondary:
      'The later Middle Ages end with the city that had been the eastern empire. In 1453 the Ottomans took Constantinople. The next age, from 1500, is not another siege of that city. It is the age of oceans. Spain captured Tenochtitlán on 13 August 1521. St Augustine, Jamestown, and Quebec then mark the North American shore. The change is from the last imperial city of the Mediterranean to colonies across the sea.',
    university:
      'Constantinople in 1453 finishes the medieval east on this atlas. The Ottomans took the city the crusaders had taken in 1204, and the empire that had outlived the west was at an end. The next age starts in 1500, so the oceanic wars have a chapter of their own. The first of them here is Tenochtitlán on 13 August 1521, when Spanish forces under Cortés captured the Aztec capital. The same age then holds St Augustine, Jamestown, and Quebec, and it runs to the eve of 1789. The change is that turn, from the last imperial city of the Mediterranean to empires founded across the ocean.',
    sources: [
      {
        url: 'https://web.archive.org/web/20171212145541/https://www.britannica.com/event/Fall-of-Constantinople-1453',
        publisher: 'Britannica',
      },
      {
        url: 'https://www.history.com/this-day-in-history/august-13/aztec-capital-falls-to-cortes',
        publisher: 'History.com',
      },
    ],
  },
  {
    id: 'early-modern',
    periodId: 'early-modern',
    next: 'Revolutions',
    story: 'In 1789 the old order in France was overthrown. The next age is the age of revolutions.',
    primary:
      'This age of oceans and empires ends in 1788. In 1789 the old order in France was overthrown. That revolution opens the next age, the age of revolutions, national wars, and industry, which runs to the eve of 1914.',
    secondary:
      'This age of oceans and dynasties ends in December 1788. The next begins in 1789, the year both accounts treat as the great year of the French Revolution, when the old order in France was overthrown. From that overthrow the atlas follows a different kind of war: revolutionary and national wars, among them Napoleon’s and the civil wars of the Americas, down to 27 July 1914.',
    university:
      'Two accounts place the break in 1789 and do not share one opening day. One begins with the Estates General of 1789 and the storming of the Bastille on 14 July. The other says the movement ran from 1787 to 1799 and reached its first climax in 1789, when the old order was overthrown. The July day and the start in 1787 each belong to one account, so the age uses the year they share. This atlas ends the oceanic age in 1788 and opens the next on 1 January 1789. That age is revolutions and industry. It includes Napoleon’s wars and the civil wars of the Americas, and it stops on 27 July 1914.',
    note: 'One account dates the storming of the Bastille to 14 July 1789 and the start of the revolution to the Estates General that May. The other begins the movement in 1787 and calls 1789 the first climax. The shared year is 1789.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/French_Revolution', publisher: 'Wikipedia' },
      { url: 'https://www.britannica.com/event/French-Revolution', publisher: 'Britannica' },
    ],
  },
  {
    id: 'long-nineteenth',
    periodId: 'long-nineteenth',
    next: 'The First World War',
    story: 'On 28 July 1914 the First World War began. This age of revolutions stops the day before.',
    primary:
      'This age ends on 27 July 1914. On 28 July Austria-Hungary declared war on Serbia, and the First World War began. It lasted until 11 November 1918. That war, and the Second World War after it, have their own maps.',
    secondary:
      'This age runs from the French upheaval of 1789 to the eve of a wider war. The atlas stops it on 27 July 1914 so the next morning belongs to the war. On 28 July Austria-Hungary declared war on Serbia. Both accounts date the First World War from that day to 11 November 1918. Germany, Russia, France, and Britain were in it within days. A Balkan crisis had become a general war. Those years are on the 1914–1918 map.',
    university:
      'This age opens with 1789 and closes on 27 July 1914. The next day is the first day of the First World War in both accounts. One dates it 28 July 1914 to 11 November 1918. The other gives the same span and the sequence: Franz Ferdinand was shot at Sarajevo on 28 June, Austria-Hungary declared war on 28 July, and by 4 August Germany, Russia, France, and Britain were at war. The age of revolutions ends because a local declaration had become a general war. From 28 July 1914 the reader continues on the war map.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/World_War_I', publisher: 'Wikipedia' },
      { url: 'https://www.britannica.com/event/World-War-I', publisher: 'Britannica' },
    ],
  },
  {
    id: 'since-1945',
    periodId: 'since-1945',
    next: 'The world since 1945',
    story: 'The Second World War ended in 1945. This age is the world that came after it.',
    primary:
      'The Second World War was the war of 1939 to 1945. When it ended, this age began. The atlas opens it on 3 September 1945, and it runs to the present. There is no later age yet.',
    secondary:
      'This is the last age, so the note explains the change that opened it. The Second World War filled 1939 to 1945. One account ends the fighting in Europe on 8 May 1945 and says the August bombings knocked Japan out. Another dates the signed surrender to 2 September 1945. The atlas opens this age on 3 September 1945, once that war is over. Nothing here closes it. It is still going on.',
    university:
      'This age opens because the Second World War had finished. Both accounts treat 1939 to 1945 as its span. One ends the European fighting on 8 May 1945 and says the August bombings knocked Japan out. The other dates the signed surrender to 2 September 1945. Those days are not all in both accounts, so the prose keeps only the year they share: the war was over in 1945. The atlas begins this age on 3 September 1945 and has no further door. The cards after that date are an age that has not yet been closed.',
    note: 'The European surrender on 8 May 1945, and the August bombings, are in one account. The announcement of 15 August and the signing on 2 September 1945 are in the other. The atlas opens this age on 3 September 1945.',
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Surrender_of_Japan', publisher: 'Wikipedia' },
      { url: 'https://www.britannica.com/event/World-War-II', publisher: 'Britannica' },
    ],
  },
];

export function ageChangeFor(periodId: EraPeriodId, spanId: string | null): AgeChange | null {
  if (periodId === 'antiquity') {
    if (!spanId) return null;
    return AGE_CHANGES.find((item) => item.periodId === 'antiquity' && item.spanId === spanId) ?? null;
  }
  return AGE_CHANGES.find((item) => item.periodId === periodId && !item.spanId) ?? null;
}

export function ageChangeText(change: AgeChange, level: ReadingLevel): string {
  switch (level) {
    case 'story':
      return change.story;
    case 'primary':
      return change.primary;
    case 'secondary':
      return change.secondary;
    case 'university':
      return change.university;
    default: {
      const exhaustive: never = level;
      return exhaustive;
    }
  }
}
