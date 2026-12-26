import type { EraEvent, EraLine, EraLink } from '@/lib/eras/types';

/**
 * American campaigns whose dates are in two publisher families.
 * A coordinate is a Nominatim hit for the place those accounts name.
 * One point is a marker, not a march.
 */

const tenochtitlan: EraEvent = {
  id: 'tenochtitlan_1521',
  date: '1521-08-13',
  precision: 'day',
  title: 'Fall of Tenochtitlán',
  kind: 'siege',
  fronts: ['americas'],
  countries: ['Spain', 'Aztec empire'],
  figures: ['hernan_cortes'],
  note: "Hassig’s Spanish and allied losses sit far below the highest campaign totals, and History.com records the three-month siege and Cuauhtémoc’s capture without figures. Russell, Clodfelter, and later compilers do not agree on how many people died.",
  levels: {
    primary: {
      cause: "After the flight from the island capital, Hernán Cortés came back in May 1521 with Tlaxcaltec partners to starve the lake city.",
      what: "On 13 August 1521 those attackers broke into Tenochtitlán, seized Cuauhtémoc, and pulled down much of the great urban centre.",
      consequence: "Aztec imperial rule in the Valley of Mexico ended, and Castile held a ruined metropolis where that empire had stood.",
    },
    secondary: {
      cause: "Governor Velázquez had already been defied, so a lost gamble would brand the adventurers traitors while victory would make their captain the crown’s hero. He therefore bullied a quarrelsome company into a full blockade, hauled brigantines across country, and courted resentful lords who wanted the Triple Alliance broken.",
      what: "Through the hot months the new squadron fought war-canoes on the lagoon while infantry squeezed the causeways. Hunger and street combat wore the defenders down until the young ruler was taken and ceremonial quarters were demolished house by house.",
      consequence: "Mexica supremacy collapsed, yet the triumph belonged as much to Indigenous confederates as to the Iberian few. Tribute, labour, and Christian settlement replaced the old basin order, and allied towns expected political reward for the blood they had spent.",
    },
    university: {
      cause: "Ross Hassig treats the second approach as an engineering contest in which thirteen armed launches, heavy ordnance, and tens of thousands of Native fighters outweighed a few hundred European foot soldiers. The leader, already compromised by insubordination, had to conceal quarrels inside his own camp while advertising every split among Nahua polities. The earlier expulsion, the drownings in the lake, and the clash at Otumba had already shown how narrow the margin was before that encirclement opened.",
      what: "From late spring into high summer, amphibious raids and a grinding push along the dykes proceeded together. Warriors still numbered, on a widely cited estimate, about eighty thousand, with hundreds of canoes, yet food failed and whole districts burned. Philip Russell’s survey offers roughly one hundred thousand killed in the fighting. Micheal Clodfelter notes some three hundred canoes lost. Wider compilations run from at least forty thousand people slain or captured up to two hundred and forty thousand. Hassig places Castilian dead between four hundred and fifty and eight hundred and sixty, beside about twenty thousand Native losses on the attacking side.",
      consequence: "Sovereignty shifted immediately. The emperor was a prisoner, and the lacustrine seat was razed for a colonial municipality. Nahua confederates had been offered status after the success, and subsequent complaints show how often that bargain frayed. Later scholars therefore describe a joint overthrow whose fruits were never divided as those communities had hoped when they entered the war. The alliance, not a handful of Europeans acting alone, is what made the blockade possible.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/august-13/aztec-capital-falls-to-cortes",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Men from far-off ships surrounded a great city.",
    what: "They broke inside and seized the stone houses.",
    consequence: "The people lost their home. Newcomers stayed in the great city.",
  },
};

const cajamarca: EraEvent = {
  id: 'cajamarca_1532',
  date: '1532-11-16',
  precision: 'day',
  title: 'Cajamarca',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['Spain', 'Inca empire'],
  figures: ['francisco_pizarro', 'atahualpa'],
  note: "MacQuarrie, Diamond, Francis, and Tucker disagree on the Inca numbers and on whether any Spaniard died. History.com states only that fewer than two hundred men faced several thousand, and that Atahualpa was later killed.",
  levels: {
    primary: {
      cause: "Francisco Pizarro reached Cajamarca while the Inca realm was split by a war between royal brothers.",
      what: "On 16 November 1532 he drew Atahualpa into a trap, his men fired on the crowd, and they seized the emperor.",
      consequence: "The captive ruler was later killed, and Spanish colonisation of the Andes began from that seizure.",
    },
    secondary: {
      cause: "Atahualpa had just overthrown his half-brother Huáscar and was gathering a tested host for the march on Cuzco when the strangers entered the mountains. He emptied the town, camped outside it, and meant to keep a few craftsmen while destroying the rest.",
      what: "The column of about one hundred and eighty arrived on Friday 15 November. Next day the emperor came in for what was staged as a welcoming feast. Harquebuses, cavalry, and steel then cut down the unarmed press, and he was a prisoner before night.",
      consequence: "Fighting in the highlands continued long after the execution, yet the blow at Cajamarca broke the centre of Inca command and opened European settlement across South America. A divided realm could not answer the seizure in time.",
    },
    university: {
      cause: "Scholars still argue what force actually stood around the victor of the dynastic struggle. One modern synthesis, following Jared Diamond, treats the people in the square as personal attendants and nobles rather than a field army. John Michael Francis instead calls them ceremonially armed guards and puts them between three and eight thousand. A separate passage in the campaign narrative places nearly eighty thousand battle-tested troops on the heights above the town, fresh from defeating Huáscar. Those pictures cannot all describe the same body of men.",
      what: "Kim MacQuarrie counts the European party at one hundred and six infantry, sixty-two cavalry, four cannon, and twelve harquebuses, a total under two hundred that matches the shorter popular sketch. The killing in the square is put at two to three thousand, with about seven thousand captured. Spanish losses are the sharper quarrel: the tabulated line names one enslaved man dead and one man wounded, MacQuarrie insists no conquistador died, and Spencer C. Tucker allows five or fewer. Most recent writers side with a Spanish toll of none.",
      consequence: "Whatever the arithmetic, the political effect was immediate. A sovereign who had just reunited a battered realm was in enemy hands, and the plan to enslave selected artisans, including a smith, a horseman, and a barber thought able to restore youth, died with the ambush. Resistance persisted for years, but imperial initiative had passed. Historians therefore date the collapse of independent Inca power from this highland seizure rather than from the later fall of Cuzco.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/november-16/pizarro-traps-incan-emperor-atahualpa",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Cajamarca",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A small band of newcomers wanted the great ruler.",
    what: "They hid, then jumped the ruler and seized him.",
    consequence: "The great ruler stayed a captive. The newcomers kept him.",
  },
};

const quebec: EraEvent = {
  id: 'quebec_1759',
  date: '1759-09-13',
  precision: 'day',
  title: 'Battle of Quebec',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['Britain', 'France'],
  figures: ['james_wolfe', 'marquis_de_montcalm'],
  note: 'One account says the defeat led to the British capture of Canada. Another names the ground the Plains of Abraham.',
  levels: {
    primary: {
      cause: 'General James Wolfe led a British army against the French army of the Marquis de Montcalm at Quebec.',
      what: 'On 13 September 1759 Wolfe’s army defeated Montcalm’s French army at Quebec.',
      consequence: 'Both generals were killed in the fighting at Quebec on that day.',
    },
    secondary: {
      cause: 'James Wolfe commanded the British army at Quebec. The French army opposite him was led by the Marquis de Montcalm.',
      what: 'On 13 September 1759 the British defeated the French at Quebec. Wolfe’s army broke Montcalm’s attack.',
      consequence: 'Wolfe and Montcalm were both killed, and the British army held the field at Quebec.',
    },
    university: {
      cause: 'General James Wolfe commanded the British at Quebec, and the Marquis de Montcalm commanded the French army facing him.',
      what: 'On 13 September 1759 the British army under Wolfe defeated the French army under Montcalm at Quebec.',
      consequence: 'Both Wolfe and Montcalm were killed in the battle, and the British army held Quebec.',
    },
  },
  sources: [
    {
      url: 'https://www.britishbattles.com/french-and-indian-war/battle-of-quebec-1759/',
      publisher: 'British Battles',
    },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Plains_of_Abraham', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "An island commander faced the other noble at the river fortress.",
    what: "His fighters beat the fortress garrison one early autumn morning.",
    consequence: "Each commander perished during the clash at that fortress.",
  },
};

const saratoga: EraEvent = {
  id: 'saratoga_1777',
  date: '1777-09',
  precision: 'month',
  title: 'Battles of Saratoga',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['United States', 'Britain'],
  figures: ['john_burgoyne'],
  note: "Wikipedia places the fighting at Stillwater, calls Freeman’s Farm on 19 September a British tactical victory bought at heavy cost, calls Bemis Heights an American victory, and dates Burgoyne’s surrender 17 October, with Simon Fraser killed and William Phillips taken. The American Battlefield Trust has Gates, supported by Arnold and by Morgan’s riflemen, receiving that surrender on 17 October after the failed attack of 7 October, and links the victory to the French alliance that later helped at Yorktown.",
  levels: {
    primary: {
      cause: "In 1777 General John Burgoyne led a British army through New York against the American rebellion. Horatio Gates’s Continental troops waited near Saratoga.",
      what: "On 19 September Burgoyne held Freeman’s Farm, but the price was severe. On 7 October his attack at Bemis Heights failed.",
      consequence: "He could not get away. On 17 October he surrendered to Gates, and the victory helped bring France into the war against Britain.",
    },
    secondary: {
      cause: "Burgoyne’s march was the northern thrust of Britain’s 1777 effort against the rebellion. By mid-September his column, Germans from Hesse-Kassel, Hesse-Hanau and Brunswick among them, had reached the edge of Saratoga village. Gates commanded the Northern Department, with Benedict Arnold beside him and Daniel Morgan’s Virginia riflemen out in front. The fighting ground lay at Stillwater.",
      what: "The 19 September action at Freeman’s Farm was a tactical success for the British and a strategic wound. Burgoyne kept the clearing and spent men he could not replace in the forest. Simon Fraser, one of his best officers, was killed before the campaign closed, and William Phillips passed into captivity. On 7 October a second push against the lines on Bemis Heights was thrown back. Gates’s position still blocked the road south.",
      consequence: "With retreat shut, Burgoyne capitulated on 17 October. The convention that sent his army into captivity destroyed the northern offensive. Paris read the surrender as proof that rebel troops could win a field campaign, and France signed a treaty that brought money, ships and soldiers. That help later weighed at Yorktown.",
    },
    university: {
      cause: "Saratoga was the failure of a strategy of partition. London hoped a column from Canada, meeting pressure farther south, could seize the Hudson line and isolate New England. Burgoyne started with regulars, Loyalists and German auxiliaries hired under a 1776 treaty from Brunswick-Luneburg as well as from the Hessian states. The wilderness supply line, more than any single missed order, made each loss permanent. Gates’s choice to stand on prepared heights, rather than dance in the open, accepted a defensive battle on ground rifles and aggressive subordinates could make lethal.",
      what: "Freeman’s Farm on 19 September was a Pyrrhic gain. British battalions cleared the fields and lost a share of strength Canada could not restore. Bemis Heights on 7 October was a different kind of day, a probe that became a broken wing, with Fraser mortally hurt. On 17 October the capitulation ended the army as a weapon. Who deserves the palm, Gates, who chose and held the position, or Arnold, who fought forward and then brooded on rank, has divided writers ever since. The German contingents shared the captivity with the redcoats.",
      consequence: "Diplomacy moved faster than any further march. French recognition and a treaty of alliance turned a colonial rebellion into a wider war and brought ships and silver Congress could not raise alone. A later siege on the Virginia peninsula is hardly imaginable without that turn. The prisoner convention also embarrassed ministers at home: an entire field force had laid down arms in the interior. Arnold’s offer, three years on, to sell West Point for a cash price grew from pride and a Loyalist marriage, not from this result, but it warns against reading the victory as a simple moral pageant. An army that wins a clearing and cannot feed the next week has already begun to give itself up.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Battles_of_Saratoga",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.battlefields.org/learn/revolutionary-war/battles/saratoga",
      publisher: "American Battlefield Trust",
    },
  ],
  story: {
    cause: "A redcoat commander pushed through the northern colony toward rebel fighters.",
    what: "Early that autumn the sides clashed, and the rebels came out ahead.",
    consequence: "The clash changed the revolt. The host of the redcoat commander was beaten.",
  },
};

const yorktown: EraEvent = {
  id: 'yorktown_1781',
  date: '1781-10-19',
  precision: 'day',
  title: 'Siege of Yorktown',
  kind: 'siege',
  fronts: ['americas'],
  countries: ['United States', 'France', 'Britain'],
  figures: ['charles_cornwallis'],
  note: 'One account dates the siege from 28 September 1781 and calls it the decisive engagement of the American Revolution. Another says that in March 1782 Parliament resolved not to continue the war.',
  levels: {
    primary: {
      cause: 'Lord Cornwallis’s British army was at Yorktown, and American and French forces closed the siege.',
      what: 'On 19 October 1781 Cornwallis’s army marched out of Yorktown and surrendered.',
      consequence: 'The British army under Cornwallis surrendered, and the siege of Yorktown was over.',
    },
    secondary: {
      cause: 'Cornwallis held a British army at Yorktown in Virginia. American forces and their French allies besieged it.',
      what: 'On 19 October 1781 that army marched out and surrendered. The capitulation took place outside Yorktown.',
      consequence: 'The siege ended with the surrender of Cornwallis’s army. Yorktown was no longer a British hold.',
    },
    university: {
      cause: 'Lord Cornwallis commanded the British army at Yorktown. American and French forces conducted the siege against him in 1781.',
      what: 'On 19 October 1781 Cornwallis’s army marched out between the allied lines and surrendered. That day is the capitulation.',
      consequence: 'The surrender ended the siege. Cornwallis’s army left the field as prisoners of the allied forces.',
    },
  },
  sources: [
    {
      url: 'https://www.nps.gov/york/learn/historyculture/history-of-the-siege.htm',
      publisher: 'National Park Service',
    },
    {
      url: 'https://www.battlefields.org/learn/revolutionary-war/battles/yorktown',
      publisher: 'American Battlefield Trust',
    },
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Yorktown', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "A redcoat noble sat in a coastal village. Rebel and allied fighters shut him in.",
    what: "Midway through autumn his men walked forth and gave themselves up.",
    consequence: "The redcoat host had yielded. The trapping of that village was finished.",
  },
};

const alamo: EraEvent = {
  id: 'alamo_1836',
  date: '1836-03-06',
  precision: 'day',
  title: 'Battle of the Alamo',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['Mexico', 'Texas'],
  figures: ['antonio_lopez_de_santa_anna'],
  note: "Stephen L. Hardin, in the Handbook of Texas, calls the 1836 siege and final assault the most celebrated military engagement in Texas history, names Santa Anna, Travis, Bowie, and David Crockett, and links the garrison’s deaths to the later rout at San Jacinto. Wikipedia dates the battle from 23 February to 6 March 1836 at the Alamo Mission in San Antonio, records a Mexican victory, and gives attackers at about 2,000 to 2,100 against a garrison of 185 to 260. Its casualty lines range from an official Mexican 60 killed and 250 wounded to a Texan estimate of 400 to 600, with 182 to 257 defenders killed.",
  levels: {
    primary: {
      cause: "Mexico’s president brought an army to San Antonio to crush a rebellion in Texas. A small force of rebels had shut itself inside an old mission and refused to leave.",
      what: "From late February 1836 the mission was besieged. On 6 March the Mexican columns stormed it. The defence was overwhelmed, and the commanders inside were killed.",
      consequence: "The mission fell, and the rebellion lost its most famous garrison. The deaths stirred Texas. Weeks later a furious counter-attack swept the Mexican army from the field at San Jacinto.",
    },
    secondary: {
      cause: "In December 1835 a Federalist mix of Texian immigrants, American volunteers, and Tejano allies had taken Béxar from a Centralist garrison. The provisional government then fell into quarrels and did not send the relief it had promised. William Barret Travis, not yet nationally known, commanded the Alamo. James Bowie and David Crockett, a Tennessee congressman, were among the celebrated men in the works. Antonio López de Santa Anna led the Mexican return to San Antonio.",
      what: "The siege and final assault ran from 23 February to 6 March 1836 at the Alamo Mission. Santa Anna’s columns carried the compound on the last morning. Travis, Bowie, and Crockett died there, together with officers such as William Carey, George Kimble, and Almaron Dickinson. Mexican troops held the mission when the firing stopped. The episode sits in the Texas Revolution beside Gonzales, Goliad, and the later clash at San Jacinto.",
      consequence: "Travis had warned that neglect would be answered by the bones of his command. The government’s failure to relieve him became part of the political sting. Stephen L. Hardin treats the stand as a moment that animated Texas and fed the wrath which cleared Santa Anna’s army at San Jacinto. The cry to remember the mission travelled far beyond that field.",
    },
    university: {
      cause: "Stephen L. Hardin places the siege inside the strategic muddle of the Texas Revolution, not inside the films that later swallowed it. After the capture of Béxar in December 1835, the rebellion’s provisional government was too factious to honour its promise of relief. Travis and the garrison paid for that dereliction. The combatants’ fame, Crockett the congressman, Bowie the entrepreneur-adventurer, Santa Anna the president, has made the action look like a meeting of celebrities. That fame is a problem for historians. Popular novels, stage plays, and motion pictures stress legendary sacrifice and hide the operational fact that a small post was left unsupported on the road into Texas.",
      what: "The campaign calendar runs from 23 February to 6 March 1836 and ends in a Mexican victory at the mission in San Antonio. Loss figures are unstable and should not be taught as a single roll. An official Mexican return gives 60 killed and 250 wounded. A Texan estimate gives 400 to 600 killed and wounded. Garrison dead are given as 182 to 257. Attackers are put at about 2,000 to 2,100 and the defenders at 185 to 260. Those ranges change the human cost without changing the outcome. Manuel Fernández Castrillón and Martín Perfecto de Cos commanded beside Santa Anna. The mission, not an open plain, shaped the fight: a compound stormed after a siege, not a meeting engagement.",
      consequence: "Hardin argues that the garrison’s deaths reproached the politicians and the parade-ground patriots who had failed to march. The military sequel was San Jacinto, where anger kindled at the mission swept the Mexican army off the field. Since 1836 the exhortation “Remember the Alamo” has been shouted on battlefields far from San Antonio, which shows how a local defeat became a portable memory. Understanding the real action means keeping an isolated post in a divided revolt separate from the legend that made every defender a giant.",
    },
  },
  sources: [
    {
      url: "https://www.tshaonline.org/handbook/entries/alamo-battle-of-the",
      publisher: "Texas State Historical Association",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_the_Alamo",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A commander brought many soldiers to a small fort. It stood in a border town.",
    what: "His soldiers rushed the walls. The people inside could not hold them.",
    consequence: "The little fort belonged to him. Resistance inside it was finished.",
  },
};

const gettysburg: EraEvent = {
  id: 'gettysburg_1863',
  date: '1863-07-01',
  precision: 'day',
  title: 'Battle of Gettysburg',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['United States', 'Confederacy'],
  figures: ['robert_e_lee'],
  note: 'One account calls Gettysburg the turning point of the Civil War and prints a single-hour loss of over 5,000 for Lee. The other says the war did not end there, and it does not print that total. The fighting ran from 1 to 3 July 1863.',
  levels: {
    primary: {
      cause: 'Robert E. Lee’s Confederate army and the Federal army met at Gettysburg in Pennsylvania.',
      what: 'From 1 to 3 July 1863 the armies fought at Gettysburg, and a Confederate attack on the last day failed.',
      consequence: 'The Confederate attack failed, and the battle at Gettysburg ended in a Union victory.',
    },
    secondary: {
      cause: 'Lee led the Confederate army into Pennsylvania. The Federal army met him at Gettysburg.',
      what: 'The battle ran from 1 to 3 July 1863. On the third day a Confederate attack against the Federal line failed.',
      consequence: 'Gettysburg ended as a Union victory. Lee’s army had not taken the field.',
    },
    university: {
      cause: 'Robert E. Lee commanded the Confederate army at Gettysburg, Pennsylvania, against the Federal Army of the Potomac.',
      what: 'Fighting opened on 1 July 1863 and continued through 3 July. On the last day Lee’s attack on the Federal line failed.',
      consequence: 'The failed attack ended the battle in a Union victory. Lee’s army did not remain in possession of the field.',
    },
  },
  sources: [
    {
      url: 'https://www.nps.gov/gett/learn/historyculture/gettysburg-overview.htm',
      publisher: 'National Park Service',
    },
    {
      url: 'https://www.battlefields.org/learn/civil-war/battles/gettysburg',
      publisher: 'American Battlefield Trust',
    },
  ],
  story: {
    cause: "A rebel commander and the national host gathered. This happened in a northern state.",
    what: "For three midsummer days they clashed. On the closing afternoon a rebel rush broke.",
    consequence: "The rebel rush broke. The clash finished with the national side ahead.",
  },
};

const falklands: EraEvent = {
  id: 'falklands_1982',
  date: '1982-04-02',
  precision: 'day',
  title: 'Falklands War',
  kind: 'invasion',
  fronts: ['americas'],
  countries: ['Argentina', 'Britain'],
  figures: [],
  note: "The National Army Museum dates the Argentine invasion to 2 April 1982, about 300 miles off Argentina, and describes a British task force, the San Carlos landing of 3 Commando Brigade on 21 May, and the entry into Stanley on 15 June, followed by surrenders on West Falkland and the clearing of the South Sandwich Islands. Wikipedia dates the war from 2 April to 14 June 1982, calls the result a British victory, and names Leopoldo Galtieri and Margaret Thatcher among the leaders. It gives an Argentine land peak of 13,000 against about 5,000 to 7,500 British troops ashore, and Argentine losses of 649 killed, 1,657 wounded, and 11,313 captured.",
  levels: {
    primary: {
      cause: "The Falkland Islands were British territory in the South Atlantic. Argentina’s military rulers sent forces to seize them and bring them under Buenos Aires.",
      what: "On 2 April 1982 Argentine troops invaded the islands. Britain quickly sent a naval task force, with soldiers aboard, to take them back.",
      consequence: "British troops fought their way back and entered Stanley, the capital. The war ended as a British victory, and Argentine rule on the islands was over.",
    },
    secondary: {
      cause: "Years of argument over sovereignty had not moved the islands, a small British territory far off Argentina’s eastern coast. In 1982 the ruling junta in Buenos Aires chose a surprise landing to put the Malvinas, as Argentina calls them, under its control. The capture on 2 April produced an immediate political and press storm in Britain. The government answered by assembling a joint task force of ships and soldiers rather than by accepting the loss as a finished fact.",
      what: "Argentine forces seized the Falklands on 2 April. Paratroops and Royal Marines of 3 Commando Brigade later landed on East Falkland around San Carlos Water, held a beachhead, and then closed on Stanley. Special forces had already been used against Argentine efforts to strengthen the high ground. British troops waited through a night rather than enter the capital in the dark. Next morning they moved in, disarmed the garrison, and took further surrenders on West Falkland. South Georgia and the South Sandwich Islands were cleared as well.",
      consequence: "The recovery of Stanley was a British victory. The junta’s gamble had failed, prisoners and disarmed soldiers replaced an occupying garrison, and British administration returned. The war was short, but it was fought with a task force sent across an ocean and with real losses on land and at sea. It settled who governed the islands in 1982. It did not end the argument over what they should be called, or whose they ought to be.",
    },
    university: {
      cause: "The invasion was a political bet by a military regime, not a naval accident. After years of diplomacy had left Las Malvinas under the British flag, the junta judged that a sudden capture, about three hundred miles from its own coast, would present London with a fact too expensive to reverse. Distance was the core of that bet. An island group in the South Atlantic could be taken in a day by forces already in the region, while any British answer had to be assembled, sailed, and supplied across half an ocean. The miscalculation was political. The capture did not produce weary acceptance. It produced a backlash that made a task force, once the decision was taken, difficult for the cabinet to recall. Sovereignty talks had failed for decades. They were now replaced by a timetable of ships.",
      what: "The campaign that followed was a joint operation in the full sense: a naval task force carrying an army, special forces shaping the ground, then a land advance from a beachhead to a capital. San Carlos Water, where 3 Commando Brigade including 2 and 3 Para got ashore on 21 May, was the operational hinge. From that foothold the land force had to cross East Falkland under the threat of Argentine aircraft striking the ships that kept it alive. The approach to Stanley was deliberate. Moore’s troops held through the night instead of stumbling into the town in the dark, and entered in daylight to disarm the garrison and move prisoners towards the airfield. West Falkland, and then Southern Thule in the South Sandwich Islands, were sequels, not the main fight. The main fight was the recovery of the capital.",
      consequence: "Victory restored British control and destroyed the junta’s hope that occupation would become recognition. Argentine dead and wounded numbered in the hundreds, and the prisoners in the thousands. The closing calendar is argued over by a single day, around the morning Moore’s troops entered Stanley and he signalled London, but the strategic result is plain: the islands were retaken. Memory has been built in stone on both sides, including the Falkland Islands Memorial Chapel at Pangbourne for the British dead of the South Atlantic. The war did not close the diplomatic quarrel. It closed the military one.",
    },
  },
  sources: [
    {
      url: "https://www.nam.ac.uk/explore/british-army-and-falklands-war",
      publisher: "National Army Museum",
    },
    {
      url: "https://en.wikipedia.org/wiki/Falklands_War",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Faraway isles belonged to a distant sea kingdom.",
    what: "Another country’s men grabbed them one spring morning.",
    consequence: "The sea kingdom sailed warships to win them again.",
  },
};

function place(
  id: string,
  name: string,
  eventId: string,
  from: string,
  mover: string,
  summary: string,
  lat: number,
  lng: number,
  sources: EraLine['sources']
): { line: EraLine; link: EraLink } {
  const line: EraLine = {
    id,
    name,
    from,
    to: from,
    domain: 'land',
    mover,
    summary,
    waypoints: [{ name, lat, lng }],
    sources,
  };
  return { line, link: { lineId: id, eventId, at: 0 } };
}

const placed = [
  place(
    'tenochtitlan_1521_place',
    'Tenochtitlán',
    tenochtitlan.id,
    '1521-08-13',
    'Spain',
    'On 13 August 1521 Spanish forces under Hernán Cortés captured Tenochtitlán, the Aztec capital.',
    19.4326296,
    -99.1331785,
    [
    {
      url: 'https://www.history.com/this-day-in-history/august-13/aztec-capital-falls-to-cortes',
      publisher: 'History.com',
    },
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan', publisher: 'Wikipedia' },
  ]
  ),
  place(
    'cajamarca_1532_place',
    'Cajamarca',
    cajamarca.id,
    '1532-11-16',
    'Spain',
    'On 16 November 1532 Francisco Pizarro captured the Inca emperor Atahualpa at Cajamarca.',
    -7.1566682,
    -78.517306,
    [
    {
      url: 'https://www.history.com/this-day-in-history/november-16/pizarro-traps-incan-emperor-atahualpa',
      publisher: 'History.com',
    },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Cajamarca', publisher: 'Wikipedia' },
  ]
  ),
  place(
    'gettysburg_1863_place',
    'Gettysburg',
    gettysburg.id,
    '1863-07-01',
    'United States',
    'From 1 to 3 July 1863 the Union army defeated Lee’s Confederate army at Gettysburg.',
    39.8308973,
    -77.231012,
    gettysburg.sources
  ),
  place(
    'falklands_1982_place',
    'Falkland Islands',
    falklands.id,
    '1982-04-02',
    'Argentina',
    'On 2 April 1982 Argentina invaded the Falkland Islands, and Britain sent a task force to retake them.',
    -51.9492937,
    -59.5383657,
    [
    { url: 'https://www.nam.ac.uk/explore/british-army-and-falklands-war', publisher: 'National Army Museum' },
    { url: 'https://en.wikipedia.org/wiki/Falklands_War', publisher: 'Wikipedia' },
  ]
  ),
];

export const EARLY_MODERN_AMERICAS: EraEvent[] = [tenochtitlan, cajamarca, quebec, saratoga, yorktown];
export const LONG_NINETEENTH_AMERICAS: EraEvent[] = [alamo, gettysburg];
export const SINCE_1945_AMERICAS: EraEvent[] = [falklands];

const earlyIds = new Set(EARLY_MODERN_AMERICAS.map((event) => event.id));
const nineteenthIds = new Set(LONG_NINETEENTH_AMERICAS.map((event) => event.id));

const yorktown1781March: EraLine = {
  id: 'yorktown_1781_place',
  name: 'Williamsburg to Yorktown',
  from: '1781-10-19',
  to: '1781-10-19',
  domain: 'land',
  routeKind: 'march',
  mover: 'United States',
  summary: 'In September 1781 Washington’s army gathered at Williamsburg and then closed on Yorktown, where Cornwallis surrendered on 19 October.',
  waypoints: [
    { name: 'Williamsburg', lat: 37.2712497, lng: -76.7000350 },
    { name: 'Yorktown', lat: 37.2356655, lng: -76.5136495 },
  ],
  sources: yorktown.sources,
};

const yorktown1781Links: EraLink[] = [
  { lineId: 'yorktown_1781_place', eventId: 'yorktown_1781', at: 0 },
  { lineId: 'yorktown_1781_place', eventId: 'yorktown_1781', at: 1 },
];

const quebec1759March: EraLine = {
  id: 'quebec_1759_place',
  name: 'Anse au Foulon to Quebec',
  from: '1759-09-13',
  to: '1759-09-13',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'On the night of 12 September 1759 Wolfe’s boats landed at the Anse au Foulon, and the next morning his army fought Montcalm on the high ground at Quebec.',
  waypoints: [
    { name: 'Anse au Foulon', lat: 46.7862122, lng: -71.2311895 },
    { name: 'Quebec', lat: 46.8137431, lng: -71.2084061 },
  ],
  sources: quebec.sources,
};

const quebec1759Links: EraLink[] = [
  { lineId: 'quebec_1759_place', eventId: 'quebec_1759', at: 0 },
  { lineId: 'quebec_1759_place', eventId: 'quebec_1759', at: 1 },
];

const saratoga1777March: EraLine = {
  id: 'saratoga_1777_place',
  name: 'Fort Edward to Saratoga',
  from: '1777-09-19',
  to: '1777-09-19',
  domain: 'land',
  routeKind: 'march',
  mover: 'Britain',
  summary: 'In September 1777 Burgoyne’s army left Fort Edward and marched south toward Saratoga, where the Americans met it.',
  waypoints: [
    { name: 'Fort Edward', lat: 43.2672060, lng: -73.5847090 },
    { name: 'Saratoga', lat: 43.0833231, lng: -73.8712155 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battles_of_Saratoga', publisher: 'Wikipedia' },
    {
      url: 'https://www.battlefields.org/learn/revolutionary-war/battles/saratoga',
      publisher: 'American Battlefield Trust',
    },
  ],
};

const saratoga1777Links: EraLink[] = [
  { lineId: 'saratoga_1777_place', eventId: 'saratoga_1777', at: 0 },
  { lineId: 'saratoga_1777_place', eventId: 'saratoga_1777', at: 1 },
];

const alamo1836March: EraLine = {
  id: 'alamo_1836_place',
  name: 'Gonzales to the Alamo',
  from: '1836-03-06',
  to: '1836-03-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'Texas',
  summary: 'In March 1836 the Gonzales ranging company broke through the Mexican cordon into the Alamo, and on 6 March Santa Anna’s army took the mission.',
  waypoints: [
    { name: 'Gonzales', lat: 29.5068721, lng: -97.4496293 },
    { name: 'The Alamo', lat: 29.4260191, lng: -98.4858875 },
  ],
  sources: [
    {
      url: 'https://www.tshaonline.org/handbook/entries/alamo-battle-of-the',
      publisher: 'Texas State Historical Association',
    },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Alamo', publisher: 'Wikipedia' },
  ],
};

const alamo1836Links: EraLink[] = [
  { lineId: 'alamo_1836_place', eventId: 'alamo_1836', at: 0 },
  { lineId: 'alamo_1836_place', eventId: 'alamo_1836', at: 1 },
];

const earlyMarchIds = new Set(['quebec_1759', 'saratoga_1777']);
const nineteenthMarchIds = new Set(['alamo_1836']);

export const EARLY_MODERN_LINES: EraLine[] = [
  ...placed
    .filter((item) => earlyIds.has(item.link.eventId) && !earlyMarchIds.has(item.link.eventId))
    .map((item) => item.line),
  quebec1759March,
  saratoga1777March,
  yorktown1781March,
];
export const EARLY_MODERN_LINKS: EraLink[] = [
  ...placed
    .filter((item) => earlyIds.has(item.link.eventId) && !earlyMarchIds.has(item.link.eventId))
    .map((item) => item.link),
  ...quebec1759Links,
  ...saratoga1777Links,
  ...yorktown1781Links,
];
export const LONG_NINETEENTH_LINES: EraLine[] = [
  ...placed
    .filter((item) => nineteenthIds.has(item.link.eventId) && !nineteenthMarchIds.has(item.link.eventId))
    .map((item) => item.line),
  alamo1836March,
];
export const LONG_NINETEENTH_LINKS: EraLink[] = [
  ...placed
    .filter((item) => nineteenthIds.has(item.link.eventId) && !nineteenthMarchIds.has(item.link.eventId))
    .map((item) => item.link),
  ...alamo1836Links,
];
export const SINCE_1945_LINES: EraLine[] = placed
  .filter((item) => item.link.eventId === falklands.id)
  .map((item) => item.line);
export const SINCE_1945_LINKS: EraLink[] = placed
  .filter((item) => item.link.eventId === falklands.id)
  .map((item) => item.link);
