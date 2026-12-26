import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';
import { lepanto1571 } from '@/lib/eras/sourced-batch-3';

export const sekigahara1600: EraEvent = {
  "id": "sekigahara_1600",
  "date": "1600-10-21",
  "precision": "day",
  "title": "Battle of Sekigahara",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Japan"
  ],
  "figures": [
    "tokugawa_ieyasu",
    "ishida_mitsunari"
  ],
  "note": "Nippon.com dates the Battle of Sekigahara to 21 October 1600, names Tokugawa Ieyasu and Ishida Mitsunari, and links the eastern victory to the Tokugawa shogunate of more than 250 years. It says detailed letters and diaries of the fighting are lacking, and it follows Sekigahara shimatsuki of 1656 by Hayashi Razan and Hayashi Gahō, drawn from Sakai Tadakatsu. The battle article quotes Ieyasu’s letter to Date Masamune, dated 21 October 1600, on the timing of the Eastern Army victory. The letter and the later compilation agree on the day and the winner. They do not agree on how full a record of the combat survives.",
  "levels": {
    primary: {
      cause: "After Toyotomi Hideyoshi’s death, Tokugawa Ieyasu and a coalition led by Ishida Mitsunari each claimed the lead of Japan.",
      what: "On 21 October 1600 Ieyasu’s eastern army defeated Mitsunari’s western army at Sekigahara.",
      consequence: "That victory made Ieyasu the effective ruler, and the Tokugawa shogunate that followed lasted more than 250 years.",
    },
    secondary: {
      cause: "Hideyoshi left a boy, Hideyori, and Ieyasu used the years after 1598 to gather daimyo who would follow him. In the summer of 1600 he marched toward the Uesugi, then turned back when Mitsunari raised the west. The western lords presented themselves as loyal to the Toyotomi house and called Ieyasu a rebel.",
      what: "Mitsunari left Ogaki Castle in heavy rain on the night of 20 October and drew up at Sekigahara. Ieyasu’s eastern army met him there the next morning. Men who changed sides during the fighting mattered as much as those who stood from the first shot. The eastern army carried the field.",
      consequence: "Mitsunari’s coalition was broken, and Ieyasu could redistribute lands to the lords who had served him. He did not yet extinguish every western house, but no rival army remained that could dispute the plain. The battle is the usual starting point of Tokugawa government, which ran on until the Meiji Restoration in 1868.",
    },
    university: {
      cause: "The political quarrel was a succession crisis inside the Toyotomi settlement, not a foreign war. Hideyoshi’s death left Hideyori a child, and the Five Elders and Five Commissioners could not hold a balance once Ieyasu moved. Mitsunari’s impeachment of Ieyasu tried to turn loyalty to the boy into a casus belli. Modern narrative still depends on which later compilation a historian trusts for the weeks before the armies met.",
      what: "Ieyasu’s own letter to Date Masamune, written on the battle day in the Keicho calendar, announces an Eastern Army victory and has been used to time the fight at about two hours. A careful modern account instead warns that no detailed letters or diaries describe the combat itself, and it follows Sekigahara shimatsuki, composed in 1656 by the Confucian scholars Hayashi Razan and Hayashi Gaho from what Sakai Tadakatsu of Obama remembered as a youth. The date and the eastern victory are common to the letter and that later book. The hour-by-hour array is not.",
      consequence: "Sekigahara decided who would distribute fiefs, which is why it is treated as the founding shock of the Tokugawa bakufu even though Ieyasu took the title of shogun only in 1603. Lords who had hesitated were marked for the next generation of domain politics. The western remnant around Hideyori in Osaka was left for a later crisis. In that sense the battle closed the Sengoku struggle for national leadership and opened a long peace whose institutions outlasted every man who fought there.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Sekigahara",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nippon.com/en/articles/-/12684",
      publisher: "Nippon.com",
    },
    {
      url: "https://www.nippon.com/en/articles/-/12684",
      publisher: "Nippon.com",
    },
  ],
  story: {
    cause: "Two great lords gathered armies after Hideyoshi died.",
    what: "On 21 October 1600 they fought at Sekigahara.",
    consequence: "Ieyasu won, and his house went on to rule Japan.",
  },
};

export const tokugawaIeyasu: EraFigure = {
  "id": "tokugawa_ieyasu",
  "name": "Tokugawa Ieyasu",
  "role": "commander",
  "country": "Japan",
  "allegiance": "Tokugawa",
  "note": "One account says he received the title of shogun in 1603 from Emperor Go-Yozei, and that he died on 1 June 1616. The battle narrative does not print that ceremony or that death. Both place his victory at Sekigahara on 21 October 1600 at the start of Tokugawa rule lasting until 1868.",
  "story": "Ishida Mitsunari lost at Sekigahara on 21 October 1600. The winner’s house ruled until 1868.",
  "bio": {
    "primary": "On 21 October 1600 Tokugawa Ieyasu defeated Ishida Mitsunari at Sekigahara, and the Tokugawa rule that followed lasted until 1868.",
    "secondary": "Tokugawa Ieyasu was the lord who broke Ishida Mitsunari’s Toyotomi coalition at Sekigahara on 21 October 1600. One life calls him the founder and first shogun of the regime that then ruled Japan until the Meiji Restoration in 1868. The battle narrative calls the same victory the beginning of that shogunate and carries it to 1868, without the later ceremony. He is remembered here for the dated victory and for the rule both records attach to it.",
    "university": "Ieyasu commanded the winning side at Sekigahara on 21 October 1600, against the coalition Mitsunari led for the Toyotomi heir. One life presents him as a warrior who had already helped to unify Japan, then as the most powerful lord after Hideyoshi’s death, and finally as the founder of a shogunate running from that battle to the Meiji Restoration in 1868. The battle narrative presents the same man as the victor whose success opened the shogunate, and it carries that government to 1868 without narrating the later grant of the title. A birth date, a death date, and the name of the emperor who granted the title appear in the life alone. The public career both records support is his command at Sekigahara and the Tokugawa predominance that followed it until 1868."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Sekigahara",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Tokugawa_Ieyasu",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const panipat1526: EraEvent = {
  "id": "panipat_1526",
  "date": "1526-04-21",
  "precision": "day",
  "title": "First Battle of Panipat",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Mughals",
    "Delhi Sultanate"
  ],
  "figures": [
    "babur",
    "ibrahim_lodi"
  ],
  "note": "Encyclopaedia Britannica dates the meeting at Panipat to 21 April 1526, about fifty miles north of Delhi, and says Ibrahim was killed. It estimates Babur at no more than 12,000 and reports a claim of 100,000 men and 100 elephants for Ibrahim. The battle article gives the same day, calls Ibrahim sultan of Delhi, and prints about 50,000 to 70,000 men, 1,000 elephants, and 20,000 killed. Those enemy totals are not shared, so none is stated as fact. Britannica adds that Babur reached Delhi three days later and Agra on 4 May.",
  "levels": {
    primary: {
      cause: "Babur, ruler of Kabul, invaded north India against Ibrahim Lodi, the sultan of Delhi.",
      what: "On 21 April 1526 he met Ibrahim at Panipat, used cannon, and killed him on the field.",
      consequence: "Delhi fell to Babur, and the victory founded Mughal power in India.",
    },
    secondary: {
      cause: "Babur had raided the Punjab from 1519 and set out in November 1525 for a full campaign. Ibrahim’s nobles were divided, and the Delhi sultanate’s huge host still fought in an older style, with elephants and a packed line.",
      what: "At Panipat, about fifty miles north of Delhi, on 21 April 1526, Babur’s smaller veteran force used Ottoman-style guns and wheeling cavalry. Ibrahim was killed on the field. Babur then occupied Delhi and, within a few days, Agra.",
      consequence: "Lodi rule collapsed, and the Delhi sultanate passed to the new Mughal dynasty. Babur still had to fight Rana Sanga of Mewar at Khanua in 1527 before that dynasty was secure in the north.",
    },
    university: {
      cause: "Babur’s own memoir, the Baburnama, is the spine of the campaign. It records the November 1525 departure, a force of no more than 12,000 seasoned followers, and artillery learned from the Ottoman Turks. The political opening was Dawlat Khan Lodi’s quarrel with Ibrahim and the weakness of the last Lodi sultan, not a blank invasion of a united India.",
      what: "The First Battle of Panipat, on 21 April 1526, was decided by guns and cavalry tactics against a larger, disunited enemy. Ibrahim’s strength is disputed. A claim of 100,000 men and 100 elephants stands beside an estimate of 50,000 to 70,000 men and 1,000 elephants, with 20,000 killed. Those enemy totals are not used as fact.",
      consequence: "Babur occupied Delhi and Agra within a fortnight and laid out a garden by the Yamuna, the Ram Bagh. The Indian section of the Baburnama treats Panipat as the collapse of Lodi rule and the start of Mughal power, then records the defeat of Rana Sanga at Khanua in 1527. The Timurid adventurer from Fergana had become an Indian sovereign, and his son Humayun inherited that claim in 1530.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/First_Battle_of_Panipat",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261206212513id_/https://www.britannica.com/biography/Babur",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Babur led his army against Ibrahim, sultan of Delhi.",
    what: "On 21 April 1526 he defeated Ibrahim at Panipat.",
    consequence: "Ibrahim died, and Mughal rule began in north India.",
  },
};

export const babur: EraFigure = {
  "id": "babur",
  "name": "Babur",
  "role": "commander",
  "country": "Mughals",
  "allegiance": "Mughals",
  "note": "One account gives his birth as 14 February 1483 at Andijan and his death as 26 December 1530. The battle narrative does not print those dates. One account spells a longer personal name, Zahir-ud-din Mohammad Babur. Both call him Babur and place his victory at Panipat on 21 April 1526.",
  "story": "The Lodi monarch died at Panipat in April 1526. Mughal power in India began there.",
  "bio": {
    "primary": "On 21 April 1526 Babur defeated and killed Ibrahim Lodi at Panipat, and that victory began Mughal rule in India.",
    "secondary": "Babur led the army that fought Ibrahim Lodi, sultan of Delhi, at the First Battle of Panipat on 21 April 1526. Ibrahim was killed, and the army that had marched with him was broken. One life says Babur then founded the Mughal empire and dynasty, while a later ruler enlarged it. The battle narrative says the same day began Mughal rule in India. His life here is that command and that founding victory, not the campaigns that followed.",
    "university": "Babur is the commander who won the First Battle of Panipat on 21 April 1526 and, in both records, the man with whom Mughal rule in India begins. He fought Ibrahim Lodi, the sultan of Delhi, and Ibrahim was killed. One life gives Babur a longer personal name, a Central Asian birth, and a later death, and it says he founded the dynasty in 1526 even while calling the wider empire the work of a successor. The battle narrative keeps to the invasion, the use of gunpowder arms, the defeat, and the political beginning. Those birth and death dates are not in the battle narrative, so they are not part of this life. What both records support is his victory over Ibrahim at Panipat and the Mughal rule dated from 1526."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/First_Battle_of_Panipat",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Babur",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const tondibi1591: EraEvent = {
  "id": "tondibi_1591",
  "date": "1591",
  "precision": "year",
  "title": "Battle of Tondibi",
  "kind": "battle",
  "fronts": [
    "africa"
  ],
  "countries": [
    "Morocco",
    "Songhai"
  ],
  "figures": [
    "judar_pasha",
    "askia_ishaq_ii",
    "ahmad_al_mansur"
  ],
  "note": "Encyclopaedia Britannica says Moroccan forces with firearms routed Songhai under Askia Ishaq II at Tondibi, then at Timbuktu and Gao, and it ends his reign in 1591. World History Encyclopedia dates Ahmad al-Mansur’s musket-armed invasion to 1590–91 and the absorption of the empire, including Timbuktu, to about 1591, without the name Tondibi. The battle article dates the fight to 13 March 1591 and calls the Moroccan commander Judar Pasha. That day and that name are not in the other two accounts, so the card carries the year.",
  "levels": {
    primary: {
      cause: "Sultan Ahmad al-Mansur of Morocco sent an army armed with muskets against the Songhai empire on the Niger.",
      what: "In 1591 that army routed Askia Ishaq II at Tondibi, near Gao.",
      consequence: "Songhai collapsed as a great power, and Moroccan forces held Gao and Timbuktu.",
    },
    secondary: {
      cause: "Songhai had been weakened by succession quarrels after the 1580s. Al-Mansur, victor of the 1578 war with Portugal, wanted the gold and salt of the Sudan. He sent a small force of musketeers across the Sahara in 1590–91.",
      what: "On the approach to Gao the armies met at Tondibi in 1591. Judar Pasha led the Moroccan musketeers against Askia Ishaq II. Firearms routed the Songhai host there, and the same advance then took Timbuktu and Gao. Spears and arrows could not answer the guns.",
      consequence: "The economic centres stayed in Moroccan hands. Guerrilla resistance by Songhai herders did not restore the empire. Timbuktu was absorbed into the Moroccan realm, and the great Niger state ceased to be the dominant power of West Africa.",
    },
    university: {
      cause: "The invasion was the Saharan consequence of Alcácer Quibir. Ahmad al-Mansur, called al-Dhahabi, had treasure and a taste for the gold trade that Songhai taxed at Gao, Timbuktu, and Jenne. He had already raided the salt of Taghaza. Civil war since the death of Mohammad in 1528, and a split under Mohammad IV Bano from 1586, left a vast cavalry state open to a few thousand musketeers.",
      what: "The clash is dated 13 March 1591 at Tankondibogho, near Tondibi, just north of Gao. Judar Pasha, a Spanish-born convert, commanded arquebusiers, light horse, and a handful of cannon against Askia Ishaq II, also called Issihak II, whose reign ends in that year. The places that fell were Tondibi, Timbuktu, and Gao. Strength estimates on the Songhai side run from the Tarikh al-fattash figures to 80,000, so no total is adopted. The point on which the accounts agree is the mismatch of muskets against spears and arrows.",
      consequence: "Morocco could take the cities and the treasury but not the whole web of routes that fed them. Tuareg and other Saharan groups gained in the long run, while Songhai pastoralists harassed the occupiers without restoring the askia state. The empire that had succeeded Mali as the great power of the Niger bend ended in 1591, the last of the large western Sudanic empires of that age.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Tondibi",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261206174455id_/https://www.britannica.com/place/Songhai-empire",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/20260920171418id_/https://www.worldhistory.org/Songhai_Empire/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "The sultan of Morocco sent musketeers against the Songhai empire.",
    what: "In 1591 they defeated Askia Ishaq at Tondibi.",
    consequence: "Songhai fell, and Morocco took Gao and Timbuktu.",
  },
};

export const judarPasha: EraFigure = {
  "id": "judar_pasha",
  "name": "Judar Pasha",
  "role": "commander",
  "country": "Morocco",
  "allegiance": "Saadi Morocco",
  "note": "One account calls him a Spanish eunuch captured as a child. The other says he was a Spaniard by birth, captured young and educated at the Moroccan court. Both give him the command at Tondibi in 1591 under Ahmad al-Mansur.",
  "bio": {
    "primary": "In 1591 Judar Pasha led Morocco’s army to victory over Askia Ishaq II at Tondibi, and Songhai power fell.",
    "secondary": "Judar Pasha commanded the Moroccan army that Sultan Ahmad al-Mansur sent against Songhai. In 1591 he defeated Askia Ishaq II at Tondibi, although the Songhai host was the larger one. Both accounts say he had been born a Spaniard and taken captive while young. One adds a word for his condition that the other does not use. His place in this record is the command at Tondibi and the defeat that broke Songhai.",
    "university": "Judar Pasha was the soldier Ahmad al-Mansur chose to lead Morocco’s invasion of Songhai. Both records say he was Spanish by birth and was captured while still young. One adds that he was educated at the Moroccan court. The other uses a further word for his person that is not in the first record, so that word is omitted. At Tondibi in 1591 he defeated Askia Ishaq II, whose army outnumbered his, and his men afterwards took Gao, Timbuktu, and Djenné. One record credits gunpowder weapons with the rout. The other stresses arquebuses among his infantry and calls the battle decisive for the empire’s downfall. The life they share is his origin as a captive Spaniard, his command for al-Mansur, and the victory at Tondibi that ended Songhai’s regional power."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Tondibi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Songhai_Empire",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const vienna1683: EraEvent = {
  "id": "vienna_1683",
  "date": "1683-09-12",
  "precision": "day",
  "title": "Battle of Vienna",
  "kind": "battle",
  "fronts": [
    "danube"
  ],
  "countries": [
    "Ottoman Empire",
    "Poland",
    "Holy Roman Empire"
  ],
  "figures": [
    "jan_sobieski",
    "kara_mustafa"
  ],
  "note": "The Wikipedia narrative stresses the long pause after 1682, Leopold’s alliances with Poland, Venice and Innocent XI, and names Kara Mustafa, John III Sobieski, Charles of Lorraine and Count Starhemberg. Walter Leitsch, in History Today (July 1983), dates the open battle to 12 September, when the city was perhaps a week from capture, and argues that imperial-Polish cooperation, not a simple beginning of Ottoman decline, was the new fact. He dates a great league to 1684. The king’s style is John III in one telling and Jan in the other.",
  "levels": {
    primary: {
      cause: "In the summer of 1683 the main Ottoman army, large and well equipped, besieged Vienna and pushed the city near the end of its strength.",
      what: "On 12 September a relief force of Poles and the emperor’s men defeated the besiegers outside the walls. King Jan Sobieski led the Polish part of that army.",
      consequence: "Vienna escaped capture and pillage. The Ottoman host before the city was beaten and could not finish the siege.",
    },
    secondary: {
      cause: "Kara Mustafa Pasha conducted the investment, with vassal contingents from the Crimean Khanate, Moldavia, Transylvania and Wallachia beside the regulars. Count Starhemberg held the garrison. Emperor Leopold had gained time because a full invasion was not opened in the late summer of 1682, when winter would have caught the besiegers on the Danube. He used the interval to gather men of the Holy Roman Empire and to ally with Poland, Venice and Pope Innocent XI.",
      what: "On 12 September the relief army fought in the open ground before the walls. Imperial regiments and Polish cavalry under John III broke the besieging host. The town had been perhaps a week from falling. Instead the investment ended, and the inhabitants were spared both sack and destruction. Charles of Lorraine commanded among the imperial leaders on the field.",
      consequence: "Cooperation between the emperor’s troops, princes of the Empire and the Polish crown was new at this scale. German auxiliaries had served in earlier Ottoman wars, and Italian princes and the pope had sometimes sent money or men. A joint victory of this kind was different. It made a broad Christian league practicable in 1684 and turned a rescued capital into a base for further campaigns.",
    },
    university: {
      cause: "The fifteen months between mobilisation and the appearance of the sultan’s main host were a logistical choice as much as a diplomatic gift. An August or September start in 1682 would have brought the invaders to the walls as winter closed movement. The pause let the Habsburg court recruit and let papal diplomacy bind Poland and Venice into the same cause. Sobieski’s willingness to run the risk still needs explanation. Earlier Polish kings had often preferred to keep the emperor at a distance. Walter Leitsch points to the Commonwealth’s own military security as the first motive: an Ottoman triumph on the Danube would have left Poland exposed, so alliance was prudence as well as confessional solidarity. Wallachian fighters stood formally with the sultan while Prince Șerban Cantacuzino secretly discussed changing sides, a reminder that vassal banners were not a single will.",
      what: "The open engagement destroyed the practical chance of taking the Habsburg capital. Mustafa’s soldiers, who had looked close to success, were defeated in front of the walls they had undermined, and Starhemberg’s garrison survived. Historians still argue about the afternoon’s rank in any longer retreat of Ottoman power. Leitsch asks whether the year truly began an imperial decline or whether that judgement flatters one collision and forgets how much of the result belonged to a particular coalition, present on one day, rather than to a permanent shift in military capacity. No single headcount of either host is secure enough to settle that argument.",
      consequence: "Preserving the capital demonstrated that Poland and the emperor could win together. From that cooperation a great league took shape in 1684. The immediate gainers were not only the house of Austria. The Polish king took the prestige of a rescuer, the pope the credit of a broker, and the imperial princes a share in a success their separate auxiliaries had never achieved alone. The losers included the grand vizier’s political position and the assumption that a main Ottoman host could still overawe East-Central Europe merely by appearing before one city. How far the afternoon explains the next century of contraction remains a real argument, not a slogan to be repeated without evidence.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Vienna",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.historytoday.com/walter-leitsch/1683-siege-vienna",
      publisher: "History Today",
    },
  ],
  story: {
    cause: "Hot-weather fighters surrounded a famous city. Help was marching closer.",
    what: "A neighbouring ruler’s soldiers beat the attackers outside the walls.",
    consequence: "The attackers lost. The famous city was neither seized nor ruined.",
  },
};

export const janSobieski: EraFigure = {
  "id": "jan_sobieski",
  "name": "Jan Sobieski",
  "role": "ruler",
  "country": "Poland",
  "allegiance": "Poland",
  "note": "One account calls him John III Sobieski, king of the Polish–Lithuanian Commonwealth, and gives him overall command. The other calls him Jan Sobieski, the Polish king, and says he brought about 23,000 soldiers. Both give him command of the army that fought the Ottomans before Vienna on 12 September 1683.",
  "story": "Poland’s king led the host that beat the Ottomans before Vienna. The day was 12 September 1683.",
  "bio": {
    "primary": "On 12 September 1683 Jan Sobieski, the Polish king, commanded the army that defeated the Ottomans before Vienna.",
    "secondary": "Jan Sobieski was the Polish king who commanded the army that relieved Vienna. On 12 September 1683 his force met the Ottoman besiegers in open battle and defeated them. One account uses this form of his name and calls him the chief commander of the rescue. The other calls him John III Sobieski and places the same command over a wider imperial and Polish coalition. The life here is that command and the Ottoman defeat, not a count of his soldiers.",
    "university": "Sobieski was king of Poland and the commander of the army that fought the Ottomans in front of Vienna on 12 September 1683. One record names him Jan Sobieski and the chief commander of the rescuing force, and it gives a strength for his contingent that the other record does not print. The other record names him John III Sobieski of the Polish–Lithuanian Commonwealth and gives him overall command of the imperial and Polish troops who won the battle. Kara Mustafa is the Ottoman vizier in both records, and the field commander of the besiegers in one of them. The forms of the king’s name differ, so both are noted, and the deeds do not. What the two records share is his command of the relief and the defeat of the Ottoman army that had besieged Vienna."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Vienna",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.historytoday.com/walter-leitsch/1683-siege-vienna",
      "publisher": "History Today"
    }
  ]
};

export const diu1509: EraEvent = {
  "id": "diu_1509",
  "date": "1509-02",
  "precision": "month",
  "title": "Battle of Diu",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Portugal",
    "Gujarat",
    "Mamluk Egypt",
    "Calicut"
  ],
  "figures": [
    "francisco_de_almeida"
  ],
  "note": "World History Encyclopedia dates the victory to 2 February 1509 and calls Almeida the first viceroy. Encyclopaedia Britannica dates the defeat of the combined fleet off Diu to February 1509 and also calls him the first viceroy. The battle article’s date line reads 3 February 1509, while its narrative says the fleet sighted Diu on 2 February. The month is the date given here. The same article names the sultan of Egypt and the kings of Cambay and Calicut. Ship counts are in that article alone.",
  "levels": {
    primary: {
      cause: "Francisco de Almeida, viceroy of Portuguese India, sailed to Diu to avenge his son and to break an Egyptian and Indian fleet.",
      what: "In February 1509 his warships defeated that combined fleet in the roads off Diu.",
      consequence: "The Muslim coalition did not recover at sea, and Portuguese ships dominated the ocean routes to India.",
    },
    secondary: {
      cause: "King Manuel I named Almeida viceroy in 1505 and charged him with forts along the African and Indian coasts. Sultan Qansuh al-Ghuri built an Egyptian fleet under Amir Husain, which reached Diu and joined Indian ships. At Chaul in 1508 that force killed Almeida’s son Lourenço.",
      what: "The viceroy gathered his carracks and, in February 1509, destroyed the allied fleet in the roads off Diu. Husain’s surviving men fled. The Gujarati governor of the port had to come to terms, return hostages, and pay tribute.",
      consequence: "Mamluk warships did not seriously challenge Portugal in the Indian Ocean again. Almeida wrote to Manuel that sea power, not a shore fort, would hold India. He handed the post to Afonso de Albuquerque later that year.",
    },
    university: {
      cause: "The fight belongs to the Mamluk–Portuguese struggle for the spice route that Venice and Cairo had shared before da Gama’s voyage. Qansuh al-Ghuri’s fleet, commanded by Amir Husain al-Kurdi, was built at Suez and sent east after Portuguese seizures of Muslim shipping. Its junction with Gujarati forces at Diu, and the death of Lourenço de Almeida at Chaul, gave the viceroy both a strategic and a personal cause for a decisive action.",
      what: "Almeida burned opposing ports and then defeated the combined Arab and Egyptian fleet off Diu in February 1509. Egyptian captives were hanged, burned, or dismembered after the surrender. Whether the decisive day was the 2nd, when the carracks sighted the harbour, or the 3rd, is not settled. Ship lists and casualty totals vary with the chroniclers and are not repeated here.",
      consequence: "Almeida’s report to Manuel argued that power at sea would hold India and that a fortress on the shore would not. He surrendered office in November 1509 and was killed the next month at Table Bay. The strategic result was a Portuguese naval predominance that Albuquerque inherited when he looked for a permanent base at Goa.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Diu",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261028123208id_/https://www.britannica.com/biography/Francisco-de-Almeida",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/20261115033154id_/https://www.worldhistory.org/article/2025/the-portuguese-conquest-of-india/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Almeida took his ships to fight the fleet at Diu.",
    what: "In February 1509 those ships broke the enemy fleet.",
    consequence: "Portugal then held the sea roads of the Indian Ocean.",
  },
};

export const franciscoDeAlmeida: EraFigure = {
  "id": "francisco_de_almeida",
  "name": "Francisco de Almeida",
  "role": "commander",
  "country": "Portugal",
  "allegiance": "Portugal",
  "note": "One account calls him Dom Francisco de Almeida, the first viceroy of India, and dates Diu to 3 February 1509. The other calls him the first governor in India, with the rank of viceroy, and dates his victory to February 1509. The civil day is not in both.",
  "bio": {
    "primary": "In February 1509 Francisco de Almeida, Portugal’s viceroy in India, defeated a coalition fleet at the naval Battle of Diu.",
    "secondary": "Francisco de Almeida commanded the Portuguese fleet that won the Battle of Diu in February 1509. One account calls him the first viceroy of India and dates the fight to a day within that month. The other calls him the first governor in India, with the rank of viceroy, and says he defeated the Muslims off Diu in February 1509. The battle account and an empire account name Gujarat, a Mamluk ruler in Egypt, and the lord of Calicut. He is recorded here for that command and that naval victory.",
    "university": "Almeida was the Portuguese commander at Diu and, in both records, the man who held the viceroy’s rank in India. One record calls him the first viceroy and sets his victory on a February day in 1509, against Gujarat, Mamluk Egypt, and the Zamorin of Calicut. The other calls him the first governor with that rank and says that in February 1509 he defeated the Muslims off Diu, leaving the civil day unprinted. An empire record of the same year names the Portuguese victory and the same three opponents, under titles that do not match word for word, and it adds further powers named nowhere in the battle record. Ship lists and the death of his son before the battle stay in one record. The career both records support is his viceroyalty in India and his naval victory off Diu in February 1509."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Diu",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Afonso_de_Albuquerque",
      "publisher": "New World Encyclopedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Portuguese_Empire",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const threeKings1578: EraEvent = {
  "id": "three_kings_1578",
  "date": "1578",
  "precision": "year",
  "title": "Battle of the Three Kings",
  "kind": "battle",
  "fronts": [
    "maghreb"
  ],
  "countries": [
    "Portugal",
    "Morocco"
  ],
  "figures": [
    "sebastian_of_portugal",
    "abd_al_malik"
  ],
  "note": "Encyclopaedia Britannica dates the Battle of the Three Kings to 4 August 1578 near Ksar el-Kebir, also Alcazarquivir, and says King Sebastian and al-Mutawakkil drowned, while Abd al-Malik died the next morning. It says the king’s death without an heir brought Portugal under Spanish control for sixty years. The battle article gives 4 August 1578 at Ksar el-Kebir, says Sebastian disappeared and was later presumed dead, and links the defeat to the Portuguese succession crisis of 1580. Troop totals are in the Britannica article alone.",
  "levels": {
    primary: {
      cause: "King Sebastian of Portugal invaded Morocco to put a deposed sultan back on the throne and to subject the country to Christian rule.",
      what: "On 4 August 1578 Abd al-Malik defeated him at Ksar el-Kebir, also called Alcazarquivir.",
      consequence: "Sebastian was killed, three royal leaders died, and the Portuguese crown later passed under Spanish control.",
    },
    secondary: {
      cause: "Sebastian allied with the deposed Saadian sultan al-Mutawakkil, also called Abu Abdallah, and landed on the Moroccan coast in the summer of 1578. Abd al-Malik, already gravely ill, raised a large army for jihad.",
      what: "The armies met by the Loukkos, at the Wadi al-Makhazin near Ksar el-Kebir, on 4 August 1578. Moroccan horse and foot drove the Portuguese into a flooded crossing. Sebastian and al-Mutawakkil drowned, and Abd al-Malik died the next morning, which gave Europe the name Battle of the Three Kings.",
      consequence: "Ahmad, the dead sultan’s brother, became Ahmad al-Mansur. Sebastian left no heir. The Portuguese empire passed under Spanish control for sixty years, in the succession crisis that opened in 1580.",
    },
    university: {
      cause: "Sebastian treated the expedition as a crusade, against the caution of his mother and of his uncle Philip II, who had learned from the defeat at Djerba. He sailed from Lagos on 24 June 1578 and joined Abu Abdallah at Arzila. Abd al-Malik’s illness did not stop him gathering a host that outnumbered the invaders. Round figures of 20,000 Portuguese against 50,000 Moroccans are campaign estimates, not a counted muster.",
      what: "The place is Ksar el-Kebir, Alcazarquivir, on the Loukkos drainage, 4 August 1578. The manner of Sebastian’s death is disputed. One report has him drowned in the wadi at high tide, with many others killed or captured on the retreat toward Larache. Another says he disappeared and was later presumed dead, the seed of the Sebastianist legend. Abd al-Malik’s death the next morning is the third king of the European title. Ahmad al-Mansur succeeded.",
      consequence: "The disaster ended Portuguese attempts to reconquer ground in Morocco and opened the succession crisis of 1580. Spanish rule of Portugal, the Iberian Union, lasted until the restoration of 1640, a span of sixty years. Mansur’s prestige and the booty of the field also fed the later Saadian march across the Sahara against Songhai at the century’s end.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260507210616id_/https://www.britannica.com/event/Battle-of-the-Three-Kings",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "King Sebastian led a Portuguese crusade into Morocco.",
    what: "On 4 August 1578 his army was routed at Ksar el-Kebir.",
    consequence: "Sebastian died there, and Spain afterwards ruled the Portuguese crown.",
  },
};

export const sebastianOfPortugal: EraFigure = {
  "id": "sebastian_of_portugal",
  "name": "Sebastian of Portugal",
  "role": "ruler",
  "country": "Portugal",
  "allegiance": "Portugal",
  "note": "One account says Sebastian disappeared in the battle and was later presumed dead. The other says he was almost certainly killed in battle or subsequently executed. Both place him, as king of Portugal, with the army routed in 1578 at the battle of the Three Kings.",
  "bio": {
    "primary": "In 1578 King Sebastian of Portugal led the army that was routed at Ksar el-Kebir, the battle of the Three Kings.",
    "secondary": "King Sebastian of Portugal took a Portuguese army into Morocco and was with it when that army was routed in 1578 at Ksar el-Kebir, the battle also called the Three Kings and Alcazarquivir. One account says he had planned the march as a crusade. The other calls his men crusaders. His fate after the rout is not told the same way: disappearance and a later presumption of death in one account, a likely death in battle or by execution in the other. He is recorded here as the king who led the defeated army.",
    "university": "Sebastian was king of Portugal and the commander of the Portuguese army defeated in Morocco in 1578. Both records place him at Ksar el-Kebir, which they also call the battle of the Three Kings. One says he planned a crusade for a deposed sultan. The other calls the force crusaders and says they were routed. A calendar day is printed in one record only. His ending is also unstable. One says he disappeared and was afterwards presumed dead. The other says he was almost certainly killed on the field or executed later. Those endings are not combined. The life they share is his decision to lead the army into Morocco and the rout at the battle of the Three Kings."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Portuguese_Empire",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const myeongnyang1597: EraEvent = {
  "id": "myeongnyang_1597",
  "date": "1597-10",
  "precision": "month",
  "title": "Battle of Myeongnyang",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Joseon",
    "Japan"
  ],
  "figures": [
    "yi_sun_sin",
    "won_kyun"
  ],
  "note": "Teaching Korea dates the battle to October 1597, gives Yi thirteen ships against 133 Japanese warships, and says thirty were destroyed and thirty badly damaged, with no Korean ship lost. The battle article dates 26 October 1597 in the Myeongnyang Strait near Jindo, after Chilcheollyang, and treats Japanese strength as uncertain, about 120 to 133 engaged and up to 330 in all. It records thirty-one ships rammed open in the Nanjung ilgi, more than thirty destroyed in Samuel Hawley, and about thirty in James B. Lewis. The day and a single enemy total are not used above.",
  "levels": {
    primary: {
      cause: "Japan’s second invasion had already wrecked the Joseon navy, so Admiral Yi Sun-sin had only thirteen warships left against a far larger fleet.",
      what: "In October 1597 those ships fought in the Myeongnyang Strait, near Jindo Island, and Yi broke the Japanese attack.",
      consequence: "The Korean navy won that strait fight, and the Japanese fleet did not get past his line.",
    },
    secondary: {
      cause: "After Won Gyun’s destruction at Chilcheollyang, the court put Yi Sun-sin back in charge of what remained afloat. Hideyoshi’s captains still needed the southwest channel if their soldiers were to keep moving on land. Yi had no time to rebuild a normal fleet before they arrived.",
      what: "He met them in the Myeongnyang Strait, off Jindo, on the southwest corner of the peninsula. Thirteen Joseon warships stood in the channel while the Japanese came on in much greater numbers. The attack failed, and the Korean squadron was not wiped out.",
      consequence: "A surviving Joseon navy could still block the coastal route. The Japanese ships drew off from that strait. The war at sea went on into the following year, including the later fight at Noryang, but Myeongnyang had stopped the immediate breakthrough.",
    },
    university: {
      cause: "The numerical problem sits in the sources themselves. Yi Sun-sin’s war diary, the Nanjung ilgi, is the contemporary Korean account of a last stand with thirteen ships after Chilcheollyang. Samuel Hawley’s Imjin War and James B. Lewis’s study of the East Asian war both use those records and still do not print one Japanese order of battle. Later retellings sometimes fix a single total. The diary tradition and the monographs share the month, the admiral, and a Korean success. They do not share a settled enemy headcount.",
      what: "The strait off Jindo was chosen because a handful of hulls could not fight in open water, and the channel kept the larger fleet from deploying all at once. Samuel Hawley and James B. Lewis cluster the Japanese losses around thirty ships destroyed. A classroom history of the turtle ships adds thirty more badly damaged and states that Yi lost none. Those loss lines are close, but they are not identical, so the victory stands without a single wreck count.",
      consequence: "Myeongnyang mattered because it preserved a fleet, not because it ended the invasion. The Japanese army was still ashore, and another naval battle followed at Noryang in December 1598, where Yi was killed. What the strait fight secured was time: the Joseon navy remained a force the Japanese could not simply sail past on the way toward the capital. Historians of the Imjin War therefore treat October 1597 as the recovery of Korean sea power after its near-destruction, rather than as a final settlement of the war.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Myeongnyang",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Myeongnyang",
      publisher: "Wikipedia",
    },
    {
      url: "https://teaching-korea.co.uk/object/the-turtle-ship-and-admiral-yi-sun-sin/",
      publisher: "Teaching Korea",
    },
    {
      url: "https://teaching-korea.co.uk/object/the-turtle-ship-and-admiral-yi-sun-sin/",
      publisher: "Teaching Korea",
    },
  ],
  story: {
    cause: "A sea disaster left Korea’s admiral almost no boats.",
    what: "In October 1597 he fought a giant fleet at Myeongnyang.",
    consequence: "His little squadron won, and the enemy ships were beaten.",
  },
};

export const yiSunSin: EraFigure = {
  "id": "yi_sun_sin",
  "name": "Yi Sun-sin",
  "role": "commander",
  "country": "Joseon",
  "allegiance": "Joseon",
  "note": "One account gives his birth as 28 April 1545 and says a bullet killed him at Noryang in December 1598. The battle narrative does not print that birth or that death. A civil day for Myeongnyang, 26 October 1597, is likewise in one account only. Both place his victory, with 13 ships, in October 1597.",
  "story": "Thirteen ships under this admiral won at Myeongnyang. A far larger Japanese fleet lost in October 1597.",
  "bio": {
    "primary": "In October 1597 Admiral Yi Sun-sin, with 13 ships, defeated a much larger Japanese fleet at Myeongnyang.",
    "secondary": "Yi Sun-sin was the Korean admiral restored to command after his country’s fleet had been shattered during Japan’s invasion. In October 1597 he fought at Myeongnyang with 13 ships and defeated a Japanese fleet that both accounts call far larger. One account dates the day inside that month and spells an earlier defeat Chilcheollyang. The other keeps the month and spells that disaster Chilchon. He is remembered here for the October victory and for the 13 ships with which he won it.",
    "university": "Yi Sun-sin commanded the Korean fleet at Myeongnyang in October 1597, and both records give him the victory with 13 ships against a much greater Japanese force. He was recalled after another admiral lost nearly the whole navy. One record names that admiral Wŏn Kyun and the place Chilcheollyang, and it sets Myeongnyang on a civil day the other record does not print. The other uses Won Gyun and the Chilchon Straits, and spells the water Myongryang. A birth date and a later death are not in both records, so they are not this career. The work both support is his return to sea and his defeat of the Japanese fleet at Myeongnyang with 13 ships."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Myeongnyang",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Yi_Sun-sin",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const puebloRevolt1680: EraEvent = {
  "id": "pueblo_revolt_1680",
  "date": "1680-08-10",
  "precision": "day",
  "title": "Pueblo Revolt",
  "kind": "rising",
  "fronts": [
    "americas"
  ],
  "countries": [
    "Pueblo",
    "Spain"
  ],
  "figures": [
    "pope_popay"
  ],
  "note": "The revolt article dates Popé’s, or Po’pay’s, rising to 10–21 August 1680 and says Spanish rule ended for about twelve years. The Indian Pueblo Cultural Centre identifies Po’pay of Ohkay Owingeh, San Juan Pueblo, says runners carried knotted cords for a rising first set on 13 August, and says the revolt began early on 10 August. The Library of Congress, citing Governor Antonio de Otermín, says the Spanish learned of the plot on 9 August, the attacks began on 10 August 1680, and Santa Fe held out until 21 September 1680. The start used above is 10 August. The day Santa Fe was abandoned is left as a disagreement.",
  "levels": {
    primary: {
      cause: "Po’pay of Ohkay Owingeh, also called San Juan Pueblo, organised a coordinated rising to force Spanish colonists out of the Pueblo homelands.",
      what: "On 10 August 1680 the attacks began, Santa Fe was besieged, and Spanish missions and settlements were struck across the province.",
      consequence: "The colonists were expelled from New Mexico, and Spanish rule there stayed broken for about twelve years.",
    },
    secondary: {
      cause: "Decades of forced labour, tribute, and the suppression of Pueblo religion lay behind the plot. In 1675 Spanish authorities punished Pueblo religious leaders, and Po’pay, flogged and then released, became the organiser. Runners carried knotted cords from town to town so distant pueblos would rise on the same day.",
      what: "The cords set a day, but the Spanish learned of the plan and the attacks opened early, on 10 August 1680. Catua and Omtua of Tesuque were caught and hanged. Fighters then besieged Santa Fe, where Governor Antonio de Otermín still held the town into September.",
      consequence: "Otermín eventually led the survivors south toward El Paso, and the province was left in Pueblo hands. Spanish government did not return for about twelve years. The unity of many pueblos, speaking different languages, was the achievement of 1680, and it did not last in the same form after the victory.",
    },
    university: {
      cause: "Almost every contemporary page that survives was written by Spaniards. The Indian Pueblo Cultural Centre stresses that Pueblo accounts were oral, that some were deliberately kept back, and that books by Pueblo historians are recent. Po’pay, Popé to Spanish clerks, is identified at Ohkay Owingeh, San Juan Pueblo. The 1675 arrests of religious leaders, and the drought and labour demands of the previous decades, are the causes Spanish letters and later Pueblo commentary both can bear.",
      what: "The knot-calendar is the organising device: each knot a day, carried by runners. The planned day is not stable in the records. One Pueblo narrative sets 13 August. The Library of Congress, reading Otermín, sets 11 August, then says the Spanish heard of the plot on 9 August and the attacks began on 10 August. The revolt article frames the whole rising as 10–21 August. What is shared is the early start on 10 August and the siege of Santa Fe, not the day the governor marched out.",
      consequence: "Otermín’s letter of 8 September 1680, written while he was still in Santa Fe, and his later withdrawal, which the Library of Congress dates to 21 September, describe a siege longer than the 10–21 August window in the revolt article. The expulsion itself is not in doubt: Spanish rule in New Mexico ended for about twelve years, the only time in that colonial north that settlers were cleared from an entire province. The argument that remains is chronological, about when the capital fell, and it belongs with the governor’s letters rather than with a single printed range.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Pueblo_Revolt",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Pueblo_Revolt",
      publisher: "Wikipedia",
    },
    {
      url: "https://indianpueblo.org/pueblo-revolt-2/",
      publisher: "Indian Pueblo Cultural Center",
    },
    {
      url: "https://indianpueblo.org/pueblo-revolt-2/",
      publisher: "Indian Pueblo Cultural Center",
    },
    {
      url: "https://blogs.loc.gov/law/2013/10/1680-the-pueblo-revolt/",
      publisher: "Library of Congress",
    },
  ],
  story: {
    cause: "Spanish rule pressed the pueblos, so Po’pay planned a rising.",
    what: "On 10 August 1680 the Pueblo towns attacked together.",
    consequence: "The Spanish were driven out for about twelve years.",
  },
};

export const popePopay: EraFigure = {
  "id": "pope_popay",
  "name": "Popé",
  "role": "leader",
  "country": "Pueblo",
  "allegiance": "Pueblo",
  "note": "One account says Popé was imprisoned and released before the rising, and it names the Spanish governor at Santa Fe as Antonio de Otermín. The other does not print that imprisonment or that governor. Both call him Popé and Po’pay, place him at San Juan Pueblo, and credit him with planning the revolt that began on 10 August 1680.",
  "bio": {
    "primary": "Popé, also called Po’pay, of San Juan Pueblo planned the rising that began on 10 August 1680 and drove the Spanish from Santa Fe.",
    "secondary": "Popé, also called Po’pay, was the San Juan leader who planned the Pueblo Revolt with other Pueblo leaders. On 10 August 1680 the rising he had timed with a knotted cord began, and by 21 August the Spanish had lost Santa Fe. One account says he orchestrated the revolt and that Spanish rule then stayed broken for twelve years. The other gives him the same planning role and the same gap before the Spaniards returned. His public deed is that plan, that August, and the expulsion.",
    "university": "Popé is the Pueblo leader both records credit with planning the revolt of 1680. They also call him Po’pay and place him at San Juan Pueblo, with one record adding Ohkay Owingeh. He worked with other leaders, and a knotted cord carried the day from town to town. Fighting began on 10 August, and by 21 August Santa Fe was no longer in Spanish hands. One record says the Spanish were then kept out for twelve years. The other says they returned twelve years later. Imprisonment before the rising, the governor at Santa Fe, and a later statue are told once each, so they are not part of this life. What both records support is his direction of the revolt, the loss of Santa Fe in August 1680, and the twelve years without Spanish rule."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Pueblo_Revolt",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Pueblo_people",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const ibrahimLodi: EraFigure = {
  "id": "ibrahim_lodi",
  "name": "Ibrahim Lodi",
  "role": "commander",
  "country": "Delhi Sultanate",
  "allegiance": "Delhi Sultanate",
  "note": "One account calls him Ibrahim Khan Lodi and says 20,000 of his men were killed. Another says he advanced with 100,000 soldiers and one hundred elephants. Those totals are not shared. Both give his death at Panipat on 21 April 1526.",
  "bio": {
    "primary": "On 21 April 1526 Ibrahim Lodi, sultan of Delhi, was killed when Babur’s invading army defeated him at Panipat.",
    "secondary": "Ibrahim Khan Lodi held the throne of the Delhi sultanate when an invader from the north brought an army against him. The meeting was the First Battle of Panipat. He fell in the fighting, and the host he had led was broken. A life of the victor says the sultan was slain and that a further city was taken soon after. The battle page records the same death on the same April day and uses the longer form of his name.",
    "university": "The sultan who faced Babur in northern India in April 1526 is named Ibrahim Lodi on one page and Ibrahim Khan Lodi on the other, and both treat him as the Delhi ruler whose army lost the opening battle of Mughal power. He advanced to Panipat and was killed there on the 21st. One page, a life of his opponent, says the slain sultan’s soldiers were routed and that the winner soon held another city. The battle page says he and many of his men died in the fight, then marks the day as the start of Mughal rule. Troop totals on the two pages do not agree, so none is repeated. It is the Delhi sultan who gave battle at Panipat and was killed."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/First_Battle_of_Panipat",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Babur",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const askiaIshaqIi: EraFigure = {
  "id": "askia_ishaq_ii",
  "name": "Askia Ishaq II",
  "role": "commander",
  "country": "Songhai",
  "allegiance": "Songhai",
  "note": "One account dates the battle 13 March 1591. The other gives the year only. Both name him as the Songhai commander Judar defeated at Tondibi.",
  "bio": {
    "primary": "In 1591 Askia Ishaq II commanded the Songhai army that lost to Judar Pasha at Tondibi, and the empire ceased to stand as a regional power.",
    "secondary": "Askia Ishaq II was the Songhai leader who stood against Morocco’s Saharan invasion. At Tondibi he met Judar Pasha, and the larger Songhai host was still beaten. One page says gunpowder weapons produced the rout. Another says a great part of the Moroccan infantry carried arquebuses and calls the fight the decisive clash of the invasion. The year is 1591 in both. A day inside that year is printed once, so it is not used. His part in the story is the command of the army that failed.",
    "university": "The Songhai commander at Tondibi was Askia Ishaq II. Both pages place him opposite Judar Pasha in 1591, and both say the defenders outnumbered the Moroccans and were defeated all the same. One page follows the invaders from the salt mines to the capital and treats the battle as the blow that ended Songhai’s rank among regional powers, after which Gao, Timbuktu, and Djenné were sacked. The other page calls the fight the decisive confrontation of a Saadi invasion and stresses the arquebus among the winning infantry. A March date, a count of camels, and the names of junior officers stay on a single page. The life they allow is his command of the losing host and the collapse of Songhai power that followed the defeat."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Tondibi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Songhai_Empire",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const ahmadAlMansur: EraFigure = {
  "id": "ahmad_al_mansur",
  "name": "Ahmad al-Mansur",
  "role": "ruler",
  "country": "Morocco",
  "allegiance": "Saadi Morocco",
  "note": "One account dates his dispatch of the army to October 1590 and says he believed Songhai wealth came from gold mines. The other does not print that month or those mines. Both name him as the sultan who sent Judar Pasha.",
  "bio": {
    "primary": "Sultan Ahmad al-Mansur of Morocco sent Judar Pasha to invade Songhai, and in 1591 that army defeated Askia Ishaq II at Tondibi.",
    "secondary": "Ahmad al-Mansur ruled Morocco when he chose to attack Songhai and gave the army to Judar Pasha. The force crossed the Sahara, and in 1591 it beat Askia Ishaq II at Tondibi. One page says the sultan was looking for revenue and believed the southern empire’s wealth came from gold mines, against advisers who called such a war unlawful. The other page speaks of economic motives and of a succession struggle that had already weakened the government he struck. Those motives are not told once. The act both pages record is his decision to dispatch Judar.",
    "university": "Ahmad I al-Mansur Saadi was the Moroccan sultan who ordered the invasion that Judar Pasha carried to Tondibi. He did not command on that field. Both pages still name him as the ruler who sent the army, and both date the defeat of Askia Ishaq II to 1591. One page sets the dispatch in October of the previous year, gives Judar a train of camels, and says counsellors warned that a war on another Muslim ruler was unlawful. The other page calls Judar a Spaniard taken captive young and educated at court, then moves from the sultan’s order to a desert march, the salt mines, and the battle. The month, the camel train, and the religious objection are not stated as common fact. What remains is the sultan who launched the campaign Judar won."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Tondibi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Songhai_Empire",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const ishidaMitsunari: EraFigure = {
  "id": "ishida_mitsunari",
  "name": "Ishida Mitsunari",
  "role": "commander",
  "country": "Japan",
  "allegiance": "Western Army",
  "note": "One account says he was captured and killed in the days after Sekigahara. The battle narrative does not print that sequel. Both give him the western command that lost on 21 October 1600.",
  "bio": {
    "primary": "On 21 October 1600 Ishida Mitsunari’s western army lost to Tokugawa Ieyasu at Sekigahara.",
    "secondary": "Ishida Mitsunari stood at the head of the coalition that fought Tokugawa Ieyasu for control of Japan after Hideyoshi’s death. One page calls him supreme commander of the Western Army. The other says the western camp supported him, against an eastern camp that supported Ieyasu. On 21 October 1600 the armies met at Sekigahara, and the Tokugawa side won. A life of the victor says the western block was crushed. The battle page calls the result an eastern victory. His later capture is told on one page only, so this life stops at the defeat.",
    "university": "Mitsunari is the named leader of the side that lost Sekigahara. Both pages put him opposite Ieyasu, and both date a Tokugawa victory to 21 October 1600. One page, devoted to the battle, lists him as supreme commander of forces loyal to his cause and records an eastern victory on that ground. The other, a life of Ieyasu, says opposition centred on Mitsunari, that the western camp was his, and that the western block was crushed when the fighting ended. A claim that he was seized and killed in the following days appears in the life alone. Defecting captains, and the hour the battle began, are likewise uneven. The public fact both pages support is his command of the losing western coalition at Sekigahara."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Sekigahara",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Tokugawa_Ieyasu",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const karaMustafa: EraFigure = {
  "id": "kara_mustafa",
  "name": "Kara Mustafa",
  "role": "vizier",
  "country": "Ottoman Empire",
  "allegiance": "Ottoman Empire",
  "note": "One account calls him Grand Vizier Kara Mustafa Pasha and the commander of the Ottoman army. The other calls him the sultan’s supreme vizier. Both place the Ottoman defeat before Vienna on 12 September 1683.",
  "bio": {
    "primary": "On 12 September 1683 the Ottoman army was defeated before Vienna in the campaign of the vizier Kara Mustafa.",
    "secondary": "Kara Mustafa was the Ottoman vizier when the empire’s main army besieged Vienna and then lost the open battle. One page calls him Grand Vizier Kara Mustafa Pasha and gives him command of that army against a coalition under the Polish king. The other calls him the sultan’s supreme vizier and says the mistake was to march on from Hungary and besiege the city. Both date the defeat to 12 September 1683. The life is the vizier of the army that failed before Vienna.",
    "university": "The vizier tied to the Ottoman defeat at Vienna is Kara Mustafa. On 12 September 1683 an army that had sat before the city was beaten in the open. One page names him Grand Vizier Kara Mustafa Pasha and states that he commanded the besiegers, facing imperial and Polish troops under John III Sobieski. The other page names him the sultan’s supreme vizier, Kara Mustafa, and says he and the sultan chose to carry the war past Hungary to a siege, after which the relieving force won the battle on that September day. The two titles are not the same wording, and only one page places him in tactical command on the field. What both pages allow is his place as vizier over the campaign that ended in defeat before Vienna."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Vienna",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.historytoday.com/walter-leitsch/1683-siege-vienna",
      "publisher": "History Today"
    }
  ]
};

export const abdAlMalik: EraFigure = {
  "id": "abd_al_malik",
  "name": "Abd al-Malik",
  "role": "commander",
  "country": "Morocco",
  "allegiance": "Saadi Morocco",
  "note": "One account spells him Abd al-Malik and says he was gravely ill. Another spells him Abd el Malek I of the Saadi dynasty. A third names Ahmed Mohammed of Fez and is not used for this life. The first two place his victory in 1578 at Ksar el-Kebir, also written al Kasr al Kebir.",
  "bio": {
    "primary": "In 1578 Abd al-Malik led the Moroccan army that routed King Sebastian’s Portuguese force at Ksar el-Kebir.",
    "secondary": "Abd al-Malik, whom another page calls Abd el Malek I, commanded the Moroccan side at Ksar el-Kebir in 1578. The Portuguese army that King Sebastian had brought into Morocco was routed there. One page says Abd al-Malik was already gravely ill and had called his people to resist the invaders. The other says the Moors were led by Abd el Malek I of the Saadi dynasty and names the place al Kasr al Kebir. He is recorded as the commander who held the field.",
    "university": "The winning commander at the Moroccan defeat of Portugal in 1578 is Abd al-Malik on the battle page and Abd el Malek I on a history of Africa. Both put him at the head of the Moorish or Moroccan army, and both place the rout at Ksar el-Kebir, also written al Kasr al Kebir. The battle page adds that he was gravely ill, that he had raised a large army, and that the armies camped by a river before the fight. Those details are not in the shorter account, which simply says the Moors were led by him and that Portugal suffered a crushing defeat. A further page of the same publisher names a different man as victor, so that name is left out. The life those two pages support is command of the army that beat Sebastian’s expedition."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/History_of_Africa",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const wonKyun: EraFigure = {
  "id": "won_kyun",
  "name": "Wŏn Kyun",
  "role": "commander",
  "country": "Joseon",
  "allegiance": "Joseon",
  "note": "One account spells him Wŏn Kyun and the lost battle Chilcheollyang. The other spells Won Gyun and Won Kyun, and calls the water the Chilchon Straits and the battle Chilchonryang. His death there is in one account only. Both give him command of the fleet that was broken before Myeongnyang.",
  "bio": {
    "primary": "Wŏn Kyun, also called Won Gyun, commanded the Korean fleet whose defeat left Yi Sun-sin with 13 ships at Myeongnyang.",
    "secondary": "Wŏn Kyun was the admiral who held the Korean fleet after Yi Sun-sin was removed, and he lost it. One page spells him Wŏn Kyun and calls the disaster Chilcheollyang, after which 13 ships remained for Yi’s stand at Myeongnyang. The other spells him Won Gyun, and also Won Kyun, and calls the same disaster the Chilchon Straits or Chilchonryang. Both place that ruin in Japan’s invasion, and both then give Yi a victory with 13 ships. This life is the command that failed, and the 13 ships that were left.",
    "university": "The admiral whose loss put Yi Sun-sin back to sea with a handful of ships is named Wŏn Kyun on the battle page and Won Gyun, later Won Kyun, on the life of Yi. He took the fleet when Yi was dismissed, and the navy was then shattered. The battle page calls the place Chilcheollyang and says 13 ships survived for the last stand at Myeongnyang. The life calls the wreck Chilchonryang and then has Yi gather the survivors until, with his own flagship, he again has 13, with which he wins at Myongryang. The spellings of the water and of the admiral do not match letter for letter. The work both pages give him is command of the fleet that was broken before Yi’s October victory."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Myeongnyang",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Yi_Sun-sin",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const mohacs1526: EraEvent = {
  "id": "mohacs_1526",
  "date": "1526-08-29",
  "precision": "day",
  "title": "Battle of Mohács",
  "kind": "battle",
  "fronts": [
    "danube"
  ],
  "countries": [
    "Ottoman Empire",
    "Hungary"
  ],
  "figures": [
    "suleiman_i",
    "louis_ii_of_hungary"
  ],
  "note": "Encyclopaedia Britannica dates the Ottoman victory at Mohács to 29 August 1526, says King Louis II lost his life, and offers two versions of that death: thrown from his horse in the rout, or drowned while fording the Csele. It dates Suleiman’s entry into Buda to 10 September. The battle article gives the same day and says the battle ended the independent kingdom of Hungary as a unified entity. Troop totals in that article do not agree, so none is given.",
  "levels": {
    primary: {
      cause: "Sultan Suleiman marched against King Louis II, whose Hungarian kingdom stood on the road into central Europe.",
      what: "On 29 August 1526 the Ottoman army defeated Louis at Mohács and Louis was killed.",
      consequence: "The battle ended Hungary as one independent kingdom and opened it to Ottoman and Habsburg rule.",
    },
    secondary: {
      cause: "Suleiman had already taken Belgrade and Rhodes. Hungary’s king was young, its magnates divided, and help from the Habsburg archduke Ferdinand arrived too late and too thin to man the frontier forts.",
      what: "At Mohács on 29 August 1526 Hungarian cavalry struck the Ottoman vanguard and then met Janissaries and cannon. Light cavalry encircled the retreat. The Hungarian force was destroyed. Louis was thrown from his horse and killed as he fled, though another report says he drowned while fording the Csele.",
      consequence: "Suleiman entered Buda on 10 September and then withdrew, carrying off a huge number of captives. John Zápolya and Ferdinand both claimed the vacant crown. The kingdom ceased to be a single independent state.",
    },
    university: {
      cause: "The campaign sits in Suleiman’s first European offensive and in the Franco-Habsburg rivalry that made a Turkish war useful to Francis I. Hungary had asked Maximilian and then Ferdinand for troops after 1521. What arrived did not become a standing garrison on the Danube forts. Louis therefore fought with the host he could gather, not with the full strength of Christendom.",
      what: "Tony Bunting dates the decision to 29 August 1526 and describes Janissaries, cannon, and Ottoman light horse wrecking the Hungarian cavalry after its first charge. The field lay at Mohács in the kingdom of Hungary, and the result was an Ottoman victory. Louis’s death is secure. Whether he was thrown and killed in the rout or drowned while fording the Csele remains open. Printed strengths run so wide that no figure is adopted.",
      consequence: "The day destroyed the Hungarian monarchy as one kingdom and opened the land to Habsburg and Ottoman domination. A civil war followed between John Zápolya, whom Suleiman treated as a vassal, and Ferdinand. Central Hungary later passed under Ottoman rule, and Transylvania became an autonomous principality, so the battlefield defeat was also a partition of the realm.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Moh%C3%A1cs",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260802003950id_/https://www.britannica.com/event/Battle-of-Mohacs",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "The sultan gathered soldiers and marched on the Hungarian king.",
    what: "At Mohács the cannon and Janissaries smashed the royal host.",
    consequence: "The young king died in the rout, and his realm split.",
  },
};

export const suleimanI: EraFigure = {
  "id": "suleiman_i",
  "name": "Suleiman the Magnificent",
  "role": "sultan",
  "country": "Ottoman Empire",
  "allegiance": "Ottoman Empire",
  "note": "One account calls him Suleiman the Magnificent and says that after Mohács he occupied most of Hungary and gave it to John Zapolya. The battle accounts call him Sultan Suleiman the Magnificent, record the defeat of Louis II, and describe a partition that also includes the Habsburgs. The gift of the kingdom to one prince is not the same claim as that partition.",
  "story": "The Hungarian monarch lost at Mohács in August 1526. A sultan’s victory decided that day.",
  "bio": {
    "primary": "On 29 August 1526 Sultan Suleiman defeated King Louis II of Hungary at the Battle of Mohács.",
    "secondary": "Suleiman, called the Magnificent, was the Ottoman sultan in command when an army went up the Danube and broke Louis II at Mohács on 29 August 1526. A life of the sultan says he then occupied most of Hungary. The battle accounts move from the victory to the king’s death and to a partition shared with the Habsburgs. Giving the whole land to one later prince is a claim of the life alone. This life is the command, and the dated defeat of Louis.",
    "university": "The sultan tied to Mohács is Suleiman. A battle narrative and a separate life both put him over the Ottoman host that defeated Louis II of Hungary on 29 August 1526. The life adds an earlier capture of Rhodes, an occupation of most of Hungary, and a grant of that country to John Zapolya of Transylvania. The battle narrative does not follow that sequence. It stays with the defeat, the death of the Hungarian king, and a division of the realm in which the Habsburgs also receive a share. A birth date, and the reputation of lawgiver, appear in the life alone. The public career the two accounts support together is his command at Mohács and the defeat of Louis on that August day."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Moh%C3%A1cs",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Suleiman_the_Magnificent",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const louisIiOfHungary: EraFigure = {
  "id": "louis_ii_of_hungary",
  "name": "Louis II of Hungary",
  "role": "king",
  "country": "Hungary",
  "allegiance": "Hungary",
  "note": "One account says he drowned near the Csele stream. The other says he was thrown from his horse in the river at Csele. Both say the armour weighed him down, and both make him king of Hungary and Bohemia. Both place him at Mohács on 29 August 1526 and treat his death as the end of the Jagiellon dynasty.",
  "bio": {
    "primary": "King Louis II led Hungary at Mohács on 29 August 1526, lost to Sultan Suleiman, and died at Csele.",
    "secondary": "Louis II was king of Hungary and of Bohemia when he faced Suleiman at Mohács on 29 August 1526. The army under him was defeated. He died at Csele, weighed down by his armour. One account says he drowned. The other says he was thrown from his horse into the river. Both treat that death as the close of Jagiellon rule in Hungary. He is remembered as the king who fought that day and died at Csele.",
    "university": "Louis is the Hungarian king of the Mohács campaign, and both accounts also give him the Bohemian crown. He commanded the royal army against Suleiman on 29 August 1526 and was defeated. Both accounts then place his death at Csele, with the weight of his armour. They do not choose one mechanism: drowning in marshy ground in one, a fall from his horse into the river in the other. The dynasty that ends with him is Jagiellonian in one spelling and Jagiellon in the other. The life those accounts support is his kingship in the two realms, his defeat at Mohács, and his death at Csele."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Moh%C3%A1cs",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Battle_of_Mohacs",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const nagashino1575: EraEvent = {
  "id": "nagashino_1575",
  "date": "1575-06-28",
  "precision": "day",
  "title": "Battle of Nagashino",
  "kind": "battle",
  "fronts": [
    "asia"
  ],
  "countries": [
    "Japan"
  ],
  "figures": [
    "oda_nobunaga",
    "takeda_katsuyori"
  ],
  "note": "Encyclopaedia Britannica, in Stephen Turnbull’s article, dates the defeat of the Takeda to 28 June 1575 at Nagashino in Mikawa and credits firearms and simple defences. The battle article gives the same day, names Oda Nobunaga, Tokugawa Ieyasu, and Takeda Katsuyori, and prints allied strength as 38,000 to 72,000 and Takeda strength as 15,000 to 20,000. World History Encyclopedia dates a victory at Nagashino to 1575 and describes rotating ranks of matchlock men. The wide strength ranges are not treated as a single total.",
  "levels": {
    primary: {
      cause: "Takeda troops besieged Nagashino Castle in Mikawa, and Oda Nobunaga joined Tokugawa Ieyasu to relieve it.",
      what: "On 28 June 1575 their army defeated the Takeda, using firearms behind simple field defences.",
      consequence: "The Oda–Tokugawa allies won the field, and the Takeda siege was broken.",
    },
    secondary: {
      cause: "In the age of warring states the Takeda pushed into Mikawa and shut Nagashino Castle. A defender, Torii Suneemon, slipped out to Okazaki to warn Ieyasu and was killed when he tried to return. Nobunaga then marched with his ally.",
      what: "On 28 June 1575 a relieving army defeated the Takeda at Nagashino Castle in Mikawa. Oda Nobunaga and Tokugawa Ieyasu commanded it against Takeda Katsuyori. Matchlock fire from behind simple field defences broke the Takeda horse. Stephen Turnbull puts the besiegers at 15,000, of whom 12,000 fought the battle.",
      consequence: "The Takeda lost senior captains and the campaign. Nobunaga’s victory is remembered as a step toward the later unification that Hideyoshi and Ieyasu completed, and toward the Tokugawa shogunate that replaced the Ashikaga.",
    },
    university: {
      cause: "Nagashino was a siege relief, not a meeting in open country chosen by both sides. The Takeda investment, river attacks, mines, and assaults had lasted about a week when Torii’s message brought the allies up. Nobunaga’s interest was Ieyasu’s survival in Mikawa, because that alliance covered the Oda flank while Nobunaga held Kyoto through the puppet shogun Ashikaga Yoshiaki.",
      what: "Stephen Turnbull calls 28 June 1575 the point at which firearms and simple defences changed Japanese warfare, and he treats Nagashino as the first modern Japanese battle for that reason. Nobunaga is also credited with rotating ranks of matchlock men so the volley did not pause to reload. The field is Nagashino Castle in Mikawa, and the result was an Oda–Tokugawa victory. Strength brackets of 38,000 to 72,000 against 15,000 to 20,000 are too wide to quote as a fact. The rotating fire is a description of the musket drill, not a claim that every rank was proved on the ground.",
      consequence: "The tactical lesson travelled farther than the casualty list. Massed matchlocks behind a barrier punished the cavalry charge that had made the Takeda feared since Shingen. Politically, the field left Nobunaga and Ieyasu dominant in the Tōkai, and the Ashikaga shogunate, already hollow, moved toward the Tokugawa settlement of the next generation. The battlefield is still re-enacted with replica muskets.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Nagashino",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20260213040317id_/https://www.britannica.com/event/Battle-of-Nagashino",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/20260929130025id_/https://www.worldhistory.org/Oda_Nobunaga/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "The Takeda besieged Nagashino Castle in Mikawa province.",
    what: "On 28 June 1575 Oda and Tokugawa defeated them.",
    consequence: "The Takeda lost the battle and left the field.",
  },
};

export const odaNobunaga: EraFigure = {
  "id": "oda_nobunaga",
  "name": "Oda Nobunaga",
  "role": "commander",
  "country": "Japan",
  "allegiance": "Oda",
  "note": "One account dates his birth 23 June 1534 and his death 21 June 1582. The battle account does not print those days. Both place him, with Tokugawa Ieyasu, at the victory of Nagashino on 28 June 1575.",
  "story": "Beside his ally he overcame the Takeda leader at Nagashino. The force numbered 38,000 in June 1575.",
  "bio": {
    "primary": "On 28 June 1575 Oda Nobunaga and Tokugawa Ieyasu defeated Takeda Katsuyori at Nagashino with 38,000 men.",
    "secondary": "Oda Nobunaga was the ally who came to Nagashino with Tokugawa Ieyasu and beat Takeda Katsuyori on 28 June 1575. Both accounts give that allied army as 38,000. One life says the Takeda were broken by arquebuses fired in turn. The battle account names the same weapons, then treats the familiar explanation of the victory as disputed. He is recorded here for the alliance and for the dated win, not for a gun drill that the two accounts do not settle.",
    "university": "Nobunaga is one of the two allied commanders at Nagashino, beside Ieyasu, and both accounts give him the victory over Katsuyori’s Takeda on 28 June 1575. The allied figure they share is 38,000. A life of Nobunaga presents the day as the end of the last great threat to him, won by arquebuses arranged so that one rank could reload while another fired. The battle account agrees that arquebusiers were long cited as a cause, and then reports that recent research disputes that account of the win. Birth and death dates are in the life alone. The career both accounts support is his command in the allied victory at Nagashino."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Nagashino",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Oda_Nobunaga",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const takedaKatsuyori: EraFigure = {
  "id": "takeda_katsuyori",
  "name": "Takeda Katsuyori",
  "role": "commander",
  "country": "Japan",
  "allegiance": "Takeda",
  "note": "One account says he survived Nagashino and retreated to Kai, and that he later died after a different battle. The battle account records his defeat on 28 June 1575 and does not narrate that survival. A strength of 15,000 for his army is in the battle account only.",
  "bio": {
    "primary": "Takeda Katsuyori led the Takeda army that lost to Oda Nobunaga and Tokugawa Ieyasu at Nagashino on 28 June 1575.",
    "secondary": "Katsuyori commanded the Takeda when they attacked Nagashino and were defeated on 28 June 1575 by Nobunaga and Ieyasu. One account calls him the son who succeeded Shingen, and says he left the field alive for Kai. The battle account names him at the head of the losing force and does not add the escape. A later death, after another fight, is told once. This life stops at his command of the army that was beaten at Nagashino.",
    "university": "Katsuyori is the Takeda commander named against the Oda and Tokugawa allies at Nagashino. Both accounts put him on the losing side on 28 June 1575. One account reaches him as the son who succeeded a famous father and then saw his cavalry broken, yet survived and withdrew to Kai. The battle account gives him the Takeda command, a printed strength that the other account does not share, and a crushing defeat, without the retreat. Suicide after a later battle is not this day. The life both accounts support is his command of the Takeda army that lost at Nagashino."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Nagashino",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Tokugawa_Ieyasu",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const boyne1690: EraEvent = {
  "id": "boyne_1690",
  "date": "1690-07-01",
  "precision": "day",
  "title": "Battle of the Boyne",
  "kind": "battle",
  "fronts": [
    "british_isles"
  ],
  "countries": [
    "England",
    "Ireland"
  ],
  "figures": [
    "william_iii",
    "james_ii"
  ],
  "note": "The Wikipedia article calls the Boyne, fought on 1 July 1690 near Drogheda, a victory for William III over James II’s raw recruits, after which James fled to France for good. It carries the Williamite War on to the Treaty of Limerick in October 1691, and it tables strengths of about 36,000 and 23,500 with losses near 500 and 1,500. The National Army Museum agrees the date, the rivals and the flight, but calls the day militarily indecisive because the Jacobite army withdrew intact, and it stresses Aughrim on 12 July 1691. Both tie the result to the Protestant position in Ireland and, on the museum’s side, to the Grand Alliance against Louis XIV. Schomberg is marked killed in the Wikipedia order of battle.",
  "levels": {
    primary: {
      cause: "James II had lost the crown in the revolution of 1688, and he fought in Ireland to take it back from King William III.",
      what: "On 1 July 1690 the two armies fought across the River Boyne near Drogheda. James’s men were roughly handled, and he left the field.",
      consequence: "James fled abroad and never came back to England, Scotland or Ireland. Fighting on Irish soil continued, so a single day did not finish the war.",
    },
    secondary: {
      cause: "The Glorious Revolution had replaced the Catholic king with William of Orange, Protestant stadtholder of the Dutch Republic, ruling beside Mary II. The deposed king kept French backing, including officers such as the Duke of Berwick and Antoine Caumont, and Irish support under the Earl of Tyrconnell. His ranks were largely raw recruits. His rival brought a larger composite force, Dutch and British, to close the Irish front of a struggle that also served the Grand Alliance against Louis XIV.",
      what: "William forced a crossing close to the town. The Jacobite troops were badly mauled, yet the main body was not trapped and drew off still formed. In that limited sense the fighting did not become a full destruction. The political act was the loser’s. To his followers’ fury he abandoned Ireland at once, discarding the best chance he still had to regain the three kingdoms in person.",
      consequence: "The winning king’s position steadied, and England’s wealth stayed available to the alliance against Louis. In Ireland the confessionally charged legacy outran the tactics of one river line. Anglican Protestant power was reinforced by this campaign and by the later ruin of the Jacobite field army. Resistance did not stop when the crossing was forced.",
    },
    university: {
      cause: "The river belongs to three histories at once: a succession crisis in the three kingdoms, an Irish conflict of religion and land, and a continental coalition war. Landing in Ireland was the practical alternative to accepting the revolution. The Dutch prince could not ignore that landing without leaving a hostile kingdom behind him while he faced Louis XIV. Dutch officers such as Godert de Ginkel and the Count of Solms show that the day was not a private quarrel between two English claimants. It was the British theatre of a European conflict, fought with inexperienced local levies on one side and a multinational professional force on the other. The Duke of Schomberg died on the winning side, a casualty that underlines how far command had been imported.",
      what: "The crossing succeeded and the inexperienced infantry suffered heavily, but encirclement failed and a formed army left the ground. Military judgement therefore splits. A result sufficient to drive a claimant out of his kingdoms can still be called incomplete if the opposing host survives to fight the next year. Dynastic success and tactical annihilation are different measures, and both can be true together. Figures of thirty-six thousand against twenty-three thousand five hundred, and losses near five hundred and one thousand five hundred, belong to one muster tradition and are not a shared total. The human fact that does not depend on those tables is sharper. The defeated king fled and did not return.",
      consequence: "Flight handed over the political prize and embittered memory, because the soldiers had not been annihilated when their claimant deserted them. Organised resistance continued through 1691, to a later crushing defeat at Aughrim and a negotiated settlement at Limerick. Those stops, more than the river, ended Jacobite war as a field campaign in Ireland. Joined with them, the crossing became a foundation of Anglican ascendancy and a date still charged in public memory. On the continent, survival of the winning king preserved the Grand Alliance. His death or defeat here would have shaken England’s place in the struggle against Louis at the moment the coalition most needed English money and ships.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Boyne",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nam.ac.uk/explore/battle-boyne",
      publisher: "National Army Museum",
    },
  ],
  story: {
    cause: "A man had lost his throne. He came to an island to win it back.",
    what: "The two hosts clashed where a broad stream runs.",
    consequence: "The man who lost his throne ran and never came again. Island fighting went on.",
  },
};

export const williamIii: EraFigure = {
  "id": "william_iii",
  "name": "William III",
  "role": "king",
  "country": "England",
  "allegiance": "Williamites",
  "note": "One account calls him King William III and says his army defeated James at the Boyne. The other calls him William of Orange as well as King William III, and calls the battle militarily indecisive even while describing his infantry’s success at the ford. Both place him at the Boyne on 1 July 1690, after a landing at Carrickfergus.",
  "story": "The two monarchs clashed at the Boyne in July 1690. The loser fled and stayed away.",
  "bio": {
    "primary": "On 1 July 1690 King William III fought James II at the Boyne, and James fled and did not return.",
    "secondary": "William III was the king who met his deposed predecessor, James II, at the Boyne on 1 July 1690. He had landed at Carrickfergus and marched south into Ireland. One account says his army won the day. The other says the fighting was militarily indecisive, even though his troops crossed the river, and that James then fled the country for good. The life shared by the two accounts is the march, the battle, and a rival who did not come back.",
    "university": "William is the successor-king at the Boyne. Both accounts give him an army in Ireland on 1 July 1690, landed at Carrickfergus and moved south, against James II. One account, of the battle at large, says that army defeated James’s recruits and that James fled to France. The museum account says William’s plan carried the ford, then calls the clash indecisive because the Jacobite army escaped, and still treats James’s flight as the moment William’s hold on the crown was secured against a return. Wounds William took on the eve and during the retreat are told in that museum account. They are not the life. The life both accounts support is his command against James at the Boyne and the flight that followed."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Boyne",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-boyne",
      "publisher": "National Army Museum"
    }
  ]
};

export const jamesIi: EraFigure = {
  "id": "james_ii",
  "name": "James II",
  "role": "king",
  "country": "England",
  "allegiance": "Jacobites",
  "note": "One account says he fled to France after the Boyne and never returned. The other says he fled the country, never to return, and calls the battle militarily indecisive. Both place him at the Boyne on 1 July 1690 as the king who had lost the throne and was trying to recover it.",
  "bio": {
    "primary": "James II fought William III at the Boyne on 1 July 1690, then fled and did not return.",
    "secondary": "James II had lost the crown and carried an army to Ireland to win it back. On 1 July 1690 he faced William III at the Boyne. One account says his soldiers, mostly raw recruits, were defeated, and that he fled to France for good. The other says his army left the field in good order, so that the day was militarily indecisive, and that he still fled the country and abandoned the struggle. He is recorded as the king who fought that day and did not come back.",
    "university": "James is the deposed king of the Boyne campaign. Both accounts place him in Ireland on 1 July 1690, opposing William III in an attempt to recover the crown. One account has his army of recruits beaten and has him leave for France, never to return, while the Irish war runs on to Limerick. The other has his troops withdraw intact, calls the battle indecisive on that ground, and then says he lost his nerve, fled the country, and threw away his greatest chance to regain the throne. The military verdict is not shared. The flight without return is. His life here is the attempt in Ireland, the day on the Boyne, and the departure that ended his own part in the war."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Boyne",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-boyne",
      "publisher": "National Army Museum"
    }
  ]
};

export const poltava1709: EraEvent = {
  "id": "poltava_1709",
  "date": "1709",
  "precision": "year",
  "title": "Battle of Poltava",
  "kind": "battle",
  "fronts": [
    "eastern_europe"
  ],
  "countries": [
    "Russia",
    "Sweden"
  ],
  "figures": [
    "peter_i",
    "charles_xii"
  ],
  "note": "The Internet Encyclopedia of Ukraine, in Theodore Mackiw’s article, dates the Swedish attack to the morning of 8 July 1709 and the rout to about eleven, and says Charles, Mazepa, and Kost Hordiienko fled across the Dnipro into Turkish-occupied territory. It gives Peter about 42,500 men and Charles about 31,000. The battle article equates that day with 28 June on the Swedish calendar and 27 June Julian, and 8 July Gregorian, and says Charles and Mazepa escaped into the Ottoman Empire while the rest surrendered at Perevolochna on 11 July 1709. Its Russian strength, 75,000 to 80,000, is not the encyclopedia’s figure. The day used above is 8 July Gregorian.",
  "levels": {
    primary: {
      cause: "Charles XII of Sweden, short of supplies after a hard winter, besieged the Russian fortress of Poltava, and Tsar Peter I marched to relieve it.",
      what: "On 8 July 1709, by the Gregorian calendar, Peter’s army routed the Swedish attack outside the town.",
      consequence: "Charles escaped across the Dnieper into Turkish-held territory, and the Swedish campaign in Russia was finished.",
    },
    secondary: {
      cause: "Charles had turned south into Ukraine instead of pressing straight on Moscow. Hetman Ivan Mazepa joined him, hoping to keep the Hetmanate from being swallowed by Russia. The winter of 1708–9 and missed help from Turkey left the Swedish army hungry before it ever reached the Vorskla.",
      what: "From May 1709 Charles besieged Poltava. Peter arrived with a larger army, built a fortified camp, and on 8 July the Swedish infantry attacked the Russian redoubts. Field guns broke the Swedish line. By late morning the attack had collapsed, and Field Marshal Rehnsköld was among the prisoners.",
      consequence: "Charles, Mazepa, and a small party crossed the Dnieper and fled into Ottoman territory. The rest of the army surrendered at Perevolochna. Russia’s victory at Poltava ended Swedish hopes of deciding the Great Northern War inside Ukraine and left the Hetmanate under tighter Russian control.",
    },
    university: {
      cause: "Poltava is the hinge of the Great Northern War, but the road to it runs through Ukrainian politics as much as through Swedish logistics. Theodore Mackiw’s encyclopedia article makes Ivan Mazepa’s break with Peter the condition of Charles’s turn south of Smolensk. The Swedish king refused the retreat his generals wanted and sat down before a fortress he could not storm. Peter’s decision to fight a prepared battle, rather than to keep trading space, is what turned that siege into a general action.",
      what: "Calendar usage is the first scholarly trap. The battle article equates 28 June Swedish, 27 June Julian, and 8 July Gregorian. Mackiw narrates the dawn attack as 8 July and the rout by about eleven. Strengths in that article, roughly 42,500 Russians against 31,000 Swedes, do not match the battle article’s Russian relief force of 75,000 to 80,000. Peter Englund’s Battle of Poltava, listed in the same bibliography, is one of the modern narratives built on this discrepancy of returns. The shared event is a Swedish assault on a prepared Russian camp that failed.",
      consequence: "The strategic result is clearer than the headcount. Charles’s escape into Turkish-held land, and the capitulation of Lewenhaupt’s remnant at Perevolochna, removed the field army that had been Sweden’s instrument since 1700. Mazepa’s gamble failed with it, and Russian military rule in the Hetmanate tightened. Poltava did not end the Great Northern War, which ran on to 1721, but it ended the possibility that Charles would dictate peace from inside Russia. Later Russian memory, including the battlefield museum opened in 1950, treated the day as the birth of imperial status.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Poltava",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Poltava",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CP%5CO%5CPoltavaBattleof.htm",
      publisher: "Internet Encyclopedia of Ukraine",
    },
    {
      url: "https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CP%5CO%5CPoltavaBattleof.htm",
      publisher: "Internet Encyclopedia of Ukraine",
    },
  ],
  story: {
    cause: "Charles XII marched into Russia, and Peter’s army stood against him.",
    what: "In July 1709 the Swedes were routed at Poltava.",
    consequence: "Charles fled south, and his Russian campaign ended.",
  },
};

export const peterI: EraFigure = {
  "id": "peter_i",
  "name": "Peter I",
  "role": "ruler",
  "country": "Russia",
  "allegiance": "Russia",
  "note": "One account dates Poltava 8 July 1709 and says he commanded the Russian army, against Carl Gustaf Rehnskiöld. The other dates it 27 June 1709 and calls him Peter the Great, without naming that Swedish general. Both place his side’s victory in 1709.",
  "story": "His side broke the Swedish host at Poltava in 1709.",
  "bio": {
    "primary": "Peter I was the Russian tsar whose side defeated Charles XII’s Swedish army at Poltava in 1709.",
    "secondary": "Peter I, also called Peter the Great, ruled Russia against Charles XII. Charles invaded, made for Moscow, and was turned aside into Ukraine, where the winter of 1708 and 1709 stalled the advance. In 1709 the Swedish army was beaten at Poltava and Charles went into exile in the Ottoman Empire. One account of the battle says Peter commanded the Russian army that day. His life names the defeat and the exile without a separate Swedish general. The career both records support is his resistance to that invasion and the victory of 1709.",
    "university": "Peter I is the Russian ruler these narratives follow into the Swedish war, and both of them also know him as Peter the Great. Charles XII carried an invasion towards Moscow, lost that line of advance, and passed into Ukraine, where winter in 1708 and 1709 halted him. The decision came at Poltava in 1709, a defeat for the Swedish army and the opening of Charles’s exile in the Ottoman Empire. One narrative of the field says Peter commanded in person and names Carl Gustaf Rehnskiöld over the Swedes, dating the day 8 July. The life dates the same battle 27 June and does not print that general. The day and the general stay out of the life stated here. What the two records support is Peter’s place as the tsar whose Russia broke Charles’s campaign at Poltava in 1709."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Poltava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Peter_the_Great",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const charlesXii: EraFigure = {
  "id": "charles_xii",
  "name": "Charles XII",
  "role": "ruler",
  "country": "Sweden",
  "allegiance": "Sweden",
  "note": "One account dates Poltava 8 July 1709 and says Carl Gustaf Rehnskiöld commanded the Swedish army that day, while Charles escaped. The other dates it 27 June 1709 and calls the defeat the end of Charles’s campaign. The day stays out of the life.",
  "story": "Sweden’s king invaded Russia. After Poltava in 1709 he lived in exile under the Ottomans.",
  "bio": {
    "primary": "Charles XII of Sweden invaded Russia and, after the defeat at Poltava in 1709, went into exile in the Ottoman Empire.",
    "secondary": "Charles XII was the Swedish king who carried the war into Russia. He marched towards Moscow, was forced away from that aim, and entered Ukraine. Winter in 1708 and 1709 halted him. In 1709 his army was defeated at Poltava, the campaign ended, and he went into exile in the Ottoman Empire. One account names Carl Gustaf Rehnskiöld as the Swedish commander on the day and dates it 8 July. The other dates 27 June and does not name that general. The life they share is the invasion, the defeat at Poltava in 1709, and the exile.",
    "university": "Charles XII is the Swedish king whose invasion of Russia these narratives bring to Poltava. He pointed the march at Moscow, could not keep that direction, and turned south into Ukraine, where the winter of 1708 and 1709 stopped the advance. In 1709 the Swedish army was defeated and his campaign closed. He then lived in exile in the Ottoman Empire. One field narrative dates the battle 8 July, gives the Swedish command that day to Carl Gustaf Rehnskiöld, and follows a small party away from the field. The life of his opponent dates the battle 27 June and speaks only of a decisive defeat and the exile. Those extras, and the disputed day, are not the life. The life both records support is his invasion, its defeat at Poltava in 1709, and the exile that followed."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Poltava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Peter_the_Great",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const rocroi1643: EraEvent = {
  "id": "rocroi_1643",
  "date": "1643",
  "precision": "year",
  "title": "Battle of Rocroi",
  "kind": "battle",
  "fronts": [
    "france_and_low_countries"
  ],
  "countries": [
    "France",
    "Spain"
  ],
  "figures": [
    "great_conde"
  ],
  "note": "Larousse dates the victory of the duc d’Enghien, the future Great Condé, over the Spanish to 19 May 1643, names don Francisco de Melo, and describes Gassion’s cavalry and the breaking of the tercios. It gives Melo 20,000 infantry and 8,000 cavalry against 14,000 infantry and 6,000 cavalry, with 7,000 Spanish dead and 6,000 prisoners. The battle article dates a French victory at Rocroi to 19 May 1643 and names the Great Condé and Francisco de Melo, with strengths near 23,000 on each side and different loss figures. The shared facts are the day, the place, the commanders, and the French victory. The troop totals are not.",
  "levels": {
    primary: {
      cause: "In the war between France and Spain, Francisco de Melo led a Spanish army to take Rocroi, on the northern frontier, and threaten the road toward Paris.",
      what: "On 19 May 1643 Louis II de Bourbon, the duc d’Enghien and later the Great Condé, defeated that army outside the town.",
      consequence: "The Spanish force was broken, and the victory at Rocroi made Enghien’s name as a French commander.",
    },
    secondary: {
      cause: "Melo, governor of the Spanish Netherlands, tried to use the deaths of Richelieu and Louis XIII to strike while the French court was unsteady. He brought veteran infantry and cavalry against the border fortress of Rocroi, with the Aisne and Marne valleys beyond it. Enghien, still in his early twenties and watched by the old Marshal de L’Hospital, had been told not to gamble, and marched to the relief anyway.",
      what: "The armies faced each other on the plateau on 18 May, and fought the next morning. Gassion’s French cavalry on the right broke the Duke of Albuquerque’s horse. Enghien then swung onto the other Spanish wing and, after clearing it, turned against the tercios in the centre. Bossuet later called that infantry a bristling mass of pikes. Three charges were needed to break it.",
      consequence: "Melo escaped capture. Bernard de Fontaine, commanding the tercios, was killed. Larousse counts thousands of Spanish dead and prisoners and the loss of the guns. The old claim that the tercio could not be beaten did not survive the day. Enghien, soon called the Great Condé, had won the first great victory of Louis XIV’s reign.",
    },
    university: {
      cause: "Rocroi sits at the join of the Thirty Years’ War and the Franco-Spanish war that outlasted the Peace of Westphalia. France had entered openly in 1635 to break a Habsburg ring, and the northern frontier remained the dangerous side, as Corbie had already shown. Melo’s thrust assumed that a child king and a new regency would paralyse the army of Picardy. Louis XIII, before his death, had entrusted that army to Enghien. The battle was therefore a political test of the regency of Anne of Austria as well as a tactical engagement.",
      what: "Larousse’s history of France, following Bossuet’s funeral oration for Condé, describes Gassion’s cavalry, trained in the aggressive Swedish manner, crushing one Spanish wing, and Enghien riding the same squadrons around the other before falling on the pike squares. The battle article names the same French commander, the Great Condé, and Francisco de Melo, and dates the French victory to 19 May 1643 at Rocroi. Printed strengths differ by several thousand men, and the Spanish casualty ranges are wider still. The shared core is the date, the place, the two commanders, and a French victory over the tercios.",
      consequence: "The disappearance of the tercio’s reputation changed how European armies thought about infantry that stood still under cavalry. Condé’s glory also became a political danger: the same prince later led the Fronde against the regency whose military honour he had saved at Rocroi. For the war of 1635–1659, the battle did not by itself force peace, but it ended the period in which a Spanish field army could expect to march into Champagne unopposed. Westphalia, five years later, settled the Empire while France and Spain fought on.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Rocroi",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Rocroi",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.larousse.fr/archives/histoire_de_france/page/1113",
      publisher: "Larousse",
    },
    {
      url: "https://www.larousse.fr/archives/histoire_de_france/page/1113",
      publisher: "Larousse",
    },
  ],
  story: {
    cause: "A Spanish army was attacking a French border town.",
    what: "On 19 May 1643 the young French leader beat it at Rocroi.",
    consequence: "France won the field, and the Spanish army was broken.",
  },
};

export const greatConde: EraFigure = {
  "id": "great_conde",
  "name": "The Great Condé",
  "role": "commander",
  "country": "France",
  "allegiance": "France",
  "note": "One account calls him the Duke of Enghien, later the Great Condé, and dates Rocroi 19 May 1643, naming Francisco de Melo opposite him. The other calls him Louis II de Bourbon, Prince de Condé and Duc d’Enghien, and gives the year 1643.",
  "bio": {
    "primary": "In 1643 the Great Condé, also called the Duke of Enghien, defeated a Spanish army at Rocroi.",
    "secondary": "The Great Condé commanded the French at Rocroi during the Thirty Years’ War. Both accounts give him that victory over the Spanish in 1643, and both also know him as Duke of Enghien. One account dates the day 19 May, calls him twenty-one, and names Francisco de Melo on the Spanish side. The other calls him Louis II de Bourbon, Prince de Condé, and says the victory led towards negotiations. The life they share is his command of the French army that defeated the Spanish at Rocroi in 1643.",
    "university": "Later memory knows this prince as the Great Condé, but the pages do not introduce him with one label. A battle narrative offers a young Duke of Enghien, sets Francisco de Melo opposite him, and ties the morning to 19 May. A war narrative prefers Louis II de Bourbon, adds Duc d’Enghien, and walks onward from the field into talks among the remaining powers. Age, the opposing general, the May morning, and those talks are each printed once. Kept by both pages is his leadership when France beat a Spanish army at Rocroi in 1643, during the Thirty Years’ War."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Rocroi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Thirty_Years%27_War",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const dettingen1743: EraEvent = {
  "id": "dettingen_1743",
  "date": "1743-06-27",
  "precision": "day",
  "title": "Battle of Dettingen",
  "kind": "battle",
  "fronts": [
    "german_lands"
  ],
  "countries": [
    "Britain",
    "Hanover",
    "Austria",
    "France"
  ],
  "figures": [
    "george_ii",
    "duke_of_noailles",
    "duke_of_gramont"
  ],
  "note": "The National Army Museum dates the action 27 June 1743 in southern Germany and calls it the last battle in which a reigning British monarch led his troops. It names Stair as commander of the Pragmatic Army and records the row over aid to Maria Theresa. Wikipedia’s summary treats Stair’s control as operational and the king’s command as nominal, names Noailles and Gramont, and prints allied losses of 2,332 against French losses of 3,000 to 4,500.",
  "levels": {
    primary: {
      cause: "After Emperor Charles VI died, several powers refused to let his daughter Maria Theresa keep the Habsburg lands. France advanced in Germany, and Britain joined Hanover and Austria to block that move.",
      what: "On 27 June 1743 the allied army beat the French at Dettingen in southern Germany. King George II went into the fight with his soldiers, something no later reigning British monarch has done.",
      consequence: "The French were pushed back. People in Britain remembered the day because their king had stood under fire, and the crown never again took personal command in battle.",
    },
    secondary: {
      cause: "Charles VI’s death on 20 October 1740 opened the War of the Austrian Succession, because the Pragmatic Sanction of 1713 had named his daughter sole heiress and rival courts rejected it. George II, Elector of Hanover as well as king in London, feared a Bourbon push among the German states and danger to the Austrian Netherlands. Parliament voted the queen a subsidy plus soldiers, amid complaints that the electorate was being rescued with British cash. John Dalrymple, Earl of Stair, was appointed over the Pragmatic Army of British, Hanoverian and Austrian regiments.",
      what: "Beside Dettingen on that June day, the Duke of Noailles lost to the mixed column he had hoped to trap. The Duke of Gramont hurried his men into contact before the snare closed. Stair had managed the approach, yet the sovereign was mounted with the troops and took the credit. It remained a local allied success, with years of campaigning still ahead.",
      consequence: "Noailles’s attempt to bottle the Pragmatic Army collapsed. Neither Flanders nor the succession itself was settled by the musketry. London kept a picture of an elector under fire, and MPs went on quarrelling over whether national money had purchased Hanoverian safety instead of a truly British object.",
    },
    university: {
      cause: "The personal union turned a German succession crisis into a Westminster argument. George’s electorate lay inside the Holy Roman Empire, so Bourbon encroachment on imperial soil touched his princely stake, while ministers also watched the southern Netherlands as a shore opposite English commerce. Critics denounced the aid package, a heavy cash grant and a troop contingent, as a sacrifice of insular priorities to Hanover. Stair’s commission was publicly limited to upholding the 1713 settlement, a defensive brief rather than a war of conquest. That language was political insurance. The same House that funded German regiments stayed suspicious of continental entanglements, and the army’s very name, Pragmatic, was meant to signal restraint.",
      what: "Noailles intended to pin the allied host against the Main and sever its retreat with a detached wing. Gramont spoiled the design by rushing the collision, and the afternoon became a frontal struggle rather than an ambush. George stood in the press. Writers on the campaign divide over the chain of authority. Stair is credited with the scheme and with routine direction, whereas the monarch is cast either as a figurehead or as the man who took the reins once firing started. His presence, and the French leadership of Noailles and Gramont, are not in doubt. The sharper question is whether the afternoon belongs to Stair’s craft or to the last royal battle-day in the British past.",
      consequence: "Survival of the Pragmatic Army, not a decision of the war, was the military yield. France stayed in arms, and the Netherlands remained a prize for later seasons, Fontenoy among them. Public memory in the kingdom fastened on symbolism and the constitution: a crowned ruler had shared the infantry’s danger, and no heir has done the like. The fiscal quarrel outlasted the smoke. Opponents insisted Hanoverian security had been bought with national funds, so the engagement fed a lasting dispute about whether the dynastic link dragged the realm into German fights.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Dettingen",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nam.ac.uk/explore/battle-dettingen",
      publisher: "National Army Museum",
    },
  ],
  story: {
    cause: "A quarrel broke out over a crown. A crowned ruler’s mixed fighters met the enemy.",
    what: "The mixed fighters beat the enemy. The crowned ruler stood among his own men.",
    consequence: "The enemy lost. No sitting ruler of those islands has since guided fighters himself.",
  },
};

export const georgeIi: EraFigure = {
  "id": "george_ii",
  "name": "George II",
  "role": "king",
  "country": "Britain",
  "allegiance": "Britain",
  "note": "One account calls his command nominal and gives operational control to the Earl of Stair. The other says he took command on 19 June and ignored Stair. Both place him at Dettingen on 27 June 1743 as the last reigning British monarch to lead troops in battle.",
  "bio": {
    "primary": "On 27 June 1743 King George II led allied troops at Dettingen and defeated the French, the last reigning British monarch to do so.",
    "secondary": "George II, King of Great Britain and Elector of Hanover, was with the allied army of British, Hanoverian and Austrian troops in the War of the Austrian Succession. On 27 June 1743 that army defeated the French of the Duke of Noailles at Dettingen, and George led his men. Both accounts call it the last time a reigning British monarch led troops in battle. One says the Earl of Stair held operational control. The other says George took command on 19 June. The life they share is his presence and leadership at that victory.",
    "university": "This king held Britain and the Hanoverian electorate together in his own person, and the narratives put him beside a mixed allied host facing France. The June day in 1743 ended with his soldiers beating the Duke of Noailles. Each page marks the occasion as the final one on which a monarch then reigning took the field. They quarrel about Stair. One reduces the royal role and leaves operations with the earl. The other has the king seize direction on the nineteenth and refuse the earl’s counsel. That quarrel is recorded, not smoothed over. What remains is George at Dettingen, at the head of a winning allied host, in the last royal command of its kind."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Dettingen",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-dettingen",
      "publisher": "National Army Museum"
    }
  ]
};

export const dukeOfNoailles: EraFigure = {
  "id": "duke_of_noailles",
  "name": "Duke of Noailles",
  "role": "commander",
  "country": "France",
  "allegiance": "France",
  "note": "One account gives his personal name as Adrien Maurice de Noailles and calls Gramont his nephew. The other calls him the Duke of Noailles and says Gramont led the main force. Both make him the French commander defeated at Dettingen on 27 June 1743.",
  "bio": {
    "primary": "The Duke of Noailles commanded the French army that George II’s allies defeated at Dettingen on 27 June 1743.",
    "secondary": "The Duke of Noailles commanded the French in the War of the Austrian Succession at Dettingen. On 27 June 1743 an allied army of British, Hanoverian and Austrian troops, with King George II, defeated that French army. The Duke of Gramont served under Noailles at the village. One account names Noailles as Adrien Maurice and calls Gramont his nephew. The other describes Noailles cutting the allied supply line and sending Gramont towards the village. The life both accounts support is his command of the French army beaten at Dettingen that day.",
    "university": "Noailles is the French commander at Dettingen in both narratives. He directed the army which the allies, British, Hanoverian and Austrian, with George II, defeated on 27 June 1743. Gramont is named with him as a subordinate French officer at the village. One narrative supplies the personal name Adrien Maurice de Noailles, a kinship with Gramont, and a troop figure for the detachment on the road. The other follows Noailles as he closed the roads by the Main and ordered Gramont to the village, then records that Gramont did not keep the station he had been given. The personal name, the kinship, and the order he gave are not all shared. His part that both narratives support is command of the French army which lost at Dettingen on 27 June 1743."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Dettingen",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-dettingen",
      "publisher": "National Army Museum"
    }
  ]
};

export const dukeOfGramont: EraFigure = {
  "id": "duke_of_gramont",
  "name": "Duke of Gramont",
  "role": "commander",
  "country": "France",
  "allegiance": "France",
  "note": "One account calls him Louis de Gramont, nephew of Noailles, with 23,000 men on the road to Hanau. The other says he led Noailles’s main force across the Main towards Dettingen and left the ravine he had been told to keep. Both place him in French command at the village on 27 June 1743.",
  "bio": {
    "primary": "The Duke of Gramont led French troops under the Duke of Noailles at Dettingen on 27 June 1743, and the French were defeated.",
    "secondary": "The Duke of Gramont was a French commander at Dettingen under the Duke of Noailles. On 27 June 1743 the allied army of George II defeated the French there. One account says Gramont, Noailles’s nephew, held the road through the village with a large detachment. The other says he led the main force across the River Main towards the village and advanced beyond the ravine Noailles had ordered him to keep in front. The life they share is his command of French troops at Dettingen on the day the allies won.",
    "university": "Gramont is the French officer both narratives place at the village of Dettingen on 27 June 1743, in the army of the Duke of Noailles. That army was defeated by the allies with King George II. The narratives do not describe his station in the same words. One calls him Louis de Gramont, Noailles’s nephew, and posts a numbered force under him on the road to Hanau. The other has him cross the Main at the head of the main body and then abandon the boggy ravine he had been told to keep before his line. The personal name, the kinship, the number, and the ravine are each from one narrative. The life both support is his command of French troops at Dettingen in Noailles’s army on the day of the allied victory."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Dettingen",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-dettingen",
      "publisher": "National Army Museum"
    }
  ]
};

export const medinaSidonia: EraFigure = {
  "id": "medina_sidonia",
  "name": "Duke of Medina Sidonia",
  "role": "commander",
  "country": "Spain",
  "allegiance": "Spain",
  "note": "One account spells the title Medina Sidonia and gives the personal name Alonso de Guzmán. The other spells Medina-Sidonia and prints a fleet of 130 ships. Both say he commanded the Armada that sailed from Lisbon in May 1588.",
  "bio": {
    "primary": "The Duke of Medina Sidonia commanded the Spanish Armada that sailed from Lisbon in May 1588 against England.",
    "secondary": "Philip II of Spain gave command of the Armada to the Duke of Medina Sidonia. In May 1588 that fleet sailed from Lisbon to invade the England of Elizabeth I and to restore Catholicism. Storms damaged ships, the invasion failed, and the fleet was defeated. One account calls him Alonso de Guzmán and says he was to join the Duke of Parma. The other hyphenates the title and prints 130 ships. The life both accounts support is his command of the fleet that left Lisbon in May 1588 and did not conquer England.",
    "university": "Medina Sidonia is the aristocrat both narratives name as commander of the Spanish fleet of 1588. Philip II appointed him. The fleet left Lisbon in May, bound against Elizabeth I’s England, with a Catholic restoration among the aims that are stated. Storms hurt the ships, and the invasion failed. One narrative gives the personal name Alonso de Guzmán, Duke of Medina Sidonia, and orders to sail the Channel and meet Parma’s army. The other writes Medina-Sidonia, numbers the fleet at 130, and dwells on fireships and the fight off Gravelines. The personal name, the hyphen, the number, and that coastal fight are not the life stated in common. The life they share is command of the Armada which sailed from Lisbon in May 1588 and was defeated."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Spanish_Armada",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.history.com/articles/spanish-armada",
      "publisher": "History.com"
    }
  ]
};

export const princeRupert: EraFigure = {
  "id": "prince_rupert",
  "name": "Prince Rupert",
  "role": "commander",
  "country": "England",
  "allegiance": "Royalists",
  "note": "One account says Prince Rupert commanded the royalist army while Charles I was present, with Cromwell as Fairfax’s deputy. The other says the New Model Army destroyed the royalist army under Charles I and Prince Rupert. Both place him at Naseby on 14 June 1645.",
  "bio": {
    "primary": "Prince Rupert commanded royalist troops at Naseby on 14 June 1645, where Fairfax’s New Model Army destroyed the king’s army.",
    "secondary": "Prince Rupert was a royalist commander at Naseby in the English Civil War. On 14 June 1645 Sir Thomas Fairfax’s Parliamentary New Model Army destroyed the royalist army of Charles I in Northamptonshire. One account says Rupert commanded that royalist army while the king was present. The other places the destroyed army under Charles I and Prince Rupert together. The life they share is his command on the royalist side at Naseby on the day that army was destroyed.",
    "university": "Rupert stands on the royalist side of this Northamptonshire fight. Parliament’s new army, under Fairfax, had left a siege and come north. On the June day in 1645 that army broke the king’s force. One page keeps Charles watching while Rupert directed the royalist host, and it ranks Cromwell as Fairfax’s second. The other sets Rupert beside the king over the men who were destroyed, and it names Cromwell with Fairfax. Because that deputy’s rank is unstable, it is left out. What both pages give Rupert is a royalist command in the army Fairfax destroyed at Naseby on 14 June 1645, during the English Civil War."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Naseby",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/english-civil-war/battle-of-naseby/",
      "publisher": "British Battles"
    }
  ]
};

export const aschaffenburgHanau1743: EraLine = {
  "id": "aschaffenburg_hanau_1743",
  "name": "Aschaffenburg, Dettingen, and Hanau",
  "from": "1743-06",
  "to": "1743-06-27",
  "domain": "land",
  "mover": "Britain",
  "summary": "On 27 June 1743 George II’s allied army left Aschaffenburg, defeated the French at Dettingen, and went on to Hanau.",
  "waypoints": [
    {
      "name": "Aschaffenburg",
      "lat": 49.9706701,
      "lng": 9.1384857
    },
    {
      "name": "Dettingen",
      "lat": 50.0400264,
      "lng": 9.0359868
    },
    {
      "name": "Hanau",
      "lat": 50.132881,
      "lng": 8.9169797
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Dettingen",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-dettingen",
      "publisher": "National Army Museum"
    }
  ]
};

export const aschaffenburgHanauLinks: EraLink[] = [
  {
    "lineId": "aschaffenburg_hanau_1743",
    "eventId": "dettingen_1743",
    "at": 0
  },
  {
    "lineId": "aschaffenburg_hanau_1743",
    "eventId": "dettingen_1743",
    "at": 1
  },
  {
    "lineId": "aschaffenburg_hanau_1743",
    "eventId": "dettingen_1743",
    "at": 2
  }
];

export const oliverCromwell: EraFigure = {
  "id": "oliver_cromwell",
  "name": "Oliver Cromwell",
  "role": "commander",
  "country": "England",
  "allegiance": "Parliament",
  "note": "One account says he commanded the New Model Army with Sir Thomas Fairfax. The other calls him Fairfax’s deputy and the commander of the Parliamentary right wing. Both place him at Naseby on 14 June 1645.",
  "story": "Beside Fairfax he stood in the remodelled host. The king’s men were shattered at Naseby in June 1645.",
  "bio": {
    "primary": "Oliver Cromwell served with Sir Thomas Fairfax in the New Model Army that destroyed the royalist army at Naseby on 14 June 1645.",
    "secondary": "Oliver Cromwell was a Parliamentary commander at Naseby in the English Civil War. On 14 June 1645 the New Model Army destroyed King Charles I’s royalist army in Northamptonshire. One account says Fairfax and Cromwell commanded that army together. The other calls Cromwell Fairfax’s deputy and gives him the Parliamentary right wing. The life they share is his place in that army at Naseby on the day the royalists were destroyed.",
    "university": "Cromwell stands on the Parliamentary side of this Northamptonshire fight, inside the army Fairfax brought north from a siege. On the June day in 1645 that host broke the king’s force. One page sets him beside Fairfax over the whole army. The other ranks him as deputy and posts him on the right of the line. The rank is not stable, so it is not the life. What both pages give him is a command in the army that destroyed the royalists at Naseby on 14 June 1645, during the English Civil War."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Naseby",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britishbattles.com/english-civil-war/battle-of-naseby/",
      "publisher": "British Battles"
    }
  ]
};

export const princeEugene: EraFigure = {
  "id": "prince_eugene",
  "name": "Prince Eugene of Savoy",
  "role": "commander",
  "country": "Austria",
  "allegiance": "Imperial",
  "note": "One account says he arrived with reinforcements and met the French by the Danube. The other says Marlborough joined him by a night march, and that together they commanded 56,000 soldiers. Both place him with the allies at Blenheim in August 1704. The day is printed as 13 August in these two accounts and as 2 August in another, so the life keeps the month.",
  "bio": {
    "primary": "Prince Eugene of Savoy led Imperial troops beside the Duke of Marlborough at Blenheim in August 1704, and the allies defeated the French.",
    "secondary": "Prince Eugene of Savoy commanded an Imperial army in the War of the Spanish Succession. He joined the Duke of Marlborough against the French at Blenheim in August 1704, and the allies won. One account says he came up with reinforcements and that the armies met by the Danube. The other says Marlborough made a night march to reach him, and prints a combined allied strength. The life they share is his command beside Marlborough at that victory.",
    "university": "Eugene is the Imperial prince these narratives set beside Marlborough on the Danube in 1704. One has him arrive with fresh troops as the French were being strengthened, and then stand in the fight around the village. The other has Marlborough march through the night to meet an Imperial army already under Eugene, and then has the two men direct the allied host together. A printed head-count belongs to that second page alone. The calendar day is not the same in every account of the battle, so this life keeps August 1704. What both pages support is his command of Imperial troops in the allied victory at Blenheim."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Blenheim",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-blenheim",
      "publisher": "National Army Museum"
    }
  ]
};

export const aliPasha: EraFigure = {
  "id": "ali_pasha",
  "name": "Ali Pasha",
  "role": "commander",
  "country": "Ottoman Empire",
  "allegiance": "Ottoman Empire",
  "note": "One account calls him the Ottoman admiral, places his flagship in the centre, and says he was killed. The other says he led the Ottoman fleet and that the Christian side won. His death is not in both, so it stays here.",
  "bio": {
    "primary": "Ali Pasha led the Ottoman fleet at Lepanto on 7 October 1571, and John of Austria’s Christian fleet defeated it.",
    "secondary": "Ali Pasha was the Ottoman admiral at Lepanto. On 7 October 1571 his fleet met the Christian fleet commanded by John of Austria, and the Christian side won. One account puts his flagship in the centre and says he was killed when it was taken. The other names him as the leader of the Ottoman fleet and records the Christian victory without that death. The life they share is his command of the Ottoman fleet on the day it was defeated.",
    "university": "The admiral of the Ottoman galleys, in both tellings, is Ali Pasha, facing John of Austria on 7 October 1571. The allies carried the day. A longer telling puts his own hull in the middle of the line, names it the Sultana, and ends with his death and a lost banner. The shorter telling records only that he directed the Ottoman ships and that the allies won, with no death and no hull-name. Death, banner, and the Sultana therefore stay out. What the two tellings keep is his direction of those ships, and the allies’ win over them."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Lepanto",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.britannica.com/event/Battle-of-Lepanto",
      "publisher": "Britannica"
    }
  ]
};

export const culloden1746Place: EraLine = {
  "id": "derby_culloden_1746",
  "name": "Derby to Culloden",
  "from": "1745",
  "to": "1746-04-16",
  "domain": "land",
  "mover": "Jacobites",
  "summary": "The Jacobite army reached Derby in the invasion of 1745 and turned back, and on 16 April 1746 the Duke of Cumberland defeated it at Culloden.",
  "waypoints": [
    {
      "name": "Derby",
      "lat": 52.9233008,
      "lng": -1.4765491
    },
    {
      "name": "Culloden",
      "lat": 57.4891455,
      "lng": -4.1348941
    }
  ],
  "sources": [
    {
      "url": "https://www.nam.ac.uk/explore/battle-culloden",
      "publisher": "National Army Museum"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Culloden",
      "publisher": "Wikipedia"
    }
  ]
};

export const culloden1746Links: EraLink[] = [
  {
    "lineId": "derby_culloden_1746",
    "eventId": "culloden_1746",
    "at": 0
  },
  {
    "lineId": "derby_culloden_1746",
    "eventId": "culloden_1746",
    "at": 1
  }
];

export const armada1588Voyage: EraLine = {
  id: 'armada_1588_voyage',
  name: 'Lisbon to Gravelines',
  from: '1588-05',
  to: '1588-08',
  domain: 'sea',
  mover: 'Spain',
  summary:
    'In May 1588 the Spanish Armada sailed from Lisbon, anchored off Calais in August, and was fought off Gravelines.',
  waypoints: [
    { name: 'Lisbon', lat: 38.7077507, lng: -9.1365919 },
    { name: 'Calais', lat: 50.9524769, lng: 1.8538446 },
    { name: 'Gravelines', lat: 50.9870697, lng: 2.1273118 },
  ],
  sources: [
    { url: 'https://www.history.com/articles/spanish-armada', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/Spanish_Armada', publisher: 'Wikipedia' },
  ],
};

export const armada1588Links: EraLink[] = [
  { lineId: 'armada_1588_voyage', eventId: 'spanish_armada_1588', at: 0 },
  { lineId: 'armada_1588_voyage', eventId: 'spanish_armada_1588', at: 1 },
  { lineId: 'armada_1588_voyage', eventId: 'spanish_armada_1588', at: 2 },
];

export const vienna1683Place: EraLine = {
  "id": "vienna_1683_place",
  "name": "Vienna",
  "from": "1683-09-12",
  "to": "1683-09-12",
  "domain": "land",
  "mover": "Poland",
  "summary": "On 12 September 1683 Sobieski’s army defeated the Ottomans before Vienna.",
  "waypoints": [
    {
      "name": "Vienna",
      "lat": 48.2083537,
      "lng": 16.3725042
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Vienna",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.historytoday.com/walter-leitsch/1683-siege-vienna",
      "publisher": "History Today"
    }
  ]
};

export const vienna1683Links: EraLink[] = [
  {
    "lineId": "vienna_1683_place",
    "eventId": "vienna_1683",
    "at": 0
  }
];

export const ksarElKebir1578Place: EraLine = {
  "id": "ksar_el_kebir_1578_place",
  "name": "Ksar el Kebir to Larache",
  "from": "1578",
  "to": "1578",
  "domain": "land",
  "routeKind": "march",
  "mover": "Portugal",
  "summary": "In 1578 the battle of the Three Kings was fought near Ksar el Kebir, and the beaten Portuguese fell back toward Larache.",
  "waypoints": [
    {
      "name": "Ksar el Kebir",
      "lat": 34.9990773,
      "lng": -5.8998397
    },
    {
      "name": "Larache",
      "lat": 35.1950923,
      "lng": -6.1540287
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://web.archive.org/web/20260507210616id_/https://www.britannica.com/event/Battle-of-the-Three-Kings",
      "publisher": "Encyclopaedia Britannica"
    }
  ]
};

export const ksarElKebir1578Links: EraLink[] = [
  {
    "lineId": "ksar_el_kebir_1578_place",
    "eventId": "three_kings_1578",
    "at": 0
  },
  {
    "lineId": "ksar_el_kebir_1578_place",
    "eventId": "three_kings_1578",
    "at": 1
  }
];

export const rocroi1643Place: EraLine = {
  "id": "rocroi_1643_place",
  "name": "Rocroi",
  "from": "1643",
  "to": "1643",
  "domain": "land",
  "mover": "France",
  "summary": "In 1643 the Great Condé defeated the Spanish army at Rocroi.",
  "waypoints": [
    {
      "name": "Rocroi",
      "lat": 49.925032,
      "lng": 4.5204519
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Rocroi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Thirty_Years%27_War",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const rocroi1643Links: EraLink[] = [
  {
    "lineId": "rocroi_1643_place",
    "eventId": "rocroi_1643",
    "at": 0
  }
];

export const diu1509Place: EraLine = {
  "id": "diu_1509_place",
  "name": "Diu and Goa",
  "from": "1509-02",
  "to": "1510",
  "domain": "sea",
  "routeKind": "march",
  "mover": "Portugal",
  "summary": "In February 1509 Francisco de Almeida’s Portuguese fleet defeated a coalition off Diu, and Portugal then took Goa.",
  "waypoints": [
    {
      "name": "Diu",
      "lat": 20.7137783,
      "lng": 70.9853635
    },
    {
      "name": "Old Goa",
      "lat": 15.5023329,
      "lng": 73.9117432
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Diu",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Portuguese_Empire",
      "publisher": "New World Encyclopedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Afonso_de_Albuquerque",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const diu1509Links: EraLink[] = [
  {
    "lineId": "diu_1509_place",
    "eventId": "diu_1509",
    "at": 0
  },
  {
    "lineId": "diu_1509_place",
    "eventId": "diu_1509",
    "at": 1
  }
];

export const myeongnyang1597Place: EraLine = {
  id: "myeongnyang_1597_place",
  name: "Myeongnyang",
  from: "1597-10",
  to: "1597-10",
  domain: "sea",
  mover: "Joseon",
  summary: "In October 1597 Yi Sun-sin defeated a much larger Japanese fleet at the Myeongnyang Strait with 13 ships.",
  waypoints: [{ name: "Myeongnyang", lat: 34.5706394, lng: 126.3074853 }],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Myeongnyang",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Yi_Sun-sin",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const myeongnyang1597Links: EraLink[] = [
  { lineId: "myeongnyang_1597_place", eventId: "myeongnyang_1597", at: 0 },
];

export const tondibi1591Place: EraLine = {
  id: "tondibi_djenne_1591",
  name: "Tondibi to Djenné",
  from: "1591",
  to: "1591",
  domain: "land",
  mover: "Morocco",
  summary: "In 1591 Judar’s army defeated Askia Ishaq II at Tondibi, then sacked Gao, Timbuktu, and Djenné.",
  waypoints: [
    { name: "Tondibi", lat: 16.6563239, lng: -0.2202997 },
    { name: "Gao", lat: 16.2788129, lng: -0.0412392 },
    { name: "Timbuktu", lat: 16.7719091, lng: -3.0087272 },
    { name: "Djenné", lat: 13.9051631, lng: -4.5548581 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Tondibi",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Songhai_Empire",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const tondibi1591Links: EraLink[] = [
  { lineId: "tondibi_djenne_1591", eventId: "tondibi_1591", at: 0 },
  { lineId: "tondibi_djenne_1591", eventId: "tondibi_1591", at: 1 },
  { lineId: "tondibi_djenne_1591", eventId: "tondibi_1591", at: 2 },
  { lineId: "tondibi_djenne_1591", eventId: "tondibi_1591", at: 3 },
];

export const nagashino1575Place: EraLine = {
  id: "nagashino_1575_place",
  name: "Okazaki to Nagashino",
  from: "1575-06-28",
  to: "1575-06-28",
  domain: "land",
  routeKind: "march",
  mover: "Japan",
  summary: "Ieyasu’s army lay at Okazaki, and on 28 June 1575 the allied force defeated the Takeda at Nagashino.",
  waypoints: [
    { name: "Okazaki", lat: 34.9546124, lng: 137.1737372 },
    { name: "Nagashino", lat: 34.9325634, lng: 137.5761886 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Nagashino",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Tokugawa_Ieyasu",
      "publisher": "New World Encyclopedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Oda_Nobunaga",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const nagashino1575Links: EraLink[] = [
  { lineId: "nagashino_1575_place", eventId: "nagashino_1575", at: 0 },
  { lineId: "nagashino_1575_place", eventId: "nagashino_1575", at: 1 },
];

export const constantinopleMohacs1526: EraLine = {
  id: "constantinople_mohacs_1526",
  name: "Constantinople to Mohács",
  from: "1526-04-16",
  to: "1526-08-29",
  domain: "land",
  mover: "Ottoman Empire",
  summary:
    "Suleiman the Magnificent led the Ottoman army out of Constantinople on 16 April 1526 and brought it to the plain at Mohács, where it met the Hungarians on 29 August.",
  waypoints: [
    { name: "Constantinople", lat: 41.0063810, lng: 28.9758715 },
    { name: "Mohács", lat: 45.9933836, lng: 18.6821079 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Moh%C3%A1cs",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Battle_of_Mohacs",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const mohacs1526Links: EraLink[] = [
  { lineId: "constantinople_mohacs_1526", eventId: "mohacs_1526", at: 1 },
];

export const santaFe1680Place: EraLine = {
  id: "santa_fe_1680_place",
  name: "Santa Fe",
  from: "1680-08-10",
  to: "1680-08-21",
  domain: "land",
  mover: "Pueblo",
  summary: "On 10 August 1680 the Pueblo Revolt began, and by 21 August the Spanish no longer held Santa Fe.",
  waypoints: [{ name: "Santa Fe", lat: 35.6876096, lng: -105.938456 }],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Pueblo_Revolt",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Pueblo_people",
      "publisher": "New World Encyclopedia"
    }
  ],
};

export const santaFe1680Links: EraLink[] = [
  { lineId: "santa_fe_1680_place", eventId: "pueblo_revolt_1680", at: 0 },
];

export const panipat1526Place: EraLine = {
  "id": "panipat_1526_place",
  "name": "Kabul to Panipat",
  "from": "1526-04-21",
  "to": "1526-04-21",
  "domain": "land",
  "routeKind": "march",
  "mover": "Mughals",
  "summary": "On 21 April 1526 Babur, coming from his base at Kabul, defeated and killed Ibrahim at Panipat.",
  "waypoints": [
    {
      "name": "Kabul",
      "lat": 34.52695,
      "lng": 69.185058
    },
    {
      "name": "Panipat",
      "lat": 29.391272,
      "lng": 76.9771681
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/First_Battle_of_Panipat",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Babur",
      "publisher": "New World Encyclopedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Mughal_Empire",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const panipat1526Links: EraLink[] = [
  {
    "lineId": "panipat_1526_place",
    "eventId": "panipat_1526",
    "at": 0
  },
  {
    "lineId": "panipat_1526_place",
    "eventId": "panipat_1526",
    "at": 1
  }
];

export const sekigahara1600Place: EraLine = {
  "id": "sekigahara_1600_place",
  "name": "Ōgaki to Sekigahara",
  "from": "1600-10-21",
  "to": "1600-10-21",
  "domain": "land",
  "routeKind": "march",
  "mover": "Japan",
  "summary": "Mitsunari’s western army moved from Ōgaki, and on 21 October 1600 Ieyasu’s eastern army defeated it at Sekigahara.",
  "waypoints": [
    {
      "name": "Ōgaki",
      "lat": 35.3596449,
      "lng": 136.6128847
    },
    {
      "name": "Sekigahara",
      "lat": 35.3624035,
      "lng": 136.4680349
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Sekigahara",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Tokugawa_Ieyasu",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const sekigahara1600Links: EraLink[] = [
  {
    "lineId": "sekigahara_1600_place",
    "eventId": "sekigahara_1600",
    "at": 0
  },
  {
    "lineId": "sekigahara_1600_place",
    "eventId": "sekigahara_1600",
    "at": 1
  }
];

export const poltava1709Place: EraLine = {
  "id": "poltava_1709_place",
  "name": "Poltava to Moscow",
  "from": "1709",
  "to": "1709",
  "domain": "land",
  "routeKind": "march",
  "mover": "Russia",
  "summary": "In 1709 the Swedish army was defeated at Poltava, on the road Charles XII had meant to carry toward Moscow.",
  "waypoints": [
    {
      "name": "Poltava",
      "lat": 49.5897423,
      "lng": 34.5507948
    },
    {
      "name": "Moscow",
      "lat": 55.7505412,
      "lng": 37.6174782
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_Poltava",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Peter_the_Great",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const poltava1709Links: EraLink[] = [
  {
    "lineId": "poltava_1709_place",
    "eventId": "poltava_1709",
    "at": 0
  },
  {
    "lineId": "poltava_1709_place",
    "eventId": "poltava_1709",
    "at": 1
  }
];

export const lepanto1571Place: EraLine = {
  "id": "messina_lepanto_1571",
  "name": "The Holy League fleet from Messina to Lepanto",
  "from": "1571-09-15",
  "to": "1571-10-07",
  "domain": "sea",
  "mover": "Holy League",
  "summary": "The allied fleet assembled at Messina in September 1571, took on men at Corfu, and met the Ottoman fleet in the Gulf of Patras on 7 October.",
  "waypoints": [
    {
      "name": "Messina",
      "lat": 38.1937571,
      "lng": 15.5542082
    },
    {
      "name": "Corfu",
      "lat": 39.6217347,
      "lng": 19.9180908
    },
    {
      "name": "Lepanto",
      "lat": 38.3926119,
      "lng": 21.8287498
    }
  ],
  "sources": [
    {
      url: 'https://www.britannica.com/event/Battle-of-Lepanto',
      publisher: 'Britannica',
    },
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Lepanto',
      publisher: 'Wikipedia',
    },
  ]
};

export const lepanto1571Links: EraLink[] = [
  {
    "lineId": "messina_lepanto_1571",
    "eventId": "lepanto_1571",
    "at": 2
  }
];

export const boyne1690Place: EraLine = {
  "id": "carrickfergus_boyne_1690",
  "name": "Carrickfergus to Oldbridge",
  "from": "1690-06",
  "to": "1690-07-01",
  "domain": "land",
  "mover": "England",
  "summary": "In June 1690 William III landed at Carrickfergus and marched south, and on 1 July the armies fought at Oldbridge on the Boyne.",
  "waypoints": [
    {
      "name": "Carrickfergus",
      "lat": 54.7136165,
      "lng": -5.8073112
    },
    {
      "name": "Oldbridge",
      "lat": 53.7155670,
      "lng": -6.4084653
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Boyne",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.nam.ac.uk/explore/battle-boyne",
      "publisher": "National Army Museum"
    }
  ]
};

export const boyne1690Links: EraLink[] = [
  {
    "lineId": "carrickfergus_boyne_1690",
    "eventId": "boyne_1690",
    "at": 0
  },
  {
    "lineId": "carrickfergus_boyne_1690",
    "eventId": "boyne_1690",
    "at": 1
  }
];

export const stAugustine1565: EraEvent = {
  "id": "st_augustine_1565",
  "date": "1565-09-08",
  "precision": "day",
  "title": "Founding of St Augustine",
  "kind": "invasion",
  "fronts": [
    "americas"
  ],
  "countries": [
    "Spain"
  ],
  "figures": [
    "pedro_menendez"
  ],
  "note": "Both date the founding by Pedro Menéndez de Avilés to 8 September 1565. The Florida Museum adds the Timucua, the comparison with Jamestown, and daily life from archaeology. A seniority note distinguishes St Augustine from San Juan.",
  "mapNote": "St Augustine is the Florida town Pedro Menéndez de Avilés founded on the Atlantic coast on 8 September 1565.",
  "levels": {
    primary: {
      cause: "Pedro Menéndez de Avilés sailed to plant a lasting Spanish town on the Atlantic shore of Florida.",
      what: "On 8 September 1565 he founded St Augustine and gave the new settlement that name.",
      consequence: "The town stayed lived in from that day, the oldest European-founded place in the mainland United States still occupied.",
    },
    secondary: {
      cause: "Spain needed a foothold that would hold the Florida peninsula already claimed for the crown. Earlier camps had failed. Menéndez, an admiral with a conquistador’s commission, chose a coastal site among the Timucua and meant the post to endure.",
      what: "He landed, named the place for Augustine of Hippo, and on 8 September 1565 began the settlement of St Augustine. Soldiers, sailors, and soon a wider colonial population turned a beachhead into a garrison town.",
      consequence: "For two centuries Spaniards, American-born criollos, Indigenous people, Africans, and families of mixed ancestry shared a remote frontier post. When imperial rule later changed, the streets were still inhabited and the place kept its name.",
    },
    university: {
      cause: "Colonial archaeologists set the landing in a longer imperial enterprise: an admiral establishing a colony beside Timucua communities, not an empty shore waiting for Europeans. The political aim was retention of La Florida for the monarchy after earlier contacts had produced no permanent town. Continuous occupation, rather than the mere act of naming, is what later writers treat as the founding claim, and they contrast it with camps that were abandoned.",
      what: "The calendar point is 8 September 1565, when the settlement received the name of Augustine of Hippo. Pedro Menéndez de Avilés, conquistador and admiral, planted what became the oldest continuously occupied town of European origin in the contiguous United States. San Juan, on Puerto Rico, is older among places later brought under United States sovereignty. Excavated home sites, discarded tools, and the traces of hardship show the daily life of a garrison on a difficult coast.",
      consequence: "Between the founding and the Spanish departure in 1763 the community became a multi-ethnic society unusual in colonial North America, with criollos, mission congregations, Africans, and Indigenous residents beside peninsular Spaniards. Much of that social history is known from artefacts rather than from official correspondence alone. Historians of the First Colony therefore read St Augustine less as a single landing and more as two centuries of rebuilding after disaster, disease, and rival imperial pressure.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/St._Augustine,_Florida",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.floridamuseum.ufl.edu/staugustine/",
      publisher: "Florida Museum of Natural History",
    },
  ],
  story: {
    cause: "A ship commander promised a new home on a far shore.",
    what: "He started a tiny seaside place and called it for a saint.",
    consequence: "People from his homeland lived in that seaside place from then on.",
  },
};

export const pedroMenendez: EraFigure = {
  "id": "pedro_menendez",
  "name": "Pedro Menéndez de Avilés",
  "role": "commander",
  "country": "Spain",
  "allegiance": "Spain",
  "note": "One account calls him Florida’s first governor and dates a landfall on 28 August, the feast of St Augustine. The other says he landed among the Timucua. Both call him a Spanish admiral and date the founding of St Augustine in Florida to 8 September 1565.",
  "bio": {
    "primary": "On 8 September 1565 the Spanish admiral Pedro Menéndez de Avilés founded St Augustine on the coast of Florida.",
    "secondary": "Pedro Menéndez de Avilés was the Spanish admiral who founded St Augustine. One account dates that founding to 8 September 1565 and calls him Florida’s first governor. The other says he landed in Florida, established a colony, and named it St Augustine on the same day. The governor’s title is in one account. His deed in both is the founding of St Augustine in Florida on 8 September 1565.",
    "university": "The admiral Pedro Menéndez de Avilés is the officer both records place at the start of this Florida town. The city article dates his work to 8 September 1565, styles him the territory’s first governor, and links the name to an August feast. The museum article says he came ashore, planted a colony among the Timucua, and christened the place St Augustine on that same September day. Killing a nearby French settlement, and any title of adelantado, are absent from one side or both and are left out. The life the two records share is his beginning of St Augustine in Florida on 8 September 1565."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/St._Augustine,_Florida",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.floridamuseum.ufl.edu/staugustine/",
      "publisher": "Florida Museum of Natural History"
    }
  ]
};

export const jamestown1607: EraEvent = {
  "id": "jamestown_1607",
  "date": "1607-05-14",
  "precision": "day",
  "title": "Founding of Jamestown",
  "kind": "invasion",
  "fronts": [
    "americas"
  ],
  "countries": [
    "England"
  ],
  "figures": [
    "christopher_newport",
    "john_smith"
  ],
  "note": "Historic Jamestowne states that Virginia Company settlers landed on Jamestown Island on 14 May 1607, about sixty miles from the mouth of the Chesapeake Bay. The settlement article dates the choice of ground to 14 May 1607 and names the London Company and King James. The National Park Service dates the choice of Jamestown to 13 May 1607, names Susan Constant, Godspeed, and Discovery, sailing from 6 December 1606, and calls the result the first permanent English settlement in North America. The day used above is 14 May. The Park Service’s 13 May is the disagreement.",
  "mapNote": "Jamestown stood on the James River in the Virginia Colony, where the English settlement was established on 14 May 1607.",
  "levels": {
    primary: {
      cause: "The Virginia Company of London sent settlers to the Chesapeake to plant a colony for King James I.",
      what: "On 14 May 1607 they began Jamestown on Jamestown Island, up the James River from the mouth of the bay.",
      consequence: "Jamestown became the first permanent English settlement in North America, and the colony held on there.",
    },
    secondary: {
      cause: "Three ships, Susan Constant, Godspeed, and Discovery, left England in December 1606 with a little over a hundred men and boys. The Company wanted a site that Spanish ships could not easily surprise, with deep water at the bank so the vessels could lie close in. The James River, named for the king, offered that inland reach.",
      what: "On 14 May 1607 the settlers landed on Jamestown Island, about sixty miles from the Chesapeake mouth, and started a wooden fort. Within days Powhatan fighters attacked, and the newcomers palisaded a triangular fort with bulwarks at the corners. The National Park Service dates the choice of the same ground to 13 May, one day earlier.",
      consequence: "The settlement survived its early hunger, including a brief decision to abandon it in 1610 that was reversed when Lord Delaware’s ships arrived. It remained England’s foothold in Virginia after Roanoke had vanished. From that fort grew the colony that later English governments treated as their first lasting American plantation.",
    },
    university: {
      cause: "Jamestown was a chartered company venture, not a royal fleet in the Spanish pattern. The Virginia Company of London’s instructions pushed the captains toward a defensible river site rather than an open beach. Edward Maria Wingfield was chosen president of the council in April 1607, before the island was occupied, so the political frame of the colony existed before the fort did. The ships named in the Park Service narrative, Susan Constant, Godspeed, and Discovery, are the usual identification of the 1606 sailing.",
      what: "The one-day gap between 13 May and 14 May is a dating problem, not two foundings. Historic Jamestowne, which excavates James Fort with the National Park Service, states that the Company settlers landed on the island on 14 May 1607. The Park Service’s short history says they picked Jamestown on 13 May. Both describe the same island, the same company, and the same king’s name. Archaeologists have since fixed the fort on ground once thought lost to the river, which confirms the place more firmly than it settles the calendar day.",
      consequence: "Calling Jamestown the first permanent English settlement sets it against Roanoke, which disappeared, and against earlier seasonal camps. Permanence here means a colony that was reoccupied after the Starving Time and still stood when Virginia became a royal government, not a town that never emptied. The 1610 abandonment, halted by Lord Delaware, shows how close that permanence came to failing. The political result was an English Chesapeake colony whose later tobacco economy and representative assembly grew from this fortified camp.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Jamestown,_Virginia",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Jamestown,_Virginia",
      publisher: "Wikipedia",
    },
    {
      url: "https://historicjamestowne.org/history/history-of-jamestown/",
      publisher: "Historic Jamestowne",
    },
    {
      url: "https://www.nps.gov/jame/learn/historyculture/a-short-history-of-jamestown.htm",
      publisher: "National Park Service",
    },
  ],
  story: {
    cause: "English ships came to start a home on a river.",
    what: "In May 1607 they began Jamestown beside the James.",
    consequence: "That river place stayed as England’s lasting settlement.",
  },
};

export const christopherNewport: EraFigure = {
  "id": "christopher_newport",
  "name": "Christopher Newport",
  "role": "commander",
  "country": "England",
  "allegiance": "England",
  "note": "One account names the ships Susan Constant, Discovery, and Godspeed and times the voyage at four months. The other times it at five months and has the first landing at Cape Henry in April 1607. Both give him command of the three ships that established Jamestown on 14 May 1607.",
  "bio": {
    "primary": "Captain Christopher Newport commanded the three English ships that established Jamestown, on the James River, on 14 May 1607.",
    "secondary": "Christopher Newport was the captain of the three ships the Virginia Company of London sent to Virginia. One account names those ships and places the whole fleet under his leadership. The other says the ships under him made their first landing at Cape Henry in April 1607, and that Jamestown was then selected on 14 May. The ship names are printed once. His public part is command of the voyage that planted the English settlement at Jamestown on the James River.",
    "university": "Newport commanded the company ships on the voyage that founded Jamestown. One record lists Susan Constant, Discovery, and Godspeed, and says the fleet was under his leadership through a long crossing that reached the American mainland in April 1607. The other record says the three ships under Captain Christopher Newport landed first at Cape Henry that April, and that on 14 May 1607 the colonists selected Jamestown Island on the James River. Neither record makes him the council’s president. That office, on one page only, belongs to another man. What both records support is his command of the ships and the settlement those ships established at Jamestown on 14 May 1607."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Jamestown,_Virginia",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Jamestown_Settlement",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const johnSmith: EraFigure = {
  "id": "john_smith",
  "name": "John Smith",
  "role": "commander",
  "country": "England",
  "allegiance": "England",
  "note": "One account calls him the third president of the council and describes his answer to the London investors. The other credits his early leadership in the first five years. Both name Captain John Smith for leadership at the Jamestown settlement established on 14 May 1607. The presidency is not in both.",
  "bio": {
    "primary": "Captain John Smith is credited with leadership among the English colonists at Jamestown, the settlement established on the James River on 14 May 1607.",
    "secondary": "John Smith was a captain with the English at Jamestown, and both accounts give him a leading part in the colony’s early years. One says that, as third president of the council, he answered the London investors and demanded labourers and craftsmen. The other speaks of his early leadership through the first five years, when many colonists died and survival was precarious. The presidency and the plea to London are in a single account. The part both give him is leadership at Jamestown, planted on 14 May 1607.",
    "university": "Smith was Captain John Smith of the Jamestown colony, and both records attach leadership to him after the English had settled on the James River. One record makes him the third president of the council and says he sent the investors a demand for practical workmen rather than another search for quick profit. The other record credits his early leadership with carrying the town through its first five years, a stretch in which many of the people died and the settlement itself nearly failed. A starving time dated 1609 to 1610, and the council title, are not printed together. They must not be merged into one office. The life both records support is his leadership among the English at Jamestown, the settlement established on 14 May 1607."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Jamestown,_Virginia",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Jamestown_Settlement",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const quebec1608: EraEvent = {
  "id": "quebec_1608",
  "date": "1608-07-03",
  "precision": "day",
  "title": "Founding of Quebec",
  "kind": "invasion",
  "fronts": [
    "americas"
  ],
  "countries": [
    "France"
  ],
  "figures": [
    "samuel_de_champlain"
  ],
  "note": "Wikipedia dates Quebec’s founding to 3 July 1608 and gives Champlain’s birth as 13 August 1574 at Hiers-Brouage or La Rochelle. The Dictionary of Canadian Biography dates the sailing from Honfleur to 13 April and the landing at Tadoussac to 3 June 1608, and stresses Huguenot links beside a Catholic education.",
  "mapNote": "Quebec, the city rather than the later province, is where Samuel de Champlain founded the French settlement on 3 July 1608.",
  "levels": {
    primary: {
      cause: "Samuel de Champlain was sent to plant a French post that would last on the St Lawrence.",
      what: "On 3 July 1608 he founded Quebec, and the French settlement on that river began in earnest.",
      consequence: "Quebec became the base of New France, a colony that stayed when earlier camps had not.",
    },
    secondary: {
      cause: "Pierre Dugua de Monts stayed at court and named Champlain his lieutenant. François Gravé Du Pont, who already knew the gulf, proposed the narrows at Quebec after years of trial at Saint Croix Island and Port-Royal.",
      what: "The ship left Honfleur on 13 April 1608. On 3 June Champlain landed at Tadoussac, where large hulls feared the unknown river bed, and a smaller bark was built for the last reach. He then took charge of the habitations at the foot of the cliff.",
      consequence: "Alliances with Innu, Algonquin, and Wendat peoples supplied guidance, food, and war partners without which the tiny post would have failed. From that bargain grew a durable French presence up the valley.",
    },
    university: {
      cause: "Champlain’s biographers place the foundation inside Dugua’s monopoly and a double religious world: a Catholic schooling that never erased Huguenot connections, visible again when he married Hélène Boullé, daughter of a Protestant family, on 27 December 1610. Earlier stages at Saint Croix in 1604 and Port-Royal in 1605 had shown that a northern colony died without a defensible landing and a patron at court. Gravé’s choice of Quebec was a pilot’s decision as much as a statesman’s.",
      what: "Sailors would not take a deep-draught ship past the Saguenay for fear of grounding, so the advance from Tadoussac was made in a bark built on the spot. The founding itself fell on 3 July 1608. Champlain drew the first accurate charts of the eastern seaboard and the Great Lakes from his own observations and from Indigenous information. He crossed the Atlantic between twenty-one and twenty-nine times. The habitation was small, but it was meant to be permanent rather than another seasonal trading stand.",
      consequence: "Survival depended on diplomacy with Innu, Algonquin, and Wendat neighbours, relationships that shaped New France for decades and pulled the French into regional wars. Champlain died at Quebec on 25 December 1635, still remembered as the Father of New France. Historians argue less about the year of the founding than about how far one navigator’s alliances, rather than royal troops, carried French sovereignty inland.",
    },
  },
  "sources": [
    {
      url: "https://en.wikipedia.org/wiki/Samuel_de_Champlain",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.biographi.ca/en/bio/115",
      publisher: "Dictionary of Canadian Biography",
    },
  ],
  story: {
    cause: "A traveller from overseas was told to start a lasting camp.",
    what: "He raised that lasting camp in high summer.",
    consequence: "That camp remained, the lasting home he had been sent to make.",
  },
};

export const samuelDeChamplain: EraFigure = {
  "id": "samuel_de_champlain",
  "name": "Samuel de Champlain",
  "role": "commander",
  "country": "France",
  "allegiance": "France",
  "note": "One account says he arrived at Quebec on 3 July, in the founding of 1608, and cleared ground at Cap Diamant. The other dates the founding of Quebec City to 3 July 1608. Both say Samuel de Champlain founded the city as a permanent French settlement.",
  "bio": {
    "primary": "On 3 July 1608 the French explorer Samuel de Champlain founded the city of Quebec as a permanent French settlement.",
    "secondary": "Samuel de Champlain was the French founder of Quebec. One account says that in 1608 he founded the city, the first permanent French settlement in America, and that he arrived on 3 July to clear the ground and raise a habitation. The other says he founded Quebec City on 3 July 1608 and established a permanent French colony in North America. A cape, a stockade, and a winter death-count are in the first account only. His deed in both is the founding of the city of Quebec on 3 July 1608.",
    "university": "Champlain is the man both records name as founder of the city of Quebec. One record places the work in 1608, calls the city the first permanent French settlement in America, and has him arrive on 3 July to start a fortified habitation. The other record says he founded Quebec City on 3 July 1608 and made New France a permanent French colony. His birthplace, a baptismal day, and the day of his death are not required here, because the two records do not set them out in the same way. Offices he held later, and alliances inland, likewise sit beyond the founding. The life both records support is his founding of the city of Quebec on 3 July 1608."
  },
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Samuel_de_Champlain",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.biographi.ca/en/bio/115",
      "publisher": "Dictionary of Canadian Biography"
    }
  ]
};

export const stAugustine1565Place: EraLine = {
  "id": "st_augustine_1565_place",
  "name": "St Augustine",
  "from": "1565-09-08",
  "to": "1565-09-08",
  "domain": "land",
  "mover": "Spain",
  "summary": "On 8 September 1565 Pedro Menéndez de Avilés founded St Augustine in Florida and gave the settlement that name.",
  "waypoints": [
    {
      "name": "St Augustine",
      "lat": 29.8946952,
      "lng": -81.3145395
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/St._Augustine,_Florida",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.floridamuseum.ufl.edu/staugustine/",
      "publisher": "Florida Museum of Natural History"
    }
  ]
};

export const stAugustine1565Links: EraLink[] = [
  {
    "lineId": "st_augustine_1565_place",
    "eventId": "st_augustine_1565",
    "at": 0
  }
];

export const jamestown1607Place: EraLine = {
  "id": "jamestown_1607_place",
  "name": "Jamestown",
  "from": "1607-05-14",
  "to": "1607-05-14",
  "domain": "land",
  "mover": "England",
  "summary": "On 14 May 1607 the colonists established Jamestown, the first permanent English settlement, on the James River in the Virginia Colony.",
  "waypoints": [
    {
      "name": "Jamestown",
      "lat": 37.2089184,
      "lng": -76.7783003
    }
  ],
  "sources": [
    {
      "url": "https://en.wikipedia.org/wiki/Jamestown,_Virginia",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.newworldencyclopedia.org/entry/Jamestown_Settlement",
      "publisher": "New World Encyclopedia"
    }
  ]
};

export const jamestown1607Links: EraLink[] = [
  {
    "lineId": "jamestown_1607_place",
    "eventId": "jamestown_1607",
    "at": 0
  }
];

export const quebec1608Place: EraLine = {
  id: 'honfleur_quebec_1608',
  name: 'Honfleur to Quebec',
  from: '1608',
  to: '1608-07-03',
  domain: 'sea',
  mover: 'France',
  summary:
    'In the spring of 1608 Samuel de Champlain’s ships left Honfleur, called at Tadoussac in June, and on 3 July he founded Quebec.',
  waypoints: [
    { name: 'Honfleur', lat: 49.4197222, lng: 0.2338889 },
    { name: 'Tadoussac', lat: 48.1433429, lng: -69.7174574 },
    { name: 'Quebec', lat: 46.8137431, lng: -71.2084061 },
  ],
  sources: [
    {
      "url": "https://en.wikipedia.org/wiki/Samuel_de_Champlain",
      "publisher": "Wikipedia"
    },
    {
      "url": "https://www.biographi.ca/en/bio/115",
      "publisher": "Dictionary of Canadian Biography"
    }
  ],
};

export const quebec1608Links: EraLink[] = [
  { lineId: 'honfleur_quebec_1608', eventId: 'quebec_1608', at: 0 },
  { lineId: 'honfleur_quebec_1608', eventId: 'quebec_1608', at: 1 },
  { lineId: 'honfleur_quebec_1608', eventId: 'quebec_1608', at: 2 },
];

export const goa1510: EraEvent = {
  id: 'goa_1510',
  date: '1510-02-17',
  precision: 'day',
  title: 'Portuguese conquest of Goa',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Portugal', 'Bijapur'],
  figures: ['afonso_de_albuquerque'],
  note: "Encyclopaedia Britannica says Albuquerque conquered Goa in 1510 and Malacca in 1511, and that he planned Goa as a naval base and colony. The conquest article dates the campaign to 25 November 1510 and says he formally occupied the city on 17 February 1510. It names the Bijapur sultanate and Timoji. Those days and that ally are not in the Britannica life, so the card carries the year 1510.",
  mapNote:
    'Velha Goa, or Old Goa, is where the Portuguese made their permanent Indian settlement after Albuquerque took the town in 1510.',
  levels: {
    primary: {
      cause: "Afonso de Albuquerque, governor of Portuguese India, wanted a permanent naval base on the Indian coast.",
      what: "In 1510 he conquered Goa and began to settle Portuguese men there.",
      consequence: "Goa became the stronghold from which Portugal guarded the spice trade of the East.",
    },
    secondary: {
      cause: "Almeida had won the sea fight off Diu, but he had not left a central harbour where a fleet could stay the year round. Albuquerque, who replaced him, meant to hold the main sea roads by fortresses and settled populations rather than by ships alone.",
      what: "In 1510 he took Goa from its Muslim rulers and planned it as a colony and a naval station against Muslim shipping. He urged Portuguese men to marry local women so the base would have a resident population, not only a garrison that left with the monsoon.",
      consequence: "Goa became the capital stronghold of the Portuguese East. From it Albuquerque could reach Malacca in 1511 and later Hormuz, tying the Indian Ocean trades to one imperial harbour for decades.",
    },
    university: {
      cause: "Albuquerque’s programme was to control the maritime trade routes of the East and to plant fortresses with settled populations. Goa offered a defensible island, a harbour, and a shipbuilding town on the Malabar coast, unlike the fortified factories already scattered along the shore. The city belonged to the Bijapur sultanate, where Yusuf Adil Shah and then Ismail Adil Shah held it.",
      what: "In 1510 he took Goa, entering first with the corsair Timoji and returning after a counter-attack had driven his men back to their ships. He planned a colony as well as a fleet station, and he urged Portuguese men to marry local women so the garrison would become a resident population. The year is secure. The separate days of the first entry and the final assault are not.",
      consequence: "Once held, Goa was meant to be a colony as well as a fleet base. Marriage with local women, easier taxes, and a governor drawn from the city’s own people were tools for making the occupation last through the monsoon. The 1510 victory founded that base. The formal shift of the viceregal court away from Cochin came later, in 1530.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Portuguese_conquest_of_Goa",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261008074101id_/https://www.britannica.com/biography/Afonso-de-Albuquerque",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Albuquerque needed a lasting Portuguese base in India.",
    what: "In 1510 his soldiers took the city of Goa.",
    consequence: "Goa then became Portugal’s chief harbour on the Indian coast.",
  },
};

export const malacca1511: EraEvent = {
  id: 'malacca_1511',
  date: '1511',
  precision: 'year',
  title: 'Capture of Malacca',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Portugal', 'Malacca'],
  figures: ['afonso_de_albuquerque'],
  note: "Encyclopaedia Britannica dates Albuquerque’s seizure of Malacca to 1511 and calls it a distribution point for the Spice Islands. The capture article dates the fall to 15 August 1511 and says the fleet sailed from Cochin in April 1511. That day is not in the Britannica life, so the card carries the year. Troop and gun totals are in the capture article alone.",
  mapNote:
    'Malacca City controlled the Strait of Malacca, where Albuquerque landed his fleet to take the port in 1511.',
  levels: {
    primary: {
      cause: "Afonso de Albuquerque, already master of Goa, needed Malacca because it gathered the spices of the islands farther east.",
      what: "In 1511 his fleet seized Malacca and left a Portuguese garrison in the city.",
      consequence: "Portugal then sat on a main distribution point of the Asian spice trade.",
    },
    secondary: {
      cause: "Malacca commanded the strait through which seaborne trade between China and India was concentrated. Manuel I had wanted the Far East before Castile, and Albuquerque treated Malacca, with Hormuz, Goa, and Aden, as a foundation of Portuguese India.",
      what: "In 1511 he seized Malacca, a crucial distribution point for the Spice Islands, and left a garrison in the city. Sultan Mahmud Shah could not hold the port. The monsoon had carried the fleet east from the Indian coast, and there was no quick voyage home if the assault failed.",
      consequence: "With Malacca in Portuguese hands, the spice cargoes of the islands could be tapped at the strait instead of only on the Malabar coast. The sultanate broke up, and neighbouring ports such as Pahang slipped from its control.",
    },
    university: {
      cause: "The operation completed the chain Albuquerque had sketched after Goa: a fortress at each end of the Indian Ocean and at the neck of the spice route. Malacca sat on the narrow strait where the China trade met the Indian trade. Manuel I had wanted that Far Eastern port since 1505, ahead of Castile. A fleet committed to the monsoon could not simply turn about.",
      what: "In 1511 Albuquerque seized Malacca, now called Melaka, and garrisoned it. The fall is also dated to 15 August, matching 21 Jumada I 917. Lists of Portuguese soldiers, Asian auxiliaries, carracks, caravels, and galleys survive, but later memory inflated Malaccan guns and elephants far beyond the pieces that can be shown to have fought, so no armament total is adopted.",
      consequence: "The Malay sultanate did not survive as a single trading state. Kampar, Pahang, and other ports slipped free, and Portuguese Malacca was founded in their place. Control of the strait did not end Muslim shipping everywhere, but it gave Lisbon a toll point between the Indian Ocean and the South China Sea for the rest of the century.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Capture_of_Malacca_(1511)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261008074101id_/https://www.britannica.com/biography/Afonso-de-Albuquerque",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Albuquerque sailed east to capture the port of Malacca.",
    what: "In 1511 his fleet took the city from its sultan.",
    consequence: "Portugal then held a great market of the spice trade.",
  },
};

export const downs1639: EraEvent = {
  id: 'downs_1639',
  date: '1639-10-21',
  precision: 'day',
  title: 'Battle of the Downs',
  kind: 'battle',
  fronts: ['north_sea'],
  countries: ['Spain', 'Netherlands'],
  figures: ['maarten_tromp'],
  note: "Royal Museums Greenwich titles a painting of Maerten Tromp’s flagship Amelia as the scene before the Battle of the Downs on 21 October 1639, between the Dutch and the Spanish. A Greenwich medal records Admiral Tromp’s destruction of a Spanish fleet off Dover in 1639, including the date 21 October in its inscription. The battle article says that on 21 October the Dutch entered the Downs and attacked with fireships, and that the Spanish, under Antonio de Oquendo, had taken refuge there between Dover and Deal. Ship-by-ship losses are not repeated above.",
  levels: {
    primary: {
      cause: "Spain sent a large fleet toward Flanders during the Eighty Years’ War, and Maarten Tromp led the Dutch navy out to meet it.",
      what: "On 21 October 1639 Tromp attacked the Spanish ships in the Downs, the anchorage between Dover and Deal.",
      consequence: "The Dutch won, and Spain lost the fleet that was meant to keep its army in the Netherlands supplied by sea.",
    },
    secondary: {
      cause: "The Spanish squadron under Antonio de Oquendo was carrying soldiers for the Army of Flanders. After earlier fighting in the Channel it sheltered in the Downs, close to an English squadron under John Pennington, rather than risk the troops in another open battle. Tromp gathered more Dutch ships and waited for a chance to strike inside that roadstead.",
      what: "On 21 October his fleet entered the Downs and attacked the crowded Spanish hulls, with the wind against them on the Kent shore. Ships were taken, burnt, or driven ashore. Tromp’s flagship in that fight was the Amelia.",
      consequence: "The defeat made it far harder for Spain to reinforce the Spanish Netherlands by sea. Tromp returned home a celebrated admiral. With this fleet gone, Madrid had to accept that the Dutch could no longer be beaten back into obedience by a great armada.",
    },
    university: {
      cause: "The Downs action belongs to the last decade of the Eighty Years’ War, when Spain still tried to treat the North Sea as a road for troops into Flanders. Oquendo’s priority, as the battle narrative presents it, was to save the embarked soldiers rather than to seek a decision at sea. Anchoring under the English coast bought time and also dragged Charles I’s neutrality into the problem, because a battle in English waters could not be only a Dutch-Spanish affair.",
      what: "Greenwich holds both a painting of Tromp’s Amelia before the action of 21 October 1639 and a medal whose inscription remembers the Spanish fleet forced under the English forts, blockaded, ordered by the king to leave, and then destroyed. The battle narrative adds the tactical means: fireships in a cramped roadstead on 21 October, with roughly ten ships captured or destroyed and twelve run ashore. The medal’s Latin counts a fleet of sixty-seven ships and three days of earlier attacks from 16 September. Those figures describe the campaign at sea, not a single agreed loss table for the morning of the battle.",
      consequence: "Historians of Dutch sea power treat the Downs as the moment Spain ceased to be the dominant fleet in northern waters, with consequences beyond the peace of 1648. The Republic could then let its own navy shrink after the treaty, because the old Habsburg challenge at sea had been broken. For the Southern Netherlands the loss was logistical: another army could not be delivered through the Channel. Tromp’s reputation, and the jealousy it stirred among other Dutch flag officers, shows how completely the Republic read the fight as a national deliverance.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Downs",
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Downs",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.rmg.co.uk/collections/objects/rmgc-object-14662",
      publisher: "Royal Museums Greenwich",
    },
    {
      url: "https://www.rmg.co.uk/collections/objects/rmgc-object-14662",
      publisher: "Royal Museums Greenwich",
    },
  ],
  story: {
    cause: "Spain sent a great fleet, and Dutch ships sailed to stop it.",
    what: "On 21 October 1639 they fought in the Downs.",
    consequence: "Tromp’s sailors won, and the Spanish fleet was destroyed.",
  },
};

export const dover1639Place: EraLine = {
  id: 'dover_1639_place',
  name: 'Dover to Deal',
  from: '1639-10-21',
  to: '1639-10-21',
  domain: 'sea',
  routeKind: 'corridor',
  mover: 'Netherlands',
  summary: 'On 21 October 1639 Maarten Tromp’s Dutch fleet attacked Spanish ships in the Downs, the anchorage between Dover and Deal.',
  waypoints: [
    { name: 'Dover', lat: 51.1251275, lng: 1.3134228 },
    { name: 'Deal', lat: 51.2239544, lng: 1.4027344 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Downs', publisher: 'Wikipedia' },
    { url: 'https://www.rmg.co.uk/collections/objects/rmgc-object-136802', publisher: 'Royal Museums Greenwich' },
  ],
};

export const dover1639Links: EraLink[] = [
  { lineId: 'dover_1639_place', eventId: 'downs_1639', at: 0 },
  { lineId: 'dover_1639_place', eventId: 'downs_1639', at: 1 },
];

export const afonsoDeAlbuquerque: EraFigure = {
  id: 'afonso_de_albuquerque',
  name: 'Afonso de Albuquerque',
  role: 'commander',
  country: 'Portugal',
  allegiance: 'Portugal',
  note: 'One account dates the occupation of Goa to 17 February 1510. The other gives only 1510. Both name his conquest of Malacca in 1511.',
  bio: {
    primary: 'Afonso de Albuquerque, governor of Portuguese India, took Goa in 1510 and conquered Malacca in 1511.',
    secondary:
      'Afonso de Albuquerque commanded Portugal’s eastern empire as governor of India. One account says he occupied Goa on 17 February 1510. The other says that in 1510 he defeated the Bijapur sultans and founded Velha Goa. Both say he conquered Malacca in 1511, though one adds a day in August. The life they share is his capture of Goa and Malacca for Portugal.',
    university:
      'Albuquerque was the naval officer the Portuguese crown sent to build an Indian Ocean empire. In 1510 he took Goa, dating the occupation to February in one record and to the year alone in another. In 1511 he conquered Malacca, giving a precise August day in one telling and a victory by late August in the other. Timayya, Chinese merchants, and lists of ordnance stay on single pages. What both records support is his governorship, the seizure of Goa in 1510, and the conquest of Malacca in 1511.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Portuguese_conquest_of_Goa', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Afonso_de_Albuquerque', publisher: 'New World Encyclopedia' },
  ],
};

export const maartenTromp: EraFigure = {
  id: 'maarten_tromp',
  name: 'Maarten Tromp',
  role: 'admiral',
  country: 'Netherlands',
  allegiance: 'Dutch Republic',
  note: 'One account calls him Lieutenant-Admiral Maarten Tromp at the Battle of the Downs. The other dates the Dutch fireship attack to 21 October 1639 without repeating that rank.',
  bio: {
    primary:
      'Maarten Tromp, as Dutch lieutenant-admiral, defeated Spain’s fleet at the Battle of the Downs on 21 October 1639.',
    secondary:
      'Maarten Tromp commanded the Dutch fleet that met Spain’s armada in 1639. One account names him lieutenant-admiral and says the armada was beaten in the Battle of the Downs. The other dates that battle to 21 October 1639 and describes Dutch fireships in the Downs. The rank’s full title is in one account only. Both place him at the Dutch victory of 1639.',
    university:
      'Tromp led the Dutch side when Spain tried again to reinforce Flanders by sea. One narrative calls him Lieutenant-Admiral Maarten Tromp and credits him with defeating the armada in the Battle of the Downs. The battle narrative sets the same fight on 21 October 1639 off the Kent coast, with fireships in the Downs, and does not repeat his rank in the same words. Casualty figures and English neutrality belong to that narrative alone. The career both allow is his command in the Dutch victory at the Downs in 1639.',
  },
  sources: [
    { url: 'https://www.newworldencyclopedia.org/entry/Eighty_Years%27_War', publisher: 'New World Encyclopedia' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Downs', publisher: 'Wikipedia' },
  ],
};

export const goa1510Place: EraLine = {
  id: 'goa_1510_place',
  name: 'Goa',
  from: '1510-01',
  to: '1510-02-17',
  domain: 'sea',
  mover: 'Portugal',
  summary:
    'After the failed attack on Calicut in January 1510 Albuquerque turned south with his fleet and on 17 February occupied Goa on the Indian coast.',
  waypoints: [
    { name: 'Calicut', lat: 11.2450558, lng: 75.7754716 },
    { name: 'Old Goa', lat: 15.5023329, lng: 73.9117432 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Portuguese_conquest_of_Goa', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Portuguese_India', publisher: 'New World Encyclopedia' },
  ],
};

export const goa1510Links: EraLink[] = [{ lineId: 'goa_1510_place', eventId: 'goa_1510', at: 1 }];

export const malacca1511Place: EraLine = {
  id: 'malacca_1511_place',
  name: 'Goa to Malacca',
  from: '1511',
  to: '1511',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Portugal',
  summary: 'In 1511 Afonso de Albuquerque sailed from Goa and conquered Malacca at the Strait of Malacca.',
  waypoints: [
    { name: 'Old Goa', lat: 15.5023329, lng: 73.9117432 },
    { name: 'Malacca', lat: 2.1942647, lng: 102.2486651 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Capture_of_Malacca_(1511)', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Afonso_de_Albuquerque', publisher: 'New World Encyclopedia' },
  ],
};

export const malacca1511Links: EraLink[] = [
  { lineId: 'malacca_1511_place', eventId: 'malacca_1511', at: 0 },
  { lineId: 'malacca_1511_place', eventId: 'malacca_1511', at: 1 },
];

export const rhodes1522: EraEvent = {
  id: 'rhodes_1522',
  date: '1522',
  precision: 'year',
  title: 'Siege of Rhodes',
  kind: 'siege',
  fronts: ['greece_and_aegean'],
  countries: ['Ottoman Empire', 'Knights Hospitaller'],
  figures: [],
  note: "Encyclopaedia Britannica says Rhodes, long held by the Knights of St John, fell to Suleiman in 1522–23, after Belgrade in 1521. World History Encyclopedia dates the capture to 1522 and an earlier failed siege to 1480. The siege article dates the landing to 26 June 1522, Suleiman’s arrival to 28 July, the close to 22 December, and the march-out to 1 January 1523. The card carries the year 1522. Army totals in that article do not match, so none is given.",
  mapNote: 'Rhodes is the island fortress of the Knights Hospitaller, reduced by Suleiman I in 1522 after a six months’ siege of guns and mines.',
  levels: {
    primary: {
      cause: "After taking Belgrade in 1521, Suleiman turned on Rhodes, which the Knights of St John had held against earlier Ottoman attacks.",
      what: "In 1522 an Ottoman fleet and army besieged the island, and the knights surrendered.",
      consequence: "The survivors left in 1523, and Ottoman rule closed the old crusader base in the eastern sea.",
    },
    secondary: {
      cause: "The Hospitallers had ruled Rhodes since the early fourteenth century and raided shipping from a fortified harbour. An Ottoman assault in 1480 failed. Suleiman, new on the throne, sent Çoban Mustafa Pasha with the fleet and then came himself.",
      what: "Ottoman guns and mines broke the walls through the second half of 1522. Philippe Villiers de L’Isle-Adam held the knights until honourable terms were granted. On 1 January 1523 the remaining knights and soldiers marched out with banners flying, drums beating, and armour on.",
      consequence: "Rhodes passed under Ottoman administration in 1522–23, after Belgrade had already fallen in 1521. The order later received Malta from Charles V, in 1530, and fought the Ottomans there in 1565.",
    },
    university: {
      cause: "Rhodes was the last great Latin fortress in the Aegean after the loss of the Holy Land and the move from Cyprus. Ottoman attacks in 1455 and 1480 failed. The 1480 siege in particular left the walls intact. Suleiman’s early campaigns then struck Christian positions his father had left standing: Belgrade in 1521, and Rhodes the next year.",
      what: "A large fleet opened the siege in late June 1522, and Suleiman arrived in person in late July to direct mines and artillery. The defence lasted into December. Philippe Villiers de L’Isle-Adam commanded the order. Printed Ottoman strengths run from 100,000 to 180,000 against a few thousand knights and soldiers, figures too far apart to treat as a single total.",
      consequence: "The march-out on 1 January 1523 ended two centuries of Hospitaller rule and fits the winter close of a siege dated 1522–23. The order’s next permanent home was Malta, granted in 1530, so the loss of Rhodes moved the naval war west rather than ending the knights as a fleet. Ottoman control of the island opened the sea road toward Egypt that the raids had threatened.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Rhodes_(1522)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261025213448id_/https://www.britannica.com/biography/Suleyman-the-Magnificent",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/20261119103454id_/https://www.worldhistory.org/Knights_Hospitaller/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "Sultan Suleiman resolved to take the knights’ island of Rhodes.",
    what: "In 1522 his guns and soldiers forced the city to yield.",
    consequence: "The knights marched out, and Rhodes became Ottoman.",
  },
};

export const rhodes1522Place: EraLine = {
  id: 'rhodes_1522_place',
  name: 'Belgrade to Rhodes',
  from: '1521',
  to: '1522',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Ottoman Empire',
  summary:
    'After taking Belgrade in 1521, an Ottoman army and fleet besieged Rhodes in 1522, and the knights withdrew under honourable terms.',
  waypoints: [
    { name: 'Belgrade', lat: 44.8153318, lng: 20.4456588 },
    { name: 'Rhodes', lat: 36.4437233, lng: 28.2273690 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Rhodes_(1522)', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Suleiman_the_Magnificent', publisher: 'New World Encyclopedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Knights_Hospitaller', publisher: 'New World Encyclopedia' },
  ],
};

export const rhodes1522Links: EraLink[] = [
  { lineId: 'rhodes_1522_place', eventId: 'rhodes_1522', at: 0 },
  { lineId: 'rhodes_1522_place', eventId: 'rhodes_1522', at: 1 },
];

export const narva1700: EraEvent = {
  id: 'narva_1700',
  date: '1700-11-30',
  precision: 'day',
  title: 'Battle of Narva',
  kind: 'battle',
  fronts: ['baltic'],
  countries: ['Russia', 'Sweden'],
  figures: ['charles_xii', 'peter_i'],
  note: "The western calendar dates the battle 30 November 1700. Swedish and Russian calendars place the same day on 20 or 19 November. Charles had already forced Denmark out, and the Saxon-Polish army had gone into winter quarters. A published tally gives Swedish dead at 2,000 out of 8,000 to 11,000, and Russian dead at 8,000 to 10,000 out of 24,000 to 35,000. Peter captured Narva again in 1704. Encyclopaedia Britannica stresses that the 1700 victory let him rebuild before Poltava in 1709.",
  mapNote: "The fortress town of Narva on the Estonian border, where on 30 November 1700 the relief army of Charles XII broke the much larger Russian siege force of Peter I; the point sits on the modern town.",
  levels: {
    primary: {
      cause: "In September 1700 Peter I entered Swedish Estonia and invested Narva, once Charles XII had compelled Denmark to quit the coalition.",
      what: "On 30 November 1700 the outnumbered Swedish relief column reached the town and struck the encircling Russians through a blizzard blowing into their faces.",
      consequence: "The investing host gave way, large numbers yielded with their cannon, and the success removed the immediate threat while leaving Peter time to form fresh regiments.",
    },
    secondary: {
      cause: "Russia, Denmark, and Saxony-Poland had opened the Great Northern War against Sweden. By November the Swedish king, helped by British and Dutch allies, had already knocked Denmark out. The Saxon-Polish-Lithuanian contingent then left for winter quarters, so the road to the Estonian fortress was clear of that third enemy.",
      what: "The relief column, more than four times smaller than the men digging the lines, came up on the western date of 30 November and used a snowstorm that blew into Russian eyes. Foot and horse advanced in two dense columns, too fast for the guns to deploy. The cavalry on one flank fled, the infantry on the other fell back, and many drowned trying to cross the river.",
      consequence: "Units that did not flee mutinied and killed their own officers. The remainder, including the whole artillery train, surrendered, and the duke de Croy was taken. Sweden was rid of an immediate Baltic threat. Charles could not turn the win into an invasion of Russia, and Peter was left the years in which to rebuild before Poltava in 1709.",
    },
    university: {
      cause: "Narva is the first great field action of the Great Northern War, and its date is a calendar problem as much as a military one. The same engagement is dated 19 November old style, 20 November Swedish style, and 30 November new style. The Russian investment began in September 1700, after the declaration of war and the invasion of Estonia. Charles’s prior blow was diplomatic and military at once: Denmark was forced out, with British and Dutch help, by the Treaty of Travendal, before he shipped his army across the Baltic. The Saxon-Polish army’s withdrawal into winter quarters left Peter’s siege isolated.",
      what: "Strength is reported rather than settled. Charles is said to have faced a siege force three to four times his own. A published tally gives Swedish numbers of 8,000 to 11,000 with about 2,000 dead, and Russian numbers of 24,000 to 35,000 with 8,000 to 10,000 dead. The weather is firm: a snowstorm drove into the faces of the besiegers, and the Swedes attacked in two columns of foot and horse before the Russian artillery could deploy. Flight, drownings in the river, mutiny against officers, and the surrender of the remaining men with their guns, including the capture of Croy, followed the breaking of the line.",
      consequence: "Charles did not follow the victory with an advance into Russia. He turned south against August in Livonia and Poland, and Peter took Narva in a second battle in 1704. The 1700 victory had still removed the immediate threat and left Charles unable to strike a decisive blow into Russia, which gave Peter time to rebuild an army that later defeated Sweden at Poltava in 1709. The broken siege and the surrender are the event of 1700. The recovery at Poltava is the sequel. Loss tables remain those of the published tally.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Narva_(1700)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/event/Battle-of-Narva",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/2024/https://www.britannica.com/event/Battle-of-Narva",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Tsar Peter’s army sat before the fort of Narva. Denmark had already left the war.",
    what: "King Charles came with a smaller force. He attacked the besiegers in a snowstorm.",
    consequence: "The Russian siege army broke and many surrendered. Peter later rebuilt his forces.",
  },
};

export const narva1700Place: EraLine = {
  id: 'narva_1700_place',
  name: 'Narva',
  from: '1700-11-30',
  to: '1700-11-30',
  domain: 'land',
  mover: 'Sweden',
  summary:
    'On 30 November 1700 the relief army of Charles XII surprised and broke the Russian army besieging the Estonian fortress town of Narva.',
  waypoints: [{ name: 'Narva', lat: 59.3767458, lng: 28.1919315 }],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Narva_(1700)', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/event/Battle-of-Narva', publisher: 'Britannica' },
  ],
};

export const narva1700Links: EraLink[] = [
  { lineId: 'narva_1700_place', eventId: 'narva_1700', at: 0 },
];

export const arcot1751: EraEvent = {
  id: 'arcot_1751',
  date: '1751-11',
  precision: 'month',
  title: 'Siege of Arcot',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Carnatic', 'France', 'Britain'],
  figures: [],
  note: "Wikipedia dates the siege 23 September to 14 November 1751 and lists Robert Clive with Muhammad Ali Khan Wallajah and Murari Rao against Dupleix, Chanda Sahib and Raza Sahib. Its strengths are 200 British, 300 sepoys, 600 Carnatic troops and 400 Marathas against 5,000 Carnatic troops, 2,000 irregulars, 300 sepoys and 120 French. British Battles, marking its dates as old style, runs the siege from 31 August to 15 November 1751 and the storm at dawn on 14 November, uses Chunda Sahib and Raju Sahib, and gives about 11,000 local troops and 150 French against 200 British and 300 sepoys with 3 guns. Adding the eleven days that separated the calendars in 1751 does not make the opening dates match.",
  mapNote: "The point sits on the modern town of Arcot in Tamil Nadu, taken from a live place row; the page for the siege prints its own coordinates a short way off at 12.9, 79.33333. The fort stood at the town, capital of the Carnatic claimant whose son invested it.",
  levels: {
    primary: {
      cause: "France and the British East India Company backed rival claimants in the Carnatic, in south-east India. Robert Clive held the fort of Arcot for the Company and for Muhammad Ali.",
      what: "Through the autumn of 1751 a much larger force, with French help, besieged his small body of British soldiers and Indian sepoys. A November storm, elephants driven at the entrance, failed to break in.",
      consequence: "The fort stayed in Clive’s hands. The stand made his name and strengthened the Company against French influence in that part of India.",
    },
    secondary: {
      cause: "Between 1748 and 1751 Governor Dupleix laboured to extend French weight across southern India, where princes hired the European companies whenever a ruler’s death set kinsmen against one another. Chanda Sahib claimed the Carnatic with French support. Muhammad Ali looked to the British at Madras, and to Clive. Chanda’s son brought the investing army up to the fort of Arcot.",
      what: "Clive’s party was only a few hundred Europeans and sepoys, with a handful of guns, facing many thousands of Carnatic troops and a small French detachment with siege artillery. Cannon were laid to sweep a breach, and spare muskets were stacked so the defenders could keep up continuous fire. At dawn in mid-November the stormers rushed the broken wall, and elephants with iron plates on their heads were pushed at the Delhi entrance. The escalade failed.",
      consequence: "Arcot did not fall. The defence is widely treated as the hour Clive became a major figure, and as a sharp check on Dupleix’s project. Muhammad Ali’s claim moved closer to recognition as nawab, and British credit in the Carnatic rose against the French company.",
    },
    university: {
      cause: "Arcot belongs to the Second Carnatic War, a succession struggle in which Indian principals hired the two European companies as mercenary powers. Dupleix’s policy after 1748 was to make French patronage decisive in the south. The British answer was not a royal expedition but a Company column, small and willing to occupy a political capital. Maratha auxiliaries under Murari Rao are named beside Muhammad Ali’s own troops in the fuller list of Clive’s friends. The strategic bet was economy of force. A few hundred men inside the enemy’s chief town might lever a much greater host off its chosen objective.",
      what: "Headcounts refuse to settle and should not be averaged. Defenders appear either as about two hundred British soldiers, three hundred sepoys, six hundred local troops and four hundred Marathas, or more narrowly as two hundred British and three hundred sepoys with three guns. Besiegers appear as some five thousand Carnatic troops, two thousand irregulars, three hundred sepoys and about a hundred and twenty French, or as roughly eleven thousand local men and a hundred and fifty French with a siege train. The gap is too wide for a single parade state. The crisis itself is plain: a smashed stretch of wall, muskets piled for unbroken fire, and plated elephants driven against the Delhi entrance.",
      consequence: "The November failure left Clive inside the fort and the French-backed claimant outside. Muhammad Ali’s bid for the nawabship gained a fortress and a reputation, while French prestige in the Carnatic slipped. Later writers have called the siege the beginning of British rule in India. That slogan compresses a long conquest into one season, yet it shows how quickly Company service could make a name London would eventually treat as state power. The calendars still disagree, and they do not line up by the eleven days that then separated old style from new, so the safe span is autumn 1751 with the last assault in November.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Arcot",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/seven-years-war/siege-of-arcot/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Two rivals wanted the same southern realm. A bold officer attacked its chief town. He hoped the bigger host would leave.",
    what: "Scared guards fled and the town was his. Metal-clad animals charged, spun, and crushed nearby walkers.",
    consequence: "The place stayed safe. Few inside died, while many outside fell. The distant city breathed, and the officer grew well known.",
  },
};

export const arcot1751Place: EraLine = {
  id: 'madras_arcot_1751',
  name: 'Madras to Arcot',
  from: '1751-08-26',
  to: '1751-11',
  domain: 'land',
  mover: 'Britain',
  summary:
    'On 26 August 1751 Clive marched from Madras to Arcot, seized the fort when its garrison fled, and held it through the siege raised in November.',
  waypoints: [
    { name: 'Madras', lat: 13.0800915, lng: 80.2807978 },
    { name: 'Arcot', lat: 12.9078949, lng: 79.320393 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Arcot', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/seven-years-war/siege-of-arcot/', publisher: 'British Battles' },
  ],
};

export const arcot1751Links: EraLink[] = [
  { lineId: 'madras_arcot_1751', eventId: 'arcot_1751', at: 0 },
  { lineId: 'madras_arcot_1751', eventId: 'arcot_1751', at: 1 },
];

export const osaka1615: EraEvent = {
  id: 'osaka_1615',
  date: '1615',
  precision: 'year',
  title: 'Siege of Osaka',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Japan'],
  figures: ['tokugawa_ieyasu'],
  note: "Wikipedia splits the fighting into a winter campaign from 8 November 1614 to 22 January 1615 and a summer campaign in May and June 1615, with very large troop figures. Britannica dates Hideyori’s birth to 29 August 1593 and his suicide at Osaka to 4 June 1615, calling him 22, which the dates themselves do not quite yield.",
  mapNote: 'Both accounts place this siege at the same city, so the point sits at Osaka. The winter and summer campaigns were fought on the same ground and are one point here; the temple that supplied the quarrel stands in another city and is not drawn.',
  levels: {
    primary: {
      cause: "Tokugawa Ieyasu would not leave Toyotomi Hideyori, heir of Hideyoshi, holding Osaka Castle as a rival court.",
      what: "In the winter of 1614 and again in the summer of 1615, shogunal armies besieged the castle and at last broke it.",
      consequence: "Hideyori died inside Osaka, the Toyotomi line was destroyed, and Ieyasu’s house stood without a great rival.",
    },
    secondary: {
      cause: "Hideyori’s loyalists, among them Sanada Yukimura, gathered ronin and provincial banners inside the huge fortress. Ieyasu and his son Hidetada brought the shogunate’s daimyo, including Date Masamune and the lords of the great eastern houses.",
      what: "The winter operation ran from 8 November 1614 to 22 January 1615 and failed to storm the inner works. Fighting resumed in May and June. In the summer crisis a plot to burn Kyoto and kill the Tokugawa leaders miscarried, and the outer defences were overwhelmed.",
      consequence: "Hideyori and his mother Yodo-dono took their own lives on the fall of the castle. Surviving Toyotomi captains were killed in the field or executed, and the clan’s lands and name disappeared from national politics.",
    },
    university: {
      cause: "Hideyori, born on 29 August 1593, was the last scion of the unifier Hideyoshi. While he lived, veterans of the Toyotomi regime and unemployed samurai had a banner around which to gather, so the shogunate’s peace was provisional. Winter strengths are given as about one hundred and sixty-four thousand besiegers against one hundred and twenty thousand defenders, a concentration rarely seen even in the late Sengoku wars. The summer figures fall to about one hundred and fifty thousand and sixty thousand, suggesting heavy wastage, desertion, or a narrower last stand.",
      what: "The campaigns divide into a winter siege, from 8 November 1614 to 22 January 1615, and a summer campaign in May and June 1615. Forts such as the Sanada outwork, river crossings, and the castle town itself became separate combats. During the summer, Oribe was accused of playing both sides and of encouraging arson in Kyoto so that Toyotomi troops could strike Ieyasu and Hidetada amid the confusion. That conspiracy failed. Hideyori died by his own hand on 4 June 1615. A common notice calls him twenty-two, although a birth on 29 August 1593 yields twenty-one years.",
      consequence: "His death removed the last obstacle to Ieyasu’s bid to make his own house the pre-eminent power in Japan. The military result was Tokugawa victory and the territorial extinction of the Toyotomi. Politically it closed the succession crisis left by Hideyoshi and opened the settled early Edo order, in which daimyo who had hedged their bets in 1614 had to live under a single dynasty. Historians treat Osaka less as a medieval siege than as the last civil war of the unification.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Osaka",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Toyotomi-Hideyori",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "An old ruler hated a younger clan. A metal gift gave him a pretext.",
    what: "Fighters circled a huge fort twice. On the later try the young lord perished within.",
    consequence: "The younger clan vanished. The old ruler’s kin governed the islands alone.",
  },
};

export const osaka1615Place: EraLine = {
  id: 'osaka_1615_place',
  name: 'Osaka',
  from: '1614-11',
  to: '1615-06',
  domain: 'land',
  mover: 'Tokugawa clan',
  summary:
    'Between November 1614 and June 1615 the armies of Tokugawa Ieyasu took the castle of his rival Toyotomi Hideyori at Osaka, in two campaigns separated by a truce that stripped the outer defences.',
  waypoints: [{ name: 'Osaka', lat: 34.6937569, lng: 135.5014539 }],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Siege_of_Osaka',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Toyotomi-Hideyori',
      publisher: 'Britannica',
    },
  ],
};

export const osaka1615Links: EraLink[] = [
  { lineId: 'osaka_1615_place', eventId: 'osaka_1615', at: 0 },
];

export const pavia1525: EraEvent = {
  id: 'pavia_1525',
  date: '1525-02-24',
  precision: 'day',
  title: 'The Capture of Francis I at Pavia',
  kind: 'battle',
  fronts: ['italy'],
  countries: ['France', 'Holy Roman Empire'],
  figures: [],
  note: 'Both families date the fight to 24 February 1525 and both place it at Mirabello, the ducal hunting park just north of the walls of Pavia, so that ground carries the pin. The surrender itself is unsettled: one account states outright that who exactly took the French king prisoner is uncertain, while the other only says he became a prisoner of his archenemy Charles, so no captor is named here. The strength figures are kept apart and not averaged: one family counts the French at 26,200 against 28,300 Imperials, the other prints a French army of 28,000 in the text yet 20,000 French against 23,000 Hapsburgs in the losses table printed on the same page. The road of the captive king through Pizzighettone and Genoa before Madrid appears in one family only; the other goes straight to Madrid. Francis entered Milan and then advanced on Pavia. The day of that advance is October in the longer telling and late 1524 in the shorter.',
  mapNote: 'In late 1524 Francis I occupied Milan and then besieged Pavia, where he was captured on 24 February 1525.',
  levels: {
    primary: {
      cause: 'King Francis I of France marched back into Lombardy in late 1524, took Milan, and shut the imperial garrison inside Pavia. Emperor Charles V sent soldiers out of Spain and Germany to reach the blocked town.',
      what: 'In fog on the morning of 24 February 1525 the emperor’s men slipped through a gap in the wall of the ducal hunting park at Mirabello, beside Pavia. French knights charged with lances, rode across the line of their own guns, and were shot down.',
      consequence: 'The French army was destroyed and King Francis was captured, shut first in a tower at Pizzighettone and later at Madrid. He surrendered Milan to win his freedom, then took up arms again within the year.',
    },
    secondary: {
      cause: 'Francis I had lost Lombardy after Bicocca in 1522 and watched his counter-invasion of 1524 stall at the Sesia, so in mid-October he led a fresh army over the Alps. He entered Milan, then settled down before the imperial-held town of Pavia, whose garrison answered to Antonio de Leyva, and dug in around the Visconti Park of Mirabello. Charles de Lannoy, viceroy of Naples, judged Milan impossible to hold and fell back on Lodi, then returned with the renegade Duke of Bourbon, the Marquis of Pescara and Georg von Frundsberg, bringing Spanish arquebusiers and German landsknechts.',
      what: 'On the night of 23 February the imperial army slipped north along the park walls, firing tents to fake a retreat, and engineers cut a gap at the Porta Pescarina. Arquebusiers poured in before dawn. Blind in fog, Francis charged with his gendarmes, couched lances levelled; the blow scattered the imperial horse but masked his own guns and separated him from his infantry. Spanish shot did its work at close range, Frundsberg broke the Swiss spearmen and annihilated the renegade Black Band, and Alençon’s rearguard never fought. The king’s horse fell and enemy soldiers crowded over him.',
      consequence: 'France lost the flower of her nobility in four hours: La Palice, Lorraine and Richard de la Pole were killed, Montmorency and Bonnivet went into captivity with their king. Francis wrote to his mother that everything was lost except honour and life. Held at Pizzighettone, then carried by Genoa to a tower in Madrid, he signed the Treaty of Madrid in 1526, renouncing Flanders, Milan and Burgundy. He repudiated those terms almost at once and war flared again until 1529, while the victory confirmed Habsburg weight in Italy and the standing of Spanish firearm infantry across Europe.',
    },
    university: {
      cause: 'Pavia grew out of the structural imbalance created by the Habsburg-Burgundian inheritance and Valois insecurity in northern Italy. Francis I treated the recovery of Milan as the hinge of his whole Italian strategy after the reverses of Bicocca and the Sesia, betting that a winter campaign in Lombardy would force a settlement before imperial money could raise another army. It did not. The French siege of Pavia from October 1524 fixed his army in entrenchments around the Visconti Park while Charles de Lannoy, Charles III of Bourbon, Pescara and Frundsberg concentrated a relief force whose pay rested on Fugger credit and Castilian banking. The result was a pitched battle chosen by the besiegers’ enemy, fought on ground where park walls and woodland fractured a numerically superior but coalition-dependent French host of Swiss, German and Black Band mercenaries.',
      what: 'The engagement is a textbook of early-gunpowder asymmetry. A pre-dawn feint and a breach at the Porta Pescarina delivered the imperial infantry into the park in columns rather than a line, so the French could only engage in detail. Francis’s gendarme charge, tactically orthodox and catastrophically mistimed, masked his artillery, isolated his heavy horse in the woodland, and separated him from the 4,000-strong Black Band and the Swiss pike blocks that should have received the shock. Pescara’s re-formed arquebusiers, Vasto’s column on the castle, and Frundsberg’s landsknechts then compressed the French centre. Concentrated hand-fired shot destroyed armoured men-at-arms at point-blank range, while the passivity of Alençon’s rearguard turned a defeat of parts into a rout of the whole.',
      consequence: 'The capture of a reigning king by musketry and pike turned a field engagement into a European constitutional crisis. Captivity gave Charles V a bargaining instrument no ransom scheme had ever supplied: the Treaty of Madrid of 1526 extracted the renunciation of Flanders, Milan and Burgundy, and although Francis denounced the terms within weeks and resumed the war to 1529, the Milanese settlement never really reopened. Contemporaries argued for decades over who had actually seized the king, since Lannoy, Pescara, Bourbon, Cesare Hercolani and several Spanish soldiers all received credit, an argument that itself shows how the battle was mythologised as the birth of Habsburg primacy in Italy and of the Spanish infantry reputation that lasted a century.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pavia_(1525)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Pavia', publisher: 'Britannica' },
  ],
  story: {
    cause: "A crowned fighter returned and trapped enemy guards behind stone walls.",
    what: "Hidden fighters burst out of the mist. Horse riders fell to gunfire.",
    consequence: "Their leader became a prisoner far away. He traded land to go free, then fought once more.",
  },
};

export const pavia1525Place: EraLine = {
  id: 'milan_pavia_1525',
  name: 'Milan to Pavia',
  from: '1524',
  to: '1525-02-24',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'In late 1524 Francis I occupied Milan and then besieged Pavia, where he was captured on 24 February 1525.',
  waypoints: [
    { name: 'Milan', lat: 45.4641943, lng: 9.1896346 },
    { name: 'Pavia', lat: 45.1860043, lng: 9.1546375 },
  ],
  sources: pavia1525.sources,
};

export const pavia1525Links: EraLink[] = [
  { lineId: 'milan_pavia_1525', eventId: 'pavia_1525', at: 0 },
  { lineId: 'milan_pavia_1525', eventId: 'pavia_1525', at: 1 },
];

export const whiteMountain1620: EraEvent = {
  id: 'battle_of_the_white_mountain_1620',
  date: '1620-11-08',
  precision: 'day',
  title: 'The Battle on the White Mountain',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Holy Roman Empire', 'Bohemia'],
  figures: [],
  note: "Wilson’s totals, 23,000 and 12 guns against 21,000 and 10, with losses of 650 and 2,800, are not matched by any figures in the Britannica account. Both place the Habsburg victory on 8 November 1620 on the low ground west of Prague. Britannica measures that plateau as 8 miles, or 13 kilometres, from the city.",
  mapNote: 'Bílá hora, the low plateau west of Prague that both accounts call White Mountain in English, one glossing it near Prague and the other a low plateau 8 miles (13 km) west of the city. The fighting was on that ridge, not in the modern Prague district that now carries the Czech name.',
  levels: {
    primary: {
      cause: "Bohemian rebels had crowned Frederick of the Palatinate and defied the Catholic king Ferdinand.",
      what: "On 8 November 1620 Count Tilly’s imperial and League army broke the rebel host on the White Mountain west of Prague.",
      consequence: "The Habsburg side won, the revolt in Bohemia collapsed, and Ferdinand could punish the kingdom.",
    },
    secondary: {
      cause: "After 1618 the estates and their allies had some early success, especially once Frederick V accepted their crown. In 1620 the Catholic League and the emperor’s troops, under Johann Tserclaes, count von Tilly, pushed them back toward the capital. Christian of Anhalt, Frederick’s adviser and a field commander, chose to stand rather than retreat further.",
      what: "He drew the army up on Bílá hora, a low plateau about eight miles west of Prague, hoping a winter attack would be refused. Ferdinand’s generals attacked anyway. Bucquoy commanded beside Tilly, with Spanish and other Catholic contingents in the line, against Anhalt, Thurn, and the Bohemian regiments.",
      consequence: "The position failed. Habsburg victory on that ridge opened Prague to the victors and ended the brief reign of the Winter King. What had begun as a revolt over religion and privilege became the first campaign of a much longer German war.",
    },
    university: {
      cause: "Ferdinand, emperor after Matthias died in 1619, treated Protestantism as hostile to the imperial constitution and wanted church lands taken at the Reformation returned. Rudolf II’s Letter of Majesty of 1609, which had guaranteed religious freedom in Bohemia, was the grievance Protestant pamphleteers cited most bitterly. The military response in 1620 was deliberate exemplary conquest, not a local police action. Wilson’s order-of-battle figures, twenty-three thousand men and twelve guns against twenty-one thousand and ten, suggest two armies of nearly equal size, so the decision was tactical rather than a simple crushing by numbers.",
      what: "Christian of Anhalt accepted battle on a low plateau thirteen kilometres west of the city, counting on the season to deter an assault. The attack came on 8 November. Peter Wilson’s figures give about six hundred and fifty killed or wounded on the imperial side and about two thousand eight hundred on the rebel side. Tilly and Charles Bonaventure de Longueval, Count of Bucquoy, directed the attack. Spanish, Neapolitan, and Walloon units served with the League and imperial forces. The scale of the slaughter is Wilson’s, and it has not been replaced by another careful count of the same afternoon.",
      consequence: "The ridge decided the Bohemian revolt and displayed Ferdinand’s programme of confessional absolutism. Rebel leaders scattered, and the elective challenge to Habsburg rule in Prague was over. Historians of the Thirty Years’ War treat White Mountain as a short tactical action with a long political shadow, and they remain more confident about the date and the place than about any single set of casualty figures. Church land, the Letter of Majesty, and the right to choose a king were the issues the victory settled for Bohemia.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_White_Mountain",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-White-Mountain",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Local nobles worried a strict king might steal their faith and rights. They chose a different ruler.",
    what: "Enemy columns struck the rebels on a hill and scattered them quickly.",
    consequence: "The nearby city yielded. Its chosen prince fled, and distant lands joined the fighting.",
  },
};

export const whiteMountain1620Place: EraLine = {
  id: 'white_mountain_1620_place',
  name: 'White Mountain and Prague',
  from: '1620-11-08',
  to: '1620-11-08',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Imperial and Catholic League',
  summary:
    'On 8 November 1620 the imperial and Catholic League army under Count Tilly broke the rebel army holding the low plateau the Czechs call Bílá hora, west of Prague, inside about an hour.',
  waypoints: [
    { name: 'White Mountain', lat: 50.0782356, lng: 14.3192415 },
    { name: 'Prague', lat: 50.0874654, lng: 14.4212535 },
  ],
  sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_the_White_Mountain', publisher: 'Wikipedia' },
      { url: 'https://en.wikipedia.org/wiki/Bohemian_Revolt', publisher: 'Wikipedia' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-White-Mountain', publisher: 'Britannica' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Ferdinand-II-Holy-Roman-Emperor', publisher: 'Britannica' },
  ],
};

export const whiteMountain1620Links: EraLink[] = [
  { lineId: 'white_mountain_1620_place', eventId: 'battle_of_the_white_mountain_1620', at: 0 },
  { lineId: 'white_mountain_1620_place', eventId: 'battle_of_the_white_mountain_1620', at: 1 },
];


/**
 * Havana, 1762: the last great British expedition of the Seven Years' War, taken at the moment Spain
 * entered the fight. Wikipedia's siege article carries the dates of the blockade, the strength returned
 * for the armament, the unfortified hill, the fall of Morro Castle and the 13 August surrender, and it
 * also carries the economic aftermath of the occupation. The British Battles account gives the capture a
 * day of its own (14 August), a much smaller return for the troops landed, and the prize money and the
 * dispute over it; its figure for the dead, 5,366 of whom 4,708 by disease, is the only one printed.
 * Nothing here reconciles those figures and the card is dated by year because no day is shared.
 *
 * One point only. Earlier rounds refused a march line for this event: the two accounts share Havana, the
 * Island of Cuba and Morro Castle, and the fortress is the harbour of the same city, not a second
 * settlement. The pin is the bare city row from the geocoder.
 */
export const havana1762: EraEvent = {
  id: 'havana_1762',
  date: '1762',
  precision: 'year',
  title: 'Capture of Havana',
  kind: 'siege',
  fronts: ['americas'],
  countries: ['Britain', 'Spain'],
  figures: [],
  note: 'The two narratives part on the day and on the numbers. One runs the siege from 6 June to the surrender of the city and its garrison on 13 August 1762; the other names 14 August 1762 as the capture and never prints 13 August. Strength differs: a British return gives 12,500 troops before the landing, while another reckons the force at 31,000, and the Spanish garrison is set between 5,000 and 10,000 men, not known precisely, in one telling but a fixed total in the other. Disease is counted differently, one reaching 4,708 dead of disease out of 5,366 British deaths, while Spanish losses are left to guesswork and given fixed totals elsewhere. The loot, the sums raised, and the uneven division of prize money rest on a single telling and caused years of dispute. Command is clear in both: Albemarle on land, Pocock at sea, Juan de Prado the Spanish governor, and Luis Vicente de Velasco holding Morro Castle. The fleet called at Martinique and then sailed for Havana. British Battles dates the sailing from Martinique 6 May 1762. Wikipedia places the fleet at Martinique in late April and off Havana on 6 June, so the voyage is dated from April to August 1762. The surrender is 13 August in one telling and 14 August in the other.',
  mapNote: 'In 1762 a British fleet that had called at Martinique sailed on to Havana and took the city in August.',
  levels: {
    primary: {
      cause: 'In 1762 Britain declared war on Spain and turned on Havana, the capital of Spanish Cuba and Spain’s most important naval base in the Americas.',
      what: 'A large British force reached Havana and, from a hill the Spanish had neglected to fortify, bombarded Morro Castle until it fell; the city and its garrison then surrendered.',
      consequence: 'Havana stayed under British occupation until the Treaty of Paris in 1763 returned it to Spain, ending the Seven Years’ War.',
    },
    secondary: {
      cause: 'The cause was Spain’s entry into the war against Britain. In 1762 Britain declared war on Spain and its ministers fixed on Havana, the capital of Spanish Cuba and Spain’s most important naval base in the Americas. A British expedition was made ready, and its planners counted on taking the place before the hurricane season could break.',
      what: 'The fleet came into sight off Havana on 6 June and pressed the siege at once. The British landed and trained their batteries on Morro Castle from a hill the Spanish had neglected to fortify. Daily shelling told, the fortress fell after its commander, Luis Vicente de Velasco, was mortally wounded, and the capture of Morro Castle forced the surrender of the city and its garrison on 13 August.',
      consequence: 'Havana remained under British occupation until the 1763 Treaty of Paris returned it to Spain and ended the Seven Years’ War. The prize money and the captured warships enriched the senior officers and gave rise to years of dispute over how the sum was shared out.',
    },
    university: {
      cause: 'The place mattered for what it carried and what it guarded. Havana was the capital of Spanish Cuba, Spain’s most important naval base in the Americas, and a port whose tobacco and sugar gave the island its wealth. A British declaration of war on Spain in 1762 let the British ministry send a great expedition against it, reckoned at 31,000 troops and sailors aboard 160 troopships with 42 warships.',
      what: 'The operation was slow and it was costly. The siege ran from 6 June to the surrender on 13 August, and the army was worn down by malaria and yellow fever until it stood at half strength; British deaths in the campaign came to 5,366, of which 4,708 were by disease. Morro Castle, held by Luis Vicente de Velasco, fell only after the British installed batteries on a hill the Spanish had neglected to fortify and bombarded it daily with heavy shelling.',
      consequence: 'The months of occupation left marks upon the island. The occupying authorities abolished several Spanish colonial taxes, implemented free trade reforms, and opened the importation of slaves, and that significantly boosted Cuba’s tobacco and sugar industries. Havana’s port, its warships, and the tobacco and sugar that moved through it were the wealth that drew a fleet across the sea. The surrender came before the hurricane season began, and Havana remained under British occupation until February 1763.',
    },
  },
  sources: [
      { url: 'https://en.wikipedia.org/wiki/Siege_of_Havana', publisher: 'Wikipedia' },
      { url: 'https://www.britishbattles.com/seven-years-war/capture-of-havana/', publisher: 'British Battles' },
  ],
  story: {
    cause: "A new quarrel began. One sea power struck the chief harbour of the sugar island.",
    what: "From an ignored ridge its guns broke the harbour fort. Then the town gave up.",
    consequence: "The occupiers remained until a peace pact handed the harbour back. That closed the wide quarrel.",
  },
};

export const havana1762Place: EraLine = {
  id: 'martinique_havana_1762',
  name: 'Martinique to Havana',
  from: '1762-04',
  to: '1762-08',
  domain: 'sea',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In 1762 a British fleet that had called at Martinique sailed on to Havana and took the city in August.',
  waypoints: [
    { name: 'Martinique', lat: 14.6367927, lng: -61.0158269 },
    { name: 'Havana', lat: 23.1597566, lng: -82.3478839 },
  ],
  sources: havana1762.sources,
};

export const havana1762Links: EraLink[] = [
  { lineId: 'martinique_havana_1762', eventId: 'havana_1762', at: 0 },
  { lineId: 'martinique_havana_1762', eventId: 'havana_1762', at: 1 },
];

/**
 * Round 42 (5 Dec 2026), chapter 10 oceans-empires. Two publisher families tie the same ordered pair to 1535.
 * Wikipedia's Conquest of Tunis (1535) runs the campaign as 'His first goal was to conquer La Goulette' and then
 * 'Charles entered Tunis on July 21', and the encyclopedia article on Charles V says his 'capture of La Goulette
 * (Ḥalq al-Wādī) and Tunis (1535)'. Both name La Goulette before Tunis, so the line is a two-point march.
 * La Goulette is the bare town row from the geocoder (36.8159278, 10.3042378) and Tunis the bare city row
 * (36.8002068, 10.1857757), about ten kilometres apart. No coordinate was interpolated.
 *
 * Refused this round for this chapter: downs_1639 stays unplaced. The Downs is an anchorage at sea, not a
 * settlement; the geocoder returns only a park and a road called The Downs inland at Canterbury, and the second
 * family names the battle in a single caption line with no town and no coordinate. quebec_1759, saratoga_1777 and
 * yorktown_1781 are in lib/eras/americas.ts, owned by no chapter, so they cannot be edited from here.
 */
export const tunis1535: EraEvent = {
  id: 'tunis_1535',
  date: '1535-07-21',
  precision: 'day',
  title: 'Conquest of Tunis',
  kind: 'siege',
  fronts: ['mediterranean'],
  countries: ['Spain', 'Holy Roman Empire', 'Ottoman Empire'],
  figures: [],
  note: 'The campaign ran from June to August 1535, and Charles entered Tunis on July 21. Tunis remained under Spanish control until 1569.',
  mapNote: 'The harbour fortress of La Goulette and the city of Tunis, taken in that order in 1535.',
  levels: {
    primary: {
      cause: 'Barbarossa had made Tunis the base of his fleet, and the emperor Charles V came to take it.',
      what: 'In 1535 the emperor first took the harbour fortress of La Goulette, then entered Tunis on July 21.',
      consequence: 'Tunis stayed under Spanish control until 1569, although Barbarossa managed to escape.',
    },
    secondary: {
      cause: 'Hayreddin Barbarossa had turned Tunis into a naval base for future invasions of Italy and Spain. In 1535 the emperor Charles V brought a great fleet to the coast of North Africa, with the admirals Andrea Doria and Bazán the Elder, to take the city from the Ottomans.',
      what: 'La Goulette was the first goal, where Barbarossa had posted 5,000 soldiers behind strong works and a boom across the harbour which the great São João Baptista was summoned to break. The siege was tightened day after day until the place fell, and the road to Tunis lay open. Charles entered that city on July 21, when the revoltees handed him the keys of the kasbah.',
      consequence: 'Barbarossa slipped away, and the victory left the Ottoman forces in North Africa limited to the usual actions of the Barbary corsairs. Tunis remained under Spanish control until its Ottoman recapture in 1569, and a garrison held rebuilt La Goulette.',
    },
    university: {
      cause: 'The operation of 1535, called the Jornada de Túnez in Spanish sources, was one of the largest amphibious undertakings of the 16th century. It grew out of the long contest for North Africa: Hayreddin Barbarossa had made Tunis his base, and from it raids toward Italy and Spain were planned. Fights at the Catholic camp were under way from June 17, and the campaign lasted until August.',
      what: 'The fortress at the harbour was reduced first, its garrison of some 5,000 men holding out through sorties and naval bombardment until the boom fell and the works were carried. The army then moved on Tunis itself, where a rising inside the city opened the way: Charles entered on July 21 and took the keys of the kasbah, after which he had to call a halt to the killing.',
      consequence: 'The triumph settled nothing for long. The capture of La Goulette and Tunis in 1535 left the strength of Süleyman untouched, and Barbarossa himself was never caught, although the Catholic fleet did capture his fleet. Tunis was kept for Spain until 1569, Muley Hasan was restored to his throne and signed a treatise restoring Tunis’ vassalage to Spain, and engineer Antonio Ferramolino rebuilt the harbour fortress and left a garrison in it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Conquest_of_Tunis_(1535)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Charles-V-Holy-Roman-Emperor', publisher: 'Britannica' },
  ],
  story: {
    cause: "A sea captain used a coastal port for his boats.",
    what: "A great ruler seized the port fort, then walked into the city.",
    consequence: "The city remained his for many years. The sea captain got away.",
  },
};

export const tunis1535March: EraLine = {
  id: 'tunis_1535_march',
  name: 'La Goulette to Tunis',
  from: '1535-06',
  to: '1535-07',
  domain: 'land',
  mover: 'Spain',
  summary: 'La Goulette, the fortress that held the harbour of Tunis, was carried first; Charles V entered Tunis on July 21, 1535, and ordered the harbour fortress rebuilt with a garrison.',
  waypoints: [
    { name: 'La Goulette', lat: 36.8159278, lng: 10.3042378 },
    { name: 'Tunis', lat: 36.8002068, lng: 10.1857757 },
  ],
  sources: tunis1535.sources,
};

export const tunis1535Links: EraLink[] = [
  { lineId: 'tunis_1535_march', eventId: 'tunis_1535', at: 0 },
  { lineId: 'tunis_1535_march', eventId: 'tunis_1535', at: 1 },
];

export const malta1565: EraEvent = {
  id: 'malta_1565',
  date: '1565-09-08',
  precision: 'day',
  title: 'Great Siege of Malta',
  kind: 'siege',
  fronts: ['mediterranean'],
  countries: ['Ottoman Empire', 'Knights Hospitaller'],
  figures: ['jean_parisot_de_valette'],
  note: "Encyclopaedia Britannica dates the siege from May to September 1565, names Grand Master Jean Parisot de Valette, and says a Christian relief force brought an Ottoman retreat. The siege article dates it from 18 May to 8 September 1565 and names Senglea and Birgu. World History Encyclopedia dates the repulse to 1565 and Valletta’s foundation stone to 28 March 1566. The card uses September 1565, not the single day. Strengths that appear in only one of these accounts are left out.",
  mapNote: 'Senglea is the harbour town on Malta named in both accounts of the 1565 siege, and the point sits on that town.',
  levels: {
    primary: {
      cause: "In 1565 the Ottoman Empire invaded Malta, the new home of the Knights Hospitaller, to break a Christian naval base in the central sea.",
      what: "Grand Master Jean Parisot de Valette defended the harbours from May into September, until a relief force arrived and the Ottomans retreated.",
      consequence: "The knights kept Malta, and the failed siege checked the Ottoman advance toward the western Mediterranean.",
    },
    secondary: {
      cause: "After Rhodes, Charles V had given the order Malta in 1530. Their galleys preyed on Ottoman shipping. By the end of 1564 Suleiman had resolved to destroy them, and Valette’s spies in Constantinople warned him that an invasion was coming.",
      what: "From May to September 1565 the fighting centred on the Grand Harbour. Fort St Elmo fell under bombardment. Birgu and Senglea held until a Christian relief force arrived and the Ottoman army left the island.",
      consequence: "The order survived as a fleet, and the failed siege damaged the Ottoman reputation for an easy victory at sea. The next spring Valette laid the foundation stone of a new city, Valletta, beside the ruined harbours.",
    },
    university: {
      cause: "Malta mattered because it lay on the passage between the Ottoman provinces in North Africa and the eastern Mediterranean, and because the order’s corsairs, notably Romegas, had taken high-ranking prisoners. Those captures gave Suleiman a cause for war by the end of 1564. A five-year pause after the disaster at Djerba had let Spain rebuild a fleet that could, eventually, relieve the island.",
      what: "Tony Bunting calls the siege one of the most savagely contested encounters of the sixteenth century, fought from May to September 1565, and credits Valette’s defence and a relief army with the Ottoman retreat. The harbourside dates run from 18 May to 8 September. Birgu and Senglea were levelled. About 6,000 defenders lasted more than four months under a heavy bombardment. Host totals of about 40,000 against a few hundred knights are not stable enough to repeat as fact.",
      consequence: "The failure did not destroy Ottoman sea power, but it stopped the run of victories that had included Rhodes and Cyprus was still to come. For Christian Europe the survival of the order was a moral as well as a naval result. Valette began the new city of Valletta the next spring, so the ruined harbours were rebuilt as a capital rather than abandoned.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Great_Siege_of_Malta",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/20261122161449id_/https://www.britannica.com/event/Siege-of-Malta",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://web.archive.org/web/20261119103454id_/https://www.worldhistory.org/Knights_Hospitaller/",
      publisher: "World History Encyclopedia",
    },
  ],
  story: {
    cause: "The Ottoman sultan sent a fleet to capture Malta.",
    what: "Grand Master de Valette held the island through 1565.",
    consequence: "In September the attackers left, and the knights stayed.",
  },
};

export const jeanParisotDeValette: EraFigure = {
  id: 'jean_parisot_de_valette',
  name: 'Jean Parisot de Valette',
  role: 'commander',
  country: 'Knights Hospitaller',
  allegiance: 'Knights Hospitaller',
  note: 'One account writes him de la Valette and names Il Borgo with Senglea. The other writes de Valette and records a veto against abandoning the town for Fort St. Angelo. Both make him Grand Master during the siege of Malta that ended on 8 September 1565.',
  bio: {
    primary: 'Jean Parisot de Valette, Grand Master of the Knights Hospitaller, refused to abandon the harbour town for Fort St. Angelo during Suleiman’s siege of Malta in 1565.',
    secondary: 'Jean Parisot de Valette was Grand Master of the Knights Hospitaller when Suleiman sent an army and fleet against Malta in 1565. He refused a proposal to abandon Senglea and fall back on Fort St. Angelo. One account names the ground to be given up as Il Borgo and Senglea. The other records the same veto when the town was to be left for that fort. On 8 September the Ottoman force left, and Valletta was built afterwards. His part in both accounts is that refusal, and the holding of Malta through the siege.',
    university: 'The grand master of the 1565 siege is Jean Parisot de Valette, also written de la Valette. Both accounts put him over the knights on Malta when Suleiman’s expedition came to expel them, and both record that he vetoed a retirement on Fort St. Angelo. One account sets that proposal against Il Borgo and Senglea together. The other speaks of abandoning the town. Fort St. Elmo’s earlier fall, a week-by-week bombardment, and a count of cannonballs are confined to the longer siege narrative, so they are not this life. Nor is a figure for how many of the order could still bear arms when the enemy sailed on 8 September. What the accounts support is his command during the siege, his refusal to quit the harbour town, and the later city of Valletta raised once the Ottomans had gone.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Great_Siege_of_Malta', publisher: 'Wikipedia' },
    { url: 'https://www.newworldencyclopedia.org/entry/Knights_Hospitaller', publisher: 'New World Encyclopedia' },
  ],
};

export const malta1565Place: EraLine = {
  id: 'malta_1565_place',
  name: 'Mdina and Senglea',
  from: '1565-09-08',
  to: '1565-09-08',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Ottoman Empire',
  summary:
    'In 1565 the Ottoman army threatened Mdina and attacked the harbour forts, and on 8 September it left Malta after failing to take Senglea.',
  waypoints: [
    { name: 'Mdina', lat: 35.8858923, lng: 14.4025288 },
    { name: 'Senglea', lat: 35.8871750, lng: 14.5173070 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Great_Siege_of_Malta', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20261122161449id_/https://www.britannica.com/event/Siege-of-Malta', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://www.newworldencyclopedia.org/entry/Knights_Hospitaller', publisher: 'New World Encyclopedia' },
  ],
};

export const malta1565Links: EraLink[] = [
  { lineId: 'malta_1565_place', eventId: 'malta_1565', at: 0 },
  { lineId: 'malta_1565_place', eventId: 'malta_1565', at: 1 },
];

export const lutzen1632: EraEvent = {
  id: 'lutzen_1632',
  date: '1632-11-16',
  precision: 'day',
  title: 'Battle of Lützen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Sweden', 'Holy Roman Empire'],
  figures: ['gustavus_adolphus'],
  note: "Wilson’s strengths are 19,175 imperial troops and 43 guns against 18,738 Swedes and allies with 60 guns. He counts 5,160 imperial casualties and about 6,000 Swedish, and he has called the result a marginal imperial tactical victory even where the consensus is a Swedish win. Britannica also prints 6 November 1632 Old Style beside 16 November.",
  mapNote: 'Gustavus Adolphus advanced from Naumburg and was killed at Lützen on 16 November 1632.',
  levels: {
    primary: {
      cause: "King Gustavus Adolphus marched to help his north German allies against the imperial general Wallenstein.",
      what: "On 16 November 1632 the armies clashed outside Lützen in Saxony, and Gustavus was killed in the fighting.",
      consequence: "Sweden kept the field in the common telling of the day, but the king who had carried the war was dead.",
    },
    secondary: {
      cause: "Wallenstein had detached Gottfried Heinrich, Count zu Pappenheim, on a separate errand away from the main camp. Learning of that split, Gustavus and Bernhard of Saxe-Weimar offered battle before the missing corps could return.",
      what: "Outside Lützen the Swedish line, with Saxon and Hessian contingents, met the imperial army and the Catholic League. Pappenheim reached the field during the action and was mortally wounded. The king died in the fight, and Bernhard of Saxe-Weimar was still among the Swedish commanders.",
      consequence: "The imperial army left twenty-four guns on the field and drew off. Sweden had a costly success and a political crisis, because no second Gustavus stood ready to replace the dead commander.",
    },
    university: {
      cause: "The decision to fight was an operational gamble on interior lines. Imperial strength in Peter Wilson’s 2018 count was nineteen thousand one hundred and seventy-five men with forty-three guns. The Swedish side, including Saxony and Hesse-Kassel, mustered eighteen thousand seven hundred and thirty-eight, of whom twelve thousand eight hundred and twenty-eight were infantry and five thousand nine hundred and ten cavalry, with sixty guns. Detaching Pappenheim had thinned Wallenstein’s camp. Gustavus accepted battle to hit that weakened host before the detachment returned, and to keep faith with north German allies who needed an imperial reverse.",
      what: "The king was killed in the fighting, and Bernhard of Saxe-Weimar, who had offered battle beside him, survived the day. Pappenheim, brought back at speed, died of his wounds. Wilson’s loss tables give five thousand one hundred and sixty imperial soldiers killed, wounded, or captured, and about six thousand killed or wounded on the Swedish side. The date is 16 November 1632 in the Gregorian reckoning used by most modern writers, which is 6 November in the Old Style calendar then still current in much of Protestant Europe.",
      consequence: "The consensus verdict is a Swedish victory, yet Wilson has also called the same hours a marginal imperial tactical success, because the attackers suffered at least as heavily and the strategic prize was a dead monarch. Twenty-four guns remained in allied hands, which is the material basis for saying the imperials quit the ground. Politically the battle belongs with the turning points of the Swedish phase of the Thirty Years’ War: the army survived its founder, but the war of movement he had personified could not be repeated in the same way. Historians therefore separate a narrow tactical claim from the larger fact that Sweden did not collapse on the day its king died.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_L%C3%BCtzen_(1632)",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Lutzen",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "A northern ruler brought his soldiers to face an enemy chief.",
    what: "They clashed on open ground. The northern ruler died there.",
    consequence: "The enemy chief retreated neatly. His cannons stayed behind.",
  },
};

export const gustavusAdolphus: EraFigure = {
  id: 'gustavus_adolphus',
  name: 'Gustavus Adolphus',
  role: 'king',
  country: 'Sweden',
  allegiance: 'Sweden',
  note: 'One account styles him Gustavus II Adolphus and prints 6 November 1632 beside 16 November, marking the earlier numeral old style. The other prints 16 November and calls the day a narrow Swedish victory. Both say he was killed at Lützen while leading the Swedish army against Wallenstein.',
  story: 'The Swedish monarch died on that battlefield while heading his soldiers.',
  bio: {
    primary: 'Gustavus Adolphus, king of Sweden, was killed on 16 November 1632 leading his army against Wallenstein at Lützen.',
    secondary: 'Gustavus Adolphus was the Swedish king in the Thirty Years’ War who brought his army to Lützen to fight Albrecht von Wallenstein. On 16 November 1632 he was killed there. One account calls the action a narrow victory for his army even so, and has Wallenstein withdraw in good order after abandoning guns and stores. The other says that once the king had fallen, the imperial artillery was taken and Wallenstein retreated in good order. His life here is that command, that field, and that death.',
    university: 'The king killed at Lützen is Gustavus Adolphus of Sweden, also styled Gustavus II Adolphus. Both accounts put him at the head of the Swedish army against Wallenstein’s imperial host on 16 November 1632, and both record his death that day. A calendar disagreement belongs to one page only, which prints 6 November beside the shared day and marks it old style, so the life keeps the western date. Pappenheim’s detachment, the fog, and Bernhard of Saxe-Weimar’s part after the king fell are not told the same way twice and are left out of this life. What the accounts support is his decision to fight at Lützen and his death there, while the imperial army still left the field in good order and its guns were lost.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_L%C3%BCtzen_(1632)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Lutzen', publisher: 'Britannica' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/L%C3%BCtzen', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const lutzen1632Place: EraLine = {
  id: 'lutzen_1632_place',
  name: 'Naumburg to Lützen',
  from: '1632-11-16',
  to: '1632-11-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'Sweden',
  summary:
    'In November 1632 Gustavus Adolphus advanced from Naumburg and fought Wallenstein at Lützen, where the king was killed.',
  waypoints: [
    { name: 'Naumburg', lat: 51.1525648, lng: 11.8099186 },
    { name: 'Lützen', lat: 51.2585623, lng: 12.1459521 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_L%C3%BCtzen_(1632)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-Lutzen', publisher: 'Britannica' },
    { url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/L%C3%BCtzen', publisher: 'Encyclopaedia Britannica (1911)' },
  ],
};

export const lutzen1632Links: EraLink[] = [
  { lineId: 'lutzen_1632_place', eventId: 'lutzen_1632', at: 0 },
  { lineId: 'lutzen_1632_place', eventId: 'lutzen_1632', at: 1 },
];

export const marstonMoor1644: EraEvent = {
  id: 'marston_moor_1644',
  date: '1644-07-02',
  precision: 'day',
  title: 'Battle of Marston Moor',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['prince_rupert', 'thomas_fairfax'],
  note: "Wikipedia’s figures are 24,500 against 17,500, with 300 allied dead and 4,000 royalists killed plus 1,500 captured. British Battles does not give those totals. It places the moor between Long Marston and Tockwith, six miles west of York, and it calls Newcastle an earl where Wikipedia calls him a marquess.",
  mapNote: 'The march runs from Skipton to Knaresborough and on to Long Marston, where both accounts place the moor on which the royalist army was beaten on 2 July 1644.',
  levels: {
    primary: {
      cause: "Prince Rupert brought a royalist army north to reach the king’s garrison in York.",
      what: "On 2 July 1644 Parliament’s forces and the Scottish Covenanters beat that army on the moor by Long Marston.",
      consequence: "The royalist cause in the north of England was destroyed, and York could no longer be saved by Rupert’s march.",
    },
    secondary: {
      cause: "Rupert’s column left the Knaresborough side, crossed the Ure at Boroughbridge and the Swale at Thornton Bridge, and came down the Ouse valley. At Poppleton he took a pontoon from enemy dragoons and sent Lord Goring into the city with horse while the rest stayed outside.",
      what: "The allied host, under the Earl of Leven, Lord Fairfax, and the Earl of Manchester, stood between Long Marston and Tockwith, six miles west of York. Oliver Cromwell’s Eastern Association horse shattered Baron Byron’s wing. Rupert rode to that flank with his Life Guard. Cromwell left the line to have a wound dressed, and Lawrence Crawford directed the horse in his absence.",
      consequence: "Newcastle’s infantry and the northern royalist army ceased to exist as a field force. The king’s hold on York and on the north of England collapsed with them, even though several senior commanders escaped the moor.",
    },
    university: {
      cause: "The march was a relief operation conducted as a wide hook rather than a direct road into a besieged city. By slipping north-east around the allied camp, Rupert regained contact with York without first offering battle on ground Manchester and Leven had chosen. That operational success forced the allies, who had been investing the city, to fight in open country if they wished to keep the garrison shut in. Command on the royalist side was shared uneasily among Rupert, Newcastle, and Lord Eythin. The allied command was a coalition of two English armies and a Scottish Covenanter contingent, which made a single plan harder to keep once the lines were engaged.",
      what: "Allied strength is put at twenty-four thousand five hundred and the royalists at seventeen thousand five hundred. The same tally gives three hundred killed on the allied side, against four thousand killed and one thousand five hundred captured among Rupert’s men. The cavalry crisis fell on the royalist right, where Byron’s horse gave way, and Lawrence Crawford held temporary command while Cromwell was absent with a wound. The ground was the open moor between Long Marston and Tockwith. Eythin and Goring commanded horse beside Rupert, while Leven’s Scottish foot held a share of the allied line.",
      consequence: "The political result was the end of an organised royalist north. York’s strategic value depended on a field army, and that army did not leave the moor intact. Allied losses, if the lower figure is right, were light for a victory on this scale, which helps explain why Parliament and the Scots could still quarrel over the fruits while the king’s party in Yorkshire could not recover. Military historians treat the engagement as a cavalry decision inside a coalition battle, and they are firmer about the date, 2 July 1644, and the destruction of the northern royalist cause than about any one casualty total.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Marston_Moor",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/english-civil-war/battle-of-marston-moor/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A royal nephew hurried loyal men northward to help a trapped city.",
    what: "Those loyal men lost on open heath next to a hamlet.",
    consequence: "The loyal men were crushed. The city they hoped to save stayed unaided.",
  },
};

export const skiptonMarston1644: EraLine = {
  id: 'skipton_marston_1644',
  name: 'Skipton, Knaresborough, and Long Marston',
  from: '1644-06-26',
  to: '1644-07-02',
  domain: 'land',
  mover: 'Royalists',
  summary:
    'In June 1644 Prince Rupert came by Skipton and Knaresborough, and on 2 July his army was beaten on the moor by Long Marston.',
  waypoints: [
    { name: 'Skipton', lat: 53.9618497, lng: -2.0160287 },
    { name: 'Knaresborough', lat: 54.0079228, lng: -1.4668254 },
    { name: 'Long Marston', lat: 53.9544241, lng: -1.2365961 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marston_Moor', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-marston-moor/', publisher: 'British Battles' },
  ],
};

export const skiptonMarston1644Links: EraLink[] = [
  { lineId: 'skipton_marston_1644', eventId: 'marston_moor_1644', at: 0 },
  { lineId: 'skipton_marston_1644', eventId: 'marston_moor_1644', at: 1 },
  { lineId: 'skipton_marston_1644', eventId: 'marston_moor_1644', at: 2 },
];

export const fontenoy1745: EraEvent = {
  id: 'fontenoy_1745',
  date: '1745-05-11',
  precision: 'day',
  title: 'Battle of Fontenoy',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['France', 'Britain', 'Austria'],
  figures: ['duke_of_cumberland', 'maurice_de_saxe'],
  note: "British Battles prints 30 April 1745 old style beside 11 May new style, places the field east of the Scheldt around Fontenoy, Vezon and Anthoine, and counts French losses at 5,337 infantry and 1,800 cavalry, 7,137 in all. It notes that Fontenoy is not a British battle honour, and that many regiments were called home after the Jacobite rising. Wikipedia dates the battle 11 May 1745 only, records a French victory under Maurice de Saxe, and gives French losses near 8,000 against allied losses of about 7,400 to 12,000, with some 40 guns taken.",
  mapNote: 'The march runs from Tournai, the city under French siege, to Fontenoy, where the armies fought on 11 May 1745.',
  levels: {
    primary: {
      cause: "In spring 1745 Marshal Maurice de Saxe led a French army to besiege Tournai in the Austrian Netherlands. An allied force marched to make him let go.",
      what: "On 11 May the Duke of Cumberland met that army at Fontenoy and lost. British and Hanoverian foot went forward with grim courage, but the French position held.",
      consequence: "Cumberland’s men left the ground and were not chased. Saxe could finish the siege, and Tournai fell to France.",
    },
    secondary: {
      cause: "Louis XV’s forces under Saxe invested Tournai while the struggle for the Austrian Netherlands continued. The Pragmatic Army, redcoats, Hanoverians, Dutch and Imperial troops, advanced to relieve it, commanded by William, Duke of Cumberland, George II’s son. Saxe refused to raise the blockade. He posted his host east of the Scheldt, tying the front to Fontenoy, Vezon and Anthoine.",
      what: "Fighting came on 11 May 1745 new style, 30 April old style. Cumberland’s battalions walked into a prepared front: Piedmont and Swiss about Anthoine, the Dauphin brigade inside Fontenoy, a redoubt and light troops along the wood, and heavy guns beyond the river able to scour a flank. Lord Charles Hay’s shouted challenge to the French Guards became the day’s legend. The assault bit, then stuck. Saxe’s line did not break.",
      consequence: "The allies drew off and abandoned the field. Pursuit never developed. Over the following months Saxe gathered in Tournai and further Flemish towns. Most of the island regiments were afterwards shipped home, because Charles Edward Stuart had landed and Jacobite rebellion was spreading through the Highlands.",
    },
    university: {
      cause: "Fontenoy was a siege-protection battle, not a meeting engagement. Saxe’s operational problem was to keep Tournai’s investment intact while a relieving host of several sovereigns, London, Hanover, the Dutch Republic and the Empire, tried to prise him off the Scheldt. He answered with a refused and fortified trace, villages as strongpoints, and a flank battery on the far bank. Cumberland’s rank was political as much as military. A royal duke could coordinate allies who might ignore a mere general, yet he was still a young captain-general learning his trade against the most admired French soldier of that generation.",
      what: "The infantry attack that earned British foot a name for stubbornness walked into crossfire and into the gap between village strongpoints. Hay’s courtesy, or provocation, to the Gardes Francaises is remembered because it personalises a linear combat that was really about timing, reserves and the failure to crack a redoubt system. Published losses vary. French killed and wounded are put near eight thousand, or at 7,137 when foot and horse are separated into 5,337 and 1,800. Allied totals swing from roughly seven thousand to about twelve thousand once prisoners and lost guns are included. The spread is an accounting problem, and it does not change who kept the ground.",
      consequence: "Possession of the field let Saxe convert a tactical success into a siege victory and then into a Flanders campaign. The absence of a chase suggests he preferred systematic capture of fortresses to a risky pursuit. Strategically, the later recall of much of the British contingent to face the Stuart landing shows how a continental win could be hollowed out by home defence. Regimental tradition is oddly cool: Fontenoy is not carried as a battle honour, despite the legend of the Guards’ encounter. The war’s centre of gravity in the Netherlands shifted towards France for the rest of 1745.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Fontenoy",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/war-of-the-austrian-succession/the-battle-of-fontenoy/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A skilled enemy chief brought soldiers to surround a walled town.",
    what: "In late spring a noble’s friendly soldiers struck them and lost.",
    consequence: "The friendly soldiers quit the ground. The enemy chief then seized the town.",
  },
};

export const mauriceDeSaxe: EraFigure = {
  id: 'maurice_de_saxe',
  name: 'Maurice de Saxe',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account prints 30 April 1745 old style beside 11 May. The other prints 11 May. One posts his battle line among Antoing, Vezon, and Fontenoy. The other has the French already holding Vezon and Fontenoy. Both give him command of the French army that besieged Tournai and fought at Fontenoy on 11 May 1745.',
  bio: {
    primary: 'Marshal Maurice de Saxe commanded the French army that beat the Duke of Cumberland’s allies at Fontenoy on 11 May 1745, while Tournai was under siege.',
    secondary: 'Maurice de Saxe was the French marshal who opened the 1745 campaign by besieging Tournai. On 11 May his army fought the Duke of Cumberland’s allied force at Fontenoy and held the field when that force drew off. One account posts part of his men on the siege and the rest in the villages before the city. The other brings him to the same field opposite Tournai and says he captured the city later that year. His part in both is the siege, the command at Fontenoy, and the city taken afterwards.',
    university: 'The French commander at Fontenoy is Marshal Maurice de Saxe. Both accounts put him over the army that besieged Tournai and then fought the Duke of Cumberland’s allies on 11 May 1745. One account has him detach troops to keep the siege and draw the rest up at Fontenoy. The other has the French already holding that village when the allies came on, and it dates the capture of Tournai to the rest of the year, after the allies had left the field. A calendar disagreement, 30 April beside 11 May, belongs to one page and is not this life. What the accounts support is his command of the French army at that siege and at Fontenoy, and Tournai passing to him after the allies retreated.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-austrian-succession/the-battle-of-fontenoy/', publisher: 'British Battles' },
  ],
};

export const tournaiFontenoy1745: EraLine = {
  id: 'tournai_fontenoy_1745',
  name: 'Tournai and Fontenoy',
  from: '1745',
  to: '1745-05-11',
  domain: 'land',
  mover: 'France',
  summary:
    'In 1745 Maurice de Saxe besieged Tournai, and on 11 May the Duke of Cumberland’s allied army was beaten at Fontenoy.',
  waypoints: [
    { name: 'Tournai', lat: 50.6056458, lng: 3.3878179 },
    { name: 'Fontenoy', lat: 50.5678870, lng: 3.4733730 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Fontenoy', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-austrian-succession/the-battle-of-fontenoy/', publisher: 'British Battles' },
  ],
};

export const tournaiFontenoy1745Links: EraLink[] = [
  { lineId: 'tournai_fontenoy_1745', eventId: 'fontenoy_1745', at: 0 },
  { lineId: 'tournai_fontenoy_1745', eventId: 'fontenoy_1745', at: 1 },
];

export const ramillies1706: EraEvent = {
  id: 'ramillies_1706',
  date: '1706-05-23',
  precision: 'day',
  title: 'Battle of Ramillies',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'France', 'Austria'],
  figures: ['duke_of_marlborough', 'marshal_villeroi'],
  note: "The Wikipedia infobox dates Ramillies to 23 May 1706 in the Spanish Netherlands and calls the result an Anglo-Dutch victory, with Marlborough and Overkirk against Villeroi and Maximilian II Emanuel, and with allied strength at 62,000 against 60,000. British Battles prints 12 May 1706 Old Style beside 23 May New Style, places the field in Flanders, and sets the campaign after Blenheim, with Villeroi behind the Dyle. Casualty ranges in the Wikipedia table are not repeated in the British Battles passage used here.",
  mapNote: 'Ramillies is the village where the Duke of Marlborough’s allied army defeated Marshal Villeroi on 23 May 1706.',
  levels: {
    primary: {
      cause: "In the War of the Spanish Succession, after the great victory on the Danube, the Duke of Marlborough led an allied army in Flanders against Marshal Villeroi’s French troops.",
      what: "On 23 May 1706 the armies fought at the village of Ramillies. Marlborough’s allies won a second major field victory over Louis XIV.",
      consequence: "Villeroi’s army was beaten and the allies held the ground. The French hold on the Spanish Netherlands was badly shaken.",
    },
    secondary: {
      cause: "By April 1706 the marshal lay behind the Dyle and showed little wish to leave that cover. A decisive action looked unlikely. British regiments, with Dutch, Austrian, Hanoverian, Prussian and Danish contingents, and with Scots, Irish, Swiss and Germans serving in both hosts, kept an imperial cause in the Low Countries from cracking. The army re-founded after the Restoration fielded the ancestors of later famous corps, among them the Foot Guards, the Horse and the fusilier regiments.",
      what: "Contact came on 23 May by the new calendar, 12 May by the old, on the open ground at Ramillies. The duke commanded against Villeroi, with Lord Overkirk leading the Dutch. The allied host, numbered at about sixty-two thousand, broke the French and Bavarian line. Maximilian II Emanuel stood with the marshal. An Anglo-Dutch success opened the southern provinces to a rush of later operations.",
      consequence: "Places that had seemed safe behind the river could no longer be covered by an undefeated field force. The day ranked with the Danube battle in the duke’s reputation and returned the initiative in Brabant and Flanders to the coalition. France kept soldiers in being, but this marshal no longer barred the road.",
    },
    university: {
      cause: "The campaign marked the return of the main effort to the old cockpit after the Danube gamble of 1704 had spoiled a design on Vienna. Operationally, a refusal to quit a river line looked like sound caution and threatened to waste a season. The political problem was sharper than the tactical one. A composite of states stayed together in the Low Countries only while it won. A year of marches without collision would have fed every argument for a separate peace. Forcing the marshal into the open was therefore a diplomatic necessity carried out as a manoeuvre.",
      what: "The engagement, recorded also as 12 May by writers who still narrated in the English almanac, was a second great defeat of a French field army in this war. Overkirk’s Dutch share of the burden sat beside the captain-general. Published strengths give the coalition about sixty-two thousand and the opposing side about sixty thousand, with the Bavarian elector present. Casualty ranges attached to the day, roughly three thousand six hundred to five thousand on the winning side and thirteen to fifteen thousand on the losing side, belong to later compilations rather than to one agreed return, and they should travel with that caution. The ground repeated an earlier lesson: a French marshal could be brought to action and beaten in the open.",
      consequence: "The political effect in the southern provinces exceeded a single afternoon’s trophies. A field success in Flanders and Brabant showed that the German victory had not been a freak of one theatre. Queen Anne’s regiments, still young as a restored institution and behind continental rivals in many administrative habits, had nevertheless produced a commander who could win twice. The strain on Louis’s strategy deepened, because the Low Countries, not only the Danube, were now unsafe. Later pressure on the barrier fortresses became practicable only because no undefeated army remained to hover beside them.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ramillies",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-ramillies/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "A fight raged over a vacant throne. A noble general faced a rival host.",
    what: "They met by a hamlet in late spring. The noble general’s side triumphed.",
    consequence: "The rival host was crushed. Friends of the noble general kept the place.",
  },
};

export const marshalVilleroi: EraFigure = {
  id: 'marshal_villeroi',
  name: 'Marshal Villeroi',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account prints 12 May 1706 old style beside 23 May, and a French total that the other does not. Both print 23 May 1706 and an allied strength of 62,000. Both give him command of the French army the Duke of Marlborough defeated at Ramillies.',
  bio: {
    primary: 'Marshal Villeroi commanded the French army that the Duke of Marlborough defeated at Ramillies on 23 May 1706.',
    secondary: 'Marshal Villeroi was the French commander opposite the Duke of Marlborough at Ramillies. On 23 May 1706 his army was defeated there. One account numbers the allied host he faced at 62,000 and has that host overwhelm him. The other prints the same allied figure and calls the day a victory in the field for Marlborough. A French total, and an old-style numeral for the day, are each in one account. The life they share is his command of the army Marlborough beat at Ramillies.',
    university: 'Villeroi is the marshal both accounts set over the French army at Ramillies. Marlborough commanded the allies opposite him. The day they print together is 23 May 1706, and the result they print together is an allied victory. One account gives the allies about 62,000 men and says they overwhelmed Villeroi’s army. The other prints that allied figure and treats the day as Marlborough’s success against this marshal. Where the wings stood, and a second village on the flank, are not required for the life. Nor is a numeral marked old style. What the two accounts support is that Villeroi commanded the French army Marlborough defeated at Ramillies on 23 May 1706.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ramillies', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-ramillies/', publisher: 'British Battles' },
  ],
};

export const ramillies1706Place: EraLine = {
  id: 'ramillies_1706_place',
  name: 'Ramillies and Taviers',
  from: '1706-05-23',
  to: '1706-05-23',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Britain',
  summary:
    'On 23 May 1706 the Duke of Marlborough’s allied army defeated Marshal Villeroi at Ramillies, with fighting also at the village of Taviers.',
  waypoints: [
    { name: 'Ramillies', lat: 50.6366892, lng: 4.9148994 },
    { name: 'Taviers', lat: 50.6170592, lng: 4.9318579 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ramillies', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-ramillies/', publisher: 'British Battles' },
  ],
};

export const ramillies1706Links: EraLink[] = [
  { lineId: 'ramillies_1706_place', eventId: 'ramillies_1706', at: 0 },
  { lineId: 'ramillies_1706_place', eventId: 'ramillies_1706', at: 1 },
];

export const malplaquet1709: EraEvent = {
  id: 'malplaquet_1709',
  date: '1709-09-11',
  precision: 'day',
  title: 'Battle of Malplaquet',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'France', 'Austria'],
  figures: ['duke_of_marlborough', 'prince_eugene', 'marshal_villars'],
  note: "British Battles dates Malplaquet to 11 September 1709 in northern France near the Belgian border, calls it Marlborough’s bloodiest and least conclusive victory, and names Villars and Boufflers opposite Marlborough and Eugene, with the armies about equal at around 100,000. It records failed peace contacts in the spring, the fall of Tournay, the advance on Mons, Orange’s halted feint and Schulenburg’s attack in the Forest of Taisnières. The Wikipedia infobox gives the same day at Taisnières-sur-Hon, an allied victory, Eugene and Villars wounded, and wider strength ranges of 86,000 to 110,000 and 75,000 to 90,000. Tournai and Tournay are spellings of the same fortress. The fall of Mons is not told as part of the battle itself.",
  mapNote: 'The march runs from Mons, the fortress the Allies were attacking, to Malplaquet, where the armies fought on 11 September 1709.',
  levels: {
    primary: {
      cause: "In 1709 Louis XIV sought peace and was refused. The Duke of Marlborough then took Tournai and advanced on Mons, so Marshal Villars moved to stop him.",
      what: "On 11 September the allied army and the French met at Malplaquet, by the woods of Taisnières. Marlborough and Prince Eugene defeated Villars in a very bloody fight.",
      consequence: "The allies won the field, yet the success was the least conclusive and the bloodiest of Marlborough’s great battles against the armies of Louis XIV.",
    },
    secondary: {
      cause: "Spring messages from the French king to the captain-general collapsed because the terms he was told to demand were too hard even in a bad year for France. Villars, reinforced by regiments drawn from other theatres, still led a great body in the north. After Tournay fell, the advance on Mons forced him to offer battle rather than watch another fortress go. He drew up near the village of Malplaquet, with works in the Forest of Taisnières, close to the border.",
      what: "At half past seven, as mist lifted, a bombardment opened. Two columns of foot went against the flanks. The Prince of Orange, with thirty-one battalions, mostly Dutch, had been ordered to feint towards the right and not to launch a full assault unless told. He halted. General Schulenburg’s column went on into the entrenchments among the trees. Marshal Boufflers shared the French direction. The allied line eventually carried the position.",
      consequence: "The fortress of Mons remained the operational prize, and the marshal had not stopped the coalition from winning the ground in front of it. The price was severe enough that the day became a byword for a success that felt close to a reverse. Unlike earlier victories in this war, it did not dissolve the opposing army in one collapse. The beaten regiments left the field coherent enough to fight another season.",
    },
    university: {
      cause: "The battle is best read as a product of failed diplomacy and of fortress warfare, not of a search for glory. Informal contacts in the spring showed a king willing to talk and allied terms still set too high for a monarch who could yet put a host in the field. Reinforcement from other fronts restored numbers in the northern theatre after two years of disaster. Capture of Tournay then made Mons the next logical siege. To lose that place without fighting would have continued the unravelling of a frontier. A defensive action in enclosed country, woods and fieldworks, was accepted because entrenchment might offset a run of open-field defeats. The choice admits that bare ground no longer favoured a French marshal facing this coalition.",
      what: "Fighting began once the mist cleared, with guns and then infantry against both flanks. Orange’s battalions were a demonstration under explicit orders not to convert it into an unsupported assault, and they stopped. Schulenburg pressed the works in the wood. Direction on the winning side coupled the captain-general again to the Habsburg prince, with Tilly also named. Villars and Boufflers, with Puységur and de la Colonie, conducted the defence. Both the prince and the French marshal are marked wounded. Allied estimates run from eighty-six thousand to one hundred and ten thousand, with about one hundred guns, French estimates from seventy-five thousand to ninety thousand, with about eighty guns, and a rougher equality at about one hundred thousand each is also current. They cannot all be exact.",
      consequence: "Possession of the ground at the end of the day is why the result is recorded as an allied victory. Strategic judgement has always been harsher. This was a fourth great encounter with a French army in the succession war, and the costliest, and the least decisive. A wooded position imposed a price that the pursuit after earlier victories had not. Beaten regiments left coherent enough that the defending system was not discredited as Tallard’s had been on the Danube. The afternoon marks a turn: technique still prevailed, but prevailing no longer looked cheap, and a negotiated peace, already attempted that spring, became harder to refuse in political terms even as both sides prepared another season of sieges. The later fate of Mons belongs to the siege, not to the wood.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Malplaquet",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-malplaquet/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Once a walled town fell, friendly troops surrounded another. Their foe was told to save it.",
    what: "Early in autumn the hosts clashed, and the friendly troops won.",
    consequence: "The foe failed to shield the second town. Friendly troops seized it soon.",
  },
};

export const marshalVillars: EraFigure = {
  id: 'marshal_villars',
  name: 'Marshal Villars',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account says he was wounded and passed the command on. The other places his line between La Folie and Malplaquet. Both give him command of the French army the Duke of Marlborough defeated at Malplaquet on 11 September 1709, while Mons was the fortress at stake.',
  bio: {
    primary: 'Marshal Villars commanded the French army that the Duke of Marlborough defeated at Malplaquet on 11 September 1709.',
    secondary: 'Marshal Villars was the French commander opposite Marlborough at Malplaquet. He had been sent to stop the Allies taking Mons, and he drew his army up at Malplaquet to cover the city. On 11 September 1709 the Allies defeated him. One account says he was wounded and handed on the command, and that Mons was lost all the same. The other has him stand between two villages in the woods, and has the fortress surrender in the next month. His part in both is the command of the army beaten at Malplaquet while Mons was the prize.',
    university: 'Villars is the marshal both accounts set over the French at Malplaquet. Marlborough commanded the Allies against him, with Prince Eugene named beside Marlborough in each. One account has Louis XIV order Villars to prevent the loss of Mons after Tournai had fallen, and then has the two armies face each other across the gap of Malplaquet on 11 September 1709. The other has Villars move to protect Mons and take a post between La Folie and Malplaquet. A wound, and the hour at which he gave up the command, are printed once. So is the month in which Mons later surrendered. What the accounts support is that Villars commanded the French army Marlborough defeated at Malplaquet on 11 September 1709, in the fight for Mons.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Malplaquet', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-malplaquet/', publisher: 'British Battles' },
  ],
};

export const monsMalplaquet1709: EraLine = {
  id: 'mons_malplaquet_1709',
  name: 'Mons to Malplaquet',
  from: '1709-09',
  to: '1709-09-11',
  domain: 'land',
  mover: 'Britain',
  summary:
    'In September 1709 the Allies attacked Mons, and on 11 September they defeated Marshal Villars at Malplaquet.',
  waypoints: [
    { name: 'Mons', lat: 50.4549568, lng: 3.9519580 },
    { name: 'Malplaquet', lat: 50.3197883, lng: 3.8657452 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Malplaquet', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-malplaquet/', publisher: 'British Battles' },
  ],
};

export const monsMalplaquet1709Links: EraLink[] = [
  { lineId: 'mons_malplaquet_1709', eventId: 'malplaquet_1709', at: 0 },
  { lineId: 'mons_malplaquet_1709', eventId: 'malplaquet_1709', at: 1 },
];

export const oudenarde1708: EraEvent = {
  id: 'oudenarde_1708',
  date: '1708-07-11',
  precision: 'day',
  title: 'Battle of Oudenarde',
  kind: 'battle',
  fronts: ['france_and_low_countries'],
  countries: ['Britain', 'France', 'Austria'],
  figures: ['duke_of_marlborough', 'prince_eugene', 'duke_of_vendome'],
  note: "British Battles dates Oudenarde to 30 June 1708 Old Style, equated with 11 July New Style, after the fall of Ghent’s citadel, and describes a French crossing of the Scheldt and Marlborough’s forced marches with Eugene against Burgundy and Vendôme. It gives the allied army as 80,000. The Wikipedia infobox dates the battle 11 July 1708 at Oudenaarde in the Spanish Netherlands, records an Anglo-Dutch victory, and tables both sides near 90,000, with losses in wide ranges. The spellings Oudenarde and Oudenaarde are the English and Flemish forms of the same town.",
  mapNote: 'The march runs from Ghent, which the French had taken, to Oudenarde, where the armies fought on 11 July 1708.',
  levels: {
    primary: {
      cause: "In the summer of 1708 a French army, fresh from taking the citadel of Ghent, marched on Oudenarde to seize its crossing of the Scheldt.",
      what: "On 11 July the Duke of Marlborough and Prince Eugene brought their allies up by hard marching and defeated the French beside the town.",
      consequence: "The attempt on the river crossing failed. The allies held the field, and the year’s push to unbalance them in Flanders was checked.",
    },
    secondary: {
      cause: "Louis XIV had hoped to disturb the coalition by encouraging a Jacobite rising in Scotland for the Old Pretender, but that scheme was postponed. The captain-general reached Holland in early April, met his imperial partner, and prepared a summer that opened late and in some confusion. By the end of June, with Ghent’s citadel surrendered, Vendôme was free to aim at the Scheldt town. His soldiers crossed the river north of it on 30 June by the old calendar.",
      what: "A Dutch officer was ordered into the streets with whatever companies could be scraped together, to resist while the main body came on by forced marches. Command on the allied side paired the duke with Eugene. Opposite them stood the Duke of Burgundy and Marshal Vendôme. The collision was an encounter generated by movement rather than a tidy arrangement chosen at leisure, and the coalition won it. British, Dutch, Austrian, Hanoverian, Prussian and Danish units met French and Bavarian regiments.",
      consequence: "The bid to seize the crossing and keep the coalition off balance had failed in open country. A royal duke and a marshal, sharing direction, had been beaten by a partnership that already owned two famous victories. Flanders remained a theatre the allies could operate in, rather than the scene of a French recovery.",
    },
    university: {
      cause: "The season exposes friction inside coalition warfare and inside the French high command at the same moment. A diversionary descent on Scotland was meant to pull British attention home and was then deferred, leaving the Flanders plan to carry the year alone. The operational idea was geographically simple. With one citadel in hand, the next fortified passage on the river was the prize, called Oudenaarde in Flemish usage and Oudenarde in English. Taking it would have compromised allied movement. The answer was tempo. A handful of defenders were thrown into the streets to buy hours, and the mass of the troops was driven forward so that a meeting, not a formal investment, would decide the passage. Almanac practice still splits the date between 30 June and 11 July.",
      what: "A prince of the blood shared direction with a professional marshal, a pairing contemporaries and later writers have treated as a structural weakness. Opposite them, the same allied partnership already proved on the Danube and at Ramillies took the field again, with Overkirk once more at the head of Dutch troops. Strengths are stated near ninety thousand a side, or as eighty thousand allies counted in one hundred and twelve battalions, one hundred and eighty squadrons and one hundred and thirteen guns. Loss figures of three to six thousand against nine to fourteen thousand are likewise unsettled. The character of the fighting is clearer than the arithmetic. This was a meeting engagement produced by marches, not a battle both headquarters had chosen at leisure on a prepared field.",
      consequence: "Failure at the river left the French design for the year broken at its second step. The capture of Ghent had been a coup. The crossing was not. Allied supply and command tempo had converted a dangerous loss of a citadel into an opportunity to fight while the enemy was still astride the water and internally divided. The result showed that a composite force, held together by an assertive captain-general and a Habsburg partner, could win an encounter as well as a set-piece. It did not end the war, or even the fortress campaign around it, but it denied the geographical lever sought when the citadel fell.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Oudenarde",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-oudenarde/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "Enemy soldiers who had seized one town advanced toward a river ford.",
    what: "A famous general’s men caught them close by and beat them.",
    consequence: "The enemy soldiers lost. The general’s friends remained masters of the ground.",
  },
};

export const dukeOfVendome: EraFigure = {
  id: 'duke_of_vendome',
  name: 'Duke of Vendôme',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account dates the battle 11 July 1708 only. The other prints 30 June 1708 old style beside 11 July. Both give him command, with the Duke of Burgundy, of the French army the Duke of Marlborough defeated at Oudenarde.',
  bio: {
    primary: 'The Duke of Vendôme commanded the French army that the Duke of Marlborough defeated at Oudenarde on 11 July 1708.',
    secondary: 'The Duke of Vendôme was a French commander at Oudenarde, beside the Duke of Burgundy. After Ghent had fallen he moved on Oudenarde, and on 11 July 1708 Marlborough’s army defeated the French there. One account has the beaten army fall back toward Ghent, with the two French commanders quarrelling. The other dates the same day 30 June old style and has the army leave the field at nightfall. The life they share is his command of the French whom Marlborough beat at Oudenarde.',
    university: 'Vendôme is named in both accounts over the French army at Oudenarde, together with the Duke of Burgundy, who is called the nominal commander in one of them. The approach both describe starts from Ghent. One account has that city already taken, and has the French aim next at Oudenaarde, where Marlborough met them on 11 July 1708 and won. The other has Vendôme free to move on Oudenarde once Ghent’s citadel had surrendered, and it equates 30 June 1708 old style with 11 July new style. A quarrel after the defeat, and a pursuit the next morning, are each told once. What the accounts support is that Vendôme commanded on the French side of the army Marlborough defeated at Oudenarde on 11 July 1708.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Oudenarde', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-oudenarde/', publisher: 'British Battles' },
  ],
};

export const ghentOudenarde1708: EraLine = {
  id: 'ghent_oudenarde_1708',
  name: 'Ghent to Oudenarde',
  from: '1708',
  to: '1708-07-11',
  domain: 'land',
  mover: 'France',
  summary:
    'In 1708 a French army that had taken Ghent moved on Oudenarde, where the Duke of Marlborough defeated it on 11 July.',
  waypoints: [
    { name: 'Ghent', lat: 51.0538286, lng: 3.7250121 },
    { name: 'Oudenarde', lat: 50.8433705, lng: 3.6041443 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Oudenarde', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/war-of-the-spanish-succession/battle-of-oudenarde/', publisher: 'British Battles' },
  ],
};

export const ghentOudenarde1708Links: EraLink[] = [
  { lineId: 'ghent_oudenarde_1708', eventId: 'oudenarde_1708', at: 0 },
  { lineId: 'ghent_oudenarde_1708', eventId: 'oudenarde_1708', at: 1 },
];

export const minden1759: EraEvent = {
  id: 'minden_1759',
  date: '1759-08-01',
  precision: 'day',
  title: 'Battle of Minden',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Britain', 'France', 'Hanover'],
  figures: ['ferdinand_of_brunswick', 'marquis_de_contades'],
  note: "British Battles dates Minden 1 August 1759 and gives 41,000 British and Germans with 170 guns against 51,000 French and Saxons with 162, with about 2,600 casualties in Ferdinand’s army, half of them British. Wikipedia describes Contades taking the fortress on 10 July, six British and two Hanoverian regiments repelling repeated French cavalry attacks, the end of French designs on Hanover for the rest of the year, and George II’s award of 20,000 pounds and the Order of the Garter, with criticism that Ferdinand did not pursue hard enough.",
  mapNote: 'Minden is the city where Prince Ferdinand of Brunswick defeated Marshal Contades on 1 August 1759.',
  levels: {
    primary: {
      cause: "In the Seven Years War, Marshal Contades held Minden with a French army and marched out to fight Prince Ferdinand of Brunswick.",
      what: "On 1 August 1759 British and Hanoverian infantry beat off charge after charge by French cavalry. Ferdinand’s line then moved forward, and the French and Saxon army gave way.",
      consequence: "The French offensive in northern Germany collapsed. Hanover was spared further invasion for the rest of the year, and the day became one of Britain’s great victories of 1759.",
    },
    secondary: {
      cause: "After the allies missed their chance to strike the French before fresh troops thickened a retreat, Contades seized the fortress of Minden on 10 July. Judging Ferdinand overstretched, he left a strong line on the Weser and offered battle. Opposite him stood British, Hanoverian, Hessian and Prussian regiments under Ferdinand of Brunswick. Contades commanded French and Saxon corps.",
      what: "Six British regiments and two Hanoverian ones advanced with white roses from the hedges in their hats and met cavalry with volleys. Sporcken’s column was struck in flank by Guerchy’s battalions and by the Gendarmerie de France and the Carabiniers under Poyanne. Ferdinand sent Scheele forward with five Hanoverian battalions and guns. A further mounted charge lapped the column and still failed. French foot fell back under a second line, and Saxon battalions, after a hard fight, retired with them towards the Bastau bridges.",
      consequence: "Contades’s army recoiled across the water. French designs on Hanover died for the rest of 1759. In Britain the success was folded into the year of victories. George II rewarded Ferdinand with a large sum and the Order of the Garter, though some said the beaten army was not pressed hard enough. A heavier British draft joined him the following year.",
    },
    university: {
      cause: "Minden reversed a French operational bet. Capture of the fortress in July led Contades to assume the allied commander was too extended to accept action on ground the attackers could choose. Quitting the river lines was therefore an offensive decision, not a stumble into contact. Ferdinand’s coalition was a subsidy host in the British political sense. Hanoverian survival was a British war aim because the king in London was also elector, and Hessian and Prussian contingents filled out a body the island would not recruit entirely at home. The engagement remains a classic of line infantry stopping elite horse in the open.",
      what: "Regimental memory fixes on flowers plucked for the headgear and on foot that refused to break when horsemen rode in. The tactical substance was fire discipline inside a column lapped on the flank that still did not dissolve. A Hanoverian reinforcement and the guns kept the threatened wing from being peeled away. Retirement then funnelled the beaten side onto boat bridges, where light pieces kept firing. A campaign return of roughly 41,000 allies with 170 guns against 51,000 French and Saxons with 162, and about 2,600 losses in Ferdinand’s host, gives the scale. It should not be treated as exact to the last man.",
      consequence: "The strategic product was negative and therefore decisive: no French design on the electorate prospered again that year. Diplomatically, the result made it easier for ministers in London to keep paying for a German war. A Garter and a cash gift advertised royal satisfaction, even while critics grumbled that the pursuit was slack. A larger British contingent followed in 1760. In French politics the reverse struck at more than a marshal’s reputation. It challenged the assumption that cavalry could still shatter good infantry that held its ranks. The wider year, already loud with successes at sea and overseas, absorbed the town into a story of national good fortune.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Minden",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-minden/",
      publisher: "British Battles",
    },
  ],
  story: {
    cause: "An enemy chief kept a town. A foreign leader arrived to challenge him.",
    what: "On the first of late summer the foreign leader beat him.",
    consequence: "The foreign leader’s friends triumphed. The enemy chief’s soldiers lost.",
  },
};

export const ferdinandOfBrunswick: EraFigure = {
  id: 'ferdinand_of_brunswick',
  name: 'Prince Ferdinand of Brunswick',
  role: 'commander',
  country: 'Brunswick',
  allegiance: 'Allies',
  note: 'One account calls him a Prussian field marshal. The other calls him Prince Ferdinand of Brunswick and places his camp north of Minden. Both give him command of the allied army that defeated Marshal Contades at Minden on 1 August 1759.',
  bio: {
    primary: 'Prince Ferdinand of Brunswick commanded the allied army that defeated Marshal Contades at Minden on 1 August 1759.',
    secondary: 'Prince Ferdinand of Brunswick commanded the allies at Minden. On 1 August 1759 his army defeated the French army of Marshal Contades. One account calls him a Prussian field marshal and has him force the battle while Contades lay along the Weser. The other places his camp north of the city and calls the day his victory. A threat to Hanover is told once. The life they share is his command of the army that beat Contades at Minden.',
    university: 'Ferdinand is the allied commander both accounts name at Minden. One styles him Prince Ferdinand and a Prussian field marshal, Duke of Brunswick, and gives him the defeat of Contades on 1 August 1759. The other styles him Prince Ferdinand of Brunswick, camps him north of Minden, and credits his army with the victory over Contades’s French and Saxon host. Hanover’s danger is printed in that second account and is not required for the life. Nor is a list of British regiments. What the accounts support is that Ferdinand commanded the allied army which defeated Contades at Minden on 1 August 1759.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Minden', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-minden/', publisher: 'British Battles' },
  ],
};

export const marquisDeContades: EraFigure = {
  id: 'marquis_de_contades',
  name: 'Marshal Contades',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'One account has him posted along the Weser around Minden. The other has him withdraw across the Weser after the defeat. Both give him command of the French army Prince Ferdinand of Brunswick defeated at Minden on 1 August 1759.',
  bio: {
    primary: 'Marshal Contades commanded the French army that Prince Ferdinand of Brunswick defeated at Minden on 1 August 1759.',
    secondary: 'Marshal Contades commanded the French army at Minden. He had brought that army to the city, and on 1 August 1759 Prince Ferdinand of Brunswick defeated him. One account has him posted along the Weser around Minden before the battle. The other has him reach the Weser, lie at Minden, and, after the defeat, cross the river and withdraw. A town taken in his rear is named once. The life they share is his command of the army Ferdinand beat at Minden.',
    university: 'Contades is the French marshal both accounts set opposite Ferdinand at Minden. One has him halt on the Weser around the city, then lose the battle of 1 August 1759 to an allied army under Ferdinand. The other has him arrive on the Weser by the end of July, threaten Hanover from that position, and withdraw across the river once the day was lost. The threat to Hanover, and the crossing after the battle, are not both required to name his command. Strengths printed for his army do not match and are left out. What the accounts support is that Contades commanded the French army Ferdinand defeated at Minden on 1 August 1759.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Minden', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-minden/', publisher: 'British Battles' },
  ],
};

export const minden1759Place: EraLine = {
  id: 'minden_1759_place',
  name: 'Minden to Kassel',
  from: '1759-08-01',
  to: '1759-08-01',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary:
    'On 1 August 1759 Prince Ferdinand of Brunswick defeated Marshal Contades at Minden, and the French then withdrew to Kassel.',
  waypoints: [
    { name: 'Minden', lat: 52.2881045, lng: 8.9168852 },
    { name: 'Kassel', lat: 51.3157833, lng: 9.4978479 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Minden', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-minden/', publisher: 'British Battles' },
  ],
};

export const minden1759Links: EraLink[] = [
  { lineId: 'minden_1759_place', eventId: 'minden_1759', at: 0 },
  { lineId: 'minden_1759_place', eventId: 'minden_1759', at: 1 },
];

export const prestonpans1745: EraEvent = {
  id: 'prestonpans_1745',
  date: '1745-09-21',
  precision: 'day',
  title: 'Battle of Prestonpans',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Britain', 'Jacobites'],
  figures: ['john_cope'],
  note: 'British Battles marks 21 September 1745 as old style and prints 2 October as the new-style day. The Wikipedia page prints 21 September and does not give 2 October. Lord George Murray is named with Charles on both pages and is not given a separate life here. Troop numbers differ and are not stated. A court-martial that cleared Cope is on the Wikipedia page. A song and a wager are on the British Battles page.',
  mapNote: 'The march runs from Dunbar, where Sir John Cope brought his army by sea, to Prestonpans, where the Jacobites defeated him on 21 September 1745.',
  levels: {
    primary: {
      cause: 'In the Jacobite rising of 1745, Sir John Cope brought the government army in Scotland by sea to Dunbar and came on towards Edinburgh.',
      what: 'On 21 September 1745 Prince Charles Edward Stuart’s army defeated Cope at Prestonpans after a Highland charge.',
      consequence: 'Cope’s force was beaten. Edinburgh Castle stayed in government hands, and the Jacobite rising continued.',
    },
    secondary: {
      cause: 'Charles Edward Stuart entered Edinburgh with the Jacobite army on 17 September 1745, and only the castle remained to the government. Cope, commanding the royal troops in Scotland, put his infantry on ships and set them ashore at Dunbar, where the dragoons joined him. He advanced from that landing towards the capital. The Jacobites stood in the way at Prestonpans.',
      what: 'The battle was fought at Prestonpans on 21 September 1745. Charles led the Jacobites and Cope the government side. Highlanders charged the royal line. Cope’s soldiers lacked experience, and the line gave way under the charge. The government guns were left when their crews ran.',
      consequence: 'The government army lost the field. Charles held Edinburgh while its castle stayed garrisoned against him. A victory over formed troops, rather than a hillside skirmish, made the rising a serious threat to the government in Scotland, and the campaign did not end that afternoon.',
    },
    university: {
      cause: 'The collision belongs to the exiled Stuart prince’s bid for the British throne, not to a roadside quarrel. Clan supporters had occupied the Scottish capital on 17 September 1745, and the fortress above the town remained in government hands. The officer in charge of the small royal contingent tried to return by water: infantry went aboard transports and came ashore at Dunbar, where horsemen who had already fallen back were waiting. That landing put the two hosts on the road toward a fight.',
      what: 'Fighting opened on 21 September 1745 outside Prestonpans. A marsh lay before the first royal posting, and the Highlanders came through it onto the open flank. They closed at a run, the raw infantry did not hold, and the gunners deserted the pieces. Lord George Murray stood with the Jacobite leaders. Cope was the government general on the ground. The day ended as a Jacobite success there.',
      consequence: 'Nothing in the beaten force restored control of the capital. The prince kept the city, the citadel excepted. Cope reached Berwick after the defeat, without retrieving the town or the campaign. What had begun in the Highlands now stood as a revolt that had overcome a body of troops and still held the Scottish capital, while the fortress above it stayed against him for the rest of the autumn.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Prestonpans', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/jacobite-rebellion/battle-of-prestonpans/', publisher: 'British Battles' },
  ],
  story: {
    cause: "In the Jacobite rising, Cope shipped the government host to Dunbar. He then pushed on toward Edinburgh.",
    what: "Charles Edward Stuart’s host beat Cope at Prestonpans. A Highland rush decided it.",
    consequence: "Cope’s band was whipped. Edinburgh Castle remained with the government. The Jacobite rising went on.",
  },
};

export const johnCope: EraFigure = {
  id: 'john_cope',
  name: 'Sir John Cope',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'One page records a court-martial that cleared him of blame and ended his senior career. The other makes him a figure of ridicule and tells of a wager. Both make him the government commander defeated by Prince Charles at Prestonpans on 21 September 1745.',
  bio: {
    primary: 'Sir John Cope commanded the government army that Prince Charles Edward Stuart defeated at Prestonpans on 21 September 1745.',
    secondary: 'Sir John Cope was the royal commander in Scotland during the Jacobite rising of 1745. He brought his infantry by sea to Dunbar, joined the dragoons, and marched towards Edinburgh. On 21 September 1745 Charles Edward Stuart’s army defeated him at Prestonpans. The Highland charge broke his inexperienced troops. His part in the rising is that command and that defeat.',
    university: 'Cope is the general set over the government’s small force in Scotland when the Stuart prince’s supporters took the field in 1745. He tried to reach the capital by water, landing foot soldiers at Dunbar and picking up horsemen there, then moving inland to the ground at Prestonpans. On 21 September the prince’s Highland rush overran the raw battalions he had brought. Whatever later inquiry said of his conduct, the life these pages support is his command of the army beaten that day.',
  },
  sources: prestonpans1745.sources,
};

export const dunbarPrestonpans1745: EraLine = {
  id: 'dunbar_prestonpans_1745',
  name: 'Dunbar and Prestonpans',
  from: '1745-09',
  to: '1745-09-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In September 1745 Sir John Cope brought his army by sea to Dunbar, and on 21 September the Jacobites defeated him at Prestonpans.',
  waypoints: [
    { name: 'Dunbar', lat: 56.0021385, lng: -2.5158237 },
    { name: 'Prestonpans', lat: 55.9593948, lng: -2.9842401 },
  ],
  sources: prestonpans1745.sources,
};

export const dunbarPrestonpans1745Links: EraLink[] = [
  { lineId: 'dunbar_prestonpans_1745', eventId: 'prestonpans_1745', at: 0 },
  { lineId: 'dunbar_prestonpans_1745', eventId: 'prestonpans_1745', at: 1 },
];

export const rossbach1757: EraEvent = {
  id: 'rossbach_1757',
  date: '1757-11-05',
  precision: 'day',
  title: 'Battle of Rossbach',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'France', 'Holy Roman Empire'],
  figures: ['frederick_ii_prussia', 'prince_de_soubise'],
  note: 'Wikipedia has Frederick leave Leipzig on 30 October toward Lützen. British Battles has him concentrated at Leipzig by 28 October and at Weissenfels on 31 October. Weissenfels is not a shared halt of his own army in the same role, so the line keeps Leipzig and Rossbach. Strengths differ: one page gives 22,000 Prussians against 41,110, and the other splits the allied host into French and imperial totals and gives a Prussian figure of some 25,000 in the narrative. Prince Joseph of Saxe-Hildburghausen is named as the imperial commander beside Soubise and is not given a separate life here.',
  mapNote: 'The march runs from Leipzig, where Frederick gathered the Prussian army in late October 1757, to Rossbach, where he defeated Prince Soubise on 5 November.',
  levels: {
    primary: {
      cause: 'Late in October 1757 Frederick the Great gathered his Prussian army at Leipzig against Prince Soubise and an imperial contingent.',
      what: 'On 5 November 1757 Frederick defeated Soubise at the village of Rossbach in Saxony.',
      consequence: 'The French and imperial army was beaten, and Frederick then took the war on into Silesia.',
    },
    secondary: {
      cause: 'During the Seven Years War a French army under Prince Soubise, with troops of the Holy Roman Empire, stood in Saxony against Prussia. In the closing days of October 1757 Frederick drew the Prussian army together at Leipzig. He led it out from that city before the month ended. By 5 November the Prussians were camped at the village of Rossbach.',
      what: 'The armies fought at Rossbach on 5 November 1757. Frederick commanded the Prussians. Soubise commanded the French, and an imperial force was with them. The Prussian camp lay between that village and Bedra. The Prussian army won the engagement on that ground.',
      consequence: 'Soubise was defeated and his army left the field. Frederick did not linger in Saxony. He marched into Silesia and in December beat the Austrians at Leuthen, so the November victory opened a further campaign rather than closing the year.',
    },
    university: {
      cause: 'Rossbach is a collision of the Seven Years War in the Electorate of Saxony, where a Franco-imperial host had come to threaten Frederick’s kingdom. The king’s answer was to mass his own soldiers at Leipzig during the last week of October 1757 and then to move them. The village he chose for the camp, and for the fight, was Rossbach. An imperial prince marched with the French, but the commander named over the French corps is Soubise.',
      what: 'Daylight on 5 November 1757 found the Prussian camp beside Rossbach, facing Soubise, with Bedra on the other side of the camp. Frederick’s horse and foot, drilled to shift faster than the heavy columns opposite them, swung onto the allied flank and broke it. The allied columns were still forming when the blow landed, and the larger number did not save them. Soubise had the French. The imperial contingent shared the field and shared the defeat.',
      consequence: 'Driving Soubise off did not close Frederick’s year of campaigning. He quit the Saxon village, carried the army into Silesia, and in December won again at Leuthen against the Austrians. The November day had removed the Franco-imperial threat on that road and freed the king to turn east before winter. Rossbach and Leuthen belong to the same season of the Seven Years War, one victory feeding the next.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rossbach', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-rossbach/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Late one October, Frederick massed Prussians at Leipzig. Soubise and an imperial corps were the foe.",
    what: "Frederick beat Soubise at Rossbach in Saxony. The village clash went his way.",
    consequence: "The French and imperial host was whipped. Frederick then carried the struggle into Silesia.",
  },
};

export const frederickIiPrussia: EraFigure = {
  id: 'frederick_ii_prussia',
  name: 'Frederick the Great',
  role: 'king',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'The day he left Leipzig is 30 October on the Wikipedia page and the concentration at Leipzig is dated 28 October on the British Battles page. Both place him at Leipzig before the victory at Rossbach on 5 November 1757, and both send him on to Leuthen in December.',
  story: 'Prussia’s king beat Soubise at Rossbach. The Seven Years War field fell on 5 November 1757.',
  bio: {
    primary: 'Frederick the Great, king of Prussia, defeated Prince Soubise at Rossbach on 5 November 1757.',
    secondary: 'Frederick II of Prussia commanded the Prussian army in the Seven Years War. Late in October 1757 he gathered that army at Leipzig and led it to Rossbach in Saxony. On 5 November he defeated Prince Soubise and the imperial troops with the French. He then marched into Silesia and in December beat the Austrians at Leuthen. His life here is that autumn command.',
    university: 'The king who won at Rossbach is Frederick of Prussia, called Frederick the Great on these pages. He massed his soldiers at Leipzig in the last days of October 1757, moved them to the Saxon village of Rossbach, and on 5 November broke the French army of Soubise and the imperial contingent beside it. A larger allied host did not save Soubise. Frederick left the field for Silesia rather than rest on the victory, and December added Leuthen to the same season of command.',
  },
  sources: rossbach1757.sources,
};

export const princeDeSoubise: EraFigure = {
  id: 'prince_de_soubise',
  name: 'Prince Soubise',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Charles, the Prince Soubise, commanding the French, with the Prince of Saxe-Hildburghausen over the imperial troops. British Battles has him commanding the joint army, and names Prince Joseph over the Reichsarmee. The life keeps the shared part: he commanded the French at Rossbach on 5 November 1757 and was defeated.',
  bio: {
    primary: 'Prince Soubise commanded the French army that Frederick the Great defeated at Rossbach on 5 November 1757.',
    secondary: 'Prince Soubise led the French in Saxony during the Seven Years War, with an imperial contingent alongside. Frederick the Great came against him from Leipzig and fought him at Rossbach. On 5 November 1757 the Prussians defeated that army. Soubise left the field with the beaten host. The life is his command of the French at that defeat.',
    university: 'Soubise is the French prince set opposite Frederick at Rossbach. An imperial corps shared the allied order of battle under its own commander. Soubise’s part is command of the French on 5 November 1757, on the ground at Rossbach, and the defeat Frederick inflicted there. He left with the broken host. Court favour and the quality of his regiments stay out of the life, which keeps the command and the loss.',
  },
  sources: rossbach1757.sources,
};

export const leipzigRossbach1757: EraLine = {
  id: 'leipzig_rossbach_1757',
  name: 'Leipzig and Rossbach',
  from: '1757-10',
  to: '1757-11-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'Prussia',
  summary: 'Late in October 1757 Frederick the Great gathered his army at Leipzig, and on 5 November he defeated Prince Soubise at Rossbach.',
  waypoints: [
    { name: 'Leipzig', lat: 51.3406321, lng: 12.3747329 },
    { name: 'Rossbach', lat: 51.2607, lng: 11.892161 },
  ],
  sources: rossbach1757.sources,
};

export const leipzigRossbach1757Links: EraLink[] = [
  { lineId: 'leipzig_rossbach_1757', eventId: 'rossbach_1757', at: 0 },
  { lineId: 'leipzig_rossbach_1757', eventId: 'rossbach_1757', at: 1 },
];

export const leuthen1757: EraEvent = {
  id: 'leuthen_1757',
  date: '1757-12-05',
  precision: 'day',
  title: 'Battle of Leuthen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'Austria'],
  figures: ['charles_of_lorraine'],
  note: 'Wikipedia writes Leuthen, now Lutynia, northwest of Breslau, now Wrocław. The OME-Lexikon of the University of Oldenburg gives the German name Leuthen and the Polish official name Lutynia, and places the village in the Lower Silesian Voivodeship. British Battles writes Leuthen in central Silesia and does not give a modern name. One page writes Borne and the other Borna for the village passed on the way in. Breslau’s surrender is dated 19–20 December on the Wikipedia page and 21 December on the British Battles page. Count Daun is named beside Prince Charles on the Wikipedia page only.',
  mapNote: 'Leuthen, in Silesia, is the town where Frederick defeated Prince Charles of Lorraine on 5 December 1757.',
  levels: {
    primary: {
      cause: 'In December 1757 Frederick the Great marched into Silesia against an Austrian army under Prince Charles of Lorraine.',
      what: 'On 5 December 1757 Frederick defeated Prince Charles at Leuthen by an oblique attack on the Austrian flank.',
      consequence: 'The Austrian army was beaten, and Breslau, which Prince Charles had held, surrendered afterwards.',
    },
    secondary: {
      cause: 'Prince Charles of Lorraine commanded the Austrians in Silesia, and Breslau was in their hands. Frederick, coming from the victory at Rossbach, brought the Prussian army east to meet him. Prince Charles stood in the open with Leuthen in his line, near that city, and waited for the Prussian approach.',
      what: 'They fought on 5 December 1757 in and around Leuthen. Frederick hid the weight of his march and struck the Austrian flank in oblique order. Prince Charles’s line, stretched across the plain, did not turn in time. The Prussians broke the Austrian army on that ground.',
      consequence: 'Prince Charles lost the field and fell back from Leuthen. Breslau surrendered to Frederick later in December. The Austrian army did not take the city back in this campaign, and the defeat cost Prince Charles the command he had held over it.',
    },
    university: {
      cause: 'Leuthen closes Frederick’s fighting year in the Seven Years War, after Rossbach had already scattered a Franco-imperial army. The opponent in Silesia was Prince Charles of Lorraine, brother-in-law of the Empress Maria Theresa, with Breslau under Austrian occupation. Frederick came east with the Prussian army. Prince Charles arrayed a long front on the open ground near that city, and Leuthen itself stood in the position he chose.',
      what: 'On 5 December 1757 the king used the oblique attack his infantry had drilled: a showing toward one wing, then the real blow against the Austrian left. Low rises hid the columns until they were past that flank, and Prince Charles was slow to see where the weight lay. Once the Prussian foot reached the village, the extended Austrian order came apart under the pressure.',
      consequence: 'Rout of the Austrian host is the military end of the day. Breslau, the Silesian capital they had taken, was given up before December ended. Prince Charles did not remain the army’s commander after this defeat. Frederick’s hold on Silesia was the stake the victory secured, and the Austrian field army drew off rather than stand for another battle before the month closed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leuthen', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-leuthen/', publisher: 'British Battles' },
    { url: 'https://ome-lexikon.uni-oldenburg.de/en/places/leuthen-lutynia', publisher: 'OME-Lexikon' },
  ],
  story: {
    cause: "That December Frederick tramped into Silesia. Prince Charles of Lorraine waited there with Austrians.",
    what: "Frederick beat Prince Charles at Leuthen. He used a sideways blow on the Austrian wing.",
    consequence: "The Austrian host was whipped. Breslau, gripped by Prince Charles, yielded soon after.",
  },
};

export const charlesOfLorraine: EraFigure = {
  id: 'charles_of_lorraine',
  name: 'Prince Charles of Lorraine',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia names Count Daun beside him at Leuthen. British Battles gives him the Austrian command and calls him brother-in-law of Maria Theresa. Both say he commanded the army Frederick defeated on 5 December 1757, and that he did not keep that command afterwards.',
  bio: {
    primary: 'Prince Charles of Lorraine commanded the Austrian army that Frederick the Great defeated at Leuthen on 5 December 1757.',
    secondary: 'Prince Charles of Lorraine led the Austrians in Silesia in December 1757, with Breslau in their possession. He drew the army up at Leuthen to meet Frederick the Great. On 5 December Frederick’s oblique attack broke that line. Breslau was given up afterwards, and Prince Charles did not remain the commander of the army. His life here is that command and that defeat.',
    university: 'The Austrian commander at Leuthen is Prince Charles of Lorraine, brother-in-law of the Empress Maria Theresa. He held Breslau and set a long front on the open ground, the village of Leuthen in the position, against Frederick’s Prussians. On 5 December 1757 the oblique blow on his flank ruined the army. After the defeat he ceased to command that field army. The life is his command in Silesia and the loss at Leuthen.',
  },
  sources: leuthen1757.sources,
};

export const kolin1757: EraEvent = {
  id: 'kolin_1757',
  date: '1757-06-18',
  precision: 'day',
  title: 'Battle of Kolín',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'Austria'],
  figures: ['frederick_ii_prussia', 'marshal_daun'],
  note: 'Wikipedia dates the king’s departure from the siege to 13 June. British Battles does not print that day, so the line carries the month. Strengths differ and are not stated. Wikipedia adds a planned march on Vienna. British Battles dates the abandonment of the siege to 20 June and a withdrawal into northern Bohemia.',
  mapNote: 'The march runs from Prague, where Frederick was besieging the city, to Kolín in central Bohemia, where Marshal Daun defeated him on 18 June 1757.',
  levels: {
    primary: {
      cause: 'Frederick the Great was besieging Prague when Marshal Daun brought an Austrian army through central Bohemia to relieve the city.',
      what: 'On 18 June 1757 Daun defeated Frederick at Kolín after the king moved east from that siege to meet the Austrian army.',
      consequence: 'The Austrians won the field at Kolín, and Frederick abandoned the siege of Prague he had opened in May.',
    },
    secondary: {
      cause: 'In the Seven Years War Frederick II of Prussia beat an Austrian army at Prague on 6 May 1757 and settled down to besiege the city. Field Marshal Daun then advanced from eastern Bohemia with a second Austrian army, aiming to raise the siege. Frederick left troops before the walls and took the rest east toward Kolín, the Elbe-side town in central Bohemia, to fight Daun before help could reach the garrison.',
      what: 'The collision came at Kolín on 18 June 1757. Frederick commanded the Prussians he had brought from the siege. Daun commanded the Austrians who had taken position by the town. The king’s attack failed, and the Austrian army won the day on that ground in central Bohemia.',
      consequence: 'Defeat at Kolín ended the siege. Frederick abandoned Prague, which he had been trying to take since the May battle, and the Austrian army remained in possession of the city. The summer campaign in Bohemia turned against the Prussians who had opened it with a victory outside the capital.',
    },
    university: {
      cause: 'Prague’s fall was the prize of the Bohemian campaign in 1757. After beating Charles of Lorraine there on 6 May, the Prussian king invested the city and waited for hunger or a breach to finish the work. Vienna answered by sending Marshal Daun up from the eastern districts with a fresh host, large enough to make a double duty impossible: Frederick could not keep a ring around the capital and also hold off a relieving column. He chose to go and meet that column, leaving a detachment on the siege lines.',
      what: 'Kolín, east of the capital on the Elbe side of central Bohemia, is where the two hosts met on 18 June 1757. The king led the Prussian wing of the march in person. Daun had already posted the Austrians on the hills by the town and received the attack. What had been planned as a blow against an exposed flank became a costly frontal fight, and the Austrian line held through the afternoon.',
      consequence: 'The siege could not survive a beaten field army. Frederick quit Prague, and with that decision the road onward that the May success had seemed to open was closed for the year. Daun’s Austrians kept the Bohemian capital. The king who had not yet been stopped in this war left the theatre he had entered in the spring, and the empire’s army in Bohemia was no longer the one being hunted.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kolin', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-kolin/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Frederick was pinning Prague down. Daun led Austrians across central Bohemia to save it.",
    what: "Daun beat Frederick at Kolin. The king had shifted east off the Prague blockade.",
    consequence: "The Austrians were victorious at Kolin. Frederick quit the Prague blockade begun that spring.",
  },
};

export const marshalDaun: EraFigure = {
  id: 'marshal_daun',
  name: 'Marshal Daun',
  role: 'commander',
  country: 'Austria',
  allegiance: 'Austria',
  note: 'Wikipedia gives Leopold Josef Graf Daun, lieutenant field marshal. British Battles calls him Field Marshal Daun and Marshal Daun. Both give him command of the Austrian army that defeated Frederick at Kolín on 18 June 1757. He also commanded the Austrians at Hochkirch in October 1758, which is a later battle and not part of this life’s sources.',
  bio: {
    primary: 'Marshal Daun commanded the Austrian army that defeated Frederick the Great at Kolín on 18 June 1757.',
    secondary: 'Marshal Daun led the Austrian army sent to relieve Prague in June 1757, while Frederick the Great besieged the city after his victory there on 6 May. Frederick came east from the siege to meet him. On 18 June Daun’s army defeated the Prussians at Kolín in central Bohemia. Frederick then abandoned the siege. The life is that command and that victory.',
    university: 'Daun is the Austrian marshal set to save Prague in the summer of 1757. The Prussian king had beaten Charles of Lorraine on 6 May and closed a ring around the city. Daun brought a second host out of eastern Bohemia, posted it by Kolín, and on 18 June received Frederick’s attack and broke it. The siege was given up afterwards. His command of the army that stopped the king outside Prague is the deed this life keeps.',
  },
  sources: kolin1757.sources,
};

export const pragueKolin1757: EraLine = {
  id: 'prague_kolin_1757',
  name: 'Prague and Kolín',
  from: '1757-06',
  to: '1757-06-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'Prussia',
  summary: 'In June 1757 Frederick the Great left the siege of Prague and marched east, and on 18 June Marshal Daun defeated him at Kolín.',
  waypoints: [
    { name: 'Prague', lat: 50.0874654, lng: 14.4212535 },
    { name: 'Kolín', lat: 50.0288894, lng: 15.2011571 },
  ],
  sources: kolin1757.sources,
};

export const pragueKolin1757Links: EraLink[] = [
  { lineId: 'prague_kolin_1757', eventId: 'kolin_1757', at: 0 },
  { lineId: 'prague_kolin_1757', eventId: 'kolin_1757', at: 1 },
];

export const hochkirch1758: EraEvent = {
  id: 'hochkirch_1758',
  date: '1758-10-14',
  precision: 'day',
  title: 'Battle of Hochkirch',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'Austria'],
  figures: ['frederick_ii_prussia', 'marshal_daun'],
  note: 'Wikipedia names Leopold Josef Graf Daun and prints 80,000 Austrians against 30,000 to 36,000 Prussians. British Battles calls him Marshal Daun and splits the armies into infantry and cavalry totals that do not match those figures. The assault is pre-dawn on the Wikipedia page and timed for five in the morning on the British Battles page. Bautzen is a supply town in one and a distance marker in the other, so it is not a stage of the march.',
  mapNote: 'Hochkirch, the Saxon village where Marshal Daun’s Austrians surprised Frederick the Great’s camp on 14 October 1758.',
  levels: {
    primary: {
      cause: 'In October 1758 Frederick the Great had camped his Prussian army at the Saxon village of Hochkirch, with Marshal Daun’s Austrians close by.',
      what: 'On 14 October 1758 Daun’s army struck the Prussian camp at dawn and defeated Frederick at Hochkirch.',
      consequence: 'The Prussians were driven out of their camp, and Frederick lost the field at Hochkirch to Daun.',
    },
    secondary: {
      cause: 'During the Seven Years War in Saxony, Frederick II of Prussia brought his army to the village of Hochkirch and camped there while he waited on the next move into Silesia. Marshal Daun lay near him with the Austrian army. Frederick did not expect the usually cautious marshal to attack the camp he had chosen.',
      what: 'Before daylight on 14 October 1758 the Austrians fell on the Prussian camp at Hochkirch. Daun led the assault. Fog covered the ground as the attack came in. Frederick’s army was surprised in its tents and beaten. The fighting wrecked the camp the king had occupied.',
      consequence: 'Frederick’s force was pushed off the ground at Hochkirch. The Austrian surprise had done what a set-piece battle in the open might not have done against his infantry. Daun did not turn the morning’s success into the destruction of the whole Prussian army, which got away from the village.',
    },
    university: {
      cause: 'Saxony in the autumn of 1758 had become a waiting game between a Prussian king who wanted to draw the Austrians into a fight on his own terms and a marshal who usually refused that invitation. Frederick planted his soldiers at Hochkirch, a village with a new church, and treated Daun’s nearness as a reason to stay rather than as a reason to dig in. The camp stretched away from the houses. Advice from his own officers that the marshal might finally strike was set aside.',
      what: 'The blow came in the dark of 14 October 1758. Austrian columns left their own fires burning, used the fog, and arrived on the Prussian right and the batteries by the village. Daun himself was with the main body. Men who were still in camp had to form under musketry. By the time the sun was up the position around the church was lost and the king’s guns with it.',
      consequence: 'Hochkirch was a defeat of the camp, not the end of the Saxon campaign. The beaten regiments left the village. Daun, having achieved the surprise, did not catch the retreating columns and finish them. Frederick joined another corps and was still in the field when winter came. The morning belongs to the marshal who had been thought too slow to try it. The Austrians held the ground the Prussian camp had occupied.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hochkirch', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-hochkirch/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Frederick had pitched his tents at the Saxon hamlet of Hochkirch. Daun’s Austrians lay nearby.",
    what: "At first light Daun’s host hit those tents. Frederick was beaten at Hochkirch.",
    consequence: "The Prussians were pushed from their tents. Frederick yielded the Hochkirch ground to Daun.",
  },
};

export const hochkirch1758Place: EraLine = {
  id: 'hochkirch_1758_place',
  name: 'Hochkirch and Bautzen',
  from: '1758-10-14',
  to: '1758-10-14',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Austria',
  summary: 'On 14 October 1758 Marshal Daun’s Austrians surprised Frederick the Great’s camp at Hochkirch, east of Bautzen, and defeated him.',
  waypoints: [
    { name: 'Hochkirch', lat: 51.1490082, lng: 14.5689564 },
    { name: 'Bautzen', lat: 51.1809132, lng: 14.4276003 },
  ],
  sources: hochkirch1758.sources,
};

export const hochkirch1758Links: EraLink[] = [
  { lineId: 'hochkirch_1758_place', eventId: 'hochkirch_1758', at: 0 },
  { lineId: 'hochkirch_1758_place', eventId: 'hochkirch_1758', at: 1 },
];

export const warburg1760: EraEvent = {
  id: 'warburg_1760',
  date: '1760-07-31',
  precision: 'day',
  title: 'Battle of Warburg',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Britain', 'Hanover', 'France'],
  figures: ['ferdinand_of_brunswick', 'chevalier_du_muy'],
  note: 'Wikipedia styles the French commander Louis de Muy. British Battles styles him Lieutenant General Le Chevalier du Muy. The Marquess of Granby led the British cavalry and is not given a separate life here. Strengths differ and are not stated. Wikipedia adds that the allies blocked a crossing of the Diemel and later lost Kassel. Those sequels are not on the British Battles page of the day’s fight.',
  mapNote: 'Warburg, in north-west Germany, where Prince Ferdinand of Brunswick’s allied army defeated du Muy’s French on 31 July 1760.',
  levels: {
    primary: {
      cause: 'In the Seven Years War Prince Ferdinand of Brunswick led British and Hanoverian troops in north-west Germany against a French army under du Muy.',
      what: 'On 31 July 1760 Ferdinand’s army defeated du Muy at Warburg, and the Marquess of Granby’s cavalry charged with the attack.',
      consequence: 'The French were beaten at Warburg. Ferdinand’s allied force held the field in north-west Germany.',
    },
    secondary: {
      cause: 'Prince Ferdinand of Brunswick commanded the allied army in north-west Germany in the summer of 1760, with British regiments beside Hanoverian and other German troops. Opposite him the French were led by du Muy. The campaign had pushed Ferdinand’s people into that corner of Germany, and Warburg lay on the ground where the two forces could meet.',
      what: 'They fought at Warburg on 31 July 1760. Ferdinand directed the allied side. Du Muy commanded the French. The Marquess of Granby took the British cavalry into the charge and became the figure the day is remembered for, hat and wig lost as he rode. The allied army won the engagement.',
      consequence: 'Du Muy’s French left the field at Warburg. The victory belonged to Ferdinand’s mixed force of British and German troops, not to a siege or a river crossing fought out in the reports of the battle itself. Granby’s charge was the stroke that carried the allied horse into the French.',
    },
    university: {
      cause: 'Western Germany in 1760 was the theatre where a French host and an allied army of Hanoverians, Hessians and British regiments manoeuvred for the roads toward the Weser. Prince Ferdinand of Brunswick held the allied command. The French detachment he met in July stood under du Muy. Warburg, in the north-west of that country, was the town where their courses crossed. British horse rode with the Hanoverian regiments in Ferdinand’s army.',
      what: '31 July 1760 is the day. Ferdinand’s infantry and horse, Granby at the head of the British cavalry, closed on du Muy’s line at the town. The charge became the picture of the battle: Granby rode so hard that hat and wig went, and the French could not keep their order under it. Allied victory closed the day, Granby’s horsemen beating the French body on that ground.',
      consequence: 'Warburg did not decide the whole western campaign, but it stopped du Muy on that day. Ferdinand remained the allied commander in the field. The French loss was the detachment that had come against him, not the distant army of Broglie in its entirety. What the town marks is a cavalry victory inside a war of marches across north-west Germany. Granby’s horsemen were the arm that broke the French line.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Warburg', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-warburg/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Ferdinand of Brunswick headed British and Hanoverian fighters. They faced du Muy’s French in the Seven Years War.",
    what: "Ferdinand’s host beat du Muy at Warburg. Granby’s riders thundered in with the blow.",
    consequence: "The French were whipped at Warburg. Ferdinand’s mixed band stayed masters of northwest Germany.",
  },
};

export const chevalierDuMuy: EraFigure = {
  id: 'chevalier_du_muy',
  name: 'du Muy',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia gives Louis de Muy, from the longer name Louis Nicolas Victor de Félix d’Ollières. British Battles gives Lieutenant General Le Chevalier du Muy. Both make him the French commander defeated by Prince Ferdinand at Warburg on 31 July 1760. Granby led the cavalry and is not this life.',
  bio: {
    primary: 'Du Muy commanded the French army that Prince Ferdinand of Brunswick defeated at Warburg on 31 July 1760.',
    secondary: 'Du Muy was the French general opposite Prince Ferdinand of Brunswick in north-west Germany in the summer of 1760. On 31 July the allied army, British cavalry among it, fought his troops at Warburg. Ferdinand’s side won. Du Muy left the field with the beaten French. The life is his command of that army and the defeat at the town.',
    university: 'The officer set over the French corps at this German town is du Muy. Midsummer 1760 brought him against the Hanoverian prince who directed the mixed allied host, and the British horse under Granby rode into his order of battle. That charge shattered the line he had drawn up. He quit the ground with the men who could still march. What remains of him here is the lost command on that July afternoon outside Warburg.',
  },
  sources: warburg1760.sources,
};

export const warburg1760Place: EraLine = {
  id: 'warburg_1760_place',
  name: 'Kassel to Warburg',
  from: '1760-07-31',
  to: '1760-07-31',
  domain: 'land',
  routeKind: 'march',
  mover: 'Hanover',
  summary: 'Ferdinand’s allied army held Kassel as its main base, and on 31 July 1760 it defeated du Muy’s French at Warburg.',
  waypoints: [
    { name: 'Kassel', lat: 51.3157833, lng: 9.4978479 },
    { name: 'Warburg', lat: 51.4886533, lng: 9.1488385 },
  ],
  sources: warburg1760.sources,
};

export const warburg1760Links: EraLink[] = [
  { lineId: 'warburg_1760_place', eventId: 'warburg_1760', at: 0 },
  { lineId: 'warburg_1760_place', eventId: 'warburg_1760', at: 1 },
];

export const edgehill1642: EraEvent = {
  id: 'edgehill_1642',
  date: '1642-10-23',
  precision: 'day',
  title: 'Battle of Edgehill',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_essex', 'charles_i'],
  note: 'Wikipedia places the battle near Edge Hill and Kineton in southern Warwickshire. British Battles places it at Kineton, near Banbury, and calls the county Oxfordshire. Both have the royalist army leave Edgehill for the ground by Radway. Wikipedia calls the result inconclusive. British Battles reports a contemporary view that the day was a royalist victory, while also saying both sides remained on the ground.',
  mapNote: 'The royalist army came down from Edgehill and formed by Radway, where it met the Earl of Essex’s army on 23 October 1642.',
  levels: {
    primary: {
      cause: 'In the English Civil War, King Charles I’s royalists and Parliament’s army under the Earl of Essex closed on one another near Banbury.',
      what: 'On 23 October 1642 the royalist army came down from Edgehill and fought Essex’s soldiers on the ground by Radway.',
      consequence: 'Both armies were still on that ground when the day ended. Essex’s men had not been scattered, and the king’s army had not been driven off.',
    },
    secondary: {
      cause: 'The first autumn of the English Civil War put King Charles I at the head of a royalist host and the Earl of Essex at the head of Parliament’s field army. Those columns drew into one district in October 1642. The royalists occupied Edgehill. Essex halted nearer Kineton, with the village of Radway on the slope between the ridge and his own line. Their meeting was the business of 23 October.',
      what: 'The royalists left the ridge and formed on the north-west side of Radway, facing Essex. That engagement is the Battle of Edgehill, fought on 23 October 1642. Essex directed Parliament’s regiments. Charles I was with the royalist side that had come down the slope. The clash was fought beside Radway rather than inside a walled town.',
      consequence: 'Night left both forces in being. Parliament’s regiments under Essex were still a formed army, and the royalist host was still on the scene. Edgehill did not finish the civil war in an afternoon. Each side could move again after the clash by Radway.',
    },
    university: {
      cause: 'Charles I spent that autumn seeking a decision against the army raised for the Commons. Command of the parliamentary troops sat with Essex. Orders for the royalist side were to gather along the escarpment. Below it, toward Kineton, stood Essex’s men. Radway, a small village on that face of the hill, was where the two bodies would meet. The approach was a meeting of field armies, not the investment of a fortress.',
      what: 'The descent from the escarpment began after midday on 23 October 1642. Royalist foot and horse formed facing Essex, on the side of Radway that looks toward Kineton. Essex had drawn his line part of the way up from the village where his people had halted. The king was present with his followers and Essex with his. Edgehill is the ridge they left. Radway is the village beside the ground on which they fought.',
      consequence: 'When the firing stopped, neither commander had lost his force as a body. Essex could still shift his men, and the king could still shift his. The war between Crown and Commons did not close on that slope. Later weeks carried both hosts away from the village, which is a sequel. The result of the day is that the clash left two armies standing. Neither banner was hauled down for good.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Edgehill', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/the-battle-of-edgehill/', publisher: 'British Battles' },
  ],
  story: {
    cause: "England plunged into civil war in 1642. Rival forces led by Charles and Essex approached Banbury.",
    what: "Royalist troops charged down Edgehill toward Radway. Both sides fought fiercely on 23 October 1642.",
    consequence: "Nightfall left neither side victorious. Both armies stayed camped near Radway without breaking.",
  },
};

export const earlOfEssex: EraFigure = {
  id: 'earl_of_essex',
  name: 'Earl of Essex',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and British Battles both give him command of Parliament’s army at Edgehill on 23 October 1642. British Battles also calls him Parliament’s captain general. He commanded again at Newbury on 20 September 1643, which is a later battle and not part of this life’s sources.',
  bio: {
    primary: 'The Earl of Essex commanded Parliament’s army that fought King Charles I’s royalists at Edgehill on 23 October 1642.',
    secondary: 'The Earl of Essex was the general set over Parliament’s field army in the first autumn of the English Civil War. On 23 October 1642 he commanded the troops who met Charles I’s royalists when they came down from Edgehill and formed by Radway. The life is that command on the day of the battle.',
    university: 'Essex is the parliamentary commander opposite Charles I at the first great battle of the civil war. His army stood below the escarpment while the royalists came down from Edgehill onto the ground by Radway. He was there in person on 23 October 1642, and his force was still a body when the firing ended. What this life keeps is that day’s command, not a later campaign.',
  },
  sources: edgehill1642.sources,
};

export const edgehillRadway1642: EraLine = {
  id: 'edgehill_radway_1642',
  name: 'Edgehill and Radway',
  from: '1642-10-23',
  to: '1642-10-23',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 23 October 1642 the royalist army came down from Edgehill and formed by Radway to fight the Earl of Essex.',
  waypoints: [
    { name: 'Edgehill', lat: 52.1228634, lng: -1.4553162 },
    { name: 'Radway', lat: 52.1310726, lng: -1.4589144 },
  ],
  sources: edgehill1642.sources,
};

export const edgehillRadway1642Links: EraLink[] = [
  { lineId: 'edgehill_radway_1642', eventId: 'edgehill_1642', at: 0 },
  { lineId: 'edgehill_radway_1642', eventId: 'edgehill_1642', at: 1 },
];

export const newbury1643: EraEvent = {
  id: 'newbury_1643',
  date: '1643-09-20',
  precision: 'day',
  title: 'First Battle of Newbury',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_essex', 'charles_i'],
  note: 'British Battles heads the day as inconclusive, and adds that the royalists left during the night and that Essex went on towards London the next day. Wikipedia records a parliamentary victory at Newbury in Berkshire on 20 September 1643 and names Charles I and the Earl of Essex among the commanders. Essex had relieved Gloucester and was marching back when the king caught him at Newbury. London, beyond that fight, is not on the march.',
  mapNote: 'After relieving Gloucester, the Earl of Essex marched back towards London, and on 20 September 1643 King Charles I fought him at Newbury.',
  levels: {
    primary: {
      cause: 'A year after Edgehill, the Earl of Essex still commanded Parliament’s army and King Charles I still commanded the royalists.',
      what: 'On 20 September 1643 those armies fought at Newbury in Berkshire, Essex on Parliament’s side and Charles on the royalist side.',
      consequence: 'The royalists did not defeat the army Essex commanded. The day at Newbury went to Parliament.',
    },
    secondary: {
      cause: 'The English Civil War was still open in September 1643. The Earl of Essex remained the general of Parliament’s army in the field. King Charles I remained the leader of the royalist forces. Their courses met at Newbury, a town in Berkshire, rather than at a fortress they were both besieging.',
      what: 'The engagement called the First Battle of Newbury was fought on 20 September 1643. Essex led the parliamentary troops into it. Charles led the royalists. The place given for the fight is Newbury in Berkshire. It was a battle of those two armies at that town, on that September day.',
      consequence: 'The result was a parliamentary victory. Charles’s royalists failed to beat the force Essex had brought to Newbury. The town marks that success for Parliament and that failure for the royalist army which had tried to stop it. Essex kept command of the men who had stood there.',
    },
    university: {
      cause: 'By the second autumn of the war between Crown and Commons, Essex was still the officer over the parliamentary host and Charles was still the sovereign with the royalist one. Neither command had been replaced. The place where those hosts crossed was Newbury, in the county of Berkshire, not a river crossing or a castle under siege. September 1643 is the month in which that crossing became a battle.',
      what: '20 September 1643 is the date of the First Battle of Newbury. Essex stood with the troops of the Commons. The king stood with the royalist troops. The fight was at that Berkshire town. The action is the collision of those two commands there, on the September day named above. The sovereign and the parliamentary general were the two heads present, and the calendar day is the twentieth of that month in 1643.',
      consequence: 'Victory belonged to the parliamentary side. The royalist effort to break Essex’s host failed. Newbury is remembered for that outcome: Essex’s army remained the one that had won, and the king’s men were the ones who had not carried the day. The wider war continued, but this day’s decision was the parliamentary success. That Berkshire town marks the success, and the royalist blow failed to scatter the host Essex led.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/First_Battle_of_Newbury', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/first-battle-of-newbury/', publisher: 'British Battles' },
  ],
  story: {
    cause: "A year past Edgehill, Essex still led Parliament’s host. King Charles still headed his own camp.",
    what: "The hosts clashed at Newbury in Berkshire. Essex stood for Parliament and Charles for the king.",
    consequence: "Charles’s men did not beat the host Essex led. Newbury’s day belonged to Parliament.",
  },
};

export const newbury1643Place: EraLine = {
  id: 'gloucester_newbury_1643',
  name: 'Gloucester to Newbury',
  from: '1643-09',
  to: '1643-09-20',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'After relieving Gloucester, the Earl of Essex marched back towards London, and on 20 September 1643 King Charles I fought him at Newbury.',
  waypoints: [
    { name: 'Gloucester', lat: 51.8653705, lng: -2.2458192 },
    { name: 'Newbury', lat: 51.4020243, lng: -1.3242212 },
  ],
  sources: newbury1643.sources,
};

export const newbury1643Links: EraLink[] = [
  { lineId: 'gloucester_newbury_1643', eventId: 'newbury_1643', at: 0 },
  { lineId: 'gloucester_newbury_1643', eventId: 'newbury_1643', at: 1 },
];

export const torgau1760: EraEvent = {
  id: 'torgau_1760',
  date: '1760-11-03',
  precision: 'day',
  title: 'Battle of Torgau',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'Austria'],
  figures: ['frederick_ii_prussia', 'marshal_daun'],
  note: 'Wikipedia dates a costly Prussian victory on 3 November 1760 and places Daun on the Süptitzer Höhen just west of Torgau. British Battles dates the same day, calls the win Prussian with very heavy losses, and describes the attack to the west of the village of Süptitz. Wikipedia adds that Daun still held Dresden afterwards. Strengths are not stated, because the two pages do not print the same totals.',
  mapNote: 'Süptitz and Torgau mark the ground where Frederick attacked Daun’s Austrians on 3 November 1760.',
  levels: {
    primary: {
      cause: 'Late in the Seven Years War, Frederick the Great led a Prussian army against Marshal Daun’s Austrians in Saxony.',
      what: 'On 3 November 1760 Frederick attacked the Austrian position at Süptitz, just west of Torgau, and the Prussians won the fight.',
      consequence: 'The Prussian win at Torgau was paid for in heavy losses. Daun’s army was beaten on that day.',
    },
    secondary: {
      cause: 'The Seven Years War was still being fought in Saxony in the autumn of 1760. Frederick II of Prussia brought his army against the Austrians commanded by Marshal Daun. Daun had chosen ground just west of the town of Torgau, at the village of Süptitz. That choice set the place of the battle.',
      what: 'The Battle of Torgau was fought on 3 November 1760. Frederick led the Prussian attack. Daun commanded the Austrian army on the heights by Süptitz. The fighting belonged to that village and to the town immediately east of it. The Prussian army won the engagement.',
      consequence: 'Victory went to Frederick, and it was not a cheap one. The losses on the Prussian side were heavy even though Daun had been defeated. Torgau and Süptitz mark a beaten Austrian position and a Prussian success bought at a high price in men.',
    },
    university: {
      cause: 'Saxony in the last years of this war was a theatre of marches between a Prussian king and an Austrian marshal who rarely offered battle on the king’s terms. In November 1760 Daun did stand. He posted his host on the high ground west of Torgau, at Süptitz, with the Elbe town behind that village. Frederick came against that post rather than against a distant fortress.',
      what: '3 November 1760 is the day of the attack. Frederick’s columns struck the position Daun had taken. The village of Süptitz is where the assault was pressed, immediately west of Torgau. Daun’s Austrians received it. The king’s men carried the decision. The action is that assault and that result, not a siege of the town itself. Daun’s choice of ground, and the king’s decision to strike it, are the whole of the day’s movement.',
      consequence: 'Prussia held the advantage when the day closed, and the price was severe. Daun’s army had lost the position it had chosen. Frederick’s success did not erase a very great cost in dead and wounded. What Süptitz records is a hard-won beating of the Austrian marshal, not an easy parade into the town. The marshal left the heights he had chosen, and the king’s men paid dearly for taking them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Torgau', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/the-battle-of-torgau/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Frederick headed his fighters in Saxony near that long war’s close. Daun’s Austrians stood as the foe.",
    what: "Frederick hit the Austrian line westward of Torgau. His fighters carried the struggle.",
    consequence: "Torgau’s success cost Frederick dearly. Daun’s host was whipped on the spot.",
  },
};

export const torgau1760Place: EraLine = {
  id: 'torgau_1760_place',
  name: 'Süptitz and Torgau',
  from: '1760-11-03',
  to: '1760-11-03',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia',
  summary: 'On 3 November 1760 Frederick attacked Daun’s Austrians at Süptitz, the village just west of Torgau.',
  waypoints: [
    { name: 'Süptitz', lat: 51.5666504, lng: 12.9186912 },
    { name: 'Torgau', lat: 51.5383243, lng: 12.9934474 },
  ],
  sources: torgau1760.sources,
};

export const torgau1760Links: EraLink[] = [
  { lineId: 'torgau_1760_place', eventId: 'torgau_1760', at: 0 },
  { lineId: 'torgau_1760_place', eventId: 'torgau_1760', at: 1 },
];


export const worcester1651: EraEvent = {
  id: 'worcester_1651',
  date: '1651-09-03',
  precision: 'day',
  title: 'Battle of Worcester',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['oliver_cromwell', 'charles_ii', 'david_leslie'],
  note: 'Wikipedia and British Battles both date the battle 3 September 1651 and place it in and around Worcester. Both give Cromwell about 28,000 men and Charles II about 16,000. Wikipedia says Charles escaped capture. British Battles adds a flight towards France. British Battles names Sir David Leslie as commander of the Scottish contingent. Wikipedia calls him the commander of the Scots and says he preferred to fight in Scotland while Charles insisted on England. The casualty totals differ, so none are stated here. Lambert crossed the Severn at Upton and the parliamentary army then advanced on the city. Wikipedia dates that crossing 28 August. British Battles dates Lambert’s arrival the night of 29 August, and calls the town Upton-on-Severn.',
  mapNote: 'Parliamentary troops crossed the Severn at Upton and advanced on Worcester, where Cromwell’s army defeated Charles II on 3 September 1651.',
  levels: {
    primary: {
      cause: 'Charles II led a largely Scottish royalist army into England, and Oliver Cromwell brought a parliamentary army against it.',
      what: 'On 3 September 1651 the armies fought in and around the city of Worcester. Cromwell had about 28,000 men, and Charles about 16,000.',
      consequence: 'Cromwell’s army defeated the royalists and took the city. Charles II escaped, and his campaign in England was over.',
    },
    secondary: {
      cause: 'Charles II entered England in 1651 at the head of a host raised chiefly among Scots. That host remained the smaller one, about 16,000 against the parliamentary numbers under Cromwell. Parliamentary commanders did not wait. Cromwell carried the contest into the west and brought it to a halt at Worcester, on the Severn.',
      what: 'The meeting fell on the third day of September. Defenders occupied Worcester and the ground immediately outside it. The incoming force was the larger, some 28,000 beside some 16,000. Its leader directed the pressure on the town. By the end of the day the smaller body had been beaten, and the town was no longer in royalist hands.',
      consequence: 'The attempt to raise England from that western town had failed. The king got clear of the field, yet the host he had brought south did not survive as an army. Parliamentary regiments remained in possession, and the march out of Scotland had no second chapter.',
    },
    university: {
      cause: 'The 1651 campaign put Charles II on the road into England with men recruited in Scotland. He did not collect a following large enough to match the parliamentary regiments. Cromwell, the senior parliamentary commander then in the field, shifted those regiments westward and compelled a fight before the incomers could grow. Worcester, on the Severn in the west of the country, was where that fight opened. The king stood with the smaller number. Cromwell stood with the larger.',
      what: 'The third of September opened the combat in and about the town. Royalist parties held the city and the ground around it. Parliamentary troops, counted near 28,000 against a royalist return near 16,000, were handled by Cromwell in person, while the king stayed with the lesser number. The pressure fell on Worcester itself. When the day closed, the lesser number had lost the place, and the town was no longer a royalist post.',
      consequence: 'Worcester passed to the parliamentary army. The king slipped away, so Charles himself was not taken, but the armed following that had carried him into England ceased to be a force in the field. Cromwell kept the town his regiments had attacked. The march which had left Scotland ended in that loss of the city, with the leader alive and his men no longer an army.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Worcester', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-worcester/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Charles II guided a mostly Scottish king’s host into England. Cromwell fetched a Parliament host to oppose it.",
    what: "The hosts clashed inside Worcester and on its outskirts. Cromwell fielded the larger number. Charles fielded fewer.",
    consequence: "Cromwell’s host beat the king’s troopers and seized Worcester. Charles II got away, and his English venture was finished.",
  },
};

export const charlesIi: EraFigure = {
  id: 'charles_ii',
  name: 'Charles II',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and British Battles both give him command of the army of about 16,000 defeated at Worcester on 3 September 1651, and both say he was not captured. British Battles adds that he fled towards France.',
  bio: {
    primary: 'Charles II led the royalist army of about 16,000 that Oliver Cromwell defeated at Worcester on 3 September 1651, and he escaped after the defeat.',
    secondary: 'Charles II was the king at the head of the largely Scottish host which entered England in 1651. On 3 September he stood with that host at Worcester, about 16,000 men against Cromwell’s larger parliamentary force. The city was lost. He himself was not taken. The life is his command of the beaten army and his escape from the city.',
    university: 'The king who carried a Scottish-raised following into England in 1651 is Charles II. Worcester, on 3 September, is where Cromwell’s larger force, about 28,000, broke the smaller one he had brought, about 16,000. He remained with his men through the day and left the city once resistance inside it had fallen. Capture did not follow. What this life keeps is that command, that loss, and his getting clear of Worcester.',
  },
  sources: worcester1651.sources,
};

export const davidLeslie: EraFigure = {
  id: 'david_leslie',
  name: 'David Leslie',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Royalists',
  note: 'British Battles says Sir David Leslie commanded the Scottish contingent at Worcester. Wikipedia calls him the commander of the Scots and says he wanted to fight in Scotland, while Charles insisted on invading England.',
  bio: {
    primary: 'David Leslie commanded the Scottish contingent with Charles II at Worcester, where Cromwell won on 3 September 1651.',
    secondary: 'David Leslie commanded the Scots in the army Charles II led to Worcester. On 3 September 1651 that army was defeated there by Cromwell’s parliamentary force. Leslie’s place was at the head of the Scottish contingent beside the king. The city was lost and the king was not taken. This life is that command on the day the royalist army ceased to hold Worcester.',
    university: 'Leslie is the officer set over the Scots who stood with Charles II in the 1651 campaign. At Worcester on 3 September he was named with that army when Cromwell’s regiments took the city. The day left the force he served beaten, and the king free of capture. This life is his place at the head of those Scots in the city fight, beside the king who led the whole royalist body and then got away.',
  },
  sources: worcester1651.sources,
};

export const worcester1651Place: EraLine = {
  id: 'upton_worcester_1651',
  name: 'Upton to Worcester',
  from: '1651-08',
  to: '1651-09-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'Parliamentary troops crossed the Severn at Upton and advanced on Worcester, where Cromwell’s army defeated Charles II on 3 September 1651.',
  waypoints: [
    { name: 'Upton', lat: 52.0611191, lng: -2.2151396 },
    { name: 'Worcester', lat: 52.1911849, lng: -2.2206585 },
  ],
  sources: worcester1651.sources,
};

export const worcester1651Links: EraLink[] = [
  { lineId: 'upton_worcester_1651', eventId: 'worcester_1651', at: 0 },
  { lineId: 'upton_worcester_1651', eventId: 'worcester_1651', at: 1 },
];

export const falkirk1746: EraEvent = {
  id: 'falkirk_1746',
  date: '1746-01-17',
  precision: 'day',
  title: 'Battle of Falkirk',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Britain', 'Jacobites'],
  figures: ['charles_edward_stuart', 'henry_hawley'],
  note: 'Wikipedia and British Battles both date the battle 17 January 1746 and send Hawley’s army from Edinburgh to Falkirk while the Jacobites besieged Stirling Castle. British Battles marks 17 January as old style and equates it with 28 January new style. Wikipedia calls the result a Jacobite victory. British Battles describes the royal army leaving for Edinburgh. Wikipedia also mentions snow. British Battles mentions heavy rain. The printed strengths differ, so none are stated here.',
  mapNote: 'Hawley’s royal army marched from Edinburgh to Falkirk, and on 17 January 1746 it met Prince Charles’s Jacobites there.',
  levels: {
    primary: {
      cause: 'Jacobites were besieging Stirling Castle, and Henry Hawley marched a royal army north from Edinburgh to relieve it.',
      what: 'On 17 January 1746 Hawley’s men met Prince Charles’s Jacobites at Falkirk, after the march from Edinburgh.',
      consequence: 'Hawley’s army left the moor and went back towards Edinburgh. The Jacobites were not driven off Falkirk.',
    },
    secondary: {
      cause: 'Early in 1746 Prince Charles’s army sat before Stirling Castle. Henry Hawley, commanding the royal troops in Scotland, drew his column out of Edinburgh and took the road towards that siege. Falkirk lay on the approach, and the collision came there rather than under the castle itself. The relief column and the Jacobite host met at the town.',
      what: 'The day was 17 January 1746. Prince Charles was with the Jacobite army. Hawley commanded the royal troops who had come up from Edinburgh. They met on the ground by Falkirk in heavy rain and late in the day. A Jacobite charge broke part of the royal line. Another part kept its order and then stepped back.',
      consequence: 'The royal column left its camp and made for Edinburgh, Hawley with it. Cumberland afterwards took the command Hawley had held. The Jacobites were not driven off the ground by the town, and they did not destroy the column on the road back.',
    },
    university: {
      cause: 'Stirling Castle was under Jacobite siege in the first weeks of 1746, and that siege was the reason a royal column moved at all. Hawley, the officer then set over the government troops in Scotland, left Edinburgh and marched north to raise it. He did not reach the castle. The town where Prince Charles’s army found him was Falkirk, on the way. The battle is that interrupted relief, not an assault on the fortress.',
      what: '17 January 1746 is the day. Charles’s followers and Hawley’s infantry and dragoons met beside Falkirk. Rain and the late hour hampered the royal formation. A Jacobite charge drove part of Hawley’s line. Other royal battalions stood their ground and then retired in order. The fighting was brief. Visibility was poor, and the royal army did not stay on the field. Prince Charles stood with the Jacobite army, and Hawley stood with the royal troops.',
      consequence: 'The royal column set off again for Edinburgh, this time returning rather than advancing. Hawley led that return. Cumberland was soon given the command Hawley left. The Jacobite army did not scatter the retiring column on the road. Falkirk marks a failed relief, and the rising was not finished by the fight at the town. Cumberland took over only after that return to the capital.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Falkirk_Muir', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/jacobite-rebellion/battle-of-falkirk/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Jacobites were ringing Stirling Castle. Hawley tramped a royal host north from Edinburgh to aid it.",
    what: "Hawley’s men bumped into Prince Charles’s Jacobites at Falkirk. The meeting followed the tramp from Edinburgh.",
    consequence: "Hawley’s host quit the moor and turned back toward Edinburgh. The Jacobites were not shoved off Falkirk.",
  },
};

export const henryHawley: EraFigure = {
  id: 'henry_hawley',
  name: 'Henry Hawley',
  role: 'commander',
  country: 'Britain',
  allegiance: 'Britain',
  note: 'Wikipedia and British Battles both give him command of the royal army that marched from Edinburgh and fought at Falkirk on 17 January 1746, then returned towards Edinburgh. British Battles marks that day as old style.',
  bio: {
    primary: 'Henry Hawley led the royal army from Edinburgh to Falkirk and met Prince Charles’s Jacobites there on 17 January 1746.',
    secondary: 'Henry Hawley commanded the royal troops in Scotland in January 1746. He marched them from Edinburgh towards the Jacobite siege of Stirling Castle and met Prince Charles’s army at Falkirk on the 17th. After the fight he took his men back to Edinburgh. Cumberland soon held the command that had been his. The life is that march, that day, and the return.',
    university: 'Hawley is the lieutenant-general who held the government command in Scotland when the Jacobites besieged Stirling Castle. His column left Edinburgh to raise that siege and was brought to battle at Falkirk on 17 January 1746, before it reached the castle. Heavy rain and a late hour, and a Jacobite charge, undid much of his line, though part of it retired in order. He then led the survivors back to Edinburgh. Cumberland’s arrival ended his tenure of that command. What remains is the relieving march he began and did not complete.',
  },
  sources: falkirk1746.sources,
};

export const edinburghFalkirk1746: EraLine = {
  id: 'edinburgh_falkirk_1746',
  name: 'Edinburgh to Falkirk',
  from: '1746-01',
  to: '1746-01-17',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In January 1746 Henry Hawley marched from Edinburgh to Falkirk, and on 17 January his royal army met Prince Charles’s Jacobites there.',
  waypoints: [
    { name: 'Edinburgh', lat: 55.9533456, lng: -3.1883749 },
    { name: 'Falkirk', lat: 55.9991959, lng: -3.7843760 },
  ],
  sources: falkirk1746.sources,
};

export const edinburghFalkirk1746Links: EraLink[] = [
  { lineId: 'edinburgh_falkirk_1746', eventId: 'falkirk_1746', at: 0 },
  { lineId: 'edinburgh_falkirk_1746', eventId: 'falkirk_1746', at: 1 },
];

export const vellinghausen1761: EraEvent = {
  id: 'vellinghausen_1761',
  date: '1761-07-15',
  precision: 'day',
  title: 'Battle of Vellinghausen',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Britain', 'Hanover', 'France'],
  figures: ['ferdinand_of_brunswick', 'prince_de_soubise', 'duc_de_broglie'],
  note: 'Wikipedia dates the fighting 15 and 16 July 1761 at Vellinghausen, and also spells the village Villinghausen. British Battles heads the day as 15 July and describes a renewal at dawn on the 16th. Both place the fight by the Lippe and name Broglie and Soubise against Ferdinand of Brunswick. Both give allied losses of 1,400, Broglie’s of 4,700, and Soubise’s of 300. Wikipedia puts the allied strength near 65,000 and the French near 90,000. British Battles prints 65,000 against 92,000. British Battles styles Ferdinand an archduke. Wikipedia styles him prince and duke.',
  mapNote: 'Vellinghausen, beside the Lippe in north-west Germany, where Ferdinand of Brunswick’s allied army defeated Broglie and Soubise in July 1761.',
  levels: {
    primary: {
      cause: 'In July 1761 the Duc de Broglie and Soubise brought French armies against Ferdinand of Brunswick’s allies near the Lippe, hoping to push him off Lippstadt.',
      what: 'The armies fought at Vellinghausen on 15 July, and Broglie renewed the attack the next morning. The two French generals did not act as one.',
      consequence: 'The allied army held its ground. It lost about 1,400 men. Broglie’s loss was about 4,700, and Soubise lost about 300.',
    },
    secondary: {
      cause: 'Western Germany in the summer of 1761 held an allied camp under Ferdinand of Brunswick, with British and Hanoverian regiments in it. Two French marshals, Broglie and Soubise, joined in order to make that camp give up an important town on their front. The town was Lippstadt. Their approach followed the Lippe, and the ground they chose to strike was the village of Vellinghausen.',
      what: 'Broglie’s wing moved on the evening of 15 July. He struck the allied left between the Lippe and the Ahse. Soubise did not throw his own wing in with the same weight. At dawn the next day Broglie tried again and still waited for a full effort from his colleague. That effort did not come. Allied reinforcements crossed to the threatened flank and the French push stopped.',
      consequence: 'Ferdinand remained on the ground he had chosen. Losses were uneven: about 1,400 on the allied side, about 4,700 in Broglie’s command, and about 300 with Soubise. The two French armies did not keep a single attack going. Lippstadt was not taken from the allies in this fight.',
    },
    university: {
      cause: 'North-west Germany was the theatre, and the Lippe the river that framed it. Ferdinand of Brunswick kept an allied mixture of British, Hanoverian, Hessian and other German regiments in that country through 1761. Opposite him stood two French armies whose chiefs, the Duc de Broglie and Soubise, were marshals of the same grade. They did not combine their attacks. Their purpose, before the village fight, was to lever Ferdinand away from Lippstadt, the town they meant his camp to abandon.',
      what: 'The first contact came on the evening of 15 July, when Broglie sent his people towards Vellinghausen and made progress against the allied left. Granby’s British troops, posted near that flank, kept their place and the evening push stalled. Through the night both sides fed more men into the line, and Ferdinand thinned his right to stiffen the left. Dawn on the 16th brought Broglie’s second attempt. Soubise answered with only a small effort on the far wing. A fresh allied body under Wolff then struck Broglie’s flank from beyond the Lippe, and the French on that wing gave way.',
      consequence: 'The French attack ended without taking the village. Ferdinand’s army, about 65,000 and the smaller host, still held Vellinghausen. Losses fell heaviest on Broglie, about 4,700, beside about 300 in Soubise’s command, against about 1,400 allied casualties. The two marshals did not turn the day into a joint success. The village by the Lippe marks that missed cooperation, and the allied army was not forced off its river line.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vellinghausen', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-vellinghausen/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Broglie and Soubise aimed French hosts at Ferdinand near the Lippe. They hoped to shove him away from Lippstadt.",
    what: "The hosts clashed at Vellinghausen. Broglie tried a fresh blow the following morning. The French commanders never moved as one.",
    consequence: "The mixed host kept its patch. Its losses were far smaller than Broglie’s. Soubise paid only a handful.",
  },
};

export const ducDeBroglie: EraFigure = {
  id: 'duc_de_broglie',
  name: 'Duc de Broglie',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia and British Battles both give him command of a French army at Vellinghausen beside Soubise, and both give his loss as about 4,700. Ferdinand of Brunswick’s allies defeated that attack on 15 and 16 July 1761.',
  bio: {
    primary: 'The Duc de Broglie led a French army at Vellinghausen in July 1761, and Ferdinand of Brunswick’s allies defeated his attack.',
    secondary: 'The Duc de Broglie was one of two French marshals before Vellinghausen in July 1761, the other being Soubise. He opened the fight on the evening of 15 July and renewed it at dawn on the 16th. Soubise did not match that effort. Ferdinand of Brunswick’s allies stopped the attack. Broglie’s loss was about 4,700 men. The life is his command of that failed wing.',
    university: 'Broglie shared the French direction at Vellinghausen with Soubise, a marshal of equal rank. On 15 July 1761 he pushed towards the village by the Lippe and made ground against the allied left. The next morning he tried to finish the work, and Soubise still withheld a full attack. Wolff’s arrival on the flank, with Ferdinand’s strengthened left, drove his men back. About 4,700 of his command were casualties. The allied army was still at the village when his attack ended.',
  },
  sources: vellinghausen1761.sources,
};

export const vellinghausen1761Place: EraLine = {
  id: 'vellinghausen_1761_place',
  name: 'Vellinghausen and Lippstadt',
  from: '1761-07-15',
  to: '1761-07-16',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Hanover',
  summary: 'On 15 and 16 July 1761 Ferdinand of Brunswick’s allied army defeated Broglie and Soubise at Vellinghausen, holding the approach to Lippstadt.',
  waypoints: [
    { name: 'Vellinghausen', lat: 51.6651475, lng: 7.9833679 },
    { name: 'Lippstadt', lat: 51.6747074, lng: 8.3471940 },
  ],
  sources: vellinghausen1761.sources,
};

export const vellinghausen1761Links: EraLink[] = [
  { lineId: 'vellinghausen_1761_place', eventId: 'vellinghausen_1761', at: 0 },
  { lineId: 'vellinghausen_1761_place', eventId: 'vellinghausen_1761', at: 1 },
];

export const dunbar1650: EraEvent = {
  id: 'dunbar_1650',
  date: '1650-09-03',
  precision: 'day',
  title: 'Battle of Dunbar',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England', 'Scotland'],
  figures: ['oliver_cromwell', 'david_leslie'],
  note: 'Wikipedia and British Battles both date the battle 3 September 1650 and send Cromwell’s army from Musselburgh to Dunbar, where it defeated David Leslie. Both say about 5,000 Scottish prisoners were marched south, and that Edinburgh was taken afterwards. British Battles prints about 11,000 English and about 23,000 Scots. Wikipedia’s army totals differ, so no strength is given here. British Battles once dates the entry into Scotland 22 July 1649. Wikipedia dates that crossing 22 July 1650. The day stays out. Each account gives a different later date for the surrender of Edinburgh Castle, so those dates stay out.',
  mapNote: 'Cromwell’s English army left Musselburgh for Dunbar, and on 3 September 1650 it defeated David Leslie’s Scots at that port.',
  levels: {
    primary: {
      cause: 'In September 1650 Oliver Cromwell’s English army left Musselburgh for the port of Dunbar, and David Leslie’s Scottish army followed that retreat.',
      what: 'On 3 September 1650 the armies fought at Dunbar. Cromwell’s soldiers defeated Leslie’s Scots, and about 5,000 of the Scots were taken prisoner.',
      consequence: 'Leslie’s army was broken beside the port. Cromwell held Dunbar, then moved on and took Edinburgh.',
    },
    secondary: {
      cause: 'The summer invasion had stuck fast before the Scottish capital. Leslie kept his Covenanters behind earthworks and cleared the countryside of provisions, so the invaders lived from their ships. Their shore station was Musselburgh. At the start of September that station was abandoned. The column filed east along the coast until the fleet could meet it again at Dunbar, and the pursuing host stayed on its heels the whole way.',
      what: 'Arrival at the harbour fell on the first, and the collision on the third. Leslie first occupied the ridge, then brought his regiments down onto the plain where a burn cuts the road. English horse and foot went over the burn and struck the Scottish front. That front gave way. When the clash ended, the ground by the town was no longer a Scottish position.',
      consequence: 'The coast road was open again. A mass of captives went south under escort, and the remainder of Leslie’s host slipped inland. Cromwell did not make a long halt at the harbour. His regiments continued to the capital and occupied the city. The day’s decision was the destruction of the army that had shadowed the retreat.',
    },
    university: {
      cause: 'Before the withdrawal, Cromwell’s regiments had stood outside Edinburgh and tried the port of Leith, without drawing Leslie into the open. The Scots held a fortified line and stripped the farms between that line and the invaders. Stores came off the ships at Musselburgh. Sickness and want of stores then ended the halt. The march followed the shore to Dunbar, with Scottish riders pressing it, while Leslie’s main body closed the Berwick road at the Cockburnspath defile so the column could not slip back into England.',
      what: 'The anchorage filled on the first day of the month. Leslie’s people held the hill called Doon, then left its crest and crowded onto the shelf beside the burn. Cromwell took that descent as the opening he had lacked all summer. English cavalry cleared the crossings, and infantry followed over the water. Brigades still jammed against the slope never got into the fight. The Scottish order broke, and men ran back up the hill or away along the roads.',
      consequence: 'Fugitives and formed parties left the field. Captives in large numbers were escorted south. Leslie gathered what he could farther inland. Cromwell’s next march was to Edinburgh, and the city fell to him, while the castle was not taken in the same stroke. The men who had blocked the border road were no longer an army across it. South of the Forth the host that had stood against him was gone.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dunbar_(1650)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-dunbar/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Cromwell’s English host quit Musselburgh bound for Dunbar’s harbour. Leslie’s Scots trailed that withdrawal.",
    what: "The hosts clashed at Dunbar. Cromwell’s fighters beat Leslie’s Scots, and thousands became captives.",
    consequence: "Leslie’s host was smashed next to the harbour. Cromwell kept Dunbar, then pressed forward and gained Edinburgh.",
  },
};

export const musselburghDunbar1650: EraLine = {
  id: 'musselburgh_dunbar_1650',
  name: 'Musselburgh to Dunbar',
  from: '1650-09',
  to: '1650-09-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'In September 1650 Oliver Cromwell’s English army retreated from Musselburgh to Dunbar, and on 3 September it defeated David Leslie’s Scots there.',
  waypoints: [
    { name: 'Musselburgh', lat: 55.9421202, lng: -3.0538516 },
    { name: 'Dunbar', lat: 56.0021385, lng: -2.5158237 },
  ],
  sources: dunbar1650.sources,
};

export const musselburghDunbar1650Links: EraLink[] = [
  { lineId: 'musselburgh_dunbar_1650', eventId: 'dunbar_1650', at: 0 },
  { lineId: 'musselburgh_dunbar_1650', eventId: 'dunbar_1650', at: 1 },
];

export const cheriton1644: EraEvent = {
  id: 'cheriton_1644',
  date: '1644-03-29',
  precision: 'day',
  title: 'Battle of Cheriton',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['william_waller', 'ralph_hopton', 'earl_of_forth'],
  note: 'Wikipedia and British Battles both date the battle 29 March 1644 at Cheriton in Hampshire, and both send the royalist army from Winchester. Wikipedia dates that march 27 March. British Battles dates the march out of Winchester 26 March, so the opening day is not stated. Both give the royalists about 3,500 foot and 2,500 horse. Parliament’s totals differ, 6,500 infantry in Wikipedia and about 5,000 foot in British Battles, so they are not used. Wikipedia writes New Alresford. British Battles writes Alresford. That town is not a point on the march.',
  mapNote: 'Hopton and Forth marched from Winchester to Cheriton, and on 29 March 1644 Waller’s army defeated them in Hampshire.',
  levels: {
    primary: {
      cause: 'In March 1644 Lord Hopton and the Earl of Forth led a royalist army out of Winchester to stand between Sir William Waller and London.',
      what: 'On 29 March 1644 Waller’s parliamentary army met them at Cheriton in Hampshire. The royalists had about 3,500 foot and 2,500 horse.',
      consequence: 'Waller’s army defeated the royalists. Hopton and Forth fell back, and their hope of retaking south-east England ended at Cheriton.',
    },
    secondary: {
      cause: 'Hampshire was the prize. Hopton’s western men, stiffened by Forth’s detachment from the king’s Oxford army, used Winchester as their base. Waller, with the Southern Association, was pushing in from the east. The royalist generals chose to put themselves across his road to the capital, and they marched out of Winchester towards Cheriton.',
      what: 'The meeting came on 29 March, east of Winchester, at the village of Cheriton. Forth and Hopton shared the royalist direction. Waller directed the parliamentary host, which had the larger part of the horse. Royalist foot and cavalry, about three and a half thousand and two and a half thousand, came onto the ridge by Cheriton Wood. Waller’s musketeers and horse broke that deployment.',
      consequence: 'The king’s men could not renew the attack. They left the field and made for Basing House, then went on towards Oxford. Waller had won the day in Hampshire. The separate western campaign was finished, and the royalist bid for the south-east died with the defeat at the village.',
    },
    university: {
      cause: 'After the winter around Winchester and Alton, the two royalist chiefs still hoped to keep Waller from slipping past them into the west. Forth had joined Hopton with men drawn from Charles’s main army. Their answer was a march from Winchester, timed to reach the high ground before the parliamentary horse. The village they made for sits in Hampshire, on the road that would have left Waller shut off from London.',
      what: 'Fighting opened on the twenty-ninth. Waller’s musketeers took the wood, and the royalist foot sent against it could not keep the trees. A charge by Bard’s regiment was destroyed. Hopton’s horse, sent in afterwards, fared no better against Waller’s cavalry. Forth and Hopton saw that another assault would fail, and as evening came they drew the army off the ridge. The parliamentary line was left holding the ground it had taken.',
      consequence: 'Retreat did not stop at the first halt. The beaten force passed by Basing House and was pulled back towards the king’s army at Oxford, Forth and Hopton with it. Cheriton ended the separate royalist effort in the south-east. The two chiefs who had marched from Winchester did not keep a campaign of their own after the village. Waller had the victory, and the royalist hope of holding that part of England died on the field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cheriton', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-cheriton/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Hopton and Forth guided a king’s host away from Winchester. They hoped to block Waller’s path toward London.",
    what: "Waller’s host bumped into them at Cheriton in Hampshire. The king’s side fielded several thousand marchers and riders.",
    consequence: "Waller beat the king’s side. Hopton and Forth pulled away. Their dream of regaining the southeast died at Cheriton.",
  },
};

export const williamWaller: EraFigure = {
  id: 'william_waller',
  name: 'Sir William Waller',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and British Battles both give him command of the parliamentary army, the Army of the Southern Association, that defeated Hopton and Forth at Cheriton on 29 March 1644.',
  bio: {
    primary: 'Sir William Waller commanded the parliamentary army that defeated Hopton and Forth at Cheriton in Hampshire on 29 March 1644.',
    secondary: 'Waller led the Army of the Southern Association in the spring of 1644. He brought it against the royalist force based at Winchester, and on 29 March he fought that force at Cheriton. Hopton and the Earl of Forth shared the royalist command. Waller’s men won the field. The life is his direction of the parliamentary army on the day the royalist march out of Winchester failed.',
    university: 'The parliamentary general in Hampshire that March was Sir William Waller. His army met a royalist host which Forth and Hopton had led from Winchester, and the collision was at Cheriton on the twenty-ninth. He kept the wood and then the ridge. The enemy left for Basing House. What this life keeps is that command, that village fight, and the defeat he inflicted on the two royalist chiefs.',
  },
  sources: cheriton1644.sources,
};

export const ralphHopton: EraFigure = {
  id: 'ralph_hopton',
  name: 'Lord Hopton',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia calls him Sir Ralph Hopton. British Battles calls him Lord Ralph Hopton. Both give him command of the royalist army with the Earl of Forth at Cheriton on 29 March 1644, and both give that army about 3,500 foot and 2,500 horse.',
  bio: {
    primary: 'Lord Hopton, with the Earl of Forth, led the royalist army from Winchester to Cheriton, where Waller defeated it on 29 March 1644.',
    secondary: 'Ralph Hopton commanded the royalist western army in Hampshire, and the Earl of Forth joined him for the March campaign. They left Winchester and fought Sir William Waller at Cheriton on 29 March 1644. Their foot numbered about 3,500 and their horse about 2,500. The day went against them, and they fell back towards Basing House. The life is his share of that lost command.',
    university: 'Hopton is the royalist officer who held the western contingent when Forth arrived from Oxford with a detachment of the king’s army. Together they tried to bar Waller’s road by marching from Winchester into Hampshire. Cheriton, on 29 March 1644, is where that attempt ended. Waller broke the deployment by the wood. Hopton left the field with Forth. The beaten army did not keep a separate campaign in the south-east after that village.',
  },
  sources: cheriton1644.sources,
};

export const earlOfForth: EraFigure = {
  id: 'earl_of_forth',
  name: 'Earl of Forth',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Royalists',
  note: 'Wikipedia calls him the Earl of Forth. British Battles names him Patrick Ruthven, Lord Forth, and says he brought troops from the king’s Oxford army. Both give him joint command with Hopton of the royalists defeated at Cheriton on 29 March 1644.',
  bio: {
    primary: 'The Earl of Forth jointly commanded the royalist army with Hopton at Cheriton, and Waller defeated them on 29 March 1644.',
    secondary: 'Patrick Ruthven, Earl of Forth, came from the king’s Oxford army to join Hopton in Hampshire. On 29 March 1644 he shared the royalist command at Cheriton against Sir William Waller. The royalists were defeated and drew off towards Basing House. The life is his joint command on the day that Hampshire fight was lost.',
    university: 'Forth is the officer Charles sent to Hopton when the western army needed a senior colleague. He marched with that army from Winchester and stood with Hopton on 29 March 1644 at Cheriton. Waller commanded the parliamentary side and won. Forth left the ridge with the men he had helped to direct. His part in the record of this day is that shared royalist command, and the defeat which closed the southern bid.',
  },
  sources: cheriton1644.sources,
};

export const winchesterCheriton1644: EraLine = {
  id: 'winchester_cheriton_1644',
  name: 'Winchester to Cheriton',
  from: '1644-03',
  to: '1644-03-29',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In March 1644 Hopton and Forth marched from Winchester to Cheriton, and on 29 March Waller’s army defeated them there.',
  waypoints: [
    { name: 'Winchester', lat: 51.0612766, lng: -1.3131692 },
    { name: 'Cheriton', lat: 51.0527816, lng: -1.1697809 },
  ],
  sources: cheriton1644.sources,
};

export const winchesterCheriton1644Links: EraLink[] = [
  { lineId: 'winchester_cheriton_1644', eventId: 'cheriton_1644', at: 0 },
  { lineId: 'winchester_cheriton_1644', eventId: 'cheriton_1644', at: 1 },
];

export const klosterKamp1760: EraEvent = {
  id: 'kloster_kamp_1760',
  date: '1760-10-15',
  precision: 'day',
  title: 'Battle of Kloster Kamp',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Britain', 'Hanover', 'France'],
  figures: ['hereditary_prince_brunswick', 'marquis_de_castries'],
  note: 'Wikipedia and British Battles both date the battle 15 October 1760 and send the hereditary prince from the siege of Wesel to Kloster Kamp, where the Marquis de Castries defeated him. Wikipedia also records a death on the night of 14 October. Wikipedia’s summary table gives the allies 26,000 and the French 25,000, while its narrative says Ferdinand dispatched 20,000. British Battles prints 20,000 allied and 25,000 French. The allied total is not stable, so no strength is stated. Wikipedia gives the prince the personal name Charles William Ferdinand. British Battles calls him the hereditary prince, or Erbprinz. British Battles adds that he had a fall. That detail is not repeated here.',
  mapNote: 'The hereditary prince left the siege of Wesel to fight Castries at Kloster Kamp, and the French held the convent on 15 October 1760.',
  levels: {
    primary: {
      cause: 'In October 1760 Ferdinand of Brunswick sent the hereditary prince with an allied force to seize Wesel on the Rhine.',
      what: 'The prince left that siege to fight the Marquis de Castries at the convent of Kloster Kamp. The attack opened in the night of 15 October 1760.',
      consequence: 'Castries’s French troops beat the allied attack. The hereditary prince retreated, and Wesel stayed out of allied hands.',
    },
    secondary: {
      cause: 'Hanover was the worry that autumn. Ferdinand, directing the allied army, looked for a blow on the lower Rhine that would pull French corps westward. He gave the hereditary prince a detached command and pointed it at Wesel, where the Lippe meets the river. The bridge there had already been destroyed. Castries was hurrying up to save the garrison.',
      what: 'The prince laid siege to Wesel on the Rhine. Castries did not wait inside the walls. He posted his men by the convent of Kloster Kamp, west of the river, behind a canal. On 15 October the allied vanguard went in by night, cleared the convent and took the canal bridge. French reserves then counter-attacked, and the allied foot gave way.',
      consequence: 'The hereditary prince ordered a withdrawal back towards the Rhine. Castries did not press the retiring columns. The diversion had failed. Wesel remained French, and the night fight at the convent was a French success. The allied detachment left the field without being destroyed.',
    },
    university: {
      cause: 'Western Germany in the later months of 1760 still held an allied army under Ferdinand, with French forces threatening the electorate he was there to cover. A detached stroke towards the Rhine was his way of shifting those forces. The officer he chose was the hereditary prince of Brunswick, not himself. The objective town was Wesel. Opposite the detachment, the Marquis de Castries moved to protect that place and to meet the allies in the open.',
      what: 'Investment of Wesel came first, after the French had broken the bridge where the Lippe meets the Rhine. Castries declined a passive defence and occupied the ground from the canal line up to the hilltop convent. The allied approach on 15 October began late and struck after dark. Eliott’s advanced troops drove the French from the cloister and seized the crossing. Castries brought up reserves, rallied the men who had fallen back, and threw them forward again. Allied infantry could not hold what the vanguard had taken.',
      consequence: 'The prince told his men to retire towards the Rhine. French troops let the retreat finish. No pursuit turned the repulse into a destruction of the detachment. The convent stayed with Castries. The town that had drawn the expedition was not captured. What the night decided was a French defensive success on the lower Rhine, and an allied column back on the bank from which it had come to attack.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kloster_Kampen', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-kloster-kamp/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Ferdinand dispatched the prince with a mixed band to grab Wesel. The prize sat on the Rhine.",
    what: "The prince quit the Wesel blockade to fight Castries. Darkness had fallen when the blow began at Kloster Kamp convent.",
    consequence: "Castries’s French whipped the mixed blow. The prince fell away, and Wesel remained beyond friendly reach.",
  },
};

export const hereditaryPrinceBrunswick: EraFigure = {
  id: 'hereditary_prince_brunswick',
  name: 'Hereditary Prince of Brunswick',
  role: 'commander',
  country: 'Brunswick',
  allegiance: 'Hanover',
  note: 'Wikipedia names him Charles William Ferdinand, Erbprinz of Brunswick, and British Battles calls him the hereditary prince. Both give him the allied command at Kloster Kamp on 15 October 1760, sent by Ferdinand of Brunswick against the Marquis de Castries. He is not the Ferdinand of Brunswick already recorded for Minden.',
  bio: {
    primary: 'The hereditary prince of Brunswick led the allied attack at Kloster Kamp on 15 October 1760, and Castries’s French troops defeated him.',
    secondary: 'Ferdinand of Brunswick gave the hereditary prince a detached allied force and sent him to seize Wesel. On 15 October 1760 the prince attacked the Marquis de Castries at the convent of Kloster Kamp. The night assault failed, and he ordered a retreat towards the Rhine. The life is his command of that failed attack.',
    university: 'The hereditary prince, not Ferdinand himself, commanded the detachment aimed at Wesel in October 1760. He invested the town, then struck Castries at Kloster Kamp after dark on the fifteenth. French reserves recovered the convent. He pulled his men back towards the Rhine, and the place he had been sent to take remained in French hands. What this life keeps is that detached command and the repulse at the convent.',
  },
  sources: klosterKamp1760.sources,
};

export const marquisDeCastries: EraFigure = {
  id: 'marquis_de_castries',
  name: 'Marquis de Castries',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia and British Battles both give the Marquis de Castries command of the French army that defeated the hereditary prince at Kloster Kamp on 15 October 1760.',
  bio: {
    primary: 'The Marquis de Castries commanded the French at Kloster Kamp and defeated the hereditary prince’s night attack on 15 October 1760.',
    secondary: 'Castries was the French lieutenant-general who marched to protect Wesel. On 15 October 1760 he met the hereditary prince of Brunswick at Kloster Kamp, counter-attacked after the allies took the convent, and drove them off. He did not pursue them to the Rhine. The life is his command of that French success.',
    university: 'The Marquis de Castries covered Wesel when an allied detachment came down the Rhine in October 1760. He posted his army by the convent of Kloster Kamp rather than shut himself in the town. On the fifteenth the allies broke into the cloister by night, and he brought up his reserves and took the ground back. The hereditary prince retreated. Castries’s part is the defence that kept both the convent and the town.',
  },
  sources: klosterKamp1760.sources,
};

export const weselKlosterKamp1760: EraLine = {
  id: 'wesel_kloster_kamp_1760',
  name: 'Wesel to Kloster Kamp',
  from: '1760-10',
  to: '1760-10-15',
  domain: 'land',
  routeKind: 'march',
  mover: 'Hanover',
  summary: 'In October 1760 the hereditary prince of Brunswick left the siege of Wesel to attack Castries at Kloster Kamp, and the French defeated him there on 15 October.',
  waypoints: [
    { name: 'Wesel', lat: 51.6576909, lng: 6.617087 },
    { name: 'Kloster Kamp', lat: 51.502525, lng: 6.5163537 },
  ],
  sources: klosterKamp1760.sources,
};

export const weselKlosterKamp1760Links: EraLink[] = [
  { lineId: 'wesel_kloster_kamp_1760', eventId: 'kloster_kamp_1760', at: 0 },
  { lineId: 'wesel_kloster_kamp_1760', eventId: 'kloster_kamp_1760', at: 1 },
];

export const roundway1643: EraEvent = {
  id: 'roundway_1643',
  date: '1643-07-13',
  precision: 'day',
  title: 'Battle of Roundway Down',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['lord_wilmot', 'ralph_hopton', 'william_waller'],
  note: 'Wikipedia and British Battles both date the battle 13 July 1643 at Roundway Down, north of Devizes in Wiltshire, and both send Lord Wilmot’s cavalry from Oxford to relieve Sir Ralph Hopton. Both give that mounted force about 1,800 horse, and both give Hopton about 3,000 Cornish foot inside Devizes. British Battles gives Waller 2,000 horse and 2,500 foot. Wikipedia’s foot for Waller is about 2,500, while its horse total differs, so Waller’s horse is not stated. Wikipedia calls Wilmot Henry Wilmot. British Battles does not print that personal name.',
  mapNote: 'Wilmot’s royalist cavalry left Oxford for Roundway Down, and on 13 July 1643 it defeated Waller’s army north of Devizes.',
    levels: {
      primary: {
        cause: 'In July 1643 Lord Wilmot led royalist cavalry from Oxford to relieve Sir Ralph Hopton, whose Cornish foot were besieged in Devizes.',
        what: 'On 13 July 1643 his 1,800 horse fought Sir William Waller’s army on Roundway Down, north of Devizes. Hopton held the town with about 3,000 Cornish foot.',
        consequence: 'Wilmot’s horsemen defeated Waller. The siege of Devizes ended, and the royalists kept control of that part of Wiltshire.',
      },
      secondary: {
        cause: 'After the struggle on Lansdown the Cornish infantry had fallen back into a Wiltshire market town, powder nearly spent and Waller’s pursuit close behind them. A mounted party slipped away to the king’s headquarters. The column that returned along that road was Wilmot’s, and it made for the ridge just outside the place where those regiments waited.',
        what: 'Waller had been battering the barricaded streets and the castle. On the thirteenth Wilmot did not pause for a long deployment. Byron’s wing and Crawford’s reserve came on with him, and the parliamentary troopers on the slope were driven off. The men still inside the walls then had a beaten enemy in front of the gates.',
        consequence: 'Waller left the ridge. Investment of the town was over, and the western royalist force was free to move once more. The mounted relief from the capital had decided the day before the guns could finish the assault on the walls.',
      },
      university: {
        cause: 'Cornwall’s veteran foot, under Hopton, had been roughly handled near Bath and then pressed into Wiltshire by an opponent newly filled out from the Bristol garrison. Powder was almost gone. The halt was made at Devizes, streets blocked and the castle occupied, while Maurice took horsemen off by night to ask the king’s headquarters for aid. About three thousand Cornish soldiers stayed to keep the circuit. Waller drew up on the high ground to the north, came down, and opened a bombardment. The officer appointed to bring mounted help back from that headquarters was Wilmot.',
        what: 'On the thirteenth the bombardment had scarcely begun when royalist horse were reported coming from the north. Waller abandoned the assault on the walls and faced about on the down. Wilmot’s own brigade led, Byron followed, and Crawford’s troopers formed the rear, the whole relief counted at about 1,800. Hesilrige’s regiment, posted forward, was scattered. Parliamentary cavalry left the slope. The Cornish infantry who had held the circuit were no longer faced by an intact enemy on the down.',
        consequence: 'The parliamentary army did not renew the attack on the town. Its horse had been driven off the hill, and the foot could not restore the fight. Waller quit the field. Devizes remained in royalist hands, and the separate western campaign, which the siege had been meant to finish, continued. The ride from the king’s headquarters to the down north of the town is what turned the day.',
      },
    },
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Roundway_Down', publisher: 'Wikipedia' },
      { url: 'https://www.britishbattles.com/english-civil-war/the-battle-of-roundway-down/', publisher: 'British Battles' },
    ],
  story: {
    cause: "Wilmot rode from Oxford with riders to aid Hopton. Cornish fighters were trapped inside Devizes.",
    what: "His riders clashed with Waller on Roundway Down. Hopton still gripped Devizes with his Cornish.",
    consequence: "Wilmot’s riders beat Waller. The ring round Devizes broke. The king’s side stayed master of that Wiltshire patch.",
  },
};

export const lordWilmot: EraFigure = {
  id: 'lord_wilmot',
  name: 'Lord Wilmot',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and British Battles both give him command of the royalist cavalry, about 1,800 horse, that rode from Oxford and defeated Waller at Roundway Down on 13 July 1643. Wikipedia gives the personal name Henry Wilmot. British Battles calls him Lord Wilmot.',
    bio: {
      primary: 'Lord Wilmot led about 1,800 royalist horse from Oxford to Roundway Down, and on 13 July 1643 he defeated Sir William Waller’s army there.',
      secondary: 'Wilmot commanded the mounted relief sent toward Devizes, where Hopton’s Cornish infantry were shut up. Byron and Crawford rode in the same column. On 13 July 1643 he struck the parliamentary host on the down north of the town and broke its horse. The life is that relief and the victory on the hill.',
      university: 'The royalist officer who reached the down from the king’s headquarters was Lord Wilmot. His column, counted at about 1,800 mounted men, had come to raise the investment of Devizes. Waller commanded the army that faced him. On 13 July 1643 Wilmot attacked without a long halt, and the enemy cavalry were driven off the slope. What this life keeps is his command of that relief and the defeat he inflicted north of the town.',
    },
  sources: roundway1643.sources,
};

export const oxfordRoundway1643: EraLine = {
  id: 'oxford_roundway_1643',
  name: 'Oxford to Roundway',
  from: '1643-07',
  to: '1643-07-13',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In July 1643 Lord Wilmot’s royalist cavalry rode from Oxford to Roundway Down, and on 13 July they defeated Waller’s army north of Devizes.',
  waypoints: [
    { name: 'Oxford', lat: 51.7520131, lng: -1.2578499 },
    { name: 'Roundway', lat: 51.3680653, lng: -1.9798752 },
  ],
  sources: roundway1643.sources,
};

export const oxfordRoundway1643Links: EraLink[] = [
  { lineId: 'oxford_roundway_1643', eventId: 'roundway_1643', at: 0 },
  { lineId: 'oxford_roundway_1643', eventId: 'roundway_1643', at: 1 },
];

export const adwalton1643: EraEvent = {
  id: 'adwalton_1643',
  date: '1643-06-30',
  precision: 'day',
  title: 'Battle of Adwalton Moor',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_newcastle', 'lord_fairfax'],
  note: 'Wikipedia and British Battles both date the battle 30 June 1643 at Adwalton Moor, south-east of Bradford in West Yorkshire. Both send Lord Fairfax’s army out of Bradford onto the old Roman road, and both give the Earl of Newcastle command of the royalists. Both give Newcastle 4,000 foot and 3,000 horse, and Fairfax 6,000 foot and 1,500 horse. Both say about 500 parliamentary soldiers were killed and about 1,500 captured. Royalist losses are not stable between the two, so they are not stated. British Battles names the earl William Cavendish and the parliamentary commander Ferdinando. Those personal names are not in the Wikipedia battle narrative.',
  mapNote: 'Lord Fairfax marched out of Bradford to Adwalton Moor, and on 30 June 1643 the Earl of Newcastle defeated him there.',
    levels: {
      primary: {
        cause: 'On 22 June 1643 the Earl of Newcastle took Howley Hall, then led his royalists toward the parliament garrison at Bradford.',
        what: 'On 30 June Lord Fairfax marched out of Bradford and met him at Adwalton Moor. Newcastle had 4,000 foot and 3,000 horse. Fairfax had 6,000 foot and 1,500 horse.',
        consequence: 'Newcastle’s army defeated Fairfax. About 500 of the parliamentary soldiers were killed and about 1,500 captured, and Bradford then surrendered.',
      },
      secondary: {
        cause: 'Yorkshire was the prize that summer. The royalist host of the north, after a check at Wakefield, came on again, seized the fortified house at Batley, and pointed itself at Bradford. The parliamentary commander chose not to wait inside that borough.',
        what: 'His column left Bradford on the thirtieth and took the old paved way across the moor. The two hosts met while still moving, an encounter rather than a ground either had chosen beforehand. A body of pikemen, and then a mounted swing against one flank, turned a fight that had been going the other way.',
        consequence: 'The broken regiments ran back into the borough they had left. Guns were brought up, and Bradford gave in the next day. Leeds was lost as well. The parliamentary remnant fell away toward Hull, and West Yorkshire passed to Newcastle.',
      },
      university: {
        cause: 'Control of West Yorkshire was still open in June 1643. Newcastle, at the head of the royalist northern army, had been thrown back after Wakefield and had then resumed his approach. On the twenty-second he took Howley Hall, the fortified mansion on the road, and pushed on for Bradford with an artillery train. Lord Fairfax, who commanded the parliamentary Army of the North, heard that the column was coming and left the town to meet it in the open. His son Thomas and Major-General Gifford served under him.',
        what: 'The parliamentary march of 30 June went out along the Roman road. Contact came at Adwalton, short of Bradford, and the meeting was an encounter, the hosts still on the move. Fairfax had the larger infantry, about 6,000, with 1,500 horse. Newcastle brought 4,000 foot and 3,000 horse. Enclosed fields covered part of the parliamentary line at first. A body of royalist pike then drove one wing, and horse got onto that flank.',
        consequence: 'Once the flank went, the parliamentary order dissolved and the survivors poured back toward Bradford. Newcastle followed with his cannon and opened on the town the next day. The commanders got away with a small mounted party. The rest of the garrison yielded. Leeds was given up soon after, and the army that had marched onto the moor ended at Hull. The moor fight is what cleared West Yorkshire for the royalist north.',
      },
    },
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Adwalton_Moor', publisher: 'Wikipedia' },
      { url: 'https://www.britishbattles.com/english-civil-war/battle-of-adwalton-moor/', publisher: 'British Battles' },
    ],
  story: {
    cause: "Newcastle seized Howley Hall, then pointed his host at Bradford. Parliament’s fighters still waited inside that place.",
    what: "Fairfax came out and faced him on Adwalton Moor. Newcastle fielded more riders, yet Fairfax fielded more infantry.",
    consequence: "Fairfax’s host was beaten. Hundreds died and many were taken. Bradford then gave up.",
  },
};

export const earlOfNewcastle: EraFigure = {
  id: 'earl_of_newcastle',
  name: 'Earl of Newcastle',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'British Battles names him William Cavendish, Earl of Newcastle. Wikipedia’s battle narrative calls him the Earl of Newcastle. Both give him command of the royalist army, 4,000 foot and 3,000 horse, that defeated Lord Fairfax at Adwalton Moor on 30 June 1643.',
    bio: {
      primary: 'The Earl of Newcastle commanded the royalist army that defeated Lord Fairfax at Adwalton Moor on 30 June 1643.',
      secondary: 'Newcastle led the king’s northern army in the summer fight for West Yorkshire. He took Howley Hall on 22 June and marched toward Bradford. On 30 June, with 4,000 foot and 3,000 horse, he met Fairfax at Adwalton and won the field. The life is that command and the moor victory.',
      university: 'The royalist commander in Yorkshire that June was the Earl of Newcastle. After the reverse at Wakefield he resumed the approach on Bradford, took the fortified house on the twenty-second, and brought 4,000 foot and 3,000 horse against Lord Fairfax. The meeting at Adwalton on 30 June went his way. Bradford yielded the next day, and the parliamentary army fell back on Hull. What this life keeps is his direction of that northern army and the victory on the moor.',
    },
  sources: adwalton1643.sources,
};

export const lordFairfax: EraFigure = {
  id: 'lord_fairfax',
  name: 'Lord Fairfax',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'British Battles gives the personal name Ferdinando and calls him the father of Sir Thomas Fairfax. Wikipedia calls him Lord Fairfax and says Sir Thomas Fairfax was his son. Both give him command of the parliamentary army, 6,000 foot and 1,500 horse, defeated at Adwalton Moor on 30 June 1643. He is not the Sir Thomas Fairfax already recorded.',
    bio: {
      primary: 'Lord Fairfax commanded the parliamentary army that marched from Bradford to Adwalton Moor and was defeated there on 30 June 1643.',
      secondary: 'Fairfax directed the Army of the North when Newcastle came on toward Bradford. He took his men out of the town on 30 June, with 6,000 foot and 1,500 horse, and fought on the moor. The day went against him, and the borough he had left then surrendered. The life is his command of that lost march.',
      university: 'The parliamentary general at Adwalton was Lord Fairfax, father of the Sir Thomas who led a wing under him. He chose to leave Bradford rather than wait for Newcastle’s cannon inside it. On 30 June 1643 his column, about 6,000 foot and 1,500 horse, met the royalist northern army on the Roman road. The fight turned, and his men were driven back into the town, which yielded the next day. He later fell away toward Hull. What this life keeps is that command and the defeat on the moor.',
    },
  sources: adwalton1643.sources,
};

export const bradfordAdwalton1643: EraLine = {
  id: 'bradford_adwalton_1643',
  name: 'Bradford to Adwalton',
  from: '1643-06-30',
  to: '1643-06-30',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 30 June 1643 Lord Fairfax marched out of Bradford and met the Earl of Newcastle at Adwalton Moor.',
  waypoints: [
    { name: 'Bradford', lat: 53.7944229, lng: -1.7519186 },
    { name: 'Adwalton', lat: 53.7538336, lng: -1.6555358 },
  ],
  sources: adwalton1643.sources,
};

export const bradfordAdwalton1643Links: EraLink[] = [
  { lineId: 'bradford_adwalton_1643', eventId: 'adwalton_1643', at: 0 },
  { lineId: 'bradford_adwalton_1643', eventId: 'adwalton_1643', at: 1 },
];

export const stratton1643: EraEvent = {
  id: 'stratton_1643',
  date: '1643-05-16',
  precision: 'day',
  title: 'Battle of Stratton',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['ralph_hopton', 'earl_of_stamford'],
  note: 'Wikipedia and British Battles both date the battle 16 May 1643 at Stratton in Cornwall, on the hill also called Stamford Hill. Both give Sir Ralph Hopton the royalist command and the Earl of Stamford, Henry Grey, the parliamentary command. Both give Hopton 2,400 foot, 500 horse and 8 guns, and Stamford 5,400 foot. Both say about 90 royalists were killed, and about 300 parliamentary soldiers killed and about 1,700 taken. Parliamentary horse totals differ, so they are not stated. British Battles sends Stamford from Okehampton. Wikipedia does not name that town.',
  mapNote: 'On 16 May 1643 Sir Ralph Hopton’s Cornish army defeated the Earl of Stamford on the hill at Stratton in Cornwall.',
    levels: {
      primary: {
        cause: 'In May 1643 the Earl of Stamford brought a parliament army into Cornwall to break Sir Ralph Hopton’s royalists before they could join other forces.',
        what: 'On 16 May Hopton attacked Stamford’s men on the hill at Stratton. Hopton had 2,400 foot, 500 horse and 8 guns. Stamford had 5,400 foot.',
        consequence: 'The Cornish foot took the hill. About 300 of Stamford’s soldiers were killed and about 1,700 captured. Hopton’s dead were about 90.',
      },
      secondary: {
        cause: 'Devon and Somerset leaned to parliament, while the county to the west was mostly for the king. Letters taken in April showed that the Cornish commander was ordered to unite with a force coming into Somerset. Stamford stripped garrisons to get in first, and he sent the bulk of his mounted men off on a raid against Bodmin.',
        what: 'He reached the north-coast village and camped on the rectangular hill above it. At five in the morning on the sixteenth the Cornish came up in four widely spaced columns, each of 600 infantry with two cannon, and a mounted reserve behind them. The climb lasted through the day. A pike stand against Grenville’s column was beaten, and the defenders on the crest gave way.',
        consequence: 'Stamford fled toward Exeter. The field army raised in Devon and Cornwall to stop the Cornish was gone. Hopton had the county, and the war in the west had swung to the king. The prisoners taken on the crest were the measure of how complete that break was.',
      },
      university: {
        cause: 'Hopton commanded the king’s Cornish army, and Stamford held parliament’s western command. After Sourton Down, Stamford gathered men by emptying Devon garrisons and calling in help, then crossed into Cornwall to destroy that Cornish army before it could unite with other royalists. Most of his cavalry went with Sir George Chudleigh against Bodmin, so the men who camped above Stratton were chiefly foot. Hopton could gather only a smaller Cornish body to meet that invasion.',
        what: 'Stamford reached Stratton on 15 May and posted his infantry along a rectangular crest, later called Stamford Hill, facing the Cornish approach. At five in the morning on the sixteenth Hopton split his 2,400 foot into four assaults of 600, each with two guns, and kept 500 horse in reserve. He led one column himself. Grenville and Slanning led others. The climb went on until afternoon. Chudleigh’s pike charge against one column failed, and he was taken. The four columns met on the top as the line there broke.',
        consequence: 'About 300 of the defenders were dead on the crest and about 1,700 were prisoners, James Chudleigh among the officers taken. Royalist dead were about 90. Stamford blamed his deputy and made for Exeter. George Chudleigh abandoned Bodmin. Cornwall stayed with the king, and the army that had been meant to destroy Hopton before he could unite with other royalists no longer existed in the field.',
      },
    },
    sources: [
      { url: 'https://en.wikipedia.org/wiki/Battle_of_Stratton', publisher: 'Wikipedia' },
      { url: 'https://www.britishbattles.com/english-civil-war/battle-of-stratton/', publisher: 'British Battles' },
    ],
  story: {
    cause: "Stamford led Parliament’s host into Cornwall. He wanted Hopton crushed prior to extra help.",
    what: "Hopton’s band rushed the slope at Stratton. Stamford’s bigger crowd of marchers waited above.",
    consequence: "The slope fell to the Cornish. Stamford’s losses were heavy, while Hopton’s stayed small.",
  },
};

export const earlOfStamford: EraFigure = {
  id: 'earl_of_stamford',
  name: 'Earl of Stamford',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and British Battles both name Henry Grey, Earl of Stamford, as the parliamentary commander defeated by Hopton at Stratton on 16 May 1643. Both give him 5,400 foot. His horse total differs between the two, so it is not stated.',
    bio: {
      primary: 'The Earl of Stamford commanded the parliamentary army that Hopton defeated on the hill at Stratton in Cornwall on 16 May 1643.',
      secondary: 'Henry Grey, Earl of Stamford, was given parliament’s western command and led the invasion of Cornwall in May 1643. He camped above Stratton with 5,400 foot. On 16 May Hopton’s smaller Cornish force took the hill, and Stamford fled toward Exeter. The life is his command of that lost army.',
      university: 'Stamford is the parliamentary general who tried to destroy Hopton’s Cornish army before it could unite with other royalists. He gathered foot from the Devon garrisons, sent most of his horse to Bodmin, and on 15 May occupied the crest at Stratton. The attack on 16 May broke that post. About 300 of his men were killed and about 1,700 taken. He left the hill and made for Exeter, and the western command he held did not survive that day. What this life keeps is that invasion and its defeat.',
    },
  sources: stratton1643.sources,
};

export const stratton1643Place: EraLine = {
  id: 'stratton_1643_place',
  name: 'Stratton to Exeter',
  from: '1643-05-16',
  to: '1643-05-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 16 May 1643 Hopton’s Cornish army defeated the Earl of Stamford at Stratton, and Stamford then made his way to Exeter.',
  waypoints: [
    { name: 'Stratton', lat: 50.8310785, lng: -4.5128919 },
    { name: 'Exeter', lat: 50.7256138, lng: -3.5269209 },
  ],
  sources: stratton1643.sources,
};

export const stratton1643Links: EraLink[] = [
  { lineId: 'stratton_1643_place', eventId: 'stratton_1643', at: 0 },
  { lineId: 'stratton_1643_place', eventId: 'stratton_1643', at: 1 },
];


export const lansdown1643: EraEvent = {
  id: 'lansdown_1643',
  date: '1643-07-05',
  precision: 'day',
  title: 'Battle of Lansdown Hill',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['ralph_hopton', 'william_waller'],
  note: 'Wikipedia and British Battles both date the battle 5 July 1643 on Lansdown Hill, north of Bath, and both send Hopton’s royalists from Marshfield to that hill on the day. Both name Sir Ralph Hopton with the royalists and Sir William Waller with parliament. British Battles treats Prince Maurice as a nominal royalist commander and Hopton as the officer in day-to-day charge. Wikipedia names Hopton as the royalist commander. Strengths differ, so none are stated. Both say Sir Bevil Grenville was mortally wounded, that a powder cart exploded as the royalists drew off, and that Hopton was wounded.',
  mapNote: 'On 5 July 1643 Sir Ralph Hopton’s royalists left Marshfield and attacked Sir William Waller’s post on Lansdown Hill, north of Bath.',
  levels: {
    primary: {
      cause: 'Sir William Waller held Bath with Parliament’s western army. Sir Ralph Hopton’s royalists, finding the crest too strong, drew off to Marshfield, north-east of Lansdown Hill.',
      what: 'On 5 July 1643 the royalists left Marshfield and attacked the works Waller had raised at the north end of Lansdown Hill, north of Bath.',
      consequence: 'They took the hill. Powder was then nearly spent, so Hopton’s army could not stay and had to leave the ground it had just won.',
    },
    secondary: {
      cause: 'Bath stood in the way of any further royalist move through the west. On 4 July Hopton’s army looked at Waller’s entrenched crest, found it too strong for a climb that day, and drew off to Marshfield, the market town several miles to the north-east.',
      what: 'Before daylight on the fifth, Waller fortified the northern lip of the hill, and mounted men went forward to alarm the outposts. The column that had drawn off to Marshfield then came on by the road that crosses the crest towards Bath, and the fighting settled on the slope rather than in the city below.',
      consequence: 'The crest changed hands. Cornish foot had paid heavily for it, Sir Bevil Grenville among those mortally hurt, and the powder was almost gone. A force that had stormed the top could not risk another action, and it quit the ridge.',
    },
    university: {
      cause: 'The western campaign was still open in the first days of July. Waller, serving the Commons, had planted his field force in Bath so that Hopton’s royalist host, moving east, would have to pass him. Hopton directed those troops in practice. After seeing how firmly the height was held, they declined a frontal ascent on 4 July and retired to Marshfield, the small town on the road behind the hill. The Cornish foot were the men any climb would fall to.',
      what: 'Morning on 5 July found parliamentary foot behind fresh banks at the northern lip. Parties of horse went forward against the pickets. Hopton’s column left Marshfield and took the lane over the height towards Bath. Hedges filled with skirmishers as the two sides closed. The Cornish regiments then climbed, and the line posted on the summit gave way under that assault on the height itself.',
      consequence: 'Owning the summit did not become a lasting occupation. Little powder remained, most of the horse had gone, and Waller was back in Bath. As the royalists drew off, a cart of powder exploded and Hopton was wounded. The men who had climbed marched away in poor spirits. What the day produced was a captured crest and a retreat the victors could not avoid after the cart blew.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lansdowne', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-lansdown/', publisher: 'British Battles' },
  ],
  story: {
    cause: "William Waller kept Bath for Commons’ west-country fighters. Hopton judged the hilltop overly hard and slid toward Marshfield.",
    what: "The king’s fighters quit Marshfield and rushed Waller’s barricades. Those barricades stood at Lansdown’s northern tip.",
    consequence: "They gained the heights. Powder was almost gone, so Hopton quit that prize.",
  },
};

export const marshfieldLansdown1643: EraLine = {
  id: 'marshfield_lansdown_1643',
  name: 'Marshfield to Lansdown',
  from: '1643-07-04',
  to: '1643-07-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 5 July 1643 Sir Ralph Hopton’s royalists left Marshfield and attacked Sir William Waller’s post on Lansdown Hill, north of Bath.',
  waypoints: [
    { name: 'Marshfield', lat: 51.4620719, lng: -2.3182405 },
    { name: 'Lansdown', lat: 51.3952731, lng: -2.3665969 },
  ],
  sources: lansdown1643.sources,
};

export const marshfieldLansdown1643Links: EraLink[] = [
  { lineId: 'marshfield_lansdown_1643', eventId: 'lansdown_1643', at: 0 },
  { lineId: 'marshfield_lansdown_1643', eventId: 'lansdown_1643', at: 1 },
];

export const cropredy1644: EraEvent = {
  id: 'cropredy_1644',
  date: '1644-06-29',
  precision: 'day',
  title: 'Battle of Cropredy Bridge',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['charles_i', 'william_waller'],
  note: 'Wikipedia and British Battles both date the battle 29 June 1644 at Cropredy Bridge, north of Banbury in Oxfordshire. Both send King Charles I’s army north from Banbury that day, with Sir William Waller attacking across the River Cherwell. Both say Waller’s army lost about 700 men. The gun totals differ, eleven in one account and fourteen in the other, so no gun figure is stated. Foot totals also differ, so they are not stated.',
  mapNote: 'On 29 June 1644 King Charles I marched north from Banbury, and Sir William Waller was beaten at Cropredy Bridge.',
  levels: {
    primary: {
      cause: 'In June 1644 King Charles I and Sir William Waller were both near Banbury, each seeking a fight on ground of his own choosing.',
      what: 'On 29 June the king marched his army north from Banbury. Waller struck the royalist rear at Cropredy Bridge on the River Cherwell.',
      consequence: 'Royalist horse drove Waller’s men back across the bridge. About 700 of his soldiers were lost, and his army left the field beaten.',
    },
    secondary: {
      cause: 'The king’s Oxford army and Waller’s separate column had shadowed one another for weeks. By 28 June Charles was at Banbury and Waller was close by, the two hosts posted so that neither would leave a strong bank of the Cherwell without a reason. A battle still wanted a mistake.',
      what: 'On the twenty-ninth the royalist column set off north from Banbury. Waller sent foot and horse across the Cherwell at Cropredy Bridge to strike the rear of that column, and took another party over a ford about a mile farther south.',
      consequence: 'The rear guard turned and threw the attackers back over the water. About 700 of Waller’s soldiers were lost, and guns that had crossed the river were taken. He drew off from the bridge. The king kept the road north of the town.',
    },
    university: {
      cause: 'Charles commanded the royalist army in person, with Waller opposite him for parliament. Neither wished to quit a strong bank of the Cherwell, which offered few crossings. On 28 June they lay about Banbury in Oxfordshire, skirmishing for a chance to pull the other onto worse ground. The next morning gave Charles the chance to march and Waller the chance to strike a stretched column.',
      what: 'Charles ordered the march north from Banbury. A party was left to hold Cropredy Bridge until the column had passed. Waller, from Bourton Hill, saw the royalists level with that village and sent Middleton over the bridge with horse and foot, while he himself took musketeers to Slat Mill ford. The aim was to pinch the rearmost brigade before it could close up on the rest.',
      consequence: 'Cleveland’s horse did not wait. They charged the foot that had crossed, and a second charge pushed Middleton back onto the west bank. About 700 of Waller’s soldiers were gone from the ranks. He abandoned the attack and kept the crossings with a thinner guard. The royalist success at the bridge left his column unfit to force another action that week. Banbury lay behind the king.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cropredy_Bridge', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-cropredy-bridge/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Charles hovered beside Banbury, and so did Waller. Each man wanted a clash on turf he chose.",
    what: "The king took his host north from Banbury. Waller hit the rear at Cropredy Bridge on the Cherwell.",
    consequence: "The king’s riders shoved Waller’s fighters over the span again. Hundreds vanished, and his host quit whipped.",
  },
};

export const banburyCropredy1644: EraLine = {
  id: 'banbury_cropredy_1644',
  name: 'Banbury to Cropredy',
  from: '1644-06-29',
  to: '1644-06-29',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 29 June 1644 King Charles I marched north from Banbury, and Sir William Waller was beaten at Cropredy Bridge.',
  waypoints: [
    { name: 'Banbury', lat: 52.0601807, lng: -1.3402795 },
    { name: 'Cropredy', lat: 52.1156836, lng: -1.3167431 },
  ],
  sources: cropredy1644.sources,
};

export const banburyCropredy1644Links: EraLink[] = [
  { lineId: 'banbury_cropredy_1644', eventId: 'cropredy_1644', at: 0 },
  { lineId: 'banbury_cropredy_1644', eventId: 'cropredy_1644', at: 1 },
];

export const lostwithiel1644: EraEvent = {
  id: 'lostwithiel_1644',
  date: '1644-09-02',
  precision: 'day',
  title: 'Battle of Lostwithiel',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['charles_i', 'earl_of_essex', 'philip_skippon'],
  note: 'Wikipedia opens the fighting on 21 August 1644. British Battles opens the campaign on 11 August. Both date the surrender 2 September 1644 at Lostwithiel in Cornwall, and both send the Earl of Essex south from Bodmin to that town. Both say he then left by boat for Plymouth and that Philip Skippon surrendered the troops who remained. Both date Sir William Balfour’s cavalry breakout 31 August. Army strengths differ, so none are stated.',
  mapNote: 'The Earl of Essex marched south from Bodmin to Lostwithiel, and on 2 September 1644 Philip Skippon surrendered the army left there.',
  levels: {
    primary: {
      cause: 'The Earl of Essex led his parliamentary army into Cornwall and marched south from Bodmin to Lostwithiel, meaning to keep touch with the fleet at Fowey.',
      what: 'King Charles I closed round that town. Essex escaped. On 2 September 1644 Philip Skippon surrendered the troops who remained.',
      consequence: 'The Cornish campaign ended with the parliamentary foot given up at Lostwithiel. Their horse had already broken out and got away.',
    },
    secondary: {
      cause: 'Essex had come into the south-west and found Cornwall would not fill his ranks. From Bodmin he shifted the army south to Lostwithiel, on the Fowey, so that ships of the parliamentary fleet could still reach him. Charles, bringing the Oxford army together with the Cornish royalists, meant to shut that valley.',
      what: 'The royalists took the heights about the town and blocked the estuary. Essex left by boat for Plymouth and put Skippon over the infantry who stayed. On 2 September 1644 that officer yielded the men still in his hands, the mounted regiments having already ridden clear.',
      consequence: 'A formed parliamentary army ceased to exist in Cornwall. The king took the surrendered weapons and let the disarmed men march off towards Southampton. The western blow to the Commons was the loss of the foot Essex had brought into the county.',
    },
    university: {
      cause: 'Parliament had split its generals, and the task that carried Essex into Cornwall left him without the recruits he expected. He camped at Bodmin, then moved his force south to Lostwithiel, posting men at Restormel and on Beacon Hill and a detachment in Fowey so the Earl of Warwick’s ships would have a harbour. Charles joined the Cornish royalists and set himself to seal the river valley against any escape except by sea.',
      what: 'High ground north and east of the town passed to the royalists, and the harbour mouth was stopped. On 31 August Sir William Balfour took the cavalry out across the river. Essex followed by water towards Plymouth, and the infantry woke under Skippon. They tried to fall back towards the port, were pushed back towards Castle Dore, and on 2 September Skippon yielded. Charles accepted the surrender that same day.',
      consequence: 'Skippon’s men handed over their arms and were allowed to leave for Southampton under escort. The horse Essex had counted on were already gone with Balfour, who had broken out on 31 August. Essex himself had left by boat for Plymouth. What remained of his command in Cornwall was a disarmed column, not an army. The king’s campaign in the west closed on that surrender at Lostwithiel.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Lostwithiel', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-lostwithiel/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Essex guided Parliament’s host south from Bodmin into Lostwithiel. He meant to stay linked with the ships at Fowey.",
    what: "King Charles drew a ring about that place. Essex slipped free. Skippon handed over the fighters who stayed.",
    consequence: "Cornwall’s push closed once marching ranks were yielded at Lostwithiel. Their riders had beforehand burst clear.",
  },
};

export const philipSkippon: EraFigure = {
  id: 'philip_skippon',
  name: 'Philip Skippon',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia calls Philip Skippon Essex’s commander of the infantry and says the earl fled by boat, leaving Skippon in command. British Battles calls him major-general and says he commanded the parliamentary rearguard. Both say the force he then led surrendered at Lostwithiel on 2 September 1644.',
  bio: {
    primary: 'Philip Skippon commanded the parliamentary troops who surrendered at Lostwithiel on 2 September 1644, after the Earl of Essex had left them.',
    secondary: 'Skippon commanded parliamentary troops under Essex during the stand at Lostwithiel. When the earl escaped by boat, the foot stayed with Skippon. On 2 September 1644 he yielded those men to King Charles I. The life kept here is that last command and the surrender in Cornwall.',
    university: 'The officer who remained once Essex had gone was Philip Skippon. He directed the parliamentary soldiers through the defence of Lostwithiel, and they were still his after the horse broke out on 31 August. On 2 September 1644 the men with him gave themselves up to the king and were marched away disarmed. What this life keeps is his direction of that surrendered force, not the flight of the general who left it.',
  },
  sources: lostwithiel1644.sources,
};

export const bodminLostwithiel1644: EraLine = {
  id: 'bodmin_lostwithiel_1644',
  name: 'Bodmin to Lostwithiel',
  from: '1644-08',
  to: '1644-09-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'The Earl of Essex marched south from Bodmin to Lostwithiel, and on 2 September 1644 the army he left there surrendered to King Charles I.',
  waypoints: [
    { name: 'Bodmin', lat: 50.4707250, lng: -4.7243205 },
    { name: 'Lostwithiel', lat: 50.4074780, lng: -4.6678178 },
  ],
  sources: lostwithiel1644.sources,
};

export const bodminLostwithiel1644Links: EraLink[] = [
  { lineId: 'bodmin_lostwithiel_1644', eventId: 'lostwithiel_1644', at: 0 },
  { lineId: 'bodmin_lostwithiel_1644', eventId: 'lostwithiel_1644', at: 1 },
];

export const secondNewbury1644: EraEvent = {
  id: 'second_newbury_1644',
  date: '1644-10-27',
  precision: 'day',
  title: 'Second Battle of Newbury',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['charles_i', 'william_waller', 'earl_of_manchester', 'prince_maurice'],
  note: 'Wikipedia and British Battles both date the fight 27 October 1644 at Speen, adjoining Newbury in Berkshire. Both name King Charles I, Prince Maurice, the Earl of Manchester and Sir William Waller. Wikipedia calls the result indecisive. British Battles says the decisive victory parliament sought did not materialise. Strengths differ, so none are stated. British Battles says the Earl of Essex was ill and left at Reading. Wikipedia lists him among the commanders, so he is not treated as the commander of the day. British Battles calls Maurice’s men Cornish. Wikipedia calls them a detachment from the west country.',
  mapNote: 'Speen, the Berkshire village beside Newbury, is where Waller and Manchester fought Charles I’s army on 27 October 1644.',
  levels: {
    primary: {
      cause: 'King Charles I lay with his army at Newbury. The Earl of Manchester and Sir William Waller brought the parliamentary hosts up against that royalist post.',
      what: 'On 27 October 1644 the fight was at Speen, a Berkshire village beside the town. Prince Maurice’s soldiers held that village, and Waller’s wing struck it.',
      consequence: 'Charles’s men were not surrounded. The parliamentary blow failed to become the crushing success its generals had wanted.',
    },
    secondary: {
      cause: 'The return from the western campaign left the king’s soldiers quartered around the Berkshire market town, with Donnington Castle on its northern edge still in royalist hands. Manchester and Waller closed on that concentration with the combined forces of parliament.',
      what: 'The twenty-seventh of October saw the assault fall on the western village. Maurice had posted his foot and horse there. Waller’s column was the arm sent against that village, while Manchester’s men were meant to press the far flank at the same hour.',
      consequence: 'The struggle ended before the king’s host could be caught between the two wings. No ruin of the royalist field army followed. Charles remained at the head of a force that had not been broken. The Commons left the field without a victory that would have ended his army.',
    },
    university: {
      cause: 'October 1644 brought a king, fresh from campaigning in the far west, face to face with the troops raised to stop any further move. The castle just north of the market town was the stronghold he had come to relieve. Two parliamentary generals, acting for the Commons, had massed their regiments for an attack rather than a blockade. A royalist detachment under Maurice was set on the western approach, so that any stroke from that quarter would meet formed soldiers.',
      what: 'The plan for the twenty-seventh was a pair of strokes delivered together. One wing was directed against the western village. The other was to fall upon the opposite face of the position, so the king would be caught between them. Maurice’s detachment received the western stroke. The second stroke did not complete the enclosure the generals had drawn, and the royalist army was not shut in.',
      consequence: 'The king’s soldiers had not been rounded up. The generals had wanted a battle that finished the royalist field force, and that finish did not come. Charles was still at the head of an army that had not surrendered. The western village had seen a hard fight, not a capitulation. Parliament left the ground without the destruction of the royalist host it had come to inflict.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Second_Battle_of_Newbury', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/second-battle-of-newbury/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Charles rested his host at Newbury. Manchester and Waller hauled Parliament’s crowds forward onto that royal perch.",
    what: "Fighting flared at Speen, a Berkshire hamlet by the place. Maurice’s fighters gripped it while Waller’s flank slammed in.",
    consequence: "Charles’s fighters were not encircled. Parliament’s strike never grew into the smash its commanders craved.",
  },
};

export const earlOfManchester: EraFigure = {
  id: 'earl_of_manchester',
  name: 'Earl of Manchester',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and British Battles both give the Earl of Manchester a parliamentary command, with Sir William Waller, at Speen on 27 October 1644. Wikipedia names the Eastern Association army he brought. British Battles says he had come south from Yorkshire after Marston Moor. Those earlier stations are not the same, so neither is stated here.',
  bio: {
    primary: 'The Earl of Manchester led a parliamentary army beside Sir William Waller at the fight in Speen on 27 October 1644.',
    secondary: 'Manchester shared direction of the Commons’ attack with Waller. He had brought his own soldiers to the Berkshire field, and on 27 October 1644 those soldiers were sent against the flank Waller was not assaulting. King Charles’s army survived the day. The life kept here is that joint command, and the attack that failed to enclose the royalists.',
    university: 'Manchester is the parliamentary general who stood with Waller over the assault at this Berkshire village. His regiments were the wing assigned to the face of the royalist line that Waller’s column did not strike. The design was to catch Charles between the two. A defence that did not collapse left the king still at the head of his host when fighting stopped. What this life holds is Manchester’s part in that unfinished encirclement, and the survival of the army he had come to destroy.',
  },
  sources: secondNewbury1644.sources,
};

export const princeMaurice: EraFigure = {
  id: 'prince_maurice',
  name: 'Prince Maurice',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and British Battles both place Prince Maurice’s troops at Speen on 27 October 1644, where Waller’s wing attacked them. British Battles calls those troops Cornish foot and horse. Wikipedia calls them a mixed detachment from the west country. The king’s army was not destroyed that day.',
  bio: {
    primary: 'Prince Maurice commanded the royalist troops who held Speen when the parliamentary attack reached that village on 27 October 1644.',
    secondary: 'Maurice was the royalist officer set over the troops on the western edge of the Newbury position. On 27 October 1644 Waller’s column struck those troops at Speen. They met the assault and were pushed back, yet the king’s army as a whole was not taken. The life is his command of that western post during the fight.',
    university: 'Maurice’s command at this action was the body of royalist soldiers posted where the western approach meets the town. Waller’s wing came against that body on 27 October 1644. The post was contested, and his men gave ground, but the larger royalist host under the king was not captured. The record that remains is of the officer who received the first stroke and did not see his sovereign’s army destroyed that afternoon.',
  },
  sources: secondNewbury1644.sources,
};

export const speen1644Place: EraLine = {
  id: 'speen_1644_place',
  name: 'Speen and Newbury',
  from: '1644-10-27',
  to: '1644-10-27',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Parliament',
  summary: 'On 27 October 1644 Waller and Manchester fought King Charles I’s army at Speen, the Berkshire village beside Newbury.',
  waypoints: [
    { name: 'Speen', lat: 51.4108503, lng: -1.3439493 },
    { name: 'Newbury', lat: 51.4020243, lng: -1.3242212 },
  ],
  sources: secondNewbury1644.sources,
};

export const speen1644Links: EraLink[] = [
  { lineId: 'speen_1644_place', eventId: 'second_newbury_1644', at: 0 },
  { lineId: 'speen_1644_place', eventId: 'second_newbury_1644', at: 1 },
];


export const bristol1643: EraEvent = {
  id: 'bristol_1643',
  date: '1643-07-26',
  precision: 'day',
  title: 'Storming of Bristol',
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['prince_rupert', 'prince_maurice', 'nathaniel_fiennes'],
  note: 'Wikipedia dates the storm from 23 to 26 July 1643 and the march-out on 27 July. British Battles dates the capture 26 July and the articles at 10 that evening. Both send Prince Rupert from Oxford and Prince Maurice against the southern side. Bath is named on the British Battles page only, so it is not a stage of the march. Both give the garrison as 300 horse and 1,500 foot. Royalist totals of about 4,500 horse and 6,000 foot sit in the summary figures of each page. A count of guns, and the town militia, are not the same in both, so they are omitted. Both record a death sentence for the surrender and a later clearance.',
  mapNote: 'The march runs from Oxford, the royalist capital Rupert left, to Bristol, the port his army stormed on 26 July 1643.',

  levels: {
    primary: {
      cause: 'Prince Rupert marched from Oxford to take Bristol after the royalists had broken Waller’s western army at Roundway Down.',
      what: 'On 26 July 1643 they stormed the port. Colonel Nathaniel Fiennes, who held it for parliament, asked for terms.',
      consequence: 'The city fell to the king. Fiennes was tried and sentenced to death for yielding it, and he was afterwards cleared.',
    },
    secondary: {
      cause: 'A wealthy harbour on the Avon still flew the Commons’ flag after Roundway. The prince set out from the royal headquarters and aimed at the northern works. His brother Maurice was ordered to bring the Cornish contingent against the far bank, so the circuit of forts could be struck from two sides at once. Inside the walls were 300 horse and 1,500 foot.',
      what: 'The blow fell on the twenty-sixth. Outer forts were carried. The governor beat for a parley. Written conditions let the defenders leave with personal belongings, and officers were to keep mounts and blades. Those conditions were broken, and the outgoing ranks were plundered.',
      consequence: 'Shipping in the anchorage, and the town itself, were now royalist. The officer who had handed the place over was accused of cowardice and condemned to die for the loss. A later clearance removed that sentence and left him free of blame.',
    },
    university: {
      cause: 'Midsummer left the parliamentary grip on the western approaches brittle. The field force that had been borrowed to stiffen Waller did not return from the down where it was ruined, and the circuit of self-contained forts was too long for the men who remained. Two royal columns were then pointed at that circuit. One had its base in the royalist capital. The other was the body Maurice already commanded in the west country, and it was sent onto the southern side of the river so the defenders could not slide men from one face to the other while the northern face was under attack.',
      what: 'A formal summons at the start of the investment was refused, and the two royal leaders agreed to strike both banks together. When the blow came, the outer line of forts did not hold. The governor asked to treat. The paper that was agreed promised free passage and private goods, with mounts and blades kept by the officers. At the gates that paper was ignored, and the outgoing files were robbed by soldiers of the winning side before they could get clear of the town.',
      consequence: 'Possession of this Atlantic harbour gave the king’s party a naval base and a door into the west. The governor’s conduct was turned into a political trial: he was condemned, then spared, and a later clearance declared him free of blame. The military result of the storm itself was simpler than the lawsuit that followed. A parliamentary stronghold had become a royalist one, and the men who marched away did so without the property the agreement had promised them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Storming_of_Bristol', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/storming-of-bristol/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Rupert set out from Oxford to grab Bristol. Roundway had already smashed Waller’s western host.",
    what: "They burst into the port. Colonel Nathaniel Fiennes, holding it for Parliament, begged for terms.",
    consequence: "The city passed to the king. Fiennes, condemned to die for yielding it, was later cleared.",
  },
};


export const nathanielFiennes: EraFigure = {
  id: 'nathaniel_fiennes',
  name: 'Nathaniel Fiennes',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and British Battles both name Colonel Nathaniel Fiennes as the officer who held Bristol and asked for terms on 26 July 1643. Both give his garrison as 300 horse and 1,500 foot. Both say he was sentenced to death for the surrender and was later cleared.',

  bio: {
    primary: 'Colonel Nathaniel Fiennes held Bristol for parliament until it was stormed on 26 July 1643, and he was later sentenced to death for the surrender.',
    secondary: 'Fiennes was the colonel parliament had set over the harbour town. On 26 July 1643 a royalist storm under Prince Rupert broke the outer forts, and he asked for terms. The garrison he had, 300 horse and 1,500 foot, could not hold the long circuit. He was condemned for giving the place up, and a later clearance lifted that sentence.',
    university: 'The officer inside the walls when the king’s men came from their capital was Nathaniel Fiennes. He refused the first summons, then asked to treat once the outer works had gone. The paper he accepted was not kept, and his soldiers were robbed as they left. A court afterwards condemned him to die for the loss of the harbour. That sentence did not stand: a later clearance declared him free of blame. What this life keeps is the defence, the surrender on 26 July 1643, and the condemnation that followed it.',
  },
  sources: bristol1643.sources,
};


export const oxfordBristol1643: EraLine = {
  id: 'oxford_bristol_1643',
  name: 'Oxford to Bristol',
  from: '1643-07',
  to: '1643-07-26',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In July 1643 Prince Rupert marched from Oxford, and on 26 July his army stormed Bristol.',
  waypoints: [
    { name: 'Oxford', lat: 51.7520131, lng: -1.2578499 },
    { name: 'Bristol', lat: 51.4538022, lng: -2.5972985 },
  ],
  sources: bristol1643.sources,
};

export const oxfordBristol1643Links: EraLink[] = [
  { lineId: 'oxford_bristol_1643', eventId: 'bristol_1643', at: 0 },
  { lineId: 'oxford_bristol_1643', eventId: 'bristol_1643', at: 1 },
];


export const seacroft1643: EraEvent = {
  id: 'seacroft_1643',
  date: '1643-03-30',
  precision: 'day',
  title: 'Battle of Seacroft Moor',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'george_goring'],
  note: 'Wikipedia and British Battles both date the fight 30 March 1643 and place it on the road from Tadcaster toward Leeds, by the village of Seacroft. Both name George Goring and Sir Thomas Fairfax. Both give about 1,000 prisoners. Wikipedia estimates as many as 200 killed. British Battles says 100 killed. The dead are not stated. Both call the ground Whinmoor and the battle Seacroft Moor. Selby is named in one telling of the gun move and not in the other.',
  mapNote: 'Fairfax left Tadcaster for Leeds on 30 March 1643 and was caught at Seacroft, the village north-east of Leeds.',

  levels: {
    primary: {
      cause: 'Sir Thomas Fairfax seized Tadcaster as a diversion, then marched his foot toward Leeds to rejoin his father.',
      what: 'On 30 March 1643 George Goring’s horse caught that column at Seacroft, north-east of Leeds, and broke it on the moor.',
      consequence: 'About 1,000 of Fairfax’s soldiers were taken prisoner. The royalist cavalry kept the field.',
    },
    secondary: {
      cause: 'The elder commander wanted his guns shifted without the earl of Newcastle falling on the slow train. The son was sent with infantry and a few mounted troops to threaten York by occupying the town on that road. The garrison there fled before he arrived, and he spent some hours slighting the works.',
      what: 'The column then set off west. A royalist cavalry general, with about twenty troops, followed and struck the rear and then the main body as it crossed the open ground. Men who had broken ranks to look for drink in the houses were ridden down. A handful of officers got clear. The rest were killed, captured or scattered.',
      consequence: 'The captives numbered about 1,000. Loss on the winning side was small. What had been a formed body of infantry was no longer a force that could stand on the open ground, and the moor stayed with the horsemen who had broken it.',
    },
    university: {
      cause: 'Northern England that spring was a war of small garrisons and slow ordnance. Ferdinando, the parliamentary lord in the West Riding, needed his cannon moved and feared a pursuit if the move were seen. He therefore sent his heir, with a detachment of pike and musket and only a thin mounted escort, to make a show against the royalist city on the Ouse. The post they were to snap up emptied itself. Hours went on pulling down banks and ditches, which used up the daylight the column would need on the road home.',
      what: 'The return leg ran west across open moor. Newcastle’s cavalry chief, twenty troops strong, found the rear before the first stretch was crossed, was driven off once, and came again when the files had straggled into cottages looking for drink. A second onset, swung round the enclosures, hit the column in flank as well as from behind. The heir and a few mounted men rode clear. The pike and shot did not.',
      consequence: 'Prisoners from that rout were reckoned at a thousand. The horsemen who had done the damage lost little. The heir got away with a few mounted men. The infantry he had led out did not come off the moor as a formed body, and the day closed with those captives in royalist hands and the open ground behind them was lost before the morning was out.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Seacroft_Moor', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-seacroft-moor/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Fairfax captured Tadcaster to fool enemy commanders. Next, his infantry headed toward Leeds to join his father.",
    what: "Goring’s horsemen intercepted the marching soldiers outside Leeds. Royalist riders scattered them across Seacroft on 30 March 1643.",
    consequence: "Royalist horsemen captured roughly 1,000 parliamentarian soldiers. Goring’s victorious riders controlled the moor.",
  },
};


export const georgeGoring: EraFigure = {
  id: 'george_goring',
  name: 'George Goring',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and British Battles both name George Goring as the royalist cavalry commander who defeated Sir Thomas Fairfax at Seacroft on 30 March 1643. Both give about 1,000 prisoners. The number of dead is not the same, so it is omitted.',

  bio: {
    primary: 'George Goring led the royalist horse that broke Sir Thomas Fairfax’s foot on Seacroft Moor on 30 March 1643.',
    secondary: 'Goring commanded the mounted troops the earl of Newcastle sent after the parliamentary column. On 30 March 1643 he caught that column on the moor by Seacroft, on the road from Tadcaster toward Leeds, and rode it down. About 1,000 men were taken. The life is that pursuit and the rout he inflicted.',
    university: 'The cavalry chief Newcastle sent to deal with the diversion was George Goring. He had about twenty troops. On 30 March 1643 he found the parliamentary foot on the open ground by the village they would call Seacroft, struck them once, and struck them again when they had straggled. The heir who commanded them got away. About a thousand of his men did not. What remains of Goring here is the mounted command that turned a march back toward Leeds into a rout.',
  },
  sources: seacroft1643.sources,
};


export const tadcasterSeacroft1643: EraLine = {
  id: 'tadcaster_seacroft_1643',
  name: 'Tadcaster to Seacroft',
  from: '1643-03-30',
  to: '1643-03-30',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 30 March 1643 Sir Thomas Fairfax marched out of Tadcaster toward Leeds and was defeated at Seacroft.',
  waypoints: [
    { name: 'Tadcaster', lat: 53.8852975, lng: -1.2595975 },
    { name: 'Seacroft', lat: 53.8221189, lng: -1.4579864 },
  ],
  sources: seacroft1643.sources,
};

export const tadcasterSeacroft1643Links: EraLink[] = [
  { lineId: 'tadcaster_seacroft_1643', eventId: 'seacroft_1643', at: 0 },
  { lineId: 'tadcaster_seacroft_1643', eventId: 'seacroft_1643', at: 1 },
];


export const chalgrove1643: EraEvent = {
  id: 'chalgrove_1643',
  date: '1643-06-18',
  precision: 'day',
  title: 'Battle of Chalgrove Field',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['prince_rupert', 'john_hampden'],
  note: 'Wikipedia and British Battles both date the raid’s departure from Oxford on 17 June 1643 and the fight at Chalgrove on 18 June. Both send the column by Chinnor. Wikipedia says Hampden died six days later. British Battles says he died on 24 June at Thame. The day and place of the death are not stated. Strengths differ, so none are stated. Stapleton’s larger force from Thame arrived too late to change the fight in both tellings.',
  mapNote: 'Rupert left Oxford on 17 June 1643, struck Chinnor, and the next day fought the pursuit at Chalgrove.',

  levels: {
    primary: {
      cause: 'Prince Rupert left Oxford on 17 June 1643 with horse, dragoons and foot to raid the parliamentary outposts.',
      what: 'He struck Chinnor, then turned and fought the pursuit at Chalgrove on 18 June.',
      consequence: 'The royalists scattered the chase. John Hampden was mortally wounded there and died of that wound.',
    },
    secondary: {
      cause: 'Essex had pushed his quarters toward the royalist capital, and a night stroke was meant to snap up outlying companies and any stores that could be carried off. The column quitted the city in the late afternoon, and it was inside the target parish before the guards were properly posted.',
      what: 'Sleeping companies were surprised. Prisoners and supplies were taken, and the raiders turned for home. A scratch pursuit under the colonel and a major of horse closed up on the road. The raiders halted, faced about, and drove that pursuit off before a larger body could join it.',
      consequence: 'The raid was a sharp royalist success, and the chase did not rally. The colonel who had led it was fatally hurt in the melee and did not survive the wound. Parliament lost the man, more than it lost the skirmish itself.',
    },
    university: {
      cause: 'June found the earl’s army quartered forward of its own base, with companies scattered through the villages south-east of the king’s wartime seat. A royal mounted stroke, leaving that seat late on the seventeenth, was aimed at those scattered companies and at whatever carted goods the outposts held. The route ran out across the country lanes until, in the early hours, it reached a parish whose men had come back exhausted from a march the day before and had set almost no watch.',
      what: 'The surprise at that parish took men in their beds. Stores and captives were swept up, and the column faced about for the return. On the way back a small mounted party, the colonel among them, caught the rear. The raiders stopped, turned, and broke that party with a charge before the reinforcements riding from the earl’s quarters could arrive and make a stand. The field of that turn is the ground the day is named for.',
      consequence: 'Royalist loss was slight, and the moral gain was not. The colonel who had joined the chase was hit in the shoulder, was carried off the ground, and died of the hurt. His removal, more than the handful of captives, was what the skirmish cost the parliamentary side. The raiders reached their own quarters. The man who had led the pursuit did not return with them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Chalgrove_Field', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-chalgrove/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Prince Rupert quit Oxford with riders and marching troops. Their aim was a sudden blow at enemy posts.",
    what: "Chinnor felt the blow first. At Chalgrove he wheeled and faced his pursuers.",
    consequence: "Pursuers were driven off in disorder. John Hampden’s killing hurt proved fatal.",
  },
};


export const johnHampden: EraFigure = {
  id: 'john_hampden',
  name: 'John Hampden',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and British Battles both name John Hampden as mortally wounded in the pursuit at Chalgrove on 18 June 1643, and both say he died of the wound. Wikipedia says six days later. British Battles says 24 June at Thame. Those details of the death are omitted.',

  bio: {
    primary: 'John Hampden was mortally wounded on 18 June 1643 pursuing Prince Rupert’s raiders, and he died of that wound after Chalgrove.',
    secondary: 'Hampden rode with the small party that chased the royalist raid back from Chinnor. At Chalgrove on 18 June 1643 the raiders turned and broke that chase. He was mortally wounded in the fight and died of it. The life is his place at the head of the pursuit, and his death from the wound he took there.',
    university: 'The parliamentary officer who closed on the returning raiders, and who did not survive the meeting, was John Hampden. The fight was at Chalgrove on 18 June 1643, after the stroke against Chinnor. He was hit in the shoulder and carried off, and the wound killed him. Rupert’s men got home. The record kept here is the officer who led that pursuit and died of what he received when the raiders turned.',
  },
  sources: chalgrove1643.sources,
};


export const oxfordChalgrove1643: EraLine = {
  id: 'oxford_chalgrove_1643',
  name: 'Oxford to Chalgrove',
  from: '1643-06-17',
  to: '1643-06-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 17 June 1643 Prince Rupert left Oxford, raided Chinnor, and the next day fought the pursuit at Chalgrove.',
  waypoints: [
    { name: 'Oxford', lat: 51.7520131, lng: -1.2578499 },
    { name: 'Chinnor', lat: 51.7013543, lng: -0.9111593 },
    { name: 'Chalgrove', lat: 51.6679467, lng: -1.0800624 },
  ],
  sources: chalgrove1643.sources,
};

export const oxfordChalgrove1643Links: EraLink[] = [
  { lineId: 'oxford_chalgrove_1643', eventId: 'chalgrove_1643', at: 0 },
  { lineId: 'oxford_chalgrove_1643', eventId: 'chalgrove_1643', at: 1 },
  { lineId: 'oxford_chalgrove_1643', eventId: 'chalgrove_1643', at: 2 },
];

export const wakefield1643: EraEvent = {
  id: 'wakefield_1643',
  date: '1643-05',
  precision: 'month',
  title: 'Capture of Wakefield',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'george_goring'],
  note: 'Wikipedia dates the storm 21 May 1643 and places Howley Hall to the northeast of Wakefield. British Battles dates the attack 20 May 1643 and places the hall about seven miles to the north-west. Both send Sir Thomas Fairfax from Howley Hall against the town, and both name George Goring with the royalist garrison. Troop totals and the count of prisoners differ, so none are stated. Goring in his nightshirt is on the Wikipedia page only.',
  mapNote: 'In May 1643 Sir Thomas Fairfax’s men left Howley Hall and stormed the royalist garrison at Wakefield.',
  levels: {
    primary: {
      cause: 'Sir Thomas Fairfax meant to strike the royalist garrison of Wakefield and to free men taken at Seacroft.',
      what: 'In May 1643 his soldiers left Howley Hall, attacked the town, and forced a way into Wakefield.',
      consequence: 'The royalist garrison was overrun. George Goring, who commanded it for the king, lost the town.',
    },
    secondary: {
      cause: 'A parliamentary reverse in the West Riding had left a batch of their riders in enemy hands. The local general wanted captives he could trade, so that those riders might come home. A market town packed with a royalist garrison was the place he picked for a night rush.',
      what: 'Foot and horse met at a country house after dark and went on toward the borough. The blow fell in the small hours, before the defenders had stood to arms. Streets were forced house by house. Men caught in their quarters never formed a line that stood, and the marketplace was taken.',
      consequence: 'The borough passed to the Commons. Its royalist commander did not save the men he had inside the streets, and the captives wanted for an exchange were taken. A district that had looked royalist after the earlier defeat had a parliamentary town again.',
    },
    university: {
      cause: 'Spring in that part of Yorkshire had already swung twice, and a body of troopers raised for the Commons was still shut up after a lost fight on open moor. Their general chose not to wait on help from further south. He drew foot and mounted men out of the clothing towns, brought them together at a gentleman’s house once night had fallen, and pointed the whole party at the borough where the king’s horse commander lay with the garrison.',
      what: 'The rendezvous was midnight. From the house the column took the road and came against the borough while most of the defenders were still in bed. Two hours of street fighting opened a way through. A countercharge, led by a man who had only just risen, did not restore the line. The borough’s gates and its marketplace were no longer in royalist keeping. The surprise, begun from that midnight meeting, was complete before the garrison could rally.',
      consequence: 'What the night produced was a town that changed hands, and a bag of prisoners large enough to bargain with. The horse commander who had been asleep at the start was among those who could not get the garrison clear. Men taken on the moor earlier in the year now had a chance of exchange. The district’s balance, which that moor fight had seemed to settle, was open again.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Capture_of_Wakefield', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/battle-of-wakefield/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Young Fairfax wanted Wakefield cleared of the king’s fighters. He also hoped Seacroft’s captives would come home.",
    what: "His column slipped away from Howley Hall. Soon Wakefield’s streets filled with his fighters.",
    consequence: "Those defenders could not hold on. George Goring saw the place slip from his grasp.",
  },
};

export const howleyWakefield1643: EraLine = {
  id: 'howley_wakefield_1643',
  name: 'Howley Hall to Wakefield',
  from: '1643-05',
  to: '1643-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'In May 1643 Sir Thomas Fairfax’s men left Howley Hall and stormed the royalist garrison at Wakefield.',
  waypoints: [
    { name: 'Howley Hall', lat: 53.7221492, lng: -1.6150276 },
    { name: 'Wakefield', lat: 53.6829541, lng: -1.4967286 },
  ],
  sources: wakefield1643.sources,
};

export const howleyWakefield1643Links: EraLink[] = [
  { lineId: 'howley_wakefield_1643', eventId: 'wakefield_1643', at: 0 },
  { lineId: 'howley_wakefield_1643', eventId: 'wakefield_1643', at: 1 },
];

export const prague1757: EraEvent = {
  id: 'prague_1757',
  date: '1757-05-06',
  precision: 'day',
  title: 'Battle of Prague',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'Austria'],
  figures: ['frederick_ii_prussia', 'charles_of_lorraine', 'schwerin'],
  note: 'Wikipedia and British Battles both date the battle 6 May 1757. Wikipedia calls the village Štěrboholy and also Sterbohol, beside Prague. British Battles spells it Sterbohol. Strengths differ, so none are stated. Wikipedia says Count Browne died of his wounds. British Battles says he was already ill with tuberculosis. He is not given a separate life here. The Prussian columns did not leave one shared town, so the line is the village of the fight. Prague itself is the city the beaten army fell back on, not a second stage.',
  mapNote: 'On 6 May 1757 Frederick the Great’s Prussians defeated the Austrians at Štěrboholy, the village beside Prague, and Field Marshal Schwerin was killed.',
  levels: {
    primary: {
      cause: 'Frederick the Great brought a Prussian army against the Austrians who had gathered to cover Prague.',
      what: 'On 6 May 1757 they fought at Štěrboholy, the village beside the city, and the Prussians won the field.',
      consequence: 'It was a costly Prussian victory. Field Marshal Schwerin was killed, and the Austrians fell back toward Prague.',
    },
    secondary: {
      cause: 'Charles of Lorraine stood with the Austrian host on the eastern side of the Bohemian capital, Browne beside him, while a Prussian king who had come down out of Saxony closed the distance. The ground they were about to dispute was not the streets inside the walls. It was a village a short way off, where the Austrian flank could be reached.',
      what: 'The collision of 6 May fell on that village. Prussian foot and horse were pushed in against grenadiers and guns. Schwerin, the senior Prussian marshal after the king, was killed by fire as the attack went in. The Austrian line on that side gave way, and the greater part of it streamed back on the capital.',
      consequence: 'A king’s victory had been bought with a marshal. The beaten host was inside the cover of the city, not destroyed on the village ground. What the morning decided was possession of the field outside the walls, and the death of the officer who had urged the blow. The capital itself had not been stormed.',
    },
    university: {
      cause: 'Bohemia in the first spring of this war was the ground a Prussian king chose for a blow before his enemies could gather. Several corps, raised in different provinces, were pointed at the same capital. The Austrian answer was a position east of the houses, under Charles of Lorraine, with Browne still in the field though already a sick man. The village in front of that position, not the bridge or the square, was where a battle could be forced.',
      what: 'Daylight on the sixth of May put Prussian columns onto the village and the ground between it and the next hamlets. Guns on the rise punished the first infantry push. The marshal who had pressed for speed was hit and killed while the attack was still being driven home. Cavalry then broke the flank that had been hurried across to meet them, and the defenders’ order on that wing collapsed back toward the walls.',
      consequence: 'The field outside the capital belonged to the king, and the price was printed in the loss of a marshal as much as in the lists of the dead. Charles got the remainder of his host into the city. No storm of the streets followed that morning. The siege came afterwards, and it is another story. What ended on the village ground was an Austrian line, and the life of the Prussian officer who had insisted on striking it at once.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Prague_(1757)', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-prague/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Frederick the Great led Prussians toward Prague. Austrians had massed there to shield it.",
    what: "They clashed in the hamlet next to Prague. The Prussians came off best.",
    consequence: "It cost the Prussians dearly. Schwerin died, and the Austrians recoiled on Prague.",
  },
};

export const schwerin: EraFigure = {
  id: 'schwerin',
  name: 'Field Marshal Schwerin',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'Wikipedia says Kurt Christoph Graf von Schwerin was killed by enemy fire at the battle on 6 May 1757. British Battles says Field Marshal Schwerin was killed while leading his own regiment into the attack, after seizing the colours. The regiment and the colours are on that page only. Browne, the Austrian marshal, is not this life.',
  bio: {
    primary: 'Field Marshal Schwerin was killed on 6 May 1757 in the Prussian attack at Štěrboholy, beside Prague.',
    secondary: 'Schwerin was the senior Prussian marshal with Frederick at the village east of the Bohemian capital. On 6 May 1757, as the attack went in, enemy fire killed him. The king’s army still took the field. The life kept here is that command beside the king, and his death in the attack.',
    university: 'The officer killed outside the Bohemian capital on 6 May 1757 is Field Marshal Schwerin, also named Kurt Christoph Graf von Schwerin. He stood with Frederick over the Prussian host, and he was among those who pressed for a blow at the village rather than a delay. Fire cut him down while the attack was being driven in. The army he had helped to bring there still won the ground. What this life holds is his place that morning, and his death on it, not a later siege and not the Austrian marshal who was also hit.',
  },
  sources: prague1757.sources,
};

export const sterboholy1757Place: EraLine = {
  id: 'sterboholy_1757_place',
  name: 'Štěrboholy and Prague',
  from: '1757-05-06',
  to: '1757-05-06',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia',
  summary: 'On 6 May 1757 Frederick the Great’s Prussians defeated the Austrians at Štěrboholy, beside Prague, and Schwerin was killed.',
  waypoints: [
    { name: 'Štěrboholy', lat: 50.0735698, lng: 14.5526409 },
    { name: 'Prague', lat: 50.0874654, lng: 14.4212535 },
  ],
  sources: prague1757.sources,
};

export const sterboholy1757Links: EraLink[] = [
  { lineId: 'sterboholy_1757_place', eventId: 'prague_1757', at: 0 },
  { lineId: 'sterboholy_1757_place', eventId: 'prague_1757', at: 1 },
];

export const wilhelmsthal1762: EraEvent = {
  id: 'wilhelmsthal_1762',
  date: '1762-06-24',
  precision: 'day',
  title: 'Battle of Wilhelmsthal',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Britain', 'Hanover', 'France'],
  figures: ['ferdinand_of_brunswick', 'prince_de_soubise', 'duc_destrees'],
  note: 'Wikipedia spells the place Wilhelmsthal and dates the battle 24 June 1762, near Calden. British Battles spells it Wilhelmstahl, dates the same day, and places it in north-west Germany. Calden is not on the British Battles page, so the line uses the shared name. Both give Ferdinand 50,000 men and the French 70,000. Wikipedia adds that only 18,000 of the French were engaged, and it prints casualty figures British Battles does not match, so those figures are omitted. Grebenstein is named on the British Battles page only. Cassel, taken in November, is a later capture on the Wikipedia page. The French flight toward Kassel is not the same road, so it is not drawn.',
  mapNote: 'On 24 June 1762 Prince Ferdinand of Brunswick, with 50,000 men, defeated a French army of 70,000 at Wilhelmsthal.',
  levels: {
    primary: {
      cause: 'A French army under Soubise and the Duc d’Estrées pushed once more to take Hanover before the war could end.',
      what: 'On 24 June 1762 Prince Ferdinand of Brunswick, with 50,000 men, defeated those 70,000 French at Wilhelmsthal.',
      consequence: 'The French were beaten and drew off. Their chance of occupying Hanover was gone, and Ferdinand’s army kept the field.',
    },
    secondary: {
      cause: 'France had spent the war trying to lay hands on the electorate, so that captured colonies might be bargained home. By the summer of 1762 that hope was wearing thin, and Soubise with d’Estrées was given one more thrust. Ferdinand of Brunswick, the allied commander, had 50,000 men in front of them. The French total was 70,000.',
      what: 'The meeting was on 24 June, at Wilhelmsthal. Ferdinand worked around both flanks. A column in front and another in rear broke the French centre under Stainville. Soubise and d’Estrées could not keep the mass of their army in the fight.',
      consequence: 'Allied victory closed the day. The larger French host left the ground, and the electorate they had come to occupy stayed out of their hands. Ferdinand was still the commander in the field when this last large action of his army was over. Peace was a later paper. The hamlet marks the defeat that ended the French push.',
    },
    university: {
      cause: 'The western theatre in 1762 was no longer a struggle either court expected to reopen for many seasons. Paris wanted one success on the Weser side, enough to trade against islands already lost at sea. Two French marshals, Soubise and d’Estrées, were the men set to get it, at the head of 70,000. Opposite them Ferdinand of Brunswick kept an allied mix of British, Hanoverian, Hessian and Prussian regiments, counted at 50,000, and he did not mean to receive their thrust sitting still.',
      what: 'The twenty-fourth of June is the day. Ferdinand’s columns passed the enemy flanks and came in on a centre held by Stainville, one body at the front and another at the back. That double blow took thousands out of the fight as prisoners and broke the stand. The rest of the French host, too large to have been all engaged, could not repair the hole. Wilhelmsthal is the name of that ground.',
      consequence: 'No French occupation of the electorate followed. The army that had come for that occupation left the field and made for the Fulda. Ferdinand remained in command of the allies who had stopped them. A later capture of the regional city, and the treaty that closed the war, sit after this morning. What the ground records is the last large defeat of that French push, inflicted by an allied force smaller than the host it faced, and enough to finish the campaign.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wilhelmsthal', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-wilhelmstahl/', publisher: 'British Battles' },
  ],
  story: {
    cause: "A French host under Soubise and Estrees lunged again. Hanover was the prize they wanted.",
    what: "Ferdinand of Brunswick beat the larger French host at Wilhelmsthal. His own host was the smaller one.",
    consequence: "The French were whipped and pulled away. Seizing Hanover was no longer possible. Ferdinand’s host stayed in possession of the ground.",
  },
};

export const ducDestrees: EraFigure = {
  id: 'duc_destrees',
  name: 'Duc d’Estrées',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Duc d’Estrées. British Battles styles him the Duc D’Estrées. Both name him, with Prince Soubise, over the French army of 70,000 that Prince Ferdinand of Brunswick defeated at Wilhelmsthal on 24 June 1762. Soubise already has a life and is not repeated here.',
  bio: {
    primary: 'The Duc d’Estrées commanded, with Soubise, the French army of 70,000 that Ferdinand defeated at Wilhelmsthal on 24 June 1762.',
    secondary: 'D’Estrées was one of the two French commanders sent, in the last summer of the war, to occupy Hanover. Soubise stood with him over an army of 70,000. On 24 June 1762 Prince Ferdinand of Brunswick, with 50,000 allies, defeated them at Wilhelmsthal. The life is his share of that lost command.',
    university: 'The marshal set beside Soubise over the last French push against the electorate is the Duc d’Estrées. Their combined host was counted at 70,000. Ferdinand of Brunswick met them on 24 June 1762 at Wilhelmsthal with 50,000 men, worked around the flanks, and broke the centre. The army d’Estrées had helped to bring there left the field. What this life keeps is that joint command and that defeat, not Soubise’s earlier battles and not the peace that followed.',
  },
  sources: wilhelmsthal1762.sources,
};

export const wilhelmsthal1762Place: EraLine = {
  id: 'wilhelmsthal_1762_place',
  name: 'Wilhelmsthal and Kassel',
  from: '1762-06-24',
  to: '1762-06-24',
  domain: 'land',
  routeKind: 'march',
  mover: 'Brunswick',
  summary: 'On 24 June 1762 Prince Ferdinand of Brunswick defeated a French army at Wilhelmsthal, and the French streamed away towards Kassel.',
  waypoints: [
    { name: 'Wilhelmsthal', lat: 51.3904531, lng: 9.4148428 },
    { name: 'Kassel', lat: 51.3157833, lng: 9.4978479 },
  ],
  sources: wilhelmsthal1762.sources,
};

export const wilhelmsthal1762Links: EraLink[] = [
  { lineId: 'wilhelmsthal_1762_place', eventId: 'wilhelmsthal_1762', at: 0 },
  { lineId: 'wilhelmsthal_1762_place', eventId: 'wilhelmsthal_1762', at: 1 },
];

export const emsdorf1760: EraEvent = {
  id: 'emsdorf_1760',
  date: '1760-07',
  precision: 'month',
  title: 'Battle of Emsdorf',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Britain', 'Hanover', 'France'],
  figures: ['hereditary_prince_hesse', 'glaubitz'],
  note: 'Wikipedia dates the fight 16 July 1760 at Emsdorf in Hesse. British Battles heads the day as 14 July 1760, and also says the column left Fritzlar on 15 July and found Glaubitz at Emsdorf the next day. The day is not used. Prince Ferdinand is named on the British Battles page only. Both name the hereditary prince of Hesse-Kassel, called the Erbprinz on that page, against Marechal de Camp Glaubitz, and both put each force at about 3,000.',
  mapNote: 'In July 1760 the hereditary prince of Hesse-Kassel, with about 3,000 men, defeated Glaubitz’s French force of about the same size at Emsdorf.',
  levels: {
    primary: {
      cause: 'A French depot at Marburg still fed the army on that front, and a raid was sent to break the line that supplied it.',
      what: 'In July 1760 the hereditary prince of Hesse-Kassel, with about 3,000 men, caught Glaubitz and about 3,000 French troops at Emsdorf.',
      consequence: 'Glaubitz was beaten off the village. The prince’s column kept the ground, and that French detachment did not form there again.',
    },
    secondary: {
      cause: 'The French communications in Hesse still ran through a magazine town, and a blow there was worth more than another meeting of the main hosts. The heir of Hesse-Kassel gathered Hanoverian battalions, Hessian foot, jägers and the new British light dragoons, about 3,000 together, and aimed them at Marburg.',
      what: 'They found the French-paid German regiments at their meal in a Hessian village, quite unsuspecting. Musketry from the Hessian battalions struck the companies that managed to stand. Light parties closed the side lanes. The British dragoons then rode into the files that tried to get clear of the houses.',
      consequence: 'The village stayed with the raiders. A posted body of that strength ceased to be a formed corps on the road that led towards the magazine. The heir’s column kept the ground it had taken, and Glaubitz did not restore a line.',
    },
    university: {
      cause: 'High summer in 1760 left the war in western Germany a struggle over roads and magazines as much as over the main hosts. An inland depot at Marburg, on the French communications, was the target of a raid. The detachment picked for the errand mixed Hanoverian foot with men raised in Hesse, jägers, and one British mounted regiment formed for this sort of work. Their chief was the heir of the Hessian house, and the whole party numbered about 3,000, matching the guard it would meet.',
      what: 'Contact came while the opposing German battalions, serving for France, were at food in a village of that same district, with scarcely a sentry out. The first minutes belonged to surprise. Companies that got into line met a heavy fire from the Hessian half of the attack, and parties that tried the side paths found them already stopped by the light troops. British dragoons then struck the retirement, so that a withdrawal which had begun in ranks finished as a scatter over the fields beyond the houses.',
      consequence: 'Glaubitz’s posted body was broken, and the heir who led the mixed column still held the village when the firing died. About 3,000 French-paid soldiers had been taken off the communications that ran towards the magazine at Marburg. The guard that had sat down to eat in Emsdorf was no longer a formed body on that road, which was the military point of the afternoon.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Emsdorf', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/seven-years-war/battle-of-emsdorf/', publisher: 'British Battles' },
  ],
  story: {
    cause: "A French store at Marburg kept feeding that front. A blow set off to snap the route stocking it.",
    what: "That July Hesse-Kassel’s prince caught Glaubitz at Emsdorf. Each side had a few thousand fighters.",
    consequence: "Glaubitz was shoved clear of the hamlet. The prince’s column stayed on that spot. That French band never re-formed there.",
  },
};

export const hereditaryPrinceHesse: EraFigure = {
  id: 'hereditary_prince_hesse',
  name: 'Hereditary Prince of Hesse-Kassel',
  role: 'commander',
  country: 'Hesse-Kassel',
  allegiance: 'Hanover',
  note: 'Wikipedia calls him the Prince of Hesse-Kassel and, in the summary line, the Hereditary Prince of Hesse-Kassel. British Battles calls him the Erbprinz of Hesse-Kassel. Both give him about 3,000 men against Glaubitz at Emsdorf in July 1760. Ferdinand of Brunswick, who sent the raid on the British Battles page, is not given a second life here.',
  bio: {
    primary: 'The hereditary prince of Hesse-Kassel led about 3,000 men who defeated Glaubitz at Emsdorf in July 1760.',
    secondary: 'He led the column aimed at the French magazine at Marburg. In July 1760 he took Hanoverian and Hessian battalions, jägers and British dragoons, about 3,000 in all, and caught Glaubitz’s men at their meal in Emsdorf. The French-paid detachment was broken, and he kept the village.',
    university: 'The officer at the head of the raid on the inland magazine was the heir of Hesse-Kassel, the hereditary prince. His column mixed Hanoverian foot, Hessian battalions, jägers and one new British light-dragoon regiment, and it was counted at about 3,000, the same size as the guard it was about to meet. In July 1760 that guard, German regiments in French pay under Glaubitz, was surprised at Emsdorf. The prince’s attack broke it. What this life keeps is that command, that village, and the defeat he inflicted there.',
  },
  sources: emsdorf1760.sources,
};

export const glaubitz: EraFigure = {
  id: 'glaubitz',
  name: 'Glaubitz',
  role: 'commander',
  country: 'France',
  allegiance: 'France',
  note: 'Wikipedia styles him Marechal de Camp von Glaubitz and, in the summary line, Baron von Glaubitz. British Battles styles him Marechal de Camp Glaubitz. Both put his force at about 3,000 and both place his defeat at Emsdorf in July 1760.',
  bio: {
    primary: 'Glaubitz commanded the French force of about 3,000 that the hereditary prince of Hesse-Kassel defeated at Emsdorf in July 1760.',
    secondary: 'Marechal de Camp Glaubitz held the German regiments in French pay that were posted by the magazine road. In July 1760, with about 3,000 men, he was caught at Emsdorf while his soldiers were at their meal. Hessian fire and British dragoons broke the detachment, and he did not keep the village.',
    university: 'The officer on the French side of this village fight was Glaubitz, a marechal de camp set over German battalions hired into French service, with hussars and light troops, about 3,000 altogether. They were the local guard on the communications that ran towards the magazine at Marburg. In July 1760 the hereditary prince of Hesse-Kassel came on them at Emsdorf before they had stood to arms. Glaubitz got some companies into line and tried to get the rest away. He failed. The life recorded here is that lost command, and the afternoon on which his detachment ceased to be a formed body on that road.',
  },
  sources: emsdorf1760.sources,
};

export const emsdorf1760Place: EraLine = {
  id: 'emsdorf_1760_place',
  name: 'Emsdorf and Marburg',
  from: '1760-07',
  to: '1760-07',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Hesse-Kassel',
  summary: 'In July 1760 the hereditary prince of Hesse-Kassel defeated a French force of about 3,000 at Emsdorf, on the road toward Marburg.',
  waypoints: [
    { name: 'Emsdorf', lat: 50.8670706, lng: 8.9854002 },
    { name: 'Marburg', lat: 50.8090106, lng: 8.7704695 },
  ],
  sources: emsdorf1760.sources,
};

export const emsdorf1760Links: EraLink[] = [
  { lineId: 'emsdorf_1760_place', eventId: 'emsdorf_1760', at: 0 },
  { lineId: 'emsdorf_1760_place', eventId: 'emsdorf_1760', at: 1 },
];

export const kesselsdorf1745: EraEvent = {
  id: 'kesselsdorf_1745',
  date: '1745-12-15',
  precision: 'day',
  title: 'Battle of Kesselsdorf',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['Prussia', 'Saxony', 'Austria'],
  figures: ['leopold_of_anhalt', 'field_marshal_rutowsky'],
  note: 'Wikipedia and British Battles both date the battle 15 December 1745 and place it at Kesselsdorf in Saxony, in front of Dresden. A picture caption on the British Battles page prints 1747, while the date line and the account print 1745, so 1745 is the year used. Strengths differ, 32,000 on the Wikipedia summary against 21,000 foot and 9,000 horse on the British Battles page, so none are stated. Leipzig and Meissen are in the Wikipedia advance only. The Treaty of Dresden is on the British Battles page only.',
  mapNote: 'On 15 December 1745 Leopold of Anhalt-Dessau defeated Field Marshal Rutowsky’s Saxon army at Kesselsdorf, near Dresden.',
  levels: {
    primary: {
      cause: 'In the Second Silesian War a Saxon army under Field Marshal Rutowsky, with an Austrian contingent, held Kesselsdorf to cover Dresden.',
      what: 'On 15 December 1745 Leopold of Anhalt-Dessau, the Old Dessauer, attacked that position and took the town.',
      consequence: 'The Prussians won the field. Rutowsky’s Saxons were defeated and did not keep Kesselsdorf.',
    },
    secondary: {
      cause: 'Saxony was still in the war beside Austria, and its capital was the point a Prussian army was closing on. Field Marshal Rutowsky put the Saxon army, and the Austrians who had joined him, into a position at Kesselsdorf so that Dresden would not lie open. Leopold of Anhalt-Dessau, already called the Old Dessauer, was the veteran coming against that post.',
      what: 'The meeting was on 15 December 1745. The Saxons stood on a line that ran from the town towards the Elbe, with the Austrian contingent on the riverward side. Leopold attacked them at Kesselsdorf. The Saxon formation in the town gave way, and the post that had covered the way to Dresden was lost.',
      consequence: 'A Prussian victory closed the day. The army Rutowsky had posted at Kesselsdorf was beaten on the field it had chosen. Dresden is the city that position had been meant to shield, and the shield failed on the ground outside the capital. The covering stand was over.',
    },
    university: {
      cause: 'Late in 1745 the Second Silesian War had narrowed to whether Saxony could still keep a field army between the Prussians and its own capital. Austria had put a contingent beside the Saxons, and Field Marshal Rutowsky was the officer over that combined post. He chose ground at Kesselsdorf, a town in Saxony on the Dresden side of the advance, and he drew his line from the houses out towards the Elbe. The Prussian general coming up was Leopold of Anhalt-Dessau, long in service and known to his own men as the Old Dessauer.',
      what: 'On 15 December 1745 the armies met at that town. Rutowsky’s Saxons held the line running from Kesselsdorf towards the river, and the Austrians who had joined him stood on the riverward part of it. Leopold sent his infantry against the town. The Saxon hold there was broken. Once that end of the line was gone, the rest of the position, stretched towards the Elbe, could not be kept as a covering stand in front of Dresden.',
      consequence: 'Leopold had the field. The post Rutowsky had placed at Kesselsdorf, meant to stand between a Prussian army and Dresden, did not survive the day. The Austrian contingent beside the Saxons did not alter that result. What 15 December 1745 decided in Saxony was the loss of the covering position and a clear Prussian victory over the Saxon army on the ground it had chosen that morning.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kesselsdorf', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/frederick-the-great-wars/the-battle-of-kesselsdorf/', publisher: 'British Battles' },
  ],
  story: {
    cause: "Rutowsky’s Saxons, with Austrian helpers, gripped Kesselsdorf. They meant to shield Dresden in the Second Silesian War.",
    what: "Leopold rushed Kesselsdorf and seized the place. The Old Dessauer led that blow.",
    consequence: "The Prussians carried the day. Rutowsky’s Saxons were whipped and lost Kesselsdorf.",
  },
};

export const leopoldOfAnhalt: EraFigure = {
  id: 'leopold_of_anhalt',
  name: 'Leopold of Anhalt-Dessau',
  role: 'commander',
  country: 'Prussia',
  allegiance: 'Prussia',
  note: 'Wikipedia names him Leopold I, Prince of Anhalt-Dessau, and the Old Dessauer. British Battles names him Prinz Leopold of Anhalt-Dessau, the Old Dessauer. Both give him the Prussian command that defeated Rutowsky at Kesselsdorf on 15 December 1745.',
  bio: {
    primary: 'Leopold of Anhalt-Dessau, the Old Dessauer, commanded the Prussians who defeated the Saxons at Kesselsdorf on 15 December 1745.',
    secondary: 'He was the veteran Prussian prince sent against the Saxon army that Field Marshal Rutowsky had posted at Kesselsdorf to cover Dresden. On 15 December 1745 he attacked the town and broke the Saxon hold there, and he won the field. The life is that command and that victory over the covering army.',
    university: 'The Prussian general at Kesselsdorf was Leopold, prince of Anhalt-Dessau, whom his army called the Old Dessauer. In the Second Silesian War he was the officer closing on the Saxon post that covered Dresden. On 15 December 1745 he attacked the town where Rutowsky had made his stand, and his foot broke the Saxon hold. The position between his army and the Saxon capital was gone by the end of the day. What is kept here is his command that morning and the defeat he inflicted, not the king’s separate column and not the peace that followed the campaign.',
  },
  sources: kesselsdorf1745.sources,
};

export const fieldMarshalRutowsky: EraFigure = {
  id: 'field_marshal_rutowsky',
  name: 'Field Marshal Rutowsky',
  role: 'commander',
  country: 'Saxony',
  allegiance: 'Saxony',
  note: 'Wikipedia and British Battles both name Field Marshal Rutowsky as the Saxon commander at Kesselsdorf on 15 December 1745, with an Austrian contingent beside him. British Battles also gives him the personal name Frederick. The personal name is not required for the life.',
  bio: {
    primary: 'Field Marshal Rutowsky commanded the Saxon army, with an Austrian contingent, that Leopold of Anhalt-Dessau defeated at Kesselsdorf on 15 December 1745.',
    secondary: 'Rutowsky posted the Saxons at Kesselsdorf so that Dresden would stay covered, and an Austrian contingent stood with him on the line towards the Elbe. On 15 December 1745 the Old Dessauer attacked the town and broke that post. Rutowsky did not keep the field, and the covering position was lost.',
    university: 'The officer set over the Saxon army in front of Dresden was Field Marshal Rutowsky. He had Austrian troops beside his own, and he made Kesselsdorf the town end of a line meant to stop the Prussians short of the capital, the line running on towards the Elbe. On 15 December 1745 Leopold of Anhalt-Dessau struck that town. The Saxon hold did not last. Rutowsky’s men lost the position they had taken up to shield Dresden. This life is that covering command and its loss on that December day.',
  },
  sources: kesselsdorf1745.sources,
};

export const kesselsdorf1745Place: EraLine = {
  id: 'kesselsdorf_1745_place',
  name: 'Kesselsdorf and Dresden',
  from: '1745-12-15',
  to: '1745-12-15',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia',
  summary: 'On 15 December 1745 Leopold of Anhalt-Dessau defeated Field Marshal Rutowsky’s Saxon army at Kesselsdorf, near Dresden.',
  waypoints: [
    { name: 'Kesselsdorf', lat: 51.0326735, lng: 13.5881471 },
    { name: 'Dresden', lat: 51.0493286, lng: 13.7381437 },
  ],
  sources: kesselsdorf1745.sources,
};

export const kesselsdorf1745Links: EraLink[] = [
  { lineId: 'kesselsdorf_1745_place', eventId: 'kesselsdorf_1745', at: 0 },
  { lineId: 'kesselsdorf_1745_place', eventId: 'kesselsdorf_1745', at: 1 },
];

export const basingHouse1645: EraEvent = {
  id: 'basing_house_1645',
  date: '1645-10-14',
  precision: 'day',
  title: 'Storming of Basing House',
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['oliver_cromwell', 'marquess_of_winchester'],
  note: 'Wikipedia and British Battles both date the storm 14 October 1645 and name Oliver Cromwell against John Paulet, fifth Marquess of Winchester, at Basing House by Basingstoke in Hampshire. Both record the later order that the house be totally slighted and demolished. British Battles calls the marquess a senior Catholic. Wikipedia records Roman Catholics and priests among the garrison. Garrison strengths and the number of dead are not the same, so they are omitted. Heavy guns on the British Battles page belong to Waller’s earlier attempt, not to this storm.',
  mapNote: 'On 14 October 1645 Oliver Cromwell’s men stormed Basing House at Basingstoke, and parliament ordered the house slighted and demolished.',
  levels: {
    primary: {
      cause: 'The Marquess of Winchester had held Basing House for the king through repeated attacks by parliament’s armies.',
      what: 'On 14 October 1645 Oliver Cromwell’s soldiers stormed the house at Basingstoke in Hampshire.',
      consequence: 'The garrison was overcome. Parliament ordered what remained of the house to be slighted and demolished.',
    },
    secondary: {
      cause: 'A great Hampshire seat, owned by John Paulet, fifth Marquess of Winchester, had been turned into a royalist stronghold on the road from London towards the west, and it had already survived more than one attempt to take it. By the autumn of 1645 parliament could send Oliver Cromwell to finish a house the king’s field forces could no longer keep.',
      what: 'Cromwell brought his men up to the works at Basingstoke. On the morning of 14 October 1645 the house was stormed. The men inside could not hold the circuit once the storm broke in. Winchester’s garrison was overrun in the buildings he had defended from the war’s early years.',
      consequence: 'Possession passed to parliament. By a later order the house was slighted and demolished, and the materials were free to anyone who would carry them off. A royalist seat that had outlasted earlier attacks did not outlast the storm of 14 October.',
    },
    university: {
      cause: 'From the opening autumn of the civil war a nobleman’s palace in Hampshire had been filled with a royal garrison. It stood on the main road from London towards the west country, and parties from the house could trouble that road. John Paulet, Marquess of Winchester, owned the seat and stayed with its defence. Parliamentary columns had tried the place more than once and had been kept out. In 1645 those outlying posts could be taken in turn, and Oliver Cromwell was given the last attack on Basing House.',
      what: 'The last attack fell in October. On the morning of 14 October 1645 Cromwell’s soldiers stormed the house at Basingstoke. Fighting through the buildings overran the defenders who had held them. Winchester, owner of the seat as well as its commander, could not keep a formed body inside. The parliamentary foot were through the works before that morning ended, and the long defence of the Hampshire house was finished.',
      consequence: 'Parliament resolved that the house and its walls be totally slighted and demolished, the materials free to anyone who would carry them off. The military post was not rebuilt. A seat that had been a royalist stronghold through earlier attacks ended as a demolished house, and the marquess who had defended it lost both the garrison and the building. Cromwell’s men had taken Basing House on 14 October 1645.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Basing_House', publisher: 'Wikipedia' },
    { url: 'https://www.britishbattles.com/english-civil-war/siege-of-basing-house/', publisher: 'British Battles' },
  ],
  story: {
    cause: "The Marquess of Winchester kept Basing House for the king. Parliament’s hosts had struck it again and again.",
    what: "Cromwell’s fighters burst into the Basingstoke house. They poured inside that Hampshire stronghold.",
    consequence: "The defenders were crushed. Parliament told crews to ruin and pull down whatever still stood.",
  },
};

export const marquessOfWinchester: EraFigure = {
  id: 'marquess_of_winchester',
  name: 'Marquess of Winchester',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and British Battles both name John Paulet, fifth Marquess of Winchester, as the owner who defended Basing House until Oliver Cromwell stormed it on 14 October 1645. Both record the order to slight and demolish the house.',
  bio: {
    primary: 'John Paulet, Marquess of Winchester, owned Basing House and held it for the king until Cromwell stormed it on 14 October 1645.',
    secondary: 'Winchester turned his Hampshire seat into a royalist garrison on the London road and defended it through earlier attacks. On 14 October 1645 Oliver Cromwell’s men stormed the house. The marquess lost the post, and parliament ordered the building slighted and demolished. The life is that long defence and the storm that ended it.',
    university: 'The owner who stayed inside Basing House was John Paulet, fifth Marquess of Winchester. He garrisoned the Hampshire seat for King Charles and held it when earlier parliamentary forces drew off. On 14 October 1645 Oliver Cromwell’s soldiers stormed the house at Basingstoke, and the garrison Paulet had kept there was overrun. Parliament afterwards ordered the remains slighted and demolished. What this life keeps is his ownership, his defence, and the loss of the house on that October morning.',
  },
  sources: basingHouse1645.sources,
};

export const basingHouse1645Place: EraLine = {
  id: 'basing_house_1645_place',
  name: 'Basing House and Basingstoke',
  from: '1645-10-14',
  to: '1645-10-14',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Parliament',
  summary: 'On 14 October 1645 Oliver Cromwell’s men stormed Basing House at Basingstoke, and parliament ordered the house slighted and demolished.',
  waypoints: [
    { name: 'Basing House', lat: 51.2697937, lng: -1.0522522 },
    { name: 'Basingstoke', lat: 51.2628260, lng: -1.0861976 },
  ],
  sources: basingHouse1645.sources,
};

export const basingHouse1645Links: EraLink[] = [
  { lineId: 'basing_house_1645_place', eventId: 'basing_house_1645', at: 0 },
  { lineId: 'basing_house_1645_place', eventId: 'basing_house_1645', at: 1 },
];

export const langport1645: EraEvent = {
  id: 'langport_1645',
  date: '1645-07-10',
  precision: 'day',
  title: 'Battle of Langport',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'george_goring'],
  note: 'Wikipedia and the BCW Project both date the battle 10 July 1645 and place Sir Thomas Fairfax against Lord Goring at Langport after the New Model Army had come through Yeovil. Wikipedia dates the taking of Yeovil 8 July. The BCW Project dates the advance on that town 7 July, so the day at Yeovil is not used. The National Army Museum also dates 10 July 1645 and calls the beaten force the last major royalist army in the west. Strengths differ, so none are stated. Barnstaple is on the Wikipedia page only. The BCW Project says the shattered army fled westwards into Devon.',
  mapNote: 'On 10 July 1645 Sir Thomas Fairfax’s New Model Army, coming on from Yeovil, broke Lord Goring’s royalist army at Langport.',
  levels: {
    primary: {
      cause: 'After Naseby, Lord Goring still had a royalist army in the west, and Sir Thomas Fairfax brought the New Model Army against it.',
      what: 'Fairfax’s soldiers came on from Yeovil, and on 10 July 1645 they broke Goring’s army at Langport.',
      consequence: 'That royalist field army was shattered. Goring left the ground and went west into Devon.',
    },
    secondary: {
      cause: 'The king’s main host had already been beaten, yet Lord Goring kept a separate army in Somerset and could still fall back toward Bridgwater. Sir Thomas Fairfax turned the New Model Army into that country. Goring’s men lay along the River Yeo, with Yeovil and Langport at the two ends of the line.',
      what: 'Fairfax pushed through Yeovil and came on toward the other end of that river line. On 10 July 1645 Goring stood at Langport, covering guns and baggage that were drawing off toward Bridgwater. The New Model Army struck that stand and broke it.',
      consequence: 'Goring’s soldiers did not leave the field as a formed army. He went west into Devon. The western royalist host that had still been in the field on the morning of 10 July was gone by the end of the day.',
    },
    university: {
      cause: 'Naseby had taken the king’s principal army off the board, and it had not cleared the west. Lord Goring remained there with a host of his own, the Bristol Channel ports still open behind him and the River Yeo offering a line between Yeovil and Langport. Sir Thomas Fairfax, rather than hunt the king’s scattered remnant, turned the New Model Army into Somerset to deal with that second host before it could settle into the port towns.',
      what: 'The approach ran through Yeovil. Once that town was behind the New Model Army, Goring’s stand was at Langport, where he tried to hold long enough for his guns and baggage to draw off toward Bridgwater. On 10 July 1645 Fairfax attacked that stand. The royalist line did not hold, and the fight became a collapse on the ground Goring had chosen for a rearguard.',
      consequence: 'What ended was not a garrison but a field army. Goring went west into Devon, and the host he had still commanded that morning was no longer a body that could offer battle. Parliament’s war in the west, after 10 July 1645, was a war against towns that remained, not against an army still marching between them. Langport had removed the last royalist army in that part of the kingdom.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Langport', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/south-west-1645', publisher: 'BCW Project' },
    { url: 'https://www.nam.ac.uk/explore/british-civil-wars', publisher: 'National Army Museum' },
  ],
  story: {
    cause: "Naseby was over, yet Goring’s host lingered in the west. Fairfax led the New Model to face it.",
    what: "Fairfax’s fighters pressed on from Yeovil. They smashed Goring’s host at Langport.",
    consequence: "That king’s marching host was wrecked. Goring quit the spot and headed onward into Devon.",
  },
};

export const yeovilLangport1645: EraLine = {
  id: 'yeovil_langport_1645',
  name: 'Yeovil to Langport',
  from: '1645-07',
  to: '1645-07-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'In July 1645 Fairfax’s army came on from Yeovil, and on 10 July it broke Goring’s royalist army at Langport.',
  waypoints: [
    { name: 'Yeovil', lat: 50.9420451, lng: -2.6318629 },
    { name: 'Langport', lat: 51.0375727, lng: -2.8280084 },
  ],
  sources: langport1645.sources,
};

export const yeovilLangport1645Links: EraLink[] = [
  { lineId: 'yeovil_langport_1645', eventId: 'langport_1645', at: 0 },
  { lineId: 'yeovil_langport_1645', eventId: 'langport_1645', at: 1 },
];

export const powick1642: EraEvent = {
  id: 'powick_1642',
  date: '1642-09-23',
  precision: 'day',
  title: 'Battle of Powick Bridge',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['prince_rupert', 'colonel_john_brown', 'sir_john_byron'],
  note: 'Wikipedia and the BCW Project both date the fight 23 September 1642 at Powick Bridge, south of Worcester. Both send Sir John Byron from Oxford with a convoy of valuables, and both name Colonel John Brown over the parliamentarian detachment that Prince Rupert routed. Wikipedia says each mounted force was around 1,000. The BCW Project gives that figure for Brown’s horse and dragoons. Upton is on the BCW Project page only, so it is not drawn. Rupert already has a life.',
  mapNote: 'Sir John Byron left Oxford with the convoy, and on 23 September 1642 Prince Rupert’s horse routed Colonel John Brown at Powick Bridge.',
  levels: {
    primary: {
      cause: 'Sir John Byron was bringing a convoy of valuables from Oxford toward the king, and he took shelter at Worcester.',
      what: 'On 23 September 1642 Prince Rupert’s horsemen routed Colonel John Brown’s detachment at Powick Bridge, south of Worcester.',
      consequence: 'Brown’s men were driven off. The convoy Byron had brought out of Oxford got away, and Rupert’s horse had won the first significant action of the war.',
    },
    secondary: {
      cause: 'Money and plate for the king’s cause were on the road from Oxford, in the care of Sir John Byron, who halted at Worcester when parliament’s army drew near. Prince Rupert came up to cover that convoy. Colonel John Brown, with about 1,000 horse and dragoons, was sent ahead to catch it.',
      what: 'Brown’s riders came toward the city from the south. On the afternoon of 23 September 1642 they met Rupert at Powick Bridge. The royalist charge broke them before they could form, and they were sent back across the bridge.',
      consequence: 'The parliamentarian detachment did not recover the ground. Byron’s valuables were not taken. A short action south of Worcester had given the royalist horse a victory at the very start of the fighting between the two field armies, and the convoy went on.',
    },
    university: {
      cause: 'The war’s first weeks were still a matter of escorts and hurried reinforcements. Sir John Byron had left Oxford with valuables given for the king and had made for the royal army, only to stop at Worcester when a larger parliamentarian host came on. Prince Rupert rode to that town to see the convoy clear. Ahead of the main parliamentarian body, Colonel John Brown was given the mounted party that was to intercept it.',
      what: 'The meeting was not inside the city walls. Brown’s men approached from the south and, on 23 September 1642, ran into Rupert’s horse at Powick Bridge on the Teme. There was no time for those squadrons to shake into line. Rupert charged at once. The lane filled with a retreat, the bridge was the only way back, and Brown’s dragoons could do no more than cover the men who got across.',
      consequence: 'The valuables went on with Byron. Brown’s party had been beaten in the open, and the tale that left the bridge was of royalist cavalry willing to charge home. Later and larger days would test that name. What 23 September settled was narrower, and it was settled at Powick: the escort was saved, and the men sent to take it were routed before they had formed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Powick_Bridge', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/edgehill-campaign/powick-bridge', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Sir John Byron escorted royal treasure from Oxford toward Worcester. Enemies threatened his valuable supply train.",
    what: "Cavalry under Rupert smashed Brown’s soldiers beside Powick Bridge. Fighting erupted there on 23 September 1642.",
    consequence: "Byron’s treasure convoy escaped safely. Rupert’s riders claimed the civil war’s first major victory.",
  },
};

export const colonelJohnBrown: EraFigure = {
  id: 'colonel_john_brown',
  name: 'Colonel John Brown',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Colonel John Brown as the officer over the parliamentarian mounted detachment routed by Prince Rupert at Powick Bridge on 23 September 1642. Both put that detachment at about 1,000. His later career is not in these two pages.',
  bio: {
    primary: 'Colonel John Brown led the parliamentarian horse and dragoons whom Prince Rupert routed at Powick Bridge on 23 September 1642.',
    secondary: 'Brown was sent ahead of the Earl of Essex with about 1,000 mounted men to catch a royalist convoy that had halted at Worcester. On 23 September 1642 his detachment met Prince Rupert at Powick Bridge and was broken. The life is that command and that defeat south of the city.',
    university: 'The parliamentarian officer at this first mounted clash was Colonel John Brown. He had been given the advance guard, horse and dragoons together about 1,000, and told to intercept valuables that Sir John Byron had brought to Worcester. On 23 September 1642 he took that party up to Powick Bridge and ran into Prince Rupert’s squadrons. The charge came before his men were formed. What remains of him here is the lost intercept, not a later command.',
  },
  sources: powick1642.sources,
};

export const sirJohnByron: EraFigure = {
  id: 'sir_john_byron',
  name: 'Sir John Byron',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Sir John Byron as the officer who brought a convoy of valuables from Oxford and halted at Worcester, where Prince Rupert covered him and the fight at Powick Bridge followed on 23 September 1642. The BCW Project’s count of 150 dragoons is not in the Wikipedia narrative of the escort, so it is omitted.',
  bio: {
    primary: 'Sir John Byron brought a convoy of valuables from Oxford to Worcester, and Prince Rupert’s victory at Powick Bridge on 23 September 1642 kept it from being taken.',
    secondary: 'Byron left Oxford with money and plate for the king and made for the royal army, halting at Worcester when parliament’s forces drew near. On 23 September 1642 the attempt to seize that convoy was broken at Powick Bridge. The valuables he had escorted were not captured.',
    university: 'Sir John Byron is the officer whose convoy drew the two mounted parties to Worcester. He had come from Oxford with valuables for the king’s cause and had stopped in the city rather than risk the road. Prince Rupert arrived to cover the departure. On 23 September 1642 the parliamentarian attempt to take the convoy failed at Powick Bridge. Byron’s part in the record is the escort he saved, not the charge Rupert led.',
  },
  sources: powick1642.sources,
};

export const powick1642Place: EraLine = {
  id: 'powick_1642_place',
  name: 'Oxford to Powick',
  from: '1642-09-23',
  to: '1642-09-23',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary:
    'On 23 September 1642 Sir John Byron’s convoy left Oxford, and Prince Rupert’s horse routed Colonel John Brown at Powick Bridge.',
  waypoints: [
    { name: 'Oxford', lat: 51.7520131, lng: -1.2578499 },
    { name: 'Powick', lat: 52.1621106, lng: -2.2473196 },
  ],
  sources: powick1642.sources,
};

export const powick1642Links: EraLink[] = [
  { lineId: 'powick_1642_place', eventId: 'powick_1642', at: 0 },
  { lineId: 'powick_1642_place', eventId: 'powick_1642', at: 1 },
];

export const stow1646: EraEvent = {
  id: 'stow_1646',
  date: '1646-03-21',
  precision: 'day',
  title: 'Battle of Stow-on-the-Wold',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['jacob_astley', 'sir_william_brereton'],
  note: 'Wikipedia and the BCW Project both date the defeat 21 March 1646 and both place it by Stow-on-the-Wold after Astley had halted at Donnington, about two miles off, while trying to reach the king at Oxford. Wikipedia also calls him Sir Jacob Astley and says he marched from Kidderminster to Worcester. The BCW Project says he marched from Bridgnorth to Worcester, so neither of those towns is drawn. Both give his force as about 3,000. Horse totals differ, 500 on the Wikipedia summary and 700 on the BCW Project page, so they are omitted. Wikipedia puts the stand on a low hill west of Donnington. The BCW Project puts it on a hillside north of Stow, so the hillside is not fixed.',
  mapNote: 'On 21 March 1646 Astley’s army, halted at Donnington, was defeated and fell back into Stow-on-the-Wold.',
  levels: {
    primary: {
      cause: 'In March 1646 Astley was bringing the last royalist field army toward Oxford, and he halted at Donnington, about two miles from Stow-on-the-Wold.',
      what: 'On 21 March 1646 Sir William Brereton’s men defeated that army, and the royalists fell back into Stow.',
      consequence: 'Astley did not reach Oxford. His soldiers surrendered, and the last royalist field army was destroyed.',
    },
    secondary: {
      cause: 'By the spring of 1646 the king was waiting at Oxford and had almost no army left in the open. Astley gathered about 3,000 men and brought them to Worcester, meaning to join the king. Parliament’s generals moved to stop that march before it could arrive.',
      what: 'The halt at Donnington, about two miles short of the town, did not become a clear road to the king. On 21 March 1646 the armies met there. Sir William Brereton’s horse struck the royalist flank, and Astley’s foot were pushed back through the streets of Stow.',
      consequence: 'The march on Oxford ended in that town. Astley’s soldiers surrendered after the fighting in the streets. No further royalist field army remained to be brought to the king, and the open campaign in England closed with the loss of this force.',
    },
    university: {
      cause: 'Oxford was still the king’s headquarters in March 1646, and a field army that could reach it was the last military hope he had in England. Astley raised that army, about 3,000 men, out of what the midlands and Wales could still spare, and he brought it as far as Worcester. From there the road he wanted ran on to the king. Parliament’s commanders, Sir William Brereton among them, set themselves to cut that road.',
      what: 'He did not complete it. On 21 March 1646 the intercept came after the halt at Donnington. Brereton’s cavalry broke the royalist horse on one flank and then turned onto the infantry. The beaten foot made a running retreat through the streets of Stow, and the stand ended inside the town rather than on the open ground where it had begun. Parliament’s horse had already turned that flank.',
      consequence: 'Oxford was not relieved. The army that had been gathered to reach it surrendered in the town, and with that surrender the king lost the last body of royalist troops still able to march as a field force. Later yields of garrisons belonged to a war that no longer had an army in the open. Stow-on-the-Wold is where Astley’s march stopped on 21 March 1646.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Stow-on-the-Wold', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/wales-marches/stow-on-the-wold', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Astley was guiding the final king’s marching host bound for Oxford. He paused at Donnington, a short way from Stow-on-the-Wold.",
    what: "Brereton’s fighters beat that host. The king’s troopers dropped away into Stow.",
    consequence: "Astley never reached Oxford. His fighters gave up. The final marching host of the king was wiped out.",
  },
};

export const lordAstley: EraFigure = {
  id: 'jacob_astley',
  name: 'Lord Astley',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia’s opening calls him Sir Jacob Astley. The same page’s list of prisoners, and the BCW Project, call him Lord Astley. Both give him the last royalist field army, about 3,000 men, defeated on 21 March 1646 while he was trying to reach Oxford.',
  bio: {
    primary: 'Astley commanded the last royalist field army, about 3,000 men, and Sir William Brereton defeated him near Stow-on-the-Wold on 21 March 1646.',
    secondary: 'He gathered the remaining royalist field force, brought it to Worcester, and meant to join the king at Oxford. On 21 March 1646 that march was stopped near Stow-on-the-Wold. His men were beaten and laid down their arms. The life is that last command and its loss.',
    university: 'Astley is the officer who tried to carry a field army to Oxford in the last month of open campaigning. He had about 3,000 men, and he got them as far as Worcester on the way to the king. On 21 March 1646 parliament’s forces caught him near Stow-on-the-Wold. The horse on his flank gave way, his foot were driven into the town, and he ordered the surrender. What this life keeps is the army he raised for that march and the morning on which it ceased to exist.',
  },
  sources: stow1646.sources,
};

export const sirWilliamBrereton: EraFigure = {
  id: 'sir_william_brereton',
  name: 'Sir William Brereton',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Sir William Brereton among the parliamentarian commanders who defeated Astley near Stow-on-the-Wold on 21 March 1646. The BCW Project gives him the right flank, whose cavalry decided the battle. Wikipedia lists him with Colonel Thomas Morgan. Morgan is not given a separate life.',
  bio: {
    primary: 'Sir William Brereton commanded parliamentarians who defeated Astley’s last royalist field army near Stow-on-the-Wold on 21 March 1646.',
    secondary: 'Brereton was one of the parliamentarian generals set to stop Astley from reaching Oxford. On 21 March 1646 his horse struck the royalist flank near Stow-on-the-Wold, and the royalist army was broken. The life is that intercept and the defeat he helped to inflict.',
    university: 'Sir William Brereton is the parliamentarian officer set against Astley at the end of the march toward Oxford. On 21 March 1646, near Stow-on-the-Wold, his cavalry broke the royalist horse and the infantry in the centre could not stand. Astley’s men were driven into the town and surrendered. Brereton’s part in the record is that flank attack and the loss of the last royalist field army, not the sieges he had fought earlier in the war.',
  },
  sources: stow1646.sources,
};

export const donningtonStow1646: EraLine = {
  id: 'donnington_stow_1646',
  name: 'Donnington to Stow-on-the-Wold',
  from: '1646-03',
  to: '1646-03-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 21 March 1646 Astley’s army, halted at Donnington, was defeated and fell back into Stow-on-the-Wold.',
  waypoints: [
    { name: 'Donnington', lat: 51.9523703, lng: -1.7201302 },
    { name: 'Stow-on-the-Wold', lat: 51.9303426, lng: -1.7230154 },
  ],
  sources: stow1646.sources,
};

export const donningtonStow1646Links: EraLink[] = [
  { lineId: 'donnington_stow_1646', eventId: 'stow_1646', at: 0 },
  { lineId: 'donnington_stow_1646', eventId: 'stow_1646', at: 1 },
];

export const nantwich1644: EraEvent = {
  id: 'nantwich_1644',
  date: '1644-01-25',
  precision: 'day',
  title: 'Battle of Nantwich',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'sir_william_brereton', 'sir_john_byron'],
  note: 'Wikipedia and the BCW Project both date the battle 25 January 1644 and both send Sir Thomas Fairfax from Manchester on 21 January to relieve Nantwich, where he defeated Lord Byron. Those accounts call him Lord Byron. He is the officer already recorded as Sir John Byron. Strengths differ, so none are stated. Delamere and the distance between the bridges are on one account only.',
  mapNote: 'On 21 January 1644 Sir Thomas Fairfax left Manchester, and on 25 January he defeated Lord Byron at Nantwich.',
  levels: {
  primary: {
    cause: 'Lord Byron was closing on the parliamentarian garrison at Nantwich, and Sir Thomas Fairfax was sent to relieve the town.',
    what: 'Fairfax left Manchester on 21 January 1644, and on 25 January he defeated Byron’s army at Nantwich.',
    consequence: 'The royalist advance through Cheshire stopped. Byron did not take the town.',
  },
  secondary: {
    cause: 'Through the winter the king’s men had been clearing parliament’s posts in Cheshire. Lord Byron pressed the last garrison, at Nantwich, with soldiers brought back from Ireland. Parliament ordered Sir Thomas Fairfax, together with Sir William Brereton, to reach that town before it fell.',
    what: 'The column started from Manchester on 21 January 1644. On the morning of 25 January the River Weaver was in flood and had already divided Byron’s troops. Fairfax struck the part still standing against him, and the defence of Nantwich gave way.',
    consequence: 'Nantwich remained a parliamentarian garrison. Byron’s push through Cheshire ended with that relief, and the regiments lately brought back from Ireland no longer carried every post before them. The town he had been closing on was still holding at the end of the day.',
  },
  university: {
    cause: 'Cheshire in the winter of 1643 had been falling to the king. Lord Byron, given the command there and in north Wales, used regiments recalled from Ireland to overrun parliament’s smaller posts and to shut in Nantwich, the one garrison still holding. Sir William Brereton’s call for help put Sir Thomas Fairfax on the road to that town before the royalist offensive could finish the county.',
    what: 'Manchester was the place the relief column left, on 21 January 1644, with Brereton in company. Fairfax was making for the garrison rather than hunting a battle against a body he believed was the larger. On 25 January floodwater on the Weaver had already cut Byron’s army in two. The men who came down from Manchester broke the portion they could reach, and the stand at Nantwich collapsed.',
    consequence: 'What ended was an offensive, not a brush at a single bridge. Nantwich stayed in parliament’s hands, and the first wave of troops drawn back from Ireland ceased to sweep the county from post to post. After 25 January 1644 the war in that corner of England was again a contest of garrisons and marching columns, rather than the uninterrupted advance Byron had been making since December.',
  },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Nantwich', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/wales-marches/nantwich-campaign', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Byron was closing on Nantwich’s defenders. Fairfax was dispatched to save the place.",
    what: "Fairfax quit Manchester with his column. Days later he beat Byron at Nantwich.",
    consequence: "The push through Cheshire halted. Byron never got hold of Nantwich.",
  },
};

export const manchesterNantwich1644: EraLine = {
  id: 'manchester_nantwich_1644',
  name: 'Manchester to Nantwich',
  from: '1644-01-21',
  to: '1644-01-25',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 21 January 1644 Fairfax left Manchester, and on 25 January he defeated Lord Byron’s army at Nantwich.',
  waypoints: [
    { name: 'Manchester', lat: 53.4794892, lng: -2.2451148 },
    { name: 'Nantwich', lat: 53.0671376, lng: -2.5221184 },
  ],
  sources: nantwich1644.sources,
};

export const manchesterNantwich1644Links: EraLink[] = [
  { lineId: 'manchester_nantwich_1644', eventId: 'nantwich_1644', at: 0 },
  { lineId: 'manchester_nantwich_1644', eventId: 'nantwich_1644', at: 1 },
];

export const philiphaugh1645: EraEvent = {
  id: 'philiphaugh_1645',
  date: '1645-09-13',
  precision: 'day',
  title: 'Battle of Philiphaugh',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'david_leslie'],
  note: 'Wikipedia and the BCW Project both date the fight 13 September 1645, both quarter Montrose’s officers at Selkirk, and both place the camp at Philiphaugh. Both send him toward Peebles after the defeat. Wikipedia says the royalist army was destroyed and names the Committee of Estates. The BCW Project says he got away with much of the horse, so that escape is not used as a figure. The meadow has no town row.',
  mapNote: 'On 13 September 1645 Sir David Leslie attacked the Marquis of Montrose at Philiphaugh, after the royalist officers had quartered at Selkirk.',
  levels: {
  primary: {
    cause: 'The Marquis of Montrose had his officers quartered at Selkirk, and the rest of his men camped on the ground at Philiphaugh.',
    what: 'On the misty morning of 13 September 1645 Sir David Leslie’s Covenanters attacked that camp.',
    consequence: 'Montrose was beaten. He fell back toward Peebles, and the men on the meadow did not keep the field.',
  },
  secondary: {
    cause: 'Montrose had brought a royalist army into the Scottish Borders and lodged it in two places. His officers lay in the town of Selkirk, while the foot and part of the horse camped on the flat meadow at Philiphaugh, west of the burgh.',
    what: 'Leslie came against that divided lodging with his Covenanter regiments. In the mist on the morning of 13 September 1645 those regiments struck the meadow at Philiphaugh while many of the royalist officers were still inside Selkirk and not yet with the men outside.',
    consequence: 'The camp was lost. Montrose left the ground and made toward Peebles, and the army that had been lying west of Selkirk was no longer able to offer a march into England. The fight on the meadow had taken that force off the road.',
  },
  university: {
    cause: 'By September 1645 the Marquis of Montrose was in the Borders with a royalist force that had not yet met David Leslie. The lodging was divided between two places. Officers and some of the horse were in the town of Selkirk. The infantry, and the rest of the cavalry, lay out at Philiphaugh, on the open ground across the water from the burgh, where a camp could be struck if the officers stayed in the town.',
    what: 'Leslie’s attack arrived with the mist on 13 September. Part of his force came up to the royalist position on the meadow at Philiphaugh before the alarm had fully spread back to Selkirk. Officers who had been quartered in the burgh were not on the ground in time to form the soldiers who had spent the night in the open, and no proper line was made in front of the camp.',
    consequence: 'Philiphaugh ended the move Montrose had been making toward England. He left the meadow and went toward Peebles, but the soldiers who had camped west of Selkirk were beaten, and a royalist advance from that camp did not follow. The morning of 13 September 1645 left Leslie’s Covenanters in possession of the ground where the royalist army had lain. No second stand was made on that meadow.',
  },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Philiphaugh', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/philiphaugh', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Montrose housed his captains at Selkirk. Everyone else bedded on open grass at Philiphaugh.",
    what: "Fog hid the morning as Leslie’s Covenanters rushed that camp. The blow came without warning.",
    consequence: "Montrose lost the day. He pulled away in the direction of Peebles. Fighters on the grass could not hold on.",
  },
};

export const marquisOfMontrose: EraFigure = {
  id: 'marquis_of_montrose',
  name: 'Marquis of Montrose',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name the Marquis of Montrose as the royalist commander whose officers were quartered at Selkirk and whose men were camped at Philiphaugh when Sir David Leslie attacked on 13 September 1645. Both send him toward Peebles afterwards. His commission as lieutenant-general is on the Wikipedia page only.',
  bio: {
    primary: 'The Marquis of Montrose commanded the royalists whom Sir David Leslie defeated at Philiphaugh, by Selkirk, on 13 September 1645.',
    secondary: 'Montrose had brought that royalist force into the Scottish Borders. His officers were quartered in Selkirk and his soldiers camped at Philiphaugh. On 13 September 1645 Leslie attacked the camp in the mist. Montrose was beaten and fell back toward Peebles.',
    university: 'The royalist commander at this Border fight was the Marquis of Montrose. He had lodged his officers in Selkirk and left the rest of the army on the ground at Philiphaugh. On the misty morning of 13 September 1645 David Leslie’s Covenanters struck that camp. Montrose did not keep the ground. He left it and made toward Peebles, and the force he had camped west of the town was beaten. This life is that command and that defeat.',
    },
  sources: philiphaugh1645.sources,
};

export const philiphaugh1645Place: EraLine = {
  id: 'philiphaugh_1645_place',
  name: 'Selkirk to Peebles',
  from: '1645-09-13',
  to: '1645-09-13',
  domain: 'land',
  routeKind: 'march',
  mover: 'Covenanters',
  summary: 'On 13 September 1645 David Leslie’s Covenanters defeated Montrose at Philiphaugh by Selkirk, and Montrose fell back toward Peebles.',
  waypoints: [
    { name: 'Selkirk', lat: 55.5470714, lng: -2.8415411 },
    { name: 'Peebles', lat: 55.6517553, lng: -3.1885456 },
  ],
  sources: philiphaugh1645.sources,
};

export const philiphaugh1645Links: EraLink[] = [
  { lineId: 'philiphaugh_1645_place', eventId: 'philiphaugh_1645', at: 0 },
  { lineId: 'philiphaugh_1645_place', eventId: 'philiphaugh_1645', at: 1 },
];

export const preston1648: EraEvent = {
  id: 'preston_1648',
  date: '1648-08-17',
  precision: 'day',
  title: 'Battle of Preston',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['oliver_cromwell', 'duke_of_hamilton', 'marmaduke_langdale', 'john_lambert'],
  note: 'Wikipedia and the BCW Project both date the battle 17 August 1648 at Preston in Lancashire, with Oliver Cromwell against the Duke of Hamilton and Sir Marmaduke Langdale. Both name John Lambert with the parliamentarian command in the north. Strengths and casualty counts differ, so none are stated. The hours of the fight differ, so none are stated. Wigan and Winwick belong to the pursuit after this day.',
  mapNote: 'On 17 August 1648 Oliver Cromwell’s army defeated the Duke of Hamilton’s Scots at Preston in Lancashire.',
  levels: {
  primary: {
    cause: 'The Duke of Hamilton was leading a Scottish army south through Lancashire, and Sir Marmaduke Langdale’s English royalists marched with it.',
    what: 'On 17 August 1648 Oliver Cromwell attacked that army at Preston and defeated it.',
    consequence: 'Hamilton did not hold the town. Infantry were taken prisoner, and the rest of his army drew off.',
  },
  secondary: {
    cause: 'In the summer of 1648 Hamilton brought a Scottish Engager army into England for the king. Langdale’s English royalists came with it and covered the Scottish march. John Lambert had been facing that advance with parliament’s northern troops when Oliver Cromwell came up to strike the column.',
    what: 'The blow fell at Preston on 17 August 1648. Cromwell’s regiments attacked the royalists who stood in front of the town. Hamilton’s men were beaten there, and much of the infantry was taken prisoner inside Preston before the day ended.',
    consequence: 'The Engager march stopped at Preston. Horse that got clear went south, but Hamilton no longer had a formed army able to continue, and Cromwell’s men held the Lancashire town. The invasion that had come down the western road was broken on 17 August.',
  },
  university: {
    cause: 'The second civil war brought a Scottish army into England under James Hamilton, Duke of Hamilton, with Sir Marmaduke Langdale’s English royalists beside it. Parliament’s force in the north was John Lambert’s, and it had been giving ground before a larger host. Oliver Cromwell then crossed the hills from Yorkshire and joined the effort to catch Hamilton while the column was still strung out on the road through Lancashire.',
    what: 'The fight was at Preston on 17 August 1648. Cromwell attacked the royalists covering the town rather than waiting for the whole Scottish army to close up. The men in front of Preston were beaten. Hamilton did not restore that front, and infantry who were still in the town were taken prisoner while other parts of his army were already beyond the river or not yet up.',
    consequence: 'Preston was the break in Hamilton’s invasion. The horse that remained went south, and the infantry who had been meant to follow were no longer a body on the road. Cromwell could pursue, but the decision of 17 August was already made: the Engager army had failed to pass through Lancashire as a formed host, and the town stayed in parliament’s hands. The road beyond the town was a flight.',
  },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Preston_(1648)', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/preston', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Hamilton guided a Scottish host south across Lancashire. Langdale’s English king’s men tramped beside it.",
    what: "Cromwell rushed that host at Preston and beat it. The blow fell on Hamilton’s column.",
    consequence: "Hamilton could not grip Preston. Marchers were made prisoner. The remainder of his host pulled away.",
  },
};

export const dukeOfHamilton: EraFigure = {
  id: 'duke_of_hamilton',
  name: 'Duke of Hamilton',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name James Hamilton, Duke of Hamilton, as the commander of the Scottish Engager army that Oliver Cromwell defeated at Preston on 17 August 1648. Troop totals differ, so none are stated.',
  bio: {
    primary: 'James Hamilton, Duke of Hamilton, commanded the Scottish army that Oliver Cromwell defeated at Preston on 17 August 1648.',
    secondary: 'Hamilton led the Engager army out of Scotland into England in the summer of 1648, with Sir Marmaduke Langdale’s royalists beside him. On 17 August Cromwell struck that march at Preston. Hamilton did not hold the town, and the invasion he had been leading failed there.',
    university: 'The Scottish commander of this invasion was James Hamilton, Duke of Hamilton. He brought the Engager army south through Lancashire, and on 17 August 1648 he was at Preston when Oliver Cromwell attacked. The royalists in front of the town were beaten, infantry in Preston were taken, and the host he had led out of Scotland ceased to be a formed army on that road. What this life keeps is the march he commanded and the day at Preston on which it broke.',
    },
  sources: preston1648.sources,
};

export const marmadukeLangdale: EraFigure = {
  id: 'marmaduke_langdale',
  name: 'Sir Marmaduke Langdale',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Sir Marmaduke Langdale as the English royalist commander with the Duke of Hamilton at Preston on 17 August 1648. Wikipedia’s figure of 4,000 men is not in the BCW Project narrative of the fight, so it is omitted.',
  bio: {
    primary: 'Sir Marmaduke Langdale commanded the English royalists who marched with Hamilton and were defeated with them at Preston on 17 August 1648.',
    secondary: 'Langdale commanded royalists in the north of England and covered the Duke of Hamilton’s Scottish army as it came south. On 17 August 1648 he was with the men Cromwell attacked at Preston. They were beaten, and much of the infantry was taken in the town.',
    university: 'The English royalist officer beside Hamilton on this march was Sir Marmaduke Langdale. He moved with the Engager army toward Lancashire at the head of the English royalists. On 17 August 1648 Oliver Cromwell’s attack at Preston fell on the force Langdale was with. That stand failed, and infantry were taken in the town. This life is his place with the beaten army at Preston, not the earlier skirmishes of the summer.',
    },
  sources: preston1648.sources,
};

export const johnLambert: EraFigure = {
  id: 'john_lambert',
  name: 'John Lambert',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name John Lambert as the parliamentarian commander in the north during the Duke of Hamilton’s invasion, before Oliver Cromwell’s victory at Preston on 17 August 1648. His troop total is not the same in the two accounts, so it is omitted.',
  bio: {
    primary: 'John Lambert commanded parliament’s northern troops against the Duke of Hamilton before Oliver Cromwell defeated that army at Preston on 17 August 1648.',
    secondary: 'Lambert had the parliamentarian command in the north while Hamilton’s Engagers came south. His own numbers were too small for a battle in the open, and he gave ground. Oliver Cromwell joined that northern effort, and on 17 August 1648 their side defeated Hamilton at Preston.',
    university: 'John Lambert is the parliamentarian general who watched Hamilton’s invasion from the north before Oliver Cromwell arrived. He had been falling back before a larger Scottish army through the summer of 1648. When Cromwell came up, the attack at Preston on 17 August was made with the force Lambert had been holding together in the north. The Engagers were beaten in the town. Lambert’s part in the record is that northern command and the day it met Cromwell’s victory.',
    },
  sources: preston1648.sources,
};

export const preston1648Place: EraLine = {
  id: 'preston_1648_place',
  name: 'Preston to Wigan',
  from: '1648-08-17',
  to: '1648-08-17',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 17 August 1648 Oliver Cromwell’s army defeated the Duke of Hamilton at Preston, and the beaten force fled towards Wigan.',
  waypoints: [
    { name: 'Preston', lat: 53.7593363, lng: -2.6992717 },
    { name: 'Wigan', lat: 53.5462150, lng: -2.6319112 },
  ],
  sources: preston1648.sources,
};

export const preston1648Links: EraLink[] = [
  { lineId: 'preston_1648_place', eventId: 'preston_1648', at: 0 },
  { lineId: 'preston_1648_place', eventId: 'preston_1648', at: 1 },
];

export const brentford1642: EraEvent = {
  id: 'brentford_1642',
  date: '1642-11-12',
  precision: 'day',
  title: 'Battle of Brentford',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['charles_i', 'prince_rupert'],
  note: 'Wikipedia and the BCW Project both send King Charles from Reading toward London and both date Prince Rupert’s attack on the parliamentarian post at Brentford to 12 November 1642. Wikipedia encamps the army at Colnbrook on 11 November. The BCW Project musters it on Hounslow Heath that morning and names the Earl of Forth with the infantry, so those details stay out of the narrative. Strengths differ, so none are stated.',
  mapNote: 'In November 1642 the king’s army left Reading, and on 12 November Prince Rupert took the parliamentarian post at Brentford.',
  levels: {
    primary: {
      cause: 'King Charles was bringing his army on from Reading toward London, and he sent Prince Rupert against the parliamentarian post at Brentford.',
      what: 'On 12 November 1642 Rupert’s horsemen and foot attacked that post and pushed the defenders back through the town.',
      consequence: 'Brentford fell. The king’s men held the town on the western road into London.',
    },
    secondary: {
      cause: 'Peace talks had not kept the king from moving his host closer to the capital. He had come through Reading, and the next barrier on the western approaches was the small Middlesex town of Brentford, where foot had been posted to bar the road. Prince Rupert was given that attack.',
      what: 'The stroke went in on 12 November 1642, under morning mist. Cavalry met musketry from a house on the outskirts and waited until infantry came up. Together they cleared the house, forced the bridge over the tributary, and carried the fighting into Brentford itself.',
      consequence: 'The garrison did not keep the place. Royalist soldiers held Brentford, and the advance on the capital had passed the last outpost on that road. The barrier meant to stop the column was gone, and London itself was still ahead of the men who had left Reading.',
    },
    university: {
      cause: 'After Edgehill some royalist officers wanted a pause for negotiation, but Charles judged that a nearer camp would press parliament harder than letters could. The army left the talks behind and came down the Thames valley. Reading was already in his hands. Parliament had posted infantry on the roads that enter London from the west, and the town covering that approach, where a bridge crossed a side stream of the Thames, was Brentford. Rupert received the order to clear it.',
      what: 'Dawn on 12 November 1642 was thick with mist. The first rush of horse was stopped by fire from a fortified house west of the streets. Infantry was then put in, the house was taken, and the barricade at the river crossing was forced. Defending regiments were driven over that crossing and out of the built-up ground into the open fields beyond. Horse and foot were both inside the town once the streets had been cleared.',
      consequence: 'By the end of the morning the king’s soldiers occupied Brentford. A parliamentarian barrier on the western approach had been removed, and the royalist host that had come out of Reading stood a short way from the capital. The capture did not itself enter London. It placed the army on the last stretch of road before the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Brentford_(1642)', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/edgehill-campaign/brentford-turnham-green', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Royalist soldiers marched eastward from Reading toward London. Rupert rode ahead to attack Brentford’s defenders.",
    what: "Rupert’s cavalry and infantry stormed Brentford on 12 November 1642. Defenders retreated through the streets.",
    consequence: "Royalist troops captured Brentford. King Charles now controlled a key western route toward London.",
  },
};

export const readingBrentford1642: EraLine = {
  id: 'reading_brentford_1642',
  name: 'Reading to Brentford',
  from: '1642-11',
  to: '1642-11-12',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In November 1642 the king’s army left Reading, and on 12 November Prince Rupert took Brentford on the road into London.',
  waypoints: [
    { name: 'Reading', lat: 51.4564242, lng: -0.9700664 },
    { name: 'Brentford', lat: 51.4863958, lng: -0.3216623 },
  ],
  sources: brentford1642.sources,
};

export const readingBrentford1642Links: EraLink[] = [
  { lineId: 'reading_brentford_1642', eventId: 'brentford_1642', at: 0 },
  { lineId: 'reading_brentford_1642', eventId: 'brentford_1642', at: 1 },
];

export const torrington1646: EraEvent = {
  id: 'torrington_1646',
  date: '1646-02-16',
  precision: 'day',
  title: 'Battle of Torrington',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['ralph_hopton', 'thomas_fairfax', 'lord_wentworth'],
  note: 'Wikipedia and the BCW Project both date the fight 16 February 1646 at Torrington in Devon, after Lord Wentworth’s defeat at Bovey Tracey. Both name Sir Ralph Hopton over the royalist army and Sir Thomas Fairfax over the attack from the east, and both leave Wentworth commanding the horse. Sir Richard Grenville was arrested in both narratives and is not given a command here. The BCW Project alone dates Hopton’s entry to 10 February and alone names Exeter and Launceston. Strengths differ, so none are stated.',
  mapNote: 'In February 1646 Sir Ralph Hopton’s army, which had been at Bovey Tracey, was beaten by Sir Thomas Fairfax at Torrington.',
  levels: {
    primary: {
      cause: 'Sir Ralph Hopton had taken command of the royalist army in the west after its horse had been beaten at Bovey Tracey.',
      what: 'He occupied Torrington, and on 16 February 1646 Sir Thomas Fairfax attacked that town from the east.',
      consequence: 'Hopton’s men were driven out. The royalist army did not hold Torrington.',
    },
    secondary: {
      cause: 'Lord Wentworth’s cavalry had been beaten at Bovey Tracey. Sir Ralph Hopton was then named commander in the west, with Wentworth still over the horse. Hopton brought that force into Devon, occupied Torrington, and put defensive works around the town.',
      what: 'Fairfax followed him. On the rainy evening of 16 February 1646 the parliamentarian regiments came up to Torrington from the east, drove in royalist dragoons outside the works, and the contact grew into a fight for the streets before any formal opening of the assault.',
      consequence: 'The works did not save the western army. Hopton’s soldiers were pushed out of Torrington, and the host that had stood there did not leave as a formed body. Fairfax held the Devon town at the end of the night.',
    },
    university: {
      cause: 'By the opening of 1646 the royalist war in the south-west had shrunk to a tired army and a handful of towns. Wentworth, who had been commanding, lost his cavalry at Bovey Tracey. Hopton was named in his place, the horse remaining under Wentworth, and the new commander chose a fortified halt. He occupied Torrington and barricaded the roads into that Devon town, throwing up works the approaching regiments would have to break.',
      what: 'Fairfax came west to meet that halt. Rain was falling on 16 February 1646 when the parliamentarian advance reached the eastern side of Torrington. A dragoon outpost was driven in, more royalist horse and foot came out to support it, and what had been meant as a look at the defences became an assault on the circuit of works in the dark.',
      consequence: 'Torrington ended that western field army as a body that could offer battle. Once the streets were lost, Hopton no longer held a town he could defend in Devon, and the men who had manned the works were no longer formed on that ground. What 16 February settled was the last open fight of the war in that county, with Fairfax in possession of the place.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Torrington', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/battle-of-torrington', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Hopton took charge of the king’s western host. Its riders had already been whipped at Bovey Tracey.",
    what: "He planted his host in Torrington. Fairfax struck that place from the east.",
    consequence: "Hopton’s fighters were pushed clear. The king’s host did not keep Torrington.",
  },
};

export const lordWentworth: EraFigure = {
  id: 'lord_wentworth',
  name: 'Lord Wentworth',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Lord Wentworth as the officer whose defeat at Bovey Tracey preceded Hopton’s command, and both keep him over the horse in the army Fairfax beat at Torrington on 16 February 1646. The BCW Project’s rank of lieutenant-general is not the wording on the Wikipedia page, so the life says only that he commanded the horse.',
  bio: {
    primary: 'Lord Wentworth commanded the royalist horse under Sir Ralph Hopton when Fairfax beat that army at Torrington on 16 February 1646.',
    secondary: 'Wentworth had led the western cavalry until the defeat at Bovey Tracey. He then remained over the horse under Hopton, and he was still in that post when the army stood at Torrington. On 16 February 1646 Fairfax broke the force Wentworth’s horse belonged to.',
    university: 'Lord Wentworth’s part in this last western campaign is the fall from an independent cavalry command to a subordinate one. After the horse at Bovey Tracey was lost, Hopton was named over the army and Wentworth kept the cavalry. The men he still directed were inside the defeat at Torrington on 16 February 1646. This life is that reduced command and that lost field, not his earlier winter quarters.',
  },
  sources: torrington1646.sources,
};

export const boveyTorrington1646: EraLine = {
  id: 'bovey_torrington_1646',
  name: 'Bovey Tracey to Torrington',
  from: '1646-02',
  to: '1646-02-16',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In February 1646 Hopton’s royalist army, beaten earlier at Bovey Tracey, stood at Torrington and was driven out by Fairfax.',
  waypoints: [
    { name: 'Bovey Tracey', lat: 50.5924367, lng: -3.6761482 },
    { name: 'Torrington', lat: 50.9520536, lng: -4.1428753 },
  ],
  sources: torrington1646.sources,
};

export const boveyTorrington1646Links: EraLink[] = [
  { lineId: 'bovey_torrington_1646', eventId: 'torrington_1646', at: 0 },
  { lineId: 'bovey_torrington_1646', eventId: 'torrington_1646', at: 1 },
];

export const inverlochy1645: EraEvent = {
  id: 'inverlochy_1645',
  date: '1645-02-02',
  precision: 'day',
  title: 'Battle of Inverlochy',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'alasdair_maccolla', 'duncan_campbell_auchinbreck'],
  note: 'Wikipedia and the BCW Project both date the fight 2 February 1645 at Inverlochy, under Ben Nevis. Both name the Marquis of Montrose and Sir Alasdair MacColla on the royalist side, and both say Argyll retired to a galley on Loch Linnhe and left Sir Duncan Campbell of Auchinbreck in command. The flank each gives MacColla is not the same, so no flank is stated. Wikipedia names the halt at Kilchummin; the BCW Project names Kilcumin and equates it with Fort Augustus. Those spellings are not a town row, so the march is not drawn. Strengths differ, so none are stated.',
  mapNote: 'On 2 February 1645 the Marquis of Montrose and Sir Alasdair MacColla defeated the covenanters under Ben Nevis at Inverlochy.',
  levels: {
    primary: {
      cause: 'The Marquis of Montrose and Sir Alasdair MacColla had brought a royalist force over the mountains against the Campbells at Inverlochy.',
      what: 'At dawn on 2 February 1645 they attacked the covenanter camp under Ben Nevis, where Sir Duncan Campbell of Auchinbreck had been left in command.',
      consequence: 'The camp was broken. Auchinbreck’s men did not keep the ground in front of Inverlochy Castle.',
    },
    secondary: {
      cause: 'Argyll had gathered Campbell levies and soldiers recalled from Ireland at Inverlochy, meaning to cut off Montrose. The royalists, with MacColla among them, doubled back across the hills and came down on that camp from the slopes of Ben Nevis before the alarm was complete.',
      what: 'The stroke fell in the early hours of 2 February 1645. Argyll had already retired to a galley on Loch Linnhe, and Auchinbreck drew the covenanters up before the castle. Montrose’s line struck that formation while many of the men were still forming.',
      consequence: 'Inverlochy was a rout of the Campbell host. The soldiers who had been arrayed in front of the castle were beaten, and the pursuit that Argyll had planned did not begin. Montrose’s small army held the field under Ben Nevis.',
    },
    university: {
      cause: 'Midwinter 1645 found Montrose between two larger hosts, one blocking the road north and Argyll’s Campbells gathered at Inverlochy. Rather than wait, he and MacColla took their men back across the mountains, a march of rough ground that brought them onto the shoulder of Ben Nevis above the castle while the enemy still did not know the whole royalist force was near.',
      what: 'They lay out through a cold night and attacked at first light on 2 February. Argyll, hurt and unwilling to stay, had gone aboard a galley on Loch Linnhe, leaving Sir Duncan Campbell of Auchinbreck to array the levies and the regiment brought back from Ireland. No steady line was formed before the royalist charge arrived on the ground in front of the castle.',
      consequence: 'The Campbell position collapsed that morning. Auchinbreck’s array in front of Inverlochy Castle was destroyed as a fighting body, and the pursuit Argyll had hoped to make was never begun. Montrose’s men held the ground they had come down onto from Ben Nevis. A camp gathered to trap the royalists was, before the day was old, a field those royalists already held.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Inverlochy_(1645)', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/inverlochy', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Montrose and MacColla crossed the peaks with a king’s force. They were bound for the Campbells at Inverlochy.",
    what: "At first light they rushed the camp beneath Ben Nevis. Auchinbreck had been posted in charge there.",
    consequence: "The camp broke apart. Auchinbreck’s fighters did not hold the turf before Inverlochy Castle.",
  },
};

export const alasdairMaccolla: EraFigure = {
  id: 'alasdair_maccolla',
  name: 'Sir Alasdair MacColla',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Sir Alasdair MacColla with the Marquis of Montrose at Inverlochy on 2 February 1645. Wikipedia puts him on the left of the royalist line and the BCW Project puts him on the right, so the life does not name a flank.',
  bio: {
    primary: 'Sir Alasdair MacColla commanded with the Marquis of Montrose at the royalist victory over the Campbells at Inverlochy on 2 February 1645.',
    secondary: 'MacColla stood in the royalist line with Montrose when that force came down from Ben Nevis onto the Campbell camp at Inverlochy. The attack went in at dawn on 2 February 1645, and the men before the castle were beaten. His part is that command on the morning of the rout.',
    university: 'The leader beside Montrose on this winter attack was Sir Alasdair MacColla. He fought in the royalist force that came off Ben Nevis and struck the camp at Inverlochy on 2 February 1645. The Campbell array in front of the castle was broken. What this life keeps is that command on the morning the Campbell host was scattered, beside the marquis who led the assault down from the mountain.',
  },
  sources: inverlochy1645.sources,
};

export const duncanCampbellAuchinbreck: EraFigure = {
  id: 'duncan_campbell_auchinbreck',
  name: 'Sir Duncan Campbell of Auchinbreck',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: 'Wikipedia and the BCW Project both name Sir Duncan Campbell of Auchinbreck as the officer left in command at Inverlochy when Argyll retired to his galley, and both place that command on 2 February 1645. His death is not stated in the same way in the two narratives, so it is omitted.',
  bio: {
    primary: 'Sir Duncan Campbell of Auchinbreck commanded the covenanters at Inverlochy on 2 February 1645 after Argyll had gone aboard a galley.',
    secondary: 'Auchinbreck was left with the Campbell levies and the soldiers recalled from Ireland when Argyll retired to Loch Linnhe. On the morning of 2 February 1645 he drew those men up before Inverlochy Castle. Montrose’s attack broke that line.',
    university: 'The officer who actually arrayed the covenanters that dawn was Sir Duncan Campbell of Auchinbreck. Argyll had left the ground for a galley, and the levies plus the men brought back from Ireland remained under Auchinbreck in front of the castle. He did not get them into a steady formation before the royalists struck on 2 February 1645. The life is that short command and the defeat in which it ended.',
  },
  sources: inverlochy1645.sources,
};

export const inverlochy1645Place: EraLine = {
  id: 'inverlochy_1645_place',
  name: 'Inveraray to Inverlochy',
  from: '1645-01-14',
  to: '1645-02-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In January 1645 Montrose left Inveraray and marched north, and on 2 February his army defeated the covenanters at Inverlochy.',
  waypoints: [
    { name: 'Inveraray', lat: 56.2303491, lng: -5.0730947 },
    { name: 'Inverlochy', lat: 56.8258874, lng: -5.0940491 },
  ],
  sources: inverlochy1645.sources,
};

export const inverlochy1645Links: EraLink[] = [
  { lineId: 'inverlochy_1645_place', eventId: 'inverlochy_1645', at: 0 },
  { lineId: 'inverlochy_1645_place', eventId: 'inverlochy_1645', at: 1 },
];

export const auldearn1645: EraEvent = {
  id: 'auldearn_1645',
  date: '1645-05-09',
  precision: 'day',
  title: 'Battle of Auldearn',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'alasdair_maccolla'],
  note: "Wikipedia and the BCW Project both date the fight 9 May 1645 at the village of Auldearn, and both name the Marquess of Montrose and Alasdair MacColla on the royalist side. Wikipedia names the covenanter commander Sir John Urry. The BCW Project names Major-General Hurry. Those two names are not printed together, so neither is used. Wikipedia places the village in Nairnshire, east of Nairn. The BCW Project places it near Nairn. Strengths differ, so none are stated.",
  mapNote: "On 9 May 1645 the Marquess of Montrose and Alasdair MacColla defeated a covenanter attack at the village of Auldearn.",
  levels: {
    primary: {
      cause: "After Inverlochy, the Marquess of Montrose and Alasdair MacColla brought a royalist army to the village of Auldearn.",
      what: "On 9 May 1645 a covenanter force struck their camp at dawn, and the royalists broke that attack.",
      consequence: "The covenanters failed to destroy Montrose’s army, and the royalists kept Auldearn.",
    },
    secondary: {
      cause: "The destruction of the Campbells at Inverlochy in February left Montrose free to move north and raise men for the king. MacColla was with him, and Irish soldiers remained in his companies. Much of the covenanter strength was already employed in England, yet a column was still detached into the north. That column found the royalist halt settled on the village of Auldearn.",
      what: "The halt had been made on 8 May, in and around the village. Through the night the covenanter column closed in, hoping to catch the camp unprepared. At daybreak on 9 May the attack was met. MacColla and Montrose fought it among the houses and the fields, and the column was pushed off the ground around Auldearn.",
      consequence: "By mid-morning the column was beaten and drawing away. Montrose and MacColla still had a formed force in the north. A stroke sent to finish their rising had left them holding the village on 9 May 1645, with the men they had brought there still under arms.",
    },
    university: {
      cause: "The king’s party in Scotland had a narrow chance once Argyll’s Campbell host was shattered in the winter fight at Inverlochy. Montrose, commanding there for King Charles, treated the north-east as a recruiting ground rather than a refuge. MacColla’s western clansmen and the Irish companies that remained with him gave that recruitment its backbone. With much of the covenanter army already serving in England, a separate body of foot and horse was detached to bring this new muster to a fight. The place where that body made contact was the village of Auldearn, near Nairn, where the royalist companies had stopped.",
      what: "The royalist stop began on 8 May, with men in the houses and in the open ground around them. The detached column used the dark hours to come up, and it looked for an unprepared camp at first light. On the morning of 9 May the attack was met and fought through. MacColla was in the action with Montrose. The struggle spread across the village and the fields beside it until the attacking regiments could not keep their ground, and the design of a sudden overrun had failed.",
      consequence: "Nothing in the repulse restored a covenanter field force in the north. The detachment drew off without having erased the royalist army, and Montrose and MacColla were still at the head of it. For the covenanter government the morning was a failed blow. A village near Nairn had absorbed the attack, and the rising in the Highlands still had its commanders, its companies, and a place to stand.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Auldearn', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/auldearn', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Once Inverlochy was behind them, Montrose and MacColla reached Auldearn. A king’s host filled that hamlet.",
    what: "A Covenanter band hit their camp at first light. The king’s men smashed that rush.",
    consequence: "The Covenanters could not wipe out Montrose’s host. The king’s men stayed in Auldearn.",
  },
};

export const auldearn1645Place: EraLine = {
  id: 'auldearn_1645_place',
  name: 'Auldearn and Nairn',
  from: '1645-05-09',
  to: '1645-05-09',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Royalists',
  summary: "On 9 May 1645 the Marquess of Montrose and Alasdair MacColla defeated a covenanter attack at the village of Auldearn, near Nairn.",
  waypoints: [
    { name: 'Auldearn', lat: 57.5758079, lng: -3.8085371 },
    { name: 'Nairn', lat: 57.5850133, lng: -3.8681503 },
  ],
  sources: auldearn1645.sources,
};

export const auldearn1645Links: EraLink[] = [
  { lineId: 'auldearn_1645_place', eventId: 'auldearn_1645', at: 0 },
  { lineId: 'auldearn_1645_place', eventId: 'auldearn_1645', at: 1 },
];

export const rowton1645: EraEvent = {
  id: 'rowton_1645',
  date: '1645-09-24',
  precision: 'day',
  title: 'Battle of Rowton Heath',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['charles_i', 'marmaduke_langdale', 'sydenham_poyntz'],
  note: "Wikipedia and the BCW Project both date the fight 24 September 1645 at Rowton Heath in Cheshire. Both name Sydenham Poyntz over the parliamentarian horse, Sir Marmaduke Langdale over the royalist horse, and King Charles at Chester for the relief. Wikipedia’s battle paragraph spells the parliamentarian commander Sydnam, while the infobox on that page prints Sydenham, the spelling used by the BCW Project. The king reached Chester on 23 September in both. Holt Bridge and the Phoenix Tower are on the BCW Project page only. Strengths differ, so none are stated.",
  mapNote: "On 24 September 1645 Sydenham Poyntz’s horse defeated Sir Marmaduke Langdale at Rowton Heath and kept King Charles from relieving Chester.",
  levels: {
    primary: {
      cause: "King Charles had brought his cavalry north to relieve the royalist garrison of Chester, and Sir Marmaduke Langdale led the horse that was to break the siege.",
      what: "On 24 September 1645 Sydenham Poyntz met Langdale’s men at Rowton Heath, and the parliamentarian horse drove the royalists back.",
      consequence: "The relief of Chester failed. Poyntz held the heath, and the king’s cavalry did not raise the siege.",
    },
    secondary: {
      cause: "Chester was the city Charles still hoped to save after the defeat of his main field army at Naseby. He came up to it on 23 September with a small party, while Langdale’s larger body of horse stayed outside to strike the besiegers. The Committee of Both Kingdoms had already ordered Poyntz to follow the king with cavalry and to stop that relief.",
      what: "The collision came on the morning of 24 September, on Rowton Heath in Cheshire, close to Chester. Poyntz’s horsemen met Langdale’s squadrons there. Charles Gerard brought up another royalist body, and that help did not turn the action. The horse sent to break the siege was beaten on the heath.",
      consequence: "By the end of the day the king’s cavalry was beaten and Chester was still besieged. Charles had reached the city on 23 September and had not freed it. Poyntz had won the fight at Rowton. The ride north, meant to relieve the garrison, ended as a defeat outside the walls on 24 September 1645.",
    },
    university: {
      cause: "After Naseby the king no longer had an infantry army able to retake southern England, so the mounted regiments that remained were the means of any rescue. He rode north to join the garrison of Chester, and he gave the mounted blow to Sir Marmaduke Langdale, whose horse was to strike the besiegers from outside the city. The Committee of Both Kingdoms ordered Sydenham Poyntz to follow that ride and to fight the relieving cavalry before Chester could be cleared.",
      what: "Langdale’s squadrons and Poyntz’s met on 24 September on the heath at Rowton, close to Chester. The royalist horse did not scatter the parliamentarians. A further body under Charles Gerard came up to strengthen Langdale, and that help did not reverse the result. The action remained a defeat of the cavalry that had been sent to break the siege, fought within reach of the city they had come to save.",
      consequence: "Chester stayed under siege. Charles had entered the city the day before and could not turn the cavalry fight around. Poyntz had done what the committee sent him to do: he met the relief at Rowton Heath and broke it. The ground outside Chester, rather than a fight in the streets, decided whether that garrison would be freed in September 1645.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rowton_Heath', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/wales-marches/chester-and-rowton-heath', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Charles guided his riders north to save Chester’s defenders. Langdale’s mounted men were to crack the ring.",
    what: "Poyntz clashed with Langdale’s fighters at Rowton Heath. Parliament’s riders shoved the king’s troopers backward.",
    consequence: "Chester was not saved. Poyntz kept the heath. The king’s riders never lifted the ring.",
  },
};

export const sydenhamPoyntz: EraFigure = {
  id: 'sydenham_poyntz',
  name: 'Sydenham Poyntz',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: "Wikipedia’s infobox prints Sydenham Poyntz and its battle paragraph prints Sydnam Poyntz for the parliamentarian commander at Rowton Heath on 24 September 1645. The BCW Project prints Colonel-General Sydenham Poyntz. The life uses Sydenham, the spelling on both pages.",
  bio: {
    primary: "Sydenham Poyntz commanded the parliamentarian cavalry that defeated Sir Marmaduke Langdale’s royalist horse at Rowton Heath on 24 September 1645.",
    secondary: "Poyntz led the horse sent to stop King Charles relieving Chester. On 24 September 1645 he brought those troopers against Langdale on Rowton Heath. The royalist squadrons were defeated, and the siege was not raised. A further royalist body under Charles Gerard did not change that result. His command that day is the parliamentarian victory outside the city.",
    university: "The officer who met the attempt to free Chester was Sydenham Poyntz. The Committee of Both Kingdoms had ordered him to follow the king, and on 24 September 1645 he found Sir Marmaduke Langdale’s horse on the heath at Rowton. He fought that cavalry and beat it. Charles Gerard’s men did not restore the royalist line. Charles himself had entered Chester the previous day and did not leave the city relieved. What this life keeps is Poyntz’s command on that heath and the defeat of the cavalry that had come north to raise the siege.",
  },
  sources: rowton1645.sources,
};

export const rowton1645Place: EraLine = {
  id: 'rowton_1645_place',
  name: 'Rowton and Chester',
  from: '1645-09-24',
  to: '1645-09-24',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Parliament',
  summary: "On 24 September 1645 Sydenham Poyntz’s parliamentarian horse defeated the royalist cavalry at Rowton Heath, outside Chester.",
  waypoints: [
    { name: 'Rowton', lat: 53.1712431, lng: -2.8252625 },
    { name: 'Chester', lat: 53.1908873, lng: -2.8908955 },
  ],
  sources: rowton1645.sources,
};

export const rowton1645Links: EraLink[] = [
  { lineId: 'rowton_1645_place', eventId: 'rowton_1645', at: 0 },
  { lineId: 'rowton_1645_place', eventId: 'rowton_1645', at: 1 },
];

export const kilsyth1645: EraEvent = {
  id: 'kilsyth_1645',
  date: '1645-08',
  precision: 'month',
  title: 'Battle of Kilsyth',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'alasdair_maccolla', 'william_baillie'],
  note: "Wikipedia dates the battle 15 August 1645. The BCW Project dates the march from Dunkeld to early August 1645 and the entry into Glasgow to 18 August, after the victory, so the shared month is August 1645 and the day stays out of the narrative. Both name the Marquess of Montrose, Alasdair MacColla, and William Baillie, and both send the royalists from Dunkeld to Kilsyth. Wikipedia calls Baillie a general. The BCW Project calls him lieutenant-general. Kinross, Glenfarg, and Alloa are on the Wikipedia page only. Strengths differ, so none are stated.",
  mapNote: "In August 1645 the Marquess of Montrose left Dunkeld, and at Kilsyth his army defeated William Baillie’s covenanters.",
  levels: {
    primary: {
      cause: "The Marquess of Montrose marched from Dunkeld with Alasdair MacColla to fight William Baillie’s covenanter army before it could be reinforced.",
      what: "In August 1645 he halted at the village of Kilsyth, and there the royalists defeated Baillie’s men.",
      consequence: "Baillie’s field army was broken at Kilsyth, and his pursuit of Montrose ended on that ground.",
    },
    secondary: {
      cause: "Baillie still had the government’s field army in Scotland, regular regiments mixed with new levies from Fife, and the Earl of Lanark was gathering more men in the south-west. Montrose, with MacColla beside him, would not wait for that junction. He took the royalist host south from Dunkeld in August 1645.",
      what: "The royalists crossed the River Forth and moved into the country south of Stirling. They halted near the village of Kilsyth and faced Baillie’s approaching army. The fight went to Montrose. Baillie’s men did not hold the ground, and the pursuit he had maintained ended in that defeat.",
      consequence: "Kilsyth ended Baillie’s campaign. The army he had brought against Montrose did not survive as a force that could still chase the royalists. Montrose left the field with his own host intact, and the road south from Dunkeld now led through a victory rather than into a larger enemy army.",
    },
    university: {
      cause: "In August 1645 the covenant interest in Scotland was trying to assemble a host strong enough to trap the royalists. William Baillie held the troops already in hand, veteran battalions and new levies from Fife. The Earl of Lanark was gathering another body in the south-west. Montrose, with Alasdair MacColla beside him, chose to strike Baillie before those two covenanter forces could meet. The royalist base for that move was Dunkeld.",
      what: "From Dunkeld the royalist column crossed the River Forth and entered the country south of Stirling. Still in August 1645 it halted by the village of Kilsyth, where Baillie’s pursuers had to come up if they meant to catch the march. He did bring that army forward. Regular battalions and the new Fife levies were both in his order of battle. The engagement was fought at the village, not back at Dunkeld and not away at Lanark’s muster in the south-west.",
      consequence: "Baillie’s army did not leave Kilsyth able to continue the chase. The mix of regulars and Fife levies was defeated, and his pursuit of Montrose ended. The royalist host, which had left Dunkeld that month, still had its commanders at the village south of Stirling. That village, rather than the south-western muster, was where the August campaign turned.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kilsyth', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/kilsyth', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Montrose trekked from Dunkeld with MacColla to meet Baillie’s Covenanter host. He wanted that clash prior to fresh help.",
    what: "He paused at the hamlet of Kilsyth. There the king’s men beat Baillie’s fighters.",
    consequence: "Baillie’s marching host was wrecked at Kilsyth. His chase of Montrose finished on that turf.",
  },
};

export const williamBaillie: EraFigure = {
  id: 'william_baillie',
  name: 'William Baillie',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: "Wikipedia calls him General William Baillie and the BCW Project calls him Lieutenant-General William Baillie. Both place him in command of the covenanter army defeated by the Marquess of Montrose at Kilsyth in August 1645. The life does not choose between the two ranks.",
  bio: {
    primary: "William Baillie commanded the covenanter army that the Marquess of Montrose defeated at Kilsyth in August 1645.",
    secondary: "Baillie led the government’s field army in Scotland when Montrose came south from Dunkeld. He took regular regiments and new levies from Fife against the royalists at the village of Kilsyth. The fight went against him in August 1645, and that army was defeated. The command he held for this campaign ended on the ground at Kilsyth.",
    university: "William Baillie commanded the covenanter army in the field when the Marquess of Montrose came south from Dunkeld in August 1645. He had regular battalions and new levies raised in Fife, and he brought them against the royalists at the village of Kilsyth, south of Stirling. The royalists had MacColla with them. The fight was lost, and the pursuit Baillie had kept up ended in that defeat. What this life keeps is his command of that mixed army, the answer he made to the march from Dunkeld, and the loss at Kilsyth in which the command failed.",
  },
  sources: kilsyth1645.sources,
};

export const dunkeldKilsyth1645: EraLine = {
  id: 'dunkeld_kilsyth_1645',
  name: 'Dunkeld to Kilsyth',
  from: '1645-08',
  to: '1645-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: "In August 1645 the Marquess of Montrose marched from Dunkeld and defeated William Baillie’s covenanters at Kilsyth.",
  waypoints: [
    { name: 'Dunkeld', lat: 56.5655711, lng: -3.5862546 },
    { name: 'Kilsyth', lat: 55.9765389, lng: -4.0559704 },
  ],
  sources: kilsyth1645.sources,
};

export const dunkeldKilsyth1645Links: EraLink[] = [
  { lineId: 'dunkeld_kilsyth_1645', eventId: 'kilsyth_1645', at: 0 },
  { lineId: 'dunkeld_kilsyth_1645', eventId: 'kilsyth_1645', at: 1 },
];

export const tippermuir1644: EraEvent = {
  id: 'tippermuir_1644',
  date: '1644-09-01',
  precision: 'day',
  title: 'Battle of Tippermuir',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'alasdair_maccolla', 'lord_elcho'],
  note: 'Wikipedia and the BCW Project both date the fight 1 September 1644 at Tippermuir, west of Perth, and both send the Marquess of Montrose from Blair Atholl. Wikipedia says the march ran south-eastwards. The BCW Project says south-west. The compass direction stays out of the narrative. Strengths differ, so none are stated. Wikipedia styles him captain-general. The BCW Project styles him lieutenant-general. The Earl of Tullibardine is named with Lord Elcho and is not given a separate figure. Montrose and MacColla already have lives.',
  mapNote: 'On 1 September 1644 the Marquess of Montrose left Blair Atholl and defeated Lord Elcho at Tippermuir, west of Perth.',
  levels: {
    primary: {
      cause: 'The Marquess of Montrose and Alasdair MacColla left Blair Atholl to fight the covenanter levy raised to hold Perth.',
      what: 'On 1 September 1644 Lord Elcho met them at Tippermuir, west of Perth, and the royalist attack broke his line.',
      consequence: 'Elcho’s men were routed. Perth then surrendered, and the column that had left Blair Atholl held the town.',
    },
    secondary: {
      cause: 'The trained covenanter regiments were away in the English war, so Perth had to be covered by a levy raised in haste. Lord Elcho and the Earl of Tullibardine were put over those new men. Montrose and MacColla, with Irish companies and Highland clans, did not wait for the levy to settle. They brought the royalist column down from Blair Atholl and made for the town.',
      what: 'On open ground at Tippermuir, west of Perth, the hosts met on 1 September 1644. Tullibardine’s foot stood in the centre and Elcho’s horse on a wing. The royalist blow went into that centre. The levies did not hold, and the covenanter order collapsed on the field.',
      consequence: 'No formed covenanter body was left to cover the burgh. Perth surrendered, and the stores in the town passed to the royalists. A march that began at Blair Atholl had taken the first town of Montrose’s Scottish rising, and Elcho’s levy was gone.',
    },
    university: {
      cause: 'The covenant government had already sent its practised regiments into England, and the men left to watch Perth were a levy raised in a hurry. Lord Elcho and the Earl of Tullibardine were the officers placed over that levy. MacColla brought Irish companies, and Highland clans had come in beside Montrose at Blair Atholl. The royalist leaders chose not to wait while Elcho’s new men learned their places in the ranks. They took the column out of Blair Atholl and marched it towards the town the levy was supposed to keep.',
      what: 'The meeting was not inside Perth. On 1 September 1644 the two armies drew up on the open ground at Tippermuir, west of the burgh. Tullibardine’s infantry filled the covenanter middle. Elcho’s cavalry took one wing. MacColla’s companies were in the royalist body that struck the middle. Men who had been under arms for only a short time did not keep their ranks once that blow landed, and the wing could not restore the line. The fight on the open ground ended as a rout of the force raised to bar the road.',
      consequence: 'Perth could not be defended once Elcho’s levy had left the field at Tippermuir. The burgh yielded, and the weapons and supplies inside it went to the royalists who had come from Blair Atholl. For the government in Scotland the day showed that a scratch force would not stop Montrose while the trained regiments were still in England. For the royalist column the surrender of the town was the supply it had lacked, won by the fight west of Perth on 1 September 1644.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tippermuir', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/tippermuir', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Montrose and MacColla quit Blair Atholl to face the Covenanter levy. That levy existed to grip Perth.",
    what: "Elcho faced them west of Perth at Tippermuir. The king’s rush smashed his ranks.",
    consequence: "Elcho’s fighters fled. Perth opened its gates. The column from Blair Atholl kept the burgh.",
  },
};

export const lordElcho: EraFigure = {
  id: 'lord_elcho',
  name: 'Lord Elcho',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: 'Wikipedia gives John Wemyss, Lord Elcho. The BCW Project gives Lord Elcho. Both place him, with the Earl of Tullibardine, over the covenanter levy routed by Montrose at Tippermuir on 1 September 1644.',
  bio: {
    primary: 'Lord Elcho commanded the covenanter levy that the Marquess of Montrose routed at Tippermuir, west of Perth, on 1 September 1644.',
    secondary: 'Lord Elcho was set, with the Earl of Tullibardine, over the levy raised to hold Perth when Montrose came down from Blair Atholl. On 1 September 1644 he met the royalists at Tippermuir. His horse and Tullibardine’s foot did not keep the field. The command he held that day ended in the rout west of the town, and Perth then surrendered.',
    university: 'Lord Elcho commanded the covenanter levy raised to hold Perth, and the Earl of Tullibardine was named with him over those new men. The practised regiments were already in England, so the soldiers at his disposal had been armed in haste. Montrose and MacColla came from Blair Atholl and met that levy on open ground at Tippermuir, west of the town, on 1 September 1644. Elcho’s cavalry held a wing. The centre did not stand, and the force he had been given was routed. Perth surrendered afterwards. What remains of him here is that command, and the loss of it on the ground west of the burgh.',
  },
  sources: tippermuir1644.sources,
};

export const blairAthollTippermuir1644: EraLine = {
  id: 'blair_atholl_tippermuir_1644',
  name: 'Blair Atholl to Tippermuir',
  from: '1644-09-01',
  to: '1644-09-01',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 1 September 1644 the Marquess of Montrose marched from Blair Atholl and defeated Lord Elcho at Tippermuir, west of Perth.',
  waypoints: [
    { name: 'Blair Atholl', lat: 56.7655045, lng: -3.8475477 },
    { name: 'Tippermuir', lat: 56.3959996, lng: -3.5392061 },
  ],
  sources: tippermuir1644.sources,
};

export const blairAthollTippermuir1644Links: EraLink[] = [
  { lineId: 'blair_atholl_tippermuir_1644', eventId: 'tippermuir_1644', at: 0 },
  { lineId: 'blair_atholl_tippermuir_1644', eventId: 'tippermuir_1644', at: 1 },
];

export const aberdeen1644: EraEvent = {
  id: 'aberdeen_1644',
  date: '1644-09-13',
  precision: 'day',
  title: 'Battle of Aberdeen',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'alasdair_maccolla', 'lord_balfour_of_burleigh'],
  note: 'Wikipedia dates the summons at Dundee to 6 September 1644. The BCW Project names the summons and the refusal without that day, so 6 September stays out of the narrative. Wikipedia describes the sack as lasting several days. The BCW Project says three days. No duration is stated. Strengths differ. Wikipedia gives Robert Balfour, 2nd Lord Balfour of Burleigh. The BCW Project gives Lord Balfour of Burleigh. Montrose and MacColla already have lives.',
  mapNote: 'Montrose left Perth on 4 September 1644, was turned away at Dundee, and on 13 September defeated Lord Balfour of Burleigh outside Aberdeen.',
  levels: {
    primary: {
      cause: 'On 4 September 1644 the Marquess of Montrose left Perth for Aberdeen, and on the road he summoned Dundee.',
      what: 'Dundee refused to yield. On 13 September he and Alasdair MacColla defeated Lord Balfour of Burleigh outside Aberdeen.',
      consequence: 'Burleigh’s covenanters were beaten, and the royalists sacked the burgh they had marched to from Perth.',
    },
    secondary: {
      cause: 'Montrose did not remain in Perth after Tippermuir. On 4 September 1644 he set out with MacColla. The burgh of Dundee was called on to surrender and refused, so the column passed on towards Aberdeen. Lord Balfour of Burleigh had regular regiments and the town militia waiting there.',
      what: 'On 13 September 1644 Burleigh led his men out of Aberdeen and formed them beyond the burgh, above the How Burn, near Justice Mills. Montrose and MacColla attacked that line. It broke, and the covenanters fell back into the town.',
      consequence: 'The pursuit ran into Aberdeen. The royalists plundered the burgh for days after the fight. Burleigh had not kept them out, and the march that left Perth on 4 September closed with the sack of the town he had been sent to hold.',
    },
    university: {
      cause: 'Many of the Highlanders had gone home with the spoil of Tippermuir, yet Montrose kept MacColla and the Irish regiments and left Perth on 4 September 1644. Dundee stood on that road. Its burgesses were summoned and answered with a refusal, and the column did not stay to besiege them. Aberdeen was the burgh beyond. Lord Balfour of Burleigh commanded the men who were there to meet the march: regular foot and the militia of the town. That mixed force was what the road from Perth was about to strike.',
      what: 'The action of 13 September 1644 was fought outside the burgh, not in its streets. Burleigh’s line stood on the ridge above the How Burn, with Justice Mills at one end of that ground. Montrose drew up on the other side of the burn, MacColla with him in the centre. The attack up the slope broke the militia and the regulars who had come out with Burleigh. Once that crest was lost, the covenanter order ran back through the edge of the town.',
      consequence: 'Aberdeen paid for the lost field. The royalists followed the fugitives in and plundered the burgh across the days after 13 September. Burleigh’s command had been the defence of the place, and that defence failed on the ground by the How Burn. The column which had left Perth on 4 September, and which Dundee had turned away, now held a sacked town rather than a fortress still in covenanter hands.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aberdeen_(1644)', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/aberdeen', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Montrose quit Perth bound for Aberdeen. Along the road he called on Dundee to open up.",
    what: "Dundee would not open. With MacColla he beat Burleigh beyond Aberdeen.",
    consequence: "Burleigh’s Covenanters lost the fight. The king’s men then plundered the burgh sought from Perth.",
  },
};

export const lordBalfourOfBurleigh: EraFigure = {
  id: 'lord_balfour_of_burleigh',
  name: 'Lord Balfour of Burleigh',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: 'Wikipedia gives Robert Balfour, 2nd Lord Balfour of Burleigh. The BCW Project gives Lord Balfour of Burleigh. Both place him in command of the covenanters defeated outside Aberdeen on 13 September 1644.',
  bio: {
    primary: 'Lord Balfour of Burleigh commanded the covenanters whom Montrose and MacColla defeated outside Aberdeen on 13 September 1644.',
    secondary: 'Lord Balfour of Burleigh held Aberdeen with regular regiments and the town militia when Montrose left Perth on 4 September 1644. Dundee had refused the royalist summons. On 13 September Burleigh led his men out and drew them up beyond the burgh, above the How Burn. The attack broke that line, and the royalists sacked the town.',
    university: 'Lord Balfour of Burleigh is the officer set over the defence of Aberdeen when the royalist column came up from Perth. He had regular foot and the militia of the burgh. On 13 September 1644 he marched them out and posted them on the ridge above the How Burn, near Justice Mills. Montrose and MacColla attacked from the far side of the burn. The line on the crest did not hold, and the men he had brought out fell back into the town. The royalists then plundered Aberdeen. His part in the record is that lost defence outside the burgh, not a later command.',
  },
  sources: aberdeen1644.sources,
};

export const perthAberdeen1644: EraLine = {
  id: 'perth_aberdeen_1644',
  name: 'Perth to Aberdeen',
  from: '1644-09-04',
  to: '1644-09-13',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 4 September 1644 Montrose left Perth, was refused at Dundee, and on 13 September defeated Lord Balfour of Burleigh outside Aberdeen.',
  waypoints: [
    { name: 'Perth', lat: 56.3958757, lng: -3.4303103 },
    { name: 'Dundee', lat: 56.4605938, lng: -2.9701900 },
    { name: 'Aberdeen', lat: 57.1482429, lng: -2.0928095 },
  ],
  sources: aberdeen1644.sources,
};

export const perthAberdeen1644Links: EraLink[] = [
  { lineId: 'perth_aberdeen_1644', eventId: 'aberdeen_1644', at: 0 },
  { lineId: 'perth_aberdeen_1644', eventId: 'aberdeen_1644', at: 1 },
  { lineId: 'perth_aberdeen_1644', eventId: 'aberdeen_1644', at: 2 },
];

export const gainsborough1643: EraEvent = {
  id: 'gainsborough_1643',
  date: '1643-07-28',
  precision: 'day',
  title: 'Battle of Gainsborough',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['oliver_cromwell', 'sir_john_meldrum', 'charles_cavendish'],
  note: 'Wikipedia dates Lord Willoughby’s capture of Gainsborough to 16 July 1643. The BCW Project dates it 20 July. The day the town was taken stays out of the narrative. Wikipedia dates the later surrender to Newcastle as 31 July. The BCW Project does not give that day. Lea and Foxby Hill are on the Wikipedia page only. The BCW Project styles the royalist general Sir Charles Cavendish. Strengths differ, so none are stated. Cromwell already has a life.',
  mapNote: 'Meldrum and Cromwell met at North Scarle on 27 July 1643, and the next day they defeated Charles Cavendish south of Gainsborough.',
  levels: {
    primary: {
      cause: 'Charles Cavendish brought royalist cavalry to retake Gainsborough, so Sir John Meldrum and Oliver Cromwell marched to relieve the parliament garrison.',
      what: 'They joined local troops at North Scarle on 27 July 1643, and on 28 July they routed Cavendish south of the town. He was killed.',
      consequence: 'Cavendish’s horse did not recover the town. When Lord Newcastle’s army came up from the north, the parliament men could not keep Gainsborough.',
    },
    secondary: {
      cause: 'Gainsborough in Lincolnshire had changed hands to parliament, and Charles Cavendish was given cavalry to seize it again. Parliament sent Sir John Meldrum and Colonel Oliver Cromwell to support the garrison. On 27 July 1643 those columns met a local party at North Scarle and went forward together towards the town.',
      what: 'On the morning of 28 July the parliament horse met Cavendish’s advance guard short of Gainsborough and pushed it back. His main cavalry stood on a hill, with a regiment kept behind. The parliament charge took the hill and scattered the front regiments. Cromwell then turned on the reserve. That body was driven down, and Cavendish was killed in the rout.',
      consequence: 'The cavalry sent to retake Gainsborough was beaten, and its general was dead. The success did not keep the town. Later on 28 July Newcastle’s northern army was seen coming from the north, and the parliament commanders withdrew before it. Gainsborough passed out of their hands after the fight that had killed Cavendish.',
    },
    university: {
      cause: 'Gainsborough, in Lincolnshire, had just been taken for parliament in the fighting of 1643. Charles Cavendish was given a body of royalist horse to win it back. The answer from parliament was a relief under Sir John Meldrum and Colonel Oliver Cromwell, who were to join the local troops and reach the garrison before that horse could shut them in. The meeting place was North Scarle. On 27 July 1643 the relief columns and the Lincolnshire party came together there and moved on towards Gainsborough.',
      what: 'The next morning, 28 July, contact came short of the town. Cavendish’s advanced horse were driven in on his main body, which waited on a hill with one regiment held back. Meldrum and Cromwell took that height and the front regiments scattered. Cromwell saw the reserve moving to strike the men who had stayed on the ground, let it pass, and charged it from the rear. The royalist horse were forced down the slope and broken, and Cavendish was killed before he could rally them.',
      consequence: 'A general sent to recover Gainsborough was dead, and the cavalry he had brought did not take the town that day. The relief still failed to keep what it had saved. Later on 28 July the parliament commanders found Lord Newcastle’s northern army approaching from the north, and they pulled back rather than stand against it. The fight south of Gainsborough had destroyed Cavendish. It had not left the burgh in parliament’s hands once that larger army arrived.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Gainsborough', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/midlands-and-east/lincolnshire-1643', publisher: 'BCW Project' },
  ],
  story: {
    cause: "Cavendish led riders to seize Gainsborough again. Meldrum and Cromwell hurried to help the defenders.",
    what: "They linked with nearby fighters at Scarle. Next day they smashed Cavendish south of the place. He died.",
    consequence: "Cavendish’s riders never retook the place. Newcastle’s arrival from the north meant Parliament could not cling on.",
  },
};

export const sirJohnMeldrum: EraFigure = {
  id: 'sir_john_meldrum',
  name: 'Sir John Meldrum',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Sir John Meldrum as a commander of the parliament relief that met Charles Cavendish at Gainsborough on 28 July 1643. Cromwell already has a life.',
  bio: {
    primary: 'Sir John Meldrum led the parliament relief, with Oliver Cromwell, that routed Charles Cavendish at Gainsborough on 28 July 1643.',
    secondary: 'Sir John Meldrum was sent with Colonel Oliver Cromwell to support the parliament garrison at Gainsborough. On 27 July 1643 they joined local troops at North Scarle and went on towards the town. The next morning their horse broke Cavendish’s cavalry south of Gainsborough, and Cavendish was killed. The relief still could not keep the town when Lord Newcastle’s army came up from the north.',
    university: 'Sir John Meldrum shared the command of the force parliament sent to keep Gainsborough when Charles Cavendish brought royalist horse to retake it. With Colonel Oliver Cromwell he met a Lincolnshire party at North Scarle on 27 July 1643, and the combined column moved on the town. On 28 July the fight was south of Gainsborough. Cavendish’s advance guard was driven in, the hill where his main cavalry stood was taken, and Cavendish himself was killed. Meldrum and Cromwell had beaten the general sent against the garrison. Later that day Newcastle’s northern army appeared from the north, and the town could not be held against it. The life is the relief he led as far as that fight, and the limit of what the fight secured.',
  },
  sources: gainsborough1643.sources,
};

export const charlesCavendish: EraFigure = {
  id: 'charles_cavendish',
  name: 'Charles Cavendish',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia gives Charles Cavendish. The BCW Project gives Sir Charles Cavendish. Both place him in command of the royalist cavalry killed at Gainsborough on 28 July 1643.',
  bio: {
    primary: 'Charles Cavendish led the royalist cavalry sent to retake Gainsborough, and he was killed there on 28 July 1643.',
    secondary: 'Charles Cavendish commanded the royalist horse ordered to seize Gainsborough back from parliament. On 28 July 1643 he met Sir John Meldrum and Oliver Cromwell south of the town. His advance guard was driven in, and his main body was broken on the hill where he had drawn it up. He was killed in that rout, and the cavalry he had brought did not recover the town.',
    university: 'Charles Cavendish is the royalist officer given cavalry to win Gainsborough again after parliament had taken the town. He posted an advance guard short of the place and kept his main horse on a hill, with a regiment in reserve. On 28 July 1643 Sir John Meldrum and Oliver Cromwell, who had come on from North Scarle, drove in the guard and took the hill. Cavendish sent the reserve against the men who remained on the ground. Cromwell struck that reserve from behind. The royalist horse were routed, and Cavendish was killed before the town could be retaken. What this life keeps is that command, the lost fight south of Gainsborough, and his death on the day.',
  },
  sources: gainsborough1643.sources,
};

export const northScarleGainsborough1643: EraLine = {
  id: 'north_scarle_gainsborough_1643',
  name: 'North Scarle to Gainsborough',
  from: '1643-07-27',
  to: '1643-07-28',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 27 July 1643 Sir John Meldrum and Oliver Cromwell left North Scarle, and on 28 July they defeated and killed Charles Cavendish south of Gainsborough.',
  waypoints: [
    { name: 'North Scarle', lat: 53.1931113, lng: -0.7288789 },
    { name: 'Gainsborough', lat: 53.3995376, lng: -0.7758801 },
  ],
  sources: gainsborough1643.sources,
};

export const northScarleGainsborough1643Links: EraLink[] = [
  { lineId: 'north_scarle_gainsborough_1643', eventId: 'gainsborough_1643', at: 0 },
  { lineId: 'north_scarle_gainsborough_1643', eventId: 'gainsborough_1643', at: 1 },
];

export const selby1644: EraEvent = {
  id: 'selby_1644',
  date: '1644-04-11',
  precision: 'day',
  title: 'Battle of Selby',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['john_belasyse', 'lord_fairfax', 'thomas_fairfax', 'john_lambert', 'sir_john_meldrum'],
  note: 'Wikipedia and the BCW Project both date the storm 11 April 1644 and both send John Belasyse from York to Selby before Lord Fairfax’s army took the town. Ferrybridge is on the BCW Project page only. Wikipedia brings Sir Thomas Fairfax from Cheshire and Lord Fairfax from Hull, and does not name Ferrybridge. Wikipedia says Belasyse was unhorsed and taken prisoner. The BCW Project says he was wounded and captured. The wound stays out of the narrative. Captive totals are not the same figure, so none are stated. Lord Fairfax, Sir Thomas Fairfax, John Lambert, and Sir John Meldrum already have lives.',
  mapNote: 'Belasyse moved his headquarters from York to Selby, and on 11 April 1644 Lord Fairfax stormed the town and captured him.',
  story: {
    cause: 'Belasyse moved his headquarters from York to Selby. He meant to guard the southern road.',
    what: 'On 11 April 1644 Lord Fairfax stormed Selby. Belasyse was taken prisoner there.',
    consequence: 'The royalist garrison at Selby gave up. York stood open to parliament.',
  },
  levels: {
    primary: {
      cause: 'Raids from Hull and from Bradford left the governor of York unable to watch every road into the north. He shifted the royalist command down the Ouse to Selby.',
      what: 'On 11 April 1644 Lord Fairfax reached Selby with his son, Lambert, and Meldrum. The town was stormed along several roads at once, and Belasyse was unhorsed and captured.',
      consequence: 'Once their commander was a prisoner, the men holding Selby capitulated. York, with only two regiments left in it, then lay open to the parliament army.',
    },
    secondary: {
      cause: 'John Belasyse held York for the king and was supposed to answer parliament raids that had already reached Whitby and Bradford. A command that stayed inside the city could not bar the road from the south. He therefore left York and planted his headquarters at Selby on the Ouse, where that approach could be watched before an enemy came up to the capital.',
      what: 'Lord Fairfax gathered the parliament columns, including his son Sir Thomas, Colonel Lambert, and Sir John Meldrum, and brought them to Selby on 11 April 1644. Water and the river left only a few roads into the unfortified town, and barricades stood on them. The attack went in along several of those roads together. Belasyse was pulled from his horse and taken.',
      consequence: 'With the royalist commander a prisoner, the garrison in Selby surrendered. The loss uncovered York. Only two regiments remained in the northern capital, and the army that had taken Selby could now turn on it. The officer sent to bar the southern road was himself a captive.',
    },
    university: {
      cause: 'Through the winter of 1644 John Belasyse, as governor of York, was the royalist officer charged with moving men and stores in Yorkshire and with answering parliament parties that pushed in from the coast and from the West Riding. Those raids reached as far as Whitby and as far inland as Bradford. Keeping his headquarters inside York left the southern road unwatched until an enemy was already close to the city. He answered by leaving York and setting the command at Selby, on the Ouse, so the approach from the south could be barred on the river before it came up to the capital.',
      what: 'The parliament concentration was Lord Fairfax’s. His son Sir Thomas brought horse out of Cheshire, Lambert came from Bradford, and Sir John Meldrum brought men of the Midlands Association. On 11 April 1644 that combined force arrived at Selby. The town had no wall. Flooded ground and the Ouse left only a handful of roads, and the royalists had built a barricade on each. Fairfax sent the foot in along several of those roads at the same time, with the horse kept to follow once a barrier fell. The defence held for a time under musketry, then Belasyse was unhorsed in the streets and taken prisoner.',
      consequence: 'Selby did not survive the capture of its commander. The garrison surrendered once Belasyse was a prisoner, and the town on the Ouse passed out of royalist hands. The point of the day was the road north. York was held by only two regiments, and the army that had stormed Selby now had an open approach to that capital. The officer who had moved his headquarters onto the river to stop the approach was himself in parliament hands, and the northern royalists had lost the post that was meant to cover the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Selby', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/northern-england/the-north-1644', publisher: 'BCW Project' },
  ],
};

export const johnBelasyse: EraFigure = {
  id: 'john_belasyse',
  name: 'John Belasyse',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name John Belasyse as the royalist governor who moved his headquarters from York to Selby and was captured when the town was stormed on 11 April 1644. The BCW Project also calls him colonel. The wound it records is not in the Wikipedia narrative of his capture.',
  bio: {
    primary: 'John Belasyse moved the royalist headquarters from York to Selby, and Lord Fairfax captured him there when the town was stormed on 11 April 1644.',
    secondary: 'John Belasyse governed York for the king and shifted that command to Selby so the road from the south could be watched. On 11 April 1644 Lord Fairfax’s army stormed the town along several roads. Belasyse was unhorsed and taken prisoner, and the garrison he had posted on the Ouse then surrendered.',
    university: 'John Belasyse is the royalist officer who tried to keep a parliament army off York by leaving the city and planting his headquarters at Selby. Raids from the East Riding and the West Riding had already shown that a command kept inside York could not cover the southern approach. On 11 April 1644 Lord Fairfax arrived with the columns gathered for the assault, and the foot went in along the roads that the river and the floods had left open. Belasyse was pulled from his horse in the streets and captured. The men he had placed in Selby gave up once he was a prisoner. What this life keeps is that move from York, the lost defence on the Ouse, and his capture on the day the town fell.',
  },
  sources: selby1644.sources,
};


export const yorkSelby1644: EraLine = {
  id: 'york_selby_1644',
  name: 'York to Selby',
  from: '1644-04-11',
  to: '1644-04-11',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'John Belasyse moved his royalist headquarters from York to Selby, where Lord Fairfax stormed the town and captured him on 11 April 1644.',
  waypoints: [
    { name: 'York', lat: 53.9590555, lng: -1.0815361 },
    { name: 'Selby', lat: 53.7840120, lng: -1.0687806 },
  ],
  sources: selby1644.sources,
};

export const yorkSelby1644Links: EraLink[] = [
  { lineId: 'york_selby_1644', eventId: 'selby_1644', at: 0 },
  { lineId: 'york_selby_1644', eventId: 'selby_1644', at: 1 },
];


export const benburb1646: EraEvent = {
  id: 'benburb_1646',
  date: '1646-06-05',
  precision: 'day',
  title: 'Battle of Benburb',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['owen_roe_oneill', 'robert_monro'],
  note: 'Wikipedia and the BCW Project both date the fight 5 June 1646 at Benburb and both put Robert Monro’s army against the River Blackwater opposite Owen Roe O’Neill. Wikipedia’s location line names County Tyrone. The BCW Project names Tyrone only as a county the Lagan army fled towards after the battle, so the county is not stated here. Gallanagh, Lough Sheelin, Charlemont, and Dungannon are on the BCW Project page only. Strengths and the number of dead are not the same in the two accounts, so none are stated.',
  mapNote: 'On 5 June 1646 Owen Roe O’Neill defeated Robert Monro at Benburb, where Monro’s army stood with the Blackwater at its back.',
  story: {
    cause: 'Owen Roe O’Neill drew a confederate army up at Benburb. Robert Monro came to fight him there.',
    what: 'On 5 June 1646 O’Neill’s infantry broke Monro’s line. The fight was on the Blackwater.',
    consequence: 'Monro fled with his horse. His army was routed at Benburb.',
  },
  levels: {
    primary: {
      cause: 'Owen Roe O’Neill posted the confederate army at Benburb on the Blackwater. Robert Monro brought the covenanter and settler regiments up to attack that post.',
      what: 'They fought on 5 June 1646. Monro’s artillery and then his cavalry failed to break the confederate pikes. O’Neill’s foot advanced at push of pike, and the covenanter line collapsed back on the river.',
      consequence: 'Monro fled with his cavalry. The infantry followed, and the pursuit cut many of them down. The confederates kept the field at Benburb.',
    },
    secondary: {
      cause: 'The Irish general arrayed his men at the village on the river and waited. The Scottish general, still leading settler companies with his own regiments, marched that column onto the same water to force a battle. Once he closed, the river would lie behind his own men.',
      what: 'The meeting fell on 5 June 1646. Cannon shot opened it, and the mounted charge that followed could not shatter the Irish ranks. The reply was an advance on foot. Shaft against shaft, the Scottish files were pressed rearward onto the water and then lost their order.',
      consequence: 'Horse and commander left the ground, and the foot streamed away behind them. The chase killed large numbers of the men who had formed along the bank. No ordered body of that column remained. The Irish kept the place where the two lines had stood.',
    },
    university: {
      cause: 'The fight at Benburb was the meeting of the two field armies then facing each other in the north of Ireland. Owen Roe O’Neill commanded the confederates. Robert Monro commanded the covenanters and the settler regiments serving with them. O’Neill drew his men up at Benburb, where the Blackwater would lie behind anyone who attacked him. Monro accepted that ground and brought his army onto it. The day was not a skirmish on the march. It was the set battle both commanders had been brought to the river to fight.',
      what: 'On 5 June 1646 Monro’s soldiers, already tired, formed with the River Blackwater at their backs and faced the confederate line. His artillery opened the action. His cavalry then charged the Irish infantry and could not break the pikes and muskets. O’Neill answered by sending his own foot forward. The push of pike drove Monro’s men back towards the river. Fatigue told as the covenanter ranks were pressed in on themselves, until the formation collapsed and could no longer stand.',
      consequence: 'Monro fled with his cavalry, and soon afterwards his infantry left the field as well. The pursuit cut down a great many of the men who had stood with the river behind them. What remained of his army was a rout, not a retreat in order. O’Neill’s confederates held the ground at Benburb. A covenanter host that had come up to the Blackwater to break them ended the day broken itself, and the general who had led it was among those who got away.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Benburb', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/benburb', publisher: 'BCW Project' },
  ],
};

export const owenRoeOneill: EraFigure = {
  id: 'owen_roe_oneill',
  name: 'Owen Roe O’Neill',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Irish Confederates',
  note: 'Wikipedia and the BCW Project both name Owen Roe O’Neill as the confederate commander who defeated Robert Monro at Benburb on 5 June 1646.',
  bio: {
    primary: 'Owen Roe O’Neill posted a confederate army at Benburb and on 5 June 1646 broke Robert Monro’s covenanters there on the Blackwater.',
    secondary: 'Owen Roe O’Neill brought the confederate army to Benburb, on the Blackwater, to meet Robert Monro. On 5 June 1646 he stood through the opening artillery and the cavalry charge, then sent his infantry forward at push of pike. Monro’s line was driven back on the river and collapsed, and the confederates kept the field.',
    university: 'Owen Roe O’Neill is the confederate general who fought Robert Monro at Benburb on the Blackwater. He drew his army up at that place and let Monro come onto ground where the river would sit behind the attackers. On 5 June 1646 Monro’s artillery opened, and his cavalry failed to break the confederate pikes. O’Neill then ordered the infantry forward. The push of pike drove the covenanters back towards the water until their formation collapsed. Monro fled with his horse. The army he had brought did not leave in order. What remains of O’Neill here is the post he chose at Benburb, and the defeat he inflicted on it.',
  },
  sources: benburb1646.sources,
};

export const robertMonro: EraFigure = {
  id: 'robert_monro',
  name: 'Robert Monro',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: 'Wikipedia and the BCW Project both name Robert Monro as the commander of the covenanter and settler army defeated by Owen Roe O’Neill at Benburb on 5 June 1646. The BCW Project styles him major-general.',
  bio: {
    primary: 'Robert Monro led the covenanter army that Owen Roe O’Neill defeated at Benburb on 5 June 1646, and he escaped the rout on the Blackwater.',
    secondary: 'Robert Monro brought the covenanter and settler regiments against Owen Roe O’Neill’s post at Benburb. On 5 June 1646 he deployed with the Blackwater behind his men. His cavalry did not break the confederate foot, and the evening attack turned his line back on the river. He got away. The army he had drawn up did not.',
    university: 'Robert Monro commanded the covenanter and settler force that met Owen Roe O’Neill at Benburb. On 5 June 1646 he drew that army up with the Blackwater at its back. His men were already tired from the march. Artillery opened the fight, and his cavalry charged the confederate pikes without breaking them. O’Neill’s infantry then came forward. At push of pike Monro’s line was driven back towards the river until the formation collapsed. He fled with his cavalry, and the foot followed. The pursuit cut many of them down. Monro himself got away. The army he had brought to Benburb did not.',
  },
  sources: benburb1646.sources,
};


export const benburb1646Place: EraLine = {
  id: 'benburb_1646_place',
  name: 'Benburb',
  from: '1646-06-05',
  to: '1646-06-05',
  domain: 'land',
  routeKind: 'site',
  mover: 'Irish Confederates',
  summary: 'On 5 June 1646 Owen Roe O’Neill’s confederate army defeated Robert Monro at Benburb on the Blackwater.',
  waypoints: [{ name: 'Benburb', lat: 54.4124034, lng: -6.7436419 }],
  sources: benburb1646.sources,
};

export const benburb1646Links: EraLink[] = [
  { lineId: 'benburb_1646_place', eventId: 'benburb_1646', at: 0 },
];


export const montgomery1644: EraEvent = {
  id: 'montgomery_1644',
  date: '1644-09-18',
  precision: 'day',
  title: 'Battle of Montgomery',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Wales'],
  figures: ['sir_john_meldrum', 'colonel_thomas_mytton', 'sir_thomas_myddelton'],
  note: 'Wikipedia and the BCW Project both send Sir Thomas Myddelton and Colonel Thomas Mytton from Oswestry to Newtown and on to Montgomery, and both date the relief 18 September 1644, the day after Sir John Meldrum approached on 17 September. The BCW Project alone dates the surprise of Newtown to 3 September. Salt Bridge and Offa’s Dyke are on that page only. Wikipedia’s strength figures are cited to the BCW Project, so they are not repeated. Lord Byron is not given a new life. Sir John Meldrum already has one.',
  mapNote: 'Myddelton and Mytton advanced from Oswestry through Newtown to Montgomery, and on 18 September 1644 Sir John Meldrum routed Lord Byron’s army at the castle.',
  story: {
    cause: 'Myddelton and Mytton left Oswestry and took Newtown. They then marched on to Montgomery.',
    what: 'On 18 September 1644 Meldrum broke Lord Byron’s siege. The fight was at the castle.',
    consequence: 'Byron’s army was routed. No new royalist field force formed in mid Wales.',
  },
  levels: {
    primary: {
      cause: 'Sir Thomas Myddelton and Colonel Thomas Mytton marched from Oswestry, took Newtown by surprise, and carried the upper Severn on to Montgomery Castle.',
      what: 'Lord Byron besieged the castle they had occupied. On 18 September 1644 Sir John Meldrum’s relief attacked, and after an early royalist gain the parliament men routed Byron.',
      consequence: 'The royalist field army of mid Wales was destroyed. Montgomery Castle remained in parliament hands, and no fresh army was gathered there before the war in the region ended.',
    },
    secondary: {
      cause: 'Early in September 1644 Sir Thomas Myddelton and Colonel Thomas Mytton left Oswestry to take the upper valley of the Severn. They surprised Newtown, seized a powder convoy, and went on to Montgomery. The town wall was ruinous. The castle on the hill to the west was not, and they put a parliament garrison into it.',
      what: 'Royalist troops then closed on the castle, and Lord Byron took command of the siege. Sir John Meldrum drew men from the siege of Liverpool, joined the other parliament contingents, and approached Montgomery on 17 September. The armies lay out overnight. On 18 September Byron attacked. His first push gained ground, then the parliament foot and horse rallied, Mytton sallied from the castle, and the royalists were routed.',
      consequence: 'Byron’s army ceased to exist as a field force. The siege works round Montgomery fell with the men left to hold them, and parliament kept the castle. The royalists still held scattered posts in north and mid Wales, but they did not assemble another army there.',
    },
    university: {
      cause: 'The upper Severn was the road by which a parliament force could step out of Oswestry into mid Wales. Early in September 1644 Sir Thomas Myddelton and Colonel Thomas Mytton took that road. They surprised the garrison at Newtown, took the powder convoy passing through the town, and marched on to Montgomery. The medieval wall of the town was already ruinous. The castle, on a hill to the west, was the real fortress, and its owner was too ill to hold it for the king. Myddelton and Mytton occupied the town and then the castle, and the powder they had seized was put inside.',
      what: 'The loss of the castle brought the royalists together. Contingents closed in, Lord Byron arrived to command them, and a siege was opened round Montgomery. Myddelton rode for help. Sir John Meldrum pulled men away from the siege of Liverpool, other parliament parties came in, and the relief approached the town on 17 September 1644. There was no action that day. On 18 September, with part of the parliament horse away foraging, Byron attacked. The first royalist push drove the parliament cavalry. The foot then rallied under musketry, the horse counter-charged, and Colonel Mytton led a sally from the castle against the men still in the siege works. The royalist army was soon in rout.',
      consequence: 'The battle ended the only field army the royalists had been able to assemble in north and mid Wales. The dead and the prisoners came out of that rout, and the trenches round Montgomery were overrun by the sally from the castle. Parliament kept the fortress Myddelton and Mytton had taken on the march from Oswestry. Royalist garrisons remained in the region, yet they could not be drawn together into another army while the war there lasted. The road from Oswestry through Newtown had not merely seized a castle. The relief on 18 September made that seizure permanent.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Montgomery', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/wales-marches/battle-of-montgomery', publisher: 'BCW Project' },
  ],
};

export const colonelThomasMytton: EraFigure = {
  id: 'colonel_thomas_mytton',
  name: 'Colonel Thomas Mytton',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Colonel Thomas Mytton as the officer who advanced with Sir Thomas Myddelton from Oswestry through Newtown to Montgomery, held the castle, and sallied during the rout of Lord Byron on 18 September 1644.',
  bio: {
    primary: 'Colonel Thomas Mytton marched with Sir Thomas Myddelton from Oswestry to Montgomery and sallied from the castle when Lord Byron was routed on 18 September 1644.',
    secondary: 'Colonel Thomas Mytton left Oswestry with Sir Thomas Myddelton, helped surprise Newtown, and went on to occupy Montgomery Castle. When Lord Byron besieged it, Mytton remained with the garrison. On 18 September 1644 he led the sally that overran the siege works as Byron’s field army was routed.',
    university: 'Colonel Thomas Mytton shared the march that took parliament from Oswestry into mid Wales. With Sir Thomas Myddelton he surprised Newtown and then occupied Montgomery, town and castle. The royalist reaction closed round that castle, and Myddelton rode for help while Mytton stayed to defend it. Sir John Meldrum’s relief arrived on 17 September 1644. The next day Lord Byron attacked. After the parliament line had rallied, Mytton brought the garrison out of the castle against the men Byron had left on the trenches. That sally completed the rout of the siege. What this life keeps is the march from Oswestry, the defence of the castle, and the sally on 18 September.',
  },
  sources: montgomery1644.sources,
};

export const sirThomasMyddelton: EraFigure = {
  id: 'sir_thomas_myddelton',
  name: 'Sir Thomas Myddelton',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Sir Thomas Myddelton as the parliament commander who advanced with Colonel Thomas Mytton from Oswestry through Newtown to Montgomery in September 1644. He rode for reinforcements once the castle was besieged, and his horse charged in the rout on 18 September.',
  bio: {
    primary: 'Sir Thomas Myddelton led the march from Oswestry through Newtown to Montgomery, and his horse charged in the rout of Lord Byron on 18 September 1644.',
    secondary: 'Sir Thomas Myddelton left Oswestry with Colonel Thomas Mytton, surprised Newtown, and occupied Montgomery Castle. When the royalists besieged it he rode off with the horse to fetch help. He was back for the battle on 18 September 1644, and his cavalry charged as Byron’s army broke.',
    university: 'Sir Thomas Myddelton commanded the parliament column that stepped out of Oswestry into the upper Severn valley in September 1644. With Colonel Thomas Mytton he surprised Newtown, took the powder convoy there, and went on to Montgomery, where the castle was occupied and the powder secured. The royalist counter-march trapped the foot in the castle. Myddelton left with the horse to gather a relief, while Mytton stayed behind. Sir John Meldrum’s army, which that ride had helped to assemble, came up on 17 September. On the next day Myddelton’s cavalry charged in the counter-attack that routed Lord Byron. The life is that march from Oswestry and the horse he brought back to the field.',
  },
  sources: montgomery1644.sources,
};


export const oswestryMontgomery1644: EraLine = {
  id: 'oswestry_montgomery_1644',
  name: 'Oswestry to Montgomery',
  from: '1644-09',
  to: '1644-09-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'Sir Thomas Myddelton and Colonel Thomas Mytton advanced from Oswestry, took Newtown, and went on to Montgomery, where Sir John Meldrum routed Lord Byron on 18 September 1644.',
  waypoints: [
    { name: 'Oswestry', lat: 52.8603096, lng: -3.0548201 },
    { name: 'Newtown', lat: 52.5135785, lng: -3.3143710 },
    { name: 'Montgomery', lat: 52.5620330, lng: -3.1474836 },
  ],
  sources: montgomery1644.sources,
};

export const oswestryMontgomery1644Links: EraLink[] = [
  { lineId: 'oswestry_montgomery_1644', eventId: 'montgomery_1644', at: 0 },
  { lineId: 'oswestry_montgomery_1644', eventId: 'montgomery_1644', at: 1 },
  { lineId: 'oswestry_montgomery_1644', eventId: 'montgomery_1644', at: 2 },
];


export const newark1644: EraEvent = {
  id: 'newark_1644',
  date: '1644-03-21',
  precision: 'day',
  title: 'Relief of Newark',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['prince_rupert', 'sir_john_meldrum'],
  note: 'Wikipedia and the BCW Project both send Prince Rupert through Ashby-de-la-Zouch and then Bingham, and both date his attack on Sir John Meldrum at Newark to 21 March 1644. Wolverhampton is on the Wikipedia list of towns only. Bridgnorth, the rendezvous on 18 March, and the halt at Bingham on 20 March are on the BCW Project page only, so those days are not used. Wikipedia says Meldrum had a few days’ rations. The BCW Project says food for two or three days. The number of days is not stated. Wikipedia counts 3,000 muskets and 11 guns. The BCW Project counts over 3,000 muskets and eleven artillery pieces. Those totals are not stated. Prince Rupert and Sir John Meldrum already have lives.',
  mapNote: 'Prince Rupert came through Ashby-de-la-Zouch and Bingham, and early on 21 March 1644 he broke Sir John Meldrum’s siege of Newark.',
  story: {
    cause: 'Rupert drew troops through Ashby-de-la-Zouch and Bingham. He was coming to raise the siege.',
    what: 'On 21 March 1644 his cavalry struck Meldrum’s men at Newark. They were driven onto an island in the Trent.',
    consequence: 'Meldrum gave up his weapons and marched away. Royalists still held Newark.',
  },
  levels: {
    primary: {
      cause: 'Prince Rupert marched to relieve Newark, passing Ashby-de-la-Zouch and then Bingham, and taking soldiers from the royalist posts along that road.',
      what: 'Early on 21 March 1644 his horsemen attacked Sir John Meldrum. The parliament cavalry was forced back over a bridge of boats onto an island between two branches of the Trent.',
      consequence: 'Short of food and cut off on that island, Meldrum asked for terms. His men were allowed to march away, but they left their weapons and guns. Newark stayed in royalist hands.',
    },
    secondary: {
      cause: 'A parliament force had shut in the Nottinghamshire town and was trying to starve the king’s garrison there. The prince sent to break that ring did not leave one camp with a finished corps. Loyal posts added horse and foot while he moved. His road ran through Ashby-de-la-Zouch and afterwards through Bingham, and only then did he close on the men dug in beside the river.',
      what: 'The blow came early on 21 March 1644, before the besieging army could slip off. Rupert’s mounted troops struck Meldrum’s lines. Parliament horse was driven from the eastern bank, crossed by the bridge of boats, and crowded onto the island the Trent makes beside the town. That attack pinned the besiegers against the water.',
      consequence: 'Supplies on the island would not last. Officers in the besieging army quarrelled, and some of the soldiers mutinied. Meldrum called a parley. His troops were let go toward friendly posts, yet their firearms, powder and cannon remained behind. The king’s men were still inside Newark when the besiegers left.',
    },
    university: {
      cause: 'In March 1644 a parliament army under Sir John Meldrum was besieging Newark, the Trent town in Nottinghamshire that tied the king’s quarters together. Losing it would have broken the royalist line between north and south. Prince Rupert was sent to raise the blockade. He did not bring a single body that had stayed intact from one headquarters. On the way he took soldiers out of royalist garrisons and added them to the column. The places on that approach, in the order he passed them, were Ashby-de-la-Zouch and then Bingham. Bingham was the last town before he turned on the troops dug in around Newark.',
      what: 'He left that last town and struck early on 21 March 1644, while Meldrum was still in front of Newark. The royalist horse went in before the besiegers could break off and retire. Parliament cavalry on the eastern side of the Trent was beaten back. Those troopers retired over a bridge of boats onto the island formed where the river splits and joins again beside the town. Rupert did not wait until every foot soldier of his column had closed up. The horsemen’s charge was enough to pen Meldrum’s army against the water, with the town on one side and his own men on the other.',
      consequence: 'Once the besiegers stood on the island they had little to eat and no open road away. Their officers fell out, and part of the soldiery mutinied. Meldrum asked to treat. The terms let his men march off to parliament garrisons nearby. What they could not take with them was the weapons, the powder and the cannon. Those stayed with the royalists. Newark itself was not given up. The operation that had shut the Trent crossing ended with the besieging army disarmed and the king’s garrison still holding the town.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Relief_of_Newark', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/midlands-and-east/relief-of-newark', publisher: 'BCW Project' },
  ],
};

export const ashbyNewark1644: EraLine = {
  id: 'ashby_newark_1644',
  name: 'Ashby-de-la-Zouch to Newark',
  from: '1644-03',
  to: '1644-03-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'Prince Rupert advanced through Ashby-de-la-Zouch and Bingham, and early on 21 March 1644 he broke Sir John Meldrum’s siege of Newark.',
  waypoints: [
    { name: 'Ashby-de-la-Zouch', lat: 52.7471344, lng: -1.4712148 },
    { name: 'Bingham', lat: 52.9515683, lng: -0.9522445 },
    { name: 'Newark', lat: 53.0761693, lng: -0.8092339 },
  ],
  sources: newark1644.sources,
};

export const ashbyNewark1644Links: EraLink[] = [
  { lineId: 'ashby_newark_1644', eventId: 'newark_1644', at: 0 },
  { lineId: 'ashby_newark_1644', eventId: 'newark_1644', at: 1 },
  { lineId: 'ashby_newark_1644', eventId: 'newark_1644', at: 2 },
];


export const winceby1643: EraEvent = {
  id: 'winceby_1643',
  date: '1643-10-11',
  precision: 'day',
  title: 'Battle of Winceby',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_manchester', 'oliver_cromwell', 'thomas_fairfax', 'sir_william_widdrington', 'sir_john_henderson'],
  note: 'Wikipedia and the BCW Project both date the fight 11 October 1643 at Winceby, and both send the parliament cavalry from the blockade of Bolingbroke to that village. A skirmish on 10 October at or near Horncastle is in both, and is not the battle. Wikipedia has the royalists leave Horncastle the next morning. The BCW Project does not. Wikipedia sends Widdrington from Lincoln. The BCW Project gathers the column from Newark, Lincoln and Gainsborough. Neither start is used. Wikipedia says the action lasted about half an hour. The BCW Project says no more than half an hour. Cromwell, Fairfax and the Earl of Manchester already have lives. Sir William Savile is named with the royalist horse in both and is not given a figure.',
  mapNote: 'Manchester’s cavalry left the blockade of Bolingbroke and on 11 October 1643 routed the royalist relief at Winceby.',
  story: {
    cause: 'Manchester was blockading Bolingbroke. A royalist column came to relieve the castle.',
    what: 'On 11 October 1643 the armies met at Winceby. Parliament horse routed the royalists.',
    consequence: 'The relief of Bolingbroke failed. Manchester’s cavalry kept the field at Winceby.',
  },
  levels: {
    primary: {
      cause: 'The Earl of Manchester had put Bolingbroke Castle under blockade. Sir William Widdrington and Sir John Henderson brought royalist horse to raise that siege.',
      what: 'On 11 October 1643 Manchester’s cavalry rode ahead of the foot still coming up from Bolingbroke and met the royalists at the village of Winceby. Cromwell’s horse and Fairfax’s reserve broke them.',
      consequence: 'The royalist column was routed. The men sent to relieve Bolingbroke did not lift Manchester’s blockade of the castle.',
    },
    secondary: {
      cause: 'Parliament’s Eastern Association, under the Earl of Manchester, had closed on a royalist castle and was holding it shut. A relieving body of horse was collected against that blockade. Sir William Widdrington and Sir John Henderson commanded it. Their task was to reach the castle and drive the besiegers off before the parliament foot could all come up.',
      what: 'The meeting was on 11 October 1643. Manchester left men to keep the castle shut and sent his cavalry on. Those troopers, faster than the infantry still on the road from Bolingbroke, found the royalist horse at the village of Winceby. Cromwell led the parliament charge. Fairfax brought up the reserve and struck in from the flank. The royalist line gave way.',
      consequence: 'What followed was a rout, not an orderly retreat to the castle. Widdrington and Henderson did not open the blockade. Manchester’s horsemen remained masters of the village. The castle they had left under guard was not relieved by the column that had come to save it.',
    },
    university: {
      cause: 'By October 1643 the Earl of Manchester, commanding the Eastern Association, had carried the war into Lincolnshire and had set a blockade on Bolingbroke Castle. A garrison shut inside its own walls could not keep the county for the king. A relief of horse was therefore gathered, and Sir William Widdrington and Sir John Henderson were the officers named at its head. They had to reach the castle and strike the besiegers while the parliament infantry was still strung out on the road. If the foot closed up, the relief would be fighting a larger army than the cavalry screen it hoped to brush aside.',
      what: 'On 11 October 1643 Manchester did not abandon the castle. He left a detachment to hold the blockade and pushed the rest of his cavalry forward. The horse outpaced the infantry, who were still marching up from Bolingbroke, and met the royalist column at the village of Winceby. The two mounted forces drew up and charged. Oliver Cromwell led the parliament horse in the attack. Sir Thomas Fairfax, held in reserve, then struck the royalist flank. The royalist formations lost their order. The charge that was meant to open the road to the castle ended as a flight from the village.',
      consequence: 'The relief failed on the ground where the two bodies of horse met. Widdrington and Henderson had brought their column to Winceby and had not carried it through to Bolingbroke. Parliament cavalry kept the field. The detachment left on the blockade was not driven off, because the army sent to drive it off had been broken first. For the king’s side in Lincolnshire the day removed a relieving force. For Manchester it left the castle still shut, and his own horse in possession of the village where the attempt had been stopped.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Winceby', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/midlands-and-east/lincolnshire-1643', publisher: 'BCW Project' },
  ],
};

export const sirWilliamWiddrington: EraFigure = {
  id: 'sir_william_widdrington',
  name: 'Sir William Widdrington',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Sir William Widdrington as a commander of the royalist horse routed at Winceby on 11 October 1643. Wikipedia alone sends him from Lincoln. The BCW Project gathers the column from several garrisons.',
  bio: {
    primary: 'Sir William Widdrington led royalist horse to relieve Bolingbroke, and on 11 October 1643 parliament cavalry routed that column at Winceby.',
    secondary: 'Sir William Widdrington commanded the royalist cavalry sent against the Earl of Manchester’s blockade of Bolingbroke Castle. With Sir John Henderson he met the parliament horse at the village of Winceby on 11 October 1643. The action became a rout. The column he had brought did not raise the blockade.',
    university: 'Sir William Widdrington commanded royalist cavalry in the attempt to save Bolingbroke Castle from the Earl of Manchester. The castle was under blockade, and a relief of horse was gathered to break it. On 11 October 1643 that column met Manchester’s cavalry, riding ahead of their foot, at the village of Winceby. Oliver Cromwell’s horse and Sir Thomas Fairfax’s reserve were in the parliament line. Widdrington’s men were routed before they could reach the castle. The blockade was not lifted. What this life keeps is his command of that relief and its defeat at Winceby on the day the two mounted forces met.',
  },
  sources: winceby1643.sources,
};

export const sirJohnHenderson: EraFigure = {
  id: 'sir_john_henderson',
  name: 'Sir John Henderson',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Sir John Henderson as a commander of the royalist horse at Winceby on 11 October 1643. The BCW Project places him in the van with Sir William Savile. That posting is not in the Wikipedia narrative of the charge.',
  bio: {
    primary: 'Sir John Henderson commanded royalist horse at Winceby with Sir William Widdrington, and on 11 October 1643 that relief was routed.',
    secondary: 'Sir John Henderson was one of the royalist officers who brought horse against the blockade of Bolingbroke Castle. On 11 October 1643 he and Sir William Widdrington met the Earl of Manchester’s cavalry at Winceby. Cromwell charged and Fairfax struck the flank. The relief Henderson had helped to lead broke up and did not reach the castle.',
    university: 'Sir John Henderson shared the command of the royalist cavalry that tried to relieve Bolingbroke Castle in October 1643. The Earl of Manchester had shut the place in, and a mounted column was sent to open it. Henderson is named with Sir William Widdrington at the head of that column. On 11 October the parliament horse, pushed on ahead of the foot still leaving Bolingbroke, met them at the village of Winceby. The parliament charge, Cromwell in the attack and Fairfax from the reserve, turned the royalist line into a rout. Henderson’s part in the day is that command. The column did not fight its way through to the castle, and the blockade remained.',
  },
  sources: winceby1643.sources,
};

export const bolingbrokeWinceby1643: EraLine = {
  id: 'bolingbroke_winceby_1643',
  name: 'Bolingbroke to Winceby',
  from: '1643-10-11',
  to: '1643-10-11',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 11 October 1643 the Earl of Manchester’s cavalry left the blockade of Bolingbroke and routed a royalist relief at Winceby.',
  waypoints: [
    { name: 'Bolingbroke', lat: 53.1651295, lng: 0.0188986 },
    { name: 'Winceby', lat: 53.1954339, lng: -0.0252080 },
  ],
  sources: winceby1643.sources,
};

export const bolingbrokeWinceby1643Links: EraLink[] = [
  { lineId: 'bolingbroke_winceby_1643', eventId: 'winceby_1643', at: 0 },
  { lineId: 'bolingbroke_winceby_1643', eventId: 'winceby_1643', at: 1 },
];


export const stFagans1648: EraEvent = {
  id: 'st_fagans_1648',
  date: '1648-05-08',
  precision: 'day',
  title: 'Battle of St Fagans',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Wales'],
  figures: ['rowland_laugharne', 'thomas_horton'],
  note: 'Wikipedia and the BCW Project both date the fight 8 May 1648 at St Fagans and both name Rowland Laugharne against Colonel Thomas Horton. Wikipedia places the village in South Glamorgan. The BCW Project places it in Glamorganshire. The county name is not stated. Wikipedia has Horton quarter in and around St Fagans after occupying Cardiff. The BCW Project has a feint toward Cardiff draw him down from Pentrebane ridge to the village. Those approaches are not one march. The BCW Project says Laugharne was wounded. Wikipedia does not. Colonel John Okey is named in both and is not given a figure.',
  mapNote: 'On 8 May 1648 Colonel Horton’s parliament troops routed Rowland Laugharne’s army at the village of St Fagans.',
  story: {
    cause: 'Rowland Laugharne led a rebel army toward the parliament post. Colonel Horton stood at St Fagans.',
    what: 'On 8 May 1648 Laugharne attacked the village. Horton’s men broke the assault.',
    consequence: 'The rebel army was routed. Laugharne fell back toward Pembroke.',
  },
  levels: {
    primary: {
      cause: 'Rowland Laugharne, who had changed sides, gathered a rebel army in south Wales and marched against the parliament troops Colonel Thomas Horton had posted at St Fagans.',
      what: 'Early on 8 May 1648 Laugharne launched a surprise attack on the village. Horton’s horse and dragoons threw the first line back, and the rebel army then broke.',
      consequence: 'Laugharne’s field army was routed. He retreated toward Pembroke, and Horton was left holding St Fagans.',
    },
    secondary: {
      cause: 'South Wales had risen again in the second civil war. Laugharne, parliament’s old commander in that country, took the rebel side and collected an army. Colonel Thomas Horton was the officer sent to hold the region for parliament. He drew up at the village of St Fagans, and Laugharne chose to strike him there before more help could arrive.',
      what: 'The attack opened early on 8 May 1648. Laugharne hoped to catch Horton among the enclosures, where cavalry would have less room. A parliament counter-charge broke the men who came on first. Horton then sent the rest of his force forward. The rebel line could not stand, and the morning attack turned into a flight.',
      consequence: 'Laugharne did not keep a formed army after St Fagans. He fell back to join the men still holding Pembroke. Horton remained in possession of the village. The rising in south Wales no longer had a field force between the rebels’ castles and the parliament troops who had beaten it.',
    },
    university: {
      cause: 'The second civil war reached south Wales when local commanders refused to hand over their posts and declared for the king. Rowland Laugharne, who had led parliament’s forces there in the first war, joined that revolt and took command of the rebel army. Colonel Thomas Horton was ordered to secure the country against him. Horton’s men were veterans. Much of Laugharne’s following was newly raised. Laugharne nevertheless decided to fight before further parliament troops could join Horton, and he brought his army against the village of St Fagans, where Horton had taken position.',
      what: 'Early in the morning of 8 May 1648 Laugharne attacked, hoping to trap the parliament soldiers among the hedges and lanes, where their horse would be less use. The first rebel push was driven back by a counter-charge. Horton did not wait. He sent dragoons against the main rebel body and brought his infantry and horse into a general advance. The rebel wings gave way. A last effort with the reserves failed to restore the line, and Laugharne’s army broke on the ground outside the village.',
      consequence: 'The rout ended Laugharne’s chance of keeping a field army in south Wales. He retreated toward Pembroke, where other rebels still held the castle. Horton kept St Fagans and could turn from the open fight to the fortified places that remained. The morning of 8 May had not taken those castles. It had destroyed the army that might have relieved them. What was left of the rising in the south was no longer a force that could meet Horton in the field.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_St_Fagans', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/wales', publisher: 'BCW Project' },
  ],
};

export const rowlandLaugharne: EraFigure = {
  id: 'rowland_laugharne',
  name: 'Rowland Laugharne',
  role: 'commander',
  country: 'Wales',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both name Rowland Laugharne as the rebel commander routed by Colonel Horton at St Fagans on 8 May 1648. The BCW Project says he was wounded in a last charge. Wikipedia does not.',
  bio: {
    primary: 'Rowland Laugharne led the rebel army that Colonel Horton routed at St Fagans on 8 May 1648, and he retreated toward Pembroke.',
    secondary: 'Rowland Laugharne had commanded in south Wales for parliament, then took the rebel side in 1648 and gathered an army. On 8 May he attacked Colonel Thomas Horton at the village of St Fagans. The assault failed, his men were routed, and he fell back toward Pembroke with what remained.',
    university: 'Rowland Laugharne is the commander who brought a rebel army against Colonel Thomas Horton at St Fagans. He had led parliament’s war in south Wales, and in the second civil war he changed sides and took charge of the rising. On the morning of 8 May 1648 he tried to catch Horton’s veterans among the enclosures of the village. A counter-charge broke his first line, and the rest of his army gave way when Horton advanced. The field force he had collected did not survive the rout. He retreated toward Pembroke. What this life keeps is that attack on 8 May and the loss of the army he had led to St Fagans.',
  },
  sources: stFagans1648.sources,
};

export const thomasHorton: EraFigure = {
  id: 'thomas_horton',
  name: 'Colonel Thomas Horton',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Colonel Thomas Horton as the parliament commander who defeated Rowland Laugharne at St Fagans on 8 May 1648. The BCW Project also styles the approach from Pentrebane ridge. Wikipedia quarters him in and around the village.',
  bio: {
    primary: 'Colonel Thomas Horton posted parliament troops at St Fagans and on 8 May 1648 routed Rowland Laugharne’s rebel army there.',
    secondary: 'Colonel Thomas Horton was sent to hold south Wales when the second civil war broke out. He drew up at the village of St Fagans. Early on 8 May 1648 Rowland Laugharne attacked him. Horton’s horse broke the first rush, his main body advanced, and Laugharne’s army was routed.',
    university: 'Colonel Thomas Horton commanded the parliament force that fought Rowland Laugharne at St Fagans. He was ordered into south Wales when former parliament officers rose for the king, and he took position at that village. Laugharne, with a larger but less steady army, attacked early on 8 May 1648 and tried to catch him among the enclosures. Horton’s cavalry threw back the first line. He then committed dragoons, foot and horse together. The rebel army broke. Horton kept the village and was free to turn on the castles the rising still held. The life is his stand at St Fagans and the rout he inflicted that morning.',
  },
  sources: stFagans1648.sources,
};

export const stFagans1648Place: EraLine = {
  id: 'st_fagans_1648_place',
  name: 'St Fagans and Cardiff',
  from: '1648-05-08',
  to: '1648-05-08',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Parliament',
  summary: 'On 8 May 1648 Colonel Thomas Horton’s parliament troops routed Rowland Laugharne’s rebel army at St Fagans, outside Cardiff.',
  waypoints: [
    { name: 'St Fagans', lat: 51.4889813, lng: -3.2668717 },
    { name: 'Cardiff', lat: 51.4816546, lng: -3.1791934 },
  ],
  sources: stFagans1648.sources,
};

export const stFagans1648Links: EraLink[] = [
  { lineId: 'st_fagans_1648_place', eventId: 'st_fagans_1648', at: 0 },
  { lineId: 'st_fagans_1648_place', eventId: 'st_fagans_1648', at: 1 },
];



export const alford1645: EraEvent = {
  id: 'alford_1645',
  date: '1645-07',
  precision: 'month',
  title: 'Battle of Alford',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'william_baillie'],
  note: 'Wikipedia dates the fight 2 July 1645 near the village of Alford in Aberdeenshire, and says the hill was probably Gallows Hill. The BCW Project says the armies met early in July 1645 at Alford, twenty miles west of Aberdeen, and names Gallows Hill. The card keeps July 1645 and does not name the hill. Strengths are not the same in the two accounts, so none are stated. The BCW Project says Lord Gordon was killed in the cavalry fight. That death is not used. Montrose and Baillie already have lives.',
  mapNote: 'In July 1645 Montrose defeated Baillie at the Aberdeenshire village of Alford, above a ford of the River Don.',
  story: {
    cause: 'Montrose and Baillie had shadowed one another in Aberdeenshire. In July 1645 they closed at Alford.',
    what: 'Montrose waited above a ford of the Don. Baillie’s horse crossed, and the royalists broke it.',
    consequence: 'Covenanter infantry were slaughtered at the crossing. Montrose remained master of the field.',
  },
  levels: {
    primary: {
      cause: 'The captain-general and the government lieutenant-general shifted columns for weeks through the north-east. Their hosts joined battle in July 1645 beside the village.',
      what: 'Royalist troops stood on rising ground over a river crossing. Once the mounted wing had passed the water, a charge scattered it.',
      consequence: 'Government foot, stranded on the far bank, were cut down as they tried to retire. The lieutenant-general’s force was beaten.',
    },
    secondary: {
      cause: 'James Graham still had to break the main host that blocked a move out of the Highlands and into the centre of the kingdom. William Baillie would not offer battle on ground he disliked. The two bodies spent weeks sliding across Moray and the country west of Aberdeen. Early in July 1645 Baillie came south to the village, and the royalists were already posted there.',
      what: 'Graham kept most of his men hidden on the reverse of a hill above the River Don. He let the covenanter riders cross the ford, then sent his own cavalry and the Irish companies down onto them. Those riders were driven off. The infantry that had followed onto the southern bank was then struck from the flank and from behind.',
      consequence: 'The only way back was through the ford, and the pursuit turned the retreat of the foot into a killing. Many troopers escaped, Baillie among them. The army that had barred the road toward the Lowlands was no longer able to do so.',
    },
    university: {
      cause: 'A royalist success at Auldearn had removed one covenanter corps, yet the larger army under the government general still stood between the Highlands and central Scotland. Graham could not march south while that army remained intact and free to choose its ground. For several weeks each side tried to manoeuvre the other into a poor position across Moray and Aberdeenshire, and each declined to attack where the defender held the advantage. The meeting at the village in July 1645 was the moment Baillie, coming from the north, accepted a fight beside the river rather than let the royalists slip past toward the centre of the country.',
      what: 'The royalist order used the slope. A few soldiers showed on the crest, and the rest stayed out of sight until the enemy horse had committed to the crossing. Lord Gordon’s wing then charged the covenanter cavalry under Balcarres, and the Irish under Manus O’Cahan came in among the horses. On the other flank Aboyne faced Halkett. When the mounted fight on the first wing turned, Gordon’s riders were brought round behind the government line. The foot, already across the river, could not form against that blow from flank and rear.',
      consequence: 'Once the government horse had left the ground, the infantry had no screen and no open road except the ford they had just used. The chase followed them to that crossing and cut the foot down there. Commanders, Baillie among them, got away with much of the cavalry. What did not get away was a formed body of infantry able to dispute the road out of the north. The July fight therefore cleared the immediate obstacle that had kept the royalists from the centre of Scotland.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alford', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/montrose-scotland/alford', publisher: 'BCW Project' },
  ],
};


export const alford1645Place: EraLine = {
  id: 'alford_1645_place',
  name: 'Auldearn to Alford',
  from: '1645-07',
  to: '1645-07',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'After Montrose beat a covenanter army at Auldearn, he engaged Baillie and in July 1645 defeated him at Alford above a ford of the River Don.',
  waypoints: [
    { name: 'Auldearn', lat: 57.5758079, lng: -3.8085371 },
    { name: 'Alford', lat: 57.2318472, lng: -2.7016251 },
  ],
  sources: alford1645.sources,
};

export const alford1645Links: EraLink[] = [
  { lineId: 'alford_1645_place', eventId: 'alford_1645', at: 0 },
  { lineId: 'alford_1645_place', eventId: 'alford_1645', at: 1 },
];


export const knocknanuss1647: EraEvent = {
  id: 'knocknanuss_1647',
  date: '1647-11-13',
  precision: 'day',
  title: 'Battle of Knocknanuss',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['viscount_taaffe', 'lord_inchiquin', 'alasdair_maccolla'],
  note: 'Wikipedia and the BCW Project both date the fight 13 November 1647 at Knocknanuss near Mallow. Wikipedia’s infobox spells the place Knocknanauss and gives County Cork. The BCW Project spells Knocknanuss and says the armies met eighteen miles north of Cork. Wikipedia says about 29 kilometres north of Cork. The distance is not stated. Both say Alasdair MacColla was taken after the rout and killed. Casualty totals differ and are not stated. MacColla already has a life.',
  mapNote: 'On 13 November 1647 Inchiquin routed Viscount Taaffe at Knocknanuss, near Mallow in County Cork.',
  story: {
    cause: 'Inchiquin had burned Munster and stormed Cashel. The council ordered Taaffe to fight him.',
    what: 'On 13 November 1647 the armies met at Knocknanuss, near Mallow. A hill hid each wing from the other.',
    consequence: 'The confederate army was routed and MacColla was killed. Inchiquin held the field in Munster.',
  },
  levels: {
    primary: {
      cause: 'Parliament’s commander in the south had sacked the Rock of Cashel and wasted the farmland. Confederate leaders gave the Munster army to Viscount Taaffe and told him to force a battle.',
      what: 'The armies collided on 13 November 1647 at Knocknanuss, near Mallow. A crest hid each half of Taaffe’s line, so one half plundered the baggage while the other fled.',
      consequence: 'MacColla’s veterans were taken after the plunder and put to death. Taaffe’s Munster army was broken, and Inchiquin kept the field.',
    },
    secondary: {
      cause: 'Through the summer an English column out of Cork burned farms and stormed the Rock of Cashel, where the garrison and the clergy were massacred. Famine followed the burning. The supreme council replaced its Munster commander with Viscount Taaffe, an inexperienced officer, and ordered him to bring the raiders to battle.',
      what: 'Taaffe brought Alasdair MacColla’s redshanks with the Munster army into County Cork. On 13 November 1647 the two bodies met at Knocknanuss, near Mallow. He posted his wings so that a crest stood between them. MacColla’s men broke the troops opposite and ran to the baggage. On the far side the Irish horse bolted, and the whole formation came apart.',
      consequence: 'The pursuit went on for miles and stripped the beaten army of its equipment. Taaffe escaped. MacColla was captured and killed at once, and the redshanks who remained were massacred. No confederate field force was left to dispute Munster with the parliament commander who had won the hill.',
    },
    university: {
      cause: 'In the summer of 1647 the parliament commander based on Cork burned confederate Munster and stormed the Rock of Cashel. The garrison there, and the clergy found with it, were massacred, and famine followed the wasting of the fields. The supreme council answered by giving the Munster army to Viscount Taaffe. He was not an experienced soldier. His orders were to bring the raiders to a battle rather than leave the offensive to run on.',
      what: 'Taaffe took the field with Alasdair MacColla’s redshanks among his men and marched into County Cork. On 13 November 1647 he met Inchiquin at Knocknanuss, near Mallow. The ground was a hill, and he drew the army so that one wing could not see the other. MacColla charged downhill, broke the infantry in front of him, and then those men turned aside to the baggage. On the opposite flank parliament horse scattered the Irish riders. The rest of the line gave way. Taaffe tried to rally them and could not.',
      consequence: 'The flight became a pursuit of several miles, with heavy loss and the loss of the army’s equipment. Taaffe himself left the field. MacColla was taken and killed, and so were men of his who had not got away. The force sent to stop the Munster offensive did not survive as a formed body. Inchiquin remained the commander who had broken it, and the confederates had no second army on that ground to reverse the day.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Knocknanuss', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/knocknanuss', publisher: 'BCW Project' },
  ],
};


export const viscountTaaffe: EraFigure = {
  id: 'viscount_taaffe',
  name: 'Viscount Taaffe',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Irish Confederates',
  note: 'Wikipedia and the BCW Project both name Viscount Taaffe as the inexperienced commander of the confederate Munster army routed at Knocknanuss on 13 November 1647. The BCW Project calls the appointment a political manoeuvre against Archbishop Rinuccini. That motive is not in the Wikipedia narrative of the battle.',
  bio: {
    primary: 'Viscount Taaffe led the confederate Munster army against Inchiquin and was routed at Knocknanuss, near Mallow, on 13 November 1647.',
    secondary: 'The supreme council gave Viscount Taaffe the Munster command and ordered him to bring Inchiquin’s raiding column to battle. He had little experience of generalship. On 13 November 1647 he drew the army up at Knocknanuss, near Mallow, with a crest between the wings. The formation never fought as one body, and the day ended in a rout he could not stop.',
    university: 'Viscount Taaffe is the officer the Confederate Supreme Council set over the Munster army in 1647 and sent against Lord Inchiquin. The choice was political as well as military, and neither account presents him as a veteran commander. He took the field with Connacht reinforcements and with Alasdair MacColla’s redshanks, and on 13 November he met Inchiquin at Knocknanuss, near Mallow. A hill split his line of sight. One wing broke through and fell to plunder. The other dissolved at the first charge. His attempt to rally the men failed, the army was pursued and stripped of its equipment, and he himself escaped. The life is that command and that defeat, not a longer career.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Knocknanuss', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/knocknanuss', publisher: 'BCW Project' },
  ],
};


export const lordInchiquin: EraFigure = {
  id: 'lord_inchiquin',
  name: 'Lord Inchiquin',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Parliament',
  note: 'Wikipedia names him Murrough O’Brien, Baron Inchiquin, and later Earl of Inchiquin. The BCW Project calls him Lord Inchiquin. Both give the English nickname Murrough the Burner, with different Irish spellings, so the Irish form is not used. Both credit him with the sack of the Rock of Cashel and the victory at Knocknanuss on 13 November 1647.',
  bio: {
    primary: 'Inchiquin commanded the parliament army in Munster, stormed the Rock of Cashel, and on 13 November 1647 routed Taaffe at Knocknanuss.',
    secondary: 'Inchiquin led the English forces based on Cork in a burning offensive through Munster in 1647. His troops stormed the Rock of Cashel and killed the garrison and the clergy they found there. On 13 November, at Knocknanuss near Mallow, he broke Viscount Taaffe’s confederate army and had Alasdair MacColla killed after capture. The Munster field force that had come against him did not survive the day.',
    university: 'Inchiquin is the parliament commander whose summer campaign in Munster in 1647 ran from burning and a stormed fortress to a set battle. From Cork he wasted confederate territory and then took the Rock of Cashel, where the garrison and the clergy were massacred. The council ordered a battle. On 13 November he met Viscount Taaffe at Knocknanuss, near Mallow. His cavalry ruined the Irish horse. MacColla’s men, after breaking one flank, scattered to the baggage, and the rest of the Irish line ran. The pursuit destroyed the army sent to stop him, and MacColla was killed after he was taken. The day left Inchiquin the winner on that field.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Knocknanuss', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/knocknanuss', publisher: 'BCW Project' },
  ],
};


export const knocknanuss1647Place: EraLine = {
  id: 'knocknanuss_1647_place',
  name: 'Knocknanuss and Mallow',
  from: '1647-11-13',
  to: '1647-11-13',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Parliament',
  summary: 'On 13 November 1647 Inchiquin routed Viscount Taaffe at Knocknanuss, near Mallow.',
  waypoints: [
    { name: 'Knocknanuss', lat: 52.1855897, lng: -8.8318333 },
    { name: 'Mallow', lat: 52.1373851, lng: -8.6450328 },
  ],
  sources: knocknanuss1647.sources,
};

export const knocknanuss1647Links: EraLink[] = [
  { lineId: 'knocknanuss_1647_place', eventId: 'knocknanuss_1647', at: 0 },
  { lineId: 'knocknanuss_1647_place', eventId: 'knocknanuss_1647', at: 1 },
];


export const dungansHill1647: EraEvent = {
  id: 'dungans_hill_1647',
  date: '1647-08-08',
  precision: 'day',
  title: 'Battle of Dungan’s Hill',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['michael_jones', 'thomas_preston'],
  note: 'Wikipedia and the BCW Project both date the battle 8 August 1647 at Dungan’s Hill near the village of Summerhill, and both send Preston from Trim toward Dublin before Michael Jones caught him. Wikipedia says Jones had marched 32 miles to Trim and that Preston covered 12 miles. The BCW Project says the fight was no more than ten miles south of Trim, and that Jones picked up troops from Drogheda and Dundalk on 4 August. Those distances and that earlier day are not stated. Casualty totals differ and are not stated.',
  mapNote: 'On 8 August 1647 Jones caught Preston’s march from Trim toward Dublin at Dungan’s Hill, near the village of Summerhill.',
  story: {
    cause: 'Jones went to relieve the garrison at Trim. Preston then headed for Dublin.',
    what: 'On 8 August 1647 Jones caught that column at Dungan’s Hill. The ground lay near Summerhill.',
    consequence: 'The Leinster army was routed on the hill. Jones remained between the survivors and Dublin.',
  },
  levels: {
    primary: {
      cause: 'The parliament colonel left Dublin to save the garrison of Trim. The confederate Leinster commander tried to reach the capital before that relief could return.',
      what: 'They met on 8 August 1647 at Dungan’s Hill, close to Summerhill. The Irish horse broke, and the foot behind them could not keep their order.',
      consequence: 'Preston’s Leinster force ceased to be an army in the field. Jones still stood between the wreck of that force and Dublin.',
    },
    secondary: {
      cause: 'Colonel Michael Jones came out of Dublin against a confederate host that was pressing the garrison of Trim in County Meath. Preston raised that blockade and fell back, meaning to get to the capital while the relief was still out on the road. Jones sent horsemen to watch the withdrawal and followed with the rest.',
      what: 'The slower column had not gone far south of Trim when it was brought to battle on 8 August 1647. Preston stood on Dungan’s Hill, near the village of Summerhill, with his cavalry in a lane and his foot in a field. Jones’s horse trapped those riders in the lane. They fled through their own foot, and the field army came apart.',
      consequence: 'The rout ended the Leinster army as a body that could threaten Dublin. Preston’s men were killed in large numbers or taken. Jones did not need to chase them into the capital. He already held the city they had been trying to reach, and the column that set out from Trim never arrived.',
    },
    university: {
      cause: 'By August 1647 Michael Jones held Dublin for parliament, and Preston’s confederate army of Leinster was the force sent to take the city. Jones did not wait inside the walls. He marched to the relief of Trim, where that army was pressing the castle garrison. Preston, rather than be caught against the town, abandoned the blockade and turned toward Dublin, hoping to arrive before the relieving column could face about.',
      what: 'The race ended on 8 August. Preston’s march was brought to a halt near Trim, and the confederates formed on Dungan’s Hill beside the village of Summerhill. Their cavalry stood in a lane, with the infantry in a field, and redshanks and a bog on one flank. Jones’s horse trapped the riders in that lane. The Irish cavalry broke back through their own infantry, and the line collapsed. There was no second, ordered stand on the hill.',
      consequence: 'The Leinster field army did not survive the day. Large numbers of the foot were killed where they stood and in the pursuit, and many officers were taken. Preston’s move on Dublin had been stopped south of Trim, not at the city. Jones still held the capital he had set out to protect, and the confederates no longer had a Leinster army capable of repeating the attempt. The decision of 8 August belonged to the fight at Dungan’s Hill.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dungan%27s_Hill', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/dungans-hill', publisher: 'BCW Project' },
  ],
};


export const michaelJones: EraFigure = {
  id: 'michael_jones',
  name: 'Michael Jones',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia and the BCW Project both name Michael Jones as the parliament commander who marched from Dublin, relieved the pressure on Trim, and destroyed Preston’s army at Dungan’s Hill on 8 August 1647. Wikipedia gives him no rank in the commanders line. The BCW Project calls him Colonel.',
  bio: {
    primary: 'Michael Jones marched from Dublin, caught Preston near Summerhill on 8 August 1647, and routed the confederate Leinster army at Dungan’s Hill.',
    secondary: 'Michael Jones commanded the parliament troops in Dublin when Preston’s Leinster army pressed Trim. He left the city, raised the danger to that garrison, and followed the withdrawal. On 8 August 1647 he attacked at Dungan’s Hill, near Summerhill, and trapped the confederate horse in a lane. Horse and foot broke, and Dublin was not taken.',
    university: 'Michael Jones is the parliament officer who kept Dublin in 1647 by fighting Preston away from it. The confederate Leinster army was pressing Trim, and a march from the capital was the relief. Jones did not stay to be shut up in the town he had come to save. When Preston abandoned the blockade and turned toward Dublin, Jones pursued and brought him to battle on 8 August at Dungan’s Hill, near the village of Summerhill. His cavalry trapped the Irish horse in a lane. Those riders collapsed into their own foot, and the army that had meant to reach the capital was routed south of Trim. Jones remained in possession of Dublin. The life is that relief and that attack, which ended the Leinster field army.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dungan%27s_Hill', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/dungans-hill', publisher: 'BCW Project' },
  ],
};


export const thomasPreston: EraFigure = {
  id: 'thomas_preston',
  name: 'Thomas Preston',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Irish Confederates',
  note: 'Wikipedia names him Thomas Preston, commander of the confederate Leinster army. The BCW Project calls him General Preston and does not print the forename. Both put him at Trim and then on the road toward Dublin, where Michael Jones caught him at Dungan’s Hill on 8 August 1647.',
  bio: {
    primary: 'Preston led the confederate Leinster army away from Trim toward Dublin, and Michael Jones routed him at Dungan’s Hill on 8 August 1647.',
    secondary: 'Preston commanded the confederate army of Leinster that was pressing the garrison of Trim. He raised that blockade and tried to reach Dublin before the relief could turn back. On 8 August 1647 Jones caught the march at Dungan’s Hill, near Summerhill. The cavalry Preston had posted in a lane broke into the foot, and the army did not get to the capital.',
    university: 'Preston is the confederate general whose Leinster army was destroyed at Dungan’s Hill. In August 1647 that army was pressing Trim while Michael Jones held Dublin. Rather than stand in front of the castle against the relief, Preston slipped away and made for the capital, hoping to arrive before Jones could face about. The march was slow. On 8 August, only a short way south of Trim and near the village of Summerhill, he drew up on the hill with horse in a lane and foot in a field. Jones’s cavalry trapped those riders. Preston’s men fled through their own infantry, the line collapsed, and the move on Dublin ended as a rout. He did not take the city. The army he had led from Trim ceased to be a field force that day.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Dungan%27s_Hill', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/dungans-hill', publisher: 'BCW Project' },
  ],
};


export const trimSummerhill1647: EraLine = {
  id: 'trim_summerhill_1647',
  name: 'Trim to Summerhill',
  from: '1647-08-08',
  to: '1647-08-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 8 August 1647 Michael Jones caught Preston’s march from Trim toward Dublin at Dungan’s Hill, near Summerhill.',
  waypoints: [
    { name: 'Trim', lat: 53.5556053, lng: -6.7913717 },
    { name: 'Summerhill', lat: 53.4807969, lng: -6.7321526 },
  ],
  sources: dungansHill1647.sources,
};

export const trimSummerhill1647Links: EraLink[] = [
  { lineId: 'trim_summerhill_1647', eventId: 'dungans_hill_1647', at: 0 },
  { lineId: 'trim_summerhill_1647', eventId: 'dungans_hill_1647', at: 1 },
];

export const braddockDown1643: EraEvent = {
  id: 'braddock_down_1643',
  date: '1643-01-19',
  precision: 'day',
  title: 'Battle of Braddock Down',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['ralph_hopton', 'william_ruthven'],
  note: 'Wikipedia dates the fight 19 January 1643 on Braddock Down in Cornwall, and says Hopton’s men had camped at Boconnoc before they found Ruthven’s army and pursued it into Liskeard. The BCW Project dates the same morning, quarters the royalists at Boconnoc, and sends them from Lostwithiel toward Liskeard, where the beaten men retreated. Lostwithiel is not in the Wikipedia battle narrative, so it is not a point on the march. Wikipedia says the precise field is disputed. Captive totals are not the same figure, so none are stated beyond the shared report that more than a thousand were taken. Sir Ralph Hopton already has a life.',
  mapNote: 'On 19 January 1643 Hopton left the camp at Boconnoc, broke Ruthven on Braddock Down, and pursued the parliamentarians into Liskeard.',
  story: {
    cause: 'Ruthven had entered Cornwall and drawn up at Liskeard. Hopton resolved to attack him at once.',
    what: 'On 19 January 1643 Hopton left Boconnoc. His Cornish foot broke the line on Braddock Down.',
    consequence: 'Parliament’s men ran into Liskeard. Hopton’s soldiers followed them in and held the town.',
  },
  levels: {
    primary: {
      cause: 'The Plymouth governor had carried a parliament column over the border and massed it inland. The Cornish commander chose to strike that column before Stamford’s northern party could come up.',
      what: 'On 19 January 1643 the Cornish left their overnight camp and met the opposing crest. A musket exchange ran on, then hidden guns opened and the infantry went forward. The defenders fired once and gave way.',
      consequence: 'Fugitives poured back to the inland town, and the Cornish entered behind them. Large numbers of the defeated were taken prisoner. The western county remained in the king’s hands.',
    },
    secondary: {
      cause: 'Sir Ralph Hopton could not get his Cornish army out of the shire while William Ruthven, governor at Plymouth, stood in the way. Ruthven had pushed forward and posted his troops at Liskeard, meaning to win before the Earl of Stamford’s reinforcements arrived. The Cornish were quartered at Boconnoc, and on the morning of 19 January they marched.',
      what: 'Dragoon scouts found Ruthven’s host already deployed on Braddock Down. For two hours neither side quit the high ground, and the shooting stayed at long range while two cannon stayed masked. Hopton then uncovered the cannon and sent Sir Bevil Grenville’s infantry uphill. One volley answered them. The parliament host turned and fled.',
      consequence: 'The chase drove the broken host into Liskeard, where great numbers gave themselves up. Hopton’s regiments came in on their heels. Any prospect that parliament might master Cornwall died that day. The victory fixed Hopton’s authority over the Cornish royalists.',
    },
    university: {
      cause: 'By January 1643 the king’s party in the south-west had been pushed back inside Cornwall, and the Commons’ hold on Plymouth gave William Ruthven a base from which to enter the shire. He concentrated at Liskeard and meant to beat the Cornish before the Earl of Stamford, still moving in the north, could join him. Ruthven preferred a quick success of his own to waiting for that junction. Hopton’s men, resupplied from ships driven into Falmouth, were quartered at Boconnoc. He took the chance of fighting Ruthven while the second parliament column was still absent.',
      what: 'On the morning of 19 January the column set off. Leading dragoons came upon Ruthven’s soldiers arrayed on Braddock Down. Hopton kept a pair of light pieces concealed through a long exchange of musketry that lasted about two hours. He then fired those pieces and ordered the Cornish to advance. The opposing musketeers delivered a single discharge, and the whole parliament formation collapsed into flight.',
      consequence: 'Flight did not stop on the down. The beaten soldiers were followed into Liskeard, and more than a thousand of them were taken. A further band of survivors was afterwards driven from Saltash. The January day cost the royalists little and ended the chance that the Commons would hold Cornwall. The win established Hopton as the commander the Cornish royalists would follow. The county stayed royalist after the rout.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Braddock_Down', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/cornwall-devon-1643', publisher: 'BCW Project' },
  ],
};

export const williamRuthven: EraFigure = {
  id: 'william_ruthven',
  name: 'William Ruthven',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia names him William Ruthven and places him, with the Earl of Stamford, over the parliament force at Plymouth that faced Hopton. The BCW Project calls him Colonel Ruthven, governor of Plymouth, and sends him to Liskeard before the fight on Braddock Down on 19 January 1643. The forename is Wikipedia’s. Both put the defeat and the pursuit into Liskeard on that day.',
  bio: {
    primary: 'William Ruthven led Plymouth’s parliament troops into Cornwall and was routed by Sir Ralph Hopton on Braddock Down on 19 January 1643.',
    secondary: 'Colonel Ruthven governed Plymouth for the Commons and pushed a column to Liskeard so he could beat the Cornish before Stamford’s men arrived. On 19 January 1643 he stood on Braddock Down. Grenville’s charge, after a two-hour musketry duel, was met by a single volley, and Ruthven’s force fled into Liskeard, where many were captured.',
    university: 'William Ruthven is the parliament officer whose advance from Plymouth brought the Cornish campaign to a battle on 19 January 1643. He would not wait for the Earl of Stamford and drew his army onto Braddock Down against Sir Ralph Hopton, who had come from Boconnoc. Two concealed guns and a Cornish infantry charge broke his line after a long firefight. The pursuit took his soldiers into Liskeard and made prisoners of a large part of them. His bid to seize Cornwall for parliament ended on that down.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Braddock_Down', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/cornwall-devon-1643', publisher: 'BCW Project' },
  ],
};

export const boconnocLiskeard1643: EraLine = {
  id: 'boconnoc_liskeard_1643',
  name: 'Boconnoc to Liskeard',
  from: '1643-01-19',
  to: '1643-01-19',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 19 January 1643 Sir Ralph Hopton left Boconnoc, broke Ruthven on Braddock Down, and pursued the parliament army into Liskeard.',
  waypoints: [
    { name: 'Boconnoc', lat: 50.4076376, lng: -4.5977430 },
    { name: 'Liskeard', lat: 50.4546303, lng: -4.4644227 },
  ],
  sources: braddockDown1643.sources,
};

export const boconnocLiskeard1643Links: EraLink[] = [
  { lineId: 'boconnoc_liskeard_1643', eventId: 'braddock_down_1643', at: 0 },
  { lineId: 'boconnoc_liskeard_1643', eventId: 'braddock_down_1643', at: 1 },
];

export const rathmines1649: EraEvent = {
  id: 'rathmines_1649',
  date: '1649-08-02',
  precision: 'day',
  title: 'Battle of Rathmines',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['michael_jones', 'earl_of_ormond'],
  note: 'Wikipedia and the BCW Project both date the battle 2 August 1649 at Rathmines, outside Dublin. Both send Ormond’s men to seize Baggotrath Castle, and both have Michael Jones come out from the city, retake that castle, and break the camp at Rathmines. Wikipedia calls him Earl of Ormond. The BCW Project calls him Marquis of Ormond. Casualty totals differ and are not stated. Michael Jones already has a life. The hours of the morning attack are not the same, so they are not stated.',
  mapNote: 'On 2 August 1649 Michael Jones left Dublin, retook Baggotrath, and routed Ormond’s camp at Rathmines.',
  story: {
    cause: 'Ormond closed on Dublin with a royalist and confederate host. He sent men to seize Baggotrath.',
    what: 'On 2 August 1649 Jones advanced from the city. He retook Baggotrath and then struck the camp at Rathmines.',
    consequence: 'Ormond’s army scattered. Dublin remained parliament’s, and English troops could land.',
  },
  levels: {
    primary: {
      cause: 'Ormond brought a confederate and royalist army against Dublin and placed his camp at Rathmines. He then tried to occupy ruined Baggotrath so that guns there could fire on ships in the harbour.',
      what: 'Jones brought the Dublin garrison out and attacked Baggotrath. Purcell’s foot were overrun and Sir William Vaughan was killed. Jones then pressed on and struck the camp at Rathmines.',
      consequence: 'The coalition field force ceased to exist as an army outside the capital. Dublin stayed in Jones’s hands. Ships could bring further English troops in to the port.',
    },
    secondary: {
      cause: 'The Earl of Ormond had drawn confederates and royalists together to take the capital before a fresh army sailed from England. His camp stood at Rathmines, outside Dublin. He meant to occupy the ruined castle of Baggotrath so that his artillery could command the harbour.',
      what: 'Colonel Michael Jones did not wait inside the walls. On 2 August 1649 he led the garrison across the ground in front of the city and fell on Baggotrath. Major-General Purcell’s infantry were overwhelmed, and the cavalry commander Vaughan was killed in the first shock. Jones reformed and carried the attack into the royalist camp.',
      consequence: 'Resistance at the camp collapsed, and the soldiers who had been blockading Dublin fled or were taken. Ormond got away with his lifeguard, but the field army that was to have taken the city was gone. The port stayed open, and troops from England were able to come ashore.',
    },
    university: {
      cause: 'In the summer of 1649 Ormond assembled confederate and royalist regiments for a stroke against Dublin, the major port still held for the English parliament. Michael Jones commanded that garrison. Ormond moved his force to Rathmines, outside the city, and tried to seize the ruined castle of Baggotrath so guns there could fire on ships using the harbour. Taking that castle was meant to close the port before help arrived by sea. Jones, not the besiegers, would decide whether the ships got in.',
      what: 'Jones read the move on the castle and brought his veterans out of Dublin. The fight on 2 August began at Baggotrath, where Purcell’s foot, sent to fortify the ruin, were broken and Vaughan fell. With the castle back in his possession, Jones did not halt. He turned the same troops against the camp at Rathmines and carried the attack through. The royalist host that had been set to take the city did not form a second stand that held.',
      consequence: 'The blockade of Dublin ended on the ground outside it. Ormond’s main army did not survive the day as a body that could renew the siege, and he left the field. Jones still held the capital he had come out to save. Because the harbour was not closed, the English reinforcements that Ormond had hoped to keep from landing were able to enter Dublin. The decision of 2 August was the recovery of Baggotrath and the rout at Rathmines.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rathmines', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/rathmines', publisher: 'BCW Project' },
  ],
};

export const earlOfOrmond: EraFigure = {
  id: 'earl_of_ormond',
  name: 'Earl of Ormond',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Royalists',
  note: 'Wikipedia’s battle narrative calls him the Earl of Ormond and names the army he brought against Dublin. The BCW Project calls him the Marquis of Ormond and the king’s lord lieutenant. Both put his camp at Rathmines and his attempt on Baggotrath, and both have Michael Jones rout that army on 2 August 1649. The title used in the life is the one in the Wikipedia battle sentences. Michael Jones already has a life.',
  bio: {
    primary: 'The Earl of Ormond camped at Rathmines to take Dublin, and Michael Jones routed his army there on 2 August 1649.',
    secondary: 'Ormond gathered confederate and royalist regiments and laid his camp at Rathmines, outside Dublin. He sent men to occupy the ruined castle of Baggotrath so his guns could command the harbour. On 2 August 1649 Jones came out from the city, retook the castle, and broke the camp. Ormond left with his lifeguard, and Dublin was not taken.',
    university: 'Ormond is the royalist commander who tried to shut Dublin before English reinforcements could use its harbour. In 1649 he placed the confederate and royalist army at Rathmines and ordered the ruined castle of Baggotrath to be occupied so artillery there could fire on shipping. Michael Jones did not let the work stand. On 2 August the garrison came out, cleared the castle, and then overran the camp. Ormond escaped the field with his lifeguard. The army he had assembled to take the capital did not survive the day, and the port he had meant to close stayed open.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Rathmines', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/confederate-war/rathmines', publisher: 'BCW Project' },
  ],
};

export const dublinBaggotrathRathmines1649: EraLine = {
  id: 'dublin_baggotrath_rathmines_1649',
  name: 'Dublin to Rathmines',
  from: '1649-08-02',
  to: '1649-08-02',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 2 August 1649 Michael Jones left Dublin, retook Baggotrath, and routed Ormond’s camp at Rathmines.',
  waypoints: [
    { name: 'Dublin', lat: 53.3493795, lng: -6.2605593 },
    { name: 'Baggotrath', lat: 53.3266292, lng: -6.2323800 },
    { name: 'Rathmines', lat: 53.3265199, lng: -6.2648571 },
  ],
  sources: rathmines1649.sources,
};

export const dublinBaggotrathRathmines1649Links: EraLink[] = [
  { lineId: 'dublin_baggotrath_rathmines_1649', eventId: 'rathmines_1649', at: 0 },
  { lineId: 'dublin_baggotrath_rathmines_1649', eventId: 'rathmines_1649', at: 1 },
  { lineId: 'dublin_baggotrath_rathmines_1649', eventId: 'rathmines_1649', at: 2 },
];

export const carbisdale1650: EraEvent = {
  id: 'carbisdale_1650',
  date: '1650-04-27',
  precision: 'day',
  title: 'Battle of Carbisdale',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['marquis_of_montrose', 'archibald_strachan'],
  note: 'Wikipedia dates the fight 27 April 1650 and says it took place close to the village of Culrain in Sutherland, also calling it Invercarron, with Carbisdale the nearest farm. Historic Environment Scotland places the battlefield beside the present village of Culrain. The BCW Project dates the same morning and sends Lieutenant-Colonel Strachan from a council at Tain against Montrose’s camp at Carbisdale, and does not name Culrain. The pin is the village both of those pages name. The Marquis of Montrose already has a life.',
  mapNote: 'On 27 April 1650 Strachan marched from Tain and defeated Montrose at the royalist camp by Carbisdale.',
  story: {
    cause: 'Montrose waited by Carbisdale for Highland support. Strachan came north to fight him.',
    what: 'On 27 April 1650 Strachan left Tain. He drew the royalists off their ground and broke them.',
    consequence: 'Montrose’s new army was destroyed. He escaped, and the northern rising failed.',
  },
  levels: {
    primary: {
      cause: 'The marquess had brought a small royalist force down from the far north and halted beside Carbisdale. A covenanter officer was ordered to stop him before more clans arrived.',
      what: 'On 27 April 1650 that officer marched from Tain. He showed only part of his horse, then sprang the rest once the royalists had left their camp.',
      consequence: 'Raw levies from Orkney broke when the cavalry struck them. Many were cut down or drowned. Montrose got away, but the invasion was finished.',
    },
    secondary: {
      cause: 'James Graham, Marquess of Montrose, had landed in the north for Charles II and marched as far as the Kyle of Sutherland. He pitched at Carbisdale, meaning to wait for Highland recruits before going further. David Leslie sent Lieutenant-Colonel Archibald Strachan ahead, and Strachan gathered horse at Tain.',
      what: 'On the morning of 27 April 1650 Strachan left that council and moved on the camp. He hid most of his riders and offered a single troop, so Montrose came forward thinking the enemy was small. The concealed horse then charged. The thin royalist cavalry was thrown back into the Orcadian foot, who threw down their arms.',
      consequence: 'Foreign mercenaries held a little longer in a wood and then surrendered. Levies were killed on the ground or drowned while trying to cross the kyle. Montrose escaped the field. The army raised for this northern attempt ceased to exist.',
    },
    university: {
      cause: 'Montrose’s last campaign was a landing in the far north in the spring of 1650, made while Charles II was still treating with the covenanter government. Local clans did not rise in the numbers he expected. He moved inland, found Dunrobin too strong to take, and went on by Lairg to a camp at Carbisdale, on the Kyle of Sutherland, where he hoped recruits would still come. The government’s answer was not the main army at once. Leslie detached Archibald Strachan with horse, and that officer picked up further men on the road and held his council at Tain.',
      what: 'Strachan did not ride straight at the earthworks. On 27 April he left Tain, kept most of his cavalry out of sight, and let one troop be seen. Montrose, told the opposition was only that troop, advanced from the camp onto open ground. The hidden riders then closed. His few horse were driven into the Orkney levies, who had not been formed to receive a mounted charge, and those levies scattered. German and Danish mercenaries fell back into birch wood and fought until Highlanders came over the hill, when they too gave up.',
      consequence: 'The camp at Carbisdale was the end of the force Montrose had brought from Orkney. Levies died on the field and in the kyle as they tried to swim clear. The mercenary remnant surrendered. Montrose himself escaped the battlefield, but he no longer had an army in the north. The officer who had marched from Tain that morning had destroyed the invasion before the recruits Montrose was waiting for could arrive.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carbisdale', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/carbisdale', publisher: 'BCW Project' },
  ],
};

export const archibaldStrachan: EraFigure = {
  id: 'archibald_strachan',
  name: 'Archibald Strachan',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: 'Wikipedia names Archibald Strachan among David Leslie’s subordinates and has him march from Tain on 27 April 1650 against Montrose. The BCW Project calls him Lieutenant-Colonel Archibald Strachan and has him hold a council at Tain that morning before marching on the camp at Carbisdale. The Marquis of Montrose already has a life.',
  bio: {
    primary: 'Archibald Strachan marched from Tain on 27 April 1650 and destroyed Montrose’s camp at Carbisdale.',
    secondary: 'Lieutenant-Colonel Strachan was the covenanter officer Leslie sent ahead against Montrose’s northern landing. He collected horse and held a council at Tain, then on 27 April 1650 moved on the camp at Carbisdale. By showing only one troop he drew the royalists into the open, and the charge that followed broke the new army.',
    university: 'Archibald Strachan is the officer who ended Montrose’s last campaign in the north. While the marquess waited at Carbisdale for clans that did not come, Strachan brought cavalry up to Tain and, on the morning of 27 April 1650, left that town for the camp. He refused a direct assault on the earthworks. One troop was shown, the rest stayed hidden, and Montrose advanced onto ground where horses could charge. The Orkney levies scattered and the mercenaries surrendered after a stand in a wood. Strachan’s march from Tain that morning removed the army Montrose had raised for Charles II in the north.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carbisdale', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/carbisdale', publisher: 'BCW Project' },
  ],
};

export const maidstone1648: EraEvent = {
  id: 'maidstone_1648',
  date: '1648-06-01',
  precision: 'day',
  title: "Battle of Maidstone",
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'earl_of_norwich'],
  note: "Wikipedia and the BCW Project both date the fight 1 June 1648 and both send Sir Thomas Fairfax across the Medway into Maidstone against the Earl of Norwich. Wikipedia names the crossing East Farleigh Bridge. The BCW Project names Farleigh Bridge, south-west of the town. Troop totals are not the same, so none are stated. Wikipedia times the fall of the town just after midnight. The BCW Project times the royalist break at about eleven o’clock, so the hour is not stated. Sir Thomas Fairfax already has a life.",
  mapNote: "On 1 June 1648 Fairfax crossed the Medway at East Farleigh and took Maidstone from the Earl of Norwich.",
  story: {
    cause: "Kent rose for the king. Norwich massed a host outside Maidstone.",
    what: "On 1 June 1648 Fairfax crossed at East Farleigh. He then took the town.",
    consequence: "The Kent field army broke up. Norwich fled towards London, then entered Essex.",
  },
  levels: {
    primary: {
      cause: "In May 1648 royalists occupied several Kentish towns, and the Earl of Norwich gathered men outside Maidstone. Parliament ordered Sir Thomas Fairfax to crush that rising before it could threaten London.",
      what: "On 1 June he crossed the Medway and attacked the county town from the south. Barricades in the streets were forced, and the defenders were driven back through the place.",
      consequence: "Maidstone’s loss ended the Kent rising as a threat to the capital. Norwich led a remnant away, found London shut, and carried the survivors into Essex.",
    },
    secondary: {
      cause: "Royalists had seized towns in Kent, and the Earl of Norwich was named leader of that county force. A large part of his men lay outside Maidstone while a detachment held the streets. Sir Thomas Fairfax marched to retake the town before the rising could settle.",
      what: "He did not charge the body posted outside. A flank move crossed the Medway by the bridge on the southern side and brought the fight into the streets. Barricades were forced in turn, and the defenders were driven back through Maidstone until the town was lost.",
      consequence: "Men who had stayed outside began to disperse once the streets were taken. Norwich led a remnant towards the capital, found the gates shut, and went on into Essex. Fairfax followed that column. The Kent rising no longer held a town on the road to London.",
    },
    university: {
      cause: "The Kent rising of 1648 put a royalist force under the Earl of Norwich between the Medway and London. Towns had been occupied for the king, and Maidstone was one of them. Fairfax brought veteran regiments against that town rather than leave the occupation to harden into a march on the capital. The task was to break the rising where it stood, before the earl could treat the county town as a base for a move on the city.",
      what: "The stroke on 1 June was a river crossing, not a direct blow at the camp outside. The bridge on the south side of the Medway was the way in. From that bank he stormed the streets the same day. The larger royalist body did not enter the town. Barricade after barricade decided who held Maidstone, and the earl himself took no part in that fighting.",
      consequence: "Without the county town the Kent campaign could not open London. The city gates were closed against Norwich, and what remained of his following moved into Essex, where Fairfax pursued it. The southern war did not end on the Medway. It was carried on by the men who escaped Maidstone, and those fugitives joined the force that later stood at Colchester. That pursuit is the result of the day.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maidstone', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/kent-essex', publisher: 'BCW Project' },
  ],
};

export const earlOfNorwich: EraFigure = {
  id: 'earl_of_norwich',
  name: "Earl of Norwich",
  role: 'commander',
  country: "England",
  allegiance: "Royalists",
  note: "Wikipedia and the BCW Project both call him the Earl of Norwich and both give him the Kent royalist command in 1648. Both keep him out of the street fight at Maidstone on 1 June and both send him on into Essex after London was closed to him. Wikipedia’s Maidstone page calls the body he left outside the town his main force on Burham Heath. The BCW Project places the rendezvous at Burham Heath and the main body on Penenden Heath, so the heath is not named in the life. Sir Thomas Fairfax already has a life.",
  bio: {
    primary: "The Earl of Norwich led the Kent royalists in 1648, lost Maidstone to Fairfax on 1 June, and then joined the defence of Colchester.",
    secondary: "Norwich was proclaimed leader of the Kent insurgents who had seized the Medway towns in May 1648. He kept the larger part of that host outside Maidstone while Fairfax took the streets on 1 June, and he did not fight in the town. Shut out of London, he crossed into Essex, met Lucas, and stood the long defence of Colchester until the garrison gave up. Parliament, not a firing squad, was left to judge him.",
    university: "Norwich is the nobleman who held the command of the Kent rising and then of its remnant inside Colchester. He was proclaimed leader, and he concentrated the county force on Maidstone while a detachment held the streets. When the town fell on 1 June 1648 he was still with the body outside it, and he marched that body towards the capital. The gates stayed shut. He then joined Lucas in Essex and shared the siege of Colchester. After the surrender his fate was reserved to parliament, unlike Lucas and Lisle, who were shot. What this life keeps is that command, from the Kent proclamation through the loss of Maidstone to the end at Colchester.",
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Maidstone', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/kent-essex', publisher: 'BCW Project' },
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Colchester', publisher: 'Wikipedia' },
  ],
};

export const eastFarleighMaidstone1648: EraLine = {
  id: 'east_farleigh_maidstone_1648',
  name: "East Farleigh to Maidstone",
  from: '1648-06-01',
  to: '1648-06-01',
  domain: 'land',
  routeKind: 'march',
  mover: "Parliament",
  summary: "On 1 June 1648 Sir Thomas Fairfax crossed the Medway at East Farleigh and took Maidstone from the Earl of Norwich.",
  waypoints: [
    { name: "East Farleigh", lat: 51.2530715, lng: 0.4839081 },
    { name: "Maidstone", lat: 51.2748258, lng: 0.5231646 },
  ],
  sources: maidstone1648.sources,
};

export const eastFarleighMaidstone1648Links: EraLink[] = [
  { lineId: 'east_farleigh_maidstone_1648', eventId: 'maidstone_1648', at: 0 },
  { lineId: 'east_farleigh_maidstone_1648', eventId: 'maidstone_1648', at: 1 },
];

export const colchester1648: EraEvent = {
  id: 'colchester_1648',
  date: '1648-06-12',
  precision: 'day',
  title: "Siege of Colchester",
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'earl_of_norwich', 'sir_charles_lucas'],
  note: "Wikipedia and the BCW Project both have Sir Charles Lucas occupy Colchester on 12 June 1648 after a march through Braintree, and both have Fairfax fail to storm the town on 13 June. Wikipedia dates the laying down of arms to the morning of 28 August. The BCW Project dates Fairfax’s occupation of the town to 27 August, so that day is not stated. Both record that news of Preston on 24 August opened talks. Strengths differ and are not stated. Sir Thomas Fairfax already has a life. The water of the Colne and the ring of siege works are in both. Warships at the river mouth are on the BCW Project page only.",
  mapNote: "Lucas marched from Braintree into Colchester on 12 June 1648, and Fairfax failed to storm the town the next day.",
  story: {
    cause: "Lucas brought the Essex rising into Colchester. Fairfax followed him up from Kent.",
    what: "On 12 June 1648 Lucas entered the town. The next day’s assault failed.",
    consequence: "Colchester held into late August. News of Preston ended the defence.",
  },
  levels: {
    primary: {
      cause: "Sir Charles Lucas took command of the Essex royalists and, after a halt at Braintree, occupied Colchester on 12 June 1648. He hoped to raise Suffolk and Norfolk before a parliamentary army could shut him in.",
      what: "Fairfax reached the outskirts on 13 June and tried to rush the suburbs, as he had done at Maidstone. The attack was thrown back at the gates, and he turned from a storm to a blockade.",
      consequence: "The town held until news of Preston arrived on 24 August and talks began. Lucas and Lisle were afterwards shot. The rising did not spread into the counties Lucas had meant to raise.",
    },
    secondary: {
      cause: "Kent’s beaten remnant under Norwich reached the Essex royalists and joined Lucas, Capel, and Lisle at Chelmsford. The county magazine at Braintree was the next objective, and from that town the column pushed on to Colchester, meaning to recruit and then march through East Anglia.",
      what: "Fairfax, coming from the Medway, met local horse and Barkstead’s London infantry outside the walls on 13 June. A push through the suburbs carried men in at the gates, where guns and a cavalry charge threw them out again. By midnight the attempt to seize the borough was given up, and a ring of forts was begun.",
      consequence: "Hunger, not a second assault, finished the defence. Once Preston was known, senior officers had to yield at discretion. Lucas and Lisle were executed, a foreign officer was spared, and another got away. East Anglia was not raised for Charles.",
    },
    university: {
      cause: "Colchester became the last southern stronghold of the second civil war because the Kent disaster did not end the rising. Lucas, a veteran already on parole, took command of the Essex royalists, absorbed Norwich’s survivors, and chose a walled town rather than a march that Fairfax could catch in the open. The aim was still to pull Suffolk and Norfolk into the king’s party before the roads could be closed.",
      what: "The 13 June attack repeated the Maidstone method and failed. Barkstead’s brigade was repulsed in the suburbs, then drawn through the gates into a prepared fire, and the horse that followed could not stay inside. Fairfax kept up the pressure until midnight and then accepted a siege. Works around the circuit, and the holding of the bridges on the Colne, replaced the hope of a sudden capture.",
      consequence: "The garrison’s only remaining use was to pin part of the New Model while a northern army still existed. Preston’s result, known on 24 August, removed that reason. Terms gave quarter to junior ranks and mercy, which meant no promise of life, to the senior men. The shooting of Lucas and Lisle, with a foreigner reprieved and one colonel escaped, marked how much harsher this second war had become. The East Anglian counties Lucas had counted on never rose.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Colchester', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/kent-essex', publisher: 'BCW Project' },
  ],
};

export const sirCharlesLucas: EraFigure = {
  id: 'sir_charles_lucas',
  name: "Sir Charles Lucas",
  role: 'commander',
  country: "England",
  allegiance: "Royalists",
  note: "Wikipedia says Charles Lucas took command of the Essex regiment and was joined by the Earl of Norwich on 9 June. The BCW Project says Sir Charles Lucas took overall command of the Essex royalists and was joined at Chelmsford on 9 June. Both send him through Braintree into Colchester on 12 June 1648, and both record that he was afterwards shot, with Lisle, while a foreign officer was spared. The day of the shooting is 28 August on the Wikipedia page. The BCW Project dates the occupation 27 August and does not print a separate day for the volley, so that day is not stated.",
  bio: {
    primary: "Sir Charles Lucas commanded the Essex royalists, occupied Colchester on 12 June 1648, and was shot after the town surrendered.",
    secondary: "Lucas took command in Essex when the county committee was overthrown, and Norwich’s Kent survivors joined him. He marched by Braintree and entered Colchester on 12 June 1648, hoping to raise further counties. Fairfax’s attempt to storm the town the next day failed, and a siege followed. When the place at last yielded, Lucas was one of the officers put before a firing squad.",
    university: "Lucas is the veteran who turned the Essex rising into the siege of Colchester. He had served the king in the first civil war and was already on parole, which was later held against him. In June 1648 he took command, absorbed the remnant from Kent, and on the 12th occupied the walled town after passing through Braintree. His plan was a march onward into Suffolk and Norfolk. Fairfax arrived on the 13th, was beaten off at the gates, and closed the roads instead. Lucas kept the defence going until Preston removed the hope of relief. The life ends with that command and with his execution once the town had yielded.",
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Colchester', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/kent-essex', publisher: 'BCW Project' },
  ],
};

export const braintreeColchester1648: EraLine = {
  id: 'braintree_colchester_1648',
  name: "Braintree to Colchester",
  from: '1648-06-10',
  to: '1648-06-12',
  domain: 'land',
  routeKind: 'march',
  mover: "Royalists",
  summary: "On 10 June 1648 Sir Charles Lucas marched into Braintree, and on 12 June he occupied Colchester.",
  waypoints: [
    { name: "Braintree", lat: 51.8780320, lng: 0.5536542 },
    { name: "Colchester", lat: 51.8896903, lng: 0.8994651 },
  ],
  sources: colchester1648.sources,
};

export const braintreeColchester1648Links: EraLink[] = [
  { lineId: 'braintree_colchester_1648', eventId: 'colchester_1648', at: 0 },
  { lineId: 'braintree_colchester_1648', eventId: 'colchester_1648', at: 1 },
];

export const pembroke1648: EraEvent = {
  id: 'pembroke_1648',
  date: '1648-07-11',
  precision: 'day',
  title: "Siege of Pembroke",
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['Wales'],
  figures: ['oliver_cromwell', 'rowland_laugharne', 'john_poyer'],
  note: "Wikipedia and the BCW Project both send Oliver Cromwell from the siege he left at Chepstow, to Horton at Tenby, and then on to Pembroke, and both date the castle’s surrender 11 July 1648. Wikipedia dates his arrival at Tenby 15 May. The BCW Project dates it 23 May, and dates his arrival before Pembroke 24 May, so those days are not stated. Cardiff and Swansea are on the BCW Project page only. Both record that the ladders were too short and that a sortie killed thirty besiegers. The water conduit is stated as the cause of surrender on the Wikipedia page and as a later story on the BCW Project page, so it is not used. Oliver Cromwell and Rowland Laugharne already have lives. Wikipedia spells the governor of Chepstow Kemeys. The BCW Project spells him Kemoys.",
  mapNote: "Cromwell left detachments at Chepstow and Tenby, then besieged Pembroke until the castle surrendered on 11 July 1648.",
  story: {
    cause: "Poyer held Pembroke for the king after St Fagans. Cromwell marched west to take it.",
    what: "He left men at Chepstow and at Tenby. On 11 July 1648 the castle yielded.",
    consequence: "The south Wales revolt was over. Poyer was later shot after lots were drawn.",
  },
  levels: {
    primary: {
      cause: "After St Fagans, Colonel John Poyer and the remains of Laugharne’s army held Pembroke Castle. Oliver Cromwell came from the Welsh border to reduce the castles still in rebel hands.",
      what: "He left a detachment before Chepstow, joined Horton at Tenby and left him there, and took the main body on to Pembroke. A storm with short ladders failed, and the siege guns were slow to arrive.",
      consequence: "Poyer and Laugharne surrendered the castle on 11 July 1648. Cromwell ordered the defences slighted. Poyer was afterwards the one of the three commanders executed, chosen by lot.",
    },
    secondary: {
      cause: "The south Wales mutiny had already been broken in the field at St Fagans. What remained sat in Chepstow, Tenby, and Pembroke. Cromwell, who had reached Gloucester as that battle was lost, crossed into Wales to finish the castles rather than chase a formed army.",
      what: "Ewer was left to besiege Chepstow, where Kemeys was killed when the castle was stormed on 25 May. Horton was left at Tenby, and Powell surrendered that castle on 31 May. At Pembroke a ladder assault failed, a sally killed thirty of the besiegers, and guns sent by sea were delayed by storms.",
      consequence: "Poyer and Laugharne surrendered the castle on 11 July 1648. Cromwell ordered the defences slighted, so the fortress could not be held again. Laugharne, Poyer, and Powell were sent to London, condemned, and only Poyer was shot, on 25 April 1649, after lots were drawn.",
    },
    university: {
      cause: "Pembroke was the last stone of the south Wales revolt. Poyer, the castle’s own governor, had refused to hand it to his successor and had declared for the king. Laugharne, defeated at St Fagans, fell back there with what was left of the rebel field force. Cromwell’s task was not another open battle. It was to take three fortresses in sequence so that he could turn north against the Scottish invasion still expected.",
      what: "The march itself is the sequence of those fortresses. A small force was dropped at Chepstow under Ewer. The main column went on to Tenby, where Horton already stood before Powell, and Cromwell did not stay to finish that siege. He took the rest to Pembroke, a rocky promontory with a deep ditch and walls up to twenty feet thick. Storming failed because the ladders were short. A defender sally killed thirty men. Guns sent by sea were delayed by storms. The castle still had to be blockaded.",
      consequence: "Surrender on 11 July 1648 cleared south Wales. Cromwell slighted the defences so the castle could not be used again, and hurried north. The three renegade officers were tried in London the next spring and sentenced to death, with the sentence to fall on one of them by lot. Poyer was the man shot, on 25 April 1649. The siege had held a parliamentary lieutenant-general through June, which was its real cost, and it ended before he had to face the northern campaign.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Pembroke', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/wales', publisher: 'BCW Project' },
  ],
};

export const johnPoyer: EraFigure = {
  id: 'john_poyer',
  name: "John Poyer",
  role: 'commander',
  country: "Wales",
  allegiance: "Royalists",
  note: "Wikipedia calls him Colonel John Poyer, Parliamentarian governor of Pembroke Castle, and says he was executed on 25 April 1649 after being chosen by lot. The BCW Project calls him Colonel Poyer, governor of Pembroke Castle, and says he was executed at Covent Garden on 25 April 1649 after lots were drawn. Both have him surrender to Cromwell on 11 July 1648 with Laugharne. Rowland Laugharne already has a life.",
  bio: {
    primary: "Colonel John Poyer held Pembroke Castle against Oliver Cromwell and surrendered it on 11 July 1648. He was later shot after lots were drawn.",
    secondary: "Poyer governed Pembroke for parliament and then refused to hand the castle to the officer sent to replace him. In March 1648 he declared for the king. Laugharne, beaten at St Fagans, joined him there. Cromwell’s siege ended with their surrender on 11 July 1648. Tried in London the next year with Laugharne and Powell, Poyer was the one executed when lots were drawn.",
    university: "Poyer is the governor whose refusal to quit Pembroke Castle opened the south Wales rising of 1648. He had been parliament’s man in the first civil war. Unpaid and ordered to make way for a successor, he held the castle, routed the troops sent to take it, and declared for the king. The field army Laugharne then led was destroyed at St Fagans, and the survivors fell back on Poyer’s walls. Cromwell besieged that castle through June and received the surrender on 11 July. Poyer was sent to London, condemned with two other officers, and selected by lot for the only execution, carried out on 25 April 1649. The life is that defiance, the siege it brought, and the death that followed the drawing of lots.",
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Pembroke', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/second-civil-war/wales', publisher: 'BCW Project' },
  ],
};

export const chepstowTenbyPembroke1648: EraLine = {
  id: 'chepstow_tenby_pembroke_1648',
  name: "Chepstow to Pembroke",
  from: '1648-05',
  to: '1648-07-11',
  domain: 'land',
  routeKind: 'march',
  mover: "Parliament",
  summary: "In 1648 Cromwell left a detachment at Chepstow, went on to Tenby, and besieged Pembroke until the castle surrendered on 11 July.",
  waypoints: [
    { name: "Chepstow", lat: 51.6409342, lng: -2.6766946 },
    { name: "Tenby", lat: 51.6726128, lng: -4.7050443 },
    { name: "Pembroke", lat: 51.6740410, lng: -4.9086740 },
  ],
  sources: pembroke1648.sources,
};

export const chepstowTenbyPembroke1648Links: EraLink[] = [
  { lineId: 'chepstow_tenby_pembroke_1648', eventId: 'pembroke_1648', at: 0 },
  { lineId: 'chepstow_tenby_pembroke_1648', eventId: 'pembroke_1648', at: 1 },
  { lineId: 'chepstow_tenby_pembroke_1648', eventId: 'pembroke_1648', at: 2 },
];


export const ripple1643: EraEvent = {
  id: 'ripple_1643',
  date: '1643-04-13',
  precision: 'day',
  title: 'Battle of Ripple Field',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['prince_maurice', 'william_waller'],
  note: 'Wikipedia and the BCW Project both date the fight 13 April 1643 and both send Prince Maurice south from Upton to the village of Ripple against Sir William Waller, who had come north from Tewkesbury. Wikipedia names the crossing Upton-upon-Severn and sends him through Ryall. The BCW Project names Upton Bridge and does not name Ryall. Mythe Hill is on the Wikipedia page only. A distance in miles is on the BCW Project page only. Prince Maurice and Sir William Waller already have lives.',
  mapNote: 'On 13 April 1643 Prince Maurice crossed the Severn at Upton and met Sir William Waller at Ripple.',
  story: {
    cause: 'Prince Maurice crossed the Severn to meet Waller. Waller had come up from Tewkesbury.',
    what: 'On 13 April 1643 he rode south from Upton. The two armies met at Ripple.',
    consequence: 'Waller’s cavalry broke in the lanes of the village. The chase ended short of Tewkesbury.',
  },
  levels: {
    primary: {
      cause: 'Sir William Waller took his mounted regiments north from Tewkesbury and tried to pen Prince Maurice on the western side of the Severn. Royalist horse found Upton bridge and turned back along the eastern bank.',
      what: 'Maurice used that bridge on 13 April 1643 and came south. Waller had drawn up at Ripple, north of Tewkesbury, and the first mounted charge there failed.',
      consequence: 'Parliament’s riders were pushed through the village lanes and back towards Tewkesbury. Fresh troops halted the royalist chase before the town itself was reached.',
    },
    secondary: {
      cause: 'Sir William Waller had brought his cavalry to Tewkesbury and was trying to hold Prince Maurice’s royalist horse on the western bank of the Severn. Maurice would not stay on that bank. Upstream of Tewkesbury the bridge at Upton still offered a way onto the eastern side, and he took it. The parliamentarian plan depended on the river staying closed. The royalist answer was a crossing Waller had not shut.',
      what: 'On 13 April 1643 Maurice passed the bridge and advanced south as Waller moved north. The armies met beside Ripple. Waller’s opening charge was beaten off on the open ground, and the withdrawal down a lane into the village became a rout. What began as a mounted charge ended in a crowded lane.',
      consequence: 'Survivors made for Tewkesbury. Reinforcements met the pursuers on that road and stopped them short of the town. Maurice did not occupy Tewkesbury. The crossing he had forced put his cavalry on Waller’s bank, and Ripple was where that cavalry broke.',
    },
    university: {
      cause: 'Ripple sits among the Severn manoeuvres of April 1643, when Waller was working north from Tewkesbury and Maurice commanded the royalist cavalry sent to face him. Waller’s aim was a river block: keep those horsemen on the western side so they could not come against him. A river line fails if a usable bridge stays open. Upton lay upstream of his camp. Maurice treated that bridge as a way round the block, not as a post to defend. The combat that followed came from that choice.',
      what: 'The meeting on 13 April set a column moving south from the bridge against a column moving north from Tewkesbury. They struck at the village of Ripple. Waller opened with cavalry on the ground in front of the houses. Royalist squadrons threw the charge back. He then tried to file his men down a lane into the village, where the narrow way was meant to cover them. The lane filled, the rear was overrun, and the withdrawal became a scramble. A mounted action was decided at a village entrance.',
      consequence: 'The beaten horsemen made for Tewkesbury. Troops already on that road stopped the pursuit before it entered the town, so success at Ripple did not become the capture of Tewkesbury. Waller had failed to keep the royalist cavalry west of the Severn, because Upton had given them the eastern bank. The village was the scene of the rout. The bridge was the decision that made the scene possible.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ripple_Field', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/wales-marches/highnam-and-ripple-field', publisher: 'BCW Project' },
  ],
};

export const uptonRipple1643: EraLine = {
  id: 'upton_ripple_1643',
  name: 'Upton to Ripple',
  from: '1643-04-13',
  to: '1643-04-13',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 13 April 1643 Prince Maurice crossed the Severn at Upton and met Sir William Waller at Ripple.',
  waypoints: [
    { name: 'Upton', lat: 52.0611191, lng: -2.2151396 },
    { name: 'Ripple', lat: 52.0389907, lng: -2.1827791 },
  ],
  sources: ripple1643.sources,
};

export const uptonRipple1643Links: EraLink[] = [
  { lineId: 'upton_ripple_1643', eventId: 'ripple_1643', at: 0 },
  { lineId: 'upton_ripple_1643', eventId: 'ripple_1643', at: 1 },
];

export const reading1643: EraEvent = {
  id: 'reading_1643',
  date: '1643-04-14',
  precision: 'day',
  title: 'Siege of Reading',
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_essex', 'sir_arthur_aston'],
  note: 'Wikipedia and the BCW Project both send the Earl of Essex from Windsor to Reading and both place him before the town on 14 April 1643, with Sir Arthur Aston in command of the garrison. The BCW Project dates the march out of Windsor to 13 April. The Wikipedia page does not give that day. Garrison strengths differ, so none are stated. Wikipedia spells the deputy who took over Feilding. The BCW Project spells him Fielding, so the name is not used. The brick that struck Aston, and the day 19 April, are on the BCW Project page only. Both record a truce on 25 April, a relief attack at Caversham Bridge by the king and Prince Rupert, and surrender terms on 26 April. The day of that relief attack is not the same, so it is not stated. The Earl of Essex already has a life.',
  mapNote: 'The Earl of Essex marched from Windsor and appeared before Reading on 14 April 1643, where Sir Arthur Aston held the garrison.',
  story: {
    cause: 'Essex left Windsor to open the road towards Oxford. Reading stood in the way.',
    what: 'On 14 April 1643 his army arrived before the town. Sir Arthur Aston held the garrison.',
    consequence: 'Aston was wounded and a truce followed. The king’s relief failed at the bridge.',
  },
  levels: {
    primary: {
      cause: 'Talks with the king had held the Earl of Essex back from a campaign. In April 1643 he marched from Windsor on Reading, which royalists held on the way to the king’s capital at Oxford.',
      what: 'The army appeared before Reading on 14 April, with Sir Arthur Aston still commanding the garrison. Essex worked round the southern side and seized Caversham Bridge, so help from Oxford had to force a crossing his men held.',
      consequence: 'Aston was wounded while the siege went on, and his deputy took the garrison. A truce on 25 April opened talks. The king and Prince Rupert struck at the bridge and were beaten off, and terms were settled on 26 April.',
    },
    secondary: {
      cause: 'After the Edgehill campaign the main parliamentarian army stayed out of the field while negotiations with the king continued. When that hope faded, Essex marched for Oxford. Reading, occupied by royalists through the winter, lay on the road. Sir Arthur Aston commanded the garrison. Essex left Windsor with the army and made Reading the first place he had to take.',
      what: 'He was before the town on 14 April 1643. The town’s defences stood around the place, and the southern approaches were the side he used. Parties swept round that side and seized Caversham Bridge, the link towards Oxford. Aston was still the governor when that investment began. The siege was a close blockade of a river town, not an immediate storm.',
      consequence: 'A wound took Aston out of the command, and a deputy asked for a truce on 25 April. The king and Prince Rupert brought a relief to Caversham Bridge. The attack was driven off while the truce was kept, and surrender terms were agreed on 26 April. Oxford was not reached by this march. Reading’s fall opened the next stretch of the road and ended Aston’s defence of the town.',
    },
    university: {
      cause: 'Reading mattered because it sat between the parliamentarian army and Oxford, the royalist centre Essex was at last being sent against. The winter had left a garrison there under Sir Arthur Aston. Essex had remained inactive while talks lasted. In April 1643 the army moved, and Windsor was the place it moved from. The operation was the reopening of a campaign, with a walled river town as the obstacle on the Thames road rather than the king’s person in the field.',
      what: 'On 14 April the army was in front of Reading. Essex did not march straight past towards Oxford. He put his weight on the southern outskirts, where he could cut the bridge that tied the town to the royalist capital. Caversham Bridge was taken for that reason. Aston remained the officer inside while those moves were made. Batteries and a formal investment replaced a march that would have left the town behind.',
      consequence: 'The governor did not see the end of it. He was wounded, and the officer who replaced him opened a truce on 25 April. A relief under the king and Prince Rupert struck the same bridge and was repulsed without the garrison breaking the truce to help it. Terms followed on 26 April. The result was a surrendered town on the Oxford road, bought by a bridge seizure and a failed rescue, after the original governor had already left the command.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Reading', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/southern-england/reading-chalgrove', publisher: 'BCW Project' },
  ],
};

export const sirArthurAston: EraFigure = {
  id: 'sir_arthur_aston',
  name: 'Sir Arthur Aston',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both call him Sir Arthur Aston and both give him command of the Reading garrison when the Earl of Essex arrived on 14 April 1643. Both say he was wounded during the siege and that command then passed to his deputy. Wikipedia spells that deputy Feilding. The BCW Project spells him Fielding. The falling brick and the day 19 April are on the BCW Project page only. The Earl of Essex already has a life.',
  bio: {
    primary: 'Sir Arthur Aston commanded the royalist garrison of Reading when the Earl of Essex came from Windsor on 14 April 1643. He was wounded in the siege and the command passed on.',
    secondary: 'Aston held Reading for the king when Essex brought the main parliamentarian army out of Windsor in April 1643. He was the officer in the town on 14 April, the day the siege began. During the operations he was wounded, and the garrison passed to his deputy. The truce of 25 April, the failed relief at Caversham Bridge, and the terms of 26 April were settled after that change of command. His part is the opening command and the wound that ended it.',
    university: 'Aston is the royalist officer who received Essex at Reading. The town had been held for the king since the winter, on the road towards Oxford, and he was its commander when the parliamentarian army left Windsor and appeared on 14 April 1643. He did not finish the defence. A wound during the siege removed him, and a deputy conducted the truce and the surrender that followed. The relief by the king and Prince Rupert, beaten off at Caversham Bridge, and the terms agreed on 26 April, belong to that later command. What this life keeps is Aston’s charge of the garrison at the moment the siege opened, and the wound that took the charge from him before the town yielded.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Reading', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/southern-england/reading-chalgrove', publisher: 'BCW Project' },
  ],
};

export const windsorReading1643: EraLine = {
  id: 'windsor_reading_1643',
  name: 'Windsor to Reading',
  from: '1643-04',
  to: '1643-04-14',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'In April 1643 the Earl of Essex marched from Windsor, and on 14 April he appeared before Reading.',
  waypoints: [
    { name: 'Windsor', lat: 51.4800285, lng: -0.6125716 },
    { name: 'Reading', lat: 51.4564242, lng: -0.9700664 },
  ],
  sources: reading1643.sources,
};

export const windsorReading1643Links: EraLink[] = [
  { lineId: 'windsor_reading_1643', eventId: 'reading_1643', at: 0 },
  { lineId: 'windsor_reading_1643', eventId: 'reading_1643', at: 1 },
];

export const inverkeithing1651: EraEvent = {
  id: 'inverkeithing_1651',
  date: '1651-07-20',
  precision: 'day',
  title: 'Battle of Inverkeithing',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Scotland'],
  figures: ['oliver_cromwell', 'john_lambert', 'james_holborne'],
  note: 'Wikipedia and the BCW Project both date the first landing at North Queensferry to 17 July 1651 and the fight to 20 July 1651. Both give the first wave as 1,600 men under Overton, in flat-bottomed boats, at the narrows of the Forth. Wikipedia places the action south of Inverkeithing. The BCW Project places the Scottish deployment west of the town and the English in the Ferry Hills to the south. Wikipedia spells the Scottish commander James Holborne. The BCW Project spells him Holbourne and calls him major-general, without a forename. The hill spellings differ, so the hill is not named. Casualty totals differ and are not stated. John Lambert and Oliver Cromwell already have lives.',
  mapNote: 'English troops landed at North Queensferry on 17 July 1651, and on 20 July John Lambert defeated the Scots near Inverkeithing.',
  story: {
    cause: 'Cromwell could not draw the Scots out of Stirling. He sent men across the Forth.',
    what: 'They landed at North Queensferry on 17 July 1651. On 20 July Lambert fought near Inverkeithing.',
    consequence: 'Holborne’s Scots were routed. The landing on the northern bank held.',
  },
  levels: {
    primary: {
      cause: 'The Scots sat at Stirling and would not be drawn into a battle. Cromwell answered by sending troops over the Forth in boats, to land on the northern shore.',
      what: 'On 17 July 1651 about 1,600 men under Overton landed at North Queensferry. Lambert took the reinforced body, and on 20 July he fought the Scots who came against that landing, near Inverkeithing.',
      consequence: 'The Scottish attempt to shut the bridgehead failed, and the men who had landed stayed on the northern bank. Stirling was no longer the only bar on the road into Fife.',
    },
    secondary: {
      cause: 'After Dunbar the Scottish army under Leslie held Stirling, and Cromwell could neither shift that position nor tempt a battle in the open. In July 1651 he turned to the water. Flat-bottomed boats were built for a crossing at the narrows of the Forth. The point chosen was North Queensferry, on the peninsula opposite the southern shore. A landing there would put English troops north of Stirling’s choke without taking the town itself.',
      what: 'On 17 July Overton led the first 1,600 across and made a bridgehead at North Queensferry. More men followed, and Lambert commanded the force that stood there. Scottish troops came up to pen them in. On 20 July the armies fought just south of Inverkeithing, the town beside that peninsula. The Scottish attack did not drive the landing back into the boats.',
      consequence: 'Holborne’s force broke. The bridgehead became a foothold on the northern bank of the Forth, not a party trapped on the peninsula. Lambert held the ground the boats had reached. The Stirling position remained, but it no longer blocked every way into Fife, because the water crossing had gone round it.',
    },
    university: {
      cause: 'Inverkeithing is the fight that followed Cromwell’s failure to shift Leslie from Stirling. The Scottish army would not come out, and that position was not taken. Cromwell was left south of the Forth, with the enemy still holding the way upstream. The device was a crossing by boat. Flat-bottomed craft were prepared for the narrowest stretch of the estuary, and the northern landing place was the peninsula of North Queensferry. The aim was a second front in Fife, reached by water, rather than another push on Stirling itself.',
      what: 'The first wave, 1,600 men under Overton, crossed on 17 July 1651 and held that peninsula. Further troops followed, with Lambert in command of the whole. The Scots marched to seal the isthmus before the landing could spread. On 20 July they engaged near Inverkeithing, south of the town and against the English by the ferry. The engagement was short. Scottish horse and foot were thrown back, and the landing was not crushed on the shore.',
      consequence: 'What had been a bridgehead under threat became the way into Fife for the English army. The Scots who had been sent to close it were beaten beside Inverkeithing. Stirling still stood, but the Forth was no longer a wall. Lambert’s victory on 20 July is the moment the northern bank passed from a raid to a position Cromwell could reinforce and then leave behind him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Inverkeithing', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-scotland', publisher: 'BCW Project' },
  ],
};

export const jamesHolborne: EraFigure = {
  id: 'james_holborne',
  name: 'James Holborne',
  role: 'commander',
  country: 'Scotland',
  allegiance: 'Covenanters',
  note: 'Wikipedia names him James Holborne and says he led the Scottish army at Inverkeithing on 20 July 1651 against John Lambert. The BCW Project spells the surname Holbourne, calls him major-general, and does not print a forename. Both send him against the English landing at North Queensferry, and both have his force beaten near Inverkeithing. John Lambert already has a life.',
  bio: {
    primary: 'Holborne led the Scottish troops sent against the English landing at North Queensferry. On 20 July 1651 he faced John Lambert near Inverkeithing, and his force was routed.',
    secondary: 'Holborne commanded the Scots who tried to shut the English bridgehead on the north shore of the Forth. Overton had landed at North Queensferry on 17 July 1651, and Lambert held the reinforced body. On 20 July Holborne brought his men against that landing, near Inverkeithing, and the fight went against him. The bridgehead was not sealed. Lambert remained north of the Forth. This life is that command and that defeat.',
    university: 'Holborne is the Scottish officer who met the Forth crossing in July 1651. English troops had been unable to pull Leslie out of Stirling, and the answer was a landing at North Queensferry on 17 July, 1,600 men in the first boats, with Lambert soon in command of the whole. Holborne was the man sent to stop that landing from spreading. On 20 July the Scots were beaten near Inverkeithing. The peninsula was not closed. His life here is that single command: the officer who faced Lambert beside Inverkeithing and lost, so the northern bank stayed in English hands.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Inverkeithing', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-scotland', publisher: 'BCW Project' },
  ],
};

export const queensferryInverkeithing1651: EraLine = {
  id: 'queensferry_inverkeithing_1651',
  name: 'North Queensferry to Inverkeithing',
  from: '1651-07-17',
  to: '1651-07-20',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 17 July 1651 English troops landed at North Queensferry, and on 20 July John Lambert defeated a Scottish force near Inverkeithing.',
  waypoints: [
    { name: 'North Queensferry', lat: 56.0098407, lng: -3.3946262 },
    { name: 'Inverkeithing', lat: 56.0308767, lng: -3.3977498 },
  ],
  sources: inverkeithing1651.sources,
};

export const queensferryInverkeithing1651Links: EraLink[] = [
  { lineId: 'queensferry_inverkeithing_1651', eventId: 'inverkeithing_1651', at: 0 },
  { lineId: 'queensferry_inverkeithing_1651', eventId: 'inverkeithing_1651', at: 1 },
];

export const leeds1643: EraEvent = {
  id: 'leeds_1643',
  date: '1643-01-23',
  precision: 'day',
  title: 'Battle of Leeds',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['thomas_fairfax', 'sir_william_savile'],
  note: 'Wikipedia and the BCW Project both date the fight 23 January 1643 and both send Sir Thomas Fairfax from Bradford against Sir William Savile at Leeds in a snowstorm. Wikipedia says Lord Fairfax sent his son to stiffen Bradford before agreeing to the attack. The BCW Project says Fairfax marched from Bradford and split the assault, himself on the western works and Captain Mildmay at the bridge over the Aire. Wikipedia also names Mildmay on the southern bank and a trench on the western edge. Prisoner totals and the length of the fight differ, so neither is stated. Sir Thomas Fairfax already has a life.',
  mapNote: 'On 23 January 1643 Sir Thomas Fairfax left Bradford and attacked Sir William Savile at Leeds in a snowstorm.',
  story: {
    cause: 'Sir William Savile held Leeds for the king. Fairfax was posted at Bradford.',
    what: 'On 23 January 1643 Fairfax left Bradford. He attacked Leeds in the snow.',
    consequence: 'Savile’s men gave way in the town. Parliament’s soldiers occupied Leeds.',
  },
  levels: {
    primary: {
      cause: 'Cloth towns in the West Riding decided local supply. After Newcastle’s advance, Savile kept a royalist garrison in Leeds, and Fairfax had been sent to stiffen Bradford.',
      what: 'On 23 January his column came out of Bradford and fell on Leeds while snow fell. Parties struck the western works and the bridge carrying the road over the Aire.',
      consequence: 'Those blows broke the royalist hold on the streets. The parliamentarian column stayed in Leeds, and Savile no longer commanded the town.',
    },
    secondary: {
      cause: 'Newcastle’s arrival had given the royalists the larger army in Yorkshire and a chain of posts through the clothing district. Leeds lay on roads toward York, with Sir William Savile set over it. He cut a trench along the western edge and strengthened a river bridge. Bradford could not stay secure while that neighbour remained hostile. Lord Fairfax sent his son there and then accepted a stroke against Leeds. The aim was the recovery of a market town.',
      what: 'Sir Thomas Fairfax gathered horse, musketeers and local clubmen and, on 23 January 1643, brought them from Bradford. Snow was falling as the assault opened. He divided the column. One body went at the defences on the west side. Captain Mildmay took another to the bridge across the Aire from the south. The royalists fought from those prepared lines, a street fight rather than a chase on open moor.',
      consequence: 'The prepared line failed. Savile’s soldiers were pushed off the western works and the bridge, and the attackers entered the town. Fairfax’s men remained in Leeds once the town was theirs. Bradford no longer faced a hostile garrison on the next road. The clothing district had a parliamentarian town again, won by a winter assault from the neighbouring base.',
    },
    university: {
      cause: 'Leeds mattered because the clothing district paid and fed whoever held its market towns, and Newcastle’s push had just reversed the county. A royalist officer in Leeds sat across the routes that ran on toward York, close enough to Bradford to threaten the parliamentarian foothold there. Fairfax was the son sent to stiffen that foothold, not a general opening a campaign against the earl in person. The decision to strike Leeds was a local recovery: take the neighbouring post before it strangled Bradford’s trade. Savile was the man inside the works.',
      what: 'The move on 23 January 1643 is a short winter approach, Bradford to Leeds, begun while snow was falling. Fairfax did not throw the whole body at a single point. He split it. His own part went against the trench and works on the western skirt of the town. Mildmay’s part came along the southern bank to the bridge over the Aire, the crossing Savile had fortified. Two blows, one from the west and one at the river, were meant to stretch a small garrison. The fight stayed among streets, ditch and bridge.',
      consequence: 'The garrison could not answer both blows. The western skirt and the river crossing were lost, and the attackers were inside the town. Savile did not keep the command. What Fairfax held afterwards was Leeds itself, a cloth town back in parliamentarian hands, with Bradford no longer watching a hostile neighbour. The day did not touch Newcastle’s main army. It changed who sat in one valley town, by a march of a few miles in snow and a divided assault.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leeds', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/northern-england/yorkshire-1643', publisher: 'BCW Project' },
  ],
};

export const sirWilliamSavile: EraFigure = {
  id: 'sir_william_savile',
  name: 'Sir William Savile',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia and the BCW Project both call him Sir William Savile and both give him the royalist hold on Leeds when Sir Thomas Fairfax attacked on 23 January 1643. Wikipedia says the Earl of Newcastle sent him to secure Leeds. The BCW Project has him inside the town, escaping on horseback after the assault. That escape is not in the Wikipedia lead, so it stays here. Strengths differ and are not stated. Sir Thomas Fairfax already has a life.',
  bio: {
    primary: 'Sir William Savile held Leeds for the king when Sir Thomas Fairfax came from Bradford on 23 January 1643. The attack in the snow broke his hold, and he did not keep the town.',
    secondary: 'Savile was the royalist officer Newcastle had placed over Leeds, one of the clothing towns in the West Riding. He prepared a trench on the western edge and a fortified bridge before Fairfax marched from Bradford. On 23 January 1643 the assault came in a snowstorm, against those works and across the Aire. His men could not hold both. The parliamentarians entered Leeds. This life is that command and its loss on the day of the attack.',
    university: 'Savile is the garrison commander who received Fairfax’s winter blow at Leeds. Newcastle’s advance had put royalist officers into the clothing towns, and Leeds was Savile’s post, with a trench toward the west and a bridge he had strengthened. Fairfax, based at Bradford, brought a column against that post on 23 January 1643 and split the assault, west side and river crossing together, in falling snow. The works did not save the town. Savile left the command when the attackers got in. What this life keeps is the officer inside Leeds on the morning of the attack, and the day that took the town from him.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Leeds', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/northern-england/yorkshire-1643', publisher: 'BCW Project' },
  ],
};

export const bradfordLeeds1643: EraLine = {
  id: 'bradford_leeds_1643',
  name: 'Bradford to Leeds',
  from: '1643-01-23',
  to: '1643-01-23',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 23 January 1643 Sir Thomas Fairfax left Bradford and attacked Sir William Savile at Leeds in a snowstorm.',
  waypoints: [
    { name: 'Bradford', lat: 53.7944229, lng: -1.7519186 },
    { name: 'Leeds', lat: 53.7974185, lng: -1.5437941 },
  ],
  sources: leeds1643.sources,
};

export const bradfordLeeds1643Links: EraLink[] = [
  { lineId: 'bradford_leeds_1643', eventId: 'leeds_1643', at: 0 },
  { lineId: 'bradford_leeds_1643', eventId: 'leeds_1643', at: 1 },
];

export const sourton1643: EraEvent = {
  id: 'sourton_1643',
  date: '1643-04-25',
  precision: 'day',
  title: 'Battle of Sourton Down',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['ralph_hopton', 'james_chudleigh'],
  note: 'Wikipedia and the BCW Project both date the fight 25 April 1643 and both send Sir Ralph Hopton from the Launceston position toward Okehampton, where Major-General James Chudleigh ambushed the column at Sourton Down. Wikipedia says Hopton left Launceston meaning to halt that night at Sourton Down and attack Okehampton at dawn. The BCW Project says he pushed toward Okehampton as the parliamentarians fell back from Launceston, and that Chudleigh ambushed him at Sourton Down on the edge of Dartmoor. Strengths differ, so none are stated. Sir Ralph Hopton already has a life.',
  mapNote: 'On 25 April 1643 Sir Ralph Hopton left Launceston toward Okehampton and was ambushed at Sourton.',
  story: {
    cause: 'Hopton left Launceston to surprise the men at Okehampton.',
    what: 'On 25 April 1643 Chudleigh ambushed that column. The fight was at Sourton.',
    consequence: 'Royalist order broke in the dark. The march on Okehampton stopped.',
  },
  levels: {
    primary: {
      cause: 'After the clash by Launceston, Sir Ralph Hopton pushed his Cornish column on toward the parliamentarian base at Okehampton before it could settle.',
      what: 'On 25 April 1643 James Chudleigh met that column at Sourton Down with a small mounted party. The ambush hit the advance guard as night came on.',
      consequence: 'The royalist column was thrown into disorder and drew off. The night march did not become a dawn attack on Okehampton.',
    },
    secondary: {
      cause: 'The local truce in the west had ended, and a fight on Beacon Hill south of Launceston had already gone against Chudleigh’s attack. Hopton would not let the parliamentarians rest once they fell back into Devon. He took the Cornish army forward at once, aiming at Okehampton, and he went without a proper look at the road. Speed was the point: strike before the other side formed again.',
      what: 'On the night of 25 April 1643 the column was closing on Okehampton when Chudleigh led a handful of horse out to Sourton Down, on the edge of Dartmoor. Captain Drake charged the leading dragoons. They panicked, fell back into the ranks behind, and the surprise spread. Parliamentarian horse pressed the disorder. What had been a night approach became an ambush in the dark.',
      consequence: 'Hopton’s column lost cohesion on the down and left baggage behind as it pulled away. Okehampton was not taken at dawn. The Cornish advance stopped short of the town it had been marching on, and the parliamentarian horse had done that with a night attack rather than a set battle.',
    },
    university: {
      cause: 'Sourton belongs to the week after the truce, when neither side in the west would wait. Chudleigh had already tried Launceston and been pushed off Beacon Hill. Hopton read the retreat into Devon as a chance, not a pause. He drove the Cornish army toward Okehampton at once, choosing speed over scouts. A column that hurries onto a moor road at night is open to a small force that knows the ground. That choice produced the ambush.',
      what: 'The meeting on 25 April was not a deployment of two formed lines. Chudleigh took a small mounted body to Sourton Down and struck the head of Hopton’s column as it neared Okehampton. Drake’s charge broke the leading dragoons, and their flight ran into the men behind. Darkness and the sudden noise did the rest. Infantry and guns, strung out for a night march, could not answer a blow that arrived only at the front. The down, not a town street, was the scene.',
      consequence: 'Hopton did not reach the dawn attack he had wanted. The column that had left the Launceston side lost cohesion on Sourton Down, abandoned stores, and drew off. Okehampton stayed in parliamentarian hands that night. Chudleigh’s ambush did not conquer Cornwall, and the west was not settled by it. What changed on 25 April was a march: an approach toward Okehampton was stopped on the down by a handful of horse.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sourton_Down', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/cornwall-devon-1643', publisher: 'BCW Project' },
  ],
};

export const jamesChudleigh: EraFigure = {
  id: 'james_chudleigh',
  name: 'James Chudleigh',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia names James Chudleigh as the parliamentarian commander at Sourton Down on 25 April 1643. The BCW Project calls him Major-General James Chudleigh at Launceston on 23 April and Major-General Chudleigh at the ambush on Sourton Down. Both have him lead the mounted attack that disordered Hopton’s column. Sir Ralph Hopton already has a life.',
  bio: {
    primary: 'James Chudleigh led the parliamentarian horse that met Sir Ralph Hopton at Sourton on 25 April 1643. His night ambush stopped the royalist march on Okehampton.',
    secondary: 'Chudleigh commanded the parliamentarians in the west while the Earl of Stamford was absent. After the fight south of Launceston he fell back toward Okehampton, then turned. On 25 April 1643 he took a small mounted force to Sourton Down and struck Hopton’s advance guard in the dark. The leading dragoons broke, and the column behind them was disordered. Okehampton was not attacked at dawn. This life is that ambush and the officer who ordered it.',
    university: 'Chudleigh is the parliamentarian officer who turned Hopton’s night march into a defeat on the down. He had already been in front of Launceston, on 23 April, and had been pushed off Beacon Hill. When the Cornish army came on toward Okehampton he did not wait in the town. On 25 April he rode to Sourton Down with a handful of horse and hit the head of the column. Drake’s charge started the panic. The royalist approach stopped short of the dawn assault Hopton had intended. What this life keeps is that choice: a small mounted blow, in the dark, that halted a larger army on the road.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Sourton_Down', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/cornwall-devon-1643', publisher: 'BCW Project' },
  ],
};

export const launcestonSourton1643: EraLine = {
  id: 'launceston_sourton_1643',
  name: 'Launceston to Sourton',
  from: '1643-04-25',
  to: '1643-04-25',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 25 April 1643 Sir Ralph Hopton left Launceston toward Okehampton and was ambushed at Sourton.',
  waypoints: [
    { name: 'Launceston', lat: 50.6365062, lng: -4.3604432 },
    { name: 'Sourton', lat: 50.6934217, lng: -4.0765890 },
  ],
  sources: sourton1643.sources,
};

export const launcestonSourton1643Links: EraLink[] = [
  { lineId: 'launceston_sourton_1643', eventId: 'sourton_1643', at: 0 },
  { lineId: 'launceston_sourton_1643', eventId: 'sourton_1643', at: 1 },
];

export const gloucester1643: EraEvent = {
  id: 'gloucester_1643',
  date: '1643-08-10',
  precision: 'day',
  title: 'Siege of Gloucester',
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['charles_i', 'edward_massey'],
  note: 'Wikipedia and the BCW Project both send King Charles from Bristol to Gloucester and both date the summons 10 August 1643, with the siege running to 5 September. Wikipedia spells the governor Lieutenant-Colonel Edward Massey. The BCW Project spells him Colonel Edward Massie. The rank and the spelling differ, so the life uses Massey and records the other form here. Wikipedia has the army assembling on the afternoon of 10 August. The BCW Project has Charles arrive at Bristol on 1 August and then march for Gloucester. Garrison strengths differ and are not stated. King Charles already has a life. The Earl of Forth already has a life.',
  mapNote: 'King Charles marched from Bristol and summoned Gloucester on 10 August 1643, where Edward Massey held the city.',
  story: {
    cause: 'After Bristol fell, Charles marched north to take Gloucester.',
    what: 'On 10 August 1643 he summoned the city. Massey refused to yield.',
    consequence: 'A siege followed the refusal. It ran on to 5 September.',
  },
  levels: {
    primary: {
      cause: 'The fall of Bristol opened the Severn valley. King Charles took the army on from that port toward Gloucester, the next parliamentarian city on the river.',
      what: 'He was before Gloucester on 10 August 1643 and demanded surrender. Edward Massey, governing the city, refused, and the royalists settled to a siege instead of a storm.',
      consequence: 'The investment ran on to 5 September. Gloucester did not open its gates to the summons, and the king’s column stayed outside the walls.',
    },
    secondary: {
      cause: 'Bristol had been stormed in late July at a heavy cost in men. Charles then came on in person to use that gain. Gloucester blocked the Severn crossing and the road between Oxford and south Wales. A detachment stayed behind to hold Bristol. The rest of the Oxford army marched with the king for Gloucester, rather than turning back to the capital.',
      what: 'On 10 August 1643 Charles summoned the city and expected it to yield. Massey and the leading citizens refused. Prince Rupert thought the old walls could be stormed. The king, unwilling to repeat the losses of Bristol, ordered a formal siege under the Earl of Forth. The river covered the west. The army gathered to the south and east, and the suburbs beyond the wall were burned.',
      consequence: 'The city did not fall to the summons or to the first days of bombardment. Massey kept the garrison in the works while the royalists dug. The operation that had begun as a march from Bristol was, by 5 September, still a siege. Gloucester remained the parliamentarian post on the Severn, and the king had not opened the road by taking it.',
    },
    university: {
      cause: 'Gloucester was the problem left by the capture of Bristol. A royalist port on the lower Severn was of limited use while a parliamentarian city still held the next crossing and sat between Oxford and the recruiting ground in south Wales. Charles answered by moving the field army north from Bristol instead of dispersing it. The march was a strategic choice: take the river city that kept the two royalist zones apart. Massey was the officer who would have to answer that choice from inside the walls.',
      what: 'The column arrived and Charles called on the city on 10 August 1643. Refusal was immediate. Rupert’s advice was a storm, on the view that the Roman circuit and the slighted castle could not stand. Charles rejected that, because Bristol had already shown what a storm cost. Forth was told to conduct a regular siege, weight to the south and east where the ground was dry, the Severn closing the west. Massey burned the suburbs and held the line. The opening was a summons refused, then trenches, not a ladder attack on the first afternoon.',
      consequence: 'From 10 August to 5 September the city stayed shut. The march from Bristol had placed a royalist army round Gloucester, and the summons had failed. What followed was an investment that did not become a capture in those weeks. Massey was still the governor at the end of that span. The Severn post remained parliamentarian, so the road the king had come north to open was not opened by the fall of the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Gloucester', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/bristol-gloucester-1643', publisher: 'BCW Project' },
  ],
};

export const edwardMassey: EraFigure = {
  id: 'edward_massey',
  name: 'Edward Massey',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia calls him Lieutenant-Colonel Edward Massey, governor of Gloucester when King Charles summoned the city on 10 August 1643. The BCW Project calls him Colonel Edward Massie and says he and the leading citizens defied the summons. Both keep him in command through the siege that both date to 5 September. The spelling and the rank are not the same, so the name here follows Wikipedia. King Charles already has a life.',
  bio: {
    primary: 'Edward Massey governed Gloucester when King Charles summoned it on 10 August 1643. He refused, and the city was still holding on 5 September.',
    secondary: 'Massey was the parliamentarian governor inside Gloucester after Bristol fell. Charles marched up from that port and called on the city on 10 August 1643. Massey and the citizens would not yield. A storm was urged and rejected. A formal siege began, and he held the works while the royalists dug to the south and east. The operation ran on to 5 September without the gates opening. This life is that refusal and the defence that followed it.',
    university: 'Massey is the officer who kept Gloucester shut when the king came north from Bristol. The city was the Severn post still in parliamentarian hands after the storm of the port below it. On 10 August 1643 Charles summoned it and expected a surrender. Massey refused, with the leading citizens. Rupert’s wish for an immediate storm was set aside, and the Earl of Forth opened a regular siege. Massey burned the outer suburbs and stayed on the wall. Through to 5 September the city had not fallen. What this life keeps is the governor who turned a march from Bristol into a siege he had not lost.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Gloucester', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/west-country/bristol-gloucester-1643', publisher: 'BCW Project' },
  ],
};

export const bristolGloucester1643: EraLine = {
  id: 'bristol_gloucester_1643',
  name: 'Bristol to Gloucester',
  from: '1643-08',
  to: '1643-08-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'In August 1643 King Charles marched from Bristol, and on 10 August he summoned Gloucester.',
  waypoints: [
    { name: 'Bristol', lat: 51.4538022, lng: -2.5972985 },
    { name: 'Gloucester', lat: 51.8653705, lng: -2.2458192 },
  ],
  sources: gloucester1643.sources,
};

export const bristolGloucester1643Links: EraLink[] = [
  { lineId: 'bristol_gloucester_1643', eventId: 'gloucester_1643', at: 0 },
  { lineId: 'bristol_gloucester_1643', eventId: 'gloucester_1643', at: 1 },
];

export const piercebridge1642: EraEvent = {
  id: 'piercebridge_1642',
  date: '1642-12-01',
  precision: 'day',
  title: 'Battle of Piercebridge',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_newcastle', 'john_hotham'],
  note: 'Wikipedia dates the fight 1 December 1642 and sends the Earl of Newcastle from Newcastle upon Tyne toward York, with Captain John Hotham holding the Tees bridge at Piercebridge. The BCW Project Yorkshire narrative calls him Captain Hotham, has him driven from the crossing, and dates the unopposed entry into York 3 December 1642. The BCW Project December 1642 timeline dates the defeat at Pierce Bridge on the 1st and the entry into York on the 3rd. Strengths differ, so none are stated. The Earl of Newcastle already has a life.',
  mapNote: 'On 1 December 1642 the Earl of Newcastle forced the bridge at Piercebridge, and the royalist army went on to York.',
  story: {
    cause: 'Newcastle was leading a royalist army south into Yorkshire.',
    what: 'On 1 December 1642 Hotham barred the Tees bridge at Piercebridge.',
    consequence: 'His men were pushed off that bridge. The column went on to York.',
  },
  levels: {
    primary: {
      cause: 'Royalist regiments under the Earl of Newcastle were moving out of the north. Piercebridge carried their road across the Tees and into Yorkshire.',
      what: 'Captain John Hotham held the span on 1 December 1642. After sharp fighting his guard gave way, and the royalists took the crossing.',
      consequence: 'The column did not halt on the river bank. It left Piercebridge behind and entered York.',
    },
    secondary: {
      cause: 'A host leaving the northern counties could enter the plain only by crossing the Tees. Piercebridge was the ordinary village span for that traffic, not a fortress, and a small parliamentarian party had been set there instead of being kept back in the city. The post was meant as a delay. A barricade on the carriageway might hold the earl on the far bank while friends inland tried to gather.',
      what: 'The delay failed on the opening day of December 1642. Hotham’s troopers and foot, standing at that barricade, met the van and were cleared off the masonry. No second line waited in the street behind them. A stop on a roadway became a short action at a river span, and the carriageway was open before the day was out.',
      consequence: 'With the span clear, nothing on that bank could keep the earl’s men out of the county. They passed through the village and made for the royalist centre in the north. York received the column, and the local commanders who had hoped to slow the march now faced a field army inside the shire they were trying to hold.',
    },
    university: {
      cause: 'December’s movement was a question of a river, not of a city already invested. Regiments coming out of the northern counties could not act on the plain until they had passed the Tees, and the season made an unmarked ford a poor choice. Piercebridge held the standing stone span on the ordinary approach. A captain with a handful of horse and foot could try to turn that span into a bottleneck, hoping a few hours of resistance would let sympathisers inland assemble. The post was small beside the host coming against it. Hotham was the officer placed on the masonry, and the gamble was that a village bridge might buy a day.',
      what: 'The hour on 1 December was decided on the carriageway, not on a field chosen for a formal array. His party had blocked the span. The royalist van came into the village and fought its way onto the stone. There was no space to deploy the whole host, and no reserve once the barricade failed. When the defenders fell back, the bridge itself changed hands. That was the only object set for the hour. Street, parapet, and roadway did the work that open ground would have done in a larger battle.',
      consequence: 'Taking the span did more than clear a village. It put a royalist field army inside Yorkshire, with York the city that received it. Northern parliamentarian leaders had been counting on distance and on the water. After the crossing they faced the earl’s host in the county they meant to keep, and the Tees was no longer the edge of his reach. Later fighting in the shire was against an army that had already arrived, not against one still waiting on the far bank.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Piercebridge', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/northern-england/yorkshire-1642', publisher: 'BCW Project' },
    { url: 'https://bcw-project.org.uk/timelines/1642', publisher: 'BCW Project' },
  ],
};

export const johnHotham: EraFigure = {
  id: 'john_hotham',
  name: 'John Hotham',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia names Captain John Hotham as the officer who barricaded Piercebridge on 1 December 1642 and then retreated, letting the royalists continue to York. The BCW Project calls him Captain Hotham and says he was driven back from the Tees crossing. Its timeline styles him Captain Hotham, the son of Sir John Hotham, and dates the same defeat on 1 December. The Earl of Newcastle already has a life.',
  bio: {
    primary: 'Captain John Hotham held the parliamentarian post at Piercebridge on 1 December 1642. Newcastle’s men drove him off the Tees bridge, and the royalist army went on to York.',
    secondary: 'Hotham was the officer set over the small mixed party on the village span. He barricaded the carriageway and tried to stop a host that was coming south into the county. On 1 December 1642 the van cleared his troopers and foot off the masonry. No second post remained behind him. The column he had been told to delay passed the water and made for York. This life is that short command, and the loss of the crossing.',
    university: 'Hotham is the captain who tried to make a village bridge do the work of a frontier. The Tees was the line between the northern counties and the plain, and Piercebridge was the span a marching host would use. He put horse and foot on the carriageway and waited for the earl’s van. On 1 December 1642 that van fought through the barricade. His men fell back, and the stone changed hands. York, not the river bank, was where the army went next. What this life keeps is the officer on the masonry that morning, and the hour in which a delay became a retreat.',
  },
  sources: piercebridge1642.sources,
};

export const piercebridgeYork1642: EraLine = {
  id: 'piercebridge_york_1642',
  name: 'Piercebridge to York',
  from: '1642-12-01',
  to: '1642-12-01',
  domain: 'land',
  routeKind: 'march',
  mover: 'Royalists',
  summary: 'On 1 December 1642 the Earl of Newcastle forced the Tees crossing at Piercebridge, and his army went on to York.',
  waypoints: [
    { name: 'Piercebridge', lat: 54.5373503, lng: -1.6765345 },
    { name: 'York', lat: 53.9590555, lng: -1.0815361 },
  ],
  sources: piercebridge1642.sources,
};

export const piercebridgeYork1642Links: EraLink[] = [
  { lineId: 'piercebridge_york_1642', eventId: 'piercebridge_1642', at: 0 },
  { lineId: 'piercebridge_york_1642', eventId: 'piercebridge_1642', at: 1 },
];

export const wiganLane1651: EraEvent = {
  id: 'wigan_lane_1651',
  date: '1651-08-25',
  precision: 'day',
  title: 'Battle of Wigan Lane',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['earl_of_derby', 'robert_lilburne'],
  note: 'Wikipedia and the BCW Project both date the fight 25 August 1651 and both place Colonel Robert Lilburne against the Earl of Derby at Wigan. Wikipedia calls the ground Wigan Lane. The Worcester campaign page says the fight was at Wigan and that Sir Thomas Tyldesley was killed. Wikipedia also names Tyldesley among the royalist dead. The BCW biography of Derby says he escaped from Wigan and later reached Worcester. That escape is not in the Wikipedia battle narrative, so it is not stated above. Strengths differ, so none are stated.',
  mapNote: 'On 25 August 1651 Colonel Robert Lilburne defeated the Earl of Derby’s royalists at Wigan.',
  story: {
    cause: 'Derby had raised Lancashire royalists for Charles II’s march into England.',
    what: 'On 25 August 1651 Lilburne routed that force at Wigan.',
    consequence: 'The earl’s levies were broken. They ceased to be a field force.',
  },
  levels: {
    primary: {
      cause: 'Charles II had brought a Scottish and royalist army into England and wanted English recruits on the road. The Earl of Derby was raising those recruits in Lancashire.',
      what: 'Colonel Robert Lilburne met Derby’s men at Wigan on 25 August 1651. The royalist levy was defeated there and did not keep its order.',
      consequence: 'Lancashire did not add a formed body to the king’s march. The recruits raised for that march were scattered at Wigan.',
    },
    secondary: {
      cause: 'The invasion from Scotland depended on Englishmen actually turning out. Lancashire was one of the districts where that hope was tested, and Derby was the nobleman who tried to answer it with a local levy. A Commonwealth officer was left in the county to meet any such gathering before it could march away to the king. Wigan lay on the roads of that district.',
      what: 'On 25 August 1651 the two bodies met at the town. Lilburne commanded the Commonwealth side. Derby commanded the royalist levy. The fight went against the earl’s men. What had been a gathering of recruits became a broken force in a single afternoon, outside any siege and away from the king’s main camp.',
      consequence: 'The English reinforcement that the invasion had looked for in Lancashire was not there after that afternoon. Derby’s followers no longer stood as a body capable of joining a larger host. The Commonwealth kept the town, and the levy raised to swell the march had been spent at Wigan.',
    },
    university: {
      cause: 'Wigan belongs to the English half of the 1651 invasion, not to the Scottish column itself. Charles had crossed the border early in August and was looking for domestic support as he moved south. Derby was the Lancashire magnate who tried to supply that support with a locally raised force. The Commonwealth answer was not to wait until those recruits reached the main camp. An officer already in the north-west was there to meet them on their own ground. The political bet of the invasion, that English royalists would rise in useful numbers, was about to be tried in one county town.',
      what: 'The meeting on 25 August was a field action at Wigan between Lilburne’s Commonwealth troops and the earl’s levy. It was not an assault on a walled city and not a skirmish at a river crossing. Derby’s men were the side that broke. Officers fell with the rank and file, and the formation that had been raised to march south did not survive the day as a formation. The ground was the town’s own neighbourhood, close enough that the place-name of the fight and the name of the town are the same event.',
      consequence: 'What ended at Wigan was the chance that Lancashire would put a second English army into the field beside the king. The levy was dispersed. Lilburne remained the officer who had stopped it. Later operations around Worcester were fought without that reinforcement, because the men who might have composed it had already been beaten in their own county. The invasion’s English wing had failed at the town where it was raised.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wigan_Lane', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/worcester', publisher: 'BCW Project' },
  ],
};

export const earlOfDerby: EraFigure = {
  id: 'earl_of_derby',
  name: 'James Stanley, Earl of Derby',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia’s battle page names him the Earl of Derby and, in the leader list, James Stanley, 7th Earl of Derby. The BCW Project biography titles him James Stanley, 7th Earl of Derby, and says he landed in Lancashire in August 1651 and was defeated by Colonel Lilburne at Wigan. That biography also sends him from Wigan to Worcester after the defeat. The battle page does not, so the later journey is not part of this life.',
  bio: {
    primary: 'James Stanley, Earl of Derby, raised a Lancashire royalist levy for Charles II in August 1651. Colonel Robert Lilburne defeated that levy at Wigan on 25 August.',
    secondary: 'Derby was the magnate who tried to turn Lancashire out for the king during the invasion from Scotland. He gathered a local force and met Lilburne at Wigan on 25 August 1651. The levy broke. Officers and men were lost together, and the body he had raised did not leave the field as a body. This life is that attempt to arm the county, and the afternoon on which it failed.',
    university: 'Stanley is the Lancashire earl whose 1651 recruiting was settled at Wigan. The king had come south from Scotland looking for English support, and Derby was one of the few peers who tried to provide it from his own country. The force he gathered was not the Scottish army. It was a county levy, and Lilburne was the Commonwealth officer who fought it on 25 August. The result was a dispersal, not a retreat in order. What this life keeps is the nobleman who put that levy in the field, and the town where it ceased to be an army.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wigan_Lane', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/biography/james-stanley-earl-of-derby', publisher: 'BCW Project' },
  ],
};

export const robertLilburne: EraFigure = {
  id: 'robert_lilburne',
  name: 'Robert Lilburne',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia calls him Colonel Robert Lilburne and gives him the Commonwealth force that defeated the Earl of Derby at Wigan on 25 August 1651. The BCW Project biography gives the same day, the same town, and the same opponent. The Earl of Derby is a separate life.',
  bio: {
    primary: 'Colonel Robert Lilburne commanded the Commonwealth troops who fought the Earl of Derby at Wigan on 25 August 1651. Derby’s Lancashire levy was defeated.',
    secondary: 'Lilburne was the officer left to deal with royalist recruiting in the north-west while the king’s main army moved south. On 25 August 1651 he brought his men against Derby at Wigan and broke the levy. The afternoon ended the chance that those recruits would march off as a formed reinforcement. This life is that command, and the victory at the town.',
    university: 'Lilburne is the Commonwealth colonel who stopped Derby’s Lancashire levy before it could become part of a larger host. The invasion of 1651 had crossed into England early in August. Local royalists were the reinforcement it still lacked. On 25 August he fought them at Wigan and they did not hold. The action was his, not a wing of the army that later gathered against the king farther south. What this life keeps is the officer who met a county force on its own ground and left it unable to march.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Wigan_Lane', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/biography/robert-lilburne', publisher: 'BCW Project' },
  ],
};

export const wiganLane1651Place: EraLine = {
  id: 'wigan_lane_1651_place',
  name: 'Wigan to Worcester',
  from: '1651-08-25',
  to: '1651-08-25',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'On 25 August 1651 Lilburne defeated Derby’s royalists at Wigan, before those recruits could join the king at Worcester.',
  waypoints: [
    { name: 'Wigan', lat: 53.5462150, lng: -2.6319112 },
    { name: 'Worcester', lat: 52.1911849, lng: -2.2206585 },
  ],
  sources: wiganLane1651.sources,
};

export const wiganLane1651Links: EraLink[] = [
  { lineId: 'wigan_lane_1651_place', eventId: 'wigan_lane_1651', at: 0 },
  { lineId: 'wigan_lane_1651_place', eventId: 'wigan_lane_1651', at: 1 },
];

export const wexford1649: EraEvent = {
  id: 'wexford_1649',
  date: '1649-10-11',
  precision: 'day',
  title: 'Sack of Wexford',
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['oliver_cromwell', 'david_synnot'],
  note: 'Wikipedia dates the sack from 2 to 11 October 1649 and says Cromwell’s force arrived outside Wexford on 2 October. The BCW Project dates the arrival 1 October, after a march from Dublin that began on 23 September, and describes the castle wall breached on the afternoon of 11 October, with the town stormed the same day. Both name Colonel David Synnot as the officer Ormond sent to hold the port, and both have the castle given up by Captain Stafford before troops broke into the streets. The BCW narrative says Colonel Synott was among those killed. Wikipedia marks David Synnot as killed in the leader list. Casualty totals differ, so none are stated. Oliver Cromwell already has a life.',
  mapNote: 'On 11 October 1649 Cromwell’s troops entered Wexford after the castle wall was breached, and the town was sacked.',
  story: {
    cause: 'Cromwell brought his army against the port of Wexford.',
    what: 'On 11 October 1649 the castle wall was breached. Troops then entered the town.',
    consequence: 'Defenders and townspeople were killed as the place was sacked.',
  },
  levels: {
    primary: {
      cause: 'Wexford was a fortified harbour on the Slaney. In October 1649 Oliver Cromwell brought the Commonwealth army against that port.',
      what: 'On 11 October the guns opened the castle wall. Infantry then passed from the castle side into the streets, and the assault turned into a sack.',
      consequence: 'The circuit could not be held once the castle had changed hands. Wexford was taken, and people inside the town were killed during the sack.',
    },
    secondary: {
      cause: 'The port mattered because it could feed a campaign and shelter ships, and because a garrison there still answered the coalition Ormond was trying to keep in the field. Cromwell came against it in October 1649 with a train of guns. Colonel David Synnot held the town for that coalition and used the talks to gain time. Captain Stafford held the castle that covered one corner of the wall.',
      what: 'On 11 October the battery broke that castle wall in more than one place. Stafford yielded the work as infantry formed to assault it. Men already inside the castle then pushed into the streets. Synnot’s garrison was caught by an entry it had not prepared. The fight in the town did not stay a contest of formed lines. It became a sack of soldiers and of the people who lived there.',
      consequence: 'Wexford did not survive the day as a coalition port. The harbour was in Commonwealth hands, and the garrison that had been posted to delay a siege had been overrun once the castle was lost. Killing spread from the wall into the streets and to the river, where some who fled the town were drowned. The operation that began as a summons ended as the capture of the place.',
    },
    university: {
      cause: 'Wexford was chosen because a seaport still in coalition hands could receive help and could also prey on shipping, and because the season was running against an army that needed a roof. Cromwell’s approach in October 1649 put a modern train against walls that a garrison was expected to hold only long enough for disease and weather to weaken the besiegers. Synnot was the colonel Ormond had sent to conduct that delay. Stafford’s castle, on the corner the guns could see, was the work on which the delay would actually break. Talks filled the days before the battery spoke. The military question was whether a harbour town could be kept by negotiation until the besieging army sickened.',
      what: 'The 11th of October answered that question at the castle, not at a breach in the town wall first. The guns opened the castle masonry. Stafford surrendered the work while infantry were forming to storm it, and he did not keep the town commander in step with that surrender. Troops who had gained the castle turned its position against the streets. The entry was sudden. Formed defence collapsed into a pursuit through lanes and down to the Slaney, where fugitives tried to cross. What the day became, once the castle was lost, was a sack rather than a capitulation carried out on the terms that had been discussed.',
      consequence: 'The coalition lost the port it had meant to linger over. Commonwealth troops held Wexford, and the garrison posted to buy time had been destroyed as a garrison by the loss of one corner work. People of the town died with the soldiers, in the streets and in the river. A siege that both sides had still been talking through on the previous days ended, on the 11th, in capture and killing. Later moves along the coast started from a harbour that was no longer Ormond’s.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sack_of_Wexford', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-ireland/wexford', publisher: 'BCW Project' },
  ],
};

export const davidSynnot: EraFigure = {
  id: 'david_synnot',
  name: 'David Synnot',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Irish Confederates',
  note: 'Wikipedia spells him David Synnot and also Synnott, and says Ormond sent him with men to garrison Wexford. The BCW Project spells him Colonel David Synnot, then Synnott and Synott, and says he played for time in the talks until the guns opened. The BCW narrative says he was among those killed when the town was stormed. Wikipedia’s leader list marks him killed. Oliver Cromwell already has a life.',
  bio: {
    primary: 'David Synnot commanded the garrison of Wexford when Oliver Cromwell’s army came against the port in October 1649. On 11 October the town was stormed.',
    secondary: 'Synnot was the colonel Ormond posted in Wexford to hold the harbour and to delay. He kept the talks going while the besiegers brought up their guns. On 11 October the castle wall was breached, Stafford yielded that work, and troops broke into the streets. The delay ended in a sack. This life is the command of the port through those days, and the loss of it on the 11th.',
    university: 'Synnot is the garrison commander who was told to buy time at a harbour the coalition could not relieve with a field army. He conducted the correspondence, refused the first terms, and waited on weather and sickness. The battery ended that policy on 11 October, when the castle he did not personally hold was given up and the streets filled with Commonwealth troops. The port he had been sent to keep was taken in a day. What this life keeps is the officer inside Wexford during the talks, and the storm that closed them.',
  },
  sources: wexford1649.sources,
};

export const wexford1649Place: EraLine = {
  id: 'wexford_1649_place',
  name: 'Dublin to Wexford',
  from: '1649-10-11',
  to: '1649-10-11',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'Cromwell’s army came on from Dublin, and on 11 October 1649 his troops broke into Wexford after the castle wall was breached.',
  waypoints: [
    { name: 'Dublin', lat: 53.3493795, lng: -6.2605593 },
    { name: 'Wexford', lat: 52.3367671, lng: -6.4601397 },
  ],
  sources: wexford1649.sources,
};

export const wexford1649Links: EraLink[] = [
  { lineId: 'wexford_1649_place', eventId: 'wexford_1649', at: 0 },
  { lineId: 'wexford_1649_place', eventId: 'wexford_1649', at: 1 },
];

export const alton1643: EraEvent = {
  id: 'alton_1643',
  date: '1643-12',
  precision: 'month',
  title: 'Battle of Alton',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['England'],
  figures: ['william_waller', 'richard_boles'],
  note: 'Wikipedia dates the dawn attack 13 December 1643 and spells the infantry colonel Richard Boles. The BCW Project dates the departure from Farnham to the evening of 12 December and the assault to dawn, and spells him Colonel Richard Bolle. Both have Sir William Waller leave Farnham that night, reach Alton at dawn, and record that the Earl of Crawford rode for Winchester with the horse, leaving the foot at St Lawrence’s church. Strengths differ and are not stated. Sir William Waller and Sir Ralph Hopton already have lives.',
  mapNote: 'Alton in Hampshire is the town Sir William Waller attacked at dawn in December 1643, after a night march from Farnham.',
  story: {
    cause: 'A night march was aimed at the nearest royalist quarter.',
    what: 'Dawn put the attackers in the streets. The defending horse bolted.',
    consequence: 'Infantry fell back on the parish church and were overrun there.',
  },
  levels: {
    primary: {
      cause: 'Sir William Waller lay at Farnham while the Earl of Crawford held Alton with a royalist brigade through the December cold.',
      what: 'On 12 December 1643 the column left after dark, feinted toward Basing, and entered Alton at dawn. Crawford took the cavalry off toward Winchester.',
      consequence: 'Colonel Richard Boles remained with the foot. They were pressed into St Lawrence’s church, and the attack carried the building.',
    },
    secondary: {
      cause: 'Southern royalist regiments had been scattered into winter posts, and Crawford’s share was the Hampshire town Waller could reach in a night from Farnham. That scattering left isolated lodgings open to a sudden blow. London trained bands marched with the column that went against the Alton garrison.',
      what: 'The move opened on the evening of 12 December. A short step toward Basing was meant to mislead watchers, after which the column turned and walked the dark hours. A sentry raised the alarm as light returned. Crawford galloped clear with his riders. Musketeers under Boles fought from houses, then from within the church, until the church itself was taken.',
      consequence: 'Men who had stayed on foot were killed or captured inside that church. The mounted party Crawford had led away was not destroyed with them. Alton stopped being a royalist lodging on the road out of Waller’s camp, and the southern royalist infantry were thinner for the loss.',
    },
    university: {
      cause: 'December found the king’s southern commanders living on dispersion. The army had been quartered for the winter in separate Hampshire towns, Alton among them, and that scattering left each lodging open to a sudden blow. Waller was still based within a night’s march of the Alton lodging, and the attack he chose was that lodging. A night approach was the method. Noise on the watched road would have given the horse time to form before the column arrived.',
      what: 'What followed was a deception and then a street fight, not a deployment on open downland. The column left after dark on 12 December, showed itself briefly on the road toward Basing, and then turned off the watched way. By dawn it was in Alton. The mounted commander did not stand. He took the cavalry toward Winchester as soon as the alarm was given, and the infantry officer who remained tried to hold houses and, when those failed, the parish church. Fire from the windows delayed the entry. They did not keep the building once the door was opened.',
      consequence: 'The result was the loss of a winter garrison’s foot, not the ruin of the royalist horse in the south. Crawford’s riders were gone before the church fell. Boles and the men who had been left behind were not. Alton could no longer serve as a forward lodging against Waller’s camp, and the infantry Hopton could ill spare had been spent in a building. The mounted arm of that southern force was still in being, because it had chosen flight over a fight in the streets.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alton', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/southern-england/surrey-hampshire-sussex-1643', publisher: 'BCW Project' },
  ],
};


export const richardBoles: EraFigure = {
  id: 'richard_boles',
  name: 'Richard Boles',
  role: 'commander',
  country: 'England',
  allegiance: 'Royalists',
  note: 'Wikipedia calls him Colonel Richard Boles and says he was left to defend Alton with the infantry when Crawford fled to Winchester at dawn on 13 December 1643. The BCW Project calls him Colonel Richard Bolle and places his foot around St Lawrence’s church after Waller arrived from Farnham at dawn. Both have him command that infantry stand. Sir William Waller already has a life.',
  bio: {
    primary: 'Colonel Richard Boles commanded the royalist infantry left in Alton when the Earl of Crawford rode for Winchester in December 1643. His men were overrun in St Lawrence’s church.',
    secondary: 'Boles was the colonel of foot in the winter garrison at Alton. When Waller came in at dawn, Crawford took the horse away toward Winchester and left the infantry behind. Boles fought from the houses and then inside the parish church until the building was entered. The stand ended there. This life is that command of the foot, and the loss of the church.',
    university: 'Boles is the infantry officer who remained when the mounted commander of Alton chose to leave. The night approach had reached the town at dawn. Crawford’s cavalry went toward Winchester. The foot, under this colonel, tried to hold first the houses and then St Lawrence’s church. Fire from the windows delayed the attackers. It did not save the building once the door was forced. What this life keeps is the man who stayed with the infantry, and the church in which that stand was finished.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Alton', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/english-civil-war/southern-england/surrey-hampshire-sussex-1643', publisher: 'BCW Project' },
  ],
};


export const alton1643Place: EraLine = {
  id: 'alton_1643_place',
  name: 'Farnham to Alton',
  from: '1643-12',
  to: '1643-12',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'In December 1643 Sir William Waller left Farnham by night and attacked the royalist garrison at Alton at dawn.',
  waypoints: [
    { name: 'Farnham', lat: 51.2151749, lng: -0.7984854 },
    { name: 'Alton', lat: 51.1489036, lng: -0.9757677 },
  ],
  sources: alton1643.sources,
};

export const alton1643Links: EraLink[] = [
  { lineId: 'alton_1643_place', eventId: 'alton_1643', at: 0 },
  { lineId: 'alton_1643_place', eventId: 'alton_1643', at: 1 },
];


export const drogheda1649: EraEvent = {
  id: 'drogheda_1649',
  date: '1649-09-03',
  precision: 'day',
  title: 'Siege of Drogheda',
  kind: 'siege',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['oliver_cromwell', 'sir_arthur_aston'],
  note: 'Wikipedia dates the siege 3 to 11 September 1649, says Oliver Cromwell landed near Dublin in August and arrived at Drogheda on 3 September, and says Sir Arthur Aston rejected a summons before the town was stormed. The BCW Project sends the advance guard from Dublin on 31 August, with Cromwell following the next day, dates the arrival on the south side 3 September, the rejected summons 10 September, and the storm 11 September. Killing of civilians is described at lengths that are not the same, so no number is stated. Oliver Cromwell and Sir Arthur Aston already have lives.',
  mapNote: 'Cromwell’s army left Dublin and was before Drogheda on 3 September 1649, where Sir Arthur Aston’s garrison was stormed.',
  story: {
    cause: 'The invasion needed the harbour town north of Dublin.',
    what: 'On 3 September 1649 the army stood before it. The governor refused.',
    consequence: 'Assault carried the walls. Defenders who remained were killed.',
  },
  levels: {
    primary: {
      cause: 'After landing by Dublin in August, Oliver Cromwell had to take the Boyne port before his expedition could be fed from the sea.',
      what: 'He was before Drogheda on 3 September 1649. Sir Arthur Aston, governing the mixed garrison, declined the call to give the place up.',
      consequence: 'The town was then entered by storm. Much of the garrison was killed once the assault was inside.',
    },
    secondary: {
      cause: 'No field army remained that could meet the expedition in the open, so the east-coast strongpoints had to be reduced one by one. Drogheda guarded the road north from the landing. Aston had been set there with royalist and confederate companies and had already turned away an earlier demand. Cromwell brought the main body up from the capital at the start of September and put batteries against the southern circuit.',
      what: 'Arrival on 3 September opened the operation. Guns came in by the river. A summons followed, and Aston refused it. Breaches were then beaten in the southern and eastern walls, and the assault was ordered through them. The assault went through the gaps, and the defence inside the town gave way.',
      consequence: 'Entry by storm ended the chance of a negotiated handover. Defenders who were still in arms were killed, and the port passed to the expedition. Garrisons farther north did not wait for the same treatment. The march that had started at Dublin had removed the Boyne obstacle to a move into Ulster.',
    },
    university: {
      cause: 'The invasion of 1649 could not live on what it had brought ashore. Ports on the east coast were the magazines and the doors into the north, and Drogheda was the first of them after the landing by Dublin. A field battle was not on offer: the coalition army that might have offered one had already been broken. The problem was masonry, a governor willing to refuse, and the weeks a long blockade would cost if the refusal were allowed to stand. Aston was that governor. He had been given reliable troops and a town whose walls were high, if thin, and he was expected to spend the besiegers.',
      what: 'The column was in front of the southern side on 3 September. Siege pieces, brought by water, were set to make two gaps, one toward the Duleek side and one along the eastern wall, so that the storming parties could meet inside. A call to surrender was refused. When the masonry failed, the assault went in through the gaps. Once those gaps were held, resistance in the streets collapsed. The action was a storm of a refused town, not a capitulation agreed before the walls.',
      consequence: 'What the day produced was possession of the port and the death of a garrison that had declined terms. Later posts on the road north abandoned themselves rather than repeat the refusal. The expedition could turn back through Dublin and prepare a move into the south, because the Boyne town was no longer an enemy harbour at its back. Aston’s stand had not bought the long delay his superiors had wanted. It had produced a captured town and a warning the next governors could hear.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Drogheda', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-ireland/drogheda', publisher: 'BCW Project' },
  ],
};


export const dublinDrogheda1649: EraLine = {
  id: 'dublin_drogheda_1649',
  name: 'Dublin to Drogheda',
  from: '1649-08',
  to: '1649-09-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'Parliament',
  summary: 'Oliver Cromwell’s army came on from Dublin and was before Drogheda on 3 September 1649.',
  waypoints: [
    { name: 'Dublin', lat: 53.3493795, lng: -6.2605593 },
    { name: 'Drogheda', lat: 53.7149877, lng: -6.3524183 },
  ],
  sources: drogheda1649.sources,
};

export const dublinDrogheda1649Links: EraLink[] = [
  { lineId: 'dublin_drogheda_1649', eventId: 'drogheda_1649', at: 0 },
  { lineId: 'dublin_drogheda_1649', eventId: 'drogheda_1649', at: 1 },
];


export const scarrifholis1650: EraEvent = {
  id: 'scarrifholis_1650',
  date: '1650-06-21',
  precision: 'day',
  title: 'Battle of Scarrifholis',
  kind: 'battle',
  fronts: ['british_isles'],
  countries: ['Ireland'],
  figures: ['heber_macmahon', 'charles_coote'],
  note: 'Wikipedia dates the battle 21 June 1650 near Letterkenny in County Donegal, names Heber MacMahon, bishop of Clogher, as commander of the Catholic Ulster army, and names Charles Coote for the Commonwealth. The BCW Project spells the ground Scarriffhollis, dates Coote’s approach 21 June 1650, and calls the same commander Bishop MacMahon. Both have him leave a hillside position to fight, and both have the Ulster army break. Strengths and the count of dead are not the same, so none are stated. Wikipedia places the hill two miles west of Letterkenny. The BCW Project says near Letterkenny and does not give that distance.',
  mapNote: 'MacMahon’s Ulster army occupied Lifford, then camped near Letterkenny, where on 21 June 1650 Charles Coote defeated it after MacMahon came down from the hill.',
  story: {
    cause: 'The Ulster army held a hill near Letterkenny.',
    what: 'On 21 June 1650 MacMahon led it down. Coote was waiting.',
    consequence: 'The host broke in the open and most of it was lost.',
  },
  levels: {
    primary: {
      cause: 'Bishop Heber MacMahon had brought the Catholic army of Ulster into Donegal and posted it on high ground near Letterkenny.',
      what: 'On 21 June 1650 he left that hill to fight Sir Charles Coote in the open. The Commonwealth horse and foot received the attack.',
      consequence: 'The Ulster formation collapsed and fled. Most of its men and its weapons were lost in the rout.',
    },
    secondary: {
      cause: 'With the south already under heavy pressure, the northern confederate army was ordered to make a diversion. MacMahon, bishop of Clogher, gathered it and moved into Donegal. He camped on a hillside at the pass near Letterkenny, where his officers thought the ground itself was the defence. Coote, coming up with veterans and a stronger mounted arm, was the opponent that camp had been dreading.',
      what: 'The morning of 21 June overturned the cautious advice. MacMahon brought the regiments down from the slope and formed them in a heavy mass, musketeers in front. Coote kept smaller bodies that could still move. The first clash drove the Irish front rank back into the crowd behind it, and a blow against the flank finished the order. Flight replaced the formation.',
      consequence: 'Pursuit turned the repulse into the end of that Ulster field army. Officers and weapons went with the wreck. Garrisons the bishop had planted farther off did not stand once the field force was gone. The north no longer had a confederate army able to take the offensive.',
    },
    university: {
      cause: 'The northern army was the last confederate field force that might still have drawn English troops away from the south. Its commander was not a veteran captain but the bishop of Clogher, appointed though he had no military experience, and then sent forward anyway. He took the Ulster regiments into Donegal and halted on a hill beside the pass near Letterkenny. Officers who looked at Coote’s veterans and at his advantage in horse wanted to stay up there, or to slip away toward Connacht before hunger forced a fight. The ground was the asset. Leaving it was a choice.',
      what: 'On the morning of 21 June 1650 that choice was made. MacMahon ordered the descent and drew a dense body on the lower ground, with a screen of musketeers ahead of it. Coote did not answer with a matching block. His men worked in smaller parties. The opening push shoved the screen back into the mass, which then had no space to change face. A flank attack arrived while the crowd was still locked. What had been a hillside camp became a rout on the flat.',
      consequence: 'The Ulster confederate army did not survive the afternoon as an army. Men, officers, and equipment were lost in the flight, and the posts MacMahon had left behind melted when there was no longer a field force to support them. Coote’s victory removed the northern diversion the coalition had needed. Later fighting in the province was the reduction of places, not another meeting with that host. The bishop’s decision to come down from the hill is the act the day turned on.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Scarrifholis', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-ireland/scariffhollis', publisher: 'BCW Project' },
  ],
};

export const scarrifholis1650Place: EraLine = {
  id: 'scarrifholis_1650_place',
  name: 'Lifford to Letterkenny',
  from: '1650-06-02',
  to: '1650-06-21',
  domain: 'land',
  routeKind: 'march',
  mover: 'Irish Confederates',
  summary: 'In June 1650 MacMahon’s Ulster army occupied Lifford, then camped near Letterkenny, where Charles Coote defeated it on 21 June.',
  waypoints: [
    { name: 'Lifford', lat: 54.8326995, lng: -7.4834739 },
    { name: 'Letterkenny', lat: 54.9501424, lng: -7.7364180 },
  ],
  sources: scarrifholis1650.sources,
};

export const scarrifholis1650Links: EraLink[] = [
  { lineId: 'scarrifholis_1650_place', eventId: 'scarrifholis_1650', at: 0 },
  { lineId: 'scarrifholis_1650_place', eventId: 'scarrifholis_1650', at: 1 },
];


export const heberMacmahon: EraFigure = {
  id: 'heber_macmahon',
  name: 'Heber MacMahon',
  role: 'commander',
  country: 'Ireland',
  allegiance: 'Irish Confederates',
  note: 'Wikipedia names Heber MacMahon, Roman Catholic bishop of Clogher, as commander of the Catholic Ulster army at Scarrifholis on 21 June 1650, and says he ordered the troops down from their camp to fight. The BCW Project calls him Bishop MacMahon, bishop of Clogher, and says he left the hillside near Letterkenny against his officers’ advice. His later capture is on the BCW Project page only.',
  bio: {
    primary: 'Heber MacMahon, bishop of Clogher, commanded the Ulster army near Letterkenny on 21 June 1650. He left the hill to fight Charles Coote and was routed.',
    secondary: 'MacMahon was the bishop given command of the northern confederate army and sent to create a diversion. He posted it on a hillside near Letterkenny. On 21 June 1650 he rejected the advice to stay there and brought the regiments down into the open against Coote. The formation broke. This life is that command, and the decision that ended the army as a field force.',
    university: 'MacMahon is the bishop of Clogher who led the last Ulster field army into Donegal. He halted on the hill near Letterkenny, where the slope favoured a defender, and then gave the order that abandoned it. On 21 June 1650 the regiments went down and met Coote’s veterans in a mass the horse could break. The army he had mustered did not leave that ground as an army. What this life keeps is the episcopal commander, the hill he left, and the rout that followed the descent.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Scarrifholis', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-ireland/scariffhollis', publisher: 'BCW Project' },
  ],
};


export const charlesCoote: EraFigure = {
  id: 'charles_coote',
  name: 'Charles Coote',
  role: 'commander',
  country: 'England',
  allegiance: 'Parliament',
  note: 'Wikipedia names Charles Coote as the Commonwealth commander who defeated Heber MacMahon’s Ulster army near Letterkenny on 21 June 1650. The BCW Project calls him Sir Charles Coote and says his army approached Scarriffhollis that day and broke the Irish formation. The execution of prisoners is on the BCW Project page only.',
  bio: {
    primary: 'Charles Coote commanded the Commonwealth troops who met Heber MacMahon’s Ulster army near Letterkenny on 21 June 1650 and routed it.',
    secondary: 'Coote held the north for the Commonwealth while MacMahon tried to revive a confederate field army. On 21 June 1650 he came against that army near Letterkenny after it had left its hill. His men broke the heavy formation and pursued the flight. The Ulster host did not rally. This life is that command on the day the northern field army was destroyed.',
    university: 'Coote is the officer who finished the Ulster confederate army as a force that could take the field. MacMahon had brought it to the pass near Letterkenny and then come down to fight. On 21 June 1650 Coote received that attack with veterans and a stronger mounted arm, broke the mass, and turned the repulse into a pursuit. Posts the bishop had left behind did not outlast the wreck of the army. What this life keeps is the commander who met the descent and ended the northern offensive.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Scarrifholis', publisher: 'Wikipedia' },
    { url: 'https://bcw-project.org.uk/military/third-civil-war/cromwell-in-ireland/scariffhollis', publisher: 'BCW Project' },
  ],
};

export const leuthen1757Place: EraLine = {
  id: 'leuthen_1757_place',
  name: 'Lutynia and Wrocław',
  from: '1757-12-05',
  to: '1757-12-05',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Prussia',
  summary: 'On 5 December 1757 Frederick the Great defeated Prince Charles of Lorraine at Leuthen, the village now called Lutynia, west of Wrocław.',
  waypoints: [
    { name: 'Lutynia', lat: 51.134996, lng: 16.7829732 },
    { name: 'Wrocław', lat: 51.1089776, lng: 17.0326689 },
  ],
  sources: leuthen1757.sources,
};

export const leuthen1757Links: EraLink[] = [
  { lineId: 'leuthen_1757_place', eventId: 'leuthen_1757', at: 0 },
  { lineId: 'leuthen_1757_place', eventId: 'leuthen_1757', at: 1 },
];

export const carbisdale1650Place: EraLine = {
  id: 'carbisdale_1650_place',
  name: 'Tain to Culrain',
  from: '1650-04-27',
  to: '1650-04-27',
  domain: 'land',
  routeKind: 'march',
  mover: 'Covenanters',
  summary: 'On 27 April 1650 Strachan marched from Tain and defeated Montrose beside Carbisdale, close to the village of Culrain.',
  waypoints: [
    { name: 'Tain', lat: 57.8119372, lng: -4.0550663 },
    { name: 'Culrain', lat: 57.9191174, lng: -4.4078061 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Carbisdale', publisher: 'Wikipedia' },
    { url: 'https://portal.historicenvironment.scot/designation/BTL19', publisher: 'Historic Environment Scotland' },
  ],
};

export const carbisdale1650Links: EraLink[] = [
  { lineId: 'carbisdale_1650_place', eventId: 'carbisdale_1650', at: 0 },
  { lineId: 'carbisdale_1650_place', eventId: 'carbisdale_1650', at: 1 },
];
