import type { EraEvent, EraFigure } from '@/lib/eras/types';

export const trafalgar1805: EraEvent = {
  id: 'trafalgar_1805',
  date: '1805-10-21',
  precision: 'day',
  title: 'Battle of Trafalgar',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Britain', 'France', 'Spain'],
  figures: ['horatio_nelson'],
  levels: {
    primary: {
      cause: "Villeneuve commanded a French and Spanish fleet by Cadiz, and the Royal Navy sent Nelson to bring those ships to battle.",
      what: "On 21 October 1805 the fleets met west of Cape Trafalgar, between Cadiz and the Strait of Gibraltar.",
      consequence: "The British victory kept command of the oceans for generations, and Nelson was mortally wounded before the firing ended.",
    },
    secondary: {
      cause: "Through the autumn of 1805 Pierre-Charles Villeneuve, under pressure from Napoleon, kept his combined ships at Cadiz, placed to threaten trade or a move on the Straits. Horatio Nelson joined the watching squadron late in September, with his flag in HMS Victory and Thomas Masterman Hardy beside him.",
      what: "Villeneuve put to sea. On 21 October Nelson caught him off the cape. The allied line reversed towards Cadiz and lost its order. As the British closed, Nelson’s signal told every man that England expected him to do his duty. Close fighting followed, and the Redoutable was among the ships in that melee.",
      consequence: "The Royal Navy broke the greatest seaborne threat to British security in that generation, at the price of the country’s leading admiral. Villeneuve was taken prisoner. Any serious French hope of landing an army in England died with the fleet action.",
    },
    university: {
      cause: "Andrew Lambert, Laughton professor of naval history, sets Trafalgar inside a twenty-two-year contest in which Nelson fused Jervis’s discipline with Hood’s schooling in aggressive fleet work. Lambert’s strategic claim is sharp: a French landing was the lesser fear, and the living danger was destruction of Britain’s worldwide commercial system. The Peace of Amiens had failed in 1803. Spain’s entry then gave Napoleon extra hulls. Villeneuve’s breakout from Toulon, the Atlantic chase, and the return to Cadiz by September 1805 left a Franco-Spanish fleet where it could hit trade or the home islands. It had to be removed.",
      what: "Nelson reached the Cadiz watch in late September and explained a battle plan at his table in Victory, aiming at annihilation rather than a polite line engagement. Villeneuve, already harried by Napoleon towards a landing in southern Italy, sailed. On 21 October 1805, off the cape and west of the ground between Cadiz and the Strait of Gibraltar, the allied formation turned back for harbour and grew confused. The signal from Victory, that England expected every man to do his duty, fixed the memory of the approach. Published loss figures speak of about 1,500 British killed or wounded, Nelson mortally hurt, and some 14,000 men lost from the French and Spanish ships, half of them prisoners. Villeneuve himself was captured. Ship counts in wide circulation give him 33 sail, 18 French and 15 Spanish, against Nelson’s 27.",
      consequence: "Lambert’s judgement is that the Royal Navy annihilated the greatest threat to British security in two centuries and, in the same hours, lost a national hero. Control of the oceans, the base of global power for over a century, follows in that reading, and it matches the older claim that supremacy at sea lasted more than a hundred years. The political corollary was immediate. Napoleon’s scheme to invade England was shattered because the combined fleet no longer existed as a weapon. Trafalgar therefore sits at the junction of a tactical melee, a dead commander and a century-scale maritime settlement.",
    },
  },
  note: "Encyclopaedia Britannica dates the battle to 21 October 1805, west of Cape Trafalgar between Cadiz and the Strait of Gibraltar, names Nelson and Villeneuve, records Nelson mortally wounded and Villeneuve captured, gives about 1,500 British killed or wounded and about 14,000 lost on the Franco-Spanish side, and says the result established British naval supremacy for more than a century and shattered a plan to invade England. Andrew Lambert’s BBC account stresses 21 October 1805, the signal from HMS Victory, Cadiz, Hardy and the Redoutable, and argues that the deeper stake was Britain’s global trade, not only an invasion, while Britain lost her national hero.",
  sources: [
    {
      url: "https://www.britannica.com/event/Battle-of-Trafalgar-European-history",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://www.bbc.co.uk/history/british/empire_seapower/trafalgar_01.shtml",
      publisher: "BBC",
    },
  ],
  story: {
    cause: "Napoleon had a fleet near Spain. Nelson sailed to meet it.",
    what: "On 21 October 1805 they fought west of Cape Trafalgar.",
    consequence: "Britain won the sea fight. Nelson was killed there.",
  },
};

export const horatioNelson: EraFigure = {
  id: 'horatio_nelson',
  name: 'Horatio Nelson',
  role: 'admiral',
  country: 'Britain',
  allegiance: 'Britain',
  story: 'Britain’s admiral fought off Cape Trafalgar on 21 October 1805. He was mortally wounded in the victory.',
  bio: {
    primary:
      'Horatio Nelson commanded the British fleet at Trafalgar on 21 October 1805, and he was mortally wounded in that battle.',
    secondary:
      'Nelson was the Royal Navy admiral sent against Villeneuve’s French and Spanish fleet. On 21 October 1805 he fought that fleet off Cape Trafalgar. The British won the action. Nelson was mortally wounded on Victory and died before the battle had fully ended. His death belongs with the victory, not as a separate story.',
    university:
      'Horatio Nelson was the British admiral whose fleet destroyed the combined French and Spanish line off Cape Trafalgar on 21 October 1805. He had been sent because an invasion of Britain required that enemy fleet to be beaten or blocked. In the action he directed more than one body of ships into Villeneuve’s line, with Victory in the attack. A mortal wound ended his life while the firing was still dying away. One narrative gives the hour as shortly before 4.30pm. The other says only that the wound was mortal and that about 1,500 British seamen were killed or wounded. The hour and that total stay out of the life. What both records share is his command, the victory, and his death from the wound received that day.',
  },
  note: 'One account says he died shortly before 4.30pm. The other says he was mortally wounded, and it does not print the hour.',
  sources: [
    {
      url: 'https://www.britannica.com/event/Battle-of-Trafalgar-European-history',
      publisher: 'Britannica',
    },
    {
      url: 'https://www.bbc.co.uk/history/british/empire_seapower/trafalgar_01.shtml',
      publisher: 'BBC',
    },
  ],
};

