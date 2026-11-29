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
  mapNote: 'Larsa is the southern city Rim-Sin ruled until Hammurabi besieged it and took the kingdom for Babylon.',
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
  mapNote: 'Mari is the city in Syria that Hammurabi captured and destroyed after he broke with Zimri-Lim.',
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

const hammurabiLarsaPlace: EraLine = {
  id: 'hammurabi_larsa_place',
  name: 'Larsa',
  from: '-1763',
  to: '-1763',
  domain: 'land',
  mover: 'Babylon',
  summary: 'In 1763 BCE Hammurabi of Babylon besieged Larsa, Rim-Sin’s last stronghold, and the city fell.',
  waypoints: [{ name: 'Larsa', lat: 31.2826492, lng: 45.8546285 }],
  sources: hammurabiLarsa.sources,
};

const hammurabiMariPlace: EraLine = {
  id: 'hammurabi_mari_place',
  name: 'Mari',
  from: '-1761',
  to: '-1761',
  domain: 'land',
  mover: 'Babylon',
  summary: 'In 1761 BCE Hammurabi captured Mari in Syria and destroyed the city of his former ally Zimri-Lim.',
  waypoints: [{ name: 'Mari', lat: 34.5501345, lng: 40.8884266 }],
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

const kadesh1274Place: EraLine = {
  id: 'kadesh_1274_place',
  name: 'Kadesh',
  from: '-1274',
  to: '-1274',
  domain: 'land',
  mover: 'Egypt',
  summary: 'In 1274 BCE Ramesses II and Muwatalli II fought at Kadesh in Syria, and neither king won a clear victory.',
  waypoints: [{ name: 'Kadesh', lat: 34.5574662, lng: 36.5195675 }],
  sources: kadesh1274.sources,
};

export const ANTIQUITY_2000_1200_EVENTS: EraEvent[] = [
  hammurabiLarsa,
  hammurabiMari,
  mursiliBabylon,
  kadesh1274,
];

export const ANTIQUITY_2000_1200_FIGURES: EraFigure[] = [
  hammurabi,
  rimSin,
  zimriLim,
  mursiliI,
  ramessesIi,
  muwatalliIi,
];

export const ANTIQUITY_2000_1200_LINES: EraLine[] = [
  hammurabiLarsaPlace,
  hammurabiMariPlace,
  mursiliBabylonMarch,
  kadesh1274Place,
];

export const ANTIQUITY_2000_1200_LINKS: EraLink[] = [
  { lineId: 'hammurabi_larsa_place', eventId: 'hammurabi_larsa', at: 0 },
  { lineId: 'hammurabi_mari_place', eventId: 'hammurabi_mari', at: 0 },
  { lineId: 'mursili_babylon_march', eventId: 'mursili_babylon', at: 0 },
  { lineId: 'mursili_babylon_march', eventId: 'mursili_babylon', at: 1 },
  { lineId: 'kadesh_1274_place', eventId: 'kadesh_1274', at: 0 },
];
