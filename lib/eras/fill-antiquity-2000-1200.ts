import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const hammurabiLarsa: EraEvent = {
  id: 'hammurabi_larsa',
  date: '-1763',
  precision: 'year',
  title: 'Siege of Larsa',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Babylon', 'Larsa'],
  figures: ['hammurabi', 'rim_sin'],
  note: 'One account says Hammurabi annexed Rim-Sin’s kingdom in 1763 BC, and a letter from that war speaks of the besieged city of Larsa. The other says he moved against Rim-Sin of Larsa in 1763 BCE, and that the final siege of Larsa, Rim-Sin’s last stronghold, lasted several months and was the last step to victory. The year 1763 BCE, the siege, and the fall of Larsa are the shared core.',
  mapNote: 'Hammurabi, king of Babylon, moved against Larsa in 1763 BCE and besieged it until the city fell. The line runs from Babylon to that southern stronghold.',
  levels: {
    primary: {
      cause: 'In 1763 BCE Hammurabi, king of Babylon, went to war with Rim-Sin, the king who ruled Larsa.',
      what: 'Hammurabi besieged Larsa, Rim-Sin’s last stronghold. The siege ended when the city fell to him.',
      consequence: 'Larsa passed to Babylon. Rim-Sin lost his kingdom, and Hammurabi held the southern plain.',
    },
    secondary: {
      cause: 'Hammurabi ruled Babylon and Rim-Sin ruled Larsa when the year 1763 BCE opened a war between them. One account says Hammurabi annexed Rim-Sin’s kingdom in that year, after poor help against Elam and attacks on Babylonian land. The other says he took the initiative and moved against Rim-Sin of Larsa in 1763 BCE, though few particulars of the fighting were set down. The cause they share is that war.',
      what: 'The fighting closed as a siege of Larsa. One account quotes a letter about the besieged city as the final assault drew near. The other calls Larsa Rim-Sin’s last stronghold and says the siege lasted several months, the last step to Hammurabi’s victory. A blocked or flooded watercourse is told in a single account, so it stays out. Both describe a siege that Hammurabi won.',
      consequence: 'Rim-Sin’s kingdom came under Hammurabi, and Babylon held Larsa. One account treats the fall as a turning point, after other kings had failed for more than two centuries to master the south. The other ends at the victory and moves on to later fighting farther east. Those later campaigns are left aside. The shared result is the loss of Larsa and Babylon’s hold on the southern country.',
    },
    university: {
      cause: 'The war of 1763 BCE set Hammurabi of Babylon against Rim-Sin of Larsa. A Babylonian narrative dates the annexation of Rim-Sin’s realm to that year and ties the decision to weak support in an earlier struggle with Elam, together with raids on Hammurabi’s own territory. A royal biography says he chose to move first, and that the written record of the campaign itself is thin. Elam, the raids, and the thinness of the file are not all present on both sides. What both establish is a deliberate war on Larsa in 1763 BCE.',
      what: 'Larsa was reduced by siege. The Babylonian narrative preserves a letter that speaks of the city already shut in, with refugees reporting that grain inside had failed, as the last assault was about to begin. The biography names Larsa as Rim-Sin’s final stronghold and gives the blockade a length of several months, after which the king’s success was complete. Neither the grain report nor a story of damming a canal is printed in both, so neither is stated as common fact. The action they describe together is the siege and the fall.',
      consequence: 'With Larsa taken, Hammurabi controlled the kingdom Rim-Sin had ruled, and the southern alluvium lay under Babylon. The narrative calls that success a break with two centuries of failed attempts by other rulers. The biography treats the siege as the closing move of this particular victory and then follows Hammurabi into fresh hostilities with powers east of the Tigris. The eastern sequel and the two-century judgement are each one-sided. The outcome that remains is Babylonian possession of Larsa after the siege of 1763 BCE.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi', publisher: 'Britannica' },
  ],
};

