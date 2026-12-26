import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';
import { portArthur1904 } from '@/lib/eras/sourced-batch';
import { austerlitz1805 } from '@/lib/eras/sourced-batch-4';

export const littleBighorn1876: EraEvent = {
  "id": "little_bighorn_1876",
  "date": "1876-06-25",
  "precision": "day",
  "title": "Battle of the Little Bighorn",
  "kind": "battle",
  "fronts": [
    "americas"
  ],
  "countries": [
    "United States",
    "Lakota",
    "Cheyenne"
  ],
    "figures": [
    "george_armstrong_custer",
    "sitting_bull",
    "crazy_horse"
  ],
  "note": "History.com dates the battle to 25 June 1876 near the Little Bighorn River in Montana Territory, names Lieutenant Colonel George Armstrong Custer and the 7th Cavalry against Lakota Sioux and Cheyenne, and says his 600 men entered the valley at midday. Wikipedia dates the fighting 25 to 26 June 1876, adds the Arapaho, places it on the Crow reservation in south-eastern Montana Territory, and gives the Lakota name Battle of the Greasy Grass.",
  "levels": {
    primary: {
      cause: "The United States Army sent Lieutenant Colonel George Armstrong Custer and the 7th Cavalry against Lakota Sioux and Cheyenne warriors.",
      what: "On 25 June 1876, near the Little Bighorn River in Montana Territory, those warriors overwhelmed the soldiers Custer took into the valley.",
      consequence: "Custer was killed and the detachment he led was destroyed. The fight is remembered as Custer’s Last Stand.",
    },
    secondary: {
      cause: "Gold on Native land had already sharpened the quarrel before Custer marched. In June 1876 General Alfred Terry ordered the 7th Cavalry to scout ahead. Custer, a West Point graduate, chose to press on towards a large camp rather than wait for the rest of the column.",
      what: "At midday on 25 June his men entered the Little Bighorn valley. Lakota and Cheyenne fighters turned the scout into a battle. The soldiers he had brought down to the river were overwhelmed before help could reach them.",
      consequence: "Custer died on the field, and the United States force with him was beaten. The Little Bighorn became the famous defeat of the Great Sioux War, known among the Lakota as the Battle of the Greasy Grass.",
    },
    university: {
      cause: "The engagement sits in the Great Sioux War along the Little Bighorn in south-eastern Montana Territory. Tension had risen after gold was found on Native land, and Terry’s order sent the 7th Cavalry forward as a scout. Custer did not wait. The coalition opposite him is described as Lakota Sioux and Cheyenne, with Arapaho also named, and the ground is described as then lying in the Crow reservation. Sitting Bull, Crazy Horse and Chief Gall are among the leaders named on that side.",
      what: "Custer led part of the regiment into the valley on 25 June 1876 and was killed there with the men of his immediate command. Regimental dating carries the fighting through 26 June. Marcus Reno and Frederick Benteen are named among the surviving United States officers, which marks the day as a regimental action with more than one battalion on the field. The Lakota title, Battle of the Greasy Grass, stands beside the army name Custer’s Last Stand.",
      consequence: "The defeat destroyed the wing Custer led and made his death the centre of United States memory of the battle. It did not, by itself, close the Great Sioux War. For the Lakota and other Plains nations the same bend of river is a victory against troops who had come onto disputed ground. Argument over the length of the fighting, one day or two, has not changed that double name.",
    },
  },
  "sources": [
    {
      url: "https://www.history.com/topics/native-american-history/battle-of-the-little-bighorn",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Little_Bighorn",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "The national horse troops rode toward plains peoples under a bold officer.",
    what: "Beside a prairie stream those peoples swamped his men. He had taken them into the low ground.",
    consequence: "The bold officer perished. His detachment lost, and folks still call it his final clash.",
  },
};

export const georgeCuster: EraFigure = {
  "id": "george_armstrong_custer",
  "name": "George Armstrong Custer",
  "role": "commander",
  "country": "United States",
  "allegiance": "United States",
  "note": "One account prints the years 1839 to 1876 beside his name and says the men of his battalion died with him within an hour. The other does not print those years. One dates the wider battle across 26 June as well as 25 June.",
  "story": "His cavalry column was swallowed at the Little Bighorn in 1876. He did not live through it.",
  "bio": {
    "primary": "Lieutenant Colonel George Armstrong Custer led the 7th Cavalry at the Little Bighorn on 25 June 1876, and he was killed when his party was overwhelmed.",
    "secondary": "George Armstrong Custer commanded a party of the 7th Cavalry against Lakota Sioux and Cheyenne warriors by the Little Bighorn River in Montana Territory. The day was 25 June 1876. Both accounts say the warriors overran his men and that he was killed, and both remember the defeat as Custer’s Last Stand. Sitting Bull and Crazy Horse are named with the Lakota side he met. His public life in these pages is that command and that death, not a tally of the fallen.",
    "university": "Custer is the lieutenant colonel whom both narratives place at the head of the 7th Cavalry party destroyed beside the Little Bighorn on 25 June 1876. He had taken those soldiers in against Lakota Sioux and Cheyenne, and he did not survive the fight. The name attached to the disaster, in each narrative, is Custer’s Last Stand. One life-span printed beside him runs from 1839 to 1876 and says his battalion died within the hour. The battle narrative withholds those years, extends related fighting to a second day, and counts the regiment’s losses differently, so no birth year and no toll enter this life. What both narratives support is his rank, his regiment, the river fight on 25 June, and his death in the defeat."
  },
  "sources": [
    {
      "url": "https://www.history.com/topics/native-american-history/battle-of-the-little-bighorn",
      "publisher": "History.com"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Little_Bighorn",
      "publisher": "Wikipedia"
    }
  ]
};

export const maiwand1880: EraEvent = {
  "id": "maiwand_1880",
  "date": "1880-07-27",
  "precision": "day",
  "title": "Battle of Maiwand",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Britain",
    "Afghanistan"
  ],
    "figures": [
    "ayub_khan",
    "burrows"
  ],
  "note": "British Battles dates the battle 27 July 1880 west of Kandahar, names Brigadier General Burrows against Ayub Khan, calls Ayub the younger brother of the deposed amir Yakoub Khan, and describes his march from Herat. Wikipedia dates 27 July 1880 near Maiwand in Kandahar Province, names Mohammad Ayub Khan and George Burrows, calls the result an Afghan victory in the Second Anglo-Afghan War, and dates a later defeat of Ayub Khan at Kandahar to 1 September.",
  "levels": {
    primary: {
      cause: "Ayub Khan led an Afghan army towards Kandahar, and Britain sent British and Indian troops to stop him.",
      what: "On 27 July 1880 they fought at Maiwand, and Ayub Khan’s army defeated Brigadier General Burrows.",
      consequence: "The British and Indian force was beaten. The victory at Maiwand belonged to Ayub Khan.",
    },
    secondary: {
      cause: "In the Second Afghan War, Britain’s hold in the south had narrowed towards Kandahar. Ayub Khan brought Afghan regulars and tribesmen against that hold. Brigadier General George Burrows took British troops and Indian regiments of the Bombay Army out to meet him west of the city.",
      what: "On 27 July 1880 the armies met at Maiwand. Afghan cavalry and infantry overwhelmed Burrows’s column. The last stand of men of the 66th Regiment, later painted by Harry Payne and Frank Feller, became the British image of the disaster. Survivors streamed back towards Kandahar.",
      consequence: "Maiwand was an Afghan victory and a notorious Victorian defeat. Burrows got clear with part of the column, but the infantry left on the field were destroyed. Kandahar, not the village, became the next crisis of the war.",
    },
    university: {
      cause: "Maiwand shows how thin the Kandahar occupation had become by 1880. Regiments in the north of Afghanistan were due to leave for India, and the southern province was to be held by a smaller British and Indian force. When word came that Ayub Khan was moving from Herat, the Wali of Kandahar urged an interception at Girishk on the Helmand, so that the march would not raise the countryside. Burrows advanced, lost the local levies who had been with him, and fell back towards a blocking position. His opponent is styled both as Mohammad Ayub Khan, younger son of Sher Ali Khan, and as the younger brother of the deposed amir Yakoub Khan.",
      what: "The action on 27 July was an Afghan victory in the open near the village of Maiwand, west of Kandahar. British and Indian troops faced regulars and tribesmen in far greater strength. A handful of the 66th fought a last stand that painters turned into Britain’s memory of the day, while the military result was the collapse of Burrows’s brigade and a flight of soldiers and camp followers up the road to Kandahar.",
      consequence: "The defeat was a major setback, not the end of the Second Anglo-Afghan War. Ayub Khan had won the field, and Kandahar was the city still in danger. The road back from Maiwand carried the disaster into that city and set up the next British effort to recover it. Maiwand remained the name of the defeat that made the recovery necessary.",
    },
  },
  "sources": [
    {
      url: "https://www.britishbattles.com/second-afghan-war/battle-of-maiwand/",
      publisher: "British Battles",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Maiwand",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A prince left his far city and marched toward the southern fort.",
    what: "On a hot day his bigger crowd smashed the smaller band.",
    consequence: "The smaller band ran. The prince’s crowd owned the field.",
  },
};

export const ayubKhan: EraFigure = {
  "id": "ayub_khan",
  "name": "Ayub Khan",
  "role": "commander",
  "country": "Afghanistan",
  "allegiance": "Afghanistan",
  "note": "One account gives the longer name Mohammad Ayub Khan and calls him Sher Ali Khan’s younger son. The other prints Ayub Khan, and in a caption Mohammad Ayoub Khan, and calls him the younger brother of Yakoub Khan. Both bring his army from Herat and give him the victory at Maiwand on 27 July 1880.",
  "bio": {
    "primary": "On 27 July 1880 Ayub Khan defeated Brigadier General Burrows at Maiwand, near Kandahar, with an Afghan army he had brought from Herat.",
    "secondary": "Ayub Khan was the Afghan commander who marched an army from Herat towards Kandahar and fought Brigadier General Burrows at Maiwand on 27 July 1880. His host is given in both accounts as 3,000 cavalry and 9,000 infantry, against 2,500 British and Indian troops. He won the day. Kinship inside the Afghan ruling house is told differently on the two pages, so it is not part of this life. He is remembered here for that march and for the victory at Maiwand.",
    "university": "Both narratives make Ayub Khan the Afghan general whose army left Herat, met a British-Indian column near Kandahar, and defeated it at Maiwand on 27 July 1880. The column’s commander is Brigadier General Burrows, and the counted strengths match: 3,000 cavalry and 9,000 infantry against 2,500 British and Indian soldiers. One narrative expands his name to Mohammad Ayub Khan and calls him a younger son of Sher Ali Khan. The other keeps Ayub Khan in the prose, prints Mohammad Ayoub Khan once in a caption, and calls him younger brother of Yakoub Khan, the deposed amir. Those family claims are not merged. A later fight or siege at Kandahar is also told in two versions, so it stays outside this life. What both support is his command of the army from Herat and his victory over Burrows at Maiwand."
  },
  "sources": [
    {
      "url": "https://www.britishbattles.com/second-afghan-war/battle-of-maiwand/",
      "publisher": "British Battles"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Maiwand",
      "publisher": "Wikipedia"
    }
  ]
};

export const omdurman1898: EraEvent = {
  "id": "omdurman_1898",
  "date": "1898-09-02",
  "precision": "day",
  "title": "Battle of Omdurman",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "Britain",
    "Egypt",
    "Sudan"
  ],
  "figures": [
    "herbert_kitchener"
  ],
  "note": "British Battles dates the fight 2 September 1898, north of Omdurman on the west bank of the Nile, and calls it the victory that conquered Sudan and made Kitchener a national hero. It describes the 21st Lancers, Churchill’s Mauser, Gatacre’s British division, Hunter’s Egyptian division, a Dervish host with swords and spears, and Nile steamers behind the trench line. Wikipedia also dates the battle 2 September 1898, names it Karary as well as Omdurman, and gives the Khalifa as Abdallahi ibn Muhammad, successor of Muhammad Ahmad, with Kitchener and Hector MacDonald opposite him. It prints 25,800 Anglo-Egyptian troops against 35,000 to 50,000, and losses of 47 to 48 dead and 382 wounded against 12,000 killed, 13,000 wounded, and 5,000 captured.",
  "levels": {
    primary: {
      cause: "Major-General Herbert Kitchener led a British and Egyptian army in Sudan against the Khalifa, whose soldiers still held the land along the Nile.",
      what: "On 2 September 1898 the armies fought at Omdurman, and the 21st Lancers charged in the battle. Kitchener’s side won a crushing victory.",
      consequence: "The Khalifa’s army was broken on the field. This victory decided the British and Egyptian conquest of Sudan and left his state without a force that could stand.",
    },
    secondary: {
      cause: "By late summer 1898 the sirdar’s Anglo-Egyptian army had reached Omdurman to finish a reconquest that had already passed the Atbara. The Khalifa still ruled the Mahdist state and could field a great host, most of it on foot with sword and spear, and a few horsemen besides. Kitchener’s edge was not manpower. It was a trench line along the Nile, steamers on the river, and quick-firing weapons, including Maxims. He offered battle in front of the town.",
      what: "On 2 September 1898 the Khalifa’s fighters struck that line on the west bank and were driven off. The 21st Lancers, the only British cavalry regiment present, then charged and rode into Sudanese soldiers concealed beyond a low ridge. Winston Churchill, with the regiment, used a Mauser pistol rather than his sword. The mounted dash became the picture many people at home remembered. It did not decide the day. The failed assault on the trenches did, and by evening the Mahdist attack had been destroyed.",
      consequence: "The victory completed the Anglo-Egyptian conquest of Sudan and made Kitchener a national hero in Britain. Mahdist power in the open field was finished. What resistance remained could not face this army in a set battle. For the commanders on the Nile, Omdurman was the moment the reconquest stopped being a string of marches and became the taking of the country.",
    },
    university: {
      cause: "Omdurman closed a reconquest whose political aim was the destruction of the Mahdist state, not a skirmish to be settled by negotiation on the river bank. Kitchener held command as sirdar of an army that was British in its directing staff and Egyptian and Sudanese in much of its rank and file. Major-General William Gatacre led the British division and Major-General Archibald Hunter the Egyptian, a split that mattered for patronage at home as much as for tactics. The Khalifa’s people, heirs of Muhammad Ahmad, still believed a mass attack could break a modern camp. That belief, and the imperial decision to finish the war in one pitched fight, produced the collision. Logistics on the Nile, steamers and supply, let the sirdar choose the ground.",
      what: "The tactical story is a contrast between a frontal charge and industrial fire. Dervish fighters came at a prepared line and met magazine rifles and machine guns they could not cross in numbers that would carry the trenches. The lancers’ encounter beyond the ridge, where hidden Sudanese infantry surprised the cavalry, showed that the battlefield still had dead ground and that a famous charge could be a mistake inside a battle already being won by firepower. Hector MacDonald’s command was part of the infantry battle that actually held. Prints made for the British public preferred the horsemen. The casualty pattern, light on the Anglo-Egyptian side and terrible on the Mahdist, is what the firepower explanation has to answer, and the printed totals differ enough that only the imbalance, not a single sum, is safe to stress.",
      consequence: "Sudan passed under the conquest Kitchener had been sent to complete, and his reputation in Britain was made on this field. The Mahdiyya ceased to be a state that could offer a general action. Memory split in a way that still shapes the battle’s afterlife: a cavalry episode, easy to illustrate, and a firefight whose meaning was imperial control of the Nile valley. Writers who stress the charge and writers who stress the Maxims are describing one morning from opposite ends of the line. The political product was the same. A decade and more of Mahdist rule inland was closed by a single day’s slaughter north of the town, and the Anglo-Egyptian advance no longer had a rival army in its path.",
    },
  },
  "sources": [
    {
      url: "https://www.britishbattles.com/egypt-and-sudan/battle-of-omdurman/",
      publisher: "British Battles",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Omdurman",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A stern leader brought two nations’ soldiers to face a desert ruler.",
    what: "Above the city the crowds clashed. The stern leader’s crowd came out on top.",
    consequence: "The desert ruler’s crowd was beaten. The two nations took his land.",
  },
};

export const herbertKitchener: EraFigure = {
  "id": "herbert_kitchener",
  "name": "Herbert Kitchener",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One battle narrative and the life give the personal name Horatio. The life alone prints a birth on 24 June 1850 and a death on 5 June 1916. Both battle narratives call him a major general and sirdar, and they place his victory at Omdurman on 2 September 1898.",
  "bio": {
    "primary": "Herbert Kitchener, major general and sirdar, commanded the British and Egyptian army that defeated the Khalifa north of Omdurman on 2 September 1898.",
    "secondary": "Herbert Kitchener headed the joint British and Egyptian army at Omdurman on 2 September 1898 and defeated the Khalifa there. The battle narratives call him a major general and sirdar of the Egyptian army. A separate life says he headed that victorious army on the same day, and it alone prints a birth in 1850 and a death in 1916. Those dates are not part of the command recorded here. His public role in these pages is the Sudan victory north of Omdurman.",
    "university": "Kitchener’s command at Omdurman is the passage of his career that the battle narratives and a separate life tell in common. He led the British and Egyptian troops who beat the Khalifa on 2 September 1898, north of Omdurman, in the conquest of Sudan. The battle narratives add the rank of major general and the office of sirdar of the Egyptian army. One battle narrative and the life give the personal name Horatio. The life alone prints a birth on 24 June 1850 and a death on 5 June 1916. The battle narratives do not set out those dates. A link between the campaign and Gordon’s death is worded differently on the two battle pages, so it is not folded into the life. What remains is the sirdar’s victory over the Khalifa at Omdurman on that September day."
  },
  "sources": [
    {
      "url": "https://www.britishbattles.com/egypt-and-sudan/battle-of-omdurman/",
      "publisher": "British Battles"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Omdurman",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Herbert_Kitchener",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const pyramids1798: EraEvent = {
  "id": "pyramids_1798",
  "date": "1798-07-21",
  "precision": "day",
  "title": "Battle of the Pyramids",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "France",
    "Egypt"
  ],
    "figures": [
    "napoleon_bonaparte",
    "murad_bey",
    "ibrahim_bey"
  ],
  "note": "Napoleon & Empire dates the battle to 21 July 1798 at Embabeh, or Imbaba, on the Giza plateau near Cairo, with Napoleon Bonaparte against Murad Bey’s Mamluks, after a march from Alexandria. The Fondation Napoléon dates victory at the Pyramids of Giza to 21 July and says a Mamluk army of 6,000 charged French squares. The battle article calls the fight the Battle of the Pyramids, or Embabeh, on 21 July 1798, in the French invasion of Egypt. Troop totals differ widely and are not used above. The story that Napoleon told his men forty centuries watched them is marked, by Napoleon & Empire, as a line from Gourgaud’s later memoirs.",
  "levels": {
    primary: {
      cause: "After landing near Alexandria, Napoleon Bonaparte marched on Cairo, and Murad Bey’s Mamluk cavalry came out to stop him near the pyramids.",
      what: "On 21 July 1798, at Embabeh on the Giza bank of the Nile, French infantry in squares held the Mamluk charge and then stormed the village.",
      consequence: "The French won the field, Murad Bey drew off, and the road to Cairo was open.",
    },
    secondary: {
      cause: "The Army of the East had taken Alexandria on 2 July and needed Cairo if it was to hold Egypt. Murad Bey waited on the left bank at Embabeh, infantry in the village and cavalry stretching toward the pyramids. Ibrahim Bey stayed on the other bank, near the city, with a reserve he did not throw into the first charge.",
      what: "At dawn on 21 July the French came in sight of the Giza pyramids. Napoleon formed divisional squares, guns at the corners, and the Mamluk horse charged them. The squares shot the charges down. French troops then cleared Embabeh, and many of the defenders were driven into the river.",
      consequence: "Murad Bey retreated south into Upper Egypt, while Ibrahim Bey took the road toward Syria. Napoleon entered the campaign for Cairo with the field army of the Mamluks beaten. He named the day for the pyramids rather than for the village, which is why Embabeh and the Pyramids are two names for one fight.",
    },
    university: {
      cause: "The march from Alexandria to Cairo was the political object of the Directory’s Egyptian expedition: a base against British routes to India, dressed in the Egyptomania of the late eighteenth century. Thierry Lentz, as the Fondation Napoléon uses him, treats those motives as both emotional and calculating. Murad Bey and Ibrahim Bey were Mamluk rulers under Ottoman sovereignty, so the battle was fought against Egypt’s military household rather than against a regular Ottoman army from Istanbul.",
      what: "Tactically the day is remembered for the infantry square used as a moving fort. The Fondation Napoléon states that a Mamluk army of 6,000 attacked the squares and was repulsed, with a further loss when the French flanked them. Napoleon & Empire places the same action at Embabeh, or Imbaba, on 21 July 1798, and notes that the famous address about forty centuries looking down from the pyramids appears in Gaspard Gourgaud’s memoirs of 1823, written by a man who was a child in 1798. The sentence may be later rhetoric. The squares and the place are not.",
      consequence: "Possession of Lower Egypt followed the victory, and Cairo opened. The battle did not decide the expedition. Nelson’s destruction of the French fleet, the Syrian campaign, and the eventual British landing all lay ahead, and they are outside this day’s result. What 21 July did decide was that Mamluk cavalry could not break a trained French infantry line in the open. Egyptology’s later harvest of scholars travelled with the army, but that scientific baggage was not what won Embabeh.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Pyramids",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.napoleon-empire.org/en/battles/pyramids.php",
      publisher: "Napoleon & Empire",
    },
    {
      url: "https://www.napoleon-empire.org/en/battles/pyramids.php",
      publisher: "Napoleon & Empire",
    },
    {
      url: "https://www.napoleon.org/en/history-of-the-two-empires/articles/the-campaign-in-egypt/",
      publisher: "Fondation Napoléon",
    },
  ],
  story: {
    cause: "Napoleon marched inland from the coast toward Cairo.",
    what: "On 21 July 1798 his squares beat the Mamluk horsemen.",
    consequence: "The French won the field and went on to Cairo.",
  },
};

export const assaye1803: EraEvent = {
  "id": "assaye_1803",
  "date": "1803-09-23",
  "precision": "day",
  "title": "Battle of Assaye",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Britain",
    "Marathas"
  ],
  "figures": [
    "duke_of_wellington"
  ],
  "note": "British Battles dates Assaye to 23 September 1803 in central India, in the Second Mahratta War, and describes Wellesley’s ford between the Kaitna and the Juah, the punishment of the 74th, a north-east retreat and 98 guns left behind, with Maratha harm rounded near 5,000. The campaign narrative places the fight in western India in the Second Anglo-Maratha War, names Daulatrao Scindia, Raghoji II Bhonsle and Anthony Pohlmann, and cites Millar for 428 killed, 1,138 wounded and 18 missing on the Company side, against Maratha totals variously set from about 50,800 to 70,800 and losses running into the thousands. Wellesley later called the victory his finest.",
  "levels": {
    primary: {
      cause: "Maratha raiders had threatened Hyderabad, so Wellesley and a second column under Stevenson marched to catch them in 1803.",
      what: "Outnumbered Company troops fought at Assaye, crossing water under cannon fire until the enemy front gave way.",
      consequence: "The defeated army abandoned its guns and drew off. Wellesley later ranked this success above his more famous fields.",
    },
    secondary: {
      cause: "During the second Maratha war, Major General Arthur Wellesley led Madras sepoys and British regulars, while Colonel James Stevenson brought a separate Hyderabad detachment on the same pursuit. Daulat Rao Scindia and Raghuji Bhonsle had massed a far larger host, with European-trained foot and a long gun line.",
      what: "Once his intent was clear, Maratha officers reformed on the tongue of ground between the Kaitna and the Juah, village of Assaye on their left. The 74th Highlanders and Madras infantry forded under a screen of skirmishers from the 2nd and 8th, into the hottest fire. The assault still closed.",
      consequence: "The hostile host dissolved towards the north-east. The 19th Light Dragoons and Madras horse pressed the flight, and ninety-eight pieces stayed behind. Stevenson’s column then took up the chase. Wellesley, later Duke of Wellington, called the day his finest feat of arms, ahead of the Peninsular War and Waterloo.",
    },
    university: {
      cause: "Assaye belongs to the Company’s second war with the Maratha confederacy, the campaign that carried British-Indian power further across the Deccan. In August 1803 Wellesley and James Stevenson were already hunting a host that had threatened a raid on Hyderabad. Simon Millar, Richard Holmes and Kaushik Roy, the authorities the battle literature cites, do not share one manpower total. A compact Company force near 9,500, with few guns, is set against Maratha strengths from roughly 50,000 to 70,000, rich in irregular horse and in infantry drilled on European lines. Those ranges are estimates, not a counted parade.",
      what: "The ground problem was a river fork. Maratha direction, including Daulat Rao Scindia, Raghuji II Bhonsle and the Hanoverian Anthony Pohlmann, reset the front on the isthmus of the Kaitna and the Juah, with the left fastened to Assaye village. Wellesley used a ford. The 74th, screened by Madras Native Infantry, took the worst of the cannonade. Pohlmann’s trained battalions and a mass of ordnance made the approach costly. It remained a frontal gamble by the smaller force, which would not wait for Stevenson’s Hyderabad column to come up.",
      consequence: "The Maratha order broke away to the north-east. Dragoon and Madras cavalry gathered ninety-eight abandoned pieces, and Stevenson’s detachment prolonged the pursuit. Company casualties, following Millar, stand at 428 killed, 1,138 wounded and 18 missing. Maratha dead are put between 1,200 and 3,000, wounded between 3,000 and 4,500, while a broader summary rounds the harm to about 5,000 killed, wounded and captured. The future Duke called it his finest battlefield achievement. The war continued, but the field army that had stood in the path did not.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Assaye",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/second-mahratta-war/battle-of-assaye/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Arthur Wellesley led a small army in India. A huge Maratha force waited near Assaye.",
    what: "On 23 September 1803 he attacked across a river and won.",
    consequence: "The Maratha host broke and fled. Wellesley kept the field.",
  },
};

export const borodino1812: EraEvent = {
  "id": "borodino_1812",
  "date": "1812-09-07",
  "precision": "day",
  "title": "Battle of Borodino",
  "kind": "battle",
  "fronts": [
    "eastern_europe"
  ],
  "countries": [
    "France",
    "Russia"
  ],
    "figures": [
    "napoleon_bonaparte",
    "mikhail_kutuzov"
  ],
  "note": "The battle article dates the fight to 7 September 1812 at Borodino and records the French occupation of Moscow, with Napoleon and Mikhail Kutuzov in command. It does not label the result a simple French victory. Napoleon & Empire dates 7 September 1812, or 26 August Julian, near Borodino and Mozhaysk, calls the French victorious but not decisive, and says they entered Moscow on 14 September. It offers about 250,000 engaged and 70,000 put out of action. The Fondation Napoléon timeline describes a Russian battle of attrition around the Raevsky Redoubt and the Bagration flèches. The loss figures are not used above.",
  "levels": {
    primary: {
      cause: "During the invasion of Russia, Napoleon led the Grande Armée against General Mikhail Kutuzov’s army, which had turned to fight near the village of Borodino.",
      what: "On 7 September 1812 the armies fought there in one of the deadliest days of the Napoleonic Wars, and the French took the main Russian positions without destroying Kutuzov’s army.",
      consequence: "The Russians left the field, and the French occupied Moscow, but the Tsar did not sue for peace.",
    },
    secondary: {
      cause: "Kutuzov had taken command only days earlier, after a long retreat from the frontier. The position ran by the village of Borodino, west of Mozhaysk and on the road to Moscow. Bagration’s troops had already been pushed back from the Shevardino redoubt on 5 September, so the main line on the 7th was tighter than the one first chosen.",
      what: "Napoleon attacked along that line on 7 September. Russian earthworks, including the Raevsky Redoubt and the Bagration flèches, changed hands in repeated assaults. The French gained the ground. They did not break the Russian army into a rout, and Kutuzov was able to draw it off.",
      consequence: "A week later, on 14 September, the Grande Armée entered Moscow. The occupation did not produce the peace Napoleon expected. The Russian army was still in being, and when the French later left the city it was that surviving army, not the field lost at Borodino, that hung on their retreat.",
    },
    university: {
      cause: "Borodino was the battle the invasion had been seeking since the Niemen crossing in June, and it came only because Kutuzov stopped giving ground. The Fondation Napoléon’s campaign timeline stresses how long Barclay de Tolly’s retreat had denied Napoleon a decision, and how the choice of Borodino, about 124 kilometres from Moscow, was a political necessity as much as a tactical one. Alexander could not abandon the old capital without a fight that the court would recognise.",
      what: "The Russian design, in that same timeline, was attrition: dense ranks around the Raevsky Redoubt and the Bagration flèches, accepting terrible loss to deny Napoleon manoeuvre. Napoleon & Empire calls the result a French victory that was not decisive, with some 250,000 men engaged and about 70,000 put out of action, and it dates the day 7 September, or 26 August on the Russian Julian calendar. The battle article refuses a one-word verdict and points readers to its aftermath, while recording the French occupation of Moscow. Those two judgements can sit together: the ground was lost, the army was not.",
      consequence: "Moscow’s occupation without a peace is the interpretive key. A decisive battle, in Napoleonic theory, should have produced negotiation. It did not. Kutuzov’s survival, and the fire and emptying of Moscow that followed, turned a tactical gain into the start of the retreat. Later Russian commemoration, from Tolstoy’s picture of a slaughter useful to neither side to the centenary panorama, has preferred that reading to a French victory bulletin. The casualty tables remain too far apart to quote as a return.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Borodino",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.napoleon-empire.org/en/battles/borodino.php",
      publisher: "Napoleon & Empire",
    },
    {
      url: "https://www.napoleon-empire.org/en/battles/borodino.php",
      publisher: "Napoleon & Empire",
    },
    {
      url: "https://www.napoleon-empire.org/en/battles/borodino.php",
      publisher: "Napoleon & Empire",
    },
    {
      url: "https://www.napoleon.org/en/history-of-the-two-empires/timelines/napoleons-russian-campaign-from-the-niemen-to-moscow/",
      publisher: "Fondation Napoléon",
    },
  ],
  story: {
    cause: "Napoleon followed the Russian army along the road to Moscow.",
    what: "On 7 September 1812 the two armies fought at Borodino.",
    consequence: "The French held the ground, then marched on into Moscow.",
  },
};

export const muradBey: EraFigure = {
  id: "murad_bey",
  name: "Murad Bey",
  role: "commander",
  country: "Egypt",
  allegiance: "Mamluks",
  note: "One account calls him and Ibrahim Bey Georgian. The other does not. Both name him as a commander of the Mamluk forces at the Battle of the Pyramids on 21 July 1798.",
  bio: {
    primary: "Murad Bey commanded the Mamluk forces that met the French army at the Battle of the Pyramids on 21 July 1798.",
    secondary: "In July 1798 a French army was marching through Egypt towards Cairo. The Mamluk soldiers sent against it were commanded by Murad Bey and by Ibrahim Bey. Their fight with the French is the Battle of the Pyramids, on 21 July, near the capital. These accounts do not give Murad Bey a life before that day or a private count of his horsemen. His place in both is the command of the Mamluk force at that battle.",
    university: "Both records of the action outside Cairo name Murad Bey as a Mamluk commander facing Napoleon Bonaparte on 21 July 1798. One describes him, with Ibrahim Bey, as a Georgian who directed the soldiers of the country and prepared to resist the approach. The other states that the Mamluk forces were commanded by the two men and lists them beside Bonaparte. Georgian origin is printed once, so it is omitted. The shared fact is his command of Mamluk forces at the Battle of the Pyramids.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_the_Pyramids", publisher: "Wikipedia" },
    { url: "https://www.newworldencyclopedia.org/entry/Battle_of_the_Pyramids", publisher: "New World Encyclopedia" },
  ],
};

export const ibrahimBey: EraFigure = {
  id: "ibrahim_bey",
  name: "Ibrahim Bey",
  role: "commander",
  country: "Egypt",
  allegiance: "Mamluks",
  note: "One account calls him Georgian and later places him across the Nile, unable to join the cavalry fight. The other names him, with Murad Bey, as a commander of the Mamluk forces and does not separate his station. The spelling Ibrahim Bey is in both.",
  bio: {
    primary: "Ibrahim Bey commanded Mamluk forces, with Murad Bey, at the Battle of the Pyramids near Cairo on 21 July 1798.",
    secondary: "Ibrahim Bey is named with Murad Bey as a commander of the Mamluks who opposed the French march on Cairo. The battle they fought is dated 21 July 1798 and is called the Battle of the Pyramids. One account later separates his movements from the cavalry fight. The other does not, and it keeps the two commanders together. Because that separation is not shared, this life does not follow it. What both records support is his command of Mamluk forces on that day.",
    university: "The spelling Ibrahim Bey, and the role of Mamluk commander, appear in each account of the Battle of the Pyramids. He is listed with Murad Bey against Napoleon Bonaparte’s army near Cairo on 21 July 1798. One account calls the pair Georgian and, in a later passage, places Ibrahim Bey across the Nile where he could not join the cavalry fight. The other account gives no nation and no separate station. It simply names him, with Murad Bey, among the commanders of the Mamluk forces. The life therefore keeps the name, the date, the battle, and the joint command, and it leaves the river bank and the Georgian label aside.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_the_Pyramids", publisher: "Wikipedia" },
    { url: "https://www.newworldencyclopedia.org/entry/Battle_of_the_Pyramids", publisher: "New World Encyclopedia" },
  ],
};

export const mikhailKutuzov: EraFigure = {
  id: "mikhail_kutuzov",
  name: "Mikhail Kutuzov",
  role: "commander",
  country: "Russia",
  allegiance: "Russia",
  note: "One account also calls him Prince. Both call him General Mikhail Kutuzov, commander of the Russian army at Borodino on 7 September 1812. Both say the army left the field and that Napoleon then occupied Moscow.",
  story: 'Russia’s general held Borodino on 7 September 1812. His army survived, then left the field.',
  bio: {
    primary: "General Mikhail Kutuzov commanded the Russian army at Borodino on 7 September 1812, and that army survived the battle.",
    secondary: "Napoleon’s invasion of Russia brought the Grande Armée to the village of Borodino. The Imperial Russian army waiting there was commanded by General Mikhail Kutuzov. On 7 September 1812 the two hosts fought. The French did not destroy Kutuzov’s army. The Russians left the field, and Napoleon afterwards occupied Moscow. Both accounts give him that command and that result. A princely title printed on one page is not used here.",
    university: "Kutuzov enters both narratives as the Russian general at Borodino. One says Napoleon fought General Mikhail Kutuzov, who had replaced an earlier commander, and that on 8 September Kutuzov left the battlefield while the French went on to capture Moscow. The other places General Mikhail Kutuzov’s army near the village, says the position lay within reach of the capital, and records that on 8 September the Russian army moved away, allowing Napoleon to occupy Moscow. The name of the officer he replaced, and the town said to lie near the village, are not in both texts. The life keeps the command on 7 September 1812, the survival of his army, and the French occupation of Moscow after the Russians withdrew.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Borodino", publisher: "Wikipedia" },
    { url: "https://www.newworldencyclopedia.org/entry/Battle_of_Borodino", publisher: "New World Encyclopedia" },
  ],
};

export const sittingBull: EraFigure = {
  id: "sitting_bull",
  name: "Sitting Bull",
  role: "leader",
  country: "Sioux",
  allegiance: "Sioux",
  note: "One account prints years beside his name and says the warriors fought under his command. The other lists him among the commanders and says his visions inspired the war leaders. Both name him on the Native side at the Little Bighorn on 25 June 1876.",
  story: 'Lakota and Cheyenne warriors broke the cavalry column beside the river. He stood on the Native side.',
  bio: {
    primary: "Sitting Bull was a Sioux leader at the Little Bighorn on 25 June 1876, when Custer’s party was overwhelmed.",
    secondary: "The fight by the Little Bighorn River on 25 June 1876 set the 7th Cavalry against Lakota Sioux and Cheyenne warriors. Sitting Bull is named in both accounts on the Native side. One says the warriors fought under his command and calls him a leader of the Sioux. The other lists him among the commanders and says his visions inspired the war leaders. Crazy Horse is named beside him. The death of Lieutenant Colonel George Armstrong Custer belongs to that day in both accounts. Years of birth printed next to Sitting Bull are not shared.",
    university: "Sitting Bull’s name is attached by each narrative to the Native camp Custer attacked at the Little Bighorn. One narrative calls him a leader of the Sioux and says the soldiers were overwhelmed by fighters under his command. The other places him in the list of commanders and describes the war leaders, Crazy Horse among them, as inspired by his visions, within a force of Lakota Sioux and Cheyenne. The visions and the phrase under his command are not the same claim, so neither is made the whole of his role. What both support is that he was a Sioux leader present for that defeat of the 7th Cavalry party on 25 June 1876. A pair of years printed beside him on one page does not appear on the other.",
  },
  sources: [
    { url: "https://www.history.com/topics/native-american-history/battle-of-the-little-bighorn", publisher: "History.com" },
    { url: "https://en.wikipedia.org/wiki/Battle_of_the_Little_Bighorn", publisher: "Wikipedia" },
  ],
};

export const crazyHorse: EraFigure = {
  id: "crazy_horse",
  name: "Crazy Horse",
  role: "leader",
  country: "Sioux",
  allegiance: "Sioux",
  note: "One account prints a span of years beside his name and calls him a leader of the Sioux. The other calls him a major war leader and does not print those years. Both name him at the Little Bighorn on 25 June 1876.",
  bio: {
    primary: "Crazy Horse was a war leader against Custer at the Little Bighorn on 25 June 1876.",
    secondary: "Crazy Horse is named in both accounts among the leaders at the Little Bighorn. One calls him a leader of the Sioux who, with Sitting Bull, resisted the United States on the Great Plains, and it places him at the camp the 7th Cavalry attacked. The other calls him a major war leader of the force that met Lieutenant Colonel George Armstrong Custer on 25 June 1876. A span of years beside his name is printed once and is not repeated. His place here is that leadership on the day Custer’s party was destroyed.",
    university: "Each narrative of the Little Bighorn names Crazy Horse on the Native side of the defeat. One calls him a leader of the Sioux and describes fighters leaving their reservations to join him and Sitting Bull in Montana. The other includes him among the major war leaders of a Lakota Sioux and Cheyenne force, and it says those leaders drew inspiration from Sitting Bull’s visions. The reservation movement and the visions are each told once, so they are not combined. The battle date they share is 25 June 1876, when the party under Lieutenant Colonel George Armstrong Custer was overwhelmed. Crazy Horse is recorded as a war leader in that fight, not as a man with a printed lifespan.",
  },
  sources: [
    { url: "https://www.history.com/topics/native-american-history/battle-of-the-little-bighorn", publisher: "History.com" },
    { url: "https://en.wikipedia.org/wiki/Battle_of_the_Little_Bighorn", publisher: "Wikipedia" },
  ],
};

export const burrows: EraFigure = {
  id: "burrows",
  name: "Burrows",
  role: "commander",
  country: "Britain",
  allegiance: "Britain",
  note: "One account prints the personal name George and writes brigadier-general. The other prints Brigadier General Burrows and does not add George. Both give him the British and Indian column defeated at Maiwand on 27 July 1880.",
  bio: {
    primary: "Brigadier General Burrows commanded the British and Indian column defeated by Ayub Khan at Maiwand on 27 July 1880.",
    secondary: "An Afghan army under Ayub Khan came from Herat towards Kandahar, and a British and Indian column went out to meet it. Brigadier General Burrows commanded that column. The armies fought at Maiwand on 27 July 1880, and his men were beaten. Both accounts give the column 2,500 soldiers. One adds the personal name George. The other does not print it. The life uses the rank and the surname the two pages share, and the defeat at Maiwand.",
    university: "Burrows is the British officer whom both accounts place at the head of the column Ayub Khan defeated at Maiwand. The date is 27 July 1880. The column had been sent from Kandahar to intercept an army that had left Herat. Its strength is given in each account as 2,500 British and Indian troops. One page writes his personal name as George and his rank as brigadier-general. The other writes Brigadier General Burrows and does not add George. The personal name is therefore dropped. A sequel in the same province is told in two incompatible ways and is excluded. Remembered here is the officer who took that column into the field and lost it.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Maiwand", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/second-afghan-war/battle-of-maiwand/", publisher: "British Battles" },
  ],
};

export const harrySmith: EraFigure = {
  id: "harry_smith",
  name: "Sir Harry Smith",
  role: "commander",
  country: "Britain",
  allegiance: "Britain",
  note: "One account prints Sir Harry Smith, 1st Baronet. The other calls him General Harry Smith and General Sir Harry Smith. Both say he led the British at Aliwal on 28 January 1846 and that the result was a British victory.",
  bio: {
    primary: "Sir Harry Smith led the British force that defeated Ranjodh Singh’s Sikh army at Aliwal on 28 January 1846.",
    secondary: "The Battle of Aliwal, on 28 January 1846, was an action of the First Sikh War. Sir Harry Smith commanded the British troops. Ranjodh Singh commanded the Sikh army opposite him. The result in both accounts is a British victory. One page adds that Smith was a baronet. The other calls him a general. Those extra styles are not required for the command both pages record at Aliwal.",
    university: "Smith’s command at Aliwal is the passage both accounts give him. He led the British side on 28 January 1846 against the Sikh army of Ranjodh Singh, and the battle ended as a British victory in the First Sikh War. One account prints Sir Harry Smith, 1st Baronet, and says the British were led by him. The other calls him General Harry Smith, British commander, and General Sir Harry Smith. The baronetcy is therefore not treated as part of the shared name. Counts of men and guns differ and are omitted. What remains is his leadership of the winning army at Aliwal.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Aliwal", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/first-sikh-war/battle-of-aliwal/", publisher: "British Battles" },
  ],
};

export const ranjodhSingh: EraFigure = {
  id: "ranjodh_singh",
  name: "Ranjodh Singh",
  role: "commander",
  country: "Sikh Empire",
  allegiance: "Sikh Empire",
  note: "One account adds Majithia and notes the transcription Runjoor Singh. The other prints Ranjodh Singh and does not add Majithia. Both say he led the Sikh army at Aliwal on 28 January 1846.",
  bio: {
    primary: "Ranjodh Singh led the Sikh army defeated by Sir Harry Smith at Aliwal on 28 January 1846.",
    secondary: "On 28 January 1846 the Sikh army at Aliwal was led by Ranjodh Singh. Sir Harry Smith commanded the British force that defeated him. Both accounts treat the day as a British victory in the First Sikh War. One account adds the name Majithia and remarks that he is sometimes written Runjoor Singh. The other account prints Ranjodh Singh and does not add Majithia. The life keeps the spelling and the command the two accounts share.",
    university: "Ranjodh Singh is the Sikh commander named in each account of Aliwal. He led the army Sir Harry Smith beat on 28 January 1846 in the First Sikh War. One account gives the longer form Ranjodh Singh Majithia and notes the transcription Runjoor Singh. The other names him Ranjodh Singh as the general opposite Smith and does not print Majithia or Runjoor. Those extras stay out. No strength is copied, because the totals do not match. The shared record is his command of the Sikh army that lost at Aliwal.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Aliwal", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/first-sikh-war/battle-of-aliwal/", publisher: "British Battles" },
  ],
};

export const villeneuve: EraFigure = {
  id: "villeneuve",
  name: "Villeneuve",
  role: "commander",
  country: "France",
  allegiance: "France",
  note: "One account prints Vice-Admiral Pierre-Charles Villeneuve. The other prints Pierre de Villeneuve. The forenames are not the same string, so the life uses the surname both share. Both give him command of the French and Spanish fleet at Trafalgar.",
  bio: {
    primary: "Villeneuve commanded the French and Spanish fleet that Nelson defeated off Cape Trafalgar on 21 October 1805.",
    secondary: "The Franco-Spanish fleet at Trafalgar was commanded by Villeneuve. On 21 October 1805 Nelson’s British ships broke that fleet off Cape Trafalgar. One account gives the commander a chain of forenames. The other uses a shorter forename. They are not the same string, so the life prints only the surname both pages use. His command of the French and Spanish ships, the place, the day, and the defeat are the shared record.",
    university: "Villeneuve is the officer both accounts place over the combined French and Spanish fleet at the Battle of Trafalgar. One calls him commander of Napoleon’s Franco-Spanish fleet and sets the fleets off Cape Trafalgar. The other says he led a fleet of French and Spanish ships at the battle, fought west of that cape. The forenames on the two pages do not match, and neither form is chosen. Nelson’s attack on 21 October 1805 ended the fighting line he had commanded. Printed losses differ and are omitted. The life is that command and that defeat.",
  },
  sources: [
    { url: "https://www.bbc.co.uk/history/british/empire_seapower/trafalgar_01.shtml", publisher: "BBC" },
    { url: "https://www.britannica.com/event/Battle-of-Trafalgar-European-history", publisher: "Britannica" },
  ],
};

export const cuthbertCollingwood: EraFigure = {
  id: "cuthbert_collingwood",
  name: "Cuthbert Collingwood",
  role: "commander",
  country: "Britain",
  allegiance: "Britain",
  note: "One account calls him an admiral and says he led the second column. The other says he engaged the rear of the enemy line and styles him 1st Baron Collingwood. Both name Cuthbert Collingwood at Trafalgar on 21 October 1805.",
  bio: {
    primary: "Cuthbert Collingwood led part of Nelson’s fleet at Trafalgar on 21 October 1805, when the British defeated the combined fleet.",
    secondary: "Nelson attacked the French and Spanish line at Trafalgar in more than one body of ships. Cuthbert Collingwood commanded one of those bodies on 21 October 1805. One account says he led the second column. The other says he engaged the rear of the enemy line. The column number is not in both accounts, so it is left out. What the accounts share is his command of British ships in the victory over the combined fleet.",
    university: "Collingwood’s part at Trafalgar is told in both accounts, under the name Cuthbert Collingwood. He led ships of the British fleet in the attack of 21 October 1805 that beat the French and Spanish line. One account calls him an admiral and gives him the second column. The other says he had engaged the rear ships and styles him a baron. The rank, the barony, and the word column are not copied into the life, because they are not worded in both places. The shared fact is that he commanded part of Nelson’s fleet in that battle.",
  },
  sources: [
    { url: "https://www.bbc.co.uk/history/british/empire_seapower/trafalgar_01.shtml", publisher: "BBC" },
    { url: "https://www.britannica.com/event/Battle-of-Trafalgar-European-history", publisher: "Britannica" },
  ],
};

export const johnChard: EraFigure = {
  id: "john_chard",
  name: "John Chard",
  role: "commander",
  country: "Britain",
  allegiance: "Britain",
  note: "One account says the garrison was commanded by Lieutenant John Chard of the Royal Engineers and by Gonville Bromhead. The other says he was left in temporary command. Both name him at Rorke’s Drift on 22 January 1879.",
  bio: {
    primary: "Lieutenant John Chard commanded the British garrison that defended Rorke’s Drift on 22 January 1879.",
    secondary: "On 22 January 1879, the day of the defeat at Isandlwana, the British post at Rorke’s Drift was attacked. Lieutenant John Chard is named with Lieutenant Gonville Bromhead as an officer commanding that garrison. One account says the two lieutenants commanded it. The other says he was left in temporary command and shows both men commanding. The post held. His life here is that command on the day of the defence.",
    university: "The engineer at the mission station is John Chard. Each account of this Zulu War action gives him the Royal Engineers and sets Gonville Bromhead beside him during the assaults. A compact telling makes the pair the officers over the soldiers in the post and stops there. A longer telling adds that a superior rode off and the engineer stayed for the hours of fighting that followed. That superior is absent from the compact telling, so his name is not repeated. Both agree the station was not lost. No decoration total is copied from either telling. The record kept for him is that duty on 22 January 1879, alongside the disaster at Isandlwana on the same date.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Rorke%27s_Drift", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/zulu-war/battle-of-rorkes-drift/", publisher: "British Battles" },
  ],
};

export const gonvilleBromhead: EraFigure = {
  id: "gonville_bromhead",
  name: "Gonville Bromhead",
  role: "commander",
  country: "Britain",
  allegiance: "Britain",
  note: "One account says the 24th Regiment of Foot. The other says the 24th Foot. Both place Lieutenant Gonville Bromhead, with John Chard, in command at Rorke’s Drift on 22 January 1879.",
  bio: {
    primary: "Lieutenant Gonville Bromhead of the 24th Foot commanded the British defence of Rorke’s Drift, with John Chard, on 22 January 1879.",
    secondary: "Gonville Bromhead, a lieutenant of the 24th Foot, held Rorke’s Drift with Lieutenant John Chard when the post was attacked on 22 January 1879. Both accounts name the two men in command of the British garrison, and both give Bromhead that regiment. The defence succeeded. Counts of medals are not the same, so none is given. His life here is the command he shared on the day the station held.",
    university: "Each account of the station pairs Gonville Bromhead with John Chard and places Bromhead in the 24th Foot. One says those lieutenants commanded the garrison. The other says a company of the regiment under Bromhead had been posted there, and it shows the two men commanding during the attack. Fighting opened on 22 January 1879, the same day as Isandlwana, and the defenders kept the post. A list of decorations is printed differently in each account and is omitted. Bromhead is recorded for his part in that defence.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Rorke%27s_Drift", publisher: "Wikipedia" },
    { url: "https://www.britishbattles.com/zulu-war/battle-of-rorkes-drift/", publisher: "British Battles" },
  ],
};

export const alma1854: EraEvent = {
  "id": "alma_1854",
  "date": "1854-09-20",
  "precision": "day",
  "title": "Battle of the Alma",
  "kind": "battle",
  "fronts": [
    "black_sea"
  ],
  "countries": [
    "Britain",
    "France",
    "Russia"
  ],
  "figures": [
    "lord_raglan",
    "saint_arnaud",
    "prince_menshikov"
  ],
  "note": "Wikipedia dates the Battle of the Alma to 20 September 1854 on the Alma River and calls the result an allied victory of French, British, and Ottoman forces over the Russians. It names Lord Raglan, Jacques Arnaud, and Alexander Menshikov, and says superior British rifle fire forced a retreat, with little pursuit for lack of cavalry. A narrative split gives roughly 1,600 French, 2,000 British, 503 Ottoman, and some 5,000 Russian casualties. British Battles calls it the first battle of the Crimean War, on 20 September 1854 north of Sevastopol, names the Earl of Raglan, Marshal Saint-Arnaud, and Prince Menshikov, and prints a different order of battle, including 26,000 British infantry and 33,000 Russian infantry.",
  "levels": {
    primary: {
      cause: "In the Crimean War, British, French, and Turkish troops landed on the Crimean coast and marched south toward the Russian naval port. A Russian army waited on high ground behind a river.",
      what: "On 20 September 1854 the allies attacked that position on the Alma. Rifle fire and a threat to the flanks broke the Russian line, and the defenders fled. There was little cavalry to chase them.",
      consequence: "The Russian army lost the river line and fell back toward the port. The allies had won the first battle of the campaign, but they did not turn the victory into a quick capture of the city.",
    },
    secondary: {
      cause: "The allied fleet left Varna on 7 September 1854, still without a fixed landing plan, then took Evpatoria on 13 September. The advance followed the post road down the west coast from Eupatoria toward Sevastopol. Prince Menshikov chose the River Alma for his stand, using the heights on the south bank. Lord Raglan commanded the British, Marshal Saint-Arnaud the French, and Menshikov the Russians. Turkish infantry marched with the allies across open grassland.",
      what: "On 20 September the allied attack carried the Alma position. Superior British rifle fire helped force the Russian infantry back. With both flanks turned, the defence collapsed. The allies had almost no cavalry on the field. The British heavy brigade had not landed in time, and the French had none, so pursuit was weak. Suleiman Pasha is named with the Ottoman contingent.",
      consequence: "Menshikov’s army retreated toward Sevastopol, and the sudden seizure once imagined, a coup de main against the port, slipped away. One reckoning puts the cost at roughly 1,600 French, 2,000 British, 503 Ottomans, and some 5,000 Russians. The road to a siege was open. Allied infantry had beaten a Russian army posted on heights, and lacked the horsemen to finish it.",
    },
    university: {
      cause: "The hosts that met on the Alma were still organised much as in the Napoleonic wars, yet firearms were about to change that world. British infantry had carried the Brown Bess in some form since the eighteenth century. Newer rifles did disproportionate work on the south bank, which is why later writers treat the river fight as a hinge between old linear tactics and the firepower that would dominate the siege. The expedition itself was loosely aimed. Four hundred ships left the Ottoman port of Varna with no agreed landing, a sign that coalition command had not settled how to take the naval base. Menshikov’s choice to fight on the river, rather than shut himself in the port at once, gave his enemies the open battle they were equipped to win and the pursuit they were not.",
      what: "Strength tables disagree and should stay in the margin. One set gives the allies 56,500 to 58,000, noted as 27,000 British, 25,000 French, and 6,000 Turkish, against 37,500 Russians, and losses of 4,103 allied killed and wounded against about 5,700 Russian. Another set gives 26,000 British infantry, 1,000 cavalry, and 60 guns, 28,000 French infantry and 72 guns, 7,000 Turkish infantry, and 33,000 Russian infantry, 3,400 cavalry, and 120 guns. The cavalry gap is the tactical fact that survives the differing tables. Light Brigade only for the British, no French horse, no Turkish horse. Menshikov had horsemen and did not suffer the same limit. Styles of the commanders shift in form, from Lord Raglan to the Earl of Raglan, and from Saint-Arnaud to Jacques Arnaud, without moving the river, the date, or the allied victory.",
      consequence: "The Alma opened the Crimean land war and closed the fantasy of a quick grab at Sevastopol. Because pursuit failed, the Russians re-entered the port and the allies slid into a siege that would include Balaclava and Inkerman. Casualty splits that separate French, British, and Ottoman dead show a coalition battle, not a British one with spectators. Ottoman troops, also called Turkish in some tellings, were present and took their own losses, 503 where the narrative itemises them. The historiography sits between a drill-book story, columns against a river height, and a technology story, the rifle against formations that still looked Napoleonic. The allies had won the field and lost the afternoon’s chance to end the campaign.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Alma",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/crimean-war/battle-of-the-alma/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Red-coats and blue-coats marched with Ottoman allies toward a guarded port.",
    what: "Beside a river they beat the defenders. The marching nations shared the win.",
    consequence: "The defenders quit the river heights. Credit stayed with the attackers’ chiefs.",
  },
};

export const telElKebir1882: EraEvent = {
  "id": "tel_el_kebir_1882",
  "date": "1882-09-13",
  "precision": "day",
  "title": "Battle of Tel-el-Kebir",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "Britain",
    "India",
    "Egypt"
  ],
  "figures": [
    "garnet_wolseley"
  ],
  "note": "Wikipedia dates the battle 13 September 1882 near Kassassin, names Garnet Wolseley and Ahmed Urabi, and describes a dawn assault after a flat approach across the desert. British Battles names Lieutenant General Sir Garnet Wolseley against Ahmed Arabi Bey, calls the winners the British and Indian army, says the Egyptian army was routed, dates the cavalry’s arrival at Cairo on 14 September 1882 and the Khedive’s return on 25 September, and heads the result as leading to occupation by Britain and France.",
  "levels": {
    primary: {
      cause: "Lieutenant General Sir Garnet Wolseley led British and Indian troops in Egypt against the Egyptian army, in a campaign to restore the Khedive.",
      what: "On 13 September 1882 his men reached Tel-el-Kebir at dawn and defeated the Egyptian army.",
      consequence: "The Egyptian army lost the field, and the success at Tel-el-Kebir belonged to Wolseley’s command.",
    },
    secondary: {
      cause: "The 1882 war in Egypt set an Anglo-Indian army under Wolseley against Egyptian troops commanded by Ahmed Urabi, also styled Ahmed Arabi Bey. The aim of the expedition was Cairo and the restoration of the Khedive’s authority.",
      what: "On 13 September the army crossed the flat desert west of Kassassin, ground so open that it offered almost no cover. At dawn, about six hundred yards from the Egyptian entrenchments, sentries fired, and the assault went in. The Egyptian army was soon in rout.",
      consequence: "Tel-el-Kebir was the decisive engagement of that war. The British and Indian army had broken the Egyptian field force in north-eastern Egypt, and the road from the entrenchments towards Cairo lay open.",
    },
    university: {
      cause: "Tel-el-Kebir closed the main field action of the 1882 intervention in Egypt. Wolseley commanded the Anglo-Indian army. The Egyptian commander appears as Ahmed Urabi and as Ahmed Arabi Bey, two spellings of the same opponent. The purpose recorded with the campaign was the defeat of that army and the restoration of the Khedive, in a struggle also described as leading towards occupation by Britain and France.",
      what: "The approach west of Kassassin crossed desert so flat that it resembled a parade ground, and the ranks kept their dressing through the hours before daylight. At 5:45 a.m. the infantry were six hundred yards from the entrenchments when Egyptian sentries saw them and fired. Volleys and guns followed, and the position was stormed. The Egyptian army ended in rout.",
      consequence: "The rout decided the campaign’s principal battle. The British and Indian army was the winner, and the Egyptian field force ceased to stand as an army. The victory is also described as the opening of a British occupation of Egypt, and of a longer involvement in Egypt and the Sudan that later included the effort to reach General Gordon.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tel_el-Kebir",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/egypt-and-sudan/battle-of-tel-el-kebir/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A famous captain brought outside soldiers to put the local ruler back.",
    what: "They crept close after dark and smashed the defenders at sunrise.",
    consequence: "The defenders fled the ground. The famous captain’s side had won.",
  },
};

export const colenso1899: EraEvent = {
  "id": "colenso_1899",
  "date": "1899-12-15",
  "precision": "day",
  "title": "Battle of Colenso",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "Britain",
    "Boers"
  ],
  "figures": [
    "redvers_buller",
    "botha"
  ],
  "note": "Wikipedia dates the battle 15 December 1899 at Colenso in Natal, calls it the last fight of Black Week, and names Sir Redvers Buller against Louis Botha. It blames inadequate preparation, lack of reconnaissance, and uninspired leadership, and prints about 14,000 infantry and 2,700 mounted men with 44 guns against about 4,500 Boers. British losses are given as 143 killed, 755 wounded, and 240 missing, with 10 guns taken, against 8 Boers killed and 30 wounded. British Battles calls it Buller’s disastrous first attempt to cross the Tugela and relieve Ladysmith, names General Botha, and describes troops reaching the road bridge. It dates the Boer invasion of Natal to 14 October 1899 and notes Sir George White’s force shut up in Ladysmith.",
  "levels": {
    primary: {
      cause: "General Sir Redvers Buller took a British army into Natal to reach the men trapped at Ladysmith. Boer fighters under Botha waited at Colenso.",
      what: "On 15 December 1899 the two sides fought at Colenso. The Boers won, and Buller’s attack failed. It was the last British defeat of Black Week.",
      consequence: "Ladysmith stayed cut off. Buller had not broken the Boer line, and the people inside the town were not saved that day.",
    },
    secondary: {
      cause: "Buller had arrived as commander-in-chief in South Africa and found British garrisons already shut up on separate fronts. In Natal the urgent task was the siege of Ladysmith. The republics, the South African Republic and the Orange Free State, held the ground around Colenso, with Botha directing the defence. The column that marched on 15 December 1899 was large and poorly scouted. It was also the last stake of Black Week.",
      what: "The attack went wrong in the open. British infantry pushed into Colenso and some men even got onto the road bridge, but rifle fire from covered Boer positions punished every formed body that showed itself. Guns were brought forward and suffered in the open. Weak preparation, missing reconnaissance, and flat leadership turned a relief march into a repulse. Botha’s line was never broken, and the day ended with the attackers stopped short of the river crossing they had come to force.",
      consequence: "Buller fell back with Ladysmith still besieged. The repulse closed Black Week, the run of defeats that had already included Magersfontein. Botha’s commandos had halted a British army and sent it away from the town it had come to save. In London the failure sat with the commander-in-chief: the general sent to reverse the war had been beaten in the first battle he directed in Natal.",
    },
    university: {
      cause: "Colenso was produced by the geometry of the early Boer War as much as by one general’s orders. Britain had to answer three widely separated sieges, Ladysmith, Kimberley, and Mafeking, and Buller’s army corps could not be in all of them. Natal took priority because a large garrison, under Lieutenant-General Sir George White, had been driven into Ladysmith after Talana Hill, Elandslaagte, and the October fighting. The Tugela position at Colenso was the Boer answer to that priority. Botha did not need to destroy the British army. He needed to keep it on the wrong bank until the siege did its work. Inadequate maps and a habit of advancing before the far bank had been properly searched gave him the conditions he required.",
      what: "The fighting on 15 December exposed the gap between late-Victorian assault habits and magazine fire from cover. Brigades moved towards the town and the bridge as if a determined push would open a corridor to the besieged. Boer riflemen, dug into ground they had chosen, shot those lines to a standstill. Field batteries that came up in support were caught where the gunners could be killed at the guns, and pieces were lost. None of this required a clever encirclement. It required the defenders to remain unseen until the attackers were committed, which is what a failure of reconnaissance allows. Uninspired handling of the brigades then turned a bad position into a retreat. The battle is remembered as the third and last of Black Week because Stormberg’s and Magersfontein’s lessons had not yet changed the way this column was fought.",
      consequence: "The operational result was a siege prolonged and a commander damaged. Ladysmith stayed invested, and the Natal front remained the war’s most urgent embarrassment. Politically, Black Week persuaded London that the general originally entrusted with the campaign could not be left as the sole directing mind, though that conclusion bit harder after the next hill fight than it did on the evening of Colenso itself. Militarily, the battle taught, or should have taught, that frontal relief of a siege against entrenched riflemen was not a problem artillery display and close-order courage could solve. The Boers’ own losses were slight beside the British butcher’s bill. That imbalance, more than any parade-ground complaint, is the measure of how completely the attack had been fought on the defender’s terms.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Colenso",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/second-boer-war/battle-of-colenso/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A red-coat chief tried to reach a trapped town. Farmers blocked the river.",
    what: "The crowds met by the river. Farmers beat the red coats.",
    consequence: "The trapped town stayed cut off. Farmers owned the clash.",
  },
};

export const lordRaglan: EraFigure = {
  "id": "lord_raglan",
  "name": "Lord Raglan",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One account prints Lord Raglan and FitzRoy Somerset, 1st Baron Raglan. The other prints General the Earl of Raglan and Field Marshal Lord Raglan. Both say he commanded the British at the Alma on 20 September 1854.",
  "bio": {
    "primary": "Lord Raglan commanded the British army at the Alma on 20 September 1854, when the British and French defeated Prince Menshikov’s Russians.",
    "secondary": "An allied army stood on the west coast of the Crimea, north of Sevastopol, in the Crimean War. Lord Raglan commanded its British troops. Saint-Arnaud commanded the French beside him, and Prince Menshikov commanded the Russian army at the Alma. On 20 September 1854 Raglan’s soldiers fought in the battle that ended with a British and French victory over that Russian army. His part in these pages is that command and that success. A roll of regiments and a count of losses are not the same on the two pages and are not part of this life.",
    "university": "Both accounts place Lord Raglan over the British troops at the Alma on 20 September 1854, who with the French under Saint-Arnaud defeated Prince Menshikov north of Sevastopol. One prints Lord Raglan and attaches FitzRoy Somerset, 1st Baron Raglan. The other calls him General the Earl of Raglan and Field Marshal Lord Raglan. The barony, the earldom, and the field marshal’s rank are not on both pages, so the life keeps Lord Raglan. One page also says Ottoman where both say Turkish. That split is not part of his command. Strengths of his host do not match and are omitted. What remains is his leadership of the British army in the victory at the Alma."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Alma",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-the-alma/",
      "publisher": "British Battles"
    }
  ]
};

export const saintArnaud: EraFigure = {
  "id": "saint_arnaud",
  "name": "Saint-Arnaud",
  "role": "commander",
  "country": "France",
  "allegiance": "France",
  "note": "One account prints Maréchal Jacques Leroy de Saint-Arnaud and, in a summary line, Jacques Arnaud. The other prints Marshal Saint-Arnaud. The forenames are not the same string, so the life uses the surname both share. Both give him the French command at the Alma.",
  "bio": {
    "primary": "Saint-Arnaud commanded the French army at the Alma on 20 September 1854, in the battle the British and French won against Prince Menshikov.",
    "secondary": "The French portion of the allied army in the Crimea was commanded by Saint-Arnaud. Lord Raglan commanded the British portion, and Prince Menshikov commanded the Russian army waiting at the Alma, north of Sevastopol. On 20 September 1854 the French and the British defeated that army. Saint-Arnaud’s part in both accounts is the French command on that day. A chain of forenames on one page is not the form printed on the other, so the life does not choose a forename. No separate French tally of the fallen is repeated.",
    "university": "Saint-Arnaud is the officer both accounts place over the French army at the Alma. With Lord Raglan’s British troops he defeated Prince Menshikov on 20 September 1854, on the west coast of the Crimea, north of Sevastopol. One account calls him Maréchal Jacques Leroy de Saint-Arnaud in the narrative of the march, and the summary line of that page shortens the visible name to Jacques Arnaud. The other account prints Marshal Saint-Arnaud and says he commanded the French army. The forenames and the French and English spellings of the rank are not one string, so none of those forms is preferred. The surname Saint-Arnaud is the form both pages use for the French commander. Printed losses for his army are not the same number and are omitted. The life is that command and the French share in the victory over Menshikov’s army."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Alma",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-the-alma/",
      "publisher": "British Battles"
    }
  ]
};

export const princeMenshikov: EraFigure = {
  "id": "prince_menshikov",
  "name": "Prince Menshikov",
  "role": "commander",
  "country": "Russia",
  "allegiance": "Russia",
  "note": "One account also prints Prince Alexander Sergeyevich Menshikov and calls him commander-in-chief in the Crimea. The other prints Prince Menshikov. Both say he commanded the Russian army defeated at the Alma on 20 September 1854.",
  "bio": {
    "primary": "Prince Menshikov commanded the Russian army that the British and French defeated at the Alma on 20 September 1854.",
    "secondary": "Prince Menshikov commanded the Imperial Russian army in the Crimea when a British, French, and Turkish host advanced towards Sevastopol. He set that army at the Alma, north of the port. Lord Raglan and Saint-Arnaud led the troops who fought him there on 20 September 1854. The Russian army was defeated. A longer personal name is printed on one page and is not printed on the other, so this life uses Prince Menshikov, the form both pages give. His place here is that command and that defeat.",
    "university": "Menshikov enters both narratives as the Russian commander at the Alma. One calls him Prince Alexander Sergeyevich Menshikov, commander-in-chief in the Crimea, and says he stood on heights south of the Alma River before Sevastopol. The other says Prince Menshikov commanded the Russian army on the west coast, north of that port. The patronymic and the word heights are not in both texts, so they are omitted. The form both print is Prince Menshikov. On 20 September 1854 the British under Lord Raglan and the French under Saint-Arnaud defeated the army he commanded. Strengths attached to that army do not match and are left out. The life keeps the command, the day, and the defeat."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Alma",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-the-alma/",
      "publisher": "British Battles"
    }
  ]
};

export const garnetWolseley: EraFigure = {
  "id": "garnet_wolseley",
  "name": "Sir Garnet Wolseley",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "Both battle narratives call him Lieutenant General Sir Garnet Wolseley and place his victory at Tel-el-Kebir on 13 September 1882. One names the opponent with a spelling the other does not use. One dates Cairo on 14 September. The other does not.",
  "bio": {
    "primary": "Lieutenant General Sir Garnet Wolseley led the force that defeated the Egyptian army at Tel-el-Kebir on 13 September 1882.",
    "secondary": "Sir Garnet Wolseley, a lieutenant general, commanded British troops and Indian troops in Egypt in a campaign to restore the Khedive and to reach Cairo. On 13 September 1882 his column approached Tel-el-Kebir by night and defeated the Egyptian army. The name of the Egyptian commander is not the same on the two pages, so it is not part of this life. A later day at Cairo is printed once and is omitted. His public role in these pages is the night approach and the victory at Tel-el-Kebir.",
    "university": "Wolseley’s command at Tel-el-Kebir is the passage both narratives give him. Each calls him Lieutenant General Sir Garnet Wolseley and places him over British and Indian troops who defeated the Egyptian army on 13 September 1882 after a night approach. One says the march was under cover of darkness in the Anglo-Egyptian War and names an Egyptian commander in a spelling the other page does not use. The other says a night approach, an attack at dawn, and victory for the British and Indian army, then dates Cairo on 14 September. The war’s title, the opponent’s name, dawn, and that later day are not worded alike, so they stay out. What remains is his defeat of the Egyptian army at Tel-el-Kebir, in the campaign to restore the Khedive."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Tel_el-Kebir",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/egypt-and-sudan/battle-of-tel-el-kebir/",
      "publisher": "British Battles"
    }
  ]
};

export const redversBuller: EraFigure = {
  "id": "redvers_buller",
  "name": "Sir Redvers Buller",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "Both accounts print General Sir Redvers Buller. One adds VC and calls him Commander-in-Chief of British Forces in South Africa. The other does not print those offices. Both give him the British army defeated at Colenso on 15 December 1899.",
  "bio": {
    "primary": "General Sir Redvers Buller led the British army that the Boers defeated at Colenso, on the Tugela in Natal, on 15 December 1899.",
    "secondary": "General Sir Redvers Buller commanded the British army sent through Natal to relieve Ladysmith. The Boer force under Botha held the Tugela at Colenso and blocked that errand. On 15 December 1899 Buller’s men tried to cross the river and were defeated. One page adds a decoration and a wider office in South Africa. The other does not print them. The life uses the rank and name both pages give, and the defeat at Colenso.",
    "university": "Buller is the British officer both accounts place over the army the Boers defeated at Colenso. Each prints General Sir Redvers Buller and dates the battle 15 December 1899, on the Tugela in Natal, in an attempt to relieve Ladysmith. One account adds VC, an army corps, and the office of Commander-in-Chief in South Africa, then dates the town’s relief to 28 February 1900. The other prints none of those and calls the attack a disastrous first attempt to cross. Those additions stay out. Strengths of his army do not match and are omitted. What remains is his command of the British force that failed to cross at Colenso and failed to relieve Ladysmith that day."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Colenso",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/second-boer-war/battle-of-colenso/",
      "publisher": "British Battles"
    }
  ]
};

export const botha: EraFigure = {
  "id": "botha",
  "name": "Botha",
  "role": "commander",
  "country": "Boers",
  "allegiance": "Boers",
  "note": "One account prints Louis Botha and says he assumed command of the Boers on this front. The other prints General Botha and does not print Louis. Both give him the Boer command that defeated Buller at Colenso on 15 December 1899.",
  "bio": {
    "primary": "Botha commanded the Boers who defeated General Sir Redvers Buller at Colenso on 15 December 1899.",
    "secondary": "Botha commanded the Boer force at Colenso, on the Tugela in Natal, when General Sir Redvers Buller tried to cross the river and relieve Ladysmith. The battle was fought on 15 December 1899, and Buller’s army was defeated. One page prints a personal name in front of the surname and a story of how the command was taken up. The other page prints the surname with the rank of general and does not add that personal name. The life uses Botha, the name both pages give, and the victory at Colenso.",
    "university": "Each narrative of Colenso names Botha as the Boer commander against General Sir Redvers Buller. One says Louis Botha assumed command of the Boers on this front, ordered his men to hold their fire until the British tried to cross, and deployed commandos along the Tugela. The other says General Botha ordered the Boers to remain silent until the British were committed, and it calls him the commander at the battle of 15 December 1899. The forename Louis, the commando list, and the manner of taking over from an earlier general are on one page only, so they are omitted. The surname and the command are on both. The result both support is his victory over Buller’s attempt to cross the river and relieve Ladysmith. No strength of the Boer force is copied, because the totals do not match."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Colenso",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/second-boer-war/battle-of-colenso/",
      "publisher": "British Battles"
    }
  ]
};

export const leipzig1813: EraEvent = {
  "id": "leipzig_1813",
  "date": "1813-10",
  "precision": "month",
  "title": "Battle of Leipzig",
  "kind": "battle",
  "fronts": [
    "german_lands"
  ],
  "countries": [
    "France",
    "Austria",
    "Prussia",
    "Russia",
    "Sweden"
  ],
  "figures": [
    "karl_von_schwarzenberg",
    "tsar_alexander_i",
    "francis_i"
  ],
  "note": "Wikipedia’s order of battle, citing Chandler and Stephen Millar, spans 16 to 19 October 1813, records the Saxon and Wurttemberg defection on 18 October, Poniatowski’s death, and the dissolution of the Rhine Confederation with the loss of French control east of the Rhine. The strengths given there rise from about 257,000 allies and 177,000 French on the first days to about 359,000 and 195,000 later. The History.com summary calls Leipzig the largest and bloodiest battle of the Napoleonic Wars and a decisive step towards Napoleon’s downfall, naming the coalition of Russia, Prussia, Austria and Sweden.",
  "levels": {
    primary: {
      cause: "In October 1813 the armies of Russia, Prussia, Austria and Sweden closed on Napoleon at Leipzig.",
      what: "Through the middle of the month they fought his Grande Armee and decisively beat it. Karl von Schwarzenberg led the allied effort on that ground.",
      consequence: "Napoleon lost the battle and real control of Germany east of the Rhine. The defeat pointed the way towards his fall.",
    },
    secondary: {
      cause: "The German campaign of 1813 followed the ruin of the Grande Armee in Russia. Napoleon had rebuilt a large force and still held his client league, but Austria had joined Russia, Prussia and Sweden. Three hostile masses drew in on Saxony: Schwarzenberg out of Bohemia, Blucher from Silesia, and Bernadotte, now Crown Prince Charles John, from the north. With the emperor stood Macdonald, Marmont, Ney, Oudinot, Reynier, Murat and Poniatowski.",
      what: "The firing lasted from 16 to 19 October. On the 18th the Saxon soldiery, and Wurttemberg’s contingent, changed sides in contact, while the Saxon court stayed formally loyal. Poniatowski, at the head of Poles from the Duchy of Warsaw, was killed covering the retreat. By the last day the ring, swollen by corps absent at the start, was much the heavier, and French columns were pressed back through the streets.",
      consequence: "Leipzig broke the French system in Germany. The Confederation of the Rhine dissolved, and Paris lost effective command of everything beyond the river. Russia, Prussia, Austria and Sweden had produced the largest and bloodiest land battle of the Napoleonic Wars. The emperor got a remnant away, but the path to his downfall lay open.",
    },
    university: {
      cause: "Coalition politics, not a single directing genius, produced the battle. Alexander was supreme across the eastern front, Francis of Austria was present, Frederick William of Prussia likewise, and Schwarzenberg exercised command in Germany over the Army of Bohemia. Blucher’s Army of Silesia and Bennigsen’s Army of Poland were separate instruments, as was Charles John’s Army of the North, part of which arrived late. The structure was clumsy, and it was also why a local French success could not save the week: fresh hostile corps kept appearing. Napoleon’s own array mixed French line with Baden, Westphalia, Naples, Italians and Poles, and, until the third day, Saxons and Wurttembergers. A small British rocket troop served with the allies, a token of London’s money more than of British manpower.",
      what: "David Chandler’s counts, and Stephen Millar’s allied order of battle, put the coalition near 257,000 with 1,145 guns on the first two days, leaving out armies not yet up, against about 177,000 French with 700 guns. By the last two days the allied figure is given near 359,000 with 1,500 guns, and the French near 195,000 with 900. National totals in service are listed around 150,000 Russians, 115,000 Austrians, 90,000 Prussians and 30,000 Swedes, against about 160,000 French and 10,000 Poles. Such counting-house sums depend on who is called present. They still show a field no other Napoleonic encounter matched for mass. The Saxon change of side on the 18th was a political event inside a tactical one: soldiers switched army while their king’s government did not.",
      consequence: "Germany’s client-state order was rewritten in four days. Dissolution of the Rhine league removed the machine that had multiplied French manpower since 1806. Loss of the right bank turned the river into a frontier to be defended, not a highway that was owned. The popular verdict, largest, bloodiest, and the opening of the emperor’s fall, matches the scale and the strategic result. It does not replace the mechanism: too many hostile sovereigns, a defection in contact, and a city that became a trap once the Bohemian and northern masses were both up.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Leipzig",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/articles/battle-of-leipzig",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "Four nations pressed in upon a famous emperor inside a Saxon city.",
    what: "The crush lasted several days. The emperor’s side was smashed.",
    consequence: "He could not keep the city. The four nations held the victory.",
  },
};

export const balaclava1854: EraEvent = {
  "id": "balaclava_1854",
  "date": "1854-10-25",
  "precision": "day",
  "title": "Battle of Balaclava",
  "kind": "battle",
  "fronts": [
    "black_sea"
  ],
  "countries": [
    "Britain",
    "France",
    "Turkey",
    "Russia"
  ],
  "figures": [
    "lord_lucan",
    "lord_cardigan",
    "james_scarlett"
  ],
  "note": "Wikipedia dates Balaclava to 25 October 1854, calls the result indecisive, and names Lord Raglan and François Certain Canrobert against Pavel Liprandi. It records the Charge of the Light Brigade and says French troops failed to retake captured redoubts. Casualty ranges run from 598 to 850 allied and from 550 to 627 Russian. British Battles dates the battle to 25 October 1854 and ties it to the Charge of the Light Brigade, the Charge of the Heavy Brigade, and the Thin Red Line. It names Lord Lucan, Lord Cardigan, Sir James Scarlett, Sir Colin Campbell, and General Liprandi, and it names General Saint-Arnaud for the French, where the other order of battle names Canrobert.",
  "levels": {
    primary: {
      cause: "Russian troops moved against the small allied harbour that supplied the siege. They attacked the outer forts on the hills above the inlet, where British, French, and Turkish soldiers held the approaches.",
      what: "On 25 October 1854 the Russians took those outer works. British cavalry then made two famous charges, one by the heavy horse and one by the light brigade, and infantry stood in a thin red line. The harbour was not taken.",
      consequence: "The day is remembered for the charges and the thin red line more than for a clear winner. The Russians kept ground they had seized. The allies still held the port that fed the siege.",
    },
    secondary: {
      cause: "This fight, on 25 October 1854, belonged to the siege of Sevastopol, on the southern Crimean coast. General Liprandi led the Russian assault and was wounded in the leg by a grenade fragment, yet stayed in action. Lord Raglan commanded the British. The inlet was their supply base. Turkish soldiers held redoubts on the outer line. A move against that base threatened the food and ammunition of the whole siege.",
      what: "Liprandi’s men captured the redoubts. French troops who came up failed to retake them, and the Russians then concentrated on holding what they had taken. The Heavy Brigade under Major General Sir James Scarlett charged, and the Light Brigade under Major General Lord Cardigan rode into a valley under guns. Lieutenant General Lord Lucan commanded the cavalry division. Sir Colin Campbell’s 93rd Highlanders formed the thin red line.",
      consequence: "The result was indecisive. The Russians held the captured positions and had gained ground on the approach, but they had not taken the harbour itself. Allied losses are placed between about 598 and 850, Russian between about 550 and 627. The siege continued. The place-name came to mean a cavalry disaster and an infantry stand inside a day that did not decide the war.",
    },
    university: {
      cause: "The flank march after the Alma had placed the British supply base in this inlet while the armies invested Sevastopol. A narrow harbour thus became a strategic prize. Liprandi’s attack aimed at the chain of redoubts between the water and the high ground, works held in part by Turkish troops. If those works fell and the cavalry could not restore them, the British would depend on a longer and more exposed line of supply. The action therefore belonged to the siege, not to a separate campaign. Raglan’s army was living off the port that was struck. French infantry were close enough to counter-attack the lost works, and their failure to retake them fixed a new and worse front.",
      what: "Three British episodes dominate memory, and they are not the whole action. Campbell’s 93rd, Scarlett’s heavy cavalry, and Cardigan’s light cavalry were crowded into one morning under Lucan’s division. The destruction of the Light Brigade has swallowed the fact that Liprandi was hit and still directed his men, and that French efforts against the redoubts failed. Alexander Kinglake’s history of the invasion lies behind casualty ranges running from 598 to 850 on the allied side and from 550 to 627 on the Russian side. An indecisive label fits a fight in which the attackers kept their gains and the defenders kept the harbour. It fits less well if the only story told is the charge. Richard Caton Woodville’s painting fixed that charge in public memory.",
      consequence: "The lost redoubts became a standing threat on the British right, which is why the fog battle eleven days later was fought to stop a heavier blow against that same flank. The cultural consequence outran the operational one. Retelling of the Light Brigade turned a confused cavalry order into a moral tale about obedience and waste. The Heavy Brigade’s success and the Highlanders’ line are the necessary corrections. A strategic reading sees a Russian gain of ground short of the port. A tactical reading sees cavalry and infantry actions with no clean winner. The siege went on either way. Who commanded the French that morning is not settled in the same words: Canrobert in one order of battle, Saint-Arnaud in another.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Balaclava",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/crimean-war/battle-of-balaclava/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Enemy horsemen and guns pushed toward the supply harbour of the besiegers.",
    what: "One mounted unit galloped into guns. Another mounted unit smashed a bigger foe.",
    consequence: "People still tell of both gallops. Those rides gave the day its fame.",
  },
};

export const ulundi1879: EraEvent = {
  "id": "ulundi_1879",
  "date": "1879-07-04",
  "precision": "day",
  "title": "Battle of Ulundi",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "Britain",
    "Zulu Kingdom"
  ],
  "figures": [
    "lord_chelmsford",
    "cetshwayo"
  ],
  "note": "Wikipedia dates the Battle of Ulundi to 4 July 1879 at the Zulu capital, calls it the last battle of the Anglo-Zulu War, names Lord Chelmsford and Ziwedu kaMpande, and describes a hollow square formed after Isandlwana. British Battles calls it the final battle of the Zulu War, sets Cetshwayo opposite Chelmsford, records the burning of military kraals, and says the king was captured on 28 August 1879 and taken into exile in the Cape Colony.",
  "levels": {
    primary: {
      cause: "Lord Chelmsford led a British army to the Zulu capital of Ulundi to fight the Zulu army gathered there.",
      what: "On 4 July 1879 the British troops defeated that Zulu army at Ulundi.",
      consequence: "The victory at the capital was the last battle of the Anglo-Zulu War.",
    },
    secondary: {
      cause: "After the shock of Isandlwana, Chelmsford refused to meet the Zulu army in an ordinary line. He advanced at first light and formed the infantry into a large hollow square, with mounted men on the flanks and rear, and he left the wagons out of a laager.",
      what: "On 4 July 1879 that square fought at Ulundi, the Zulu capital. The British broke the attack. The 17th Lancers charged as the Zulu army gave way. Chelmsford commanded on the British side.",
      consequence: "Ulundi was the final battle of the Zulu War. Afterwards the British burned military kraals around the capital, and Zulu chiefs began to surrender across the country. The square had done its work.",
    },
    university: {
      cause: "Chelmsford’s second invasion was also an attempt to restore a reputation damaged in January. He knew Sir Garnet Wolseley had been sent to supersede him, and he struck before that change of command could take the army out of his hands. Peace offers did not halt the march. The tactical lesson drawn from Isandlwana was explicit: no ordinary line in the open, a hollow square instead, and no trenches, so that critics would see what he called a fair fight.",
      what: "The square fought on 4 July 1879 at the capital, also called kwaNodwengu and oCwecweni, or oNdini in Zulu. Chelmsford commanded the British troops. The Zulu army attacked and was broken, and the 17th Lancers charged as it gave way. Illustrators, among them Richard Caton Woodville, fixed the square and the cavalry charge as the public image of the battle.",
      consequence: "The field result was a British victory at the Zulu capital and the last battle of the war. Chiefs surrendered across Zululand, and the military kraals around Ulundi were burned. A settlement judged sympathetic to Britain followed, and the troops withdrew. Ulundi closed the second invasion and ended the sequence that had begun with the January disaster.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ulundi",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/zulu-war/battle-of-ulundi/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A chief marched his men to the royal town. He wanted one last clash.",
    what: "Guns and riders broke the warriors drawn up outside the huts.",
    consequence: "The royal town’s fighters were beaten. The visitors kept the day.",
  },
};

export const adwa1896: EraEvent = {
  "id": "adwa_1896",
  "date": "1896-03-01",
  "precision": "day",
  "title": "Battle of Adwa",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "Ethiopia",
    "Italy"
  ],
  "figures": [
    "menelik_ii",
    "oreste_baratieri"
  ],
  "note": "Wikipedia calls Adwa the climax of the First Italo-Ethiopian War and names Menelik II against Oreste Baratieri, with Taytu Betul and several ras beside the emperor. It prints Ethiopian strengths of 73,000 to 100,000 against 14,519 to 17,770 Italians, Ethiopian dead of 3,886 to 7,000, and Italian losses of about 6,000 killed and 3,865 captured. History.com dates the attack to 1 March 1896 near Adwa, describes a large and well-armed Ethiopian force, and says the victory secured independence when Liberia and Ethiopia alone stayed free of colonial rule. It also records the occupation of Massawa in 1885, the making of Eritrea, and about 500 Italian soldiers killed in 1887.",
  "levels": {
    primary: {
      cause: "Italy sent an army to conquer Ethiopia. Emperor Menelik II gathered soldiers from across his realm so the kingdom could resist.",
      what: "On 1 March 1896, near the town of Adwa, the Ethiopian host overpowered the Italian troops. By nightfall the attackers were beaten and the field was Ethiopia’s.",
      consequence: "Ethiopia stayed a free kingdom. The defeat ended this attempt to turn the country into a colony ruled from Europe, and Menelik’s soldiers had saved their land.",
    },
    secondary: {
      cause: "Rome was a latecomer to the partition of Africa, and a colonial foothold on the Horn had fed hopes of a protectorate over the highland empire. Menelik used the years before the clash to import rifles and to bind regional lords into one levy. The stake was not a border post. It was whether a sovereign court would be reduced to a client, and the emperor prepared as though the life of the state depended on the answer.",
      what: "On 1 March 1896 the Italian column advanced near Adwa and struck a defending host that was both larger and well armed. The attack failed to punch through. As units lost touch with one another the afternoon turned into a retreat, and the formation that had marched to the town ceased to be a body capable of renewing the assault.",
      consequence: "The protectorate Rome wanted died on that ground. An African monarchy had smashed a European invading force in open battle and kept its throne. At the crest of partition, when capitals assumed inland kingdoms would fall in sequence, Adwa stood as the awkward exception that soldiers and ministers had to explain.",
    },
    university: {
      cause: "The collision belongs to the last rush of colonial partition, when European cabinets measured status by inland claims and treated African sovereignty as a temporary obstacle. Italy’s project was younger than the British and French empires around it, which made a visible success politically urgent. Menelik’s court answered with the instruments of a centralising monarchy: firearms purchased abroad, bargains among regional rulers, and a decision to stake the whole levy on one meeting. Raymond Jonas later titled his study of the day an African victory in the age of empire. The battle tested whether prestige and a short expedition could outweigh a mobilised state fighting close to its own base of supply. Paul Henze’s history of Ethiopia and David Levering Lewis’s account of the scramble place the same crisis in a longer story of resistance.",
      what: "The fighting on 1 March 1896 was the climax of the war, not a patrol action that grew by accident. A large and well-armed Ethiopian host received the Italian attack near Adwa and broke it before the day ended. Published counts of each side, and of the dead and the prisoners, vary so widely that no single toll can be treated as settled. The operational picture does not depend on those tables. The assault failed to keep its order, the defenders stayed formed, and the invading column lost the ability to renew an offensive. Sean McLachlan, writing on the armies of the campaign, calls the outcome an Italian disaster. That judgement fits a day on which the professional column ceased to exist as an attacking force, while the emperor’s levy remained in possession of the ground.",
      consequence: "Victory preserved the Ethiopian throne when partition was swallowing neighbouring polities almost without pause. Writing since has returned to Adwa less for the manoeuvres of a single afternoon than for the assumption those manoeuvres interrupted: that an African kingdom could be converted into a colony by a modest European expedition. Jonas framed the result as an African victory inside the age of empire. Lewis set the battle inside the European contest for colonial advantage across Africa. Henze folded it into the long political history of the highland state. Together those approaches treat 1896 as a breach in the colonial sequence, not as a colourful exception to be admired and then forgotten. The kingdom that left the field still governed itself.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Adwa",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/articles/battle-adwa-ethiopia-africa-colonization",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "A proud ruler gathered his people to face outsiders by a market.",
    what: "His huge crowd crushed the outsiders’ column. It happened as spring began.",
    consequence: "The outsiders lost. The ruler’s land stayed free.",
  },
};

export const karlVonSchwarzenberg: EraFigure = {
  "id": "karl_von_schwarzenberg",
  "name": "Karl von Schwarzenberg",
  "role": "commander",
  "country": "Austria",
  "allegiance": "Austria",
  "note": "One account calls him commander-in-chief in Germany and commander of the Army of Bohemia. The other calls him an Austrian field marshal and lists him with Tsar Alexander I and Emperor Francis I. Both name Karl von Schwarzenberg among the coalition leaders at Leipzig in October 1813, and both record a decisive defeat of Napoleon’s French army.",
  "bio": {
    "primary": "Karl von Schwarzenberg was an Austrian commander in the coalition that decisively defeated Napoleon’s French army at Leipzig in October 1813.",
    "secondary": "During October 1813 the coalition of Austria, Prussia, Russia, and Sweden fought Napoleon at Leipzig in Saxony. Karl von Schwarzenberg is named among the leaders of that coalition. The French army was decisively defeated. One account adds a commander-in-chief’s office and an Army of Bohemia. The other calls him a field marshal and sets him beside two emperors. Those offices are not both required. His life here is the Leipzig command and the victory.",
    "university": "Schwarzenberg enters both narratives of Leipzig as Karl von Schwarzenberg, an Austrian leader of the coalition against Napoleon in October 1813. One narrative’s note calls him commander-in-chief in Germany and commander of the Army of Bohemia, and it places Gebhard von Blücher, Tsar Alexander I, and Charles John beside the allied names. The other calls him an Austrian field marshal and writes that the allied host was led by Tsar Alexander I, by him, and by Emperor Francis I, with no Blücher. The unique offices and the missing marshal stay out of the shared life. What both support is his place in the coalition leadership at the decisive defeat of Napoleon’s French army at Leipzig."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Leipzig",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/battle-of-leipzig",
      "publisher": "History.com"
    }
  ]
};

export const lordLucan: EraFigure = {
  "id": "lord_lucan",
  "name": "Lord Lucan",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One account says Lord Lucan’s Cavalry Division was camped to defend the British base. The other says Lieutenant General Lord Lucan commanded the British Cavalry Division. Both place him over that division at Balaclava on 25 October 1854, with Lord Cardigan and James Scarlett under him at the head of the two brigades.",
  "bio": {
    "primary": "Lord Lucan commanded the British cavalry division at Balaclava on 25 October 1854, over the brigades of Lord Cardigan and James Scarlett.",
    "secondary": "At Balaclava, on the southern Crimean coast, the British cavalry formed a division under Lord Lucan. Lord Cardigan commanded the Light Brigade within it, and James Scarlett commanded the Heavy Brigade. The date of the battle is 25 October 1854. One account adds the rank of lieutenant general and a camp site in the South Valley. The other uses Lord Lucan and the cavalry division. The life keeps the shared command of that division on the day of the two charges.",
    "university": "Lucan is the cavalry officer both accounts place over the British horsemen at Balaclava. One says Lord Lucan’s Cavalry Division camped at the western end of the South Valley for the defence of the base. The other says Lieutenant General Lord Lucan commanded the British Cavalry Division, with Major General Lord Cardigan over the Light Brigade and Major General Sir James Scarlett over the Heavy Brigade. The lieutenant-general rank, the valley camp, and the word Sir are not in both wordings, so they are not part of the name. The battle day they share is 25 October 1854. His life is that divisional command, with Cardigan and Scarlett leading the brigades that charged."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Balaclava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-balaclava/",
      "publisher": "British Battles"
    }
  ]
};

export const lordCardigan: EraFigure = {
  "id": "lord_cardigan",
  "name": "Lord Cardigan",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One account calls him Lord Cardigan, commander of the Light Brigade. The other calls him Major General Lord Cardigan. Both give him that brigade at Balaclava on 25 October 1854 and place the Charge of the Light Brigade on that day.",
  "bio": {
    "primary": "Lord Cardigan commanded the Light Brigade at Balaclava and led it in the Charge of the Light Brigade on 25 October 1854.",
    "secondary": "The Light Brigade at Balaclava was Lord Cardigan’s command, inside the cavalry division of Lord Lucan. On 25 October 1854 that brigade charged during the battle, an episode both accounts call the Charge of the Light Brigade. One account adds the rank of major general. The other does not need it for the name. A written order and a quarrel with Lucan are fuller in one telling than the other, so they are not the life. The life is his command of the brigade that charged.",
    "university": "Cardigan is named in each narrative as the officer over the Light Brigade at Balaclava on 25 October 1854. One calls him Lord Cardigan and describes the charge as the result of a misinterpreted order carried to Lucan. The other calls him Major General Lord Cardigan and lists the Charge of the Light Brigade among the three famous episodes of the day, beside the Heavy Brigade and the Thin Red Line. The major-general rank and the story of the misread order are not both stated in the same way, so neither becomes the whole of the life. What both support is that he commanded the Light Brigade and that the charge bearing that name was made under him."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Balaclava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-balaclava/",
      "publisher": "British Battles"
    }
  ]
};

export const jamesScarlett: EraFigure = {
  "id": "james_scarlett",
  "name": "James Scarlett",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One account prints General James Scarlett. The other prints Major General Sir James Scarlett. Both give him the Heavy Brigade at Balaclava on 25 October 1854. The Charge of the Heavy Brigade is named in both.",
  "bio": {
    "primary": "James Scarlett commanded the Heavy Brigade at Balaclava and led its charge on 25 October 1854.",
    "secondary": "James Scarlett commanded the British Heavy Brigade at Balaclava, in Lord Lucan’s cavalry division. On 25 October 1854 that brigade charged, and both accounts treat the Charge of the Heavy Brigade as one of the day’s great episodes. One account adds Sir and the rank of major general. The other says General James Scarlett. The extra title is not in both, so the life uses the personal name they share and the brigade he led into the charge.",
    "university": "Scarlett’s command is the Heavy Brigade at Balaclava, dated 25 October 1854 in each narrative. One calls him General James Scarlett and says his horsemen charged and defeated the greater part of a Russian cavalry advance. The other calls him Major General Sir James Scarlett and names the Charge of the Heavy Brigade beside the Thin Red Line and the Light Brigade. Sir, the major-general rank, and the claim that the greater part of the cavalry was defeated are not printed in both, so they are not merged into one sentence of praise. The shared record is that James Scarlett commanded the Heavy Brigade and that its charge was fought under him that day."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Balaclava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-balaclava/",
      "publisher": "British Battles"
    }
  ]
};

export const lordChelmsford: EraFigure = {
  "id": "lord_chelmsford",
  "name": "Lord Chelmsford",
  "role": "commander",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One account prints Lord Chelmsford beside Ziwedu kaMpande. The other prints Lieutenant General Lord Chelmsford against Cetshwayo. Both give him the British command at Ulundi on 4 July 1879 and a British victory over the Zulu army. The Zulu opponent’s name is not shared.",
  "bio": {
    "primary": "Lord Chelmsford commanded the British army that defeated the Zulu army at Ulundi on 4 July 1879.",
    "secondary": "Lord Chelmsford led the British column that marched on the Zulu capital of Ulundi. On 4 July 1879 his troops defeated the Zulu army there. One account calls him a lieutenant general and names a Zulu king opposite him. The other names a different Zulu leader in the commanders’ line and still calls the result a British victory. Because those opponent names disagree, this life does not pick one. It keeps his command of the army that won at Ulundi.",
    "university": "Chelmsford is the British officer both narratives credit with the victory at Ulundi on 4 July 1879. One lists Lord Chelmsford opposite Ziwedu kaMpande and calls the day the last battle of the Anglo-Zulu War. The other says Lieutenant General Lord Chelmsford destroyed the army of the Zulu King Cetshwayo and calls the day the final battle of the Zulu War, with the winner line given to the British. The lieutenant-general rank can be noted once, but the Zulu names cannot be reconciled, so the life has no opponent’s personal name. Strengths and a later capture date sit on single accounts and are omitted. Remembered here is the commander of the British army that beat the Zulu army at the capital."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Ulundi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/zulu-war/battle-of-ulundi/",
      "publisher": "British Battles"
    }
  ]
};

export const menelikIi: EraFigure = {
  "id": "menelik_ii",
  "name": "Menelik II",
  "role": "commander",
  "country": "Ethiopia",
  "allegiance": "Ethiopia",
  "note": "One account calls him Emperor Menelik II, head of the Ethiopian Empire at Adwa. The other calls him Emperor Negus Menelik II and Ethiopia’s emperor. Both place him with the Ethiopian victory over Oreste Baratieri’s Italian force on 1 March 1896.",
  "bio": {
    "primary": "Menelik II was the Ethiopian emperor whose army defeated Oreste Baratieri’s Italian force at Adwa on 1 March 1896.",
    "secondary": "Menelik II ruled Ethiopia when an Italian force under Oreste Baratieri advanced to Adwa. On 1 March 1896 the Ethiopian army overpowered those troops. One account adds the title Negus beside emperor. The other says emperor and places the empire under him. The extra title is not used. A treaty quarrel lies behind the campaign in both accounts, but its formal name is not the same, so the life stays with his command at the victory.",
    "university": "Both narratives of Adwa name Menelik II as the Ethiopian emperor on the winning side. One says the Ethiopian Empire under Emperor Menelik II fought an Italian colonial force led by General Oreste Baratieri on 1 March 1896 near the town. The other calls him Emperor Negus Menelik II at the Battle of Adwa and Ethiopia’s emperor, and it says the Italian attack was overpowered by a large Ethiopian force that secured independence. Negus, the colonial-force label, and a general’s rank for Baratieri are not shared as a single string, so the life uses Menelik II, emperor, and the victory. Treaty titles differ and are omitted. His place is the sovereign whose army beat Baratieri at Adwa and held Ethiopian independence."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Adwa",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/battle-adwa-ethiopia-africa-colonization",
      "publisher": "History.com"
    }
  ]
};

export const oresteBaratieri: EraFigure = {
  "id": "oreste_baratieri",
  "name": "Oreste Baratieri",
  "role": "commander",
  "country": "Italy",
  "allegiance": "Italy",
  "note": "One account prints General Oreste Baratieri. The other prints Italian commanding officer Oreste Baratieri and does not add general. Both give him the Italian force defeated by Menelik II’s army at Adwa on 1 March 1896.",
  "bio": {
    "primary": "Oreste Baratieri commanded the Italian force that Menelik II’s Ethiopian army defeated at Adwa on 1 March 1896.",
    "secondary": "Oreste Baratieri commanded the Italian troops who advanced to Adwa against Ethiopia. Emperor Menelik II’s army met them on 1 March 1896 and overpowered them. One account gives Baratieri the rank of general and calls the force colonial. The other calls him the Italian commanding officer and does not print that rank. The life uses the personal name both accounts give and the defeat at Adwa.",
    "university": "Baratieri is the Italian officer both narratives place at the head of the force beaten at Adwa. One calls him General Oreste Baratieri and says he led a colonial column that divided on difficult ground on 1 March 1896. The other calls him the Italian commanding officer Oreste Baratieri, says he considered a retreat and then advanced, and dates the fighting to that same March day, when his men were overpowered. The rank of general, the retreat he weighed, and the broken columns are not in both, so they are dropped. Menelik II is the emperor opposite him in each account. The life is Baratieri’s command of the Italian force that lost at Adwa."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Adwa",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/battle-adwa-ethiopia-africa-colonization",
      "publisher": "History.com"
    }
  ]
};

export const cetshwayo: EraFigure = {
  "id": "cetshwayo",
  "name": "Cetshwayo",
  "role": "king",
  "country": "Zulu Kingdom",
  "allegiance": "Zulu Kingdom",
  "note": "Both accounts call him the Zulu king and say he was captured on 28 August 1879. One names him as the commander opposite Lord Chelmsford at Ulundi. The other names Ziwedu kaMpande in that commanders’ line. The battlefield command is not assigned.",
  "bio": {
    "primary": "Cetshwayo was the Zulu king captured on 28 August 1879, after the British victory at Ulundi.",
    "secondary": "Cetshwayo was king of the Zulus in the war that ended at Ulundi. On 4 July 1879 a British army under Lord Chelmsford defeated the Zulu army at that capital. Cetshwayo was captured on 28 August 1879. One account sets the king himself opposite Chelmsford on the day of battle. The other names a different commander there and still calls Cetshwayo king. This life does not choose that command. It keeps the royal title and the August capture.",
    "university": "Both narratives of Ulundi call Cetshwayo the Zulu king and date his capture to 28 August 1879. They do not agree who directed the Zulu army on 4 July. A regimental history places Cetshwayo opposite Lieutenant General Lord Chelmsford and says the British destroyed the king’s army. A reference article prints Ziwedu kaMpande in the commanders’ line, calls the result a British victory, and still describes King Cetshwayo making peace offers and later being taken on 28 August. Those two battlefield names are not one string, so neither command is adopted. Strengths and the war’s formal title also differ and are omitted. The life they share is the kingship and the capture on 28 August 1879, after Chelmsford’s victory at Ulundi."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Ulundi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/zulu-war/battle-of-ulundi/",
      "publisher": "British Battles"
    }
  ]
};

export const tsarAlexanderI: EraFigure = {
  "id": "tsar_alexander_i",
  "name": "Tsar Alexander I",
  "role": "commander",
  "country": "Russia",
  "allegiance": "Russia",
  "note": "Both accounts name Tsar Alexander I among the leaders of the coalition at Leipzig in October 1813. One also calls Karl von Schwarzenberg commander-in-chief in Germany. The other lists Alexander with Schwarzenberg and Emperor Francis I.",
  "bio": {
    "primary": "Tsar Alexander I was a leader of the coalition that decisively defeated Napoleon’s French army at Leipzig in October 1813.",
    "secondary": "In October 1813 Austria, Prussia, Russia, and Sweden fought Napoleon at Leipzig in Saxony. Tsar Alexander I is named among the leaders of that coalition, with Karl von Schwarzenberg. The French army was decisively defeated. One account adds a commander-in-chief’s office for the Austrian marshal. The other sets Alexander beside that marshal and an Austrian emperor. Those extra offices are not the life. His place is the coalition leadership at Leipzig.",
    "university": "Alexander enters both narratives of Leipzig as Tsar Alexander I, a leader of the coalition against Napoleon in October 1813. One narrative’s battle article says the armies of Austria, Prussia, Sweden, and Russia, led by him, by Karl von Schwarzenberg, by Gebhard von Blücher, and by the Swedish crown prince, decisively defeated the French. The shorter history says the allied host was led by Tsar Alexander I, by Field Marshal Karl von Schwarzenberg, and by Emperor Francis I, and it calls the struggle the largest and bloodiest of the Napoleonic Wars. Blücher and the Swedish prince are not in that shorter list, so they are not required for this life. What both support is Alexander’s place among the coalition leaders at the decisive defeat of Napoleon’s army at Leipzig."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Leipzig",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/battle-of-leipzig",
      "publisher": "History.com"
    }
  ]
};

export const francisI: EraFigure = {
  "id": "francis_i",
  "name": "Francis I",
  "role": "commander",
  "country": "Austria",
  "allegiance": "Austria",
  "note": "One account prints Emperor Francis I of Austria among the leaders who advanced on Leipzig. The other prints Francis I in the Austrian commanders’ line. Both place him with the coalition at Leipzig in October 1813.",
  "bio": {
    "primary": "Francis I was an Austrian leader of the coalition that decisively defeated Napoleon’s French army at Leipzig in October 1813.",
    "secondary": "Francis I stood with the coalition of Austria, Prussia, Russia, and Sweden at Leipzig in October 1813. Karl von Schwarzenberg and Tsar Alexander I are named in that same leadership. Napoleon’s French army was decisively defeated. One account calls Francis emperor of Austria. The other prints Francis I beside the Austrian standard. The imperial style is fuller on one page, so the life uses the shared name and the Leipzig command.",
    "university": "Both accounts of Leipzig in October 1813 place Francis I on the coalition side that beat Napoleon. A shorter history calls him Emperor Francis I of Austria and writes that he advanced on the city with Tsar Alexander I and Field Marshal Karl von Schwarzenberg. A battle article lists Francis I among the Austrian commanders, beside Karl von Schwarzenberg and Alexander I, and it also names Blücher and a Swedish prince. Those two further names are not in the shorter history, so they are not folded into this life. The emperor title is explicit on one page and shown by the Austrian command list on the other. The shared record is Francis I’s place in the coalition leadership at the decisive French defeat."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Leipzig",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/battle-of-leipzig",
      "publisher": "History.com"
    }
  ]
};


const capeTrafalgar1805: EraLine = {
  id: 'cape_trafalgar_1805',
  name: 'Cape Trafalgar',
  from: '1805-10-21',
  to: '1805-10-21',
  domain: 'sea',
  mover: 'Britain',
  summary: 'On 21 October 1805 the British fleet defeated the French and Spanish fleet off Cape Trafalgar.',
  waypoints: [{ name: 'Cape Trafalgar', lat: 36.181632, lng: -6.0341283 }],
  sources: [
    { url: 'https://www.britannica.com/event/Battle-of-Trafalgar-European-history', publisher: 'Britannica' },
    { url: 'https://www.bbc.co.uk/history/british/empire_seapower/trafalgar_01.shtml', publisher: 'BBC' },
  ],
};

const isandlwana1879Place: EraLine = {
  id: 'isandlwana_1879_place',
  name: 'Isandlwana',
  from: '1879-01-22',
  to: '1879-01-22',
  domain: 'land',
  mover: 'Zulu Kingdom',
  summary: 'On 22 January 1879 the Zulu army overwhelmed the British force at Isandlwana.',
  waypoints: [{ name: 'Isandlwana', lat: -28.3516815, lng: 30.6516588 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Isandlwana', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/zulu-war/battle-of-isandlwana/', publisher: 'British Battles' },
  ],
};

const aliwal1846Place: EraLine = {
  id: 'aliwal_1846_place',
  name: 'Ludhiana to Bhundri',
  from: '1846-01-21',
  to: '1846-01-28',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In January 1846 Sir Harry Smith reached Ludhiana, advanced to Baddowal, and fought where the Sikh line stood between Aliwal and Bhundri.',
  waypoints: [
    { name: 'Ludhiana', lat: 30.9090157, lng: 75.8516010 },
    { name: 'Baddowal', lat: 30.8600777, lng: 75.7450644 },
    { name: 'Bhundri', lat: 30.9437606, lng: 75.5776033 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aliwal', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-aliwal/', publisher: 'British Battles' },
  ],
};

const omdurman1898Place: EraLine = {
  id: 'omdurman_1898_place',
  name: 'Omdurman and Khartoum',
  from: '1898-09-02',
  to: '1898-09-02',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 2 September 1898 Herbert Kitchener’s British and Egyptian army defeated the Khalifa’s army north of Omdurman, across the Nile from Khartoum.',
  waypoints: [
    { name: 'Omdurman', lat: 15.6445536, lng: 32.4777311 },
    { name: 'Khartoum', lat: 15.5635972, lng: 32.5349123 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Omdurman', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/egypt-and-sudan/battle-of-omdurman/', publisher: 'British Battles' },
  ],
};

const atbaraOmdurman1898: EraLine = {
  id: 'atbara_omdurman_1898',
  name: 'Atbara to Omdurman',
  from: '1898-04',
  to: '1898-09-02',
  domain: 'land',
  mover: 'Britain',
  summary:
    'After the fight at Atbara in April 1898, the British and Egyptian army marched up the Nile and defeated the Khalifa’s army at Omdurman on 2 September.',
  waypoints: [
    { name: 'Atbara', lat: 17.690719, lng: 33.98073 },
    { name: 'Omdurman', lat: 15.6445536, lng: 32.4777311 },
  ],
  sources: [
    {
      "url": "https://www.britishbattles.com/egypt-and-sudan/battle-of-omdurman/",
      "publisher": "British Battles"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Omdurman",
      "publisher": "Wikipedia"
    }
  ],
};

const alma1854Place: EraLine = {
  id: 'alma_1854_place',
  name: 'The Alma and Sevastopol',
  from: '1854-09-20',
  to: '1854-09-20',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 20 September 1854 the British and French defeated Prince Menshikov’s Russian army at the Alma, north of Sevastopol.',
  waypoints: [
    { name: 'Alma', lat: 44.8283614, lng: 33.9533953 },
    { name: 'Sevastopol', lat: 44.6054434, lng: 33.5220842 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Alma', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/crimean-war/battle-of-the-alma/', publisher: 'British Battles' },
  ],
};

const colenso1899Place: EraLine = {
  id: 'colenso_1899_place',
  name: 'Colenso and Ladysmith',
  from: '1899-12-15',
  to: '1899-12-15',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 15 December 1899 Botha’s Boers defeated Sir Redvers Buller’s British army at Colenso, on the road to Ladysmith.',
  waypoints: [
    { name: 'Colenso', lat: -28.740278, lng: 29.825 },
    { name: 'Ladysmith', lat: -28.5580181, lng: 29.7816868 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Colenso', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-boer-war/battle-of-colenso/', publisher: 'British Battles' },
  ],
};

const leipzig1813Place: EraLine = {
  id: 'leipzig_1813_place',
  name: 'Berlin to Leipzig',
  from: '1813-10',
  to: '1813-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Austria',
  summary: 'After a failed French attempt on Berlin, the coalition decisively defeated Napoleon’s army at Leipzig in October 1813.',
  waypoints: [
    { name: 'Berlin', lat: 52.5173885, lng: 13.3951309 },
    { name: 'Leipzig', lat: 51.3406321, lng: 12.3747329 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leipzig', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/battle-of-leipzig', publisher: 'History.com' },
  ],
};

const ulundi1879Place: EraLine = {
  id: 'ulundi_1879_place',
  name: 'Kambula to Ulundi',
  from: '1879-03-29',
  to: '1879-07-04',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'After the fight at Kambula, British columns marched on Ulundi, where Lord Chelmsford’s army defeated the Zulu army on 4 July 1879.',
  waypoints: [
    { name: 'Kambula', lat: -27.6930140, lng: 30.6720635 },
    { name: 'Ulundi', lat: -28.2919443, lng: 31.4294444 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ulundi', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/zulu-war/battle-of-ulundi/', publisher: 'British Battles' },
  ],
};

export const borodinoMoscow1812: EraLine = {
  id: 'borodino_moscow_1812',
  name: 'Borodino to Moscow',
  from: '1812-09-07',
  to: '1812-09',
  domain: 'land',
  mover: 'France',
  summary: 'On 7 September 1812 the armies fought at Borodino. Kutuzov’s army then left the field, and the French occupied Moscow.',
  waypoints: [
    { name: 'Borodino', lat: 55.5280334, lng: 35.8198885 },
    { name: 'Moscow', lat: 55.7505412, lng: 37.6174782 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Borodino",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Battle_of_Borodino",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const borodinoMoscow1812Links: EraLink[] = [
  { lineId: 'borodino_moscow_1812', eventId: 'borodino_1812', at: 0 },
  { lineId: 'borodino_moscow_1812', eventId: 'borodino_1812', at: 1 },
];

export const austerlitz1805Place: EraLine = {
  id: 'austerlitz_1805_place',
  name: 'Austerlitz and Brno',
  from: '1805-12-02',
  to: '1805-12-02',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 2 December 1805 the French army defeated an Austro-Russian army at Austerlitz, south-east of Brno.',
  waypoints: [
    { name: 'Austerlitz', lat: 49.1535759, lng: 16.8763606 },
    { name: 'Brno', lat: 49.1922443, lng: 16.6113382 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Austerlitz',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.napoleon.org/en/history-of-the-two-empires/articles/the-battle-of-austerlitz/',
      publisher: 'Fondation Napoléon',
    },
  ],
};

export const austerlitz1805Links: EraLink[] = [
  { lineId: 'austerlitz_1805_place', eventId: 'austerlitz_1805', at: 0 },
  { lineId: 'austerlitz_1805_place', eventId: 'austerlitz_1805', at: 1 },
];

export const portArthur1904Place: EraLine = {
  id: 'port_arthur_1904_place',
  name: 'Port Arthur to Mukden',
  from: '1904',
  to: '1905-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'Japan',
  summary: 'In 1904 Japan attacked the Russian fleet at Port Arthur, and in 1905 Japanese armies fought the Russians at Mukden.',
  waypoints: [
    { name: 'Port Arthur', lat: 38.8509468, lng: 121.2568005 },
    { name: 'Shenyang', lat: 41.8026095, lng: 123.4279105 },
  ],
  sources: [
    {
      "url": "https://www.history.com/articles/russo-japanese-war",
      "publisher": "History.com"
    },
    {
      "url": "https://history.state.gov/milestones/1899-1913/portsmouth-treaty",
      "publisher": "Office of the Historian"
    }
  ],
};

export const portArthur1904Links: EraLink[] = [
  { lineId: 'port_arthur_1904_place', eventId: 'port_arthur_1904', at: 0 },
  { lineId: 'port_arthur_1904_place', eventId: 'port_arthur_1904', at: 1 },
];

export const kandaharMaiwand1880: EraLine = {
  id: 'kandahar_maiwand_1880',
  name: 'Kandahar to Maiwand',
  from: '1880-07',
  to: '1880-07-27',
  domain: 'land',
  mover: 'Britain',
  summary:
    'Brigadier General Burrows’ brigade was detached from Kandahar in July 1880 to meet Ayub Khan’s advancing army, and was broken at the village of Maiwand on 27 July.',
  waypoints: [
    { name: 'Kandahar', lat: 31.6205738, lng: 65.7157573 },
    { name: 'Maiwand', lat: 31.5836300, lng: 64.9933250 },
  ],
  sources: [
    {
      "url": "https://www.britishbattles.com/second-afghan-war/battle-of-maiwand/",
      "publisher": "British Battles"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Maiwand",
      "publisher": "Wikipedia"
    }
  ],
};

export const maiwand1880Links: EraLink[] = [
  { lineId: 'kandahar_maiwand_1880', eventId: 'maiwand_1880', at: 1 },
];

export const pyramids1798Place: EraLine = {
  id: 'pyramids_1798_place',
  name: 'Embabeh and Cairo',
  from: '1798-07-21',
  to: '1798-07-21',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 21 July 1798 French squares held near Embabeh, and the village was stormed about four miles from Cairo.',
  waypoints: [
    { name: 'Embabeh', lat: 30.0885120, lng: 31.2159270 },
    { name: 'Cairo', lat: 30.0443879, lng: 31.2357257 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Pyramids",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Battle_of_the_Pyramids",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const pyramids1798Links: EraLink[] = [
  { lineId: 'pyramids_1798_place', eventId: 'pyramids_1798', at: 0 },
  { lineId: 'pyramids_1798_place', eventId: 'pyramids_1798', at: 1 },
];

export const assaye1803Place: EraLine = {
  id: 'assaye_1803_place',
  name: 'Assaye',
  from: '1803-03',
  to: '1803-09-23',
  domain: 'land',
  mover: 'Britain',
  summary:
    'Wellesley marched on Poona in March 1803, took the fort at Ahmednagar in August, and on 23 September 1803 defeated a Maratha army at Assaye.',
  waypoints: [
    { name: 'Poona', lat: 18.5213738, lng: 73.8545071 },
    { name: 'Ahmednagar', lat: 19.0929520, lng: 74.7493451 },
    { name: 'Assaye', lat: 20.2468877, lng: 75.8884156 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Assaye",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/second-mahratta-war/battle-of-assaye/",
      "publisher": "British Battles"
    }
  ],
};

export const assaye1803Links: EraLink[] = [
  { lineId: 'assaye_1803_place', eventId: 'assaye_1803', at: 2 },
];

export const balaclava1854Place: EraLine = {
  id: 'balaclava_1854_place',
  name: 'Balaclava and Sevastopol',
  from: '1854-10-25',
  to: '1854-10-25',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 25 October 1854 Lord Cardigan’s Light Brigade and James Scarlett’s Heavy Brigade charged at Balaclava, during the siege of Sevastopol.',
  waypoints: [
    { name: 'Balaclava', lat: 44.5121316, lng: 33.5990374 },
    { name: 'Sevastopol', lat: 44.6054434, lng: 33.5220842 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Balaclava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/crimean-war/battle-of-balaclava/",
      "publisher": "British Battles"
    }
  ],
};

export const balaclava1854Links: EraLink[] = [
  { lineId: 'balaclava_1854_place', eventId: 'balaclava_1854', at: 0 },
  { lineId: 'balaclava_1854_place', eventId: 'balaclava_1854', at: 1 },
];

export const adwa1896Place: EraLine = {
  id: 'adwa_1896_place',
  name: 'Massawa to Adwa',
  from: '1896-03-01',
  to: '1896-03-01',
  domain: 'land',
  routeKind: 'march',
  mover: 'Ethiopia',
  summary: 'Italy’s army depended on the Red Sea port of Massawa, and on 1 March 1896 Menelik’s Ethiopians defeated Baratieri’s troops at Adwa.',
  waypoints: [
    { name: 'Massawa', lat: 15.6031828, lng: 39.4636974 },
    { name: 'Adwa', lat: 14.1670675, lng: 38.8911617 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Adwa",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/battle-adwa-ethiopia-africa-colonization",
      "publisher": "History.com"
    }
  ],
};

export const adwa1896Links: EraLink[] = [
  { lineId: 'adwa_1896_place', eventId: 'adwa_1896', at: 0 },
  { lineId: 'adwa_1896_place', eventId: 'adwa_1896', at: 1 },
];

export const fortSumter1861: EraEvent = {
  "id": "fort_sumter_1861",
  "date": "1861-04-12",
  "precision": "day",
  "title": "Battle of Fort Sumter",
  "kind": "battle",
  "fronts": [
    "americas"
  ],
  "countries": [
    "United States",
    "Confederacy"
  ],
  "figures": [
    "robert_anderson",
    "p_g_t_beauregard"
  ],
  "note": "Wikipedia dates the bombardment 12 to 13 April 1861 at Fort Sumter near Charleston, names Robert Anderson and P. G. T. Beauregard, gives a garrison of 85, and calls the surrender the beginning of the American Civil War. History.com says Major Anderson occupied the fort in December 1860, ties the bombardment of 12 April to Lincoln’s plan to resupply it, and says Anderson and 86 soldiers surrendered on 13 April after 34 hours of artillery fire.",
  "mapNote": "Fort Sumter stands on an island in Charleston Harbour, South Carolina, where Confederate guns opened on the United States garrison on 12 April 1861.",
  "levels": {
    primary: {
      cause: "After South Carolina left the Union, Major Robert Anderson kept a United States garrison inside Fort Sumter, in Charleston Harbour.",
      what: "On 12 April 1861 Confederate General P. G. T. Beauregard bombarded the fort, and on 13 April Anderson’s men surrendered.",
      consequence: "The Confederacy took the harbour fort, and the bombardment opened the American Civil War.",
    },
    secondary: {
      cause: "South Carolina passed an ordinance of secession on 20 December 1860, soon after Abraham Lincoln’s election. Further Southern ordinances followed, and a provisional Confederate government gathered at Montgomery. Anderson’s garrison in Fort Sumter was the remaining United States post in Charleston.",
      what: "Beauregard commanded the Confederate troops around the harbour. On 12 April 1861 his batteries opened on the island fort. The cannonade ran on until 13 April, when Anderson surrendered the garrison and the Confederacy occupied the work.",
      consequence: "Writers treated that surrender as the start of the American Civil War. Confederate soldiers held Fort Sumter for nearly four years, through later Union bombardments, until they left it as Sherman closed on Charleston in February 1865.",
    },
    university: {
      cause: "The crisis was constitutional before it was tactical. Lincoln’s election prompted South Carolina’s secession ordinance on 20 December 1860, then a run of further ordinances and a provisional capital at Montgomery. A peace conference in Washington failed. Anderson had occupied the fort in December, and the harbour standoff tested whether a seceded state could evict a United States garrison from a federal work. The decision to resupply him turned that standoff into a countdown.",
      what: "The engagement of 12 to 13 April 1861 was an artillery siege of an island fort at the mouth of Charleston Harbour. Beauregard’s batteries fired on Anderson’s command until the garrison surrendered on the second day. No storming party had to cross to the island. The result was a Confederate victory and the loss of the last federal fort in the harbour, which contemporary writers treated as the first shot of the Civil War.",
      consequence: "Holding the brick fort did not decide the wider war. Confederate troops kept it through later bombardments and abandoned the work only as Sherman’s campaign reached Charleston in February 1865. April 1861 mattered because a quarrel over federal property had become open war between the United States and the Confederate States. Currier and Ives fixed the cannonade in a popular print, and the fort’s name became shorthand for that opening.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Fort_Sumter",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/topics/american-civil-war/fort-sumter",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "A union officer kept a small post on a sea isle. It stood in the coastal state.",
    what: "Rebel guns pounded the post. Next morning the officer gave it up.",
    consequence: "Those shots and the handover started the great domestic quarrel.",
  },
};

export const appomattox1865: EraEvent = {
  "id": "appomattox_1865",
  "date": "1865-04-09",
  "precision": "day",
  "title": "Surrender at Appomattox Court House",
  "kind": "battle",
  "fronts": [
    "americas"
  ],
  "countries": [
    "United States",
    "Confederacy"
  ],
  "figures": [
    "robert_e_lee",
    "ulysses_s_grant"
  ],
  "note": "Wikipedia heads the action as a crucial battle at the conclusion of the American Civil War, dates Lee’s surrender to Grant on 9 April 1865 at Appomattox Court House in Virginia, and describes Sheridan’s cavalry on a ridge south-west of the village. History.com says that in the village that day Lee surrendered 28,000 Confederate troops to Grant, effectively ending the American Civil War.",
  "mapNote": "Lee left Richmond and retreated to Appomattox Court House, where he surrendered to Grant on 9 April 1865.",
  "levels": {
    primary: {
      cause: "By April 1865 Union armies had pressed Robert E. Lee’s Confederate army back to the Virginia village of Appomattox Court House.",
      what: "On 9 April 1865 Lee surrendered that army to Union General Ulysses S. Grant in the village.",
      consequence: "The surrender ended Lee’s campaign. His Army of Northern Virginia did not fight on from Appomattox.",
    },
    secondary: {
      cause: "Lee’s retreat and Grant’s pursuit filled the opening days of April 1865. Union infantry of the Army of the Potomac closed in, with the Army of the Shenandoah and the Army of the James in the same net. Philip Sheridan posted cavalry on a low ridge south-west of the courthouse village.",
      what: "At dawn on 9 April the Confederate Second Corps under John B. Gordon was still trying to open a road. That day Grant accepted Lee’s surrender in Appomattox Court House. George G. Meade and Edward O. C. Ord were among the Union officers, and James Longstreet was among the Confederate commanders who gave up with Lee.",
      consequence: "The Union victory closed the Appomattox campaign and took the Army of Northern Virginia out of the war. The day is remembered as the conclusion of the American Civil War because the Confederacy’s main eastern army had laid down its arms.",
    },
    university: {
      cause: "Operationally the surrender was the last act of a pursuit, not a new invasion. From 2 to 9 April Grant’s columns followed Lee west across Virginia. Sheridan’s three cavalry divisions deployed south-west of Appomattox Court House, with the Fifth Corps of the Army of the Potomac close behind. A county village, not a fortified capital, was where the escape road closed.",
      what: "Dawn on 9 April still found Gordon’s Second Corps in motion. By the meeting with Grant, the Confederate party included Gordon, James Longstreet and Henry L. Benning, all of whom surrendered with the Army of Northern Virginia. Grant’s senior circle included Meade, Sheridan and Ord. The familiar print shows Grant, commanding general of the Union army, receiving the Confederate general-in-chief.",
      consequence: "The village meeting finished the Appomattox campaign and removed Lee’s army from the field. Writers treat 9 April 1865 as the conclusion of the Civil War because that army was the Confederacy’s principal force in the East. Richmond had already been abandoned. The courthouse, rather than the old capital, became the place name attached to the laying down of arms.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Appomattox_Court_House",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/april-9/robert-e-lee-surrenders",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "By early spring a rebel commander was pushed onward. He reached a tiny courthouse hamlet.",
    what: "He yielded that host to the national chief inside the hamlet.",
    consequence: "Yielding there finished his march. That host never clashed again.",
  },
};

export const concon1891: EraEvent = {
  "id": "concon_1891",
  "date": "1891-08-21",
  "precision": "day",
  "title": "Battle of Concón",
  "kind": "battle",
  "fronts": [
    "americas"
  ],
  "countries": [
    "Chile"
  ],
  "figures": [
    "jose_manuel_balmaceda",
    "emil_korner"
  ],
  "note": "Wikipedia describes the Chilean Civil War of 1891 between Congress and President José Manuel Balmaceda, names Estanislao del Canto and Emil Körner among the congressional commanders, and says the army landed at Quintero on 10 August and marched to Concón, where the Balmacedists were entrenched. Encyclopedia.com dates the congressional victory at Concón to 21 August 1891, credits Mannlicher rifles and better leadership, and records a second victory at Placilla a week later.",
  "mapNote": "Concón lies on the Chilean coast near Valparaíso, where congressional forces defeated President Balmaceda’s army on 21 August 1891.",
  "levels": {
    primary: {
      cause: "In 1891 a civil war in Chile set Congress against President José Manuel Balmaceda.",
      what: "On 21 August 1891 congressional forces defeated Balmaceda’s army at Concón, near Valparaíso.",
      consequence: "The defeat at Concón was a congressional victory over the president’s army in that civil war.",
    },
    secondary: {
      cause: "Balmaceda, president since 1886, tried to govern past a Congress that wanted a share of patronage and of the budget. When Congress refused the 1891 estimates unless he changed his cabinet, he said he would reuse the 1890 authorisation. A congressional faction rebelled, won the navy, and made the nitrate port of Iquique its seat.",
      what: "In mid-August the rebels sailed south from Iquique and on 10 August landed at Quintero, north of Valparaíso. They marched to Concón, where Balmaceda’s troops were entrenched. On 21 August the congressionalists, better led and armed with quicker-firing Mannlicher rifles, defeated that army.",
      consequence: "The president’s army lost at Concón, and a week later the congressionalists won again at Placilla. Valparaíso suffered looting after the victory, and the civil war moved on towards Santiago and the collapse of Balmaceda’s government.",
    },
    university: {
      cause: "The war of 1891 is the break between Balmaceda’s personal government and the parliamentary period that followed his fall. Congress refused his budget and then deposed him. The navy carried the congressional revolt to the nitrate north and to Iquique, while most of the army stayed with the president. That split, ships against battalions, shaped the southern campaign of which Concón was the first great shock.",
      what: "The congressional army came by sea from Iquique, landed at Quintero on 10 August, and marched to Concón, where Balmaceda’s soldiers waited in entrenchments within reach of Valparaíso. On 21 August that entrenched army was defeated. The congressionalists are credited with firmer leadership and with Mannlicher rifles, a quicker-firing weapon than the government infantry carried. The landing so near a major port, rather than a long inland approach, made Concón the opening decisive battle of the war in the south.",
      consequence: "Concón did not end the civil war by itself. Placilla followed a week later, another congressional victory. Valparaíso, spared a pitched battle of its own, still suffered damage and death in the looting that came with the win. Santiago was then declared an open city and placed under Manuel Baquedano. Balmaceda’s suicide and the start of the parliamentary period close the political story, after the army beaten at Concón had already been broken.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Chilean_Civil_War_of_1891",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/revolution-1891",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "Lawmakers and the country’s leader were quarrelling at home.",
    what: "Beside the port, the lawmakers’ fighters beat the leader’s men.",
    consequence: "That beating was a win for the lawmakers in the quarrel.",
  },
};

export const robertAnderson: EraFigure = {
  "id": "robert_anderson",
  "name": "Robert Anderson",
  "role": "commander",
  "country": "United States",
  "allegiance": "United States",
  "note": "One account calls him a major of the United States Army who moved his command from Fort Moultrie to Fort Sumter. The other calls him U.S. Major Robert Anderson and prints 86 soldiers at the surrender. The strength is not repeated.",
  "bio": {
    "primary": "Major Robert Anderson commanded the United States garrison at Fort Sumter and surrendered the fort on 13 April 1861 after it was bombarded.",
    "secondary": "Robert Anderson was the United States officer at Fort Sumter, the island fort in Charleston Harbour, when the crisis of April 1861 broke. He held the rank of major. Confederate guns under P. G. T. Beauregard opened on 12 April. On 13 April Anderson’s garrison surrendered the fort. One account adds a move from an older work nearby and a failed attempt to bring supplies. The other prints a count of his men. Those extras are not the life. His place is the command of the garrison that surrendered Fort Sumter.",
    "university": "Anderson enters both narratives of Fort Sumter as Major Robert Anderson, the United States officer whose garrison held the island fort in Charleston Harbour. One says he shifted a small command onto that fort before the crisis and that the post controlled the harbour entrance. The other says he occupied it in December 1860 and that he and his soldiers surrendered it on 13 April 1861, after Confederate General P. G. T. Beauregard had bombarded the work from 12 April. A strength, a count of hours, and a salute as the flag came down are not in both wordings, so they are omitted. Beauregard is the Confederate general opposite him in each account of the bombardment. The life they share is Anderson’s command of the United States garrison that surrendered Fort Sumter on 13 April 1861."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Fort_Sumter",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/topics/american-civil-war/fort-sumter",
      "publisher": "History.com"
    }
  ]
};

export const pgtBeauregard: EraFigure = {
  "id": "p_g_t_beauregard",
  "name": "P. G. T. Beauregard",
  "role": "commander",
  "country": "Confederacy",
  "allegiance": "Confederacy",
  "note": "One account calls him the first general officer of the Confederate States Army and places him in command at Charleston. The other calls him Confederate General P.G.T. Beauregard and says he bombarded Fort Sumter on 12 April 1861. The first-officer title is not repeated.",
  "bio": {
    "primary": "P. G. T. Beauregard was the Confederate general whose guns bombarded Fort Sumter on 12 April 1861, until the United States garrison surrendered the next day.",
    "secondary": "P. G. T. Beauregard commanded the Confederate forces at Charleston when the United States still held Fort Sumter. He was a general. On 12 April 1861 his batteries bombarded the island fort. Major Robert Anderson’s garrison surrendered on 13 April. One account adds that he was the first general officer of the new Confederate army and that he had once been close to Anderson. The other does not print that earlier tie. The life keeps his command of the bombardment at Fort Sumter.",
    "university": "Both longer pages put Beauregard over the Charleston artillery that fired on the island work. A battle write-up styles him the earliest general of the new Southern army and says he directed cannon around the harbour. A magazine piece says Confederate General P.G.T. Beauregard opened fire on 12 April 1861, and that the defenders quit the work on the 13th. The earliest-general label, and a former closeness to the Union major, appear on one page only. That Union major is Robert Anderson. Remembered here is Beauregard’s direction of the April cannonade, which closed when the defenders handed over the island work the following day."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Fort_Sumter",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/topics/american-civil-war/fort-sumter",
      "publisher": "History.com"
    }
  ]
};

export const ulyssesSGrant: EraFigure = {
  "id": "ulysses_s_grant",
  "name": "Ulysses S. Grant",
  "role": "commander",
  "country": "United States",
  "allegiance": "United States",
  "note": "One account calls him commanding general of the United States Army. The other calls him Union General Ulysses S. Grant and prints 28,000 Confederate troops at the surrender. The troop count is not repeated. Robert E. Lee already has a life.",
  "story": "The northern commander accepted Lee’s capitulation on 9 April 1865. Appomattox provided the village.",
  "bio": {
    "primary": "Ulysses S. Grant was the Union general who received Robert E. Lee’s surrender at the village of Appomattox Court House on 9 April 1865.",
    "secondary": "Ulysses S. Grant commanded the Union army that brought Robert E. Lee to bay in Virginia in April 1865. The meeting came at the village of Appomattox Court House. On 9 April Lee surrendered his army to Grant. One account styles Grant commanding general of the United States Army. The other says Union general and prints a strength for Lee’s men. The rank’s longer title and the number are not both required. His life here is the receipt of Lee’s surrender at that village.",
    "university": "Grant is the Union officer both narratives name as the man who received Robert E. Lee’s surrender on 9 April 1865 at the village of Appomattox Court House in Virginia. One calls him Ulysses S. Grant, commanding general of the United States Army, and says Lee’s army surrendered to the Union army under him after a last attempt to break out failed. The other calls him Union General Ulysses S. Grant and says Lee surrendered to him in the village that day. A Confederate total beside that sentence, and a claim that the whole war ended on the spot, are not in both, so they are omitted. What both support is Grant’s command of the Union army at Appomattox Court House and his receipt of Lee’s surrender on 9 April 1865."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Appomattox_Court_House",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/this-day-in-history/april-9/robert-e-lee-surrenders",
      "publisher": "History.com"
    }
  ]
};

export const joseManuelBalmaceda: EraFigure = {
  "id": "jose_manuel_balmaceda",
  "name": "José Manuel Balmaceda",
  "role": "president",
  "country": "Chile",
  "allegiance": "Chile",
  "note": "One account calls him president and dates the war from 16 January to 18 September 1891. The other calls him chief executive from 1886 and president in the budget crisis. His death in September is told in both and is not the Concón day.",
  "bio": {
    "primary": "José Manuel Balmaceda was president of Chile in the 1891 civil war, and his army was defeated at Concón on 21 August.",
    "secondary": "José Manuel Balmaceda was president of Chile when Congress broke with him in 1891 and the quarrel became a civil war. His army met the congressional forces at Concón. On 21 August 1891 those forces defeated Balmaceda’s army. One account calls him chief executive as well as president and follows him to September. The other dates the whole war into that month. The September end is not this life’s battle. His place is the president whose army lost at Concón.",
    "university": "Balmaceda is the Chilean president both narratives set against Congress in the civil war of 1891. One says forces supporting the president, José Manuel Balmaceda, fought forces supporting Congress, and that his troops were defeated at Concón on 21 August. The other says José Manuel Balmaceda became chief executive in 1886, calls him the president in the crisis with Congress, and says congressionalist forces defeated his army first at the battle of Concón on 21 August 1891. A death after the term ended, and a later change in how Chile was governed, are sequels and are not the command recorded here. Printed losses at Concón do not match a second account and are omitted. The life they share is President José Manuel Balmaceda’s place at the head of the army beaten at Concón on 21 August 1891."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Chilean_Civil_War_of_1891",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/revolution-1891",
      "publisher": "Encyclopedia.com"
    }
  ]
};

export const emilKorner: EraFigure = {
  "id": "emil_korner",
  "name": "Emil Körner",
  "role": "commander",
  "country": "Chile",
  "allegiance": "Congress",
  "note": "One account calls him an ex-Prussian officer and chief of staff, with Estanislao del Canto as commander-in-chief. The other calls him a German-born military adviser and says rebel forces landed north of Valparaíso under his direction. The ranks are not merged.",
  "bio": {
    "primary": "Emil Körner was a military leader of the congressional forces in Chile’s 1891 civil war, which defeated President Balmaceda’s army at Concón on 21 August.",
    "secondary": "Emil Körner stood with the congressional side in Chile’s civil war of 1891, against President José Manuel Balmaceda. Those congressional forces defeated Balmaceda’s army at Concón on 21 August. One account makes Körner chief of staff of the army that sailed south. The other says the landing north of Valparaíso was under his direction and calls him a military adviser. The two offices are not the same title, so neither is adopted as a rank. His life is the congressional leadership that reached Concón and won there.",
    "university": "The two pages on Chile in 1891 both place Emil Körner with the troops raised for Congress. A war article makes this former Prussian officer the staff chief who drilled those troops before they met the presidential soldiers at Concón on 21 August. A reference article lists him among officers who changed sides, calls him a German-born adviser, and has the rebels come ashore north of Valparaíso under him, ahead of the victory over Balmaceda’s soldiers there on 21 August 1891. Staff chief and adviser are different posts, so no single rank is stored. Loss tables for the fight are likewise unshared. What the pages agree is Körner’s part with the congressional troops that beat the presidential army at Concón that August day."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Chilean_Civil_War_of_1891",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/revolution-1891",
      "publisher": "Encyclopedia.com"
    }
  ]
};


export const fortSumter1861Place: EraLine = {
  id: 'fort_sumter_1861_place',
  name: 'Fort Sumter and Charleston',
  from: '1861-04-12',
  to: '1861-04-12',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Confederacy',
  summary: 'On 12 April 1861 P. G. T. Beauregard’s Confederate guns bombarded Fort Sumter in Charleston Harbour, and Major Robert Anderson’s garrison surrendered the next day.',
  waypoints: [
    { name: 'Fort Sumter', lat: 32.7520978, lng: -79.8750861 },
    { name: 'Charleston', lat: 32.8210095, lng: -79.9561147 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Fort_Sumter",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/topics/american-civil-war/fort-sumter",
      "publisher": "History.com"
    }
  ],
};

export const fortSumter1861Links: EraLink[] = [
  { lineId: 'fort_sumter_1861_place', eventId: 'fort_sumter_1861', at: 0 },
  { lineId: 'fort_sumter_1861_place', eventId: 'fort_sumter_1861', at: 1 },
];

export const appomattox1865Place: EraLine = {
  id: 'appomattox_1865_place',
  name: 'Richmond to Appomattox',
  from: '1865-04-09',
  to: '1865-04-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'United States',
  summary: 'In April 1865 Robert E. Lee left Richmond and surrendered his Confederate army to Ulysses S. Grant at Appomattox Court House.',
  waypoints: [
    { name: 'Richmond', lat: 37.5385087, lng: -77.4342800 },
    { name: 'Appomattox Court House', lat: 37.3816997, lng: -78.7972504 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Appomattox_Court_House",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/this-day-in-history/april-9/robert-e-lee-surrenders",
      "publisher": "History.com"
    }
  ],
};

export const appomattox1865Links: EraLink[] = [
  { lineId: 'appomattox_1865_place', eventId: 'appomattox_1865', at: 0 },
  { lineId: 'appomattox_1865_place', eventId: 'appomattox_1865', at: 1 },
];

export const concon1891Place: EraLine = {
  id: 'concon_1891_place',
  name: 'Concón and Valparaíso',
  from: '1891-08-21',
  to: '1891-08-21',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Congress',
  summary: 'On 21 August 1891 congressional forces defeated President José Manuel Balmaceda’s army at Concón, north of Valparaíso, during Chile’s civil war.',
  waypoints: [
    { name: 'Concón', lat: -32.9220036, lng: -71.5159565 },
    { name: 'Valparaíso', lat: -33.0458456, lng: -71.6196749 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Chilean_Civil_War_of_1891",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/revolution-1891",
      "publisher": "Encyclopedia.com"
    }
  ],
};

export const concon1891Links: EraLink[] = [
  { lineId: 'concon_1891_place', eventId: 'concon_1891', at: 0 },
  { lineId: 'concon_1891_place', eventId: 'concon_1891', at: 1 },
];

export const valmy1792: EraEvent = {
  id: 'valmy_1792',
  date: '1792-09-20',
  precision: 'day',
  title: 'Battle of Valmy',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France'],
  figures: [],
  note: "Encyclopaedia Britannica calls the day a minor skirmish on 20 September 1792 that still halted Brunswick’s march on Paris after Longwy and Verdun, and it describes a long-range artillery duel between Dumouriez, Kellermann and the Prussians. The French record adds the name Cannonade of Valmy, sites the ground between Sainte-Menehould and Valmy, gives strengths near 36,000 and 34,000 with losses around 300 and 200, and states that the Republic was proclaimed the next day.",
  mapNote: 'Brunswick’s army took Longwy and Verdun in August 1792 and marched on Paris; French guns stopped it at the village of Valmy on 20 September.',
  levels: {
    primary: {
      cause: "The Duke of Brunswick brought a Prussian force to undo revolutionary rule and put a monarch back in the capital.",
      what: "Two French generals held their ground on 20 September while gunners traded shot and the attackers failed to pass.",
      consequence: "No path to Paris opened that day, and the young republic lived through its first foreign crisis.",
    },
    secondary: {
      cause: "In the War of the First Coalition, Charles William Ferdinand advanced across Champagne. Seizing frontier posts was only a start. His object was Bourbon restoration in the city, before new politics could harden into lasting institutions.",
      what: "Between Sainte-Menehould and the village, Kellermann’s gun line and Dumouriez’s foot fought a long artillery duel. Prussian assaults never carried the position. Memory treats the hours as a cannonade rather than a charge of bayonets.",
      consequence: "Ferdinand’s columns turned aside from their political target. What mattered was survival of the revolutionary state, not a pile of captured pieces. The coalition’s opening thrust at the capital had failed.",
    },
    university: {
      cause: "Students of the revolutionary wars read this 1792 meeting as a trial of a half-rebuilt national service against trained German professionals sent to reverse the political rupture of 1789. Studies that follow the army from Yorktown stress drill, mass and field artillery in place of courtly habits of command. Marie-Cécile Thoral’s arc from this field to Waterloo sets the day at the start of a generation of French war, not as a private episode in Champagne. The stake was blunt. If invaders reached the seat of government, the experiment could be shut from outside.",
      what: "Fighting on 20 September took the name Cannonade because the decision came from guns, not from a completed bayonet assault. Crews kept their pieces working and the foot did not bolt under counter-battery fire. Brunswick, whose standing lay in siegecraft and careful manoeuvre, could not turn professional habit into a rupture. Later judgement still splits between a minor exchange of shot and the first large success of the revolutionary army. The tactical picture is an artillery standoff on open ground.",
      consequence: "Whatever modest butcher’s bill was afterwards attached to the hours of fire, the march on the seat of government ended. Political confidence returned quickly enough for a republic to be announced the following day, a sequence French chronologies stress and others leave implicit when they say only that the Revolution was saved. The coalition did not enter the capital in the autumn of 1792. Memory inflated a short cannonade into a founding myth, yet the operational outcome is plain: the invasion stalled and the new regime kept the state.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Valmy",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Valmy",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Prussian troops marched into eastern France. They hoped to restore the king.",
    what: "On 20 September 1792 French cannon stopped that army at Valmy.",
    consequence: "The road to Paris stayed shut. The Revolution was not overthrown.",
  },
};

export const nile1798: EraEvent = {
  id: 'nile_1798',
  date: '1798-08-01',
  precision: 'day',
  title: 'Battle of the Nile',
  kind: 'battle',
  fronts: ['mediterranean'],
  countries: ['Egypt', 'France', 'Britain'],
  figures: [],
  note: "British Battles dates Nelson’s attack to 1 August 1798 in Aboukir Bay east of Alexandria, records that L’Orient blew up at 10pm, and says firing ended at 3pm on 2 August, with one ship sunk, two burnt and nine captured from thirteen of the line and four frigates. It also notes the passage from France, empty water casks, and a crowded Alexandria. The wider order of battle dates the fighting 1–3 August, marks Nelson wounded and Brueys killed, and gives British losses as 218 killed and 677 wounded against French killed or wounded of 2,000–5,000 and thousands of prisoners.",
  mapNote: 'Brueys anchored his fleet in Aboukir Bay, northeast of Alexandria, where Nelson attacked it on 1 August 1798.',
  levels: {
    primary: {
      cause: "Napoleon’s expedition had reached the Egyptian coast, and the Royal Navy was still searching for the squadron that had escorted it.",
      what: "On 1 August 1798 Nelson found Brueys at anchor east of Alexandria and attacked without delay.",
      consequence: "Most of the enemy battle line was taken or destroyed, so the troops left on shore lost their seagoing support.",
    },
    secondary: {
      cause: "After the voyage from France, transports packed Alexandria’s harbour, so Admiral Brueys d’Aigalliers had no berth there for his ships of the line. He lay in a shallow crescent at Aboukir, short of drinking water and stores, with crews unready for a sudden fight.",
      what: "Rear Admiral Sir Horatio Nelson came in on the evening of 1 August. Night gunnery tore the anchored formation apart. The flagship L’Orient exploded, and shots continued in the roadstead until mid-afternoon next day.",
      consequence: "Britain captured or burned the covering squadron. A landing party from HMS Swiftsure later removed or destroyed the cannon of Aboukir fort. The expedition’s soldiers stayed in Egypt without a fleet to feed or extract them.",
    },
    university: {
      cause: "The Mediterranean enterprise of 1798 yoked an amphibious gamble to a squadron that had to convoy an army and then live in a hostile roadstead. Logistics shaped the mooring. Weeks afloat had emptied water casks. Alexandria could not hold men-of-war beside the transports. An anchored line in shoal water gave up mobility for a flank thought to be secure against the sand. That choice set the terms of the night Nelson was about to force.",
      what: "Published clocks do not match. Some orders of battle run from 1 to 3 August. Others place the crisis on the night of 1 August and the last shots at 3pm on 2 August. The roadstead itself is shared: Aboukir, east of Alexandria. Nelson was wounded in the action. Brueys was killed. The explosion of L’Orient became the emblem of the night. Loss tables diverge as well. British dead are stated as 218, with 677 wounded. French killed and wounded are set between 2,000 and 5,000, beside several thousand prisoners. A hull count of the same squadron speaks of thirteen of the line and four frigates, one sunk, two burnt and nine taken.",
      consequence: "Elimination of the escort did not occupy Egypt, but it isolated the expedition. No French battle squadron remained to resupply, reinforce or embark the army. Command of that stretch of coast also narrowed any further move from the delta into the eastern Mediterranean. Nelson’s European fame after the bay rested on annihilation of a fleet at anchor, not on a march inland.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Nile",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/french-revolutionary-wars/battle-of-the-nile/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "French warships brought soldiers to Egypt. Nelson was hunting them.",
    what: "On 1 August 1798 he struck their fleet in Aboukir Bay.",
    consequence: "The French ships were lost. The army ashore had no fleet.",
  },
};

export const valmy1792March: EraLine = {
  id: 'valmy_1792_march',
  name: 'Brunswick’s march on Paris',
  from: '1792-08',
  to: '1792-09-20',
  domain: 'land',
  mover: 'Prussian army',
  summary: 'In August 1792 a Prussian army under the Duke of Brunswick captured Longwy and Verdun and marched on Paris, until French guns stopped it at Valmy on 20 September.',
  waypoints: [
    { name: 'Longwy', lat: 49.5145564, lng: 5.7679082 },
    { name: 'Verdun', lat: 49.1589278, lng: 5.3867277 },
    { name: 'Valmy', lat: 49.0849683, lng: 4.773982 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Valmy',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Valmy',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const valmy1792Links: EraLink[] = [
  { lineId: 'valmy_1792_march', eventId: 'valmy_1792', at: 2 },
];

export const nile1798Place: EraLine = {
  id: 'nile_1798_place',
  name: 'Alexandria to Aboukir Bay',
  from: '1798-08-01',
  to: '1798-08-01',
  domain: 'sea',
  routeKind: 'march',
  mover: 'French fleet',
  summary: 'On 1 August 1798 Nelson found the French fleet anchored in Aboukir Bay, northeast of Alexandria, and attacked it at once.',
  waypoints: [
    { name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 },
    { name: 'Aboukir Bay', lat: 31.3203016, lng: 30.0641979 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_the_Nile',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/french-revolutionary-wars/battle-of-the-nile/',
      publisher: 'BritishBattles',
    },
  ],
};

export const nile1798Voyage: EraLine = {
  id: 'nile_1798_voyage',
  name: 'Toulon to Aboukir Bay',
  from: '1798-05',
  to: '1798-08-01',
  domain: 'sea',
  mover: 'French fleet',
  summary:
    'The French fleet sailed from Toulon in May 1798, took Malta in June, and reached the Egyptian coast in August, anchoring in Aboukir Bay, where Nelson found it.',
  waypoints: [
    { name: 'Toulon', lat: 43.1257311, lng: 5.9304919 },
    { name: 'Malta', lat: 35.9311442, lng: 14.3951627 },
    { name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 },
    { name: 'Aboukir Bay', lat: 31.3203016, lng: 30.0641979 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_the_Nile',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/french-revolutionary-wars/battle-of-the-nile/',
      publisher: 'BritishBattles',
    },
  ],
};

export const nile1798Links: EraLink[] = [
  { lineId: 'nile_1798_place', eventId: 'nile_1798', at: 0 },
  { lineId: 'nile_1798_place', eventId: 'nile_1798', at: 1 },
  { lineId: 'nile_1798_voyage', eventId: 'nile_1798', at: 3 },
];

export const inkerman1854: EraEvent = {
  id: 'inkerman_1854',
  date: '1854-11-05',
  precision: 'day',
  title: 'Battle of Inkerman',
  kind: 'battle',
  fronts: ['black_sea'],
  countries: ['Britain', 'France', 'Russia'],
  figures: ['lord_raglan'],
  note: "Wikipedia dates the Battle of Inkerman to 5 November 1854 and calls it an Anglo-French victory that broke the Russian army’s will to defeat the allies in the field. It names FitzRoy Somerset and François Canrobert, with Pierre Bosquet, against Alexander Menshikov, and it records the nickname “the Soldier’s Battle” because of the fog. Alexander Kinglake’s returns, quoted there, give 2,573 British and 1,800 French casualties against a Russian total of 11,959. British Battles prints a different line: 2,357 British, 929 French, and 12,000 Russian. Orlando Figes is cited for the 14 September landing and for the allies’ failure to agree an early assault on Sevastopol.",
  mapNote: 'Inkerman lies east of Balaclava in the Crimea, where British and French troops fought off a Russian assault on 5 November 1854.',
  levels: {
    primary: {
      cause: "While the allies besieged the Russian port, a Russian army gathered to strike their lines on a ridge in thick fog. The defenders had little time to form a neat plan.",
      what: "On 5 November 1854 the assault came in the mist. Soldiers fought in small groups, often without orders, and a British regiment charged with bayonets. The attack failed, and the allies kept the ground.",
      consequence: "The Russian hope of driving the allies off the ridge was broken. The siege of the port went on. The fog fight became known as the soldiers’ battle, because men had decided so much of it themselves.",
    },
    secondary: {
      cause: "The battle grew out of the allied landing on the Crimean coast on 14 September and the victory on the Alma, after which the Russians fell back toward the Kacha. Lord Raglan and François Certain Canrobert could not agree a plan to rush Sevastopol before its defences hardened. The armies therefore dug in. Prince Alexander Menshikov still had a field army able to hit the besiegers, and he used it against the allied right near Inkerman.",
      what: "Dense fog on 5 November let Russian columns get close before anyone could see them. Much of the fighting fell to companies and battalions acting alone, which is why the day is called “the Soldier’s Battle”. The British 26th Foot went in with the bayonet. Pierre Bosquet’s French troops joined Raglan and Canrobert. By the end the British and French still held the field, an Anglo-French victory that stopped the attempt to throw the besiegers off the ridge.",
      consequence: "The fight broke the Russian army’s will to beat the allies in open battle, and the siege of Sevastopol continued with less fear of a relieving host sweeping the camps. The mist, more than any drawn plan, had shaped the tactics. Generals could not see enough to conduct a set-piece, so the result belonged to regimental officers and to the men in the brush. The naval base stayed under siege.",
    },
    university: {
      cause: "Orlando Figes’s account of the campaign stresses the missed chance after the Alma. The allies landed on 14 September intending to capture the naval base, beat the field army, and then hesitated. Raglan and Canrobert could not settle an assault before Sevastopol was put into a proper state of defence. That pause handed Menshikov time to fortify and to keep a striking force outside the works. The fog battle was the price of coalition hesitation: a fight on the ridge because the port had not been taken in September. Ottoman troops had landed with the expedition, but the action on 5 November is recorded as a British and French engagement against the imperial Russian army.",
      what: "Alexander Kinglake collected the official casualty returns, and they do not match every later total. By his figures the allies lost 2,573 British, of whom 635 were killed, and 1,800 French, of whom 175 were killed. Russian losses were 3,286 killed inside a total, including prisoners, of 11,959. A second casualty line gives 2,357 British, 929 French, and 12,000 Russian. Another consolidated return gives 4,373 allied killed and wounded against that same Russian total of 11,959. The spreads are wide enough that no single number should be taught as the cost of the fog. What the returns share is a Russian loss far heavier than the allied one, consistent with columns attacking in mist. Bosquet’s intervention and the 26th Foot’s bayonet attack keep the battle from being only a statistic.",
      consequence: "The strategic result was negative and decisive. The Russian field army lost the will to try again to defeat the allies outside the port. Sevastopol’s fate was then left to bombardment and to the long winter, rather than to a second blow on the same ridge. Writers who follow Kinglake inherit a soldier’s narrative, small groups in the brush, which matches the nickname. Writers who follow the operational story, Figes among them, see the battle as the consequence of September’s delay. The ridge was held. The naval base was not relieved. Raglan and Canrobert, having failed to agree a sudden assault in the autumn, had at least held their camps when Menshikov struck.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Inkerman",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/crimean-war/battle-of-inkerman/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A port was under blockade. Enemy soldiers struck the camps above it in mist.",
    what: "The blow was fierce. Red-coats and blue-coats did not yield the ridge.",
    consequence: "The attackers fell back. The blockade around the port continued.",
  },
};

export const koniggratz1866: EraEvent = {
  id: 'koniggratz_1866',
  date: '1866-07-03',
  precision: 'day',
  title: 'Battle of Königgrätz',
  kind: 'battle',
  fronts: ['danube', 'german_lands'],
  countries: ['Prussia', 'Austria'],
  figures: ['helmuth_von_moltke'],
  note: "History Today calls Sadowa, named Königgrätz by the Prussians, the decisive battle of the Austro-Prussian War on 3 July 1866, led for Prussia by Helmuth von Moltke against Ludwig von Benedek, and says the Austrian emperor sued for peace within three weeks. The battle article dates a Prussian victory on 3 July 1866 at Königgrätz, also Sadová, and names Moltke and Benedek. Its casualty ranges, and History Today’s estimates, differ and are not used above.",
  mapNote: 'Königgrätz, near Sadová in Bohemia, was where Prussia beat Austria on 3 July 1866 in the decisive battle of that war.',
  levels: {
    primary: {
      cause: "In the Austro-Prussian War, Helmuth von Moltke brought the Prussian armies together against Ludwig von Benedek’s Austrian host in Bohemia.",
      what: "On 3 July 1866 they fought at Königgrätz, also called Sadowa, and the Prussians won the decisive battle of the war.",
      consequence: "Austria lost the field, and within a few weeks the emperor sued for peace.",
    },
    secondary: {
      cause: "Moltke used railways to move three armies, the Army of the Elbe and the First and Second Armies, through Saxony into Bohemia, aiming to strike before Benedek could face them one at a time. Benedek, new to this front, drew his Austrians and Saxons up on high ground in front of the Königgrätz fortress. The Prussian king, Wilhelm I, was with the army, but the plan was Moltke’s.",
      what: "Rain on 3 July and a missed order nearly spoilt the design. The Second Army did not attack when first expected, and the troops already engaged were hard pressed. In the afternoon the Second Army, when the order finally arrived, struck the Austrian flank. Benedek did not counter-attack in the interval, and the position gave way.",
      consequence: "The victory decided the Seven Weeks’ War. Austria’s emperor sued for peace within three weeks. Prussia, under Bismarck’s pressure not to fight on and invite French or Russian intervention, took the lead among the German states and shut Austria out of that leadership.",
    },
    university: {
      cause: "Königgrätz, or Sadowa, was the military half of Bismarck’s solution to the German question: a short war that excluded Austria without destroying it. Moltke’s general staff had prepared the concentration for years, and the needle-gun, the telegraph, and the railway were all later credited with the result. Recent discussion has been less sure that any one of those tools decided the day, and more interested in command. Benedek’s uncertainty about which Prussian army to meet is the operational opening Moltke used.",
      what: "The battle article dates a Prussian victory on 3 July 1866 at Königgrätz, names Helmuth von Moltke and Ludwig von Benedek, and also calls the field Sadová. History Today uses Sadowa, the name the Austrians preferred, and describes the afternoon arrival of the Second Army as the turn. Both place Wilhelm’s host against Benedek’s Austrians and Saxons. Printed losses diverge, from a Prussian figure near 9,000 casualties to Austrian totals several times larger, with prisoners counted differently. The disagreement is wide enough that the narrative keeps the verdict and drops the arithmetic.",
      consequence: "Peace followed quickly because Bismarck wanted it, not because the Austrian army had ceased to exist. A march on Vienna might have brought Napoleon III or Russia in. The political product was Prussian primacy in northern Germany, the exclusion of Austria from German national politics, and the path toward the North German Confederation. Königgrätz did not unify Germany in a day. It removed the Habsburg alternative, and the wars of 1870 finished what 1866 had made possible.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_K%C3%B6niggr%C3%A4tz",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_K%C3%B6niggr%C3%A4tz",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.historytoday.com/archive/austro-prussian-war",
      publisher: "History Today",
    },
    {
      url: "https://www.historytoday.com/archive/austro-prussian-war",
      publisher: "History Today",
    },
  ],
  story: {
    cause: "Prussia and Austria marched their armies into Bohemia.",
    what: "On 3 July 1866 they fought at Königgrätz.",
    consequence: "Prussia won the battle that settled the short war.",
  },
};

export const spionKop1900: EraEvent = {
  id: 'spion_kop_1900',
  date: '1900-01-24',
  precision: 'day',
  title: 'Battle of Spion Kop',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'South African Republic'],
  figures: ['redvers_buller', 'charles_warren'],
  note: "Wikipedia dates the battle 23 to 24 January 1900 at Spion Kop, 38 km west-southwest of Ladysmith, and records a Boer victory. It names Buller, Warren, Woodgate (killed), Lyttelton, and Thorneycroft against Louis Botha, Schalk Burger, and Hendrik Prinsloo, with about 20,000 British and 36 guns against 8,000 Boers, 4 guns, and 2 machine guns. Losses are given as 243 British killed and 1,250 wounded, against 68 killed and 267 wounded. British Battles dates the defeat to 24 January 1900, Buller’s second attempt to cross the Tugela and relieve Ladysmith, and describes Warren’s division leaving Frere and Thorneycroft’s mounted infantry. It says the news nearly brought the government down and that Roberts and Kitchener were sent to supersede Buller.",
  mapNote: 'Spion Kop is a hill in Natal, west of Ladysmith, where British troops briefly seized the summit on 24 January 1900 before withdrawing.',
  levels: {
    primary: {
      cause: "Buller tried again to reach besieged Ladysmith. This time the fight was for the hill called Spion Kop, and Charles Warren’s troops led the British effort.",
      what: "On 24 January 1900 British soldiers advanced up Spion Kop. They were driven off, and the Boer republics held the hill at the end of the fight.",
      consequence: "Ladysmith was still not relieved. News of the loss shook people in Britain, and Buller’s second attempt lay in ruins.",
    },
    secondary: {
      cause: "After Colenso, Buller still had to break through to Ladysmith or leave Sir George White’s garrison to its fate. The second push, in January 1900, aimed at the hills of which Spion Kop was the key. Warren’s division left Frere camp to carry the assault, with Thorneycroft’s mounted infantry among the troops who would fight on the summit. Men of the South African Republic and the Orange Free State meant to throw them off. The hill was only a means. The siege was the prize.",
      what: "On 24 January the British climb reached the top and the fighting there became the battle. Boer riflemen punished the soldiers on the exposed crown of the hill, and a few guns added to the fire. Warren’s attack never turned the summit into a hold that could be kept. Thorneycroft’s men were in the worst of it. By the end of the action the height was lost, close to Ladysmith and useless to the column that had climbed it. The day closed as a Boer victory.",
      consequence: "The summit was a military disaster and a political one. Consternation in Britain nearly brought the government down, and the cabinet sent Lord Roberts and Lord Kitchener to take over as commander-in-chief and chief of staff. Buller’s reputation did not survive the hill. Ladysmith remained shut, and the Natal relief would have to be tried again by other plans and, soon, by other hands.",
    },
    university: {
      cause: "Spion Kop was the second attempt to solve the problem Colenso had already stated: a besieged army in Natal could be saved only if the Tugela line was forced, and the Boer republics did not have to win a war of manoeuvre if they could keep one hill. Buller’s dilemma was political as well as tactical. Leaving White to surrender thousands of imperial troops was treated in London as unthinkable, so another assault was ordered against ground the defenders knew. Warren’s deployment from Frere shows how large formations were still being marched to a crest as if possession of the skyline equalled possession of the battlefield. The Boer answer was a thin force, carefully posted, with a field of fire over men who had nowhere to hide once they were up.",
      what: "The fight on the summit showed close-order habit failing under Mauser fire. Troops who reached the top stood on an open crown, short of real cover, while riflemen on the flanks shot them at ranges older drills had not been built for. The campaign’s more effective foot, irregular horse and overseas volunteers, already used another method: mounts for movement rather than the charge, loose lines, fire and manoeuvre, and a respect for cover. Spion Kop was the older method at its worst. Command on the hill was tangled, Woodgate was killed, and Thorneycroft’s mounted infantry carried a burden the divisional plan had not measured. Boer success did not need a great counter-march. It needed the attackers stuck on a skyline they could not dig fast enough to survive.",
      consequence: "The strategic product was a change of command, not a rescued city. Ladysmith stayed invested, and the Natal campaign continued under the shadow of a hill whose name travelled further than most victories. In London the cabinet, unable to explain the reverse, appointed Roberts and Kitchener over Buller’s head. That decision is the battle’s real institutional consequence: a field defeat became a verdict on the general who had been sent to redeem the war. Buller’s authority never recovered. The engagement also entered the tactical education of the army, as a case of what happened when formal advances met modern rifles on ground the enemy had been allowed to choose. The siege still had to be broken. It would not be broken by repeating Spion Kop.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Spion_Kop",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/second-boer-war/battle-of-spion-kop/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "The red-coat chief made one more push to reach the trapped town.",
    what: "Soldiers seized the height before dawn. Farmers snatched it back.",
    consequence: "The height was given up. The trapped town still waited.",
  },
};

export const helmuthVonMoltke: EraFigure = {
  id: 'helmuth_von_moltke',
  name: 'Helmuth von Moltke',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'The Wikipedia page lists Helmuth von Moltke the Elder among Prussian commanders at Königgrätz. The New World Encyclopedia war article credits Prussian planning to Moltke without printing a lower command list for the day.',
  story: 'He directed Prussian planning against Austria in 1866. Königgrätz, on 3 July, was the decisive field.',
  bio: {
    primary: 'Helmuth von Moltke directed Prussian strategy in the Austro-Prussian War and won the decisive battle at Königgrätz on 3 July 1866.',
    secondary: 'Helmuth von Moltke the Elder stood at the head of Prussian planning in 1866. The armies he helped to direct met Ludwig von Benedek’s Austrians at Königgrätz. On 3 July 1866 the Prussians won that decisive field. One account stresses meticulous preparation. The other titles the victory at Königgrätz within the wider German war. His life here is that command and that July success.',
    university: 'Moltke enters both narratives of 1866 as the Prussian chief planner whose armies carried the war into Bohemia. Wikipedia names Helmuth von Moltke among the commanders at Königgrätz on 3 July 1866. The New World Encyclopedia article on the Austro-Prussian War treats Prussian success as Moltke’s work and names the Battle of Königgrätz in the outcome, without repeating every corps commander. Benedek is named on one battle page only, so Austrian opposition is not folded into Moltke’s life by personal name. What both support is Moltke’s leadership of Prussian strategy and the decisive victory at Königgrätz on 3 July 1866.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_K%C3%B6niggr%C3%A4tz', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Austro-Prussian_War', publisher: 'New World Encyclopedia' },
  ],
};

export const charlesWarren: EraFigure = {
  id: 'charles_warren',
  name: 'Charles Warren',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Wikipedia lists Charles Warren beside Redvers Buller in the command box for Spion Kop. British Battles says he was nominally in command of the assault on Spion Kop on 24 January 1900.',
  bio: {
    primary: 'Charles Warren led the British assault on Spion Kop on 24 January 1900, during Buller’s attempt to relieve Ladysmith.',
    secondary: 'Charles Warren commanded the British column ordered to seize Spion Kop in Natal while Ladysmith remained besieged. The climb and the fight belong to 23 and 24 January 1900 on one account and to 24 January on the other. British troops briefly held the summit, then withdrew. One page calls his command nominal. The other lists him among the British generals. His life is that assault and that failed bid to break the Tugela line.',
    university: 'Warren is the British officer both narratives name at the Spion Kop assault of January 1900. Wikipedia places Charles Warren in the command list beside General Sir Redvers Buller and dates the battle 23 and 24 January at the hill west-southwest of Ladysmith. British Battles calls Lieutenant General Sir Charles Warren nominally in command of the assault on 24 January 1900 and ties the day to Buller’s second disastrous Tugela crossing. The word nominal sits on one page only and is not adopted as rank. Botha’s counter-attack is fuller on that same page and is not part of this life. What they share is Warren’s leadership of the Spion Kop assault in Buller’s relief attempt.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spion_Kop', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-boer-war/battle-of-spion-kop/', publisher: 'British Battles' },
  ],
};

export const inkerman1854Place: EraLine = {
  id: 'inkerman_1854_place',
  name: 'Inkerman and Sevastopol',
  from: '1854-11-05',
  to: '1854-11-05',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 5 November 1854 British and French troops defeated a Russian assault in the fog at Inkerman, outside Sevastopol.',
  waypoints: [
    { name: 'Inkerman', lat: 44.6181043, lng: 33.6043271 },
    { name: 'Sevastopol', lat: 44.6054434, lng: 33.5220842 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Inkerman', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/crimean-war/battle-of-inkerman/', publisher: 'British Battles' },
  ],
};

export const inkerman1854Links: EraLink[] = [
  { lineId: 'inkerman_1854_place', eventId: 'inkerman_1854', at: 0 },
  { lineId: 'inkerman_1854_place', eventId: 'inkerman_1854', at: 1 },
];

export const koniggratz1866Place: EraLine = {
  id: 'koniggratz_1866_place',
  name: 'Sadová',
  from: '1866-07-03',
  to: '1866-07-03',
  domain: 'land',
  mover: 'Prussia',
  summary: 'On 3 July 1866 the Prussian army defeated Austria at Sadová, the field known as the Battle of Königgrätz.',
  waypoints: [{ name: 'Sadová', lat: 50.2976846, lng: 15.6975865 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_K%C3%B6niggr%C3%A4tz', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Austro-Prussian_War', publisher: 'New World Encyclopedia' },
  ],
};

export const koniggratz1866Links: EraLink[] = [
  { lineId: 'koniggratz_1866_place', eventId: 'koniggratz_1866', at: 0 },
];

export const spionKop1900Place: EraLine = {
  id: 'spion_kop_1900_place',
  name: 'Spion Kop and Ladysmith',
  from: '1900-01-24',
  to: '1900-01-24',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 24 January 1900 British troops seized Spion Kop west of Ladysmith, then abandoned the summit to Boer counter-fire.',
  waypoints: [
    { name: 'Spion Kop', lat: -28.6491929, lng: 29.5190149 },
    { name: 'Ladysmith', lat: -28.5580181, lng: 29.7816868 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spion_Kop', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-boer-war/battle-of-spion-kop/', publisher: 'British Battles' },
  ],
};

export const spionKop1900Links: EraLink[] = [
  { lineId: 'spion_kop_1900_place', eventId: 'spion_kop_1900', at: 0 },
  { lineId: 'spion_kop_1900_place', eventId: 'spion_kop_1900', at: 1 },
];

export const pyramidsAlexCairo1798: EraLine = {
  id: 'pyramids_alex_cairo_1798',
  name: 'Alexandria to Cairo',
  from: '1798-07',
  to: '1798-07',
  domain: 'land',
  mover: 'France',
  summary: 'In July 1798 Napoleon’s army marched inland from Alexandria toward Cairo before fighting at Embabeh.',
  waypoints: [
    { name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 },
    { name: 'Cairo', lat: 30.0443879, lng: 31.2357257 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Pyramids",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Battle_of_the_Pyramids",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const pyramidsAlexCairo1798Links: EraLink[] = [
  { lineId: 'pyramids_alex_cairo_1798', eventId: 'pyramids_1798', at: 0 },
  { lineId: 'pyramids_alex_cairo_1798', eventId: 'pyramids_1798', at: 1 },
];

export const majuba1881: EraEvent = {
  id: 'majuba_1881',
  date: '1881-02-27',
  precision: 'day',
  title: 'Battle of Majuba Hill',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['South African Republic', 'United Kingdom'],
  figures: [],
  note: 'Both accounts give 27 February 1881. The longer one puts 405 men on the summit, from the 58th Regiment, the 92nd Highlanders and a naval brigade from HMS Dido, with two companies of the 60th Rifles left on the slopes, and records 285 British killed, captured or wounded, with one Boer killed and five wounded. The other gives the column that marched as 22 officers and 627 men and prints no losses at all; the two numbers are not the same body of men, and are not reconciled here. The longer account dates a British officer arriving at Durban on 12 February 1881 and the night march out on 26 February, and names the treaty and the Pretoria Convention that followed; the other calls Laing’s Nek Colley’s first defeat without giving a date, dates the Ingogo River engagement to 7 February 1881, and gives the political result in one clause.',
  mapNote: 'Both accounts name the same hill in northern Natal, so the point sits on Majuba Hill itself. The earlier fighting at Laing’s Nek and the Ingogo River is not drawn: neither account gives an ordered march between those places and the hill.',
  levels: {
    primary: {
      cause: 'Boers in the Transvaal had risen against British rule and wanted self-government. A British general marched from Natal to deal with them, and after two defeats he tried to take a high hill above their camps.',
      what: 'British soldiers climbed Majuba Hill by night and held the top at dawn. Boer marksmen climbed the hidden side, took the crest, and drove the British off the mountain in a few hours. Their general was shot dead as his men ran.',
      consequence: 'The battle ended the First Boer War. Britain signed a settlement that gave the Boers self-government, and the defeat was remembered for years by British soldiers.',
    },
    secondary: {
      cause: 'The Boers of the Transvaal were in revolt against British rule and asked for self-rule under British suzerainty. Major General Sir George Colley lay at Newcastle in Natal with too few men, having been beaten at Laing’s Nek and at the Ingogo River earlier that month. A senior general was coming with large reinforcements and would supersede him, so Colley acted first. He had promised an officer who arrived on 12 February to wait, and instead marched out on the night of 26 February with 22 officers and 627 men.',
      what: 'Colley took the summit during the night of 26 to 27 February 1881 without a fight, the Boers not having thought the hill scalable for military purposes. Some 405 soldiers held the rim, mostly of the 58th Regiment and the 92nd Highlanders with a small naval party, and no guns were taken up. The crest was convex, so a man kneeling behind it saw almost nothing of the ground below, and Boer storming parties under Commandant Nicolaas Smit climbed the last stretch unseen. At daylight the line broke and the general was shot dead during the retreat.',
      consequence: 'The fighting closed the First Boer War. The longer account records a peace treaty and then the Pretoria Convention with the restored South African Republic, and calls this the first time Britain was defeated in the final engagement of a war. The shorter account gives the result in a sentence, independence for the two Boer states. Losses were 92 killed, 134 wounded and 59 captured, and the defeats of 1881 made a Boer legend recalled in 1899.',
    },
    university: {
      cause: 'The quarrel behind the battle is administrative as much as military. Colley was High Commissioner for South East Africa with a garrison too small to compel the Transvaal, while the Boer demand was self-rule under suzerainty rather than secession, which made a settlement available before the fighting ended and made a battlefield success the only argument he could offer. A senior general arriving with reinforcements gave him a reason to produce a result before he was superseded. The accounts weight the hill differently: the longer one argues from Colley’s mind, an anxiety that the Boers would take it after he saw their trenches dug toward the hill, and a Boer fear that he meant to turn their position at Laing’s Nek; the shorter shows a commander who broke the agreement he had made.',
      what: 'The engagement is small and has been described at disproportionate length, and the accounts differ on numbers in ways worth printing side by side. The longer puts 405 men on the summit, from the 58th Regiment, the 92nd Highlanders and a naval brigade from HMS Dido, with two companies of the 60th Rifles on the slopes, and records 285 British killed, captured or wounded; the shorter gives the force that marched as 22 officers and 627 men, consistent with pickets left below, but prints no losses. Tactically the decisive fact is the ground. The slopes were convex, so defenders on the rim could not see the nearest ground; an investigation found that a kneeling soldier seldom saw fifty yards to his front, dead ground the storming parties used.',
      consequence: 'Historians treat the battle as evidence about a military system rather than a campaign. The longer account sets out three claims: the war closed by a treaty and the Pretoria Convention with the restored South African Republic; Boer fire and movement tactics, credited to Commandant Smit’s final assault, were ahead of their time; and the sequence of defeats created a legend carried into the war of 1899, when memory of the hill became a rallying cry. It records an argument that the defeat begins imperial decline and qualifies it at once, since Britain had rarely failed to win decisively in earlier colonial wars. The shorter notice makes the political point only, that the disaster in Natal led to independence for the two Boer states, and adds that the hill was never a British battle honour.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Majuba_Hill',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/first-boer-war/battle-of-majuba-hill/',
      publisher: 'British Battles',
    },
  ],
  story: {
    cause: "Farmers asked to govern themselves. A red-coat chief went up past their tents.",
    what: "Red coats stood on the summit at sunrise. Sharp shooters crept up and pushed them down.",
    consequence: "The clash stopped. Farmers gained a free homeland. Red coats recalled that loss for ages.",
  },
};

export const majuba1881Place: EraLine = {
  id: 'majuba_1881_place',
  name: 'Majuba Hill',
  from: '1881-02-27',
  to: '1881-02-27',
  domain: 'land',
  mover: 'British Army',
  summary:
    'On 27 February 1881 a British force taken up the night before was driven off Majuba Hill in northern Natal, ending the First Boer War.',
  waypoints: [{ name: 'Majuba Hill', lat: -27.4768, lng: 29.8505 }],
  sources: majuba1881.sources,
};

export const majuba1881Links: EraLink[] = [
  { lineId: 'majuba_1881_place', eventId: 'majuba_1881', at: 0 },
];


/**
 * Plevna, 1877: the siege that stalled the Russo-Romanian advance for five months. Wikipedia's siege
 * article carries the four assaults, the investment and the capitulation of 10 December with its
 * casualty totals. The second family here is Britannica's town page for Pleven, which names the siege
 * and gives its modern name, supported by the Britannica account of the war, which dates only the war
 * (1877-78) and never a day for the siege itself; that is why the card is dated to the year and why no
 * strength figure from the first page is adopted.
 *
 * One point only. The chapter log records no ordered pair beyond Plevna itself, and the pin is the
 * bare city row from the geocoder, display_name Pleven, 5801, Bulgaria.
 */
export const plevna1877: EraEvent = {
  id: 'plevna_1877',
  date: '1877',
  precision: 'year',
  title: 'The Siege of Plevna',
  kind: 'siege',
  fronts: ['balkans'],
  countries: ['Russia', 'Romania', 'Ottoman Empire'],
  figures: [],
  note: 'One page dates this fighting from July 1877 into December of the same year and fixes a capitulation day, printing the surrender on 10 December 1877 and the failed breakout that preceded it on the night of 9 December; the other page dates only the war, printing 1877-78, and calls the siege lengthy without naming a day at all. Since no month is held in common, the card is dated to the year. The casualty totals rest on the first page alone, 20,600 lost in the September assault and 43,340 surrendered including non-combatants, figures the second page nowhere approaches. That first page also carries strength tables and gun counts for both sides, which the second nowhere gives, so no strength figure is used above, and its account of who commanded each assault is likewise left aside. Also left out are the volunteer troops mustered in Bulgaria, the fighting at the outlying works, the terms handed over at the capitulation, and the monument and museum material one article describes.',
  mapNote: 'Osman Pasha marched toward Nikopol, found that town already taken, and settled at Plevna, the town now called Pleven.',
  levels: {
    primary: {
      cause: 'A Russian advance from the Danube toward Constantinople stalled at Plevna, where an Ottoman army had dug in, and the first attacks in July 1877 failed.',
      what: 'Osman Pasha held Plevna behind earthworks, redoubts and gun emplacements, a large assault on 11 September was beaten back, and the Russians and Romanians closed the ring on 24 October.',
      consequence: 'The surrender on 10 December 1877 let the Russian armies attack the Shipka Pass and open their way to Constantinople, and the settlement that followed freed Romania, Serbia and Montenegro.',
    },
    secondary: {
      cause: 'The Russian army entered the war of 1877 with Bulgaria at stake, hoping for a fast march from the Danube to Constantinople, and that march stopped at a fortified town on the Vit River. Osman Pasha had put his army into prepared earthworks on ground the attackers had to cross in the open, and his troops were dug in with German artillery and American repeaters. The early attacks were made straight against that position by troops arriving piecemeal, so they were beaten back with heavy loss and the town stayed Ottoman.',
      what: 'The months spent on works around the town produced earthworks, redoubts, trenches and gun emplacements rather than a stormable wall. A large-scale assault by Russians and Romanians on 11 September was pushed back by dug-in fire, and that one day cost the attackers 20,600 casualties. After it the besieging armies stopped assaulting and closed the ring on 24 October, cutting off food and ammunition, until Osman Pasha tried to break out north-west toward Opanets, crossing the Vit River and forcing the first line of trenches before he was wounded and the attempt collapsed.',
      consequence: 'The capitulation on 10 December 1877 cleared the road for the Russian armies, so the Shipka Pass was carried and Thrace opened, and Adrianople fell in January 1878. The surrender left the Ottomans with 43,340 prisoners, a total no other single loss of that war approached. Its wider effect fell on timing: the campaign lost the months needed to invest one fortified town, and the peace that followed freed Romania, Serbia and Montenegro from Turkish rule.',
    },
    university: {
      cause: 'The tactical problem at Plevna was the one every army of the day was about to meet: fire had outrun the assault. Defenders held prepared ground while attacking infantry advanced in dense waves across open country, and the troops here carried steel breech-loading artillery and repeaters of American manufacture. That equipment let dug-in Ottoman infantry answer wave after wave, while the men coming forward had nothing that could reply at the same rate. Assault doctrine offered no remedy, and no heavy siege artillery had been brought up in time, so the first attempts were made with whatever force was at hand.',
      what: 'The shape of the works decides the shape of the fighting. Earthworks crowned by redoubts, joined by trenches and cut through with gun emplacements, covered the approaches and forced the attackers to take each work on its own; the garrison threw up more redoubts after the first failure and filled up with reinforcements, and the besieging armies did the same over the autumn. Yet no battery had been sited to silence the redoubts before the infantry of the September assault moved off, and dug-in fire settled that day. What the direct attacks could not do, blockade did: the ring closed, supplies failed, and the breakout across the Vit was broken in the fighting itself.',
      consequence: 'Prepared ground of this kind buys time rather than ground, and the arithmetic of that delay is where the campaign turned. One assault left 20,600 casualties among the attackers, and the investment that replaced it took the remainder of the season: the ring closed on 24 October, the garrison broke toward Opanets on 9 December, and the capitulation followed on 10 December 1877 with 43,340 prisoners taken. Read that way, the town is a case in point for what fieldworks do to an offensive built on numbers and morale, and for how the loss of one campaigning season settles when a war ends rather than who wins it.',
    },
  },
  sources: [
      { url: 'https://en.wikipedia.org/wiki/Siege_of_Plevna', publisher: 'Wikipedia' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/topic/Russo-Turkish-wars', publisher: 'Britannica' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Pleven', publisher: 'Britannica' },
      { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Plevna', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Men from the north wanted a far city. A walled town stopped them.",
    what: "A brave captain kept that town. Big charges could not break in.",
    consequence: "When that town gave up, northern men could march on. Three lands went free.",
  },
};

export const plevna1877Place: EraLine = {
  id: 'plevna_1877_place',
  name: 'Nikopol to Plevna',
  from: '1877-07',
  to: '1877-12-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Ottoman Empire',
  summary: 'In July 1877 Osman Pasha marched to relieve Nikopol, found that town already taken, and settled his army at Plevna.',
  waypoints: [
    { name: 'Nikopol', lat: 43.7070803, lng: 24.8996563 },
    { name: 'Plevna', lat: 43.409022, lng: 24.6180123 },
  ],
  sources: plevna1877.sources,
};

/**
 * Round 43 (5 Dec 2026), chapter 11 revolutions-industry. Two publisher families tie Sinop to this battle:
 * Wikipedia's Battle of Sinop says the fight "took place at Sinop, a sea port on the southern shore of the Black
 * Sea (the northern shore of Anatolian Turkey)", and the encyclopedia's Crimean War article says the Russian Black
 * Sea fleet "destroyed a Turkish squadron at Sinope, on the Turkish side of the Black Sea". The geocoder gives only
 * two rows for the name, a province and the city; the city row (42.0265798, 35.1511512) is the one settlement row and
 * the coordinate printed on the cached battle page, 42.02 N 35.15 E, lies 0.74 km from it, so that row carries the
 * point. No coordinate was interpolated. The battle is a single point: no ordered pair of towns is shared by both
 * families, so no march is drawn.
 *
 * Refused this round for this chapter: tel_el_kebir_1882 stays unplaced again, since every query for Tell El Kebir
 * still returns only the railway station at Al Tall al Kebir and never a town or village row. The march candidates
 * named by the queue all carry full reads in this log — inkerman_1854, fort_sumter_1861, gettysburg_1863,
 * appomattox_1865 and koniggratz_1866 — and none of that evidence has changed.
 */
export const sinope1853: EraEvent = {
  id: 'sinope_1853',
  date: '1853-11-30',
  precision: 'day',
  title: 'Battle of Sinop',
  kind: 'battle',
  fronts: ['black_sea'],
  countries: ['Russian Empire', 'Ottoman Empire'],
  figures: [],
  note: "Russian reports of the day gave the date as 18 November 1853, the calendar then used in Russia; the western calendar gives 30 November 1853. Ottoman loss is given as nearly 3,000 killed, and the firing on the town after the battle is described unevenly.",
  mapNote: "A sea port on the southern shore of the Black Sea",
  levels: {
    primary: {
      cause: "An Ottoman squadron came back into the harbour of Sinop, and Russian ships closed the harbour so that it could not be reinforced.",
      what: "On 30 November 1853 a Russian squadron attacked the Ottoman squadron anchored in the harbour of Sinop. Only one steamer escaped, and the Russians lost no ships.",
      consequence: "Ottoman sailors and people in the town were killed in large numbers, and the battle moved Britain and France nearer to the war.",
    },
    secondary: {
      cause: "The quarrel that became the Crimean War began in the principalities: in July 1853 Russian forces occupied several Ottoman principalities and forts along the Danube, mediation of the disputes broke down, and Sultan Abdulmecid I responded with a declaration of war. A Russian squadron cruising the Anatolian shore then watched an Ottoman squadron return and enter the harbour at Sinop, and closed that harbour before additional ships could reinforce it.",
      what: "Admiral Pavel Nakhimov closed the harbour of Sinop in a loose semi-circle and attacked on 30 November 1853. The Russian force consisted of six ships of the line, two frigates and three armed steamers; the Ottoman defenders were seven frigates, three corvettes and two armed steamers commanded by Vice Admiral Osman Pasha. All the Ottoman frigates and corvettes were either sunk or forced to run aground to avoid destruction; only one steamer escaped, and the Russians lost no ships. Nearly 3,000 Turks were killed when the town was fired on after the battle.",
      consequence: "In Russia the reaction was jubilant, since a navy that had been widely hated at home had proven victorious. In Britain and France the attack strengthened the pro-war factions, and by March 1854 war hawks in the National Government won out and Sinop was seen as a just cause for war, although the deeper motive was to curb Russian expansion.",
    },
    university: {
      cause: "The battle belonged to the wider contest over the Ottoman principalities and the Danube. Russian occupation of Ottoman principalities and forts along the Danube in July 1853 ended mediation, Sultan Abdulmecid I answered with a declaration of war, and a Russian squadron then lay off the Anatolian shore, where an Ottoman squadron returning to Sinop shut itself in a harbour that the Russians closed before additional ships could reinforce it.",
      what: "Nakhimov gathered ships through late November until his blockade of the harbour was complete, and struck on 30 November 1853 before additional ships could reinforce the Ottoman vessels inside. Ships of the line brought shell fire onto wooden hulls at anchor: the squadron was sunk or driven ashore, one steamer alone got out, and Russian loss fell on men rather than timber. The firing then reached the town itself, and nearly 3,000 Turks died.",
      consequence: "Sinop was a triumph at home and a scandal abroad, since the attack strengthened the pro-war factions in Britain and France and gave their governments a cause they took up by March 1854. British and French fleets then entered the Black Sea to protect Turkish transports. The engagement also settled a standing argument about shell fire against wooden frigates, leading to widespread adoption of explosive naval artillery and indirectly to ironclad warships.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Sinop", publisher: "Wikipedia" },
    { url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Crimean-War", publisher: "Britannica" },
  ],
  story: {
    cause: "A Turkish flotilla returned to a Black Sea port. Enemy vessels blocked help.",
    what: "Shells smashed the flotilla at its moorings. A single steam vessel got away.",
    consequence: "Many seamen and townspeople died. London and Paris drew closer to fighting.",
  },
};

export const sinope1853Place: EraLine = {
  id: 'sinope_1853_place',
  name: 'Sinop',
  from: '1853-11-30',
  to: '1853-11-30',
  domain: 'sea',
  mover: 'Russia',
  summary: "On 30 November 1853 a Russian squadron attacked and destroyed the Ottoman squadron anchored in the harbour of Sinop.",
  waypoints: [{ name: 'Sinop', lat: 42.0265798, lng: 35.1511512 }],
  sources: sinope1853.sources,
};

export const LONG_NINETEENTH_MAP_LINES: EraLine[] = [
  capeTrafalgar1805,
  isandlwana1879Place,
  aliwal1846Place,
  omdurman1898Place,
  atbaraOmdurman1898,
  alma1854Place,
  colenso1899Place,
  leipzig1813Place,
  ulundi1879Place,
  plevna1877Place,
  sinope1853Place,
];

export const LONG_NINETEENTH_MAP_LINKS: EraLink[] = [
  { lineId: 'cape_trafalgar_1805', eventId: 'trafalgar_1805', at: 0 },
  { lineId: 'isandlwana_1879_place', eventId: 'isandlwana_1879', at: 0 },
  { lineId: 'aliwal_1846_place', eventId: 'aliwal_1846', at: 0 },
  { lineId: 'aliwal_1846_place', eventId: 'aliwal_1846', at: 1 },
  { lineId: 'aliwal_1846_place', eventId: 'aliwal_1846', at: 2 },
  { lineId: 'omdurman_1898_place', eventId: 'omdurman_1898', at: 0 },
  { lineId: 'omdurman_1898_place', eventId: 'omdurman_1898', at: 1 },
  { lineId: 'atbara_omdurman_1898', eventId: 'omdurman_1898', at: 0 },
  { lineId: 'atbara_omdurman_1898', eventId: 'omdurman_1898', at: 1 },
  { lineId: 'alma_1854_place', eventId: 'alma_1854', at: 0 },
  { lineId: 'alma_1854_place', eventId: 'alma_1854', at: 1 },
  { lineId: 'colenso_1899_place', eventId: 'colenso_1899', at: 0 },
  { lineId: 'colenso_1899_place', eventId: 'colenso_1899', at: 1 },
  { lineId: 'leipzig_1813_place', eventId: 'leipzig_1813', at: 0 },
  { lineId: 'leipzig_1813_place', eventId: 'leipzig_1813', at: 1 },
  { lineId: 'ulundi_1879_place', eventId: 'ulundi_1879', at: 0 },
  { lineId: 'ulundi_1879_place', eventId: 'ulundi_1879', at: 1 },
  { lineId: 'plevna_1877_place', eventId: 'plevna_1877', at: 0 },
  { lineId: 'plevna_1877_place', eventId: 'plevna_1877', at: 1 },
  { lineId: 'sinope_1853_place', eventId: 'sinope_1853', at: 0 },
];

export const tsushima1905: EraEvent = {
  id: 'tsushima_1905',
  date: '1905-05-27',
  precision: 'day',
  title: 'The Battle of Tsushima',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Japan', 'Russia'],
  figures: [],
  note: 'Wikipedia and Britannica date the fight to 27 and 28 May 1905 and both name the water it was fought in as the Tsushima Strait, so the marker sits in the strait and the line spans the two days. The parts that carry the story are not evenly printed: the Japanese manoeuvre of crossing the enemy’s T appears in the shorter biographical account, while the tally of losses, all eleven Russian battleships against 117 Japanese dead, and the wounding and capture of the Russian commander after his flagship burned, appear only in the longer account, so they are credited there and not doubled. The long voyage out of the Baltic to reach the strait is likewise given its length in one account only. Both accounts place Port Arthur before that voyage and the fight in the strait, so the line runs from Port Arthur to the Tsushima Strait.',
  mapNote: 'Port Arthur, the Russian base Japan blockaded, and the Tsushima Strait, where the Baltic Fleet was destroyed on 27 and 28 May 1905.',
  levels: {
    primary: {
      cause: 'Japan had taken Port Arthur in January 1905, so the tsar sent his Baltic squadron on an enormous voyage to reach Vladivostok and rescue the army stuck in Manchuria. Japan had to destroy it on the way through.',
      what: 'On 27 and 28 May 1905 Admiral Tōgō turned his line across the oncoming Russian column in the strait off Tsushima, then sent torpedo boats in after dark. Every Russian battleship was lost.',
      consequence: 'With almost no heavy ships left, St Petersburg could no longer refuse peace, and a treaty followed that autumn. Japan stood revealed as a fearsome modern navy.',
    },
    secondary: {
      cause: 'The surrender of Port Arthur in January 1905 ended any hope of holding the Far East from a Pacific base. Instead of making peace, Nicholas II staked his prestige on a rescue fleet sent from the Baltic under Admiral Zinovy Rozhestvensky. His sailors steamed some 18,000 nautical miles over seven months, coaling in foreign harbours, hoping to reach Vladivostok, seize command of the Far Eastern seas and lift the pressure on the Russian ground army.',
      what: 'Tōgō caught the exhausted squadron in the Tsushima Strait on 27 May. The Russian flagship was knocked out early and Rozhestvensky was wounded and unconscious, so no one commanded the column. Japanese gunnery concentrated on the leading battleships and sank four before sunset; destroyer and torpedo-boat attacks continued through the darkness. Admiral Nikolai Nebogatov gave up what remained the next morning, and the wounded admiral was taken off his burning flagship only to become a prisoner.',
      consequence: 'Russian losses ran to roughly five thousand dead and six thousand captured, with just a few small vessels reaching Vladivostok; Japan paid 117 dead and lost no heavy ship. Delegates met at Portsmouth in September 1905. Japan climbed to the sixth naval power in the world, while the Romanov dynasty suffered a blow to its prestige from so public a defeat by an Asian state.',
    },
    university: {
      cause: 'The war grew out of colliding imperial claims over Korea and southern Manchuria, and through 1904 the Japanese tightened a siege ring around the naval base at Port Arthur, whose surrender came in January 1905. Rather than negotiate, the imperial court dispatched the Second Pacific Squadron from the Baltic, a political gamble entrusted to Admiral Zinovy Rozhestvensky. The force steamed roughly 18,000 nautical miles in seven months, coaling at colonial anchorages, and at the Dogger Bank it fired on British trawlers after false alarms about Japanese torpedo boats. It arrived with older, slower hulls than its opponent brought to the meeting. Its object was to make Vladivostok, join the ships based there, contest Japanese sea control and relieve the hard-pressed Russian armies ashore.',
      what: 'Contact came on the morning of 27 May 1905 in the strait between Korea and Japan. Rozhestvensky’s flagship was disabled early in the action and the admiral was wounded and unconscious, leaving a fleet that could neither concentrate its fire nor turn in company. Tōgō crossed ahead of the Russian line so that his whole broadside could bear on the head of the column, and four battleships had sunk by nightfall. Torpedo craft attacked repeatedly in the darkness, and Admiral Nikolai Nebogatov, inheriting a scattered remnant, surrendered on 28 May. Eleven battleships were lost, seven going to the bottom and four into Japanese hands; a cruiser and a couple of destroyers alone got to Vladivostok. Wireless telegraphy had let Tōgō place his scouting screens in time, and the score became the reference case for naval staffs.',
      consequence: 'Tsushima removed the naval argument for prolonging the war. With almost every heavy ship of the Baltic gone, thousands dead and thousands more in captivity, St Petersburg agreed to the Treaty of Portsmouth in September 1905. Contemporaries ranked the day with Trafalgar, and it was the first modern defeat of a European power by an Asian nation: future leaders from Atatürk to Sun Yat-sen celebrated it. Imperial Russia’s prestige was badly damaged; Barbara Tuchman later argued that the shaken European balance of power emboldened the Central Powers in 1914. Japan, meanwhile, drew the wrong lesson, convinced by so lopsided a triumph that no navy could resist it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tsushima', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Togo-Heihachiro', publisher: 'Britannica' },
  ],
  story: {
    cause: "The emperor’s far fleet sailed a huge journey to save trapped soldiers.",
    what: "A sharp captain crossed the path. Night craft finished each big warship.",
    consequence: "Few big warships remained. A bargain came before winter. A new sea power looked mighty.",
  },
};

export const tsushima1905Place: EraLine = {
  id: 'tsushima_1905_place',
  name: 'Port Arthur to Tsushima Strait',
  from: '1905-05-27',
  to: '1905-05-28',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Japan',
  summary: 'After Japan’s blockade of Port Arthur, the Russian Baltic Fleet met Tōgō’s fleet in the Tsushima Strait on 27 and 28 May 1905.',
  waypoints: [
    { name: 'Port Arthur', lat: 38.8509468, lng: 121.2568005 },
    { name: 'Tsushima Strait', lat: 34.0953726, lng: 129.8714728 },
  ],
  sources: tsushima1905.sources,
};

export const tsushima1905Links: EraLink[] = [
  { lineId: 'tsushima_1905_place', eventId: 'tsushima_1905', at: 0 },
  { lineId: 'tsushima_1905_place', eventId: 'tsushima_1905', at: 1 },
];

export const navarino1827: EraEvent = {
  id: 'navarino_1827',
  date: '1827-10-20',
  precision: 'day',
  title: 'The Battle of Navarino',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Britain', 'France', 'Russia', 'Ottoman Empire'],
  figures: [],
  note: 'Both families date the fight to 20 October 1827 and both put it in Navarino Bay on the west coast of the Peloponnese, and only Wikipedia adds the Old Style day, 8 October. The counts run by family: Wikipedia’s body gives 22 allied ships with 1,258 guns against 78 Ottoman ships with 2,180, while its own infobox counts ten ships of the line and ten frigates for the allies; Britannica gives 11 ships of the line and 9 frigates with four more against three ships of the line, 15 frigates and more than 50 other vessels. Losses are further apart, Wikipedia carrying 181 allied killed and 480 wounded against about 3,000 Ottoman dead, a figure Codrington himself doubted, and its infobox carrying 4,000 killed or wounded, 4,000 captured and 55 ships lost, while Britannica prints 700 allied dead and wounded, 6,000 Turko-Egyptian and 60 ships destroyed; the figures are kept apart rather than averaged. Whether the battle was intended divides them too: Wikipedia says it came about more by accident than by design and that Whitehall judged Codrington to have grossly exceeded his instructions, while Britannica calls the order a friendly demonstration of force that was itself confusing and holds that Codrington had agreed beforehand to force an armistice or destroy the fleet. The first shot is put differently as well, Wikipedia recording that Codrington claimed the Ottomans fired first and Britannica stating flatly that the Turks fired on a boat carrying a British message. Only Wikipedia carries the smoke that masked the ceasefire signals, the fireship alongside the Scipion, the estimate that three quarters of the Ottoman fleet was burned by its own crews, that no allied ship was sunk, and that the 40,000 Ottoman troops in the Morea were left untouched; only Britannica puts the Egyptian evacuation at within ten months. Nothing is claimed here about transports burned at Sphacteria, because neither page carries one. ',
  mapNote: 'One point at Pylos, the modern name of the town these accounts call Navarino, on the west coast of the Peloponnese. The fighting was inside the harbour, between the shore battery at Navarino fort and Sphacteria island, so the town point carries it; no march is drawn, since the fleets lay at anchor.',
  levels: {
    primary: {
      cause: 'Britain, France and Russia had signed a treaty at London demanding an armistice in the Greek war of independence, and each sent a squadron east to make the Ottomans accept it.',
      what: 'On 20 October 1827 the allied fleet under Admiral Sir Edward Codrington sailed into Navarino Bay and anchored among the Ottoman-Egyptian ships. Within two hours almost the whole Ottoman fleet was sunk or burning.',
      consequence: 'The allied victory destroyed the Ottoman-Egyptian fleet and saved the Greek republic from collapse, but the three powers had wanted pressure rather than a battle, and Codrington was blamed in London for bringing one about.',
    },
    secondary: {
      cause: 'The Greek revolt had outlasted years of fighting, and Ottoman forces reinforced by Egyptian squadrons under Ibrahim Pasha had gained the upper hand by 1827. Popular sympathy for the Greeks ran high in Britain and France, while Russia was traditionally hostile to the Ottoman Empire and well disposed to its Orthodox coreligionists. Faced with reports of massacres, the three courts each sent a squadron to back their demand for an armistice, an instruction Codrington read as permission to fight if he was fired upon.',
      what: 'The allied columns filed through the southern entrance and anchored in the free water inside the crescent, which ran in three lines from the shore battery at Navarino fort to the southern tip of Sphacteria island. Fighting began at the entrance over an Ottoman fireship being made ready against the British frigate Dartmouth, and spread along the line within minutes. Allied gunnery was heavier, faster and more accurate, and the allies counted ten ships of the line to three.',
      consequence: 'Just eight of the 78 Ottoman-Egyptian vessels were left seaworthy, and the survivors were burned or blown up by their own crews rather than surrendered. The Greek cause was saved, yet the Sultan still held central and southern Greece with some 40,000 troops. A Russian declaration of war in April 1828, a French expeditionary force in the Peloponnese and further diplomacy were needed before the allies accepted Greek independence at the London Protocol of 1830.',
    },
    university: {
      cause: 'The intervention grew out of a settlement problem: Britain and France wanted an intact Ottoman Empire as a check on Russia, yet feared that Nicholas I, who came to the throne in December 1825, would act alone for his Orthodox coreligionists. The Treaty of London of 6 July 1827 therefore coupled an armistice demand with Greek autonomy under Ottoman suzerainty, backed by squadrons. Codrington’s orders to coerce the Ottoman commander have been read two ways, as a close-range display meant to intimidate and as an open-ended instruction he exceeded; a further reading is that he hoped the Ottomans would fire first and hand him an excuse to destroy their fleet.',
      what: 'The action was an anchored knife-fight rather than a battle of manoeuvre: the allied squadrons took station inside the Ottoman crescent, Britain facing the centre and France and Russia the wings, and most ships fought at anchor, packed close. The allies mustered 22 warships with about 1,258 guns against 78 Ottoman vessels with some 2,180, yet their weight of metal and their gunnery were better, and the Ottoman fireships, the arm most feared, struck nothing after one attempt on the French Scipion. Codrington twice signalled for a ceasefire and could not be seen through the smoke. About three quarters of the armada went down, much of it destroyed by its own crews; his own return gave allied losses as 181 killed and 480 wounded.',
      consequence: 'Navarino settled nothing by itself and left everybody with a problem. Codrington was a hero to the British public and a menace in Whitehall, where it was held that he had grossly exceeded his instructions and wrecked Ottoman resistance to Russia; George IV called the outcome an untoward event, the Admiralty withheld prize money, and he was relieved in June 1828. Russia’s war of 1828-29, the Morea expedition and the Egyptian evacuation did the work the guns had begun. The London Protocol of 1830 abandoned Ottoman suzerainty, the Treaty of Constantinople of 1832 brought recognition, and the Ottoman withdrawal had already begun within ten months of the battle.',
    },
  },
  sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Navarino', publisher: 'Wikipedia' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-Of-Navarino', publisher: 'Britannica' },
  ],
  story: {
    cause: "Several governments asked for a pause in a freedom struggle. They dispatched gunboats.",
    what: "The gunboats entered a crowded harbour. Soon most enemy vessels were ablaze.",
    consequence: "The freedom struggle survived that blow. Home critics scolded the lead captain.",
  },
};

export const navarino1827Place: EraLine = {
  id: 'navarino_1827_place',
  name: 'Navarino Bay',
  from: '1827-10-20',
  to: '1827-10-20',
  domain: 'sea',
  mover: 'Allied fleet',
  summary:
    'On 20 October 1827 the British, French and Russian squadrons anchored in the harbour of Navarino, the town now called Pylos, destroyed the Ottoman and Egyptian fleet lying at anchor there.',
  waypoints: [{ name: 'Navarino (Pylos)', lat: 36.9137968, lng: 21.6963888 }],
  sources: navarino1827.sources,
};

export const navarino1827Links: EraLink[] = [
  { lineId: 'navarino_1827_place', eventId: 'navarino_1827', at: 0 },
];

export const solferino1859: EraEvent = {
  id: "solferino_1859",
  date: "1859-06-24",
  precision: "day",
  title: "Battle of Solferino",
  kind: "battle",
  fronts: ["italy"],
  countries: ["France","Sardinia","Austria"],
  figures: ["napoleon_iii","victor_emmanuel_ii","francis_joseph"],
  note: "The 1911 Encyclopaedia Britannica dates the battle 24 June 1859 at Solferino in the province of Mantua, names Napoleon III, Victor Emanuel and Francis Joseph II, and says the Austrians retired over the Mincio after a severe contest. It treats San Martino as the Sardinian fight on the allied left. The Wikipedia summary names Victor Emmanuel II and Franz Joseph I, calls the result a Franco-Sardinian victory linked to the Armistice of Villafranca, and describes a fight of more than nine hours, with Austrian losses of 2,386 killed, 10,634 wounded and 9,290 missing against allied losses of 2,313 killed, 12,102 wounded and 2,776 captured or missing.",
  mapNote: "Solferino and San Martino, south of Lake Garda, where the French and Sardinian wings fought the Austrians on 24 June 1859.",
  levels: {
    primary: {
      cause: "Napoleon III brought a French army into Lombardy beside Victor Emmanuel, the Sardinian king, to fight the Austrian emperor.",
      what: "On 24 June 1859 the armies met at the village of Solferino, and the French and Sardinian soldiers won a hard fight.",
      consequence: "The Austrian army left that field beaten, and the allied success at Solferino stood in Lombardy.",
    },
    secondary: {
      cause: "The war of 1859 in northern Italy set the Second French Empire and the Kingdom of Sardinia against the Austrian Empire. Napoleon III and Victor Emmanuel advanced through Lombardy. The Austrian emperor brought his own army onto the hills south of Lake Garda.",
      what: "Solferino, a Mantuan village on the south-west rim of those hills, became the battlefield on 24 June. Sardinians on the left fought around the hamlet of San Martino, while French infantry pressed the centre. The contest was severe, and the Austrian line gave way.",
      consequence: "The Franco-Sardinian alliance held the success of the day. Austria’s emperor no longer had an unbroken army on that ground, and the allied camp could claim the victory in Lombardy.",
    },
    university: {
      cause: "Solferino belongs to the Second Italian War of Independence, when Louis-Napoleon’s imperial policy and the House of Savoy’s hope of a larger Italian kingdom briefly coincided. The 1911 Encyclopaedia Britannica places the village in the province of Mantua, above the plain and on the southern hills of Lake Garda, which is why the armies met on a ridge rather than on an open river bank. Printed styles of the royal names differ: Victor Emanuel and Francis Joseph II in that article, Victor Emmanuel II and Franz Joseph I in later summaries.",
      what: "The allied front divided by task. The Sardinian battle on the left is often titled San Martino, after a hamlet near the Brescia–Verona railway, and it kept Benedek’s corps engaged so that brigades could not be pulled away to Solferino. French troops carried the centre. The 1911 article closes the day on a severe contest. A fuller narrative stresses fighting of more than nine hours, with thousands of dead and wounded and reports of helpless men bayoneted where they lay. Henry Dunant’s memory of that suffering became a step toward the Red Cross.",
      consequence: "The field victory is tied, in the battle summary, to the Armistice of Villafranca and the close of this war of independence. The 1911 article follows the defeated army toward the Mincio. Public memory took other paths: a shade of blue called Solferino had a brief fashion beside magenta, and Dunant’s account of the wounded outlived the day’s tactics.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Solferino",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solferino",
      publisher: "Encyclopaedia Britannica (1911)",
    },
  ],
  story: {
    cause: "Rulers from Paris and the island realm entered the northern plain. An emperor awaited them.",
    what: "One summer day the visitors beat the men of the emperor.",
    consequence: "The visitors triumphed. The host of the emperor lay broken on that plain.",
  },
};

export const victorEmmanuelIi: EraFigure = {
  id: "victor_emmanuel_ii",
  name: "Victor Emmanuel",
  role: "commander",
  country: "Sardinia",
  allegiance: "Sardinia",
  note: "One page styles him Victor Emmanuel II and king of the Piedmont-Sardinian army. The other styles him Victor Emanuel and places him with Napoleon III at the head of the Franco-Sardinian army. The numeral is not shared.",
  bio: {
    primary: "Victor Emmanuel commanded the Sardinian army beside Napoleon III and defeated the Austrians at Solferino on 24 June 1859.",
    secondary: "Victor Emmanuel headed the Sardinian columns that entered Lombardy with the French in June 1859. On 24 June those columns fought near San Martino while the French fought at Solferino. The Austrian host under Francis Joseph was beaten. His part in these pages is that command and that dated success beside Napoleon III.",
    university: "Victor Emmanuel is the Sardinian monarch both narratives place at Solferino on 24 June 1859, sharing the allied direction with Napoleon III. One narrative calls him Victor Emmanuel II and assigns him the Piedmont-Sardinian army. The other calls him Victor Emanuel and includes him in the Franco-Sardinian command. The numeral and the compound titles are not identical, so they are not merged. What they support is his personal direction of the Sardinian contingent in the allied success of that day.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Solferino", publisher: "Wikipedia" },
    { url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solferino", publisher: "Encyclopaedia Britannica (1911)" },
  ],
};

export const francisJoseph: EraFigure = {
  id: "francis_joseph",
  name: "Francis Joseph",
  role: "commander",
  country: "Austria",
  allegiance: "Austria",
  note: "One page calls him Emperor Franz Joseph I and also spells him Franz Josef. The other calls him Francis Joseph II. The spellings and the numbers differ, so the life uses the shared name without a number.",
  bio: {
    primary: "Francis Joseph commanded the Austrian army that the French and Sardinians defeated at Solferino on 24 June 1859.",
    secondary: "Francis Joseph headed the Austrian host that met the French and Sardinian columns in Lombardy. The collision came on 24 June 1859 at Solferino. His army was beaten there. The life recorded from both accounts is that command and that defeat, not a later reign or a treaty town.",
    university: "Francis Joseph is the Austrian ruler both narratives put in personal direction of the army at Solferino. One names Emperor Franz Joseph I and says the Austrian forces were personally led by him. The other says the Austrian army was commanded by Francis Joseph II. Regnal numbers and the imperial title are not printed the same way, so the life keeps the command and drops the number. The shared passage is his conduct of the Austrian contingent on 24 June 1859 and the defeat of that contingent.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Solferino", publisher: "Wikipedia" },
    { url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solferino", publisher: "Encyclopaedia Britannica (1911)" },
  ],
};

export const manilaBay1898: EraEvent = {
  id: "manila_bay_1898",
  date: "1898-05-01",
  precision: "day",
  title: "Battle of Manila Bay",
  kind: "battle",
  fronts: ["asia"],
  countries: ["United States","Spain"],
  figures: ["george_dewey"],
  note: "Wikipedia dates the battle 1 May 1898 off Manila, names George Dewey and Patricio Montojo, and quotes Dewey: ’You may fire when you are ready, Gridley.’ It gives American losses as one dead of illness and nine wounded, and Spanish losses as 77 killed and 271 wounded, while warning that ship counts differ. History.com has Dewey’s seven-ship Asiatic Squadron ordered to capture or destroy the Spanish Pacific fleet, a sighting of Luzon on 30 April, a night run past Corregidor, ten outdated Spanish warships off Cavite, and a 12:30 p.m. surrender signal from USS Petrel. It links the victory to the occupation of Manila in August and to the Treaty of Paris.",
  mapNote: "The American squadron left its anchorage at Hong Kong and fought in Manila Bay, where the Spanish ships lay off Cavite.",
  levels: {
    primary: {
      cause: "War had broken out between the United States and Spain. Commodore George Dewey, whose squadron lay at Hong Kong, was told to capture or destroy the Spanish Pacific fleet.",
      what: "On 1 May 1898 Dewey’s ships entered Manila Bay and destroyed the Spanish squadron lying there. The Americans won the fight at sea.",
      consequence: "Spain’s Pacific squadron was gone. Dewey’s ships remained in control of Manila Bay, and Spanish sea power in the islands had been wiped out in a single day’s fight.",
    },
    secondary: {
      cause: "Once Washington and Madrid were at war, Dewey’s Asiatic Squadron, anchored north of Hong Kong, received orders to capture or destroy Spain’s Pacific fleet. Those ships lay in Philippine waters, off a colonial capital that stood on Manila Bay. The commodore’s task was naval and immediate: find the enemy squadron and remove it before it could dispute an American approach to the islands.",
      what: "On 1 May 1898 Dewey took his cruisers into Manila Bay and engaged the Spanish ships anchored inside. American gunfire wrecked the defending line. A signal from the gunboat USS Petrel to the flagship reported that the enemy had surrendered. When the action ended, Spain’s Pacific fleet at Manila had ceased to exist as a fighting force, while Dewey’s ships still commanded the bay.",
      consequence: "No Spanish warship remained to dispute that hold on the water. The battle did not by itself put infantry inside the city, but it stripped the colonial capital of its naval shield. Whatever followed on land would happen under guns Madrid could no longer challenge from the sea. For Spain the Pacific fleet was written off. For the United States a distant declaration of war had become possession of the bay that served the Philippines.",
    },
    university: {
      cause: "Manila Bay was the naval consequence of a war declared in April 1898 and fought, from the American side, with a squadron already stationed on the China coast. Dewey did not have to assemble a fleet. He had to use the one on hand, the Asiatic Squadron, against a Spanish force known to be in Philippine waters. The order he carried, to capture or destroy, left little room for a blockade-and-wait strategy. Strategists of empire have since read that instruction as a choice: sea control first, political settlement afterwards. The Philippines were still a Spanish colony on the morning of the battle. They would not remain one if the squadron in the bay was annihilated before reinforcements, on either side, could change the balance.",
      what: "The action on 1 May was an annihilation of one fleet by another inside a confined bay, not a running fight across open ocean. Dewey’s ships passed into Manila Bay and found the Spanish line at anchor. His order to Olympia’s captain, to open fire when ready, fixed the commodore in public memory more firmly than any diagram of the course. The gunnery that followed sank, scuttled, or otherwise finished the Spanish warships. American loss was a single death from illness and a handful of wounded, against dozens of Spanish dead and hundreds hurt. The imbalance is stark even where later tables disagree on the exact heads. The operational fact does not shift: Spain’s Pacific squadron was removed in a day.",
      consequence: "Destroying the squadron cleared the seaward door of the islands. History written on the war traces a short chain from this morning’s gunfire to American occupation of Manila later in the summer and to the Treaty of Paris, which moved the archipelago from Spanish into United States hands. The same brief war dissolved what was left of Spain’s oceanic empire and gave Washington a possession in Asia it had not held before. Manila Bay was the hinge. Without it, troops could not have been landed under friendly guns, and the peace conference would have been dividing a different map. A harbour fight of a few hours had imperial consequences that lasted for decades.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Manila_Bay",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/may-1/the-battle-of-manila-bay",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "An admiral waited in a harbour. Fresh fighting sent him sailing.",
    what: "His vessels slipped into the wide water and sank the other fleet.",
    consequence: "The other fleet was gone. His vessels kept that water.",
  },
};

export const georgeDewey: EraFigure = {
  id: "george_dewey",
  name: "George Dewey",
  role: "commander",
  country: "United States",
  allegiance: "United States",
  note: "Both pages call him Commodore George Dewey and place him in command of the Asiatic Squadron at Manila Bay on 1 May 1898. A birth year and a death year are not in these two pages.",
  bio: {
    primary: "Commodore George Dewey led the United States Asiatic Squadron from Hong Kong into Manila Bay and destroyed the Spanish squadron on 1 May 1898.",
    secondary: "George Dewey commanded the Asiatic Squadron in the spring of 1898. His ships lay off Hong Kong until they sailed for the Philippines. On 1 May they entered Manila Bay and destroyed the Spanish squadron off Cavite. The command recorded here is that voyage and that morning’s success.",
    university: "Dewey is the American officer both narratives name at the head of the Asiatic Squadron for the Manila Bay action. One calls him commodore and says the squadron steamed into the bay on 1 May and destroyed the Spanish Pacific squadron. The other calls him Commodore George Dewey, places the squadron at anchor north of Hong Kong, and says it was ordered to capture or destroy the Spanish Pacific fleet, which it then did in the bay. Ranks above commodore, and any later political career, are outside these two accounts of the day. What they share is his conduct of the squadron from the Hong Kong anchorage to the victory of 1 May 1898.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Manila_Bay", publisher: "Wikipedia" },
    { url: "https://www.history.com/this-day-in-history/may-1/the-battle-of-manila-bay", publisher: "History.com" },
  ],
};

export const ayacucho1824: EraEvent = {
  id: "ayacucho_1824",
  date: "1824-12-09",
  precision: "day",
  title: "Battle of Ayacucho",
  kind: "battle",
  fronts: ["americas"],
  countries: ["Peru","Spain"],
  figures: ["antonio_jose_de_sucre"],
  note: "Wikipedia dates the Battle of Ayacucho, also called La Quinua, to 9 December 1824 at Pampa de Ayacucho, or Quinua, and says Antonio José de Sucre, Simón Bolívar’s lieutenant, led the independentists. It records that Viceroy José de la Serna was wounded and that José de Canterac signed the royalist capitulation. Encyclopedia.com calls the battle the decisive conflict in Peru’s war of independence and a turning point for the rest of South America, fought on the plains of Quinua, and notes that Sucre, Venezuelan by birth, became a brigadier in 1819 at twenty-four. Strength figures of 5,780 to 8,500 appear only in the campaign summary.",
  mapNote: "The plain by the town of Quinua, outside the city of Ayacucho in the Peruvian highlands, where Sucre’s army beat the royalists.",
  levels: {
    primary: {
      cause: "Spain still held the highlands of Peru after years of rebellion. An independence army under a trusted lieutenant climbed into those mountains to force a last battle.",
      what: "On 9 December 1824 that army beat the royal troops on a high plain outside the city. The viceroy was wounded, and the royal army gave up.",
      consequence: "Peru’s independence was secured on that plain. The victory also became a turning point for the freedom of the rest of South America, and the Peruvian army still marks the anniversary.",
    },
    secondary: {
      cause: "By October 1824 Simón Bolívar stood before Cusco. On 7 October he handed Antonio José de Sucre the new front along the Apurímac River and went back to Lima to seek loans and to meet a Colombian division under José Antonio Páez that would arrive too late. Royalist desertion was already heavy: 2,700 men had gone over to the independentists. Sucre, Bolívar’s lieutenant, led patriot troops of Peru and Gran Colombia.",
      what: "The battle, also called La Quinua, was fought on 9 December 1824 at the Pampa de Ayacucho, near the town of Quinua. Sucre’s independentists defeated the royalists. Viceroy José de la Serna was wounded. Second commander José de Canterac then signed the capitulation of the royalist army on the plains outside the highland city.",
      consequence: "The capitulation ended major royalist resistance in Peru and is treated as the decisive conflict of that war of independence. Laurels of the day belonged to Sucre, who had already freed Quito at Pichincha. Bolívar, negotiating money in Lima, was not on the field.",
    },
    university: {
      cause: "Sucre’s career explains the trust placed in him for the Andean front. Venezuelan by birth and raised in privilege, he became a brigadier in 1819 at twenty-four, then chief of staff. After Pichincha he was named president of Quito province, an honour he did not want. He preferred campaigning to civil self-aggrandisement. The highland operation therefore sat inside a longer patriot strategy: hold the Apurímac line, stop Spanish forces rebuilding in the sierra, and finish the viceroyalty before fresh troops from Colombia changed the balance. Spain’s own crisis, the 1820 revolt against Ferdinand VII, had already weakened royal direction from Madrid.",
      what: "The plain, around eleven thousand feet up, punished any host that arrived short of breath, food, or mules. Numbers in the surviving rolls are not stable. One figure for strength on the day is 5,780. Another range runs toward 8,500. The march had opened with a claim of 13,000 independentist soldiers. Those spreads belong to the difficulty of counting detachments in the sierra, not to doubt about who won. La Serna’s wound and Canterac’s signature are the political facts of the afternoon. A capitulation signed by the second commander, after the viceroy was hit, surrendered the royalist field army rather than a single regiment.",
      consequence: "The victory did more than clear one valley. It confirmed the Peruvian Republic and pushed remaining royal strongholds, including the long resistance at Callao and Chiloé, into a mopping-up that lasted until 1826. For the wider continent it marked the point after which Spanish reconquest of South America ceased to be a practical plan. Sucre’s reputation as hero of Peru rests on Quinua more than on the Quito presidency he disliked. The liberator’s diplomacy in Lima and the lieutenant’s highland success were two halves of the same project.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ayacucho",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/south-american-wars-independence-nineteenth-century",
      publisher: "Encyclopedia.com",
    },
  ],
  story: {
    cause: "A young commander climbed with patriots. Royal soldiers waited on the heights.",
    what: "On the heights the patriots won. The royal soldiers could not stand.",
    consequence: "A whole country broke free. Neighbouring lands took heart from that win.",
  },
};

export const antonioJoseDeSucre: EraFigure = {
  id: "antonio_jose_de_sucre",
  name: "Antonio José de Sucre",
  role: "commander",
  country: "Peru",
  allegiance: "Independence army",
  note: "One page calls him a Bolivian general of thirty-two and says he was Venezuelan by birth. The battle narrative beside it calls him Bolívar’s lieutenant and Antonio de Sucre. The age, the birthplace and the Bolivian label are not shared, so they are not in the life.",
  bio: {
    primary: "Antonio José de Sucre, Simón Bolívar’s lieutenant, commanded the independence army that won at Quinua on 9 December 1824.",
    secondary: "Sucre led the patriot troops on the plain of Quinua, outside Ayacucho, on 9 December 1824. Both accounts call him Simón Bolívar’s lieutenant and credit him with the victory over the Spanish royalists. That command, and that highland success, are the life recorded here.",
    university: "Sucre is the officer both narratives put in command on the plain of Quinua. One calls him Antonio José de Sucre, a close friend of Simón Bolívar and his lieutenant, and says he led the republican troops to victory there. The other calls him Bolívar’s lieutenant Antonio José de Sucre and says the independentist forces under him fought the royalists at Quinua on 9 December 1824. A birthplace, an age and a Bolivian rank appear on one side only and are omitted. What remains is his conduct of the army that won the independence battle that day.",
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Ayacucho", publisher: "Wikipedia" },
    { url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/south-american-wars-independence-nineteenth-century", publisher: "Encyclopedia.com" },
  ],
};

export const solferino1859Place: EraLine = {
  id: 'solferino_1859_place',
  name: 'Solferino to San Martino',
  from: '1859-06-24',
  to: '1859-06-24',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France and Sardinia',
  summary: 'On 24 June 1859 the French and Sardinian armies fought the Austrians at Solferino and at San Martino, the two places of that day’s field.',
  waypoints: [
    { name: 'Solferino', lat: 45.368581, lng: 10.566679 },
    { name: 'San Martino della Battaglia', lat: 45.4386608, lng: 10.5979528 },
  ],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Solferino", publisher: "Wikipedia" },
    { url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Solferino", publisher: "Encyclopaedia Britannica (1911)" },
  ],
};

export const solferino1859Links: EraLink[] = [
  { lineId: 'solferino_1859_place', eventId: 'solferino_1859', at: 0 },
  { lineId: 'solferino_1859_place', eventId: 'solferino_1859', at: 1 },
];

export const manilaBay1898Voyage: EraLine = {
  id: 'manila_bay_1898_voyage',
  name: 'Hong Kong to Manila Bay',
  from: '1898-04',
  to: '1898-05-01',
  domain: 'sea',
  mover: 'United States',
  summary: 'In late April 1898 Commodore George Dewey’s squadron left Hong Kong, and on 1 May it destroyed the Spanish squadron in Manila Bay.',
  waypoints: [
    { name: 'Hong Kong', lat: 22.2818333, lng: 114.1582831 },
    { name: 'Manila Bay', lat: 14.5830475, lng: 120.7728411 },
  ],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Manila_Bay", publisher: "Wikipedia" },
    { url: "https://www.history.com/this-day-in-history/may-1/the-battle-of-manila-bay", publisher: "History.com" },
  ],
};

export const manilaBay1898Links: EraLink[] = [
  { lineId: 'manila_bay_1898_voyage', eventId: 'manila_bay_1898', at: 0 },
  { lineId: 'manila_bay_1898_voyage', eventId: 'manila_bay_1898', at: 1 },
];

export const ayacucho1824Place: EraLine = {
  id: 'ayacucho_1824_place',
  name: 'Quinua and Ayacucho',
  from: '1824-12-09',
  to: '1824-12-09',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Independence army',
  summary: 'On 9 December 1824 Antonio José de Sucre’s army defeated the Spanish royalists on the plain of Quinua, outside Ayacucho.',
  waypoints: [
    { name: 'Quinua', lat: -13.0489862, lng: -74.139323 },
    { name: 'Ayacucho', lat: -13.1604269, lng: -74.2256973 },
  ],
  sources: [
    { url: "https://en.wikipedia.org/wiki/Battle_of_Ayacucho", publisher: "Wikipedia" },
    { url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/south-american-wars-independence-nineteenth-century", publisher: "Encyclopedia.com" },
  ],
};

export const ayacucho1824Links: EraLink[] = [
  { lineId: 'ayacucho_1824_place', eventId: 'ayacucho_1824', at: 0 },
  { lineId: 'ayacucho_1824_place', eventId: 'ayacucho_1824', at: 1 },
];

export const sobraon1846: EraEvent = {
  id: 'sobraon_1846',
  date: '1846-02-10',
  precision: 'day',
  title: 'Battle of Sobraon',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Britain', 'Sikh Empire'],
  figures: ['hugh_gough', 'tej_singh'],
  note: "Wikipedia dates Sobraon to 10 February 1846, calls it a British victory of the First Anglo-Sikh War, and names Tej Singh against Sir Hugh Gough and Henry Hardinge. It describes fog, a two-hour bombardment by 35 heavy guns, and Gough’s alleged reply, “Thank God!”, when told the guns were short of ammunition. Its rolls give 26,000 Sikhs with 70 guns against 20,000 Company troops, and losses of 5,000 to 8,000 against 2,383. British Battles dates the battle to 10 February 1846 on the Sutlej, names Gough and Hardinge against Tej Singh, says the victory ended the First Sikh War, and gives 15,000 British and Bengali troops with 108 guns against 40,000 Sikhs with 67 guns, with losses of 2,283 and about 9,000.",
  mapNote: 'The Punjab village of Sobraon, on the Sutlej, where Sir Hugh Gough’s East India Company army defeated Tej Singh’s Sikhs on 10 February 1846.',
  levels: {
    primary: {
      cause: "The first Sikh war was still undecided after earlier fights along the river. A large Sikh army dug in on the bank, and the British commander brought his guns and infantry against that trench.",
      what: "On 10 February 1846 fog delayed the start. When it lifted, heavy guns fired for a long time with little effect, and then the infantry broke into the Sikh position. The entrenched army was defeated.",
      consequence: "The victory on the river ended the first Sikh war. The winning general crossed the water, peace talks began within days, and his army marched toward the Sikh capital.",
    },
    secondary: {
      cause: "Sir Hugh Gough and Sir Henry Hardinge led East India Company and British troops against the Sikh Khalsa at Sobraon in the Punjab. Tej Singh commanded the Sikh army, with Lal Singh and Sham Singh Attariwala among its leaders. Sham Singh was killed. The entrenchment stood on the Sutlej. This was the battle meant to finish the First Anglo-Sikh War.",
      what: "Fog held both sides on the morning of 10 February 1846. As it lifted, thirty-five British heavy guns and howitzers opened, and the Sikh cannon replied. Two hours of bombardment barely touched the defences. Told that ammunition for the heavy pieces was running short, Gough is alleged to have answered, “Thank God!” The infantry then stormed the works. Robert Dick, commanding a division, was killed.",
      consequence: "Sobraon ended the First Sikh War. Gough crossed the Sutlej. On 14 February Gholab Singh entered the British camp to negotiate. Terms were arranged, and the army marched on Lahore. Few observers thought the fighting was truly finished. Within a year the second war began.",
    },
    university: {
      cause: "Sobraon was the hardest fight of the first war because the Khalsa stood in entrenchments with its back to the Sutlej, a position that promised either a stubborn defence or a disaster if the bank was lost. Gough’s reputation was for frontal assault when guns failed to prepare the way. The alleged remark when he heard the heavy pieces were short of ammunition captures that impatience. Hardinge, the governor-general, was with the army, so the day was political as well as tactical. The Company’s government was present to turn a victory into a treaty. Tej Singh survived in command, while Sham Singh died in the works.",
      what: "Orders of battle do not match, and the gap is too wide to ignore. One return gives the Sikhs 26,000 men and 70 guns, against 20,000 Company troops with 35 siege guns and 30 field or light guns. Another gives 40,000 Sikhs and 67 guns against 15,000 British and Bengali troops with 108 guns. Losses diverge in the same way. Sikh casualties are put at 5,000 to 8,000 with 67 guns captured, or at 9,000 killed or wounded with every one of 67 guns taken. Company losses are put at 2,383, or at 2,283. The shared facts are the date, the commanders, the fog, the long bombardment, the storm of the entrenchment, and a British victory.",
      consequence: "The sequel shows why this fight closed the First Sikh War without ending Anglo-Sikh conflict. The crossing of the Sutlej, Gholab Singh’s arrival on 14 February, and the march to Lahore produced a settlement that insiders already doubted. The second war followed within a year. Dick’s death, and the wounds to Gilbert and Penny, show that the storm was costly for the attackers even in the lower loss set. For the Khalsa, the loss of the entrenched camp and of the guns was the military end of the first war. For the Company, Lahore was a political entrance, not yet annexation.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Sobraon",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/first-sikh-war/battle-of-sobraon/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A general marched to a riverbank. A Khalsa host waited there in trenches.",
    what: "His soldiers smashed through the earthworks and beat the host waiting there.",
    consequence: "The riverbank clash ended the Khalsa stand. Credit for it sat with that general.",
  },
};

export const hughGough: EraFigure = {
  id: 'hugh_gough',
  name: 'Sir Hugh Gough',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page calls him the Bengal Army’s commander-in-chief, Sir Hugh Gough. The other calls him Major General Sir Hugh Gough. The rank and the wish to replace him are not in both, so the life keeps the name and the command at Sobraon.',
  bio: {
    primary: 'Sir Hugh Gough commanded the East India Company army that defeated Tej Singh’s Sikhs at Sobraon on 10 February 1846.',
    secondary: 'Sir Hugh Gough directed the Company troops on the Sutlej. On 10 February 1846 those troops stormed the Sikh camp at Sobraon and beat the army Tej Singh commanded. Both accounts give him that command and that victory. A governor-general’s wish to replace him is printed on one page and is not part of the command recorded here.',
    university: 'Gough is the Company commander-in-chief both narratives place over the army at Sobraon. One calls him Sir Hugh Gough and describes dismay at his head-on tactics. The other calls him Major General Sir Hugh Gough and credits him with the hard-fought victory of 10 February 1846 on the bank of the Sutlej, against Tej Singh. The wish to remove him, and the rank of major general, are not printed on both pages, so the life keeps the command and the victory and drops the quarrel and the exact rank. What remains is his conduct of the Company army that defeated the Sikhs at Sobraon that day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sobraon', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-sobraon/', publisher: 'British Battles' },
  ],
};

export const tejSingh: EraFigure = {
  id: 'tej_singh',
  name: 'Tej Singh',
  role: 'commander',
  country: 'Sikh Empire',
  allegiance: 'Sikh Empire',
  note: 'Both pages name Tej Singh as a Sikh commander at Sobraon. One adds Lal Singh beside him and says Tej Singh left the battlefield early. The other names Tej Singh alone and does not print that departure. The life keeps the shared command.',
  bio: {
    primary: 'Tej Singh commanded the Sikh army that Sir Hugh Gough’s troops defeated at Sobraon on 10 February 1846.',
    secondary: 'Tej Singh is named on both pages as a Sikh commander at Sobraon. The Company army under Sir Hugh Gough attacked his camp on 10 February 1846 and defeated it. The life recorded here is that command and that defeat. A claim that he left the field early is printed on one page only, so it is not part of the life.',
    university: 'Both accounts of Sobraon place Tej Singh over the Sikh army opposite Sir Hugh Gough. One calls him, with another officer, a commander of the Sikh army and later says he had left the battlefield early. The other names him alone as the Sikh commander against Major General Sir Hugh Gough on 10 February 1846 and does not print an early departure. The second officer and the early departure are therefore omitted. The life keeps his command of the Sikh army at Sobraon and the defeat of that army by Gough’s troops.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sobraon', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-sobraon/', publisher: 'British Battles' },
  ],
};

export const gujrat1849: EraEvent = {
  id: 'gujrat_1849',
  date: '1849-02-21',
  precision: 'day',
  title: 'Battle of Gujrat',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Britain', 'Sikh Empire'],
  figures: ['hugh_gough'],
  note: "Wikipedia calls Gujrat a decisive battle of the Second Anglo-Sikh War, fought on 21 February 1849, and says Sir Hugh Gough’s East India Company army defeated a Sikh force under Sher Singh. It records that the Punjab was annexed and Maharaja Duleep Singh deposed after the capitulation. British Battles spells the place Goojerat and the general Shere Singh, dates the battle 21 February 1849, and follows General Gilbert to the surrender at Rawalpindi on 14 March and into Peshawar on 21 March. Gun and loss totals differ between the two extracts.",
  mapNote: 'The Punjab city of Gujrat, which one account spells Goojerat, where Sir Hugh Gough’s army defeated the Sikh army on 21 February 1849.',
  levels: {
    primary: {
      cause: "A second war with the Sikhs was being decided in the Punjab. The British general faced the last large Sikh army, which had gathered by a city on the Chenab after earlier defeats.",
      what: "On 21 February 1849 his British and Indian troops beat that army in a methodical battle. The Sikh line was broken, and its guns were lost.",
      consequence: "The defeated army was pursued. Its leaders surrendered within weeks, the war ended, and the Punjab was taken into the Company’s lands. The young maharaja lost his throne.",
    },
    secondary: {
      cause: "Gujrat was the decisive battle of the Second Anglo-Sikh War. The East India Company fought a Sikh army in rebellion against Company control of the Sikh Empire. The child Maharaja Duleep Singh was already in British custody in Lahore. Sir Hugh Gough commanded the British regulars and Bengal troops. Shortage of supplies had pulled the Sikh host east from Rassool toward the fertile country on the Chenab. Afghan cavalry came with Chattar Singh’s contingent.",
      what: "On 21 February 1849 Gough’s army destroyed the last Sikh field force. Sher Singh commanded the Sikhs. The fight was more orderly than the costly earlier clash at Chillianwala. Gilbert took up the pursuit next day. Many stragglers went home across the Chenab once they gave up their arms. The remnants retreated over the Jhelum. Gilbert reached Rawalpindi on 14 March and received the surrender of Sher Singh and Lal Singh.",
      consequence: "On 19 March Gilbert crossed the Indus at Attock after the Afghan contingent, and on 21 March his troops entered Peshawar. The war was over. After the Sikh army capitulated, the Punjab was annexed to the Company’s territories and Duleep Singh was deposed. This engagement, not the earlier ones, made annexation possible.",
    },
    university: {
      cause: "Gough came to the last trial under a cloud. Chillianwala had damaged confidence in his handling of the army, yet he was still in command. The Sikh concentration was a rebellion against a residency that already held the child maharaja, not a war between two fully independent states. Afghan participation, through a son of Dost Mohammed and through Chattar Singh, tied the day to the memory of the First Afghan War, in which Dost Mohammed had humiliated a British invasion. Lieutenant Hodson’s watch at Wazirabad shows the fear of a crossing above the city as much as of a stand at it. Supply, not a grand design, had pulled the Sikh march east from Rassool onto better crops.",
      what: "Artillery mass is the tactical theme. The Company brought a very large gun line, described as over 96 field guns and 67 siege guns with about 24,000 men, against a Sikh force given as 20,000 with 59 guns. Those figures are not the only set. A pursuit narrative estimates Sikh casualties at 2,000 killed, wounded, and captured, with 56 guns lost. The battle roll gives Company losses as 96 killed and 710 wounded, and Sikh losses as unknown or about 4,000, with 53 guns captured. Contemporaries contrasted this methodical destruction of the Khalsa line with the muddle of Chillianwala. The place name varies between Gujrat and Goojerat, and the Sikh general’s name between Sher Singh and Shere Singh. They are the same city and the same commander.",
      consequence: "Annexation followed capitulation within days of the pursuit, not after months of siege. Gilbert’s march, the halt, then Rawalpindi, Attock, and Peshawar, was the operational proof that no second Sikh army remained and that the Afghan contingent would not restart the war. Deposing Duleep Singh and adding the Punjab to Company territory changed the map of north-west India. The second war ended here in a way the river fights of the first war had not. A clean gunners’ victory was also the last political act of the Sikh Empire.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Gujrat",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/second-sikh-war/battle-of-goojerat/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "The same general brought red-coats and local soldiers. They faced a last Khalsa gathering.",
    what: "Cannon and infantry crushed that gathering on the Punjabi plain.",
    consequence: "The Khalsa gathering was finished. Honour for the result stayed with the general.",
  },
};

export const paardeberg1900: EraEvent = {
  id: 'paardeberg_1900',
  date: '1900-02-27',
  precision: 'day',
  title: 'Battle of Paardeberg',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'Boers'],
  figures: ['lord_roberts', 'piet_cronje', 'herbert_kitchener'],
  note: "Wikipedia dates Paardeberg, or Perdeberg, from 18 to 27 February 1900 at Paardeberg Drift in the Orange Free State, and calls the result an Anglo-Canadian victory. It names Roberts, Kitchener, John French, Thomas Kelly-Kenny, and William Dillon Otter against Piet Cronje, Christiaan De Wet, and Naas Ferreira, with 15,000 men against 7,000. Losses are given as 348 killed and 942 wounded against 350 killed and wounded and 4,019 captured. British Battles dates the surrender to 27 February 1900, places the field on the Cape Colony border with the Orange Free State, gives the same strengths, and says Cronje surrendered to the Highlanders and to Lord Roberts. It points to Conan Doyle, Rayne Kruger, Thomas Pakenham, and Louis Creswicke for fuller accounts.",
  mapNote: 'Paardeberg, on the Orange Free State side of the Cape Colony border, where Piet Cronje’s Boer army surrendered to Lord Roberts on 27 February 1900.',
  levels: {
    primary: {
      cause: "Lord Roberts led a British offensive against Piet Cronje, whose Boer army stood at Paardeberg during the campaign fought towards Kimberley.",
      what: "The battle ran from 18 February 1900 to 27 February. About 15,000 British troops fought about 7,000 Boers, and on the last day Cronje surrendered.",
      consequence: "Roberts took Cronje’s army. The surrender was a heavy blow to the Boer republics and a clear British victory in the field.",
    },
    secondary: {
      cause: "Roberts and Kitchener now directed the British army against Cronje, who had spent the previous months fighting Lord Methuen along the western edge of the Orange Free State. The aim of that advance had been the relief of Kimberley. By February 1900 Cronje was at Paardeberg with about 7,000 men, and British strength on the spot had risen to about 15,000. The ground lay where Cape Colony meets the Free State. Numbers and guns favoured a long squeeze rather than a single rush.",
      what: "Fighting lasted from 18 February until 27 February, a close battle rather than one charge. Highland regiments were in the front of the final scenes, and the artillery of the field force, with naval guns among it, kept the Boer position under pressure. Cronje did not get his army away. On 27 February he surrendered to Roberts. The prints of that morning show a formal capitulation: the Boer commander giving up the force he had led on this front since the start of the western campaign.",
      consequence: "The capitulation removed Cronje’s army from the war as a formed body. For the South African Republic and the Orange Free State it was a public disaster, because a senior general and the men still with him had yielded together. For Roberts it was the first great fruit of his takeover of the western effort. The war went on, but the force that had stood in the path of the advance on this front had ceased to exist.",
    },
    university: {
      cause: "Paardeberg sits at the hinge between the failed western offensive of late 1899 and the campaign Roberts was sent to repair. Methuen’s earlier battles along the Free State border had not broken Cronje, and Kimberley remained the political prize that made this axis matter. Once Roberts and Kitchener took the field, the problem changed from relieving a town by frontal marches to fixing a Boer army that had withdrawn to a river position and could still be reinforced if the ring was loose. About 15,000 imperial troops against about 7,000 Boers made a siege of the laager rational and a quick assault expensive. Canadian infantry, William Dillon Otter among their officers, and British battalions under Kelly-Kenny and French, were parts of a coalition army the earlier Natal disasters had not fielded in this strength.",
      what: "From 18 February to the surrender on 27 February the battle was a tightening cordon punctuated by attacks on trenches. A Canadian assault on a Boer trench, recorded for 21 February, shows that the investment was not passive. Kitchener’s instinct for immediate attack and Roberts’s preference for closing the exits are both visible in the way the week is remembered: costly pushes, then a decision to let hunger, shellfire, and encirclement do what another frontal day might waste. Christiaan De Wet and other Boer leaders remained outside the trap. They could not, in the event, open it. On 27 February the Highlanders received Cronje’s surrender and Roberts took the capitulation in person. Banjo Paterson, writing for the Sydney Morning Herald from beside the New South Wales Lancers, left one of the embedded narratives of that morning.",
      consequence: "The yield was an army deleted from the Boer order of battle, not merely a ridge occupied. Imperial dead and wounded ran into the hundreds, and the prisoners taken with Cronje numbered in the thousands, a victory bought with a hard week’s casualties and paid for by the near-total capture of the force engaged. Conan Doyle, Thomas Pakenham, and Rayne Kruger all had to give the week a chapter: it is the moment the western campaign stopped reacting to Cronje and started to move. The republics fought on. They fought without the general who had blocked this road, and Roberts could treat the Orange Free State as country to be crossed rather than as a front locked by one intact command.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Paardeberg",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/second-boer-war/battle-of-paardeberg/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A great chief sent his men through open country. A farmer leader waited.",
    what: "The clash lasted many days. At the end the farmer leader yielded.",
    consequence: "Yielding handed the farmer leader’s whole crowd to the great chief.",
  },
};

export const lordRoberts: EraFigure = {
  id: 'lord_roberts',
  name: 'Lord Roberts',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page calls him Field Marshal Lord Roberts. The other calls him Lord Roberts. The field marshal’s rank is not shared, so the life uses Lord Roberts.',
  bio: {
    primary: 'Lord Roberts commanded the British offensive to which Piet Cronje surrendered at Paardeberg on 27 February 1900.',
    secondary: 'Lord Roberts took personal direction of the British offensive in February 1900. At Paardeberg that offensive brought Piet Cronje’s Boer army to surrender on 27 February. Both accounts give Roberts that command and that surrender. A field marshal’s rank is printed on one page and is not used here.',
    university: 'Roberts is the British officer both narratives put over the offensive that ended with Piet Cronje’s surrender at Paardeberg. One calls him Field Marshal Lord Roberts and says that in February 1900 he assumed personal command of a reinforced offensive. The other calls him Lord Roberts and says Cronje surrendered to him on 27 February 1900. The field marshal’s rank is not on both pages, so it is dropped. Lord Kitchener is named beside him on both pages and already has a life, so he is not retold. What remains is Roberts’s command and his receipt of the surrender on 27 February 1900.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Paardeberg', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-boer-war/battle-of-paardeberg/', publisher: 'British Battles' },
  ],
};

export const pietCronje: EraFigure = {
  id: 'piet_cronje',
  name: 'Piet Cronje',
  role: 'commander',
  country: 'Boers',
  allegiance: 'Boers',
  note: 'One page prints Piet Cronjé, with an accent, and calls him a Boer general. The other prints Piet Cronje and General Cronje. The accent is not shared, so the life uses Piet Cronje.',
  bio: {
    primary: 'Piet Cronje commanded the Boer army that surrendered to Lord Roberts at Paardeberg on 27 February 1900.',
    secondary: 'Piet Cronje led the Boer force that held the works at Paardeberg. British troops under Lord Roberts attacked that force from 18 February 1900, and on 27 February Cronje surrendered. Both accounts give him that command and that surrender. One page accents his surname and the other does not, so the life uses the letters they share.',
    university: 'Cronje is the Boer commander both narratives place at Paardeberg opposite Lord Roberts. One calls him Boer General Piet Cronjé and describes a column caught while retiring. The other calls him Piet Cronje and General Cronje, and says his army surrendered to Roberts on 27 February 1900. The accent and the retirement are not shared, so they are omitted. A second British officer, Lord Kitchener, appears in the assaults and already has a life. The life kept here is Cronje’s command of the Boer army and his surrender at Paardeberg on that February day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Paardeberg', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-boer-war/battle-of-paardeberg/', publisher: 'British Battles' },
  ],
};

export const paardeberg1900Place: EraLine = {
  id: 'paardeberg_1900_place',
  name: 'Kimberley to Paardeberg',
  from: '1900-02',
  to: '1900-02-27',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'After the relief of Kimberley, British troops caught Piet Cronje’s army at Paardeberg on the Modder River, and Cronje surrendered on 27 February 1900.',
  waypoints: [
    { name: 'Kimberley', lat: -28.7383012, lng: 24.7642251 },
    { name: 'Paardeberg', lat: -28.9815852, lng: 25.0938735 },
  ],
  sources: paardeberg1900.sources,
};

export const paardeberg1900Links: EraLink[] = [
  { lineId: 'paardeberg_1900_place', eventId: 'paardeberg_1900', at: 0 },
  { lineId: 'paardeberg_1900_place', eventId: 'paardeberg_1900', at: 1 },
];

export const sobraon1846Place: EraLine = {
  id: 'sobraon_1846_place',
  name: 'Sobraon and Lahore',
  from: '1846-02-10',
  to: '1846-02-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'On 10 February 1846 Sir Hugh Gough’s army defeated the Sikhs at Sobraon, and the British then marched on Lahore.',
  waypoints: [
    { name: 'Sobraon', lat: 31.1798362, lng: 74.8521709 },
    { name: 'Lahore', lat: 31.5656822, lng: 74.3141829 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sobraon', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-sobraon/', publisher: 'British Battles' },
  ],
};

export const sobraon1846Links: EraLink[] = [
  { lineId: 'sobraon_1846_place', eventId: 'sobraon_1846', at: 0 },
  { lineId: 'sobraon_1846_place', eventId: 'sobraon_1846', at: 1 },
];

export const gujrat1849Place: EraLine = {
  id: 'gujrat_1849_place',
  name: 'Gujrat and Rawalpindi',
  from: '1849-02-21',
  to: '1849-03-14',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'On 21 February 1849 Gough’s army defeated the Sikhs at Gujrat, and Gilbert afterwards received their surrender near Rawalpindi.',
  waypoints: [
    { name: 'Gujrat', lat: 32.5686782, lng: 74.0714810 },
    { name: 'Rawalpindi', lat: 33.5915446, lng: 73.0537210 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gujrat', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-sikh-war/battle-of-goojerat/', publisher: 'British Battles' },
  ],
};

export const gujrat1849Links: EraLink[] = [
  { lineId: 'gujrat_1849_place', eventId: 'gujrat_1849', at: 0 },
  { lineId: 'gujrat_1849_place', eventId: 'gujrat_1849', at: 1 },
];


export const talavera1809: EraEvent = {
  id: 'talavera_1809',
  date: '1809-07-28',
  precision: 'day',
  title: 'Battle of Talavera',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Spain', 'France'],
  figures: ['duke_of_wellington', 'joseph_bonaparte', 'cuesta'],
  note: "Oman treats 27 July as preliminary and still calls both days Talavera. Bodart dates the battle 27–28 July. The victory is also dated 28 July alone, on the Tagus south-west of Madrid. Gates and Oman put the French near 46,138 with 80 guns. Allies are given as about 20,641 British with 30 guns and about 34,993 Spanish. The French left wounded and two artillery brigades. Wellesley became Viscount Wellington of Talavera. In the later retreat the British abandoned baggage, ammunition and the captured guns. Ocaña in November ended another Spanish attempt on Madrid.",
  mapNote: 'The town of Talavera, south-west of Madrid on the Tagus, where Sir Arthur Wellesley’s army and General Cuesta’s Spaniards met Joseph Bonaparte’s French army on 28 July 1809.',
  levels: {
    primary: {
      cause: "Sir Arthur Wellesley and General Cuesta brought British and Spanish troops to Talavera to strike at King Joseph Bonaparte’s French army near Madrid.",
      what: "On 28 July 1809 French attacks failed to break the allied line south of the capital.",
      consequence: "Joseph’s army drew off. The allies kept the ground, and Wellesley took his title from the town.",
    },
    secondary: {
      cause: "On 2 July Wellesley crossed from Portugal into Spain to act with Cuesta and Venegas against the French in Madrid. Joseph, the king Napoleon had imposed, marched to meet them on the Tagus road in New Castile, with Jourdan and Victor beside him.",
      what: "The main blows fell on 28 July along the bank of the Tagus. British, German and Spanish infantry held while French columns came on. At daylight the mass of Joseph’s force was gone, leaving wounded men and two brigades of guns on the field.",
      consequence: "Wellesley was made Viscount Wellington of Talavera for the stand. He still distrusted Spanish promises of food and wagons, and he would not live off the country as the French did. A later retreat dumped baggage, ammunition and the captured pieces. Madrid was not taken.",
    },
    university: {
      cause: "Talavera opened the late Spanish campaign of 1809 and exposed the fragility of an allied plan that required Cuesta and Venegas to move with a British army unable to feed itself. Wellesley entered Spain on 2 July intending a joint blow at Madrid. Joseph Bonaparte, with Jourdan and Victor, had his own offensive, including Soult’s rebuilt corps threatening Portugal after the Douro. Oman’s reading, that the 27th was preliminary and the battle embraces both days, sits beside Bodart’s statistical span of 27–28 July and beside narratives that date the victory to the 28th alone. The calendar disagreement changes the headline more than the ground.",
      what: "The defensive fight south-west of Madrid, on the road from the Portuguese frontier, kept an allied line that French assaults did not rupture. Compiled strengths put Joseph near 46,000 with eighty guns, Wellesley near 20,600 with thirty guns, and Cuesta’s Spaniards near 35,000, figures that should stay in their ranges. By morning the bulk of the French had retired, abandoning wounded and two artillery brigades. That withdrawal, more than a dramatic pursuit, is the tactical close. The British army’s inability to subsist without transport is the logistical fact underneath the musketry: an ally that could not feed Wellington could not turn a held field into a march on the capital.",
      consequence: "The honour, Viscount Wellington of Talavera and of Wellington, fixed the day in British political memory. Operationally the victory was brittle. Distrust of Spanish supply became a reason to avoid another deep advance, and the subsequent retreat abandoned baggage, ammunition and the guns taken on the field. Talavera therefore reads as a successful defensive battle that did not unlock central Spain, and as evidence that coalition warfare failed when food and wagons were treated as someone else’s problem.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Talavera",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-talavera/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Red-coats and local friends faced a king’s columns below a capital.",
    what: "The king’s columns struck hard. The red-coat row still held its place.",
    consequence: "The king never seized the position. The friends stayed where they stood.",
  },
};

export const cuesta: EraFigure = {
  id: 'cuesta',
  name: 'General Cuesta',
  role: 'commander',
  country: 'Spain',
  allegiance: 'Spain',
  note: 'One page calls him General Gregorio García de la Cuesta. The other calls him General Cuesta. The personal names are not in both, so the life uses General Cuesta, the style both pages print for the Spanish commander at Talavera.',
  bio: {
    primary: 'General Cuesta commanded the Spanish army that stood with Sir Arthur Wellesley’s troops at Talavera on 28 July 1809.',
    secondary: 'General Cuesta led the Spanish troops who joined Sir Arthur Wellesley’s British army at the town of Talavera. On 28 July 1809 those troops held a line against Joseph Bonaparte’s French army. Both accounts give Cuesta that Spanish command and that day. A longer personal name printed on one page is not used in this life.',
    university: 'Cuesta is the Spanish general both narratives place beside Sir Arthur Wellesley at Talavera on 28 July 1809. One calls him General Gregorio García de la Cuesta and says his army fought in operations against the French who held Madrid. The other calls him General Cuesta and says his army formed a defensive line from the town of Talavera while Wellesley faced King Joseph Bonaparte. The fuller name and the Madrid wording are not shared, so they are omitted. The life kept here is his command of the Spanish army on that line and on that July day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Talavera', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-talavera/', publisher: 'British Battles' },
  ],
};

export const salamanca1812: EraEvent = {
  id: 'salamanca_1812',
  date: '1812-07-22',
  precision: 'day',
  title: 'Battle of Salamanca',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'Spain', 'France'],
  figures: ['duke_of_wellington', 'marmont'],
  note: "Wikipedia dates the battle 22 July 1812 at Arapiles, near Salamanca, records Marmont, Bonet and Clauzel wounded, and says the French then abandoned Andalusia. Its ranges, drawn from Bodart, Gates and Eggenberger, run from 42,000 to 49,647 French and 46,000 to 51,949 allies, with French casualties of 12,000 to 17,000 and allied casualties of 4,800 to 5,200. British Battles calls the action Los Arapiles, places it between Ciudad Rodrigo and Madrid, gives round figures near 50,000 allies and 52,000 French, and links the victory to the recapture of Madrid.",
  mapNote: 'Arapiles in Spain, also called Los Arapiles, where the Earl of Wellington’s allied army defeated Marshal Marmont’s French army on 22 July 1812.',
  levels: {
    primary: {
      cause: "In the Peninsular War, Wellington led British, Portuguese and Spanish troops against Marshal Marmont’s French Army of Portugal.",
      what: "On 22 July 1812 he struck at Arapiles, also called Los Arapiles, near Salamanca. Heavy cavalry broke French infantry, and Marmont was wounded.",
      consequence: "The French army was beaten. The victory loosened their grip in Spain and opened the way towards Madrid.",
    },
    secondary: {
      cause: "Wellington’s target was the road from Ciudad Rodrigo, on the Portuguese frontier, towards the Spanish capital, which Marmont’s Army of Portugal was holding. Irregular bands were encouraged across the country so French garrisons could not mass. Hill, with a large corps on the Guadiana east of Badajoz, was there to stop D’Erlon or Soult crossing north to Marmont’s rescue.",
      what: "On 22 July the collision came on the Arapiles ridges. Le Marchant’s heavy cavalry brigade charged home. One battalion was overrun after a single volley, and Brennier’s leading regiment, the 22nd of the Line, was struck in turn. Marmont fell wounded, and divisional generals Bonet and Clauzel were hit as the French order came apart. Allied foot and horse finished a collapse rare among careful linear armies.",
      consequence: "Marmont’s host left the field ruined, with a large haul of prisoners. French commanders then gave up Andalusia. The allies retook Madrid, though they could not yet hold the centre of Spain for good. The day became the clearest allied success of Wellington’s western campaign in 1812.",
    },
    university: {
      cause: "The 1812 design turned on keeping the French marshals apart. A containing corps on the southern river stopped the Andalusian armies from marching to join the Army of Portugal. Guerrillas fixed scattered garrisons that would otherwise have thickened the column on the frontier road. The allied mass, British, Portuguese and Spanish together, was at last large enough to punish a mistake between the border fortress and the capital. The political object was the capital and the morale of Spanish resistance, not a decorative charge.",
      what: "Printed strengths will not sit still. Gaston Bodart’s compilation and David Gates’s Peninsular history, both cited in the usual modern summary, give French numbers from 42,000 to 49,647 and allied numbers from 46,000 to 51,949. A rounder sketch says about 50,000 allies and 52,000 French. Losses are wider still: French killed and wounded up to 6,000 or 10,000 plus some 7,000 captured, a total between 12,000 and 17,000 in the spans of Gates, Bodart and Eggenberger, against allied killed and wounded of 4,800 to 5,200, of whom the British share is 3,129, the Portuguese 2,038 and the Spanish a handful. The honest result is a break of Marmont’s army and a large bag of captives, not a false exactness about the remainder.",
      consequence: "The operational dividend was the temporary loss of Andalusia and the reoccupation of Madrid. Neither followed from horsemen alone. They followed because the Army of Portugal could no longer cover the capital or support the south. The limit matters as much as the triumph. A victory that empties a region still needs magazines, garrisons and a safe road back to Portugal, and 1812 did not expel the French from Spain. Scholars treat the ridges as Wellington’s finest tactical hour and as proof the coalition had ceased to be a mere raiding force tied to the frontier. Even the name shifts among Salamanca, Los Arapiles and Les Arapiles, three staffs describing one piece of ground.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Salamanca",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-salamanca/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A cautious chief watched an enemy leader stretch his columns too thin.",
    what: "He struck the gap between those columns. The enemy leader was beaten.",
    consequence: "The beaten columns scattered. Soon the friends marched toward the capital.",
  },
};

export const marmont: EraFigure = {
  id: 'marmont',
  name: 'Marshal Marmont',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him Marshal Auguste Marmont. The other calls him Marshal Marmont. The forename is not in both, so the life keeps the rank and the surname shared by the two accounts of Salamanca.',
  bio: {
    primary: 'Marshal Marmont commanded the French army that the Earl of Wellington’s allied troops defeated at Arapiles on 22 July 1812.',
    secondary: 'Marshal Marmont directed the French army at Arapiles, also called Los Arapiles, during the Peninsular War. On 22 July 1812 the Earl of Wellington’s allied troops defeated that army. Both accounts give Marmont the French command and the defeat. A forename printed on one page, and a wound printed on one page, are not part of the life recorded here.',
    university: 'Marmont is the French marshal both narratives place over the army opposite the Earl of Wellington at Arapiles on 22 July 1812. One calls him Marshal Auguste Marmont and notes that he was wounded. The other calls him Marshal Marmont and credits Wellington with a victory over his army, without the forename and without the wound. Those extras are omitted. The life keeps his command of the French army in Spain and the defeat of that army at Arapiles on that July day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamanca', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-salamanca/', publisher: 'British Battles' },
  ],
};

export const vitoria1813: EraEvent = {
  id: 'vitoria_1813',
  date: '1813-06-21',
  precision: 'day',
  title: 'Battle of Vitoria',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'Spain', 'France'],
  figures: ['duke_of_wellington', 'joseph_bonaparte'],
  note: "Wikipedia dates Vitoria 21 June 1813 in the Basque Country, names Joseph, Jourdan, Gazan, d’Erlon and Reille against Wellington, Graham, Hill, Picton and the Spanish generals Longa, Morillo and Alava, and counts 57,000 to 60,000 French with 153 guns against 81,000 to 90,000 allies. Its loss list is 7,970 French, including 151 guns, against 5,158 allied casualties. British Battles stresses the move of supply from Lisbon to Santander, Joseph’s treasure convoys, and the question of why Graham did not push across the Durana bridge against Reille.",
  mapNote: 'Vitoria in Spain, where Wellington’s army defeated Joseph Bonaparte’s French army on 21 June 1813.',
  levels: {
    primary: {
      cause: "In 1813 Joseph Bonaparte gathered a French army at Vitoria in northern Spain. Wellington came on with British, Portuguese and Spanish troops.",
      what: "On 21 June Wellington’s attack broke Joseph’s line. The French were driven off the field in the north-east, south of Bilbao.",
      consequence: "Joseph lost the battle and the baggage his army had dragged north. The win carried the Peninsular War up towards the French frontier.",
    },
    secondary: {
      cause: "Napoleon, absorbed by the Russian disaster and what followed, had left his brother Joseph in nominal charge in Spain and had misjudged Wellington as a general who would stay quiet after Badajoz. Instead the allied army moved its magazines from Lisbon to Santander and crossed the hard country of the north-west. Guerrilla roads slowed Joseph’s letters, so he could not pull every corps in before the blow. He sent convoys of coin and valuables ahead.",
      what: "On 21 June 1813 the collision came south of Bilbao, close to the mountains and the border. Wellington launched the Fourth Division while Hill, Picton, Cole and Dalhousie handled other columns, and Spanish leaders Longa, Morillo and Alava fought with them. Joseph’s professional adviser was Jourdan, with Gazan, d’Erlon and Reille over the corps. Concentric pressure broke the French order, and wagons choked the roads in rear.",
      consequence: "The retreat dissolved among treasure carts and abandoned stores. Joseph could not rebuild a credible line in front of the peaks. Because food now came from a Biscay port rather than from distant Lisbon, the advance could continue. The last French defensive belt in the north-east of Spain had been cut.",
    },
    university: {
      cause: "Vitoria was the invoice for a divided imperial attention. After 1812 the emperor’s main mass lay in the east, and the Spanish theatre was left to a brother-king whose orders travelled through country that guerrillas owned after dark. Shifting magazines from the Tagus mouth to Santander mattered as much as any flank march. Without that commissariat the mountain approach would have starved the columns before Joseph and Jourdan could be brought to action. The attacking host was a coalition in the literal sense: British divisions, Portuguese brigades, and Spanish regulars and irregulars.",
      what: "The criticism that has lasted concerns Graham’s wing. A bridge at Durana fell to Longa when it was almost bare of defenders, and a heavy column on that flank might have struck Reille’s Army of Portugal while Gazan and d’Erlon were already in trouble. The stroke came late or not at all, so a possible destruction became a decisive but incomplete rout. Joseph and Jourdan shared a muddled authority, the king political and the marshal professional, and their slowness in concentration has been blamed ever since. Wellington’s handling of the central division is the counter-example usually praised: a blow in the middle once the wings were engaged.",
      consequence: "Scale is not in serious doubt even where the arithmetic moves. French effectives are put between 57,000 and 60,000 with more than 150 guns. Allies are put between 81,000 and 90,000, with fewer pieces. A careful count gives 756 French killed, 4,414 wounded and 2,800 captured, 151 guns lost, 7,970 in all, against 5,158 allied casualties, the British share 3,675, the Portuguese 921 and the Spanish 562. Round totals elsewhere differ slightly. The military point is the vanished artillery and the baggage, which the shape of the flight confirms. Diplomatically the day belongs to the War of the Sixth Coalition as well as to Spain: it told the eastern powers that Napoleon’s southern rear was falling in. The next problems were coastal fortresses and the passes, not another defence of the capital.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Vitoria",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-vitoria/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A king’s wagons and soldiers crowded a valley. It lay in the north of the country.",
    what: "Attackers came from several sides. The king’s crowd broke and ran.",
    consequence: "The king abandoned his wagons. The valley passed out of his hands.",
  },
};

export const josephBonaparte: EraFigure = {
  id: 'joseph_bonaparte',
  name: 'Joseph Bonaparte',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages name Joseph Bonaparte at the head of the French army defeated at Vitoria on 21 June 1813. One calls him King Joseph Bonaparte. The other calls him Joseph Bonaparte, brother of the French emperor, and says he had been imposed on Spain as king. The kingship is not worded alike, so the life keeps the name and the command.',
  bio: {
    primary: 'Joseph Bonaparte commanded the French army that Wellington’s allied troops defeated at Vitoria on 21 June 1813.',
    secondary: 'Joseph Bonaparte directed the French army that had gathered at Vitoria in Spain. On 21 June 1813 Wellington’s allied troops defeated that army and drove it from the field. Both accounts give him that command and that defeat. A royal title printed in different words on the two pages is not part of the command recorded here.',
    university: 'Joseph Bonaparte is the French leader both narratives put over the army Wellington beat at Vitoria on 21 June 1813. One calls him King Joseph Bonaparte and pairs him with a marshal. The other calls him Joseph Bonaparte, brother of the French emperor, and says he had been imposed on the Spanish people as their king, with a chief of staff beside him. The kingship’s wording and the staff officer are not identical, so they are dropped. What remains is his conduct of the French army and its defeat at Vitoria on that June day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vitoria', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-vitoria/', publisher: 'British Battles' },
  ],
};

export const talavera1809Place: EraLine = {
  id: 'talavera_1809_place',
  name: 'Talavera and Madrid',
  from: '1809-07-28',
  to: '1809-07-28',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 28 July 1809 Sir Arthur Wellesley’s army and General Cuesta’s Spanish troops held the town of Talavera, south-west of Madrid, against Joseph Bonaparte’s French army.',
  waypoints: [
    { name: 'Talavera', lat: 39.9522413, lng: -4.8901772 },
    { name: 'Madrid', lat: 40.416782, lng: -3.703507 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Talavera', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-talavera/', publisher: 'British Battles' },
  ],
};

export const talavera1809Links: EraLink[] = [
  { lineId: 'talavera_1809_place', eventId: 'talavera_1809', at: 0 },
  { lineId: 'talavera_1809_place', eventId: 'talavera_1809', at: 1 },
];

export const salamanca1812Place: EraLine = {
  id: 'salamanca_1812_place',
  name: 'Salamanca to Arapiles',
  from: '1812-06',
  to: '1812-07-22',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In June 1812 the Earl of Wellington’s army advanced to Salamanca, and on 22 July it defeated Marshal Marmont at Arapiles.',
  waypoints: [
    { name: 'Salamanca', lat: 40.9651572, lng: -5.6640182 },
    { name: 'Arapiles', lat: 40.8938024, lng: -5.6454046 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Salamanca', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-salamanca/', publisher: 'British Battles' },
  ],
};

export const salamanca1812Links: EraLink[] = [
  { lineId: 'salamanca_1812_place', eventId: 'salamanca_1812', at: 0 },
  { lineId: 'salamanca_1812_place', eventId: 'salamanca_1812', at: 1 },
];

export const vitoria1813Place: EraLine = {
  id: 'vitoria_1813_place',
  name: 'Vitoria and Bilbao',
  from: '1813-06-21',
  to: '1813-06-21',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 21 June 1813 Wellington’s allied army defeated Joseph Bonaparte’s French army at Vitoria, south of Bilbao.',
  waypoints: [
    { name: 'Vitoria', lat: 42.8465088, lng: -2.6724025 },
    { name: 'Bilbao', lat: 43.2630018, lng: -2.9350039 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vitoria', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-vitoria/', publisher: 'British Battles' },
  ],
};

export const vitoria1813Links: EraLink[] = [
  { lineId: 'vitoria_1813_place', eventId: 'vitoria_1813', at: 0 },
  { lineId: 'vitoria_1813_place', eventId: 'vitoria_1813', at: 1 },
];

export const copenhagen1801: EraEvent = {
  id: 'copenhagen_1801',
  date: '1801-04-02',
  precision: 'day',
  title: 'Battle of Copenhagen',
  kind: 'battle',
  fronts: ['scandinavia'],
  countries: ['Britain', 'Denmark'],
  figures: ['hyde_parker', 'horatio_nelson'],
  note: "British Battles places the fight on 2 April 1801 off Copenhagen, under Admiral Sir Hyde Parker and Vice Admiral Lord Nelson against the Danish Crown Prince, and calls it Nelson’s hardest fleet action, fought to break a Northern Confederation of Russia, Denmark, Sweden and Prussia. The order of battle instead names Olfert Fischer and Steen Andersen Bille on the Danish side, and naval tables cite about 254–274 British killed and 367 Danish killed, with ships of the line taken. Both records agree on the date, the place and a British victory.",
  mapNote: 'The water off Copenhagen, the Danish capital, where Sir Hyde Parker’s British fleet, with Lord Nelson as his second, defeated the Danish fleet on 2 April 1801.',
  levels: {
    primary: {
      cause: "A northern league, friendly to French interests, threatened British trade, so London sent warships to the Danish capital.",
      what: "Hyde Parker held command, and on 2 April his second, Nelson, engaged the anchored Danish line.",
      consequence: "The harbour defence failed. Britain left the roadstead with a clear victory.",
    },
    secondary: {
      cause: "Early in 1801 Russia, Sweden, Prussia and Denmark entered a Northern Confederation of hostile neutrality, with France behind the combination. The Admiralty answered by sending a fleet to the Danish capital before that league could settle.",
      what: "Admiral Sir Hyde Parker kept the senior flag. Vice Admiral Lord Nelson took the inshore fight on 2 April against ships and floating batteries, many still unfit for sea. Danish crews resisted fiercely. Soldiers and townsmen replaced the fallen at the guns. British boats later pulled survivors from sinking hulls.",
      consequence: "The action closed as a British success. Nelson afterwards judged it his hardest fleet battle, and it fixed him as the navy’s foremost fighting admiral. A capital’s sea front had been forced even where shore batteries joined the ships.",
    },
    university: {
      cause: "Copenhagen belongs to the War of the Second Coalition and to the English Wars, when armed neutrality in the north met British maritime strategy. The Confederation was not a purely Danish quarrel. Russia, Sweden and Prussia sat in it beside Denmark. If those courts acted together against London, both the Baltic approaches and the political ring around France would shift. Parker’s cruise was diplomacy carried in ships, meant to split the league by beating its most exposed fleet.",
      what: "Direction of the Danish side is not a single settled name. Olfert Fischer and Steen Andersen Bille appear in the order of battle drawn on William James and on Ole Lisberg Jensen’s introduction to the Royal Danish Naval Museum. Elsewhere the Crown Prince is credited with the defence. That difference changes how initiative on the hulks and islands is read. Casualty compilations from those naval authorities run near 250 to 270 British killed and 367 Danish killed, with a large haul of prisoners and captured ships of the line, too detailed to flatten into one agreed total.",
      consequence: "Nelson dated a note from HMS Elephant in Copenhagen Roads on 2 April, signing as vice admiral under Parker, and later called the fight his hardest. The political product was a broken Danish line and a warning to the rest of the northern league. Tactically, the day showed the price of attacking prepared flotillas and forts in shoal water, with army and civilian drafts feeding the batteries. It also fixed his primacy in British naval memory, a judgement battle narratives state without ornament.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Copenhagen_(1801)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/napoleonic-wars/battle-of-copenhagen/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Britain sailed a fleet to Denmark. Nelson was aboard.",
    what: "On 2 April 1801 the ships fought off Copenhagen and won.",
    consequence: "The Danish fleet was beaten. Nelson’s name grew larger.",
  },
};

export const hydeParker: EraFigure = {
  id: 'hyde_parker',
  name: 'Sir Hyde Parker',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page calls him Admiral of the White Sir Hyde Parker. The other calls him Admiral Sir Hyde Parker. The squadron colour is not in both, so the life keeps Sir Hyde Parker and the command at Copenhagen.',
  bio: {
    primary: 'Sir Hyde Parker commanded the British fleet, with Lord Nelson as his second, that defeated the Danish fleet off Copenhagen on 2 April 1801.',
    secondary: 'Sir Hyde Parker stood over the British fleet sent against Danish ships at Copenhagen. Lord Nelson served in that fleet as second-in-command, not as the admiral in the first place. On 2 April 1801 the fleet defeated the Danish ships lying off the capital. Both accounts give Parker that command and Nelson that station beside him. The life recorded here is the command and the dated success.',
    university: 'Hyde Parker is the senior British officer each account names when the warships reached the Danish capital in April 1801. One styles him Admiral of the White and places Horatio Nelson, a vice-admiral of the blue, next to him. The other styles him Admiral Sir Hyde Parker and places Vice Admiral Lord Nelson in the post that was not the first, opposite the Danish ships. Coloured squadron titles do not match and are left aside. The record kept is his direction of those warships on the day they beat the Danes beside their capital.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Copenhagen_(1801)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/napoleonic-wars/battle-of-copenhagen/', publisher: 'British Battles' },
  ],
};

export const wagram1809: EraEvent = {
  id: 'wagram_1809',
  date: '1809-07-05',
  precision: 'day',
  title: 'Battle of Wagram',
  kind: 'battle',
  fronts: ['danube'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte'],
  note: "Bodart dates the battle 5–6 July 1809 at Wagram, north-east of Vienna, with a French victory and the coalition continuing until the Armistice of Znaim. Gill’s strengths are 171,939 men and 584–617 guns against 136,000 and 388–414 guns, and his losses 35,060 French with 21 guns and 38,870 Austrians with 20 guns. Ian Castle describes the bridged crossing, the evening attack on Deutsch-Wagram and Markgrafneusiedl, Hardegg’s defence of Baumersdorf, Lasalle’s death, and Archduke John’s late approach. He calls Wagram the largest battle up to that time. The Austrian retreat kept its order.",
  mapNote: 'The village of Deutsch-Wagram, on the Marchfeld, where Napoleon’s French army fought the Austrian army on 5 and 6 July 1809.',
  levels: {
    primary: {
      cause: "Napoleon brought his army back across the Danube onto the Marchfeld to fight the Austrians near Vienna after a failed crossing in May.",
      what: "On 5 and 6 July 1809 the two great armies fought at Wagram, and the Austrian line was forced to give way.",
      consequence: "The Austrians drew off in formed bodies. France had won the field, but peace did not come that night.",
    },
    secondary: {
      cause: "Determined not to repeat the May disaster on the river, Napoleon bridged the Danube with care, two solid bridges to Schneidergrund and on to Lobgrund, plus a lighter span for foot. Archduke Charles waited on the far side with the Hauptarmee.",
      what: "On the evening of the first day Napoleon sent Bernadotte, Eugène, Oudinot and Davout in between Deutsch-Wagram and Markgrafneusiedl. At seven the batteries opened on the Russbach line. Baumersdorf burned, but Hardegg’s Jäger and the Erzherzog Karl volunteers held the flaming village.",
      consequence: "Next day the Austrian corps each took a set road and kept their order, striking back when French horsemen and foot pressed them. Lasalle died in one of those rearguard fights. By night the armies had separated, and the French were too tired to follow. John arrived too late to matter.",
    },
    university: {
      cause: "Wagram belongs to the War of the Fifth Coalition and to the operational lesson of Aspern-Essling. Ian Castle stresses that the second Danube crossing was engineered, not improvised: paired bridges to Schneidergrund and Lobgrund, and a smaller infantry bridge, so that a repeat of the May rupture would be harder. Napoleon’s Army of Germany, with Bavarian, Saxon, Italian, Baden and Hessian contingents, faced Charles’s Hauptarmee north-east of Vienna. Gill’s counts, above 170,000 with nearly six hundred guns against about 136,000 with roughly four hundred, make this a mass battle by any earlier European standard. Castle’s judgement that it was the largest engagement yet fought is a claim about scale, not about cleanliness of victory.",
      what: "The first evening’s wedge, Bernadotte, Eugène, Oudinot and Davout between Deutsch-Wagram and Markgrafneusiedl, opened with a bombardment at seven that set Baumersdorf alight. Hardegg’s 8th Jäger and a battalion of the Erzherzog Karl volunteers stayed in the burning streets, so the Russbach position did not collapse at the first blow. The second day is the decision: French attacks failed to scatter an army that assigned each corps its own retirement road and answered pressure with local counter-attacks. Lasalle’s death in one such action is the cavalry loss that sticks in the narrative. Contact broke at nightfall. John’s horse, reaching towards Ober Siebenbrunn after five and panicking tired men at Glinzendorf, came when the issue was already settled.",
      consequence: "A French victory on the Marchfeld did not dissolve the coalition that afternoon. Charles left a disciplined army, not a mob, and the political end waited for the Armistice of Znaim. Loss tables of roughly thirty-five thousand on the French side and nearly thirty-nine thousand on the Austrian, guns included in the low twenties each, show a mutual battering rather than a cheap triumph. Exhaustion, not a vigorous pursuit, closed the field: the French camp was spread wide and too spent to keep contact. Wagram restored Napoleon’s initiative in Germany after Aspern, at a human cost that made the win look as heavy as the stake.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Wagram",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.napoleon.org/en/history-of-the-two-empires/articles/the-battle-of-wagram/",
      publisher: "Fondation Napoléon",
    },
  ],
  story: {
    cause: "The emperor marched his columns across a wide plain. Rivals waited there.",
    what: "Two hot days of cannon and musket followed. The rivals gave ground.",
    consequence: "The rivals quit the plain. The emperor’s columns kept the ground.",
  },
};

export const newOrleans1815: EraEvent = {
  id: 'new_orleans_1815',
  date: '1815-01-08',
  precision: 'day',
  title: 'Battle of New Orleans',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['United States', 'Britain'],
  figures: ['andrew_jackson', 'edward_pakenham'],
  note: "Wikipedia places the action on 8 January 1815 in today’s suburb of Chalmette, about five miles southeast of the French Quarter, and names Major General Sir Edward Pakenham against Brevet Major General Andrew Jackson. It calls the result an American victory and records a British withdrawal from Louisiana. The American Battlefield Trust calls the ground Chalmette Plantation, on the east bank of the Mississippi, dates it 8 January 1815, and describes a forward attack against mud and cotton-bale earthworks. Its battle facts give 5,700 Americans and 8,000 British, with losses of 71 and 2,034. Wikipedia’s roll totals British losses at 2,037.",
  mapNote: 'Chalmette, southeast of New Orleans, where Andrew Jackson’s United States army defeated Sir Edward Pakenham’s British army on 8 January 1815.',
  levels: {
    primary: {
      cause: "Britain spent the closing months of the War of 1812 trying to seize the Mississippi port. A redcoat column came ashore in Louisiana and marched on the city that guarded the river.",
      what: "On 8 January 1815 soldiers behind a low rampart broke the morning attack with heavy fire. The attackers fell back from the plantation ground and left the field to the defenders.",
      consequence: "The port stayed in American hands. News of the repulse made the commanding general a national hero, and the redcoats soon sailed away from Louisiana without the city they had come to seize.",
    },
    secondary: {
      cause: "Major General Sir Edward Pakenham brought the Gulf expedition to its climax after operations that had opened in September 1814. London hoped to gain New Orleans, West Florida, and perhaps the wider Louisiana Territory. Brevet Major General Andrew Jackson posted regulars, militia, and local fighters on the east bank, about five miles from the French Quarter, in today’s suburb of Chalmette.",
      what: "At first light Pakenham sent formed infantry against Jackson’s parapet of mud and cotton bales. Musketry and cannon shredded those columns. The forward gamble failed, and British dead and wounded far outnumbered the small American tally on the plantation line.",
      consequence: "Chalmette remained Jackson’s. The Gulf campaign changed nothing about who held the river mouth, yet the engagement became the war’s most famous land success for the United States and lifted Jackson to fame.",
    },
    university: {
      cause: "The five-month Gulf operation that closed at Chalmette was a maritime bid aimed at the river mouth rather than the Canadian frontier. Narratives that begin at the First Battle of Fort Bowyer treat the January clash as the peak, after Lake Borgne and the night fight at Villeré Plantation. Jean Hyacinthe de Laclotte, a Louisiana militiaman, later painted the ditch and parapet from sketches made on the spot, a creole eyewitness image that later prints still copy. Beside Jackson stood naval officer Daniel Patterson, the Choctaw leader Pushmataha, and the Barataria privateer Jean Lafitte, a coalition often flattened into a single commander’s legend.",
      what: "Pakenham’s columns advanced over open ground into a prepared position, a frontal gamble against men already dug in. Loss tables sit close together without matching. One roll totals the American side at 71 and the British side at 2,037. A second battle roll gives 71 and 2,034. Neither shift alters the scale. Memory of the morning also runs through Laclotte’s canvas, made by a militiaman who had been present, rather than through a headquarters dispatch alone.",
      consequence: "Territory did not change hands. The published result is status quo ante bellum, followed by a British withdrawal from Louisiana. Reputation moved further than the boundary. The United States could claim its greatest land success of that war, and Jackson’s name became a national possession. Strengths printed beside the loss rolls, about 5,700 Americans facing roughly 8,000 British, show a defender’s fight, not a meeting of equal hosts in the open.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_New_Orleans",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.battlefields.org/learn/war-1812/battles/new-orleans",
      publisher: "American Battlefield Trust",
    },
  ],
  story: {
    cause: "A commander lined his soldiers before a red-coat host.",
    what: "Dawn brought a frontal rush. The soldiers stopped it, and the rush collapsed.",
    consequence: "The red-coat host gained nothing. The soldiers kept their place.",
  },
};

export const andrewJackson: EraFigure = {
  id: 'andrew_jackson',
  name: 'Andrew Jackson',
  role: 'commander',
  country: 'United States',
  allegiance: 'United States',
  note: 'One page calls him Brevet Major General Andrew Jackson. The other calls him Maj. Gen. Andrew Jackson. The brevet is not in both, so the life uses Andrew Jackson.',
  story: 'He directed the defenders southeast of the city. Enemy columns failed against them early that January.',
  bio: {
    primary: 'Andrew Jackson commanded the United States army that defeated Sir Edward Pakenham’s British troops at Chalmette on 8 January 1815.',
    secondary: 'Andrew Jackson directed the United States troops who stood at Chalmette, southeast of New Orleans. On 8 January 1815 those troops defeated the British army commanded by Sir Edward Pakenham. Both accounts give Jackson that command and that success. A journey from another Gulf port, printed on one page, is not part of the command recorded here.',
    university: 'Jackson is the United States officer both narratives place over the army at Chalmette on 8 January 1815. One calls him Brevet Major General Andrew Jackson and says the American forces defeated the British assault. The other calls him Maj. Gen. Andrew Jackson and says his hastily assembled army won the day against the British force under Sir Edward Pakenham. The brevet, the major-general’s exact style, and any earlier post he had left are not printed alike, so they are omitted. The life kept is his command at Chalmette and the defeat of the British army there that January day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_New_Orleans', publisher: 'Wikipedia' },
    { url: 'https://www.battlefields.org/learn/war-1812/battles/new-orleans', publisher: 'American Battlefield Trust' },
  ],
};

export const edwardPakenham: EraFigure = {
  id: 'edward_pakenham',
  name: 'Sir Edward Pakenham',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page calls him Major General Sir Edward Pakenham and dates his death to 8 January 1815. The other calls him Gen. Sir Edward Pakenham and says he later died of his wounds. The rank and the death date are not the same wording, so the life keeps the name, the command, and the death from those wounds.',
  bio: {
    primary: 'Sir Edward Pakenham commanded the British army that Andrew Jackson’s troops defeated at Chalmette on 8 January 1815.',
    secondary: 'Sir Edward Pakenham directed the British army at Chalmette, southeast of New Orleans. On 8 January 1815 Andrew Jackson’s United States troops defeated that army. Pakenham was wounded in the battle and died of those wounds. Both accounts give him the command, the defeat, and that death. The calendar day of the death is printed on one page only, so the life does not date it.',
    university: 'Pakenham is the British officer both narratives place over the army opposite Andrew Jackson at Chalmette. One calls him Major General Sir Edward Pakenham and records his death on the day of the battle. The other calls him Gen. Sir Edward Pakenham, says he had assumed command of the expedition, and says he was hit, carried from the field, and later died of his wounds. The major-general’s rank and the day of the death are not the same wording, so they are dropped. What remains is his command of the British army at Chalmette on 8 January 1815, its defeat, and his death from wounds received there.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_New_Orleans', publisher: 'Wikipedia' },
    { url: 'https://www.battlefields.org/learn/war-1812/battles/new-orleans', publisher: 'American Battlefield Trust' },
  ],
};

export const copenhagen1801Place: EraLine = {
  id: 'copenhagen_1801_place',
  name: 'The Sound to Copenhagen',
  from: '1801-03-30',
  to: '1801-04-02',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'On 30 March 1801 a British fleet passed the Sound, and on 2 April it defeated the Danish fleet off Copenhagen.',
  waypoints: [
    { name: 'Sound', lat: 55.8344054, lng: 12.6810138 },
    { name: 'Copenhagen', lat: 55.6867243, lng: 12.5700724 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Copenhagen_(1801)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/napoleonic-wars/battle-of-copenhagen/', publisher: 'British Battles' },
  ],
};

export const copenhagen1801Links: EraLink[] = [
  { lineId: 'copenhagen_1801_place', eventId: 'copenhagen_1801', at: 0 },
  { lineId: 'copenhagen_1801_place', eventId: 'copenhagen_1801', at: 1 },
];

export const wagram1809Place: EraLine = {
  id: 'wagram_1809_place',
  name: 'Deutsch-Wagram to Markgrafneusiedl',
  from: '1809-07-05',
  to: '1809-07-06',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 5 and 6 July 1809 Napoleon’s French army fought the Austrian army on the ground between Deutsch-Wagram and Markgrafneusiedl.',
  waypoints: [
    { name: 'Deutsch-Wagram', lat: 48.2959872, lng: 16.5568452 },
    { name: 'Markgrafneusiedl', lat: 48.2666667, lng: 16.6333333 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wagram', publisher: 'Wikipedia' },
    { url: 'https://www.napoleon.org/en/history-of-the-two-empires/articles/the-battle-of-wagram/', publisher: 'Fondation Napoléon' },
  ],
};

export const wagram1809Links: EraLink[] = [
  { lineId: 'wagram_1809_place', eventId: 'wagram_1809', at: 0 },
  { lineId: 'wagram_1809_place', eventId: 'wagram_1809', at: 1 },
];

export const newOrleans1815Place: EraLine = {
  id: 'new_orleans_1815_place',
  name: 'Chalmette and New Orleans',
  from: '1815-01-08',
  to: '1815-01-08',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'United States',
  summary: 'On 8 January 1815 Andrew Jackson’s United States army defeated Sir Edward Pakenham’s British army at Chalmette, southeast of New Orleans.',
  waypoints: [
    { name: 'Chalmette', lat: 29.9427892, lng: -89.9629372 },
    { name: 'New Orleans', lat: 29.9574657, lng: -90.0629493 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_New_Orleans', publisher: 'Wikipedia' },
    { url: 'https://www.battlefields.org/learn/war-1812/battles/new-orleans', publisher: 'American Battlefield Trust' },
  ],
};

export const newOrleans1815Links: EraLink[] = [
  { lineId: 'new_orleans_1815_place', eventId: 'new_orleans_1815', at: 0 },
  { lineId: 'new_orleans_1815_place', eventId: 'new_orleans_1815', at: 1 },
];

export const corunna1809: EraEvent = {
  id: 'corunna_1809',
  date: '1809-01-16',
  precision: 'day',
  title: 'Battle of Corunna',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'France'],
  figures: ['john_moore', 'soult'],
  note: "Oman put the French above 20,000. Fortescue, following Balagny, preferred about 16,000. British infantry is 15,000 in Fortescue, 14,800 in Oman and 14,500 in Hamilton, against a return of 35,000 once Baird’s corps is included. Moore was killed. Baird was wounded. Chandler and Fortescue give about 800 to 900 British dead or wounded. Esdaile suggests under 2,000 for both sides together. Nearly 2,000 cavalry horses and as many as 4,000 artillery and train horses were slaughtered. Campaign losses from October 1808 to January 1809 may run from 4,500 to 9,000. Napoleon left the pursuit to Soult.",
  mapNote: 'Moore’s army came through Astorga to Elviña, by Corunna, where Soult attacked on 16 January 1809 and Moore was killed.',
  levels: {
    primary: {
      cause: "Sir John Moore’s retreating British army reached Corunna in Galicia, and Marshal Soult came up to stop it escaping by sea.",
      what: "On 16 January 1809 the armies fought at Elviña. Moore was mortally wounded as his men held the French off.",
      consequence: "The army got away on the ships. Moore died knowing the escape had succeeded.",
    },
    secondary: {
      cause: "Moore had stayed too long within reach of a superior pursuit. Napoleon turned back and left Soult to press the chase to the north-west corner of Galicia, where the Royal Navy was to take the troops off. Winter, hunger and a broken retreat filled the road to the port.",
      what: "Soult’s infantry, Mermet’s men among them, drove the outposts from Elviña and tried to roll up the heights and cut the harbour road. Moore was at the head of the fight and fell mortally hurt. Baird, his second, was also badly wounded and left the field. The line still held.",
      consequence: "Embarkation went ahead after the repulse. French officers felt cheated of a captured army. British rank and file took the stand as proof they could fight, and confidence returned even as the general was buried. The campaign’s wreckage was the march, not this last afternoon.",
    },
    university: {
      cause: "Corunna, or Elviña, is the battle that closed Moore’s Spanish campaign and the argument about whether he had waited too long in the interior. Once Napoleon abandoned the pursuit and handed it to Soult, the operational problem was a race to the Galician harbour in winter. Fortescue, Oman and Hamilton do not agree on the infantry present, and Oman’s French total sits well above the figure Fortescue preferred from Balagny. A return that folds Baird’s corps into a single thirty-odd thousand is a different way of counting the same retreat. The disagreement is large enough that no one parade strength should be taught as exact.",
      what: "On 16 January Soult tried to seize the western end of the position and cut the bulk of the army from the port. Mermet’s columns carried Elviña and pushed for the heights. Dragoons struggled over walls and broken ground. Moore lived long enough to hear that the attack had failed, which is why the afternoon is remembered as death at the moment of success. Esdaile’s low combined loss and Fortescue’s judgement that the two bills were about equal both resist the later habit of turning the fight into a slaughter. The killing of cavalry and artillery horses, which could not be shipped, belongs to the evacuation’s logistics rather than to the musketry on the ridge.",
      consequence: "The embarkation saved the field army and surrendered the magazine of the town, a trade Napier’s and Oman’s readers have weighed differently from the simple claim of a successful escape. Sick men were left, transports were lost, and the retreat’s wider toll from October to January remains a wide range rather than a settled figure. Politically the battle restored self-respect after a march that had looked like ruin, while Soult was denied the prisoners a pursuit is supposed to yield. Moore’s death fixed the day in British memory more firmly than the tactical geometry. The Peninsular commitment survived because the regiments, not the commander, came home.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Corunna",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/napoleonic-wars/battle-of-corunna/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Tired red-coats reached a harbour. An enemy column was close behind them.",
    what: "Shots rang on a ridge. The red-coat chief fell while his men still stood.",
    consequence: "Ships carried the survivors away. Their fallen chief stayed on shore.",
  },
};

export const johnMoore: EraFigure = {
  id: 'john_moore',
  name: 'Sir John Moore',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page calls him Lieutenant-General Sir John Moore and says he was mortally wounded. The other calls him Major-General Sir John Moore and says he was killed. The rank and the manner of the death are not the same wording, so the life keeps Sir John Moore, the command, and the death at Corunna.',
  bio: {
    primary: 'Sir John Moore commanded the British army at Corunna on 16 January 1809, and he died in the battle against Marshal Soult.',
    secondary: 'Sir John Moore directed the British troops who had retreated to Corunna in Galicia. On 16 January 1809 Marshal Soult’s French corps attacked those troops at Elviña, and Moore died in the battle. The army he had led then left by sea. Both accounts give him the command and the death. A rank printed as lieutenant-general on one page and major-general on the other is not part of the life recorded here.',
    university: 'Moore is the British officer both narratives place over the army Soult attacked at Corunna on 16 January 1809. One calls him Lieutenant-General Sir John Moore and says a mortal wound killed him after he had learned that his men had withstood the French. The other calls him Major-General Sir John Moore and records his death at the moment the army’s escape was made good, in the fight also named Elviña. The two ranks are not one title, and the last news he is said to have heard is not on both pages, so they are dropped. What remains is his command of that army, his death in the battle, and the troops’ later departure by sea.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Corunna', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/napoleonic-wars/battle-of-corunna/', publisher: 'British Battles' },
  ],
};

export const soult: EraFigure = {
  id: 'soult',
  name: 'Marshal Soult',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him Marshal of the Empire Jean de Dieu Soult. The other calls him Marshal Soult. The personal name is not in both, so the life keeps Marshal Soult and the attack at Corunna.',
  bio: {
    primary: 'Marshal Soult commanded the French corps that attacked Sir John Moore’s British army at Corunna on 16 January 1809.',
    secondary: 'Marshal Soult directed the French corps which came against the British army at Corunna. On 16 January 1809 that corps attacked at Elviña, and Sir John Moore died in the battle. The British troops nevertheless left by sea. Both accounts give Soult the attack. A longer personal name, printed on one page, is not part of the command recorded here.',
    university: 'Soult is the French officer both narratives place over the corps that attacked Sir John Moore at Corunna on 16 January 1809. One styles him Marshal of the Empire Jean de Dieu Soult and follows the attack into the village of Elviña. The other styles him Marshal Soult and pairs him with Moore as the general opposite, in the battle also called Elviña. The personal name and the imperial title’s extra words are not on both pages, so they are omitted. The British army’s departure by sea is kept, because both accounts carry it, and no claim is made that his corps stopped that departure. The life is his command of the attack in which Moore died.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Corunna', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/napoleonic-wars/battle-of-corunna/', publisher: 'British Battles' },
  ],
};

export const albuera1811: EraEvent = {
  id: 'albuera_1811',
  date: '1811-05-16',
  precision: 'day',
  title: 'Battle of Albuera',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'Spain', 'France'],
  figures: ['beresford', 'soult'],
  note: "Esdaile calls Albuera a bloody stalemate, and the formal result is inconclusive. French strength is given as 24,260 and allied strength as 35,284. French casualties run from 5,935 to 7,900. Beresford reported about 2,000 dead and 900 to 1,000 prisoners. Gazan’s intercepted dispatch spoke of some 4,000 wounded. Allied killed or wounded are 5,916 to 7,000, Napier giving 7,000, with about 1,000 captured. Blake is Joaquín in one spelling and Joachim in another. The battle was fought south-east of Badajoz while Beresford besieged the city and Wellington faced Masséna at Fuentes de Oñoro.",
  mapNote: 'The village of Albuera, near Badajoz, where Beresford’s British, Portuguese, and Spanish army fought Marshal Soult’s French army on 16 May 1811.',
  levels: {
    primary: {
      cause: "While Badajoz was besieged, Marshal Soult marched to help the French garrison, and Beresford met him at the village of Albuera with British, Portuguese and Spanish troops.",
      what: "On 16 May 1811 the armies fought a close, bloody action near the Portuguese border.",
      consequence: "Neither side won a clean finish. Soult did not break through to free Badajoz that day.",
    },
    secondary: {
      cause: "Wellington was busy with Masséna on the frontier by Ciudad Rodrigo, the fighting that became Fuentes de Oñoro. In the south, Beresford besieged Badajoz in uneasy partnership with Blake, who nominally accepted him as the senior allied general.",
      what: "Soult, with Girard, struck the allied line on 16 May south-east of the fortress. Spanish divisions under Lardizabal, Ballasteros and Zayas stood in the order with British and Portuguese brigades, and Polish lancers got among the redcoats. Beresford himself was in the press of that cavalry fight.",
      consequence: "The field was a slaughter more than a manoeuvre. Esdaile’s phrase, a bloody stalemate, fits a day that stopped a relief without crowning a victor. Badajoz remained in French hands for the time. The siege, not a parade through the breach, was still the unfinished task.",
    },
    university: {
      cause: "Albuera belongs to the divided Peninsular spring of 1811: Wellington containing Masséna in the centre while Beresford, with Blake’s Spaniards, tried to take Badajoz before Soult could save it. Blake’s acceptance of Beresford as overall commander was nominal, and the alliance on the Guadiana was already strained by pride and by different military habits. Soult’s approach forced a battle the besiegers had not wanted in the open. Calling Beresford marshal or general is a styling quarrel. The command problem was real either way: a mixed army of British, Portuguese, King’s German Legion and Spanish divisions had to fight a formed French corps with Polish cavalry on ground south-east of the fortress.",
      what: "The action of 16 May is famous for close-order butchery rather than for a clever turning movement that decided a campaign. Compiled strengths, about 24,260 French against 35,284 allies, suggest an allied advantage that the casualty lists then swallow: French loss somewhere between roughly six and eight thousand, allied killed and wounded in a similar band, Napier’s round seven thousand among them, plus a thousand prisoners. Beresford’s own report, about two thousand dead and nine hundred to a thousand prisoners, with Gazan’s intercepted talk of some four thousand wounded, is the contemporary French bill and it is not identical with later totals. Zayas, Lardizabal and Ballasteros gave the Spanish infantry its shape. The Polish lancers’ ride into British battalions is the tactical image that dominates memory, including the moment Beresford seized a lancer.",
      consequence: "Esdaile’s bloody stalemate, and the inconclusive formal result, are more honest than a victory roll-call. Soult did not march into Badajoz, and Beresford did not destroy Soult. The siege remained, politically awkward and militarily unfinished, until a later year. Loss ratios this high, for no territorial decision, shaped Wellington’s later caution about Beresford’s independent command and shaped British memory of the battle as courage without elegance. Albuera saved the blockade for a time. It did not deliver the fortress, and it cost as much as many clearer successes.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Albuera",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-albuera/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A mixed force of three nations stood by a hamlet. An enemy host approached.",
    what: "The clash was long and bloody. Neither side swept the other away.",
    consequence: "The enemy host turned aside. The city under blockade was not freed.",
  },
};

export const beresford: EraFigure = {
  id: 'beresford',
  name: 'Beresford',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page calls him General Sir William Beresford. The other calls him Marshal Beresford. The rank and the personal name are not in both, so the life keeps Beresford and the command at Albuera.',
  bio: {
    primary: 'Beresford commanded the British, Portuguese, and Spanish army that fought Marshal Soult at Albuera on 16 May 1811.',
    secondary: 'Beresford directed the mixed army which stood at the village of Albuera, near Badajoz, in the Peninsular War. On 16 May 1811 those British, Portuguese, and Spanish troops fought Marshal Soult’s French army. Soult withdrew and did not relieve Badajoz. Both accounts give Beresford that command. A personal name and a rank, each printed on only one page, are not part of the life recorded here.',
    university: 'Beresford is the allied officer both narratives place over the British, Portuguese, and Spanish troops at Albuera on 16 May 1811. One calls him General Sir William Beresford and sends him to retake Badajoz before Soult marched to relieve it. The other calls him Marshal Beresford and sets his hard fight against Soult on that May day, with the same three contingents. General and marshal, and the personal name, are not one style, so they are omitted. No table of his losses is copied. What remains is his command at the village and Soult’s failure to relieve Badajoz after the battle.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Albuera', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-albuera/', publisher: 'British Battles' },
  ],
};

export const bussaco1810: EraEvent = {
  id: 'bussaco_1810',
  date: '1810-09-27',
  precision: 'day',
  title: 'Battle of Bussaco',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'andre_massena'],
  note: "The ridge is spelled Bussaco, Buçaco and Busaco, and the marshal Masséna or Massena. Bodart and Clodfelter give the allies 32,000 to 35,765 and the French 45,774 to 58,000. Allied losses are 1,252 to 1,356. French losses are 2,456 to 4,500. Ney and Reynier led the attacks under Masséna. Wellington left the ridge when his left could be turned, entered the Lines of Torres Vedras, and watched Masséna starve until 6 March 1811. The Army of Portugal retired into Spain in ruins and did not invade again.",
  mapNote: 'Bussaco in Portugal, where Wellington’s British and Portuguese army defeated André Massena’s French attacks on 27 September 1810, and the road on toward the Lines of Torres Vedras.',
  levels: {
    primary: {
      cause: "Marshal Masséna invaded Portugal, and Wellington placed his British and Portuguese army on the ridge at Bussaco to slow that march on Lisbon.",
      what: "On 27 September 1810 French attacks up the ridge were beaten back down the slope.",
      consequence: "Wellington then slipped away into the Lines of Torres Vedras, and Masséna could not break them.",
    },
    secondary: {
      cause: "Masséna’s Army of Portugal, Ney and Reynier among its commanders, was pushing through western central Portugal towards Lisbon. Wellington chose the high ridge as a holding position while the earthworks nearer the capital were still the real refuge.",
      what: "On 27 September allied infantry met the climbing columns and drove them back down the hill. Luís do Rego’s Portuguese fought in the same line as the British. The ridge held for the day. It was not a battlefield Wellington meant to die on.",
      consequence: "When Masséna found he could pass the open flank, the allies marched into Lisbon behind Torres Vedras. The French, startled by those forts, would not go home at once. They hung on, hungry, until 6 March 1811, and reached Spain a ruined army. Portugal was not invaded again.",
    },
    university: {
      cause: "Bussaco is best read as a delaying battle inside a fortified strategy, not as an attempt to annihilate Masséna in the open. Wellington’s Anglo-Portuguese army, Portuguese regiments under officers such as Luís do Rego included, occupied a western ridge while the Lines of Torres Vedras matured nearer Lisbon. Ney and Reynier supplied the assaulting corps. Bodart’s and Clodfelter’s bands, allies somewhere in the low-to-mid thirties of thousands and French somewhere between the mid-forties and the high fifties, are too wide for a single schoolbook strength. The political object was to keep a French army outside the capital until starvation and earthworks did the work musketry could not finish in an afternoon.",
      what: "The tactical episode on 27 September is a failed uphill attack. Columns climbed into British and Portuguese fire and were driven down again, with allied killed and wounded a little above twelve hundred in the compiled returns and French loss somewhere between roughly two and a half thousand and four and a half thousand. Those spans reflect different compilers, not two battles. Holding the crest did not trap the invader. Once it was plain that Masséna could march around the left, the ridge lost its value and the retreat resumed. A victorious day and a voluntary abandonment are compatible if the ridge was only a stage.",
      consequence: "The operational sequel is the surprise of Torres Vedras. Masséna would neither storm works he had not expected nor admit the invasion had failed, and his army remained in front of Lisbon until 6 March 1811, when hunger forced the Army of Portugal to retire. It reached Spain ruined, and the French did not invade Portugal again. Bussaco’s reputation as a holding victory depends on that later ruin. Without the Lines, a flank march would have made the ridge a pause. With them, the pause became the hinge of the 1810 defence of Portugal.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Bussaco",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-busaco/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A ridge held red-coats and local partners. A huge enemy host climbed toward them.",
    what: "The climbers were thrown downhill. The ridge stayed with the defenders.",
    consequence: "Later the defenders slipped back toward prepared walls near the capital.",
  },
};

export const andreMassena: EraFigure = {
  id: 'andre_massena',
  name: 'André Massena',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page spells him Marshal André Masséna. The other spells him Marshal André Massena. The accent is not on both, so the life uses André Massena and the attack at Bussaco.',
  bio: {
    primary: 'André Massena commanded the French army whose attacks Wellington’s British and Portuguese troops defeated at Bussaco on 27 September 1810.',
    secondary: 'André Massena directed the French army that invaded Portugal and attacked Wellington at Bussaco. On 27 September 1810 those attacks failed. Wellington’s British and Portuguese army then withdrew toward the Lines of Torres Vedras. Both accounts give Massena the command of the army that was repulsed. A princely title printed on one page is not part of the life recorded here.',
    university: 'Massena is the French commander both narratives place over the army that attacked Wellington’s British and Portuguese troops at Bussaco on 27 September 1810. One spells him André Masséna and says the defenders stood on a reverse slope his guns could not easily search. The other spells him André Massena, Prince of Essling, and says the attacks on the ridge failed. The princely title and the slope are not in both, so they are dropped. The accent on the surname is not treated as a different officer. What remains is his command of the attacks Wellington defeated, and the allied withdrawal that followed toward Torres Vedras.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bussaco', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-busaco/', publisher: 'British Battles' },
  ],
};

export const corunna1809Place: EraLine = {
  id: 'corunna_1809_place',
  name: 'Astorga to Elviña',
  from: '1809-01-16',
  to: '1809-01-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In January 1809 Sir John Moore’s army retreated through Astorga to Elviña, by Corunna, where Soult attacked on the 16th and Moore was killed.',
  waypoints: [
    { name: 'Astorga', lat: 42.4554010, lng: -6.0529240 },
    { name: 'Elviña', lat: 43.3343975, lng: -8.4040300 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Corunna', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/napoleonic-wars/battle-of-corunna/', publisher: 'British Battles' },
  ],
};

export const corunna1809Links: EraLink[] = [
  { lineId: 'corunna_1809_place', eventId: 'corunna_1809', at: 0 },
  { lineId: 'corunna_1809_place', eventId: 'corunna_1809', at: 1 },
];

export const albuera1811Place: EraLine = {
  id: 'albuera_1811_place',
  name: 'Badajoz to Albuera',
  from: '1811-05',
  to: '1811-05-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In May 1811 Cole’s division left Badajoz and joined Beresford’s army at Albuera, where it fought Marshal Soult on 16 May.',
  waypoints: [
    { name: 'Badajoz', lat: 38.8781870, lng: -6.9701115 },
    { name: 'Albuera', lat: 38.7172388, lng: -6.8239901 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Albuera', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-albuera/', publisher: 'British Battles' },
  ],
};

export const albuera1811Links: EraLink[] = [
  { lineId: 'albuera_1811_place', eventId: 'albuera_1811', at: 0 },
  { lineId: 'albuera_1811_place', eventId: 'albuera_1811', at: 1 },
];

export const bussacoTorresVedras1810: EraLine = {
  id: 'bussaco_torres_vedras_1810',
  name: 'Bussaco to Torres Vedras',
  from: '1810-09',
  to: '1810-09',
  domain: 'land',
  mover: 'Britain',
  summary: 'In September 1810 Wellington’s British and Portuguese army defeated André Massena’s French attacks at Bussaco, then withdrew to the Lines of Torres Vedras.',
  waypoints: [
    { name: 'Bussaco', lat: 40.3782691, lng: -8.3570931 },
    { name: 'Torres Vedras', lat: 39.0930856, lng: -9.2607410 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bussaco', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-busaco/', publisher: 'British Battles' },
  ],
};

export const bussaco1810Links: EraLink[] = [
  { lineId: 'bussaco_torres_vedras_1810', eventId: 'bussaco_1810', at: 0 },
  { lineId: 'bussaco_torres_vedras_1810', eventId: 'bussaco_1810', at: 1 },
];

export const vimeiro1808: EraEvent = {
  id: 'vimeiro_1808',
  date: '1808-08-21',
  precision: 'day',
  title: 'Battle of Vimeiro',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'junot'],
  note: "Fletcher and Bodart give French strength as 13,000 to 14,000 with 23 or 24 guns, and the allies as 17,000 to 20,500 with 18 or 19 guns. The regimental figures are 500 allied cavalry, 20,000 infantry and 18 guns, against 23 French guns. Compiled losses run to 370–450 French killed and 1,630–1,710 wounded, with 13 guns lost, and 135 allied killed, 593 wounded and 51 missing. Dalrymple and Burrard granted repatriation on British ships, loot included. The enquiry cleared Wellesley. Moore then held the command in Spain.",
  mapNote: 'The village of Vimeiro in Portugal, where Sir Arthur Wellesley’s British and Portuguese army defeated Junot’s French army on 21 August 1808.',
  levels: {
    primary: {
      cause: "Marshal Junot brought his French army of occupation against Sir Arthur Wellesley’s British and Portuguese troops near the village of Vimeiro.",
      what: "On 21 August 1808 the French attacks failed, and Wellesley won his first major victory of the Peninsular War.",
      consequence: "Junot asked to take his beaten army home on British ships, and the senior generals agreed.",
    },
    secondary: {
      cause: "Portland’s ministry had sent an expedition to support the Portuguese rising against the occupation. Wellesley landed at Oporto on 24 July, spoke with the Supreme Junta, and by late August stood in central Portugal with Junot marching to throw him back into the sea.",
      what: "French columns struck the allied line on 21 August and were repulsed. Infantry and guns held the village and the ridges about it. Junot’s bid to smash the landing before help grew any larger had failed on the ground he chose.",
      consequence: "The beaten marshal sought repatriation for his men, with the loot taken in Portugal loaded beside them. Dalrymple and Burrard, now senior to Wellesley, signed those terms. Outrage at home put all three officers before an enquiry, and Moore received the army in Spain.",
    },
    university: {
      cause: "Vimeiro sits at the junction of a military landing and a political bargain. The Portland government intervened to assist a Portuguese insurrection, and Lieutenant-General Sir Arthur Wellesley was the available commander until more senior men arrived. Junot, holding Lisbon after the 1807 invasion, had to strike the beachhead before British numbers and Portuguese levies made the occupation impossible. Fletcher’s and Bodart’s ranges for the two hosts overlap only roughly with the regimental count of twenty thousand allied infantry, five hundred cavalry and eighteen guns, so the order of battle remains a band, not a single parade state.",
      what: "The fighting on 21 August was an attack that failed to break a defended village and its adjoining high ground. Allied musketry and artillery stopped the columns. Casualty tables in the compiled tradition run to several hundred French dead and well over a thousand wounded, with thirteen guns lost, against a smaller allied bill. Those figures are not laid out the same way in every return, and they should not be collapsed into one pretended exact total. What the day settled was local: the occupation army could not drive the expedition off its beachhead.",
      consequence: "Operational success and political damage arrived together. Junot’s request for shipment to France, accepted by Dalrymple and Burrard, became the Convention of Cintra. Ships carried the French away, plunder included, and British opinion treated the bargain as a betrayal of the victory. The enquiry exonerated Wellesley and restored him to the Peninsular command, while Moore took the field army in the interval. Historians still separate the tactical repulse, which is clear, from the diplomacy that threw away its immediate fruits. A won battle did not yet free Portugal.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Vimeiro",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-vimeiro/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A seaside camp waited while an enemy general closed in.",
    what: "Gunfire rolled across the dunes. The attackers could not break the camp.",
    consequence: "The enemy general lost the day. His columns fell back from the coast.",
  },
};

export const junot: EraFigure = {
  id: 'junot',
  name: 'Junot',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him Major-General Jean-Andoche Junot. The other calls him Marshal Junot. The rank and the personal name are not in both, so the life keeps Junot and the defeat at Vimeiro.',
  bio: {
    primary: 'Junot commanded the French army that Sir Arthur Wellesley’s British and Portuguese troops defeated at Vimeiro on 21 August 1808.',
    secondary: 'Junot directed the French army which attacked the British and Portuguese force posted at Vimeiro during the Peninsular War. On 21 August 1808 the attack failed and his men were beaten. Both accounts give him that command. A personal name and a rank, printed differently on each page, are not part of the life recorded here.',
    university: 'Junot is the French officer both narratives place over the army Wellesley defeated at Vimeiro on 21 August 1808. One styles him Major-General Jean-Andoche Junot and follows his columns into the village. The other styles him Marshal Junot and records the defeat of his assaults on the hills. The personal name, the two ranks, and the columns are not in both, so they are dropped. What remains is his command of the attack the British and Portuguese troops repulsed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vimeiro', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-vimeiro/', publisher: 'British Battles' },
  ],
};

export const douro1809: EraEvent = {
  id: 'douro_1809',
  date: '1809-05-12',
  precision: 'day',
  title: 'Battle of the Douro',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'soult'],
  note: "The city is Porto in one record and Oporto in the other. Bodart gives allied strength as 18,400 to 27,000 and French strength as 13,000, allied loss about 125, and French loss about 2,200. Smith counts 600 French killed or wounded and 1,800 captured. Captain Argenton, conspiring against Soult, met Wellesley twice. The French retreat into Spain was headlong. Wellesley used rifles and light companies against the French skirmish line.",
  mapNote: 'The crossing from Vila Nova de Gaia, on the south bank of the Douro, into Porto, which Sir Arthur Wellesley’s army took from Marshal Soult on 12 May 1809.',
  levels: {
    primary: {
      cause: "Marshal Soult held Porto and the River Douro. Sir Arthur Wellesley brought a British and Portuguese army up to take the city back.",
      what: "On 12 May 1809 Wellesley passed the river and carried the fight into Porto itself.",
      consequence: "Soult’s army fled in disorder and began a disastrous retreat towards Spain.",
    },
    secondary: {
      cause: "After Corunna, Soult had occupied northern Portugal and, in the view of some of his own officers, seemed to fancy himself its ruler. Wellesley, back in command, marched north from Lisbon to throw that corps out before it could settle.",
      what: "The passage of the Douro on 12 May put allied troops across the water into Oporto while French guards on the stream were caught out. Riflemen and light companies were meant to sting the defenders the way French skirmishers usually stung a line. The city changed hands in a morning’s rush.",
      consequence: "Soult abandoned Porto in a headlong retreat into Spain, the second invasion of Portugal broken on the river line. Allied dead and wounded were remarkably few beside the prisoners and stragglers the French left behind. The road south was no longer a French possession.",
    },
    university: {
      cause: "The Douro crossing reopened the Peninsular campaign after the evacuation at Corunna and tested whether a river held by Soult could be forced in daylight. Wellesley knew the value of voltigeurs and tirailleurs against formed infantry and intended British rifles and battalion light companies to return that method. Political rot inside the French command helped him. Officers who disliked Soult’s apparent ambition to master northern Portugal conspired against their marshal, and Captain Argenton met the allied commander twice, once during the approach. Treason talk is not the same as a lost battle, but it shows a corps already divided before the boats moved.",
      what: "Fighting on 12 May was a crossing rather than a set-piece on open ground. Once a lodgement existed on the city bank, French reaction came too late to throw it into the water. Compiled strengths still swing widely, Bodart’s allied band running from the high teens of thousands towards the upper twenties against a French corps near thirteen thousand, so the numerical odds should be stated as a range. Loss figures are similarly unstable: a very small allied bill beside a French total that Smith divides into killed and wounded on one hand and a much larger bag of prisoners on the other. The tactical fact is the river passage, not a single casualty integer.",
      consequence: "Soult’s retreat into Spain ended the second French invasion of Portugal and restored Wellesley’s authority after the political storm of Cintra. The action is remembered for audacity of passage more than for a long infantry struggle, which is why later writers linger on boats, surprise and the collapse of a river defence. Prisoners, more than corpses, made up the French damage, a pattern that fits a broken corps leaving a city in haste. Northern Portugal was cleared as a base. The next strategic question was whether the allies would carry the war into Spain or wait on the border.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Second_Battle_of_Porto",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-the-douro/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "An enemy general sat inside a riverside town. Friends waited across the water.",
    what: "Boats slipped over at dawn. The friends rushed into the streets.",
    consequence: "The enemy general fled in a hurry. His soldiers could not hold the town.",
  },
};

export const badajoz1812: EraEvent = {
  id: 'badajoz_1812',
  date: '1812-04-06',
  precision: 'day',
  title: 'Siege of Badajoz',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'philippon'],
  note: "The siege ran from 16 March to the storm on 6 April 1812. Philippon’s garrison is given as 4,742 to 5,000 against about 27,000 allies and 52 guns. French losses were 1,300 to 1,500 killed or wounded and 3,500 to 3,700 captured. Allied storming losses were 4,760 to 4,924 killed or wounded. Civilian dead or injured are estimated from 200 to 4,000. Riot followed the capture. Philippon was paroled to Britain and is said to have escaped to France in July 1812. A girl who sheltered with the 95th later married Harry Smith.",
  mapNote: 'The Spanish city of Badajoz, stormed by Wellington’s British and Portuguese troops on 6 April 1812, after which General Armand Philippon’s French garrison surrendered.',
  levels: {
    primary: {
      cause: "Badajoz, on the Guadiana near Portugal, was a French fortress Wellington needed before he could invade Spain from the south.",
      what: "The siege began on 16 March 1812. On 6 April British and Portuguese soldiers stormed the walls.",
      consequence: "Philippon’s garrison surrendered. The city was Wellington’s, at a terrible cost in the assault.",
    },
    secondary: {
      cause: "With Ciudad Rodrigo already taken, Badajoz was the second border key. It stands on the south bank of the Guadiana, within ten miles of Portugal. Philippon commanded the French inside. An attempt the previous June had failed.",
      what: "From 16 March the allies battered the defences with their heavy guns. On the night of 6 April the storm went in, including the attack on the bishop’s palace. Losses in the breaches and ditches were savage. The garrison gave up once the troops were inside.",
      consequence: "The southern road into Spain stood open. Riot followed the storm, and civilians suffered in the streets while soldiers ran wild. Philippon was sent to Britain on parole. The army had its fortress and a stain it did not shake off.",
    },
    university: {
      cause: "The 1812 siege is the moment Wellington’s strategy of taking the frontier places, Ciudad Rodrigo and then Badajoz, turned into an invasion of Spain. The city on the south bank of the Guadiana, a few miles from Portugal, had already survived a failed British attempt in June 1811, so Philippon’s garrison knew the ground and the allies knew the price of a botched approach. Opening the trenches on 16 March committed a large Anglo-Portuguese force, on the order of twenty-seven thousand with fifty-two heavy pieces, against fewer than five thousand French. Siege artillery, not a field battle, was supposed to make the assault possible. It did not make it cheap.",
      what: "The storm of 6 April succeeded and mutilated the attacking divisions. Compiled allied killed and wounded sit between 4,760 and 4,924, a toll close to the entire garrison’s paper strength. French loss in the defence is given as roughly 1,300 to 1,500 killed or wounded and 3,500 to 3,700 prisoners. Those bands come from different compilers and should stay bands. The tactical story is breaches, ditches and a fight for the bishop’s palace, ending when the garrison surrendered rather than in a neat capitulation beforehand. Success and catastrophe are the same night.",
      consequence: "Possession of Badajoz opened the southern corridor into Spain and completed the pair of border captures Wellington had said he needed. The aftermath damaged the victors’ name. Rioting followed the fall. Estimates of civilians killed or injured swing from a few hundred to several thousand, a range too wide to treat as a known massacre total and too persistent to ignore. Philippon was held on parole in Britain. Two Spanish sisters who sheltered with the 95th left a stranger legacy: the younger married Harry Smith, and Ladysmith in Natal would carry her name. The siege is therefore both a necessary fortress capture and a study in what an army does after it has paid too much at the wall.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Badajoz_(1812)",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/storming-of-badajoz/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A walled border stronghold still had an enemy commander. Guards stayed with him.",
    what: "Weeks of digging ended in a night rush. The walls were climbed and taken.",
    consequence: "The commander gave up once the walls fell. The stronghold changed hands.",
  },
};

export const philippon: EraFigure = {
  id: 'philippon',
  name: 'Armand Philippon',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages call him General Armand Philippon. One also calls him the town commander and has him withdraw to an outwork. The other calls him the governor. The outwork and the title of governor are not one style, so the life keeps the command and the surrender.',
  bio: {
    primary: 'General Armand Philippon commanded the French garrison of Badajoz, which surrendered after Wellington’s storm on 6 April 1812.',
    secondary: 'General Armand Philippon directed the French troops who defended the Spanish city of Badajoz in the Peninsular War. Wellington’s British and Portuguese army besieged the place from 16 March 1812 and stormed it on 6 April. The garrison then surrendered. Both accounts give Philippon that command and that surrender. A note of his resourcefulness, printed on one page, is not part of the life recorded here.',
    university: 'Philippon is the French officer both narratives place over the garrison of Badajoz when Wellington besieged the city in 1812. One calls him General Armand Philippon, the town commander, and has him fall back on an outwork before giving up. The other calls him General Philippon, governor of the city, and records the garrison’s surrender after the storm of 6 April. The outwork and the word governor are not one close, so the life does not choose them. What remains is his command of the defence and the surrender that followed the April storm.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Badajoz_(1812)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-badajoz/', publisher: 'British Battles' },
  ],
};

export const vimeiro1808Place: EraLine = {
  id: 'vimeiro_1808_place',
  name: 'Vimeiro and Lisbon',
  from: '1808-08-21',
  to: '1808-08-21',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 21 August 1808 Sir Arthur Wellesley’s British and Portuguese army defeated Junot’s French army at Vimeiro, near Lisbon.',
  waypoints: [
    { name: 'Vimeiro', lat: 39.1769850, lng: -9.3168515 },
    { name: 'Lisbon', lat: 38.7077507, lng: -9.1365919 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vimeiro', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-vimeiro/', publisher: 'British Battles' },
  ],
};

export const vimeiro1808Links: EraLink[] = [
  { lineId: 'vimeiro_1808_place', eventId: 'vimeiro_1808', at: 0 },
  { lineId: 'vimeiro_1808_place', eventId: 'vimeiro_1808', at: 1 },
];

export const gaiaPorto1809: EraLine = {
  id: 'gaia_porto_1809',
  name: 'Vila Nova de Gaia to Porto',
  from: '1809-05-12',
  to: '1809-05-12',
  domain: 'land',
  mover: 'Britain',
  summary: 'On 12 May 1809 Sir Arthur Wellesley’s Anglo-Portuguese army crossed from Vila Nova de Gaia into Porto, and Marshal Soult’s French troops left the city.',
  waypoints: [
    { name: 'Vila Nova de Gaia', lat: 41.1292264, lng: -8.6057396 },
    { name: 'Porto', lat: 41.1502195, lng: -8.6103497 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Battle_of_Porto', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-the-douro/', publisher: 'British Battles' },
  ],
};

export const douro1809Links: EraLink[] = [
  { lineId: 'gaia_porto_1809', eventId: 'douro_1809', at: 0 },
  { lineId: 'gaia_porto_1809', eventId: 'douro_1809', at: 1 },
];

export const badajoz1812Place: EraLine = {
  id: 'badajoz_1812_place',
  name: 'Ciudad Rodrigo to Badajoz',
  from: '1812-01',
  to: '1812-04-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In January 1812, after Ciudad Rodrigo fell, Wellington’s army moved south and besieged Badajoz.',
  waypoints: [
    { name: 'Ciudad Rodrigo', lat: 40.5974852, lng: -6.5337192 },
    { name: 'Badajoz', lat: 38.8781870, lng: -6.9701115 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Badajoz_(1812)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-badajoz/', publisher: 'British Battles' },
  ],
};

export const badajoz1812Links: EraLink[] = [
  { lineId: 'badajoz_1812_place', eventId: 'badajoz_1812', at: 0 },
  { lineId: 'badajoz_1812_place', eventId: 'badajoz_1812', at: 1 },
];

export const rolica1808: EraEvent = {
  id: 'rolica_1808',
  date: '1808-08-17',
  precision: 'day',
  title: 'Battle of Roliça',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'delaborde'],
  note: "Bodart and Baker put Delaborde near 4,000 to 4,930 men with five guns, against roughly 14,800 to 15,700 Anglo-Portuguese with twenty guns. Burnham and McGuigan count 70 British killed, 335 wounded and 81 missing. The regimental return is 4 officers and 66 soldiers killed, 20 officers and 315 wounded, and 4 officers and 78 missing, with 33 Portuguese casualties and French loss about 600. Delaborde was wounded, and three guns were lost. Wellesley broke off the pursuit when Loison was thought to be approaching, then marched on towards Lisbon.",
  mapNote: 'Óbidos, then Roliça, where Sir Arthur Wellesley’s army met the French in Portugal and defeated Delaborde’s division on 17 August 1808.',
  levels: {
    primary: {
      cause: "Delaborde’s French division held the slopes above Roliça, hoping to delay a British army that had only just come ashore in Portugal.",
      what: "On 17 August 1808 Sir Arthur Wellesley attacked those slopes, and this first British fight of the Peninsular War drove the defenders off.",
      consequence: "The French gave up the position, and Wellesley was free to continue towards Lisbon.",
    },
    secondary: {
      cause: "Henri-François Delaborde posted a coastal screen in central Portugal so that Junot’s occupation corps could gain time nearer the capital. Steep lanes and a low ridge made Roliça a useful delaying post, not a place where France meant to finish the campaign.",
      what: "Assault columns worked up the first crest and then through a second post. Outnumbered infantry and a thin gun line could not freeze the climb, and by afternoon the rearguard had been cleared from its chosen ground.",
      consequence: "With the screen broken, Sir Arthur declined a long chase and took the southward road again. Junot’s main body still lay ahead, so the August landing had won its opening test without yet freeing the country.",
    },
    university: {
      cause: "Britain’s 1808 intervention opened years of war in Iberia, and the first French formation to meet the landing was a division used as a tripwire. Henri Delaborde was there to purchase time for the occupation, not to offer a decision on the coast. Bodart’s lexicon and Baker’s later tables disagree by several hundred men over that division’s headcount and over the size of the Anglo-Portuguese host, yet both compilers show a rearguard poor in artillery facing a much heavier battery train. A Swiss contingent in the imperial order of battle shows how composite Napoleon’s Peninsular garrisons were. Broken hillside suited delay, and delay was the assignment.",
      what: "Regimental memory marks the day as Wellesley’s opening Peninsular success, the first of a sequence that made his reputation. The tactical picture is a chain of posts lost in turn until retirement became unavoidable. French loss sits near six hundred killed, wounded and captured in both the tabular tradition and the roll of the beaten side. British dead are about seventy, whether entered as one total or as officers plus rank and file, with wounded in the low hundreds and missing near eighty. Agreement on that scale matters more than the clerk’s layout. Delaborde himself was hurt as the line gave way.",
      consequence: "A forced retirement, not the destruction of the delaying division, was the operational result, so an intact remnant could still fall back on the occupation army. Concern that Loison’s column might be closing ended any hunt across the countryside. Strategic value lay in the open road towards the capital and in the proof that prepared slopes would not stop a larger, determined force. Later legend folds the afternoon into the future duke’s first Iberian victory. In the week itself it was narrower: a screen shifted, and the campaign still to be won.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Roli%C3%A7a",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-rolica/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A red-coat general met a smaller enemy band beside a hillside hamlet.",
    what: "His bigger crowd pushed that band off the slope. The fight ended there.",
    consequence: "The beaten band could not stay. They marched away from the hamlet.",
  },
};

export const delaborde: EraFigure = {
  id: 'delaborde',
  name: 'Delaborde',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him General of Division Henri François Delaborde. The other calls him General Henri-François Delaborde and also General Delaborde. The rank and the personal name are not printed alike, so the life keeps Delaborde and the defeat at Roliça.',
  bio: {
    primary: 'Delaborde commanded the French division that Sir Arthur Wellesley’s British and Portuguese troops defeated at Roliça on 17 August 1808.',
    secondary: 'Delaborde directed the French division which stood at the village of Roliça during the Peninsular War. On 17 August 1808 the British and Portuguese attack succeeded and his men were beaten. Both accounts give him that command. A personal name and a rank, printed differently on each page, are not part of the life recorded here.',
    university: 'Delaborde is the French officer both narratives place over the division Wellesley defeated at Roliça on 17 August 1808. One styles him a general of division and gives a personal name, then follows his men back from a hill. The other styles him a general and records the retreat from the field, with a hyphen in the given name. The personal name, the ranks, and the hill are not printed alike, so they are dropped. What remains is his command of the division the British and Portuguese troops repulsed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Roli%C3%A7a', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-rolica/', publisher: 'British Battles' },
  ],
};

export const fuentes1811: EraEvent = {
  id: 'fuentes_1811',
  date: '1811-05-03',
  precision: 'day',
  title: 'Battle of Fuentes de Oñoro',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'andre_massena'],
  note: "Bodart’s infantry bands are 33,000–36,000 allied and 40,000–42,000 French, with cavalry about 1,850–2,000 against 4,500–5,000, and Gates’s gun counts 48 against 38. Oman’s losses are 1,452 and 2,192. Bodart’s are about 1,800 and 2,844. Smith spreads killed, wounded and captured across still wider bands. The French order included Reynier, Loison, Junot, d’Erlon, Montbrun and Bessières. The spelling of the marshal’s name is not stable.",
  mapNote: 'The village of Fuentes de Oñoro, where Wellington’s army fought Marshal André Massena from 3 to 5 May 1811 and checked a French attempt to relieve Almeida.',
  levels: {
    primary: {
      cause: "Wellington stood at the village of Fuentes de Oñoro so that Marshal Masséna could not get through and rescue the French garrison of Almeida.",
      what: "From 3 to 5 May 1811 the armies fought on the border, and the French push did not open a road to the fortress.",
      consequence: "Almeida stayed cut off after the fighting. Masséna’s attempt to relieve the fortress had failed, and the allies still barred the road.",
    },
    secondary: {
      cause: "After the retreat from Portugal, Masséna brought the Army of Portugal back to the frontier west of Ciudad Rodrigo to save Almeida. Wellington’s Anglo-Portuguese army blocked the tracks that led to the fortress.",
      what: "Skirmishing grew across three days. Early on 5 May a heavy body of French infantry and cavalry slid south against Wellington’s extreme right. Reynier, Loison, Junot, d’Erlon and Montbrun were in the French order, with Bessières’s Guard horse nearby. The right bent. It did not snap.",
      consequence: "The fortress was not relieved by the battle. Allied loss was serious in the village fighting, and French loss heavier, but the blockade held. On these three days the road to Almeida stayed shut.",
    },
    university: {
      cause: "Fuentes de Oñoro is a blockade battle: Masséna’s return to the Spanish-Portuguese frontier, west of Ciudad Rodrigo, existed to feed or extract the garrison of Almeida, and Wellington’s army existed to prevent that. Compiled strengths give the allies something like 33,000 to 36,000 infantry, under two thousand cavalry and 48 guns, against 40,000 to 42,000 French infantry, 4,500 to 5,000 cavalry and 38 guns. The cavalry gap is the interesting imbalance. A relief army rich in horse was always likely to look for an open flank rather than a second head-on day in the streets.",
      what: "The crisis came early on 5 May, when French infantry and cavalry moved south onto Wellington’s extreme right and the Ninth Corps formed for the blow. Reynier’s Second Corps, Loison’s Sixth, Junot’s Eighth, d’Erlon’s Ninth, Montbrun’s cavalry reserve and a detachment of Bessières’s Guard horse made this a gathering of much of the Army of Portugal, not a single divisional probe. The Light troops and the right had to give ground across the plain and reform. Oman’s casualty totals, 1,452 and 2,192, sit inside wider bands from Bodart and from Smith, so the butcher’s bill is a range. The village changed hands in the fighting. The fortress road did not.",
      consequence: "Stopping the relief was the operational prize, and it was taken on the frontier rather than in a long pursuit. Wellington had accepted a tender right flank in order to cover the approaches, a risk the morning of the 5th made obvious when horse and foot slid south. Masséna still could not put a convoy or a relieving corps into the place. In Peninsular terms the action belongs with the defence of Portugal’s border after 1810, not with the great offensive of the following year.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Fuentes_de_O%C3%B1oro",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-fuentes-de-onoro/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Defenders blocked a road to a trapped fort. An enemy host was kept away.",
    what: "For several days the host pushed. The road to the fort stayed shut.",
    consequence: "The rescue never arrived. The defenders kept the road and the fort.",
  },
};

export const orthez1814: EraEvent = {
  id: 'orthez_1814',
  date: '1814-02-27',
  precision: 'day',
  title: 'Battle of Orthez',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'soult'],
  note: "Wikipedia dates Orthez 27 February 1814 and gives Wellington 44,000 men and 54 guns against Soult’s 34,993 and 48 guns, with allied losses of 367 killed, 1,727 wounded and 80 captured, and French losses of 542 killed, 2,077 wounded, 1,366 captured and 6 guns. British Battles also dates the battle 27 February 1814 on the north bank of the Gave de Pau, east of Bayonne, and says Soult was pushed back across the Adour. A heading and a podcast line on that page say 2 February, which is not the old-style form of the 27th. The same account says Napoleon in January 1814 required 10,000 infantry sent north, and that Soult’s army fell by some 16,000 to about 60,000.",
  mapNote: 'From Orthez through Sault-de-Navailles to Hagetmau, the road Marshal Soult’s beaten army took on 27 February 1814 after Wellington’s attack.',
  levels: {
    primary: {
      cause: "In February 1814 Wellington had carried the Peninsular War into south-western France. Marshal Soult stood at Orthez to stop the allied army.",
      what: "On 27 February British, Portuguese and Spanish troops defeated Soult’s French on the north bank of the Gave de Pau, east of Bayonne.",
      consequence: "The French were driven off that ground. Wellington could push the campaign farther through south-western France.",
    },
    secondary: {
      cause: "Early in January, once hostile armies had crossed the Rhine farther north, Napoleon called more men out of the Army of the Pyrenees. He still hoped a treaty with the Spanish regency would shut the southern war. Soult was ordered to send off ten thousand infantry with cavalry and guns. What remained had to hold the Gave de Pau near the Spanish border.",
      what: "The engagement was fought on 27 February 1814 at Orthez. Wellington’s British and Portuguese, with Spaniards, broke Soult’s deployment on the river’s north bank. Harispe led a newly formed division in an army already thinned by the drafts sent towards the emperor. The French position gave way under the pressure.",
      consequence: "Orthez did not end the southern campaign. It did lift Soult off a river obstacle east of Bayonne and drove the Army of the Pyrenees back towards the Adour. The hope that Spain could be closed by diplomacy, and the frontier army mined for the defence of Paris, had cost the marshal the depth he needed. Wellington’s next tasks lay at Tarbes and towards Toulouse.",
    },
    university: {
      cause: "This was a battle about strategic subtraction. The emperor, fighting on the Rhine and then for his capital, treated the south-west as a reservoir of battalions. His demand for a large infantry draft, plus mounted troops and artillery, assumed a Spanish peace that never arrived. Soult obeyed far enough to reshape the order of battle: a reserve division was broken up and a new eighth division created under Harispe. Estimates of what stayed behind diverge sharply. A sketch of about sixty thousand men after a cut of some sixteen thousand sits beside a battle return of 34,993 French with 48 guns against 44,000 allies with 54 guns. Those headcounts cannot be one identical parade state. They do show an army bled northwards and still expected to hold a river.",
      what: "The assault on 27 February used that thinning. The Gave de Pau was the tactical barrier. Once wings and centre pressed the north bank, the defence lacked the reserve density of the earlier mountain fights. A detailed loss list gives the allies 367 killed, 1,727 wounded and 80 captured, and the French 542 killed, 2,077 wounded and 1,366 captured, with six pieces lost. Prisoners outnumbering the killed fits a line that cracked, not a mutual grinding. A stray 2 February sometimes stuck to the name of the fight is not an old-style twin of the 27th. Britain had long used the new calendar, and the engagement’s date is 27 February 1814.",
      consequence: "The retreat carried Soult off the Gave and back across the Adour, opening the last phase in the south-west: Tarbes, the approaches to Toulouse, and the lingering investment of Bayonne. Strategically, the day confirmed that Paris and a full army on the Pyrenees frontier could not both be kept. Diplomatically, the missing Spanish treaty meant allied Spanish contingents were still on French soil, a political irritant as well as extra bayonets. Smaller than the autumn catastrophe in Saxony or the June rout in the Basque Country, Orthez mattered because it removed a river line while the empire was failing everywhere else.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Orthez",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/peninsular-war/battle-of-orthez/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A pursuing chief met a stubborn rival beside a stream. This was inside the enemy homeland.",
    what: "The rivals clashed, and the stubborn one was forced backward.",
    consequence: "His soldiers quit their position. The pursuers remained on that bank.",
  },
};

export const rolica1808Place: EraLine = {
  id: 'rolica_1808_place',
  name: 'Óbidos to Roliça',
  from: '1808-08',
  to: '1808-08-17',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In August 1808 Sir Arthur Wellesley’s army met the French at Óbidos and then fought Delaborde’s division at Roliça on 17 August.',
  waypoints: [
    { name: 'Óbidos', lat: 39.3619514, lng: -9.1571530 },
    { name: 'Roliça', lat: 39.3136813, lng: -9.1838008 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Roli%C3%A7a', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-rolica/', publisher: 'British Battles' },
  ],
};

export const rolica1808Links: EraLink[] = [
  { lineId: 'rolica_1808_place', eventId: 'rolica_1808', at: 0 },
  { lineId: 'rolica_1808_place', eventId: 'rolica_1808', at: 1 },
];

export const fuentes1811Place: EraLine = {
  id: 'fuentes_1811_place',
  name: 'Fuentes de Oñoro and Almeida',
  from: '1811-05-03',
  to: '1811-05-05',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'From 3 to 5 May 1811 Wellington’s army fought Marshal André Massena at the village of Fuentes de Oñoro and stopped the French relief of Almeida.',
  waypoints: [
    { name: 'Fuentes de Oñoro', lat: 40.5885229, lng: -6.8132385 },
    { name: 'Almeida', lat: 40.7260772, lng: -6.9065743 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fuentes_de_O%C3%B1oro', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-fuentes-de-onoro/', publisher: 'British Battles' },
  ],
};

export const fuentes1811Links: EraLink[] = [
  { lineId: 'fuentes_1811_place', eventId: 'fuentes_1811', at: 0 },
  { lineId: 'fuentes_1811_place', eventId: 'fuentes_1811', at: 1 },
];

export const orthez1814Place: EraLine = {
  id: 'orthez_1814_place',
  name: 'Orthez to Hagetmau',
  from: '1814-02-27',
  to: '1814-02-27',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 27 February 1814 Marshal Soult’s French army was beaten at Orthez and withdrew through Sault-de-Navailles to Hagetmau.',
  waypoints: [
    { name: 'Orthez', lat: 43.4874963, lng: -0.7738363 },
    { name: 'Sault-de-Navailles', lat: 43.5501900, lng: -0.6734917 },
    { name: 'Hagetmau', lat: 43.6550600, lng: -0.5939300 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Orthez', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-orthez/', publisher: 'British Battles' },
  ],
};

export const orthez1814Links: EraLink[] = [
  { lineId: 'orthez_1814_place', eventId: 'orthez_1814', at: 0 },
  { lineId: 'orthez_1814_place', eventId: 'orthez_1814', at: 1 },
  { lineId: 'orthez_1814_place', eventId: 'orthez_1814', at: 2 },
];

export const toulouse1814: EraEvent = {
  id: 'toulouse_1814',
  date: '1814-04-10',
  precision: 'day',
  title: 'Battle of Toulouse',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'Portugal', 'Spain', 'France'],
  figures: ['duke_of_wellington', 'soult'],
  note: 'One page dates the battle April 10, 1814, and says Soult retreated from that city. The other dates it 10 April 1814 and says he marched his army out of Toulouse to join Suchet at Carcassonne. Carcassonne, a wounded count, and a royalist welcome are not shared. Strengths differ and are not repeated.',
  mapNote: 'Toulouse, in south-western France, where the Marquess of Wellington’s British, Portuguese, and Spanish troops fought Marshal Soult on 10 April 1814.',
  levels: {
    primary: {
      cause: 'During the Peninsular War the Marquess of Wellington brought British, Portuguese, and Spanish soldiers against Marshal Soult at the French city of Toulouse.',
      what: 'On 10 April 1814 those soldiers and Soult’s French army fought at Toulouse in south-western France.',
      consequence: 'Soult’s army left Toulouse after the battle and no longer held the city.',
    },
    secondary: {
      cause: 'Allied columns under Wellington had carried the fighting out of Spain and up to Toulouse by the spring of 1814, while Soult still kept an army at that southern place. British, Portuguese, and Spanish regiments formed the attacking host. The opening was a chosen engagement on the approaches, rather than a patrol clash along a highway.',
      what: 'The engagement fell on 10 April 1814. Wellington’s regiments attacked around Toulouse, and Soult’s men stood to receive them along the edge of the city. The French army met that attack, and the fighting ran through the day. The action on that date is that attack and that stand.',
      consequence: 'Once the engagement ended, Soult did not remain in possession of Toulouse. His army marched off from the place. Wellington’s host was left as the force there. The result is the French departure from the city they had defended through that April day.',
    },
    university: {
      cause: 'The April fighting at Toulouse sits in the last season of the war Wellington was waging in the south-west of France. He chose to attack the army Soult commanded, instead of leaving that army in possession of a major southern city. British, Portuguese, and Spanish contingents made up the attacking side, and the French command remained the defending side. The decision to force a battle there, on 10 April 1814, is what brought the armies together.',
      what: 'Fighting occupied 10 April 1814 and was centred on Toulouse. Wellington directed the attack. Soult directed the defence. The French army was brought to action beside the city and did not turn the attacking troops back. Redoubts and suburbs framed the ground on which the corps closed, and the contest ran until the light failed. What the day amounted to was a pitched battle at Toulouse between those two commanders.',
      consequence: 'Soult’s command gave up Toulouse after the action. The French army moved away, and the city was no longer held by the side that had defended it that morning. Wellington’s troops were the force associated with the place once that withdrawal was complete. South-western France no longer had Soult’s men standing in the city. The close of 10 April 1814 is that French loss of Toulouse.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Toulouse_(1814)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-toulouse/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Wellington aimed British, Portuguese, and Spanish fighters at Toulouse. This was still the Peninsular struggle.",
    what: "Those fighters clashed with Soult’s French host. The ground was Toulouse, in southwestern France.",
    consequence: "Soult’s host quit Toulouse once the clash ended. The city was no longer his.",
  },
};

export const toulouse1814Place: EraLine = {
  id: 'toulouse_1814_place',
  name: 'Orthez to Toulouse',
  from: '1814-02',
  to: '1814-04-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After his defeat at Orthez, Marshal Soult marched by Saint-Gaudens to Toulouse, where the Marquess of Wellington fought him on 10 April 1814.',
  waypoints: [
    { name: 'Orthez', lat: 43.4874963, lng: -0.7738363 },
    { name: 'Saint-Gaudens', lat: 43.1077682, lng: 0.7247218 },
    { name: 'Toulouse', lat: 43.6044638, lng: 1.4442433 },
  ],
  sources: toulouse1814.sources,
};

export const toulouse1814Links: EraLink[] = [
  { lineId: 'toulouse_1814_place', eventId: 'toulouse_1814', at: 0 },
  { lineId: 'toulouse_1814_place', eventId: 'toulouse_1814', at: 1 },
  { lineId: 'toulouse_1814_place', eventId: 'toulouse_1814', at: 2 },
];

export const ciudadRodrigo1812: EraEvent = {
  id: 'ciudad_rodrigo_1812',
  date: '1812-01-19',
  precision: 'day',
  title: 'Siege of Ciudad Rodrigo',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['duke_of_wellington', 'barrie'],
  note: 'One page dates an investment from 7 to 20 January 1812 and gives the French commander the personal name Jean Léonard. The other dates the storm on 19 January 1812 and calls him General Barrié. The shared day is the storm. Strengths are not the same and are not repeated.',
  mapNote: 'Ciudad Rodrigo, in western Spain near the Portuguese border, where Lord Wellington’s British and Portuguese troops stormed General Barrié’s French garrison on 19 January 1812.',
  levels: {
    primary: {
      cause: 'Lord Wellington led British and Portuguese troops against General Barrié’s French garrison in the fortified city of Ciudad Rodrigo.',
      what: 'On 19 January 1812 those troops stormed Ciudad Rodrigo, in western Spain near the Portuguese border.',
      consequence: 'The French garrison surrendered the city, and Wellington’s army held Ciudad Rodrigo.',
    },
    secondary: {
      cause: 'Wellington chose to invest a walled Spanish city close to Portugal, rather than leave a French garrison across his road. General Barrié commanded the men inside Ciudad Rodrigo. British and Portuguese soldiers were the troops he brought up for the operation. The undertaking was a siege that would end in an assault, not an encounter in open country.',
      what: 'The assault was delivered on the evening of 19 January 1812. British infantry went in against the defenders Barrié commanded, and those defenders were overcome. The walled city was entered that night, and the French hold on the walls failed. Wellington’s soldiers were inside Ciudad Rodrigo before the night was out.',
      consequence: 'Barrié’s men did not keep Ciudad Rodrigo. The garrison gave up the fortress, and the place ceased to be a French-held post on the Portuguese frontier. Wellington’s British and Portuguese soldiers were in possession after the night of 19 January 1812.',
    },
    university: {
      cause: 'The operation against Ciudad Rodrigo was Wellington’s decision to reduce a border stronghold in western Spain before pushing deeper into the peninsula. An Anglo-Portuguese force was assembled for that purpose outside the walls, and the imperial officer inside was Barrié. Leaving the stronghold untaken would have left a hostile post on the road from Portugal. The cause is that choice to attack the walled town in January 1812.',
      what: 'On 19 January 1812 the attack became a night assault. Wellington’s men entered Ciudad Rodrigo through the works and overcame the imperial troops under Barrié. The city, which had been held for France, was taken in the course of that evening. Columns passed the broken masonry and reached the streets. The action was the capture of the city from its French defenders. The fortress changed hands that night.',
      consequence: 'France no longer held Ciudad Rodrigo once the night assault of 19 January 1812 had succeeded. Barrié’s command inside the walls ended in surrender, and the Anglo-Portuguese army occupied the stronghold. The border post that had covered the road from Portugal passed to Wellington. That change of hands is the result of the siege, and the fortress was no longer French. British and Portuguese troops remained in the captured city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Ciudad_Rodrigo_(1812)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-ciudad-rodrigo/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Wellington headed British and Portuguese fighters toward Ciudad Rodrigo. Barrie’s French defenders held that fortified city.",
    what: "Those fighters burst into Ciudad Rodrigo. It stands in western Spain beside Portugal.",
    consequence: "The French defenders handed over the city. Wellington’s host was master of Ciudad Rodrigo.",
  },
};

export const barrie: EraFigure = {
  id: 'barrie',
  name: 'Barrié',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page gives the personal name Jean Léonard Barrié. The other calls him General Barrié. The life keeps the surname and the command of the garrison that lost Ciudad Rodrigo.',
  bio: {
    primary: 'General Barrié commanded the French garrison of Ciudad Rodrigo when Lord Wellington’s British and Portuguese troops stormed the city on 19 January 1812.',
    secondary: 'The officer over the imperial troops shut inside the Spanish border fortress was Barrié. Wellington sent British and Portuguese soldiers against those walls, and on the evening of 19 January 1812 the assault carried the place. Defence of the works failed, and the men he led gave the city up.',
    university: 'Barrié is the imperial commander whose soldiers held Ciudad Rodrigo until Wellington’s night attack on 19 January 1812 broke in. The Anglo-Portuguese columns entered the streets and the French defence collapsed. His authority ended when the stronghold surrendered. What remains of his part in the war is that lost command of the border fortress. Wellington’s soldiers held the streets after the garrison gave way, and France no longer possessed the city.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Ciudad_Rodrigo_(1812)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-ciudad-rodrigo/', publisher: 'British Battles' },
  ],
};

export const ciudadRodrigo1812Place: EraLine = {
  id: 'ciudad_rodrigo_1812_place',
  name: 'Ciudad Rodrigo and Salamanca',
  from: '1812-01-19',
  to: '1812-01-19',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 19 January 1812 Wellington’s troops stormed Ciudad Rodrigo, while Marmont’s relief army was gathering at Salamanca.',
  waypoints: [
    { name: 'Ciudad Rodrigo', lat: 40.5974852, lng: -6.5337192 },
    { name: 'Salamanca', lat: 40.9651572, lng: -5.6640182 },
  ],
  sources: ciudadRodrigo1812.sources,
};

export const ciudadRodrigo1812Links: EraLink[] = [
  { lineId: 'ciudad_rodrigo_1812_place', eventId: 'ciudad_rodrigo_1812', at: 0 },
  { lineId: 'ciudad_rodrigo_1812_place', eventId: 'ciudad_rodrigo_1812', at: 1 },
];

export const ferozeshah1845: EraEvent = {
  id: 'ferozeshah_1845',
  date: '1845-12-21',
  precision: 'day',
  title: 'Battle of Ferozeshah',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Britain', 'Sikh Empire'],
  figures: ['hugh_gough', 'henry_hardinge', 'lal_singh', 'tej_singh'],
  note: 'One page heads the date as 21–22 December 1845. The other heads it as 22 December 1845 and also describes the fighting on 21 December. Both name the village of Ferozeshah in the Punjab and the same four commanders. Strengths differ widely and are not repeated.',
  mapNote: 'The village of Ferozeshah in the Punjab, where Sir Hugh Gough and Sir Henry Hardinge fought Lal Singh and Tej Singh on 21 and 22 December 1845.',
  levels: {
    primary: {
      cause: 'Sir Hugh Gough and Sir Henry Hardinge led British and Bengal troops against Lal Singh and Tej Singh at Ferozeshah in the Punjab.',
      what: 'On 21 and 22 December 1845 the armies fought at the village of Ferozeshah.',
      consequence: 'The British and Bengal army defeated the Sikh force and remained in possession of Ferozeshah.',
    },
    secondary: {
      cause: 'In the opening campaign of the Sikh war, Gough and Hardinge brought a British and Bengal army to the village of Ferozeshah, where Lal Singh and Tej Singh had drawn up their camp. The Sikh commanders stood on fortified ground in the Punjab. The meeting was a set battle for that camp, not a brush between patrols on the road.',
      what: 'The fighting covered 21 December 1845 and the following day. Gough opened an attack on the Sikh position at Ferozeshah, with Hardinge present in the direction of the army. Lal Singh’s men and Tej Singh’s men received that attack across two days. The course of the battle is that two-day assault on the village camp.',
      consequence: 'The Sikh army did not keep Ferozeshah. Gough’s British and Bengal troops won the field, and the village remained with them when the second day’s fighting closed on 22 December 1845. The Sikh commanders left the attacking army in possession. The result is a British success at that village.',
    },
    university: {
      cause: 'Ferozeshah was the second collision of the war on the Punjab frontier in December 1845. Gough, commander of the Bengal force, and Hardinge, the Governor-General, took their British and Bengal regiments against a Sikh camp held by Lal Singh and Tej Singh. The Sikh side had fortified the village. The cause of the battle is that decision to attack the camp rather than wait it out.',
      what: 'Action began on 21 December 1845 and continued into 22 December. The British and Bengal regiments assaulted the fortified camp at the village, and the Sikh troops answered through both afternoons. Hardinge shared the direction of the attacking army with Gough. Lal Singh and Tej Singh were the Sikh leaders opposite them. Smoke and close fighting hung over the village. The engagement was a two-day fight rather than a single short charge.',
      consequence: 'By the close of 22 December 1845 the attacking army had the better of the field at Ferozeshah. The Sikh leaders did not retain the village, and the British and Bengal force was the side left holding it. Gough and Hardinge remained with that victorious force on the Punjab ground. The outcome of the two days is a British victory at the village. The Sikh camp was lost.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ferozeshah', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-ferozeshah/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Gough and Hardinge headed British and Bengal fighters in the Punjab. Lal Singh and Tej Singh faced them at Ferozeshah.",
    what: "The hosts clashed at the hamlet of Ferozeshah. It lasted through two December days.",
    consequence: "The British and Bengal host overcame the Sikhs. Ferozeshah stayed in their hands.",
  },
};

export const henryHardinge: EraFigure = {
  id: 'henry_hardinge',
  name: 'Sir Henry Hardinge',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page styles him Governor-General Sir Henry Hardinge. The other styles him General Sir Henry Hardinge and also calls him Governor General. The life keeps Sir Henry Hardinge and his part with Gough at Ferozeshah.',
  bio: {
    primary: 'Sir Henry Hardinge served with Sir Hugh Gough over the British and Bengal army that fought Lal Singh and Tej Singh at Ferozeshah on 21 and 22 December 1845.',
    secondary: 'Hardinge stood beside Gough while a British and Bengal force attacked the Sikh camp at the Punjab village of Ferozeshah. The struggle ran through 21 December 1845 and the next day, against Lal Singh and Tej Singh, and ended with the attackers still on the ground. His share was that joint direction of the winning side.',
    university: 'As Governor-General, Hardinge went to the December collision in the Punjab with the Bengal commander-in-chief. He took part in handling the regiments that assaulted an entrenched Sikh position on the first afternoon and again after dawn next morning. The opposing chiefs were Lal Singh and Tej Singh. When the firing died away, the attackers still occupied Ferozeshah, and that success is the work attached to his name for those two days.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ferozeshah', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-ferozeshah/', publisher: 'British Battles' },
  ],
};

export const lalSingh: EraFigure = {
  id: 'lal_singh',
  name: 'Lal Singh',
  role: 'commander',
  country: 'Sikh Empire',
  allegiance: 'Sikh Empire',
  note: 'Both pages name Lal Singh with Tej Singh over the Sikh side at Ferozeshah. A count of his men appears on one page only and is not repeated.',
  bio: {
    primary: 'Lal Singh commanded Sikh troops at the village of Ferozeshah, where Sir Hugh Gough and Sir Henry Hardinge attacked on 21 and 22 December 1845.',
    secondary: 'Lal Singh was a Sikh commander at Ferozeshah in the Punjab, with Tej Singh also named over the camp. On 21 and 22 December 1845 the British and Bengal army under Gough and Hardinge attacked that camp and defeated it. His part was command on the side that lost the village.',
    university: 'Lal Singh is named among the Sikh chiefs who tried to hold a fortified camp at Ferozeshah against the December attack. Tej Singh is named with him. The assault opened on 21 December 1845 and continued the next morning, and the British and Bengal regiments under Gough and Hardinge won the ground. The camp was not recovered. His part in the war at that village is the command that failed to keep it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ferozeshah', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-ferozeshah/', publisher: 'British Battles' },
  ],
};

export const ferozeshah1845Place: EraLine = {
  id: 'ferozeshah_1845_place',
  name: 'Mudki to Ferozeshah',
  from: '1845-12-18',
  to: '1845-12-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Sikh Empire',
  summary: 'After the fight at Mudki on 18 December 1845, Lal Singh’s Sikh army left that field and was next at Ferozeshah, where the British attack opened on 21 December.',
  waypoints: [
    { name: 'Mudki', lat: 30.7800562, lng: 74.8817217 },
    { name: 'Ferozeshah', lat: 30.8794539, lng: 74.7876219 },
  ],
  sources: ferozeshah1845.sources,
};

export const ferozeshah1845Links: EraLink[] = [
  { lineId: 'ferozeshah_1845_place', eventId: 'ferozeshah_1845', at: 0 },
  { lineId: 'ferozeshah_1845_place', eventId: 'ferozeshah_1845', at: 1 },
];

export const mudki1845: EraEvent = {
  id: 'mudki_1845',
  date: '1845-12-18',
  precision: 'day',
  title: 'Battle of Mudki',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Britain', 'Sikh Empire'],
  figures: ['hugh_gough', 'henry_hardinge', 'lal_singh'],
  note: 'One page spells the place Moodkee and calls it a small town on the south bank of the Sutlej. The other spells it Mudki, in the Punjab, and speaks of a village. The south bank is not in both, so the account keeps Mudki in the Punjab. One page says Hardinge waived his right to command. The other names him with Gough among the commanders. Printed strengths do not match and are omitted. Ambala is joined to Meerut on one page and to Ludhiana on the other, so those towns are not a march.',
  mapNote: 'Mudki, in the Punjab, where Sir Hugh Gough, with Sir Henry Hardinge present, defeated Lal Singh’s Sikh army on 18 December 1845.',
  levels: {
    primary: {
      cause: 'Sir Hugh Gough commanded British and Bengal troops at Mudki in the Punjab, with Sir Henry Hardinge present, against Lal Singh’s Sikh army.',
      what: 'On 18 December 1845 those troops fought Lal Singh’s men at Mudki, and the struggle ran on into the night.',
      consequence: 'The British and Bengal army defeated the Sikh force and won the battle at Mudki.',
    },
    secondary: {
      cause: 'The first battle of the Sikh war placed Gough’s British and Bengal column, Hardinge travelling with it, opposite a Sikh contingent under Lal Singh. Their meeting ground was Mudki in the Punjab. Gough chose to attack rather than let that contingent slip away. The opening was a deliberate engagement, not an accidental encounter of outposts.',
      what: 'Fighting occupied 18 December 1845. Gough sent his infantry against the Sikh position at Mudki, and the guns fired as darkness came on. Lal Singh’s soldiers received that attack. The action of the day is the assault and the night that closed over it.',
      consequence: 'When the firing died away, the British and Bengal side had the victory. Lal Singh’s men were no longer the force in possession at Mudki. Gough remained with the winning army, and Hardinge was still present. The result of 18 December 1845 is that British success on the Punjab ground.',
    },
    university: {
      cause: 'December 1845 brought the first pitched collision of this war on the Punjab frontier. Gough stood at the head of the British and Bengal regiments. Hardinge, Governor-General of Bengal, had come forward with the column and was on the field. Opposite them Lal Singh had a Sikh body in position at Mudki. The decision to attack that body, rather than pass it by, is what produced the battle.',
      what: 'The column reached Mudki on 18 December 1845 and went into action the same afternoon. Gough pressed the assault, the guns replied, and the contest outlasted the daylight. Hardinge remained with the British and Bengal side while the fight ran on. Smoke hung over the village ground. What the date amounts to is a single battle that became a night action, with the soldiers still engaged after sunset.',
      consequence: 'By the time the night ended, the attacking regiments had beaten the Sikh body. Mudki stayed with Gough’s men. Lal Singh did not reverse that result, and Hardinge was still with the successful force. The outcome is a British victory on that Punjab ground. The Sikh stand at the village had failed. Gough’s column was the side left holding the place when the firing stopped.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mudki', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/first-sikh-war/battle-of-moodkee/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Hugh Gough led British and Bengal fighters at Mudki. Hardinge was with him in the Punjab, facing Lal Singh’s Sikhs.",
    what: "Those fighters clashed with Lal Singh’s band at Mudki. The struggle ran deep into the night.",
    consequence: "The British and Bengal host overcame the Sikhs. Mudki was their victory.",
  },
};

export const mudki1845Place: EraLine = {
  id: 'mudki_1845_place',
  name: 'Ambala to Mudki',
  from: '1845-12-18',
  to: '1845-12-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'Sir Hugh Gough assembled British and Bengal troops from Ambala, and on 18 December 1845 that army defeated Lal Singh at Mudki in the Punjab.',
  waypoints: [
    { name: 'Ambala', lat: 30.3843674, lng: 76.7704210 },
    { name: 'Mudki', lat: 30.7800562, lng: 74.8817217 },
  ],
  sources: mudki1845.sources,
};

export const mudki1845Links: EraLink[] = [
  { lineId: 'mudki_1845_place', eventId: 'mudki_1845', at: 0 },
  { lineId: 'mudki_1845_place', eventId: 'mudki_1845', at: 1 },
];

export const chillianwala1849: EraEvent = {
  id: 'chillianwala_1849',
  date: '1849-01-13',
  precision: 'day',
  title: 'Battle of Chillianwala',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Britain', 'Sikh Empire'],
  figures: ['hugh_gough'],
  note: 'One page spells the village Chillianwallah and the Sikh general Shere Singh. The other spells the village Chillianwala and the general Sher Singh. The personal name is not the same string, so neither spelling is given a commander’s life, and the battle uses Chillianwala. One page says both armies held their ground and both claimed victory. The other says the Sikh army left the field and Gough’s men drew back to the village. Those endings are not merged. Both print rain that stopped a renewal of the battle. Strengths differ and are omitted.',
  mapNote: 'The village of Chillianwala in the Punjab, where Sir Hugh Gough’s British and Bengal troops fought a Sikh army on 13 January 1849.',
  levels: {
    primary: {
      cause: 'Sir Hugh Gough led British and Bengal troops against a Sikh army at the village of Chillianwala in the Punjab.',
      what: 'On 13 January 1849 Gough’s soldiers fought that Sikh army through the day at Chillianwala.',
      consequence: 'Rain set in after the fighting, and the armies did not renew the battle at Chillianwala.',
    },
    secondary: {
      cause: 'During the second Sikh war Gough took the Army of the Punjab, formed of British and Bengal regiments, up to the village of Chillianwala. A Sikh army stood near that village. He attacked so as to strike it before another Sikh body could join. The meeting was a set battle, not a chance clash of patrols.',
      what: 'The action fell on 13 January 1849. Gough’s regiments attacked the Sikh line at the village, and the Sikh soldiers answered through the afternoon. Darkness brought the day’s firing to a close. The course of 13 January is that attack and that ending of the light.',
      consequence: 'Once rain arrived, neither army renewed the struggle at Chillianwala. The village had seen a full day’s battle, and the following weather kept the two forces apart. Gough’s British and Bengal troops stayed in the Punjab. The result is a fight that was not begun again on that ground.',
    },
    university: {
      cause: 'Chillianwala was the January trial of the second war along the Punjab frontier. Gough commanded the Army of the Punjab, British battalions beside Bengal ones, and he chose to force a battle at the village. A Sikh host was posted there, and a further Sikh body was expected to join it. Striking before that junction is the reason the armies met on 13 January 1849.',
      what: 'Fighting filled 13 January 1849 around Chillianwala. The British and Bengal battalions went against the Sikh line, and the Sikh troops stood to receive them. As the light failed, the firing of that day died down. It was a long engagement rather than a short charge across open ground. The village remained the name of the field, and Gough kept direction of the attack until that light was gone.',
      consequence: 'Rain then settled over the country and kept either force from opening the battle afresh. The day of 13 January 1849 stands as one engagement at the village, closed by that weather rather than by a second assault. Gough’s Army of the Punjab was still in the field. The Sikh host he had fought was not brought to a fresh action on the same ground.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Chillianwala', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/second-sikh-war/battle-of-chillianwallah/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Hugh Gough headed British and Bengal fighters into the Punjab. A Sikh host waited at the hamlet of Chillianwala.",
    what: "Gough’s fighters battled that Sikh host all day. The place was Chillianwala.",
    consequence: "Rain arrived once the clash ended. Neither host chose to restart it at Chillianwala.",
  },
};

export const chillianwala1849Place: EraLine = {
  id: 'chillianwala_1849_place',
  name: 'Chillianwala and Rasul',
  from: '1849-01-13',
  to: '1849-01-13',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 13 January 1849 Sir Hugh Gough’s British and Bengal troops fought a Sikh army at the village of Chillianwala, towards Rasul in the Punjab.',
  waypoints: [
    { name: 'Chillianwala', lat: 32.6583921, lng: 73.6056035 },
    { name: 'Rasul', lat: 32.6832219, lng: 73.5519787 },
  ],
  sources: chillianwala1849.sources,
};

export const chillianwala1849Links: EraLink[] = [
  { lineId: 'chillianwala_1849_place', eventId: 'chillianwala_1849', at: 0 },
  { lineId: 'chillianwala_1849_place', eventId: 'chillianwala_1849', at: 1 },
];

export const magersfontein1899: EraEvent = {
  id: 'magersfontein_1899',
  date: '1899-12-11',
  precision: 'day',
  title: 'Battle of Magersfontein',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'Boers'],
  figures: ['lord_methuen', 'piet_cronje', 'de_la_rey'],
  note: 'One page dates the action 11 December 1899. The other dates it 11th December 1899 and also prints 10th and 11th December on a map caption. The day used is 11 December. One page prints Koos de la Rey in a list of leaders and De la Rey in the narrative. The other prints General De la Rey and does not print Koos. The life uses De la Rey. One page accents Cronjé in the narrative and also prints Piet Cronje. The other prints Piet Cronje without an accent. Strengths differ and are omitted. A distance from the Modder River is on one page only, so it is not a second point.',
  mapNote: 'Magersfontein, in the Cape Colony on the road towards Kimberley, where Piet Cronje and De la Rey defeated Lord Methuen on 11 December 1899.',
  levels: {
    primary: {
      cause: 'Lord Methuen led a British army towards Kimberley and met Piet Cronje and De la Rey at Magersfontein in the Cape Colony.',
      what: 'On 11 December 1899 Methuen’s troops attacked the Boer position at Magersfontein and were defeated.',
      consequence: 'Piet Cronje and De la Rey defeated Lord Methuen, and his advance did not relieve Kimberley.',
    },
    secondary: {
      cause: 'Methuen’s orders were to push a British column north and raise the siege of Kimberley. Boer generals Cronje and De la Rey had prepared a position at Magersfontein, in the Cape Colony, to stop that column. The collision was a chosen defence of the road, not a meeting of lost patrols.',
      what: 'The attack was delivered on 11 December 1899. British infantry went in against the Boer works at Magersfontein, and those works held. Methuen’s assault did not break the line Cronje and De la Rey stood on. The day’s fighting is that failed attack.',
      consequence: 'The Boer position remained in the hands of Cronje and De la Rey. Methuen’s column was beaten, and Kimberley stayed under siege. No relief reached the town from this battle. The result of 11 December 1899 is a Boer success that blocked the British advance.',
    },
    university: {
      cause: 'In December 1899 Lord Methuen was sent to relieve Kimberley, which the Boers had under siege. Piet Cronje commanded the Boer troops on that approach, and De la Rey was a general with him at Magersfontein in the Cape Colony. They had a prepared position waiting across the road. The British advance had to pass that position or stop short of the town. That necessity brought on the battle of 11 December.',
      what: 'On 11 December 1899 the British regiments assaulted the Boer position and did not carry it. Methuen directed the attack. Cronje and De la Rey were the Boer leaders opposite him. The firing ran through the day without a British breakthrough. What the date records is a failed assault at Magersfontein, not a passage through to the besieged town of Kimberley. The column remained short of that town when the firing ended.',
      consequence: 'Magersfontein stayed with the Boer commanders. Methuen’s assault had failed, and Kimberley was still besieged when the day ended. The check on 11 December 1899 left the relief column short of the town. Cronje and De la Rey had the success. The British advance on Kimberley did not pass the position, and the siege was not raised by anything done on that December day in the Cape Colony.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magersfontein', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/boer-war/battle-of-magersfontein/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Lord Methuen headed a British host bound for Kimberley. Cronje and De la Rey waited at Magersfontein in Cape Colony.",
    what: "Methuen’s fighters struck the Boer line at Magersfontein. They were beaten there.",
    consequence: "Cronje and De la Rey overcame Lord Methuen. His push never freed Kimberley.",
  },
};

export const lordMethuen: EraFigure = {
  id: 'lord_methuen',
  name: 'Lord Methuen',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Both pages style him Lieutenant General Lord Methuen. One gives the personal name Paul Sanford Methuen. The other does not. The life keeps Lord Methuen and his defeat at Magersfontein.',
  bio: {
    primary: 'Lord Methuen commanded the British army that Piet Cronje and De la Rey defeated at Magersfontein on 11 December 1899.',
    secondary: 'Methuen was the British lieutenant general ordered to relieve Kimberley. On 11 December 1899 he attacked the Boer position at Magersfontein, where Piet Cronje and De la Rey commanded, and his attack failed. His part in the battle is that command and that defeat in the Cape Colony.',
    university: 'As the officer at the head of the relief column, Methuen took his regiments against a prepared Boer stand at Magersfontein on 11 December 1899. Piet Cronje and De la Rey were the generals opposite him. The assault did not break their position, and Kimberley was not freed that day. The work attached to his name is the failed attack on the road to the besieged town.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magersfontein', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/boer-war/battle-of-magersfontein/', publisher: 'British Battles' },
  ],
};

export const deLaRey: EraFigure = {
  id: 'de_la_rey',
  name: 'De la Rey',
  role: 'commander',
  country: 'Boers',
  allegiance: 'Boers',
  note: 'One page prints Koos de la Rey in a list of leaders and De la Rey in the narrative. The other prints General De la Rey and does not print Koos. The life uses De la Rey. He is named with Piet Cronje over the Boer side at Magersfontein.',
  bio: {
    primary: 'De la Rey was a Boer general with Piet Cronje at Magersfontein, where they defeated Lord Methuen on 11 December 1899.',
    secondary: 'De la Rey stood with Cronje on the Boer side at Magersfontein in the Cape Colony. Lord Methuen attacked that position on 11 December 1899 while trying to reach Kimberley, and the attack failed. De la Rey’s part is his command in the success that stopped the British column.',
    university: 'De la Rey is named beside Piet Cronje among the Boer generals who held Magersfontein. On 11 December 1899 they faced Lord Methuen’s assault and kept the ground that lay on the road to Kimberley. The British column did not pass that ground. His share of the day is that command in a Boer success in the Cape Colony, alongside Cronje, against the relief force sent to raise the siege.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magersfontein', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/boer-war/battle-of-magersfontein/', publisher: 'British Battles' },
  ],
};

export const magersfontein1899Place: EraLine = {
  id: 'magersfontein_1899_place',
  name: 'Magersfontein and Kimberley',
  from: '1899-12-11',
  to: '1899-12-11',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary: 'On 11 December 1899 Piet Cronje and De la Rey defeated Lord Methuen’s British army at Magersfontein, on the road towards Kimberley.',
  waypoints: [
    { name: 'Magersfontein', lat: -28.9718436, lng: 24.6942849 },
    { name: 'Kimberley', lat: -28.7383012, lng: 24.7642251 },
  ],
  sources: magersfontein1899.sources,
};

export const magersfontein1899Links: EraLink[] = [
  { lineId: 'magersfontein_1899_place', eventId: 'magersfontein_1899', at: 0 },
  { lineId: 'magersfontein_1899_place', eventId: 'magersfontein_1899', at: 1 },
];


export const kambula1879: EraEvent = {
  id: 'kambula_1879',
  date: '1879-03-29',
  precision: 'day',
  title: 'Battle of Kambula',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'Zulu Kingdom'],
  figures: ['evelyn_wood'],
  note: 'One page spells the camp Kambula and places it in South Africa. The other spells it Khambula and places the fight in northern Zululand. The account uses Kambula. One page prints VC beside Colonel Evelyn Wood. The other does not, so that decoration is omitted. The Zulu commander is not the same name on the two pages, so no Zulu life is added. Strengths differ and are omitted.',
  mapNote: 'Kambula in Zululand, where Colonel Evelyn Wood’s British camp defeated a Zulu attack on 29 March 1879.',
  levels: {
    primary: {
      cause: 'Colonel Evelyn Wood kept a British force in a camp at Kambula, and a Zulu army came up to attack that camp.',
      what: 'On 29 March 1879 the Zulu army struck Wood’s camp at Kambula, and his soldiers beat the attack back.',
      consequence: 'The camp at Kambula remained in British hands, and the attacking Zulu army left the field defeated.',
    },
    secondary: {
      cause: 'Wood had halted his column on a plateau and turned the wagons into a camp at Kambula, with trenches and an earthwork inside the line. A Zulu army then came against that camp. He chose to receive the warriors from behind the works. The fight was a set attack on a standing camp, not a collision of patrols who had lost their way.',
      what: 'The assault fell on 29 March 1879. Zulu regiments pressed the camp at Kambula, and the British infantry and guns answered from the trenches and the earthwork. Wood kept direction of the defence until the attack slackened. The day’s work is that repulse of the assault on the camp.',
      consequence: 'Kambula was still held when the firing died. The Zulu army had not carried the camp, and Wood’s column remained on the plateau. The reverse belonged to the attackers. No later march of the campaign is folded into this result. What stands is the failure of the assault on 29 March 1879.',
    },
    university: {
      cause: 'The northern British column of the Zulu war had paused at Kambula and spent its halt on fortification rather than on a further advance. Wagon walls, ditches and a small bastion on a rise gave Colonel Evelyn Wood a position he meant to defend, not a bivouac he meant to quit at the first alarm. Against that position a mass of Zulu regiments advanced. Standing to receive them, instead of offering battle on open ground away from the wagons, is the choice that produced the action.',
      what: 'Fighting filled 29 March 1879 around the laager. The warriors closed on the wagon wall and on the guns posted to sweep the approaches, and the infantry answered from cover. Wood remained the officer over the camp throughout the attack. Smoke and close range did not shift the defence out of its works. The engagement is that single day’s assault and its failure to break in, not a running fight across the countryside.',
      consequence: 'By the close of 29 March the camp was still British and the Zulu regiments had drawn off. Wood’s decision to fight from the wagons had held. The attackers did not convert their numbers into possession of the plateau. Kambula therefore counts as a defensive success for the column and a sharp check for the army that had tried to overrun it. Nothing in the shared record turns that check into the end of the wider war.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kambula', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/zulu-war/battle-of-khambula/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Evelyn Wood kept British fighters camped at Kambula. A Zulu host was marching up to strike them.",
    what: "The Zulu host slammed into Wood’s tents at Kambula. His fighters drove the rush away.",
    consequence: "The tents at Kambula stayed British. The Zulu attackers left the ground whipped.",
  },
};

export const kambula1879Place: EraLine = {
  id: 'kambula_1879_place',
  name: 'Hlobane to Kambula',
  from: '1879-03-29',
  to: '1879-03-29',
  domain: 'land',
  routeKind: 'march',
  mover: 'Zulu Kingdom',
  summary: 'After the fight at Hlobane, a Zulu army moved on towards Kambula and on 29 March 1879 attacked Colonel Evelyn Wood’s camp there.',
  waypoints: [
    { name: 'Hlobane', lat: -27.7161506, lng: 30.9907909 },
    { name: 'Kambula', lat: -27.6930140, lng: 30.6720635 },
  ],
  sources: kambula1879.sources,
};

export const kambula1879Links: EraLink[] = [
  { lineId: 'kambula_1879_place', eventId: 'kambula_1879', at: 0 },
  { lineId: 'kambula_1879_place', eventId: 'kambula_1879', at: 1 },
];

export const evelynWood: EraFigure = {
  id: 'evelyn_wood',
  name: 'Evelyn Wood',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Both pages call him Colonel Evelyn Wood at Kambula on 29 March 1879. One page also prints VC. The other does not, so the life omits that decoration. One page spells the camp Khambula.',
  bio: {
    primary: 'Colonel Evelyn Wood commanded the British camp at Kambula that a Zulu army attacked on 29 March 1879, and his troops defeated the attack.',
    secondary: 'Evelyn Wood was the colonel over the British column camped at Kambula. On 29 March 1879 a Zulu army assaulted that camp, and the soldiers under him drove the assault off. His part in the day is that command and that defence of the wagons. The repulse belongs to the troops he directed.',
    university: 'Wood is the colonel who had halted at Kambula and turned the pause into a fortified camp before a Zulu army arrived. On 29 March 1879 he kept his infantry and guns inside those works and received the assault there. The warriors did not break in, and the plateau stayed with his column. The life attached to his name is that defence: the decision to stand, the day of the attack, and the failure of the attempt to overrun the camp. No personal tally of casualties is given.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kambula', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/zulu-war/battle-of-khambula/', publisher: 'British Battles' },
  ],
};

export const gingindlovu1879: EraEvent = {
  id: 'gingindlovu_1879',
  date: '1879-04-02',
  precision: 'day',
  title: 'Battle of Gingindlovu',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'Zulu Kingdom'],
  figures: ['lord_chelmsford', 'cetshwayo'],
  note: 'One page calls the war the Anglo-Zulu War and prints uMgungundlovu beside Gingindlovu. The other calls it the Zulu War and does not print that second name. The battle is called Gingindlovu. One page says the column left Fort Tenedos and crossed the Tugela. The other says it crossed the Buffalo River. Those crossings are not combined. Both place the fight at Gingindlovu and the besieged garrison at Eshowe, and both say Chelmsford afterwards raised that siege. The Zulu officer named in field command is not the same person on the two pages. Strengths differ and are omitted.',
  mapNote: 'Gingindlovu in Zululand, where Lord Chelmsford’s relief column defeated a Zulu army on 2 April 1879 on the way to Eshowe.',
  levels: {
    primary: {
      cause: 'Lord Chelmsford led a British relief column through Zululand toward the besieged garrison at Eshowe.',
      what: 'On 2 April 1879 a Zulu army attacked that column at Gingindlovu, and Chelmsford’s troops defeated it.',
      consequence: 'The victory at Gingindlovu opened the road, and Chelmsford went on to raise the siege of Eshowe.',
    },
    secondary: {
      cause: 'A British garrison lay cut off at Eshowe, and Lord Chelmsford brought a relief column inland to reach it. Zulu forces gathered to stop that column before it arrived. The march was a deliberate relief, not a raid that happened upon an enemy by chance. Chelmsford expected the road to be contested.',
      what: 'On 2 April 1879 the column was attacked at Gingindlovu. Chelmsford’s infantry and guns met the Zulu assault and broke it. The fighting belonged to that day and to that place on the road toward Eshowe. The column was not turned back.',
      consequence: 'With the attack beaten, Chelmsford could continue toward the besieged post. He advanced and raised the siege of Eshowe. The garrison there was no longer cut off by the army he had just defeated. The result of 2 April 1879 is that relief.',
    },
    university: {
      cause: 'Pearson’s garrison had been shut inside a mission station at Eshowe, deep in the coastal country, and the high command treated its rescue as urgent. Lord Chelmsford assembled a fresh column and took it across country toward that station. Scouts and bad weather slowed the approach, and a Zulu force was known to be waiting. The purpose of the march was rescue, and the likelihood of a battle on the way was part of the plan rather than a surprise added later.',
      what: 'At dawn on 2 April 1879 the column, laagered at Gingindlovu, met the Zulu attack. Infantry, guns and a naval party held the square of wagons while the assault came in. Chelmsford directed the defence. The attack did not overrun the laager. That place-name is the one used for the fight, and the mission station at Eshowe was still ahead of the column when the firing began.',
      consequence: 'Once the assault had failed, nothing in arms stood between the relief column and Pearson’s garrison. Chelmsford advanced and the siege of Eshowe was raised. The coastal column was reunited with the men who had gone in to fetch it. Gingindlovu is therefore both a battlefield success on 2 April 1879 and the opening of the last stretch of that relief. The wider Zulu war did not end on that morning.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gingindlovu', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/zulu-war/battle-of-gingindlovu/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Lord Chelmsford guided a British rescue band through Zululand. Eshowe’s trapped defenders were the goal.",
    what: "A Zulu host slammed into the band at Gingindlovu. Chelmsford’s fighters overcame it.",
    consequence: "Success at Gingindlovu cleared the way. Chelmsford pressed on and lifted Eshowe’s blockade.",
  },
};

export const gingindlovuEshowe1879: EraLine = {
  id: 'gingindlovu_eshowe_1879',
  name: 'Gingindlovu to Eshowe',
  from: '1879-04-02',
  to: '1879-04-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'On 2 April 1879 Lord Chelmsford’s relief column defeated a Zulu army at Gingindlovu and then advanced to raise the siege of Eshowe.',
  waypoints: [
    { name: 'Gingindlovu', lat: -29.0280556, lng: 31.5836111 },
    { name: 'Eshowe', lat: -28.8891910, lng: 31.4704425 },
  ],
  sources: gingindlovu1879.sources,
};

export const gingindlovu1879Links: EraLink[] = [
  { lineId: 'gingindlovu_eshowe_1879', eventId: 'gingindlovu_1879', at: 0 },
  { lineId: 'gingindlovu_eshowe_1879', eventId: 'gingindlovu_1879', at: 1 },
];

export const sanSebastian1813: EraEvent = {
  id: 'san_sebastian_1813',
  date: '1813-08-31',
  precision: 'day',
  title: 'Storming of San Sebastián',
  kind: 'siege',
  fronts: ['iberia'],
  countries: ['Britain', 'Portugal', 'France'],
  figures: ['thomas_graham', 'louis_emmanuel_rey'],
  note: 'One page dates the siege from 7 July 1813 to a formal surrender on 8 September. The other dates the operations from 11 July to 9 September. The day both give for the successful storm is 31 August 1813. One page prints Donostia beside San Sebastián. The other spells the city San Sebastian and does not print Donostia. One page styles the besieger Sir Thomas Graham. The other also styles him Lieutenant General. That extra rank is omitted. One page calls the defender General Louis Emmanuel Rey. The other prints Louis Emmanuel Rey without the word General in the same sentence. Strengths differ and are omitted.',
  mapNote: 'San Sebastián, the fortified city on the Bay of Biscay that Sir Thomas Graham’s troops stormed on 31 August 1813.',
  levels: {
    primary: {
      cause: 'Sir Thomas Graham directed the siege of San Sebastián, whose French garrison was under Louis Emmanuel Rey.',
      what: 'On 31 August 1813 Graham’s troops stormed the city and broke through the defences.',
      consequence: 'Rey’s garrison lost San Sebastián, and the French hold on the city failed.',
    },
    secondary: {
      cause: 'During the Peninsular War the allied army put San Sebastián under siege. Sir Thomas Graham took charge of the operations against the port, and Louis Emmanuel Rey commanded the French troops inside. The city stood on a tongue of land in the bay, with strong works facing the besiegers. Reducing it was a formal siege, not a skirmish outside the walls.',
      what: 'The successful storm was delivered on 31 August 1813. Graham’s infantry assaulted the breach and entered San Sebastián. Rey’s garrison could not keep the town. The day’s action is that storm and the loss of the city to the besiegers.',
      consequence: 'San Sebastián passed out of French hands. Graham had the success of the assault, and Rey no longer held the town. A later surrender of the castle is not given the same day in every telling, so that sequel is left aside. The result kept is the storm of 31 August 1813.',
    },
    university: {
      cause: 'After the summer campaign in the north of Spain, San Sebastián remained a fortified port that an army moving toward the French frontier could not leave untaken. Sir Thomas Graham was given the siege. Louis Emmanuel Rey, who had come into the place with a convoy escort and stayed to direct the defence, held the garrison. Walls, a hornwork and the tide on the seaward side shaped how any assault would have to be made. The operation was a siege of a city, with a named commander on each side.',
      what: 'On 31 August 1813 the besiegers exploded a mine and sent the infantry at the breach as the tide fell. Graham’s troops crossed the open ground and broke into San Sebastián. Rey’s men did not hold the town. The storm is the shared event of that day. Fire and disorder inside the streets followed the entry, but the course recorded here is the military capture, not a catalogue of what civilians suffered once the troops were in.',
      consequence: 'The city was no longer a French fortress on the bay. Graham’s assault of 31 August 1813 had succeeded, and Rey’s garrison had lost the town. Survivors still held the castle for a few days, and the day they finally marched out is not one shared date, so it is not stored. What remains is the fall of San Sebastián to the storm Graham directed against the garrison Rey commanded.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_San_Sebasti%C3%A1n', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-san-sebastian/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Thomas Graham ran the blockade of San Sebastian. Louis Emmanuel Rey led the French defenders.",
    what: "Graham’s fighters rushed the city. They pierced its ring of works.",
    consequence: "Rey’s defenders lost San Sebastian. French control of the city collapsed.",
  },
};

export const thomasGraham: EraFigure = {
  id: 'thomas_graham',
  name: 'Sir Thomas Graham',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Both pages name Sir Thomas Graham at the siege of San Sebastián and at the storm of 31 August 1813. One page also calls him Lieutenant General. That rank is not printed on both pages.',
  bio: {
    primary: 'Sir Thomas Graham directed the siege of San Sebastián and the storm of 31 August 1813 that took the city from Louis Emmanuel Rey.',
    secondary: 'Sir Thomas Graham took over the operations against San Sebastián during the Peninsular War. On 31 August 1813 the troops under him stormed the city and broke in. Louis Emmanuel Rey commanded the French garrison that lost the town. Graham’s part is the direction of that siege and of the assault that captured the place.',
    university: 'Graham is the general who conducted the siege of San Sebastián after the summer fighting in northern Spain. He set the batteries and, on 31 August 1813, sent the infantry at the breach as the tide fell. The city fell to that assault. Opposite him, Louis Emmanuel Rey held the French garrison and could not keep the town. The work recorded here is Graham’s conduct of the siege and the storm, not a later argument about how the troops behaved once they were inside the streets.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_San_Sebasti%C3%A1n', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-san-sebastian/', publisher: 'British Battles' },
  ],
};

export const louisEmmanuelRey: EraFigure = {
  id: 'louis_emmanuel_rey',
  name: 'Louis Emmanuel Rey',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages name Louis Emmanuel Rey as the French commander at San Sebastián. One page styles him General. The other calls him the French commander and does not print General in that sentence.',
  bio: {
    primary: 'Louis Emmanuel Rey commanded the French garrison of San Sebastián that lost the city when Sir Thomas Graham stormed it on 31 August 1813.',
    secondary: 'Inside the harbour fortress the defender was Rey. While siege guns and assaulting infantry closed on the walls, he conducted the men who still held them. The entry on the final day of that August did not leave him in possession. What attaches to his name is a lost stronghold, not a parade and not the later hour when a remnant left the castle.',
    university: 'Rey arrived at San Sebastián in charge of an escort and remained to conduct the French defence of the port. Through the siege he held the garrison against Sir Thomas Graham’s batteries and infantry. On 31 August 1813 the besiegers broke in and the town was lost. The life kept for him is that command and that defeat: the officer who tried to hold a fortress on the bay and failed to keep it against the storm of 31 August.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_San_Sebasti%C3%A1n', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/storming-of-san-sebastian/', publisher: 'British Battles' },
  ],
};

export const sanSebastian1813Place: EraLine = {
  id: 'san_sebastian_1813_place',
  name: 'Vitoria to San Sebastián',
  from: '1813-06-21',
  to: '1813-08-31',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'After the French defeat at Vitoria, troops retreating under Louis Emmanuel Rey reached San Sebastián, which Sir Thomas Graham’s force stormed on 31 August 1813.',
  waypoints: [
    { name: 'Vitoria', lat: 42.8465088, lng: -2.6724025 },
    { name: 'San Sebastián', lat: 43.3224219, lng: -1.9838889 },
  ],
  sources: sanSebastian1813.sources,
};

export const sanSebastian1813Links: EraLink[] = [
  { lineId: 'san_sebastian_1813_place', eventId: 'san_sebastian_1813', at: 0 },
  { lineId: 'san_sebastian_1813_place', eventId: 'san_sebastian_1813', at: 1 },
];

export const tarbes1814: EraEvent = {
  id: 'tarbes_1814',
  date: '1814-03-20',
  precision: 'day',
  title: 'Battle of Tarbes',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'Portugal', 'Spain', 'France'],
  figures: ['duke_of_wellington', 'soult'],
  note: 'One page calls the fight a rearguard action and places Tarbes in Basses-Pyrénées. The other calls it an action at Tarbes in south-western France and does not print that department. Troop counts differ and are omitted. Both date the action 20 March 1814 and send Soult on from Tarbes toward Toulouse.',
  mapNote: 'Tarbes in south-western France, where Marshal Soult’s army fought the Marquess of Wellington on 20 March 1814 and then headed toward Toulouse.',
  levels: {
    primary: {
      cause: 'The Marquess of Wellington led British, Portuguese, and Spanish troops against Marshal Soult’s French army at Tarbes in south-western France.',
      what: 'On 20 March 1814 those troops fought Soult’s army at Tarbes, and the French force then moved on toward Toulouse.',
      consequence: 'Soult withdrew through Tarbes and headed for Toulouse, so Wellington’s advance had pushed the French army off that town.',
    },
    secondary: {
      cause: 'In the closing season of the Peninsular War, Wellington’s British, Portuguese, and Spanish regiments were pressing the French army Soult still directed in the south-west of France. Tarbes lay on the route that army was using. Wellington brought his host up to the town rather than leave the French to pass it unfought. The collision was a chosen action on that route, not a chance meeting of stray patrols.',
      what: 'The fighting belonged to 20 March 1814, in and around Tarbes. Wellington’s regiments closed on the French positions Soult had drawn up there. French soldiers answered, and the struggle occupied the day. When the firing died, those soldiers were no longer holding the town as a standing defence. The day’s course is that attack, and the French movement that followed it toward Toulouse.',
      consequence: 'By nightfall on 20 March the French army had passed through Tarbes and turned east for Toulouse. Wellington’s host was the side that had forced the action. Soult did not come back to defend the town. The result is a French departure from Tarbes and a continued march toward Toulouse. The war in the south-west of France did not finish on that evening.',
    },
    university: {
      cause: 'Wellington’s coalition had already carried the fighting out of Spain and into southern France, and Soult was the marshal expected to slow that advance. Tarbes gave him a town at which a French force could stand across the line of march. On 20 March 1814 Wellington chose to bring on a battle there instead of slipping past the place. British, Portuguese, and Spanish contingents formed the attacking side, and the French command remained Soult’s. Forcing a fight at the town, rather than leaving the road uncontested, is the decision that produced the action.',
      what: 'Throughout 20 March 1814 the coalition regiments pressed the French array at Tarbes. Wellington directed the attack and Soult directed the defence. It was a day’s battle at a town, neither a siege of a fortress nor a brush of a few files. As the light failed, the French troops were giving ground. The date records that engagement and the opening of Soult’s movement away from Tarbes toward Toulouse, the next city on the road his army then took.',
      consequence: 'Soult did not keep Tarbes. His army left the town and took the road east toward Toulouse, getting clear of the stronger coalition force for the moment. Wellington had the success of the day, and the French stand had failed. That success is not the capture of Toulouse, which still lay ahead of the column. What 20 March 1814 stores is the loss of Tarbes and the French march toward the city. The campaign in southern France went on after the town was given up.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tarbes', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-tarbes/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Wellington headed British, Portuguese, and Spanish fighters at Tarbes. Soult’s French host stood in southwestern France.",
    what: "Those fighters clashed with Soult at Tarbes. The French then set off toward Toulouse.",
    consequence: "Soult slipped through Tarbes and aimed for Toulouse. Wellington’s push had shoved the French off that town.",
  },
};

export const tarbesToulouse1814: EraLine = {
  id: 'tarbes_toulouse_1814',
  name: 'Tarbes to Toulouse',
  from: '1814-03-20',
  to: '1814-03-20',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 20 March 1814 Marshal Soult’s French army fought the Marquess of Wellington at Tarbes and then headed east toward Toulouse.',
  waypoints: [
    { name: 'Tarbes', lat: 43.2328580, lng: 0.0781021 },
    { name: 'Toulouse', lat: 43.6044638, lng: 1.4442433 },
  ],
  sources: tarbes1814.sources,
};

export const tarbes1814Links: EraLink[] = [
  { lineId: 'tarbes_toulouse_1814', eventId: 'tarbes_1814', at: 0 },
  { lineId: 'tarbes_toulouse_1814', eventId: 'tarbes_1814', at: 1 },
];

export const ulm1805: EraEvent = {
  id: 'ulm_1805',
  date: '1805-10',
  precision: 'month',
  title: 'Capitulation of Ulm',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'mack'],
  note: 'One page dates the fighting 16–20 October 1805 and styles the Austrian commander Karl Freiherr Mack von Leiberich, with a later surrender counted at 25,000 men. The other says that in October 1805 General Mack with 23,000 Austrians capitulated at Ulm to Napoleon. The days inside the month and the two headcounts are not the same, so the battle uses October 1805 and General Mack. A court-martial is on one page only.',
  mapNote: 'The Danube city of Ulm, where General Mack’s Austrian army capitulated to Napoleon in October 1805.',
  levels: {
    primary: {
      cause: 'Napoleon led a French army into the German lands in October 1805 and closed on General Mack’s Austrian army at Ulm.',
      what: 'During that October, General Mack capitulated at Ulm, and the Austrian army he commanded surrendered to Napoleon.',
      consequence: 'Mack’s surrender took his Austrian army out of the campaign, and the success at Ulm rested with Napoleon’s French army.',
    },
    secondary: {
      cause: 'Autumn 1805 found an Austrian host under General Mack inside the Danube city of Ulm, while Napoleon’s soldiers marched up to meet it. The operation was a chosen advance against that host, rather than a brush between foraging parties on a lane. Mack held the Austrian command. Napoleon directed the French side. Headcounts differ and are omitted. The opening is the French arrival against Mack at Ulm in that October.',
      what: 'The capitulation belongs to October 1805. At Ulm, Mack handed the Austrian army over to Napoleon, and French troops remained the force in possession. Smaller actions inside the month, and a precise morning for the sword, are finer than the month itself. Cannon and prisoners are numbered apart, so no figure is copied. The course kept is Mack’s surrender of that army at Ulm.',
      consequence: 'Once Mack had capitulated, his Austrian soldiers ceased to stand as a force in the field. Napoleon’s command held the advantage the surrender conferred. A later march on Vienna, and a court that tried the general afterwards, lie beyond this month. No common toll of the dead is adopted. What remains is the Austrian capitulation at Ulm in October 1805.',
    },
    university: {
      cause: 'Napoleon’s army of 1805, already engaged in the War of the Third Coalition, turned against the Austrian contingent General Mack had posted at the Danube city of Ulm. The French movement aimed at the force holding that city, rather than at a chance meeting on the road. Mack was the Austrian officer in command there. Napoleon directed his own army in person. Rolls of men and guns are not one figure, so none is adopted. The decision that produced the capitulation is that advance on Mack’s army at Ulm during October 1805.',
      what: 'Through October 1805 the French pressure at Ulm ended in Mack’s capitulation. The Austrian army he had commanded passed into Napoleon’s hands. Fighting around the city during that month belongs to the same operation, yet the month, rather than a single morning, is the span fixed for the surrender. Standards, cannon and a prisoner total sit at different numbers and are dropped. What the month stores is the surrender of Mack’s Austrian army to Napoleon at Ulm.',
      consequence: 'The capitulation ended Mack’s army as a body able to keep the field. Napoleon left Ulm with the success of having received that surrender. A push towards Vienna, a trial of the defeated general, and any claim about how few French soldiers fell, are later matters and are not this result. The consequence stored for October 1805 is the removal of General Mack’s Austrian army by surrender at Ulm, and Napoleon’s hold on that success.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ulm', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Ulm', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "That October Napoleon poured French fighters into the German lands. He drew tight around Mack’s Austrians at Ulm.",
    what: "Mack gave up at Ulm. The Austrian host under him yielded to Napoleon.",
    consequence: "Mack’s yielding removed his Austrians from the fighting. Success at Ulm belonged to Napoleon’s French fighters.",
  },
};

export const mack: EraFigure = {
  id: 'mack',
  name: 'General Mack',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'One page calls him Karl Freiherr Mack von Leiberich and Karl Mack von Leiberich, and also “the unfortunate General Mack”. The other calls him General Mack. The life uses General Mack, the style both pages print.',
  bio: {
    primary: 'General Mack commanded the Austrian army that surrendered to Napoleon at Ulm in October 1805.',
    secondary: 'General Mack directed the Austrian army posted at the Danube city of Ulm. In October 1805 that army capitulated to Napoleon, and Mack gave up the command he had held there. The life recorded is that Austrian command and that surrender. A longer personal name, a prisoner total, and a later trial are not part of the life.',
    university: 'Mack is the Austrian officer placed over the army Napoleon received at Ulm in October 1805. He had held that command in the city when the French army closed on it, and the capitulation ended his conduct of the force. A fuller style of his name appears beside the title General Mack and is not the style kept. Imprisonment after a court, and any count of the men who laid down their arms, stay outside this life. What remains is his command of the Austrian army at Ulm and its surrender to Napoleon in that October.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ulm', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Ulm', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const puebla1862: EraEvent = {
  id: 'puebla_1862',
  date: '1862-05-05',
  precision: 'day',
  title: 'Battle of Puebla',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['Mexico', 'France'],
  figures: ['ignacio_zaragoza', 'lorencez'],
  note: 'One page styles the French commander Charles de Lorencez and dates the battle 5 May 1862 near Puebla de los Ángeles. The other styles him General Charles Latrille de Lorencez and dates the victory May 5, 1862, at Puebla de Los Angeles. Latrille is not in both. One page calls the Mexican commander General Ignacio Zaragoza and mentions a Texas birth. Fort names on the hills, and troop totals, are not the same, so none is used above.',
  mapNote: 'The city of Puebla, where General Ignacio Zaragoza’s Mexican army stopped Charles de Lorencez’s French assault on 5 May 1862.',
  levels: {
    primary: {
      cause: 'General Ignacio Zaragoza held Puebla with a Mexican army when Charles de Lorencez brought French troops to attack the city.',
      what: 'On 5 May 1862 Lorencez assaulted Puebla, and the Mexican army under Zaragoza stopped the French attack.',
      consequence: 'The French assault failed, the attackers retreated, and the city of Puebla remained in Mexican hands.',
    },
    secondary: {
      cause: 'French soldiers pushing inland through Mexico came up to Puebla under Charles de Lorencez. General Ignacio Zaragoza commanded the Mexican troops who had prepared the city to receive them. The collision was a set assault on a defended town, not a meeting of patrols in open country. A formal title for the wider struggle is not fixed here. The opening is Lorencez’s advance on the city Zaragoza held.',
      what: 'The assault fell on 5 May 1862. French troops under Lorencez attacked Puebla, and Zaragoza’s Mexican soldiers received them without giving way. By evening the effort had failed, and the attackers drew off. Hill forts, a battalion roll, and a town on the road back are omitted. The day’s course is that assault, the Mexican resistance, and the French retreat.',
      consequence: 'Puebla stayed a Mexican city after the assault collapsed. Zaragoza’s army had the success of the day, and Lorencez’s troops did not take the place. A later French return under another general, and a holiday declared afterwards, sit beyond 5 May 1862. No shared table of the wounded is copied. The result is the failure of the French attack and the Mexican hold on Puebla.',
    },
    university: {
      cause: 'France had already put an army ashore in Mexico when Lorencez was ordered against Puebla, a city in the east of the country. Zaragoza, commanding the Mexican contingent on the spot, stood ready to meet that column. Choosing to strike a prepared city, rather than slip past it, is what brought the two forces to battle on 5 May 1862. Coastal landings and a president’s northern seat are background and are not the cause kept. The cause is Lorencez’s decision to assault the city Zaragoza defended.',
      what: 'From morning until evening on 5 May 1862 French infantry pressed Puebla and the Mexican line answered. Zaragoza directed the defence. Lorencez directed the attack. The city was not taken as a French possession that day. Artillery accompanied the assault, yet no gun total is shared, so none is stated. The action was a pitched attempt to carry a city, and it ended with the attackers pulling back. What the date records is that failed storm and the resistance under Zaragoza.',
      consequence: 'When the French troops retreated, Puebla remained with the army Zaragoza commanded. Lorencez did not turn his assault into possession of the city. Rewards, a renamed town, and the Mexican general’s death months later are sequels and are not this result. Loss figures disagree and are omitted. The consequence of 5 May 1862 is the Mexican success at Puebla and the failure of the assault Lorencez led.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Puebla', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/topics/holidays/cinco-de-mayo', publisher: 'History.com' },
  ],
  story: {
    cause: "Ignacio Zaragoza guarded Puebla with a Mexican host. Charles de Lorencez was bringing French fighters to strike the city.",
    what: "Lorencez flung his men at Puebla. Zaragoza’s Mexicans halted the French blow.",
    consequence: "The French blow collapsed. The attackers pulled away. Puebla stayed Mexican.",
  },
};

export const ignacioZaragoza: EraFigure = {
  id: 'ignacio_zaragoza',
  name: 'Ignacio Zaragoza',
  role: 'commander',
  country: 'Mexico',
  allegiance: 'Mexico',
  note: 'Both pages call him General Ignacio Zaragoza and place him over the Mexican army at Puebla on 5 May 1862. One page adds that he was Texas-born, and the other calls him a Texas native. The birthplace is not worded alike, so the life keeps the command.',
  bio: {
    primary: 'General Ignacio Zaragoza commanded the Mexican army that stopped the French assault on Puebla on 5 May 1862.',
    secondary: 'General Ignacio Zaragoza led the Mexican troops who held Puebla against Charles de Lorencez. On 5 May 1862 those troops stopped the French assault, and the attackers retreated. The life is that command and that day’s success. A birthplace, a congressional sword, and a death months later are not part of the command recorded here.',
    university: 'Zaragoza is the Mexican general who directed the army at Puebla when Lorencez attacked on 5 May 1862. His soldiers received the French assault and kept the city. The life kept is that defence and the failure of the attack he faced. A Texas origin, a renamed city, and his death from illness a few months afterwards appear beyond the day and are omitted. What remains is his conduct of the Mexican army in the successful defence of Puebla on 5 May 1862.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Puebla', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/topics/holidays/cinco-de-mayo', publisher: 'History.com' },
  ],
};

export const lorencez: EraFigure = {
  id: 'lorencez',
  name: 'Charles de Lorencez',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him Charles de Lorencez and General Charles de Lorencez. The other calls him General Charles Latrille de Lorencez. Latrille is not in both, so the life uses Charles de Lorencez.',
  bio: {
    primary: 'Charles de Lorencez commanded the French troops whose assault on Puebla failed on 5 May 1862.',
    secondary: 'Charles de Lorencez directed the French troops who attacked Puebla on 5 May 1862. General Ignacio Zaragoza’s Mexican army stopped that assault, and the French force retreated. The life is that command and that failure. An extra personal name, a gun count, and a later dismissal are not part of the command recorded here.',
    university: 'Lorencez is the French officer who led the assault on Puebla on 5 May 1862. He brought his troops against the city General Ignacio Zaragoza was defending, and the attack did not carry the place. The French force drew off. Dismissal from the command, and any precise strength of the column, stay outside this life. What remains is his conduct of the French assault that failed at Puebla on that May day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Puebla', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/topics/holidays/cinco-de-mayo', publisher: 'History.com' },
  ],
};

export const mukden1905: EraEvent = {
  id: 'mukden_1905',
  date: '1905-02-19',
  precision: 'day',
  title: 'Battle of Mukden',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Japan', 'Russia'],
  figures: [],
  note: 'Wikipedia equates Mukden with Shenyang and names Ōyama Iwao and Aleksey Kuropatkin. Encyclopedia.com writes that the battle took place in the vicinity of Mukden, now called Shenyang. The 1911 Britannica article calls the city Mukden, Chinese Shêngking, and does not print those commanders or Shenyang. The battle uses Mukden. Both date the fighting from 19 February 1905 to a Japanese occupation on 10 March. A Russian retreat on 12 March, and troop totals, are on one page only.',
  mapNote: 'Mukden in Manchuria, where Japanese and Russian armies fought from 19 February 1905 until Japanese forces occupied the city on 10 March.',
  levels: {
    primary: {
      cause: 'In the Russo-Japanese War of 1905, Japanese and Russian armies fought at Mukden in Manchuria.',
      what: 'The fighting ran from 19 February 1905 until 10 March, when Japanese forces occupied Mukden.',
      consequence: 'The occupation on 10 March 1905 left Mukden in the hands of the Japanese army.',
    },
    secondary: {
      cause: 'By early 1905 the Russo-Japanese War had brought large Japanese and Russian armies together around Mukden, a major city of Manchuria. The engagement was a set battle for that city, not a raid on a lonely post. Earlier fights in the same war are not this opening. No roll of soldiers is copied. What begins the account is the meeting of those armies at the Manchurian city.',
      what: 'Operations at Mukden ran from 19 February 1905 through 10 March 1905. The fighting in that span was the battle. On 10 March Japanese forces occupied the city. A clock hour for the entry, and a chase beyond the walls, are omitted. The work of those weeks is the battle at Mukden and the Japanese occupation on 10 March.',
      consequence: 'Mukden was in Japanese hands on 10 March 1905. The battle that opened on 19 February closed when Japanese forces occupied the Manchurian city. That occupation is the end recorded for the fighting at the city itself. The result is Japan’s hold on Mukden after the battle.',
    },
    university: {
      cause: 'The land war between Japan and Russia had reached Manchuria’s great city of Mukden by February 1905, and both armies were committed to a battle there. This was not a skirmish on a flank road. It was the heavy engagement the war still had to fight in front of that city. The generals’ names and the size of each host are left out of this opening. The cause is the decision of the two armies to fight at Mukden in the Russo-Japanese War.',
      what: 'From 19 February 1905 the armies stayed in action around Mukden until 10 March, the day Japanese troops entered and occupied the city. The span is a little over two weeks of battle, not a single morning. Village fights along the line, and any pursuit once the city had been entered, sit outside the course kept here. No casualty table is adopted. What those dates store is the battle at Mukden and the Japanese occupation on 10 March 1905.',
      consequence: 'Occupation on 10 March 1905 transferred the Manchurian city of Mukden to the Japanese army. The Russian force that had stood through the battle did not remain in possession of the city after that day. Japanese troops were the side holding Mukden once the occupation was complete. The fighting that had opened on 19 February reached its close with that change of hands. The consequence kept is Japan’s possession of Mukden at the end of the battle.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mukden', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Mukden', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/mukden-battle', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "During the Russo-Japanese War, Japanese and Russian hosts met at Mukden. The ground lay in Manchuria.",
    what: "The struggle ran from February into March. By the close, Japanese fighters were inside Mukden.",
    consequence: "From that March day Mukden belonged to the Japanese host. The city was theirs.",
  },
};

export const mukden1905Place: EraLine = {
  id: 'mukden_1905_place',
  name: 'Port Arthur to Shenyang',
  from: '1905-02-19',
  to: '1905-03-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Japan',
  summary: 'After Port Arthur fell, Nogi’s army moved north, and from 19 February 1905 Japanese and Russian armies fought at Mukden, now Shenyang.',
  waypoints: [
    { name: 'Port Arthur', lat: 38.8509468, lng: 121.2568005 },
    { name: 'Shenyang', lat: 41.8026095, lng: 123.4279105 },
  ],
  sources: mukden1905.sources,
};

export const mukden1905Links: EraLink[] = [
  { lineId: 'mukden_1905_place', eventId: 'mukden_1905', at: 0 },
  { lineId: 'mukden_1905_place', eventId: 'mukden_1905', at: 1 },
];

export const ulm1805Place: EraLine = {
  id: 'ulm_1805_place',
  name: 'Ulm and Munich',
  from: '1805-10',
  to: '1805-10',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'In October 1805 General Mack’s Austrian army capitulated to Napoleon at Ulm, north-west of Munich.',
  waypoints: [
    { name: 'Ulm', lat: 48.3984968, lng: 9.9912458 },
    { name: 'Munich', lat: 48.1371079, lng: 11.5753822 },
  ],
  sources: ulm1805.sources,
};

export const ulm1805Links: EraLink[] = [
  { lineId: 'ulm_1805_place', eventId: 'ulm_1805', at: 0 },
  { lineId: 'ulm_1805_place', eventId: 'ulm_1805', at: 1 },
];

export const puebla1862Place: EraLine = {
  id: 'puebla_1862_place',
  name: 'Veracruz to Puebla',
  from: '1862-05-05',
  to: '1862-05-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'French troops landed at Veracruz and marched inland, and on 5 May 1862 Zaragoza’s Mexican army stopped their assault on Puebla.',
  waypoints: [
    { name: 'Veracruz', lat: 19.2003429, lng: -96.1383572 },
    { name: 'Puebla', lat: 19.0437975, lng: -98.1981513 },
  ],
  sources: puebla1862.sources,
};

export const puebla1862Links: EraLink[] = [
  { lineId: 'puebla_1862_place', eventId: 'puebla_1862', at: 0 },
  { lineId: 'puebla_1862_place', eventId: 'puebla_1862', at: 1 },
];

export const bailen1808: EraEvent = {
  id: 'bailen_1808',
  date: '1808-07',
  precision: 'month',
  title: 'Battle of Bailén',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Spain', 'France'],
  figures: ['dupont'],
  note: 'One page dates the fighting from 16 to 19 July 1808 near Bailén in Jaén. The other dates the capitulation of Bailén, signed at Andújar by General Dupont, on 23 July 1808. The days are not the same, so the battle uses July 1808. Both give 17,000 for the French soldiers who surrendered. One page prints Pierre Dupont de l’Étang. The other says French general Dupont. A Spanish general’s name is on one page only.',
  mapNote: 'The town of Bailén, in the province of Jaén, where a Spanish army defeated General Dupont’s French corps in July 1808.',
  levels: {
    primary: {
      cause: 'General Dupont led a French corps in the province of Jaén, where a Spanish army stood near the town of Bailén.',
      what: 'In July 1808 the hardest fighting fell near Bailén, and Dupont’s corps was brought to a capitulation.',
      consequence: 'The Spanish army defeated the French corps, and Dupont surrendered the soldiers he still commanded.',
    },
    secondary: {
      cause: 'During the Peninsular fighting of 1808 a French corps under General Dupont was stretched along the country of Jaén, in southern Spain. A Spanish army gathered to strike that corps near the town of Bailén. The collision was a chosen battle on that ground, not a raid that stumbled on a convoy. Dupont’s corps was already in that province, and the Spanish army chose to fight him there.',
      what: 'The shared time is July 1808. Near Bailén the Spanish troops attacked the French positions, and the struggle went against Dupont’s corps. The heaviest of the action belonged to the neighbourhood of that town. A clock of separate village fights is finer than the month and is not kept. The course of July is the battle at Bailén and the French capitulation that closed it.',
      consequence: 'Dupont did not bring his corps off as a force still able to march. The Spanish army had the victory, and the French soldiers laid down their arms. Seventeen thousand of them were surrendered. A signature town named only beside the capitulation is not stored. The result of July 1808 is the defeat of Dupont at Bailén and the Spanish hold on that success.',
    },
    university: {
      cause: 'The rising against the French occupation of Spain in 1808 left Dupont’s corps deep in Andalusia, far from a friendly garrison and tied to the roads of Jaén. Bailén, a town of that province beside the Guadalquivir, became the point around which a Spanish army could close. He had occupied ground along the river and could not simply step past the force collecting against him. The cause of the battle is that exposure in southern Spain and the Spanish choice to fight the corps at Bailén rather than let it slip north.',
      what: 'July 1808 brought the attack. Spanish troops struck the French line near Bailén, and the fighting there was the heaviest of the operation. Dupont’s soldiers, already strung along villages of the river, could not reform into a single front that held. Confusion in the command followed the first shocks. No hour of a particular column is adopted. What the month stores is the battle beside that town and the collapse of the corps into capitulation.',
      consequence: 'The capitulation handed over 17,000 French soldiers, and Dupont’s name is the one attached to that surrender. The Spanish army remained the winner of the fight near Bailén, the town in Jaén beside the Guadalquivir. Speculation about a later road out of Spain is not this result. What July 1808 stores is the Spanish victory at Bailén and the removal, by that surrender, of the French corps Dupont had led into the south.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bail%C3%A9n', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Bail%C3%A9n', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Dupont guided a French corps through Jaen province. A Spanish host waited near Bailen town.",
    what: "The fiercest clash fell near Bailen. Dupont’s corps was forced to give up.",
    consequence: "The Spanish host overcame that French corps. Dupont handed over every fighter still with him.",
  },
};

export const dupont: EraFigure = {
  id: 'dupont',
  name: 'Dupont',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him Divisional-General Pierre Dupont de l’Étang. The other calls him the French general Dupont. The life uses Dupont and the capitulation at Bailén. The longer personal name is not in both.',
  bio: {
    primary: 'Dupont commanded the French corps that a Spanish army defeated near Bailén in July 1808, and he surrendered the men he led.',
    secondary: 'Dupont was the French general whose corps stood in the province of Jaén when a Spanish army brought him to battle near Bailén. In July 1808 that corps was beaten and he capitulated. Seventeen thousand soldiers were given up. The life is that command and that loss. A longer personal name is omitted.',
    university: 'Dupont is the French officer who led the corps that failed at Bailén. He had carried that force into southern Spain, and in July 1808 a Spanish army fought him near the town and forced a capitulation. The surrender covered 17,000 men. Personal names before the surname, and a divisional rank, are omitted. What remains is his conduct of the corps and the surrender that took it out of the field.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bail%C3%A9n', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Bail%C3%A9n', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const bailen1808Place: EraLine = {
  id: 'bailen_1808_place',
  name: 'Bailén and Andújar',
  from: '1808-07',
  to: '1808-07',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Spain',
  summary: 'In July 1808 a Spanish army defeated General Dupont’s French corps near Bailén, after Dupont had held Andújar, and Dupont surrendered.',
  waypoints: [
    { name: 'Bailén', lat: 38.096787, lng: -3.7765601 },
    { name: 'Andújar', lat: 38.0392362, lng: -4.0505603 },
  ],
  sources: bailen1808.sources,
};

export const bailen1808Links: EraLink[] = [
  { lineId: 'bailen_1808_place', eventId: 'bailen_1808', at: 0 },
  { lineId: 'bailen_1808_place', eventId: 'bailen_1808', at: 1 },
];

export const aspernEssling1809: EraEvent = {
  id: 'aspern_essling_1809',
  date: '1809-05-21',
  precision: 'day',
  title: 'Battle of Aspern-Essling',
  kind: 'battle',
  fronts: ['danube'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'andre_massena', 'archduke_charles', 'lannes'],
  note: 'Both pages date the battle 21 and 22 May 1809 and place the French flanks in the villages of Aspern and Essling, near Vienna on the Danube. One page prints Gross-Aspern beside Aspern, and Esslingen beside Essling. Troop totals are 40,000 on one page and 25,000 on the other, and the killed are numbered apart, so no strength is repeated. One page says Lannes was killed. The other says he was mortally wounded at Essling. Napoleon and Masséna already have lives.',
  mapNote: 'Aspern and Essling, the Danube villages near Vienna where the archduke Charles stopped Napoleon’s crossing on 21 and 22 May 1809.',
  levels: {
    primary: {
      cause: 'Napoleon led a French army across the Danube near Vienna, where the archduke Charles commanded the Austrian army on the opposite bank.',
      what: 'On 21 and 22 May 1809 the armies fought in the villages of Aspern and Essling, and the French were forced back across the river.',
      consequence: 'The archduke Charles kept the Austrian success, and Napoleon’s beaten army withdrew to the island of Lobau.',
    },
    secondary: {
      cause: 'Vienna was already in French hands, yet the Danube still divided that host from the Austrians waiting on the far shore. The archduke Charles allowed a crossing to begin and then attacked the body that had landed. Aspern and Essling stood close to the water and marked the two flanks of the men who had come over. Broken bridges left those men short of the comrades still behind them. The meeting was a chosen blow against a bridgehead, not a stray encounter of foragers on a lane.',
      what: 'Fighting occupied 21 May 1809 and continued through the following day. Austrian troops pressed the houses at Aspern and at Essling, and French soldiers tried to keep both places. Horsemen rode in the open ground between the villages without settling the issue. At dawn on the second day the struggle opened again, and a push into the Austrian middle was answered by a last reserve. Once the river crossings failed, the attack could not be fed. The two dates record that paired assault and the loss of the footing on the bank.',
      consequence: 'Night on 22 May found the defeated French troops back on Lobau, the Danube island, rather than in quarters inside Vienna. Charles’s Austrians were the side that had stopped the passage. A greater trial on the same plain came later and is not folded into this ending. No common list of the dead is copied. What remains is Napoleon’s defeat among those villages and the Austrian possession of the ground.',
    },
    university: {
      cause: 'The spring campaign of 1809 had carried the French emperor into Vienna without removing the army posted beyond the great river. Charles, directing that army, did not try to forbid the first boats and bridges. He waited until a large detachment stood on his own shore, between Aspern and Essling, and then threw his columns upon it. Lobau served the invaders as a stepping-stone in the stream. The cause of the collision is that unfinished passage and the decision to smash the advanced detachment before the remainder could join.',
      what: 'From the morning of the twenty-first until the evening of the twenty-second, infantry struggled inside the two settlements while guns and horse contested the open gap. Masséna’s soldiers were prominent in Aspern, which Austrian troops entered and which the French took back. Essling saw fighting as bitter as its neighbour. A push into the Austrian centre on the second afternoon failed to finish the battle, and the bridges grew unsafe. The dated course is that two-day contest, closed by a forced return across the Danube towards Lobau.',
      consequence: 'Exhaustion, rather than a tidy parade, ended the firing. The beaten side was drawn back into Lobau and stayed there to await further men, not in the capital it had already occupied. Contemporary memory treated the reverse as the emperor’s first great defeat in person. Counts of fallen men disagree widely and are left out. The consequence retained for those May days is the failure of the crossing, the survival of Charles’s army on the field, and the French withdrawal to the island.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aspern-Essling', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aspern-Essling,_Battle_of', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon ferried a French host over the Danube near Vienna. Archduke Charles had Austrians on the far bank.",
    what: "Through two May days the hosts clashed in Aspern and Essling. The French were shoved back over the water.",
    consequence: "Archduke Charles held on to an Austrian victory. Napoleon’s whipped host pulled back to Lobau island.",
  },
};

export const archdukeCharles: EraFigure = {
  id: 'archduke_charles',
  name: 'Archduke Charles',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Both pages style him the archduke Charles and place him over the Austrian army at Aspern and Essling on 21 and 22 May 1809. A ducal title beyond archduke, and a colour he is said to have carried, appear on one page only.',
  bio: {
    primary: 'The archduke Charles commanded the Austrian army that defeated Napoleon at Aspern and Essling on 21 and 22 May 1809.',
    secondary: 'Charles directed the Austrians who stood beyond the Danube while Napoleon held Vienna. On 21 and 22 May 1809 he attacked the French body that had crossed, and the fighting ran through the villages of Aspern and Essling. The French were forced back, and his army remained on that bank. The life is that command and that May success against Napoleon in person. A later battle on the same plain is not part of this record.',
    university: 'Charles is the Austrian commander who met the French crossing near Vienna in May 1809. He let a substantial detachment reach the far shore, between the villages of Aspern and Essling, and then sent his columns against it. The struggle filled the twenty-first and the twenty-second. When it ended, the invaders had been driven back to the island of Lobau, and his own army still held the bank. A personal flourish told on one side only is omitted. What remains is his conduct of the army that inflicted Napoleon’s defeat at those two villages.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aspern-Essling', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aspern-Essling,_Battle_of', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const lannes: EraFigure = {
  id: 'lannes',
  name: 'Lannes',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him Marshal Lannes and Jean Lannes, and says he was mortally wounded at Essling. The other names Lannes among the killed. The life uses Lannes and his death in that battle. A division count is on one page only.',
  bio: {
    primary: 'Lannes led French troops at Essling on 21 and 22 May 1809, in the battle against the archduke Charles, and he did not survive the fight.',
    secondary: 'Lannes was a French commander in the villages of Aspern and Essling while Napoleon tried to hold the far bank of the Danube. Through 21 and 22 May 1809 he took part in the defence of Essling against the Austrian attack directed by the archduke Charles. He was among the dead of that battle. The life is that command and that death. A longer personal name and a marshal’s title are omitted.',
    university: 'Lannes is the French officer placed in the fighting at Essling during the two May days of 1809. He held on in that village while Austrian columns pressed it, and he was still in the line when a central French advance failed. He did not survive the battle. The precise word for his death is not a single shared term, so the life keeps only the death itself. No count of the men under him is adopted. What remains is his part at Essling and his death in Napoleon’s defeat on the Danube.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aspern-Essling', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Aspern-Essling,_Battle_of', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const gravelotte1870: EraEvent = {
  id: 'gravelotte_1870',
  date: '1870-08-18',
  precision: 'day',
  title: 'Battle of Gravelotte',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Prussia', 'France'],
  figures: ['bazaine'],
  note: 'One page calls the fight the Battle of Gravelotte or Gravelotte–St. Privat and styles the German sovereign King Wilhelm I. The other calls the village Gravelotte, names Saint Privat to the north, and styles the sovereign King William of Prussia. The shared day is 18 August 1870, the shared French commander is Marshal Bazaine, and the sovereign’s two names are not given a life. Troop totals are on one page only.',
  mapNote: 'On 18 August 1870 the field ran from Gravelotte north through Amanvillers and Sainte-Marie-aux-Chênes to Roncourt.',
  levels: {
    primary: {
      cause: 'Marshal Bazaine placed a French army by the Lorraine village of Gravelotte, and a German army came up to attack that position.',
      what: 'On 18 August 1870 the armies fought at Gravelotte, and the battle also took in St. Privat to the north.',
      consequence: 'French resistance at St. Privat collapsed, and the day closed as a German victory over Marshal Bazaine’s army.',
    },
    secondary: {
      cause: 'In the summer war of 1870 a French army under Marshal Bazaine had taken post in Lorraine, using the village of Gravelotte as the name of its stand. A German army marched against that post. The northern end of the French line lay at St. Privat. The meeting was a set battle for those villages, not a brush between patrols who had lost the road. No roll of battalions is copied into this opening.',
      what: 'The fighting fell on 18 August 1870. German troops attacked the French position, and at St. Privat the Guards’ frontal blow brought a sudden collapse of French resistance. Bazaine’s men received the assault through the day. The course of the date is that attack on the Lorraine line and the failure of the northern village to hold. Hours of particular brigades are finer than the day and are left aside.',
      consequence: 'The collapse at St. Privat was followed by a report of victory on the German side. Marshal Bazaine’s army had not kept that northern village. The evening at Gravelotte itself is not stored as the capture of the village. A sovereign is named in differing forms and is not stored here. What remains is the German victory in the battle and the French loss of St. Privat under the command of Marshal Bazaine.',
    },
    university: {
      cause: 'In August 1870 a French army under Marshal Bazaine stood in Lorraine, near Metz. The battle that followed took its name from Gravelotte and from St. Privat, the village on the northern part of the French line. German corps closed on that line and brought on a general action. The cause is the meeting of those armies on 18 August, on ground the French had set facing west, not a skirmish of stray detachments.',
      what: 'During 18 August the German attack struck the French line from the neighbourhood of Gravelotte northward to St. Privat. At that northern village a frontal attack by the Guards produced a sudden collapse of French resistance. Bazaine remained the officer over the French army while the northern end of his line gave way. Guns had already opened, and control of the several corps was uneven. No table of battalions is adopted. The work of the day is the assault along that line and the failure of St. Privat to hold.',
      consequence: 'By midnight a German victory had been reported, after the collapse at St. Privat. Bazaine’s army no longer possessed that northern village. The village of Gravelotte gave the battle its familiar name and is not, by itself, called the place that was stormed. The consequence kept for 18 August 1870 is the German victory in the battle fought at Gravelotte and St. Privat, and the loss of the northern village by the army Marshal Bazaine commanded.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gravelotte', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gravelotte', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Franco-German_War', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Bazaine set a French host by the Lorraine hamlet of Gravelotte. A German host arrived to strike that post.",
    what: "The hosts clashed at Gravelotte. Saint Privat, northward, was pulled into the struggle.",
    consequence: "French defence at Saint Privat fell apart. The day ended as a German win over Bazaine.",
  },
};

export const bazaine: EraFigure = {
  id: 'bazaine',
  name: 'Marshal Bazaine',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages call him Marshal Bazaine and place him over the French army at Gravelotte on 18 August 1870. One page also prints François Achille Bazaine. Those personal names are not on the other page.',
  bio: {
    primary: 'Marshal Bazaine commanded the French army that a German force defeated at Gravelotte in Lorraine on 18 August 1870.',
    secondary: 'Bazaine was the French marshal over the army posted at Gravelotte. On 18 August 1870 a German army attacked that position, and the fighting also reached St. Privat to the north. His men did not keep the field. The life is that command and that defeat in Lorraine. A longer personal name is omitted.',
    university: 'Bazaine is the marshal who headed the French army on the Lorraine ground named for Gravelotte. His line ran northward to St. Privat. On 18 August 1870 German troops assaulted that position and carried the northern village. He did not turn the day into a French success, and the army he directed lost the stand it had taken. Extra given names appear beside the title Marshal Bazaine and are not the style kept. What remains is his conduct of the French defence and its failure on that August day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gravelotte', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gravelotte', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const gravelotte1870Place: EraLine = {
  id: 'gravelotte_1870_place',
  name: 'Gravelotte to Roncourt',
  from: '1870-08-18',
  to: '1870-08-18',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia',
  summary: 'On 18 August 1870 the battle named for Gravelotte ran north through Amanvillers and Sainte-Marie-aux-Chênes to Roncourt.',
  waypoints: [
    { name: 'Gravelotte', lat: 49.1104819, lng: 6.0304869 },
    { name: 'Amanvillers', lat: 49.1675933, lng: 6.0439406 },
    { name: 'Sainte-Marie-aux-Chênes', lat: 49.1921063, lng: 5.9987938 },
    { name: 'Roncourt', lat: 49.2022114, lng: 6.0439094 },
  ],
  sources: gravelotte1870.sources,
};

export const gravelotte1870Links: EraLink[] = [
  { lineId: 'gravelotte_1870_place', eventId: 'gravelotte_1870', at: 0 },
  { lineId: 'gravelotte_1870_place', eventId: 'gravelotte_1870', at: 1 },
  { lineId: 'gravelotte_1870_place', eventId: 'gravelotte_1870', at: 2 },
  { lineId: 'gravelotte_1870_place', eventId: 'gravelotte_1870', at: 3 },
];

export const jena1806: EraEvent = {
  id: 'jena_1806',
  date: '1806-10-14',
  precision: 'day',
  title: 'Battle of Jena',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Prussia'],
  figures: ['napoleon_bonaparte', 'davout', 'duke_of_brunswick'],
  note: 'One page dates the fighting 14 October 1806 at Jena and Auerstedt. The other, in the Jena campaign of 1806, sets daybreak on the 14th after the 13th of October, and spells the second field Auerstädt. Both say the duke of Brunswick was mortally wounded. Troop totals are not the same and are not repeated. Napoleon already has a life. The duke’s personal name is on one page only.',
  mapNote: 'Jena and the village of Auerstedt, where French troops fought the Prussian army on 14 October 1806 and the duke of Brunswick was mortally wounded.',
  levels: {
    primary: {
      cause: 'Napoleon led French troops against the Prussian army at the town of Jena, while Davout’s corps met the duke of Brunswick on the field at Auerstedt.',
      what: 'On 14 October 1806 the French overcame the Prussians at Jena, and at Auerstedt the duke of Brunswick was carried from the field mortally wounded.',
      consequence: 'Prussia lost both fields that day, and the mortal wound ended the duke of Brunswick’s command of the army Davout had fought.',
    },
    secondary: {
      cause: 'In October 1806 a French host pressed into the country held by the Prussian king and forced a general action. Napoleon’s collision took its name from the town of Jena. A separate corps under Davout met the principal Prussian body, still directed by the duke of Brunswick, at the village of Auerstedt. The meetings were deliberate battles, not a chance clash of wanderers on a by-road.',
      what: 'The fourteenth opened with the French engaged at Jena, and the defenders there were overcome. At Auerstedt Davout’s soldiers received the Prussian attack. Before that morning had gone far, the duke of Brunswick was borne away with a mortal wound, and direction of his army failed once he had left the ground. The two fights, rather than a single short clash, make up the day.',
      consequence: 'French troops kept the advantage at Jena when the firing stopped, and the Prussian host at Auerstedt had lost the duke who led it. No shared tally of the fallen is kept. The date stores a defeat of that army and a wound from which the duke of Brunswick did not resume command.',
    },
    university: {
      cause: 'October 1806 brought Napoleon’s army upon a Prussian force posted to bar the French advance. Jena named the action he fought in person beside that town. Auerstedt, a village to the north, was the ground where Davout encountered the main enemy body. The duke of Brunswick was with those troops. What produced the collision was the decision to fight on the fourteenth at those two places, rather than to slip past either force.',
      what: 'French infantry overcame the opposition at Jena. At Auerstedt Davout’s corps stood to the Prussian onset, and the fight turned when the duke of Brunswick was mortally wounded and taken off the field. Direction of that enemy body then broke. The labour of 14 October is that pair of actions, one under Napoleon and one under Davout, together with the failure that followed the duke’s wound. No single hour is made to stand for the whole day.',
      consequence: 'By the close of the day the French held the upper hand on both grounds. The Prussian army had been struck as a force able to keep the field, and the duke of Brunswick’s mortal wound removed the officer at the head of the body Davout had met. Later surrenders of fortresses are a further story. The result kept for 14 October 1806 is that defeat, and the end of the duke’s command.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Jena%E2%80%93Auerstedt', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon pointed French fighters at the Prussians in Jena. Davout’s corps faced Brunswick’s duke on the Auerstedt ground.",
    what: "The French overcame the Prussians at Jena. At Auerstedt Brunswick’s duke was borne away with a killing hurt.",
    consequence: "Prussia lost both clashes that day. That killing hurt ended the duke’s grip against Davout.",
  },
};

export const dukeOfBrunswick: EraFigure = {
  id: 'duke_of_brunswick',
  name: 'Duke of Brunswick',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'One page gives the personal name Charles William Ferdinand. The other says the duke of Brunswick. Both say he was mortally wounded on 14 October 1806 at Auerstedt, which the campaign article spells Auerstädt.',
  bio: {
    primary: 'The duke of Brunswick commanded the Prussian army at Auerstedt on 14 October 1806, and he was mortally wounded in that battle.',
    secondary: 'The duke of Brunswick headed the Prussian army that Davout’s corps met at Auerstedt. On 14 October 1806 he was in the fight and was carried from the field with a mortal wound. Command of that army failed when he left it. The life is that direction of the troops and the wound that took him out of the battle. A longer personal name is not the style kept here.',
    university: 'Brunswick is the duke who, on 14 October 1806, headed the Prussian body engaged at Auerstedt. He was present while Davout’s corps received the attack, and he was mortally wounded before that morning’s crisis had passed. Once he had been borne away, the army he directed no longer had its chief on the ground. The French success at Jena, fought the same day, belongs to the wider defeat and is not a second command. What remains is his conduct of the Auerstedt army and the mortal wound that removed him from it.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Jena%E2%80%93Auerstedt', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const davout: EraFigure = {
  id: 'davout',
  name: 'Davout',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page lists Louis-Nicolas Davout among the commanders at Auerstedt. The other says Davout. The life keeps Davout and his corps against the duke of Brunswick on 14 October 1806.',
  bio: {
    primary: 'Davout commanded the French corps that met the duke of Brunswick’s Prussian army at Auerstedt on 14 October 1806.',
    secondary: 'Davout led the corps which, on 14 October 1806, encountered the main Prussian body at the village of Auerstedt. The duke of Brunswick directed that body and was mortally wounded in the fight. Davout’s men received the attack and were still in the field when the duke was carried off. The life is that command against Brunswick’s army on that October day. A longer personal name is omitted.',
    university: 'Davout is the French officer whose corps struck the principal Prussian army at Auerstedt while Napoleon fought at Jena. The day was 14 October 1806. He brought his men into the action against the body the duke of Brunswick directed. That duke was mortally wounded and taken from the field. The corps Davout led remained engaged through the crisis. The life keeps his command at Auerstedt and the army he met there, not a roll of battalions or a personal name beyond Davout.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Jena%E2%80%93Auerstedt', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const jenaAuerstedt1806: EraLine = {
  id: 'jena_auerstedt_1806',
  name: 'Jena and Auerstedt',
  from: '1806-10-14',
  to: '1806-10-14',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 14 October 1806 French troops under Napoleon defeated the Prussians at Jena, while Davout’s corps fought the duke of Brunswick at Auerstedt.',
  waypoints: [
    { name: 'Jena', lat: 50.9281717, lng: 11.5879359 },
    { name: 'Auerstedt', lat: 51.0992211, lng: 11.5891831 },
  ],
  sources: jena1806.sources,
};

export const jena1806Links: EraLink[] = [
  { lineId: 'jena_auerstedt_1806', eventId: 'jena_1806', at: 0 },
  { lineId: 'jena_auerstedt_1806', eventId: 'jena_1806', at: 1 },
];

export const magenta1859: EraEvent = {
  id: 'magenta_1859',
  date: '1859-06-04',
  precision: 'day',
  title: 'Battle of Magenta',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Sardinia', 'Austria'],
  figures: ['napoleon_iii', 'macmahon'],
  note: 'Both place the battle at Magenta on 4 June 1859, in the Italian war of that year. One page spells the Austrian commander Ferenc Gyulay. The other spells him Franz Gyulai. Those spellings are not one name, so he is not given a life. Napoleon III already has a life. Strengths are omitted.',
  mapNote: 'The town of Magenta in Lombardy, where French troops under Napoleon III and MacMahon, coming from Turbigo, defeated an Austrian army on 4 June 1859.',
  levels: {
    primary: {
      cause: 'Napoleon III sent French troops, with MacMahon among the commanders, from the crossing at Turbigo against an Austrian army at Magenta.',
      what: 'On 4 June 1859 those troops fought the Austrians at Magenta, and French soldiers advanced into the town.',
      consequence: 'The French victory left Magenta in their hands, and the Austrian army did not keep the town.',
    },
    secondary: {
      cause: 'During the Italian war of 1859 the emperor of the French gathered men on the Ticino and pointed them at an Austrian force covering the road. MacMahon was the general whose column had come through Turbigo. Magenta, a town of Lombardy, lay ahead of that column. The advance was a chosen stroke at the Austrian line, not a meeting of couriers who had lost their way.',
      what: 'On the morning of 4 June the French attack developed against the defenders of Magenta. MacMahon’s men pressed in from Turbigo, and the struggle ran on into the streets of the town. Austrian troops answered, yet they could not hold the place. By the end of the afternoon French soldiers had entered Magenta and the day’s success belonged to them.',
      consequence: 'Magenta remained with the French when the action closed. The Austrian army drew off, and the victory was recorded as Napoleon III’s. MacMahon’s part was the column that had started from Turbigo and arrived in the town. No table of the wounded is copied. The result of 4 June 1859 is that French success at Magenta.',
    },
    university: {
      cause: 'The war of 1859 carried a French army, with Napoleon III present, across the approaches to Milan. An Austrian host stood to block that road. MacMahon had been posted at Turbigo, on the river, and from there his troops were sent against the town of Magenta. Sardinian regiments belonged to the wider campaign, yet the blow that fell on 4 June was the French advance from that crossing. The cause is the decision to force Magenta rather than wait on the bank.',
      what: 'Fighting filled 4 June 1859 in and about the town. French infantry came on from Turbigo, MacMahon directing that wing, and worked through the country into Magenta itself. Austrian battalions resisted at the edge of the streets. The pressure told. Before evening the attackers were inside the town, and the defence could not push them out again. The course of the date is that entry, not a siege of many days.',
      consequence: 'The town stayed in French hands, and the Austrian attempt to bar the road had failed. Napoleon III was the sovereign attached to the winning side, and MacMahon was the general whose men had made the approach from Turbigo. Counts of killed and missing disagree and are left aside. What 4 June 1859 stores is the French capture of Magenta and the defeat of the army that had tried to hold it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magenta', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Italian_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon III sent French fighters over the Turbigo crossing. MacMahon was among the leaders facing Austrians at Magenta.",
    what: "Those fighters clashed with the Austrians at Magenta. French fighters pushed on into the town.",
    consequence: "Magenta finished in French hands after the win. The Austrian host let the town go.",
  },
};

export const macmahon: EraFigure = {
  id: 'macmahon',
  name: 'MacMahon',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page prints Patrice de MacMahon and says he was created Duke of Magenta. The other calls him General MacMahon. The life keeps MacMahon and his command at Magenta on 4 June 1859. The dukedom is not in both.',
  bio: {
    primary: 'MacMahon commanded French troops who advanced from Turbigo and fought at Magenta on 4 June 1859.',
    secondary: 'MacMahon was a French general in the army Napoleon III brought against the Austrians in the war of 1859. His column had been posted at Turbigo and advanced from there upon Magenta. On 4 June 1859 his men took part in the attack that entered the town. The French victory at Magenta is the success attached to that advance. The life is his command in that day’s fight, not a title granted later.',
    university: 'MacMahon is the general who led a French column from Turbigo against Magenta during the Italian war of 1859. Napoleon III directed the wider army, and the Austrian force stood at the town. On 4 June MacMahon’s troops pressed the attack and were among the soldiers who entered Magenta. The town remained in French hands when the firing ended. A title granted afterwards is outside this record. What remains is his conduct of that column and his part in the victory of 4 June 1859.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magenta', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Italian_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const turbigoMagenta1859: EraLine = {
  id: 'turbigo_magenta_1859',
  name: 'Turbigo to Magenta',
  from: '1859-06-04',
  to: '1859-06-04',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 4 June 1859 MacMahon’s French troops came from Turbigo and defeated an Austrian army at the town of Magenta.',
  waypoints: [
    { name: 'Turbigo', lat: 45.5291504, lng: 8.7366656 },
    { name: 'Magenta', lat: 45.4653931, lng: 8.8838429 },
  ],
  sources: magenta1859.sources,
};

export const magenta1859Links: EraLink[] = [
  { lineId: 'turbigo_magenta_1859', eventId: 'magenta_1859', at: 0 },
  { lineId: 'turbigo_magenta_1859', eventId: 'magenta_1859', at: 1 },
];

export const marsLaTour1870: EraEvent = {
  id: 'mars_la_tour_1870',
  date: '1870-08-16',
  precision: 'day',
  title: 'Battle of Mars-la-Tour',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Prussia', 'France'],
  figures: ['bazaine'],
  note: 'One page dates the battle 16 August 1870 and also calls it Vionville and Rezonville. The other calls it the battle of Vionville-Mars-la-Tour and sets the fight at daybreak on the 16th, with the next morning titled the 17th of August, in the war of 1870–1871. Rezonville is not a third point. One page styles the Prussian prince Friedrich Karl. The other styles him Prince Frederick Charles. Those forms are not one name, so he is not given a life. Bazaine already has a life. Losses are omitted.',
  mapNote: 'Mars-la-Tour and Vionville, the villages where a Prussian corps fought Bazaine’s French army on 16 August 1870.',
  levels: {
    primary: {
      cause: 'A Prussian corps came upon Bazaine’s French army near the villages of Mars-la-Tour and Vionville.',
      what: 'On 16 August 1870 the armies fought through the day at Mars-la-Tour and at Vionville.',
      consequence: 'After the fighting the French army withdrew, and it did not keep those villages as its position.',
    },
    secondary: {
      cause: 'In the war of 1870 the French army under Bazaine was still in the field when a Prussian corps struck it near Mars-la-Tour. The same day’s fighting is also named for the village of Vionville. The meeting was a battle brought on by that contact, not a patrol that stumbled into a farm by accident. Bazaine was the officer over the French side.',
      what: 'From the morning of 16 August the Prussian attack was pressed, and the French army stood to receive it around those two villages. The firing lasted through the daylight. Neither a short cannonade nor a single rush settled the field. When dark ended the combat, the ground of the day was still known by the names Mars-la-Tour and Vionville.',
      consequence: 'After the battle the French army withdrew, and the villages did not remain a French post. Bazaine’s men left the position they had held during the fighting. A later action farther east is not this result. No common list of the dead is repeated. The close of 16 August 1870 is that French departure from Mars-la-Tour and Vionville.',
    },
    university: {
      cause: 'August 1870 found Bazaine’s French army met by a Prussian corps at Mars-la-Tour. The fight is also named for the village of Vionville, so the two settlements mark one day’s battle rather than two unrelated actions. Bazaine commanded the French side. Contact between that corps and the army he led produced the engagement. The cause is that meeting on 16 August 1870, not a review arranged in a distant capital before the armies had seen each other.',
      what: 'Prussian infantry attacked and kept up the attack while the French host, the larger body of men, stood opposite. Mars-la-Tour and Vionville gave the day its two names, and the fighting clung to the villages and the open country where the hosts met. Darkness, rather than a signed pause, stopped the firing. The work of 16 August is that long encounter under those two village names, with Bazaine’s soldiers still the army the corps had found in its path.',
      consequence: 'When the battle was over the French army left the ground. Bazaine’s command did not hold Mars-la-Tour or Vionville as a lasting post, and the Prussian corps was the side that had not been driven off. Losses on each side were heavy and are not stated as one figure. The consequence kept is the French withdrawal after 16 August 1870 from the villages that name the fight.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mars-la-Tour', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Franco-German_War', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "A Prussian corps stumbled on Bazaine’s French host. The meeting sat near Mars-la-Tour and Vionville.",
    what: "The hosts battled all day around Mars-la-Tour. Vionville saw the same long clash.",
    consequence: "Once the clash died down, the French host pulled back. Those hamlets were no longer its post.",
  },
};

export const marsVionville1870: EraLine = {
  id: 'mars_vionville_1870',
  name: 'Mars-la-Tour and Vionville',
  from: '1870-08-16',
  to: '1870-08-16',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia',
  summary: 'On 16 August 1870 a Prussian corps fought Bazaine’s French army at the villages of Mars-la-Tour and Vionville.',
  waypoints: [
    { name: 'Mars-la-Tour', lat: 49.0998620, lng: 5.8859834 },
    { name: 'Vionville', lat: 49.0923010, lng: 5.9480650 },
  ],
  sources: marsLaTour1870.sources,
};

export const marsLaTour1870Links: EraLink[] = [
  { lineId: 'mars_vionville_1870', eventId: 'mars_la_tour_1870', at: 0 },
  { lineId: 'mars_vionville_1870', eventId: 'mars_la_tour_1870', at: 1 },
];

export const lutzen1813: EraEvent = {
  id: 'lutzen_1813',
  date: '1813-05-02',
  precision: 'day',
  title: 'Battle of Lützen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Prussia', 'Russia'],
  figures: ['napoleon_bonaparte', 'wittgenstein'],
  note: 'One page dates the fight 2 May 1813 near the town of Lützen and names the villages Kaja, Kleingörschen, Großgörschen and Rahna. The other dates 2 May, spells two of those villages Gross-Görschen and Kaya, and says Wittgenstein commanded the allies in place of Kutusov. Blücher is named on one page only. Strengths are not repeated. Napoleon already has a life.',
  mapNote: 'Lützen and the village of Großgörschen, where Wittgenstein’s allied army attacked the French on 2 May 1813.',
  levels: {
    primary: {
      cause: 'Napoleon led the French army at Lützen in Saxony, and Wittgenstein commanded the Prussian and Russian troops who came against it.',
      what: 'On 2 May 1813 those allies attacked the French near Lützen and at Großgörschen, and the French drove the attack back.',
      consequence: 'The French kept the field at Lützen, and Wittgenstein’s army left the ground after the fight.',
    },
    secondary: {
      cause: 'In the spring of 1813 Napoleon brought a French host back into Saxony, and an allied force of Prussian and Russian soldiers stood across his path. Wittgenstein directed those allies. The town of Lützen gave the collision its name, and the village of Großgörschen lay on the same ground. The meeting was a set battle, not a brush between patrols who had lost their road.',
      what: 'Fighting occupied 2 May 1813. Allied soldiers opened against the French posted by Lützen, and the struggle also ran through Großgörschen. Napoleon brought further men forward and turned the onset. Wittgenstein’s troops could not hold the ground they had seized early. The course of that date is the allied blow and the French recovery which followed it.',
      consequence: 'When the firing died away the French remained in possession around Lützen. The allied army under Wittgenstein drew off. No tally of the fallen is kept. The result stored for 2 May 1813 is a French success at Lützen and at Großgörschen, together with the departure of the force Wittgenstein had led.',
    },
    university: {
      cause: 'Saxony in the spring of 1813 was the country through which Napoleon hoped to re-establish his army after the retreat from Russia. An allied body of Prussian and Russian regiments, directed by Wittgenstein, moved to strike that army before it could gather. Lützen named the town beside which the armies met. Großgörschen was a village of the same day’s ground. What produced the collision was Wittgenstein’s decision to attack on 2 May, rather than to wait for a later concentration.',
      what: 'Allied infantry began the day’s work against French troops near Lützen, while Großgörschen also lay in the fighting. Napoleon, once he understood where the blow had fallen, formed a reserve and sent it forward. The allied line, which had pressed at first, was broken by that reserve. Wittgenstein did not restore the position. The labour of 2 May is that opening blow, the French reply, and the failure of the allied attack to remain on the ground it had taken.',
      consequence: 'By the close of the day the French held the advantage at Lützen. Wittgenstein’s command left the field. Later movements towards Leipzig belong to the days that followed and are not this result. No table of losses is adopted. The consequence kept for 2 May 1813 is the defeat of the attack Wittgenstein had ordered, and the French possession of the ground at Lützen and Großgörschen.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_L%C3%BCtzen_(1813)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon headed the French host at Lutzen in Saxony. Wittgenstein led Prussians and Russians who advanced on it.",
    what: "The coalition struck the French near Lutzen and a neighbouring hamlet. The French shoved that blow rearward.",
    consequence: "The French remained masters of the Lutzen ground. Wittgenstein’s host quit the spot once fighting ended.",
  },
};

export const wittgenstein: EraFigure = {
  id: 'wittgenstein',
  name: 'Wittgenstein',
  role: 'commander',
  country: 'Russia',
  allegiance: 'Russia',
  note: 'One page calls him Russian General Wittgenstein and names him with Blücher. The other says Wittgenstein commanded the allies in place of Kutusov. The personal name Peter is on one page only, so the life keeps Wittgenstein and the command at Lützen.',
  bio: {
    primary: 'Wittgenstein commanded the Prussian and Russian army that attacked Napoleon’s French troops at Lützen on 2 May 1813.',
    secondary: 'Wittgenstein directed the allied army of Prussians and Russians which met Napoleon at Lützen. On 2 May 1813 he opened the attack, and the fighting also took in the village of Großgörschen. The French recovered the ground, and the army he led drew off. His part was that command and that unsuccessful onset. A personal name beyond Wittgenstein is not the style kept here.',
    university: 'Wittgenstein is the officer who, on 2 May 1813, headed the Prussian and Russian body that struck the French at Lützen. He chose to attack rather than to let Napoleon’s army gather unopposed in Saxony. The village of Großgörschen lay on the same ground. Once the French reserve came forward, the allied line could not keep what it had taken, and Wittgenstein’s men left the field. Napoleon’s own conduct of the French side is a separate command. What remains is Wittgenstein’s direction of the attack and the retreat that followed the French recovery.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_L%C3%BCtzen_(1813)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const lutzenGross1813: EraLine = {
  id: 'lutzen_gross_1813',
  name: 'Großgörschen and Lützen',
  from: '1813-05-02',
  to: '1813-05-02',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia and Russia',
  summary: 'On 2 May 1813 Wittgenstein’s allied army attacked the French at Großgörschen and at Lützen, and the French drove that attack back.',
  waypoints: [
    { name: 'Großgörschen', lat: 51.2167000, lng: 12.1833000 },
    { name: 'Lützen', lat: 51.2585623, lng: 12.1459521 },
  ],
  sources: lutzen1813.sources,
};

export const lutzen1813Links: EraLink[] = [
  { lineId: 'lutzen_gross_1813', eventId: 'lutzen_1813', at: 0 },
  { lineId: 'lutzen_gross_1813', eventId: 'lutzen_1813', at: 1 },
];

export const marengo1800: EraEvent = {
  id: 'marengo_1800',
  date: '1800-06-14',
  precision: 'day',
  title: 'Battle of Marengo',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'melas', 'desaix'],
  note: 'One page calls the Austrian commander General Michael von Melas and the ground Spinetta Marengo. The other calls him Baron Melas and the place the village of Marengo, east-south-east of Alessandria. Both date 14 June 1800 and say Napoleon defeated that army. One page says Desaix fell in the attack. The other counts him among the French casualties. Strengths are omitted. Napoleon already has a life.',
  mapNote: 'The plain at Marengo, east of Alessandria, where Napoleon’s French army defeated Melas on 14 June 1800.',
  levels: {
    primary: {
      cause: 'Napoleon led a French army near Alessandria, and Melas brought an Austrian army onto the plain at Marengo.',
      what: 'On 14 June 1800 the Austrians attacked, Desaix’s division reached the field, and the French then defeated Melas.',
      consequence: 'The Austrian army was beaten at Marengo, and Desaix fell in the attack that helped to turn the day.',
    },
    secondary: {
      cause: 'In June 1800 a French army under Napoleon, then First Consul, closed on an Austrian army commanded by Melas near the city of Alessandria in Piedmont. The ground of the trial was the plain at Marengo, east of that city. The meeting was a set battle between those armies, not a skirmish of lost outposts. No roll of battalions is copied into this opening.',
      what: 'The engagement fell on 14 June 1800. Melas’s Austrians attacked the French on the plain at Marengo. Desaix, whose division had been called back, reached the field and went into the attack, and he fell there. The French then beat the Austrian army. The course of the day is that Austrian onset, Desaix’s arrival, and the French success which followed.',
      consequence: 'Melas’s army did not keep the plain at Marengo. Napoleon’s troops held the advantage when the fighting ended, and the Austrian force was defeated. Desaix was among the French who were lost in the attack. Later claims about the political use of the victory are a further story. The result kept for 14 June 1800 is the defeat of the Austrian army at Marengo.',
    },
    university: {
      cause: 'The June collision sits in Napoleon’s Italian campaign of 1800, after he had brought a French army across the Alps and towards the Austrian force Melas still commanded. That force lay about Alessandria. The plain at Marengo, east of the city, was the ground on which the armies met. What produced the battle was Melas’s decision to attack on 14 June, and Napoleon’s presence with the French troops who received it. The approach on the days before the 14th is a further story.',
      what: 'Austrian columns came against the French on the plain. The first French line was pressed back. Desaix’s division, recalled to the field, arrived during the afternoon and advanced into the attack, and Desaix fell while that attack was under way. French cavalry then broke the Austrian column. The labour of 14 June is the Austrian pressure, the return of Desaix’s men, and the reversal that left Melas’s army beaten. No single hour is made to stand for the whole day.',
      consequence: 'By the end of the day the French held the upper hand at Marengo. The Austrian army Melas had led was defeated and driven from the plain. Desaix’s fall removed the general who had headed the division in that counter-stroke. A propaganda campaign in Paris belongs to the sequel and is not this result. The consequence kept for 14 June 1800 is Napoleon’s victory over Melas at Marengo, and the loss of Desaix in the attack.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marengo', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marengo', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon guided French fighters near Alessandria. Melas set Austrians on the plain at Marengo.",
    what: "Austrians struck first. Desaix’s column arrived on the ground. The French then overcame Melas.",
    consequence: "The Austrian host was whipped at Marengo. Desaix died in the counterblow that swung the outcome.",
  },
};

export const melas: EraFigure = {
  id: 'melas',
  name: 'Melas',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'One page styles him General Michael von Melas. The other styles him Baron Melas and gives the years 1729 to 1806. The personal name, the title and the years are not on both pages, so the life keeps Melas and the command at Marengo.',
  bio: {
    primary: 'Melas commanded the Austrian army that Napoleon defeated on the plain at Marengo on 14 June 1800.',
    secondary: 'Melas headed the Austrian army which fought Napoleon on the plain at Marengo, east of Alessandria. On 14 June 1800 his troops attacked the French and were defeated. Desaix fell in the French attack that helped to turn the day. The life is Melas’s command of the army that lost the plain. A baronial title and a personal name are not the style kept here.',
    university: 'Melas is the Austrian commander whose army met Napoleon on the plain at Marengo on 14 June 1800. The ground lies east of Alessandria, and his troops were the side that opened the attack. The French, after being pressed, defeated that army once Desaix’s division had come back onto the field. Desaix fell in the attack. A birth year and a title appear on one side only and are omitted. What remains is Melas’s conduct of the Austrian army and the defeat inflicted on it at Marengo.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marengo', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marengo', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const desaix: EraFigure = {
  id: 'desaix',
  name: 'Desaix',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page says Desaix fell in the attack. The other counts him among the French casualties and marks his name with a dagger in the list of commanders. A longer personal name is on one page only, so the life keeps Desaix, the return to the field, and his fall.',
  bio: {
    primary: 'Desaix led the French division that reached the field of Marengo on 14 June 1800, and he fell in the attack.',
    secondary: 'Desaix commanded a French division which Napoleon recalled to the plain at Marengo. He arrived on 14 June 1800 while Melas’s Austrians were pressing the French, and he went forward in the attack. He fell there. The life is that return to the field and that fall. A longer personal name is not the style kept here.',
    university: 'Desaix is the French general whose division came onto the plain at Marengo on the afternoon of 14 June 1800, after Napoleon had called it back from a detached march. Melas’s Austrians had already pressed the French line. Desaix advanced into the attack and fell while that attack was under way. The cavalry charge that completed the French success belongs to another officer. What remains is Desaix’s return to the field and his fall in the onset that helped to turn the battle against the Austrian army.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marengo', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marengo', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const worth1870: EraEvent = {
  id: 'worth_1870',
  date: '1870-08-06',
  precision: 'day',
  title: 'Battle of Wörth',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Prussia', 'France'],
  figures: ['macmahon'],
  note: 'One page calls the fight the Battle of Wörth, also Reichshoffen or Frœschwiller, and names Crown Prince Frederick William. The other calls it the Battle of Wörth, places MacMahon’s corps on the left bank of the Sauer, and calls the German commander the crown prince of Prussia. The personal name and the alternate battle titles are not on both pages. MacMahon already has a life. Strengths are omitted.',
  mapNote: 'Wörth on the Sauer, then Frœschwiller, where the crown prince’s German army defeated Marshal MacMahon on 6 August 1870.',
  levels: {
    primary: {
      cause: 'Marshal MacMahon held a French position by the village of Wörth, on the Sauer, and the crown prince’s German army came against it.',
      what: 'On 6 August 1870 the armies fought at Wörth, and French resistance ended in the course of the afternoon.',
      consequence: 'The crown prince’s army defeated Marshal MacMahon, and the French no longer held their position at Wörth.',
    },
    secondary: {
      cause: 'Early in the war of 1870 Marshal MacMahon had placed a French corps on the left bank of the Sauer, by the village of Wörth. A German army under the crown prince came up to that position. The collision was a chosen battle for the village, not a meeting of patrols on an open road. No list of corps beyond those commanders is copied into this opening.',
      what: 'The fighting fell on 6 August 1870. German troops attacked the French at Wörth, and the struggle ran through the day. MacMahon’s men received that attack. By the afternoon French resistance on the position had ended. The course of the date is that German assault and the failure of the French stand beside the Sauer.',
      consequence: 'When the firing stopped, the crown prince’s army had the victory. Marshal MacMahon did not keep Wörth. The French force which had held the bank of the Sauer was beaten. No toll of the wounded is repeated. The result of 6 August 1870 is that German success against the army MacMahon commanded at the village.',
    },
    university: {
      cause: 'The August fighting at Wörth belongs to the opening of the war between the German armies and France. MacMahon had chosen to stand with a French corps on the Sauer, using the village of Wörth as the mark of that stand. The crown prince commanded the German army that found him there. What brought on the battle was the decision to fight on 6 August, rather than to slip away before the German host could close. Neighbouring French help, hoped for and not received, belongs to the prelude.',
      what: 'German infantry and guns opened against the French line at dawn of the battle day and kept feeding men into the fight. MacMahon’s corps held for a time on the ground by Wörth. Through the afternoon that hold failed, first on one wing and then along the rest of the position. The labour of 6 August is that prolonged assault and the collapse of organised French resistance beside the Sauer. Hours of particular brigades are finer than the day and are left aside.',
      consequence: 'By late afternoon the French army at Wörth was no longer a formed body on the ground it had defended that morning. The crown prince’s troops were the force associated with the victory. MacMahon’s command had been defeated. The village was the ground of that defeat. The French stand did not recover. The consequence kept for 6 August 1870 is the German defeat of Marshal MacMahon at Wörth.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_W%C3%B6rth', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Franco-German_War', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/W%C3%B6rth', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "MacMahon planted a French line beside Worth on the Sauer. The crown prince’s German host was closing in.",
    what: "The hosts clashed at Worth. French resistance faded during the afternoon.",
    consequence: "The crown prince’s host overcame MacMahon. French fighters no longer gripped that Worth line.",
  },
};

export const worth1870Place: EraLine = {
  id: 'worth_1870_place',
  name: 'Wörth to Frœschwiller',
  from: '1870-08-06',
  to: '1870-08-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'Prussia',
  summary: 'On 6 August 1870 the crown prince’s German army fought from Wörth towards Frœschwiller and defeated Marshal MacMahon’s French troops.',
  waypoints: [
    { name: 'Wörth', lat: 48.9399476, lng: 7.7432539 },
    { name: 'Frœschwiller', lat: 48.9452293, lng: 7.7221214 },
  ],
  sources: worth1870.sources,
};

export const worth1870Links: EraLink[] = [
  { lineId: 'worth_1870_place', eventId: 'worth_1870', at: 0 },
  { lineId: 'worth_1870_place', eventId: 'worth_1870', at: 1 },
];


export const bautzen1813: EraEvent = {
  id: 'bautzen_1813',
  date: '1813-05-20',
  precision: 'day',
  title: 'Battle of Bautzen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Prussia', 'Russia'],
  figures: ['napoleon_bonaparte'],
  note: 'One page dates the battle 20–21 May 1813 and names Wittgenstein and Blücher over the allied army, with strengths of about 96,000 and 144,000. The 1911 Napoleonic Campaigns article, in the spring campaign of 1813, has the allies fortified about Bautzen on the Spree, attacked on the 20th after a renewal of the march on 18 May, and dislodged after two days. Wittgenstein is named there at Lützen on 1 May, and Blücher at Haynau on 26 May, so neither is given as the commander of this battle. Ney is sent toward Dresden before the fight. Those names and the strengths stay out of the telling. Napoleon already has a life.',
  mapNote: 'Bautzen, on the Spree in Saxony, where Napoleon attacked an allied army on 20 May 1813 and the fight lasted two days.',
  levels: {
    primary: {
      cause: 'In the spring of 1813 Napoleon led the French army against an allied host that had taken position at Bautzen.',
      what: 'On 20 May 1813 the French attacked, and the struggle at Bautzen continued through a second day.',
      consequence: 'Napoleon drove the allied army off that ground, and the allies left in good order without being destroyed.',
    },
    secondary: {
      cause: 'The campaign of spring 1813 carried Napoleon’s French army into Saxony behind an allied force that had already been beaten once. That force stopped at Bautzen, on the River Spree, and stood there to be attacked. Napoleon decided to strike the position. The meeting was a set battle of the main hosts, not a skirmish stumbled on by a lost patrol.',
      what: 'Combat began on 20 May 1813. French soldiers under Napoleon assaulted the allied lines at Bautzen. The first daylight did not finish the work. A second day followed, and the defenders were pushed back from the ground they had occupied at the start. The town on the Spree is the name the battle kept.',
      consequence: 'The allied host quitted Bautzen after those two days. It had been dislodged, yet it got clean away, and the French success did not annihilate it on the field. No list of the dead is adopted. The close of 20 May 1813 and the day after is that departure, together with Napoleon’s possession of the town.',
    },
    university: {
      cause: 'Saxony in May 1813 was the tract in which Napoleon tried to keep the initiative after Lützen. The army opposed to him retired onto the Spree and anchored a flank on Bautzen. He followed and elected to attack on the 20th instead of allowing a further slip toward the east. He would not leave them a quieter field. That election, and the town where the allies had halted, produced the battle.',
      what: 'French columns struck the allied lines and kept up the attack while daylight lasted. The defenders gave ground without the battle ending on that first date. Fighting resumed, so that the labour fills two days rather than one afternoon. Napoleon remained the director of the French effort throughout. Bautzen was the town those allies lost, and the Spree lay behind the ground they gave up.',
      consequence: 'When the second day closed, the allies were gone from the position and still an army. They had escaped destruction, which is the limit of the French gain. The town stayed with the French when they marched away. Later cavalry fights on the road beyond are another story. The consequence stored for the fight is Napoleon’s removal of the allied stand at Bautzen, and the survival of the force he had struck.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bautzen_(1813)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "That spring Napoleon headed French fighters posted at Bautzen. An allied host had settled there.",
    what: "The French struck on the opening day. The Bautzen struggle ran on a further day.",
    consequence: "Napoleon shoved the allied host off that spot. The allies marched clear and were not shattered.",
  },
};

export const nive1813: EraEvent = {
  id: 'nive_1813',
  date: '1813-12-09',
  precision: 'day',
  title: 'Battles of the Nive',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'France', 'Portugal', 'Spain'],
  figures: ['duke_of_wellington', 'soult'],
  note: 'One page dates the battles 9–13 December 1813 near the city of Bayonne, and styles the commanders Marquess of Wellington and Marshal Jean-de-Dieu Soult. The other dates them 9–13 December 1813, styles them the Earl of Wellington and Marshal Soult, and places the town of Bayonne on the estuary of the Adour. Villefranque and Arcangues appear in both, but not as one ordered march: a washed-out bridge on one page, a planned position on the other. Hill and Hope are named as subordinate commanders and are not given lives. Wellington and Soult already have lives. Strengths differ and are omitted.',
  mapNote: 'Bayonne, by the River Nive, where Wellington’s army and Soult’s French army fought from 9 to 13 December 1813.',
  levels: {
    primary: {
      cause: 'Wellington’s allied army had entered south-west France, and Marshal Soult still held a line near the city of Bayonne.',
      what: 'From 9 to 13 December 1813 the armies fought a series of actions along the River Nive, near Bayonne.',
      consequence: 'Wellington’s army beat Soult’s French troops near Bayonne, and the allies kept the ground they had taken.',
    },
    secondary: {
      cause: 'Late in 1813 an allied army under Wellington had come out of the Pyrenees onto French soil. Marshal Soult commanded the French army facing it. The ground of the next trial lay near Bayonne, where the River Nive runs by the town. Wellington needed room beyond that river. The quarrel was the last winter of the war in the peninsula, carried onto French ground.',
      what: 'Between 9 and 13 December 1813 the two armies fought along the Nive. Wellington’s troops crossed and held, and Soult struck at the men who had gone over. The fighting was a run of actions over those days, sharp enough to stand as its own battle. Bayonne remained the city by which the ground is known.',
      consequence: 'Soult did not drive Wellington back over the river. The allied army forced the French line and kept the advantage. No common count of the fallen is given. The outcome of 9 to 13 December 1813 is Wellington’s success against Soult near Bayonne.',
    },
    university: {
      cause: 'South-western France in December 1813 was where this campaign finally left Spanish soil. Wellington’s mixed army of British, Portuguese and Spanish troops faced Soult, who had fallen back on the rivers by Bayonne. To manoeuvre, the allies had to put a wing across the Nive, and Soult saw the chance to strike a divided force. That geography, and Soult’s decision to attack, opened the series of days.',
      what: 'Wellington put a wing across the Nive and kept that wing there. From 9 to 13 December Soult struck at the allied posts near Bayonne, and the allies held their footing. The series was not a siege of the city and not a single charge on an open plain. It stayed a struggle for the river line, with Bayonne the city the armies were fighting beside.',
      consequence: 'By 13 December Soult’s attacks had failed to throw the allies into the river. Wellington’s army was the one that had forced the Nive and still held its footing. The French army remained in being, but it had lost the field it had tried to recover. Five days of fighting left Soult short of the line he had hoped to restore. The result is that December success near Bayonne.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Nive', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/peninsular-war/battle-of-the-nive/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Wellington’s mixed host had pushed into southwest France. Marshal Soult yet gripped ground near Bayonne.",
    what: "Over several December days the hosts clashed along the Nive. Each clash sat near Bayonne.",
    consequence: "Wellington’s host beat Soult’s French near Bayonne. The allies clung to every bit of ground won.",
  },
};

export const spicheren1870: EraEvent = {
  id: 'spicheren_1870',
  date: '1870-08-06',
  precision: 'day',
  title: 'Battle of Spicheren',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Prussia', 'France'],
  figures: ['steinmetz', 'frossard'],
  note: 'One page dates the fight 6 August 1870 and also calls it Forbach. The other, in the Franco-German War of 1870–1871, has the advance guard reach Saarbrücken at 9 a.m. on the 6th and Frossard’s guns open on the Spicheren plateau. Forbach is the alternate title on one page and the direction of firing on the next morning on the other, so it is not a second point. One page gives Steinmetz as Karl Friedrich von Steinmetz and Frossard as Charles Auguste Frossard, and the advance-guard general as Georg von Kameke. The other prints General v. Steinmetz, General Frossard, and Lieutenant General von Kameke. The personal names and Kameke are not given lives beyond the shared surnames of the two corps commanders. Strengths differ and are omitted. Moltke already has a life.',
  mapNote: 'Saarbrücken and the village of Spicheren, where a Prussian army fought Frossard’s French corps on 6 August 1870.',
  levels: {
    primary: {
      cause: 'General von Steinmetz led a Prussian army against General Frossard’s French corps, which stood by the village of Spicheren.',
      what: 'On 6 August 1870 that army came on from Saarbrücken, and Frossard’s guns on the Spicheren heights opened against it.',
      consequence: 'Frossard’s corps withdrew, and the Prussian army was left holding the ground at Spicheren.',
    },
    secondary: {
      cause: 'During the war of 1870 General von Steinmetz directed a Prussian army toward the French frontier. General Frossard commanded the corps posted by Spicheren. Saarbrücken lay on the road that advance used on the morning of the battle. The meeting was a deliberate action for the heights, not a brush between patrols who had missed their way.',
      what: 'The action is dated 6 August 1870. Prussian troops reached Saarbrücken, found the bridges still standing, and moved onto the high ground beyond the town. Artillery with Frossard’s corps, posted on the Spicheren plateau, opened in reply, and the combat widened as further men arrived. The French remained on their ground, then began to withdraw.',
      consequence: 'At the close Frossard’s corps had given up the position, and the Prussian army remained in possession at Spicheren. The French did not keep the heights they had held that morning. A subsequent move toward another fortress is not this result. No common toll of the wounded is repeated. The outcome of 6 August 1870 is Prussian success against the corps Frossard commanded.',
    },
    university: {
      cause: 'August 1870 found German columns already over the frontier and a French corps planted on the plateau above a Lorraine village. Frossard was the officer of that corps. Steinmetz’s Prussians were the body that approached by the Saar town and chose to fight on the 6th rather than wait for a later junction of armies. The cause of the day is that choice, made against a corps which had shifted onto ground by the village.',
      what: 'Once the bridges were seen to be intact, Prussian infantry deployed past the town and drew the fire of French batteries on the plateau. Fresh formations were pushed into the combat as each of them came up. The corps opposite held for a time on ground its commander judged strong. That hold failed, and a retirement started. The work of the date is the assault from the river town and the failure of the French stand.',
      consequence: 'When the fighting ended, the French no longer held the plateau they had defended. Steinmetz’s command was the side left with the success. Frossard had abandoned the position. The village names the defeat. The line did not retake it. The Saar town was only the way in. What remains of 6 August 1870 is the beating of that corps after the approach along the river.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spicheren', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Franco-German_War', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Steinmetz headed a Prussian host toward Frossard’s French corps. Frossard waited by the hamlet of Spicheren.",
    what: "That host advanced out of Saarbrucken. Frossard’s guns on the ridge blazed against it.",
    consequence: "Frossard’s corps pulled away. The Prussian host finished gripping Spicheren.",
  },
};

export const vonSteinmetz: EraFigure = {
  id: 'steinmetz',
  name: 'General von Steinmetz',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'One page calls him General Karl Friedrich von Steinmetz. The other calls him General v. Steinmetz. The personal names are not shared, so the life uses General von Steinmetz.',
  bio: {
    primary: 'General von Steinmetz commanded the Prussian army that fought General Frossard’s corps at Spicheren on 6 August 1870.',
    secondary: 'General von Steinmetz directed the Prussian army which came up to Spicheren in the war of 1870. On 6 August his troops, advancing from Saarbrücken, engaged the French corps under General Frossard. The day ended with Frossard withdrawing and the Prussians in possession of the village. His part is that command and that success against the corps posted on the heights.',
    university: 'Steinmetz is the Prussian general over the army that met Frossard at Spicheren. He brought that army to the Saar, and on 6 August 1870 the advance from Saarbrücken brought on the battle at the village. Frossard’s corps gave up its ground, and Steinmetz’s side kept the field. He pressed the attack on the day rather than wait for a later junction of the German armies. His conduct of that Prussian army at Spicheren is the life recorded for 6 August 1870.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spicheren', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Franco-German_War', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const frossard: EraFigure = {
  id: 'frossard',
  name: 'General Frossard',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One page calls him General Charles Auguste Frossard. The other calls him General Frossard. The personal names are not shared, so the life uses General Frossard.',
  bio: {
    primary: 'General Frossard commanded the French corps that stood at Spicheren and withdrew on 6 August 1870.',
    secondary: 'General Frossard led the French corps posted on the heights at Spicheren. On 6 August 1870 a Prussian army under General von Steinmetz attacked that corps after coming from Saarbrücken. Frossard’s guns opened the reply, and during the day he began to withdraw. His part is that command and the loss of the ground his corps had held.',
    university: 'Frossard commanded the French corps at Spicheren. He had posted his men by the village, and on 6 August 1870 he received the Prussian attack that developed from Saarbrücken. His artillery fired from the plateau. Later in the day he drew the corps off, and Steinmetz’s army was left holding the ground the French had defended that morning. The withdrawal of his corps, after that cannonade, is what the day did to his command.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Spicheren', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Franco-German_War', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const bautzen1813Place: EraLine = {
  id: 'bautzen_1813_place',
  name: 'Lützen to Bautzen',
  from: '1813-05-02',
  to: '1813-05-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After the allied army was beaten at Lützen, Napoleon pushed it back at Bautzen on 20 and 21 May 1813.',
  waypoints: [
    { name: 'Lützen', lat: 51.2585623, lng: 12.1459521 },
    { name: 'Bautzen', lat: 51.1809132, lng: 14.4276003 },
  ],
  sources: bautzen1813.sources,
};

export const bautzen1813Links: EraLink[] = [
  { lineId: 'bautzen_1813_place', eventId: 'bautzen_1813', at: 0 },
  { lineId: 'bautzen_1813_place', eventId: 'bautzen_1813', at: 1 },
];

export const nive1813Place: EraLine = {
  id: 'nive_1813_place',
  name: 'Saint-Jean-de-Luz to Bayonne',
  from: '1813-12-09',
  to: '1813-12-13',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'From 9 to 13 December 1813 Wellington’s army fought Marshal Soult near Bayonne, and British troops came up from Saint-Jean-de-Luz to hold the line.',
  waypoints: [
    { name: 'Saint-Jean-de-Luz', lat: 43.3872190, lng: -1.6636947 },
    { name: 'Bayonne', lat: 43.4945144, lng: -1.4736657 },
  ],
  sources: nive1813.sources,
};

export const nive1813Links: EraLink[] = [
  { lineId: 'nive_1813_place', eventId: 'nive_1813', at: 0 },
  { lineId: 'nive_1813_place', eventId: 'nive_1813', at: 1 },
];

export const saarbruckenSpicheren1870: EraLine = {
  id: 'saarbrucken_spicheren_1870',
  name: 'Saarbrücken to Spicheren',
  from: '1870-08-06',
  to: '1870-08-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'Prussia',
  summary: 'On 6 August 1870 a Prussian advance came from Saarbrücken and fought General Frossard’s French corps at Spicheren.',
  waypoints: [
    { name: 'Saarbrücken', lat: 49.2343620, lng: 6.9963790 },
    { name: 'Spicheren', lat: 49.1927730, lng: 6.9601964 },
  ],
  sources: spicheren1870.sources,
};

export const spicheren1870Links: EraLink[] = [
  { lineId: 'saarbrucken_spicheren_1870', eventId: 'spicheren_1870', at: 0 },
  { lineId: 'saarbrucken_spicheren_1870', eventId: 'spicheren_1870', at: 1 },
];

export const friedland1807: EraEvent = {
  id: 'friedland_1807',
  date: '1807-06-14',
  precision: 'day',
  title: 'Battle of Friedland',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Russia'],
  figures: ['napoleon_bonaparte', 'bennigsen', 'lannes'],
  note: 'Wikipedia places the battlefield at Friedland in Prussia and equates that town with Pravdinsk in Russia. The Fondation Napoléon timeline records Napoleon’s victory over Bennigsen’s Russians at Friedland, modern Pravdinsk. The 1911 Napoleonic Campaigns article names Friedland, Bennigsen, and the Russian retreat over the Alle on 14 June, and does not print Pravdinsk. Strengths differ and are omitted. Napoleon and Lannes already have lives.',
  mapNote: 'Friedland, where Napoleon’s French army defeated Bennigsen’s Russians on 14 June 1807, and the beaten army retreated over the Alle.',
  levels: {
    primary: {
      cause: 'Bennigsen’s Russian army stood at Friedland, and Napoleon brought the French army up to attack that position.',
      what: 'On 14 June 1807 the French defeated the Russians at Friedland, and the beaten army fell back across the Alle.',
      consequence: 'The retreat over the Alle left the French holding the field, and Bennigsen’s men no longer kept Friedland.',
    },
    secondary: {
      cause: 'In June 1807 Bennigsen posted the Russian army at the town of Friedland, and Napoleon turned the French columns against that position. Lannes was already out ahead of the main body when the battle opened. The collision was a set action between the two armies, not a chance meeting of patrols on the road.',
      what: 'The engagement fell on 14 June 1807. Lannes began the fighting against the Russians while further French troops were still coming onto the ground, and the attack then spread across the field. By the close of the day the Russian line had been beaten. Bennigsen’s soldiers retreated over the Alle, and Friedland was no longer a town they held.',
      consequence: 'Friedland cost the Russian army a sharp defeat and the ground it had occupied. The withdrawal across the river ended the battle, and the French remained the side in possession. No common tally of the dead is repeated here. What the day settled is Napoleon’s victory over Bennigsen at that town, and the Russian departure over the Alle.',
    },
    university: {
      cause: 'After the unfinished trial at Eylau, the campaign in Prussia brought the armies together again at a riverside town. Bennigsen, commanding the Russians, posted them at Friedland, where the Alle lay across the line of a retreat. Once Napoleon knew where that army stood, he directed the French columns onto the town. Lannes, nearest the place, was to watch it and then to fight while the rest of the army closed up.',
      what: 'Combat on 14 June 1807 began with that advanced guard and widened as fresh French formations reached the ground. The emperor’s mass came into the action during the day, and the Russian army was driven from its position. A general attack finished the engagement. Bennigsen’s men left the field and crossed the Alle. The town that had anchored their stand passed out of their hands before night.',
      consequence: 'The crossing of the Alle is the close of the battle. French troops were left holding Friedland, and the Russian host that had offered battle there was in retreat. The defeat did not need a later siege to be complete: the army Bennigsen had posted at the town was no longer there. The result of 14 June 1807 is Napoleon’s victory over that Russian command and the failure of the stand beside the river.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Friedland', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://www.napoleon.org/en/history-of-the-two-empires/timelines/from-friedland-to-tilsit-june-to-july-1807/', publisher: 'Fondation Napoléon' },
  ],
  story: {
    cause: "Bennigsen’s Russians waited at Friedland. Napoleon fetched the French to strike that spot.",
    what: "The French beat the Russians at Friedland. The whipped host recoiled over the Alle.",
    consequence: "The recoil over the Alle left French masters of the ground. Bennigsen’s fighters quit Friedland for good.",
  },
};

export const friedland1807Place: EraLine = {
  id: 'friedland_1807_place',
  name: 'Eylau to Friedland',
  from: '1807-02-08',
  to: '1807-06-14',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After the unfinished fight at Preussisch Eylau, Napoleon’s French army defeated Bennigsen’s Russians at Friedland on 14 June 1807.',
  waypoints: [
    { name: 'Bagrationovsk', lat: 54.3868191, lng: 20.6405124 },
    { name: 'Pravdinsk', lat: 54.4462998, lng: 21.0183439 },
  ],
  sources: friedland1807.sources,
};

export const friedland1807Links: EraLink[] = [
  { lineId: 'friedland_1807_place', eventId: 'friedland_1807', at: 0 },
  { lineId: 'friedland_1807_place', eventId: 'friedland_1807', at: 1 },
];

export const bennigsen: EraFigure = {
  id: 'bennigsen',
  name: 'Bennigsen',
  role: 'commander',
  country: 'Russia',
  allegiance: 'Russia',
  note: 'One page calls him General Levin August von Bennigsen. The other calls him Bennigsen. The personal name is not in both, so the life uses Bennigsen and the defeat at Friedland. Napoleon and Lannes already have lives.',
  bio: {
    primary: 'Bennigsen commanded the Russian army that Napoleon defeated at Friedland on 14 June 1807, and his men retreated over the Alle.',
    secondary: 'Bennigsen directed the Russian army in the June campaign that ended at Friedland. He posted that army at the town, and on 14 June 1807 Napoleon’s French troops attacked and beat it. The Russians retreated across the Alle. His part is that command and the defeat on the river bank.',
    university: 'Bennigsen is the Russian commander who offered battle at Friedland during the Prussian campaign of 1807. On 14 June he stood against Napoleon at that town, and the French attack drove his men off the ground. They retreated over the Alle once the day turned against them. His conduct of the army that lost Friedland, and the withdrawal across the river, is the life recorded for 14 June 1807.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Friedland', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const dresden1813: EraEvent = {
  id: 'dresden_1813',
  date: '1813-08-27',
  precision: 'day',
  title: 'Battle of Dresden',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Austria', 'Russia'],
  figures: ['napoleon_bonaparte', 'schwarzenberg'],
  note: 'Wikipedia dates the fighting 26–27 August 1813 and has Napoleon reach the city on the morning of the 26th. The 1911 Napoleonic Campaigns article has the army enter Dresden on the morning of the 27th, a few hours before the allied attack, and the Austrians and Russians beaten by noon that day. The day used is 27 August. A mileage for the approach, and the hour of noon, are not the same statement, so neither is repeated above. Strengths differ and are omitted. Napoleon already has a life. Karl von Schwarzenberg is the personal name on one side only, so the life uses Schwarzenberg. Saint-Cyr is named with the garrison on one side and as St Cyr on the other, so he is not given a life.',
  mapNote: 'Dresden, the Saxon capital on the Elbe, where Napoleon defeated an Austrian and Russian attack on 27 August 1813.',
  levels: {
    primary: {
      cause: 'Napoleon led the French army to Dresden when Schwarzenberg brought an allied host down the Elbe against the Saxon capital.',
      what: 'On 27 August 1813 the French defeated the Austrian and Russian attack, and those allies began to fall back from the city.',
      consequence: 'Dresden remained in French hands, yet the beaten army was not destroyed, and the coalition kept the field.',
    },
    secondary: {
      cause: 'Late in the summer of 1813 allied columns were closing on the French hold in Saxony. News that Schwarzenberg was coming down the Elbe valley made the capital look exposed, so Napoleon dropped a blow aimed elsewhere and rushed his main body to the threatened city. He chose to accept battle at Dresden rather than leave the garrison to meet that host alone.',
      what: 'Allied soldiers attacked the place, and the contest on 27 August went to the French. Austrian and Russian troops were driven off and started a retreat, with French units pressing behind them. The win was real, but it stopped short of a chase that would have wiped out the force just beaten.',
      consequence: 'Because the allies got away, success at Dresden did not dissolve their partnership. A French corps that later pushed across their line of withdrawal was crushed near Kulm. Further reverses struck other French commanders the same week, far from the Elbe city. The result is a victory the coalition was able to outlive.',
    },
    university: {
      cause: 'Saxony in August 1813 was the hinge of that year’s campaign. An allied movement under Schwarzenberg, already travelling the Elbe, put the Saxon capital in immediate peril, and the messages from that city were too grave to ignore. Napoleon therefore abandoned a stroke he had been preparing in another quarter and shifted the mass of his field force onto Dresden. Meeting the assault himself, instead of trusting the troops already posted there, is the decision that produced the engagement.',
      what: 'When the attack opened, French formations kept the city and then gained the upper hand. On 27 August the Austrian and Russian parts of the attacking host were thrown back and began to retire from the ground they had taken. French soldiers followed that retirement for a time. They did not turn the repulse into the capture or the ruin of the whole body that had come against Dresden that day.',
      consequence: 'Survival of the attacking host mattered more than the ground it lost outside the city. The coalition remained able to fight on, and a detached French corps which tried to block the withdrawal was itself overwhelmed beside Kulm. Separate defeats overtook other marshals during the same stretch of days, away from Dresden. The battle stands as a sharp local success that left the wider alliance intact and still in the war.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dresden', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon raced the French host to Dresden. Schwarzenberg was bringing allies down the Elbe onto the Saxon capital.",
    what: "The French beat the Austrian and Russian assault. Those allies started to slip away from the city.",
    consequence: "Dresden remained under French control. The whipped host survived, and the coalition stayed in the fight.",
  },
};

export const schwarzenberg: EraFigure = {
  id: 'schwarzenberg',
  name: 'Schwarzenberg',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'One page calls him Generalissimo Karl von Schwarzenberg and also Karl Philipp Fürst zu Schwarzenberg. The other names Schwarzenberg without those titles. The life keeps the surname and the failed attack at Dresden. Napoleon already has a life.',
  bio: {
    primary: 'Schwarzenberg led the allied host that came down the Elbe against Dresden, where Napoleon defeated that attack on 27 August 1813.',
    secondary: 'Schwarzenberg commanded the allied advance along the Elbe that put Dresden in danger in August 1813. Napoleon hurried his army to the city and, on 27 August, beat the Austrian and Russian troops of that host. The allies retreated and were not destroyed. Schwarzenberg’s part is the command of the attack that failed at the Saxon capital.',
    university: 'Schwarzenberg is the allied commander whose movement down the Elbe drew Napoleon back to Dresden. He pressed that valley while the French army was committed elsewhere, and the alarm from the city changed the French plan. On 27 August 1813 the attack he had brought on was defeated, and the Austrian and Russian troops fell back from the Saxon capital. His command of that failed assault, and the retreat that followed it, is the work attached to his name for the day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dresden', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const dresden1813Place: EraLine = {
  id: 'dresden_1813_place',
  name: 'Dresden to Kulm',
  from: '1813-08-27',
  to: '1813-08-29',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 27 August 1813 Napoleon’s army defeated the allied attack at Dresden, and three days later Vandamme’s pursuit ran into the coalition at Kulm.',
  waypoints: [
    { name: 'Dresden', lat: 51.0493286, lng: 13.7381437 },
    { name: 'Chlumec', lat: 50.6999920, lng: 13.9397526 },
  ],
  sources: dresden1813.sources,
};

export const dresden1813Links: EraLink[] = [
  { lineId: 'dresden_1813_place', eventId: 'dresden_1813', at: 0 },
  { lineId: 'dresden_1813_place', eventId: 'dresden_1813', at: 1 },
];

export const khartoum1885: EraEvent = {
  id: 'khartoum_1885',
  date: '1885-01-26',
  precision: 'day',
  title: 'Siege of Khartoum',
  kind: 'siege',
  fronts: ['africa'],
  countries: ['Britain', 'Egypt'],
  figures: ['gordon', 'garnet_wolseley'],
  note: 'Wikipedia dates the siege from 13 March 1884 to 26 January 1885. The 1911 life of Gordon dates his arrival on 18 February 1884, the start of the siege on 18 March, and the fall by his holding out until 26 January, the city being found taken on 28 January, two days after he was killed. The shared day of the fall is 26 January 1885. The opening day is not the same, so it is not used above. Muhammad Ahmad and Mahommed Ahmed are not the same spelling, so the Mahdi is not given a life. Strengths differ and are omitted. Wolseley already has a life.',
  mapNote: 'Khartoum in Sudan, where the Mahdi’s troops captured the city on 26 January 1885 and Charles George Gordon was killed.',
  levels: {
    primary: {
      cause: 'Charles George Gordon was sent to Khartoum to arrange an evacuation, and the Mahdi’s forces then closed around the city.',
      what: 'The defence lasted into the next year, and on 26 January 1885 the Mahdi’s troops took Khartoum and Gordon was killed.',
      consequence: 'Khartoum fell to the Mahdi, and the relief steamers reached the city only after it had been captured.',
    },
    secondary: {
      cause: 'London asked Gordon to go to the Sudanese capital and see how the Egyptian garrisons might be withdrawn. He was in Khartoum in February 1884 and had begun moving people out. Before that task could be finished, followers of the Mahdi shut the approaches, and the town was cut off from outside help.',
      what: 'The garrison held its works through the remainder of 1884. On 26 January 1885 the Mahdi’s men broke into Khartoum. Gordon died as the place was taken. A relieving party that was coming up by river had not yet arrived when the defence collapsed.',
      consequence: 'With the capital in the Mahdi’s hands, the siege was over and the garrison’s stand had failed. Steamers which had gone down the Nile to meet the relieving force came back to a city already lost. Gordon’s death there ended any hope that the hold on Khartoum could be restored by that expedition.',
    },
    university: {
      cause: 'The British government, unwilling to send an army at the outset, chose Gordon to examine an evacuation of the Egyptian posts in Sudan. He reached Khartoum in February 1884, where many inhabitants expected him to save the country rather than empty it. Isolation followed quickly. Once the Mahdi’s adherents closed on the town, the roads were gone and the capital had to be held with the men and food still inside it.',
      what: 'Months of resistance carried the defence into January 1885. Stores inside the city ran down, yet Khartoum did not fall before the 26th of that month. On that day the Mahdi’s troops entered and Gordon was killed. Relief, arranged late and still moving by river, did not reach him in time to prevent the capture of the capital he had held since the previous year.',
      consequence: 'Khartoum’s fall gave the Mahdi the Sudanese capital and ended Gordon’s command there. The expedition under Wolseley, which had struggled across the desert and then taken to steamers on the Nile, found the place already taken. Nothing done on 26 January 1885 saved the garrison or the governor. The siege closed with a captured city and a dead commander, and the relief arrived as a witness rather than a rescue.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Khartoum', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gordon,_Charles_George', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Charles George Gordon went to Khartoum to organise a withdrawal. The Mahdi’s fighters then drew a ring about the city.",
    what: "The defence stretched on for many months. In that January the Mahdi’s fighters seized Khartoum and Gordon died.",
    consequence: "The city passed to the Mahdi. Rescue boats arrived later, the place already lost.",
  },
};

export const gordon: EraFigure = {
  id: 'gordon',
  name: 'Charles George Gordon',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Both pages give the name Charles George Gordon. One dates the siege from 13 March 1884. The other dates its commencement on 18 March, after an arrival on 18 February 1884. The fall on 26 January 1885 is shared. Muhammad Ahmad and Mahommed Ahmed are not one spelling, so the Mahdi has no separate life. Wolseley already has a life.',
  bio: {
    primary: 'Charles George Gordon was sent to Khartoum to arrange an evacuation, held the city against the Mahdi, and was killed when it fell on 26 January 1885.',
    secondary: 'Gordon reached Khartoum in February 1884 with orders connected to an evacuation of the Egyptian garrisons. The Mahdi’s forces then isolated the city, and he organised a defence that lasted until 26 January 1885. On that day the town was taken and he was killed. The relief steamers arrived afterwards. His part is that command, and his death in the captured capital.',
    university: 'Gordon is the British officer sent to Khartoum when the government wanted the Egyptian posts in Sudan examined for evacuation. He arrived in February 1884 and stayed after the Mahdi’s adherents closed the roads. The defence he directed kept the city until 26 January 1885, when the attackers entered and he was killed. A relieving expedition under Wolseley reached the river approach too late to save him. The life is that mission, the long resistance, and his death when the capital fell.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Khartoum', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gordon,_Charles_George', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const khartoum1885Place: EraLine = {
  id: 'khartoum_1885_place',
  name: 'Korti to Khartoum',
  from: '1885-01-26',
  to: '1885-01-26',
  domain: 'land',
  routeKind: 'march',
  mover: 'Mahdists',
  summary: 'A British relief column set out from Korti, and on 26 January 1885 the Mahdi’s troops captured Khartoum before that relief arrived.',
  waypoints: [
    { name: 'Korti', lat: 18.0973740, lng: 31.5649790 },
    { name: 'Khartoum', lat: 15.5635972, lng: 32.5349123 },
  ],
  sources: khartoum1885.sources,
};

export const khartoum1885Links: EraLink[] = [
  { lineId: 'khartoum_1885_place', eventId: 'khartoum_1885', at: 0 },
  { lineId: 'khartoum_1885_place', eventId: 'khartoum_1885', at: 1 },
];

export const smolensk1812: EraEvent = {
  id: 'smolensk_1812',
  date: '1812-08-16',
  precision: 'day',
  title: 'Battle of Smolensk',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['France', 'Russia'],
  figures: ['bagration', 'barclay'],
  note: 'Wikipedia dates the battle 16–18 August 1812, calls 16 August the main day, and has French troops inside the city around dawn on 17 August, with Barclay still on the far bank until the night of 18 August. The 1911 Napoleonic Campaigns article has the town attacked on the morning of 16 August, requires the whole of the 17th to complete the movement, and then has the Russians retreat under cover of night. The night is not the same, so it is not used. Murat and Ney are the attackers in that 1911 section. Napoleon is named on the Wikipedia page and not in that section, so he is not a commander here. Strengths differ and are omitted. Barclay de Tolly is the longer name on one side only.',
  mapNote: 'Smolensk, where a French army attacked the Russian forces of Bagration and Barclay on 16 August 1812.',
  levels: {
    primary: {
      cause: 'Bagration and Barclay had Russian forces at Smolensk, and a French army arrived to fight for that city.',
      what: 'On 16 August 1812 the French attacked Smolensk, and the battle in the city lasted into 17 August.',
      consequence: 'The Russians then quit Smolensk, and the forces of Bagration and Barclay were not destroyed on that ground.',
    },
    secondary: {
      cause: 'During August 1812 the commands of Bagration and Barclay stood in the vicinity of Smolensk while a French host closed on the city. Their presence made Smolensk the place of a battle. The French chose to attack there instead of marching past. This was a set fight for the city, not a scrape between patrols who had missed their way on the road.',
      what: 'The blow opened on 16 August 1812, when French soldiers were sent against Smolensk. The work was unfinished at nightfall. On 17 August the attackers were still engaged, and Bagration and Barclay still had men opposite them. What those dates contain is the assault on the city and the Russian defence offered against it.',
      consequence: 'After the second day the Russians no longer held Smolensk. Bagration and Barclay carried their commands off that ground. The French had forced the engagement and had not wiped the defenders out. No common roll of the dead is stored. The outcome is a Russian departure from the city following 16 and 17 August 1812.',
    },
    university: {
      cause: 'Smolensk, in August 1812, was where the Russian leadership associated with Bagration and Barclay met an approaching French army. Those commanders had troops at the city. The attackers elected to make a contest of that position rather than leave it on a flank and go on. The engagement grew from that election and from the Russian occupation of Smolensk. It did not grow from a stray courier or from a quarrel in another province. The cause kept for the battle is the decision to fight at the city on the road of the advance.',
      what: 'Morning of 16 August 1812 brought the French onset against Smolensk. Completing the operation took the following day as well, so 17 August still belongs to the fighting. Bagration and Barclay are the Russian names attached to the defence. Finer movements of single corps, and the hour at which any one column moved, are omitted. The action preserved here is a two-day assault on the city, met by the Russian troops who were posted at Smolensk for those dates.',
      consequence: 'Once 16 and 17 August had passed, the Russians gave up Smolensk. The commands of Bagration and Barclay left as bodies still in being, not as a force annihilated on the spot. The French had opened the battle and had failed to end those commands there. Later miles along the Moscow highway are another story and are not this result. What the city fight settled is the Russian withdrawal after those two days, and the survival of Bagration and Barclay beyond Smolensk.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Smolensk_(1812)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
  story: {
    cause: "Bagration and Barclay posted Russians at Smolensk. A French host came to contest that city.",
    what: "The French struck Smolensk. The struggle inside the city ran into a second day.",
    consequence: "The Russians then abandoned Smolensk. Bagration and Barclay were not wiped out there.",
  },
};

export const bagration: EraFigure = {
  id: 'bagration',
  name: 'Bagration',
  role: 'commander',
  country: 'Russia',
  allegiance: 'Russia',
  note: 'Both pages print Bagration for a Russian commander at Smolensk. Wikipedia also prints Prince Pyotr Bagration. The 1911 article prints Bagration without that title. The life keeps the surname. Barclay is a separate life.',
  bio: {
    primary: 'Bagration led a Russian army at Smolensk, where the French attacked on 16 August 1812, and he left with the forces that quit the city.',
    secondary: 'Bagration was one of the Russian commanders whose men stood at Smolensk in August 1812. French troops attacked the city on 16 August, and the fighting still occupied 17 August. He was with the soldiers who afterwards departed. His part is that command during the assault and the withdrawal from the city, beside Barclay, until the Russians had left Smolensk.',
    university: 'Bagration is the Russian general named, beside Barclay, with the armies at Smolensk when the French opened their attack on 16 August 1812. The struggle ran into the next day, and the Russians then left the city rather than remain destroyed on the ground. His work in this battle is the command he held through that assault and the departure that followed it. The life is Bagration at Smolensk across those two August days, and the survival of the force he led away from the city after the French onset.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Smolensk_(1812)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const barclay: EraFigure = {
  id: 'barclay',
  name: 'Barclay',
  role: 'commander',
  country: 'Russia',
  allegiance: 'Russia',
  note: 'Wikipedia prints General Barclay de Tolly. The 1911 article prints Barclay in the junction with Bagration near Smolensk. The life keeps Barclay. The longer form is not on both pages.',
  bio: {
    primary: 'Barclay commanded Russian troops at Smolensk when the French attacked the city on 16 August 1812, and those troops later withdrew.',
    secondary: 'Barclay was the other Russian commander, with Bagration, at Smolensk in August 1812. On 16 August a French army attacked the city, and the action continued on 17 August. His men were among those who then left. The life is that command and that departure from Smolensk after the two days of fighting around the city.',
    university: 'Barclay is named with Bagration over the Russian armies that stood at Smolensk for the French attack of 16 August 1812. The fighting was still the city’s business on 17 August, after which the Russians withdrew and were not annihilated on the spot. His share is the command of troops in that defence and in the leaving of Smolensk. The life is those two August days, the stand he shared at the city, and the withdrawal that took his men off the ground the French had attacked.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Smolensk_(1812)',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const smolensk1812Place: EraLine = {
  id: 'smolensk_1812_place',
  name: 'Smolensk to Moscow',
  from: '1812-08-16',
  to: '1812-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 16 August 1812 a French army attacked Smolensk, and the Russian retreat afterwards ran on toward Moscow.',
  waypoints: [
    { name: 'Smolensk', lat: 54.7789701, lng: 32.0471812 },
    { name: 'Moscow', lat: 55.7505412, lng: 37.6174782 },
  ],
  sources: smolensk1812.sources,
};

export const smolensk1812Links: EraLink[] = [
  { lineId: 'smolensk_1812_place', eventId: 'smolensk_1812', at: 0 },
  { lineId: 'smolensk_1812_place', eventId: 'smolensk_1812', at: 1 },
];

export const eylau1807: EraEvent = {
  id: 'eylau_1807',
  date: '1807-02-07',
  precision: 'day',
  title: 'Battle of Eylau',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Russia', 'Prussia'],
  figures: ['napoleon_bonaparte', 'bennigsen', 'murat', 'augereau', 'soult', 'davout'],
  note: 'Wikipedia dates the battle 7 and 8 February 1807 near Preussisch Eylau in East Prussia and equates the town with Bagrationovsk. Encyclopedia.com writes that Bagrationovsk’s German name was Eylau or Preussisch Eylau, and that in February 1807 it was the site of the battle between Napoleon and the allied Russian and Prussian forces. The 1911 Napoleonic Campaigns article places the meeting late on 7 February 1807 near Eylau and does not print Bagrationovsk. The body uses 7 February and the next morning. L’Estocq and Lestocq are not the same spelling, so the Prussian commander is not named. Both accounts have Prussian help reach the Russians, a snowstorm spoil Augereau’s attack, Bennigsen withdraw, and the exhausted French fail to pursue. Strengths differ and are omitted. Napoleon, Bennigsen, Soult, and Davout already have lives.',
  mapNote: 'Preussisch Eylau, where Napoleon’s army met Bennigsen’s Russians on 7 February 1807 and failed to pursue them the next morning.',
  levels: {
    primary: {
      cause: 'Bennigsen’s Russians stood near Preussisch Eylau, and Napoleon brought the French army up to fight them.',
      what: 'On 7 February 1807 the armies met at Eylau, and a snowstorm broke Augereau’s attack the next morning.',
      consequence: 'Bennigsen then withdrew, and the exhausted French did not pursue his army away from Eylau.',
    },
    secondary: {
      cause: 'Bennigsen had posted the Russian army at Preussisch Eylau. On 7 February 1807 Napoleon’s French columns found that position and the battle opened. Murat and Augereau were among the French commanders on the field, and a Prussian reinforcement reached the Russians during the fight. The collision was a chosen action between the armies, not a brush of scouts who had lost the road.',
      what: 'Contact began late on 7 February 1807. The next morning Augereau’s corps went forward in a snowstorm, and that assault failed. Murat remained with the French through the day’s fighting. The snowstorm is the weather given for the broken attack. No single gun-line is timed here. The course of the battle is that failed assault and the long struggle which followed it at Eylau.',
      consequence: 'Bennigsen drew his army off from Eylau. Napoleon’s men were too exhausted to chase him. The snowstorm and Augereau’s failed attack had denied the French a pursuit. The ground was left without a running fight beyond the town. What the meeting settled is that Russian withdrawal, and the inability of the tired French army to follow it.',
    },
    university: {
      cause: 'Winter fighting in 1807 brought Bennigsen’s Russian army onto a position centred at Preussisch Eylau, and Napoleon chose to accept battle there rather than let that army slip away. The French came up on 7 February. Murat and Augereau had parts in the French array, and Prussian troops arrived to stiffen the Russians while the contest lasted. Nothing in the opening reduces the day to a patrol skirmish. The cause is the decision, on both sides, to fight at Eylau once the armies had found one another.',
      what: 'Late on 7 February the armies were already in contact near Eylau. After the night, Augereau’s corps was sent in, and a snowstorm wrecked that attack. Murat’s presence with the French belongs to the same battle, without a separate tale of one charge. The struggle then filled the day. Hours of particular batteries, and any percentage of a corps struck down, are omitted. What remains is the snowstorm, the failure of Augereau’s assault, and a hard fight at Preussisch Eylau that did not end when that assault failed.',
      consequence: 'Bennigsen left the field, and the French, worn out, did not pursue. Eylau therefore closed on a Russian departure rather than on the destruction of his army. Augereau’s storm-broken attack is part of why no chase developed. The Prussian help the Russians had received is part of the same day, not a later campaign. The result kept is that withdrawal from Preussisch Eylau and the exhaustion which kept Napoleon’s army from following.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Eylau',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
    {
      url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/bagrationovsk',
      publisher: 'Encyclopedia.com',
    },
  ],
  story: {
    cause: "Bennigsen’s Russians waited near Preussisch Eylau. Napoleon fetched the French host to clash with them.",
    what: "The hosts collided at Eylau. A snowstorm the following morning wrecked Augereau’s charge.",
    consequence: "Bennigsen then pulled off. The worn-out French never chased his host from Eylau.",
  },
};

export const eylau1807Place: EraLine = {
  id: 'eylau_1807_place',
  name: 'Eylau to Friedland',
  from: '1807-02-07',
  to: '1807-06-14',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 7 and 8 February 1807 Napoleon’s army met Bennigsen’s Russians at Preussisch Eylau, and the French later defeated that army at Friedland.',
  waypoints: [
    { name: 'Bagrationovsk', lat: 54.3868191, lng: 20.6405124 },
    { name: 'Pravdinsk', lat: 54.4462998, lng: 21.0183439 },
  ],
  sources: eylau1807.sources,
};

export const eylau1807Links: EraLink[] = [
  { lineId: 'eylau_1807_place', eventId: 'eylau_1807', at: 0 },
  { lineId: 'eylau_1807_place', eventId: 'eylau_1807', at: 1 },
];

export const murat: EraFigure = {
  id: 'murat',
  name: 'Murat',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages name Murat with the French at Eylau. Wikipedia describes a mass cavalry charge he led. The 1911 article has him overtake the enemy with Soult and then remain in the centre as reserve. Those roles are not the same, so neither is used. The life keeps his presence at the battle. A personal name before Murat is not in both.',
  bio: {
    primary: 'Murat was a French commander with Napoleon’s army at Eylau on 7 February 1807, in the battle against Bennigsen’s Russians.',
    secondary: 'Murat served with the French army that found Bennigsen’s Russians at Preussisch Eylau. The armies met on 7 February 1807, and the fighting went on the next morning in a snowstorm. He was present for that battle on the French side. His part is the command he held at Eylau while Augereau’s attack failed and Bennigsen later withdrew.',
    university: 'Murat is one of the French commanders named at the battle of Eylau, where Napoleon’s army met Bennigsen on 7 February 1807 and was still fighting the next morning. A snowstorm broke Augereau’s attack that morning, and Bennigsen afterwards withdrew without a French pursuit. Murat’s share is his place in the French command on that field at Preussisch Eylau. The life is that presence through the snowstorm battle, beside Napoleon, until the exhausted army let the Russians leave without a chase.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Eylau',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const augereau: EraFigure = {
  id: 'augereau',
  name: 'Augereau',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages name Augereau’s corps at Eylau and a snowstorm that ruined its attack. Wikipedia calls the attack ill-fated and misdirected. The 1911 article says it was made in a blinding snowstorm and failed, and that Augereau was severely wounded. The wound and the wrong direction are each on one side only, so they are omitted. No personal name before Augereau is shared.',
  bio: {
    primary: 'Augereau led a French corps at Eylau whose attack failed in a snowstorm on the morning after 7 February 1807.',
    secondary: 'Augereau commanded a corps in Napoleon’s army at Preussisch Eylau. The battle had opened on 7 February 1807, and the next morning his men were sent forward. A snowstorm broke that attack, and it failed. His part is the command of the corps which suffered that repulse. A wound, and a claim that the corps marched the wrong way, are each told on one side only and are left out.',
    university: 'Augereau is the French commander whose corps attacked at Eylau on the morning after the armies met on 7 February 1807. A snowstorm lay over that assault, and the assault failed. Bennigsen’s Russians were the enemy on the field, and the exhausted French did not pursue when he withdrew. Augereau’s work is that failed attack in the storm at Preussisch Eylau. The life is the corps he led into the snowstorm, the repulse it suffered, and the battle that ended without a French chase.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Eylau',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const berezina1812: EraEvent = {
  id: 'berezina_1812',
  date: '1812-11-26',
  precision: 'day',
  title: 'Battle of the Berezina',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['France', 'Russia'],
  figures: ['napoleon_bonaparte', 'oudinot', 'eble', 'wittgenstein'],
  note: 'Wikipedia dates the battle 26–29 November 1812 on the Berezina near Studienka, eight miles north of Borisov, and equates Studienka with Studenka and Studzionka. The Napoleon.org account names the ford at Studianka and prints the Belarusian form Студзёнка. The 1911 article spells the river Beresina, has the bridges finished at Studienka by the afternoon of the 26th, continues the passage on the 27th, and has Wittgenstein attack on both banks on the 28th. It does not print the 29th, Studenka, or a distance. The body uses 26 and 28 November and the spelling Berezina. Tschitschagov and Chichagov are not the same spelling, so that Russian commander is not named. Strengths differ and are omitted. Napoleon and Wittgenstein already have lives. Victor and Claude-Victor Perrin are not the same form, so no life is added for him.',
  mapNote: 'Napoleon’s army came to Borisov, then crossed the Berezina at Studienka, where the bridges were built and the passage began on 26 November 1812.',
  levels: {
    primary: {
      cause: 'Napoleon’s retreating army had to cross the Berezina near Borisov, and the bridges were built at Studienka.',
      what: 'The passage began on 26 November 1812, and on 28 November Wittgenstein’s Russians attacked on both banks.',
      consequence: 'Formed French troops still crossed at Studienka, and the attack on 28 November did not shut the bridges.',
    },
    secondary: {
      cause: 'On the retreat from Russia, Napoleon had to get the army over the Berezina. Borisov was the town of the approach, and the bridges were made at the hamlet of Studienka. Oudinot was a French commander in that operation, and Eblé had charge of the bridge work. The crossing was a prepared passage under attack, not an unopposed march across a frozen stream.',
      what: 'On 26 November 1812 the passage at Studienka began. Two days later, on 28 November, Russian troops including Wittgenstein struck the French on both banks of the Berezina. The bridges remained the means of crossing while that attack went on. No clock of a single pontoon is kept. The action of those dates is the passage and the fight on both banks.',
      consequence: 'The attack of 28 November did not stop the last formed French troops from using the bridges at Studienka. Napoleon’s army got across the Berezina. Wittgenstein had pressed the crossing and had not closed it. No shared count of the drowned or the stragglers is repeated. The result is a passage completed under attack, and a Russian blow that failed to seal the river.',
    },
    university: {
      cause: 'The retreat of 1812 brought Napoleon’s army to the Berezina with the Russians closing round the line of march. Borisov lay on that approach, and the place chosen for the bridges was the hamlet of Studienka. Oudinot commanded on the French side of the operation, and Eblé was the general concerned with throwing the bridges. Wittgenstein was among the Russian commanders who would strike the crossing. The cause of the battle is that forced passage, undertaken because the river stood between the army and the road out.',
      what: 'By 26 November 1812 the bridges at Studienka were in use and the passage had begun. On 28 November the Russians, Wittgenstein among them, attacked on both banks while French troops still held the crossing open. Oudinot and Eblé belong to the French conduct of that work. Finer claims about how many pontoons failed, or about a village south of the hamlet, are omitted. The two dates store a river crossing under attack, not a battle fought clear of the bridges.',
      consequence: 'Wittgenstein’s attack on 28 November did not prevent formed French troops from finishing the passage at Studienka. The Berezina was crossed. The Russian blow on both banks is the fight attached to the bridges, and it did not seal them. Crowds of stragglers, and any later tally of men still fit for duty, are not a shared figure and are left out. What November 1812 keeps at Studienka is a completed crossing in the face of that attack.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Berezina',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
  story: {
    cause: "Napoleon’s retreating host had to ford the Berezina near Borisov. Spans were thrown at Studienka.",
    what: "The crossing opened late in November. Wittgenstein’s Russians struck each bank before November ended.",
    consequence: "Ordered French fighters still got over at Studienka. The blow late in November never shut those spans.",
  },
};

export const oudinot: EraFigure = {
  id: 'oudinot',
  name: 'Oudinot',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages print Oudinot as a French commander at the Berezina crossing. Wikipedia adds Nicolas. The 1911 article sends him to construct bridges at Studienka after a fight near Borisov. The personal name is not shared, so the life uses Oudinot.',
  bio: {
    primary: 'Oudinot commanded French troops at the Berezina, where the bridges at Studienka carried the army over from 26 November 1812.',
    secondary: 'Oudinot was a French commander in the crossing of the Berezina near Borisov. The bridges stood at Studienka, and the passage began on 26 November 1812. On 28 November the Russians attacked on both banks while the crossing went on. His part is that command at Studienka. A personal name before the surname is printed on one side only and is omitted.',
    university: 'Oudinot is named among the French commanders who got Napoleon’s army over the Berezina at Studienka. The passage opened on 26 November 1812, near Borisov, and on 28 November Wittgenstein’s attack on both banks did not stop formed troops from using the bridges. Eblé is the other French name attached to the bridge work. Oudinot’s share is his command in that crossing under attack. The life is the surname, the hamlet of Studienka, and the two November days on the river.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Berezina',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const eble: EraFigure = {
  id: 'eble',
  name: 'Eblé',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Both pages print Eblé in connection with the bridges at the Berezina. Wikipedia calls him General Jean Baptiste Eblé, commander of the pontoon builders. The 1911 article calls him General Eblé and puts Napoleon’s pontonniers under him at Studienka. Jean Baptiste is not on both pages. The life uses Eblé.',
  bio: {
    primary: 'Eblé directed the bridge work at Studienka by which Napoleon’s army began to cross the Berezina on 26 November 1812.',
    secondary: 'Eblé was the French general charged with the bridges at Studienka on the Berezina. The passage began on 26 November 1812, near Borisov. On 28 November Russian troops attacked on both banks, and formed French soldiers still crossed. His part is the direction of that bridge work. A longer personal name is not shared and is omitted.',
    university: 'Eblé is the general under whom the bridges at Studienka were the means of crossing the Berezina. Napoleon’s army began the passage on 26 November 1812, and on 28 November an attack by Wittgenstein on both banks did not stop formed troops from getting over. Oudinot is named beside this operation as a French commander. Eblé’s work is the bridges themselves. Jean Baptiste, printed before the surname on one side only, is left out. The life is that task at Studienka and the crossing it made possible under fire.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Berezina',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns',
      publisher: 'Encyclopaedia Britannica (1911)',
    },
  ],
};

export const dennewitz1813: EraEvent = {
  id: 'dennewitz_1813',
  date: '1813-09-06',
  precision: 'day',
  title: 'Battle of Dennewitz',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Prussia'],
  figures: ['ney', 'oudinot'],
  note: 'Wikipedia dates the battle 6 September 1813 at Dennewitz, a village in the Prussian province of Brandenburg near Jüterbog, and names Friedrich Wilhelm von Bülow, Tauentzien, and Charles XIV John besides Ney and Oudinot. The 1911 Napoleonic Campaigns article, in the Leipzig campaign of 1813, says Ney, who had joined Oudinot after Grossbeeren, was defeated at Dennewitz on the 6th of September, and that Prussian troops won the victory. Bülow, Tauentzien, Bernadotte, Jüterbog, and Berlin are not printed for this battle in the 1911 article, so they are omitted. The 1911 claim that Prussian troops alone won the day is not repeated, because the Wikipedia account also brings Russian and Swedish troops in at the close. Strengths differ and are omitted. Oudinot already has a life. Michel is the personal name on one side only.',
  mapNote: 'Dennewitz, where Prussian troops defeated the French army of Ney and Oudinot on 6 September 1813.',
  levels: {
    primary: {
      cause: 'Ney and Oudinot led a French army to the village of Dennewitz, where Prussian troops stood to meet them.',
      what: 'On 6 September 1813 the Prussian troops defeated the French army Ney and Oudinot had brought to Dennewitz.',
      consequence: 'Ney’s attack failed, and the French army did not keep the field at Dennewitz.',
    },
    secondary: {
      cause: 'In the autumn campaign of 1813 a French force under Ney, with Oudinot beside him, advanced as far as the village of Dennewitz. Prussian troops were the enemy posted to stop that advance. The meeting was a set battle between those armies, not a scrape of patrols on a side road. Dennewitz was the place where the French approach was brought to a fight.',
      what: 'The engagement fell on 6 September 1813. Prussian soldiers met Ney’s army at the village and beat it. Oudinot was with the French command on that field. The course of the day is the Prussian success and the French defeat at Dennewitz. No single hillside is timed, and no list of captured guns is repeated.',
      consequence: 'After the defeat, the French no longer held Dennewitz. Ney’s advance had failed, and the Prussian troops remained the side in possession. Oudinot’s presence with the beaten army is part of the same day. What 6 September 1813 settled is that Prussian victory over the French force Ney and Oudinot had led to the village.',
    },
    university: {
      cause: 'Dennewitz belongs to the autumn of 1813, when French columns under Ney were still trying to press north. Oudinot was joined to that command. Prussian troops stood in the way at a village of that name, and the French came up to them there. The battle grew from that arrival and from the decision to fight, not from a stray courier. The cause kept is Ney’s approach, with Oudinot, to the Prussian position at Dennewitz.',
      what: 'On 6 September 1813 the Prussian troops brought Ney’s army to battle at Dennewitz and defeated it. The fighting filled that day at the village. Oudinot remained among the French names on the field. Finer movements of a single corps, and the hour at which any battery opened, are omitted. The action preserved is a Prussian defeat of the French force which Ney had led to Dennewitz, with Oudinot in that same command.',
      consequence: 'The village did not stay in French hands. Ney’s army left Dennewitz beaten, and the Prussian troops kept the ground on which they had fought. Oudinot shares the French side of that failure. Later letters from a river fortress, and any revolt in a distant province, are another story. The result of 6 September 1813 is the Prussian victory at Dennewitz and the collapse of the attack Ney and Oudinot had brought there.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dennewitz', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Ney and Oudinot guided a French host to Dennewitz. Prussian fighters waited there to face them.",
    what: "Prussian fighters beat that French host. Ney and Oudinot had marched it to Dennewitz.",
    consequence: "Ney’s blow misfired. The French host could not hold the Dennewitz ground.",
  },
};

export const ney: EraFigure = {
  id: 'ney',
  name: 'Ney',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia prints Michel Ney as a French commander at Dennewitz, with Oudinot. The 1911 article says Ney, who had joined Oudinot after Grossbeeren, was defeated at Dennewitz on 6 September in the 1813 campaign. Michel is not on both pages. The life uses Ney. Oudinot already has a life.',
  bio: {
    primary: 'Ney led the French army that Prussian troops defeated at Dennewitz on 6 September 1813, with Oudinot beside him in that command.',
    secondary: 'Ney commanded the French force which came to Dennewitz in the autumn of 1813. Oudinot was with that command. On 6 September Prussian troops defeated the army Ney had brought to the village. His part is that leadership and that defeat. A personal name before the surname is printed on one side only and is omitted.',
    university: 'Ney is the French commander whose army Prussian troops beat at Dennewitz on 6 September 1813. He had come to the village with Oudinot joined to the same enterprise. The day ended in a French defeat, and the army he led did not keep the field. Oudinot’s own life is already told from another battle, so it is not repeated here. What remains is Ney’s command at Dennewitz and the failure of the attack he brought against the Prussian troops.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dennewitz', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const craonne1814: EraEvent = {
  id: 'craonne_1814',
  date: '1814-03-07',
  precision: 'day',
  title: 'Battle of Craonne',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Prussia', 'Russia'],
  figures: ['napoleon_bonaparte', 'blucher'],
  note: 'Wikipedia dates the battle 7 March 1814 at Craonne and names Mikhail Semyonovich Vorontsov over the Russian troops there, with French losses higher than the Russian. The 1911 Napoleonic Campaigns article, after 1 January 1814, has Napoleon strike the advance guard of Blücher’s force at Craonne on 7 March and drive it back upon Laon. Vorontsov, the Chemin des Dames, and the casualty comparison are not in that article, so they are omitted. The later defeat at Laon is a separate event. Strengths differ and are omitted. Napoleon already has a life.',
  mapNote: 'Craonne, where Napoleon’s French army fought the advance guard of Blücher’s Russians and Prussians on 7 March 1814.',
  levels: {
    primary: {
      cause: 'Napoleon led the French army to the village of Craonne against the advance guard of Blücher’s Russians and Prussians.',
      what: 'On 7 March 1814 the French attacked that advance guard at Craonne and forced it off the ground it held.',
      consequence: 'The advance guard no longer stood at Craonne, and the French army had forced the fight there on 7 March 1814.',
    },
    secondary: {
      cause: 'During the campaign of 1814 Blücher commanded an army of Russians and Prussians in the path of the French. Napoleon brought his columns up to the village of Craonne, where an advance guard of that army was posted. He chose to attack that guard rather than leave it across his route. The collision was a deliberate fight at the village, not a meeting of scouts who had missed their way.',
      what: 'Combat fell on 7 March 1814. French soldiers were sent against the advance guard holding Craonne, and the attack pushed those troops off the position they had taken. Blücher’s guard did not keep the village through the day. No gun-line is timed here, and no roll of the wounded is stored. The course of the date is the French onset and the withdrawal of the guard from Craonne.',
      consequence: 'Once the guard had left, Craonne was no longer an allied post. The French army had made the attack and had cleared that village. Blücher’s main body was not annihilated on the spot, so the success stopped at the guard he had posted there. A later battle at another town is not this result. What 7 March 1814 settled is the French success against the advance guard at Craonne.',
    },
    university: {
      cause: 'Spring operations in 1814 set Blücher’s mixed host of Russian and Prussian soldiers across the French line of march near a small village. That host had posted an advance guard at Craonne. Napoleon, at the head of his own troops, elected to strike the guard where it stood instead of filing past and leaving an enemy detachment on the flank. The engagement grew from that election. It did not grow from a courier’s mistake or from a quarrel in a distant province. The cause retained is the decision to fight the guard at Craonne.',
      what: 'Morning business on 7 March 1814 was an assault by French formations on the allied detachment occupying Craonne. Pressure from that assault shifted the detachment off the ground. Blücher remained the commander of the army to which the detachment belonged, while the men actually posted in the village could not stay. Hours of particular batteries are omitted. The action preserved is a one-day attack at Craonne that ended with the advance guard gone from the place it had held.',
      consequence: 'Clearing Craonne did not dissolve Blücher’s army. The guard which had occupied the village was the body removed, and the French were the side which had removed it. Further resistance by the same allied host, at a town farther along the road, belongs to another day and is not folded into this result. No common tally of the dead is repeated. The consequence of 7 March 1814 is a French success limited to the advance guard at Craonne, and the village left empty of that guard.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Craonne', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon headed the French host to Craonne. Blucher’s Russian and Prussian vanguard was the target.",
    what: "The French struck that vanguard at Craonne. They shoved it off the spot it gripped.",
    consequence: "The vanguard no longer waited at Craonne. The French host had won that clash on the spot.",
  },
};

export const laon1814: EraEvent = {
  id: 'laon_1814',
  date: '1814-03-09',
  precision: 'day',
  title: 'Battle of Laon',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Prussia', 'Russia'],
  figures: ['napoleon_bonaparte', 'blucher'],
  note: 'Wikipedia dates the fighting 9–10 March 1814 at the town of Laon and calls the defenders a Prusso-Russian force under Blücher. It says that after Craonne Napoleon took the bulk of his forces northeastwards towards Laon, and that Blücher had retreated to the town. The 1911 Napoleonic Campaigns article, after 1 January 1814, has Napoleon strike the advance guard at Craonne on 7 March and drive it back upon Laon, where a battle took place on the 9th and Napoleon was defeated. The 10 March day is not in the 1911 article, so the day used is 9 March. Bernadotte is named in the 1911 concentration at Laon and is not given a life. Marmont is named on the Wikipedia page and not as a commander of this battle in the 1911 article. Strengths differ and are omitted. Napoleon already has a life.',
  mapNote: 'From Craonne, fought on 7 March 1814, Napoleon’s army went on to Laon, where Blücher’s force defeated him on 9 March.',
  levels: {
    primary: {
      cause: 'After the fight at Craonne, Napoleon took the French army on to Laon, where Blücher stood with Russians and Prussians.',
      what: 'On 9 March 1814 the French attacked at Laon, and Blücher’s army defeated Napoleon there.',
      consequence: 'Laon remained in Blücher’s hands, and the French attack Napoleon had brought there on 9 March 1814 had failed.',
    },
    secondary: {
      cause: 'The action at Craonne was followed by a further march. Napoleon took the mass of his French troops on from that village toward the town of Laon. Blücher had already drawn his Russians and Prussians into Laon and stood there to receive the approach. The movement was the army’s own road from one fight to the next, not a wander of foragers. Laon was the place chosen for the second trial.',
      what: 'On 9 March 1814 French columns attacked the allied position in the town. Blücher’s army met that attack and beat it. Napoleon did not carry Laon. The day’s firing is the French assault and the repulse Blücher’s men gave it. When that assault ended, the town was still the ground Blücher’s army held.',
      consequence: 'Because the assault failed, Laon stayed with Blücher. Napoleon’s army had come from Craonne and had been defeated at the town. The allied host was not scattered by anything done on 9 March 1814. The result is Blücher’s defence of Laon and the failure of the French attack which had followed the earlier fight at Craonne.',
    },
    university: {
      cause: 'Two stages of the same March week belong together. At Craonne the French had already struck an allied advance guard. Napoleon then shifted the weight of his field force northeastwards, making for the hill town where Blücher’s Russians and Prussians had gathered. Blücher’s own retirement into that town, and the French advance upon it, are the same direction of travel. The cause of the battle at Laon is that continuation, not a fresh war begun in another province.',
      what: 'The town fight opened on 9 March 1814. French formations went against the position Blücher held at Laon, and the allied army threw the attack off. Napoleon was defeated on that ground. Particular hours of fog, and any count of cannon, are omitted. What remains is a failed French assault in the town, delivered by the army which had come on from Craonne, and received by the Russians and Prussians under Blücher.',
      consequence: 'Possession of Laon did not change hands. Blücher’s host kept the town, and the French offensive which had run from Craonne stopped short of taking it. Napoleon left the field beaten rather than as the master of Laon. Later miles toward Paris are another story. The result kept for 9 March 1814 is the allied repulse at Laon and the end of that French push from Craonne.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Laon', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "With Craonne behind him, Napoleon moved the French host to Laon. Blucher waited there with Russians and Prussians.",
    what: "The French struck at Laon. Blucher’s host overcame Napoleon on that ground.",
    consequence: "Laon stayed inside Blucher’s grip. Napoleon’s French blow there came to nothing.",
  },
};

export const blucher: EraFigure = {
  id: 'blucher',
  name: 'Blücher',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'Wikipedia calls him Gebhard von Blücher and Gebhard Leberecht von Blücher, a Prussian field marshal, and places his Prusso-Russian force at Laon after Craonne. The 1911 article names Blücher with Russians and Prussians, and has his force at Laon, where Napoleon was defeated on 9 March 1814 after the fight at Craonne on 7 March. The personal names are not in both, so the life uses Blücher. Napoleon already has a life.',
  story: 'He led Russians and Prussians at Laon after Craonne. On 9 March 1814 his men beat Napoleon’s attack.',
  bio: {
    primary: 'Blücher commanded the Russians and Prussians at Laon, where his army defeated Napoleon on 9 March 1814 after the fight at Craonne.',
    secondary: 'Blücher led the allied army of Russians and Prussians which Napoleon met in March 1814. An advance guard of that army was fought at Craonne on 7 March. Blücher then stood at Laon, and on 9 March his men defeated the French attack Napoleon brought on from Craonne. His part is that command, and the defence of Laon.',
    university: 'Blücher is the allied commander whose Russians and Prussians faced Napoleon at Craonne and at Laon in March 1814. The first of those days, 7 March, was a fight with his advance guard at Craonne. He gathered the army at Laon, and on 9 March the French assault on that town failed. Napoleon was defeated there. The life is Blücher’s conduct of those two days, the guard at Craonne, and the successful stand at Laon.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Laon', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const dennewitz1813Place: EraLine = {
  id: 'dennewitz_1813_place',
  name: 'Großbeeren to Dennewitz',
  from: '1813-08-23',
  to: '1813-09-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'Prussia',
  summary: 'After the French defeat at Großbeeren, Ney joined Oudinot, and on 6 September 1813 Prussian troops beat that army at Dennewitz.',
  waypoints: [
    { name: 'Großbeeren', lat: 52.3540888, lng: 13.3077540 },
    { name: 'Dennewitz', lat: 51.9697007, lng: 13.0112308 },
  ],
  sources: dennewitz1813.sources,
};

export const dennewitz1813Links: EraLink[] = [
  { lineId: 'dennewitz_1813_place', eventId: 'dennewitz_1813', at: 0 },
  { lineId: 'dennewitz_1813_place', eventId: 'dennewitz_1813', at: 1 },
];

export const craonne1814Place: EraLine = {
  id: 'craonne_1814_place',
  name: 'Craonne and Laon',
  from: '1814-03-07',
  to: '1814-03-07',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 7 March 1814 Napoleon’s French army fought the advance guard of Blücher’s Russians and Prussians at Craonne, south-east of Laon.',
  waypoints: [
    { name: 'Craonne', lat: 49.4393721, lng: 3.7872093 },
    { name: 'Laon', lat: 49.5646650, lng: 3.6206860 },
  ],
  sources: craonne1814.sources,
};

export const craonne1814Links: EraLink[] = [
  { lineId: 'craonne_1814_place', eventId: 'craonne_1814', at: 0 },
  { lineId: 'craonne_1814_place', eventId: 'craonne_1814', at: 1 },
];

export const craonneLaon1814: EraLine = {
  id: 'craonne_laon_1814',
  name: 'Craonne and Laon',
  from: '1814-03-07',
  to: '1814-03-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After the fight at Craonne on 7 March 1814, Napoleon’s army went on to Laon, where Blücher’s force defeated him on 9 March.',
  waypoints: [
    { name: 'Craonne', lat: 49.4393721, lng: 3.7872093 },
    { name: 'Laon', lat: 49.5646650, lng: 3.6206860 },
  ],
  sources: laon1814.sources,
};

export const laon1814Links: EraLink[] = [
  { lineId: 'craonne_laon_1814', eventId: 'laon_1814', at: 0 },
  { lineId: 'craonne_laon_1814', eventId: 'laon_1814', at: 1 },
];

export const mormant1814: EraEvent = {
  id: 'mormant_1814',
  date: '1814-02-17',
  precision: 'day',
  title: 'Battle of Mormant',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'schwarzenberg'],
  note: 'Wikipedia dates the battle 17 February 1814 near the town of Mormant and names a Russian division under Count Peter Petrovich Pahlen, with a French victory. The 1911 Napoleonic Campaigns article, in the campaign after 1 January 1814, says Napoleon inflicted heavy punishment at Mormant on the 17th of February, on the army of Schwarzenberg, and then at Montereau on the 18th. Pahlen is not in the 1911 article, so he is omitted. Méry on the 21st is in the 1911 article and is not a stage of this fight. Strengths differ and are omitted. Napoleon and Schwarzenberg already have lives.',
  mapNote: 'Mormant, where Napoleon’s French army struck Schwarzenberg’s force on 17 February 1814.',
  levels: {
    primary: {
      cause: 'Napoleon led the French army against the force Schwarzenberg had posted near the town of Mormant.',
      what: 'On 17 February 1814 the French struck that force at Mormant and cleared it off the ground it held.',
      consequence: 'Schwarzenberg’s force no longer kept Mormant, and the French held the town after the fight of 17 February 1814.',
    },
    secondary: {
      cause: 'In the opening weeks of 1814 an allied host under Schwarzenberg still lay across the roads the French needed. A portion of that host was gathered beside Mormant. Napoleon elected to throw his marching columns onto that portion rather than slip past and leave an enemy sitting on the flank. The meeting followed from that choice. It was a prepared collision at a village, not a muddle of patrols that had lost their way in the dark.',
      what: 'Fighting came on 17 February 1814. French soldiers were sent against the men posted at Mormant, and the onset pushed those men off the spot they had taken. Schwarzenberg’s detachment did not keep the village through the day. No battery is timed here, and no roll of the wounded is stored. The course of the date is the French onset and the withdrawal of that detachment from Mormant.',
      consequence: 'Once the detachment had left, Mormant was no longer an allied post. The French army had made the onset and had cleared that village. Schwarzenberg’s main host was not destroyed on the spot, so the success stopped at the body he had placed there. A later fight at another town is not this result. What 17 February 1814 settled is the French success against that body at Mormant.',
    },
    university: {
      cause: 'Winter operations in 1814 set Schwarzenberg’s mixed host across the French line of march near a small settlement. That host had placed an advance body at Mormant. Napoleon, at the head of his own troops, elected to strike the body where it stood instead of filing past and leaving an enemy party on the flank. The engagement grew from that election. It did not grow from a courier’s mistake or from a quarrel in a distant province. The cause retained is the decision to fight the body at Mormant.',
      what: 'The business on 17 February 1814 was an assault by French formations on the allied party occupying Mormant. Pressure from that assault shifted the party off the ground. Schwarzenberg remained the commander of the army to which the party belonged, while the men actually posted in the settlement could not stay. Hours of particular batteries are omitted. The action preserved is a one-day assault at Mormant that ended with the advance body gone from the place it had held.',
      consequence: 'Clearing Mormant did not dissolve Schwarzenberg’s army. The body which had occupied the settlement was the group removed, and the French were the side which had removed it. Further resistance by the same allied host, at a town farther along the road, belongs to another day and is not folded into this result. No common tally of the dead is repeated. The consequence of 17 February 1814 is a French success limited to the body at Mormant, and the settlement left empty of that body.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mormant', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Napoleon headed French fighters toward Schwarzenberg’s band near Mormant. That band had been posted there.",
    what: "The French struck that band at Mormant. They swept it off the spot it gripped.",
    consequence: "Schwarzenberg’s band lost Mormant. The French were masters of the town after the clash.",
  },
};

export const montereau1814: EraEvent = {
  id: 'montereau_1814',
  date: '1814-02-18',
  precision: 'day',
  title: 'Battle of Montereau',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'schwarzenberg'],
  note: 'Wikipedia dates the battle 18 February 1814 and names an Imperial French army led by Napoleon against a corps of Austrians and Württembergers under the Crown Prince of Württemberg, at Montereau-Fault-Yonne. The 1911 Napoleonic Campaigns article says that on the 18th of February, after Mormant on the 17th, Napoleon inflicted heavy punishment at Montereau, upon Schwarzenberg’s army. The Crown Prince, the Württembergers, and the longer place-name are not in that article, so they are omitted. Méry on the 21st is named only in the 1911 article. The longer name of the town is not used. Strengths differ and are omitted. Napoleon and Schwarzenberg already have lives.',
  mapNote: 'Montereau, where Napoleon’s French army fought Schwarzenberg’s force on 18 February 1814, the day after Mormant.',
  levels: {
    primary: {
      cause: 'After Mormant, Napoleon brought the French army on to Montereau, where a force of Schwarzenberg’s army still stood.',
      what: 'On 18 February 1814 the French fought that force at Montereau and took the town out of its hands.',
      consequence: 'Montereau did not stay with Schwarzenberg’s force, and the French success of 18 February 1814 left them holding the town.',
    },
    secondary: {
      cause: 'The punishment at Mormant on 17 February was followed at once by another trial. Napoleon carried the mass of his French troops on to Montereau, where part of Schwarzenberg’s army was still posted to meet him. He chose that town for the next blow rather than let the hostile body keep a crossing in his path. The movement was the army’s own road from one fight to the next, not a wander of foragers.',
      what: 'On 18 February 1814 French columns were thrown at the position in Montereau. The men holding the town for Schwarzenberg could not keep it. Napoleon’s soldiers took the place. The day’s work is that onset and the loss of the town by the force which had been left there. When the onset ended, Montereau was in French hands.',
      consequence: 'Because the onset succeeded, Montereau stayed with the French. Schwarzenberg’s force had been met there and had been pushed off the ground. The allied host was not scattered by anything done on that single date. The result is a French success at Montereau on 18 February 1814, the day after the fight at Mormant, and the town no longer held by the body which had stood there.',
    },
    university: {
      cause: 'Two stages of the same February week belong together. At Mormant the French had already struck an allied body. Napoleon then shifted the weight of his field force onward, making for the town where a further part of Schwarzenberg’s army remained. The earlier blow and the advance upon Montereau are the same direction of travel. The cause of the fight at Montereau is that continuation, not a fresh war begun in another province.',
      what: 'The town fight opened on 18 February 1814. French formations went against the position held at Montereau, and the body posted there could not throw the onset off. Napoleon’s men took the town. Particular hours of a single battery, and any count of cannon, are omitted. What remains is a French success in the town, delivered by the army which had come on from Mormant, and received by the force Schwarzenberg still had at Montereau.',
      consequence: 'Possession of Montereau changed hands. The French kept the town, and the allied party which had stood there did not. Schwarzenberg’s wider army was not dissolved by the loss of that one place. Later miles towards a distant fortress are another story. The result kept for 18 February 1814 is the French success at Montereau and the end of the stand which had followed the fight at Mormant.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Montereau', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Once Mormant was won, Napoleon pushed the French host to Montereau. A slice of Schwarzenberg’s host waited on.",
    what: "The French clashed with that band at Montereau. They prised the town from its grip.",
    consequence: "Montereau did not remain with Schwarzenberg. The French success left them gripping the town.",
  },
};

export const paris1814: EraEvent = {
  id: 'paris_1814',
  date: '1814-03-31',
  precision: 'day',
  title: 'Battle of Paris',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['marmont', 'mortier'],
  note: 'Wikipedia dates fighting in the eastern suburbs of Paris on 30 March 1814, a ceasefire agreed by Auguste de Marmont and Édouard Mortier that afternoon, and the French evacuation of Paris on 31 March. The 1911 Napoleonic Campaigns article says Marmont and Mortier took a position on Montmartre and gave way on the 31st of March, while Napoleon was hurrying towards Fontainebleau. The 30 March fighting is not in the 1911 article, so the day used is 31 March. Édouard is printed on the Wikipedia page and not in the 1911 article. Marmont already has a life. The Russian tsar and the Prussian king are named at the evacuation on the Wikipedia page and not in the 1911 sentence, so they are omitted. Strengths differ and are omitted.',
  mapNote: 'Paris, where Marmont and Mortier gave up the French defence on 31 March 1814.',
  levels: {
    primary: {
      cause: 'Marmont and Mortier gathered the French troops they could and stood at Paris as the allies came up to the city.',
      what: 'On 31 March 1814 the two marshals gave up the defence, and the French left Paris.',
      consequence: 'Paris was no longer a French-held city after 31 March 1814, and the stand Marmont and Mortier had made was finished.',
    },
    secondary: {
      cause: 'By late March 1814 the allied armies were marching on the capital. Marmont and Mortier were the marshals who gathered what French troops they could and took a position to oppose that approach. The defence was the stand those two men offered at Paris, not a field battle begun on an open road far from the walls.',
      what: 'On 31 March 1814 Marmont and Mortier gave way. The French evacuated the capital under the arrangement made with the allied leaders. The city passed out of French keeping on that day. No street-by-street list is repeated here. The course of the date is the giving up of the defence and the departure of the French from Paris.',
      consequence: 'Once the marshals had given way, Paris remained in allied hands. Marmont and Mortier had been the French commanders of the stand, and that stand was over. The result of 31 March 1814 is the end of the French defence of Paris and the allies’ possession of the capital.',
    },
    university: {
      cause: 'The campaign of 1814 brought the allied armies up to the capital after the fighting farther east. Marmont and Mortier collected the soldiers they could still rally and posted them to resist at Paris, including a position on the heights of Montmartre. The two marshals, not Napoleon, conducted that last stand. The cause of the loss of the city is the arrival of the allies and the decision of those two marshals to stop the fight.',
      what: 'On 31 March 1814 further resistance was given up. Marmont and Mortier yielded, and the French left Paris. The evacuation followed the terms reached with the allied commanders. Hours of any single battery on the heights, and any count of guns, are omitted. What remains is the collapse of the defence those marshals had offered, and the departure of French troops from the capital on that day.',
      consequence: 'The capital did not stay French. Allied forces held Paris after the marshals gave way, and the defence Mortier had shared with Marmont was finished. A later abdication, and any council in a palace downriver, belong to another day. Those later acts are not this result. The consequence of 31 March 1814 is the allied occupation of Paris and the end of the stand Marmont and Mortier had made there.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Paris_(1814)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
  story: {
    cause: "Marmont and Mortier scraped together the French fighters they could find. They waited at Paris while the allies drew near.",
    what: "The two marshals abandoned the protective line. The French quit Paris.",
    consequence: "Paris was no longer a city the French held. The effort by Marmont and Mortier was over.",
  },
};

export const mortier: EraFigure = {
  id: 'mortier',
  name: 'Mortier',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia calls him Édouard Mortier and places him with Auguste de Marmont at the ceasefire in Paris. The 1911 article names Mortier with Marmont on Montmartre, where they gave way on 31 March 1814. Édouard is not in both, so the life uses Mortier. Marmont already has a life.',
  bio: {
    primary: 'Mortier, with Marmont, gave up the defence of Paris on 31 March 1814 when the allies came against the city.',
    secondary: 'Mortier was one of the two French marshals who tried to hold Paris in March 1814. With Marmont he posted the troops they could gather, including a position on Montmartre, and on 31 March the two of them gave way. The French then left the capital. His part is that command, and the decision to stop the defence.',
    university: 'Mortier is the French marshal who, beside Marmont, faced the allied approach to Paris at the end of March 1814. The two of them rallied what soldiers they could and stood against the allies, with a post on the Montmartre heights. On 31 March they gave way, and the French evacuated the city. Marmont’s own life is already told from another battle, so it is not repeated here. What remains is Mortier’s share in the last defence of Paris and in the giving up of that defence on 31 March 1814.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Paris_(1814)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const mormant1814Place: EraLine = {
  id: 'mormant_1814_place',
  name: 'Mormant to Montereau',
  from: '1814-02-17',
  to: '1814-02-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 17 February 1814 Napoleon’s army struck the allied force at Mormant, and the next day the French fought at Montereau.',
  waypoints: [
    { name: 'Mormant', lat: 48.6066366, lng: 2.8904431 },
    { name: 'Montereau', lat: 48.3849647, lng: 2.9557006 },
  ],
  sources: mormant1814.sources,
};

export const mormant1814Links: EraLink[] = [
  { lineId: 'mormant_1814_place', eventId: 'mormant_1814', at: 0 },
  { lineId: 'mormant_1814_place', eventId: 'mormant_1814', at: 1 },
];

export const paris1814Place: EraLine = {
  id: 'paris_1814_place',
  name: 'Paris to Fontainebleau',
  from: '1814-03-31',
  to: '1814-03-31',
  domain: 'land',
  routeKind: 'march',
  mover: 'Austria',
  summary: 'On 31 March 1814 the defence of Paris was given up, and Napoleon’s abdication was signed at Fontainebleau.',
  waypoints: [
    { name: 'Paris', lat: 48.8534951, lng: 2.3483915 },
    { name: 'Fontainebleau', lat: 48.4049375, lng: 2.7015872 },
  ],
  sources: paris1814.sources,
};

export const paris1814Links: EraLink[] = [
  { lineId: 'paris_1814_place', eventId: 'paris_1814', at: 0 },
  { lineId: 'paris_1814_place', eventId: 'paris_1814', at: 1 },
];

export const kulm1813: EraEvent = {
  id: 'kulm_1813',
  date: '1813-08-29',
  precision: 'day',
  title: 'Battle of Kulm',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Russia', 'Austria'],
  figures: ['vandamme'],
  note: 'Wikipedia dates the fighting 29–30 August 1813 near the town of Kulm, which it equates with Chlumec in northern Bohemia, and names General Dominique Vandamme. The 1911 Napoleonic Campaigns article, after the allied defeat at Dresden by noon on the 27th of August, says Vandamme issued from the mountains with a single unsupported corps, threw himself across the allies’ line of retreat near Kulm, and was overwhelmed on the 29th. Chlumec, Priesten, and the fighting on the 30th are not in the 1911 article, so the day used is 29 August and no modern name is adopted. Ostermann-Tolstoy, Kleist, and Barclay are not in the 1911 sentence. Strengths differ and are omitted. Dominique is printed on the Wikipedia page only, so the life uses Vandamme.',
  mapNote: 'Kulm, where Vandamme’s unsupported French corps was overwhelmed on 29 August 1813 while trying to cut the allied retreat from Dresden.',
  story: {
    cause: 'Vandamme led a French corps across the allied retreat near Kulm.',
    what: 'On 29 August 1813 that corps was overwhelmed beside the town.',
    consequence: 'The corps was lost, and the allied retreat was not cut.',
  },
  levels: {
    primary: {
      cause: 'Vandamme brought one unsupported French corps out of the hills and set it across the path of the army falling back from Dresden, close to Kulm.',
      what: 'On 29 August 1813 the numbers against that corps were too great, and it was overwhelmed near Kulm.',
      consequence: 'The French body Vandamme had led did not sever the withdrawal, and the corps itself was finished as a fighting force.',
    },
    secondary: {
      cause: 'Dresden had already gone against the allies, and their columns were still retiring through the hill country when a lone French corps came out on their flank. Vandamme commanded that corps. No second French body was with him. He chose to lay the corps across the road those columns needed, close to the town of Kulm, rather than let the retirement run on. The stroke was meant to trap a beaten army on its way out of the mountains.',
      what: 'The trial came on 29 August 1813. Vandamme’s soldiers struck the retiring columns near Kulm and for a time stood in their path. The weight of men against the single corps was too heavy. The French were overwhelmed on that ground and could not keep the road closed. What the date holds is the failure of that stand, not a second day’s fighting farther along the hills.',
      consequence: 'Once the corps had been overwhelmed, the retirement it had tried to block went on. Kulm did not become the place where the allied columns were captured or scattered. Vandamme’s command ended in the loss of the body he had brought out of the mountains alone. The wider war continued, and the check at Kulm is the result kept for 29 August 1813.',
    },
    university: {
      cause: 'The allied reverse outside Dresden left their troops streaming back into the hills, and the French pursuit was not a single mass at their heels. Vandamme was sent forward with one corps and without the rest of the army in hand. From that unsupported position he pushed out of the mountains and planted himself on the road the retiring columns still had to use. Kulm was the town beside that attempt. Cutting the withdrawal, rather than waiting for a set battle on a plain, is the choice that brought on the action.',
      what: 'On 29 August 1813 the corps met the mass of the retirement near Kulm and could not hold. Vandamme’s men were overwhelmed by the numbers gathered against a single body. The road he had tried to seal was opened again by that collapse. Hours of any one battery, and the name of a village off to the side, are left out. The course preserved is a one-day disaster for the unsupported corps at Kulm.',
      consequence: 'The allied columns were not bagged. They got past the point where Vandamme had stood, and the corps that had tried to stop them was itself destroyed as a field force. Kulm therefore counts as a sharp reverse for the pursuit, not as the end of the campaign that had just seen a French success at Dresden. No common tally of prisoners is stored. The consequence of 29 August 1813 is the loss of Vandamme’s corps and the survival of the retreat it had hoped to cut.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kulm', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const vandamme: EraFigure = {
  id: 'vandamme',
  name: 'Vandamme',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia calls him General Dominique Vandamme and places his corps at Kulm on 29 August 1813. The 1911 article names Vandamme, with a single unsupported corps, overwhelmed near Kulm on the 29th after the 27th of August at Dresden. Dominique is not in both, so the life uses Vandamme.',
  bio: {
    primary: 'Vandamme led the unsupported French corps that was overwhelmed near Kulm on 29 August 1813 while trying to cut the allied retreat.',
    secondary: 'Vandamme commanded the single French corps sent out of the mountains after Dresden. On 29 August 1813 he threw that corps across the allied line of retreat near Kulm. The numbers against him were too great, and the corps was overwhelmed. His part is that unsupported command and the loss of the body he had placed on the road.',
    university: 'Vandamme is the French general who, with one corps and without the rest of the army beside him, tried to block the allied retirement near Kulm. He came out of the hills onto their flank and stood on the road they still needed. On 29 August 1813 that stand was overwhelmed. The retreat he had hoped to cut went on, and the corps he commanded was lost. The life attached to his name is that attempt and its failure on the 29th.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kulm', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const montmirail1814: EraEvent = {
  id: 'montmirail_1814',
  date: '1814-02',
  precision: 'month',
  title: 'Battle of Montmirail',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Russia'],
  figures: ['napoleon_bonaparte', 'sacken'],
  note: 'Wikipedia dates the battle 11 February 1814 near Montmirail and names Fabian Wilhelm von Osten-Sacken, also called Sacken, with Ludwig Yorck von Wartenburg. The 1911 Napoleonic Campaigns article, in the operations that open on the 4th of February 1814 and continue to Mormant on the 17th, says Napoleon defeated Sacken at Montmirail, York at Champ Aubert, and Blücher at Étoges, in three successive days. The 11th is not printed in the 1911 article, so the card keeps February 1814. York is placed at Champ Aubert on that page, not at Montmirail, so no Prussian life is added. Osten-Sacken’s forenames are not in the 1911 article. Strengths differ and are omitted. Napoleon already has a life.',
  mapNote: 'Montmirail, in the Marne valley, where Napoleon defeated Sacken in February 1814.',
  story: {
    cause: 'Napoleon brought the French army against Sacken at Montmirail.',
    what: 'In February 1814 the French defeated Sacken’s corps in the town.',
    consequence: 'Sacken did not keep Montmirail, and his corps fell back.',
  },
  levels: {
    primary: {
      cause: 'In February 1814 Napoleon turned the French army onto Sacken, whose corps was posted at Montmirail in the Marne valley.',
      what: 'The French defeated Sacken at Montmirail and drove his soldiers off the ground they had held.',
      consequence: 'Montmirail did not stay with Sacken, and the corps he had commanded there was pushed back.',
    },
    secondary: {
      cause: 'Blücher’s columns were scattered along the Marne for shelter when Napoleon marched to strike them one at a time. Sacken’s corps was the body posted at Montmirail. The emperor chose that town for the blow rather than leave an enemy sitting on the road. The meeting followed from that choice in February 1814. It was a prepared onset against a separated corps, not a muddle of patrols.',
      what: 'French soldiers, Napoleon at their head, were sent against the men Sacken had at Montmirail. The attack pushed those men off the place they had taken. Sacken’s corps did not keep the town through the fight. No battery is timed, and no roll of the wounded is stored. The course of the month is the French onset and the withdrawal of that corps from Montmirail.',
      consequence: 'After the onset, Montmirail was no longer Sacken’s post. The French army had cleared the town. Blücher’s wider host was not dissolved by the loss of this one corps, so the success stopped at the body which had been standing there. A later fight at another village is not this result. What February 1814 settled at Montmirail is the French defeat of Sacken.',
    },
    university: {
      cause: 'Winter roads and a scattered enemy gave Napoleon a chance to hit isolated corps before they could reunite. Along the Marne, Sacken was the commander whose men lay at Montmirail. The French main body was turned against that town in February 1814, while other hostile parties stood at neighbouring places. Striking Sacken where he was, instead of slipping past, is the decision that produced the battle.',
      what: 'The business at Montmirail was an assault by French formations on the corps occupying the town. Pressure from that assault shifted Sacken’s men off the ground. Napoleon remained the commander of the onset. Particular hours of a single battery are omitted. The action preserved is a French success in the town, delivered against the corps Sacken had posted there during that February.',
      consequence: 'Clearing Montmirail did not scatter every column Blücher still had in the valley. The corps which had occupied the town was the group removed, and the French were the side which had removed it. Further resistance by other parties, at villages named only beside this fight, belongs to those other days. The consequence kept for February 1814 is Sacken’s defeat at Montmirail and the town left empty of his corps.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Montmirail', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const sacken: EraFigure = {
  id: 'sacken',
  name: 'Sacken',
  role: 'commander',
  country: 'Russia',
  allegiance: 'Russia',
  note: 'Wikipedia names him Fabian Wilhelm von Osten-Sacken and also Sacken, and says French troops defeated Sacken’s Russian soldiers near Montmirail on 11 February 1814. The 1911 article says Napoleon defeated Sacken at Montmirail in the February fighting. The forenames and the form Osten-Sacken are not in the 1911 article, so the life uses Sacken. Napoleon already has a life.',
  bio: {
    primary: 'Sacken commanded the corps that Napoleon defeated at Montmirail in February 1814.',
    secondary: 'Sacken was the commander whose corps stood at Montmirail when Napoleon brought the French army against it in February 1814. The French defeated that corps and drove it off the town. His part is the command of the body which lost Montmirail.',
    university: 'Sacken is the general who had his corps at Montmirail in the Marne valley when the French main body arrived in February 1814. Napoleon attacked that post and defeated the men Sacken had placed there. The town did not remain in his hands. The work attached to his name is that command and the loss of Montmirail in the February fighting.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Montmirail', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const montmirail1814Place: EraLine = {
  id: 'montmirail_1814_place',
  name: 'Sézanne to Montmirail',
  from: '1814-02',
  to: '1814-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In February 1814 Napoleon’s French army marched from Sézanne to Montmirail and defeated Sacken in the Marne valley.',
  waypoints: [
    { name: 'Sézanne', lat: 48.7240897, lng: 3.7223381 },
    { name: 'Montmirail', lat: 48.8708848, lng: 3.5381991 },
  ],
  sources: montmirail1814.sources,
};

export const montmirail1814Links: EraLink[] = [
  { lineId: 'montmirail_1814_place', eventId: 'montmirail_1814', at: 0 },
  { lineId: 'montmirail_1814_place', eventId: 'montmirail_1814', at: 1 },
];

export const grossbeeren1813: EraEvent = {
  id: 'grossbeeren_1813',
  date: '1813-08',
  precision: 'month',
  title: 'Battle of Großbeeren',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France'],
  figures: ['oudinot'],
  note: 'Wikipedia dates the battle 23 August 1813 at Großbeeren, south of Berlin, and names Marshal Nicolas Oudinot among the French commanders in a French defeat. The 1911 Napoleonic Campaigns article, in the same passage as the allied defeat at Dresden on the 27th of August and Vandamme’s disaster at Kulm on the 29th, says news then arrived that Oudinot had been severely defeated at Grossbeeren near Berlin. The 23rd is not printed in the 1911 article, so the card keeps August 1813. The 1911 spelling is Grossbeeren. Bülow, Reynier, Blankenfelde, and Sputendorf are not in that article. Strengths differ and are omitted. Oudinot already has a life.',
  mapNote: 'Großbeeren, south of Berlin, where Oudinot’s French army was severely defeated in August 1813.',
  story: {
    cause: 'Oudinot led his French army up to Großbeeren near Berlin.',
    what: 'In August 1813 that army was severely defeated near the city.',
    consequence: 'The French advance on Berlin failed at Großbeeren.',
  },
  levels: {
    primary: {
      cause: 'Oudinot commanded a French army that came to Großbeeren, south of Berlin, during the August campaign of 1813.',
      what: 'In August 1813 the French were severely defeated at Großbeeren, and the push toward Berlin stopped there.',
      consequence: 'Oudinot’s army did not take Berlin, and the defeat at Großbeeren left that advance broken.',
    },
    secondary: {
      cause: 'In the late summer of 1813 a French force under Oudinot was committed to an advance that pointed at Berlin. The ground where that advance was brought to battle was Großbeeren, a village south of the city. He did not slip past the position. The collision was a set fight on the road to the capital, not a brush between foraging parties. August is the month both records give for the defeat.',
      what: 'Oudinot’s men were severely beaten at Großbeeren. The French did not break through toward Berlin. Rain and marsh ground south of the city belong to the longer telling of the day and are not required to name the result. No gun tally is copied. The course kept for August 1813 is the severe defeat of the army Oudinot had led to Großbeeren.',
      consequence: 'Berlin was not taken. The defeat left Oudinot’s advance short of the city and the French force beaten at the village. Later fighting at Dennewitz is another action. What August 1813 settled at Großbeeren is the failure of that push and the severe defeat of the army which had tried it.',
    },
    university: {
      cause: 'After the spring truce, French columns were again sent north, and Oudinot was the marshal given an offensive aimed at Berlin. Großbeeren lay south of that city, on the ground where the advance was met. He came up to a waiting battle rather than to an empty road. The cause of the action is that offensive and the decision to fight it out at the village in August 1813.',
      what: 'The engagement at Großbeeren ended in a severe French defeat. Oudinot’s army did not pass the village and did not enter Berlin. Particular corps on the other side, and the hour any battery opened, are omitted. Illness and bad going are colour around the same failure, not a second result. The action preserved is the August defeat of the force Oudinot had brought to Großbeeren.',
      consequence: 'The capital stayed out of French hands. Oudinot’s offensive stopped at a village defeat south of Berlin, and the army he commanded was the body that was beaten. A later battle farther from the city is not folded into this result. No common count of the missing is repeated. The consequence of August 1813 is the severe defeat at Großbeeren and the broken advance on Berlin.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gro%C3%9Fbeeren', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const grossbeeren1813Place: EraLine = {
  id: 'grossbeeren_1813_place',
  name: 'Großbeeren and Berlin',
  from: '1813-08',
  to: '1813-08',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'In August 1813 Oudinot’s French army was severely defeated at Großbeeren, south of Berlin.',
  waypoints: [
    { name: 'Großbeeren', lat: 52.3540888, lng: 13.3077540 },
    { name: 'Berlin', lat: 52.5173885, lng: 13.3951309 },
  ],
  sources: grossbeeren1813.sources,
};

export const grossbeeren1813Links: EraLink[] = [
  { lineId: 'grossbeeren_1813_place', eventId: 'grossbeeren_1813', at: 0 },
  { lineId: 'grossbeeren_1813_place', eventId: 'grossbeeren_1813', at: 1 },
];

export const elchingen1805: EraEvent = {
  id: 'elchingen_1805',
  date: '1805-10-14',
  precision: 'day',
  title: 'Battle of Elchingen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Austria'],
  figures: ['mack'],
  note: 'Wikipedia dates the battle 14 October 1805 at Elchingen in Bavaria and names Michel Ney and Johann Sigismund Riesch, with the defeat leading to the investment of Mack’s army in Ulm. It also says Ney’s 6th Light captured the Elchingen Abbey and all of Ober-Elchingen except a brickworks. The 1911 Napoleonic Campaigns article, in the campaign of 1805, says that on the morning of the 14th of October the armies met at the bridge of Elchingen, that the French crossed, and that the defeat sealed the fate of the Austrians, though Mack was still determined to endure a siege. Napoleon & Empire places the Austrian corps on the hills around Unter-Elchingen, Ober-Elchingen and its convent. The year is the campaign heading, not repeated beside the bridge, and the card keeps 14 October 1805. Ney, Riesch, Bavaria, and Ulm are not in the 1911 sentences on this fight, so they are not used above. The ruined beams of the bridge are in the 1911 article only. Mack already has a life.',
  mapNote: 'Ober-Elchingen, the Bavarian village where French troops took the abbey on 14 October 1805 and sealed the fate of Mack’s army.',
  story: {
    cause: 'French soldiers met the Austrian army at Elchingen.',
    what: 'On 14 October 1805 the French defeated the men they found there.',
    consequence: 'That defeat sealed the fate of Mack’s army.',
  },
  levels: {
    primary: {
      cause: 'Mack’s host was still in motion when the opposing soldiers ran into it at the same town on that October morning.',
      what: 'The attackers carried the ground and beat the defenders who had been standing there.',
      consequence: 'After the clash the Austrian command could no longer march its men clear of the trap.',
    },
    secondary: {
      cause: 'Mack still had an Austrian host in the field when the French came up to Elchingen. On the morning of 14 October 1805 the two sides, each resuming a forward move, ran into one another at that place. Neither was sitting out a siege when contact came. The collision was a meeting of armies on the move, and Mack was the Austrian commander whose fortunes the day would seal.',
      what: 'French troops forced the fight at Elchingen and defeated the Austrians engaged there. The defenders could not hold the ground once the attackers were upon them. Only part of the wider host needed to be beaten for the day to turn. No roll of the wounded is stored. The course of 14 October 1805 is that French success against the Austrians at Elchingen.',
      consequence: 'The defeat sealed the Austrians. Mack, still hoping to endure a siege, was left with an army that had been closed in. Elchingen did not remain a door through which that host could march out. Talks about laying down arms belong to later days. What 14 October 1805 settled is the French victory at Elchingen and the sealing of Mack’s army.',
    },
    university: {
      cause: 'The campaign of 1805 had both armies moving again when they met at Elchingen. Mack commanded the Austrian side of that campaign. The French were the troops who brought on the contact on the morning of 14 October. The place was not chosen as a fortress to invest that morning. It was where two advances collided. The decision that produced the action is that renewed forward movement onto the same ground.',
      what: 'Combat on 14 October 1805 ended with the French in possession of the field at Elchingen and the engaged Austrians beaten. Mack’s wider host felt the result at once, because a defeat there closed the chance of keeping the army free. Particular officers of the corps engaged, and any count of guns, are omitted. The action preserved is a French victory over the Austrians at Elchingen on that morning.',
      consequence: 'A beaten force at Elchingen did not by itself write a capitulation. It did seal the army Mack still had in hand. He was left determined to stand a siege, with his men closed round and no open road for a clean march out. Later negotiations sit beyond the morning. The consequence kept for 14 October 1805 is the French hold on Elchingen and the sealing of that Austrian army.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Elchingen', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://www.napoleon-empire.org/en/battles/elchingen.php', publisher: 'Napoleon & Empire' },
  ],
};

export const elchingen1805Place: EraLine = {
  id: 'elchingen_1805_place',
  name: 'Ober-Elchingen to Ulm',
  from: '1805-10-14',
  to: '1805-10-14',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 14 October 1805 Ney’s corps fought at Ober-Elchingen and drove Austrian troops west toward Ulm, where Mack’s army was sealed in.',
  waypoints: [
    { name: 'Ober-Elchingen', lat: 48.4498080, lng: 10.0801168 },
    { name: 'Ulm', lat: 48.3984968, lng: 9.9912458 },
  ],
  sources: elchingen1805.sources,
};

export const elchingen1805Links: EraLink[] = [
  { lineId: 'elchingen_1805_place', eventId: 'elchingen_1805', at: 0 },
  { lineId: 'elchingen_1805_place', eventId: 'elchingen_1805', at: 1 },
];

export const pultusk1806: EraEvent = {
  id: 'pultusk_1806',
  date: '1806-12',
  precision: 'month',
  title: 'Battle of Pultusk',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['France', 'Russia'],
  figures: ['bennigsen'],
  note: 'Wikipedia dates the battle 26 December 1806 near Pultusk, which it also spells Pułtusk, and names Levin von Benningsen, also Bennigsen, under heavy French attacks by Jean Lannes, before the Russians retired the next day. The 1911 Napoleonic Campaigns article, after Jena in 1806 and before the February 1807 campaign of Eylau, says operations commenced on the 23rd of December, that Bennigsen’s body stood about Pultusk, and that after a stubborn rearguard action at Pultusk the Russians succeeded in retreating. The 26th is not in the 1911 article and the 23rd is the opening of operations rather than a shared battle day, so the card keeps December 1806. Lannes, the spelling Benningsen, and the towns Plock, Prassnitz, Soldau, and Golymin are not used above. Strengths differ and are omitted. Bennigsen already has a life.',
  mapNote: 'Pułtusk, called Pultusk in 1806, where French attacks met Bennigsen’s Russians in December and the Russians then retreated.',
  story: {
    cause: 'Bennigsen’s Russians stood at Pultusk as the French came on.',
    what: 'In December 1806 the French attacked them at the town.',
    consequence: 'The Russians retreated, and the French went into winter quarters.',
  },
  levels: {
    primary: {
      cause: 'In December 1806 French columns were sent against Russian troops posted at Pultusk, where Bennigsen commanded one of the bodies in their path.',
      what: 'The French attacks fell on those Russians at the town, and the fighting did not keep them fixed in place.',
      consequence: 'Bennigsen’s men retreated clear of the columns, and the French afterwards took up winter quarters.',
    },
    secondary: {
      cause: 'Russian troops were forward in the winter of 1806, and one body under Bennigsen held ground about Pultusk. The French set columns in motion against those posts in December. The march was aimed at the men standing at the town, not at an empty road. Bennigsen was the commander whose soldiers would meet the attack there. Contact followed from that advance.',
      what: 'At Pultusk the French struck hard, and the Russians fought them through the day. The defenders were not pinned to the town. They got away after the attacks, retiring clear of the columns that had come against them. No strength is copied, and no hour of a single gun is stored. The course of December 1806 is that fight at Pultusk and the Russian departure from it.',
      consequence: 'Once the Russians had retreated, Pultusk was no longer the post they held. The French, having lost a grip on the army they had struck, went into winter quarters. Bennigsen’s command survived the month as a force still in the field. Later fighting belongs to another season. What December 1806 settled at Pultusk is a French attack, a Russian retreat, and a winter halt for the army that had attacked.',
    },
    university: {
      cause: 'Late in 1806 the French push into the east found Russian troops still ahead of it. Bennigsen commanded one of those bodies, and Pultusk was among the places where they stood. December brought a French effort to bring that force to battle rather than leave it sitting on the line of communications. The town was the point of contact. The cause of the action is that December advance against the Russians posted at Pultusk.',
      what: 'The engagement itself was a hard fight at the town, with French attacks pressed against Bennigsen’s men. Those men were not held there until they were finished as a body. They retired, and the columns that had struck them did not keep the field as the captors of a trapped army. Names of other villages in the same operations are omitted. The action preserved for December 1806 is the attack at Pultusk and the Russian retirement from that ground.',
      consequence: 'Retirement, not a surrender, closed the December fighting. The Russians were gone from Pultusk, and the French command, no longer in touch with them, put its soldiers into winter quarters. The exhaustion of the marching columns belongs to the colour of that halt, not to a second battle. No common tally of the wounded is repeated. The consequence of December 1806 is the Russian retreat from Pultusk and the French decision to stop for the winter.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pu%C5%82tusk_(1806)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const hanau1813: EraEvent = {
  id: 'hanau_1813',
  date: '1813',
  precision: 'year',
  title: 'Battle of Hanau',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Bavaria'],
  figures: ['napoleon_bonaparte', 'wrede'],
  note: 'Wikipedia dates the battle 30–31 October 1813 at Hanau and names Karl Philipp von Wrede, also Karl von Wrede, at the head of an Austro-Bavarian corps facing Napoleon’s retreat from Leipzig. The 1911 Napoleonic Campaigns article, in the retreat after the Battle of the Nations, says the French found their way barred near Hanau by Wrede, that Napoleon and his army went straight at that force, and that the march afterwards was unmolested, the army reaching Mainz on the 5th of November. October, the 30th, and the 31st are not printed beside Hanau in the 1911 article, so the card keeps 1813. Mainz and the 5th of November are not in the Wikipedia account of the arrival, which instead names Frankfurt, so neither town is used above. The 1911 strength of 50,000 and Wikipedia’s range of 17,000–30,000 against 43,000 are not the same, so no strength is used. Drouot is named in the 1911 article only. Karl and Philipp are not in both, so the life uses Wrede. Napoleon already has a life.',
  mapNote: 'After Leipzig, Napoleon’s retiring army met Wrede’s Bavarians at Hanau in 1813 and forced the road.',
  story: {
    cause: 'Wrede’s Bavarians stood across the French road at Hanau.',
    what: 'In 1813 Napoleon’s army forced a passage through that post.',
    consequence: 'Wrede lost Hanau, and the French withdrawal went on.',
  },
  levels: {
    primary: {
      cause: 'After the defeat at Leipzig, Wrede placed a Bavarian corps on the road at Hanau to stop the French army that was falling back.',
      what: 'In 1813 Napoleon brought that army against the Bavarian post, defeated Wrede, and left Hanau in French hands.',
      consequence: 'The Bavarian stand failed, Hanau stayed with the French, and the retreat from Leipzig was not stopped.',
    },
    secondary: {
      cause: 'The French army was already retiring after Leipzig when Wrede, leading a Bavarian corps, chose Hanau as the town where he would bar the road. That place lay on the line the columns still had to use. He did not leave the way open. The meeting in 1813 was a prepared stand against a withdrawing host, rather than a chance brush between small parties on an empty lane.',
      what: 'Napoleon turned his soldiers against the corps Wrede had set at Hanau. The onset defeated those men and carried the town. When the action ended, Hanau was held by the French, and the road the Bavarians had tried to close was open again. Hours of any one battery are left out. The course kept for 1813 is the defeat of that blocking corps and the French hold on the town.',
      consequence: 'Once Wrede had been beaten, the withdrawal he had hoped to cut continued past Hanau. The town did not become the place where the retiring army was trapped. His corps lost the ground it had occupied. Later miles of the march belong to other days. What 1813 settled at Hanau is the failure of the Bavarian stand and the French possession of the road.',
    },
    university: {
      cause: 'A lost battle at Leipzig had already turned the French columns westward, and the question of that season was whether anyone would stand on the road before they slipped away. Wrede answered by posting Bavarian troops at Hanau. The town was not a random halt. It was the point he selected for an obstruction of the retirement. Choosing to fight there, instead of shadowing the columns from a flank, is the decision that produced the action of 1813.',
      what: 'The business at Hanau was an assault by the emperor’s mass on the contingent occupying the town. Pressure from that assault shifted Wrede’s men off the ground and left the place in French possession. Particular guns are omitted. A count of prisoners is not stored. The action preserved is the 1813 defeat of the force Wrede had brought to Hanau, and the opening of the road his corps had tried to seal.',
      consequence: 'Clearing the obstruction did not dissolve every hostile party still in the German lands. The corps which had occupied Hanau was the group removed, and the French were the side which had removed it. Their march was no longer stopped at that town. Further travel after the place was cleared lies beyond this fight. The consequence kept for 1813 is Wrede’s defeat at Hanau and a retirement that the Bavarian stand had failed to halt.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hanau', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const wrede: EraFigure = {
  id: 'wrede',
  name: 'Wrede',
  role: 'commander',
  country: 'Bavaria',
  allegiance: 'Bavaria',
  note: 'Wikipedia calls him Karl Philipp von Wrede and Karl von Wrede, and places his Austro-Bavarian corps at Hanau on 30 October 1813, where Napoleon defeated him. The 1911 article says the Bavarians were marching under Wrede to intercept the retreat, and that the French found the way barred near Hanau by Wrede. The forenames are not in the 1911 article, so the life uses Wrede. The 30 October day is not in that article. Napoleon already has a life.',
  bio: {
    primary: 'Wrede led the Bavarian corps that tried to bar Napoleon’s retreat at Hanau in 1813, and was defeated there.',
    secondary: 'Wrede commanded the Bavarian corps placed across the French line of retreat at Hanau in 1813. Napoleon brought the retiring army against that post and defeated it. Hanau passed into French hands, and the withdrawal Wrede had hoped to stop went on. His part is the command of the corps which lost the town and failed to halt the march.',
    university: 'Wrede is the Bavarian general who, after Leipzig, stood with his corps on the road the French still needed. He chose Hanau for that obstruction in 1813. Napoleon’s army went straight at the post and defeated the men Wrede had set there. The town did not remain in his hands, and the retirement continued. The work attached to his name is that attempt to bar the road and its failure at Hanau.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hanau', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const hanau1813Place: EraLine = {
  id: 'hanau_1813_place',
  name: 'Leipzig to Hanau',
  from: '1813',
  to: '1813',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In 1813, after the defeat at Leipzig, Napoleon’s retiring army defeated Wrede’s Bavarians at Hanau and kept the road open.',
  waypoints: [
    { name: 'Leipzig', lat: 51.3406321, lng: 12.3747329 },
    { name: 'Hanau', lat: 50.132881, lng: 8.9169797 },
  ],
  sources: hanau1813.sources,
};

export const hanau1813Links: EraLink[] = [
  { lineId: 'hanau_1813_place', eventId: 'hanau_1813', at: 0 },
  { lineId: 'hanau_1813_place', eventId: 'hanau_1813', at: 1 },
];

export const pultusk1806Place: EraLine = {
  id: 'pultusk_1806_place',
  name: 'Warsaw to Pułtusk',
  from: '1806-12',
  to: '1806-12',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In December 1806 the French held Warsaw, and the fighting with Bennigsen’s Russians fell at Pultusk.',
  waypoints: [
    { name: 'Warsaw', lat: 52.23, lng: 21.01 },
    { name: 'Pułtusk', lat: 52.7051109, lng: 21.0840274 },
  ],
  sources: pultusk1806.sources,
};

export const pultusk1806Links: EraLink[] = [
  { lineId: 'pultusk_1806_place', eventId: 'pultusk_1806', at: 0 },
  { lineId: 'pultusk_1806_place', eventId: 'pultusk_1806', at: 1 },
];

export const durrenstein1805: EraEvent = {
  id: 'durrenstein_1805',
  date: '1805-11-11',
  precision: 'day',
  title: 'Battle of Dürrenstein',
  kind: 'battle',
  fronts: ['danube'],
  countries: ['France', 'Russia'],
  figures: [],
  note: 'Wikipedia dates the battle 11 November 1805 and calls it the Battle of Dürenstein, also known as Dürrenstein and as the Battle of Krems, on the Danube near Krems. It names a French division under Gazan, of Mortier’s corps, trapped by Russian and Austrian troops, and equates Dürenstein with modern Dürnstein. The 1911 Napoleonic Campaigns article, after the surrender at Ulm on 22 October, the day after Trafalgar, says the severe action of Dürrenstein near Krems fell on the 11th, paired in the same sentence with Hollabrünn on the 16th of November. Gazan, Mortier, the Austrian contingent, and the word trapped are not in that sentence, so they are not used above. The year is the 1805 campaign. Mortier and Kutuzov already have lives, and neither is named for this action in the 1911 sentence.',
  mapNote: 'Dürnstein and Krems, the Danube towns between which French and Russian troops fought on 11 November 1805.',
  story: {
    cause: 'Russian soldiers held ground near Krems as French columns arrived.',
    what: 'On 11 November 1805 those columns fought them at Dürrenstein.',
    consequence: 'The meeting became a severe action beside the Danube.',
  },
  levels: {
    primary: {
      cause: 'A French host moving down the Danube valley ran into Russian soldiers posted by Krems, at the place called Dürrenstein, while the autumn campaign of 1805 was still open.',
      what: 'Contact on 11 November 1805 turned into hard fighting, and the French soldiers engaged there had to struggle rather than walk past the Russian post.',
      consequence: 'Dürrenstein did not pass as a quiet stage on the road, and the weight of that November clash stayed with the troops who had met there.',
    },
    secondary: {
      cause: 'After the enemy had given ground along the river, French troops kept up the pursuit toward the bend at Krems. Dürrenstein lay close to that town. The soldiers who reached it were still part of the same autumn advance, not a fresh army raised for a different war. Russian troops were the opponents waiting in that neighbourhood. The meeting was a chosen contact on the Danube, not a lost patrol stumbling into a farm.',
      what: 'On 11 November 1805 the contact became a real engagement. French troops had to fight at Dürrenstein instead of filing past an empty bank. The opponents answered and made the day severe. No roll of guns is stored, and no village clock of the afternoon is kept. The course of the date is that engagement beside Krems and the effort it demanded of the men who stood there.',
      consequence: 'When the day closed, Dürrenstein had been a battle, not a mere halt on the road. The French advance along the Danube had paid for the passage with a hard action. The wider season did not stop on that bend, yet the post could no longer be described as unfought. What 11 November 1805 settled is the severity of the clash near Krems and the fact that French troops had been brought to a stand there.',
    },
    university: {
      cause: 'The autumn of 1805 had already carried French columns down the Danube behind an enemy who was giving ground. Those opponents fell back as far as Krems, and Dürrenstein stood beside that reach of the river. Arriving there was not the opening of a separate conflict. It was the decision to keep touch with soldiers who had slipped downstream rather than halt and leave the bend untested. The morning of 11 November belongs to that choice. No fresh declaration of war was required. The armies already in motion simply met on the ground the retreat had reached.',
      what: 'Fighting on 11 November 1805 at Dürrenstein was an engagement in earnest. French soldiers could not treat the bank as an open road, and the Russian side did not melt away at the first contact. The day asked for a real contest between the troops who had arrived and the troops who were holding the neighbourhood of Krems. Particular battalions and any count of prisoners are omitted. What remains is a severe action on that date, fought where the river runs by Dürrenstein.',
      consequence: 'A hard action at Dürrenstein did not write the last line of the 1805 campaign. It did fix the bend near Krems as fought ground. French troops moving along the Danube had been stopped long enough to battle, and the opponents who received them had shown they would stand. Later miles toward the interior belong to other days. The result kept for 11 November 1805 is that severe engagement, and a pursuit which had ceased to be unopposed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_D%C3%BCrenstein', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const hollabrunn1805: EraEvent = {
  id: 'hollabrunn_1805',
  date: '1805-11-16',
  precision: 'day',
  title: 'Battle of Hollabrunn',
  kind: 'battle',
  fronts: ['danube'],
  countries: ['France', 'Russia'],
  figures: [],
  note: 'Wikipedia dates the battle 16 November 1805 and calls it the Battle of Schöngrabern, also known as the Battle of Hollabrunn, fought near Hollabrunn. It places Bagration’s rearguard about 6 km north of the town, above Schöngrabern, against Murat and Lannes. The 1911 Napoleonic Campaigns article spells the place Hollabrünn and dates the severe action to the 16th of November in the same sentence as Dürrenstein on the 11th. Schöngrabern, the distance north of the town, Bagration, Murat, and Lannes are not in that sentence, so they are not used above. Hollabrünn and Hollabrunn are spellings of the same town. Bagration, Murat, and Lannes already have lives.',
  mapNote: 'Hollabrunn, where French and Russian troops fought a severe action on 16 November 1805.',
  story: {
    cause: 'French troops still on the autumn march met Russians near Hollabrunn.',
    what: 'On 16 November 1805 the armies fought a severe action there.',
    consequence: 'Hollabrunn stayed a hard post, and the season’s march went on.',
  },
  levels: {
    primary: {
      cause: 'Five days after the clash near Krems, French soldiers still on the autumn march came upon Russian troops holding ground by the town of Hollabrunn.',
      what: 'The meeting on 16 November 1805 became another severe action, and the French advance guard had to fight for the ground instead of passing an empty road.',
      consequence: 'Hollabrunn did not fall behind the columns as a quiet town, and the November pursuit still had opponents in front of it.',
    },
    secondary: {
      cause: 'The same autumn pursuit that had already met resistance near Krems was still on the road in mid-November. French troops were pushing onward. Russian soldiers took post near Hollabrunn to meet them. The town was not an accident of a blank march. It was where that second contact of the month was accepted. The opening is the decision to fight there rather than slide past toward the next city.',
      what: 'On 16 November 1805 the contact at Hollabrunn turned severe. French soldiers had to engage the Russian post instead of treating the highway as clear. The opponents stood and made a battle of the day. No strength is copied, and no hour of a single gun is kept. The course of the date is the engagement at Hollabrunn and the effort it took to get beyond that town.',
      consequence: 'Hollabrunn closed as a fought place. The French pursuit did not record the town as a clear passage. Russian troops had imposed another hard action on the columns, and the season did not end on that field. Later movement of the autumn sits beyond this date. What 16 November 1805 leaves is a severe engagement at Hollabrunn and a march that had again been brought to battle.',
    },
    university: {
      cause: 'By the middle of November 1805 the French advance was no longer a walk behind a vanishing rearguard. A severe action had already been fought near Krems on the 11th. The next post the columns had to face was Hollabrunn. Russian troops were the soldiers placed to receive them. Choosing that town for the stand, and choosing to attack it rather than wait, is what produced the engagement of the 16th. The wider war was already under way. This morning did not invent a new one. The armies simply met again on the road.',
      what: 'The business at Hollabrunn on 16 November 1805 was a battle, not a courier’s delay. French troops struck the Russian position and found it willing to fight. The day ran as a severe action on ground tied to that town. Names of particular marshals are omitted. No table of losses is stored. The action preserved is the contest at Hollabrunn between the pursuing French and the Russian troops who stood there through the day.',
      consequence: 'Hollabrunn cost a severe action and did not end the campaign of 1805. French columns still had fighting in front of them after the 16th, and the Russian side had again compelled a battle on the road. The meetings that followed later in the month belong to other ground. The consequence kept for 16 November 1805 is the engagement itself, and a pursuit which had been forced to fight twice between the Danube bend and this town. The autumn march left Hollabrunn as fought ground.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sch%C3%B6ngrabern', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const maloyaroslavets1812: EraEvent = {
  id: 'maloyaroslavets_1812',
  date: '1812-10-24',
  precision: 'day',
  title: 'Battle of Maloyaroslavets',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['France', 'Russia'],
  figures: [],
  note: 'Wikipedia dates the battle 24 October 1812 at Maloyaroslavets, during the French invasion of Russia, after the army left Moscow, and calls it Kutuzov’s battle to force Napoleon onto the retreat. It also allows the Franco-Italian side a marginal edge. The 1911 Napoleonic Campaigns article, in the 1812 campaign, says the army moved on the 19th and that the French were thoroughly worsted on the 24th in the battle of Maloyaroslavetz, after which the retreat began. The two verdicts are not the same, so no winner is used above. The shared sequel is the retreat. Kutusov is the 1911 spelling elsewhere in that article and is not in the Maloyaroslavetz sentence, so Kutuzov is not a figure here. Napoleon and Kutuzov already have lives.',
  mapNote: 'Maloyaroslavets, where the French army and the Russians fought on 24 October 1812, before the retreat through Russia.',
  story: {
    cause: 'The French army, lately at Moscow, met the Russians at Maloyaroslavets.',
    what: 'On 24 October 1812 the armies fought in that town.',
    consequence: 'The invasion’s next road was the retreat through Russia.',
  },
  levels: {
    primary: {
      cause: 'Once the French host that had occupied Moscow was on the move again, it ran into the Russian army at Maloyaroslavets in the second half of October 1812.',
      what: 'On 24 October 1812 French troops and Russian troops fought a battle at Maloyaroslavets, and the contest occupied the town.',
      consequence: 'After that battle the French road through Russia was the retreat, and the invasion did not open fresh country beyond the town.',
    },
    secondary: {
      cause: 'The French army had been gathered at Moscow when October opened. Midway through the month it moved, and the move brought it to Maloyaroslavets. Russian troops were there to meet it. The collision was a set battle on the way out of the occupied city, not a skirmish between foragers. The cause is that October march from the Moscow country onto the town where the 24th would be fought.',
      what: 'The engagement fell on 24 October 1812. French soldiers and Russian soldiers fought at Maloyaroslavets through the day. The town saw a full battle between those armies. No strength is copied, and no neighbouring village is added. The course kept is that fight, on that date, inside Maloyaroslavets.',
      consequence: 'Whoever held the last street, the march that followed was the retreat from Russia. The French army did not turn the day into an open road into fresh country. Maloyaroslavets marks the fight after which the invasion bent back into withdrawal. Later snow and river crossings belong to other dates. What 24 October 1812 settled is the battle at that town and the retreat which came after it.',
    },
    university: {
      cause: 'By late October 1812 the French army that had sat at Moscow could not remain there. It moved, and the direction of that movement carried it against Russian troops at Maloyaroslavets. The town was the point where the march out of the occupied city became a battle. No separate war was declared for the 24th. The invasion already in progress simply found an enemy willing to stand on the road the columns had taken. That decision to move, and the Russian decision to fight the move, is the cause of the action.',
      what: 'Combat on 24 October 1812 filled Maloyaroslavets. French troops and Russian troops contested the place from the time they met until the day had run its course. The town was the battlefield of the invasion’s October crisis, not a depot passed in the dark. Particular battalions and any count of guns stay out. Neighbouring places used to colour the march are omitted. The action preserved is the battle at Maloyaroslavets on that October day, fought by the French army against the Russians.',
      consequence: 'After Maloyaroslavets the French army’s path through Russia was withdrawal, not a fresh advance into untouched country. The invasion had acquired a retreat. Russian troops remained an army in the field, and the French remained an army in motion away from the season’s high point at Moscow. River disasters and winter marches lie beyond the 24th. The consequence kept is the battle at Maloyaroslavets and the retreat that followed it. The day changed the direction of the invasion.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maloyaroslavets', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const durrenstein1805Place: EraLine = {
  id: 'durrenstein_1805_place',
  name: 'Dürnstein and Krems',
  from: '1805-11-11',
  to: '1805-11-11',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 11 November 1805 French and Russian troops fought between Dürnstein and Krems, on the Danube flood plain.',
  waypoints: [
    { name: 'Dürnstein', lat: 48.3953879, lng: 15.5203111 },
    { name: 'Krems an der Donau', lat: 48.4108382, lng: 15.6003717 },
  ],
  sources: durrenstein1805.sources,
};

export const durrenstein1805Links: EraLink[] = [
  { lineId: 'durrenstein_1805_place', eventId: 'durrenstein_1805', at: 0 },
  { lineId: 'durrenstein_1805_place', eventId: 'durrenstein_1805', at: 1 },
];

export const hollabrunn1805Place: EraLine = {
  id: 'hollabrunn_1805_place',
  name: 'Vienna to Hollabrunn',
  from: '1805-11-16',
  to: '1805-11-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After French troops seized the Danube bridge at Vienna, they fought a severe action at Hollabrunn on 16 November 1805.',
  waypoints: [
    { name: 'Vienna', lat: 48.208354, lng: 16.372504 },
    { name: 'Hollabrunn', lat: 48.5625384, lng: 16.0798033 },
  ],
  sources: hollabrunn1805.sources,
};

export const hollabrunn1805Links: EraLink[] = [
  { lineId: 'hollabrunn_1805_place', eventId: 'hollabrunn_1805', at: 0 },
  { lineId: 'hollabrunn_1805_place', eventId: 'hollabrunn_1805', at: 1 },
];

export const maloyaroslavets1812Place: EraLine = {
  id: 'maloyaroslavets_1812_place',
  name: 'Moscow to Maloyaroslavets',
  from: '1812-10-24',
  to: '1812-10-24',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After leaving Moscow, the French army fought the Russians at Maloyaroslavets on 24 October 1812, and the retreat through Russia followed.',
  waypoints: [
    { name: 'Moscow', lat: 55.7505412, lng: 37.6174782 },
    { name: 'Maloyaroslavets', lat: 55.0121810, lng: 36.4590246 },
  ],
  sources: maloyaroslavets1812.sources,
};

export const maloyaroslavets1812Links: EraLink[] = [
  { lineId: 'maloyaroslavets_1812_place', eventId: 'maloyaroslavets_1812', at: 0 },
  { lineId: 'maloyaroslavets_1812_place', eventId: 'maloyaroslavets_1812', at: 1 },
];

export const jemappes1792: EraEvent = {
  id: 'jemappes_1792',
  date: '1792-11-06',
  precision: 'day',
  title: 'Battle of Jemappes',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['dumouriez', 'clerfayt'],
  note: 'Wikipedia dates the battle 6 November 1792 near the town of Jemappes in Hainaut, in the Austrian Netherlands, now Belgium, near Mons, and calls it a French victory over a substantially smaller Austrian army. It names General Charles François Dumouriez against Field Marshal Duke Albert of Saxe-Teschen and François de Croix, Count of Clerfayt. The 1911 Jemappes article calls the place a town in Hainaut, Belgium, near Mons, and says Dumouriez, at the head of the French Revolutionary Army, defeated the Austrian army, which was greatly outnumbered, under the duke of Saxe-Teschen and Clerfayt on the 6th of November 1792. Albert, the style Count, and the personal name François de Croix are not in that article, so the duke is not given a life and Clerfayt is filed by the shared surname. Charles François is not in the 1911 sentence, so the French life uses Dumouriez.',
  mapNote: 'Jemappes, near Mons in Hainaut, where Dumouriez’s French army defeated the Austrians on 6 November 1792.',
  story: {
    cause: 'Dumouriez brought a French army to Jemappes, near Mons.',
    what: 'On 6 November 1792 his men defeated the Austrian army there.',
    consequence: 'The Austrians lost the fight, and the French held Jemappes.',
  },
  levels: {
    primary: {
      cause: 'French soldiers under Dumouriez reached the Hainaut town of Jemappes, a short distance from Mons, and found a smaller Austrian force waiting.',
      what: 'The engagement fell on 6 November 1792. Those French soldiers beat the Austrians at Jemappes, where Clerfayt stood with the duke of Saxe-Teschen.',
      consequence: 'Jemappes ended as a French success. The smaller Austrian army did not keep the town, and Dumouriez’s men were the side left in possession.',
    },
    secondary: {
      cause: 'Early in November 1792 the host Dumouriez directed had come into Hainaut and drawn up toward Mons. Jemappes was the town in front of that approach. An Austrian body, lesser in size than the French host, had taken ground there under the duke of Saxe-Teschen, and Clerfayt was named beside that duke. The collision was a pitched fight for the town, not a chance meeting of foragers. Arrival before a posted enemy is what opened the day.',
      what: 'Fighting occupied 6 November 1792 at Jemappes. Dumouriez’s soldiers attacked the Austrian position and carried the contest through. Clerfayt and the duke of Saxe-Teschen were the Austrian leaders who received that attack. No roll of guns is copied, and no clock hour of the first shot is kept. The course of the date is the French assault on the smaller Austrian body and the struggle at the town.',
      consequence: 'When the day closed, the Austrian body had been beaten and Jemappes stayed with the French. Dumouriez’s host was the side that held the place. The duke of Saxe-Teschen and Clerfayt did not reverse that result on the field. Later miles beyond Mons belong to other dates. What 6 November 1792 settled is a French victory at Jemappes over the smaller Austrian army.',
    },
    university: {
      cause: 'The November advance of 1792 brought Dumouriez and a French army into Hainaut, up to the neighbourhood of Mons, and against an Austrian army standing at Jemappes. That Austrian army was the smaller host. Its leaders for the stand were the duke of Saxe-Teschen and Clerfayt. Accepting battle there, rather than halting short of the town, is the decision that produced the engagement. No fresh war was declared for the morning. The armies already in motion simply met on ground the French approach had reached.',
      what: 'Combat on 6 November 1792 filled Jemappes. French troops under Dumouriez struck the Austrian post and found it willing to fight, then gained the advantage. The duke of Saxe-Teschen and Clerfayt remained the names attached to the side that received the blow. Particular battalions and any count of prisoners stay out. The action preserved is the defeat of that smaller Austrian army at the Hainaut town on that November day.',
      consequence: 'A French victory at Jemappes did not, by itself, write the last line of the season, but it fixed the town as ground the Austrians had lost. Dumouriez’s army was the force left in possession. The duke of Saxe-Teschen and Clerfayt had not held the field. Movement after 6 November 1792 belongs to later days. The result kept for this date is the beating of the smaller Austrian army at Jemappes and the French hold on that town. The day turned a posted stand into a lost field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Jemappes', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Jemappes', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const dumouriez: EraFigure = {
  id: 'dumouriez',
  name: 'Dumouriez',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'The 1911 Jemappes article and the Wikipedia battle page share the surname Dumouriez for the French commander who won on 6 November 1792. Charles François is on the Wikipedia page only. The same surname is the defeated French commander at Neerwinden on 18 March 1793 in the Wikipedia Neerwinden page and in the 1911 French Revolutionary Wars article.',
  bio: {
    primary: 'Dumouriez commanded the French army that defeated the Austrians at Jemappes on 6 November 1792, and he was defeated at Neerwinden on 18 March 1793.',
    secondary: 'Dumouriez led the French host that beat a smaller Austrian army at Jemappes, near Mons, on 6 November 1792. Clerfayt was among the Austrian commanders opposite him that day. The following March he attacked again, at Neerwinden, and on 18 March 1793 that attack failed. He conceded the defeat, and the army he had brought there retreated. The life is those two commands, a victory and then a loss.',
    university: 'Dumouriez is the French commander who won at Jemappes and lost at Neerwinden. On 6 November 1792 his army defeated the smaller Austrian force at the Hainaut town near Mons, where the duke of Saxe-Teschen and Clerfayt stood on the other side. On 18 March 1793 he attacked at Neerwinden and was beaten, after which his men retreated. The longer personal names are left out of this life. What remains is his conduct of the French army at those two battles, first as the victor and then as the general who conceded a defeat.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Jemappes', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Neerwinden_(1793)', publisher: 'Wikipedia' },
  ],
};

export const clerfayt: EraFigure = {
  id: 'clerfayt',
  name: 'Clerfayt',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia names François de Croix, Count of Clerfayt, as second-in-command of the Austrian army at Jemappes. The 1911 Jemappes article names Clerfayt with the duke of Saxe-Teschen. The personal name and the title Count are not in that article, so the life uses Clerfayt.',
  bio: {
    primary: 'Clerfayt was an Austrian commander at Jemappes on 6 November 1792, where Dumouriez’s French army defeated the force he served with.',
    secondary: 'Clerfayt stood with the duke of Saxe-Teschen over the Austrian army at Jemappes, near Mons in Hainaut. On 6 November 1792 Dumouriez’s French soldiers defeated that army. The Austrian host was the smaller one. Clerfayt’s part was command on the side that lost the town. The longer personal name is left out of this life.',
    university: 'Clerfayt is named among the Austrian leaders who tried to hold Jemappes against Dumouriez on 6 November 1792. The duke of Saxe-Teschen is named with him. The French army, the larger host, carried the town and left the Austrians beaten. No count of his own battalions is stored, and the longer style of his name is left aside because it is not shared. His part in the war at that Hainaut town is the command that failed to keep the field. The day ended with Jemappes in French hands.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Jemappes', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Jemappes', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const neerwinden1793: EraEvent = {
  id: 'neerwinden_1793',
  date: '1793-03-18',
  precision: 'day',
  title: 'Battle of Neerwinden',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['dumouriez'],
  note: 'Wikipedia dates the battle 18 March 1793 near Neerwinden and says Charles François Dumouriez attacked a Coalition army commanded by Prince Josias of Saxe-Coburg-Saalfeld, then conceded defeat and withdrew. The 1911 French Revolutionary Wars article says the armies met at Neerwinden on the 18th of March 1793 and that Dumouriez was thoroughly defeated, after which the French forces retreated. Prince Josias of Saxe-Coburg on that page and Prince Josias of Saxe-Coburg-Saalfeld on the other are not the same string, so no opposing life is filed and the prince is not named above. A Dutch contingent is on the Wikipedia page and not in the 1911 sentences on this fight.',
  mapNote: 'Neerwinden, where Dumouriez’s French army was defeated on 18 March 1793.',
  story: {
    cause: 'Dumouriez led a French army to battle at Neerwinden.',
    what: 'On 18 March 1793 that attack was beaten back.',
    consequence: 'He conceded defeat, and the French army retreated.',
  },
  levels: {
    primary: {
      cause: 'In March 1793 Dumouriez took a French army forward and brought it to battle at Neerwinden.',
      what: 'On 18 March 1793 the attack failed. The opposing army repulsed the French assaults, and Dumouriez conceded defeat.',
      consequence: 'After that reverse the French army left the field at Neerwinden and drew off in retreat.',
    },
    secondary: {
      cause: 'The spring of 1793 found Dumouriez again at the head of a French army and willing to force a battle. The place where the armies met was Neerwinden. He chose to attack rather than refuse the ground. The opening is that decision to strike a posted enemy, not a lost patrol stumbling into a farm. No fresh declaration was required. The war already under way simply came to a head at that town.',
      what: 'The engagement fell on 18 March 1793. French soldiers under Dumouriez assaulted the position at Neerwinden and were driven back. The opposing troops held their ground through the day. He then conceded the defeat. No strength is copied, and no neighbouring hamlet is added. The course kept is that failed attack and the admission that the field was lost.',
      consequence: 'Neerwinden closed as a French defeat. Dumouriez’s army did not remain in possession, and the retreat began once the attack had failed. The opposing force was the side that kept the place. Later miles of that withdrawal belong to other dates. What 18 March 1793 settled is the beating of the French assault and the retreat that followed it.',
    },
    university: {
      cause: 'By the middle of March 1793 Dumouriez had gathered a French army and turned it toward a fight at Neerwinden. The meeting was not an accident of foragers. It was an attack he pressed against troops who were ready to receive it. Choosing that town for the blow, and choosing to deliver the blow rather than fall back before contact, is what produced the engagement of the 18th. The wider war was already open. This morning did not invent a new one.',
      what: 'The business at Neerwinden on 18 March 1793 was a battle the French did not win. Dumouriez sent his men against the position, and the defence held. Assault after the opening contact failed to carry the place. He conceded defeat when the day had gone against him. No table of losses is stored. The action preserved is the failed French attack at Neerwinden and the defeat he admitted.',
      consequence: 'Defeat at Neerwinden cost Dumouriez the field and started a retreat. The French army that had attacked did not stay to hold the town. The force that had received the assault remained the side in possession when the fighting stopped. River lines and fortresses named for the withdrawal sit outside this date. The consequence kept for 18 March 1793 is the lost battle and the retreat of the army he had led to it. The day turned an attack into a withdrawal.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Neerwinden_(1793)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const fleurus1794: EraEvent = {
  id: 'fleurus_1794',
  date: '1794-06-26',
  precision: 'day',
  title: 'Battle of Fleurus',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['jourdan', 'coburg'],
  note: 'Wikipedia dates the battle 26 June 1794 at Fleurus and says Jean-Baptiste Jourdan’s French army defeated an Austro-Dutch army commanded by Prince Josias of Coburg. The 1911 French Revolutionary Wars article, in the campaign opened for 1794, says that on the 24th of June Coburg had collected men round Charleroi, that the battle of Fleurus was in progress on the 26th with Jourdan’s army still posted, and that Coburg ordered a general retreat. It calls Fleurus a great French victory. Jean-Baptiste is not in that article, so the life uses Jourdan. Prince Josias is not in the 1911 Fleurus sentences, so the allied life uses Coburg. Troop totals differ and are omitted. Charleroi is the fortress in the prelude on both pages, not a second stage of a march.',
  mapNote: 'Fleurus, where Jourdan’s French army defeated Coburg’s allied force on 26 June 1794.',
  story: {
    cause: 'Jourdan’s French army met Coburg’s allies at Fleurus.',
    what: 'On 26 June 1794 the French won the battle there.',
    consequence: 'Coburg ordered a retreat, and the field stayed French.',
  },
  levels: {
    primary: {
      cause: 'In June 1794 Jourdan’s French army stood at Fleurus as Coburg brought an allied force up to fight.',
      what: 'The battle on 26 June 1794 went to the French. Jourdan’s men defeated the allied force Coburg had brought against them.',
      consequence: 'Coburg then ordered a retreat. Fleurus remained a French victory, and the allied army left the field.',
    },
    secondary: {
      cause: 'The summer campaign of 1794 had brought Jourdan’s French army and Coburg’s allies into contact around Fleurus. Coburg had gathered men to relieve the fortress of Charleroi and then met the French in that neighbourhood. The collision was a set battle, not a skirmish on a side road. Jourdan accepted the fight with the army he had posted. What opened the day was that decision, on both sides, to contest the ground at Fleurus.',
      what: 'Fighting occupied 26 June 1794. Jourdan’s soldiers held their ground and beat the allied columns Coburg had sent in. The struggle ran as a full battle, not a brief cannonade. No strength is copied, and no village clock of the afternoon is kept. The course of the date is the French success at Fleurus and the failure of the allied attack.',
      consequence: 'Coburg gave the order to retreat once the day had turned. His allied force broke off the action and left the field. Jourdan’s army was too spent for a close chase, yet the victory at Fleurus stood. Charleroi stayed the fortress Coburg had come to relieve. What 26 June 1794 settled is a French win and an allied withdrawal.',
    },
    university: {
      cause: 'By the last week of June 1794 the war had set Jourdan’s French army and Coburg’s allied host on a collision course at Fleurus. Coburg’s men had been collected to relieve Charleroi, and the French were posted to meet them. Accepting battle at Fleurus, rather than slipping past the town, is the choice that produced the engagement of the 26th. No separate conflict was declared that morning. The armies already committed to the season simply fought where the relief and the covering force had met.',
      what: 'The action on 26 June 1794 was a battle in earnest. Allied columns came against the French posts, and Jourdan’s troops answered until the advantage lay with them. Coburg could not turn the day back once the fighting had run against his plan. Particular divisions and any count of the fallen stay out. The work preserved is the defeat of that allied attack at Fleurus and the French hold on the field through the date.',
      consequence: 'Victory at Fleurus left Jourdan’s army the side that had won, and it sent Coburg’s allies into retreat. The order to break off the action was his, and the men who had attacked did not remain in possession. A pursuit was not pressed home, so the result is the battle itself rather than a long chase. Later retirement toward the Meuse belongs to the days after. The consequence kept for 26 June 1794 is the French victory at Fleurus and the allied retreat that closed it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fleurus_(1794)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const jourdan: EraFigure = {
  id: 'jourdan',
  name: 'Jourdan',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Jean-Baptiste Jourdan, commander of the French army at Fleurus on 26 June 1794. The 1911 French Revolutionary Wars article says Jourdan’s army was posted at the battle of Fleurus on the 26th and calls the fight a French victory. Jean-Baptiste is not in that article, so the life uses Jourdan.',
  bio: {
    primary: 'Jourdan commanded the French army that defeated Coburg’s allied force at Fleurus on 26 June 1794.',
    secondary: 'Jourdan directed the French army at Fleurus in the summer of 1794. On 26 June his soldiers defeated the allied force Coburg had brought against them. Coburg then ordered a retreat, and the field remained a French victory. Jourdan’s share was command of the winning side. The longer personal name is left out of this life.',
    university: 'Jourdan is the French commander whose army won at Fleurus on 26 June 1794. He met Coburg’s allied attack and held the ground until the day turned in his favour. Coburg ordered the retreat that closed the battle. No table of battalions is adopted, and the longer form of Jourdan’s name is omitted because it is not shared. What remains is his conduct of the French army at Fleurus, and the victory that sent the allied force off the field. The date is that June day alone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fleurus_(1794)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const coburg: EraFigure = {
  id: 'coburg',
  name: 'Coburg',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia styles the allied commander at Fleurus Prince Josias of Coburg. The 1911 French Revolutionary Wars article says Coburg collected men round Charleroi and ordered a general retreat from the battle of Fleurus. Josias is not in those sentences, so the life uses Coburg.',
  bio: {
    primary: 'Coburg commanded the allied force that Jourdan’s French army defeated at Fleurus on 26 June 1794, and he ordered the retreat.',
    secondary: 'Coburg brought an allied force against Jourdan’s French army at Fleurus. He had gathered men for the relief of Charleroi and then fought on 26 June 1794. The day went against him. He ordered a general retreat, and his men left the field. His part was command of the side that lost Fleurus and drew off.',
    university: 'Coburg is the allied commander who attacked at Fleurus on 26 June 1794 and then ordered his army away. Jourdan’s French troops held the field and won the battle. The retreat was Coburg’s order, given when the action had turned. The longer personal name is left out of this life. No strength of his columns is stored. What remains is his conduct of the allied attack at Fleurus and the withdrawal that closed the day. The French victory stands as the result of that command.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fleurus_(1794)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const jemappes1792Place: EraLine = {
  id: 'jemappes_1792_place',
  name: 'Jemappes and Mons',
  from: '1792-11-06',
  to: '1792-11-06',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 6 November 1792 Dumouriez’s French army defeated an Austrian army at Jemappes, near Mons.',
  waypoints: [
    { name: 'Jemappes', lat: 50.4484220, lng: 3.8894392 },
    { name: 'Mons', lat: 50.4549568, lng: 3.9519580 },
  ],
  sources: jemappes1792.sources,
};

export const jemappes1792Links: EraLink[] = [
  { lineId: 'jemappes_1792_place', eventId: 'jemappes_1792', at: 0 },
  { lineId: 'jemappes_1792_place', eventId: 'jemappes_1792', at: 1 },
];

export const neerwinden1793Place: EraLine = {
  id: 'neerwinden_1793_place',
  name: 'Neerwinden',
  from: '1793-03-18',
  to: '1793-03-18',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 18 March 1793 Dumouriez’s French army was defeated at Neerwinden.',
  waypoints: [{ name: 'Neerwinden', lat: 50.7657460, lng: 5.0368679 }],
  sources: neerwinden1793.sources,
};

export const neerwinden1793Links: EraLink[] = [
  { lineId: 'neerwinden_1793_place', eventId: 'neerwinden_1793', at: 0 },
];

export const fleurus1794Place: EraLine = {
  id: 'fleurus_1794_place',
  name: 'Charleroi to Fleurus',
  from: '1794-06-26',
  to: '1794-06-26',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 26 June 1794 Jourdan’s French army, after Charleroi had fallen, defeated Coburg’s allied force at Fleurus.',
  waypoints: [
    { name: 'Charleroi', lat: 50.4116233, lng: 4.4445280 },
    { name: 'Fleurus', lat: 50.4829440, lng: 4.5496990 },
  ],
  sources: fleurus1794.sources,
};

export const fleurus1794Links: EraLink[] = [
  { lineId: 'fleurus_1794_place', eventId: 'fleurus_1794', at: 0 },
  { lineId: 'fleurus_1794_place', eventId: 'fleurus_1794', at: 1 },
];

export const hohenlinden1800: EraEvent = {
  id: 'hohenlinden_1800',
  date: '1800-12-03',
  precision: 'day',
  title: 'Battle of Hohenlinden',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Austria'],
  figures: ['moreau', 'archduke_john'],
  note: 'Wikipedia dates the battle 3 December 1800 at Hohenlinden, east of Munich in Germany, and says Jean Victor Marie Moreau’s French army won a decisive victory over an Austrian and Bavarian force led by Archduke John, after which the allies requested an armistice that ended the War of the Second Coalition. The 1911 French Revolutionary Wars article says that on the 3rd of December Moreau struck at Hohenlinden, where the Austrian main body dissolved, and that Hohenlinden decided the war of the Second Coalition, which closed with the armistice of Steyer on 25 December 1800. Jean Victor Marie, the age eighteen, Bavaria, Munich, and the distance from Munich are not in that article, so they stay out of the text above. Steyer and 25 December belong to the armistice, not to a second battle day. Mattempost is named in the 1911 account only, so no second town is drawn. Ney already has a life and is not the opposing commander on both pages.',
  mapNote: 'Hohenlinden, in Germany, where Moreau’s French army defeated Archduke John on 3 December 1800.',
  story: {
    cause: 'A French host under Moreau arrived for battle at Hohenlinden.',
    what: 'The archduke’s men were beaten on 3 December 1800.',
    consequence: 'Afterwards that coalition conflict ended in an armistice.',
  },
  levels: {
    primary: {
      cause: 'During December 1800 Moreau brought his French army against Archduke John, and the Austrians stood to fight at Hohenlinden in Germany.',
      what: 'Combat occupied 3 December 1800. The French soldiers under Moreau defeated the Austrian body the archduke had brought to that ground.',
      consequence: 'Hohenlinden remained a French victory. The armistice that followed brought the War of the Second Coalition to an end.',
    },
    secondary: {
      cause: 'The closing weeks of 1800 found Moreau’s host already inside Germany and willing to accept battle at Hohenlinden. Archduke John commanded the Austrian body posted for the fight. The two bodies then met. That meeting was a prepared contest, not a lost patrol stumbling into a farm. No new war was opened for the morning. The struggle already in motion simply reached its decision on that ground.',
      what: 'Fighting filled 3 December 1800 at Hohenlinden. Moreau sent his men against the Austrian troops and gained the advantage before the day was out. Archduke John remained the name attached to the side that received the blow. No roll of guns is copied, and no clock hour of the first shot is kept. The action preserved is the defeat of that Austrian force on the December date.',
      consequence: 'Victory at Hohenlinden left Moreau’s army the side that had won, and it drove the archduke’s Austrians off the field. An armistice followed that defeat. That pause ended the War of the Second Coalition. Later miles of any retreat belong to other dates. What 3 December 1800 settled is the French success and the close of that coalition war.',
    },
    university: {
      cause: 'By early December 1800 Moreau had the French army in Germany and turned it to a fight at Hohenlinden. Archduke John commanded the Austrians who came against that place. The meeting was a battle both sides accepted, not a chance brush on a side road. Choosing to stand there, and choosing to deliver the blow rather than fall back before contact, is what produced the engagement of 3 December. The wider war was already open. This morning did not invent a new one. The hosts already in the field simply met on the ground the advance had reached.',
      what: 'The business at Hohenlinden on 3 December 1800 was a battle Moreau’s French troops won. They struck the Austrian post Archduke John had brought up, and the defence did not turn the day back. He remained the commander named for the side that lost the field. Particular battalions and any count of the fallen stay out. The work preserved is the defeat of that Austrian force and the French hold on the result through the date. No village clock of the afternoon is kept.',
      consequence: 'A French victory at Hohenlinden did not, by itself, write every later clause of the peace, but it fixed the defeat of Archduke John’s Austrians and opened the way to an armistice. Moreau’s army was the force that had won. The men who had stood against him did not remain the side in possession when the fighting stopped. The War of the Second Coalition closed with that armistice. Roads named for a withdrawal sit outside this date. The consequence kept for 3 December 1800 is the lost Austrian battle and the end of that coalition war.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hohenlinden', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const moreau: EraFigure = {
  id: 'moreau',
  name: 'Moreau',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Jean Victor Marie Moreau, the French commander who won at Hohenlinden on 3 December 1800, and names him among the division commanders at Tourcoing. The 1911 Tourcoing article names Generals Moreau and Souham for the victory of 1794. The 1911 French Revolutionary Wars article says Moreau struck the blow at Hohenlinden on the 3rd of December. Jean Victor Marie is not in those articles, so the life uses Moreau.',
  bio: {
    primary: 'Moreau shared the French command at Tourcoing in 1794, and on 3 December 1800 he defeated Archduke John at Hohenlinden.',
    secondary: 'Moreau was a French commander in two battles of these wars. In 1794 he stood with Souham at Tourcoing, near Lille, and the Republican army defeated the Austrians there. On 3 December 1800 he led the French host at Hohenlinden in Germany and beat the Austrians Archduke John had brought to the field. An armistice followed that second victory, and the War of the Second Coalition ended. The life is those two commands, a win in the north and a win that closed the coalition war.',
    university: 'Moreau is the French commander named at Tourcoing in 1794 and at Hohenlinden on 3 December 1800. With Souham he directed the Republican army that defeated the Austrian attack near Lille. Six years later he met Archduke John’s Austrians in Germany and won the battle that was followed by an armistice. That armistice ended the War of the Second Coalition. No table of battalions is adopted, and the longer personal name is omitted because it is not shared. What remains is his conduct of French troops at those two fields, first beside Souham and then as the general who beat the archduke. The dates are 1794 and that December day alone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hohenlinden', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tourcoing', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tourcoing', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const archdukeJohn: EraFigure = {
  id: 'archduke_john',
  name: 'Archduke John',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia styles him Archduke John of Austria, the leader of the Austrian and Bavarian force defeated at Hohenlinden on 3 December 1800. The 1911 French Revolutionary Wars article says the young archduke John had taken command and ordered a general advance, and that Moreau then struck at Hohenlinden. The style of Austria, the age, and Bavaria are not in that article, so the life uses Archduke John.',
  bio: {
    primary: 'Archduke John led the Austrians whom Moreau’s French army defeated at Hohenlinden on 3 December 1800.',
    secondary: 'Archduke John commanded the Austrian army that met Moreau at Hohenlinden in Germany. On 3 December 1800 the French defeated the force he led. An armistice followed the battle and the War of the Second Coalition ended. His part was command of the side that lost the field and saw that war close. The longer style of his title is left out of this life. The date is that December day.',
    university: 'Archduke John is the Austrian commander who fought Moreau at Hohenlinden on 3 December 1800 and lost. He led the army that received the French attack, and those troops did not hold the result of the day. An armistice followed, ending the War of the Second Coalition. The longer territorial style is left out of this life. No strength of his army is stored. What remains is his conduct of the Austrians at Hohenlinden and the defeat that closed both the battle and that coalition war. The date is that December day alone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hohenlinden', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const lodi1796: EraEvent = {
  id: 'lodi_1796',
  date: '1796-05-10',
  precision: 'day',
  title: 'Battle of Lodi',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte'],
  note: 'Wikipedia dates the battle Tuesday 10 May 1796 at Lodi in Lombardy, now in Italy, between French forces under Napoleon Bonaparte and an Austrian rear guard commanded by Karl Philipp Sebottendorf, and calls the result a French victory after the storming of the bridge over the Adda. It also says the bulk of the Austrian army escaped and that the fight was not a decisive destruction of that army. The 1911 Lodi article says that on the 10th of May 1796 the battle of Lodi was fought between the Austrians and Napoleon, and that it made him master of Lombardy. Karl, Philipp, and Sebottendorf are not in that article, so the Austrian commander is not named above. Mastery of Lombardy is not the Wikipedia sentence, so the card does not use it. The town lies on the Adda in both accounts. Milan five days later is on the Wikipedia page only. Napoleon already has a life.',
  mapNote: 'Lodi, on the Adda in Italy, where Napoleon’s French army beat the Austrians on 10 May 1796.',
  story: {
    cause: 'Napoleon brought a French army to the Adda town of Lodi.',
    what: 'On 10 May 1796 his soldiers fought the Austrians there.',
    consequence: 'The French won that battle beside the river.',
  },
  levels: {
    primary: {
      cause: 'In May 1796 Napoleon led French troops to Lodi, a town on the Adda in Italy, and found an Austrian force waiting.',
      what: 'The fight fell on 10 May 1796. Napoleon’s soldiers beat the Austrians at Lodi and forced the passage through the town.',
      consequence: 'The engagement closed as a French victory. Napoleon’s army was the side that had beaten the Austrians at Lodi.',
    },
    secondary: {
      cause: 'The Italian campaign of 1796 had brought the host Napoleon directed up to Lodi, a town standing on the Adda. An Austrian body was posted to meet him there. He chose to attack rather than halt short of the river. The opening is that decision to force a way through a posted enemy, not a lost patrol on an empty lane. No fresh declaration was required. The war already under way simply came to a head at that town.',
      what: 'Fighting occupied 10 May 1796 at Lodi. French soldiers under Napoleon assaulted the Austrian position by the Adda and carried the contest through the town. The opposing troops did not keep the advantage once the passage had been forced. No strength is copied, and no neighbouring hamlet is added. The course of the date is the French success at Lodi and the failure of the Austrian stand.',
      consequence: 'When the day closed, the Austrian body had been beaten and the passage at Lodi stayed with the French. Napoleon’s host was the side that won the fight. The Austrians did not reverse that result on the field. Later miles toward Milan belong to other dates. What 10 May 1796 settled is a French victory at Lodi over the Austrian force that had tried to hold the town.',
    },
    university: {
      cause: 'By 10 May 1796 Napoleon had gathered a French army and turned it toward a fight at Lodi on the Adda, in Italy. An Austrian force was ready to receive the blow. Accepting battle at that town, rather than slipping past the river, is the choice that produced the engagement. No separate conflict was declared that morning. The armies already committed to the Italian season simply fought where the pursuit and the covering force had met. The wider war was already open. This day did not invent a new one.',
      what: 'The business at Lodi on 10 May 1796 was a battle the French won. Napoleon sent his men against the Austrian post, and the defence could not keep the passage. Assault after the opening contact carried the town. He remained the commander named for the winning side. Particular battalions and any count of the fallen stay out. The work preserved is the defeat of that Austrian force at Lodi and the French hold on the result through the date.',
      consequence: 'Victory at Lodi left Napoleon’s army the side that had won, and it cost the Austrians the stand they had made by the Adda. The men who had tried to bar the passage did not remain in possession when the fighting stopped. A longer chase belongs to the days after. The consequence kept for 10 May 1796 is the French victory at Lodi and the failure of that Austrian defence. The day turned a posted stand into a lost field beside the river.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lodi', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Lodi', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const tourcoing1794: EraEvent = {
  id: 'tourcoing_1794',
  date: '1794',
  precision: 'year',
  title: 'Battle of Tourcoing',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['souham', 'moreau'],
  note: 'Wikipedia dates the battle 17–18 May 1794 near Tourcoing, north of Lille, and says Joseph Souham, with Jean Victor Marie Moreau, directed a Republican French army that defeated a Coalition attack. The 1911 Tourcoing article says that in 1794 the Republican army under Generals Moreau and Souham gained a decisive victory over the Austrians. May, the 17th, and the 18th are not in that article, so the card keeps 1794. Joseph and Jean Victor Marie are not in the 1911 sentence, so the lives use Souham and Moreau. The duke of York is named in the longer 1911 campaign account and on the Wikipedia page, but not in the Tourcoing town article, so no British life is filed. Lille is the neighbouring city, not a second stage of a march.',
  mapNote: 'Tourcoing, near Lille in northern France, where Souham and Moreau defeated the Austrians in 1794.',
  story: {
    cause: 'Souham and Moreau led a French army at Tourcoing.',
    what: 'In 1794 they fought an Austrian force near Lille.',
    consequence: 'The French won, and the Austrians lost the field.',
  },
  levels: {
    primary: {
      cause: 'In 1794 Souham and Moreau commanded a Republican army at Tourcoing, a town in northern France a short way from Lille.',
      what: 'The battle of that year went to the French. Souham and Moreau defeated the Austrians who had come against Tourcoing.',
      consequence: 'Tourcoing ended as a French success. The Austrian attack failed, and the Republican army kept the field.',
    },
    secondary: {
      cause: 'The campaign of 1794 had brought a Republican host under Souham and Moreau to Tourcoing, close by Lille in the north of France. An Austrian force came against that town. The generals accepted the collision rather than give up the place. The opening is that decision to stand and strike, not a chance meeting of foragers. No fresh declaration was required. The war already under way simply came to a head at Tourcoing.',
      what: 'Fighting in 1794 filled the ground at Tourcoing. Soldiers of the Republican army, directed by Souham and Moreau, met the Austrian attack and carried the contest through. The opposing troops did not keep the advantage once the French counterstroke had told. No strength is copied, and no clock hour of the first shot is kept. The course of the year is the French success at Tourcoing and the failure of the Austrian onset.',
      consequence: 'When the fighting closed, the Austrian body had been beaten and Tourcoing stayed with the French. Souham and Moreau were the commanders of the side that won. The Austrians did not reverse that result on the field. Later miles beyond Lille belong to other dates. What 1794 settled is a French victory at Tourcoing over the Austrian force that had attacked the town.',
    },
    university: {
      cause: 'In 1794 Souham and Moreau had a Republican army at Tourcoing, north of Lille, and an Austrian force was ready to attack it. Accepting battle there, rather than slipping away from the town, is the choice that produced the engagement. The two generals shared the French direction of the day. No separate conflict was declared that season. The armies already committed to the Flanders fighting simply met where the attack and the covering host had come together. The wider war was already open. This collision did not invent a new one.',
      what: 'The business at Tourcoing in 1794 was a battle the Republican army won. Souham and Moreau sent their men against the Austrian attack, and the defence of the French position held until the advantage lay with them. The Austrians could not turn the day back once the counterstroke had run. Particular battalions and any count of the fallen stay out. The work preserved is the defeat of that Austrian attack at Tourcoing and the French hold on the field through the year.',
      consequence: 'Victory at Tourcoing left Souham and Moreau’s army the side that had won, and it sent the Austrian attack off the ground. The force that had come against the town did not remain in possession when the fighting stopped. A pursuit is not the result kept here. Lille stayed the neighbouring city, not a second stage of the action. The consequence kept for 1794 is the French victory at Tourcoing and the failure of the Austrian attack that closed the day.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tourcoing', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tourcoing', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const souham: EraFigure = {
  id: 'souham',
  name: 'Souham',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Joseph Souham, the general who directed the Republican French army at Tourcoing. The 1911 Tourcoing article names Generals Moreau and Souham for the victory of 1794. Joseph is not in that article, so the life uses Souham.',
  bio: {
    primary: 'Souham commanded the Republican army, with Moreau, that defeated the Austrians at Tourcoing in 1794.',
    secondary: 'Souham directed the Republican army at Tourcoing in 1794, with Moreau beside him in the command. The town lies near Lille in northern France. An Austrian force attacked, and the French army defeated it. His share was command of the winning side. The longer personal name is left out of this life. What remains is that victory over the Austrians.',
    university: 'Souham is the French commander whose Republican army, with Moreau, won at Tourcoing in 1794. He met an Austrian attack near Lille and held the ground until the day turned in his favour. The Austrians left the field they had tried to take. No table of battalions is adopted, and the longer form of his name is omitted because it is not shared. What remains is his conduct of the French army at Tourcoing, and the victory that sent the Austrian force off the ground. The year is 1794 alone. Later campaigns sit outside this life.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tourcoing', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tourcoing', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const hohenlinden1800Place: EraLine = {
  id: 'hohenlinden_1800_place',
  name: 'Hohenlinden',
  from: '1800-12-03',
  to: '1800-12-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 3 December 1800 Moreau’s French army defeated Archduke John’s Austrians at Hohenlinden, and an armistice followed.',
  waypoints: [{ name: 'Hohenlinden', lat: 48.1572696, lng: 11.9966653 }],
  sources: hohenlinden1800.sources,
};

export const hohenlinden1800Links: EraLink[] = [
  { lineId: 'hohenlinden_1800_place', eventId: 'hohenlinden_1800', at: 0 },
];

export const lodi1796Place: EraLine = {
  id: 'lodi_1796_place',
  name: 'Lodi and Milan',
  from: '1796-05-10',
  to: '1796-05-10',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 10 May 1796 Napoleon’s French army defeated an Austrian force at Lodi on the Adda, south-east of Milan.',
  waypoints: [
    { name: 'Lodi', lat: 45.3138248, lng: 9.5023941 },
    { name: 'Milan', lat: 45.4641943, lng: 9.1896346 },
  ],
  sources: lodi1796.sources,
};

export const lodi1796Links: EraLink[] = [
  { lineId: 'lodi_1796_place', eventId: 'lodi_1796', at: 0 },
  { lineId: 'lodi_1796_place', eventId: 'lodi_1796', at: 1 },
];

export const tourcoing1794Place: EraLine = {
  id: 'tourcoing_1794_place',
  name: 'Tourcoing and Lille',
  from: '1794',
  to: '1794',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'In 1794 Souham and Moreau’s Republican army defeated an Austrian force at Tourcoing, near Lille.',
  waypoints: [
    { name: 'Tourcoing', lat: 50.7235038, lng: 3.1605714 },
    { name: 'Lille', lat: 50.6365654, lng: 3.0635282 },
  ],
  sources: tourcoing1794.sources,
};

export const tourcoing1794Links: EraLink[] = [
  { lineId: 'tourcoing_1794_place', eventId: 'tourcoing_1794', at: 0 },
  { lineId: 'tourcoing_1794_place', eventId: 'tourcoing_1794', at: 1 },
];

export const bassano1796: EraEvent = {
  id: 'bassano_1796',
  date: '1796-09-08',
  precision: 'day',
  title: 'Battle of Bassano',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'wurmser'],
  note: 'Wikipedia dates the battle 8 September 1796 at Bassano, in the territory of the Republic of Venice, between a French army under Napoleon Bonaparte and Austrian forces led by Count Dagobert von Wurmser, and calls the result a French victory. The 1911 French Revolutionary Wars article says that on the 5th of September Wurmser was at Bassano, and that on the 8th he was attacked there and defeated, after Napoleon had marched into the Val Sugana. Count, Dagobert, and von are not in that article, so the life uses Wurmser. History of War also dates the battle of Bassano to 8 September 1796 and calls it a French victory on the Brenta. History of War names Vicenza as the town part of Wurmser’s army made for after the fight at Bassano. Napoleon already has a life.',
  mapNote: 'Bassano, where Napoleon’s French army defeated Wurmser’s Austrians on 8 September 1796.',
  story: {
    cause: 'Wurmser posted Austrian troops at the town of Bassano.',
    what: 'On 8 September 1796 Napoleon’s army attacked that post.',
    consequence: 'The Austrians were beaten, and the French took the town.',
  },
  levels: {
    primary: {
      cause: 'In September 1796 Wurmser placed part of his Austrian army at Bassano, and Napoleon brought French troops up to attack it.',
      what: 'The fight fell on 8 September 1796. Napoleon’s soldiers defeated the Austrians Wurmser had posted at Bassano.',
      consequence: 'Bassano ended as a French success. Wurmser’s men did not keep the town, and the French held the result.',
    },
    secondary: {
      cause: 'The second Austrian attempt to relieve Mantua had carried Wurmser to Bassano with part of his army. Napoleon, coming down from the mountains, chose to strike that post rather than let the Austrians march on. The opening is that decision to attack a posted body, not a chance meeting of patrols on the road. No fresh declaration was required. The war already under way simply came to a head at the town.',
      what: 'Fighting occupied 8 September 1796 at Bassano. French soldiers under Napoleon assaulted the position Wurmser had taken up, and the Austrian troops did not keep the town. The day closed with the French in possession of the place they had attacked. No strength is stored, and no clock hour of the first shot is kept. The course of the date is the French success and the failure of the Austrian stand.',
      consequence: 'When the fighting closed, Wurmser’s body had been beaten and Bassano stayed with the French. Napoleon’s host was the side that won. The Austrians did not reverse that result on the field. Later miles towards Mantua belong to other dates. What 8 September 1796 settled is a French victory at Bassano over the Austrian force that had tried to hold the town.',
    },
    university: {
      cause: 'Early in September 1796 Wurmser had brought an Austrian army down towards the plains and posted a part of it at Bassano. Napoleon, who had been operating farther north, turned after that body and accepted battle at the town rather than let it slip away towards Mantua. The choice to strike there, instead of waiting on another road, is what produced the engagement of 8 September. No separate conflict was declared that morning. The armies already committed to the Italian season simply met where the pursuit and the posted force had come together. The wider war was already open. This day did not invent a new one.',
      what: 'The business at Bassano on 8 September 1796 was a battle the French won. Napoleon sent his men against the Austrian post Wurmser had formed, and the defence could not keep the town. Assault after the opening contact carried the place. Wurmser remained the commander named for the side that lost the field. Particular battalions and any count of the fallen stay out. The work preserved is the defeat of that Austrian force at Bassano and the French hold on the result through the date.',
      consequence: 'Victory at Bassano left Napoleon’s army the side that had won, and it cost Wurmser the stand he had made in the town. The men who had tried to hold Bassano did not remain in possession when the fighting stopped. A longer chase towards Mantua belongs to the days after. The consequence kept for 8 September 1796 is the French victory at Bassano and the failure of that Austrian defence. The day turned a posted stand into a lost field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bassano', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://www.historyofwar.org/articles/battles_bassano_1796.html', publisher: 'History of War' },
  ],
};

export const bassano1796Place: EraLine = {
  id: 'bassano_1796_place',
  name: 'Bassano to Vicenza',
  from: '1796-09-08',
  to: '1796-09-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'On 8 September 1796 Napoleon’s French army defeated Wurmser’s Austrians at Bassano, and the pursuit ran on toward Vicenza.',
  waypoints: [
    { name: 'Bassano', lat: 45.767146, lng: 11.7343807 },
    { name: 'Vicenza', lat: 45.5462770, lng: 11.5566829 },
  ],
  sources: bassano1796.sources,
};

export const bassano1796Links: EraLink[] = [
  { lineId: 'bassano_1796_place', eventId: 'bassano_1796', at: 0 },
  { lineId: 'bassano_1796_place', eventId: 'bassano_1796', at: 1 },
];

export const wurmser: EraFigure = {
  id: 'wurmser',
  name: 'Wurmser',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia styles him Count Dagobert von Wurmser, the leader of the Austrian forces defeated at Bassano on 8 September 1796. The 1911 French Revolutionary Wars article says Wurmser was at Bassano and was attacked and defeated there on the 8th. Count, Dagobert, and von are not in that article, so the life uses Wurmser.',
  bio: {
    primary: 'Wurmser led the Austrians whom Napoleon’s French army defeated at Bassano on 8 September 1796.',
    secondary: 'Wurmser commanded the Austrian army that met Napoleon at Bassano. On 8 September 1796 the French defeated the force he had posted in the town. His part was command of the side that lost the field. The longer style of his title is left out of this life. The date is that September day, and the result is the Austrian defeat at Bassano.',
    university: 'Wurmser is the Austrian commander who fought Napoleon at Bassano on 8 September 1796 and lost. He led the army that received the French attack, and those troops did not hold the town when the day ended. The longer personal style is left out of this life. No strength of his army is stored. What remains is his conduct of the Austrians at Bassano and the defeat that closed the fight. The date is that September day alone. Later marches towards Mantua sit outside this life.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Bassano', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const arcole1796: EraEvent = {
  id: 'arcole_1796',
  date: '1796-11-15',
  precision: 'day',
  title: 'Battle of Arcole',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte'],
  note: 'Wikipedia calls the fight the Battle of Arcole or the Battle of Arcola, dates it 15–17 November 1796, and places it 16 miles south-east of Verona, between French forces under Napoleon Bonaparte and an Austrian army. The 1911 Arcola article calls Arcola a village of northern Italy, 16 miles east-south-east of Verona, and says the battle of Arcola on the 15th, 16th and 17th of November 1796 was won by the French under General Napoleon Bonaparte over the Austrians commanded by Allvintzy. Allvintzy and József Alvinczi are not the same spelling, so no Austrian life is filed. Napoleon already has a life. The village used for the pin is Arcole in the province of Verona.',
  mapNote: 'Arcole, south-east of Verona, where Napoleon’s French army beat the Austrians from 15 to 17 November 1796.',
  story: {
    cause: 'Napoleon brought a French army to the village of Arcole.',
    what: 'Fighting there lasted from 15 to 17 November 1796.',
    consequence: 'The French won, and the Austrians left the village.',
  },
  levels: {
    primary: {
      cause: 'In November 1796 Napoleon led French troops to Arcole, a village south-east of Verona, and met an Austrian army.',
      what: 'The fight occupied 15 to 17 November 1796. Napoleon’s soldiers beat the Austrians and took the village of Arcole.',
      consequence: 'Arcole closed as a French victory. The Austrian army did not keep the village, and Napoleon’s men held the result.',
    },
    secondary: {
      cause: 'The Italian campaign of 1796 had brought the host Napoleon directed up to Arcole, a village standing south-east of Verona. An Austrian army was posted to meet him there. He chose to attack across three days rather than leave that village in Austrian hands. The opening is that decision to force a way through a posted enemy, not a lost patrol on an empty lane. No fresh declaration was required. The war already under way simply came to a head at Arcole.',
      what: 'Fighting occupied 15, 16 and 17 November 1796 at Arcole. French soldiers under Napoleon assaulted the Austrian position and carried the contest through the village. The opposing troops did not keep the advantage once the passage had been forced. No strength is stored, and no neighbouring hamlet is added. The course of those days is the French success at Arcole and the failure of the Austrian stand.',
      consequence: 'When the fighting closed, the Austrian body had been beaten and the village of Arcole stayed with the French. Napoleon’s host was the side that won. The Austrians did not reverse that result on the field. Later miles towards Verona belong to other dates. What those November days settled is a French victory at Arcole over the Austrian force that had tried to hold the village.',
    },
    university: {
      cause: 'By the middle of November 1796 Napoleon had gathered a French army and turned it towards a fight at Arcole, south-east of Verona. An Austrian force was ready to receive the blow. Accepting battle at that village, rather than slipping past towards the open road, is the choice that produced the engagement. No separate conflict was declared that week. The armies already committed to the Italian season simply fought where the advance and the covering force had met. The wider war was already open. This meeting did not invent a new one.',
      what: 'The business at Arcole from 15 to 17 November 1796 was a battle the French won. Napoleon sent his men against the Austrian post, and the defence could not keep the village. Assault after the opening contact carried the place. He remained the commander named for the winning side. Particular battalions and any count of the fallen stay out. The work preserved is the defeat of that Austrian force at Arcole and the French hold on the result through those three days.',
      consequence: 'Victory at Arcole left Napoleon’s army the side that had won, and it cost the Austrians the stand they had made at the village. The men who had tried to bar the way did not remain in possession when the fighting stopped. A longer chase belongs to the days after. The consequence kept for 15 to 17 November 1796 is the French victory at Arcole and the failure of that Austrian defence. The fight turned a posted stand into a lost field beside Verona.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arcole', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Arcola', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const arcole1796Place: EraLine = {
  id: 'arcole_1796_place',
  name: 'Arcole and Verona',
  from: '1796-11-15',
  to: '1796-11-17',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'From 15 to 17 November 1796 Napoleon’s French army defeated an Austrian force at the village of Arcole, south-east of Verona.',
  waypoints: [
    { name: 'Arcole', lat: 45.3582108, lng: 11.2860916 },
    { name: 'Verona', lat: 45.4384958, lng: 10.9924122 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arcole', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Arcola', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const arcole1796Links: EraLink[] = [
  { lineId: 'arcole_1796_place', eventId: 'arcole_1796', at: 0 },
  { lineId: 'arcole_1796_place', eventId: 'arcole_1796', at: 1 },
];

export const rivoli1797: EraEvent = {
  id: 'rivoli_1797',
  date: '1797-01-14',
  precision: 'day',
  title: 'Battle of Rivoli',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte', 'joubert'],
  note: 'Wikipedia dates the battle 14 January 1797 near the village of Rivoli, then in the Republic of Venice, and says General Napoleon Bonaparte’s French Army of Italy defeated an Austrian army. Its location line names Rivoli Veronese. The Fondation Napoléon page says Rivoli Veronese, a commune in the province of Verona, was the place of the battle of Rivoli on 14 January 1797, and that Bonaparte, seconded by Joubert, won over the Austrian troops. Barthélemy is on the Wikipedia page only, so the life uses Joubert. Alvinczi and Alvinczy are not the same spelling, so no Austrian life is filed. Masséna already has a life. Napoleon already has a life.',
  mapNote: 'Rivoli Veronese, where Napoleon and Joubert’s French army defeated the Austrians on 14 January 1797.',
  story: {
    cause: 'Joubert held a French post at Rivoli Veronese.',
    what: 'On 14 January 1797 the French beat the Austrians there.',
    consequence: 'Napoleon and Joubert kept the field after that victory.',
  },
  levels: {
    primary: {
      cause: 'In January 1797 Joubert’s French troops held Rivoli Veronese, and Napoleon brought more of the army up against an Austrian attack.',
      what: 'The battle fell on 14 January 1797. Napoleon and Joubert defeated the Austrians and kept Rivoli Veronese.',
      consequence: 'Rivoli Veronese remained a French victory. The Austrian attack failed, and the French army held the ground.',
    },
    secondary: {
      cause: 'The closing winter of the Italian campaign found Joubert already posted at Rivoli Veronese when an Austrian army came against that place. Napoleon rode up and chose to stand rather than give the village away. The collision was a set battle on ground the French meant to keep, not a brush between foraging parties. No new war was opened for the morning. The struggle already in motion simply reached its decision there.',
      what: 'Fighting filled 14 January 1797 at Rivoli Veronese. Joubert’s men met the Austrian onset, and Napoleon’s arrival turned the weight of the day to the French. The opposing troops did not keep the advantage once that reinforcement had told. No roll of guns is stored, and no clock hour of the first shot is kept. The action preserved is the defeat of that Austrian attack on the January date.',
      consequence: 'Victory at Rivoli Veronese left Napoleon and Joubert’s army the side that had won, and it drove the Austrians off the field. The attack that had come against the village failed. Later miles of any pursuit belong to other dates. What 14 January 1797 settled is the French success and the failure of that Austrian effort to break the post.',
    },
    university: {
      cause: 'By 14 January 1797 Joubert had a French division at Rivoli Veronese, and an Austrian army was ready to attack it. Napoleon came onto that ground and accepted battle there, rather than slipping away from the village. Choosing to stand, and choosing to meet the onset instead of falling back before contact, is what produced the engagement. The two French commanders shared the direction of the day once Napoleon arrived. The wider war was already open. This morning did not invent a new one. The hosts already in the field simply met where the attack and the covering post had come together.',
      what: 'The business at Rivoli Veronese on 14 January 1797 was a battle the French troops won. Joubert’s men received the Austrian attack, and Napoleon fed further strength into the line until the advantage lay with them. The Austrians could not turn the day back once that counterstroke had run. Particular battalions and any count of the fallen stay out. The work preserved is the defeat of that Austrian attack and the French hold on the field through the date. No village clock of the afternoon is kept.',
      consequence: 'A French victory at Rivoli Veronese fixed the defeat of the Austrian army that had come against the village. Napoleon and Joubert were the commanders of the side that had won. The men who had stood against them did not remain in possession when the fighting stopped. A pursuit is not the result kept here. Roads named for a withdrawal sit outside this date. The consequence kept for 14 January 1797 is the lost Austrian attack and the French hold on Rivoli Veronese.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rivoli', publisher: 'Wikipedia' },
    { url: 'https://www.napoleon.org/en/magazine/places/rivoli-2/', publisher: 'Fondation Napoléon' },
  ],
};

export const joubert: EraFigure = {
  id: 'joubert',
  name: 'Joubert',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Barthélemy Joubert, the French general holding the post east of Lake Garda whom the Austrians tried to overwhelm before the battle of Rivoli. The Fondation Napoléon page says Bonaparte, seconded by Joubert, won at Rivoli Veronese on 14 January 1797. Barthélemy is not on that page, so the life uses Joubert.',
  bio: {
    primary: 'Joubert commanded the French post at Rivoli Veronese, and on 14 January 1797 he and Napoleon defeated the Austrians there.',
    secondary: 'Joubert held the French troops at Rivoli Veronese when an Austrian army came against that village in January 1797. On 14 January Napoleon joined him, and together they defeated the attack. His share was command of the post that received the onset and then helped to win the day. The longer personal name is left out of this life. What remains is that victory over the Austrians at Rivoli Veronese.',
    university: 'Joubert is the French commander whose post at Rivoli Veronese met the Austrian attack of 14 January 1797. Napoleon arrived and the French defeated the force that had come against the village. Joubert’s men were already on the ground when the battle opened, and he remained with the side that won. No table of battalions is adopted, and the longer form of his name is omitted because it is not shared. What remains is his conduct of the French post at Rivoli Veronese, and the victory that sent the Austrian attack off the field. The date is that January day alone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rivoli', publisher: 'Wikipedia' },
    { url: 'https://www.napoleon.org/en/magazine/places/rivoli-2/', publisher: 'Fondation Napoléon' },
  ],
};

export const rivoli1797Place: EraLine = {
  id: 'rivoli_1797_place',
  name: 'Rivoli Veronese and Verona',
  from: '1797-01-14',
  to: '1797-01-14',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 14 January 1797 Napoleon and Joubert’s French army defeated an Austrian force at Rivoli Veronese, in the province of Verona.',
  waypoints: [
    { name: 'Rivoli Veronese', lat: 45.5721038, lng: 10.8117451 },
    { name: 'Verona', lat: 45.438496, lng: 10.992412 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rivoli', publisher: 'Wikipedia' },
    { url: 'https://www.napoleon.org/en/magazine/places/rivoli-2/', publisher: 'Fondation Napoléon' },
  ],
};

export const rivoli1797Links: EraLink[] = [
  { lineId: 'rivoli_1797_place', eventId: 'rivoli_1797', at: 0 },
  { lineId: 'rivoli_1797_place', eventId: 'rivoli_1797', at: 1 },
];

export const maida1806: EraEvent = {
  id: 'maida_1806',
  date: '1806',
  precision: 'year',
  title: 'Battle of Maida',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Britain', 'France'],
  figures: ['john_stuart'],
  note: 'Wikipedia dates the battle 4 July 1806 outside Maida in Calabria and names Jean Reynier. It says a British force under Major-General John Stuart sailed from Messina on 27 June. British Battles says that, on hearing of the departure of Stuart’s fleet from Messina, Reynier marched to Maida, and that the battle was fought on 4 July 1806. The 1911 Maida article calls Maida a town of Calabria in the province of Catanzaro, and says that in 1806 British troops under Sir John Stuart defeated the French under Regnier on the plain of Maida. The day, the word plain, the title Sir, and the spellings Reynier and Regnier are not shared, so the battle uses 1806, Maida, and John Stuart. Strengths differ and are omitted.',
  mapNote: 'John Stuart’s British force left Messina and fought at Maida in Calabria in 1806.',
  story: {
    cause: 'John Stuart led British soldiers to Maida in Calabria.',
    what: 'In 1806 those soldiers defeated the French force there.',
    consequence: 'The British kept the victory won at Maida.',
  },
  levels: {
    primary: {
      cause: 'A British expedition under John Stuart reached Maida, a Calabrian town, and found French troops waiting there.',
      what: 'The fight in 1806 went to Stuart. His men beat the French on that ground.',
      consequence: 'Maida ended as a British success, and the French force did not reverse it.',
    },
    secondary: {
      cause: 'During 1806 John Stuart had brought a British force into Calabria and drawn it up at Maida. French soldiers were posted to meet him at the town. He chose to give battle there rather than refuse the ground. The collision was a set action between those forces, not a skirmish of men who had lost the road. Arrival before a posted enemy is what opened the day.',
      what: 'Fighting in 1806 occupied the ground at Maida. Stuart’s soldiers attacked the French position and carried the contest through. The opposing troops did not keep the advantage once the British line had pressed home. No roll of battalions is copied, and no clock hour of the first shot is kept. The course of the year at that town is the British success and the failure of the French stand.',
      consequence: 'When the firing closed, the French body had been beaten and the result at Maida stayed with the British. Stuart’s host was the side that won. The French did not retake the field that day. Later miles along the Calabrian coast belong to other dates. What 1806 settled at Maida is a British victory over the French force that had tried to hold the ground.',
    },
    university: {
      cause: 'The Calabrian operations of 1806 set John Stuart’s British force against French troops gathered at Maida. Accepting battle at that town, rather than halting short of contact, is the choice that produced the engagement. No separate conflict was declared for the morning. The armies already committed to the season simply fought where his soldiers and the French had met. The wider war was already open. This meeting did not invent a new one.',
      what: 'The business at Maida in 1806 was a battle the British won. Stuart sent his men against the French post, and the defence could not keep the ground. He remained the commander named for the winning side. Particular companies and any count of the fallen stay out. The work preserved is the defeat of that French force at Maida and the British hold on the result through the year.',
      consequence: 'Victory at Maida left Stuart’s force the side that had won, and it cost the French the stand they had made at the town. The men who had tried to bar the way did not remain in possession when the fighting stopped. A longer pursuit belongs to later days. The consequence kept for 1806 is the British victory at Maida and the failure of that French defence. The fight turned a posted stand into a lost field in Calabria.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maida', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Maida', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://www.britishbattles.com/napoleonic-wars/battle-of-maida/', publisher: 'BritishBattles' },
  ],
};

export const johnStuart: EraFigure = {
  id: 'john_stuart',
  name: 'John Stuart',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Wikipedia calls him John Stuart, the British commander who won at Maida in 1806. The 1911 Maida article calls him Sir John Stuart. The title Sir is not in the Wikipedia sentence, so the life uses John Stuart.',
  bio: {
    primary: 'John Stuart commanded the British troops who defeated the French at Maida, in Calabria, in 1806.',
    secondary: 'John Stuart directed the British force that fought at Maida in Calabria during 1806. His soldiers defeated the French posted at that town. The life attached to his name is that command and that victory. No personal count of the fallen is stored. What remains is his conduct of the British troops who won at Maida.',
    university: 'Stuart is the British commander whose force beat the French at Maida in 1806. He had brought those soldiers into Calabria and gave battle at the town rather than refuse the ground. The French did not keep the field once the fighting turned. He remained with the side that won. No table of companies is adopted. What remains is his conduct of the British force at Maida, and the victory that closed the fight. The year of that battle is 1806.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maida', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Maida', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const maida1806Place: EraLine = {
  id: 'maida_1806_place',
  name: 'Messina to Maida',
  from: '1806',
  to: '1806',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In 1806 John Stuart’s British force left Messina and defeated a French army at Maida, in Calabria.',
  waypoints: [
    { name: 'Messina', lat: 38.1937571, lng: 15.5542082 },
    { name: 'Maida', lat: 38.8588409, lng: 16.3648239 },
  ],
  sources: maida1806.sources,
};

export const maida1806Links: EraLink[] = [
  { lineId: 'maida_1806_place', eventId: 'maida_1806', at: 0 },
  { lineId: 'maida_1806_place', eventId: 'maida_1806', at: 1 },
];

export const saalfeld1806: EraEvent = {
  id: 'saalfeld_1806',
  date: '1806-10-10',
  precision: 'day',
  title: 'Battle of Saalfeld',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Prussia'],
  figures: ['prince_louis_ferdinand'],
  note: 'Wikipedia dates the battle 10 October 1806 near Saalfeld in Thuringia and names Marshal Jean Lannes over a Prussian-Saxon force, with Prince Louis Ferdinand killed. The 1911 Saalfeld article dates a battle near Saalfeld on the 10th of October 1806 between the French and the Prussians, during which Prince Louis Ferdinand of Prussia was killed, and it calls Saalfeld a town in Thuringia. Lannes, the Saxon contingent, and the strengths are not in that article, so they are omitted.',
  mapNote: 'Saalfeld in Thuringia, where a French force defeated the Prussians on 10 October 1806 and Prince Louis Ferdinand was killed.',
  story: {
    cause: 'A French force met the Prussians near Saalfeld in Thuringia.',
    what: 'On 10 October 1806 the French defeated that Prussian body.',
    consequence: 'Prince Louis Ferdinand of Prussia was killed in the fight.',
  },
  levels: {
    primary: {
      cause: 'French troops came up to Saalfeld, a Thuringian town, where Prince Louis Ferdinand stood with a Prussian force.',
      what: 'The engagement on 10 October 1806 went to the French, who beat the Prussians near the town.',
      consequence: 'Prince Louis Ferdinand was killed, and the Prussian force he had led did not keep the field.',
    },
    secondary: {
      cause: 'Early in the Prussian campaign a French column reached the neighbourhood of Saalfeld in Thuringia. Prince Louis Ferdinand had a Prussian body posted to meet that column. The collision was a chosen battle on that ground, not a raid that stumbled on a convoy. He accepted the fight rather than fall back before contact. What opened 10 October was that decision, on both sides, to contest the approaches of the town.',
      what: 'Combat on 10 October 1806 ran against the Prussians. The French attack broke their stand near Saalfeld, and the day closed as a French success. Prince Louis Ferdinand remained with the side that lost. No strength is copied, and no neighbouring village is added. The course of the date is the French victory and the failure of the Prussian defence.',
      consequence: 'Saalfeld cost the Prussian body the field and cost Prince Louis Ferdinand his life. He was killed while the fight was under way. The French were the side left in possession of the result. Later miles of the campaign belong to other dates. What 10 October 1806 settled is that defeat, and the death of the prince who had commanded the Prussians.',
    },
    university: {
      cause: 'The autumn advance of 1806 brought a French column into Thuringia and against the Prussian force Prince Louis Ferdinand had gathered near Saalfeld. Meeting that column in battle, rather than slipping away from the town, is the choice that produced the engagement of 10 October. No fresh war was declared that morning. The armies already in motion simply met on ground the French approach had reached.',
      what: 'Fighting on 10 October 1806 filled the ground near Saalfeld. French soldiers gained the advantage and the Prussian stand failed. Prince Louis Ferdinand was still the commander named for the side that received the blow, and he was killed before the day ended. Particular battalions and any tally of prisoners stay out. The action preserved is the defeat of that Prussian force and the loss of its prince.',
      consequence: 'A French victory near Saalfeld removed Prince Louis Ferdinand from the war and left his Prussian command beaten. The men who had tried to hold the approaches did not remain in possession when the firing stopped. Movement after 10 October belongs to later days. The result kept for this date is the beating of that Prussian force and the death of the prince who led it. The day turned a posted stand into a lost field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Saalfeld', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Saalfeld', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const princeLouisFerdinand: EraFigure = {
  id: 'prince_louis_ferdinand',
  name: 'Prince Louis Ferdinand',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'Wikipedia and the 1911 Saalfeld article both name Prince Louis Ferdinand of Prussia at Saalfeld on 10 October 1806, and both record his death in that battle. A longer personal style is not required beyond the name they share.',
  bio: {
    primary: 'Prince Louis Ferdinand of Prussia led the Prussian force at Saalfeld on 10 October 1806, and he was killed in the battle.',
    secondary: 'Prince Louis Ferdinand commanded the Prussians who met a French force near Saalfeld in Thuringia. On 10 October 1806 that force was defeated, and he was killed during the fighting. His part is the command of the side that lost, and his death on that field. No roll of his battalions is copied. The life is that command and that loss near Saalfeld.',
    university: 'Prince Louis Ferdinand is the Prussian commander who offered battle near Saalfeld on 10 October 1806 and did not survive it. A French column beat the force he led, and he was killed while the engagement was still under way. The town lies in Thuringia, and the defeat belongs to the men he had posted there. What remains is his conduct of that Prussian body and his death in the fight. The date is that October day alone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Saalfeld', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Saalfeld', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const landshut1809: EraEvent = {
  id: 'landshut_1809',
  date: '1809-04',
  precision: 'month',
  title: 'Battle of Landshut',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['France', 'Austria'],
  figures: ['napoleon_bonaparte'],
  note: 'Wikipedia dates the battle 21 April 1809 at Landshut in Bavaria and names Johann von Hiller with the Austrians. The 1911 Landshut article says that in April 1809 Napoleon defeated the Austrians there and the town was stormed by his troops, and it calls Landshut a town in the kingdom of Bavaria on the Isar. The day and Hiller’s name are not in that article, so they are omitted. Strengths differ and are omitted. Napoleon already has a life.',
  mapNote: 'Napoleon’s army stormed Landshut in April 1809, and the fighting then moved on to Eckmühl, the village also called Eggmühl.',
  story: {
    cause: 'Napoleon brought his army to the Bavarian town of Landshut.',
    what: 'In April 1809 his soldiers overcame the Austrians and seized the town.',
    consequence: 'Landshut remained with Napoleon after that Austrian defeat.',
  },
  levels: {
    primary: {
      cause: 'The 1809 war found Napoleon leading men into Bavaria, towards Landshut, where an Austrian body had taken post.',
      what: 'April brought the trial. His men beat that body and carried Landshut by assault.',
      consequence: 'Once the assault ended, the Austrians no longer held Landshut, and Napoleon’s command kept it.',
    },
    secondary: {
      cause: 'Spring fighting in Bavaria had drawn Napoleon toward the Isar town of Landshut, and Austrians were already posted there to bar him. He accepted a battle for the place instead of marching around it. The opening was that choice to strike a defended town, not a lost patrol on an empty road. No fresh quarrel was declared for the morning. The season{A}s war simply came to a head at Landshut.',
      what: 'Through April 1809 the struggle went against the Austrian post. Soldiers under Napoleon pressed until the defence of Landshut broke and the town was taken by storm. Hours of particular batteries are omitted, and no neighbouring hamlet is added to the course. What the month stores is that assault, the collapse of the Austrian stand, and the capture of the town.',
      consequence: 'Landshut did not stay an Austrian strongpoint. The force Napoleon directed was left in possession after the storm. Roads taken later that spring belong to other dates and are not this result. No shared list of the wounded is repeated. April 1809 closed with the Austrians beaten at Landshut and with his army holding the town.',
    },
    university: {
      cause: 'By the middle of the 1809 campaign the French advance and an Austrian defence had met at Landshut in Bavaria. The river town was the point the Austrians tried to keep, and Napoleon chose to fight them there rather than slip past toward another crossing. That decision, not an accidental meeting of foragers, produced the engagement. The wider contest was already under way. Nothing about this month invented a separate war.',
      what: 'Combat during April filled the approaches and then the streets. Napoleon’s host gained the upper hand, the Austrian resistance failed, and Landshut was stormed. He stayed the general named for the side that broke in. Rolls of regiments and any precise toll of the fallen are left aside. The labour preserved is the overthrow of the Austrian defence and the taking of that Bavarian town in April 1809.',
      consequence: 'Possession of Landshut changed with the storm. The Austrian body that had tried to hold the town lost both the fight and the place. Napoleon’s men were the side still there when the firing stopped. A chase beyond the walls is a later story. The result kept for April 1809 is that Austrian failure and the French hold on Landshut. A posted defence had become a town the Austrians no longer owned.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Landshut_(1809)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Landshut', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Eckm%C3%BChl', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const landshut1809Place: EraLine = {
  id: 'landshut_1809_place',
  name: 'Landshut to Eggmühl',
  from: '1809-04',
  to: '1809-04',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In April 1809 Napoleon’s army stormed Landshut, and the fighting then moved on to Eckmühl, the Bavarian village also called Eggmühl.',
  waypoints: [
    { name: 'Landshut', lat: 48.5362170, lng: 12.1516551 },
    { name: 'Eggmühl', lat: 48.8440160, lng: 12.1824334 },
  ],
  sources: landshut1809.sources,
};

export const landshut1809Links: EraLink[] = [
  { lineId: 'landshut_1809_place', eventId: 'landshut_1809', at: 0 },
  { lineId: 'landshut_1809_place', eventId: 'landshut_1809', at: 1 },
];
export const aboukir1799: EraEvent = {
  id: 'aboukir_1799',
  date: '1799-07-25',
  precision: 'day',
  title: 'Battle of Aboukir',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['France', 'Turkey'],
  figures: ['napoleon_bonaparte'],
  note: 'Wikipedia dates the battle 25 July 1799 and calls the place Abukir, also Aboukir. It names an Ottoman army under Mustafa Pasha and says that army was annihilated. The 1911 French Revolutionary Wars article dates Napoleon’s victory at Aboukir on 25 July 1799 and calls the enemy a Turkish army that had landed there. Mustafa Pasha’s name, the spelling Abu Qir, and the strengths are not in both accounts, so they are omitted. Napoleon already has a life.',
  mapNote: 'Acre, where the French siege failed, and Aboukir, where the Turkish landing was destroyed on 25 July 1799.',
  story: {
    cause: 'Napoleon came back to Egypt and found a Turkish army at Aboukir.',
    what: 'On 25 July 1799 his soldiers destroyed that army.',
    consequence: 'The force that had landed at Aboukir was wiped out.',
  },
  levels: {
    primary: {
      cause: 'Once the Syrian enterprise was given up, Napoleon led the Army of the Orient back to the Egyptian shore. A Turkish force had already come ashore at Aboukir and blocked him.',
      what: 'The clash on 25 July 1799 broke the Turkish stand. Napoleon’s soldiers overran the men who had disembarked and ended their hold on Aboukir.',
      consequence: 'Aboukir closed as a French success. The Turkish body that had landed there was destroyed and could not keep the landing.',
    },
    secondary: {
      cause: 'Syria lay behind him when the French commander turned his host back along the Egyptian coast. Aboukir was occupied. A Turkish army had landed there so that French control of Egypt could be challenged at the landing itself. He accepted battle on that ground rather than slip inland past the newcomers. The opening was that decision, inside a war already under way, and not a quarrel invented for the morning of 25 July.',
      what: 'Fighting on 25 July 1799 went against the men who had just left their ships. Pressure from Napoleon continued until the Turkish formation at Aboukir collapsed, and the date closed with that formation destroyed. No battalion roll is stored, and no clock hour of the first shot is kept. What remains of the day is the overthrow of the landing force and the French possession of the result. The ground that had received those troops did not stay in their hands.',
      consequence: 'After the firing ended, the Turkish army at Aboukir had been annihilated and the success remained Napoleon’s. His soldiers were the side that had broken the landing. The newcomers did not recover that ground before night. Movement after that date belongs elsewhere. What 25 July 1799 settled is a destroyed Turkish army and a French victory at the place where those men had landed.',
    },
    university: {
      cause: 'Abandonment of the Syrian enterprise brought Napoleon and the Army of the Orient onto Egyptian soil again in the summer of 1799. A Turkish army, carried by sea, had already established itself at Aboukir and meant to contest French occupation from that landing. Choosing to engage there, rather than to pass the landing and seek another road, is the decision that produced the action of 25 July. No separate conflict was opened that morning. France was already fighting in Egypt, and the Turkish disembarkation was an effort to expel that occupation. The two hosts met because one had returned from the north and the other had only just stepped ashore.',
      what: 'The labour of 25 July 1799 was the extinction of the Turkish army at Aboukir. Napoleon sent his soldiers against the men who had landed, and the defence could not keep its footing once the attack had been pressed home. He remained the general named for the side that prevailed. Particular companies and any tally of the fallen stay out of the account. The work preserved is the destruction of that landed force and the French retention of the field through the day. A landing occupied by newcomers became ground they no longer held.',
      consequence: 'Victory at Aboukir left the Turkish army destroyed and Napoleon’s host the side still in possession when the fighting stopped. The men who had tried to bar the French return did not remain on the ground they had taken from the sea. What 25 July 1799 keeps is the failure of that landing and the French success at Aboukir. An attempt to throw the occupation out had become a lost field on the Egyptian coast.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Abukir_(1799)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const calatafimi1860: EraEvent = {
  id: 'calatafimi_1860',
  date: '1860-05-15',
  precision: 'day',
  title: 'Battle of Calatafimi',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Italy', 'Naples'],
  figures: ['giuseppe_garibaldi'],
  note: 'Wikipedia dates the battle 15 May 1860 at Calatafimi in Sicily, names Giuseppe Garibaldi, and says his men had landed at Marsala four days earlier. It calls the opponents troops of the Kingdom of the Two Sicilies. The 1911 life of Garibaldi says he sailed on 5 May 1860, landed at Marsala on 11 May, and that the Neapolitan troops were routed at Calatafimi on 15 May. The landing day is 11 May in that life and four days before the battle on the Wikipedia page, so the march opens in May. Redshirts and the strengths are not in the 1911 sentence, so they are omitted.',
  mapNote: 'Marsala, where Garibaldi’s men landed in May 1860, and Calatafimi, where they routed the Neapolitan troops on 15 May.',
  story: {
    cause: 'Giuseppe Garibaldi’s men landed at Marsala and went on to Calatafimi.',
    what: 'On 15 May 1860 they routed the Neapolitan troops there.',
    consequence: 'The Neapolitan force at Calatafimi did not hold the field.',
  },
  levels: {
    primary: {
      cause: 'In May 1860 Giuseppe Garibaldi brought his men ashore at Marsala, in Sicily, and took the road that led to Calatafimi.',
      what: 'The action on 15 May went to Garibaldi. His men beat the Neapolitan troops posted at Calatafimi and drove them from that ground.',
      consequence: 'Calatafimi ended as his success. The Neapolitan body that had tried to stop the march did not keep the place.',
    },
    secondary: {
      cause: 'The crossing from the mainland had already put Giuseppe Garibaldi’s men on Sicilian soil at Marsala when May 1860 turned them inland. Calatafimi lay on the road they followed. Neapolitan troops were drawn up there to bar the way. He chose to meet that body rather than halt short of contact. The collision was a set fight between the men who had just landed and the troops sent to stop them, not a lost patrol on an empty lane. Arrival before a posted enemy is what opened the day.',
      what: 'Combat on 15 May 1860 occupied the ground at Calatafimi. Garibaldi’s men attacked the Neapolitan position and carried the contest through. The opposing troops did not keep the advantage once his line had pressed home. No list of companies is copied, and no hour of the first shot is stored. The course of that May date is the men’s success and the failure of the Neapolitan stand on the road from Marsala.',
      consequence: 'When the firing closed, the Neapolitan troops had been routed and the result at Calatafimi stayed with Garibaldi. His men were the side that won. The men who had tried to block the road did not retake the field that day. Later miles of the expedition belong to other dates. What 15 May 1860 settled is a Neapolitan defeat at Calatafimi after the landing at Marsala, and a march that the opposing force could not halt.',
    },
    university: {
      cause: 'Sicily in May 1860 set Giuseppe Garibaldi’s men, freshly landed at Marsala, against Neapolitan troops gathered at Calatafimi. Accepting battle at that town, rather than refusing the ground or slipping around it, is the choice that produced the engagement of 15 May. No separate war was declared for the morning. The expedition already committed to the island simply fought where the road from the landing had brought it. The wider contest on Sicily was already open. This meeting did not invent a new one.',
      what: 'The business at Calatafimi on 15 May 1860 was a fight the men won. Garibaldi sent his men against the Neapolitan post, and the defence could not keep the ground once the attack had been driven in. He remained the commander named for the winning side. Particular battalions and any count of the wounded stay out. The labour preserved is the rout of that Neapolitan force and the men’s hold on the result through the day. A posted stand on the inland road became a field the defenders no longer owned.',
      consequence: 'Success at Calatafimi left Garibaldi’s men the side that had won, and it cost the Neapolitan troops the stand they had made after his landing at Marsala. The men who had tried to bar the way did not remain in possession when the firing stopped. A longer advance belongs to later days. The consequence kept for 15 May 1860 is the men’s victory at Calatafimi and the failure of that Neapolitan defence. The fight turned a blocking position into a lost field in Sicily.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Calatafimi', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Garibaldi,_Giuseppe', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const calatafimi1860March: EraLine = {
  id: 'calatafimi_1860_march',
  name: 'Marsala to Calatafimi',
  from: '1860-05-15',
  to: '1860-05-15',
  domain: 'land',
  routeKind: 'march',
  mover: 'Italy',
  summary: 'In May 1860 Garibaldi’s men landed at Marsala and on 15 May routed the Neapolitan troops at Calatafimi.',
  waypoints: [
    { name: 'Marsala', lat: 37.7979221, lng: 12.4342091 },
    { name: 'Calatafimi', lat: 37.9136378, lng: 12.8618933 },
  ],
  sources: calatafimi1860.sources,
};

export const calatafimi1860Links: EraLink[] = [
  { lineId: 'calatafimi_1860_march', eventId: 'calatafimi_1860', at: 0 },
  { lineId: 'calatafimi_1860_march', eventId: 'calatafimi_1860', at: 1 },
];

export const giuseppeGaribaldi: EraFigure = {
  id: 'giuseppe_garibaldi',
  name: 'Giuseppe Garibaldi',
  role: 'commander',
  country: 'Italy',
  allegiance: 'Italy',
  note: 'Wikipedia calls him Giuseppe Garibaldi, the commander whose men landed at Marsala and fought at Calatafimi on 15 May 1860. The 1911 article is headed Garibaldi, Giuseppe, and says the Neapolitan troops were routed at Calatafimi on 15 May after he had landed at Marsala.',
  story: 'He directed the island march. Posted troops were beaten on that road.',
  bio: {
    primary: 'Giuseppe Garibaldi commanded the men who landed at Marsala in May 1860 and routed the Neapolitan troops at Calatafimi on 15 May.',
    secondary: 'Giuseppe Garibaldi directed the men who came ashore at Marsala and fought at Calatafimi on 15 May 1860. His men routed the Neapolitan troops posted on that road in Sicily. The life attached to his name is that landing, that march, and that victory. No personal count of the fallen is stored. What remains is his conduct of the men who beat the Neapolitan force at Calatafimi.',
    university: 'Garibaldi is the commander whose men landed at Marsala in May 1860 and beat the Neapolitan troops at Calatafimi on 15 May. He had brought those men to Sicily and gave battle at the town rather than refuse the ground. The Neapolitan force did not keep the field once the fighting turned. He remained with the side that won. No table of companies is adopted. What remains is his conduct of the men at Calatafimi, and the rout that closed the fight. The date of that battle is 15 May 1860.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Calatafimi', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Garibaldi,_Giuseppe', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const magdala1868: EraEvent = {
  id: 'magdala_1868',
  date: '1868',
  precision: 'year',
  title: 'Battle of Magdala',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'Abyssinia'],
  figures: ['robert_napier'],
  note: 'Wikipedia places the fight at Magdala in April 1868, during the British Expedition to Abyssinia, and names Robert Napier. It says the city was burned. The 1911 Magdala article calls Magdala a stronghold in Abyssinia, the goal of the English Expedition of 1868, and says the rock was burned by order of Sir Robert Napier. Wikipedia names Emperor Tewodros II. The 1911 article names the emperor Theodore. Those names are not the same, so no Abyssinian life was added. The April days, the title Sir, and the distance from the coast are omitted.',
  mapNote: 'Magdala in Abyssinia, where Robert Napier’s British expedition fought in 1868 and burned the place.',
  story: {
    cause: 'Robert Napier led a British expedition to Magdala in Abyssinia.',
    what: 'In 1868 his force fought there and burned the stronghold.',
    consequence: 'Magdala did not remain a standing fortress after that burning.',
  },
  levels: {
    primary: {
      cause: 'A British expedition under Robert Napier was sent to Abyssinia in 1868 and made Magdala, the southern stronghold, its object.',
      what: 'The struggle that year went to Napier. His soldiers fought at Magdala and afterwards burned the place.',
      consequence: 'Magdala closed as a British success. The stronghold he had come to take was burned and left ruined.',
    },
    secondary: {
      cause: 'During 1868 Robert Napier had brought a British expedition into Abyssinia and drawn it up against Magdala. That natural stronghold was the goal of the march from the coast. He chose to fight for the place rather than turn aside from it. The collision was a set action at the fortress, not a skirmish of men who had lost the road. Arrival before a defended height is what opened the campaign’s last blow. No fresh quarrel was declared for the season. The expedition simply came to a head at Magdala.',
      what: 'Fighting in 1868 occupied the approaches of Magdala. Napier’s soldiers attacked the Abyssinian position and carried the contest through. The opposing troops did not keep the advantage once the British line had pressed home. No roll of battalions is copied, and no clock hour of the first shot is kept. The course of the year at that stronghold is the British success, the failure of the defence, and the burning of Magdala after the place had been taken.',
      consequence: 'When the firing closed, Magdala had been taken and then burned, and the result stayed with the British. Napier’s host was the side that won. The fortress did not remain a standing stronghold once his men had fired it. Later miles back to the coast belong to other dates. What 1868 settled at Magdala is a British victory and a fortress left burned. The expedition that had made the place its goal did not leave it intact.',
    },
    university: {
      cause: 'The Abyssinian operations of 1868 set Robert Napier’s British expedition against the stronghold of Magdala. Accepting battle at that fortress, rather than halting short of contact, is the choice that produced the engagement. No separate conflict was declared for the season. The force already committed to the inland march simply fought where the goal of the expedition stood. The wider quarrel was already open. This meeting did not invent a new one. Magdala was the fortress the column had come to reach, and Napier chose to strike it.',
      what: 'The business at Magdala in 1868 was a fight the British won and a fortress they then destroyed. Napier sent his men against the defence, and the defenders could not keep the height. He remained the commander named for the winning side. Particular companies and any count of the fallen stay out. The work preserved is the defeat of that defence, the British hold on the result through the year, and the burning of Magdala once the place was in his hands. A defended height became a fortress the defenders no longer owned.',
      consequence: 'Victory at Magdala left Napier’s expedition the side that had won, and it cost the defenders the fortress they had tried to hold. The men who had barred the way did not remain in possession when the firing stopped. Burning followed the capture, so the fortress itself did not survive the year as a standing place. A return to the coast belongs to later days. The consequence kept for 1868 is the British victory at Magdala and the destruction of that stronghold. The fight turned a fortress into a burned field in Abyssinia.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magdala', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Magdala', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const robertNapier: EraFigure = {
  id: 'robert_napier',
  name: 'Robert Napier',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Wikipedia calls him Robert Napier, the British commander at Magdala in 1868. The 1911 Magdala article calls him Sir Robert Napier and says the rock was burned by his order. The title Sir is not in the Wikipedia sentence, so the life uses Robert Napier.',
  bio: {
    primary: 'Robert Napier commanded the British expedition that fought at Magdala in Abyssinia in 1868 and burned the stronghold.',
    secondary: 'Robert Napier directed the British force that reached Magdala in Abyssinia during 1868. His soldiers fought there, took the stronghold, and burned it. The life attached to his name is that command and that destruction. No personal count of the fallen is stored. What remains is his conduct of the expedition that burned Magdala.',
    university: 'Napier is the British commander whose expedition fought at Magdala in 1868 and burned the stronghold. He had brought those soldiers into Abyssinia and gave battle there rather than turn aside. The defence did not keep the place once the fighting turned. He remained with the side that won, and Magdala was burned after the victory. No table of companies is adopted. What remains is his conduct of the British force at Magdala, and the burning that followed the fight. The year of that expedition is 1868.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Magdala', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Magdala', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const arcis1814: EraEvent = {
  id: 'arcis_1814',
  date: '1814-03-20',
  precision: 'day',
  title: 'Battle of Arcis-sur-Aube',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria', 'Russia'],
  figures: ['napoleon_bonaparte', 'schwarzenberg'],
  note: 'Wikipedia dates the battle 20–21 March 1814 at Arcis-sur-Aube and names an Imperial French army under Napoleon against an Allied army led by Karl Philipp, Prince of Schwarzenberg. It describes a French withdrawal on the second day. The 1911 Arcis-sur-Aube article calls the place a town of eastern France and says a battle was fought there on the 20th and 21st of March 1814 between Napoleon and the Austro-Russian army under Schwarzenberg. The withdrawal is not in that article, so no winner is stated. Napoleon and Schwarzenberg already have lives.',
  mapNote: 'Arcis-sur-Aube in France, where Napoleon’s army fought Schwarzenberg’s army on 20 and 21 March 1814.',
  story: {
    cause: 'Napoleon’s host came to Arcis-sur-Aube in March 1814.',
    what: 'Schwarzenberg’s soldiers contested the ground over two days.',
    consequence: 'The meeting in France closed after the second day.',
  },
  levels: {
    primary: {
      cause: 'In March 1814 Napoleon led his army to Arcis-sur-Aube in France. Schwarzenberg’s army was on that ground to meet him.',
      what: 'The battle ran through 20 and 21 March 1814. Napoleon’s soldiers and Schwarzenberg’s army fought at Arcis-sur-Aube on both of those days.',
      consequence: 'Those two days at Arcis-sur-Aube were a battle between Napoleon and Schwarzenberg. The place was where the armies fought.',
    },
    secondary: {
      cause: 'March 1814 brought Napoleon’s host to Arcis-sur-Aube. Schwarzenberg commanded the army waiting on that ground in France. The meeting was a set battle between those two forces, not a stray skirmish away from the war. Arrival of Napoleon’s soldiers before that opposing host is what opened the action.',
      what: 'Fighting occupied 20 March 1814 and the day that followed. Napoleon’s men and the army under Schwarzenberg contested Arcis-sur-Aube across both dates. No battalion roll is copied, and no clock hour of the first shot is kept. The course of the pair of days is the battle itself at Arcis-sur-Aube.',
      consequence: 'When the second day closed, the armies had fought their battle at Arcis-sur-Aube. Napoleon and Schwarzenberg were the commanders named for the two sides. Later marches belong to other dates. What 20 and 21 March 1814 settled is that the battle at Arcis-sur-Aube had been fought.',
    },
    university: {
      cause: 'The campaign of March 1814 set Napoleon’s soldiers against the host Schwarzenberg commanded, and the ground of that meeting was Arcis-sur-Aube in France. Accepting battle there, rather than passing it by, is the choice that produced the engagement of the 20th and the 21st. No separate conflict was declared for those mornings. France was already at war, and this collision did not invent a new one. The two hosts met because one had come to Arcis-sur-Aube and the other stood there.',
      what: 'The business at Arcis-sur-Aube on 20 and 21 March 1814 was a battle between those hosts. Napoleon sent his soldiers against the army Schwarzenberg led, and the contest filled both days. Particular companies and any count of the wounded stay out. The labour preserved is the fight at Arcis-sur-Aube across that pair of dates. The place became the field on which the two armies spent those days.',
      consequence: 'The close of 21 March 1814 left the battle at Arcis-sur-Aube fought, with Napoleon and Schwarzenberg the commanders of the sides that had met. Movement after that second day belongs elsewhere. The consequence kept for the pair of dates is the engagement itself at Arcis-sur-Aube in France. Two days of battle had taken place where the hosts had come together. The meeting of those armies is what those dates keep.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Arcis-sur-Aube', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Arcis-sur-Aube', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const arcis1814Place: EraLine = {
  id: 'arcis_1814_place',
  name: 'Arcis-sur-Aube and Troyes',
  from: '1814-03-20',
  to: '1814-03-21',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 20 and 21 March 1814 Napoleon’s army fought Schwarzenberg’s army at Arcis-sur-Aube, north of Troyes.',
  waypoints: [
    { name: 'Arcis-sur-Aube', lat: 48.5362425, lng: 4.1421213 },
    { name: 'Troyes', lat: 48.2971626, lng: 4.0746257 },
  ],
  sources: arcis1814.sources,
};

export const arcis1814Links: EraLink[] = [
  { lineId: 'arcis_1814_place', eventId: 'arcis_1814', at: 0 },
  { lineId: 'arcis_1814_place', eventId: 'arcis_1814', at: 1 },
];

export const novara1849: EraEvent = {
  id: 'novara_1849',
  date: '1849',
  precision: 'year',
  title: 'Battle of Novara',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Sardinia', 'Austria'],
  figures: ['chrzanowski', 'radetzky'],
  note: 'Wikipedia dates the fighting from 22 March 1849 through dawn on 23 March at Novara, in the Kingdom of Sardinia, and calls Bicocca a borough of Novara. It names Field Marshal Joseph Radetzky von Radetz over the Austrian army and says Charles Albert abdicated after the Austrian forces occupied Novara. The 1911 life of Charles Albert dates the return to the field on 12 March 1849, gives the chief command to Chrzanowski, and says he was defeated at La Bicocca near Novara on the 23rd, after a Ticino crossing dated 20 April in that article. It says Charles Albert then asked terms of Radetzky and abdicated. The 1911 Novara article calls Novara a town of Piedmont, Italy, and says the 1849 battle led to the abdication of Charles Albert and an Austrian occupation of the city. The March day and the April day are not the same, so the card uses the year 1849. Joseph, Wojciech, the word Polish, and the strengths are omitted. Radetzky and Chrzanowski had no lives.',
  mapNote: 'Novara, where Radetzky’s Austrians defeated the army Chrzanowski commanded in 1849, and Charles Albert abdicated.',
  story: {
    cause: 'Sardinia’s king sent his host back to war in 1849.',
    what: 'The Austrian host broke that force at Novara.',
    consequence: 'He then gave up the crown he had worn.',
  },
  levels: {
    primary: {
      cause: 'Charles Albert, king of Sardinia, took the field again in 1849 and gave Chrzanowski command of the army. That army met Radetzky’s Austrians at Novara.',
      what: 'The battle at Novara went against the army Chrzanowski commanded. Radetzky’s Austrians defeated it and occupied Novara.',
      consequence: 'Charles Albert abdicated once the defeat was clear. Austrian troops held Novara after the battle.',
    },
    secondary: {
      cause: 'The pause between Sardinia and Austria did not hold. During 1849 the king returned to the field and set Chrzanowski over the soldiers he sent out. Radetzky directed the Austrians who received that force at Novara. Choosing to fight there, inside a war already under way, opened the action. No fresh quarrel was invented for the meeting.',
      what: 'Combat at Novara in 1849 turned against the soldiers Chrzanowski had posted. Pressure from the Austrian side continued until that body broke and left Novara in Radetzky’s hands. No list of companies is copied, and no hour of the first shot is stored. The course of the year at Novara is the overthrow of the army and the Austrian possession of the ground.',
      consequence: 'After the firing ended, the king had resigned the crown and Austrian soldiers remained in Novara. The force that had tried to beat them did not recover Novara. Later terms belong elsewhere. What 1849 settled is a broken army, an abdication, and an Austrian hold on the city.',
    },
    university: {
      cause: 'Sardinia’s renewal of the contest in 1849 placed Charles Albert’s host, Chrzanowski at its head, opposite the Austrians whom Radetzky conducted. Giving battle at Novara, rather than declining the ground, is the decision that produced the action. No separate war was opened that season. A kingdom already engaged with Austria simply fought where the hosts came together. The larger struggle was already in motion. This collision did not create another. Novara was where that return to campaigning reached its crisis.',
      what: 'The labour at Novara in 1849 was the ruin of the host Chrzanowski led. Radetzky’s Austrians kept up the attack until that force could not retain Novara. He stayed the general named for the side that prevailed. Particular battalions and any tally of the fallen stay outside the account. The work kept is the collapse of that host and the Austrian retention of Novara once the result was clear. A battlefield passed out of the hands of the army that had stood there.',
      consequence: 'Loss at Novara left the Austrian host in Novara and cost Charles Albert the crown he held as king of Sardinia. The soldiers who had hoped to beat that host did not keep possession when the struggle stopped. Resignation of the crown followed the loss. A later settlement belongs to another date. The result preserved for 1849 is the failure of that host at Novara, the king’s abdication, and the Austrian occupation of the city. The action turned a renewed campaign into a lost field in Piedmont.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Novara_(1849)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Charles_Albert', publisher: 'Encyclopaedia Britannica (1911)' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Novara', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const radetzky: EraFigure = {
  id: 'radetzky',
  name: 'Radetzky',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia calls him Field Marshal Joseph Radetzky von Radetz, the commander of the Austrian army at Novara in 1849. The 1911 life of Charles Albert names Radetzky as the general of whom the king asked terms after the defeat. Joseph and the title Field Marshal are not in that life, so the name used is Radetzky.',
  bio: {
    primary: 'Radetzky commanded the Austrian army that defeated Chrzanowski’s force at Novara in 1849 and occupied Novara.',
    secondary: 'Radetzky directed the Austrian army that fought at Novara in 1849. His soldiers defeated the force Chrzanowski commanded and held Novara after the battle. The life attached to his name is that command and that result. No personal count of the fallen is stored. What remains is his conduct of the Austrians at Novara.',
    university: 'Radetzky is the Austrian commander whose army fought at Novara in 1849 and beat the force Chrzanowski led. He had brought those soldiers to Novara and kept the field once the fighting turned. The opposing army did not remain in possession. He stayed with the side that won, and Austrian troops held Novara after the defeat. No table of companies is adopted. What remains is his conduct of the Austrian army at Novara in 1849.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Novara_(1849)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Charles_Albert', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const chrzanowski: EraFigure = {
  id: 'chrzanowski',
  name: 'Chrzanowski',
  role: 'commander',
  country: 'Sardinia',
  allegiance: 'Sardinia',
  note: 'Wikipedia lists Wojciech Chrzanowski among the commanders at Novara. The 1911 life of Charles Albert says the king gave the chief command to the Polish general Chrzanowski, who was defeated at La Bicocca near Novara. Wojciech and the word Polish are not shared, so the name used is Chrzanowski.',
  bio: {
    primary: 'Chrzanowski commanded the army that the Austrians defeated at Novara in 1849, before Charles Albert abdicated.',
    secondary: 'Chrzanowski held command of the army that met the Austrians at Novara in 1849. That force was defeated, and Novara passed to the Austrians. The life attached to his name is that command and that loss. No personal count of the fallen is stored. What remains is his conduct of the army beaten at Novara.',
    university: 'Chrzanowski is the commander whose army was defeated at Novara in 1849. He had been given that command for the return to the field, and the Austrians beat the force he led. Novara did not stay in his army’s hands. Charles Albert abdicated after the defeat. No table of companies is adopted. What remains is his conduct of the army at Novara, and the loss that closed the fight in 1849.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Novara_(1849)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Charles_Albert', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const novara1849Place: EraLine = {
  id: 'novara_1849_place',
  name: 'Novara and Milan',
  from: '1849',
  to: '1849',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Austria',
  summary: 'In 1849 Radetzky’s Austrians defeated the army Chrzanowski commanded at Novara, west of Milan, and Charles Albert abdicated.',
  waypoints: [
    { name: 'Novara', lat: 45.4464036, lng: 8.6196550 },
    { name: 'Milan', lat: 45.4641943, lng: 9.1896346 },
  ],
  sources: novara1849.sources,
};

export const novara1849Links: EraLink[] = [
  { lineId: 'novara_1849_place', eventId: 'novara_1849', at: 0 },
  { lineId: 'novara_1849_place', eventId: 'novara_1849', at: 1 },
];

export const castelfidardo1860: EraEvent = {
  id: 'castelfidardo_1860',
  date: '1860-09-18',
  precision: 'day',
  title: 'Battle of Castelfidardo',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['Sardinia', 'Papal States'],
  figures: ['enrico_cialdini'],
  note: 'Wikipedia dates the battle 18 September 1860 near Castelfidardo in the Marche, names Enrico Cialdini, and calls the result a Sardinian victory that kept the Papal forces from Ancona. History of War dates the battle 18 September 1860, calls it the chief action of the Piedmontese invasion of the Papal States, and says it split the Papal field army. It names General Cialdini. The 1911 life of Cialdini says he won the battle of Castelfidardo and took Ancona. The capture of Ancona is the sequel in that life, so the card stops at the defeat short of Ancona. The Papal commander’s name is not the same string on the Wikipedia page and the History of War page, so no Papal life was added.',
  mapNote: 'Castelfidardo in the Marches, where Enrico Cialdini’s column defeated the Papal army on 18 September 1860.',
  story: {
    cause: 'Piedmont’s soldiers crossed into Papal land during 1860.',
    what: 'Their column scattered the local force on 18 September.',
    consequence: 'That beaten body never came to Ancona still whole.',
  },
  levels: {
    primary: {
      cause: 'In September 1860 a Sardinian army invaded the Papal States. Enrico Cialdini’s column met the Papal troops at Castelfidardo, in the Marches.',
      what: 'The battle on 18 September 1860 went to the Sardinian side. Cialdini’s men defeated the Papal army at Castelfidardo.',
      consequence: 'The Papal field army did not stay whole, and it did not reach Ancona as one body. Castelfidardo remained a Sardinian victory.',
    },
    secondary: {
      cause: 'During September 1860 Piedmont sent soldiers into the Papal States, and Enrico Cialdini directed a column of that invasion. Papal troops were moving with Ancona as their aim when the column met them at Castelfidardo, in the Marches. He accepted battle there rather than let that body pass. The collision was a set fight inside an invasion already begun.',
      what: 'Combat on 18 September 1860 occupied the ground at Castelfidardo. Cialdini’s soldiers attacked the Papal position and carried the contest through. The opposing troops did not keep their advantage once his line had pressed home, and the Papal field army was split. No roll of battalions is copied, and no clock hour of the first shot is kept.',
      consequence: 'When the firing closed, the Papal army had been broken and the result stayed with the Sardinian side. Those men did not go on to Ancona as a single force. Cialdini’s column was the side that won. Later miles of the invasion belong to other dates. What 18 September 1860 settled is a Papal defeat at Castelfidardo.',
    },
    university: {
      cause: 'The Papal States in September 1860 were entered by a Sardinian invasion, and Enrico Cialdini’s column was the body that came against the Papal troops at Castelfidardo in the Marches. Giving battle at Castelfidardo, rather than allowing the Papal march toward Ancona to continue untouched, is the choice that produced the engagement of 18 September. No separate war was declared for the morning. The invasion already under way simply fought where the roads met. This meeting did not invent a new quarrel.',
      what: 'The business at Castelfidardo on 18 September 1860 was a fight the Sardinian column won. Cialdini sent his men against the Papal post, and the defence could not keep the field once the attack had been driven in. He remained the commander named for the winning side. Particular companies and any count of the fallen stay out. The labour preserved is the defeat of that Papal force and the breaking of its order before Ancona.',
      consequence: 'Success at Castelfidardo left Cialdini’s column the side that had won, and it cost the Papal army the chance to reach Ancona still formed as one body. The men who had tried to keep that road did not remain in possession when the firing stopped. A longer advance belongs to later days. The consequence kept for 18 September 1860 is the Sardinian victory at Castelfidardo and the failure of that Papal stand in the Marches.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Castelfidardo', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_castelfidardo.html', publisher: 'History of War' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cialdini,_Enrico', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const enricoCialdini: EraFigure = {
  id: 'enrico_cialdini',
  name: 'Enrico Cialdini',
  role: 'commander',
  country: 'Italy',
  allegiance: 'Sardinia',
  note: 'Wikipedia calls him General Enrico Cialdini, commander of the Sardinian column at Castelfidardo on 18 September 1860. The 1911 article is headed Cialdini, Enrico, and says he won the battle of Castelfidardo. History of War names General Cialdini on that day.',
  bio: {
    primary: 'Enrico Cialdini commanded the Sardinian column that defeated the Papal army at Castelfidardo on 18 September 1860.',
    secondary: 'Enrico Cialdini directed the Sardinian column that fought at Castelfidardo on 18 September 1860. His soldiers defeated the Papal army there and broke it short of Ancona. The life attached to his name is that command and that victory. No personal count of the fallen is stored. What remains is his conduct of the column at Castelfidardo.',
    university: 'Cialdini is the Sardinian commander whose column fought at Castelfidardo on 18 September 1860 and beat the Papal army. He had brought those soldiers into the Marches and gave battle at Castelfidardo rather than let the Papal force pass. The defence did not keep the field once the fighting turned. He remained with the side that won. No table of companies is adopted. What remains is his conduct of the column at Castelfidardo, and the victory that closed the day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Castelfidardo', publisher: 'Wikipedia' },
    { url: 'https://www.historyofwar.org/articles/battles_castelfidardo.html', publisher: 'History of War' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cialdini,_Enrico', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const castelfidardo1860Place: EraLine = {
  id: 'castelfidardo_1860_place',
  name: 'Castelfidardo and Ancona',
  from: '1860-09-18',
  to: '1860-09-18',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Sardinia',
  summary: 'On 18 September 1860 Enrico Cialdini’s Sardinian column defeated the Papal army at Castelfidardo and kept it from Ancona.',
  waypoints: [
    { name: 'Castelfidardo', lat: 43.4645740, lng: 13.5467001 },
    { name: 'Ancona', lat: 43.6170137, lng: 13.5170982 },
  ],
  sources: castelfidardo1860.sources,
};

export const castelfidardo1860Links: EraLink[] = [
  { lineId: 'castelfidardo_1860_place', eventId: 'castelfidardo_1860', at: 0 },
  { lineId: 'castelfidardo_1860_place', eventId: 'castelfidardo_1860', at: 1 },
];

export const alexandria1801: EraEvent = {
  id: 'alexandria_1801',
  date: '1801-03-21',
  precision: 'day',
  title: 'Battle of Alexandria',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Britain', 'France'],
  figures: ['ralph_abercromby', 'menou'],
  note: 'Wikipedia dates the battle 21 March 1801 near Alexandria in Ottoman Egypt and names General Sir Ralph Abercromby and Jacques-François Menou. It says the British routed Menou’s army and that Abercromby was mortally wounded. The 1911 French Revolutionary Wars article says Menou fell victim to the British expeditionary force under Sir Ralph Abercromby in 1801, and that on the 21st Abercromby won a decisive battle and fell in the hour of victory, cross-referenced as the Battle of Alexandria of 1801. Jacques-François is not in the 1911 sentence, so the life uses Menou. The 8 March landing at Aboukir is in the 1911 article and is not the battlefield.',
  mapNote: 'British troops landed at Aboukir on 8 March 1801 and on 21 March defeated Menou near Alexandria, where Abercromby was mortally wounded.',
  story: {
    cause: 'Menou brought his French army out near Alexandria in March 1801.',
    what: 'Sir Ralph Abercromby’s British force beat that army on 21 March.',
    consequence: 'Abercromby was mortally wounded, and Menou lost the field.',
  },
  levels: {
    primary: {
      cause: 'During March 1801 a British expedition lay near the Egyptian city of Alexandria, with Sir Ralph Abercromby in command. Menou decided to march the French army out and attack that position.',
      what: 'The action on 21 March 1801 ended in a British victory. Abercromby’s soldiers threw back the French assault, and Menou’s army was defeated near Alexandria.',
      consequence: 'Victory cost Abercromby his life, for he was mortally wounded as the battle was won. The French did not remain in possession of the ground.',
    },
    secondary: {
      cause: 'Britain and France were already contending for Egypt when Menou took his field army towards the camp outside Alexandria. Sir Ralph Abercromby directed the expedition posted on that shore. Giving battle in March 1801, rather than slipping past the opposing host, opened the encounter. No separate quarrel was declared for the morning. The meeting was a set fight inside a campaign that had already begun on the Egyptian coast.',
      what: 'Combat on 21 March 1801 occupied the ground beside Alexandria. Abercromby’s men received the French onset and pressed until Menou’s formation broke. The British commander fell while the success was still being won, so the triumph and the mortal hurt arrived together. No list of companies is stored, and no clock time of the opening shot is kept. The day itself is a British success and a French reverse next to the city.',
      consequence: 'After the firing stopped, the result remained British and Abercromby had taken a wound he would not survive. Menou’s soldiers failed to hold the ground they had come out to seize. Later stages of the struggle for Egypt belong to other dates. What 21 March 1801 decided is a beaten French army near Alexandria and the death, from that wound, of the general who had gained the day.',
    },
    university: {
      cause: 'The Egyptian contest of 1801 placed Sir Ralph Abercromby’s expedition opposite the army Menou conducted, and the ground of their meeting was the country beside Alexandria. Accepting an engagement there, rather than refusing the French approach, is the choice that produced the battle of 21 March. No new conflict was opened that morning. Britain and France were already at war along that coast, and this collision did not invent another. The two hosts met because one lay near the city and the other marched out to strike it.',
      what: 'The labour beside Alexandria on 21 March 1801 was a fight the British expedition won. Abercromby sent his men against Menou’s attack, and the French line could not keep its footing once the defence had been driven home. He stayed the general named for the winning side even as a mortal wound struck him down. Particular battalions and any tally of the fallen stay outside the account. The work preserved is the defeat of that French army and the British retention of the field through the day.',
      consequence: 'Success near Alexandria left the British expedition the side still in possession, and it cost Abercromby his life before the campaign moved on. The soldiers who had tried to drive that expedition off did not remain when the struggle stopped. A longer advance belongs to later days. The consequence kept for 21 March 1801 is the French failure beside Alexandria and the mortal fall of the commander who had beaten Menou there. An attempted blow against the British camp had become a lost field on the Egyptian shore.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alexandria_(1801)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const ralphAbercromby: EraFigure = {
  id: 'ralph_abercromby',
  name: 'Sir Ralph Abercromby',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Wikipedia calls him General Sir Ralph Abercromby and says he was mortally wounded near Alexandria on 21 March 1801. The 1911 article calls him Sir Ralph Abercromby and says he won a decisive battle and fell in the hour of victory.',
  bio: {
    primary: 'Sir Ralph Abercromby commanded the British expedition that defeated Menou near Alexandria on 21 March 1801, and he was mortally wounded in gaining that victory.',
    secondary: 'Sir Ralph Abercromby directed the British expedition camped near Alexandria in March 1801. On the 21st his soldiers defeated the army Menou led out against them, and Abercromby himself received a wound from which he did not recover. The life attached to his name is that command and that costly success. No personal count of the fallen is stored. What remains is his conduct of the expedition beside Alexandria, and the victory that closed the day as he fell.',
    university: 'Abercromby is the British commander whose expedition fought near Alexandria on 21 March 1801 and beat the army Menou brought out. He had posted those soldiers on that shore and gave battle rather than let the French attack pass unanswered. The opposing line did not keep the field once the fighting turned. He remained with the side that won, and the same day dealt him a mortal wound. No table of companies is adopted. What remains is his conduct of the expedition beside Alexandria, and the victory that cost him his life.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alexandria_(1801)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const menou: EraFigure = {
  id: 'menou',
  name: 'Menou',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia names Divisional-general Jacques-François Menou as the French commander near Alexandria on 21 March 1801 and says the British routed his army. The 1911 article names Menou as the French leader who fell victim to Sir Ralph Abercromby’s expedition in 1801. Jacques-François is not in that article, so the name used is Menou.',
  bio: {
    primary: 'Menou commanded the French army that Sir Ralph Abercromby defeated near Alexandria on 21 March 1801.',
    secondary: 'Menou directed the French army that marched out near Alexandria in March 1801. On the 21st that army was defeated by the British expedition under Sir Ralph Abercromby, and it did not keep the ground. The life attached to his name is that command and that loss. No personal count of the fallen is stored. What remains is his conduct of the army beaten beside Alexandria.',
    university: 'Menou is the French commander whose army fought near Alexandria on 21 March 1801 and was beaten by Sir Ralph Abercromby’s expedition. He had brought those soldiers out against the British camp, and the defence did not hold once the fighting turned. The field did not stay in his army’s hands. Abercromby remained with the side that won, though a mortal wound struck the British general the same day. No table of companies is adopted. What remains is Menou’s conduct of the army at Alexandria, and the defeat that closed the fight.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alexandria_(1801)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const alexandria1801Place: EraLine = {
  id: 'alexandria_1801_place',
  name: 'Aboukir to Alexandria',
  from: '1801-03-08',
  to: '1801-03-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'British troops landed at Aboukir on 8 March 1801, and on 21 March Sir Ralph Abercromby defeated Menou near Alexandria and was mortally wounded.',
  waypoints: [
    { name: 'Aboukir', lat: 31.3203016, lng: 30.0641979 },
    { name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 },
  ],
  sources: alexandria1801.sources,
};

export const alexandria1801Links: EraLink[] = [
  { lineId: 'alexandria_1801_place', eventId: 'alexandria_1801', at: 0 },
  { lineId: 'alexandria_1801_place', eventId: 'alexandria_1801', at: 1 },
];

export const acre1799: EraEvent = {
  id: 'acre_1799',
  date: '1799',
  precision: 'year',
  title: 'Siege of Acre',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['France', 'Turkey', 'Britain'],
  figures: ['napoleon_bonaparte', 'sidney_smith'],
  note: 'Wikipedia calls the 1799 operation an unsuccessful French siege of the Ottoman city of Acre and names Commodore Sidney Smith. It dates the siege 20 March to 21 May 1799. The 1911 French Revolutionary Wars article dates a standstill before Acre from 17 March to 20 May, names Sir W. Sidney Smith with the Turkish garrison, and says Napoleon gave up the enterprise in May and returned to Egypt. The opening day and the closing day are not the same, so the card uses the year 1799 and the shared month of May for the return. Jazzar Pasha is named on the Wikipedia page and not in the 1911 sentence, so no Ottoman life was added. Akko is not the name used here.',
  mapNote: 'After taking Jaffa, Napoleon besieged Acre in 1799 until Sidney Smith and a Turkish garrison held the city and he returned to Egypt.',
  story: {
    cause: 'Napoleon brought the French army to the walls of Acre in 1799.',
    what: 'Sidney Smith and a Turkish garrison kept the city from him.',
    consequence: 'In May he gave up the siege and returned to Egypt.',
  },
  levels: {
    primary: {
      cause: 'In 1799 Napoleon marched against Acre, an Ottoman city held by a Turkish garrison. Sidney Smith, a British officer, stood with that garrison and helped it hold the walls.',
      what: 'The French siege of Acre did not take the city. Smith’s ships and the Turkish garrison kept the fortifications, and Napoleon’s assault failed.',
      consequence: 'In May Napoleon abandoned the enterprise. He left Acre untaken and returned with his army to Egypt.',
    },
    secondary: {
      cause: 'The French advance out of Egypt reached Acre in 1799, and Napoleon meant to reduce that Ottoman city. A Turkish garrison held the fortifications. Sidney Smith brought British ships to the defence and stiffened the men on the walls. Choosing to press the siege, rather than to pass the city by, opened the long stand. No fresh war was declared for those weeks. The effort was a siege inside an invasion already under way.',
      what: 'Through the siege of 1799 the French army remained before Acre and did not break in. Smith used command of the sea to support the garrison, and the walls stayed in Ottoman hands. Napoleon’s attacks did not carry the place. No roll of battalions is copied, and no clock hour of any single assault is kept. The course of the siege is a failed French attempt on a city that held.',
      consequence: 'When May came, Napoleon gave up the enterprise and marched back to Egypt. Acre had not fallen, and the garrison Smith had aided was still in the city. Later fighting in Egypt belongs to other dates. What 1799 settled at Acre is a French failure and a return south, with the Ottoman city still untaken.',
    },
    university: {
      cause: 'Napoleon’s Syrian march of 1799 brought his army to Acre, where a Turkish garrison held the fortifications and Sidney Smith’s British ships joined the defence. Pressing the siege, rather than leaving the city and seeking another road, is the choice that produced the long halt before the walls. No separate conflict was opened for that stand. France was already fighting the Ottomans, and the British presence at Acre did not invent a new quarrel. The hosts met because one army had come to the city and the other meant to keep it.',
      what: 'The labour at Acre in 1799 was a siege the French could not finish. Napoleon kept his soldiers before the walls, and Smith’s ships, with the Turkish garrison, denied them an entry that would hold. He remained the commander named for the side that failed to take the city. Particular companies and any count of the fallen stay out. The work preserved is the survival of Acre’s defence and the failure of the French assaults across that season.',
      consequence: 'The close of the siege left Acre in the hands that had held it, and it sent Napoleon back to Egypt in May. The men who had tried to carry the fortifications did not remain before the walls once he abandoned the attempt. A later campaign belongs elsewhere. The consequence kept for 1799 is the French failure at Acre, Smith’s part in the defence, and the return of that army to Egypt. An attempt to take the Ottoman city had become a lost siege on the Syrian coast.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Acre_(1799)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const sidneySmith: EraFigure = {
  id: 'sidney_smith',
  name: 'Sidney Smith',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Wikipedia calls him Commodore Sidney Smith and says a Royal Navy flotilla under his command helped reinforce the Ottoman defences at Acre in 1799. The 1911 article calls him Sir W. Sidney Smith and says he animated the Turkish garrison. William is not printed as a full name on both, so the life uses Sidney Smith.',
  bio: {
    primary: 'Sidney Smith helped the Turkish garrison hold Acre against Napoleon’s siege in 1799, until Napoleon gave up and returned to Egypt.',
    secondary: 'Sidney Smith brought British ships to Acre in 1799 and stood with the Turkish garrison that held the city. His support from the sea helped keep Napoleon’s army outside the walls. In May the French commander abandoned the siege and returned to Egypt. The life attached to Smith’s name is that defence and that result. No personal count of the fallen is stored. What remains is his conduct at Acre during the siege.',
    university: 'Smith is the British officer whose ships and leadership helped the Turkish garrison keep Acre through Napoleon’s siege in 1799. He had come to the city while the French army stood before the walls, and the defence did not break. Napoleon gave up the enterprise in May and returned to Egypt. Smith remained with the side that held the place. No table of companies is adopted. What remains is his conduct of the British help at Acre, and the failed siege that closed when the French army left.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Acre_(1799)', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const acre1799Place: EraLine = {
  id: 'acre_1799_place',
  name: 'Jaffa to Acre',
  from: '1799',
  to: '1799',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In 1799 Napoleon took Jaffa and then failed before Acre, where Sidney Smith helped a Turkish garrison hold the city until he returned to Egypt.',
  waypoints: [
    { name: 'Jaffa', lat: 32.0443395, lng: 34.7509908 },
    { name: 'Acre', lat: 32.9281731, lng: 35.0756378 },
  ],
  sources: acre1799.sources,
};

export const acre1799Links: EraLink[] = [
  { lineId: 'acre_1799_place', eventId: 'acre_1799', at: 0 },
  { lineId: 'acre_1799_place', eventId: 'acre_1799', at: 1 },
];

export const wattignies1793: EraEvent = {
  id: 'wattignies_1793',
  date: '1793-10-15',
  precision: 'day',
  title: 'Battle of Wattignies',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Austria'],
  figures: ['jourdan', 'coburg', 'carnot'],
  note: 'Wikipedia dates the battle 15–16 October 1793 at Wattignies, since renamed Wattignies-la-Victoire, near Maubeuge, and names Jean-Baptiste Jourdan, Lazare Carnot, and Prince Josias of Saxe-Coburg-Saalfeld. It says the French raised the siege of Maubeuge. The 1911 French Revolutionary Wars article says the battle took place on the 15th and 16th of October, names the plateau of Wattignies, says Carnot and Jourdan led columns, and says Coburg broke up the siege of Maubeuge. The year 1793 is the year of that campaign in the 1911 article, which dates Houchard’s execution to 16 November 1793 immediately before Jourdan took command. Jean-Baptiste, Lazare, and Wattignies-la-Victoire are not in the 1911 article, so the card uses Wattignies, Jourdan, and Carnot.',
  mapNote: 'Wattignies, where Jourdan’s French army fought Coburg’s covering force on 15 and 16 October 1793, and where the siege of Maubeuge was given up.',
  story: {
    cause: 'In October 1793 Jourdan marched to break Coburg’s siege of Maubeuge.',
    what: 'The battle at Wattignies ran through 15 and 16 October.',
    consequence: 'Coburg then gave up the siege he had set on Maubeuge.',
  },
  levels: {
    primary: {
      cause: 'In October 1793 Jourdan commanded a French army sent to relieve Maubeuge. Coburg’s troops were covering the siege of that fortress, and Carnot was with the French.',
      what: 'Fighting at Wattignies occupied 15 and 16 October 1793. On the second day Jourdan’s men carried the place, and Coburg’s covering force gave way.',
      consequence: 'After that defeat Coburg broke up the siege of Maubeuge. The two days at Wattignies had freed the fortress from the force that held it shut.',
    },
    secondary: {
      cause: 'Maubeuge was under siege when Jourdan received the French command in the autumn of 1793. Coburg’s army lay in a wide arc covering the fortress, and the French came up to strike that cover at Wattignies. Carnot accompanied the army that Jourdan led. Accepting battle there, rather than leaving the fortress to its fate, opened the action. No new war was declared for those two mornings.',
      what: 'Combat at Wattignies filled 15 October 1793 and the day that followed. Jourdan kept his soldiers at the village, and on the second day the French gained the ground. Coburg’s covering troops could not hold once that push had told. No battalion roll is copied, and no clock hour of the first shot is kept. The pair of days is the battle that turned the covering force away from its post.',
      consequence: 'When the second day closed, Coburg had given up the fight and broken up the siege of Maubeuge. Jourdan’s army was the side that had won at Wattignies, with Carnot present. The fortress was no longer shut in by that covering force. Later moves of the Flanders campaign belong elsewhere. What 15 and 16 October 1793 settled is a French success at Wattignies and the end of the siege.',
    },
    university: {
      cause: 'The Flanders campaign in October 1793 set Jourdan’s French army against the covering force Coburg had posted around the siege of Maubeuge, and the ground of that meeting was Wattignies. Giving battle there, rather than declining the field and leaving the fortress enclosed, is the choice that produced the engagement of the 15th and the 16th. No separate conflict was opened for those mornings. France was already at war with Coburg’s allies, and this collision did not invent another. Carnot was with the army Jourdan brought to Wattignies. The two hosts met because one had come to raise the siege and the other stood in the way.',
      what: 'The business at Wattignies on 15 and 16 October 1793 was a battle the French army won. Jourdan sent his soldiers against Coburg’s covering post, and on the second day that post could not keep the village. He remained the commander named for the winning side, and Carnot stayed with that army. Particular companies and any count of the fallen stay out. The labour preserved is the defeat of the covering force and the French possession of Wattignies once the second day had closed.',
      consequence: 'Success at Wattignies left Jourdan’s army the side that had won, and it cost Coburg the siege he had kept around Maubeuge. The men who had tried to hold that cover did not remain in place when the firing stopped. A longer campaign belongs to later weeks. The consequence kept for 15 and 16 October 1793 is the French victory at Wattignies, Carnot’s presence with Jourdan, and the breaking up of the siege of Maubeuge. An attempt to keep the fortress shut had become a lost field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wattignies', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const carnot: EraFigure = {
  id: 'carnot',
  name: 'Carnot',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia names Lazare Carnot with Jourdan at Wattignies on 15–16 October 1793. The 1911 article names Carnot with Jourdan leading columns on the second day at Wattignies, and says Coburg broke up the siege of Maubeuge. Lazare is not in the 1911 sentence, so the name used is Carnot. Jourdan and Coburg already have lives.',
  bio: {
    primary: 'Carnot was with Jourdan’s French army at Wattignies on 15 and 16 October 1793, when that army beat Coburg’s covering force and the siege of Maubeuge was broken up.',
    secondary: 'Carnot accompanied the French army Jourdan commanded at Wattignies in October 1793. Across 15 and 16 October that army defeated the covering force Coburg had posted, and Coburg then broke up the siege of Maubeuge. The life attached to Carnot’s name is that presence and that result. No personal count of the fallen is stored. What remains is his part with the army that won at Wattignies.',
    university: 'Carnot is the French figure who was with Jourdan’s army at Wattignies on 15 and 16 October 1793, when that army beat the covering force around Maubeuge. He had come with the soldiers sent to open the fortress, and the second day went against Coburg. The siege did not continue once the battle had turned. Jourdan remained the commander of the side that won, and Carnot stayed with it. No table of companies is adopted. What remains is Carnot’s presence at Wattignies, and the French success that ended the siege of Maubeuge.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wattignies', publisher: 'Wikipedia' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const aboukir1799Place: EraLine = {
  id: 'aboukir_1799_place',
  name: 'Acre to Aboukir',
  from: '1799-07-25',
  to: '1799-07-25',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'Napoleon was held at Acre in the spring of 1799, and on 25 July he destroyed a Turkish army that had landed at Aboukir.',
  waypoints: [
    { name: 'Acre', lat: 32.9281731, lng: 35.0756378 },
    { name: 'Aboukir', lat: 31.3203016, lng: 30.0641979 },
  ],
  sources: aboukir1799.sources,
};

export const aboukir1799Links: EraLink[] = [
  { lineId: 'aboukir_1799_place', eventId: 'aboukir_1799', at: 0 },
  { lineId: 'aboukir_1799_place', eventId: 'aboukir_1799', at: 1 },
];

export const marengo1800Place: EraLine = {
  id: 'marengo_1800_place',
  name: 'Marengo and Alessandria',
  from: '1800-06-14',
  to: '1800-06-14',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 14 June 1800 Napoleon’s French army defeated Melas on the plain at Marengo, east of Alessandria.',
  waypoints: [
    { name: 'Marengo', lat: 44.8861753, lng: 8.6829041 },
    { name: 'Alessandria', lat: 44.9129853, lng: 8.6154564 },
  ],
  sources: marengo1800.sources,
};

export const marengo1800Links: EraLink[] = [
  { lineId: 'marengo_1800_place', eventId: 'marengo_1800', at: 0 },
  { lineId: 'marengo_1800_place', eventId: 'marengo_1800', at: 1 },
];

export const saalfeld1806Place: EraLine = {
  id: 'saalfeld_1806_place',
  name: 'Saalfeld',
  from: '1806-10-10',
  to: '1806-10-10',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 10 October 1806 a French force defeated the Prussians at Saalfeld, and Prince Louis Ferdinand was killed.',
  waypoints: [{ name: 'Saalfeld', lat: 50.6479143, lng: 11.3610041 }],
  sources: saalfeld1806.sources,
};

export const saalfeld1806Links: EraLink[] = [
  { lineId: 'saalfeld_1806_place', eventId: 'saalfeld_1806', at: 0 },
];

export const aspernEssling1809Place: EraLine = {
  id: 'aspern_essling_1809_place',
  name: 'Aspern and Essling',
  from: '1809-05-21',
  to: '1809-05-21',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Austria',
  summary: 'On 21 and 22 May 1809 the archduke Charles stopped Napoleon’s crossing in the Danube villages of Aspern and Essling.',
  waypoints: [
    { name: 'Aspern', lat: 48.2181854, lng: 16.4847508 },
    { name: 'Essling', lat: 48.2146937, lng: 16.5229794 },
  ],
  sources: aspernEssling1809.sources,
};

export const aspernEssling1809Links: EraLink[] = [
  { lineId: 'aspern_essling_1809_place', eventId: 'aspern_essling_1809', at: 0 },
  { lineId: 'aspern_essling_1809_place', eventId: 'aspern_essling_1809', at: 1 },
];

export const wattignies1793Place: EraLine = {
  id: 'wattignies_1793_place',
  name: 'Wattignies and Maubeuge',
  from: '1793-10-15',
  to: '1793-10-15',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'France',
  summary: 'On 15 and 16 October 1793 Jourdan’s French army fought Coburg at Wattignies, and the siege of Maubeuge was given up.',
  waypoints: [
    { name: 'Wattignies', lat: 50.2002808, lng: 4.0108149 },
    { name: 'Maubeuge', lat: 50.2785723, lng: 3.9743070 },
  ],
  sources: wattignies1793.sources,
};

export const wattignies1793Links: EraLink[] = [
  { lineId: 'wattignies_1793_place', eventId: 'wattignies_1793', at: 0 },
  { lineId: 'wattignies_1793_place', eventId: 'wattignies_1793', at: 1 },
];

export const montereau1814Place: EraLine = {
  id: 'montereau_1814_place',
  name: 'Mormant to Montereau',
  from: '1814-02-17',
  to: '1814-02-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After the allied rear guards were overrun on 17 February 1814, Napoleon’s army fought at Montereau on 18 February.',
  waypoints: [
    { name: 'Mormant', lat: 48.6066366, lng: 2.8904431 },
    { name: 'Montereau', lat: 48.3849647, lng: 2.9557006 },
  ],
  sources: montereau1814.sources,
};

export const montereau1814Links: EraLink[] = [
  { lineId: 'montereau_1814_place', eventId: 'montereau_1814', at: 0 },
  { lineId: 'montereau_1814_place', eventId: 'montereau_1814', at: 1 },
];

export const kulm1813Place: EraLine = {
  id: 'kulm_1813_place',
  name: 'Dresden to Chlumec',
  from: '1813-08-27',
  to: '1813-08-29',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After the French victory at Dresden, Vandamme pursued the allies, and on 29 August 1813 his corps was overwhelmed at Kulm, now Chlumec.',
  waypoints: [
    { name: 'Dresden', lat: 51.0493286, lng: 13.7381437 },
    { name: 'Chlumec', lat: 50.6999920, lng: 13.9397526 },
  ],
  sources: kulm1813.sources,
};

export const kulm1813Links: EraLink[] = [
  { lineId: 'kulm_1813_place', eventId: 'kulm_1813', at: 0 },
  { lineId: 'kulm_1813_place', eventId: 'kulm_1813', at: 1 },
];

export const berezina1812Place: EraLine = {
  id: 'berezina_1812_place',
  name: 'Borisov to Studzionka',
  from: '1812-11-26',
  to: '1812-11-28',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'Napoleon’s army reached Borisov, then crossed the Berezina at Studienka, now called Studzionka, beginning on 26 November 1812.',
  waypoints: [
    { name: 'Borisov', lat: 54.2240665, lng: 28.5117849 },
    { name: 'Studzionka', lat: 54.3264711, lng: 28.3575778 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Berezina', publisher: 'Wikipedia' },
    { url: 'https://www.napoleon-empire.org/en/battles/berezina.php', publisher: 'Napoleon & Empire' },
  ],
};

export const berezina1812Links: EraLink[] = [
  { lineId: 'berezina_1812_place', eventId: 'berezina_1812', at: 0 },
  { lineId: 'berezina_1812_place', eventId: 'berezina_1812', at: 1 },
];

export const magdala1868Place: EraLine = {
  id: 'magdala_1868_place',
  name: 'Magdala',
  from: '1868',
  to: '1868',
  domain: 'land',
  routeKind: 'site',
  mover: 'Britain',
  summary: 'In 1868 Robert Napier’s British expedition fought at Magdala in Abyssinia and burned the stronghold.',
  waypoints: [{ name: 'Magdala', lat: 11.3654750, lng: 39.1711367 }],
  sources: magdala1868.sources,
};

export const magdala1868Links: EraLink[] = [
  { lineId: 'magdala_1868_place', eventId: 'magdala_1868', at: 0 },
];