export const lepanto1571: EraEvent = {
  id: 'lepanto_1571',
  date: '1571-10-07',
  precision: 'day',
  title: 'Battle of Lepanto',
  kind: 'battle',
  fronts: ['greece_and_aegean'],
  countries: ['Holy League', 'Ottoman Empire'],
  figures: ['john_of_austria'],
  levels: {
    primary: {
      cause: "An Ottoman fleet was pushing against Venetian Cyprus, and a Christian coalition put oared warships to sea to stop it.",
      what: "On 7 October 1571 the Holy League met the Ottoman galleys off Lepanto in Greece and broke their line.",
      consequence: "The allies won a famous victory at sea, the first great Christian success against an Ottoman fleet.",
    },
    secondary: {
      cause: "Venice, Spain, the Papal States, Genoa, Malta, and Savoy had joined a Holy League because the Ottoman navy was reaching for Cyprus. Don Juan of Austria took command of the Christian galleys. Ali Pasha led the Ottoman side.",
      what: "South-west of Greece the two oared fleets closed on 7 October 1571. The League mustered two hundred and seven galleys. The Ottoman force was larger, yet poorer in equipment, and the melee ended in a decisive allied triumph.",
      consequence: "Crews and courts across Catholic Europe took heart. Ottoman power on land and the ability to rebuild a navy were not ended by a single afternoon, and the war for Cyprus was not settled by the guns of Lepanto.",
    },
    university: {
      cause: "Jackson Spielvogel reads Philip II’s subsidies for the coalition as the act that cast the “Most Catholic King” as champion of Catholicism, a role that produced spectacular victories and equally spectacular defeats. The league itself was a fragile bargain among Venetian merchants, Spanish imperial interests, papal diplomacy, and smaller Italian and Maltese contingents. Ottoman strategy that season was aimed at taking Cyprus from Venice, so the naval campaign was a relief operation as much as a crusade.",
      what: "Command sat with Don Juan de Austria opposite Ali Pasha. Published sketches give the Christian line two hundred and seven galleys and describe the Turkish assembly as numerically stronger but less well fitted for the fight. The engagement on 7 October 1571, in the waters near Lepanto, became the first major Christian galley victory of the Ottoman wars in the Mediterranean. Tactically it was a killing battle of rams, boarding, and close gunnery rather than a chase by sailing ships of the line.",
      consequence: "Morale in Europe rose sharply, and painters and preachers treated the day as a turning of the religious tide. Strategic historians are cooler. Ottoman expansion was not halted, a new fleet could be built, and the battle did not restore Cyprus to Venice or reorder the eastern Mediterranean. Philip’s later misfortunes in the Netherlands and with Elizabeth of England show how little one naval triumph settled Habsburg security. Lepanto remains a celebrated tactical success whose political yield was narrower than its legend.",
    },
  },
  note: "Spielvogel links Philip II’s financing of the Holy League to Lepanto and to later setbacks in the Netherlands and against Elizabeth. Britannica counts 207 Christian galleys, names Don Juan and Ali Pasha, and judges the effect on Ottoman expansion to have been small.",
  sources: [
    {
      url: "https://www.britannica.com/event/Battle-of-Lepanto",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Lepanto",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Enemy rowing boats were out. A band of allies set off to meet them.",
    what: "The boats crashed together in a tight water clash.",
    consequence: "The allies smashed the enemy boats. Their huge clash ended in triumph.",
  },
};

export const johnOfAustria: EraFigure = {
  id: 'john_of_austria',
  name: 'John of Austria',
  role: 'commander',
  country: 'Spain',
  allegiance: 'Holy League',
  bio: {
    primary:
      'John of Austria commanded the Christian fleet at Lepanto on 7 October 1571, and that fleet defeated the Ottomans.',
    secondary:
      'John of Austria, also called Don Juan de Austria, led the Christian alliance at the Battle of Lepanto. On 7 October 1571 his fleet met the Ottoman fleet and won. He is the commander both accounts place over the Christian ships. The Ottoman admiral opposite him is not given the same prominence in both, so this life stays with John and the victory.',
    university:
      'John of Austria was the commander of the joint Christian fleet that fought the Ottoman navy at Lepanto on 7 October 1571. English pages use that name. The other page calls him Don Juan de Austria. Under his direction the Christian ships, galleys rowed into battle, broke the Ottoman centre and won the action. One page calls his coalition the Holy League and lists Venice and Spain inside it. The other lists Venice among the participants and describes the allies without resting the whole life on that title. Ship numbers and the later fate of Cyprus are told unevenly and are omitted. The life they share is his command of the Christian fleet and its victory on that day.',
  },
  note: 'The Spanish form of his name, Don Juan de Austria, is the one in the encyclopaedia. The other page says John of Austria.',
  sources: [
    {
      url: 'https://www.britannica.com/event/Battle-of-Lepanto',
      publisher: 'Britannica',
    },
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Lepanto',
      publisher: 'Wikipedia',
    },
  ],
};