export const hammurabiMari: EraEvent = {
  id: 'hammurabi_mari',
  date: '-1761',
  precision: 'year',
  title: 'Capture of Mari',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Babylon', 'Mari'],
  figures: ['hammurabi', 'zimri_lim'],
  note: 'One account says the city of Mari in Syria was destroyed by Hammurabi in 1761 BC, and also that it was captured and then destroyed between 1761 BC and 1759 BC. The other says he struck Mari in 1761 BCE and destroyed it, and a list beside that account spreads the destruction from about 1760 to about 1757 BCE. Both place Mari in Syria and name Zimri-Lim. The year used here is 1761 BCE, which both print. The later year of the demolition is not the same, so none is chosen.',
  mapNote: 'In 1761 BCE Hammurabi left Babylon and went upstream along the Euphrates to Mari, the Syrian city of Zimri-Lim, which he captured and destroyed.',
  levels: {
    primary: {
      cause: 'In 1761 BCE Hammurabi of Babylon turned on Zimri-Lim, his former ally and the king of Mari in Syria.',
      what: 'Hammurabi captured Mari and destroyed the city. The blow is placed in 1761 BCE.',
      consequence: 'Mari was ruined, and Zimri-Lim’s city no longer stood as an independent kingdom beside Babylon.',
    },
    secondary: {
      cause: 'Zimri-Lim had been Hammurabi’s ally and king of Mari, a city in Syria, before the year 1761 BCE turned them into enemies. One account says the break came quickly, after Hammurabi’s ambitions in country under Mari’s influence. The other still calls Mari an Amorite kingdom in Syria and then has Hammurabi strike the city in 1761 BCE. The cause they share is that rupture with a former ally.',
      what: 'Hammurabi took Mari and destroyed it. One account says the city was captured and then destroyed between 1761 BC and 1759 BC. The other says he struck in 1761 BCE and destroyed the city rather than merely occupying it, and it also spreads a later destruction across about 1760 to 1757 BCE. Those end-dates are not the same, so none is chosen. Both print 1761 BCE for the capture and the ruin of Mari.',
      consequence: 'The kingdom of Mari did not survive the blow. One account says the city’s archives stop with the destruction, and that the rest of Hammurabi’s wars are poorly recorded after that. The other moves on to the north and west once the south was already in his hands. A single closing year for the demolition is not printed alike. What remains is a captured and destroyed Mari, and the end of Zimri-Lim’s city.',
    },
    university: {
      cause: 'Mari, in Syria, was ruled by Zimri-Lim, and for a time he stood with Hammurabi. A Babylonian narrative says the friendship failed fast, once Hammurabi pressed into districts under Mari’s sway, and that the former ally then became the object of a sudden war. A history of the king still describes Mari as an Amorite state in Syria, friendly with Babylon, before the same king attacked it in 1761 BCE. The district quarrel is not in both. The cause is the decision to make war on that allied city.',
      what: 'The city was seized and wrecked. The narrative places capture and destruction together in the span from 1761 BC to 1759 BC, and it says the course of the fighting itself was not written down. The history says the strike of 1761 BCE ruined Mari instead of leaving it as a conquered city still standing, and a chronological list beside that history stretches the demolition from about 1760 to about 1757 BCE. Because those closing years disagree, the account does not adopt one of them. The deed they both record is the taking and destruction of Mari, with 1761 BCE printed for the blow.',
      consequence: 'Zimri-Lim’s capital ceased to be an independent power. The narrative links the ruin to the end of the letters kept at Mari, after which Babylon’s remaining campaigns are hard to follow. The history turns from the destroyed city toward Hammurabi’s further reach once southern Mesopotamia was already subdued. Neither the lost letters nor that northward turn is required for the result. The result is the fall of Mari and the disappearance of the kingdom Zimri-Lim had ruled.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

export const mursiliBabylon: EraEvent = {
  id: 'mursili_babylon',
  date: '-1595',
  precision: 'year',
  title: 'Sack of Babylon',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Hittites', 'Babylon'],
  figures: ['mursili_i'],
  note: 'One account says he invaded Aleppo, the capital of Yamhad, and around 1595 BC sacked Babylon in the heart of Mesopotamia. The other says he destroyed Aleppo and afterwards destroyed Babylon, and it dates the sack to 1595 BCE, ending Amorite rule. One writes Mursili and the other Mursilli and Mursilis. The year 1595 BCE and the order Aleppo then Babylon are the shared core. A distance for the march appears in only one account.',
  mapNote: 'The campaign reached Aleppo first, and Babylon, the city in Mesopotamia, was sacked on the march that followed.',
  levels: {
    primary: {
      cause: 'Mursili I, a Hittite king, carried the war first to Aleppo and then on toward Babylon.',
      what: 'He attacked Aleppo. Around 1595 BCE he sacked Babylon, the city in Mesopotamia.',
      consequence: 'Babylon was sacked after the campaign reached Aleppo, and Amorite rule in the city ended.',
    },
    secondary: {
      cause: 'Mursili I was the Hittite king who took the war to Aleppo before he marched on Babylon. One account calls Aleppo the capital of Yamhad and says an earlier Hittite king had failed to take it. The other quotes an edict: he went to Aleppo, destroyed it, and only afterwards went to Babylon. The cause they share is that order, Aleppo and then the Mesopotamian city.',
      what: 'The campaign reached Aleppo, and Babylon was sacked. One account dates the sack to around 1595 BC and speaks of a very long march. The other dates it to 1595 BCE and says Mursilli I, another spelling of the same king, ended Amorite rule by the raid. The length of the road is not in both, so it is left out. Both describe the war at Aleppo, and the sack of Babylon in 1595 BCE.',
      consequence: 'The raid did not leave a Hittite kingdom seated in Babylon. One account says the city was too far from the Hittite centre for a lasting occupation, and that the raid ended the Amorite dynasty. The other says the destruction was for loot, not for adding the land, and that Amorite rule ended. A story about grain and a volcanic cloud appears in a single account. The shared result is the sack of 1595 BCE and the close of Amorite rule.',
    },
    university: {
      cause: 'The Hittite king known as Mursili I, and in another telling as Mursilli, opened a campaign whose first city was Aleppo. A royal biography calls Aleppo the capital of Yamhad and says it had escaped his predecessor, then sends the army on toward Mesopotamia. An edict preserved in a history of the Hittites has him destroy Aleppo, carry off people and goods, and only then go to Babylon. The predecessor and the captives are not in both. The cause is the decision to take the war to Aleppo and to continue from there to Babylon.',
      what: 'The war reached Aleppo, and Babylon was sacked in 1595 BCE. The biography says the sack fell around that year, after a march into the heart of Mesopotamia, and it offers a motive about harvests darkened by a distant eruption. The history prints 1595 BCE for the sack by Mursilli I and quotes the edict in which Babylon is destroyed after Aleppo, with deportees taken back to Hattusa. The eruption, the length of the march, and the deportees are one-sided. The action both describe is the attack on Aleppo, and the sack of Babylon in that year.',
      consequence: 'Amorite rule at Babylon ended with the sack, and the Hittites did not stay to govern the city. The biography argues that the raid could not have been meant as permanent rule, because Babylon lay too far from Anatolia, and that the Amorite line of Hammurabi was finished by it. The history says the king sought plunder rather than new provinces, and that the sack opened a dark age in Babylonia. Distance, the dynasty’s name, and the dark age are not all shared. What both leave standing is a sack in 1595 BCE that ended Amorite rule, after the army had already gone to Aleppo.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mursili_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

export const kadesh1274: EraEvent = {
  id: 'kadesh_1274',
  date: '-1274',
  precision: 'year',
  title: 'Battle of Kadesh',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Hittites'],
  figures: ['ramesses_ii', 'muwatalli_ii'],
  note: 'One account dates the battle to May 1274 BCE, places it on the Orontes near Kadesh along the Lebanon–Syria border, and calls the outcome a stalemate. The other dates it to 1274 BCE, calls Kadesh a city in Syria, and calls the battle a draw, while recording that each king claimed victory. Another account prints 1275 BCE, so that year is not used. The year kept is 1274 BCE, which the first two accounts both print. The month is not in both.',
  mapNote: 'Kadesh is the Syrian city on the Orontes where Ramesses II and Muwatalli II fought in 1274 BCE.',
  levels: {
    primary: {
      cause: 'In 1274 BCE Ramesses II of Egypt marched to Kadesh, in Syria, against the Hittite king Muwatalli II.',
      what: 'The armies fought beside the Orontes, near the city of Kadesh. Neither king is given a clear victory.',
      consequence: 'The fight ended without a clear victory for Ramesses II or for Muwatalli II.',
    },
    secondary: {
      cause: 'Ramesses II brought an Egyptian army against Muwatalli II, king of the Hittites, at Kadesh in Syria in 1274 BCE. One account says he had invaded the neighbouring land of Amurru the year before, and that the battle fell in May of his fifth year. The other says he left his own city to drive the Hittites from Kadesh, which Muwatalli had fortified. The May day and the earlier invasion are not in both. The cause they share is the march on that Syrian city in 1274 BCE.',
      what: 'The battle was fought by the Orontes, near Kadesh. One account says Ramesses was ambushed, cut his way out, and drove the Hittites off, yet still calls the outcome a stalemate. The other says he claimed a great victory, while Muwatalli claimed a Hittite victory, and that the battle is now considered a draw. He also failed, in that second account, to capture the city. The charge and the failed capture are not both stated. Both describe a fight at Kadesh in 1274 BCE with no clear victor.',
      consequence: 'Neither Ramesses nor Muwatalli carried off an uncontested success. One account stops at the stalemate beside the river. The other says the draw taught both kings that neither could gain much by fighting on, and it follows them toward a later peace. That treaty, and any count of chariots, is not the result kept here. The result they share is an unfinished victory at Kadesh on the Orontes in 1274 BCE.',
    },
    university: {
      cause: 'The campaign of 1274 BCE brought Ramesses II, ruler of Egypt, to the Syrian city of Kadesh, where Muwatalli II commanded the Hittites. A battle narrative sets the ground on the Orontes, upstream of a lake and along the modern border of Lebanon and Syria, and it dates the day to May in the fifth year of the pharaoh, while noting that another reckoning would shift the year by about two decades. A second narrative has him assemble the army in order to push the Hittites off a city Muwatalli had strengthened, and it gives the year as 1274 BCE without a month. The lake, the border line, and the May date are therefore omitted. The cause is his attack on Kadesh in the year both narratives print.',
      what: 'Fighting took place beside the Orontes at Kadesh, and it did not end as a clear triumph for either king. The battle narrative has Ramesses surrounded, then leading a charge that drove the defenders away, and it names the result a stalemate. The other narrative records his own claim of a glorious victory, a Hittite claim of the opposite, and the modern judgement that the day was a draw, adding that he never took the city he had come to secure. Tactical details, drowned soldiers, and the missed capture appear on one side only. What both recount is the battle of 1274 BCE at that city, without a victor both will grant.',
      consequence: 'The field at Kadesh did not settle the war in favour of Egypt or of the Hittites. The battle narrative leaves the engagement as a stalemate after the Hittite force was driven from the immediate fight. The second narrative treats the draw as the moment when further battle looked unprofitable, and it carries the story on to a written peace between the two powers. The peace, a chariot total, and the question of who held the walls the next morning are not common to both. The consequence they share is a battle at Kadesh in 1274 BCE that neither king won outright.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const hammurabi: EraFigure = {
  id: 'hammurabi',
  name: 'Hammurabi',
  role: 'King of Babylon',
  country: 'Babylon',
  allegiance: 'Babylon',
  note: 'One account dates the siege of Larsa to 1763 BC and the capture and destruction of Mari to the span from 1761 BC to 1759 BC. Another dates the war on Larsa to 1763 BCE and the strike on Mari to 1761 BCE, with a demolition list running from about 1760 to about 1757 BCE. His reign is given as about 1792 to 1750 BCE.',
  bio: {
    primary: 'Hammurabi, king of Babylon, besieged Larsa in 1763 BCE and captured and destroyed Mari in 1761 BCE.',
    secondary: 'Hammurabi was king of Babylon. In 1763 BCE he besieged Larsa, Rim-Sin’s last stronghold, and took the kingdom. In 1761 BCE he captured Mari in Syria and destroyed it, though the accounts do not close that destruction in the same later year. His reign is given from about 1792 to 1750 BCE. The life they share is that king, the siege of Larsa, and the ruin of Mari.',
    university: 'Hammurabi ruled Babylon from about 1792 to about 1750 BCE. In 1763 BCE he made war on Rim-Sin and reduced Larsa by a siege that ended the southern kingdom’s independence. In 1761 BCE he turned on Zimri-Lim, took Mari in Syria, and destroyed the city, while the accounts disagree on whether the demolition finished in 1759 or ran on toward 1757. Those later years are not adopted. What the life keeps is his kingship, the fall of Larsa, and the destruction of Mari.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi', publisher: 'Britannica' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

export const rimSin: EraFigure = {
  id: 'rim_sin',
  name: 'Rim-Sin',
  role: 'King of Larsa',
  country: 'Larsa',
  allegiance: 'Larsa',
  note: 'Both accounts name him king of Larsa and place Hammurabi’s siege in 1763 BCE. One quotes a letter from the besieged city. The other calls Larsa his last stronghold and says the siege lasted several months.',
  bio: {
    primary: 'Rim-Sin was king of Larsa. In 1763 BCE Hammurabi besieged his city, and Larsa fell.',
    secondary: 'Rim-Sin ruled Larsa and was the rival Hammurabi attacked in 1763 BCE. One account says his kingdom was annexed in that year, and a letter speaks of the city already besieged. The other calls Larsa his last stronghold and says the siege lasted several months before Hammurabi’s victory. The life they share is the king who lost Larsa in that siege.',
    university: 'Rim-Sin was the king of Larsa against whom Hammurabi moved in 1763 BCE. A narrative of Babylon dates the annexation of his realm to that year and preserves a letter from the siege, written as the last assault neared. A biography of the victor calls Larsa Rim-Sin’s final stronghold, gives the blockade several months, and treats its fall as the step that completed the victory. Help he had or had not given in an earlier war is told on one side only. The life is his rule at Larsa and the siege that ended it in 1763 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Hammurabi', publisher: 'Britannica' },
  ],
};

export const zimriLim: EraFigure = {
  id: 'zimri_lim',
  name: 'Zimri-Lim',
  role: 'King of Mari',
  country: 'Mari',
  allegiance: 'Mari',
  note: 'Both accounts name him king of Mari in Syria and place Hammurabi’s capture of the city in 1761 BCE. One also runs the destruction to 1759 BC. The other offers a longer demolition after the strike.',
  bio: {
    primary: 'Zimri-Lim was king of Mari in Syria. In 1761 BCE Hammurabi, once his ally, captured the city and destroyed it.',
    secondary: 'Zimri-Lim ruled Mari, a city in Syria, and had been Hammurabi’s ally before 1761 BCE. In that year Hammurabi captured Mari and destroyed it. One account places the capture and the destruction between 1761 and 1759 BC. The other strikes the city in 1761 BCE and also offers a longer demolition. The life they share is the king whose city was taken and ruined.',
    university: 'Zimri-Lim was king of Mari in Syria and, for a time, an ally of Hammurabi of Babylon. A narrative says the alliance broke and that a sudden war followed, after which Mari was captured and destroyed between 1761 BC and 1759 BC. A history of Hammurabi still calls him king of that Syrian city, then has the Babylonian army strike and destroy Mari in 1761 BCE, with a list that stretches the ruins into the following years. The closing year is not the same, so it is not fixed. The life is his kingship at Mari and the destruction of the city in the year both pages print.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hammurabi', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hammurabi/', publisher: 'World History Encyclopedia' },
  ],
};

export const mursiliI: EraFigure = {
  id: 'mursili_i',
  name: 'Mursili I',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'One account writes Mursili and says he invaded Aleppo, then sacked Babylon around 1595 BC. The other writes Mursilli and Mursilis, says he destroyed Aleppo and then Babylon, and dates the sack to 1595 BCE. Both say Amorite rule ended.',
  bio: {
    primary: 'Mursili I was a Hittite king. He took the war to Aleppo and in 1595 BCE sacked Babylon, ending Amorite rule there.',
    secondary: 'Mursili I, written Mursilli in one account, was the Hittite king who campaigned at Aleppo and then sacked Babylon. Both accounts print 1595 BCE for the sack, one of them saying around that year. Both say Amorite rule in Babylon ended with the raid. He did not remain to govern the city. The life they share is that king, the war at Aleppo, and the sack of 1595 BCE.',
    university: 'The Hittite king who campaigned at Aleppo and afterwards sacked Babylon is Mursili I, spelled Mursilli where an edict and a timeline are quoted. One account says he destroyed Aleppo. The other says he invaded it. Both set the sack in 1595 BCE, the first with the word around and the second as a plain year, and both connect it with the end of Amorite rule. A biography adds that the city was too distant for a lasting occupation. A history says the raid was for plunder and names the deportees carried home. Distance and plunder are each fuller than the overlap. The life is his kingship, the campaign at Aleppo, and the sack of Babylon in 1595 BCE.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mursili_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

export const ramessesIi: EraFigure = {
  id: 'ramesses_ii',
  name: 'Ramesses II',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Both accounts name him and date the battle at Kadesh to 1274 BCE. One calls the outcome a stalemate and gives the month as May. The other calls it a draw and records his claim of victory.',
  bio: {
    primary: 'Ramesses II, king of Egypt, fought the Hittite king Muwatalli II at Kadesh in Syria in 1274 BCE. Neither is given a clear victory.',
    secondary: 'Ramesses II led Egypt against Muwatalli II at Kadesh, a city in Syria on the Orontes, in 1274 BCE. One account calls the outcome a stalemate after he drove the Hittite force off the field. The other says he claimed a great victory, that Muwatalli claimed one too, and that the battle is considered a draw. The life they share is the king who fought at Kadesh in that year without a clear win.',
    university: 'Ramesses II was the Egyptian king who, in 1274 BCE, brought an army to Kadesh in Syria and fought Muwatalli II of the Hittites beside the Orontes. A battle narrative has him break out of an ambush and then accepts a stalemate. A second narrative records the victory he had inscribed, the opposing claim of the Hittite king, and the judgement that the day was a draw in which the city itself was not taken. The ambush, the inscription, and the missed capture are not all in both. The life is his command at Kadesh in 1274 BCE and a battle that neither side won outright.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const muwatalliIi: EraFigure = {
  id: 'muwatalli_ii',
  name: 'Muwatalli II',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'Both accounts name Muwatalli II as the Hittite king opposite Ramesses II at Kadesh in 1274 BCE. One calls the result a stalemate. The other says he claimed a Hittite victory and that the battle is considered a draw.',
  bio: {
    primary: 'Muwatalli II was king of the Hittites. In 1274 BCE he fought Ramesses II at Kadesh in Syria, and neither won a clear victory.',
    secondary: 'Muwatalli II ruled the Hittites and met Ramesses II at Kadesh in 1274 BCE. The city lies in Syria, and the armies fought by the Orontes. One account calls him the defender and the result a stalemate. The other says he had fortified Kadesh and that his own record claimed a Hittite victory, while the battle is now read as a draw. The life they share is the king who fought at Kadesh without an agreed win.',
    university: 'Muwatalli II was the Hittite king opposite Ramesses II at Kadesh in 1274 BCE. A battle narrative calls him the defender, places the fight on the Orontes near that stronghold, and leaves the outcome a stalemate after his troops were driven from the immediate field. Another narrative says he had strengthened the city, claimed the day for the Hittites, and still saw the battle judged a draw because the Egyptian king did not take Kadesh. The fortification and the failed capture are one account’s additions. The life is his command of the Hittites at Kadesh in 1274 BCE, in a battle neither king is granted outright.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const thutmoseMitanni: EraEvent = {
  id: 'thutmose_mitanni',
  date: '-1479',
  precision: 'year',
  title: 'Crossing the Euphrates',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Egypt', 'Mitanni'],
  figures: ['thutmose_iii'],
  note: 'One account places the eighth campaign in year 33 of the reign and spells the surprise crossing with boats hauled from Byblos. The other describes oxcarts for the crossing and counts prisoners taken on the eastern bank, but gives no regnal year. Both set his reign from 1479 BCE. The year kept here is 1479 BCE, the opening year both print. The year of the crossing is not shared.',
  mapNote: 'Carchemish lies on the Euphrates, where Thutmose III crossed to strike Mitanni.',
  levels: {
    primary: {
      cause: 'Thutmose III, king of Egypt, turned on Mitanni after he had taken Syrian cities.',
      what: 'He crossed the Euphrates and surprised the Mitannian king. The blow fell near Carchemish.',
      consequence: 'Egypt had reached Mitanni by the river. The northern power was not yet destroyed, but it had been struck at home.',
    },
    secondary: {
      cause: 'Thutmose III ruled Egypt after Syrian towns had fallen to his arms. One account puts his eighth campaign in year 33 of the reign, with Mitanni as the target beyond the Euphrates. The other says he made his most audacious move against the kingdom of Mitanni after Mitanni had grown stronger again. Year 33 is told in only one account, so no year of the crossing is stated. The cause they share is the decision to attack Mitanni across the Euphrates.',
      what: 'The army crossed the Euphrates and caught the Mitannian king unprepared. One account has boats carried overland from Byblos past Aleppo and Carchemish. The other describes carts for the crossing and a fight that left the king in precipitate flight and his harem and soldiers taken. The river, the surprise, and the flight are the shared course. The exact length of the haul by land is not in both.',
      consequence: 'Mitanni survived the raid but had been humiliated. One account adds that Thutmose went freely among its cities after the crossing. The other says the Mitannian king later raised a large army and that the Egyptians may have fought to a stalemate near Aleppo. Those later rounds are left aside. What both leave standing is an Egyptian crossing of the Euphrates and a surprise blow against Mitanni.',
    },
    university: {
      cause: 'Thutmose III opened a campaign aimed at Mitanni once Syria lay under Egyptian pressure. A royal biography names year 33 and treats Mitanni, a Hurrian kingdom with an Indo-Aryan elite, as the obvious target once Syrian cities had fallen, with the Euphrates still to be crossed. A life of the king calls the strike his most audacious move and says Mitanni had revived since Thutmose I had once surprised its army. The year of the crossing is not shared, because only the biography prints a regnal year. The cause in common is the march on Mitanni and the decision to cross the great river.',
      what: 'The Egyptians crossed the Euphrates and fell on Mitanni before its king could ready a defence. The biography says boats built at Byblos were hauled overland and that the Mitannian king was taken entirely by surprise after the crossing. The royal life has oxcarts carry the craft to the river and records precipitate flight, the capture of women of the court, and hundreds of soldiers taken on the eastern bank. Details of the haul and of the prisoners differ in fullness, yet both name the river, the surprise, and a Mitannian king who did not hold the field. The action they describe together is the Euphrates crossing and the raid into Mitanni.',
      consequence: 'The raid did not end Mitanni, but it showed that Egypt could strike north of the river. The biography follows Thutmose freely through Mitannian cities after the crossing. The royal life moves on to a later stand near Aleppo in the king’s thirty-fifth year, which only that life dates. Because that later year is not shared, it is not stated. What remains is a proven crossing at the Euphrates and a surprise attack on the Mitannian king, without a shared calendar year for the day.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Thutmose_III', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Thutmose-III', publisher: 'Britannica' },
  ],
};

export const kadeshTreaty1258: EraEvent = {
  id: 'kadesh_treaty_1258',
  date: '-1258',
  precision: 'year',
  title: 'Treaty of Kadesh',
  kind: 'treaty',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Hittites'],
  figures: ['ramesses_ii', 'hattusili_iii'],
  note: 'Both accounts date the treaty to 1258 BCE. One places it in the twenty-first year of Ramesses II’s reign. The other calls it the Treaty of Kadesh and treats it as the earliest international peace treaty known. Informal peace before the formal pact is told in only one narrative.',
  mapNote: 'Kadesh is the Syrian city whose stalemate in 1274 BCE led to this peace in 1258 BCE.',
  levels: {
    primary: {
      cause: 'Ramesses II of Egypt and Hattusili III of the Hittites ended fifteen years of tension after the battle at Kadesh.',
      what: 'They signed a peace treaty in 1258 BCE. Each king pledged not to attack the other’s country.',
      consequence: 'The treaty closed the border wars that had followed Kadesh. Egypt and the Hittites kept peace with one another.',
    },
    secondary: {
      cause: 'The battle at Kadesh in 1274 BCE had left Egypt and the Hittites without a clear victor. One account says Ramesses later made an informal peace while fighting on. The other follows Hattusili III, who took the Hittite throne after Muwatalli II and chose negotiation. The informal peace is told on one side only. The cause they share is the wish to stop the wars that continued after Kadesh.',
      what: 'A formal treaty was signed in 1258 BCE. One account dates it to the twenty-first year of Ramesses II’s reign. The other calls it the Treaty of Kadesh of 1258 BCE and treats it as the earliest international peace treaty known. Both name Ramesses and Hattusili. The text pledged mutual non-aggression. The shared act is the treaty of 1258 BCE after years of hostility.',
      consequence: 'Borderland fighting between Egypt and the Hittites ended for a generation. One account says the treaty was inscribed and calls it the earliest international peace treaty known to historians. The other says peaceful relations let both empires face other threats. Intermarriage between the courts is told in one account only and is left out. The result they share is a lasting peace in 1258 BCE between the two bronze powers.',
    },
    university: {
      cause: 'After the stalemate at Kadesh in 1274 BCE, neither Egypt under Ramesses II nor the Hittites under a new king, Hattusili III, could safely press the war. A battle narrative speaks of an informal peace while Egyptian troops were still campaigning in Syria, and of a later formal pact with Hattusili. A history of the age treats Hattusili’s accession after Muwatalli as the turning point toward negotiation. The informal peace is not named in both. The cause they share is the decision to end the hostilities that had followed Kadesh.',
      what: 'The kings fixed their quarrel in writing in 1258 BCE. The battle narrative dates the document to the twenty-first year of Ramesses II’s reign and says it concluded borderland conflicts. The longer history of Kadesh calls the agreement the Treaty of Kadesh of 1258 BCE and awards it pride of place as the world’s first peace treaty, quoting the mutual promise of Ramesses and Hattusili not to attack one another’s lands. Bronze spellings of the Hittite king differ, yet both name him beside Ramesses. The deed they record together is that treaty in 1258 BCE.',
      consequence: 'Egypt and the Hittite Empire kept peace with one another for decades. The battle narrative treats the clay and silver versions as an early international agreement. The history of Kadesh says the two powers then faced other enemies, including peoples north of the Hittite homeland. Royal marriages sealed in the treaty are described on one page only, so they are not stated as common fact. What both leave standing is the end of Egyptian–Hittite war in 1258 BCE through a written peace after Kadesh.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Kadesh', publisher: 'Wikipedia' },
    { url: 'https://www.worldhistory.org/article/78/the-battle-of-kadesh--the-first-peace-treaty/', publisher: 'World History Encyclopedia' },
  ],
};

export const suppiluliumaWashukanni: EraEvent = {
  id: 'suppiluliuma_washukanni',
  date: '-1344',
  precision: 'year',
  title: 'Sack of Washukanni',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Hittites', 'Mitanni'],
  figures: ['suppiluliuma_i', 'tushratta'],
  note: 'Both accounts name the sack of Washukanni, spelled Waššukanni on one page and Washukanni on the other, and say Tušratta fled. One places Suppiluliuma’s accession about 1350 BCE; the other about 1344 BCE. Neither prints one shared year for the sack. The year kept here is 1344 BCE, the accession date one account prints. The day of the sack is not shared.',
  mapNote: 'Washukanni was the Mitanni capital Suppiluliuma I sacked, though its mound is not fixed on the modern map.',
  levels: {
    primary: {
      cause: 'Suppiluliuma I, king of the Hittites, made war on Mitanni in Syria and Mesopotamia.',
      what: 'He captured and plundered Washukanni, the Mitanni capital. Tušratta fled rather than hold the city.',
      consequence: 'Mitanni’s capital fell to the Hittites. The kingdom no longer stood as the power it had been.',
    },
    secondary: {
      cause: 'Mitanni had been a rival to the Hittites in northern Syria. One account says Suppiluliuma prepared for years, then opened the Great Syrian War. The other places his reign at about 1344 BCE and treats him as the king who broke Mitanni’s strength. Reign dates differ slightly between the pages, so no opening year is stated in the account of the cause. The cause they share is Hittite war on Mitanni.',
      what: 'Washukanni was taken and plundered. One account spells the city Waššukanni and says Tušratta fled. The other says Suppiluliumas I sacked the Mitanni capital Washukanni and installed a new king in the ruins. The installed prince is named in only one account. Both describe the fall of the capital and the flight of Tušratta. No shared year for the sack is printed, so the day is not dated.',
      consequence: 'Mitanni passed under Hittite control. One account follows with a treaty installing Šattiwaza. The other moves on to later wars in the region. The treaty details are not in both. What remains is a sacked capital, a fugitive Mitannian king, and Hittite mastery of what had been Mitanni’s heart.',
    },
    university: {
      cause: 'The Hittite king Suppiluliuma I, whose accession one narrative places about 1350 BCE and another about 1344 BCE, chose to break Mitanni’s hold on Syria and northern Mesopotamia. A biography of the Hittites says he dominated the Middle East in the fourteenth century and opens his Syrian wars with the sack of Washukanni. A king-list article on Suppiluliuma has him capture and plunder the Mitannian capital after lengthy preparation. Because the accession years do not match, no opening year is adopted in the cause. The cause they share is deliberate Hittite war on Mitanni.',
      what: 'The Mitanni capital fell. One page says he captured and plundered Waššukanni and that Tušratta fled to rally elsewhere. The other says King Suppiluliumas I sacked Washukanni and installed Artatama II in what remained of the kingdom. The second king’s name and the exact installation are one-sided. Spelling shifts between Waššukanni and Washukanni, yet both mean the same capital. No shared calendar year for the sack appears, so no year is stated for the fighting. The action they agree on is the Hittite sack of that capital and the flight of Tušratta.',
      consequence: 'Mitanni ceased to be an independent great power. One account preserves a treaty between Suppiluliuma and a Hittite client king in the defeated land. The other sketches a Hittite empire at its peak under Suppiluliuma and his son, with Mitanni reduced. Those sequel treaties are not repeated in the same words. What both leave standing is a plundered Washukanni, a king in flight, and Hittite supremacy over Mitanni’s old domain, without a shared date for the day.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Suppiluliuma_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/hittite/', publisher: 'World History Encyclopedia' },
  ],
};

export const hattusiliIii: EraFigure = {
  id: 'hattusili_iii',
  name: 'Hattusili III',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'Both accounts pair him with Ramesses II at the Treaty of Kadesh in 1258 BCE. One says he succeeded Muwatalli II. The other treats his reign as the moment peace replaced further battle.',
  bio: {
    primary: 'Hattusili III was king of the Hittites. In 1258 BCE he signed a peace treaty with Ramesses II of Egypt after the wars that followed Kadesh.',
    secondary: 'Hattusili III ruled the Hittites and ended years of hostility with Egypt by signing the Treaty of Kadesh in 1258 BCE. One account says he took the throne after Muwatalli II. The other follows him as the king who chose peace over further battle. The life they share is that king and the treaty with Ramesses in 1258 BCE.',
    university: 'Hattusili III was the Hittite king who made peace with Ramesses II in 1258 BCE. A battle narrative names him as the new ruler who signed the formal treaty some fifteen years after the fight at Kadesh, in Ramesses’s twenty-first regnal year. A history of Kadesh treats his reign as the moment Egypt and the Hittites chose negotiation and calls the agreement the world’s first known peace treaty. Spellings of his name differ between Hittite and Egyptian copies, yet both accounts pair him with Ramesses at that date. The life is his kingship, the end of Egyptian–Hittite war, and the treaty of 1258 BCE.',
  },
  sources: kadeshTreaty1258.sources,
};

export const suppiluliumaI: EraFigure = {
  id: 'suppiluliuma_i',
  name: 'Suppiluliuma I',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'One writes Suppiluliuma and places his accession about 1350 BCE. The other writes Suppiluliumas and about 1344 BCE. Both name the sack of Washukanni and Tušratta’s flight.',
  bio: {
    primary: 'Suppiluliuma I was king of the Hittites. He captured and plundered Washukanni, the capital of Mitanni, and Tušratta fled.',
    secondary: 'Suppiluliuma I, spelled Suppiluliumas in one account, ruled the Hittites and made war on Mitanni. Both say he sacked Washukanni, the Mitanni capital, and that Tušratta fled. One adds a treaty with a client king afterward. The other opens a peak of Hittite power with that sack. The life they share is the king, the fallen capital, and the fugitive Mitannian ruler.',
    university: 'Suppiluliuma I is the Hittite king both narratives credit with the capture and plunder of Mitanni’s capital, called Waššukanni on one page and Washukanni on the other. A biography of the Hittites places his accession about 1344 BCE and treats the sack as the act that broke Mitanni’s independence. A king-list article on Suppiluliuma describes lengthy preparation, the Great Syrian War, and Tušratta’s flight when the city fell. Accession years and the name of the puppet king differ, so they are left in the note. The life is his war on Mitanni, the sack of Washukanni, and Tušratta’s flight, without a shared year for the day.',
  },
  sources: suppiluliumaWashukanni.sources,
};

export const tushratta: EraFigure = {
  id: 'tushratta',
  name: 'Tušratta',
  role: 'King of Mitanni',
  country: 'Mitanni',
  allegiance: 'Mitanni',
  note: 'Both accounts name him king of Mitanni when Suppiluliuma took Washukanni and say he fled. A shared year for the sack is not printed.',
  bio: {
    primary: 'Tušratta was king of Mitanni. When Suppiluliuma I sacked Washukanni, he fled rather than hold the capital.',
    secondary: 'Tušratta ruled Mitanni when the Hittites captured Washukanni. Both accounts say he fled when the city was plundered. One adds that he sought to rally elsewhere. The other mentions a puppet king installed by the Hittites without naming Tušratta’s fate beyond the flight. The life they share is the king who lost his capital and left the field.',
    university: 'Tušratta was the Mitannian king whom Suppiluliuma I drove from Washukanni when the Hittites captured and plundered the capital. One narrative spells the city Waššukanni and says he fled to rally support. Another says Suppiluliumas I sacked Washukanni and replaced Mitanni’s house with a client ruler. The client’s name is one-sided, and no calendar year for the sack is shared, so the day is not fixed. What both pages give him is kingship at the fall of Washukanni and flight when the Hittites took the city.',
  },
  sources: suppiluliumaWashukanni.sources,
};

const thutmoseMitanniPlace: EraLine = {
  id: 'thutmose_mitanni_place',
  name: 'Carchemish',
  from: '-1479',
  to: '-1479',
  domain: 'land',
  mover: 'Egypt',
  summary: 'Thutmose III crossed the Euphrates near Carchemish and surprised the king of Mitanni.',
  waypoints: [{ name: 'Carchemish', lat: 36.8294712, lng: 38.0153987 }],
  sources: thutmoseMitanni.sources,
};

const kadeshTreaty1258Place: EraLine = {
  id: 'kadesh_treaty_1258_place',
  name: 'Kadesh',
  from: '-1258',
  to: '-1258',
  domain: 'land',
  mover: 'Egypt',
  summary: 'In 1258 BCE Ramesses II and Hattusili III signed the Treaty of Kadesh, ending years of Egyptian–Hittite war.',
  waypoints: [{ name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 }],
  sources: kadeshTreaty1258.sources,
};

const hammurabiLarsaPlace: EraLine = {
  id: 'hammurabi_larsa_place',
  name: 'Babylon to Larsa',
  from: '-1763',
  to: '-1763',
  domain: 'land',
  mover: 'Babylon',
  summary:
    'In 1763 BCE Hammurabi, king of Babylon, moved against Rim-Sin and besieged Larsa, his last stronghold downstream, until the city fell.',
  waypoints: [
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
    { name: 'Larsa', lat: 31.2826492, lng: 45.8546285 },
  ],
  sources: hammurabiLarsa.sources,
};

const hammurabiMariPlace: EraLine = {
  id: 'hammurabi_mari_place',
  name: 'Babylon to Mari',
  from: '-1761',
  to: '-1761',
  domain: 'land',
  mover: 'Babylon',
  summary:
    'In 1761 BCE Hammurabi of Babylon went upstream along the Euphrates, captured Mari in Syria, and destroyed the city of his former ally Zimri-Lim.',
  waypoints: [
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
    { name: 'Mari', lat: 34.5501345, lng: 40.8884266 },
  ],
  sources: hammurabiMari.sources,
};

const mursiliBabylonMarch: EraLine = {
  id: 'mursili_babylon_march',
  name: 'Aleppo to Babylon',
  from: '-1595',
  to: '-1595',
  domain: 'land',
  mover: 'Hittites',
  summary: 'Mursili I took the war to Aleppo and in 1595 BCE sacked Babylon, ending Amorite rule in the Mesopotamian city.',
  waypoints: [
    { name: 'Aleppo', lat: 36.1992400, lng: 37.1637253 },
    { name: 'Babylon', lat: 32.5447132, lng: 44.4318143 },
  ],
  sources: mursiliBabylon.sources,
};

export const gazaMegiddoThutmose: EraLine = {
  id: 'gaza_megiddo_thutmose',
  name: 'Gaza to Megiddo',
  from: '-1479',
  to: '-1479',
  domain: 'land',
  mover: 'Egypt',
  summary:
    'Thutmose III brought his army north from Gaza, rested a day there, and crossed the Carmel range to surprise the enemy encamped at Megiddo.',
  waypoints: [
    { name: 'Gaza', lat: 31.5128679, lng: 34.4581358 },
    { name: 'Megiddo', lat: 32.5786915, lng: 35.1806937 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Megiddo_(15th_century_BC)', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2020/https://www.britannica.com/biography/Thutmose-III',
      publisher: 'Britannica',
    },
  ],
};

export const GAZA_MEGIDDO_THUTMOSE_LINKS: EraLink[] = [
  { lineId: 'gaza_megiddo_thutmose', eventId: 'megiddo_thutmose', at: 1 },
];

const perRamessesKadesh1274: EraLine = {
  id: 'per_ramesses_kadesh_1274',
  name: 'Per-Ramesses to Kadesh',
  from: '-1274',
  to: '-1274',
  domain: 'land',
  mover: 'Egypt',
  summary:
    'In 1274 BCE Ramesses II marched out of his capital Per-Ramesses, also written Pi-Ramesses, and took the army north to Kadesh in Syria, where he and Muwatalli II fought without either winning a clear victory.',
  waypoints: [
    { name: 'Per-Ramesses', lat: 30.8032835, lng: 31.8384171 },
    { name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 },
  ],
  sources: kadesh1274.sources,
};

export const israelStele1208: EraEvent = {
  id: 'israel_stele_1208',
  date: '-1208',
  precision: 'year',
  title: 'Merneptah’s stele claims Canaan',
  kind: 'battle',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Egypt', 'Canaan'],
  figures: [],
  note: 'One account dates the war in Canaan to the king’s fifth year, printed 1208 BCE; the other places it only early in a reign begun about 1213 BCE and prints no year for it. The year is therefore one account’s convention, kept here with the shared reign 1213–1203 BCE as the anchor. The Libyan invasion of a later year belongs to another passage of the reign.',
  mapNote: 'Gezer, one of the Canaan towns named on the victory inscription, midway between Jerusalem and the coast, where the pharaoh’s troops claimed a rising put down.',
  levels: {
    primary: {
      cause: 'Early in the reign of Merneptah, several towns in Palestine rose in revolt against Egyptian rule.',
      what: 'His troops put down the rising at Ashkelon, Gezer, and Yenoam, and a great victory inscription celebrated the campaign as far as Israel.',
      consequence: 'The stone carries the earliest known mention of Israel among the peoples the pharaoh claimed to have defeated.',
    },
    secondary: {
      cause: 'Merneptah took the throne of Egypt about 1213 BCE, and early in his reign his troops had to suppress a revolt in Palestine by the cities of Ashkelon, Gezer, and Yenoam. One account dates this war in Canaan to his fifth year, printed as 1208 BCE; the other places it only early in a reign begun about 1213. The towns named as the towns that rose are the same in both tellings, and both keep the pharaoh’s claim that the fighting reached Israel.',
      what: 'The stele itself, called the Israel Stele or the Victory Stele of Merneptah, is an inscription by the pharaoh who reigned from 1213 to 1203 BCE. Its closing lines recount the Canaan campaign and name Asqaluna, Gezer, Yanoam and Israel among the places he defeated and destroyed; the parallel account writes the same towns as Ashkelon, Gezer, and Yenoam. The year 1208 belongs to one account alone, so the shared story keeps the reign and the towns, and the date stands as about 1208 with that spread in view.',
      consequence: 'The inscription carries the earliest-known reference to Israel, which Merneptah counted among the peoples that he defeated, and one modern site note still repeats it: Gezer is mentioned in the victory stele of Merneptah, dating from the end of the 13th century BCE. The Libyan invasion that followed in a later year belongs to another passage of the reign.',
    },
    university: {
      cause: 'Scholars read the monument and the reign together from two directions. A full life of the king says his troops had to put down an uprising in Palestine at the start of his rule, naming the cities Ashkelon, Gezer, and Yenoam, while a separate article on the stone itself assigns the fighting in Canaan to year 5 of the reign, printed 1208 BCE. The biographical account gives no such year, anchoring events instead to an accession about 1213 and a death about 1203. What both fix in common are the same three towns and the pharaoh’s own claim of a stroke against a people called Israel.',
      what: 'The object is a victory inscription of the nineteenth dynasty, known from its closing phrase as the Israel Stele. Its last two lines boast a campaign in Canaan, with Asqaluna, Gezer, Yanoam and Israel said to be defeated and destroyed; the biography spells the first and third of those places Ashkelon and Yenoam, matching the same trio city for city. Since one source alone prints the regnal year and its modern equivalent, the date kept here is 1208 BCE as a scholarly convention, with the reign 1213–1203 BCE as the shared anchor rather than a false agreement on a single number.',
      consequence: 'The text matters less for what it destroyed than for what it named: it contains the earliest-known reference to Israel, a people set among the defeated, and a modern notice of the excavation mound repeats that Gezer is mentioned in the victory stele of Merneptah, dating from the end of the 13th century BCE. Later quarrels with the Libu and the Sea Peoples, and the fate of the Canaan towns in the next century, stand outside this stone and are left to their own days.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Merneptah_stele', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Gezer', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Merneptah', publisher: 'Encyclopaedia Britannica' },
  ],
};

const israelStele1208Place: EraLine = {
  id: 'israel_stele_1208_place',
  name: 'Gezer',
  from: '-1208',
  to: '-1208',
  domain: 'land',
  mover: 'Egypt',
  summary: 'A revolt at Ashkelon, Gezer, and Yenoam was put down by Merneptah’s troops, as his victory inscription boasts.',
  waypoints: [{ name: 'Gezer', lat: 31.8597202, lng: 34.9224968 }],
  sources: israelStele1208.sources,
};

export const idrimiAlalakh: EraEvent = {
  id: 'idrimi_alalakh',
  date: '-1450',
  precision: 'year',
  title: 'Idrimi takes the throne of Alalakh',
  kind: 'succession',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Alalakh', 'Kizzuwatna'],
  figures: [],
  note: 'One account gives a reign of c. 1490–1465 BC, or around 1450 BC; the other records thirty years of rule closing with a death about 1450 BCE. The calendars do not agree, so the shared claim kept is a thirty-year kingship at Alalakh in the fifteenth century, and the year 1450 marks the point both texts touch.',
  mapNote: 'Alalakh, the border town at modern Tell Atchana in the Amuk plain, where the exiled prince seized the throne and ruled for thirty years.',
  levels: {
    primary: {
      cause: 'A young prince of the royal house of Aleppo lost his throne and spent years in exile among the Habiru in Canaan.',
      what: 'Idrimi won the city of Alalakh by sea, made himself its king, and held it for about thirty years in the fifteenth century BCE.',
      consequence: 'His inscribed statue, dug up at Tell Atchana, tells the tale, and later treaties still name him ruler of Alalakh.',
    },
    secondary: {
      cause: 'Alalakh sat on a border and was raided often, yet it was always rebuilt, a rich centre waiting for a strong hand. Into that opening stepped Idrimi, a prince of the house of Aleppo who had gone into exile with the Habiru in Canaan, waiting seven years for a chance to take back what he had lost.',
      what: 'One account calls him king of Alalakh with a reign written c. 1490–1465 BC, or around 1450 BC, and says he is known mainly from an inscription on his statue found at Alalakh by Leonard Woolley in 1939. The other, writing of the town itself, finds in a towered palace the record of several successive rulers, one of whom, Idrimi, ruled for 30 years and probably died about 1450 BCE. The reign lengths match; the two calendars of his days do not, so the shared point is the thirty-year rule, not a fixed accession year.',
      consequence: 'Alalakh kept its place as a border town under its new house, and its name outlived it in documents: a fugitive slave treaty between Idrimi of Alalakh, now Tell Atchana, and Pillia of Kizzuwatna, now Cilicia, survives beside the statue. The mound’s later burning at the hands of the Sea Peoples falls to the century after his death.',
    },
    university: {
      cause: 'Two bodies of evidence meet on one mound in the Amuk plain. The statue inscription recovered in 1939 dictates a life story: dispossession, seven years with the Habiru of Canaan, then a sea-borne seizure of the town and its throne. The dig report of the settlement speaks more dryly, of a towered palace passed among successive masters, of a place repeatedly plundered for its border situation and rebuilt each time. Neither text is the other’s copy, and the reconstruction of the early fifteenth century behind them differs from school to school.',
      what: 'The chronology shows the fault line. One tradition places the reign around 1490 to 1465 BC, a second reading inside the same article gives roughly 1450, and the town’s encyclopedia entry records thirty years of rule closing with a death about 1450 BCE. A long reign with a late start and a short reign with an early start both fit those words, so the common claim kept here is a thirty-year kingship seated at Alalakh in the fifteenth century, anchored by a statue that names itself.',
      consequence: 'The afterlife of his house is documentary. His people’s treaties travelled, as the fugitive slave treaty with Pillia of Kizzuwatna shows, pairing Alalakh with its modern mound Tell Atchana, and the town held its wealth through raiding seasons long after his death, until the Sea Peoples destroyed it shortly after 1200 BCE. That final fire and the empty centuries that follow in the stratigraphy belong to a different chapter.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Idrimi', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Alalakh', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Alalakh', publisher: 'Encyclopaedia Britannica' },
  ],
};

const idrimiAlalakhPlace: EraLine = {
  id: 'idrimi_alalakh_place',
  name: 'Alalakh',
  from: '-1450',
  to: '-1450',
  domain: 'land',
  mover: 'Alalakh',
  summary: 'Idrimi, an exile of the house of Aleppo, seized Alalakh and ruled the border town for thirty years.',
  waypoints: [{ name: 'Alalakh', lat: 36.2383691, lng: 36.3835542 }],
  sources: idrimiAlalakh.sources,
};

export const saushtatarAshur: EraEvent = {
  id: 'saushtatar_ashur',
  date: '-1450',
  precision: 'year',
  title: 'Mitanni sacks the capital at Assur',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Mitanni', 'Assyria'],
  figures: [],
  note: 'The longer account closes his reign about 1450 BC and opens it about 1465 BC; the other opens it about 1500 BC and reports the plunder as something he is said to have done. Nuzi, the march beyond the Euphrates, and the rivalry with Thutmose III appear on one side only, so the claim both keep is the sack and looting of the Assyrian capital, placed here in the closing years of a reign both end about 1450 BC.',
  mapNote: 'Both accounts name the same capital that Shaushtatar sacked and plundered.',
  levels: {
    primary: {
      cause:
        'The kingdom of Mitanni had grown strong in northern Mesopotamia, while the Assyrians were rebuilding their city around the old capital of Assur.',
      what: 'A king named Shaushtatar marched into Assyria, took the city of Assur, and sacked and looted it, stripping the royal palace there.',
      consequence:
        'Assyria came under the rule of Mitanni for a time, and the kingdom now reached the Euphrates and the states of northern Syria.',
    },
    secondary: {
      cause:
        'Mitanni had spent its early years competing with Egypt for control of Syria, and the campaigns of the Egyptian king Thutmose III kept that rivalry close. When Egyptian pressure eased and the frontier settled, the kingdom no longer needed all of its strength in the west. Its king could turn toward the east, where Assyria was rebuilding itself around Assur on the Tigris, the seat of its kings.',
      what:
        'The king is written as Shaushtatar or, in the other spelling, Saustatar, and one account calls him the most outstanding ruler of his line. He invaded Assyria and sacked and looted its capital, an act the shorter account reduces to the plunder of the Assyrian palace at Ashur. After Assur he is credited with the capture of Nuzi in the east, and then he led his army west across the Euphrates, gathering the northern Syrian states beneath his authority as far as the Mediterranean shore.',
      consequence:
        'Assyria passed under Mitannian overlordship and stayed there for a generation, its kings content for now to rule their city beneath a farther throne. The realm that emerged reached from the Zagros foothills in the east to the Mediterranean in the west, so its frontier now touched the territory Egypt claimed in Syria. That shared border set the terms of the letters great kings later exchanged, and it gave the house of its king a name in the records of its neighbours.',
    },
    university: {
      cause:
        'A Hurrian-speaking ruling class organised around the Khabur river basin built Mitanni into a Mesopotamian power during the fifteenth century BC. Its early foreign policy was fixed by competition with Egypt for the allegiance of the Syrian cities, and the campaigns of Thutmose III carried Egyptian arms as far as the Euphrates. That rivalry bound the two states in a long stalemate, and only when the frontier settled could Mitanni employ its strength in another direction, toward the older polities of the Tigris and the Zagros piedmont, including the city of Assur, whose rulers had lately recovered a measure of independence.',
      what:
        'The king is attested as Šauštatar, Shaushtatar and Saustatar, and one account dates his reign from about 1500 BC while the other places it between about 1465 and 1450 BC. Both agree on the act itself: he invaded Assyria, sacked and looted its capital, and stripped its palace, a plunder the briefer account reports as hearsay. Tablets found at Alalakh name him alongside Niqmepa of Mukish, and a royal seal of his survives. To the sack of Assur the longer account adds Nuzi in the east and a westward march beyond the Euphrates that brought the northern Syrian states under Mitannian authority as far as the coast.',
      consequence:
        'Assyria accepted Mitannian overlordship and remained within that orbit for a generation, its rulers continuing to build at Assur while acknowledging a farther authority. The settlement of the western frontier produced a kingdom running from the Zagros foothills to the Mediterranean, and that shared border with Egypt in Syria became the ground of the diplomatic correspondence later recovered at Tell el-Amarna, where the kings of Mitanni appear as equals of the pharaohs. A Hittite king would end the state a century later by sacking its capital, but the plunder of Assur stayed the deed by which this line was remembered.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Saushtatar', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Mitanni',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const saushtatarAshurPlace: EraLine = {
  id: 'saushtatar_ashur_place',
  name: 'Ashur',
  from: '-1450',
  to: '-1450',
  domain: 'land',
  mover: 'Mitanni',
  summary:
    'The armies of Mitanni took Assyria’s old capital and looted the palace there.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: saushtatarAshur.sources,
};

export const shalmaneserMitanni: EraEvent = {
  id: 'shalmaneser_mitanni',
  date: '-1273',
  precision: 'year',
  title: 'Shalmaneser I ends the kingdom of Mitanni',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Assyria', 'Mitanni'],
  figures: [],
  note: 'The campaign is dated by regnal year, not by a printed year, so the card sits near the accession of Shalmaneser I; one account holds the reign to about 1274 to about 1245 BC, the other prints 1273 to 1244 BC and then a second scheme of 1265 to 1235 BC, and the spread is not resolved. Only the longer account names Shattuara, the Hittite and Ahlamu allies, the frontier at Carchemish and the deportations; the shorter one prints an office span, a floruit and the founding of Calah, and says nothing about Mitanni. The shorter account’s Mitanni sheet assigns the capture of the territory to Adad-nirari I and to Shalmaneser I in turn, which is a different arrangement of the same two reigns.',
  mapNote: 'Assyrian ground at Ashur, where the annals recording this campaign were found and where the dust of a destroyed fortress was said to have been deposited. Arinnu cannot be pinned and Carchemish is named by one account only, so nothing is drawn between them.',
  levels: {
    primary: {
      cause: 'The kingdom of Mitanni had been weakened by its own succession quarrels, and its neighbour Assyria had grown strong enough to settle the account under a new king.',
      what: 'In his second year the Assyrian king Shalmaneser I defeated Shattuara, king of Hanilgalbat, with Hittite and Ahlamu allies present, and folded what was left of Mitanni into an Assyrian province.',
      consequence: 'Mitanni stopped existing as a kingdom, and the land east of the Euphrates became Assyrian ground, held by Assyrian kings for the rest of the bronze age.',
    },
    secondary: {
      cause: 'Mitanni had come apart through dynastic struggle, and Assyria had spent decades pulling free of it. The longer account prints a king who in his first year took eight countries in north-western Anatolia and destroyed a fortress whose dust he had carried home; in his second he met the king of Hanilgalbat in the field with Hittite and Ahlamu allies beside him.',
      what: 'The defeat of Shattuara is dated inside the reign rather than by a year of the Common Era, being the second year of Shalmaneser I. The longer account then says the remains of the Mitanni kingdom were incorporated as part of one of the Assyrian provinces, and that he claimed the country from Taidu to Irridu and as far as Carchemish on the Euphrates. The shorter account gives a reign at Assyria, the founding of Calah, and a flourished span, but names none of these towns.',
      consequence: 'The result was the end of Mitanni as a polity and its replacement by Assyrian government in the same ground. The longer account keeps deportations, blinding, palaces at Assur, Nineveh and Arbela, the refounding of the world-temple at Assur, and the new city of Calhu. The shorter one prints Calah as his foundation and a reign held to run from about 1274 to about 1245 BC.',
    },
    university: {
      cause: 'The evidence is asymmetric in a way worth naming. The longer account works from annals found at Assur, so its chronology is relative, an ordering of regnal years, and it is the only side that narrates the campaign at all. The shorter side supplies only reference apparatus, a reign office dates and a floruit, and an alternate name. A date for the fall of Mitanni therefore cannot be printed from the shared material; it can only be bounded by the accession, which the two sides give as about 1274 and about 1273 BC and which a second scheme inside the longer account moves by roughly a decade.',
      what: 'Two source-critical problems sit under the sentence that Mitanni ended. First, the campaign is known from one side, so its extent, the eight countries, the allies, the claimed frontier at Carchemish, rest on a single textual tradition read through one modern edition. Second, the shorter side’s facts are not narrative facts: an office span and a floruit come from an editorial box, and the floruit given is far wider than the reign. The reader should see that a claim about territory, taken from royal annals, and a claim about dates, taken from a reference box, are different kinds of assertion, and that the two accounts do not overlap on the campaign itself.',
      consequence: 'The episode is used in two literatures. Assyriologists cite these annals for the relative chronology of the Middle Assyrian kings and for the practice of deportation, the longer account being among the earliest witnesses to a king claiming captives and resettling them. Historians of the bronze age collapse read the same lines as the disappearance of a Hurrian state from the political map, which matters because the kingdoms that meet at Kadesh a generation later are the ones that filled that space. Both uses depend on a text, not on a shared record, and the site of the Mitanni capital remains unidentified, so the map carries the Assyrian ground and nothing further.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Shalmaneser_I', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Shalmaneser-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const shalmaneserMitanniPlace: EraLine = {
  id: 'shalmaneser_mitanni_place',
  name: 'Ashur',
  from: '-1273',
  to: '-1273',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Shalmaneser I defeated the last king of Hanilgalbat and folded the remains of Mitanni into an Assyrian province.',
  waypoints: [{ name: 'Ashur', lat: 35.4548366, lng: 43.2607784 }],
  sources: shalmaneserMitanni.sources,
};

export const shamshiAdadMari: EraEvent = {
  id: 'shamshi_adad_mari',
  date: '-1796',
  precision: 'year',
  title: 'Mari falls to Shamshi-Adad I of Ekallatum',
  kind: 'invasion',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Mari', 'Assyria'],
  figures: ['zimri_lim'],
  note: "The two accounts date this reign differently and neither dates the occupation beyond an approximation. Wikipedia prints a reign of c. 1809 to c. 1776 BC and puts the seizure of Mari at around 1796 BC; Encyclopaedia Britannica gives c. 1813 to c. 1781 BC. The order of the opening years comes from the Mari Eponyms Chronicle, whose notice under 1790 BC records the seizure of Shuprum, a caravan station whose identification is not settled. The year-name evidence gives no fixed year for the march on Mari, so the card keeps the century’s approximation rather than choosing between the two reign lengths. His own title at Assur, governor rather than king, is taken from building inscriptions found near the temple there.",
  mapNote: "The point sits at Mari, named in the same order with Ekallatum by both accounts as a city where his sons were made viceroys; Ekallatum has no accepted mound to fix, so nothing is drawn north-west of the river.",
  levels: {
    primary: {
      cause: "Mari sat on the caravan road between Anatolia and Mesopotamia, and Shamshi-Adad of Ekallatum wanted it. Its own king was murdered and his heir ran away.",
      what: "He moved in around 1796 BCE and took the city without annexing it. He put his second son Yasmah-Adad on the throne there, and his eldest son Ishme-Dagan at Ekallatum.",
      consequence: "A foreigner had built a wide kingdom up the Euphrates. His sons ruled two of its cities, and his grandson lost Mari within a generation.",
    },
    secondary: {
      cause: "Yahdun-Lim of Mari had quarrelled with the new power in Assyria, and around 1798 BC he was murdered by his own servants, possibly on Shamshi-Adad’s orders. His heir Zimri-Lim was driven out to Yamhad, and the city stood divided in the confusion that followed. For Shamshi-Adad, who had inherited a throne at Ekallatum and was no Assyrian by origin, Mari was the prize that turned a march-kingdom into a state, for it held the caravan road running from Anatolia down to Babylonia.",
      what: "He occupied the city around 1796 BC and left a king in it. His second son Yasmah-Adad took the throne at Mari and his eldest son Ishme-Dagan took Ekallatum, while he himself kept the title of governor at Assur, a city he never claimed as king. This was family rule stretched along the Euphrates and held together by letters, since most of what survives of the kingdom was found in the archives of that very palace at Mari.",
      consequence: "The kingdom of Upper Mesopotamia ended up bordering Hammurabi’s Babylonia, and it came apart as soon as its founder died. Mari broke away, Babylon took it in turn, and the dynasty was finished. The letters buried in the palace gave the reign its detail, while bricks inside the temple at Assur still call its founder the builder of that temple.",
    },
    university: {
      cause: "The accounts disagree before they say anything at all. Wikipedia dates the reign from about 1809 to about 1776 BC, Encyclopaedia Britannica from about 1813 to about 1781 BC, and the Mari Eponyms Chronicle is the only ground for the order of the opening years, its list of officials carrying a notice under 1790 BC in which Shuprum was seized. The occupation of Mari at about 1796 BC is one chronology’s reading of those lists. The man himself was Amorite by name, had been driven into exile at Babylon, and took the throne of Assyria as a foreigner.",
      what: "The seizure of Mari is the act both accounts print in the same order, Ekallatum named first and Mari second as the two cities where he established sons as viceroys. Yasmah-Adad’s correspondence shows a young king with no army of his own, steered by his father’s advisers, and Ishme-Dagan’s letters show the same dependence from Ekallatum. Assur ranked third in weight, where he styled himself governor rather than king, and the seat he kept for himself, Ubato-Enlil, has not been located with certainty.",
      consequence: "Since the state was a family arrangement rather than a bureaucracy, it perished with the family’s capacity for it. Mari seceded, Babylon absorbed the middle Euphrates, and later year-names record the final demolition of the wall. What remains is unusually rich for so short a dominion: tablets from the palace give the administration in its own words, and bricks at Assur carry a building inscription written in the religious register of that older city.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Shamshi-Adad_I", publisher: "Wikipedia" },
    { url: "https://www.britannica.com/biography/Shamshi-Adad-I", publisher: "Encyclopaedia Britannica" },
  ],
};

const shamshiAdadMariPlace: EraLine = {
  id: 'shamshi_adad_mari_place',
  name: 'Shamshi-Adad I takes Mari',
  from: '-1796',
  to: '-1796',
  domain: 'land',
  mover: 'Assyria',
  summary: "Around 1796 BC Shamshi-Adad I occupied Mari and set his son Yasmah-Adad on its throne, having already placed Ishme-Dagan at Ekallatum.",
  waypoints: [{ name: 'Mari', lat: 34.5501345, lng: 40.8884266 }],
  sources: shamshiAdadMari.sources,
};

export const ahmoseHyksos: EraEvent = {
  id: 'ahmose_hyksos',
  date: '-1530',
  precision: 'year',
  title: 'Ahmose I takes Avaris and ends Hyksos rule',
  kind: 'siege',
  fronts: ['africa', 'anatolia_and_levant'],
  countries: ['Egypt', 'Hyksos'],
  figures: [],
  note: "The closing year of Hyksos rule is disputed and the card keeps an approximation. Wikipedia gives the rulers as c. 1640-1532 BC on Bietak, c. 1639-1521 BC on Schneider, c. 1630-1530 BC on Stiebing and c. 1663-1540 BC on Ryholt, and elsewhere closes their fifteenth dynasty at 1535 BC. The same article puts the conquest in year 18 of Ahmose’s reign on one reckoning, says he would have taken Avaris by his 18th or 19th year at the latest, and treats a quarry graffito at Tura dated to regnal year 22 as the ceiling. Encyclopaedia Britannica dates his reign from c. 1539 BC and assigns no year to either siege. Excavation at the mound of Avaris has found no widespread destruction, and Manetho as preserved in Josephus reports the Asiatics leaving by agreement, so the capture may have been an abandonment.",
  mapNote: "The line runs from Avaris in the eastern delta, on the mound catalogued as Avaris/Ramesses near Fakous, to Tel Sharuhen in the northern Negev, where the pursuing army sat down for three years.",
  levels: {
    primary: {
      cause: "Egyptian kings at Thebes had lost the delta to Asiatic rulers based at Avaris, and a rebellion further south had to be settled before the north could be attacked.",
      what: "Ahmose I took Avaris by water and by land siege, drove the Hyksos into Palestine, and ended the war with a three-year siege of their stronghold Sharuhen near Gaza.",
      consequence: "No Asiatic ruler held Egyptian ground again, and the victorious king turned his armies towards Syria and the gold lands of Nubia.",
    },
    secondary: {
      cause: "For some decades the Nile delta had paid its dues to rulers of West Asian origin who held their capital at Avaris, while Theban kings kept Upper Egypt. Ahmose’s predecessor Kamose had already raided the delta and boasted of burning Nefrusy, but he died soon after, and the new king had to put down a rising in the south before the delta could be invested in earnest.",
      what: "A flotilla came up a distributary of the delta and a land blockade followed, and a soldier’s first-person record tells of fighting south of the town and of prisoners taken on the water side. One southern rising interrupted the operation, and the king hastened upriver to settle it. Returning, he captured Avaris and followed the enemy to Sharuhen, which surrendered after three years.",
      consequence: "The eighteenth dynasty now had a secure heartland and an army hardened by a long war. Campaigns pushed north into Syria and south into Nubia, where gold mines opened to Egyptian control and building at Karnak began. Traditions that the Asiatics left under terms were repeated by later writers, and a frontier in Palestine was maintained thereafter.",
    },
    university: {
      cause: "During the Second Intermediate Period the delta and much of Middle Egypt answered to rulers of West Asian origin, the Fifteenth Dynasty, whose capital at Avaris commanded the eastern distributaries and the road into Palestine. Theban kings of the Seventeenth Dynasty held Upper Egypt and seem to have acknowledged the north in some degree. Kamose attacked the delta and boastfully recorded the sack of Nefrusy, but died soon after, and the war passed to a young king whose mother Ahhotep held Thebes while a rebellion further south delayed the final blow.",
      what: "Ahmose combined arms in a way later Egyptians remembered. A flotilla moved up a distributary to Avaris while a land siege closed the inland side, and a soldier of the age, Ahmose son of Ebana, recorded fighting south of the town and prisoners taken on the water side. A rising in Upper Egypt and pressure from Kerma in the south interrupted the operation; the king returned, the city fell and was despoiled. Survivors withdrew to Sharuhen in southern Palestine, invested for three years, after which no Asiatic prince held Egyptian soil.",
      consequence: "Expulsion became the founding memory of the eighteenth dynasty. Armies pushed into Syria, where later pharaohs reached the Euphrates, and into Nubia as far as Kerma, so that both frontiers were held thereafter by fortresses and appointed officials rather than by tolerated chiefs. Gold from the south paid for temples at Karnak and for tombs in the valley. Egyptian writing kept the Hyksos as a cautionary tale, and Manetho, as quoted by Josephus, preserved a tradition that the Asiatics departed by agreement.",
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Ahmose_I', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Hyksos', publisher: 'Wikipedia' },
    { url: 'https://www.britannica.com/biography/Ahmose-I', publisher: 'Encyclopaedia Britannica' },
  ],
};

const ahmoseHyksosMarch: EraLine = {
  id: 'ahmose_hyksos_march',
  name: 'Avaris to Sharuhen',
  from: '-1530',
  to: '-1530',
  domain: 'land',
  mover: 'Egypt',
  summary: "Ahmose I took the Hyksos capital Avaris in the eastern delta and then pursued its survivors to Sharuhen in Palestine, which fell after a three-year siege.",
  waypoints: [
    { name: 'Avaris', lat: 30.7860137, lng: 31.8228480 },
    { name: 'Sharuhen', lat: 31.2820577, lng: 34.4820813 },
  ],
  sources: ahmoseHyksos.sources,
};

export const suppiluliumaKarkemish: EraEvent = {
  id: 'suppiluliuma_karkemish',
  date: '-1327',
  precision: 'year',
  title: 'Carchemish falls to Suppiluliuma I',
  kind: 'siege',
  fronts: ['anatolia_and_levant', 'asia'],
  countries: ['Hittites', 'Mitanni'],
  figures: ['suppiluliuma_i'],
  note: 'The absolute year is not agreed. One account prints 1327 BC for the siege, the city’s own page hesitates between 1321 BC and the fourteenth century, and the other account gives no year for the capture at all, so the century is the shared claim.',
  mapNote: 'Carchemish is the place both accounts fix for the change of rule: a son of Suppiluliuma replaced the Mitannian line on its throne. Only the city itself is secured across both accounts; the sequence of the surrounding Syrian towns is not, so the mark sits on the crossing city alone.',
  levels: {
    primary: {
      cause:
        'The Hittite king Suppiluliuma wanted to break the Mitanni kingdom, which had grown rich by ruling the trade cities along the Euphrates river.',
      what: 'His army surrounded the rich trading city of Carchemish. The siege lasted a long time, and when the city fell, Suppiluliuma put his own son on its throne as his governor.',
      consequence:
        'Mitanni power west of the Euphrates was finished. Carchemish became a Hittite base, and under Suppiluliuma’s sons it grew rich and powerful for centuries afterwards.',
    },
    secondary: {
      cause:
        'In the 14th century BC the Hittite king Suppiluliuma I attacked the Mitanni empire to win the wealthy towns of northern Syria. Carchemish guarded one of the few crossings of the Euphrates, so whoever held it controlled the caravan roads linking Anatolia, Mesopotamia and Egypt, and Mitanni had ruled the city for generations.',
      what:
        'After subduing Aleppo and winning over the smaller kingdoms that had obeyed Mitanni, Suppiluliuma turned on Carchemish itself. The Mitanni article on Wikipedia dates the capture to 1327 BC after a long siege, while Britannica gives no year for it, calling the king a ruler who flourished in the 14th century BC. Suppiluliuma installed his son Piyassili, named Sarri-Kushu in local usage, as vassal king, and turned the city into a Hittite guard-post facing Assyria, Mitanni and Egypt.',
      consequence:
        'Mitanni rule west of the Euphrates ended at Carchemish. A Hittite prince now sat on its throne and managed the Syrian vassals for the great king, and even a rump Mitanni buffer state under Mattiwaza could not undo that change. Long afterwards, when the Hittite empire fell, Carchemish survived as a Neo-Hittite capital still ruled by the house of Suppiluliuma until the Assyrian king Sargon II annexed it in 717 BC.',
    },
    university: {
      cause:
        'The conquest of Carchemish capped Suppiluliuma I’s strategy of collapsing Mitannian suzerainty in northern Syria by detaching its tributary ring—Aleppo, Mukish, Niya, Qatna and Nuhasse—before investing the strongpoint that kept the Euphrates crossing open, the city the cuneiform sources call Karkamisha. Its tolls, grain and metal traffic had sustained Mitannian power west of the river, and its loss left the rump of the empire dependent on Hatti.',
      what:
        'The chronology is contested because absolute dating diverges: the Mitanni article on Wikipedia fixes the fall of Carchemish after a siege to 1327 BC, the article on the city itself hesitates between a 1321 BC foundation of the viceroyalty and a cautious fourteenth-century dating tied to the end of Tutankhamun’s reign, while Encyclopaedia Britannica offers no year for the capture, bracketing the king’s floruit as c. 1400 to 1301 BC and the sack of Wassukkani under Tushratta, whose death it prints c. 1360 BC. Because the siege reportedly spanned years and overlapped the Amarna correspondence, every single-year claim is an inference; the shared datum is the century, not the year.',
      consequence:
        'Whatever the exact year, the capture restructured the Late Bronze Age Levant: a Hittite viceroy at Carchemish superseded the Mitannian vassal ring west of the Euphrates, projected Hittite power towards Assyria, and managed the Syrian kingdoms for the great king. The settlement proved more durable than the empire itself—when Hattusa fell, the house of Suppiluliuma survived at Carchemish as a Neo-Hittite dynasty into the seventh century BC, until Sargon II absorbed it in 717 BC. Politically certain, the event is datable only by synchronism, and its chronology remains open.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mitanni', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Suppiluliuma_I', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/20261106052827/https://www.britannica.com/biography/Suppiluliumas-I', publisher: 'Encyclopaedia Britannica' },
    { url: 'https://web.archive.org/web/20261026114026/https://www.britannica.com/place/Carchemish', publisher: 'Encyclopaedia Britannica' },
  ],
};

const suppiluliumaKarkemishPlace: EraLine = {
  id: 'suppiluliuma_karkemish_place',
  name: 'Carchemish',
  from: '-1327',
  to: '-1327',
  domain: 'land',
  mover: 'Hittites',
  summary:
    'The Hittite king took the Euphrates crossing after a siege and set his son on its throne.',
  waypoints: [{ name: 'Carchemish', lat: 36.8294712, lng: 38.0153987 }],
  sources: suppiluliumaKarkemish.sources,
};

export const hatshepsutPuntExpedition: EraEvent = {
  id: 'hatshepsut_punt_expedition',
  date: '-1470',
  precision: 'year',
  title: 'Hatshepsut sends her fleet to Punt',
  kind: 'diplomacy',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: [],
  note: 'The sailing is dated by regnal year, not by a year the sources print. One account puts the mission in her ninth regnal year and renders that year as about 1471 BC; the other fixes her sole reign at 1473 to 1458 BC and gives no year for the voyage at all, so the card keeps the conventional round circa. Both families agree on the cargo and on the return, one naming thirty-one living myrrh trees and the other listing gold, ebony, skins, baboons and rooted trees planted at Dayr al-Bahr, which is the same temple terrace. The destination is left off the map on purpose: the two accounts will not agree where Punt was, and the longer one records the debate openly.',
  mapNote: 'Neither source fixes the far shore of the voyage. One prints that Punt’s exact location is debated by historians; the other places it loosely on the East African coast beyond the southern end of the Red Sea, so nothing is drawn on the map.',
  levels: {
    primary: {
      cause: 'Queen Hatshepsut wanted the sweet-smelling incense and myrrh that Egypt’s temples burned, and both grew in a faraway place called Punt, so she sent ships to trade for them.',
      what: 'Around 1470 BC her fleet crossed the sea to Punt and came home heavy with frankincense, myrrh and small myrrh trees, their roots bundled so the trees stayed alive.',
      consequence: 'Her gardeners planted the little trees near her temple, and carvers set the whole voyage on the temple walls, so visitors could watch her sailors unload the wonders of Punt.',
    },
    secondary: {
      cause: 'Egypt’s temples burned precious resins that grew nowhere near the Nile, and Hatshepsut, who ruled as pharaoh in her own right from around 1479 BC, chose commerce over conquest. She fitted out a seaborne mission to Punt, a distant land praised in Egyptian songs and prized for its fragrant trees.',
      what: 'The fleet sailed in her ninth regnal year, one account dating that year to about 1471 BC while another dates her reign broadly without naming a year for the voyage. The ships came back with gold, ebony, animal skins, baboons, worked myrrh and thirty-one living myrrh trees, which took root in the terraced gardens of her temple at Deir el-Bahari.',
      consequence: 'The voyage fed the incense tables of the temples, opened a rich Red Sea trade and advertised a queenship built on exchange rather than arms. Its carved reliefs, showing Punt’s queen Ati and the loading of the trees, turned a trading mission into a monument that still stands above modern Luxor.',
    },
    university: {
      cause: 'The expedition met a cultic and economic need, since Egyptian ritual consumed frankincense and myrrh that Egypt could not grow. Hatshepsut, crowned king by her stepson Thutmose III’s seventh regnal year and ruling in her own right from about 1473 BC, preferred commercial prestige to military display. Her temple texts cast the voyage as the god Amun’s command and her envoy Nehsi’s collection of tribute, framing trade as piety and legitimising an unprecedented female kingship that needed divine endorsement.',
      what: 'The mission is her most celebrated act of statecraft. One account places it in her ninth regnal year, printed as about 1471 BC; another fixes only her sole reign at 1473–1458 BC and prints no year for the sailing, hence the conventional c. 1470 BC. The cargoes, frankincense, processed myrrh, gold, ebony, skins, baboons and thirty-one rooted myrrh trees, survived transplantation on the terraces of her Deir el-Bahari temple, and the reliefs record the landing in documentary detail, including the unusually heavy Queen Ati of Punt.',
      consequence: 'The voyage renewed Egyptian access to the Red Sea, stocked the temples of the gods, and became lasting propaganda carved across her mortuary temple. Its chronology stays imperfect: regnal-year dating and contested reign absolutes admit only a soft c. 1470 BC. The farther shore is the deeper problem, with the Horn of Africa, the Eritrean and Sudanese Red Sea coasts and southern Arabia all argued for, so the destination remains one of Egyptology’s most stubborn open questions and no single spot can be fixed with confidence.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Hatshepsut', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Hatshepsut', publisher: 'Britannica' },
  ],
};

export const kaneshKarum: EraEvent = {
  id: 'kanesh_karum',
  date: '-1920',
  precision: 'year',
  title: 'Assyrian traders settle the karum of Kanesh',
  kind: 'rising',
  fronts: ['anatolia_and_levant'],
  countries: ['Anatolia', 'Assur'],
  figures: [],
  note: 'Neither account gives one founding year, so the card keeps a date inside both ranges. Wikipedia dates the tablet level to approximately 1945 to 1835 BCE and, on another line, to 1974 to 1836 BC; the other account begins this occupation c. 1920 to 1850 BCE and ends it in a fire about 1740 BCE. They also disagree on the bargain itself: one says the traders stored goods without paying taxes, the other that the local rulers were the ones to whom taxes were paid. Both name the same mound and the same quarter, and both make it private business paper rather than royal monument.',
  mapNote: 'Kültepe, the mound of ancient Kaneš (Kanesh, Neša), about twenty kilometres north-east of Kayseri on the central Anatolian plateau. The archive comes from the karum quarter below the mound, not from the palace buildings on top of it.',
  levels: {
    primary: {
      cause: 'Assyrian traders from Ashur wanted the metals of Anatolia, so they bargained with local rulers for ground outside the town walls where they could store tin and textiles.',
      what: 'Merchant families moved into a trading quarter called the karum at Kaneš, today’s Kültepe near Kayseri, and wrote their accounts on clay.',
      consequence: 'Fire buried the quarter and its letters. The tablets are the earliest writing from Anatolia and carry the first Indo-European words ever recorded.',
    },
    secondary: {
      cause: 'Northern Mesopotamia had looms but little metal, and the Anatolian plateau offered silver, gold and copper. Around 1945 BCE the merchants of Ashur could not conquer their way in, so they bargained. Anatolian rulers set aside a quarter where foreign goods could lie untaxed while they stayed inside it, and the traders in return owed a share of what passed through. Dozens of stations then linked the Euphrates to the Konya and Kayseri region.',
      what: 'The biggest of these quarters grew at Kaneš, the town whose mound archaeologists now call Kültepe. Families from Ashur rented houses in it, married local women, and sent donkey caravans loaded with tin and woven cloth in exchange for silver. The quarter settled debts, fixed prices and organised transport, working much like a chamber of commerce with its own court. Private papers, not royal monuments, fill its shelves.',
      consequence: 'Twice fire destroyed the suburb, and its residents fled so quickly that tablets and their clay envelopes stayed where they had been put down. More than 23,000 of them were later recovered, the largest archive of ordinary households in the ancient Near East. They give the oldest documents from Anatolia and, through names and borrowed words, the earliest trace of any Indo-European language.',
    },
    university: {
      cause: 'Old Assyrian Ashur lived on transit. Its houses financed caravans, and profit came from moving textiles and tin toward markets hungry for both, then bringing silver back. Rival merchant houses spread the network across hundreds of kilometres of steppe and mountain, and the whole structure rested on consent: indigenous rulers levied duties, arbitrated quarrels and could close a road. Kinship and credit, not garrisons, held the system together, which is why correspondence between spouses, agents and in-laws dominates the surviving papers.',
      what: 'Kaneš, buried under the mound of Kültepe about twenty kilometres from Kayseri, held the principal karum of the Anatolian network, with the archive horizon in its Level II. Houses rather than palaces preserve the tablets, so the record is commercial and domestic: shipments of tin and textiles, loans, marriage payments, disputes over weight and delay. The quarter judged those disputes itself. Letters from women such as Taram-Kubi and Zizizi show them managing credit, workshops and accounts across hundreds of kilometres.',
      consequence: 'Because these are private papers, historians reconstruct social and economic life for a century otherwise known from king lists and later annals. The same tablets preserve Hittite names and loanwords, the earliest attested Indo-European material in Anatolia, and the Hittites later called their own language Nešili after this very town. Burnt destruction levels at the site, matched by dendrochronology at Acemöhüyök, anchor Middle Bronze Age chronology and keep the dispute between middle and low dating open.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/K%C3%BCltepe', publisher: 'Wikipedia' },
    { url: 'https://en.wikipedia.org/wiki/Kanesh', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Anatolia/Early-Bronze-Age', publisher: 'Encyclopaedia Britannica' },
  ],
};

export const kaneshKarumPlace: EraLine = {
  id: 'kanesh_karum_place',
  name: 'Kanes',
  from: '-1920',
  to: '-1920',
  domain: 'land',
  mover: 'Kanesh',
  summary: 'Around 1920 BC merchant families from Ashur moved into the karum quarter at Kaneš, today’s Kultepe near Kayseri, and kept their accounts on clay tablets.',
  waypoints: [{ name: 'Kanes', lat: 38.850645, lng: 35.6346376 }],
  sources: kaneshKarum.sources,
};

/**
 * Anitta of Kussara takes Hattusa (c. -1700), sourced from Wikipedia Anitta (king)
 * and World History Encyclopedia "Hattusa and its Environs". The city's own
 * coordinates appear on neither page; the pin is the modern settlement row for
 * Boğazkale, returned as a town by the geocoder.
 */
export const anittaHattusa: EraEvent = {
  id: 'anitta_hattusa_1700',
  date: '-1700',
  precision: 'year',
  title: 'Anitta of Kussara takes and destroys Hattusa',
  kind: 'siege',
  fronts: ['anatolia_and_levant'],
  countries: ['Anatolia', 'Hatti'],
  figures: ['anitta'],
  note: 'The two pages agree that a king of Kussara named Anitta took Hattusa and destroyed it, and that the ground was cursed against resettlement. They differ on what followed. Wikipedia gives the reign as c. 1700 BC in its infobox while its prose offers 1740 to 1725 BC on the middle chronology or c. 1730 to 1715 BC on the low middle chronology, with the Samsu-Iluna synchronism pulling the reign down toward 1700 BC; the other page prints only In 1700 BCE. Wikipedia stops at the destruction, the sowing of weeds and the curse, and names Hattusili I separately as one of the earliest Hittite kings of Hattusa without saying he rebuilt it; the other page states that excavations show the city burned to the ground and that a later king of Kussara called himself Hattusili after re-building and re-populating it, and adds that it is not known whether the site was rebuilt before or after Hattusili took it. Only that second page reports the burning as archaeological fact, and only Wikipedia names Piyusti, Huzziya, Zalpuwa, Purushanda and Nesa. No march is drawn: Wikipedia alone places Anitta’s army at Kanesh or Nesa, and the other page names Kanesh once, as a Hattic trade station around 2000 BCE, with no connection to Anitta.',
  mapNote: 'Boğazkale in Çorum province, the mound that carried Hattusa, high on a fortified plateau in central Anatolia. Hattusa was the seat of the Hatti and later the Hittite capital. Kussara, the kingdom Anitta ruled, has still not been identified, so the taking of the city is fixed to the mound alone.',
  levels: {
    primary:
    {
      cause: 'Kussara under Pithana and his son Anitta had already taken the trade towns of central Anatolia, and the great prize to the north was the Hattic capital.',
      what: 'Anitta, king of Kussara, came against Hattusa, took the city in a night assault, burned it and sowed weeds over the ground where it had stood.',
      consequence: 'The leading Hattic city lay in ruins under a curse, and a later king of Kussara named himself after the place and made it the seat of the later Hittite kingdom.',
    },
    secondary:
    {
      cause: 'By 1700 BCE the Assyrian trading network that had enriched the towns of central Anatolia had broken up, and its stations lay open to whoever could hold the roads. Kussara, a kingdom whose own city has never been found, had already seized Kanesh under Pithana, the father of Anitta, and Anitta went on taking neighbouring centres to secure the same routes. North of these towns rose Hattusa, capital of the Hatti, set high on a fortified plateau that even Sargon of Akkad had failed to force. Its king Piyusti stood between Anitta and the whole interior.',
      what: 'The Anitta text, the oldest composition in the Hittite language, tells the assault in the first person. Hattusa had plotted against Anitta and then suffered famine, and the king credited his goddess for handing the city over. He entered it by force during the night, razed what stood and sowed weeds where the streets had run. He then laid a curse on the site, calling down the Stormgod of Heaven on any king who resettled it. Zalpuwa had already fallen, its king Huzziya carried off alive to Nesa, and Purushanda surrendered when the army approached.',
      consequence: 'Hattusa, the greatest of the Hattic cities, ended in fire, and its people passed under the rule of speakers of the language later called Hittite. A burned Middle Bronze city does lie under the later remains at the site. Not long afterwards a ruler of Kussara who named himself Hattusili, one from Hattusa, rebuilt the place as his capital and founded the state that later rivalled Egypt and Babylon. The curse that was laid on the ground in the eighteenth century BCE was never kept.',
    },
    university:
    {
      cause: 'Anitta rules a century from which almost nothing else survives in its own words, so his chronology is assembled from synchronisms. His father Pithana is tied to Samsu-Iluna of Babylon, and the Assyrian merchant archive at Kanesh supplies the fixed points behind that link. Middle chronology assigns the reign to 1740 to 1725 BCE, low middle chronology to about 1730 to 1715 BCE, and the Babylonian synchronism pulls the whole reign downward toward 1700 BCE, the round figure traditionally given for the sack of the city. Kussara itself has never been identified on the ground, so the campaigns are read from the towns they reached rather than from the territory that produced them.',
      what: 'The text, catalogued as CTH 1 and cut on the cushion-shaped tablet KBo 3.22, is a proclamation rather than an annal, and it opens by styling Anitta, son of Pithana, king of Kussara. It recounts his father taking Nesa in a night assault and sparing its inhabitants, treating them as mothers and fathers. Anitta then recovered a stolen cult statue from Zalpuwa, deported its king Huzziya to Nesa, and turned north against Hattusa, whose people had, in his own words, contrived against him. Famine ended the resistance. He took the town by force in the night, destroyed it, sowed the ground with weeds, and bound future kings by an oath of divine punishment if they repopulated it.',
      consequence: 'Two results outlast the campaign. First, the composition is the oldest attested text in an Indo-European language, and it reached later readers as palace history from Hattusa, possibly compiled by Hattusili I. Second, the emptied site became the deliberate origin myth of the Hittite kingdom, since a later king of Kussara resettled it, took the name Hattusili and built his dynasty there, while the Hattic population dissolved into the culture of its conquerors. Anitta himself survives only through this text, a dagger inscription from Kültepe, and tablets naming his father; the destruction he boasted of became the ground on which the greatest capital of Hatti was raised.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Anitta_%28king%29', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/hatti/', publisher: 'World History Encyclopedia' },
  ],
};

export const anittaHattusaPlace: EraLine = {
  id: 'anitta_hattusa_place',
  name: 'Hattusa',
  from: '-1700',
  to: '-1700',
  domain: 'land',
  mover: 'Kussara',
  summary: 'Boğazkale in Çorum province, the mound that carried Hattusa, high on a fortified plateau in central Anatolia. Anitta, king of Kussara, came against Hattusa, took the city in a night assault, burned it and sowed weeds over the ground where it had stood.',
  waypoints: [{ name: 'Hattusa', lat: 40.0215368, lng: 34.6092255 }],
  sources: anittaHattusa.sources,
};

export const hattusiliHattusa: EraEvent = {
  id: 'hattusili_hattusa_1650',
  date: '-1650',
  precision: 'year',
  title: 'Hattusili I makes Hattusa the Hittite capital',
  kind: 'succession',
  fronts: ['anatolia_and_levant'],
  countries: ['Hittites'],
  figures: ['hattusili_i'],
  note: 'One account dates the reign to about 1650–1620 BCE on the middle chronology and also prints about 1640–1610 BCE on the low middle chronology. The other prints about 1650 to about 1620 BCE and does not offer the lower pair. He is called the son of Labarnas I in the shorter account, while the longer one says he used the Labarna title and will not decide whether he is Labarna II or the same man as Labarna I. The city he left is Kussara in the shorter account and Nesa, also Kanesh near Kültepe, in the longer one, which also places Hattusa near Boğazkale. Those starting cities are not the same, so no road is drawn. The shorter account has him invade northern Syria and attack Yamhad, disown three sons, and address the pankus. The longer account has him subdue Alalakh and other Syrian cities allied to Yamhad in his second year. Both name his grandson Mursili I, also spelled Mursilis, as the successor he designated.',
  mapNote: 'Hattusa is the capital he adopted when he left the name Labarnas and called himself Hattusili. The city he departed is not the same in the two accounts, so the mark sits on Hattusa alone.',
  levels: {
    primary: {
      cause: 'An early Hittite king, still called Labarnas, shifted the seat of the kingdom to Hattusa and took the name Hattusili.',
      what: 'The change belongs to a reign dated about 1650 to 1620 BCE. He transferred the capital to Hattusa and assumed that throne name to mark it.',
      consequence: 'Hattusa stood as the Hittite capital under the name he had taken, and his grandson Mursili I was designated to follow him as king.',
    },
    secondary: {
      cause: 'While the Hittite realm in Anatolia was still young, its ruler was known by the older royal style Labarnas and stood in the generation after Labarnas I. The two records do not describe that kinship with the same words, so the kinship is left aside. They do agree on a decision near the opening of the Old Kingdom: he would set that style aside, fix the capital at Hattusa, and reign as Hattusili. Both date those years to about 1650 to 1620 BCE.',
      what: 'The deed is the transfer itself. He moved the seat of power to Hattusa and took the throne name Hattusili so that the city and the king would share one title. He named his grandson Mursili I to follow him on the throne. Campaigning in Syria, toward the kingdom of Yamhad or toward cities tied to it, is told more fully on one side than the other and is not part of the move.',
      consequence: 'From this reign onward the Hittite court had its centre at Hattusa, and the royal name he assumed remained the one by which the king is known. His grandson Mursili I was chosen to succeed him. Whatever he later did as king belongs to his own reign, not to this transfer. What this reign leaves in common is the capital at Hattusa and Mursili I named as the next king.',
    },
    university: {
      cause: 'Hittite kingship in the seventeenth century BCE still carried the ancestral style Labarna, a title this ruler used before he remade the state around a new seat. He follows Labarnas I in both sequences of the Old Kingdom, yet one calls him that king’s son and the other will not fix the relationship, so no kinship is asserted. The decision they both record is institutional rather than genealogical: the capital would stand at Hattusa, and the king would drop the older style for the name Hattusili. The years they share for the reign run from about 1650 to about 1620 BCE.',
      what: 'Relocation and renaming are presented as a single act. He transferred the capital to Hattusa and assumed the throne name that advertised the city. He settled the succession by naming his grandson Mursili I, the heir both records designate. Northern Syria enters the same reign, whether as an attack on Yamhad or as the reduction of towns allied to it, but those operations are not described in one shared order of cities and are not treated as part of the transfer. Annals of the reign survive only in a later copy and are not required for the capital claim.',
      consequence: 'The political centre of the Old Kingdom is thereafter Hattusa, and the king’s new name is the one later lists preserve. Succession was settled on his grandson Mursili I, the heir both accounts name. What that grandson did once he was king belongs to a later reign. A lower chronological scheme, printed beside the dates used here, is noted rather than adopted. The durable result is a capital fixed at Hattusa and a designated grandson on the path to the throne.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Hattusili_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Hattusilis-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const hattusiliI: EraFigure = {
  id: 'hattusili_i',
  name: 'Hattusili I',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'One account dates the reign to about 1650–1620 BCE on the middle chronology and also prints about 1640–1610 BCE on the low middle chronology. The other prints about 1650 to about 1620 BCE and does not offer the lower pair. He is called the son of Labarnas I in the shorter account, while the longer one says he used the Labarna title and will not decide whether he is Labarna II or the same man as Labarna I. The city he left is Kussara in the shorter account and Nesa, also Kanesh near Kültepe, in the longer one, which also places Hattusa near Boğazkale. Those starting cities are not the same, so no road is drawn. The shorter account has him invade northern Syria and attack Yamhad, disown three sons, and address the pankus. The longer account has him subdue Alalakh and other Syrian cities allied to Yamhad in his second year. Both name his grandson Mursili I, also spelled Mursilis, as the successor he designated.',
  bio: {
    primary: 'Hattusili I was an early Hittite king. First called Labarnas, he made Hattusa his capital in a reign of about 1650 to 1620 BCE, and named his grandson Mursili I to succeed him.',
    secondary: 'Hattusili I ruled the Hittites in the Old Kingdom and had first borne the royal style Labarnas. He transferred the capital to Hattusa and took the name Hattusili to mark that move, in a reign both accounts place at about 1650 to 1620 BCE. He designated his grandson Mursili I as the king who would follow him. The city he is said to have left, and the exact kinship with Labarnas I, are not told the same way and stay out of this life.',
    university: 'Hattusili I is the Old Kingdom ruler who converted an ancestral royal style into a city-name. He began as Labarnas, transferred the capital to Hattusa, and assumed the throne name that announced the new seat, within the years about 1650 to 1620 BCE that both accounts print. He named his grandson Mursili I as successor. One page calls him the son of Labarnas I and has him depart from Kussara. The other leaves the kinship open and has him depart from Nesa. Those disagreements are not resolved here. The life is the king who fixed the capital at Hattusa and chose Mursili I to follow him.',
  },
  sources: hattusiliHattusa.sources,
};

const hattusiliHattusaPlace: EraLine = {
  id: 'hattusili_hattusa_place',
  name: 'Hattusa',
  from: '-1650',
  to: '-1650',
  domain: 'land',
  mover: 'Hittites',
  summary: 'Hattusili I, first called Labarnas, made Hattusa his capital in a reign of about 1650 to 1620 BCE and named his grandson Mursili I to succeed him.',
  waypoints: [{ name: 'Hattusa', lat: 40.0215368, lng: 34.6092255 }],
  sources: hattusiliHattusa.sources,
};

export const akhenatenAmarna: EraEvent = {
  id: 'akhenaten_amarna',
  date: '-1353',
  precision: 'year',
  title: 'Akhenaten founds Akhetaten and leaves Thebes',
  kind: 'succession',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['akhenaten'],
  note: 'Both accounts print a reign of 1353 to 1336 BCE. The longer one also prints 1351 to 1334 BCE as an alternate scheme, so that pair is not used. The longer account says he changed his name to Akhenaten in the fifth year. The shorter one says the reign as Amenhotep IV lasted five years and that in the fifth year he underwent a religious transformation toward the Aten, and it separately says he changed his name to Akhenaten when he moved his seat. Neither page prints one shared calendar year for the day the capital moved, so 1353 to 1336 BCE is the reign, not a foundation date. The shorter account alone calls the new cult the first monotheistic state religion and names a lesser wife Kiya as the mother of Tutankhamun. Thebes is named by both as the capital he left, but it is not given a second point: the settlement returned for that name is New Thebes, a different town, and the ancient necropolis is not a town row.',
  mapNote: 'Amarna, also called Tell el-Amarna, is the city he founded as Akhetaten and made the capital in place of Thebes. The older seat is not marked, because the town now called New Thebes is not that city.',
  levels: {
    primary: {
      cause: 'Akhenaten, king of Egypt in the reign dated 1353 to 1336 BCE, turned away from the old capital at Thebes.',
      what: 'He founded a new city, Akhetaten, later called Amarna and also Tell el-Amarna, and moved the royal capital there from Thebes.',
      consequence: 'Egypt was ruled from Akhetaten for the rest of that reign, and he ruled under the name Akhenaten rather than Amenhotep.',
    },
    secondary: {
      cause: 'Amenhotep IV came to the throne of Egypt in the eighteenth dynasty, in the reign dated 1353 to 1336 BCE. For a time he kept the customs of his father and the cult centred on Amun at Thebes, the long-standing royal seat. Then he broke with that pattern. He shifted his devotion toward the sun disk, the Aten, and he prepared a city that would belong to that worship rather than to the temples of Thebes.',
      what: 'The new foundation was Akhetaten. He moved the capital of Egypt from the traditional site at Thebes to the city he had founded, and that city came to be known as Amarna, also written Tell el-Amarna. He also changed his name to Akhenaten. The court, the palace, and the business of kingship moved with the name. Boundary stones later marked the ground he had chosen, but the shared claim is the move itself, not the survey of the cliffs.',
      consequence: 'For the years that remained to him, kingship was exercised from Akhetaten rather than from Thebes. The period took its name from Amarna, the later name of the city. After his death the court did not stay, and later rulers restored the older cult, but those reversals belong to the next reigns. What this reign leaves is a capital founded by the king and a royal name taken for the Aten.',
    },
    university: {
      cause: 'The eighteenth-dynasty succession brought Amenhotep IV to a throne whose ceremonial home was Thebes and whose great cult was Amun. The reign dated 1353 to 1336 BCE is the span both accounts print, and within it he ceased to govern as a conventional successor. Devotion moved from Amun to the Aten, the disk of the sun, and the political expression of that change was not a reform written over the old temples alone. He required a seat that was his own foundation, away from the priesthood and the palace routine of Thebes.',
      what: 'Akhetaten was laid out as that seat. He transferred the royal capital from Thebes to the city he founded, and the place passed into later use under the names Amarna and Tell el-Amarna. The same transformation included a change of the king’s name to Akhenaten, advertising the new god in the royal style. One narrative ties a dramatic religious turn to an early year of the reign and then describes the long notoriety that followed. The other places the renaming early as well, without assigning the foundation to one shared numeral. The action common to both is the founding of Akhetaten and the removal of the capital from Thebes.',
      consequence: 'Kingship in this reign was thereafter identified with Akhetaten and with the name Akhenaten, and the episode is remembered as the Amarna period because of that city. The experiment did not survive him in the form he gave it: a son restored the older divine order and the court eventually left the new foundation. Those sequels are recorded, yet they are not the act itself. The result that both accounts fix is a capital created by the king, removed from Thebes, and known afterwards as Amarna.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Akhenaten',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Akhenaten/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const akhenaten: EraFigure = {
  id: 'akhenaten',
  name: 'Akhenaten',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Both accounts print a reign of 1353 to 1336 BCE. The longer one also prints 1351 to 1334 BCE as an alternate scheme, so that pair is not used. The longer account says he changed his name to Akhenaten in the fifth year. The shorter one says the reign as Amenhotep IV lasted five years and that in the fifth year he underwent a religious transformation toward the Aten, and it separately says he changed his name to Akhenaten when he moved his seat. Neither page prints one shared calendar year for the day the capital moved, so 1353 to 1336 BCE is the reign, not a foundation date. The shorter account alone calls the new cult the first monotheistic state religion and names a lesser wife Kiya as the mother of Tutankhamun. Thebes is named by both as the capital he left, but it is not given a second point: the settlement returned for that name is New Thebes, a different town, and the ancient necropolis is not a town row.',
  bio: {
    primary: 'Akhenaten was king of Egypt from 1353 to 1336 BCE. He left Thebes, founded Akhetaten, later called Amarna, and ruled from that new capital under his changed name.',
    secondary: 'Akhenaten, earlier Amenhotep IV, ruled Egypt in the eighteenth dynasty during the reign dated 1353 to 1336 BCE. He moved the royal capital from Thebes to Akhetaten, the city he founded, which came to be known as Amarna and also as Tell el-Amarna. He changed his name to Akhenaten as his devotion turned from Amun toward the Aten. The life they share is that king, the new capital, and the name he took.',
    university: 'Akhenaten is the eighteenth-dynasty king whose reign both accounts date 1353 to 1336 BCE. As Amenhotep IV he inherited a Theban kingship tied to Amun, then founded Akhetaten and moved the capital there from Thebes. The city is the place later called Amarna, or Tell el-Amarna, and the king’s new name advertised the Aten. An early religious crisis is described on one page and an early renaming on the other, so no single numeral is given for the foundation. The life is his reign, the capital he created, and the name Akhenaten.',
  },
  sources: akhenatenAmarna.sources,
};

const akhenatenAmarnaPlace: EraLine = {
  id: 'akhenaten_amarna_place',
  name: 'Amarna',
  from: '-1353',
  to: '-1353',
  domain: 'land',
  mover: 'Egypt',
  summary: 'Akhenaten left Thebes and founded Akhetaten, later called Amarna, as the royal capital in the reign dated 1353 to 1336 BCE.',
  waypoints: [{ name: 'Amarna', lat: 27.6597030, lng: 30.9039095 }],
  sources: akhenatenAmarna.sources,
};

export const tukultiBabylon: EraEvent = {
  id: 'tukulti_babylon_1225',
  date: '-1225',
  precision: 'year',
  title: 'Tukulti-Ninurta I takes Babylon',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: ['tukulti_ninurta_i', 'kashtiliash_iv'],
  note: 'The sack is dated about 1225 BCE on one page only, inside a reign that page gives as 1244 to 1208 BCE. The other page gives the reign as 1243 to 1207 BCE in its high chronology and does not print 1225. A further account gives about 1243 to about 1207 BCE and says he asserted supremacy over Kashtiliashu IV and, for a time, over Babylonia, without naming a capture of the city, so that page is not used for the taking of Babylon. The longer Assyrian page alone says he set himself up as king of Babylon and took the title King of Sumer and Akkad, and that he captured Kashtiliash single-handed. The other page alone says he plundered the sacred temple and identifies him with Nimrod. No ordered pair of towns is shared for the road to the city, so the mark is Babylon alone.',
  mapNote: 'Babylon is the city Tukulti-Ninurta I took after he defeated Kashtiliash IV, the Kassite king. The year of the fall is not printed alike, so the mark sits on the city rather than on a dated road.',
  levels: {
    primary: {
      cause: 'Tukulti-Ninurta I, king of Assyria, went to war with Kashtiliash IV, the Kassite king who held Babylon.',
      what: 'He defeated Kashtiliash IV and took Babylon, the rival city, in a blow one account calls a capture and the other a sack.',
      consequence: 'Babylon passed to the Assyrian king, and the Kassite ruler no longer held the city he had defended.',
    },
    secondary: {
      cause: 'Assyria under Tukulti-Ninurta I faced a Kassite neighbour whose king, Kashtiliash IV, held Babylon. The border between the two powers had been a standing quarrel, and the Babylonian side pressed on territory Assyria claimed. The Assyrian king answered that pressure with a campaign aimed at the southern city rather than at a frontier fort alone. The cause they share is his war on Kashtiliash and on Babylon.',
      what: 'The campaign ended in the city. He defeated Kashtiliash IV, the Kassite king, and took Babylon. One account says he captured the rival city and then styled himself its king. The other says he sacked Babylon and plundered the sacred temple, and that he marched down to do it. The royal title he may have assumed, and the stripping of the temple, are each fuller than the overlap. The action in common is the defeat of Kashtiliash and the taking of Babylon.',
      consequence: 'With Babylon taken, Assyrian power reached the Kassite capital and the king who had held it was beaten. One account follows him into a new royal style built on the old southern titles. The other remembers the sack and the looted temple, and it offers a calendar year for the fall that the Assyrian narrative does not print. Because the numerals do not agree, none is adopted as the result. What remains is a captured Babylon and a defeated Kassite king.',
    },
    university: {
      cause: 'Middle Assyrian expansion under Tukulti-Ninurta I met the Kassite kingdom whose ruler was Kashtiliash IV of Babylon. The two courts had lived with a disputed border, and the southern king is described as having moved on Assyrian ground while the Assyrian army was busy elsewhere. Whether that move broke an older treaty is argued from epic and chronicle, not from a sentence both pages share, so the treaty story is left out. The cause that remains is a deliberate Assyrian war on the Kassite king and on the city of Babylon.',
      what: 'The decisive act was urban, not a skirmish on the frontier. Tukulti-Ninurta defeated Kashtiliash IV and took Babylon. The Assyrian narrative says he captured the rival city in order to secure supremacy over Mesopotamia. The other narrative calls the same blow a sack, adds the plundering of the sacred temple, and has him march down from the north to do it. A claim that he seized the king with his own hands, and a biblical identification of the victor, appear on one side only. The deed both fix is the defeat of the Kassite king and the fall of Babylon to Assyria.',
      consequence: 'Babylon’s capture rearranged the balance between Assyria and the Kassite realm, at least for the length of this king’s ascendancy. One page has him take the ancient southern titles after the victory. The other stresses the sack and the looted sanctuary, and it prints a year for the fall that the king-list page does not share. Because those numerals do not match, none of them is stated as the common date. The outcome they share is Assyrian possession of Babylon after the defeat of Kashtiliash IV.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Tukulti-Ninurta_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Tukulti-Ninurta_I/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

const tukultiBabylonPlace: EraLine = {
  id: 'tukulti_babylon_place',
  name: 'Babylon',
  from: '-1225',
  to: '-1225',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Tukulti-Ninurta I of Assyria defeated Kashtiliash IV and took Babylon, the Kassite city.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: tukultiBabylon.sources,
};

export const tukultiNinurtaI: EraFigure = {
  id: 'tukulti_ninurta_i',
  name: 'Tukulti-Ninurta I',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'The sack is dated about 1225 BCE on one page only, inside a reign that page gives as 1244 to 1208 BCE. The other page gives the reign as 1243 to 1207 BCE in its high chronology and does not print 1225. A further account gives about 1243 to about 1207 BCE and says he asserted supremacy over Kashtiliashu IV and, for a time, over Babylonia, without naming a capture of the city, so that page is not used for the taking of Babylon. The longer Assyrian page alone says he set himself up as king of Babylon and took the title King of Sumer and Akkad, and that he captured Kashtiliash single-handed. The other page alone says he plundered the sacred temple and identifies him with Nimrod. No ordered pair of towns is shared for the road to the city, so the mark is Babylon alone.',
  bio: {
    primary: 'Tukulti-Ninurta I was king of Assyria. He defeated Kashtiliash IV, the Kassite king, and took the city of Babylon.',
    secondary: 'Tukulti-Ninurta I ruled Assyria and made war on Kashtiliash IV, the Kassite king of Babylon. He defeated that king and took the city, called a capture in one account and a sack in the other. The pages do not print one shared year for the fall, so none is fixed in this life. What they share is the Assyrian king who beat Kashtiliash and took Babylon, and the Kassite capital that changed hands.',
    university: 'Tukulti-Ninurta I is the Middle Assyrian king who carried a border war into Babylon itself and defeated the Kassite ruler Kashtiliash IV. One narrative has him capture the rival city and assume southern royal titles. The other calls the blow a sack and records the plundering of the temple. The two pages do not print the same numerals for his reign or for the fall, so no chronology is collapsed into one date. What the life keeps is his kingship, the defeat of Kashtiliash IV, and the taking of Babylon.',
  },
  sources: tukultiBabylon.sources,
};

export const kashtiliashIv: EraFigure = {
  id: 'kashtiliash_iv',
  name: 'Kashtiliash IV',
  role: 'King of Babylon',
  country: 'Babylon',
  allegiance: 'Babylon',
  note: 'Kashtiliash IV is the Kassite king of Babylon whom Tukulti-Ninurta I defeated when Babylon was taken. One page tells the war from an epic in which a preemptive attack provoked Assyria. The other says he took and fortified the border and that the Assyrian king then marched down and plundered the temples. No shared year is printed for his reign.',
  bio: {
    primary: 'Kashtiliash IV was the Kassite king of Babylon. Tukulti-Ninurta I of Assyria defeated him and took the city.',
    secondary: 'Kashtiliash IV ruled Babylon for the Kassite dynasty when Tukulti-Ninurta I of Assyria made war on him. He had pressed the border between Babylon and Assyria, and the Assyrian king then defeated him and took the city. One account calls the blow a capture of the rival city. The other calls it a sack and says the temple was plundered. The life they share is the Kassite king who lost Babylon to Tukulti-Ninurta.',
    university: 'Kashtiliash IV is the Kassite ruler of Babylon whose clash with Tukulti-Ninurta I ended in the loss of the city. An Assyrian epic, reported on one page, casts his earlier stroke against Assyrian territory as the provocation. The other page says he seized and fortified the borderlands and misjudged the king who then marched down on Babylon. Neither the epic’s treaty-breach nor the judgement on his character is in both, so both stay out of the shared claim. The life is his Kassite kingship at Babylon and his defeat when Tukulti-Ninurta took the city.',
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Kashtiliash_IV',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2020/https://www.worldhistory.org/Tukulti-Ninurta_I/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const rimSinIsin: EraEvent = {
  id: 'rim_sin_isin',
  date: '-1792',
  precision: 'year',
  title: 'Rim-Sin of Larsa takes Isin',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Larsa', 'Isin'],
  figures: ['rim_sin'],
  note: "The year Isin fell is not one numeral. One account has him invade Isin’s territory around 1797 BC and seize the capital around 1792 BC, and it says later year-names recalled the sack. The other prints 1794 for the union of southern Babylonia, Nippur included, under Larsa, and says he conquered Isin in “that same year” without repeating a numeral, calling Isin a buffer toward Babylon. One account gives his father as Kudur-Mabuk and his predecessor as Warad-Sin. The other calls him Warad-Sin’s son. Both print a reign touching 1822 and 1763. One also prints about 1823 to about 1763. Hammurabi’s taking of Larsa is 1763 in the shorter account and a siege around 1764 in the longer one, with the king’s death about 1763.",
  mapNote: "Isin, the ancient mound in Al-Qadisiyah in Iraq, is the city Rim-Sin of Larsa conquered. Larsa itself is his capital, not a second stage the accounts put in order, so the mark sits on Isin alone.",
  levels: {
    primary: {
      cause: "Rim-Sin was king of Larsa from 1822 to 1763, and during that reign he made war on the neighbouring city of Isin.",
      what: "He invaded Isin’s territory, seized the capital, and brought the conquered city into the kingdom of Larsa.",
      consequence: "Hammurabi of Babylon later defeated Rim-Sin and replaced him at Larsa, the kingdom that had taken Isin.",
    },
    secondary: {
      cause: "Early in the eighteenth century the southern plain still had more than one royal seat, and Larsa under Rim-Sin was pressing the others. His reign is printed as 1822 to 1763. Isin, a city with its own kings, lay toward Babylon. Bringing that city under Larsa would leave one southern crown where several had stood.",
      what: "The capture is told in both places, though not with one calendar. A long reign narrative has him invade Isin’s lands and seize the capital after other towns had already fallen. The shorter account says Rim-Sin of Larsa, already master of the entire south, conquered Isin, and it calls the city a buffer between his realm and Babylon. Either way the city passed to Larsa.",
      consequence: "That success made him the opponent Hammurabi could not leave standing. Babylon’s king afterwards defeated Rim-Sin, ended his rule at Larsa, and put his own authority there instead. The enlarged southern kingdom did not survive the man who had conquered Isin.",
    },
    university: {
      cause: "Rim-Sin’s Larsa belongs to the last generation in which a southern dynasty could still rival Babylon on equal terms. Both accounts set his reign across 1822 to 1763. Within it, the political question was no longer whether Larsa existed, but whether the remaining southern seats, Isin above all, would keep courts of their own or be gathered into his. The war on Isin is that question answered by arms.",
      what: "On the conquest the accounts agree and then diverge in detail. One follows a sequence: an invasion of Isin’s territory, then the seizure of its capital, important enough that later year-names looked back to the sack. The other states the result in a single clause, that the king who ruled the entire south conquered Isin, the city that had buffered Babylon from Larsa. The sack, on either telling, made Isin a city of Larsa.",
      consequence: "The durable outcome is a south consolidated under Larsa and a rivalry that Babylon then won. Hammurabi defeated Rim-Sin and substituted Babylonian rule for his at Larsa. What the reign leaves behind is therefore double: Isin ceased to be an independent check, and the kingdom that had absorbed it fell in turn to Babylon. Hammurabi’s victory closed the age in which Larsa could still balance Babylon.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Rim-Sin_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Rim-Sin",
      publisher: "Encyclopaedia Britannica",
    },
  ],
};

const rimSinIsinPlace: EraLine = {
  id: 'rim_sin_isin_place',
  name: 'Isin',
  from: '-1792',
  to: '-1792',
  domain: 'land',
  mover: 'Larsa',
  summary: 'Rim-Sin of Larsa conquered Isin and brought that city into his own kingdom.',
  waypoints: [{ name: 'Isin', lat: 31.8861061, lng: 45.2691131 }],
  sources: rimSinIsin.sources,
};

export const setiKadesh: EraEvent = {
  id: 'seti_kadesh',
  date: '-1290',
  precision: 'year',
  title: 'Seti I’s northern war reaches Kadesh',
  kind: 'battle',
  fronts: ['africa', 'anatolia_and_levant'],
  countries: ['Egypt', 'Hittites'],
  figures: ['seti_i'],
  note: "One account calls the capture of the Syrian town of Kadesh, and of Amurru, his greatest foreign success, says he defeated a Hittite army defending the town, entered it with his son, and thinks a formal peace unlikely. The other says he fought at least one battle with the Hittite king Muwatallis, and that a peace may have fixed the frontier at Kadesh on the Orontes, between the Lebanon and the Anti-Lebanon. It also places the march in the early years and speaks of prestige lost in the late 18th dynasty, which the longer account does not. Spellings differ: Muwatalli and Muwatallis, Ramesses and Ramses. Both date a reign that includes 1290 to 1279 BC. The longer account also allows 1294 as a start. The card year is that shared 1290, not a day of the fight. His father is Ramses I in the shorter life.",
  mapNote: "Kadesh, also called Qadesh, in the Homs countryside of Syria, is the Orontes town named for Seti’s war with the Hittites. One account has him take the city. The other may fix a frontier there. Only the town is marked.",
  levels: {
    primary: {
      cause: "Seti I was king of Egypt from about 1290 to 1279 BC, and he led an army north into Syria.",
      what: "He fought the Hittites, and Kadesh on the Orontes is the town named for the limit of that northern war.",
      consequence: "Kadesh remained the town by which that war was remembered, and his son Ramses II followed him as king.",
    },
    secondary: {
      cause: "Seti I took the throne of the nineteenth dynasty after his father Ramses I, and the reign is dated about 1290 to 1279 BC. Egypt’s hold on Syria had weakened, and this king answered in person rather than by a deputy. He marched an army north. That march is the campaign both accounts attach to Kadesh on the Orontes.",
      what: "On that road he met the Hittite king in battle. One account has him capture the Syrian town of Kadesh, together with the neighbouring land of Amurru, after defeating the army that tried to hold the town. The other has at least one battle with the Hittite king Muwatallis, then a peace that may have fixed the frontier at Kadesh on the Orontes, between the Lebanon and the Anti-Lebanon.",
      consequence: "However the fight is told, Kadesh is the town both accounts attach to the result. Seti did not destroy the Hittite kingdom, but he put Egypt back on that frontier. His son Ramses II followed him on the throne, and the northern campaign remains the military mark of Seti’s own reign.",
    },
    university: {
      cause: "Seti I’s kingship, dated about 1290 to 1279 BC, belongs to the nineteenth dynasty that followed Ramses I. Syria was the theatre in which Egyptian power had to be shown again by an army, not assumed from a distance. He marched north and fought the Hittites, and the reign is military first because that campaign, rather than a list of temples, is what both accounts use to measure him against his neighbours.",
      what: "The Hittite contact is the shared core, and Kadesh on the Orontes is the shared place-name. A detailed war narrative presents the capture of that Syrian town, and of Amurru, as the greatest foreign achievement, with a defending army beaten and the king entering the city. A shorter royal life records a battle with the Hittite king and allows that a subsequent treaty may have drawn the frontier at Kadesh, between the Lebanon ranges. The two mechanisms are not forced into one story.",
      consequence: "What survives the disagreement is the town and the dynasty’s northern claim. Kadesh marks how far Seti’s Syrian effort reached, whether as a city taken or as a border named in a peace. The Hittite state was not removed. His son Ramses II followed him as king, while this reign kept the credit for putting Egypt back on the Orontes frontier during his own years.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Seti_I",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/biography/Seti-I",
      publisher: "Encyclopaedia Britannica",
    },
  ],
};

export const setiI: EraFigure = {
  id: 'seti_i',
  name: 'Seti I',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: "One account spells the Hittite king Muwatalli and the son Ramesses II, and it allows the reign to open in 1294 or 1290. The other spells them Muwatallis and Ramses, dates the reign about 1290 to 1279, calls the father Ramses I, and says the son became the more famous king. The life keeps the shared reign years, the Syrian war, Kadesh, and the son who followed.",
  bio: {
    primary: "Seti I was king of Egypt from about 1290 to 1279 BC. He marched north, fought the Hittites, and Kadesh on the Orontes was the town named for that war.",
    secondary: "Seti I ruled Egypt from about 1290 to 1279 BC, after the short reign of his father Ramses I, and he is counted among the kings of the nineteenth dynasty. He led an army north into Syria and fought the Hittite king. Kadesh on the Orontes is the town attached to that effort, whether as a city taken or as a frontier named afterwards. His son Ramses II followed him as king.",
    university: "Seti I’s reign, about 1290 to 1279 BC, is the military rebuilding of Egyptian power in the nineteenth dynasty, after Ramses I. He took the field in Syria against the Hittites, and both accounts fasten that war to Kadesh on the Orontes: one as the capture of the Syrian town, the other as a battle with the Hittite king and a peace that may have drawn the frontier there. He did not end the Hittite kingdom. The life that remains is the king who put Egypt back on that Orontes town, and the father of Ramses II.",
  },
  sources: setiKadesh.sources,
};

const setiKadeshPlace: EraLine = {
  id: 'seti_kadesh_place',
  name: 'Kadesh',
  from: '-1290',
  to: '-1290',
  domain: 'land',
  mover: 'Egypt',
  summary: 'Seti I fought the Hittites, and Kadesh on the Orontes is the town named for that northern war.',
  waypoints: [{ name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 }],
  sources: setiKadesh.sources,
};

export const senusretSemna: EraEvent = {
  id: 'senusret_semna',
  date: '-1878',
  precision: 'year',
  title: 'Senusret III sets his Nubian boundary at Semna',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['senusret_iii'],
  note: "Both date the reign about 1878 to 1839 BC and call him the fifth king of the twelfth dynasty, also Senwosret III and Sesostris III. Both set a stela at Semna, in Nubia, in which he says he made his boundary further south than his fathers, and both count four Nubian campaigns and forts on the southern border. One account alone dates the campaigns to years 8, 10, 16 and 19, quotes a year-16 text that puts the southern boundary at Heh, and names Buhen, Shalfak and Uronarti beside Semna. The other alone says the campaigns opened gold mines. A canal at the First Cataract, enlarged at Sehel, is told in both and is not the event marked here. Semna is not tied to a modern town.",
  mapNote: "Semna, in Nubia, is the fort where his boundary stela stood. Neither account gives that fort a modern town, so nothing is drawn on the map.",
  levels: {
    primary: {
      cause: "Senusret III, fifth king of the twelfth dynasty, reigned about 1878 to 1839 BC and turned his armies south into Nubia.",
      what: "He waged four campaigns there, raised forts along the southern approach, and set up a victory stela at Semna that moved his boundary further south than his fathers’.",
      consequence: "Nubia then had an Egyptian boundary published at Semna, and he was given a cult while he still lived.",
    },
    secondary: {
      cause: "Middle Kingdom Egypt reached a confident height under the twelfth dynasty, and Senusret III, also called Senwosret and Sesostris, was its fifth king. His dates are given as about 1878 to 1839 BC. He spent the weight of the reign on the south, where Nubia lay beyond the forts along Egypt’s edge, and where the boundary still had to be pushed and held.",
      what: "Four campaigns carried Egyptian arms into Nubia. He built forts to hold what the army had won, and at Semna, in Nubia, a victory stela spoke in his own voice. He had made his boundary further south than his fathers, he said, and he had added to what they left him. The fort and the inscription together published the new line.",
      consequence: "The frontier at Semna became the southern mark of the reign, held by the forts he had built along the Nubian approach. Egypt also gave him a rare honour while he lived, a cult of the kind usually reserved for gods and for kings already dead. Nubia, not a domestic quarrel, is the work these accounts leave attached to his name.",
    },
    university: {
      cause: "Senusret III belongs to the phase of the Middle Kingdom in which the twelfth dynasty turned expansion into a governed frontier. He was the fifth king of that house, known also as Senwosret III and as Sesostris III, and both accounts place the reign at about 1878 to 1839 BC. The south, not the Nile valley’s internal quarrels, is the theatre they both give him.",
      what: "The Nubian record is a run of campaigns, four of them, rather than one pitched day. Forts held the ground between seasons. At Semna he published the new line on a stela: the southern boundary stood further on than his fathers’, and what had been bequeathed was enlarged by his own action. That inscription is how the frontier was announced, at the fort which carried the name Semna.",
      consequence: "Politically, the reign turned a direction of march into a line fixed at Semna and announced in his own words. The honour that followed was unusual: he was given a cult while he still lived, the recognition both accounts record. Four southern campaigns, the forts beside them, and that Semna boundary are the deeds on which the reign stands. Later kings inherited a published southern edge instead of an unmarked Nubian approach.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Senusret_III",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.worldhistory.org/Senusret_III/",
      publisher: "World History Encyclopedia",
    },
  ],
};

export const senusretIii: EraFigure = {
  id: 'senusret_iii',
  name: 'Senusret III',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: "One account dates the Nubian campaigns to regnal years 8, 10, 16 and 19, and it quotes a charge that later kings must keep the Semna border. The other says the four campaigns opened gold mines, and that Nubians venerated him as a god. Those extras stay here. The life keeps the shared reign, the four campaigns, the Semna boundary, and the cult in his lifetime.",
  bio: {
    primary: "Senusret III, also Senwosret or Sesostris, was the fifth king of Egypt’s twelfth dynasty, about 1878 to 1839 BC. He campaigned four times in Nubia and set his boundary at Semna.",
    secondary: "Senusret III, called Senwosret and Sesostris as well, was fifth king of the twelfth dynasty and reigned about 1878 to 1839 BC. His public work was in Nubia: four campaigns, forts to hold the ground, and a stela at Semna declaring that he had carried the southern boundary further than his fathers. Egypt granted him a cult while he was still alive, an honour usually kept for the dead.",
    university: "Senusret III is the twelfth-dynasty king, fifth of that house, whom both accounts also name Senwosret and Sesostris, and whom both date to about 1878 to 1839 BC. The biography they share is a frontier, not a temple inventory: four Nubian campaigns, forts along the southern approach, and the Semna stela in which the boundary moves south of his fathers’. A cult begun while he still lived completed the honour paid to that reign.",
  },
  sources: senusretSemna.sources,
};

export const ashurUballitBabylon: EraEvent = {
  id: 'ashur_uballit_babylon',
  date: '-1365',
  precision: 'year',
  title: 'Ashur-uballit I marches into Babylonia',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Assyria', 'Babylon'],
  figures: ['ashur_uballit_i'],
  note: 'The reign is not one pair of years. World History Encyclopedia and Encyclopaedia Britannica print about 1365 to 1330 BC. Wikipedia prints about 1364 to 1328 BC and calls him the first king of the Middle Assyrian period, the label the Britannica life also uses when it says he initiated that period. The march is told two ways. Wikipedia says that after Burna-Buriash II died, a revolt killed his grandson Kara-hardash, that he invaded Babylon, and that he set Kurigalzu II on the throne. It also names a fight at Sugagu, south of Assur, before a further invasion. The other narrative says he had married his daughter to the Kassite ruler, that the Kassite faction murdered the king and raised a pretender, and that he marched into Babylonia to avenge his son-in-law. Britannica does not describe that march. It says he was later allied with the Kassite successors, influenced them by intermarriage, and dominated Babylonia. The ravaging of Nineveh, and the sending of Ishtar’s image to Egypt, are in that life alone. Sugagu is not in the other accounts, so no second point is drawn.',
  mapNote: 'Babylon, in Babil Governorate in Iraq, is the city named for the murder and for the march into Babylonia. No second town is given in both accounts, so only Babylon is marked.',
  levels: {
    primary: {
      cause: 'Ashur-uballit I ruled Assyria from about 1365 to 1330 BC, and marriage tied his house to the Kassite kings of Babylon.',
      what: 'A king in Babylon was murdered, a pretender took the throne, and Ashur-uballit marched into Babylonia.',
      consequence: 'That march carried Assyria into the Kassite succession, with Babylon the city the crisis turned upon.',
    },
    secondary: {
      cause: 'Assyria in the fourteenth century was rising out of a long subordination to Mitanni. Ashur-uballit I is the king set over that change, and his reign is printed as about 1365 to 1330 BC. He was also tied to the south. Marriage connected him with the Kassite line that ruled Babylon, which meant a violent change of king there could not stay a purely local quarrel.',
      what: 'The break came in Babylon. A king was murdered there and a pretender was placed on the throne. Ashur-uballit then marched into Babylonia. A second telling calls that movement an invasion of the city. Between them the action is the same: after the killing and the new claimant, the Assyrian king took his army south into Babylonia.',
      consequence: 'Babylon’s succession was no longer settled only among the Kassites. An Assyrian king had marched in because the throne had been seized after a murder, and the city remained the place by which that intervention was remembered. He did not erase the Kassite kingdom. What changed was that Assyria could reach into Babylon and treat its crown as a matter for war.',
    },
    university: {
      cause: 'Ashur-uballit I is remembered as the king who opened the Middle Assyrian period, and the reign printed for him runs about 1365 to 1330 BC. That label marks Assyria’s emergence from under Mitanni into a kingdom able to deal with the other great powers as a principal, not a dependant. The same life is tied to Babylon by marriage with the Kassite dynasty. A bond of that kind turned a change of ruler in the southern capital into a question Assyria would answer with an army.',
      what: 'The occasion was a murder in Babylon, after which a pretender occupied the throne. Ashur-uballit marched into Babylonia. One narrative stretches the crisis across an invasion of the city and a later return. The other compresses it into one prompt march against the pretender. Nothing in the overlap requires those extra stages. The common deed is the march into Babylonia once the king had been killed and replaced.',
      consequence: 'The lasting change was that Assyria could impose itself on a Kassite crisis in Babylon. The southern kingdom continued, but its crown had been the object of an Assyrian march, and that precedent belonged to the new Middle Assyrian kingdom rather than to the years of Mitanni oversight. Later arguments about how completely he mastered Babylonia go beyond the march itself. The outcome held in common is the intervention after the murder.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Ashur-uballit_I',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/article/106/history-of-assyria/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Ashur-uballit-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const ashurUballitI: EraFigure = {
  id: 'ashur_uballit_i',
  name: 'Ashur-uballit I',
  role: 'King of Assyria',
  country: 'Assyria',
  allegiance: 'Assyria',
  note: 'Wikipedia dates the reign about 1364 to 1328 BC. The other two accounts print about 1365 to 1330 BC, which is the span used here. Wikipedia alone names the grandson Kara-hardash, the fight at Sugagu, and Kurigalzu II. One account says he marched to avenge a son-in-law. Britannica, instead of the march, says he dominated Babylonia by intermarriage and a later alliance. Those extras stay here.',
  bio: {
    primary: 'Ashur-uballit I was king of Assyria from about 1365 to 1330 BC. Marriage linked him to the Kassite rulers of Babylon, and he marched into Babylonia after a king there was murdered and a pretender enthroned.',
    secondary: 'Ashur-uballit I ruled Assyria in the years given as about 1365 to 1330 BC, the reign in which that kingdom is said to have entered its Middle Assyrian age. He was connected by marriage to the Kassite dynasty at Babylon. When a king in the city was killed and a pretender took the throne, he marched into Babylonia. The life they share is that king, that marriage, and that march.',
    university: 'Historians place Ashur-uballit I at the opening of Assyria’s stronger age, the Middle Assyrian kingdom, on a throne dated about 1365 to 1330 BC. What can be said without preferring one chronicle is deliberately narrow. A marriage alliance fastened him to the Kassite court at Babylon. When that court killed its king and seated a rival, he answered by leading an army into Babylonia. Those three points, the dated reign, the alliance, and the southern campaign, are the whole of this life.',
  },
  sources: ashurUballitBabylon.sources,
};

const ashurUballitBabylonPlace: EraLine = {
  id: 'ashur_uballit_babylon_place',
  name: 'Babylon',
  from: '-1365',
  to: '-1365',
  domain: 'land',
  mover: 'Assyria',
  summary: 'Ashur-uballit I marched into Babylonia after a king in Babylon was murdered and a pretender took the throne.',
  waypoints: [{ name: 'Babylon', lat: 32.5447132, lng: 44.4318143 }],
  sources: ashurUballitBabylon.sources,
};

export const uluburun1320: EraEvent = {
  id: 'uluburun_1320',
  date: '-1320',
  precision: 'year',
  title: 'A trading ship sinks off Kaş',
  kind: 'diplomacy',
  fronts: ['mediterranean', 'anatolia_and_levant'],
  countries: ['Anatolia'],
  figures: [],
  note: 'The year is not one numeral in every account. Wikipedia reports a study that rounds the sinking to 1320 plus or minus 15 years, and it also discusses a tree-ring reading near 1305 BC and a later suggestion near 1327 BC. The Institute of Nautical Archaeology prints about 1320 plus or minus 15 BC. World History Encyclopedia prints 1330 to 1300 BCE. About 1320 BC is used because that figure is the one two of the accounts print. Wikipedia places the wreck in the Mediterranean south of Kaş. The encyclopedia spells the town Kas and says the ship, perhaps from Phoenicia or Canaan, may have left a port in southern Lycia on the way to the Greek mainland. The institute says the wreck lay off the Mediterranean coast near Kaş and was found in 1982 by a sponge diver. Excavation from 1984 to 1994 is in the Wikipedia account and in the institute’s. The encyclopedia says the dig began in 1984, and that the largest cargo was copper ingots, 348 of them, about 10 tons, from Cyprus. Those weights are not repeated on the other pages. No ancient captain is named.',
  mapNote: 'Kaş, on the Turkish coast, is the town named for the wreck, which lay in the Mediterranean just off that shore. One account spells the town Kas. The mark is the town.',
  levels: {
    primary: {
      cause: 'Bronze Age merchants sent ships across the Mediterranean with cargoes of copper, and one of those ships never reached a harbour.',
      what: 'About 1320 BC a trading ship sank in the sea off Kaş, a town on the coast of Turkey.',
      consequence: 'The copper ingots in the hull show a cargo moving between the eastern lands and the Greek world.',
    },
    secondary: {
      cause: 'By the fourteenth century the eastern Mediterranean carried merchant ships as well as armies. Copper for bronze moved along that sea toward the Greek mainland, and the coast of Turkey lay on the way. Kaş, spelled Kas in one account, is the town named where one of those ships was lost. The sinking is a trading voyage that ended in the water, not a battle between fleets.',
      what: 'About 1320 BC the ship sank off Kaş, in the Mediterranean along the Turkish coast. The accounts call it a trading vessel of the Bronze Age, heavy with goods, and they send it toward the Greek mainland rather than home to a harbour in the east. Where it had loaded is told more fully on one page than on the other. The town, the sea, and the year of the loss are what the accounts fix together.',
      consequence: 'What the sea kept was a cargo, and copper ingots were the largest part of it. They are the kind of raw metal eastern workshops shipped toward bronze-working lands in the Aegean. The ancient fact is the voyage: a single hull off Kaş was carrying the metal of the age between the eastern ports and Greece.',
    },
    university: {
      cause: 'The Late Bronze Age economy depended on moving copper by sea, because bronze could not be made from what every coast already had. A wreck froze one such voyage in place. Off Kaş, on the Turkish shore of the Mediterranean, a merchant ship of that century went down with the cargo still aboard. No king’s name is attached to the hull. The event is the ship and the shore.',
      what: 'About 1320 BC is the year attached to the sinking where the studies print a single figure, and it falls in the late fourteenth century in which the accounts place the wreck. The position is the Mediterranean water off Kaş, Turkey. One narrative has the ship perhaps calling at a port in ancient Lycia before heading for the Greek mainland. The other has it sailing west toward a Mycenaean city. Greece is the direction they share. A home port is not named alike, so the voyage is left without one.',
      consequence: 'The yield is the cargo rather than a list of the dead. Copper ingots formed the bulk of what the ship carried, the raw material of bronze, and they tie an unnamed crew off the Turkish coast to the metal trade of the eastern Mediterranean. For the fourteenth century itself the fact is plain: a laden trader sank off Kaş and took a cargo of copper down with it.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Uluburun_shipwreck',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Uluburun_Shipwreck/',
      publisher: 'World History Encyclopedia',
    },
    {
      url: 'https://nauticalarch.org/projects/uluburun-late-bronze-age-shipwreck-excavation/',
      publisher: 'Institute of Nautical Archaeology',
    },
  ],
};

const uluburun1320Place: EraLine = {
  id: 'uluburun_1320_place',
  name: 'Kaş',
  from: '-1320',
  to: '-1320',
  domain: 'sea',
  mover: 'traders',
  summary: 'About 1320 BC a trading ship sank off Kaş on the Turkish coast, carrying a cargo of copper.',
  waypoints: [{ name: 'Kaş', lat: 36.1993752, lng: 29.6413365 }],
  sources: uluburun1320.sources,
};

export const durKurigalzu: EraEvent = {
  id: 'dur_kurigalzu',
  date: '-1375',
  precision: 'year',
  title: 'Kurigalzu founds Dur-Kurigalzu',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Babylon'],
  figures: [],
  note: 'The founder is not one king. Wikipedia says Kurigalzu I, a Kassite king of Babylon who died about 1375 BC, founded the city, and that it was abandoned about 1155 BC after the Kassite dynasty fell. It places the mound in Baghdad Governorate, about 30 kilometres west of central Baghdad, near the Tigris and the Diyala. Britannica says the city was founded either by Kurigalzu I, about 1400 to about 1375 BC, or by Kurigalzu II, about 1332 to 1308 BC, and it calls the place a fortified royal residence near Babylon. Both give the modern name Aqar Quf. The year 1375 BC is the numeral both attach to Kurigalzu I, not a foundation day they print in common, and neither king is chosen over the other. Excavation years differ, 1942 to 1945 on one page and 1943 to 1945 on the other.',
  mapNote: 'Aqar Quf, in Iraq, is the modern name both accounts give for Dur-Kurigalzu, the city a Kassite king named Kurigalzu founded in southern Mesopotamia. The mark sits on that site.',
  levels: {
    primary: {
      cause: 'Kassite kings ruled in southern Mesopotamia, and a king of that line named Kurigalzu founded a city of his own.',
      what: 'He called it Dur-Kurigalzu. The same place is Aqar Quf, in the south of Mesopotamia, in what is now Iraq.',
      consequence: 'The new city held a ziggurat and a palace, a Kassite foundation raised by a king whose dynasty ruled Babylon.',
    },
    secondary: {
      cause: 'Kassite kings were the rulers of Babylon in this age, and one of them bore the name Kurigalzu. In southern Mesopotamia, in the land that is now Iraq, he founded a city. The foundation gave the dynasty a place that carried his name, distinct in the record from Babylon itself even though its builder was a king of that realm.',
      what: 'The foundation was called Dur-Kurigalzu, and it is also Aqar Quf, in southern Mesopotamia in Iraq. Builders gave it a ziggurat and a palace, so the place reads as a royal centre and not as a wayside fort. One account credits Kurigalzu I. The other allows that king or Kurigalzu II. The shared founder is a Kassite king named Kurigalzu.',
      consequence: 'Southern Mesopotamia thereby gained a Kassite city that still carries Kurigalzu’s name at Aqar Quf. Babylon remained the great capital, while this foundation showed the dynasty planting a new seat in the same land. The ziggurat and the palace are what the ruins are known for. The choice between two kings of the same name does not remove the city.',
    },
    university: {
      cause: 'Kassite rule in Babylonia is often told as a long occupation of an older capital. Dur-Kurigalzu shows another gesture. A king of that dynasty, Kurigalzu, founded a city in southern Mesopotamia and put his name on it. The foundation belongs to the centuries when Kassite kings held the south, and it is remembered in Iraq under the name Aqar Quf. A new royal centre is itself a political act.',
      what: 'The toponym is double. Dur-Kurigalzu is the ancient name, and Aqar Quf is the name the site carries now. Both place it in southern Mesopotamia, now Iraq. Inside it stood a ziggurat and a palace, the monumental pair associated with the foundation. Attribution of the founder splits. One narrative specifies Kurigalzu I. The other leaves the work to Kurigalzu I or to Kurigalzu II. The pages support a founder named Kurigalzu.',
      consequence: 'The result is a Kassite landmark that outlasts the argument about its founder. Aqar Quf still names Dur-Kurigalzu, and the ziggurat and palace identify it as a built seat of that dynasty rather than as a battlefield. Babylon was not replaced. The south acquired another royal city, founded by Kurigalzu, and that city is the event. What remains is a named foundation, a tower, and a palace, which is as much as the accounts fix between them.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Dur-Kurigalzu',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Dur-Kurigalzu',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

const durKurigalzuPlace: EraLine = {
  id: 'dur_kurigalzu_place',
  name: 'Aqar Quf',
  from: '-1375',
  to: '-1375',
  domain: 'land',
  mover: 'Kassites',
  summary: 'A Kassite king named Kurigalzu founded Dur-Kurigalzu, the city also called Aqar Quf, in southern Mesopotamia.',
  waypoints: [{ name: 'Aqar Quf', lat: 33.3612801, lng: 44.1902275 }],
  sources: durKurigalzu.sources,
};

export const tutankhamunMemphis: EraEvent = {
  id: 'tutankhamun_memphis',
  date: '-1332',
  precision: 'year',
  title: 'Tutankhamun leaves Amarna for Memphis',
  kind: 'succession',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['tutankhamun'],
  note: 'The reign is not one span. Wikipedia prints around 1332 to 1323 BC. Britannica prints about 1333 to 1324 BCE, and says that by his third year he had left Akhetaton for Memphis. World History Encyclopedia prints about 1336 to 1327 BCE, and says the court left Amarna at some point. Wikipedia’s lead sends the court from Amarna to Memphis almost at once, and a later sentence on that page sends the capital back to Thebes. The encyclopedia names Thebes and Memphis together as the old capitals where he resided. Memphis is the residence named in each account. Thebes is not a stop they order alike, so it is not on the line. Amarna and Akhetaten are the same city: the encyclopedia says Akhetaten was later known as Amarna, and Britannica says Akhetaton is Tell el-Amarna.',
  mapNote: 'Amarna, the city Akhenaten founded as Akhetaten, is the capital Tutankhamun left. Memphis is the residence he took. Thebes is named beside Memphis in some of the same pages and is not a further stop they order alike, so Amarna and then Memphis are the places shown.',
  levels: {
    primary: {
      cause: 'Akhenaten had kept the Egyptian court at Amarna and had set the older cults aside.',
      what: 'Tutankhamun, born Tutankhaten, left that city and moved the royal residence to Memphis.',
      consequence: 'He restored the temples and the cult of Amun, and he ruled under the name Tutankhamun.',
    },
    secondary: {
      cause: 'The reign after Akhenaten still had its court at Amarna, the city raised as a new capital, while the older gods had been pushed aside. Tutankhamun came to the throne under the name Tutankhaten. Undoing that religious settlement, and deciding where the court would sit, was the work of his first years.',
      what: 'He left Amarna and moved the royal residence to Memphis, the administrative seat. With the move his public name became Tutankhamun. A decree of the reign restored the temples of the older gods, and the cult of Amun was brought back to prominence.',
      consequence: 'Government was conducted from Memphis rather than from the city Akhenaten had founded. The neglected temples were returned to use, and the king’s name honoured Amun. The single cult of the previous reign did not remain the religion of the court.',
    },
    university: {
      cause: 'Amarna, the capital Akhenaten had founded and called Akhetaten, was a break with Egypt’s older sacred centres. The worship he advanced lowered the standing of the established gods. His successor therefore inherited both a residence and a cult that the priesthoods of those gods would not leave untouched for long. Tutankhamun’s opening problem was where the court would live, and which gods the crown would honour.',
      what: 'The step the accounts share is a departure from Amarna and a residence at Memphis. He dropped the name Tutankhaten and ruled as Tutankhamun. Restoration of the sanctuaries of the older gods accompanies that change of seat, and Amun is the deity named when a cult is specified. How soon the court departed, and whether Thebes was a seat beside Memphis, do not make one story.',
      consequence: 'The kingdom’s working capital was no longer the city built for Akhenaten’s god. Memphis held the residence, and the repaired sanctuaries announced that the older gods, Amun among them, were again in public worship. Arguments about a second seat at Thebes, about the king’s age, and about which adviser guided him, are not required for the result. A court had left Amarna, a king had been renamed for Amun, and the temples had been restored.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tutankhamun', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Tutankhamun',
      publisher: 'Encyclopaedia Britannica',
    },
    {
      url: 'https://web.archive.org/web/2026/https://www.worldhistory.org/Tutankhamun/',
      publisher: 'World History Encyclopedia',
    },
  ],
};

export const tutankhamun: EraFigure = {
  id: 'tutankhamun',
  name: 'Tutankhamun',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Wikipedia dates the reign around 1332 to 1323 BC and says the court moved from Amarna to Memphis almost at once, while another sentence on that page returns the capital to Thebes. Britannica dates it about 1333 to 1324 BCE and says that by the third year he had abandoned Akhetaton, which it calls Tell el-Amarna, for Memphis. World History Encyclopedia dates it about 1336 to 1327 BCE, equates Akhetaten with Amarna, and seats him at Thebes and Memphis together. The age at accession, nine on the Britannica page, stays here.',
  bio: {
    primary: 'Tutankhamun, earlier Tutankhaten, was a king of Egypt. He left Amarna for Memphis, restored the older temples, and ruled under a name that honoured Amun.',
    secondary: 'Tutankhamun came to the Egyptian throne still called Tutankhaten, after the years Akhenaten had spent at Amarna. He moved the residence to Memphis and took the name Tutankhamun. The temples of the older gods were repaired in his reign, and Amun was restored among them. That change of city, that change of name, and that repair of worship are the life they share.',
    university: 'The king known as Tutankhamun began as Tutankhaten, successor to a court seated at Amarna. His reign is remembered for leaving that city, for making Memphis the residence, and for a public return of the older cult, with Amun named where a god is specified. The length of the reign, and whether Thebes shared the new seat, is not a single account. The life that remains is the departure, the residence, the new name, and the restored temples.',
  },
  sources: tutankhamunMemphis.sources,
};

const tutankhamunMemphisMarch: EraLine = {
  id: 'tutankhamun_memphis_march',
  name: 'Amarna to Memphis',
  from: '-1332',
  to: '-1332',
  domain: 'land',
  mover: 'Egypt',
  summary: 'Early in his reign Tutankhamun left Amarna and moved the royal residence to Memphis.',
  waypoints: [
    { name: 'Amarna', lat: 27.6597030, lng: 30.9039095 },
    { name: 'Memphis', lat: 29.8544582, lng: 31.2615188 },
  ],
  sources: tutankhamunMemphis.sources,
};

export const thutmoseIEuphrates: EraEvent = {
  id: 'thutmose_i_euphrates',
  date: '-1506',
  precision: 'year',
  title: 'Thutmose I reaches the Euphrates',
  kind: 'invasion',
  fronts: ['africa', 'anatolia_and_levant'],
  countries: ['Egypt'],
  figures: ['thutmose_i'],
  note: 'Wikipedia dates the reign about 1506 to 1493 BC, and a minority scheme on that page gives 1526 to 1513 BC. Britannica calls him an 18th-dynasty king who flourished in the 2nd millennium BCE and does not print those years. Wikipedia says he campaigned in the Levant and in Nubia and set the Euphrates as Egypt’s northern border. Britannica says that after the Nubian war he reached the Euphrates near Carchemish in Syria, and that a Nubian text already claimed that river as his border. Carchemish is not on the other page, so it is not marked. The Nubian sites are not the same town: Wikipedia names a fortress at Tombos, and Britannica names a boundary at Kurgus. Neither town is used.',
  levels: {
    primary: {
      cause: 'Thutmose I became king of Egypt after Amenhotep I and led the army past the frontiers he inherited.',
      what: 'He campaigned in Nubia and carried Egypt’s northern border to the Euphrates.',
      consequence: 'The river he reached stood as the northern limit claimed for the Egyptian realm.',
    },
    secondary: {
      cause: 'Amenhotep I was followed by Thutmose I, a king of the 18th dynasty. The frontiers of that inheritance did not bound the reign. Egypt already stood in Nubia and looked north, and the new king spent his army on pushing both edges farther out.',
      what: 'In the south he waged a Nubian war, going up the Nile beyond the line his predecessor had held. Towards the north he reached the Euphrates and treated that river as Egypt’s border. The southern war and the northern march are the two expansions the reign is known for.',
      consequence: 'Egypt under this king claimed a northern limit on the Euphrates and a hold in Nubia deeper than the frontier he found. The river is the mark both narratives give the reign, with the Nubian campaign beside it. The realm he left ran to that water.',
    },
    university: {
      cause: 'Accession after Amenhotep I opened an 18th-dynasty reign remembered for the distance of its wars. Power along the Nubian Nile, and a road towards the north, were already open to a king willing to use them. Thutmose I put the army onto both, treating the southern country and the northern river as one question of frontier rather than as a season of building at home.',
      what: 'Southward, the reign went past the Nubian frontier it inherited. Northward, it reached the Euphrates. One narrative states the outcome as a northern border fixed on that river after campaigns in Nubia and in the lands beyond Egypt. The other places the march to the river after the Nubian war. No town on the bank is named alike. The deed in common is arrival at the Euphrates and the claim that the river bounded Egypt on the north.',
      consequence: 'The reign stretched Egypt from a deeper Nubian frontier to the Euphrates. Which fort or which town beside that river belonged to the march is not common to the narratives, so those sites stay out of the result. What both leave standing is the king, the Nubian campaign, and a northern border on the Euphrates, the limit he claimed for the realm he handed on.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Thutmose_I', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Thutmose-I',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const thutmoseI: EraFigure = {
  id: 'thutmose_i',
  name: 'Thutmose I',
  role: 'King of Egypt',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Wikipedia dates him about 1506 to 1493 BC, with a minority span of 1526 to 1513 BC, and says he set the Euphrates as the northern border after campaigns in the Levant and Nubia. Britannica gives no regnal years, places the Euphrates near Carchemish, and names a Nubian boundary at Kurgus. Wikipedia’s Nubian fort is Tombos. Those towns stay here.',
  bio: {
    primary: 'Thutmose I was an 18th-dynasty king of Egypt after Amenhotep I. He campaigned in Nubia and set the northern border on the Euphrates.',
    secondary: 'Thutmose I succeeded Amenhotep I as king of Egypt in the 18th dynasty. His wars took him through Nubia, past the frontier he inherited, and on to the Euphrates, which he claimed as the northern border. The life they share is that succession and those two directions of war.',
    university: 'Thutmose I belongs to the 18th dynasty as the king who followed Amenhotep I and extended Egypt in two directions. A Nubian war carried him beyond the older southern frontier. A northern march carried him to the Euphrates, treated as the border of the realm. Towns along those roads are not agreed, so they are not part of this life. The king, the southern war, and the river border are.',
  },
  sources: thutmoseIEuphrates.sources,
};

export const mursiliArzawa: EraEvent = {
  id: 'mursili_arzawa',
  date: '-1321',
  precision: 'year',
  title: 'Mursili II campaigns against Arzawa',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Hittites'],
  figures: ['mursili_ii'],
  note: 'The reign is not one span. Wikipedia prints about 1321 to 1295 BC on the short chronology and about 1330 to 1295 BC on the middle chronology. Britannica prints about 1346 to about 1320 BC. Wikipedia names Uhhaziti as the king of Arzawa whom Mursili resisted, and a fight at Ganuvara in his ninth year. Those names are not on the Britannica page. Both call him a son of Suppiluliuma who fought the Kaska in the north and campaigned against Arzawa in the west. Arzawa is a kingdom, not a town both pages pin, so no place is marked. Carchemish appears as a brother’s viceroyalty, not as the field of this campaign.',
  levels: {
    primary: {
      cause: 'Mursili II, son of Suppiluliuma, took the Hittite throne while hostile neighbours pressed the kingdom.',
      what: 'He made war on the Kaska in the north and campaigned against Arzawa, the western kingdom.',
      consequence: 'The western campaign met a serious threat to the Hittite realm, and the northern fighting went on with it.',
    },
    secondary: {
      cause: 'Suppiluliuma’s son Mursili II became king of the Hittites when the realm’s enemies did not wait on a new reign. In the north the Kaska were a standing danger. In the west the kingdom of Arzawa was strong enough to rank among the gravest troubles of his early years.',
      what: 'He answered the north with campaign after campaign against the Kaska. He answered the west with a war on Arzawa. That western effort is called a success against the kingdom, and it is also told as resistance to Arzawan aggression. The action in common is a Hittite campaign in the west, aimed at Arzawa, while the Kaska remained a northern war.',
      consequence: 'Arzawa did not stay an unanswered danger on the western side of the Hittite kingdom. Mursili’s campaign there is the western half of a reign also spent on the Kaska. No town is named alike as the field, so the outcome is the campaign: the western kingdom was fought, and the northern hills were not left quiet.',
    },
    university: {
      cause: 'Mursili II entered the Hittite kingship as Suppiluliuma’s son, and the borders he received were already under strain. The Kaska along the northern edge required force as a habit of rule. Arzawa, to the west, stood among the powers that could challenge Hatti near the start of the reign. A king in that position faced two wars, and both belong to the military character of his years.',
      what: 'Against the Kaska the reign is a run of northern operations. Against Arzawa it is a western campaign. One narrative calls that western effort successful and ranks Arzawa among the chief dangers to the realm. The other has him turn west to resist aggression from Arzawa after the north had been taken in hand. A personal name for the Arzawan ruler appears on one page only. The overlap is the western campaign and the northern struggle with the Kaska.',
      consequence: 'As the two narratives fix it, Arzawa was met by a campaign and the Kaska were not ignored. Hittite authority in the west was pressed by war rather than by a treaty these pages describe. Where inside Arzawa the armies stood is not a shared town, so the consequence stays with the peoples: a western rival fought, and a northern people fought, under the same king.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Mursili_II', publisher: 'Wikipedia' },
    {
      url: 'https://web.archive.org/web/2026/https://www.britannica.com/biography/Mursilis-II',
      publisher: 'Encyclopaedia Britannica',
    },
  ],
};

export const mursiliIi: EraFigure = {
  id: 'mursili_ii',
  name: 'Mursili II',
  role: 'King of the Hittites',
  country: 'Hittites',
  allegiance: 'Hittites',
  note: 'Wikipedia dates the reign about 1321 to 1295 BC, or about 1330 to 1295 BC, and names Uhhaziti of Arzawa and a battle at Ganuvara. Britannica dates it about 1346 to about 1320 BC and does not print those names. Both make him Suppiluliuma’s son, a fighter of the Kaska, and the king who campaigned against Arzawa. No town is shared for that western war.',
  bio: {
    primary: 'Mursili II, son of Suppiluliuma, was a Hittite king. He fought the Kaska in the north and campaigned against the western kingdom of Arzawa.',
    secondary: 'Mursili II ruled the Hittites as Suppiluliuma’s son. His wars ran in two directions, against the Kaska in the north and against Arzawa in the west, a kingdom counted among the serious dangers of the reign. The life they share is that parentage and those two campaigns.',
    university: 'Mursili II is remembered as Suppiluliuma’s son and as a Hittite king whose years were military. He kept up the struggle with the Kaska along the northern edge, and he took an army west against Arzawa. The length of the reign is not one pair of years, and no town is agreed as the western field. What the life can hold is the father, the northern war, and the campaign against Arzawa.',
  },
  sources: mursiliArzawa.sources,
};

export const ANTIQUITY_2000_1200_EVENTS: EraEvent[] = [
  hammurabiLarsa,
  hammurabiMari,
  thutmoseMitanni,
  idrimiAlalakh,
  saushtatarAshur,
  shalmaneserMitanni,
  suppiluliumaWashukanni,
  mursiliBabylon,
  kadesh1274,
  kadeshTreaty1258,
  israelStele1208,
  shamshiAdadMari,
  ahmoseHyksos,
  suppiluliumaKarkemish,
  hatshepsutPuntExpedition,
  kaneshKarum,
  anittaHattusa,
  hattusiliHattusa,
  akhenatenAmarna,
  tukultiBabylon,
  rimSinIsin,
  setiKadesh,
  senusretSemna,
  ashurUballitBabylon,
  uluburun1320,
  durKurigalzu,
  tutankhamunMemphis,
  thutmoseIEuphrates,
  mursiliArzawa,
];

export const anitta: EraFigure = {
  id: 'anitta',
  name: 'Anitta',
  role: 'King of Kussara',
  country: 'Kussara',
  allegiance: 'Kussara',
  note:
    'The dating is unsettled on the longer record\'s own terms: it prints 1740 to 1725 BC on the middle chronology and about 1730 to 1715 BC on the low middle chronology, then favours about 1700 BC because his father is associated with Samsu-Iluna of Babylon. The shorter record prints 1700 BCE flatly. The longer record alone names Huzziya of Zalpuwa, Piyusti, Neša and the tablet numbers; the shorter record alone reports the curse as falling on whoever rebuilds, and it is also the only one that asks whether the city was rebuilt before Hattusili I took it. Neither identifies the city of Kussara, so the seat of his homeland stays unknown. The longer record also preserves an address naming him dear to the Stormgod of Heaven, and it prints no regnal year for any campaign.',
  bio: {
    primary:
      'Anitta was king of Kussara in Anatolia about 1700 BC. His father Pithana had taken the trading city of Kanesh, and Anitta destroyed the city of Hattusa.',
    secondary:
      'Anitta, son of Pithana and king of Kussara, is usually placed near 1700 BC, though earlier chronologies give him the years between 1740 and 1715 BC. He defeated Huzziya, the last recorded king of Zalpuwa, and the Hattic king Piyusti, whose capital stood on the site of the future Hittite capital of Hattusa. He destroyed that city, sowed the ground with weeds, and laid a curse on the site; a second record says he cursed whoever should rebuild Hattusa and rule there.',
    university:
      'Anitta is the author of the Anitta text, CTH 1, a proclamation preserved on the cushion-shaped tablet KBo 3.22 and the oldest known text in Hittite, indeed the oldest known text in an Indo-European language altogether. It reports how his father conquered Nža, also called Kanesh or Kültepe, and his own moves to secure trade hubs; Alfonso Archi holds it was first written in Akkadian and Old Assyrian script when Anitta ruled from Kanesh, while the copy that survives may have been compiled by Hattusili I, an early king of Hattusa. His dating turns on his father\'s association with Samsu-Iluna of Babylon, which pulls the reign down to about 1700 BC, and his career belongs to the collapse of the Assyrian trade network that had flourished under Shamshi-Adad I.',
  },
  sources: anittaHattusa.sources,
};

export const ANTIQUITY_2000_1200_FIGURES: EraFigure[] = [
  hammurabi,
  rimSin,
  zimriLim,
  anitta,
  suppiluliumaI,
  tushratta,
  mursiliI,
  ramessesIi,
  muwatalliIi,
  hattusiliIii,
  hattusiliI,
  akhenaten,
  tukultiNinurtaI,
  kashtiliashIv,
  setiI,
  senusretIii,
  ashurUballitI,
  tutankhamun,
  thutmoseI,
  mursiliIi,
];

export const ANTIQUITY_2000_1200_LINES: EraLine[] = [
  kaneshKarumPlace,
  anittaHattusaPlace,
  hammurabiLarsaPlace,
  hammurabiMariPlace,
  thutmoseMitanniPlace,
  idrimiAlalakhPlace,
  saushtatarAshurPlace,
  shalmaneserMitanniPlace,
  mursiliBabylonMarch,
  perRamessesKadesh1274,
  kadeshTreaty1258Place,
  israelStele1208Place,
  shamshiAdadMariPlace,
  ahmoseHyksosMarch,
  suppiluliumaKarkemishPlace,
  hattusiliHattusaPlace,
  akhenatenAmarnaPlace,
  tukultiBabylonPlace,
  rimSinIsinPlace,
  setiKadeshPlace,
  ashurUballitBabylonPlace,
  uluburun1320Place,
  durKurigalzuPlace,
  tutankhamunMemphisMarch,
];

export const ANTIQUITY_2000_1200_LINKS: EraLink[] = [
  { lineId: 'kanesh_karum_place', eventId: 'kanesh_karum', at: 0 },
  { lineId: 'anitta_hattusa_place', eventId: 'anitta_hattusa_1700', at: 0 },
  { lineId: 'hammurabi_larsa_place', eventId: 'hammurabi_larsa', at: 0 },
  { lineId: 'hammurabi_larsa_place', eventId: 'hammurabi_larsa', at: 1 },
  { lineId: 'hammurabi_mari_place', eventId: 'hammurabi_mari', at: 0 },
  { lineId: 'hammurabi_mari_place', eventId: 'hammurabi_mari', at: 1 },
  { lineId: 'thutmose_mitanni_place', eventId: 'thutmose_mitanni', at: 0 },
  { lineId: 'mursili_babylon_march', eventId: 'mursili_babylon', at: 0 },
  { lineId: 'mursili_babylon_march', eventId: 'mursili_babylon', at: 1 },
  { lineId: 'per_ramesses_kadesh_1274', eventId: 'kadesh_1274', at: 1 },
  { lineId: 'kadesh_treaty_1258_place', eventId: 'kadesh_treaty_1258', at: 0 },
  { lineId: 'idrimi_alalakh_place', eventId: 'idrimi_alalakh', at: 0 },
  { lineId: 'saushtatar_ashur_place', eventId: 'saushtatar_ashur', at: 0 },
  { lineId: 'shalmaneser_mitanni_place', eventId: 'shalmaneser_mitanni', at: 0 },
  { lineId: 'israel_stele_1208_place', eventId: 'israel_stele_1208', at: 0 },
  { lineId: 'shamshi_adad_mari_place', eventId: 'shamshi_adad_mari', at: 0 },
  { lineId: 'ahmose_hyksos_march', eventId: 'ahmose_hyksos', at: 0 },
  { lineId: 'ahmose_hyksos_march', eventId: 'ahmose_hyksos', at: 1 },
  { lineId: 'suppiluliuma_karkemish_place', eventId: 'suppiluliuma_karkemish', at: 0 },
  { lineId: 'hattusili_hattusa_place', eventId: 'hattusili_hattusa_1650', at: 0 },
  { lineId: 'akhenaten_amarna_place', eventId: 'akhenaten_amarna', at: 0 },
  { lineId: 'tukulti_babylon_place', eventId: 'tukulti_babylon_1225', at: 0 },
  { lineId: 'rim_sin_isin_place', eventId: 'rim_sin_isin', at: 0 },
  { lineId: 'seti_kadesh_place', eventId: 'seti_kadesh', at: 0 },
  { lineId: 'ashur_uballit_babylon_place', eventId: 'ashur_uballit_babylon', at: 0 },
  { lineId: 'uluburun_1320_place', eventId: 'uluburun_1320', at: 0 },
  { lineId: 'dur_kurigalzu_place', eventId: 'dur_kurigalzu', at: 0 },
  { lineId: 'tutankhamun_memphis_march', eventId: 'tutankhamun_memphis', at: 0 },
  { lineId: 'tutankhamun_memphis_march', eventId: 'tutankhamun_memphis', at: 1 },
];
