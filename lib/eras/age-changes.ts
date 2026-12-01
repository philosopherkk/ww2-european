import type { EraPeriodId } from '@/lib/eras/types';
import type { ReadingLevel } from '@/lib/reading-level';

export interface AgePassage {
  /** Small label above the heading. */
  label: string;
  heading: string;
  story: string;
  primary: string;
  secondary: string;
  university: string;
  note?: string;
  sources: { url: string; publisher: string }[];
}

export interface AgeChange {
  id: string;
  periodId: EraPeriodId;
  opening: AgePassage;
  closing: AgePassage;
}

const AGE_CHANGES: AgeChange[] = [
  {
    id: 'first-cities',
    periodId: 'first-cities',
    opening: {
      label: 'Why this chapter begins',
      heading: 'A war cut in stone',
      story: 'Ur-Nanshe of Lagash recorded a victory over Umma. This chapter begins with that inscription.',
      primary:
        'Ur-Nanshe, ruler of Lagash, left an inscription of a war against Umma. It says he defeated Umma and captured Pabilgagaltuku. This chapter opens on that written victory of one city over the next.',
      secondary:
        'This chapter begins where a city wrote down a war with its neighbour. An inscription of Ur-Nanshe, ruler of Lagash, says he made war on Umma and on Ur, defeated Umma, and captured Pabilgagaltuku. Both accounts name the man, the city, and the capture. Neither gives a troop number, and they do not date the reign to one shared year, so no day is stated. What opens the chapter is the victory the stone records: Lagash had beaten Umma, and the leader of Umma had been taken.',
      university:
        'Ur-Nanshe is the Lagash ruler whose inscription states that he made war on Umma and on Ur. Both accounts use that stone for the same action. He defeated Umma and seized Pabilgagaltuku. No strength, no casualty list, and no shared reign-year are printed together, so the fight is not given a day. A wider quarrel between the two cities outlasted him, and later rulers were still in arms on the same border. The chapter does not open on a myth or on a year the two accounts fail to share. It opens on the sentence they both print: a written victory of Lagash over Umma, with the leader of Umma taken. That is the first war this history can start from.',
      note: 'One account calls Pabilgagaltuku the ruler of Umma, and the other the governor. One calls the quarrel the earliest well-documented war between states. The other does not use that phrase. No single reign-year is printed by both, so none is given. The victory and the capture are what they share.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Umma%E2%80%93Lagash_war', publisher: 'Wikipedia' },
        {
          url: 'https://www.assyriologie.uni-muenchen.de/personen/professoren/sallaberger/publ_sallaberger/wasa_schrakamp_2015_arcane1.pdf',
          publisher: 'Brepols',
        },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'Ur falls',
      story: 'In 2004 BCE Elam destroyed Ur. The age of those city-kings ended.',
      primary:
        'In 2004 BCE an Elamite army destroyed Ur and overthrew its Third Dynasty. The city was no longer the capital of that kingdom. This chapter ends on that fall. The next is the age of the kingdoms that followed Ur.',
      secondary:
        'The first cities end at Ur. In 2004 BCE Elam overthrew the Third Dynasty and destroyed the capital. The tombs and temples of those kings were sacked. Later houses restored the temples, and Ur kept its trade and its worship, but it was no longer the capital. The plain after that fall was a plain of rival kingdoms. This chapter closes because the city-kingdom that the stone victories belong to was finished. The next chapter is the age of those later kingdoms.',
      university:
        'Ur under its Third Dynasty was the capital of a kingdom that reached toward Elam. Both accounts of that dynasty place its end at about 2004 BCE, when an Elamite army destroyed the city and overthrew the house. A survey of the ruins says the Elamites sacked the mausoleums and temples of those kings, and that later kings restored the temples, while Ur ceased to be the capital and kept only its religious and commercial weight. The change of chapter is that break. The city-kingdom whose written wars open this history is finished, and the next wars are the wars of the kingdoms that replaced it.',
      note: 'One account also prints about 2000 beside 2004, and says the order of the collapse is poorly understood. The year kept is 2004 BCE, the end both accounts of the dynasty print. No day is shared.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/place/Ur', publisher: 'Britannica' },
      ],
    },
  },
  {
    id: 'bronze-kingdoms',
    periodId: 'bronze-kingdoms',
    opening: {
      label: 'Why this chapter begins',
      heading: 'After Ur',
      story: 'Ur fell to Elam in 2004 BCE. This chapter is the age of the kingdoms that followed.',
      primary:
        'In 2004 BCE an Elamite army destroyed Ur and overthrew its Third Dynasty. The city was no longer the capital. This chapter begins with the kingdoms that stood on that plain after the fall.',
      secondary:
        'This chapter opens because Ur had ceased to be the capital. In 2004 BCE Elam overthrew the Third Dynasty and destroyed the city. The tombs and temples of those kings were sacked, and later houses restored the worship, but the seat of power had moved. What follows in the record is not another dynasty of that one city. It is a plain of rival kingdoms, and the wars those kingdoms fought. That fall is why the bronze kingdoms are a chapter of their own.',
      university:
        'Both accounts of the Third Dynasty of Ur place its end at about 2004 BCE, when an Elamite army destroyed the city and overthrew the house. The survey of the ruins says the Elamites sacked the mausoleums and temples, and that later kings restored them, while Ur ceased to be the capital and kept its religious and commercial weight. The chapter of the first cities is the age in which that capital could still be the story. This chapter begins at the moment it could not. The wars that come next are the wars of the kingdoms that replaced it, down to the last great battle of those palace courts.',
      note: 'One account also prints about 2000 beside 2004, and says the order of the collapse is poorly understood. The year kept is 2004 BCE. No day is shared.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/place/Ur', publisher: 'Britannica' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'After Kadesh',
      story: 'Kadesh in 1274 BCE is the last great bronze battle. The iron empires come next.',
      primary:
        'Egypt and the Hittites fought their great battle at Kadesh in 1274 BCE. It is the last battle of those palace kingdoms here. The next chapter opens when Assyria meets the western kings at Qarqar in 853 BCE.',
      secondary:
        'The bronze kingdoms close with Kadesh. In 1274 BCE Ramesses II and the Hittite king fought there, and that is the last battle of those palace kingdoms in this history. No later battle of those courts is recorded on the same footing. When the wars resume, the power is Assyria, at Qarqar in 853 BCE, with Babylon and the fall of Nineveh to follow. The chapter changes because the kingdoms that fought at Kadesh are no longer the ones at war.',
      university:
        'Kadesh, in 1274 BCE, is the last encounter recorded here between the great bronze powers, Egypt under Ramesses II and the Hittites under Muwatalli. The years after it are not filled with another battle of those courts. The next war is Qarqar in 853 BCE, where Shalmaneser III of Assyria met a league of western kings. From there the story runs through the fall of Samaria, Sennacherib at Jerusalem, the sack of Thebes, the fall of Nineveh in 612 BCE, and Nebuchadnezzar at Carchemish in 605. The bronze courts leave the record, and the wars of Assyria and Babylon become the next chapter.',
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
  },
  {
    id: 'iron-empires',
    periodId: 'iron-empires',
    opening: {
      label: 'Why this chapter begins',
      heading: 'Assyria after the bronze courts',
      story: 'After Kadesh the next great war is Qarqar, where Assyria met the western kings in 853 BCE.',
      primary:
        'The bronze courts leave the record after Kadesh in 1274 BCE. This chapter begins when the wars resume under a different power. In 853 BCE Shalmaneser III of Assyria met a league of western kings at Qarqar.',
      secondary:
        'This chapter begins because the kingdoms of Kadesh are no longer the ones at war. Egypt and the Hittites fought there in 1274 BCE, and that battle is the last of those palace courts in this history. The next war on the record is Qarqar in 853 BCE, where Shalmaneser III of Assyria met a league of western kings. From that meeting the story belongs to Assyria and then to Babylon. That succession is why the iron empires are their own chapter.',
      university:
        'Kadesh in 1274 BCE is the last battle recorded here between Egypt under Ramesses II and the Hittites under Muwatalli. Nothing in the following years puts those courts back at the centre of the wars. The chapter of the iron empires opens at the next war that is on the record, Qarqar in 853 BCE, where Shalmaneser III of Assyria met a league of western kings. The age then runs through the fall of Samaria, Sennacherib at Jerusalem, the sack of Thebes, Nineveh in 612 BCE, and Carchemish in 605. It is a different set of powers. That is the change.',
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
    closing: {
      label: 'Why this chapter ends',
      heading: 'Cyrus takes Babylon',
      story: 'Cyrus took Babylon in 539 BCE. Persia replaced that kingdom.',
      primary:
        'In 539 BCE Cyrus took Babylon, and that kingdom ended. The Persian empire stood in its place. This chapter closes on that capture. The next is Persia’s, and the Greek cities that met it.',
      secondary:
        'Assyria and Babylon fill the chapter that is ending. Nineveh fell in 612 BCE, and in 605 Nebuchadnezzar defeated Egypt at Carchemish, so Babylon held the west. That kingdom did not last out the century. In 539 BCE Cyrus took Babylon, and the Persian empire replaced it. The next chapter is the one in which that empire fights the Greek cities, at Marathon, Salamis, and Plataea. The change is Cyrus’s capture of the city.',
      university:
        'The iron empires close when Babylon, the winner of the age, loses the city that was its capital. Nineveh’s fall in 612 BCE had already ended Assyria. Carchemish in 605 left Nebuchadnezzar dominant over the Egyptian attempt to hold the west. The dynasty that then ruled Babylon lasted until Cyrus entered the city in 539 BCE. Both the account of the fall and the account of the city treat that capture as the end of Nabonidus’s kingdom and the start of Persian rule. The next chapter is not another Mesopotamian house. It is the Persian empire, and the Greek resistance to it.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Fall_of_Babylon', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/place/Ur', publisher: 'Britannica' },
      ],
    },
  },
  {
    id: 'persia-greece',
    periodId: 'persia-greece',
    opening: {
      label: 'Why this chapter begins',
      heading: 'Persia in Babylon’s place',
      story: 'Cyrus took Babylon in 539 BCE. This chapter is Persia, and the Greek cities that resisted it.',
      primary:
        'In 539 BCE Cyrus took Babylon and the kingdom of Babylon ended. Persia stood in its place. This chapter is that empire and the Greek stand against it, from Marathon to Plataea.',
      secondary:
        'This chapter opens on a change of empire. In 539 BCE Cyrus took Babylon, and Persian rule replaced the house that had held the city since Nineveh’s fall. The wars that follow are not another Mesopotamian succession. They are the wars in which that Persian empire meets the Greek cities: Marathon in 490, Thermopylae and Salamis in 480, and Plataea in 479. The capture of Babylon is why those wars belong together.',
      university:
        'Both the account of Babylon’s fall and the account of the city treat Cyrus’s entry in 539 BCE as the end of Nabonidus’s kingdom and the start of Persian rule. Nineveh had fallen in 612, and Carchemish in 605 had left Babylon dominant in the west, but that dominance stopped at Cyrus. The new chapter is the empire based in Persia, and the resistance of the Greek cities. Marathon, Thermopylae, Salamis, and Plataea are the battles of that resistance. They sit here because the power they faced was the one Cyrus founded when he took Babylon.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Fall_of_Babylon', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/place/Ur', publisher: 'Britannica' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'Alexander defeats Darius',
      story: 'On 1 October 331 BCE Alexander defeated Darius at Gaugamela. That victory ends this chapter.',
      primary:
        'On 1 October 331 BCE Alexander of Macedon defeated Darius III at Gaugamela. Both accounts date the day and name the two kings. The Persian army was beaten. The next chapter is Alexander’s.',
      secondary:
        'Persia and the Greek cities fill the chapter that is ending. It closes on a field in northern Iraq. On 1 October 331 BCE Alexander defeated Darius III at Gaugamela. Both accounts give that day, those kings, and a Macedonian victory. Darius’s army was broken and he left the field. The empire Cyrus had taken at Babylon was no longer the power that set the wars. The next chapter is the world Alexander’s victory opened.',
      university:
        'Two accounts date the battle of Gaugamela to 1 October 331 BCE and place it in the war between Macedonia and the Achaemenid empire. Alexander commanded one army and Darius III the other. Both record a Macedonian victory: the armies engaged, the Persian side suffered a heavy defeat, and the troops abandoned their king. One account has Alexander gain Babylon and Mesopotamia from the day. The other has Darius escape to raise another army. Those sequels are not worded alike, so the chapter does not choose one. What both print is the victory itself. That victory is why Persia and Greece give way to Alexander’s world.',
      note: 'One account says Alexander gained Babylon, half of Persia, and the rest of Mesopotamia. The other says Darius escaped and began another army. The shared fact is the Macedonian victory over Darius on 1 October 331 BCE.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Battle_of_Gaugamela', publisher: 'Wikipedia' },
        { url: 'https://www.livius.org/articles/battle/gaugamela-331-bce/', publisher: 'Livius' },
      ],
    },
  },
  {
    id: 'alexanders-world',
    periodId: 'alexanders-world',
    opening: {
      label: 'Why this chapter begins',
      heading: 'The victory at Gaugamela',
      story: 'On 1 October 331 BCE Alexander defeated Darius at Gaugamela. This chapter opens on that victory.',
      primary:
        'On 1 October 331 BCE Alexander defeated Darius III at Gaugamela. The Persian army was beaten. This chapter is the world that victory opened, from that field to the wars of his successors.',
      secondary:
        'This chapter begins on a dated field. On 1 October 331 BCE Alexander of Macedon defeated Darius III at Gaugamela, in the war between Macedonia and the Persian empire. Both accounts give the day and the victory. The Persian troops abandoned their king. What follows is no longer the story of Greek cities holding an empire off. It is the story of the king who had beaten that empire, and of the generals who later fought over what he left.',
      university:
        'Gaugamela is the door. Both accounts date it to 1 October 331 BCE and name Alexander against Darius III. Both record that the Persian army was defeated and that Darius’s own troops left him. One then has Alexander take Babylon and Mesopotamia. The other has Darius flee to raise a further army. The chapter does not rest on either sequel. It rests on the victory they share. From that day the wars are Alexander’s and, after him, his generals’. The Persian empire is no longer the power the Greek cities are resisting. It is the power he has beaten.',
      note: 'The gain of Babylon, and Darius’s later army, are each in one account. The victory on 1 October 331 BCE is in both.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Battle_of_Gaugamela', publisher: 'Wikipedia' },
        { url: 'https://www.livius.org/articles/battle/gaugamela-331-bce/', publisher: 'Livius' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'Rome beats Carthage',
      story: 'From 218 to 201 BCE Rome fought Carthage and won. That war opens Rome’s chapter.',
      primary:
        'The Second Punic War lasted from 218 to 201 BCE. Rome and Carthage fought it, and Rome won. Alexander’s successors no longer set the pace in the west. The next chapter is Rome’s rise.',
      secondary:
        'Alexander’s world runs from Gaugamela through the wars of the generals who divided his lands. It gives way when a different pair of powers settles the west. The Second Punic War, from 218 to 201 BCE, was fought by Rome and Carthage. Hannibal led the Carthaginian army. Both accounts say Rome won. One calls the result Roman hegemony over the western Mediterranean. The chapter ends because that victory, not a successor kingdom, is what the next age is about.',
      university:
        'The Second Punic War is dated by both accounts from 218 to 201 BCE, the second war between the Roman Republic and Carthage. Hannibal is the Carthaginian commander in both. Rome declared the war after his capture of Saguntum, and the fighting ran from Italy to Spain and Africa. Both accounts end it as a Roman victory. One says the peace left Carthage politically subordinate and stripped of its overseas lands. The other says the war produced Roman hegemony over the western Mediterranean. The wording of the peace is not identical, so no clause of it is copied here. The shared result is enough. Rome, not the heirs of Alexander, held the west. That is why the next chapter is Rome’s rise.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Second_Punic_War', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/Second-Punic-War', publisher: 'Britannica' },
      ],
    },
  },
  {
    id: 'romes-rise',
    periodId: 'romes-rise',
    opening: {
      label: 'Why this chapter begins',
      heading: 'The war with Carthage',
      story: 'In 218 BCE Rome went to war with Carthage. Rome’s victory by 201 opens this chapter.',
      primary:
        'The Second Punic War ran from 218 to 201 BCE, between Rome and Carthage. Hannibal led the Carthaginian army, and Rome won. This chapter begins with that war and runs on to Actium.',
      secondary:
        'This chapter opens when Rome, not a successor of Alexander, becomes the power that decides the west. The Second Punic War lasted from 218 to 201 BCE. Rome and Carthage fought it. Hannibal commanded the Carthaginian side, and both accounts record a Roman victory. One calls the outcome hegemony over the western Mediterranean. From that war the chapter follows Roman commanders against foreign kings and then against each other, down to the sea battle that left one man master.',
      university:
        'Both accounts date the Second Punic War from 218 to 201 BCE and treat it as the second war of Rome and Carthage, the two powers of the western Mediterranean. Hannibal is named in both. The war began after his capture of Saguntum, and it ended in a Roman victory. One account says Carthage came out of the peace politically subordinate. The other says Rome held hegemony over the western Mediterranean. Those are not the same sentence, so the chapter keeps only the result they share: Rome won. The rise that follows, through the later wars of the republic, starts from that fact. It is no longer the age of Alexander’s generals.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Second_Punic_War', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/Second-Punic-War', publisher: 'Britannica' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'Actium',
      story: 'On 2 September 31 BCE Octavian won at Actium. He was left master of the Roman world.',
      primary:
        'The republic’s last battle here is Actium, on 2 September 31 BCE. Octavian defeated Antony and Cleopatra and was left master of Rome. The next chapter is the empire under that one rule.',
      secondary:
        'Rome’s rise runs from the war with Carthage to the civil wars of the late republic. It ends at sea. On 2 September 31 BCE, off Actium, Octavian’s fleet defeated Antony and Cleopatra, and he was left master of the Roman world. Before that day Roman commanders fight foreign kings and then each other. After it there is one master. The next chapter is the empire that single victory made.',
      university:
        'Actium is the hinge. Two accounts date the battle to 2 September 31 BCE and agree that Octavian, with Agrippa, defeated Antony and Cleopatra. A history of the battle adds the consequence: by that victory he became the undisputed master of the Roman world. The republic in this chapter is the wars in which Roman commanders fight Carthage and then each other, down to this sea battle. After Actium there is one master. The next chapter is the empire that single rule made possible, from the loss in the German forest to the deposition of the last western emperor.',
      note: 'The title Augustus, taken in 27 BCE, is in one account of the battle’s aftermath. The defeat at Actium on 2 September 31 BCE is the fact both battle narratives share.',
      sources: [
        { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
        { url: 'https://www.britannica.com/event/Battle-of-Actium-ancient-Roman-history', publisher: 'Britannica' },
      ],
    },
  },
  {
    id: 'roman-empire',
    periodId: 'roman-empire',
    opening: {
      label: 'Why this chapter begins',
      heading: 'One master after Actium',
      story: 'Octavian’s victory at Actium on 2 September 31 BCE left one master of Rome. The empire begins there.',
      primary:
        'On 2 September 31 BCE Octavian defeated Antony and Cleopatra at Actium and was left master of the Roman world. This chapter is the empire under that single rule. It runs on to the last emperor in the west.',
      secondary:
        'This chapter opens because the republic’s last civil war had a winner. On 2 September 31 BCE, off Actium, Octavian’s fleet defeated Antony and Cleopatra. Both accounts date the day. By that victory he was the undisputed master of the Roman world. The wars before it are wars of rivals. The wars after it are wars of an empire that already has one ruler. That is the change the sea battle makes.',
      university:
        'Two accounts date Actium to 2 September 31 BCE. Octavian, with Agrippa, defeated Antony and Cleopatra, and the victory left him undisputed master of the Roman world. The title Augustus, taken later, is told in one account and is not the hinge. The hinge is the battle. Before it, Roman commanders contend with one another for the state. After it, the state has a single master, and the wars on the record are the wars of that empire: loss and recovery, rival emperors, and at last the deposition in the west. The chapter of the empire begins on the day the rivals were reduced to one.',
      note: 'The title Augustus, taken in 27 BCE, is in one account only. The defeat at Actium on 2 September 31 BCE is in both.',
      sources: [
        { url: 'https://www.livius.org/articles/battle/actium-31-bce/', publisher: 'Livius' },
        { url: 'https://www.britannica.com/event/Battle-of-Actium-ancient-Roman-history', publisher: 'Britannica' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'The last emperor in the west',
      story: 'In 476 Romulus Augustulus was deposed. He is remembered as the last emperor in the west.',
      primary:
        'In 476 Romulus Augustulus, still a child, was deposed. He is remembered as the last emperor in the west, and the east had not recognised him. The next chapter is the kingdoms that followed that deposition.',
      secondary:
        'The empire in the west ends with a deposition, not with another victory of one emperor over another. In 476 the boy Romulus Augustulus, set on the throne by his father, was removed. Both accounts remember him as the last emperor in the west. The eastern court had not recognised him. His life was spared. After that year the power worth following in the west is no longer an emperor in Italy. It is the kings who held the lands. That is why the next chapter begins.',
      university:
        'Two accounts fix 476 as the end of the western imperial line, and they do not share one day. One has Orestes executed on 28 August 476 and the boy spared. The other ends the reign on 4 September 476, when Odoacer deposed Romulus and named no successor. Both call him the last emperor in the west, a child the east did not recognise, and both say he was spared. The day stays out of the telling because the two pages do not print the same one. The change of chapter does not need the day. Once that deposition had happened, power in the west belonged to kings. The next chapter is those kingdoms.',
      note: 'One account dates Orestes’s death to 28 August 476. The other ends the reign on 4 September 476. His lack of recognition in the east, his youth, and the memory of him as the last western emperor are in both.',
      sources: [
        { url: 'https://www.britannica.com/biography/Romulus-Augustulus', publisher: 'Britannica' },
        { url: 'https://en.wikipedia.org/wiki/Romulus_Augustulus', publisher: 'Wikipedia' },
      ],
    },
  },
  {
    id: 'kingdoms-after-rome',
    periodId: 'kingdoms-after-rome',
    opening: {
      label: 'Why this chapter begins',
      heading: 'Kings after the last western emperor',
      story: 'Romulus Augustulus was deposed in 476. This chapter is the kingdoms that followed Rome in the west.',
      primary:
        'In 476 Romulus Augustulus was deposed. He is remembered as the last emperor in the west, and the east had not recognised him. This chapter is the age of the kings who held the lands after that.',
      secondary:
        'This chapter opens on the deposition of 476. Romulus Augustulus, a child set up by his father, was removed, and both accounts remember him as the last emperor in the west. The east had not recognised him, and he was spared. No later western emperor replaces him in either account. What the history follows next is not another imperial reign in Italy. It is the kingdoms that stood where that reign had been.',
      university:
        'The western empire on these two pages ends in 476, when Romulus Augustulus was deposed. One dates his father’s death to 28 August and the other ends the reign on 4 September, so the day is not repeated. Both agree on the year, on his youth, on the eastern refusal to recognise him, and on his being spared, and both treat him as the last emperor in the west. Odoacer named no successor. The chapter of kingdoms begins from that fact. The wars in it are the wars of kings, not the wars of a western emperor who still sat in Italy.',
      note: 'The day is 28 August 476 in one account and 4 September 476 in the other. The year, the deposition, and the memory of a last western emperor are shared.',
      sources: [
        { url: 'https://www.britannica.com/biography/Romulus-Augustulus', publisher: 'Britannica' },
        { url: 'https://en.wikipedia.org/wiki/Romulus_Augustulus', publisher: 'Wikipedia' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'The call at Clermont',
      story: 'On 27 November 1095 Urban II at Clermont called the crusade. That call opens the next chapter.',
      primary:
        'On 27 November 1095 Pope Urban II, at the Council of Clermont, called for the armed expedition that became the First Crusade. The kingdoms after Rome give way to that call. The next chapter is the crusades.',
      secondary:
        'The kingdoms after Rome are a long age of kings. They give way when the wars change kind. On 27 November 1095, at Clermont, Pope Urban II called on the faithful to take up an armed pilgrimage to Jerusalem. Both accounts place that sermon in 1095 and treat it as the call that produced the First Crusade. The next chapter holds Jerusalem, the later crusades, and the kingdoms that fought around them. The sermon is the door.',
      university:
        'Nothing in the year 1000 itself deposed a named king on a named day. The historical door is later, and both accounts print it. The Council of Clermont met in 1095. On 27 November Pope Urban II preached the sermon that called for the expedition to the east. One account says the speech included the call to arms that produced the First Crusade. The other says he urged an armed pilgrimage to Jerusalem and that the council mobilised western Europe for the Holy Land. The kingdoms of the post-Roman age are not that kind of war. The next chapter is. The sermon, not the round year, is why the age changes.',
      note: 'The year 1000 is the bound of this chapter, not a battle. One account has the council sitting from 17 to 27 November 1095, with the speech on the last day. The other calls it a ten-day council and dates the sermon to 27 November. The day of the sermon is what they share.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Council_of_Clermont', publisher: 'Wikipedia' },
        { url: 'https://www.newworldencyclopedia.org/entry/First_Crusade', publisher: 'New World Encyclopedia' },
      ],
    },
  },
  {
    id: 'crusades-kingdoms',
    periodId: 'crusades-kingdoms',
    opening: {
      label: 'Why this chapter begins',
      heading: 'Urban’s call',
      story: 'Urban II called the crusade at Clermont on 27 November 1095. This chapter begins with that call.',
      primary:
        'On 27 November 1095 Pope Urban II at Clermont called for the expedition that became the First Crusade. This chapter is the age that call opened: crusades, and the kingdoms that fought through them.',
      secondary:
        'This chapter begins with a sermon, not with a siege. On 27 November 1095 Pope Urban II, at the Council of Clermont, urged an armed expedition to Jerusalem. Both accounts set the sermon in 1095 and tie it to the First Crusade. The wars that follow, Jerusalem in 1099 among them, are wars about the holy places and the kingdoms made in that cause. They are a different story from the post-Roman settlement. The sermon is why they have a chapter.',
      university:
        'The Council of Clermont is the opening fact. Both accounts place it in 1095 and date Urban II’s sermon to 27 November. One says the council sat from 17 November and that the speech on the last day included the call to arms which produced the First Crusade. The other describes a ten-day council and an armed pilgrimage to Jerusalem, preached to the French nobility. The quarrels of the post-Roman kingdoms do not stop in 1095, but they stop being the story this chapter tells. From the sermon onward the wars are crusades and the kingdoms bound up with them, until the eastern empire itself falls.',
      note: 'One account dates the council from 17 to 27 November 1095. The other says ten days and names 27 November for the sermon. The sermon day is shared.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Council_of_Clermont', publisher: 'Wikipedia' },
        { url: 'https://www.newworldencyclopedia.org/entry/First_Crusade', publisher: 'New World Encyclopedia' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'Constantinople falls',
      story: 'On 29 May 1453 the Ottomans took Constantinople. The eastern empire ended.',
      primary:
        'On 29 May 1453 the Ottoman army of Mehmed II took Constantinople. Constantine XI died in the fall, and the eastern empire ended. The next chapter is the age of oceans and empires.',
      secondary:
        'The crusading age and the kingdoms around it run on until the city at the straits falls. On 29 May 1453 Mehmed II’s Ottoman army took Constantinople. Both accounts date the day. Constantine XI, the last Byzantine emperor, died in the fall, and both treat it as the end of the eastern empire. The next chapter is not another crusade to that city. It is the age of oceans and of the empires founded across them.',
      university:
        'Two accounts date the fall of Constantinople to 29 May 1453. The Ottoman Empire under Mehmed II took the city, and Constantine XI died. One calls the day the capture that ended the Byzantine Empire. The other calls it the final destruction of the eastern Roman Empire. The crusaders had taken the same city in 1204 and lost it again. This fall did not restore a Latin kingdom. It ended the empire that had outlived the west. Historians in both accounts treat 1453 as the close of the medieval age. The next chapter takes up the oceanic empires that come after that close.',
      note: 'One account has the siege running from 6 April to 29 May 1453. The other begins the encampment on 2 April. The day of the fall, 29 May 1453, is in both.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Fall_of_Constantinople', publisher: 'Wikipedia' },
        { url: 'https://www.newworldencyclopedia.org/entry/Fall_of_Constantinople', publisher: 'New World Encyclopedia' },
      ],
    },
  },
  {
    id: 'oceans-empires',
    periodId: 'oceans-empires',
    opening: {
      label: 'Why this chapter begins',
      heading: 'After the eastern empire',
      story: 'Constantinople fell on 29 May 1453. This chapter is the oceanic age that followed.',
      primary:
        'On 29 May 1453 the Ottomans took Constantinople and the eastern empire ended. This chapter begins after that fall. Its wars are the wars of oceans and of the empires made across them.',
      secondary:
        'This chapter opens because the medieval east had a last day. On 29 May 1453 Mehmed II took Constantinople, Constantine XI died, and both accounts call it the end of the eastern empire. The crusades are no longer the story. What follows are wars fought across the ocean and empires planted on other shores. The fall of the city is the reason those wars are gathered as one age.',
      university:
        'Both accounts fix 29 May 1453 as the day the Ottoman army of Mehmed II took Constantinople and the eastern empire ended with Constantine XI. One dates a siege from 6 April. The other dates the camp from 2 April. The fall itself is shared. Both also treat the year as the close of the medieval age in the judgement of historians. The chapter of crusades and kingdoms stops at that close. This chapter is the one that follows: oceans, and the empires that crossing them made, down to the eve of the revolution in France.',
      note: 'The siege’s first day is 6 April 1453 in one account and 2 April in the other. The fall on 29 May 1453 is shared.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Fall_of_Constantinople', publisher: 'Wikipedia' },
        { url: 'https://www.newworldencyclopedia.org/entry/Fall_of_Constantinople', publisher: 'New World Encyclopedia' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'The old order in France',
      story: 'In 1789 the old order in France was overthrown. The next chapter is the age of revolutions.',
      primary:
        'This age of oceans and empires runs to 1789. In that year the old order in France was overthrown. The revolution opens the next chapter, the age of revolutions, national wars, and industry.',
      secondary:
        'Oceans and dynasties fill the chapter that is ending. The next begins in 1789, the year both accounts treat as the great year of the French Revolution, when the old order in France was overthrown. From that overthrow the history follows a different kind of war: revolutionary and national wars, among them Napoleon’s, and the civil wars of the Americas. The year they share is why the chapter changes.',
      university:
        'Two accounts place the break in 1789 and do not share one opening day. One begins with the Estates General of 1789 and the storming of the Bastille on 14 July. The other says the movement ran from 1787 to 1799 and reached its first climax in 1789, when the old order was overthrown. The July day and the start in 1787 each belong to one account, so the chapter uses the year they share. The oceanic age ends as that year opens. The next chapter is revolutions and industry. It includes Napoleon’s wars and the civil wars of the Americas, and it stops on the eve of 1914.',
      note: 'One account dates the storming of the Bastille to 14 July 1789 and the start of the revolution to the Estates General that May. The other begins the movement in 1787 and calls 1789 the first climax. The shared year is 1789.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/French_Revolution', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/French-Revolution', publisher: 'Britannica' },
      ],
    },
  },
  {
    id: 'revolutions-industry',
    periodId: 'revolutions-industry',
    opening: {
      label: 'Why this chapter begins',
      heading: '1789',
      story: 'In 1789 the old order in France was overthrown. This chapter is the age that overthrow began.',
      primary:
        'In 1789 the old order in France was overthrown. Both accounts treat that year as the revolution’s decisive year. This chapter is the age of revolutions, national wars, and industry that followed.',
      secondary:
        'This chapter opens in 1789, the year both accounts treat as the great year of the French Revolution. The old order in France was overthrown. They do not share one first day, so the year is the door. From that overthrow the wars change kind: revolutionary and national wars, Napoleon’s among them, and the civil wars of the Americas. They belong together because they come out of that break, and they run to the eve of 1914.',
      university:
        'The oceanic chapter ends because 1789 is a different kind of beginning. One account starts the French Revolution at the Estates General and dates the storming of the Bastille to 14 July 1789. The other runs the movement from 1787 to 1799 and calls 1789 the first climax, when the old order was overthrown. The day and the earlier start each sit in one account. The year is what they share, and it is enough to open the chapter. What follows is revolutions and industry: national wars, Napoleon’s campaigns, and civil wars in the Americas, down to the morning the First World War begins.',
      note: 'The Bastille on 14 July 1789 is in one account. The start of the movement in 1787 is in the other. The shared year is 1789.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/French_Revolution', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/French-Revolution', publisher: 'Britannica' },
      ],
    },
    closing: {
      label: 'Why this chapter ends',
      heading: 'A general war',
      story: 'On 28 July 1914 Austria-Hungary declared war on Serbia. The First World War began.',
      primary:
        'This chapter ends on the eve of 28 July 1914. That day Austria-Hungary declared war on Serbia, and the First World War began. It lasted until 11 November 1918. The war has its own map.',
      secondary:
        'Revolutions and industry run from 1789 to the eve of a wider war. On 28 July 1914 Austria-Hungary declared war on Serbia. Both accounts date the First World War from that day to 11 November 1918. Germany, Russia, France, and Britain were in it within days. A Balkan crisis had become a general war. The age of revolutions ends on that declaration. The years of the war are on the 1914–1918 map.',
      university:
        'This chapter opens with 1789 and closes on the first morning of the First World War. Both accounts date that war from 28 July 1914 to 11 November 1918. One gives the sequence behind the day: Franz Ferdinand was shot at Sarajevo on 28 June, Austria-Hungary declared war on 28 July, and by 4 August Germany, Russia, France, and Britain were at war. The age of revolutions ends because a local declaration had become a general war. From 28 July 1914 the reader continues on the war map, and the chapter after the second of those wars is the modern world.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/World_War_I', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/World-War-I', publisher: 'Britannica' },
      ],
    },
  },
  {
    id: 'world-wars-modern',
    periodId: 'world-wars-modern',
    opening: {
      label: 'Why this chapter begins',
      heading: 'From the July crisis to the world after',
      story: 'On 28 July 1914 the First World War began. This chapter is that war, the next, and the world after 1945.',
      primary:
        'On 28 July 1914 Austria-Hungary declared war on Serbia, and the First World War began. A second world war followed, and it was over in 1945. This chapter is those wars and the world that came after them.',
      secondary:
        'This chapter opens on 28 July 1914, when Austria-Hungary declared war on Serbia. Both accounts date the First World War from that day to 11 November 1918. The Second World War then filled 1939 to 1945. One account ends the fighting in Europe on 8 May 1945. Another dates the signed Japanese surrender to 2 September 1945. The cards on this page are the world after that war. The two wars themselves are on their own maps. The chapter holds all three, because 1914 is where they begin.',
      university:
        'Two doors belong to this chapter, and each is dated by two accounts. The First World War runs from 28 July 1914, when Austria-Hungary declared war on Serbia, to 11 November 1918. The Second World War is the war of 1939 to 1945. One account ends the European fighting on 8 May 1945 and says the August bombings knocked Japan out. The other dates the signed surrender to 2 September 1945. Those days are not all in both accounts, so the year they share is the one kept: the war was over in 1945. The battles of 1914 to 1945 are on the war maps. This page continues in the world those wars left.',
      note: 'The European surrender on 8 May 1945, and the August bombings, are in one account of the Second World War. The signing on 2 September 1945 is in the other. The First World War’s dates, 28 July 1914 to 11 November 1918, are in both of its accounts.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/World_War_I', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/World-War-I', publisher: 'Britannica' },
        { url: 'https://en.wikipedia.org/wiki/Surrender_of_Japan', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/World-War-II', publisher: 'Britannica' },
      ],
    },
    closing: {
      label: 'Why this chapter has not ended',
      heading: 'No later age yet',
      story: 'The Second World War ended in 1945. No later war has closed the age that followed it.',
      primary:
        'The Second World War ended in 1945. The world on this page is the one that followed. No later age has replaced it. The chapter is still open.',
      secondary:
        'A chapter ends when a dated fact hands the story to a different kind of war. Nothing after 1945 has done that. The Second World War, the war of 1939 to 1945, is over in both accounts. One ends the European fighting in May 1945. The other dates Japan’s signed surrender to 2 September 1945. The cards after that year are not a new age. They are the same modern world, still going on, with no further door.',
      university:
        'The modern world is the last chapter because the fact that opened it has not been matched by a fact that closes it. Both accounts treat 1939 to 1945 as the span of the Second World War. They do not print the same last day. One ends the fighting in Europe on 8 May 1945. The other dates the signed surrender of Japan to 2 September 1945. The year is what they share, and the age begins once that war is finished. No deposition, no fall of a capital, and no declaration of a general war has since been taken as the start of a further age. The chapter stays open because the history has not yet turned.',
      note: '8 May 1945 and the August bombings are in one account. The signing on 2 September 1945 is in the other. The shared point is that the war was over in 1945.',
      sources: [
        { url: 'https://en.wikipedia.org/wiki/Surrender_of_Japan', publisher: 'Wikipedia' },
        { url: 'https://www.britannica.com/event/World-War-II', publisher: 'Britannica' },
      ],
    },
  },
];

export function ageChangeFor(periodId: EraPeriodId): AgeChange | null {
  return AGE_CHANGES.find((item) => item.periodId === periodId) ?? null;
}

export function ageChangeText(passage: AgePassage, level: ReadingLevel): string {
  switch (level) {
    case 'story':
      return passage.story;
    case 'primary':
      return passage.primary;
    case 'secondary':
      return passage.secondary;
    case 'university':
      return passage.university;
    default: {
      const exhaustive: never = level;
      return exhaustive;
    }
  }
}
