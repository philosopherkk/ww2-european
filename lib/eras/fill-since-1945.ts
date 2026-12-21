import type { EraEvent, EraFigure, EraLine, EraLink } from '@/lib/eras/types';

export const dienBienPhu1954: EraEvent = {
  id: "dien_bien_phu_1954",
  date: "1954-05-07",
  precision: "day",
  title: "Viet Minh defeat the French at Dien Bien Phu",
  kind: "siege",
  fronts: ["asia"],
  countries: ["France", "Vietnam"],
  figures: ["ho_chi_minh"],
  note: "History.com times the siege at 57 days, dates the French occupation of the outpost to November 1953, and stresses Chinese aid, American military aid, and the hope of supply by air. The Office of the Historian times a four-month siege led by Ho Chi Minh, states that France then left the region, and links Eisenhower’s domino image to a further twenty years of American involvement. The fall of the garrison on 7 May 1954 is the point they share.",
  levels: {
    primary: {
      cause: "French troops had planted a base in a valley beside the Laotian frontier, and Vietnamese fighters cut every road that could feed the position.",
      what: "On 7 May 1954 Ho Chi Minh’s Viet Minh overran the garrison after holding it under siege, and the defenders could not be saved by aircraft.",
      consequence: "With the mountain camp lost, France abandoned the struggle and pulled its forces out of Indochina.",
    },
    secondary: {
      cause: "From 1949 a nationalist guerrilla campaign, strengthened by aid from newly communist China, wore down a European expedition that also received weapons and money from the United States. Weary of jungle combat, that expedition in November 1953 seized a small mountain outpost on the Vietnamese border near Laos and trusted aeroplanes to keep it alive.",
      what: "The occupiers soon found every track blocked. Supply from the air was a hope, not a road. In the northwest the encircled stronghold then fell to the communist nationalist army. The date of the collapse was 7 May 1954, and the place was the outpost the French had chosen because they were tired of fighting under the trees.",
      consequence: "Paris left the region after the outpost surrendered. A colonial effort to hold Vietnam, Laos, and Cambodia closed on that valley floor. The victory belonged to the movement that had accepted a long encirclement rather than a single open battle in the lowlands.",
    },
    university: {
      cause: "The valley battle sits inside two linked crises: a late colonial war, and an American decision to treat Southeast Asia as one strategic board. President Eisenhower argued that if Vietnam passed to communism, neighbouring countries would follow like falling dominoes. Support for the failing French regime was also the price of French help with the North Atlantic Treaty and with the rebuilding of West Germany. By the Korean armistice of 1953, aid from Washington had already tied the United States to a defence it did not know how to leave. Chinese help for the guerrilla movement and American help for the expedition made the bowl a proxy battlefield before the last assault.",
      what: "The camp was heavily fortified and sat deep in a bowl, astride communications that ran towards the Laotian border. Besiegers closed the tracks while the garrison still believed aircraft could keep it fed. Chronologies of the ordeal differ: fifty-seven days of encirclement, or four months. Command is ascribed both to Ho Chi Minh himself and to the Viet Minh as a collective force. On 7 May 1954 the fortified position fell. Neither the span nor the naming of the commander changes the military result. The colonial garrison was finished.",
      consequence: "France then withdrew from Vietnam, Cambodia, and Laos. The United States did not copy that exit. Fear of regional instability, expressed in Eisenhower’s domino image, drew Washington further in against communist nationalists. American policy would not leave Vietnam for another twenty years. Logistics had decided the fight: a fort without an open road, supplied in theory by air, could not outlast an army that owned the surrounding hills. Diplomacy decided the sequel. Colonial administration ended, and a different outside power picked up the commitment.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/may-7/french-defeated-at-dien-bien-phu",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1953-1960/dien-bien-phu",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "France held a fort near Laos. Fighters had it surrounded.",
    what: "On 7 May 1954 the fort at Dien Bien Phu fell.",
    consequence: "French soldiers lost the battle. Their rule in that land was ending.",
  },
};

export const hoChiMinh: EraFigure = {
  id: "ho_chi_minh",
  name: "Ho Chi Minh",
  role: "Viet Minh leader",
  country: "Vietnam",
  allegiance: "Viet Minh",
  note: "One account calls him a Vietnamese nationalist and says he led a four-month siege. The other calls him a communist leader, gives his Viet Minh the victory, counts 57 days, and names General Vo Nguyen Giap. The second commander and the length of the siege are not folded into one story.",
  story: 'The winning side’s siege ended the French stand there.',
  bio: {
    primary: "Ho Chi Minh’s Viet Minh defeated the French at Dien Bien Phu on 7 May 1954, when that besieged position fell.",
    secondary: "Ho Chi Minh is the man both records name when the French were defeated at Dien Bien Phu on 7 May 1954. One calls him a nationalist who led the siege. The other calls him the communist leader whose Viet Minh forces won, and it also names a general in the field. This life keeps the day, the place, and his place on the winning side. It does not take up the second commander, or a length for the siege, because those points are not in both records.",
    university: "The life that can be told from both narratives is short and firm. On 7 May 1954 the French position at Dien Bien Phu fell, and Ho Chi Minh is the figure each narrative attaches to the Viet Minh who beat it. Beyond that, the portraits split. A diplomatic account styles him a Vietnamese nationalist and has him leading a four-month siege. A popular account styles him a communist leader, gives the victory to his Viet Minh, times the siege at 57 days, and puts General Vo Nguyen Giap in command of the encirclement, with artillery. Geneva’s division of Vietnam along the 17th parallel is an aftermath both mention, but this life stops at the man and the May defeat rather than retelling the conference. The second general stays out because one page never prints his name.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/may-7/french-defeated-at-dien-bien-phu",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1953-1960/dien-bien-phu",
      publisher: "Office of the Historian",
    },
  ],
};

export const bayOfPigs1961: EraEvent = {
  id: "bay_of_pigs_1961",
  date: "1961-04-17",
  precision: "day",
  title: "Exiles land at the Bay of Pigs",
  kind: "invasion",
  fronts: ["americas"],
  countries: ["Cuba", "United States"],
  figures: ["fidel_castro", "dwight_d_eisenhower"],
  note: "History.com gives about 1,200 exiles, the loss of supply ships to the Cuban air force, withheld American air support, the absence of an uprising, more than 100 killed, and more than 1,100 captured. The Office of the Historian names Brigade 2506, the launch from Guatemala, defeat within two days under Castro’s direct command, and the later public turn to socialism and to the Soviet Union. Both record Kennedy’s approval and the landing on 17 April 1961.",
  levels: {
    primary: {
      cause: "A secret landing, prepared by the CIA and approved by President Kennedy, was meant to overthrow Fidel Castro, whose government had broken Cuba’s old ties with the United States.",
      what: "On 17 April 1961 the exile force came ashore at the Bay of Pigs and ran into a rapid Cuban counter-attack directed by Castro himself.",
      consequence: "The invaders lost. Castro’s hold on Cuba grew firmer, and his government moved openly towards socialism and towards Moscow.",
    },
    secondary: {
      cause: "Planners hoped a lightly armed exile contingent would be the spark for an ordinary rising against the new regime. Many military advisers thought an amphibious assault of that kind had little chance, yet the operation went ahead. The political bet was that Cubans on the island would join the beachhead and finish the regime from within.",
      what: "About 1,200 exiles, carrying American weapons and using American landing craft, waded onto the beach in April 1961. The tiny Cuban air force sank most of the supply ships. Air cover from the United States, which the landing needed, was withheld. The popular rising did not come. Castro’s military answered faster than the plan allowed, and the beachhead collapsed.",
      consequence: "Over 100 of the attackers were killed, and more than 1,100 were captured. The premier called the raiders agents of Yankee imperialism and used the episode to tighten his control. He also asked for further Soviet military aid. A landing designed as a rallying point became a gift of legitimacy to the government it had tried to remove.",
    },
    university: {
      cause: "A left-wing revolution had in 1959 driven out Fulgencio Batista and installed Fidel Castro as premier. The new regime expropriated United States economic assets and built links with the Soviet Union, which Washington read as the loss of a client and as a threat across Latin America. Kennedy learned of a CIA scheme for a clandestine invasion, consulted advisers, and let it proceed. The force, Brigade 2506, was launched from Guatemala. Skyhawks from the carrier Essex flew sorties over the combat area, a naval detail that shows how closely American ships sat to a landing still presented as an exile affair.",
      what: "Components of Brigade 2506 landed at the Bay of Pigs on 17 April 1961. Cuban armed forces under Castro’s direct command defeated them within two days. The failure was not a long campaign. It was a collapsed assault, over almost from the first contact, once the hoped-for rising failed to appear and the exile brigade met regular troops. The premier did not delegate the battle. His personal command became part of the political story of the victory, and the brigade’s name entered the record of the defeat.",
      consequence: "The administration in Havana was stronger after the beaches were lost than it had been before the boats left Guatemala. It proceeded to proclaim, in public, an intention to adopt socialism and to pursue closer ties with the Soviet Union. What had been a drift away from Washington became an open alignment. The invasion also fixed, for later crisis, the belief in both capitals that Cuba was now a Soviet partner in the Caribbean. The exile project did not reverse 1959. It confirmed it.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/april-17/the-bay-of-pigs-invasion-begins",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1961-1968/bay-of-pigs",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "Kennedy allowed an exile attack. The aim was to topple Castro.",
    what: "On 17 April 1961 the exiles landed. The place was the Bay of Pigs.",
    consequence: "Castro’s men defeated the attackers. His government survived.",
  },
};

export const fidelCastro: EraFigure = {
  id: "fidel_castro",
  name: "Fidel Castro",
  role: "Cuban leader",
  country: "Cuba",
  allegiance: "Cuba",
  note: "One account calls him premier and says the landing force was under his direct command. The other calls him the Cuban leader and describes counterattacks by his military. A count of the exiles, and of the dead and captured, appears in only one account.",
  story: 'His military threw back the beach landing meant to topple him.',
  bio: {
    primary: "On 17 April 1961 Fidel Castro’s forces defeated Cuban exiles who landed at the Bay of Pigs to overthrow him.",
    secondary: "Fidel Castro was the Cuban leader the exile landing of 17 April 1961 was meant to overthrow. The men came ashore at the Bay of Pigs, and his forces defeated them. President Kennedy had approved the attack, but this life is Castro’s, not a second telling of Kennedy. One record styles Castro premier and says the troops who won were under his direct command. The other speaks of counterattacks by his military. The office and the command phrase are not shared, so the life keeps the day, the bay, and the defeat of the exiles.",
    university: "Castro enters both narratives as the man whose government the Bay of Pigs landing, on 17 April 1961, was launched to destroy, and as the man whose forces destroyed that landing instead. One narrative, from the diplomatic record, calls him premier, says he was judged a Soviet client, and states that Cuban armed forces under his direct command beat a named brigade within two days. The other, a day-by-day popular account, calls him the Cuban leader, says about twelve hundred exiles waded ashore to rally the people against him, and reports rapid counterattacks by his military, then an utter failure with prisoners and dead. Premier, the brigade, the two-day span, the headcount, and the casualty list each fail to appear twice. The lasting point is the April day: exiles landed to topple him, and his men stopped them.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/april-17/the-bay-of-pigs-invasion-begins",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1961-1968/bay-of-pigs",
      publisher: "Office of the Historian",
    },
  ],
};

export const soweto1976: EraEvent = {
  id: "soweto_1976",
  date: "1976-06-16",
  precision: "day",
  title: "Police shoot students in Soweto",
  kind: "rising",
  fronts: ["africa"],
  countries: ["South Africa"],
  figures: ["hector_pieterson", "hastings_ndlovu", "sam_nzima", "tsietsi_mashinini"],
  note: "South African History Online dates the uprising to 16 June 1976, says it began in Soweto and spread countrywide, and calls it a massacre of schoolchildren now marked as National Youth Day. It notes exile organisations, the South African Students’ Movement, and reports that some students seized police weapons. Wikipedia ties the march to Afrikaans as the medium of instruction, estimates 20,000 students, and states that 176 pupils were killed in Soweto by the end of 16 June, with 575 deaths from violence by February 1977. It names Hector Pieterson, photographed by Sam Nzima, records Security Council Resolution 392, and notes that Kissinger’s meeting with Vorster a week later did not discuss Soweto.",
  levels: {
    primary: {
      cause: "Black schoolchildren in Soweto were ordered to learn in Afrikaans, a language many of them called the speech of their rulers. They organised a protest march.",
      what: "On 16 June 1976 those students marched in the streets of Soweto. Police shot into the crowd and killed schoolchildren, among them Hector Pieterson.",
      consequence: "The killings did not stay inside one township. Unrest spread across South Africa, and the country still marks the day.",
    },
    secondary: {
      cause: "In 1976 the state required Afrikaans as a medium of instruction in black schools, and pupils in Soweto treated that rule as an attack. The South African Students’ Movement, an organisation of high-school students, had been stirring opposition to it. Afrikaans was widely felt to be the language of white power. A march was the students’ answer, a demonstration meant to show that classrooms had become a political frontier.",
      what: "On 16 June 1976 pupils poured into the streets of the township and police met them with gunfire. Hector Pieterson was among the children shot. A photograph of his body being carried, his sister running beside the man who held him, became the image of the day. The government defended the police and the harshness of the response. There were reports that some students seized weapons and fired back. The township was in revolt, and the dead of the first day were schoolchildren.",
      consequence: "The rising spread countrywide and changed South Africa’s political landscape. Organisations in exile had to answer a revolt that had begun with pupils rather than with their own plans. Inside the country, 16 June made the brutality of apartheid unmistakable. South Africa now keeps the date as National Youth Day, a public remembrance of the schoolchildren who were killed and of the uprising that started in Soweto.",
    },
    university: {
      cause: "The language decree turned a school regulation into a question of who owned the state. Afrikaans as the medium of instruction was read by black pupils, with reason, as the speech of the ruling order imposed on the one institution that touched almost every family. That is why a syllabus decision produced a march rather than a petition that officials could file. The South African Students’ Movement gave the anger a body, but the crowd of 16 June was larger than any committee. It was a generation that had grown up under Bantu Education and had decided the classroom was part of apartheid, not a refuge from it. Comparative protest studies often look for a single spark. Here the spark was administrative, and the fuel was a political order that had already closed peaceful routes to change.",
      what: "The police response converted a march into a massacre and, by doing so, into a national rising. Sam Nzima’s photograph of Hector Pieterson, carried by Mbuyisa Makhubo with Antoinette Sithole alongside, did the work that casualty tables never do: it made a single child’s death stand for the volley. The state’s public defence of the shooting, and reports that some pupils seized police weapons and fired back, show a day sliding from demonstration to street battle. Counts of the dead diverge sharply, from official restraint to claims of well over a hundred pupils in Soweto before night and several hundred more across the country in the months that followed. No honest account pretends those figures are one number. What they share is the identity of many of the dead. They were students.",
      consequence: "Soweto reordered the politics of the 1970s. A revolt of schoolchildren spread far beyond the township, pulled exile organisations into a new tempo, and gave the anti-apartheid cause an image that foreign governments could not easily set aside. The United Nations Security Council answered with Resolution 392, a formal condemnation of the shooting and of the system behind it. A week later Henry Kissinger met Prime Minister Vorster in West Germany to discuss Rhodesia, and the uprising was not on that agenda, a silence that measured how slowly great-power diplomacy caught up with the streets. South Africa’s later choice of 16 June as National Youth Day is the domestic settlement of the same memory: the state that once justified the police now asks the country to remember the pupils.",
    },
  },
  sources: [
    {
      url: "https://sahistory.org.za/article/june-16-soweto-youth-uprising",
      publisher: "South African History Online",
    },
    {
      url: "https://en.wikipedia.org/wiki/Soweto_uprising",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Children hated a strange language forced into their classrooms.",
    what: "They walked toward a sports ground. Officers fired. A boy of twelve died.",
    consequence: "Anger then raced through towns far from that neighbourhood.",
  },
};

export const hectorPieterson: EraFigure = {
  id: "hector_pieterson",
  name: "Hector Pieterson",
  role: "student",
  country: "South Africa",
  allegiance: "Soweto students",
  note: "Both accounts say he was 12 and was shot dead by police on 16 June 1976. One says Hastings Ndlovu was shot first. The other names the two boys together among the first. Sam Nzima’s photograph is in both. One page also writes the surname Petersen.",
  bio: {
    primary: "Hector Pieterson, a student aged 12, was shot dead by police in Soweto on 16 June 1976, the day of the march to Orlando Stadium.",
    secondary: "Hector Pieterson was a student of 12 who was shot dead by police in Soweto on 16 June 1976, during the protest that marched on Orlando Stadium. Both records give that age and that day. A photograph taken by Sam Nzima became the image by which many people knew the uprising. One record calls him an international icon because of the picture. The other calls the picture the symbol of the day. A second boy, Hastings Ndlovu, is named beside him, but the records do not agree who was shot first.",
    university: "Pieterson’s life, as both pages will support it, is the day he was killed, not a childhood told from the start. He was a student, aged 12, and police shot him dead in Soweto on 16 June 1976, when students marched towards a rally at Orlando Stadium to resist Afrikaans in the schools. Sam Nzima’s photograph of him is in each account and is what carried his name far beyond the township, one account saying it made him an international icon and the other that it became the symbol of the uprising. Hastings Ndlovu, aged 15, is also named as shot that day. One page says Ndlovu was the first student hit, and the other lists the two boys together among the first, at Orlando West High School. The order and the school are therefore not asserted.",
  },
  sources: [
    {
      url: "https://sahistory.org.za/article/june-16-soweto-youth-uprising",
      publisher: "South African History Online",
    },
    {
      url: "https://en.wikipedia.org/wiki/Soweto_uprising",
      publisher: "Wikipedia",
    },
  ],
};

export const india1947: EraEvent = {
  id: "india_1947",
  date: "1947-08-15",
  precision: "day",
  title: "India becomes independent",
  kind: "succession",
  fronts: ["asia"],
  countries: ["India", "United Kingdom", "Pakistan"],
  figures: ["jawaharlal_nehru", "mahatma_gandhi"],
  note: "HISTORY.com links Nehru to Gandhi and to the Quit India arrests that followed 8 August 1942, and it notes turmoil beside the celebrations. The BBC records Mountbatten’s case for partition, Nehru’s reluctant agreement, the October 1947 Kashmir deployment, a United Nations ceasefire, socialist reform, and his death in 1964. His premiership on 15 August 1947 is the point they share.",
  levels: {
    primary: {
      cause: "Nationalist campaigning had made colonial rule of the subcontinent impossible to keep, and Jawaharlal Nehru stood ready to head a sovereign ministry.",
      what: "Independence was proclaimed on 15 August 1947, and that statesman accepted the inaugural premiership, ending direct administration from the empire.",
      consequence: "Authority passed to an Indian cabinet. The handover of sovereignty was complete, and an Indian ministry now spoke for the state.",
    },
    secondary: {
      cause: "By the mid-1940s mass politics had rendered governance from Whitehall untenable. Jawaharlal Nehru had become the public spokesman of the self-rule campaign, so any settlement had to place him at the head of a ministry once legal authority changed hands.",
      what: "The transfer fell on 15 August 1947. When that morning came, Nehru assumed office as first prime minister, so the public announcement of independence was matched by a named head of government.",
      consequence: "Thereafter India conducted politics under his premiership. Colonial command yielded to a ministry answerable to Indians. Ministers issued decisions in the state’s own name, without sending them back to London.",
    },
    university: {
      cause: "Historians of decolonisation treat the late 1940s as the moment when Britain could no longer administer South Asia against organised nationalist opposition. HISTORY.com frames Jawaharlal Nehru as Mahatma Gandhi’s political heir and recalls the Quit India resolution of 8 August 1942, after which the colonial authorities arrested Congress leaders, including Nehru and Gandhi. The BBC opens with his birth in Allahabad and his schooling at Harrow, Trinity College, Cambridge, and the Inner Temple, then presents the statesman who would take office. The biographical route into 1947 differs. The destination, a nationalist leader entering the premiership, does not.",
      what: "On 15 August 1947 Nehru became prime minister of independent India, a calendar point given by the BBC and by HISTORY.com. The BBC adds that Louis Mountbatten, the last viceroy, urged division as the fastest workable course and that Nehru agreed with reluctance. HISTORY.com emphasises the celebration of newly acquired freedom together with considerable turmoil, and it does not name Mountbatten. The open question is which political bargain belongs beside the oath. The oath itself, and the date of it, are not in dispute.",
      consequence: "The BBC states that Nehru kept the premiership until his death in 1964, introduced moderate socialist reform and industrialisation, served as foreign minister, and in October 1947 sent troops into Kashmir during a dispute with Pakistan. A United Nations ceasefire followed, yet the BBC says the territory stayed deeply unstable. HISTORY.com does not record that October deployment or the 1964 death in its sketch of the handover. It leaves the scene as turmoil amid celebration. Scholarship therefore keeps the founding of the premiership apart from the frontier crisis and from the length of Nehru’s life in office.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/articles/jawaharlal-nehru",
      publisher: "History.com",
    },
    {
      url: "https://www.bbc.com/history/historic_figures/nehru_jawaharlal.shtml",
      publisher: "BBC",
    },
  ],
  story: {
    cause: "Britain still held India. Nehru wanted its people to be free.",
    what: "On 15 August 1947 India became independent. Nehru was prime minister.",
    consequence: "He began to lead the new country. British control had finished.",
  },
};

export const jawaharlalNehru: EraFigure = {
  id: "jawaharlal_nehru",
  name: "Jawaharlal Nehru",
  role: "prime minister",
  country: "India",
  allegiance: "India",
  note: "Both accounts make him prime minister on 15 August 1947 and keep him in office until his death in 1964. One dates the death to 27 May and the Congress presidency to 1928. The other gives 14 November 1889, nine years in jail, and a Congress presidency in 1929. The day of death and the Congress year are not folded into one story.",
  story: 'He took the new state’s highest post. He kept it until he died.',
  bio: {
    primary: "On 15 August 1947 Jawaharlal Nehru became the first prime minister of independent India, and he held that office until his death in 1964.",
    secondary: "Jawaharlal Nehru is the man both records name as the first prime minister of independent India on 15 August 1947. He stayed in office until his death in 1964. One record calls him Gandhi’s political heir and sets the partition beside the day he took office. The other calls him Gandhi’s successor and dates the death to 27 May 1964. The May day is not in both, so this life omits it. It keeps Nehru, the August day, and the office he held until 1964.",
    university: "Nehru’s life, on the terms both narratives share, runs to the ministry that began on 15 August 1947. He was born in Allahabad, schooled at Harrow and Trinity College, Cambridge, trained at the Inner Temple, and married to Kamala, with a daughter named Indira. The British jailed him for opposing their rule. One narrative adds a birth day in November 1889, nine years in prison, and Amritsar. The other starts the birth year at 1889 and puts Mountbatten in the talks. A year as Congress president does not match, 1928 against 1929, so it is dropped. On 15 August 1947 he became prime minister of independent India and remained so until 1964. Partition and a dispute over Kashmir attend that day in both narratives. A war with China in 1962, and the harm it did his health, closes the public life both describe.",
  },
  sources: [
    {
      url: "https://www.history.com/articles/jawaharlal-nehru",
      publisher: "History.com",
    },
    {
      url: "https://www.bbc.com/history/historic_figures/nehru_jawaharlal.shtml",
      publisher: "BBC",
    },
  ],
};

export const suez1956: EraEvent = {
  id: "suez_1956",
  date: "1956-07-26",
  precision: "day",
  title: "Nasser nationalises the Suez Canal",
  kind: "diplomacy",
  fronts: ["africa"],
  countries: ["Egypt", "United Kingdom", "France", "Israel"],
  figures: ["gamal_abdel_nasser"],
  note: "History.com stresses tolls for a Nile dam, an Israeli invasion in late October, landings in early November, British and French withdrawal in December, and an Israeli departure in March 1957. The Office of the Historian records the offer of compensation, the Israeli advance of 29 October to within ten miles of the canal, the protecting-the-canal pretext, and American pressure for a United Nations ceasefire on 6 November, shaped by the Hungarian crisis of the same week. The nationalisation on 26 July 1956 is common to both.",
  levels: {
    primary: {
      cause: "A foreign company had run the waterway since it was built, and oil for Europe moved along it cheaply, while Egyptian leaders wanted the route under their own flag.",
      what: "President Gamal Abdel Nasser took the canal company into Egyptian hands on 26 July 1956 and ended British and French control of the ditch.",
      consequence: "Israeli units then crossed the Sinai, British and French forces occupied the canal zone, and pressure from the United States and the United Nations made those armies stop.",
    },
    secondary: {
      cause: "Cairo, London, and Paris had been growing angrier for months. The Egyptian president resented what he regarded as a European attempt to keep colonial authority alive. British and French ministers already suspected that challenge, and they heard the seizure of their joint enterprise as an assault on interests they still meant to defend.",
      what: "On 26 July 1956 he announced that Egypt would own and operate the company which had held the waterway since 1869. A shipping route that carried inexpensive Middle Eastern oil towards Europe left the hands of the two capitals. The decree was a claim of sovereignty over the ditch, not a change of flag on a single ship, and he said the former owners would be paid in full.",
      consequence: "Israeli formations entered the Sinai in late October and pushed towards the waterway. British and French units landed a few days later and occupied the canal belt, claiming they stood between the belligerents. Soviet, American, and United Nations pressure then compelled London and Paris to accept a ceasefire. The occupiers did not remain to govern Egypt.",
    },
    university: {
      cause: "The decree belongs to decolonisation as much as to the history of oil. Nationalisation of a company opened in 1869 was, on one reading, a fiscal stroke: tolls were to finance a massive dam on the Nile. On another reading it was a political rejection of residual European power, and the offer of full economic compensation did not cool cabinets that heard an insult to their influence. The two motives sit together without difficulty. What opened the crisis was the decree itself. Invasion came later, after London and Paris decided that talks would not restore the old regime of the canal.",
      what: "Israeli forces attacked across the Sinai on 29 October 1956 and advanced to within ten miles of the waterway. Under the pretext of protecting the canal from both belligerents, Britain and France landed their own troops a few days afterwards. The pretext covered a prepared intervention. Eisenhower’s administration, unwilling to be tied to a colonial expedition in the same week it denounced Soviet intervention in Hungary, and worried that Moscow might assist Cairo if Washington blessed the attack, pressed the allies towards a United Nations ceasefire.",
      consequence: "That ceasefire was accepted on 6 November. The military venture stopped short of restoring the company to its old owners. British and French troops withdrew in December, and Israeli forces departed in March 1957. Nationalisation survived the expedition. The canal remained an Egyptian waterway, and a late imperial use of force had failed in public, under American, Soviet, and United Nations constraint. The crisis reordered prestige more than it reordered the ditch itself.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/july-26/egypt-nationalizes-the-suez-canal",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1953-1960/suez",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "Britain and France still ran the canal. Egypt wanted it back.",
    what: "On 26 July 1956 Nasser nationalised the Suez Canal.",
    consequence: "Israel attacked. Then British and French soldiers landed. Pressure sent them home.",
  },
};

export const gamalAbdelNasser: EraFigure = {
  id: "gamal_abdel_nasser",
  name: "Gamal Abdel Nasser",
  role: "Egyptian president",
  country: "Egypt",
  allegiance: "Egypt",
  note: "One account calls the act an announcement that the canal company was nationalised, and says compensation was offered. The other says the crisis began with the nationalisation and gives a dam on the Nile as the motive. The dam, the compensation, and the later withdrawal dates are not folded into one story.",
  story: 'He seized the waterway from the two European powers that summer.',
  bio: {
    primary: "Gamal Abdel Nasser, president of Egypt, nationalised the Suez Canal on 26 July 1956 and took it from British and French control.",
    secondary: "Gamal Abdel Nasser is the Egyptian president both records name when the Suez Canal left British and French hands on 26 July 1956. One record has him announcing the takeover of the company that owned and operated the waterway, and offering the owners compensation. The other has him nationalising the canal itself and thereby opening the crisis. A Nile dam he hoped to finance, and that offer of compensation, are each printed once, so this life leaves them out. It keeps the man, the July day, and the canal taken into Egyptian hands.",
    university: "Nasser’s life, as both narratives will support it, is the day he took the canal. He was president of Egypt. On 26 July 1956 he nationalised the Suez Canal, until then held by Britain and France. A diplomatic narrative says he announced the nationalisation of the operating company, promised compensation, and so angered London and Paris that they later planned, with Israel, to overthrow him. A popular narrative says the crisis began when he nationalised the canal, hoping tolls would pay for a dam on the Nile, after which Israel invaded in late October and allied troops landed in early November. The company, the compensation, the dam, and a plot to remove him each fail to appear twice. The lasting point is the July day: the president ended British and French control of the canal.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/july-26/egypt-nationalizes-the-suez-canal",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1953-1960/suez",
      publisher: "Office of the Historian",
    },
  ],
};

export const berlinWall1961: EraEvent = {
  id: "berlin_wall_1961",
  date: "1961-08-13",
  precision: "day",
  title: "Barbed wire divides Berlin",
  kind: "diplomacy",
  fronts: ["german_lands"],
  countries: ["East Germany", "Soviet Union"],
  figures: ["walter_ulbricht"],
  note: "History.com dates an overnight closure on 13 August 1961 by tens of thousands of East German soldiers and police, says crossers were shot on sight, and cites Hope Harrison’s remark that Berlin had been one city. The Office of the Historian dates the discovery to the morning of 13 August, attributes the order to Ulbricht, links Khrushchev’s choice to the wish to avoid nuclear escalation, and states that the wire became cement walls and guard towers in order to stop migrants and western influence. Both place the barbed wire on 13 August 1961.",
  levels: {
    primary: {
      cause: "Refugees were using open Berlin to leave the east for a better life in the west, and Walter Ulbricht meant to shut that route before the outflow emptied his state.",
      what: "On 13 August 1961 East German soldiers and police threw barbed wire around West Berlin and split the city into two sides that people could not cross.",
      consequence: "Movement between the halves stopped at the wire. The barrier was the start of the Berlin Wall, the line that kept the eastern sector sealed from the western sectors.",
    },
    secondary: {
      cause: "After 1945, Germany and Berlin were each split among American, French, British, and Soviet occupation zones. West Berlin stayed under western authority while sitting deep inside the eastern state. In 1948 a land blockade forced a year of air supply. By the late 1950s the city was too populous and too prosperous for another airlift, and a new crisis could not be fed from the sky.",
      what: "Unwilling to risk nuclear escalation over the city, Nikita Khrushchev let the eastern leadership act on the ground. Tens of thousands of soldiers and police encircled the western sectors overnight. Armed guards closed the crossings. Hope Harrison, a historian of the division, has described the earlier Berlin as one city. That description ended when the wire made two cities of it.",
      consequence: "Anyone who tried to cross the new barrier was shot. The refugee stream that had angered the eastern leadership was cut. Western governments kept their sectors, but they lost the open door through which the east had been leaking people. The wire was an immediate political success for the government that had demanded it, and a permanent scar across streets that families had used the day before.",
    },
    university: {
      cause: "The barrier was a demographic and ideological fix. Migration out of the communist sector, through an open western island, threatened the workforce and the credibility of the eastern state. Ulbricht wanted the door shut. Khrushchev, having faced the possibility that a grab for the whole city might become a nuclear crisis, accepted a local seal instead of a march on the western garrisons. The 1948 airlift had shown that starving the island could fail. Sealing it from the surrounding territory was a different instrument: it did not try to evict the western powers, and it did stop the daily loss of people.",
      what: "On the morning of 13 August 1961, residents found that a barbed-wire fence had gone up overnight on Ulbricht’s orders, separating the two halves and preventing movement. The operation used the National People’s Army and the police in construction gangs as well as in guard lines. The fence was soon expanded with cement walls and watchtowers. Anyone attempting to cross was shot on sight. The order and the closure both belong to 13 August 1961, when the two halves of the city ceased to be one open place.",
      consequence: "The wall stopped further western influence on the east and stopped the flow of migrants out of the communist sector. It became the most familiar image of the Cold War in Europe, more than the blockade that had preceded it, because it was visible, permanent, and lethal. Diplomacy did not take it down in 1961. Western forces stayed in their sectors, and the eastern state kept its people by concrete and by guards. The strategic bargain was stability bought by immobility: no shot between the superpowers, and no lawful path from one Berlin to the other.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/articles/berlin-wall-construction",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1953-1960/berlin-crises",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "People were fleeing East Germany through Berlin. The rulers wanted it stopped.",
    what: "On 13 August 1961 wire cut the city. Soldiers stood guard on the line.",
    consequence: "East and West were separated. The wire became a wall.",
  },
};

export const walterUlbricht: EraFigure = {
  id: "walter_ulbricht",
  name: "Walter Ulbricht",
  role: "East German leader",
  country: "East Germany",
  allegiance: "East Germany",
  note: "One account says the fence went up on his orders and was found that morning. The other says he chose the night, and it names Operation Rose and 1 a.m. Khrushchev is named beside him in both accounts, and a life of Khrushchev is already told.",
  bio: {
    primary: "Walter Ulbricht, the East German leader, had Berlin closed with barbed wire on 13 August 1961, dividing the east of the city from the west.",
    secondary: "Walter Ulbricht is the East German leader both records name when barbed wire divided Berlin on 13 August 1961. One record says the fence went up overnight on his orders and was there when the city woke. The other calls him the communist leader who chose that night, and whose soldiers and police ringed West Berlin. A code name and an hour of one in the morning are not shared, so they stay out of this life. The life keeps Ulbricht, the August day, and the wire across Berlin.",
    university: "Ulbricht enters both narratives as the East German leader responsible for the barrier of 13 August 1961. In the diplomatic narrative, Berliners awoke that morning to a barbed-wire fence raised overnight on his orders, separating West and East, a fence soon enlarged with cement and towers. In the popular narrative he is the communist chief angered by the flight through the open city, who received leave to close it and sent soldiers and police to encircle West Berlin at one in the morning. Orders, a stored tonnage of wire, and the hour are each in one narrative. Nikita Khrushchev is named beside him in both, but a life of Khrushchev is already told, so this one does not absorb it. What remains is Ulbricht on 13 August 1961, the leader whose barrier cut Berlin.",
  },
  sources: [
    {
      url: "https://www.history.com/articles/berlin-wall-construction",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1953-1960/berlin-crises",
      publisher: "Office of the Historian",
    },
  ],
};

export const hastingsNdlovu: EraFigure = {
  id: "hastings_ndlovu",
  name: "Hastings Ndlovu",
  role: "student",
  country: "South Africa",
  allegiance: "Soweto students",
  note: "One page says he was the first student shot. The other names him with Hector Pieterson among the first, at Orlando West High School. The order is not stated as agreed.",
  bio: {
    primary: "Hastings Ndlovu, a pupil aged 15, was shot dead by police in Soweto on 16 June 1976, the day students marched against Afrikaans in the schools.",
    secondary: "Hastings Ndlovu was a 15-year-old student killed by police fire in Soweto on 16 June 1976. Pupils that day marched against Afrikaans as a medium of instruction, and both pages set their rally at Orlando Stadium. One page calls him the first student shot, with Hector Pieterson, aged 12, killed in the same incident. The other lists Ndlovu and Pieterson together among the first to die. The order is not the same, so this life keeps the age, the township, and the police killing.",
    university: "What can be said of Ndlovu from the two Soweto pages is the morning of his death, not a childhood. He was a pupil of fifteen. On 16 June 1976 students walked toward a rally at Orlando Stadium because they would not be taught in Afrikaans, and police shot students dead. A South African history page says the first student hit was Hastings Ndlovu, with twelve-year-old Hector Pieterson killed in that same incident. An encyclopaedia page instead says Ndlovu and Pieterson were among the earliest shot, and it places them at Orlando West High School. Neither the sequence nor the schoolyard is printed twice. The shared life is the fifteen-year-old, the June day, and death by police fire in Soweto.",
  },
  sources: [
    {
      url: "https://sahistory.org.za/article/june-16-soweto-youth-uprising",
      publisher: "South African History Online",
    },
    {
      url: "https://en.wikipedia.org/wiki/Soweto_uprising",
      publisher: "Wikipedia",
    },
  ],
};

export const samNzima: EraFigure = {
  id: "sam_nzima",
  name: "Sam Nzima",
  role: "photographer",
  country: "South Africa",
  allegiance: "South Africa",
  note: "One page calls the photograph an international icon. The other calls it an icon and the symbol of the uprising. No birth year for Nzima is printed in both.",
  bio: {
    primary: "Sam Nzima photographed Hector Pieterson, aged 12, after police shot the student dead in Soweto on 16 June 1976, and the picture became the image of the uprising.",
    secondary: "Sam Nzima is the photographer both pages name for the picture of Hector Pieterson, the 12-year-old student police killed in Soweto on 16 June 1976, during the march against Afrikaans. One page says publication of that photograph made the boy an international icon of the rising. The other says the photograph became an icon of the Soweto uprising, and it also calls the picture the symbol of the day. Hastings Ndlovu is named beside Pieterson, but the pages do not agree who was shot first. This life keeps Nzima and the fame of the picture.",
    university: "Nzima enters the two accounts as the person who made the photograph by which many people later knew the Soweto shootings. On 16 June 1976 police fired on students who had marched against Afrikaans, and Hector Pieterson, a pupil of twelve, was among the dead. One narrative says Nzima’s published picture turned Pieterson into an international icon and a rallying point against apartheid. The other narrative says Nzima photographed Pieterson as he was carried away, and that the result became both an icon and the symbol of the uprising. No studio, no later exhibition, and no birth year for the photographer appear in both narratives. Ndlovu is also named as shot that day, with the pages split on who fell first. The life that remains is Nzima’s photograph of the twelve-year-old.",
  },
  sources: [
    {
      url: "https://sahistory.org.za/article/june-16-soweto-youth-uprising",
      publisher: "South African History Online",
    },
    {
      url: "https://en.wikipedia.org/wiki/Soweto_uprising",
      publisher: "Wikipedia",
    },
  ],
};

export const tsietsiMashinini: EraFigure = {
  id: "tsietsi_mashinini",
  name: "Tsietsi Mashinini",
  role: "student leader",
  country: "South Africa",
  allegiance: "Soweto students",
  note: "One page says he addressed Morris Isaacson students as one of the leaders of an action committee. The other says he led them from Morris Isaacson High School. A birth date and a meeting on 13 June are in only one page.",
  bio: {
    primary: "Tsietsi Mashinini was a student leader at Morris Isaacson whose school joined the Soweto march against Afrikaans on 16 June 1976.",
    secondary: "Tsietsi Mashinini is named by both pages as a student leader at Morris Isaacson on 16 June 1976, when pupils marched against Afrikaans and aimed at a rally at Orlando Stadium. One page says he addressed students there, as one of the leaders of an action committee, and that they then set out. The other says he led students from Morris Isaacson High School to join pupils walking from Naledi High School. A birth date and a meeting on 13 June appear in only one page. The life keeps his name, the school, and the march.",
    university: "Mashinini’s part in the rising, as far as both narratives go, is the school he brought into the march. He was a student leader at Morris Isaacson in Soweto. On 16 June 1976 pupils left their classrooms to resist Afrikaans in black schools and to gather for a rally at Orlando Stadium. The South African history narrative has him address the Morris Isaacson students, calling him one of the leaders of the action committee, after which they set out and picked up others along the road. The encyclopaedia narrative has him lead students from Morris Isaacson High School to meet those who had walked from Naledi. An hour of eight in the morning, a given name Teboho, and a birth date are each printed once. What both support is the leader, the school, and the June march.",
  },
  sources: [
    {
      url: "https://sahistory.org.za/article/june-16-soweto-youth-uprising",
      publisher: "South African History Online",
    },
    {
      url: "https://en.wikipedia.org/wiki/Soweto_uprising",
      publisher: "Wikipedia",
    },
  ],
};

export const mahatmaGandhi: EraFigure = {
  id: "mahatma_gandhi",
  name: "Mahatma Gandhi",
  role: "independence leader",
  country: "India",
  allegiance: "Indian National Congress",
  note: "One page says Mahatma Gandhi. The other says Mohandas Gandhi. A viceroy, and any date of his birth or death, is not in both.",
  story: 'Nehru, who followed him, took the highest office on independence day.',
  bio: {
    primary: "Gandhi was the leader Jawaharlal Nehru followed against British rule, and on 15 August 1947 Nehru became prime minister of independent India.",
    secondary: "Gandhi is the leader both pages set above Jawaharlal Nehru in the campaign that ended British rule in India. One page calls him Mahatma Gandhi, says Nehru was his political heir, and recalls a non-cooperation campaign he led. The other calls him Mohandas Gandhi, leader of the Indian National Congress, and says that by the end of the war Nehru was recognised as his successor. On 15 August 1947 that successor became the first prime minister of independent India. A viceroy and any date of Gandhi’s birth or death are not in both pages.",
    university: "The public life these two narratives will support for Gandhi is the leadership Nehru inherited, not a separate biography of courts and prisons. One narrative styles him Mahatma Gandhi, calls Nehru the political heir of that leader, and places Gandhi at the head of the non-cooperation movement in the early 1920s. The other narrative styles him Mohandas Gandhi, the Congress leader who shaped the young Nehru, and says Nehru was recognised as Gandhi’s successor and then took a central part in the talks on independence. A last viceroy appears in that second narrative only. On 15 August 1947 India left British rule and Nehru became its first prime minister, the dated change both pages attach to the succession. Gandhi’s birth, his death, and any later shrine are not asserted, because the pages do not share them.",
  },
  sources: [
    {
      url: "https://www.history.com/articles/jawaharlal-nehru",
      publisher: "History.com",
    },
    {
      url: "https://www.bbc.com/history/historic_figures/nehru_jawaharlal.shtml",
      publisher: "BBC",
    },
  ],
};

export const janosKadar: EraFigure = {
  id: "janos_kadar",
  name: "János Kádár",
  role: "party leader",
  country: "Hungary",
  allegiance: "Hungary",
  note: "One page says he was flown from Moscow to Szolnok and prepared to take power. The other says he proclaimed a worker-peasant government there early on 4 November. The flight and the title are not folded into one story.",
  bio: {
    primary: "On 4 November 1956 János Kádár was at Szolnok, where he took the lead of a new Hungarian government as Soviet power struck Budapest.",
    secondary: "János Kádár is the man both pages place at Szolnok on 4 November 1956, the morning Soviet forces attacked Budapest. One page calls him Nagy’s imminent replacement, flown in secret from Moscow, and says he prepared to take power with Moscow’s backing. The other says that at Szolnok he proclaimed a new workers’ and peasants’ government, and it prints an early hour. The flight, the mileage, the hour, and the formal title are not all in both pages. The life keeps Kádár, Szolnok, and a new government under him.",
    university: "Kádár’s part on the morning of the Soviet attack is told in two registers that meet at a town and a date. On 4 November 1956, while tanks entered Budapest and Imre Nagy’s ministry was overwhelmed, Kádár was at Szolnok. The popular narrative says he had been flown secretly from Moscow, about sixty miles south-east of the capital, and was ready to take power with Moscow behind him. The longer narrative says that early that morning he proclaimed a revolutionary worker-peasant government and called for an end to what he termed counter-revolution. Secret flight, a distance, a clock time, and that title are each from one narrative. Nagy’s radio announcement is already a separate life. These pages add Kádár at Szolnok, heading a replacement government.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/november-4/soviets-put-brutal-end-to-hungarian-revolution",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hungarian_Revolution_of_1956",
      publisher: "Wikipedia",
    },
  ],
};

export const leonidBrezhnev: EraFigure = {
  id: "leonid_brezhnev",
  name: "Leonid Brezhnev",
  role: "Soviet leader",
  country: "Soviet Union",
  allegiance: "Soviet Union",
  note: "One page says he warned Dubček to halt the reforms. The other says that on 18 August he announced the intervention for the night of 20 August, and it calls him general secretary. Those acts are not treated as one.",
  story: "Moscow’s chief was in power when pact troops crossed into Czechoslovakia. The night was 20 August 1968.",
  bio: {
    primary: "Leonid Brezhnev was the Soviet leader when Warsaw Pact armies invaded Czechoslovakia on the night of 20 August 1968.",
    secondary: "Leonid Brezhnev is the Soviet leader both pages name when Warsaw Pact armies invaded Czechoslovakia on the night of 20 August 1968, against Alexander Dubček’s liberal reforms. One page says Brezhnev warned Dubček to stop those reforms, and that the warning was brushed aside. The other says that at a pact meeting on 18 August he announced the intervention would go ahead that night, and it styles him general secretary. The warning and the announcement are not one agreed act. The life keeps the man, the Soviet leadership, and the August invasion.",
    university: "Brezhnev stands in both narratives as the Soviet figure attached to the crushing of the Czechoslovak reform. The popular narrative calls him Soviet leader Leonid Brezhnev, says he warned Alexander Dubček to halt the liberal course, and then moves to the night invasion. The longer narrative lists him among the commanders, calls him general secretary elsewhere, and says that on 18 August he told a pact meeting the intervention would proceed on the night of 20 August. It also says he wanted the operation to look multilateral, unlike the Soviet move in Hungary in 1956. A warning, the meeting of the 18th, and the comparison with Hungary are not copied into one line. Dubček’s own life is already told. Brezhnev’s life here is the Soviet leadership of that August invasion.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/august-20/soviets-invade-czechoslovakia",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Warsaw_Pact_invasion_of_Czechoslovakia",
      publisher: "Wikipedia",
    },
  ],
};

export const dwightDEisenhower: EraFigure = {
  id: "dwight_d_eisenhower",
  name: "Dwight D. Eisenhower",
  role: "president",
  country: "United States",
  allegiance: "United States",
  note: "One page says he ordered the CIA to train and arm exiles, and that Kennedy inherited the program. The other says he directed a plan to invade and to overthrow Castro. The verbs are not merged.",
  story: 'He set an agency to ready a landing against the island’s ruler. The landing came later.',
  bio: {
    primary: "In March 1960 President Dwight D. Eisenhower had the CIA prepare Cuban exiles for an attack on Cuba, the plan carried out at the Bay of Pigs.",
    secondary: "Dwight D. Eisenhower was president when, in March 1960, he set the CIA to work on an exile attack against Cuba. Both pages place that decision at the origin of the Bay of Pigs landing. One says he ordered the agency to train and arm Cuban exiles, and that John F. Kennedy inherited the program. The other says he directed a plan to invade and overthrow Fidel Castro. Kennedy’s later approval is already a life of Kennedy. This life keeps Eisenhower, March 1960, and the CIA plan.",
    university: "Eisenhower’s link with the Bay of Pigs is the decision of March 1960, not the beach of the following year. He was president of the United States. Both narratives say that in that month he put the Central Intelligence Agency onto a Cuban exile operation. The popular narrative uses the verb ordered, speaks of training and arms, and says Kennedy inherited the program on taking office. The diplomatic narrative uses the verb directed, speaks of a plan to invade and to overthrow Castro, and says the agency funded a counter-revolutionary force. Those verbs, and the word overthrow, are not flattened into one formula. A brigade number is not in this pair of sentences. Kennedy is not given a second life. What remains is Eisenhower’s March 1960 instruction that the agency prepare the exile attack.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/april-17/the-bay-of-pigs-invasion-begins",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1961-1968/bay-of-pigs",
      publisher: "Office of the Historian",
    },
  ],
};

export const vladimirPutin: EraFigure = {
  id: "vladimir_putin",
  name: "Vladimir Putin",
  role: "Russian leader",
  country: "Russia",
  allegiance: "Russia",
  note: "One page calls him Russian president and says the announcement supported Donetsk and Luhansk. The other says he announced a full-scale land, sea, and air invasion, and it states a motive the first page does not share.",
  bio: {
    primary: "On 24 February 2022 the Russian leader Vladimir Putin announced Russia’s invasion of Ukraine.",
    secondary: "Vladimir Putin is the Russian leader both pages name as announcing the invasion of Ukraine on 24 February 2022. One page calls him the Russian president and says he announced an operation in support of the breakaway republics of Donetsk and Luhansk. The other says he announced a full-scale invasion by land, sea, and air, aimed at military targets and cities, and it adds a motive about demilitarising Ukraine. The name of the operation and that motive are not in both pages. The life keeps Putin and the announcement of the invasion on that day.",
    university: "Putin’s act, on the terms these two narratives share, is the announcement that opened the invasion. One narrative calls him Russian president Vladimir Putin and says that on 24 February 2022 he announced an operation to support the Russian-backed republics of Donetsk and Luhansk, after a period in which an attack had been denied. The other says that on the same February day he announced a full-scale land, sea, and air invasion, and that he claimed aims of demilitarisation and an end to an alleged genocide. A presidential title in the first narrative, a three-service formula in the second, and the claimed aims are not merged. The shared point is the announcement, on 24 February 2022, that Russia was invading Ukraine.",
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Russian_invasion_of_Ukraine",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.cfr.org/global-conflict-tracker/conflict/conflict-ukraine",
      publisher: "Council on Foreign Relations",
    },
  ],
};

export const margaretThatcher: EraFigure = {
  id: "margaret_thatcher",
  name: "Margaret Thatcher",
  role: "British political leader",
  country: "United Kingdom",
  allegiance: "United Kingdom",
  note: "One page calls her prime minister at a crisis meeting. The other does not use that office, and instead ties the victory to the 1983 election. The office is not stated as agreed.",
  story: 'She is London’s voice in the island conflict that began that spring.',
  bio: {
    primary: "Margaret Thatcher is the British figure both accounts name with the Falklands War, opened by Argentina’s invasion of the islands on 2 April 1982.",
    secondary: "Margaret Thatcher is named on the British side of the Falklands War, which began on 2 April 1982 when Argentine forces invaded the islands. One page calls her prime minister and says she headed a crisis meeting at which an admiral advised that a task force could be sent. The other quotes her on the victory and says that success helped a Conservative win in the 1983 election. The meeting and the election are not in both pages. The life keeps her name and the war.",
    university: "Thatcher is the British political name both narratives attach to the Falklands War, and they do not describe the same moment. The encyclopaedia says Prime Minister Margaret Thatcher headed a crisis meeting after a junta in Buenos Aires had decided to go ahead, and that Admiral Sir Henry Leach advised her a task force could and should sail if the islands were invaded. The army museum prints a line of hers, that victory ended a long retreat in foreign policy, and says the victory helped a Conservative win in the general election of 1983. Office, the sea lord, and that poll are not treated as agreed. Argentina’s invasion on 2 April 1982 is the opening both narratives give. Her life here is a place on the British side of the war.",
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
};

export const leopoldoGaltieri: EraFigure = {
  id: "leopoldo_galtieri",
  name: "Leopoldo Galtieri",
  role: "general",
  country: "Argentina",
  allegiance: "Argentina",
  note: "One page calls him dictator and says he resigned three days after the surrender. The other calls him head of a junta and acting president. Those titles are not folded into one.",
  bio: {
    primary: "General Leopoldo Galtieri led Argentina’s military government in the Falklands War, which began with the invasion of the islands on 2 April 1982.",
    secondary: "General Leopoldo Galtieri is the Argentine leader both pages name for the Falklands War, which opened on 2 April 1982 when Argentine forces invaded the islands. One page calls him the country’s dictator and says he resigned three days after his forces surrendered. The other says a junta headed by him, styled acting president, came to office before the war. Dictator, acting president, and the resignation are not shared titles. The life keeps the general and his leadership of the military government that fought the war.",
    university: "The two narratives agree on a name and a war, then they part. He is General Leopoldo Galtieri, at the head of the Argentine military government during the Falklands fighting. A museum account uses the word dictator and dates a resignation three days after the surrender, with civilian government back in 1983. A reference account speaks of a fresh junta, the parenthetical acting president, and two colleagues, an airman and a sailor, one of whom wanted a military answer to the claim on the islands. Those extras stay aside. The seizure dated 2 April 1982 is the start both give. His place here is that command.",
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
};

export const jeremyMoore: EraFigure = {
  id: "jeremy_moore",
  name: "Jeremy Moore",
  role: "general",
  country: "United Kingdom",
  allegiance: "United Kingdom",
  note: "One page has him reach San Carlos on 30 May and take the land campaign. The other calls him divisional commander and has him plan an offensive against Stanley. The date and the beach are not in both.",
  bio: {
    primary: "Major General Jeremy Moore commanded the British land forces in the Falklands campaign to retake the islands after the invasion of 2 April 1982.",
    secondary: "Major General Jeremy Moore is the British land commander both pages name in the Falklands War, after Argentine forces invaded the islands on 2 April 1982. One page says he took command of the land campaign when a second brigade arrived, reaching San Carlos on 30 May. The other calls him the divisional commander who could then plan an offensive against Stanley. The May date and the beachhead are not in both pages. The life keeps his rank and the land command.",
    university: "Once the landing force was ashore, command of the soldiers passed to a Royal Marine general whom both narratives name. The museum has him waiting on a second brigade, then arriving at the beachhead on the last day of May and pointing battalions toward the capital. The reference narrative waits until those reinforcements exist and then has him design an attack on the town. Neither a clock nor a beach name is repeated. Britain was recovering islands seized on 2 April 1982. The office he held was land command of that recovery.",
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
};

export const ianMckay: EraFigure = {
  id: "ian_mckay",
  name: "Ian McKay",
  role: "sergeant",
  country: "United Kingdom",
  allegiance: "United Kingdom",
  note: "One page sets the act on Mount Longdon against a machine-gun post. The other says a grenade attack on a bunker, in the Parachute Regiment. The manner of death is not agreed.",
  bio: {
    primary: "Sergeant Ian McKay was killed in the Falklands fighting and received a posthumous Victoria Cross.",
    secondary: "Sergeant Ian McKay is the British soldier both pages name as killed in the Falklands War and honoured with a posthumous Victoria Cross. Argentina had invaded the islands on 2 April 1982. One page sets his death on Mount Longdon and says he charged a machine-gun post. The other says he died in a grenade attack on a bunker while serving with the Parachute Regiment. The mountain and the weapon are not shared. The life keeps the sergeant, his death, and the cross.",
    university: "McKay’s life, as these two pages will support it, is a death in the island battles and a cross awarded afterwards, not one agreed picture of his last minutes. Both call him Sergeant Ian McKay. The museum places the act on Mount Longdon, after a mine gave the advance away, and says the decoration marked a charge on a machine-gun post. The encyclopaedia assigns him to a platoon of 3 PARA and says he died in a grenade attack on an Argentine bunker, the Victoria Cross following his death. Mine, mountain, machine-gun, grenade, and the platoon are each told once. The war opened on 2 April 1982 when Argentine forces seized the islands. What remains is the sergeant, killed in that war, and the cross that came after.",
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
};
export const prc1949: EraEvent = {
  id: "prc_1949",
  date: "1949-10-01",
  precision: "day",
  title: "Mao Zedong proclaims the People’s Republic of China",
  kind: "succession",
  fronts: ["asia"],
  countries: ["China"],
  figures: ["mao_zedong"],
  note: "HISTORY.com says Mao named himself head of state and names Zhou Enlai as premier. The Office of the Historian adds Chiang Kai-shek’s flight to Taiwan, the August 1949 China White Paper, and American recognition of the Republic of China on Taiwan until the 1970s. The 1 October 1949 proclamation is the shared event.",
  levels: {
    primary: {
      cause: "Mao Zedong had become the Communist leader who would give a reconstituted China its public name and its claim to govern.",
      what: "On 1 October 1949 he proclaimed the People’s Republic of China, and the announcement itself was the founding act of that regime.",
      consequence: "The republic he named thereby claimed to be China’s government, and Communist authority presented itself as the state.",
    },
    secondary: {
      cause: "Autumn 1949 found the Communist movement with a political chief able to speak for a new order. Mao’s personal authority meant the founding words would be his, delivered as the head of a revolution rather than as the clerk of a committee.",
      what: "The ceremony fell on 1 October 1949, when Mao declared the creation of the People’s Republic. A revolutionary party then presented a named regime to the country and treated the speech as the start of its rule.",
      consequence: "The Communist government dated its birth from that October proclamation. Foreign capitals had to judge whether this republic, and not its predecessor, spoke for China in diplomacy, commerce, and war.",
    },
    university: {
      cause: "The Office of the Historian sets the proclamation after a string of military victories and describes Washington’s fear of being charged with the loss of China. Aid to Chiang Kai-shek’s Nationalists continued, though below the scale he sought, and in August 1949 the Truman administration published the China White Paper to explain earlier policy. HISTORY.com does not retell that aid argument. It introduces Mao Zedong as the communist revolutionary about to announce a state. Scholars of recognition policy therefore read the declaration as the close of a civil-war campaign and as a crisis for American diplomacy. Only the Department of State milestone sets out the military and financial prelude.",
      what: "On 1 October 1949 Mao proclaimed the People’s Republic of China. HISTORY.com says he named himself head of state and that Zhou Enlai was named premier. The Office of the Historian calls him the Chinese Communist leader, uses the initials PRC, and does not mention Zhou or a premiership in the founding sentence. It adds that Chiang and his forces fled to Taiwan to regroup and to plan a return to the mainland. The offices filled that day, and the rival’s flight, are therefore recorded with different fullness. HISTORY.com and the Office of the Historian both place that proclamation on 1 October 1949.",
      consequence: "The Office of the Historian records that for more than twenty years the United States recognised the Republic of China on Taiwan, kept few contacts and no diplomatic ties with the People’s Republic, and backed Taipei’s seat at the United Nations until the 1970s. HISTORY.com’s sketch of the founding ceremony does not carry that long refusal of recognition. Work on 1949 therefore separates the October ceremony from the diplomatic isolation that followed. The ceremony is attested by HISTORY.com and by the Office of the Historian. The isolation is a State Department subject.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/october-1/mao-zedong-proclaims-peoples-republic-of-china",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1945-1952/chinese-rev",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "Mao Zedong led China’s communists. He was ready to found a state.",
    what: "On 1 October 1949 he proclaimed a people’s republic. China had a new name.",
    consequence: "Mao headed the government he announced. Communist rule was now public.",
  },
};

export const maoZedong: EraFigure = {
  id: "mao_zedong",
  name: "Mao Zedong",
  role: "Communist leader",
  country: "China",
  allegiance: "Chinese Communists",
  note: "One page calls him a communist revolutionary who named himself head of state, and it names Zhou Enlai as premier. The other calls him the Chinese Communist leader and does not name Zhou or that office. Chiang Kai-shek is not given a life, because the pages do not assign him the same part on 1 October 1949.",
  story: 'The party chief announced the new state. That step ended the long domestic fight.',
  bio: {
    primary: "On 1 October 1949 Mao Zedong proclaimed the People’s Republic of China, and that declaration closed the civil war his Communist forces had fought against the Nationalists.",
    secondary: "Mao Zedong is the Communist leader both pages name when the People’s Republic of China was declared on 1 October 1949. A popular page calls him a revolutionary who officially proclaimed the state’s existence, and it says he named himself head of state. A diplomatic page calls him the Chinese Communist leader who declared the creation of the republic, and it says the announcement ended the civil war with the Nationalist Party. Head of state, a premier named beside him, and a second party title are not in both pages.",
    university: "The life that survives the two narratives is the speaker of 1 October 1949. He is Mao Zedong. Each narrative has him bring the People’s Republic of China into public being, and each sets that act at the end of the Communists’ war with the Nationalists. Beyond the name and the day the portraits split. One styles him a revolutionary, has him claim the office of head of state, and places Zhou Enlai beside him as premier. The other styles him leader of the Chinese Communists, uses the initials PRC, and does not print the premier or that personal office. Chiang Kai-shek appears in both, yet not in the same role on the proclamation day, so he stays out of this life. What remains is Mao, the October declaration, and the republic.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/october-1/mao-zedong-proclaims-peoples-republic-of-china",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1945-1952/chinese-rev",
      publisher: "Office of the Historian",
    },
  ],
};

export const koreanWar1950: EraEvent = {
  id: "korean_war_1950",
  date: "1950-06-25",
  precision: "day",
  title: "North Korea invades South Korea",
  kind: "invasion",
  fronts: ["asia"],
  countries: ["North Korea", "South Korea", "United States"],
  figures: ["harry_s_truman"],
  note: "HISTORY.com dates the attack to 25 June 1950, mentions the drive toward Seoul, Truman’s police action, and a 1953 cease-fire. Wikipedia’s contents list the invasion under June 1950, a United States response in July and August, Chinese intervention from October to December 1950, and an armistice from July 1953 to November 1954. The day of the week-long cease-fire signing is not fixed here.",
  levels: {
    primary: {
      cause: "A tense frontier already separated the northern Korean state from the southern republic, and northern troops were poised to cross it.",
      what: "On 25 June 1950 those forces struck the south, surprised its army, and turned the clash into open war.",
      consequence: "Washington carried the crisis to the Security Council and committed American help, so a local invasion became an international conflict.",
    },
    secondary: {
      cause: "Partition had left two armed governments facing one another across the peninsula. Northern commanders treated the boundary as a military target, and June 1950 was the moment their offensive moved south.",
      what: "North Korean formations crossed that boundary on 25 June 1950, caught the southern army unprepared, and opened the Korean War. The Security Council took up the assault, and the United States shifted from alarm to armed support.",
      consequence: "Chinese armies entered late in 1950 after United Nations forces had pushed north, and the campaign sank into stalemate. An armistice in 1953 halted the battles and left the two Korean states divided.",
    },
    university: {
      cause: "HISTORY.com calls the 38th parallel the line that divides the peninsula and dates the attack to 25 June 1950, when northern soldiers surprised the southern army and drove toward Seoul. Wikipedia’s contents date a division of Korea to 1945 and a joint American–Soviet occupation to 1945–1948, and they file the offensive as a North Korean invasion in June 1950. The day, the parallel, and the drive on the capital are set out in the HISTORY.com article. The occupation background appears as section headings. The Soviet-zone story is not part of that June sketch.",
      what: "HISTORY.com makes 25 June 1950 the opening of the Korean War. It says Washington pushed a Security Council resolution while Moscow was boycotting the council, and that President Harry S. Truman then dispatched land, air, and sea forces in what he termed a police action. Wikipedia’s contents list Security Council resolutions and a United States response in July and August 1950, without the police-action phrase or the boycott. HISTORY.com spells out more of that diplomatic machinery than the Wikipedia contents do. The invasion dated 25 June 1950 remains the event under discussion.",
      consequence: "HISTORY.com follows the fighting through a march into the north, Chinese intervention late in 1950, a bloody stalemate, and a 1953 cease-fire that left a division close to the pre-war line. It also calls Korea the first hot war of the Cold War. Wikipedia’s contents place the Chinese entry from October to December 1950, a stalemate beginning in July 1951, and an armistice running from July 1953 into November 1954, then a continued division. The cease-fire calendar is sharper in those headings than in the popular sketch. HISTORY.com and the Wikipedia contents both leave two Korean states still in place.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/june-25/korean-war-begins",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Korean_War",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Korea stood divided. The northern army was ready to attack.",
    what: "On 25 June 1950 the north invaded. That attack started the war.",
    consequence: "America and the United Nations helped the south. The fighting spread.",
  },
};

export const harrySTruman: EraFigure = {
  id: "harry_s_truman",
  name: "Harry S. Truman",
  role: "president",
  country: "United States",
  allegiance: "United States",
  note: "One page says he rapidly dispatched land, air, and sea forces and called the effort a police action, without dating the order. The other dates an order for air and sea forces to 27 June 1950. The day and the services are not stated as agreed.",
  bio: {
    primary: "Harry S. Truman, president of the United States, sent American forces to help South Korea after North Korea invaded on 25 June 1950.",
    secondary: "Harry S. Truman is the American president both pages name after North Korea invaded the south on 25 June 1950. He sent United States forces to assist South Korea. One page says he rapidly dispatched land, air, and sea forces and termed the effort a police action, and it gives no date for the order. The other says that on 27 June he ordered air and sea forces to aid the south. The date, the police-action phrase, and whether land forces were in that first order are not shared. The life keeps that decision.",
    university: "Truman enters both narratives as the president who committed American forces once North Korea had invaded South Korea on 25 June 1950. That is the whole of the agreement. A popular narrative has him act after a Security Council resolution, sending land, air, and sea forces into what he called a police action, and it never prints a day for the order. A reference narrative prints 27 June 1950 and limits that order to air and sea forces sent to aid the south. Land forces, the police-action label, and the June date of the order therefore cannot be stated together. Kim Il-sung, named on one page as the northern leader, and Douglas MacArthur, named there among later commanders, are absent from the other page, so neither is folded into Truman’s story. His place is the presidency and the decision to send help.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/june-25/korean-war-begins",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Korean_War",
      publisher: "Wikipedia",
    },
  ],
};

export const kuwait1990: EraEvent = {
  id: "kuwait_1990",
  date: "1990-08-02",
  precision: "day",
  title: "Iraq invades Kuwait",
  kind: "invasion",
  fronts: ["asia"],
  countries: ["Iraq", "Kuwait", "United States"],
  figures: ["saddam_hussein"],
  note: "History.com says Iraqi forces under Saddam Hussein invaded on 2 August 1990, that Kuwait’s defenders were overwhelmed, that the emir fled to Saudi Arabia, and that Kuwait City fell within hours. It also says annexation brought 20 percent of world oil reserves. The Office of the Historian gives one hundred thousand troops, the same date, and an overrun in hours, then a Security Council embargo and a war from 16 January to 28 February 1991. The troop count, the emir’s flight, and the oil share are each stated once.",
  levels: {
    primary: {
      cause: "Saddam Hussein was president of Iraq, and he turned his army on the smaller neighbour Kuwait.",
      what: "On 2 August 1990 Iraqi forces invaded Kuwait and overran the country within hours.",
      consequence: "The United Nations Security Council demanded that Iraq leave at once, and a later war drove the invaders out.",
    },
    secondary: {
      cause: "Iraq had come out of the long war with Iran still intact, but loaded with debt. In July 1990 it threatened Kuwait. American warships exercised in the Gulf, yet President George H. W. Bush still hoped to moderate Baghdad.",
      what: "On 2 August a huge Iraqi column crossed the border and took the country in a matter of hours. Kuwait’s own defenders were quickly smashed or fell back into Saudi Arabia, and the capital was in Iraqi hands the same day.",
      consequence: "The Security Council denounced the seizure and demanded immediate withdrawal, then banned trade with Iraq. A United States-led air and ground war opened on 16 January 1991 and ended with an Iraqi retreat from Kuwait on 28 February 1991.",
    },
    university: {
      cause: "Iraq came out of the war with Iran intact and proud, yet loaded with unpaid debts and short of cash. That material pressure, more than a sudden border incident, sat behind the threat to Kuwait. Washington’s signals were mixed. Senator Robert Dole carried a friendly message in April 1990, and Ambassador April Glaspie delivered a presidential letter on 27 July that still spoke of better relations. Exercises at sea were a warning, not a tripwire the Iraqis obeyed.",
      what: "On 2 August 1990 the invasion crossed the border at dawn and Kuwaiti resistance collapsed within hours. A figure of one hundred thousand troops is given for the column. The emir fled to Saudi Arabia, a provisional Iraqi administration was set up in Kuwait City, and annexation was said to deliver a fifth of the world’s oil plus a real coastline on the Gulf. The Security Council’s demand for withdrawal followed before that day was over.",
      consequence: "Diplomacy moved the same day: a unanimous Security Council demand for withdrawal, then a worldwide trade ban on 6 August. The coalition war of 16 January to 28 February 1991 then beat the Iraqi forces and drove them out of Kuwait. American officials later conceded they had heard the threats and still had not expected the incursion.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/august-2/iraq-invades-kuwait",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1989-1992/gulf-war",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "A harsh ruler sent his army at a small nearby land.",
    what: "His men seized the whole place very quickly.",
    consequence: "World leaders ordered him to depart. A following fight pushed his army home.",
  },
};

export const saddamHussein: EraFigure = {
  id: "saddam_hussein",
  name: "Saddam Hussein",
  role: "president",
  country: "Iraq",
  allegiance: "Iraq",
  note: "One page says the invading forces were under his command. The other calls him Iraqi president, sets his threats before the invasion, and does not repeat the word command in the sentence that dates 2 August 1990. President George Bush and General Norman Schwarzkopf are not given lives.",
  story: 'He headed Iraq on 2 August 1990. Troops entered the neighbour and overran it within hours.',
  bio: {
    primary: "Saddam Hussein was president of Iraq when Iraqi forces invaded Kuwait on 2 August 1990 and overran the country within hours.",
    secondary: "Saddam Hussein is the Iraqi president both pages name for the invasion of Kuwait on 2 August 1990. Iraqi forces overran the country within hours. One page says those forces were under his command, and it calls him president in that sentence. The other calls him Iraqi president while he pressed Kuwait, then dates the invasion without putting the word command on that sentence, and later ties his threats to the incursion. Command, as a shared verb, is not claimed. This life keeps the president and the August invasion.",
    university: "Hussein’s part, as far as both narratives will walk together, is the presidency of Iraq at the moment Kuwait was invaded. On 2 August 1990 Iraqi forces crossed and overran the country within hours. A popular narrative writes him into the invasion sentence itself, as the president whose command the troops were under. A diplomatic narrative introduces him as Iraqi president in the quarrel over debt and oil, carries his threats up to the border, and then records the incursion as Iraq’s, later noting that Washington had heard those threats and still had not expected the military step. The debt figures, the islands, and the verb command are each told once. President Bush appears in both narratives, but not for the same act, and a coalition general appears in only one, so neither is added beside Hussein.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/august-2/iraq-invades-kuwait",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1989-1992/gulf-war",
      publisher: "Office of the Historian",
    },
  ],
};



export const israel1948: EraEvent = {
  id: "israel_1948",
  date: "1948-05-14",
  precision: "day",
  title: "David Ben-Gurion proclaims the State of Israel",
  kind: "succession",
  fronts: ["anatolia_and_levant"],
  countries: ["Israel"],
  figures: ["david_ben_gurion"],
  note: "HISTORY.com places the proclamation in Tel Aviv, styles Ben-Gurion chairman, and says he became Israel’s first premier of the first Jewish state in 2,000 years. The Office of the Historian calls him head of the Jewish Agency and records Truman’s recognition against a State Department trusteeship. The shared fact is the 14 May 1948 proclamation.",
  levels: {
    primary: {
      cause: "David Ben-Gurion led the Jewish Agency and was prepared to issue a formal declaration of statehood in its name.",
      what: "On 14 May 1948 he proclaimed the State of Israel, and that speech brought the state into public existence.",
      consequence: "Israel stood as a proclaimed polity from that day, and Ben-Gurion remained the official who had founded it by declaration.",
    },
    secondary: {
      cause: "In the spring of 1948 the Jewish Agency faced a decision it could no longer delay, the decision to declare sovereignty. David Ben-Gurion possessed the leadership to deliver that announcement himself, and no colleague is presented as its voice.",
      what: "The proclamation came on 14 May 1948. Ben-Gurion established the State of Israel in a founding address, converting the Agency’s political claim into a state with a date and a name.",
      consequence: "From that hour the State of Israel existed as a declared polity. The Agency’s project had become a government whose origin was a spoken act of foundation, rather than a slow change of title.",
    },
    university: {
      cause: "The Office of the Historian describes growing conflict between Palestinian Arabs and Palestinian Jews before the proclamation, and it records that the Department of State still favoured a trusteeship. HISTORY.com does not narrate that trusteeship proposal. It presents Chairman David Ben-Gurion and the Jewish Agency as the authors of a state. Diplomatic historians ask whether the declaration answered the failure of an international alternative or completed a plan the Agency already intended. The State Department milestone supplies the trusteeship dispute. The popular chronicle supplies the Agency’s readiness to act.",
      what: "On 14 May 1948 Ben-Gurion proclaimed the State of Israel. HISTORY.com locates the act in Tel Aviv, calls him chairman of the Jewish Agency, says he became the first premier, and describes the result as the first Jewish state in 2,000 years. The Office of the Historian calls him the head of the Jewish Agency and does not mention Tel Aviv, the premiership, or the long span of centuries. Title, place, and the claim of ancient continuity therefore vary. The May date and the establishment of the state do not.",
      consequence: "The Office of the Historian adds that President Harry S. Truman recognised the new state even though his department had preferred trusteeship. That same-day recognition is absent from the HISTORY.com sketch of the proclamation. Historians of 1948 therefore treat Washington’s decision as a separate diplomatic sequel, while the founding sentence is the act HISTORY.com and the Office of the Historian each record.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/may-14/state-of-israel-proclaimed",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1945-1952/creation-israel",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "The Jewish Agency had a plan. Ben-Gurion would announce a state.",
    what: "On 14 May 1948 he proclaimed Israel. The new country existed.",
    consequence: "People could point to a state named Israel. His words had created it.",
  },
};

export const davidBenGurion: EraFigure = {
  id: "david_ben_gurion",
  name: "David Ben-Gurion",
  role: "Jewish Agency leader",
  country: "Israel",
  allegiance: "Israel",
  note: "One page calls him chairman and Israel’s first premier, and it places him in Tel Aviv. The other calls him the head of the Jewish Agency and does not give him the premiership. President Truman’s recognition that day is in only one page, and Truman already has a life.",
  story: 'Speaking for that body, he announced a homeland into existence that spring.',
  bio: {
    primary: "On 14 May 1948 David Ben-Gurion proclaimed the State of Israel for the Jewish Agency, and that proclamation brought the state into being.",
    secondary: "David Ben-Gurion is the man both records name when the State of Israel was proclaimed on 14 May 1948. He spoke for the Jewish Agency. One record calls him its chairman, sets the scene in Tel Aviv, and says he became the first premier. The other calls him the head of the Agency and does not mention the city or that office. Chairman, Tel Aviv, and the premiership are not in both records. This life keeps the May day, the Agency, and his proclamation of the state.",
    university: "The life that survives the two narratives is the speaker of 14 May 1948. He is David Ben-Gurion. Each narrative has him bring the State of Israel into public being, and each attaches him to the Jewish Agency, one as chairman and one as its head. Beyond the name and the day the portraits split. One adds Tel Aviv, a phrase about two thousand years, and the premiership. The other is silent on that city and that office, and it names President Truman for a recognition the same day. Truman already has a life, so he is not retold here. What remains is Ben-Gurion, the Agency, and the proclamation of the state.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/may-14/state-of-israel-proclaimed",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1945-1952/creation-israel",
      publisher: "Office of the Historian",
    },
  ],
};

export const inchon1950: EraEvent = {
  id: "inchon_1950",
  date: "1950-09-15",
  precision: "day",
  title: "Forces under MacArthur land at Inchon",
  kind: "battle",
  fronts: ["asia"],
  countries: ["United States", "North Korea"],
  figures: ["douglas_macarthur"],
  note: "HISTORY.com says Marines secured Inchon by early evening on 15 September, that the landing cut the North Korean army in two, and that 125,000 prisoners were taken. Wikipedia dates the Incheon landing from 15 to 19 September, names Admiral Struble beside MacArthur, and calls the result a United Nations victory that began a northern withdrawal and a drive into the north. The landing under MacArthur on 15 September 1950 is the shared core.",
  levels: {
    primary: {
      cause: "Douglas MacArthur judged that an amphibious stroke at Inchon could fall behind the North Korean army and loosen its hold on the south.",
      what: "On 15 September 1950 troops under his command came ashore at the port and broke the resistance they met.",
      consequence: "United Nations units then pushed inland, a battle for Seoul followed, and the northern grip on southern Korea started to fail.",
    },
    secondary: {
      cause: "As United Nations commander in Korea, General Douglas MacArthur insisted on an assault at Inchon. He wanted a seaborne blow in the enemy rear while the southern front remained under heavy pressure.",
      what: "The operation was launched on 15 September 1950. Forces under MacArthur secured the port, assault troops held the waterfront, and the action counted as a United Nations success against the North Korean army.",
      consequence: "With the harbour taken, United Nations columns advanced inland and the struggle to retake Seoul began. Northern resistance across the south then started to collapse, and the enemy could no longer treat that region as a secure base.",
    },
    university: {
      cause: "HISTORY.com presents Supreme Commander Douglas MacArthur as the officer who insisted on carrying out the landing. Wikipedia lists him among the commanders, beside Admiral Arthur Dewey Struble, and spends its prelude on keeping surprise, infiltration, bombardment of Wolmi-do, and clearing naval mines in the approaches. The popular article offers a portrait of one determined commander. The encyclopaedia offers a staff plan and a naval problem. MacArthur’s ownership of the decision is the point they do not dispute.",
      what: "HISTORY.com dates the landing to 15 September 1950 and says the Marines had overcome moderate resistance and secured Inchon by early evening. Wikipedia dates bombardments of Wolmi-do and Incheon from 10 September and the landing itself from 15 to 19 September, then divides the assault into Green Beach, Red Beach, and Blue Beach. Spelling, duration, and the claim about that evening are the points of difference. A successful mid-September landing at the port is not among them.",
      consequence: "HISTORY.com argues that the landing cut the North Korean army in two, that the United Nations force then recaptured Seoul, and that converging columns devastated the northern army and took 125,000 prisoners. Wikipedia calls the result a United Nations victory, the beginning of the North Korean withdrawal from South Korea, and the start of an offensive into the north, with Kimpo airfield, the Han River, and the battle of Seoul as following steps. The prisoner total belongs to HISTORY.com. The withdrawal and the northward offensive are set out on Wikipedia. HISTORY.com and Wikipedia each carry the recovery of Seoul.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/september-15/u-s-forces-land-at-inchon",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Inchon",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "MacArthur chose a daring landing. Inchon sat behind the enemy army.",
    what: "On 15 September 1950 his men landed. They captured the port.",
    consequence: "The blow hit the northern army from behind. The fight turned toward Seoul.",
  },
};

export const douglasMacarthur: EraFigure = {
  id: "douglas_macarthur",
  name: "Douglas MacArthur",
  role: "commander",
  country: "United States",
  allegiance: "United Nations",
  note: "One page calls him U.N. supreme commander and says he insisted on Inchon. The other calls him general of the army and the driving force of the operation. The titles are not folded into one office. He is named for the 25 June invasion on only one of those earlier pages, so that June decision is not this life. A later removal from command is printed once and is left out.",
  story: 'Troops he commanded came ashore at Inchon in September 1950. The operation was one he had demanded.',
  bio: {
    primary: "On 15 September 1950 Douglas MacArthur’s forces landed at Inchon, the landing he had insisted on carrying out.",
    secondary: "Douglas MacArthur is the commander both records name for the landing at Inchon on 15 September 1950. One calls him U.N. supreme commander and says he insisted on the landing though it was judged too risky. The other calls him general of the army and the driving force who overcame more cautious generals. The two titles are not the same wording, so this life does not pick one office. It keeps the September day, Inchon, and his command of the landing.",
    university: "MacArthur enters both narratives as the officer who drove the Inchon landing, not as a name on a list alone. On 15 September 1950 the landing opened, and he is the commander each narrative attaches to it. One styles him U.N. supreme commander and has him insist after the site was criticised. The other styles him general of the army, in command of United Nations and South Korean forces, and calls him the driving force over unfavourable ground. Those titles and the ground phrase are not printed the same way twice. A dismissal the following year appears in a single narrative and is not retold. His part is the landing he forced on 15 September 1950.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/september-15/u-s-forces-land-at-inchon",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Inchon",
      publisher: "Wikipedia",
    },
  ],
};

export const afghanistan1979: EraEvent = {
  id: "afghanistan_1979",
  date: "1979-12-24",
  precision: "day",
  title: "The Soviet Union invades Afghanistan",
  kind: "invasion",
  fronts: ["asia"],
  countries: ["Soviet Union", "Afghanistan"],
  figures: ["babrak_karmal"],
  note: "History.com dates the invasion to 24 December 1979, under the pretext of the Soviet-Afghan Friendship Treaty of 1978, and says mujahidin fought a nine-year war. A short comment on the same page links that war to drained supplies and the later collapse of the Soviet Union. The Office of the Historian places thousands of troops at the end of December 1979, in immediate control of Kabul, and calls the invasion a Cold War watershed and Moscow’s only invasion outside the Eastern Bloc. It records Amin’s followers killing Taraki in October, Washington’s uncertainty, and the dispatch of motorised divisions and special forces. Babrak Karmal is not named in either extract.",
  levels: {
    primary: {
      cause: "Afghanistan was already in turmoil on the Soviet border. Moscow decided to send its own army in and take charge of the country.",
      what: "At the end of December 1979 the Soviet Union invaded. Troops seized control of Kabul, the capital, and of much of Afghanistan.",
      consequence: "A hard war followed and ran on for about a decade, because many Afghans would not accept the occupation of their country.",
    },
    secondary: {
      cause: "The Afghan government Moscow had been backing was losing its grip. Mutinies, a feud inside the ruling group, and Islamic fighters nearing the capital left the army unable to protect Kabul. In October, men loyal to Hafizullah Amin killed Nur Muhammad Taraki, and that killing angered the Soviet leadership. By winter the Kremlin stopped watching and prepared motorised divisions and special forces for a crossing.",
      what: "On 24 December 1979 Soviet columns invaded Afghanistan. The public reason was the Soviet-Afghan Friendship Treaty of 1978. Thousands of soldiers crossed the frontier and at once took military and political control of Kabul and of wide stretches of the country. This was not a border raid. It was the start of an occupation meant to keep a friendly government standing on the Soviet frontier.",
      consequence: "Mujahidin treated Soviet rule in Kabul as an assault on Islam and on their own way of life, and they fought for nine hard years. Abroad, the occupation was widely condemned and became a watershed of the Cold War, the time Moscow used its own army outside the Eastern Bloc. The December entry into the capital did not end the Afghan civil war. It joined the Soviet Union to it.",
    },
    university: {
      cause: "The decision sat on a misreading, shared for a time in Moscow and wondered about in Washington, of how much a client regime could be propped up without an occupation. The April Revolution had produced a socialist government on the Soviet border and then a leadership struggle that ended, in October, with Amin’s followers killing Taraki. Analysts watching the buildup were unsure whether the troop movements meant a full takeover or a last attempt to save that revolution. Scepticism that Moscow would pay the political and economic price of occupying Afghanistan was reasonable until the winter, when the Afghan army could no longer give the capital basic security against Islamic fighters. Motorised divisions and special forces on the frontier were the practical answer to that failure. They were also a bet that a friendly regime was worth a war.",
      what: "The crossing on 24 December 1979 put thousands of Soviet troops into Afghanistan and gave them immediate control of Kabul and of large parts of the country. The treaty of friendship was the legal costume. The operational reality was a seizure of the capital and of the political machinery, carried out while the government’s own forces were mutinous and the approaches to the city were already contested. Special forces and motor rifle units are the instruments of a coup as much as of an invasion, and this operation was both: a change of control in the capital and the opening of a campaign in the provinces. Nothing in the first days suggested a short punitive expedition. The scale was that of a commitment.",
      consequence: "The occupation internationalised a civil war and made it unwinnable on the terms Moscow had chosen. Resistance that understood the invaders as enemies of Islam, and not only as backers of an unpopular cabinet, could recruit far beyond the old factions. Condemnation was nearly general, because the invasion was read as the first use of the Soviet army against a country outside the Eastern Bloc since the postwar settlement. A decade of fighting followed, nine years in the shorter reckoning, and it consumed men and supplies without producing a stable client. Some later summaries tie that drain to the collapse of Soviet power itself. The surer conclusion, from the record of 1979, is narrower and still severe: a December decision to hold Kabul opened a war the Kremlin did not know how to leave.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/december-24/soviet-tanks-roll-into-afghanistan",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1977-1980/soviet-invasion-afghanistan",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "A giant neighbour decided to choose the boss of a mountain land.",
    what: "Soldiers poured across the border near the year’s end.",
    consequence: "They remained. A fresh leader sat in the capital.",
  },
};

export const babrakKarmal: EraFigure = {
  id: "babrak_karmal",
  name: "Babrak Karmal",
  role: "head of government",
  country: "Afghanistan",
  allegiance: "Afghanistan",
  note: "One page dates his installation to 27 December 1979 and calls him the exiled leader of the Parcham faction. The other says he was installed as a puppet head when the invasion began on Christmas Eve, and that Hafizullah Amin was killed. The 27th, the faction title, and the killing are not one story.",
  bio: {
    primary: "Babrak Karmal was installed as Afghanistan’s head of government when the Soviet Union invaded in December 1979.",
    secondary: "Babrak Karmal is the man both records name as the head of government installed in the Soviet invasion of Afghanistan. The invasion began on 24 December 1979, which one record prints as that date and the other as Christmas Eve. One record dates his installation to a later day and calls him an exiled party leader. The other places the installation with the invasion and calls him a puppet. Those extras are not in both records. This life keeps his installation as head of government in that invasion.",
    university: "Karmal’s life, as far as the two narratives walk together, is the installation, not the command of the Soviet columns. The invasion began on 24 December 1979. One narrative then waits until 27 December to seat him, styling him the exiled leader of a faction, and it sends ground forces in from the north on that later day. The other seats him in the sentences that follow Christmas Eve, after Amin is killed, and calls the new head a puppet. The later day, the killing, and the puppet word are each told once. Amin is not given a life, because the narratives do not assign him the same act. What remains is Karmal, installed as Afghanistan’s head of government in the invasion.",
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/december-24/soviet-tanks-roll-into-afghanistan",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1977-1980/soviet-invasion-afghanistan",
      publisher: "Office of the Historian",
    },
  ],
};

export const tetOffensive1968: EraEvent = {
  id: "tet_offensive_1968",
  date: "1968-01-31",
  precision: "day",
  title: "Tet Offensive begins",
  kind: "invasion",
  fronts: ["asia"],
  countries: ["North Vietnam", "South Vietnam", "United States"],
  figures: [],
  note: "The Office of the Historian dates the opening to late January 1968, records the repulse after heavy losses, Johnson’s bombing limit above the 20th parallel, the troop ceiling, and his 31 March announcement that he would not seek another term. Wikipedia dates phase one 30 January–20 March, with later phases to September, records a southern and American military success, and quotes PAVN aims that included breaking American will. Nixon’s approach to Nguyễn Văn Thiệu is in that account.",
  levels: {
    primary: {
      cause: "Communist forces chose the Tet holiday, when many soldiers were on leave, to strike towns and bases across South Vietnam.",
      what: "In late January 1968 North Vietnamese troops and the Viet Cong launched coordinated attacks, and Saigon was among the places hit.",
      consequence: "American and South Vietnamese units drove the attackers back, yet the shock weakened support for the war in the United States.",
    },
    secondary: {
      cause: "Ho Chi Minh and the leadership in Hanoi wanted a decisive blow that would end a grinding fight which had frustrated commanders on both sides. The lunar new year offered surprise, because the holiday usually quietened the front.",
      what: "The assaults fell on many targets at once. Southern and American garrisons took heavy casualties before they restored the towns. William Westmoreland’s command then asked for more men and an accelerated pacification drive, believing the north could still be beaten.",
      consequence: "Lyndon Johnson read the moment differently. He limited further American troops, halted bombing of the north above the 20th parallel, and on 31 March said he would not seek another term. Protests inside the United States grew sharper. Peace talks remained years away.",
    },
    university: {
      cause: "Hanoi’s design, as the PAVN official history states it, was to disintegrate the bulk of the southern army, overthrow the regime at each administrative level, destroy a significant portion of American troop strength and equipment, and crush Washington’s will so that hostile action against the north would stop. Lê Duẩn, Lê Đức Thọ and Võ Nguyên Giáp stood among the planners. The bet was political as much as tactical: a battlefield defeat of the allies was less necessary than a collapse of patience in the United States.",
      what: "Phase one ran from the end of January into March, with later bursts in May, sometimes called Mini-Tet, and again in August. Viet Cong special forces had studied maps of District 7 in Saigon before the strike. Nguyễn Văn Thiệu’s government survived the urban fighting, and the allied order of battle, including South Vietnamese, American, Korean, Australian, New Zealand and Thai contingents, held the cities. The military ledger was an allied recovery. The television war at home did not recover with it.",
      consequence: "Johnson’s 31 March withdrawal from the presidential race followed the political damage, not a map lost to the attackers. Richard Nixon, still a candidate, later discouraged Thiệu from cooperating in negotiations, so that doubt would cling to Johnson’s peace effort. The offensive therefore marks the hinge where a failed urban uprising became a successful attack on American consent, and where the war’s remaining years were fought under a shrinking mandate.",
    },
  },
  sources: [
    {
      url: "https://history.state.gov/milestones/1961-1968/tet",
      publisher: "Office of the Historian",
    },
    {
      url: "https://en.wikipedia.org/wiki/Tet_Offensive",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "During a happy festival, fighters slipped into many streets at once.",
    what: "They burst into the capital and several other busy places.",
    consequence: "People far away grew frightened, though the attackers were driven off.",
  },
};

export const sixDayWar1967: EraEvent = {
  id: "six_day_war_1967",
  date: "1967-06-05",
  precision: "day",
  title: "Six-Day War begins",
  kind: "invasion",
  fronts: ["anatolia_and_levant"],
  countries: ["Israel", "Egypt", "Jordan", "Syria"],
  figures: [],
  note: "History.com calls the opening a preemptive aerial attack on Egypt, places the United Nations ceasefire on 11 June, and says Israel had more than doubled its size, including the Old City. The Office of the Historian dates the defeat of Egypt, Jordan and Syria to 5–10 June and records the same occupied lands. The 13 May Soviet report, Nasser’s Sinai deployment and the 16 May UNEF demand are in the Office’s account of the prewar crisis.",
  levels: {
    primary: {
      cause: "Arab armies had massed along Israel’s borders, and Israel chose to strike Egypt’s air power before those armies could move.",
      what: "On 5 June 1967 Israeli planes opened the Six-Day War with a sudden attack on Egypt, and Jordan and Syria were soon in the fighting.",
      consequence: "By 10 June Israel had defeated all three and held Sinai, Gaza, the West Bank, East Jerusalem and the Golan Heights.",
    },
    secondary: {
      cause: "Years of raids and reprisals had left the borders raw. In the spring, Egyptian soldiers poured into the Sinai after a warning from Moscow that Israeli units were gathered against Syria. The warning was untrue, yet Cairo still ordered the United Nations Emergency Force away from the frontier it had watched since 1957.",
      what: "Israel then fought alone. The first blow fell from the air on Egyptian bases. Jordan entered next. Syrian forces on the Golan were drawn in as the campaign widened. Between 5 and 10 June the Israeli army beat all three opponents.",
      consequence: "When the guns stopped, Israeli troops stood in the Sinai Peninsula and the Gaza Strip, on the West Bank, in East Jerusalem, and on the Golan Heights. A United Nations ceasefire followed. The map of the confrontation was no longer the map of 1956.",
    },
    university: {
      cause: "American diplomacy after the Suez conflict had tried, under three presidents, to stop another Arab-Israeli war, and had failed. The Samu raid was checked as a further reprisal against Jordan, yet Palestinian cross-border attacks remained. By spring 1967 Israeli blows against Syria led Damascus to demand that Gamal Abdel Nasser intervene. The false Soviet report of 13 May supplied the pretext for a large Egyptian movement into Sinai and for the 16 May demand that UNEF leave.",
      what: "Washington had already concluded that its interests were best served by Israel going it alone. From 5 June the campaign ran on two and then three fronts: an air offensive that wrecked Egyptian aviation on the ground, a Jordanian entry that cost the West Bank and the eastern part of Jerusalem, and a Syrian fight for the Golan. Diplomacy had already accepted that Israeli forces would fight without American units beside them.",
      consequence: "Occupation of those five areas created the territorial dispute that still organises the conflict. Washington wanted a ceasefire early, fearing a defeat so complete that Moscow would intervene, and fearing the loss of pro-Western Arab regimes after Cairo and others accused the United States of helping Israel and broke relations. The week stands both as a swift victory and as the war that American policy had spent a decade trying to prevent.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/june-5/six-day-war-begins",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1961-1968/arab-israeli-war-1967",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "Enemy soldiers had gathered beside the small country’s edges.",
    what: "Warplanes struck the neighbour’s flying machines at once.",
    consequence: "It beat three neighbours. By the week’s end it held much extra ground.",
  },
};

export const saigon1975: EraEvent = {
  id: "saigon_1975",
  date: "1975-04-30",
  precision: "day",
  title: "Saigon falls to North Vietnam",
  kind: "invasion",
  fronts: ["asia"],
  countries: ["North Vietnam", "South Vietnam", "United States"],
  figures: [],
  note: "History.com follows the collapse from Phuoc Long in December 1974 and Phuoc Binh on 6 January 1975 through Pleiku, Kontum, Quang Tri, Hue and Da Nang, and records Ford’s failure to win renewed aid. Wikipedia dates the fall to 30 April 1975, names Dương Văn Minh as the leader who surrendered, and gives northern strength as 270,000 regulars and 180,000 irregulars against about 60,000 southern regulars. The Gia Long Street evacuation is dated 29 April. History.com alone traces the retreat through the highlands and the coast.",
  levels: {
    primary: {
      cause: "North Vietnamese armies had advanced through South Vietnam in the spring of 1975 after the southern front gave way.",
      what: "On 30 April 1975 North Vietnamese and Viet Cong forces took Saigon, and the southern government surrendered.",
      consequence: "The fall ended the Vietnam War and drove a hurried evacuation of Americans and many South Vietnamese.",
    },
    secondary: {
      cause: "A northern push that began in December 1974 overran the lightly held province of Phuoc Long. President Ford could not move a hostile Congress to restore the aid Richard Nixon had promised, and Hanoi read that refusal as a signal to continue.",
      what: "In March the southern army abandoned the central highlands and then the northern coastal cities, falling back in disorder towards the capital. Each stand failed. General Văn Tiến Dũng’s offensive kept the pressure southward until Saigon itself was the last major object.",
      consequence: "On 30 April Dương Văn Minh, who had taken the presidency as the end approached, surrendered the city. The helicopter lift from rooftops, including 22 Gia Long Street on 29 April, carried out Americans and Vietnamese who could reach the aircraft. South Vietnam ceased to exist as a separate state.",
    },
    university: {
      cause: "The final campaign was a logistics race as much as a series of battles. Once Congress refused a fresh appropriation, southern units lacked the fuel, ammunition and air support that had sustained earlier defensive seasons. Hanoi could mass a far larger regular army, plus a big irregular levy, against a capital garrison already short of men. The imbalance mattered less than the collapse of will in the highland corps, which abandoned equipment on the roads.",
      what: "Võ Nguyên Giáp remained the senior military figure in Hanoi, while Dũng conducted the spring offensive and Lê Duẩn held the political line. On the southern side Minh’s government lasted only days. Phạm Văn Phú, commanding in the highlands, died by suicide as his front disintegrated. The tactical pattern was pursuit: northern columns followed a retreating army down the coast and into the urban area, meeting brief resistance rather than a prepared siege.",
      consequence: "The 29 April airlift, photographed as a CIA officer helping evacuees onto an Air America helicopter at Gia Long Street, became the image of American departure. The next day’s entry of northern tanks and infantry ended the Second Indochina War. Casualties in the city itself were small beside the war’s long total, but the political casualty was absolute: the Republic of Vietnam disappeared, and unification proceeded under Hanoi.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/april-30/south-vietnam-surrenders",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fall_of_Saigon",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Marching columns had already smashed the defensive lines.",
    what: "On the last morning they entered the big city.",
    consequence: "The long fight stopped. Frightened people were carried away.",
  },
};

export const SINCE_1945_FILL_EVENTS: EraEvent[] = [dienBienPhu1954, bayOfPigs1961, soweto1976, india1947, suez1956, berlinWall1961, prc1949, koreanWar1950, kuwait1990, israel1948, inchon1950, afghanistan1979, sixDayWar1967, tetOffensive1968, saigon1975];
export const SINCE_1945_FILL_FIGURES: EraFigure[] = [hoChiMinh, fidelCastro, dwightDEisenhower, hectorPieterson, hastingsNdlovu, samNzima, tsietsiMashinini, jawaharlalNehru, mahatmaGandhi, gamalAbdelNasser, walterUlbricht, janosKadar, leonidBrezhnev, vladimirPutin, margaretThatcher, leopoldoGaltieri, jeremyMoore, ianMckay, maoZedong, harrySTruman, saddamHussein, davidBenGurion, douglasMacarthur, babrakKarmal];

function placePoint(
  id: string,
  name: string,
  eventId: string,
  on: string,
  mover: string,
  summary: string,
  lat: number,
  lng: number,
  sources: EraLine['sources']
): { line: EraLine; link: EraLink } {
  return {
    line: {
      id,
      name,
      from: on,
      to: on,
      domain: 'land',
      mover,
      summary,
      waypoints: [{ name, lat, lng }],
      sources,
    },
    link: { lineId: id, eventId, at: 0 },
  };
}

/**
 * Round 44 (5 Dec 2026), chapter 12 world-wars-modern. Two publisher families tie Tehran to this event:
 * Wikipedia's Iranian Revolution article says that on 1 February 1979 Khomeini returned "following an invitation
 * by the government; several million greeted him as he landed in Tehran", and the encyclopedia's Iranian Revolution
 * article has him "arrived in Iran amid wild rejoicing on February 1" after "Crowds in excess of one million
 * demonstrated in Tehran". The geocoder gives only two rows for the name, a province and the city; the city row
 * (35.6892523, 51.3896004) is the one settlement row and the coordinate printed on the cached article for that
 * city, 35.6889 N 51.3897 E, lies 0.04 km from it, so that row carries the point and the city article is carried as
 * a third source row. No coordinate was interpolated. The event is a single point: the only other settlement either
 * family names near it is Qom, which appears only in the January 1978 protest passage and never as a stage of the
 * 1979 return, so no march is drawn.
 */
export const iran1979: EraEvent = {
  id: 'iran_1979',
  date: '1979-02-01',
  precision: 'day',
  title: 'Khomeini returns to Tehran',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Iran'],
  figures: [],
  note: "Dates and numbers are not printed the same way twice. Wikipedia gives 16 January 1979 for the shah leaving Iran, the encyclopedia only says January 1979, so the shared claim is the month. Wikipedia says several million greeted Khomeini as he landed, the encyclopedia puts crowds in excess of one million in the capital. Wikipedia spells the prime minister Shapour Bakhtiar, the encyclopedia spells him Shahpur Bakhtiar. Wikipedia dates the fall of the monarchy to 11 February 1979 with the armed forces declaring neutrality; the encyclopedia gives the same day for the toppling. The 98 percent figure for the March 1979 referendum, the 1953 overthrow of Mohammad Mosaddegh, the September 1978 martial law decree and the October 1978 oil strike are each printed once and are not folded into the shared account. Khomeini is not given a life here because the two accounts describe his role in the return in different terms.",
  mapNote: "Tehran, where Khomeini landed on 1 February 1979.",
  levels: {
    primary: {
      cause: "Iranian protests against the shah had gone on through 1978, and troops had opened fire on demonstrators in Tehran.",
      what: "On 1 February 1979 Ruhollah Khomeini came back from exile and landed in Tehran, where very large crowds greeted him.",
      consequence: "The landing at Tehran came after the shah left Iran in January 1979 and before the monarchy fell on February 11.",
    },
    secondary: {
      cause: "By late 1978 the discontent had become a broad-based uprising that paralyzed the country. Troops had opened fire on demonstrators in Tehran in September, and hundreds of thousands of protesters took to the streets in Tehran alone in December. In January 1979 the shah and his family fled Iran in what was officially described as a vacation, and the Regency Council left to run the country proved unable to function.",
      what: "On 1 February 1979 Khomeini ended his exile and landed in Tehran, having been invited back by the government. Several million greeted him there, and crowds in excess of one million demonstrated in the capital. His arrival came two weeks after the shah left Iran on 16 January 1979, leaving his duties to the Regency Council and to Prime Minister Shapour Bakhtiar.",
      consequence: "Guerrillas and rebel troops overwhelmed the troops loyal to the shah in armed fighting, and on 11 February 1979 the armed forces declared their neutrality, ending the monarchy. Khomeini assumed leadership, and the March 1979 referendum replaced the Imperial State of Iran with the Islamic Republic of Iran.",
    },
    university: {
      cause: "The revolution that brought down the Pahlavi dynasty drew together clergy, landowners, intellectuals and merchants, groups whose earlier alliances had already been broken once before, and its roots reach back into Iran’s long history of foreign intervention. The nearer causes named for 1978 are discontent with the rule of Mohammad Reza Pahlavi, the repression and torture of dissidents, and the exile of Ruhollah Khomeini, who directed opposition first from Iraq and after 1978 from France. Street protests, strikes and civil resistance followed, with demonstrators killed at College Bridge, Tehran, on the day of Ashura in December 1978.",
      what: "The opening move of the final phase was the departure of the shah. He left Iran for exile on 16 January 1979, handing his duties to the Regency Council and to Prime Minister Shapour Bakhtiar, while the council proved unable to function. Khomeini then returned on 1 February 1979, at an invitation from the government, and landed in Tehran, where several million greeted him; crowds in excess of one million had demonstrated in the capital in the days before his arrival, and wild rejoicing marked the landing itself.",
      consequence: "The regime did not survive the contact. Guerrillas and rebel troops overwhelmed Pahlavi loyalists in armed combat, and on February 11, 1979, Iran’s armed forces declared their neutrality, effectively ousting the government; Bakhtiar went into hiding and eventually into exile in France. Khomeini assumed leadership of a state that a March 1979 referendum recast as the Islamic Republic of Iran, in place of the Imperial State of Iran that had stood before it.",
    },
  },
  sources: [
    { url: "https://en.wikipedia.org/wiki/Iranian_Revolution", publisher: "Wikipedia" },
    { url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Iranian-Revolution", publisher: "Britannica" },
    { url: "https://en.wikipedia.org/wiki/Tehran", publisher: "Wikipedia" },
  ],
  story: {
    cause: "Angry people packed wide roads. Soldiers fired on the marchers.",
    what: "A returning leader stepped off an aeroplane. Huge cheers met him.",
    consequence: "The old king had fled. Days later his crown vanished.",
  },
};

export const entebbe1976: EraEvent = {
  id: 'entebbe_1976',
  date: '1976-07-04',
  precision: 'day',
  title: 'Commandos raid Entebbe airport',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Israel', 'Uganda'],
  figures: [],
  note: 'The assault runs from the night of 3 July into 4 July, so the day follows the name both families put on the operation. The hostage count is printed two ways, 102 of 106 freed in the longer account against 103 in the shorter one, and the shorter account gives the cost flatly as one soldier and three hostages while the longer one adds a hostage murdered in a hospital afterwards. Only the longer account counts the 45 Ugandan soldiers killed, so that figure is credited there. Nairobi appears in both as the refuelling stop, but no line is drawn: the flight is an air crossing, not a march through named towns.',
  mapNote: 'Marks Entebbe International Airport on the Ugandan shore of Lake Victoria, where a disused passenger terminal held the captives and the airfield apron held the jets that were destroyed. Nairobi in Kenya is the refuelling stop on the flight home.',
  levels: {
    primary: {
      cause: 'In late June 1976 armed hijackers flew an Air France jet to Entebbe and freed everyone they did not read as Israeli. The rest waited in a disused terminal while the president of Uganda sided with their captors.',
      what: 'Just after nightfall on 3 July about a hundred Israeli commandos landed at the airport from four huge transport planes and ran straight at the terminal where the captives were held, shooting their guards.',
      consequence: 'Most of the captives flew home by way of Nairobi. One commander was killed, and governments afterwards studied how the raid had reached travellers held so far away.',
    },
    secondary: {
      cause: 'Four hijackers seized Air France Flight 139 after it left Athens for Paris on 27 June 1976, refuelled at Benghazi and landed at Entebbe the next day, where at least four more gunmen joined them under the protection of president Idi Amin. They moved the passengers into the old transit hall and demanded prisoners be freed from jails in Israel and Europe. Nearly all travellers who were not Israeli were released over the following days, leaving about 106 guarded in a separate room while Israeli ministers argued whether to bargain or to strike.',
      what: 'The force flew roughly 4,000 kilometres and touched down near 23:00 Israeli time on 3 July with its cargo doors already open, a black Mercedes dressed up to look like Amin’s own car leading the convoy to mislead the Ugandan sentries. Commandos stormed the terminal, killed the seven hijackers in brief bursts and carried the released captives back across the apron, while other teams blew up eleven Soviet-built jets on the ground. Forty-five Ugandan soldiers died, and the unit commander Yonatan Netanyahu was shot dead.',
      consequence: 'The transports lifted out with 102 rescued captives and refuelled at Nairobi, and Israel presented the rescue as proof its soldiers could reach anywhere. Three hostages had already died, and Amin, humiliated, turned his army on civilians from Kenya living in Uganda, killing hundreds and driving thousands out. Security officials elsewhere read the raid as an answer to the hijacking of airliners and built permanent units to copy it.',
    },
    university: {
      cause: 'The seizure of Air France Flight 139 belonged to a campaign in which the External Operations of the Popular Front for the Liberation of Palestine and the West German Revolutionary Cells turned civilian aviation into leverage for freeing imprisoned militants. After a stop at Athens the aircraft was diverted to Benghazi, held on the ground for fuel and then flown to Entebbe, where Idi Amin sheltered the operation openly and let additional accomplices reinforce it. The captors sorted holders of Israeli passports, and several with dual citizenship, out of the other travellers, a selection that made Israeli cabinets unwilling to treat the crisis as routine bargaining. Their published demands named prisoners in Israel, Kenya and West Germany, and a threatened date for executing hostages passed without executions while intelligence officers mapped the terminal for an assault at unprecedented range.',
      what: 'Codename Operation Thunderbolt, later renamed for the fallen commander, the mission committed four Hercules cargo aircraft carrying perhaps a hundred commandos, escorted by Phantom fighters and served by two Boeing 707s, one fitted as a field hospital and the other circling overhead with the overall commander, General Yekutiel Adam. Mossad photographs of the terminal and a mock-up of the apron had been assembled during the week of captivity. Landing around 23:00 on 3 July, the assault party used a replica of the presidential Mercedes and accompanying Land Rovers to impersonate the dictator’s motorcade. Firefights lasted under an hour; eleven MiG-17 and MiG-21 fighters were destroyed on the ground, and Yonatan Netanyahu, leading the Sayeret Matkal element, was the only Israeli soldier lost.',
      consequence: 'The rescued travelled home through Nairobi, where Kenyan authorities had granted landing and refuelling rights that Amin repaid by persecuting Kenyan residents of Uganda. Dora Bloch, an elderly hostage taken to a Kampala hospital before the assault, was murdered there by Ugandan agents afterwards, adding a fourth hostage death to the three caused by the raid itself. Historians of security treat the operation as the founding template for long-range hostage rescue and a stimulus to standing counter-terrorism commands in Western capitals, while international lawyers continue to weigh the violation of Ugandan sovereignty against claims of self-defence for nationals abroad, and the episode acquired competing names in Israeli commemoration.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Operation_Entebbe', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Entebbe-raid', publisher: 'Britannica' },
  ],
  story: {
    cause: "Gunmen parked a stolen passenger plane and released some riders.",
    what: "Night fighters leapt from cargo aircraft and stormed the old building.",
    consequence: "Nearly every trapped person got safely back. Their leader did not.",
  },
};

export const yomKippur1973: EraEvent = {
  id: 'yom_kippur_1973',
  date: '1973-10-06',
  precision: 'day',
  title: 'Egypt and Syria attack on Yom Kippur',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Syria', 'Israel'],
  figures: [],
  note: "Encyclopaedia Britannica dates the attack to the afternoon of 6 October 1973, records the canal crossing and the Golan breakthrough, and says Israeli munitions were rapidly exhausted. Wikipedia dates the war from 6 to 25 October, lists Sadat, Assad, Meir, Dayan and Elazar, and records Egyptian strengths in a range from 650,000 to 850,000, with more than 100,000 men and 1,020 tanks said to have crossed. Meir’s decision to shelve a withdrawal recommendation is in that account. The closing day is not the same in both.",
  mapNote: 'The Suez Canal, the water barrier both accounts have Egyptian forces crossing on the afternoon of 6 October 1973, when Egypt and Syria attacked together. The point sits on the canal, where the opening assault on the Israeli fortifications along it began; the Syrian advance into the Golan Heights lay far to the north-east.',
  levels: {
    primary: {
      cause: "Egypt and Syria wanted the Sinai and the Golan returned, and they chose to strike together rather than wait on talks.",
      what: "On the afternoon of 6 October 1973 Egyptian troops crossed the Suez Canal and Syrian troops attacked Israeli positions on the Golan Heights.",
      consequence: "Surprise gave the attackers early ground, and the violence of the assault began to exhaust Israel’s stocks of ammunition.",
    },
    secondary: {
      cause: "Anwar Sadat and Hafez al-Assad coordinated a two-front blow for Yom Kippur, when Israeli reservists were at home and the holiday slowed mobilisation. Cairo needed a foothold east of the canal. Damascus needed to break the 1967 line on the heights.",
      what: "Egyptian engineers and infantry crossed with less loss than their own planners had feared, under a dense screen of surface-to-air missiles. Syrian armour pushed onto the plateau the same afternoon. Israeli regulars on both fronts fought before the reserve army was fully in the field.",
      consequence: "The double offensive, so unlike the swift collapse of 1967, burned through Israeli munitions and forced urgent resupply. Golda Meir’s government faced a war of survival on two borders at once, with Moshe Dayan and David Elazar directing the military reply.",
    },
    university: {
      cause: "Sadat’s strategic problem was political as well as geographic: Egypt could not bargain the Sinai back from a position of permanent defeat, so a limited crossing had to change the diplomacy by changing the military facts. Assad’s problem was steeper, because the Golan offered less depth and Israeli counterattacks could reach towards Damascus. Coalition warfare added Iraqi, Jordanian and other expeditionary units, but the opening day belonged to the two attacking armies and to the failure of Israeli warning.",
      what: "The canal assault used water obstacles, bridging and a missile umbrella to keep Israeli aircraft at a distance during the hours when the bridgeheads were fragile. On the Syrian side, massed tanks tried to overrun under-strength brigades before reserves arrived. The tactical picture by nightfall was an Egyptian lodgement on the eastern bank and a Syrian penetration of the heights.",
      consequence: "Later ceasefire lines left Egyptian forces holding ground east of the canal and Israeli forces holding ground west of it, plus a strip of the Syrian Bashan. A review committee afterwards urged withdrawal to the lines that divide Israel from Egypt and Syria, return of Gaza, and, in a majority view, return of most of the West Bank and East Jerusalem. Meir, angered, shelved that paper. The war’s political fruit was not the committee’s map but a changed negotiation in which Egypt could no longer be ignored.",
    },
  },
  sources: [
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Yom-Kippur-War",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/Yom_Kippur_War",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Two neighbours planned a surprise on a sacred rest.",
    what: "Boats and guns surged over a famous ditch. Others climbed a rocky ridge.",
    consequence: "They seized land lost years earlier. Later one neighbour made friends.",
  },
};


export const baghdad2003: EraEvent = {
  id: 'baghdad_2003',
  date: '2003-04-09',
  precision: 'day',
  title: 'Baghdad falls to coalition forces',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Iraq', 'United States', 'Britain'],
  figures: ['saddam_hussein'],
  note: "Britannica places the American advance toward Baghdad in March and April 2003 and refers to Saddam Hussein’s capture after the fall of Baghdad. Wikipedia dates the invasion from 20 March to 1 May 2003, records a coalition victory, and describes Iraqi civilians and American soldiers at the toppling of Saddam Hussein’s statue in Firdos Square. Neither extract in this packet prints 9 April as a sentence, so that morning is not asserted as a shared day.",
  mapNote: 'Baghdad, Iraqi capital. Its defences collapsed on 9 April 2003 when coalition forces entered; the Saddam statue in a central square came down, a scene one account alone records.',
  levels: {
    primary: {
      cause: "In March 2003 a United States-led coalition invaded Iraq and drove toward the capital.",
      what: "Through March and April, American forces advanced on Baghdad, and the city fell.",
      consequence: "Saddam Hussein’s government collapsed, and an occupation followed in the months after the conventional invasion.",
    },
    secondary: {
      cause: "The invasion is dated from 20 March 2003, with American, British, and other contingents, and with Kurdish parties in the north. The public case concerned Saddam Hussein’s weapons and his rule.",
      what: "Columns pushed up from the south through sandstorms and fighting at towns on the way. In Baghdad, American soldiers pulled down Saddam Hussein’s statue in Firdos Square while civilians cheered.",
      consequence: "The result is recorded as a coalition victory, with major combat dated to 1 May 2003. Saddam fled and was captured later. The war then moved from the conventional advance into occupation and continued fighting.",
    },
    university: {
      cause: "The political argument for war, weapons that inspectors and later searches did not vindicate in the way the pre-war speeches claimed, is only partly visible here. What the record shows is an American-led invasion beginning in March 2003, an advance on Baghdad through March and April, and a campaign dated from 20 March to 1 May. Britain, Australia, and Poland are listed with the United States among the foreign contingents, beside Kurdish forces and the Iraqi National Congress.",
      what: "United States forces advanced toward Baghdad in March and April 2003. Saddam Hussein was captured after the city fell. American troops and Iraqi civilians pulled down his statue in Firdos Square while the advance was still throwing up sandstorms, prisoners, and burning headquarters at Samawah. Najaf and Karbala are not narrated in the passage used here, so no road from those shrine cities is drawn as a shared march. The capital’s fall is the event the campaign turns on.",
      consequence: "Organised resistance in the conventional sense ended with a coalition victory, and the calendar of major combat is carried to 1 May 2003. What followed was occupation, an insurgency, the scandal of Abu Ghraib, and a later surge of troops, a different conflict from the three-week advance. Casualty tables for the Baghdad fighting, and the argument over whether the statue toppling was staged or spontaneous, are not settled here and stay out of the plain telling.",
    },
  },
  sources: [
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Iraq-War",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/2003_invasion_of_Iraq",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A big group of countries crossed from the south. They meant to remove a ruler.",
    what: "Bombs fell and armour fought. On the ninth day the chief city gave way.",
    consequence: "The ruler ran and hid. A lengthy stay began, and a bitter rising spread.",
  },
};


/**
 * Kirkuk and Mosul, 10 and 11 April 2003: the northern axis of the same invasion whose capital card sits above.
 * Britannica's Iraq War article gives both cities in one signed sentence, "Kirkuk on April 10 and Mosul on
 * April 11", and Wikipedia's invasion article dates the fall of Kirkuk to 10 April and has an advanced element
 * of FOB 102 enter Mosul on 11 April, so the ordered pair and both dates are held by both families. That is the
 * test the Baghdad card could not pass: its own note records that the advance on the capital through Najaf and
 * Karbala is Wikipedia-side alone, which is why that card stays a single point while this one is a march.
 *
 * Two waypoints, one per city, and the event is linked at both, since the card covers two separate captures
 * rather than one fight at the end of a march. Both pins are bare place=city nodes from the geocoder: Kirkuk,
 * Kirkuk Central Subdistrict, Kirkuk Governorate; Mosul, Mosul Central Subdistrict, Nineveh Governorate. The
 * first Mosul row back was a landuse=residential area of the same name and was rejected for it.
 */
export const kirkukMosul2003: EraEvent = {
  id: 'kirkuk_mosul_2003',
  date: '2003-04-11',
  precision: 'day',
  title: 'Kirkuk and Mosul fall in northern Iraq',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Iraq', 'United States', 'Britain'],
  figures: [],
  note: 'The two records date the two cities the same way, Kirkuk on 10 April and Mosul on 11 April, and they diverge only in what surrounds those days. The longer record reconstructs the fighting for Kirkuk as roughly two weeks of operations that included the Green Line and the Kani Domlan Ridge, preceded by the capture of the nearby city of Tuz, and credits the entry into Mosul to an advanced element of no more than thirty Green Berets. The shorter record gives both cities in one sentence, with no commander, ridge or skirmish, and nowhere says so small a force entered Mosul. Northern strength is given in kinds that do not match, 13 Iraqi divisions located near Kirkuk and Mosul against the three Iraqi divisions struck by airstrikes before Mosul, and neither record prints a casualty figure for either city, so no losses appear above. The longer record also supplies a planned assault by the 173rd Airborne Brigade that the fall of Kirkuk brought forward and the brigade never fought. Tikrit is named after those cities in both accounts. One dates the fall to 15 April and the other to 13 April, so neither day is used above.',
  mapNote: 'Kirkuk on 10 April 2003, Mosul on 11 April, and Tikrit later that month. The day Tikrit fell is not the same in both accounts.',
  levels: {
    primary: {
      cause: 'The 2003 invasion of Iraq was not only the drive on Baghdad. In the north, Special Forces soldiers and CIA officers worked with Kurdish peshmerga fighters against the Iraqi divisions positioned near Kirkuk and Mosul.',
      what: 'Kirkuk fell on 10 April, and on 11 April an advanced element of no more than thirty Green Berets entered Mosul, a city that several days of heavy airstrikes had already struck.',
      consequence: 'The fall of Kirkuk brought a planned assault by the 173rd Airborne Brigade forward, and Tikrit fell later in April, after resistance in Baghdad had collapsed.',
    },
    secondary: {
      cause: 'The northern front of the invasion did not open with the two cities, and it rested on an older arrangement between the Kurdish parties and the CIA. On 26 March the 173rd Airborne Brigade was airdropped near Kirkuk, where its soldiers joined Kurdish rebels in several actions against the Iraqi Army to secure the north. The Kurdish side was made up of the Patriotic Union of Kurdistan and the Kurdistan Democratic Party, described as the de facto rulers of Iraqi Kurdistan, and it was to be employed against the 13 Iraqi divisions located near Kirkuk and Mosul.',
      what: 'Kirkuk was taken on 10 April, after the earlier capture of the nearby city of Tuz had broken the will of the Iraqi Army there and only the Fedayeen remained. Mosul followed on 11 April, when an advanced element from FOB 102, numbering no more than thirty Green Berets, advanced into the city after several days of heavy airstrikes on the three Iraqi divisions defending it. Both seizures came after resistance in Baghdad had collapsed on April 9, and while British forces around Basra were still working their way into that southern city.',
      consequence: 'Kirkuk had been the objective of a planned assault by the 173rd Airborne Brigade, and its fall brought that assault forward so that the brigade saw no combat in the invasion. Mosul passed to a handful of Green Berets the next day, Tikrit fell later in April, and reinforcements reached the north by air: a battalion of the 10th Mountain Division was ordered to Mosul on 13 April to relieve the 10th SFG and its Peshmerga allies. A defence of the north by 13 Iraqi divisions was over within two days of Baghdad resisting no longer.',
    },
    university: {
      cause: 'The two records of the northern campaign differ in scale rather than in fact, and the fuller one reconstructs an apparatus rather than a battle. It counts the successful occupation of Kirkuk as roughly two weeks of fighting that included the Battle of the Green Line, the unofficial border of the Kurdish autonomous zone, and the Battle of Kani Domlan Ridge to the northwest, fought by one battalion of the 10th SFG and Kurdish peshmerga against the Iraqi 1st Corps. It also records the earlier capture of the nearby city of Tuz, which had largely broken the will of the Iraqi Army, leaving only the Fedayeen in Kirkuk. The shorter record moves through the same two cities in a single sentence, naming no commander, ridge or skirmish.',
      what: 'The two sets of dates can be checked against each other. The shorter one dates both seizures inside one movement of the wider war: Kirkuk on April 10 and Mosul on April 11, following the collapse of resistance in Baghdad on April 9. The longer one agrees on both days and supplies the machinery behind them, an advanced element of no more than thirty Green Berets entering Mosul on 11 April, preceded by several days of heavy airstrikes on three Iraqi divisions defending it. That record then widens the picture in the other direction, placing the 13 Iraqi divisions near Kirkuk and Mosul under a plan to employ two Kurdish parties against them, and setting the southern axis advancing northwestward up the Tigris-Euphrates river valley, halted briefly on March 25 within 60 miles of Baghdad.',
      consequence: 'The endings diverge by how far they run. The longer record does not stop at the two cities: the 173rd Brigade eventually took responsibility for Kirkuk days later and stayed in counterinsurgency work for a year, a battalion of the 10th Mountain Division was ordered to Mosul on 13 April to relieve the 10th SFG and its Peshmerga allies, and the fall of Kirkuk on 10 April had already precipitated a planned assault the brigade never fought. The shorter record compresses the north into its list of cities and runs on to the end of the war itself, a formal declaration in Baghdad on December 15, 2011. What neither record gives is a strength figure for the northern cities beyond the divisions they name.',
    },
  },
  sources: [
      { url: 'https://en.wikipedia.org/wiki/2003_invasion_of_Iraq', publisher: 'Wikipedia' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Iraq-War', publisher: 'Britannica' },
  ],
  story: {
    cause: "The march was wider than a single capital. Quiet helpers joined local allies farther up.",
    what: "A hill-country town yielded. Sky strikes had pounded the next town. A tiny band walked in.",
    consequence: "A prepared jump moved sooner. Another town folded once the chief place had broken.",
  },
};
export const kirkukMosul2003March: EraLine = {
  id: 'kirkuk_mosul_2003_march',
  name: 'Kirkuk to Tikrit',
  from: '2003-04-10',
  to: '2003-04',
  domain: 'land',
  mover: 'United States forces and Kurdish peshmerga',
  summary:
    'In April 2003 Kurdish fighters and American special forces took Kirkuk on 10 April and Mosul on 11 April, and Tikrit fell later that month.',
  waypoints: [
    { name: 'Kirkuk', lat: 35.4719308, lng: 44.3953896 },
    { name: 'Mosul', lat: 36.3415843, lng: 43.1291386 },
    { name: 'Tikrit', lat: 34.6158070, lng: 43.6786060 },
  ],
  sources: kirkukMosul2003.sources,
};

const kirkukMosul2003MarchLinks: EraLink[] = [
  { lineId: 'kirkuk_mosul_2003_march', eventId: 'kirkuk_mosul_2003', at: 0 },
  { lineId: 'kirkuk_mosul_2003_march', eventId: 'kirkuk_mosul_2003', at: 1 },
  { lineId: 'kirkuk_mosul_2003_march', eventId: 'kirkuk_mosul_2003', at: 2 },
];

export const chosin1950: EraEvent = {
  id: 'chosin_1950',
  date: '1950-11',
  precision: 'month',
  title: 'Marines fight at the Chosin Reservoir',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'China', 'North Korea'],
  figures: [],
  note: 'One account dates the fight from 27 November to 13 December 1950. The other gives November and December 1950 and does not print those days. The port of Hungnam, and the figures of about 30,000 United Nations troops and about 120,000 Chinese, are in the longer account only. The other account has the marines reach ships at the coast and calls the lake’s proper name Changjin. It also names 15 November for the arrival at Hagaru-ri, and Yudam-ni as the next village west, which the longer account treats as a garrison already surrounded. Those days, that port, those strengths, and the order onward to Yudam-ni are not used above. Both accounts name Kot’o-ri on the road before Hagaru-ri. Hungnam is only in the longer account, so the point stays at Hagaru-ri.',
  mapNote: 'Hagaru-ri, the village beside the Chosin Reservoir where the marines kept a camp and an airfield during the winter battle of 1950.',
  levels: {
    primary: {
      cause: 'Chinese forces attacked United Nations troops in North Korea through November and December 1950, around the mountain reservoir called Chosin.',
      what: 'American marines at the village of Hagaru-ri, beside that reservoir, took the hardest of the blow, and they held a camp and an airfield there.',
      consequence: 'They broke out of the trap and went down the road towards the sea, where ships were waiting.',
    },
    secondary: {
      cause: 'The Chinese blow was meant to destroy the United Nations force posted in the interior, above all the United States 1st Marine Division of X Corps. Those marines had gone inland in severe winter weather and halted at Hagaru-ri, the village that became their camp on the reservoir road. An airfield was laid out there so the position could be supplied.',
      what: 'Chinese troops then surrounded the division and tried to wipe it out in the freezing weeks of the battle. The marines cut a path through opposing lines instead of staying hemmed in. Their exit turned into an evacuation by sea once the column reached open water.',
      consequence: 'The Chinese armies failed to annihilate the division. Survivors reached the coast and were taken off by ship, and X Corps had to abandon the north it had occupied. The country around the reservoir stayed in Chinese hands after the ships sailed.',
    },
    university: {
      cause: 'By late autumn of 1950 the Korean fighting had carried allied columns deep into the north, and a Chinese winter offensive then ran from November into December against the men holding that ground. The formation singled out for destruction was the American marine division attached to X Corps, already among the mountains beside the reservoir. Cold belonged to the campaign itself: the march inland met severe winter weather, and the later fighting was conducted in freezing conditions. On the road that skirted the water, the village of Hagaru-ri contained both a garrison camp and a rough airfield, which made it a depot as well as a place of arms.',
      what: 'When the attackers closed the approaches, the marines had to turn about and fight downhill. They forced a passage along one narrow and vulnerable track, through high passes and across a bridged chasm, rather than wait to be isolated in the hills. Transport was waiting at the end of that track. What had begun as an inland advance finished as a movement of ships, the encircled division having broken the ring that was supposed to finish it.',
      consequence: 'The aim of wiping that marine division out was not achieved. X Corps left by sea, and with that evacuation the United Nations gave up the interior it had just been holding. Chinese armies remained on the ground around the reservoir. The winter battle closed with the marines taken off by ship and the reservoir country no longer in United Nations hands before December was out.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Chosin_Reservoir', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Battle-of-the-Chosin-Reservoir', publisher: 'Britannica' },
  ],
  story: {
    cause: "A huge army crossed high hills. They hoped to corner the men in green.",
    what: "Cold fighters kept a tiny base and its runway. They refused to quit.",
    consequence: "They walked downhill together. Big boats waited along the coast.",
  },
};

export const kabul2021: EraEvent = {
  id: 'kabul_2021',
  date: '2021-08-15',
  precision: 'day',
  title: 'The Taliban take Kabul',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Afghanistan'],
  figures: ['ashraf_ghani'],
  note: 'One account calls 15 August 2021 the final action of the war and the overthrow of the Islamic Republic, and it says government officials fled, including the president. The other says Taliban fighters entered Kabul that day, that President Ashraf Ghani fled the country, and that the Afghan government collapsed, and it places the day before an American withdrawal deadline. The deadline, the phrase Islamic Republic, and a claim that the war itself ended are not stated above. A bombing at the airport on 26 August is not used, because the accounts do not give it the same weight.',
  mapNote: 'Kabul, the Afghan capital Taliban fighters entered on 15 August 2021, the day President Ashraf Ghani fled and the government collapsed.',
  levels: {
    primary: {
      cause: 'A Taliban offensive had been taking towns across Afghanistan before the fighters reached the capital.',
      what: 'On 15 August 2021 Taliban fighters entered Kabul, and President Ashraf Ghani fled the country.',
      consequence: 'The Afghan government collapsed the same day, and the Taliban held the capital.',
    },
    secondary: {
      cause: 'Populated places had already been falling to the insurgents before the capital was reached. Their push was a major offensive across Afghanistan, not a sudden raid on one palace. Kabul, the seat of government, was the city still standing at the end of that advance.',
      what: 'The day of the entry was 15 August 2021. Taliban fighters came into Kabul. President Ashraf Ghani did not stay to meet them: he fled the country. Behind that flight the Afghan government collapsed, and the insurgents held the capital.',
      consequence: 'Rule from Kabul changed hands on 15 August 2021. The government headed by Ghani fell as the fighters entered, and he left the country. The Taliban possessed the city after that collapse, and the president was already out of Afghanistan.',
    },
    university: {
      cause: 'The loss of the Afghan capital did not begin on the morning of the entry. A major insurgent offensive had already been taking towns in succession, and Kabul was the city from which the government still ruled. By the time fighters reached its streets, the balance inside the country had swung toward the Taliban, and the government’s hold on the capital was the last thing to give way.',
      what: 'On 15 August 2021 Taliban fighters entered Kabul. President Ashraf Ghani fled abroad, and the government that had sat in the capital collapsed with his departure. The capture of the city was complete the same day. Fighters who had been moving through the country now held the place where the president had governed that morning, and Taliban control of the capital was settled before the day ended.',
      consequence: 'Ghani left Afghanistan as the Taliban entered Kabul, and the government he had headed collapsed on that same day, 15 August 2021. The insurgents held the capital after he had gone. His presidency in the city ended with the flight. The Taliban’s possession of Kabul, and the president’s absence from the country, are the result the day produced. The city was in Taliban hands by the end of 15 August.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Kabul_(2021)', publisher: 'Wikipedia' },
    { url: 'https://www.cfr.org/global-conflict-tracker/conflict/war-afghanistan', publisher: 'Council on Foreign Relations' },
  ],
  story: {
    cause: "Gunmen had been seizing places as they neared the chief city.",
    what: "Those gunmen walked in. The leader left the land.",
    consequence: "The old rulers fell apart by dusk. The gunmen kept the chief city.",
  },
};

export const september112001: EraEvent = {
  id: 'september_11_2001',
  date: '2001-09-11',
  precision: 'day',
  title: 'Hijacked aircraft strike the United States',
  kind: 'battle',
  fronts: ['americas'],
  countries: ['United States'],
  figures: ['osama_bin_laden'],
  note: "Britannica describes hijackings and suicide attacks on 11 September 2001 by 19 militants associated with al-Qaeda, and it gives some 2,750 dead in New York, 184 at the Pentagon, and 40 in Pennsylvania after passengers tried to retake a plane. History.com’s extract records the World Trade Center that morning and says United Airlines Flight 93 was hijacked after leaving Newark, and that passengers who learned of New York and Washington planned to fight back. The three death figures are Britannica’s. The extracts do not print one shared clock time.",
  mapNote: 'New York, where hijacked airliners struck the World Trade Center on 11 September 2001. Other aircraft hit the Pentagon and a field near Shanksville the same morning.',
  levels: {
    primary: {
      cause: "On 11 September 2001 militants seized airliners in the United States and turned them into weapons.",
      what: "Aircraft struck New York, where people were trapped in the World Trade Center, and Washington was attacked the same morning.",
      consequence: "Passengers and crew on a fourth jet, United Airlines Flight 93, fought the hijackers before that aircraft crashed.",
    },
    secondary: {
      cause: "Nineteen men linked to al-Qaeda had planned suicide hijackings against American cities. It was the deadliest terrorist attack on United States soil, and it struck without a warning the public understood.",
      what: "Two cities were hit: New York and Washington. In New York the World Trade Center was the scene people later described from inside the towers. At the Pentagon, 184 people were killed. In Pennsylvania, 40 died when a hijacked aircraft went into the ground.",
      consequence: "Flight 93 had left Newark late, so people aboard learned by telephone what had happened in New York and Washington and chose to fight. Their struggle kept that aircraft from its intended target. All nineteen hijackers also died. The attacks drove a vast American campaign against terrorism.",
    },
    university: {
      cause: "The day was a series of airline hijackings and suicide attacks by nineteen militants associated with al-Qaeda, aimed at the United States, and the deadliest terrorist attacks on American soil. The public record also fixes 11 September, the World Trade Center, and a fourth California-bound jet, United Airlines Flight 93, hijacked about forty minutes after leaving Newark. The organisation’s name and the count of nineteen attackers are the identification used here.",
      what: "A detailed casualty line gives some 2,750 dead in New York, 184 at the Pentagon, and 40 in Pennsylvania, where passengers tried to retake the aircraft, plus all nineteen terrorists. People on Flight 93 decided to fight after telephone calls, having heard what was happening in New York and Washington. Clocks such as 8:46 a.m. are not fixed in the sources used here and are not stated. No march is drawn among the crash sites, because the aircraft struck separately.",
      consequence: "The political result was an enormous United States effort to combat terrorism, including the hunt for the al-Qaeda leadership and, later, a memorial and a new tower at the New York site. Health harms among survivors and rescuers became a subject of their own. The death figures stay with that detailed casualty note. They are not averaged with a second roll, because no second identical total is in hand.",
    },
  },
  sources: [
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/September-11-attacks",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://www.history.com/this-day-in-history/september-11/attack-on-america",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "On a clear morning, a band of plotters seized passenger planes.",
    what: "A pair of planes hit tall towers. One more hit the war office.",
    consequence: "Riders on a last plane resisted. It fell in open country.",
  },
};

export const ashrafGhani: EraFigure = {
  id: 'ashraf_ghani',
  name: 'Ashraf Ghani',
  role: 'president',
  country: 'Afghanistan',
  allegiance: 'Afghanistan',
  note: 'One page says the Islamic Republic was overthrown under his presidency and that officials fled with him. The other says he fled the country and the government collapsed, without that constitutional name. The life keeps the president, the day, the flight, and the collapse.',
  bio: {
    primary: 'Ashraf Ghani was president of Afghanistan on 15 August 2021, when he fled as Taliban fighters entered Kabul and his government collapsed.',
    secondary: 'Ashraf Ghani is the Afghan president named for the fall of Kabul on 15 August 2021. Taliban fighters entered the capital that day. He fled the country, and the government collapsed behind him. One page also says the Islamic Republic was overthrown under his presidency. The other stops at the flight and the collapse. This life keeps the president, the day, the flight, and the fall of his government.',
    university: 'Ghani’s part, as far as these narratives walk together, is the presidency in Kabul on the day the Taliban entered. On 15 August 2021 fighters took the capital. He fled the country rather than remain, and the Afghan government collapsed. A longer narrative says that flight and that collapse overthrew the Islamic Republic. A shorter one states the flight, the collapse, and the takeover, without a constitutional name for the republic. Earlier offices and the later years are not told twice, so this life stops at the president who left as the capital fell.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Kabul_(2021)', publisher: 'Wikipedia' },
    { url: 'https://www.cfr.org/global-conflict-tracker/conflict/war-afghanistan', publisher: 'Council on Foreign Relations' },
  ],
};

export const osamaBinLaden: EraFigure = {
  id: 'osama_bin_laden',
  name: 'Osama bin Laden',
  role: 'leader',
  country: 'al-Qaeda',
  allegiance: 'al-Qaeda',
  note: 'One page calls him the leader of the militant organisation and speaks of beliefs he held about the United States. The other says he led al-Qaeda, which orchestrated the attacks, and lists grievances he cited. His nationality and his death are not told in both, so they are left out.',
  bio: {
    primary: 'Osama bin Laden led al-Qaeda, the organisation whose militants hijacked airliners in the United States on 11 September 2001.',
    secondary: 'Osama bin Laden is the al-Qaeda leader named for the attacks of 11 September 2001. Nineteen militants hijacked airliners and struck the United States. One page calls him the leader of that militant organisation and ties him to the plot. The other says the attacks were orchestrated by al-Qaeda, led by him. His death and his nationality are not in both pages, so they are left out. This life keeps the leader and the morning of the attacks.',
    university: 'Bin Laden’s role in the record these pages will support is leadership of al-Qaeda at the moment of the hijackings, not a biography of his years before or after. On 11 September 2001 men of that organisation seized airliners and attacked the United States. One narrative calls him the leader of the militant Islamic organisation and says the plot grew from beliefs he held about American power. The other says he led al-Qaeda, which orchestrated the attacks, and lists grievances he cited. Those grievances and those beliefs are each told once. What remains is the man who led the group that carried out the hijackings.',
  },
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/September-11-attacks', publisher: 'Britannica' },
    { url: 'https://www.history.com/this-day-in-history/september-11/attack-on-america', publisher: 'History.com' },
  ],
};

export const phnomPenh1975: EraEvent = {
  id: 'phnom_penh_1975',
  date: '1975-04-17',
  precision: 'day',
  title: 'Khmer Rouge take Phnom Penh',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Cambodia'],
  figures: [],
  note: "History.com dates the capture and surrender to 17 April 1975, recalls Lon Nol’s 1970 coup against Norodom Sihanouk, and says about 10 percent of Cambodia’s 7 million people died in the five-year war, after which the Khmer Rouge evacuated the capital. Wikipedia names Pol Pot, gives strengths of 40,000 and about 20,000, and lists FANK divisions in the city. Wikipedia gives the strengths of 40,000 and about 20,000; History.com gives the tenth of seven million.",
  mapNote: 'Phnom Penh, the Cambodian capital that Khmer Rouge troops captured on 17 April 1975, when government forces surrendered.',
  levels: {
    primary: {
      cause: "Since 1970 a civil war had set the Khmer Rouge against the army of the Khmer Republic, and by 1975 the capital was the republic’s last major hold.",
      what: "On 17 April 1975 Khmer Rouge troops captured Phnom Penh, and the government’s forces surrendered.",
      consequence: "The victors emptied the city and began to reorder Cambodian society under their own rule.",
    },
    secondary: {
      cause: "Lieutenant General Lon Nol had removed Prince Norodom Sihanouk in March 1970 and proclaimed the Khmer Republic. His Forces Armees Nationale Khmer, the FANK, fought the communist movement with American money and weapons until that outside help faded.",
      what: "When American forces left the wider war in 1973, Lon Nol’s divisions, including those holding the capital and Pochentong airfield, faced the insurgents without that backing. Pol Pot’s columns closed the roads. On 17 April the capital fell and FANK gave up.",
      consequence: "Khmer Rouge cadres ordered the population out of Phnom Penh and started to remake the country. The five-year war had already killed a large part of the people. The evacuation opened a harsher period under the new rulers.",
    },
    university: {
      cause: "The republic’s survival had depended on a foreign treasury and on a countryside it never fully held. Once Washington’s combat role in neighbouring Vietnam ended, Cambodian units were left to a war of roads, river towns and a shrinking perimeter around the capital. Sak Sutsakhan and other FANK commanders inherited a smaller garrison against a larger insurgent host in the last weeks.",
      what: "The final approach used several axes: special forces on the Highway 4 front, and regional commands from the east, west, south-west and north. Inside the city, the 1st, 2nd, 3rd and 7th Divisions and an airborne brigade could not keep the airfield or the bridges. Surrender on 17 April was a military collapse, not a negotiated transfer. Sirik Matak, Long Boret and Lon Non were among the officials the victors then killed.",
      consequence: "Emptying Phnom Penh was the first act of social reconstruction: cities were treated as politically diseased, and the urban population was driven into the countryside. The civil war had already killed a great part of the population. The capture of the capital is the hinge between that war and the harsher rule that followed it.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/april-17/cambodia-falls-to-the-khmer-rouge",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fall_of_Phnom_Penh",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Fierce fighters had long battled the city’s defenders.",
    what: "One spring morning they walked in. The defenders gave up.",
    consequence: "Everyone was ordered to depart. The winners held the empty streets.",
  },
};

export const grenada1983: EraEvent = {
  id: 'grenada_1983',
  date: '1983-10-25',
  precision: 'day',
  title: 'United States forces invade Grenada',
  kind: 'invasion',
  fronts: ['americas'],
  countries: ['United States', 'Grenada'],
  figures: ['ronald_reagan'],
  note: "Wikipedia dates Operation Urgent Fury from 25 October to 2 November 1983, a dawn landing by the United States and a Caribbean coalition after Maurice Bishop was killed and Hudson Austin’s military council took charge. It records the revolutionary government toppled, Austin deposed, Nicholas Brathwaite sworn in, Cuban and Soviet forces expelled, and elections in December 1984. History.com says Reagan ordered the invasion to protect American nationals from the Marxist regime, that many troops used old tourist maps, and that United States and Jamaican forces reached nearly 7,600, with nearly 20 killed and over a hundred wounded, and over 60 Grenadian and Cuban dead. It names Coard’s government as the one that collapsed, and notes the Lebanon bombing that killed over 240 Americans days before.",
  mapNote: 'Grenada, the Caribbean island that United States forces invaded on 25 October 1983.',
  levels: {
    primary: {
      cause: "Grenada’s government had fallen into violent crisis. President Ronald Reagan said Americans on the island were in danger, and he treated that as a reason to send troops.",
      what: "On 25 October 1983 United States forces invaded Grenada, with soldiers from Caribbean countries alongside them. They overthrew the revolutionary government.",
      consequence: "The old rulers were removed. Cuban fighters on the island were killed or driven out, and a new administration took shape that Washington would accept.",
    },
    secondary: {
      cause: "A power struggle inside the People’s Revolutionary Government destroyed Maurice Bishop’s administration and left a military council in charge of the island. Reagan, citing danger to American nationals under the Marxist regime, ordered an invasion to secure them. Jamaica and other Caribbean states joined, so the landing was a coalition in name as well as a United States operation. Planning was hurried. Many of the units went ashore with old tourist maps rather than proper military charts.",
      what: "At dawn on 25 October 1983 American forces landed. The action was codenamed Operation Urgent Fury. Combat lasted days, not weeks. The island’s revolutionary troops and the Cuban soldiers with them were defeated, Austin’s council was removed, and the government they served was toppled. United States forces remained in occupation while the fighting died down. What began as a dawn assault ended as a change of regime.",
      consequence: "An interim administration replaced the revolutionary government. Nicholas Brathwaite later took office, and elections were held in December 1984. Cuban forces, and the Soviet link that had supported the old regime, were expelled. Grenada’s revolutionary period was closed not by a vote on 25 October but by foreign troops in the streets, kept there until a cabinet acceptable to Washington was in place.",
    },
    university: {
      cause: "Urgent Fury belongs to the late Cold War habit of treating a small state’s internal collapse as a strategic emergency. The public case was the safety of American citizens after a Marxist government fell into violence. The violence that mattered on the island was the overthrow and death of Bishop, the second prime minister of the revolutionary regime, and the installation of a military council under Austin. Those are not rival fairy tales. They are two layers of the same week: a revolution eating its own leadership, and a superpower reading that crisis as a threat to its nationals and to its position in the Caribbean. The Organisation of Eastern Caribbean States, with Jamaica and Barbados, supplied a regional flag beside the American one. Coalition politics made the invasion easier to defend. They did not make the decision any less Reagan’s.",
      what: "The execution showed haste as clearly as it showed overwhelming force. Troops landed at dawn on 25 October with maps that, in many cases, were tourist sheets, a fact that belongs in any serious account of the planning because it measures the gap between political order and military preparation. Fighting against the People’s Revolutionary Army and Cuban personnel was real and short. Within days the island was occupied, the council was gone, and the codename Urgent Fury had become an accomplished change of government. The invaders lost far fewer men than the Grenadian and Cuban defenders, a lopsided fight even where the printed heads are not identical. The operational outcome is not fuzzy. Resistance on the island was broken.",
      consequence: "The settlement was political engineering under occupation. Brathwaite’s installation and the elections of December 1984 restored a civilian order Washington would recognise, while Cuban and Soviet personnel were put off the island. Critics in the United States tied the timing to the barracks bombing in Lebanon, which had killed more than two hundred American service people only days earlier, and asked whether Grenada was a war of rescue or a demonstration that force still worked. That argument is about motive. It does not change the local result. A revolutionary government that had come to power by its own coup, and had then destroyed its own prime minister, was itself removed by foreign troops. The Cold War in the eastern Caribbean had been decided, for a time, by landing craft rather than by the island’s politics.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/United_States_invasion_of_Grenada",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/october-25/united-states-invades-grenada",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "A tiny isle’s rulers had just been toppled amid bloodshed.",
    what: "Big-country fighters landed because their people seemed unsafe.",
    consequence: "They stayed. The rulers they opposed were gone.",
  },
};

export const chile1973: EraEvent = {
  id: 'chile_1973',
  date: '1973-09-11',
  precision: 'day',
  title: 'Armed forces overthrow Allende',
  kind: 'rising',
  fronts: ['americas'],
  countries: ['Chile'],
  figures: ['augusto_pinochet', 'salvador_allende'],
  note: "History.com dates the coup to 11 September 1973, records Allende’s death after he refused an 11 a.m. ultimatum at La Moneda, and says Nixon was warned on 10 September. Wikipedia records the 8:30 a.m. declaration and control of Chile outside central Santiago by 9:00 a.m., quotes William Colby’s 16 September memorandum to Henry Kissinger, and cites Peter Winn on American complicity and the Pinochet regime. Neither History.com nor Wikipedia describes how Allende died.",
  mapNote: 'Santiago, where Chile’s armed forces attacked the presidential palace of La Moneda on 11 September 1973.',
  levels: {
    primary: {
      cause: "Salvador Allende, Chile’s elected president, had lost the loyalty of the armed forces, and they moved to bring his government down.",
      what: "On 11 September 1973 the army, navy and air force attacked La Moneda, the presidential palace in Santiago, where Allende had gathered his guard.",
      consequence: "Allende died during the coup, and military rule replaced his elected government.",
    },
    secondary: {
      cause: "Talk of a pronunciamiento was already open in Santiago. Plotters inside the services did not need a foreign hand to start the morning, though the CIA had been told and the warning reached President Nixon the day before.",
      what: "Allende reached the palace, rifle in hand, and was photographed checking its defences. Tanks and infantry surrounded La Moneda. He was ordered to give up by 11 a.m. or face air attack. He refused. Carabineros who had held the building left around nine.",
      consequence: "By mid-morning the services claimed control of Chile outside the city centre. The presidency ended in the palace. General Augusto Pinochet’s regime then settled into power and held it for years.",
    },
    university: {
      cause: "Since the inauguration, William Colby told Henry Kissinger on 16 September, United States policy had been maximum covert pressure to stop the Allende government consolidating. Historian Peter Winn judged the evidence of complicity extensive: covert money and contact with the political opposition, he argued, were crucial both to the armed forces’ decision and to the dictatorship’s later grip. A harder reading is that Chilean officers had already chosen rebellion, and that Washington’s role was knowledge plus prior pressure rather than the order that launched the tanks.",
      what: "At 8:30 the services declared that they held Chile and had deposed the president. Allende, already inside La Moneda, refused to resign. By nine the country outside central Santiago was in military hands. The plan to arrest him at his residence had failed because he had reached the palace. Tanks ringed the building, and an air-force deadline at eleven made it the last seat of the republic.",
      consequence: "Allende’s death in the building ended the constitutional presidency. Isolated factory resistance and scattered clashes, including in La Legua, did not reverse the takeover. What followed was not a brief junta but a regime, identified with Pinochet, that used the coup’s first day as the foundation of long military rule. The argument over American responsibility is an argument about conditions and timing, not about whether Chilean officers themselves struck the palace.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/1973_Chilean_coup_d%27%C3%A9tat",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/september-11/allende-dies-in-coup",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "The man who ran the land lost his own soldiers’ trust.",
    what: "They fired at the big house where he worked.",
    consequence: "He was killed inside that house. A stern officer became the new boss.",
  },
};

export const ronaldReagan: EraFigure = {
  id: 'ronald_reagan',
  name: 'Ronald Reagan',
  role: 'president',
  country: 'United States',
  allegiance: 'United States',
  note: 'One page says he ordered the invasion to protect American nationals. The other says he felt compelled to act for the medical students, and that his administration mounted the intervention. The life keeps the president, the day, and the invasion.',
  story: "The American chief held office during the landing on Grenada. That landing came on 25 October 1983.",
  bio: {
    primary: 'Ronald Reagan was president of the United States when its forces invaded Grenada on 25 October 1983.',
    secondary: 'Ronald Reagan is the American president named for the invasion of Grenada on 25 October 1983. One page says he ordered the forces in, citing danger to American nationals on the island. The other says he felt compelled to act because of medical students there, and that his administration mounted the intervention. The life keeps the president, the day, and the landing. It does not choose between an order and a wider administration.',
    university: 'Reagan’s part, as far as these pages walk together, is the presidency on the day United States forces went into Grenada. On 25 October 1983 the invasion took place. One narrative has him cite a threat to American nationals and order the troops to secure them. The other has him say he felt compelled to act for the students, and it shows him with Congress as the landing went ahead under his administration. The verb of command and the meeting are each told once. What remains is the president under whom the United States invaded Grenada that day.',
  },
  sources: [
    {
      url: 'https://www.history.com/this-day-in-history/october-25/united-states-invades-grenada',
      publisher: 'History.com',
    },
    {
      url: 'https://en.wikipedia.org/wiki/United_States_invasion_of_Grenada',
      publisher: 'Wikipedia',
    },
  ],
};

export const augustoPinochet: EraFigure = {
  id: 'augusto_pinochet',
  name: 'Augusto Pinochet',
  role: 'general',
  country: 'Chile',
  allegiance: 'Chile',
  note: 'One page calls him commander in chief and dictator, and it gives him seventeen years. The other says the junta he led assumed power. The life keeps the general at the head of the military government after the coup.',
  bio: {
    primary: 'General Augusto Pinochet took power in Chile after the armed forces overthrew President Salvador Allende on 11 September 1973.',
    secondary: 'Augusto Pinochet is the general both pages place at the head of Chile after the coup of 11 September 1973. One calls him commander in chief and says he became dictator when Allende died. The other says the military junta he led assumed power. The title of dictator and the length of his rule are not in both. This life keeps the general who led the military government that replaced Allende.',
    university: 'Pinochet’s role in the record these pages share is the general who headed Chile once the coup had succeeded. On 11 September 1973 the armed forces overthrew President Salvador Allende, who died in the palace. One narrative names Pinochet commander in chief and says he became dictator. The other says a junta government led by him assumed power and then closed ordinary politics. Arrests after the day are left aside, because only one narrative speaks of rounding people up. What remains is the general at the head of the military government born of that coup.',
  },
  sources: [
    {
      url: 'https://www.history.com/this-day-in-history/september-11/allende-dies-in-coup',
      publisher: 'History.com',
    },
    {
      url: 'https://en.wikipedia.org/wiki/1973_Chilean_coup_d%27%C3%A9tat',
      publisher: 'Wikipedia',
    },
  ],
};

export const salvadorAllende: EraFigure = {
  id: 'salvador_allende',
  name: 'Salvador Allende',
  role: 'president',
  country: 'Chile',
  allegiance: 'Chile',
  note: 'One page says he apparently shot himself. The other says the circumstances of his death are still disputed, though suicide is generally accepted. The life keeps the president who died in La Moneda during the coup.',
  bio: {
    primary: 'Salvador Allende was president of Chile on 11 September 1973, when he died in the palace as the armed forces took Santiago.',
    secondary: 'Salvador Allende is the Chilean president both pages name for the coup of 11 September 1973. He went to La Moneda, the presidential palace in Santiago, and he died there as the armed forces attacked. One page says he shot himself. The other says the manner is still disputed. This life keeps the president, the palace, and his death. It does not settle how he died.',
    university: 'Allende’s part, where the narratives agree, is the presidency that the September coup destroyed. On 11 September 1973 Chile’s armed forces attacked his government in Santiago. He was at La Moneda, and he died in the palace. One narrative has him take his own life as troops stormed the building. The other says he died there and that the circumstances remain disputed, even while suicide is widely accepted. The manner is told differently, so it stays out. What remains is the president who died in La Moneda when the armed forces took the capital.',
  },
  sources: [
    {
      url: 'https://www.history.com/this-day-in-history/september-11/allende-dies-in-coup',
      publisher: 'History.com',
    },
    {
      url: 'https://en.wikipedia.org/wiki/1973_Chilean_coup_d%27%C3%A9tat',
      publisher: 'Wikipedia',
    },
  ],
};

export const berlinWall1989: EraEvent = {
  id: 'berlin_wall_1989',
  date: '1989-11-09',
  precision: 'day',
  title: 'East Germany opens the Berlin Wall',
  kind: 'diplomacy',
  fronts: ['german_lands'],
  countries: ['East Germany'],
  figures: [],
  note: "History.com says East German officials opened the wall on 9 November 1989 and that celebrating Germans began to tear it down the following day. The Office of the Historian says that on 9 November thousands of jubilant Germans brought the wall down, and it records shoot-to-kill orders, George H. W. Bush and Brent Scowcroft watching television, and Soviet intervention in East Berlin in 1953, Hungary in 1956, and Czechoslovakia in 1968. The hour the concrete started to fall is not shared, so it stays out of the dated sentence.",
  mapNote: 'Berlin, where East Germany opened the Berlin Wall on 9 November 1989 and the border through the city ceased to be closed.',
  levels: {
    primary: {
      cause: "A concrete barrier ran through Berlin and kept people on the eastern side from crossing to the west.",
      what: "On 9 November 1989 East German officials opened the Berlin Wall and allowed travel from the east of the city.",
      consequence: "Crowds poured through the new gaps, and the barrier no longer sealed one half of Berlin from the other.",
    },
    secondary: {
      cause: "For two generations the wall stood for the Iron Curtain. Border guards had standing shoot-to-kill orders against anyone who tried to escape, so a closed frontier was normal life in the divided city.",
      what: "On 9 November 1989 the East German authorities announced that travel could pass from East Berlin to West Berlin. Thousands of jubilant Germans treated that night as the moment the barrier fell.",
      consequence: "President George H. W. Bush and Brent Scowcroft watched the pictures from the White House. By 1990 the old communist leaders were out, free elections had been held, and Germany was whole again.",
    },
    university: {
      cause: "The barrier had become the physical line of Europe’s division, and escape had long meant risking gunfire from East German guards. Soviet armour had crushed protests in East Berlin in 1953, in Hungary in 1956, and in Czechoslovakia in 1968, so a peaceful opening was not something observers could take for granted. Ronald Reagan’s 1987 call for Mikhail Gorbachev to tear the wall down had not, even then, predicted a collapse two years later.",
      what: "Crossings were authorised on 9 November 1989. Whether Berliners began ripping concrete that same night, or only on the morning after, is not settled: one chronology separates the official opening from demolition the next day, and another treats the night itself as the fall. The political fact they share is that the frontier through the city ceased to hold.",
      consequence: "The opening became the public symbol that the Cold War was ending. Within a year, former communist rulers across Eastern Europe had left office, elections were held, and the two German states were one country. In Washington the pictures were read as both a historic break and a warning that American policy now faced problems the wall had kept frozen.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/november-9/east-germany-opens-the-berlin-wall",
      publisher: "History.com",
    },
    {
      url: "https://history.state.gov/milestones/1989-1992/fall-of-communism",
      publisher: "Office of the Historian",
    },
  ],
  story: {
    cause: "A tall fence split a famous place into two halves.",
    what: "That night the guards stopped blocking the crossings.",
    consequence: "Families walked across. The fence stopped locking them apart.",
  },
};

export const tiananmen1989: EraEvent = {
  id: 'tiananmen_1989',
  date: '1989-06-04',
  precision: 'day',
  title: 'Troops attack protesters in Beijing',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['China'],
  figures: [],
  note: "History.com dates the assault to 4 June 1989 and cites reporters and diplomats for at least 300 dead, perhaps thousands, and as many as 10,000 arrests, after nearly a million people crowded central Beijing in May. Wikipedia dates the massacre to 3-4 June, after martial law on 20 May, and prints an official tally of 241, a Tiananmen Mothers list of 202, hospital records of 478, and an Amnesty International figure of up to 1,000. Those tolls are not the same figure. Hu Yaobang’s April death is the shared spark. No commander is named in both.",
  mapNote: 'Beijing, where Chinese troops advanced into the centre on 4 June 1989 and clashed with protesters at Tiananmen Square.',
  levels: {
    primary: {
      cause: "In spring 1989 huge crowds of students filled central Beijing and asked for a more open government.",
      what: "On 4 June soldiers moved against the demonstrators around Tiananmen Square, and some people fought the vehicles with stones.",
      consequence: "Many demonstrators died, large numbers were taken away, and governments abroad condemned the assault.",
    },
    secondary: {
      cause: "Hu Yaobang’s death in April turned mourning into weeks of marches. By May nearly a million people, most of them young, were camping in the capital, chanting that harsh party leaders should resign.",
      what: "Martial law dated from 20 May. Across 3 and 4 June, army units broke the sit-ins by force. Civilians burned trucks and stoned the columns on the roads into the square.",
      consequence: "Zhao Ziyang lost the general secretaryship. Deng Xiaoping raised Jiang Zemin. Mikhail Gorbachev said the bloodshed saddened him, and Washington edged toward punishment of Beijing. Editorials and members of Congress pressed for penalties.",
    },
    university: {
      cause: "The mobilisation followed Hu Yaobang’s death and drew on grievances the reform years had already made public: rising prices, graft, and favouritism inside the ruling party, plus calls for a freer press, freer speech, and freedom to associate. Marchers also placed their vigil inside a wider democratic wave. For nearly three weeks they held daily watches, while foreign cameras carried the scenes onto television in Europe and America. Clearing the centre was therefore a choice about party authority, not a sudden street brawl.",
      what: "The suppression is dated from the night of 3 June into 4 June, after martial law on 20 May. Armed columns met civilians who overturned and burned lorries. Where the killing was thickest remains disputed: diplomats on the spot described a savage strike at the square, while later syntheses stress fighting in the streets, especially toward the western suburbs. No general is named in both chronologies, so the action is an operation of the army and the security police.",
      consequence: "Fatality lists do not match. A party tally counted 241 dead, including soldiers and policemen. The Tiananmen Mothers named 202. Hospital records have been cited at 478, and Amnesty International allowed up to 1,000. Scene estimates ran from at least 300 to several thousand, with as many as 10,000 detained. Zhao Ziyang was dropped from the politburo. Arms embargoes and sanctions followed. The party stayed in power.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/june-4/tiananmen-square-massacre-takes-place",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/1989_Tiananmen_Square_protests_and_massacre",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Young people packed the heart of a huge capital. They asked for a freer life.",
    what: "Soldiers marched in and fought the crowd in the great plaza.",
    consequence: "Some died there. Many were dragged off by force.",
  },
};

export const dhaka1971: EraEvent = {
  id: 'dhaka_1971',
  date: '1971-12-16',
  precision: 'day',
  title: 'Pakistani forces surrender at Dhaka',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['India', 'Pakistan', 'Bangladesh'],
  figures: ['amir_niazi', 'jagjit_singh_aurora'],
  note: "Wikipedia dates the war 3–16 December 1971, names Operation Chengiz Khan, and estimates about 93,000 prisoners and civilian deaths between 300,000 and 3,000,000. Britannica dates the Dhaka surrender to 16 December and Yahya Khan’s western ceasefire to 17 December, and quotes Gary J. Bass on Indian arms, training and camps for Bengali guerrillas. The prisoner and death ranges are not repeated as settled totals.",
  mapNote: 'Dhaka, the capital of East Pakistan, where Pakistani forces surrendered on 16 December 1971.',
  levels: {
    primary: {
      cause: "India and Pakistan were at war, and the campaign in the east closed on the capital of East Pakistan.",
      what: "On 16 December 1971 Pakistani forces surrendered at Dhaka after Indian troops had encircled them.",
      consequence: "The surrender ended the war in the east, and Bangladesh became an independent country.",
    },
    secondary: {
      cause: "Bengali nationalists were already fighting Pakistani rule in the east. Pakistan answered with a crackdown, and then with preemptive air strikes on Indian air stations. Those strikes brought India in beside the Bengali forces, and the war spread to a western front as well.",
      what: "Indian columns moved fast on the ground and cut the eastern garrisons off from help. At sea the Indian Navy worked to stop military supplies and struck Pakistani ships in the Arabian Sea. The capital, Dhaka, fell thirteen days after the wider war began.",
      consequence: "The Eastern Command signed an instrument of surrender on 16 December. The next day President Yahya Khan agreed a ceasefire in the west. East Pakistan’s separation, as Bangladesh, changed the balance of power in South Asia.",
    },
    university: {
      cause: "Princeton historian Gary J. Bass, in The Blood Telegram, describes an Indian effort that armed, trained and camped Bengali guerrillas and gave them safe passage across a porous border. Pakistani authorities called the same help aggression and justified their crackdown as a defence against secession. The December campaign therefore sat on months of covert war, refugee pressure and a political refusal in Islamabad to accept the eastern election result.",
      what: "Once regular formations crossed, geography favoured the attacker: riverine East Pakistan could be isolated if the navy held the Bay of Bengal and the Arabian Sea, and if Indian corps closed the routes into Dhaka. The instrument signed in the capital ended organised Pakistani resistance in the east. Western front operations stopped the following day by Yahya Khan’s ceasefire, not by a matching surrender.",
      consequence: "Large numbers of prisoners were taken, soldiers foremost, with civilian relatives and Razakar collaborators among them. Civilians killed by the Pakistani army, allied militias and the Razakars are numbered very differently from study to study, so no single toll belongs in a settled narrative. The strategic result is firmer: India won decisively, Bangladesh was born, and the Simla talks of the next year had to reckon with that victory.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Indo-Pakistani_War_of_1971",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/1971-India-Pakistan-War",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Two neighbours’ soldiers had been clashing for a fortnight.",
    what: "One side’s men raised their hands in a riverside city.",
    consequence: "A brand-new land was born that same day.",
  },
};

export const amirNiazi: EraFigure = {
  id: 'amir_niazi',
  name: 'Amir Abdullah Khan Niazi',
  role: 'general',
  country: 'Pakistan',
  allegiance: 'Pakistan',
  note: 'One page shows him signing the instrument of surrender in Dacca. The other names him as the Pakistani general who signed the papers that ended the war. His exact command title is not worded the same way in both, so the life keeps the general and the signature at Dhaka.',
  bio: {
    primary: 'Amir Abdullah Khan Niazi was the Pakistani general who signed the surrender at Dhaka on 16 December 1971.',
    secondary: 'Amir Abdullah Khan Niazi is the Pakistani general both pages name at the surrender in Dhaka on 16 December 1971. Pakistani forces in East Pakistan gave up that day. One page shows him signing the instrument of surrender in the capital. The other says he signed the papers that ended the war between the two countries. This life keeps the general and the signature. It does not add a rank that only one page spells out.',
    university: 'Niazi’s part, as far as these narratives walk together, is the Pakistani general at the capitulation in Dhaka. On 16 December 1971 the forces in the east surrendered and the capital was taken. One narrative shows him signing the instrument in the city, with an Indian general present. The other names him as the Pakistani officer who signed the papers that closed the war and opened the way to a new state. A staff title and a racecourse appear once each, so they stay out. What remains is the general who signed the surrender at Dhaka.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Indo-Pakistani_War_of_1971', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/1971-India-Pakistan-War', publisher: 'Britannica' },
  ],
};

export const jagjitSinghAurora: EraFigure = {
  id: 'jagjit_singh_aurora',
  name: 'Jagjit Singh Aurora',
  role: 'general',
  country: 'India',
  allegiance: 'India',
  note: 'One page calls him chief of staff and says he signed the papers. The other calls him general officer commanding-in-chief of Eastern Command, says he led the thrust into East Pakistan, and places him at the signing rather than as the man who signed. The life keeps the Indian general named at the Dhaka surrender, and it leaves the office and the signature unsettled.',
  bio: {
    primary: 'Jagjit Singh Aurora was the Indian general named when Pakistani forces surrendered at Dhaka on 16 December 1971.',
    secondary: 'Jagjit Singh Aurora is the Indian general both pages place at the surrender in Dhaka on 16 December 1971. One page shows him signing the papers beside the Pakistani commander. The other shows the surrender signed in his presence and calls him the officer who led the Indian thrust into East Pakistan. The signature, the thrust, and a staff title are not all in both. This life keeps the Indian general at the Dhaka surrender.',
    university: 'Aurora’s role, where the two narratives will stand together, is the Indian general attached to the capitulation at Dhaka. On 16 December 1971 Pakistani forces in the east surrendered. One narrative puts his name on the papers that ended the war, and it gives him a staff appointment the other narrative never uses. The other narrative has him command the eastern thrust and stand by while the Pakistani commander signed. Appointment, command of the thrust, and the question of his own signature are each told once. What remains is the Indian general named at Dhaka when the surrender was made.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Indo-Pakistani_War_of_1971', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/1971-India-Pakistan-War', publisher: 'Britannica' },
  ],
};

export const desertStorm1991: EraEvent = {
  id: 'desert_storm_1991',
  date: '1991-01',
  precision: 'month',
  title: 'Coalition aircraft strike Baghdad',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'Iraq'],
  figures: [],
  note: "History.com heads the opening 16 January 1991, describes aircraft from Saudi Arabia and carriers pounding Baghdad, and dates the ground offensive to 24 February and George H. W. Bush’s cease-fire to 28 February. Wikipedia dates the bombardment to 17 January, after a 15 January deadline, and continues it for five weeks, with marines crossing into Kuwait on 24 February toward an end dated 28 February 1991. The opening night is not the same calendar day in the two chronologies. A figure of 42 countries appears only in Wikipedia.",
  mapNote: 'Baghdad, where coalition aircraft struck targets when the air offensive against Iraq opened in January 1991.',
  levels: {
    primary: {
      cause: "Iraq had held Kuwait since August 1990, and a United Nations deadline to leave had run out.",
      what: "In January 1991 aircraft of a United States-led coalition bombed Iraq, and Baghdad was among the cities they hit.",
      consequence: "A ground attack opened on 24 February, Kuwait was freed, and a cease-fire followed on 28 February.",
    },
    secondary: {
      cause: "On 29 November 1990 the Security Council had told member states they could use all necessary means if Iraqi units were not gone by 15 January 1991. The coalition that formed was the widest military alliance since the Second World War.",
      what: "Fighters left Saudi Arabia and American and British carriers in the Gulf. Through the evening they struck targets in and around Baghdad, and the White House announced the offensive under the name Operation Desert Storm. The bombing of Iraq and occupied Kuwait ran for five weeks.",
      consequence: "On 24 February 1991 marines crossed into Kuwait toward Kuwait City, overrunning thin trench lines. Most Iraqi soldiers soon gave up. President George H. W. Bush declared a cease-fire on 28 February, and Iraq promised to accept later peace terms.",
    },
    university: {
      cause: "The legal hinge was the 15 January 1991 ultimatum. Calendars of the first bombs do not agree. One chronology is headed 16 January and times the first launches at 4:30 p.m. Eastern time. Another dates the aerial and naval bombardment to 17 January, two days after the deadline. The shared fact is a January air campaign, not a single clock time. Israel was pressed to stay out even when missiles flew.",
      what: "Night television from Baghdad showed strikes around the capital as the offensive opened. Bombing of Iraq and of occupied Kuwait continued for five weeks, at sea as well as in the air. Sortie totals above a thousand, and the exact count of allied states, variously put in the forties, are not a single agreed figure. Iraqi air defences still shot down American aircraft. The pattern of the evening was saturation of command posts, airfields, and the capital’s ministry district, watched live by satellite.",
      consequence: "The ground phase began on 24 February. Marine divisions and a light armoured battalion met mines and wire, then thin resistance and mass surrenders. Kuwait was clear in less than four days. Bush announced the cease-fire on 28 February. American deaths in the whole war are given as 125, with 21 missing. A second Iraq war, opened in March 2003, is a later story.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Gulf_War",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/january-17/the-persian-gulf-war-begins",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "The occupiers ignored a final warning to go.",
    what: "Bombers hit the capital and several other towns.",
    consequence: "Fighters then rolled forward. The stolen land was freed. The shooting stopped.",
  },
};

export const panama1989: EraEvent = {
  id: 'panama_1989',
  date: '1989-12-20',
  precision: 'day',
  title: 'United States invades Panama',
  kind: 'invasion',
  fronts: ['americas'],
  countries: ['United States', 'Panama'],
  figures: ['manuel_noriega'],
  note: "History.com states that on 20 December 1989 the United States invaded to overthrow Manuel Noriega, who had been indicted on drug trafficking charges. Wikipedia dates the operation from 20 December 1989 to 31 January 1990, calls the result an American victory, and says the aim was to depose Noriega, wanted for racketeering and drug trafficking. Its infobox lists George H. W. Bush and Guillermo Endara, and strengths of 27,000 and 16,000. Those strengths and the civilian tolls are not in the History.com entry.",
  mapNote: 'Panama City, where Manuel Noriega sought refuge after the invasion of 20 December 1989 and surrendered on 3 January 1990.',
  levels: {
    primary: {
      cause: "General Manuel Noriega ruled Panama and was wanted in the United States on drug trafficking charges.",
      what: "On 20 December 1989 American forces invaded Panama in an attempt to overthrow him.",
      consequence: "The campaign is recorded as an American victory, and Noriega was no longer the country’s de facto ruler.",
    },
    secondary: {
      cause: "Washington accused the dictator of racketeering and drug trafficking, of suppressing democracy, and of putting American nationals in danger. The drug indictment was already public in American courts. Removing him was the stated purpose of the operation.",
      what: "The landings opened on 20 December 1989 and the fighting is dated through to 31 January 1990. Marines and other units struck airfields, the capital’s neighbourhoods, and military posts across the isthmus.",
      consequence: "Noriega is marked as having surrendered. George H. W. Bush led the American side. Guillermo Endara is listed among the Panamanian politicians aligned with the intervention, and the outcome is given as an American victory.",
    },
    university: {
      cause: "The operation sits in the first winter after the Cold War and is also filed under the drug conflict. Noriega was the de facto ruler, not a civilian president with a clean mandate, and American prosecutors already wanted him for racketeering and trafficking. The indictment, and the charge that he endangered United States nationals, sit beside the military aim of deposing him. Those legal and political claims, rather than a border quarrel, are what the opening day rests on.",
      what: "H-hour is 20 December 1989. The action is carried through to 31 January 1990 and called an American victory, with strikes named at Tocumen, Rio Hato, Paitilla, Fort Amador, and Panama City. Published strengths, about 27,000 against 16,000, and civilian death counts from military figures through Americas Watch, the United Nations, and local human-rights estimates, belong to the longer record. A brief popular paragraph stops at the indictment and the aim of overthrow.",
      consequence: "Noriega’s surrender ended his personal rule. Guillermo Endara was installed with the American political command. Casualty arguments continued after the shooting stopped, because compilers did not agree how many Panamanian civilians had died. Published civilian ranges run from the low hundreds into the thousands. The invasion therefore closed one dictatorship and opened a dispute about the human cost.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/United_States_invasion_of_Panama",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/december-20/the-u-s-invades-panama",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "A strongman ran the land. A bigger country wanted him gone over drugs.",
    what: "Soldiers burst in near the year’s end and crushed his guards.",
    consequence: "He hid, then gave up in the new year. Another man became leader.",
  },
};

export const hongKong1997: EraEvent = {
  id: 'hong_kong_1997',
  date: '1997-07-01',
  precision: 'day',
  title: 'Hong Kong returns to China',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['United Kingdom', 'China'],
  figures: [],
  note: "History.com says that at midnight on 1 July 1997 Hong Kong reverted to Chinese rule at a ceremony with Tony Blair, Prince Charles, and Jiang Zemin, and that in September 1984 Britain and China agreed the turnover in exchange for preserving Hong Kong’s capitalist system. Wikipedia dates the handover to 1 July 1997 at 00:00 Hong Kong time, lists those same principals plus Chris Patten, Tung Chee-hwa, and Li Peng, and traces British control to the treaties of 1842, 1860, and the 1898 lease until 1997. The September 1984 dating is in the History.com entry.",
  mapNote: 'Hong Kong, transferred from British rule to China at midnight on 1 July 1997.',
  levels: {
    primary: {
      cause: "Britain had held Hong Kong under treaties with China, and a ninety-nine-year lease of the New Territories was due to end in 1997.",
      what: "At midnight on 1 July 1997 a ceremony transferred Hong Kong from British rule to China.",
      consequence: "British administration ended that night, and Hong Kong became a territory of China.",
    },
    secondary: {
      cause: "Three agreements built the colony: Hong Kong Island in 1842, Kowloon in 1860, and in 1898 a ninety-nine-year lease of the New Territories that ran out in 1997. London and Beijing had already accepted that the handover would come when the lease ended.",
      what: "At midnight, 00:00 Hong Kong time on 1 July 1997, sovereignty passed. Tony Blair, Charles, Prince of Wales, and Jiang Zemin attended, with Chris Patten and Tung Chee-hwa also named among the principals.",
      consequence: "The Union flag came down and Chinese rule began. A pledge to keep Hong Kong’s capitalist system was the political price recorded for the transfer, and the territory did not become an ordinary mainland province overnight.",
    },
    university: {
      cause: "The legal root is unequal treaties after the Opium Wars: Nanking in 1842 ceded the island in perpetuity, the 1860 Peking convention added Kowloon and Stonecutters Island, and the 1898 extension leased the New Territories and outlying islands until 1997. Because the leased land had been built into the same city as the ceded island, keeping only the perpetual cessions was never a practical British option. Negotiations in the 1980s therefore dealt with the whole territory.",
      what: "The ceremony is timed to midnight on 1 July 1997, or 00:00 Hong Kong time. Participants named across the records include Blair, the Prince of Wales, and Jiang Zemin. The fuller list adds Li Peng, Tung Chee-hwa, and the last governor, Chris Patten. A formal British-Chinese agreement is dated to September 1984, exchanging the 1997 turnover for a Chinese pledge to preserve the capitalist system. That September dating is not repeated in every chronicle of the night itself.",
      consequence: "Decolonisation in this case was a transfer to a neighbouring great power, not independence. The capitalist pledge, and the later formula of one country with two systems, was meant to reassure business and residents for a long transition. What the night itself changed is simpler and shared: British administration ended, and Hong Kong was thereafter under Chinese sovereignty.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Handover_of_Hong_Kong",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.history.com/this-day-in-history/july-1/hong-kong-returned-to-china",
      publisher: "History.com",
    },
  ],
  story: {
    cause: "Outsiders had governed the harbour city. Both capitals promised it would change hands.",
    what: "At the middle of darkness a solemn rite gave the city over.",
    consequence: "Outside control finished before morning. The city belonged to the other country.",
  },
};

export const manuelNoriega: EraFigure = {
  id: 'manuel_noriega',
  name: 'Manuel Noriega',
  role: 'general',
  country: 'Panama',
  allegiance: 'Panama',
  note: 'One page calls him a military dictator indicted for drug trafficking. The other calls him the de facto ruler, wanted for racketeering and drug trafficking. Florida juries, a CIA payroll, and a later prison term are each printed once, so the life keeps the ruler, the invasion of 20 December 1989, and the surrender of 3 January 1990.',
  bio: {
    primary: 'Manuel Noriega was Panama’s military ruler when United States forces invaded on 20 December 1989 to overthrow him. He surrendered on 3 January 1990.',
    secondary: 'Manuel Noriega is the Panamanian general both pages name as the man the December invasion came to remove. On 20 December 1989 United States troops entered Panama and his forces were beaten. He took shelter in Panama City and gave himself up on 3 January 1990. One page calls him a military dictator indicted for drug trafficking. The other calls him the de facto ruler, wanted on racketeering and drug charges. The charges are not worded alike. This life keeps the ruler, the invasion, and the surrender.',
    university: 'Noriega’s part, where these narratives will stand together, is the rule of Panama at the moment the United States struck, not the intelligence career that came before or the prison years that followed. On 20 December 1989 American forces invaded to depose him. His armed forces were defeated. He avoided capture, sought refuge in Panama City, and surrendered on 3 January 1990. One narrative calls him a dictator long ago on an American payroll and later indicted in Florida. The other calls him a de facto ruler wanted for racketeering and drugs, and it alone follows him into a courtroom sentence. Payroll, Florida, racketeering, and the sentence are each told once. What remains is the general who held Panama until the invasion, and who surrendered in its capital in January 1990.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/United_States_invasion_of_Panama', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/december-20/the-u-s-invades-panama', publisher: 'History.com' },
  ],
};

export const iaDrang1965: EraEvent = {
  id: 'ia_drang_1965',
  date: '1965-11-14',
  precision: 'day',
  title: 'Americans fight in the Ia Drang Valley',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'North Vietnam'],
  figures: ['harold_moore'],
  note: "History.com dates the landing to the morning of 14 November 1965, names the 33rd and 66th Regiments, and gives the Albany column as 500 men with 150 killed and 84 fit for immediate duty. Wikipedia dates the battle 14–18 November at the Chu Pong–Ia Drang complex and names Moore, McDade, Knowles, Brown and Nguyễn Hữu An, without those Albany totals. Cash, Albright and Sandstrum, and Coleman, are the studies cited for the fight and for helicopter warfare.",
  mapNote: 'The Ia Drang Valley in Vietnam’s Central Highlands, where United States and North Vietnamese troops fought from 14 November 1965.',
  levels: {
    primary: {
      cause: "American airmobile infantry and North Vietnamese regulars had not yet met in a large battle, and the Central Highlands became the place where they did.",
      what: "On 14 November 1965 Harold Moore’s cavalry battalion landed by helicopter at Landing Zone X-Ray near the Chu Pong hills and was attacked by the 33rd Regiment.",
      consequence: "The clash ran through the night, and the 66th Regiment joined the attack the next morning.",
    },
    secondary: {
      cause: "Hanoi kept main-force units in the Ia Drang Valley beneath that massif, while Saigon’s ally had just brought the 1st Cavalry Division (Airmobile) into the same upland campaign. A meeting engagement was waiting once a battalion went hunting the base area.",
      what: "Lt. Col. Moore took 1st Battalion, 7th Cavalry, of the 3rd Brigade, into the valley by air. Around noon the northern 33rd struck the soldiers on the ground. Nearby guns and strike aircraft supported them. Fighting continued all day. At dawn the 66th added its weight against the same battalion.",
      consequence: "Officers in Saigon declared the valley action a great victory. It was the first large meeting of United States troops with northern regulars prepared to stand and accept serious loss, even inside a helicopter war.",
    },
    university: {
      cause: "Road movement through the highlands was slow and exposed, so planners used rotary-wing insertion to leap that constraint. The chosen clearing sat inside reach of a regiment already deployed under the massif. John A. Cash, John Albright and Allan Sandstrum later treated the action as one of seven firefights that showed how airmobile tactics behaved once shot at. J. D. Coleman’s Pleiku study called the same season the dawn of helicopter warfare in Vietnam.",
      what: "The 1st Cavalry Division’s forward command, with Richard T. Knowles and Thomas W. Brown over the brigade, put Moore’s rifle companies onto the landing ground while two batteries of the 21st Artillery, twenty-four howitzers among them, fired in support. Nguyễn Hữu An’s B3 Front headquarters directed the northern side. After the first day, battalions of the 66th, including formations under Phạm Công Cửu, pressed the same perimeter.",
      consequence: "Historians still argue whether a tactical success at the clearing outweighed the political lesson Hanoi drew: American firepower could be met in a pitched fight if the attacker accepted heavy casualties. Shelby Stanton’s order-of-battle work fixes the American side as battalions of the 7th and 5th Cavalry. McDade’s column, ambushed while moving overland, suffered a grievous loss in the same week.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/november-14/major-battle-erupts-in-the-ia-drang-valley",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Battle_of_Ia_Drang",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Jungle fighters and faraway soldiers had never clashed in a big fight.",
    what: "Whirling aircraft dropped one group into a clearing. Guns roared there.",
    consequence: "The loud shooting continued later at another clearing.",
  },
};

export const haroldMoore: EraFigure = {
  id: 'harold_moore',
  name: 'Harold G. Moore',
  role: 'colonel',
  country: 'United States',
  allegiance: 'United States',
  note: 'Both pages name him Harold G. Moore and Hal Moore, a lieutenant colonel commanding the 1st Battalion, 7th Cavalry, on 14 November 1965. One page also calls him a retired lieutenant general beside a later book. That later rank is not used above.',
  bio: {
    primary: 'Harold G. Moore commanded the 1st Battalion, 7th Cavalry, when it landed in the Ia Drang Valley on 14 November 1965 and fought North Vietnamese troops there.',
    secondary: 'Harold G. Moore is the lieutenant colonel both pages name at the Ia Drang. On 14 November 1965 he took the 1st Battalion of the 7th Cavalry into the valley by helicopter, and the men landed at Landing Zone X-Ray. Both pages use Harold G. Moore and also the shorter name Hal Moore. A later rank of lieutenant general is printed once, beside a book, so this life keeps the colonel who led that battalion on the morning of the landing.',
    university: 'Moore’s part, where these narratives will stand together, is command of one cavalry battalion at the opening of the valley battle, not a career before it or a book written long after. On 14 November 1965 the 1st Battalion, 7th Cavalry, under Harold G. Moore, came in by helicopter and fought. One narrative has his soldiers hold through repeated assaults with guns and aircraft helping. The other has them surrounded by a larger force and still on the clearing for three days. Aircraft, the surround, and those three days are each told once. What remains is the officer who brought that battalion to the Ia Drang and kept it in the fight.',
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/november-14/major-battle-erupts-in-the-ia-drang-valley', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Ia_Drang', publisher: 'Wikipedia' },
  ],
};

export const abbottabad2011: EraEvent = {
  id: 'abbottabad_2011',
  date: '2011-05-02',
  precision: 'day',
  title: 'United States forces kill Osama bin Laden',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'Pakistan'],
  figures: ['osama_bin_laden'],
  note: "History.com says that on 2 May 2011 United States forces killed Osama bin Laden, mastermind of the September 2001 attacks, in a raid on his compound in Abbottabad, and it describes 23 Navy SEALs, a helicopter crash-landing, and five people killed in about forty minutes. Wikipedia names Operation Neptune Spear, SEAL Team Six, the date 2 May 2011, and Abbottabad, and it lists others killed in the house. The strength, the crash, and the codename are not all in both.",
  mapNote: 'Abbottabad, the Pakistani city where United States forces killed Osama bin Laden on 2 May 2011.',
  levels: {
    primary: {
      cause: "Osama bin Laden had directed the attacks of 11 September 2001, and the United States had hunted him for nearly a decade.",
      what: "On 2 May 2011 American forces raided a compound in Abbottabad and killed him there.",
      consequence: "Bin Laden was dead, and the house in Abbottabad was no longer his refuge.",
    },
    secondary: {
      cause: "The 54-year-old leader of al-Qaeda had been the target of a worldwide manhunt since the New York and Washington attacks. He was living in a compound in Abbottabad, north of Islamabad, not in a remote camp.",
      what: "The raid was Operation Neptune Spear. SEAL Team Six shot and killed him at the house called the Waziristan Haveli. Navy SEALs arrived by helicopter in the middle of the night.",
      consequence: "The manhunt ended with his death shortly before 1:00 a.m. Pakistan time. Barack Obama is listed among the American commanders who authorised the mission. No American was reported injured in the assault.",
    },
    university: {
      cause: "Abbottabad was a garrison and tourist town in Khyber Pakhtunkhwa, which made the hideout a political shock as well as a tactical find: the most wanted figure of the September attacks had been living inside Pakistan, near a military centre, rather than across the Afghan border. The motive recorded for the raid is retaliation for 2001. A decade of searches, including arguments about how much Pakistani officials knew, sits behind the helicopters.",
      what: "Operation Neptune Spear is dated to 2 May 2011 and names SEAL Team Six, the Special Activities staff, and the 160th aviation regiment. Barack Obama and Robert Gates stand at the head of the command list. A closer report gives about 1 a.m. local time, 23 SEALs, two Black Hawks, a crash-landing with no one hurt, and a fight of about forty minutes in which five people died, including bin Laden and an adult son. Those counts belong to that report rather than to a second identical table.",
      consequence: "The outcome stated in common is his death and the end of the manhunt. The dead in the compound are listed as Khalid bin Laden, Abu Ahmed al-Kuwaiti, Abrar, and Bushra. Burial at sea, the later demolition of the house, and conspiracy claims sit outside the sentences used here. The raid closed the search that September 2001 had opened, without ending the wider war.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/this-day-in-history/may-2/osama-bin-laden-killed-by-u-s-forces",
      publisher: "History.com",
    },
    {
      url: "https://en.wikipedia.org/wiki/Killing_of_Osama_bin_Laden",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A hunted man had ordered a dreadful strike. Searchers kept looking.",
    what: "Searchers burst into a walled home and the hunted man died.",
    consequence: "He did not live on. That home was not a hiding place.",
  },
};

export const mazarKabul2001: EraEvent = {
  id: 'mazar_kabul_2001',
  date: '2001-11-13',
  precision: 'day',
  title: 'Mazar-e-Sharif and Kabul fall',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Afghanistan', 'United States'],
  figures: [],
  note: "History.com dates Mazar-e-Sharif to 9 November 2001 and Kabul to 13 November, after airstrikes and Northern Alliance ground attacks, and it mentions special forces at Kandahar in October and Tora Bora in December. The Council on Foreign Relations adds Abdul Rashid Dostum at Mazar-e-Sharif and the falls of Taloqan, Bamiyan, Herat, and Jalalabad between 11 and 14 November. Those intermediate towns are not in the History.com timeline, so they are not drawn as one shared march.",
  mapNote: 'Mazar-e-Sharif, taken on 9 November 2001, and Kabul, which fell on 13 November, in that order.',
  levels: {
    primary: {
      cause: "After the September attacks, American force and the Afghan Northern Alliance moved against the Taliban.",
      what: "On 9 November 2001 the Northern Alliance captured Mazar-e-Sharif, and on 13 November Kabul fell.",
      consequence: "The Taliban lost their hold on the capital within a week of losing the northern stronghold.",
    },
    secondary: {
      cause: "Airstrikes by the United States and Britain had opened on 7 October against Taliban and al-Qaeda camps. Ground raids by special forces hit Kandahar in the middle of that month, while northern Afghan allies gathered for a larger push.",
      what: "On 9 November the Northern Alliance took Mazar-e-Sharif. On 13 November Kabul fell to American air power and Northern Alliance ground attacks. Abdul Rashid Dostum’s men are named at the northern city.",
      consequence: "Over the next days further Taliban towns gave way, and in December fighting moved to the cave complex at Tora Bora. The capital’s fall broke the regime’s claim to rule the country, even though the war did not end that week.",
    },
    university: {
      cause: "The Taliban had given al-Qaeda sanctuary after the movement emerged from Afghanistan’s post-Soviet civil war, and United Nations sanctions had already linked the two. The September attacks turned that sanctuary into a war aim. Bombing from 7 October, words from Osama bin Laden the same day, and the insertion of special forces were the opening. Northern Alliance fighters, not a large American army, were the ground instrument around the cities.",
      what: "Mazar-e-Sharif fell on 9 November 2001 and Kabul on 13 November. Forces loyal to Dostum are credited with the northern victory. A fuller week then lists Taloqan and Bamiyan on 11 November, Herat on 12 November, Kabul on 13 November, and Jalalabad on 14 November. A shorter timetable jumps from Mazar-e-Sharif to Kabul without those four towns. Because the intermediate places are not shared, no single marching line is drawn through them.",
      consequence: "The regime unravelled in days, which is why November 2001 is remembered as the Taliban’s retreat rather than as one pitched battle. Resolution 1378 on 14 November asked the United Nations to take a central role in a transitional administration. Bonn followed in December, and Hamid Karzai emerged as the interim figure. Tora Bora, in the White Mountains that same December, showed that losing the cities was not the same as capturing the al-Qaeda leadership.",
    },
  },
  sources: [
    {
      url: "https://www.history.com/articles/war-on-terror-timeline",
      publisher: "History.com",
    },
    {
      url: "https://www.cfr.org/articles/us-war-afghanistan",
      publisher: "Council on Foreign Relations",
    },
  ],
  story: {
    cause: "Following a terrible strike, outside soldiers and local allies advanced.",
    what: "Allies took a big city. The chief city followed a few days later.",
    consequence: "Those rulers dropped both places quickly. Their grip on the chief city snapped.",
  },
};

export const srebrenica1995: EraEvent = {
  id: 'srebrenica_1995',
  date: '1995-07-11',
  precision: 'day',
  title: 'Bosnian Serb forces take Srebrenica',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Bosnia and Herzegovina'],
  figures: ['ratko_mladic'],
  note: "Britannica calls the Srebrenica genocide the killing of more than 8,000 Bosniak boys and men by Bosnian Serb forces in July 1995, and it names Radovan Karadzic beside the campaign to annex eastern Bosnia. Wikipedia dates the offensive from 6 July 1995, describes Dutch United Nations posts falling, lists 8,372 men and boys killed and 25,000 to 30,000 people transferred, and records Kofi Annan’s words and the later choice of 11 July as a day of remembrance. The single morning of the capture is firm in the Wikipedia section heading and not in Britannica’s summary sentence.",
  mapNote: 'Srebrenica, the eastern Bosnian town Ratko Mladić’s forces entered on 11 July 1995.',
  levels: {
    primary: {
      cause: "Bosnian Serb forces had been closing on Srebrenica, a town they wanted inside a larger Serb territory.",
      what: "In July 1995 those forces took the town after an offensive that opened in the first week of the month.",
      consequence: "More than 8,000 Bosniak men and boys were killed, and many other civilians were driven out.",
    },
    secondary: {
      cause: "From 1992 the same army had tried to hold a block of eastern Bosnia for annexation to Serbia. Expelling Bosniaks who opposed that plan was part of the design. Radovan Karadzic was the political figure attached to the project.",
      what: "The assault began in earnest on 6 July 1995. Observation posts of the United Nations Protection Force fell in the south of the enclave. Dutch soldiers pulled back or were taken prisoner as the Bosnian Serb advance entered the town.",
      consequence: "The killing of the men and boys is counted at 8,372 names on one list and as more than 8,000 on another. Women and children in the tens of thousands were abused and forced out. Kofi Annan later called it the worst crime on European soil since the Second World War.",
    },
    university: {
      cause: "Srebrenica sat in a demographic map the pre-war republic already knew: a large Muslim Bosniak population, a strong Orthodox Serb minority, and a smaller Catholic Croat share. From 1992, Bosnian Serb strategy treated the Drina valley as territory to be cleared for a greater Serbian state joined to the rump Yugoslavia of Serbia and Montenegro. The United Nations had called the town a protected place, but the gun line around it was never broken before July 1995. That gap between a promise of safety and a thin peacekeeping garrison is the setting of the crime.",
      what: "The serious attack opened on 6 July, with about 2,000 soldiers of the Army of Republika Srpska who did not expect an easy win, and the takeover is framed as the period 6 to 11 July. Dutch posts surrendered or withdrew. A general summary states the genocide as the killing of more than 8,000 Bosniak boys and men in July 1995, the worst mass murder in Europe since the Second World War, without pinning the capture to one morning. The town’s fall and the executions belong to the same July operation.",
      consequence: "Victim lists diverge in detail and agree in scale: 8,372 men and boys on one compilation, more than 8,000 on another, with 25,000 to 30,000 women and children cited as expelled. In 2005 Annan described a terrible crime, the worst on European soil since 1945, and in 2024 the United Nations marked 11 July as an annual day of reflection. Courts later tried senior officers. Denial and arguments over the name genocide have continued, but the mass killing itself stands beyond ordinary combat loss.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Srebrenica_massacre",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Srebrenica-genocide",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Gunners closed in on a place called protected.",
    what: "Their chief walked in beside his armed soldiers.",
    consequence: "Thousands of fathers and sons were murdered. The rest were pushed away.",
  },
};

export const ratkoMladic: EraFigure = {
  id: 'ratko_mladic',
  name: 'Ratko Mladić',
  role: 'general',
  country: 'Bosnia and Herzegovina',
  allegiance: 'Bosnian Serb forces',
  note: 'One page calls him the Bosnian Serb military leader and records a filmed remark as he walked through Srebrenica. The other calls him a general and names officers who walked with him. The remark and those officers are not used above.',
  bio: {
    primary: 'Ratko Mladić commanded the Bosnian Serb forces that entered Srebrenica on 11 July 1995, and the killing of Bosniak men and boys followed.',
    secondary: 'Ratko Mladić is the Bosnian Serb commander both pages place in Srebrenica on 11 July 1995. One calls him the military leader and has him walk through the town that day. The other calls him a general and has him walk streets the residents had already left. A filmed remark, and the officers who walked with him, are each printed once. This life keeps the commander, the town, and the day he entered it.',
    university: 'Mladić’s part, where these narratives will stand together, is command at the fall of Srebrenica, not a courtroom years later. On 11 July 1995 he was in the town at the head of the Bosnian Serb force. One narrative has him move through it before a camera. The other has the walk take place in streets already emptied, with other generals beside him. Cameras, those generals, and any later sentence are each told once. What remains is the commander who entered Srebrenica that day, as the killing of Bosniak men and boys began.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Srebrenica_massacre', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Srebrenica-genocide', publisher: 'Britannica' },
  ],
};

export const fallujah2004: EraEvent = {
  id: 'fallujah_2004',
  date: '2004-11-07',
  precision: 'day',
  title: 'Coalition forces assault Fallujah',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'Iraq', 'United Kingdom'],
  figures: [],
  note: "Britannica dates the Second Battle of Fallujah from 7 November 2004 to 23 December 2004, names the United States, Iraq, and the United Kingdom, and calls the operations Al-Fajr and Phantom Fury. It reports some 110 coalition dead, some 600 wounded, some 3,000 insurgents killed or captured, and civilian deaths in the thousands. Wikipedia records a coalition victory, the same belligerents, and the name Phantom Fury. The casualty lines are not identical, so no single toll is used above.",
  mapNote: 'Fallujah, the Iraqi city a United States-led force set out to retake on 7 November 2004.',
  levels: {
    primary: {
      cause: "Insurgents held Fallujah after fighting there in the spring of 2004, and the coalition set out to retake the city.",
      what: "On 7 November 2004 American, Iraqi, and British forces opened an assault on Fallujah.",
      consequence: "The operation ran until 23 December 2004, and the coalition defeated the insurgents inside the city.",
    },
    secondary: {
      cause: "Fallujah, in Anbar, had become a base for al-Qaeda in Iraq and other armed groups after the spring battle. Retaking it was the largest urban fight of the Iraq war for the marines.",
      what: "The assault carried two public names, Operation Phantom Fury and Operation Al-Fajr. It began on 7 November 2004. American units, Iraqi interim forces, and British troops went into the city together.",
      consequence: "Fighting lasted until 23 December. The coalition claimed victory. Much of the city was ruined, including mosques where fighters had stored weapons, and the battle left the heaviest American losses of the war since Vietnam.",
    },
    university: {
      cause: "The second Fallujah battle was the coalition’s answer to a city that had slipped from its control after the incomplete spring operation. Insurgent banners in the order of battle include al-Qaeda in Iraq, the Islamic Army, Ansar al-Sunna, and the 1920 Revolution Brigades. That mix mattered: the defence was not a remnant of Saddam Hussein’s army but a new insurgent coalition inside a Sunni city. Clearing it was expected to break a sanctuary, not merely to win a single neighbourhood.",
      what: "The campaign is dated from 7 November 2004 to 23 December 2004 and names the United States, Iraq, and the United Kingdom. Phantom Fury and Al-Fajr, meaning New Dawn, are the operation titles. Published losses include about 110 coalition personnel killed and about 600 wounded, some 3,000 insurgents killed or captured, and civilian deaths estimated in the thousands. A strength near 12,000, and a prior flight of hundreds of thousands of civilians, appear in other tellings and are not the figures fixed here.",
      consequence: "The result is a coalition victory, bought with ruin. By the end of 2004 more than 40 percent of Fallujah lay destroyed, and American casualties across the two Fallujah battles are given as 151 dead and more than 1,000 wounded, the greatest number since Vietnam. Arguments over white phosphorus, over legality, and over naming a future ship Fallujah came later. They do not change the military outcome recorded for December 2004.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Second_Battle_of_Fallujah",
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Second-Battle-of-Fallujah",
      publisher: "Encyclopaedia Britannica",
    },
  ],
  story: {
    cause: "Gunmen had kept a town from the warm months. Visitors planned to win it back.",
    what: "In late autumn, soldiers from three lands began a hard push.",
    consequence: "The push lasted into winter. Visitors beat the gunmen within the town.",
  },
};

export const mosul2014: EraEvent = {
  id: 'mosul_2014',
  date: '2014-06-10',
  precision: 'day',
  title: 'Islamic State fighters take Mosul',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Iraq'],
  figures: [],
  note: "Wikipedia says ISIL captured all of Mosul on 10 June 2014 and that the Iraqi army and police abandoned the city, including the airport, prison, and banks. The BBC, published 10 June 2014, says troops fled as hundreds of ISIS fighters overran Mosul, that Nouri al-Maliki asked parliament to declare a state of emergency, and that some 150,000 people fled. Wikipedia’s garrison figures and the BBC’s hundreds are not the same strength, so neither is used as a shared total. One chronicle writes ISIL and another writes ISIS.",
  mapNote: 'Fallujah, held from January 2014, and Mosul, overrun on 10 June 2014.',
  levels: {
    primary: {
      cause: "Islamist fighters had already been striking towns in northern Iraq, and Mosul lay on that path.",
      what: "On 10 June 2014 those fighters overran Mosul, and Iraqi troops fled the city.",
      consequence: "The army did not keep Mosul, and the prime minister asked parliament to treat the loss as an emergency.",
    },
    secondary: {
      cause: "Since December 2013 the Islamic State had been fighting tribal militias and government units in western Iraq. In January 2014 it took Fallujah and Hit and held much of Anbar.",
      what: "On 10 June 2014 the group captured all of Mosul. Hundreds of fighters drove the army and police out. They seized the municipal headquarters, the airport, bases, the prison, and the banks.",
      consequence: "Nouri al-Maliki said vital areas were lost and asked parliament for a state of emergency. About 150,000 people were believed to have fled toward Kurdistan. Iraqi forces did not retake the city until a later battle ending in 2017.",
    },
    university: {
      cause: "Mosul’s fall was the northern end of a campaign that had already removed Fallujah and Hit from government control. The garrison looked overwhelming on paper, with divisions and federal police numbered in the tens of thousands, yet ghost soldiers and a collapse of will made that paper strength misleading. The attackers were the Islamic State in Iraq and the Levant, grown from the Iraqi al-Qaeda affiliate, under Abu Bakr al-Baghdadi, and estimated at a few thousand fighters in the wider theatre, not a national army.",
      what: "The seizure of the whole city is dated to 10 June, when the army and police completely abandoned it. Troops fled as hundreds of jihadists overran Iraq’s second city and much of Nineveh. Writers use both ISIL and ISIS for the same movement. A clash at Rashad near Kirkuk that week is a separate fight and not part of the Mosul street battle. Commanders named only in longer campaign studies are not repeated here.",
      consequence: "Maliki placed the security forces on maximum alert and sought an emergency declaration. Refugees in the tens of thousands headed for Kurdish towns, and the Kurdish prime minister appealed to the United Nations refugee agency. The United States called the situation extremely serious and a threat beyond Iraq. The city stayed in Islamic State hands until the 2016-17 battle that ended with its recapture in July 2017. The June collapse showed how fast a provincial capital could pass to a militia the regular army would not face.",
    },
  },
  sources: [
    {
      url: "https://en.wikipedia.org/wiki/Fall_of_Mosul",
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bbc.com/news/world-middle-east-27778112",
      publisher: "BBC",
    },
  ],
  story: {
    cause: "Hard-line gunmen kept hitting places along a high road.",
    what: "Those gunmen swamped the great place. Its soldiers ran away.",
    consequence: "Soldiers did not hold it. Leaders begged lawmakers to name a crisis.",
  },
};

export const portSaid1956: EraEvent = {
  id: 'port_said_1956',
  date: '1956-11-05',
  precision: 'day',
  title: 'British and French forces land at Port Said',
  kind: 'invasion',
  fronts: ['africa'],
  countries: ['United Kingdom', 'France', 'Egypt'],
  figures: [],
  note: "Britannica dates ten Israeli brigades to 29 October and the landings at Port Said and Port Fuad to 5 and 6 November, and it dates the United Nations evacuation of British and French troops to 22 December, with the Israeli withdrawal in March 1957. Wikipedia records the Protocol of Sèvres of 22 to 24 October, an Israeli attack on 29 October, a planned Anglo-French strike on 31 October, and Eisenhower’s financial pressure, with Nixon tying the expedition to Hungary. The November landings at the two ports are the operational core.",
  mapNote: 'Port Said and Port Fuad, the canal towns where British and French forces landed on 5 and 6 November 1956.',
  levels: {
    primary: {
      cause: "Egypt had taken the waterway, diplomatic efforts had failed, and Israeli brigades had already routed Egyptian forces while moving towards the canal.",
      what: "On 5 and 6 November 1956 British and French soldiers came ashore at Port Said and at Port Fuad and started to occupy the canal zone.",
      consequence: "Anger at home and American resolutions in the United Nations stopped the operation, so the landing forces did not remain in possession of the waterway.",
    },
    secondary: {
      cause: "London and Paris had already decided, in secret, to regain the ditch and to unseat Nasser if they could. Israel, hostile after raids and after the closure of the Straits of Tiran, was ready to move first. The political design needed an Israeli blow so that a European intervention could be announced as a separation of the fighters.",
      what: "From 22 to 24 October 1956 the three governments settled that design at Sèvres. Israel would strike Egypt on 29 October. A joint appeal would then demand withdrawal ten miles from the waterway. If Cairo refused, French and British forces would open their own attack on 31 October. The refusal was assumed in advance, because Israel already knew the script.",
      consequence: "The protocol aimed at overthrow and at reversing nationalisation, not at a neutral rescue of shipping. Richard Nixon later caught the diplomatic cost: Washington could not denounce Soviet intervention in Hungary and bless this expedition in the same breath. Eisenhower, fearing that Arab anger would deliver the region to Moscow, had the Treasury prepare to sell sterling bonds. The plot’s success was political only until the beaches were actually taken.",
    },
    university: {
      cause: "Once talks could not restore the company, military action was prepared to retake the canal and, if possible, to bring the Egyptian president down. Ten Israeli brigades supplied the opening move. On 29 October 1956 they invaded and advanced towards the canal, routing the forces in front of them. Britain and France then demanded that both armies leave the canal and said they would enforce a United Nations ceasefire. The demand was the public face of a landing that the timetable had already fixed. Strategy, not a sudden emergency on the water, brought European troops to the Mediterranean end of the ditch.",
      what: "On 5 and 6 November the expedition landed at Port Said and at Port Fuad and began occupying the canal zone. British soldiers were soon supervising civilians at Port Said while food was distributed, a scene recorded on 12 November, which shows an occupation trying to look like administration within a week of the first boats. The beaches were a gateway, not the whole canal. Holding the ports was meant to open the zone mile by mile. Egyptian command faced a landing it had been told to evacuate the waterway to avoid.",
      consequence: "The occupation met growing opposition in Britain and France and United States-sponsored resolutions at the United Nations, framed in part to answer Soviet threats of intervention. Those pressures ended the Anglo-French action quickly. On 22 December the United Nations evacuated the British and French troops. Israeli forces withdrew in March 1957. The ports were not kept. A landing that had seized Port Said and Port Fuad became a short occupation, closed by diplomacy rather than by a battle for the length of the canal.",
    },
  },
  sources: [
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Suez-Crisis",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/Suez_Crisis",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Israeli units had advanced on the canal. Britain and France prepared to intervene.",
    what: "Landings came on 5 and 6 November 1956. The beaches were Port Said and Port Fuad.",
    consequence: "Occupation of the canal zone began. Outside pressure forced a halt.",
  },
};

export const sarajevo1992: EraEvent = {
  id: 'sarajevo_1992',
  date: '1992-04-05',
  precision: 'day',
  title: 'Bosnian Serb forces besiege Sarajevo',
  kind: 'siege',
  fronts: ['balkans'],
  countries: ['Bosnia and Herzegovina'],
  figures: [],
  note: "Britannica dates the siege by Bosnian Serb forces from 5 April 1992 to 29 February 1996 and calls it the longest siege in modern European history through the twentieth century. Wikipedia treats 5 April 1992 as the first attack by the JNA and Serb paramilitaries, notes shelling on 6 April, the day of international recognition, and says the Bosnian government declared the siege over on 29 February 1996 because Serb forces had not yet left the northern and western edges required by Dayton. Death shares are not one agreed figure.",
  mapNote: 'Sarajevo, the capital Bosnian Serb forces surrounded from 5 April 1992 until 29 February 1996.',
  levels: {
    primary: {
      cause: "Bosnia and Herzegovina was breaking from Yugoslavia, and Bosnian Serb guns already stood on the hills above Sarajevo.",
      what: "On 5 April 1992 those forces began the siege and surrounded the capital.",
      consequence: "The city stayed cut off until 29 February 1996, the longest siege in modern Europe in the twentieth century.",
    },
    secondary: {
      cause: "Before open fighting in April 1992, Bosnian Serb units built reinforced artillery posts overlooking Sarajevo. The guns faced the dense neighbourhoods below. Their bet was simple: if the capital’s resistance broke, resistance elsewhere might break too.",
      what: "The first attack, by the Yugoslav army and Serb paramilitaries, is dated 5 April 1992, and that morning is taken as the start of the blockade. The next day, as Bosnia gained recognition, shells hit the city, and within forty-eight hours the same forces crossed the Drina.",
      consequence: "Residents queued for water and cut trees for fuel through the winters. The Bosnian government did not call the siege finished until 29 February 1996, after the Dayton accords and a slow Serb withdrawal from the suburbs.",
    },
    university: {
      cause: "The encirclement belongs to the war that followed Yugoslavia’s dissolution. Gun pits in the hills were prepared before April, which means the blockade was a planned instrument, not a riot that grew an army. Barricades and armed men had already appeared on Sarajevo streets from 2 March. That earlier tension explains why 5 April can be both a first mortar morning and the formal opening of a siege that many people date, for the wider war, to recognition on 6 April.",
      what: "The siege is given as one span, 5 April 1992 to 29 February 1996, and called the longest siege in modern European history through the twentieth century, after the 872-day Nazi siege of Leningrad. The end date is the day the Bosnian government declared the ordeal over, not the Dayton signature on 21 November 1995 or the Paris protocol on 14 December 1995. Sniper alleys, armoured United Nations patrols, and queues for water fill the picture of daily life inside the ring.",
      consequence: "Shelling on 6 April pulled Zvornik, Visegrad, and Foca into the same collapse, and by mid-April the whole republic was at war. Death shares inside the capital are disputed and are not repeated as a single total: most of the dead were Bosniaks, with large Serb and smaller Croat shares also claimed. Ratko Mladic is not given a separate command note here. The siege outlasted the paper peace until Serb forces left the ground they still held around the city.",
    },
  },
  sources: [
    {
      url: "https://web.archive.org/web/2026/https://www.britannica.com/event/Siege-of-Sarajevo",
      publisher: "Encyclopaedia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/Siege_of_Sarajevo",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "A country was splitting away. Gunners already sat on the heights.",
    what: "They ringed the valley town and would not let it go.",
    consequence: "Meals and drink could not get in. The trap dragged on for years.",
  },
};

export const kigali1994: EraEvent = {
  id: 'kigali_1994',
  date: '1994-04-06',
  precision: 'day',
  title: 'The president’s aircraft is shot down at Kigali',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Rwanda'],
  figures: [],
  note: "The BBC says President Juvenal Habyarimana’s plane was shot down above Kigali airport on 6 April 1994 and that the genocide followed, and it gives about 800,000 dead in 100 days. It says a French judge blamed Paul Kagame, and also that exactly who killed the president has not been established. Wikipedia uses the spelling Juvenal with accents, names Cyprien Ntaryamira of Burundi, says everyone aboard died, and records Judge Jean-Louis Bruguiere’s 2006 finding against Kagame. The death figures are not the same.",
  mapNote: 'Kigali, where President Habyarimana’s aircraft was shot down on 6 April 1994 as it came in to land.',
  levels: {
    primary: {
      cause: "Rwanda’s Hutu president was flying home to Kigali while Hutu and Tutsi communities were already bitterly divided.",
      what: "On 6 April 1994 his aircraft was shot down above the city as it came in to land.",
      consequence: "The crash was followed by the mass killing of Tutsis, which Hutu extremists then spread across the country.",
    },
    secondary: {
      cause: "Juvenal Habyarimana, a Hutu, had signed a peace accord with the Rwandan Patriotic Front in August 1993, but the accord did not stop the unrest. Tutsis inside the country were already branded as rebel collaborators.",
      what: "On 6 April 1994 the aeroplane carrying him and Cyprien Ntaryamira, the Hutu president of Burundi, was hit as it prepared to land at Kigali. Everyone aboard was killed. Chief officers of his staff died beside the two presidents.",
      consequence: "Hutu extremists treated the crash as the signal for genocide. Most of the dead were Tutsi, and most of the killers were Hutu. A French judge later blamed Paul Kagame, then a Tutsi rebel leader, and Kagame’s circle denied that finding.",
    },
    university: {
      cause: "The political fuse was an unfinished civil war. Habyarimana had used the rebel threat to pull dissident Hutus back to his side, and the August 1993 settlement with the Rwandan Patriotic Front left both camps armed and suspicious. Extremist networks, later named around Hutu Power, the Interahamwe, and figures such as Theoneste Bagosora, were already in place. The presidential flight home was therefore landing in a state prepared for a purge, not in a quiet capital.",
      what: "On 6 April 1994 rockets destroyed the aircraft over Kigali airport. Spelling of the president’s name differs, Juvenal or Juvenal with an accent, but the man, the Burundian president beside him, and the total loss of those aboard are shared. Judge Jean-Louis Bruguiere’s long inquiry concluded in 2006 that Kagame had ordered the attack. Other writing still says the culprit has not been established, and both the rebel movement and Hutu extremists have been accused.",
      consequence: "Killings ran from 7 April to 19 July 1994 on the longer chronology. A widely cited public figure is about 800,000 dead in 100 days. Jens Meierhenrich’s statistical debate places Tutsi deaths well into the hundreds of thousands, with a lower bound near 491,000 in one count, and the same studies add Twa victims and murdered moderate Hutus, plus mass rape. Those ranges are why no single death toll is stated as settled. The genocide’s speed, more than the argument over the rocket, is what emptied the hills.",
    },
  },
  sources: [
    {
      url: "https://www.bbc.com/news/world-africa-13431486",
      publisher: "BBC",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rwandan_genocide",
      publisher: "Wikipedia",
    },
  ],
  story: {
    cause: "Two peoples in that realm hated each other.",
    what: "The leader’s plane was hit as it tried to touch the runway.",
    consequence: "Afterwards fighters murdered a whole people across every hill.",
  },
};

export const iranIraq1980: EraEvent = {
  id: 'iran_iraq_1980',
  date: '1980-09-22',
  precision: 'day',
  title: 'Iraq invades Iran',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Iraq', 'Iran'],
  figures: [],
  note: 'Wikipedia dates the battle in Khorramshahr to 22 September and prints about 7,000 dead on each side. Britannica places the capture in the opening offensive, says Abadan was not taken, and puts the Iraqi advance stalled by December 1980 some 50–75 miles inside Iran. Those casualty and distance figures are not used above. The Wikipedia page names the 1975 Algiers Agreement. Britannica records a 1975 concession without that place name. Saddam Hussein already has a life, so none is added here.',
  mapNote: 'Khorramshahr, the Iranian port Iraqi troops captured after they invaded on 22 September 1980.',
  levels: {
    primary: {
      cause: 'A long argument over the border lay behind Iraq’s decision to attack Iran in 1980.',
      what: 'On 22 September 1980 Iraqi forces invaded Iran and began a battle for the port of Khorramshahr.',
      consequence: 'Iraqi troops captured Khorramshahr and also attacked Abadan, and the war did not end with that port.',
    },
    secondary: {
      cause: 'The autumn attack grew from a quarrel much older than a single morning. Baghdad and Tehran had contested the Shatt al-Arab, the tidal channel marking their southern boundary beside the Gulf. A settlement in 1975 had made Iraq yield along that channel. Saddam Hussein, ruling in Baghdad, treated Iran’s 1979 revolution as weakness he could exploit. Khuzestan, the province on the Iranian bank, was the ground his soldiers were sent to enter.',
      what: 'Hostilities opened on 22 September 1980 as Iraqi soldiers crossed into Iran. The offensive drove toward Khuzestan and its ports. Khorramshahr became the city of the hardest early fighting, and Abadan was pressed at the same time. After that fight Khorramshahr fell into Iraqi hands. The neighbouring port remained under attack, and the frontier was not cleared.',
      consequence: 'Loss of the port left the campaign unfinished. Iranian units stayed in the field once Khorramshahr had fallen, so the capture was not a concluding blow. Abadan, named with that city as a port under Iraqi pressure, remained inside the same incomplete offensive. The struggle then lengthened far beyond the first weeks, with no completed conquest of the province.',
    },
    university: {
      cause: 'Territorial resentment, not a border incident, set the invasion in motion. Five years before the crossing, Baghdad had accepted a boundary along the Shatt al-Arab that left the main channel favourable to Tehran, and Saddam Hussein regarded the concession as unfinished business. Revolution in 1979 swept away the shah and shook the new republic’s army, which Baghdad judged unable to hold its south-western province. Khuzestan’s oil ports sat on that bank. The ruler in the Iraqi capital chose force while his neighbour was still reorganising, and he aimed the blow at that province rather than at a symbolic raid.',
      what: 'The invasion opened on 22 September 1980. Iraqi formations passed the frontier on a broad approach and made Khuzestan their objective. Inside Khorramshahr the combat became a prolonged urban struggle, begun as the invasion opened, and the defenders’ delay kept the columns from a rapid clear-out of the province. Abadan, the second port, was invested rather than overrun in that opening effort. When Khorramshahr at last passed to Iraq, the wider province was still contested ground, and the columns had not broken Iranian resistance.',
      consequence: 'Possession of one port did not deliver the province or peace. Iranian resistance outlasted the street battle, and Abadan was not taken in those opening months. It stayed outside the cities Baghdad could count as secured. The offensive lost its early pace without a surrender of the republic. What began as a bid to seize Khuzestan became a grinding war between the two states, still open after the port had changed hands and the first rush had failed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Iran%E2%80%93Iraq_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Iran-Iraq-War', publisher: 'Britannica' },
  ],
  story: {
    cause: "A lasting border quarrel fed Iraq’s choice to hit Iran. The quarrel was old.",
    what: "Iraqi fighters poured into Iran. A struggle opened for the port of Khorramshahr.",
    consequence: "Iraqi fighters seized Khorramshahr and hit Abadan too. The war ran on past that harbour.",
  },
};

export const belgrade1999: EraEvent = {
  id: 'belgrade_1999',
  date: '1999-03-24',
  precision: 'day',
  title: 'NATO begins bombing Yugoslavia',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['NATO', 'Yugoslavia'],
  figures: [],
  note: 'Wikipedia ends the strikes on 10 June 1999 and names Operation Allied Force, cruise missiles, and Pristina beside Belgrade. Britannica says the campaign lasted 11 weeks, expanded to Belgrade, and prints a return of nearly one million ethnic Albanians. The day 10 June, the operation name, the missiles, Pristina, the eleven weeks, and the million are not used above. Slobodan Milošević appears in a list of key people and is not given a life from that list.',
  mapNote: 'Belgrade, a city NATO’s bombing struck after air strikes began on 24 March 1999.',
  levels: {
    primary: {
      cause: 'Diplomacy at Rambouillet had failed, and NATO turned to force against Serbian troops in Kosovo.',
      what: 'On 24 March 1999 NATO began air strikes, and the bombing hit targets in Belgrade.',
      consequence: 'The strikes continued until a June 1999 accord, and Yugoslav troops then left Kosovo.',
    },
    secondary: {
      cause: 'Negotiators met at Rambouillet over Kosovo’s future, and the talks broke down before any agreement could be signed. NATO then chose air power. The strikes were directed at Serbian military targets after that diplomatic failure, in a war that had already drawn outside governments in. From the first day the instrument was the aircraft, sent against Belgrade’s military power and the forces holding Kosovo.',
      what: 'Air operations opened on 24 March 1999 and ran against Serbian military targets. Bombs struck installations the defenders had tried to protect, and Belgrade was among the cities hit as the target list widened. The campaign lasted weeks rather than a single night, and damage to the Serbian capital’s infrastructure became severe. On the ground, Yugoslav and Serbian forces drove Kosovo’s Albanians from their homes while the aircraft stayed overhead.',
      consequence: 'The bombing ended when NATO and Yugoslavia signed a peace accord in June 1999. The accord required Yugoslav troops to leave Kosovo. A United Nations administration was then established in the province, and peacekeepers followed the withdrawing army. The capital had been bombed. It had not been taken by foreign infantry, and the soldiers who left were Yugoslavia’s own.',
    },
    university: {
      cause: 'The path to the first bombs ran through a failed conference, not through an attack launched without talks. At Rambouillet the parties could not settle Kosovo’s future, and the breakdown was followed by NATO’s decision to coerce from the air. Serbian forces in the province were the military target of that decision. Albanians were already being forced from their homes, and the strikes were the answer once the Rambouillet talks had failed. The choice in March was to fight with aircraft, and to keep that pressure up until the troops on the ground left the province.',
      what: 'From 24 March 1999 NATO aircraft attacked Yugoslavia. Early blows fell on military targets. As the weeks passed, the bombing reached Belgrade, and the capital’s infrastructure was badly hit. The effort stayed in the sky for the whole campaign. Serbian and Yugoslav troops remained in Kosovo while the bombs fell, and they used that time to expel Albanian civilians. The capital was struck from above and was not entered by a foreign army marching in from a captured town.',
      consequence: 'The air campaign closed on a June 1999 accord between NATO and Yugoslavia. Under that settlement Yugoslav troops withdrew from Kosovo, and the United Nations set up an interim administration in the province, with an international peacekeeping presence taking the place of the departing army. Belgrade’s infrastructure was left badly damaged. No foreign ground force occupied the capital. June marked the end of the bombing and the end of Yugoslavia’s military hold on Kosovo, which passed to the interim administration.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/NATO_bombing_of_Yugoslavia', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Kosovo-conflict', publisher: 'Britannica' },
  ],
  story: {
    cause: "Talks at Rambouillet had collapsed. NATO chose bombs against Serbian fighters in Kosovo.",
    what: "NATO opened a bombing raid. Bombs fell on places in Belgrade.",
    consequence: "The raids ran on until a June 1999 deal. Yugoslav fighters then quit Kosovo.",
  },
};

export const beirut1982: EraEvent = {
  id: 'beirut_1982',
  date: '1982-06-06',
  precision: 'day',
  title: 'Israel invades Lebanon',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel', 'Lebanon'],
  figures: [],
  note: 'Wikipedia names Operation Peace for Galilee, the attack on ambassador Shlomo Argov, and Ariel Sharon’s direction of the army. Britannica does not give that operation name, that ambassador, or Sharon. The Office of the Historian records the attack on Argov in London on 3 June 1982 and the invasion on 6 June. Those details are not used above. Bashir Gemayel’s assassination, and the camps at Sabra and Shatila, appear in both accounts. Wikipedia and MERIP place the coastal column at Tyre, then Sidon, then the approaches of Beirut. Damour is a stage on the MERIP page. Wikipedia names Damour in the planned route, not as a town the column is said to have reached, so Damour is not a waypoint.',
  mapNote: 'Israeli troops went along the coast from Tyre to Sidon, and then besieged Beirut.',
  levels: {
    primary: {
      cause: 'Palestinian fighters based in southern Lebanon had been striking Israel, and Israel set out to stop those raids.',
      what: 'On 6 June 1982 Israeli forces invaded Lebanon and laid siege to Beirut.',
      consequence: 'The capital was besieged, and Palestinian fighters there were cut off inside the city.',
    },
    secondary: {
      cause: 'For years the Palestine Liberation Organization had operated from southern Lebanon, and raids across the frontier kept Israel and those fighters in a cycle of attack and reply. In 1982 the Israeli government described a limited aim: to clear a belt north of the border so the raids would stop. The army that crossed was not sized for a mere border strip. It was built to drive deep into Lebanon and to reach the capital, where the Palestinian leadership sat.',
      what: 'The invasion began on 6 June 1982. Israeli columns entered southern Lebanon and moved north. They did not stop at a narrow strip above the frontier. Within a short time they had reached the suburbs of Beirut and put the capital, above all its western half, under siege. Palestinian forces in West Beirut were surrounded. The June operation was the drive to the city and the sealing of it.',
      consequence: 'Siege, not a one-day skirmish, was the result of the June advance. The Palestine Liberation Organization in Beirut was pressed toward withdrawal, and a multinational force later supervised the fighters’ departure, with their headquarters eventually moved to Tunis. Syrian troops pulled back toward the Bekaa for a time. New Shiite groups, among them Hezbollah, grew in the war’s wake, and Israel did not convert the siege into a stable peace.',
    },
    university: {
      cause: 'Israel’s June decision sat inside a civil war that had already broken Lebanon, and it was aimed at the Palestinian armed presence lodged in the south. The stated purpose was a belt of ground above the frontier, wide enough to stop raids by the Palestine Liberation Organization. The army that crossed was an invasion force, not a patrol sent to watch a fence. It was ordered to break that organization’s military position in Lebanon. Beirut, where the Palestinian leadership was concentrated, lay on the line of the advance, and the operation was built to reach the capital rather than to stop at the first ridgeline.',
      what: 'On 6 June 1982 Israeli forces crossed into southern Lebanon and drove toward the capital. The advance overran the south and reached Beirut’s outskirts, where the western districts were sealed under siege. Palestinian fighters and their allies, surrounded in those districts, faced an army that had come up from the frontier in a few days. The military weight of the operation sat on that city: a capital cut off from relief, rather than a meeting of two hosts in open country. Once the siege closed, it defined the campaign the June crossing had begun.',
      consequence: 'The siege produced a negotiated exit rather than the destruction of every fighter in place. Under a multinational peacekeeping force the Palestine Liberation Organization left Beirut, and its headquarters shifted to Tunis. Syrian units drew back toward the Bekaa. The assassination of the newly elected president, Bashir Gemayel, and the killings that followed in the Sabra and Shatila camps, showed how little the invasion had settled. Hezbollah and other Shiite movements gained strength from the occupation, and Israel’s hold on the capital proved temporary.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/1982_Lebanon_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Lebanese-Civil-War', publisher: 'Britannica' },
    { url: 'https://www.merip.org/1982/09/the-war-in-lebanon/', publisher: 'MERIP' },
  ],
  story: {
    cause: "Palestinian fighters in southern Lebanon had been hitting Israel. Israel resolved to end those raids.",
    what: "Israeli fighters marched into Lebanon. They put Beirut under a blockade.",
    consequence: "The capital was ringed. Palestinian fighters there were trapped in the city.",
  },
};

export const kargil1999: EraEvent = {
  id: 'kargil_1999',
  date: '1999-05',
  precision: 'month',
  title: 'India and Pakistan fight at Kargil',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['India', 'Pakistan'],
  figures: [],
  note: 'Wikipedia names Operation Vijay, Operation Safed Sagar, Dras, and Batalik, and it calls Kargil a town on the road from Srinagar. Britannica’s dated timeline runs to 26 July 1999, names Tololing and Tiger Hill, and records Prime Minister Nawaz Sharif’s 4 July meeting with President Bill Clinton. Those operation names, that closing day, the peaks, Dras, and the Washington meeting are not used above. Sharif is only a name in a list of commanders on the Wikipedia page, so no life is added.',
  mapNote: 'Kargil in Ladakh, where Indian and Pakistani forces fought from May to July 1999.',
  levels: {
    primary: {
      cause: 'Pakistani soldiers had occupied high ground on the Indian side of the line of control in the Kashmir mountains.',
      what: 'From May to July 1999 India and Pakistan fought in the Kargil district of Kashmir.',
      consequence: 'Indian troops took back the ground the intruders had occupied, and the Pakistani force then withdrew from those heights.',
    },
    secondary: {
      cause: 'Kashmir’s dividing line was meant to keep the two armies on their own ground after earlier wars. In 1999 Pakistani troops crossed that line in the Kargil sector and held ridges above the road that runs towards Ladakh. India still administered the slopes they had taken. The summer campaign began because those soldiers were sitting on ground India counted as its own, where they could watch the supply road into the high country.',
      what: 'Fighting lasted from May to July 1999 inside Kargil district, along the line that splits the disputed region. The posts stood about 5,000 metres up, and the cold made every approach slow. Indian units attacked the positions Pakistani troops had seized and worked to clear the Indian side of the line. By July the intruders were being driven off the heights. Governments abroad pressed Pakistan to step back, and the remaining men were pulled out.',
      consequence: 'Recovering the heights did not shift the line of control. India again held the ground lost at the start of the summer, and Pakistani soldiers had left the posts they had seized. The clash showed how fast a mountain intrusion could become a war between two nuclear powers. Diplomatic pressure from abroad accompanied the withdrawal. Kashmir stayed disputed, and the same line still divided the two administrations when the fighting stopped.',
    },
    university: {
      cause: 'Nothing in the formal arrangement on this frontier required a summer battle. Each army was supposed to remain on its own side of Kashmir’s dividing line, yet an infiltration from Pakistan placed troops on ground India was administering, in the sector named Kargil. The crests they occupied looked down on the only practical highway towards Ladakh, so the move threatened a lifeline as well as a border. The intruders were found in May, already dug in. India’s reply was a military effort to expel them and to reassert control of terrain it had been governing.',
      what: 'Between the opening of May and the close of July 1999 the struggle was fought out in that sector of the Kashmir dispute. Combat took place on very high crests, near five thousand metres, under weather that punished any force trying to climb. Indian formations assaulted the captured posts and gradually cleared the side of the line they claimed. Pakistan’s detachment, facing that pressure and urging from foreign capitals, gave up the remaining lodgements. The clearance took weeks of close fighting on the crests rather than a single charge.',
      consequence: 'Expulsion of the infiltration restored the ground India had been administering, without any agreed change to the dividing line. The episode remained a conventional fight between two states that had already tested nuclear weapons, and it ended by withdrawal rather than by a treaty that redrew Kashmir. Foreign capitals had urged Pakistan to leave. Once the posts were empty, each army went back to watching the same line. The highway towards Ladakh was no longer overlooked by the intruding force.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kargil_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Kargil-War', publisher: 'Britannica' },
  ],
  story: {
    cause: "Pakistani soldiers had seized lofty ridges. They stood on India’s portion of the Kashmir control line.",
    what: "From May into July, India and Pakistan clashed in Kargil. That district lies in Kashmir.",
    consequence: "Indian fighters reclaimed the ridges intruders had seized. The Pakistani band then left those heights.",
  },
};

export const iranHostage1979: EraEvent = {
  id: 'iran_hostage_1979',
  date: '1979-11-04',
  precision: 'day',
  title: 'Militants seize the United States embassy in Tehran',
  kind: 'siege',
  fronts: ['asia'],
  countries: ['Iran', 'United States'],
  figures: [],
  note: 'Wikipedia says 66 Americans were taken on 4 November 1979 and that 52 were held until 20 January 1981, and it names the Muslim Student Followers of the Imam’s Line. Britannica’s narrative says a mob took 63 people at the embassy and three more at the Foreign Ministry, while a summary on the same page says 66 were seized and 52 held. Those counts are not used above. Khomeini is credited with support for the captors in the Wikipedia account and, in Britannica, with failing to order a release. Jimmy Carter is named as the American president. The two accounts do not give either man the same act, so neither life is added.',
  mapNote: 'Tehran, where militants seized the United States embassy on 4 November 1979.',
  levels: {
    primary: {
      cause: 'Iran’s revolution had removed the shah, and the United States had given him shelter, which inflamed his opponents.',
      what: 'On 4 November 1979 militants seized the United States embassy in Tehran and took the Americans inside hostage.',
      consequence: 'Fifty-two of the captives were held until 20 January 1981, when they were at last released.',
    },
    secondary: {
      cause: 'The seizure followed the revolution that ended the rule of Mohammad Reza Shah Pahlavi. After he left Iran, the United States allowed him in for medical treatment. The captors treated that shelter as proof that it would not abandon the fallen king, and they demanded that he be sent back. The embassy in Tehran stood for the quarrel. Revolutionary anger at American protection for the deposed ruler is the cause these events share.',
      what: 'On 4 November 1979 militants attacked the United States embassy in Tehran and seized the Americans there. The compound was the whole scene of the capture. Most of the prisoners were not freed in the first days. Fifty-two of them stayed in captivity for the long stretch that followed, while Iran insisted that the shah be returned. Diplomats and other staff were among the people held inside the mission.',
      consequence: 'No quick rescue ended the seizure. Fifty-two Americans were still prisoners through the next year, and they were freed on 20 January 1981. The crisis had lasted 444 days. Relations between Iran and the United States were left badly damaged, and the enmity the embassy attack expressed outlasted the day the prisoners came home.',
    },
    university: {
      cause: 'The monarchy’s collapse set the quarrel in motion. Mohammad Reza Shah Pahlavi had gone abroad, and American officials then admitted him so that he could receive medical care. For the revolution’s partisans, that admission showed the United States still standing behind a ruler they had driven out. Their demand was extradition: send the former king home. Tehran’s American mission became the place where that demand was enforced by seizure, after a revolution that had already made the embassy a focus of suspicion.',
      what: 'The date of the capture is 4 November 1979. Militants entered the United States embassy in the capital and made prisoners of the Americans they found there. The mission, rather than a field outside the city, was the site. Release did not follow within days. Fifty-two people from that group remained captive while the captors held out for the shah’s return to Iran. The episode was a seizure of a diplomatic compound and a long holding of its staff.',
      consequence: 'Freedom for the remaining fifty-two came on 20 January 1981, after 444 days, not after a successful raid in the first week. The prisoners left Tehran only when that long confinement ended. The attack had already driven Iran and the United States into a hostility that the homecoming did not repair. What closed in January was the captivity. The political breach the seizure opened stayed in place.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Iran_hostage_crisis', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Iran-hostage-crisis', publisher: 'Britannica' },
  ],
  story: {
    cause: "Iran’s revolution had ousted the shah. American shelter for him enraged his foes.",
    what: "Militants grabbed the United States embassy in Tehran. Americans there were made captives.",
    consequence: "Fifty-two captives stayed prisoners until January 1981. They were finally set free.",
  },
};

export const october72023: EraEvent = {
  id: 'october_7_2023',
  date: '2023-10-07',
  precision: 'day',
  title: 'Hamas attacks Israel from the Gaza Strip',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel'],
  figures: [],
  note: 'Wikipedia names Be’eri, Kfar Aza, Nir Oz, Netiv Haasara, and Alumim, and it prints a rocket figure and a later revision of how many people crossed into Israel. Britannica names kibbutzim and an outdoor music festival, and it says more than 1,200 people were killed. The BBC report of 7 October 2023 names Kibbutz Be’eri, close to the Gaza Strip. Those further place names, the festival, the rocket figure, and the death toll are not used above. Yahya Sinwar appears in a list of key people and in later fighting, not as the commander of this assault in both narratives. No life is added.',
  mapNote: 'Kibbutz Be’eri, close to the Gaza Strip, which Hamas fighters attacked on 7 October 2023.',
  levels: {
    primary: {
      cause: 'Hamas and other Palestinian militants in the Gaza Strip chose to make a coordinated assault on Israel.',
      what: 'On 7 October 2023 Hamas launched that assault on Israel from the Gaza Strip.',
      consequence: 'Israel answered with a military campaign in the Gaza Strip, and the assault opened a wider war.',
    },
    secondary: {
      cause: 'The blow was prepared in the Gaza Strip, where Hamas and other Palestinian militants were based. They aimed a coordinated strike at Israel, with fighters crossing out of the territory and rockets fired as the attack opened. The launch ground was the Gaza side of the border. Israel was the target. The cause these records share is that planned assault, not a raid by a handful of men at a single fence post.',
      what: 'On 7 October 2023 the attack began. Hamas carried it into Israel from the Gaza Strip, and other militant groups joined. Rockets were launched, and armed men went across into Israel. It was a broad incursion, not a clash at one outpost. The organisation and its partners struck on that day from the territory they held, and people inside Israel came under attack.',
      consequence: 'Israel treated the day as the opening of a war. It sent a military operation into the Gaza Strip against Hamas. People seized in Israel were taken back into that territory as hostages. The fighting that followed was waged in the Strip, between Israel and the militants who had crossed out of it. That day’s incursion had become a campaign.',
    },
    university: {
      cause: 'Planning, not a sudden brawl, lay behind the crossing. Hamas, with other armed Palestinian factions inside the Gaza Strip, had decided on a coordinated blow against Israel. The design joined rocket fire with men sent across the frontier from that enclave. Israel was the object of the design. Whatever longer grievances the belligerents nursed, the decision these histories share is the choice to attack from the Strip on a set day.',
      what: 'That day was 7 October 2023. From the Gaza Strip, Hamas opened a coordinated incursion into Israel, and other militant factions took part. Rockets rose as armed parties crossed. The stroke fell widely, on civilians inside Israel, rather than on one garrison. The territory the attackers left was the Strip. The country they entered was Israel. The operation’s first hours were an assault, not a siege of a border fort.',
      consequence: 'The incursion did not remain a one-day raid. Israel replied with a military campaign inside the Gaza Strip, and the war between Israel and Hamas dates from this attack. Captives taken in Israel were carried back into the Strip. The struggle then ran on in that territory. What began as an assault across the frontier became an extended war, with the hostages held on the Gaza side of the line.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/October_7_attacks', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Israel-Hamas-War', publisher: 'Britannica' },
    { url: 'https://www.bbc.com/news/world-middle-east-67040167', publisher: 'BBC' },
  ],
  story: {
    cause: "Hamas and other Palestinian fighters planned a joint blow on Israel. They were based in the Gaza Strip.",
    what: "Hamas unleashed that blow on Israel from Gaza. The Strip was the launch ground.",
    consequence: "Israel replied with an armed drive inside Gaza. That blow opened a broader war.",
  },
};

export const lebanon2006: EraEvent = {
  id: 'lebanon_2006',
  date: '2006-07-12',
  precision: 'day',
  title: 'Israel and Hezbollah fight in Lebanon',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel', 'Lebanon'],
  figures: [],
  note: 'Wikipedia dates the end of the naval blockade to 8 September 2006, after the 14 August ceasefire, and it names Rafic Hariri International Airport among the targets in Beirut. Britannica dates a sweeping ground offensive to 22 July and names United Nations Resolution 1701. It says Hassan Nasrallah hoped the seizure would open a prisoner exchange, while Wikipedia records his public pledge to seize soldiers and swap them. Those later dates, the resolution number, and the two wordings of his aim are not used above. Ehud Olmert is named as prime minister on the Wikipedia page. The Britannica narrative does not give him that act, so no life is added.',
  mapNote: 'Beirut, where Israeli aircraft struck Hezbollah’s headquarters on 12 July 2006.',
  levels: {
    primary: {
      cause: 'Hezbollah chose to cross from Lebanon into Israel and seize soldiers serving on the border.',
      what: 'On 12 July 2006 the raid captured two Israeli soldiers and killed eight more, and aircraft struck Hezbollah’s headquarters in Beirut.',
      consequence: 'Ground forces then moved into southern Lebanon, and a United Nations truce stopped the fighting on 14 August 2006.',
    },
    secondary: {
      cause: 'Hezbollah meant the border blow to put Israeli soldiers in its hands so that a prisoner exchange could be forced. Its leader sought to seize men and trade them for Lebanese prisoners. Rockets were launched into the north while armed parties went over the line. The quarrel that opened the thirty-four days was that planned capture, not a dispute at a customs post.',
      what: 'The morning of the incursion was 12 July 2006. Fighters snatched a pair of men and left eight dead beside them. The reply was an air campaign against the militia’s command compound and rocket stores in the Lebanese capital, and against the airport there. Further strikes hit positions farther south. What began as a capture became a war across the south of the country.',
      consequence: 'Infantry followed the bombing. Columns pushed into the southern districts to drive the militia back from the frontier. Neither the air campaign nor that push silenced the rockets falling on northern towns. Hostilities closed on 14 August 2006, when a ceasefire arranged through the United Nations took effect. The war that had opened with the seizure of two men was then halted.',
    },
    university: {
      cause: 'The summer war grew from a calculated capture, not from an accident at a fence. Hezbollah set out to seize Israeli servicemen and trade them for Lebanese prisoners held on the other side. On the morning the war opened, rockets rose into northern Israel while a party crossed the line. The design was to create captives who could be swapped. That design is the cause of the blow on 12 July 2006, before any argument about how far the answering campaign should run.',
      what: 'Operations opened on 12 July 2006 with rockets into the north and a party sent across the boundary. Eight men were killed and two were taken away. The same day brought a heavy air offensive. Its targets included the command centre and rocket stocks in the capital, and the international airport, the aim being to strike the organisation that had carried out the capture. Short-range fire into the north did not stop when those targets were hit.',
      consequence: 'A land offensive into the south followed those air attacks and tried to push the militia away from the boundary. Rocket fire into the north went on in spite of that push. Combat ended on 14 August 2006 when a halt arranged at the United Nations came into force. The men taken on the opening morning were still held when the guns stopped. Their return waited on a later exchange, not on the day the halt began.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/2006_Lebanon_War', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/2006-Lebanon-War', publisher: 'Britannica' },
  ],
  story: {
    cause: "Hezbollah elected to slip from Lebanon into Israel. It meant to grab soldiers on duty at the border.",
    what: "The raid netted two Israeli soldiers and slew eight more. Warplanes hit Hezbollah’s headquarters in Beirut.",
    consequence: "Foot columns then pushed into southern Lebanon. A United Nations truce halted the clash that August.",
  },
};

export const grozny1995: EraEvent = {
  id: 'grozny_1995',
  date: '1995-03',
  precision: 'month',
  title: 'Russian forces take Grozny',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Russia'],
  figures: [],
  note: 'Wikipedia dates the attack on Grozny from December 1994 to March 1995, the first shelling to 22 December, and the entry of federal troops to 31 December. Britannica dates the invasion of Chechnya to 11 December 1994 and the capture of Grozny, also called Dzhokhar, to March 1995. Those days are not used above. Dzhokhar Dudayev is the president whose government the defenders rallied around in the Wikipedia account, and Britannica says he declared independence and was killed by Russian shelling in 1996. Those are not the same act, so no life is added. Casualty figures on the Wikipedia page are not used above.',
  mapNote: 'Grozny, the Chechen capital that Russian forces occupied in March 1995.',
  levels: {
    primary: {
      cause: 'Russia sent its army to take Grozny, the capital of Chechnya, in the war then opening.',
      what: 'From December 1994 Russian troops fought for the city, and in March 1995 they occupied it.',
      consequence: 'The Russian army held the Chechen capital after the street fighting of that winter and spring.',
    },
    secondary: {
      cause: 'The Russian Army opened an invasion whose object was the Chechen capital. Grozny was the city the federal force set out to conquer in the first months of the war. Local fighters held it and resisted the entry. The decision these histories share is that Moscow would take the city by military assault rather than leave it in their hands.',
      what: 'Fighting for the capital lasted from December 1994 to March 1995. Russian troops pressed into Grozny against hard resistance, and the conquest was not finished in the first days. The struggle inside the city continued through the winter. In March 1995 the army occupied Grozny. The Chechen capital was then in Russian hands after those months of combat.',
      consequence: 'What March settled was possession of the capital itself. The army that had gone in during December now held Grozny. The conquest of the city was complete, and federal troops were the force in its streets. Control of that one city, not a paper settlement, is the outcome these histories share.',
    },
    university: {
      cause: 'The campaign belongs to the opening of the war in Chechnya, when Moscow chose troops for the capital. Local forces held Grozny and would not yield it. Federal commanders therefore prepared an assault on the city as the way to break that hold. The decision these accounts share is the dispatch of the army against Grozny in the winter of 1994, with occupation of the capital as the object of the attack.',
      what: 'The assault on the city ran from December 1994 into March 1995. Russian troops attempted to enter and met a hard defence in the urban grid, so the first thrusts did not finish the work. Heavy combat continued for weeks inside the capital. By March 1995 the federal army had taken Grozny and placed it under military occupation. The span both records give is those months, from the December opening to the March conquest.',
      consequence: 'Occupation, not a treaty, closed the battle for the city. Russian troops held Grozny once the assault that had begun in December reached its end in March 1995. The capital was no longer in the hands of the force that had defended it through the winter. That change of control inside the city is the result these histories carry together, after months of fighting in its streets.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Grozny_(1994%E2%80%931995)', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/place/Chechnya', publisher: 'Britannica' },
  ],
  story: {
    cause: "Moscow sent fighters to grab Grozny, Chechnya’s chief town. A fresh conflict was just starting.",
    what: "Through the cold months those fighters battled on. By the thaw they were inside Grozny.",
    consequence: "They gripped Chechnya’s chief town at last. Lane-by-lane clashes were finished.",
  },
};

export const aleppo2016: EraEvent = {
  id: 'aleppo_2016',
  date: '2016-12',
  precision: 'month',
  title: 'Syrian government forces retake Aleppo',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Syria', 'Russia'],
  figures: [],
  note: 'The BBC timeline says that by 9 December 2016 the government had retaken at least 75 percent of the eastern districts, that by 12 December the rebels had lost more than 90 percent, and that on the next day Russia announced a deal for them to leave. It also names Iranian-backed militias. Wikipedia dates the completed evacuation, and the army’s declaration of full control, to 22 December 2016, and it names Kurdish YPG fighters beside the government force. Those days, percentages, and extra forces are not used above. Bashar al-Assad appears in the BBC account of the 2011 protests. He is not given a shared command of the December recapture, so no life is added.',
  mapNote: 'Aleppo, where Syrian government forces retook the rebel-held east in December 2016.',
  levels: {
    primary: {
      cause: 'Rebel fighters held eastern Aleppo, and the Syrian government meant to take that half of the city back.',
      what: 'In December 2016 government forces, with Russian support, recaptured the rebel-held east of Aleppo.',
      consequence: 'The rebels who had kept those districts left them, and the government held the city.',
    },
    secondary: {
      cause: 'For years the northern city had been split, insurgents in the eastern quarters and the authorities in the west. During 2016 a siege closed on the insurgent side. The Syrian government, helped by Russia, prepared a last push to end that enclave. The cause of the winter battle was the decision to finish the division of Aleppo by force.',
      what: 'Through December 2016 the army and its partners advanced through the eastern districts. Russian assistance accompanied the offensive. The insurgents lost the ground they had kept, and the fighters still there left the last streets in their hands. The month ended with the authorities in possession of the quarters that had faced them across the city.',
      consequence: 'The split city was whole again under the government. Fighters who had held the east were gone. Aleppo was no longer a city with two armed camps inside it. The winter of 2016 closed the battle for the eastern quarters, and the government that had lost them held them once more.',
    },
    university: {
      cause: 'Eastern Aleppo had been an insurgent stronghold since the city broke in two during the civil war. Government troops, with foreign help, had already drawn a ring around that enclave. The people and the fighters inside were under siege. What these histories share as the cause of the final month is that encirclement, and the choice to reduce the remaining eastern districts rather than leave them in insurgent hands.',
      what: 'December 2016 was the month of the reduction. Formations loyal to the Syrian government, aided by Russia, seized successive neighbourhoods in the east. The share of the enclave still held by the insurgents shrank as the month went on. Those fighters then quit the last streets they occupied. The recapture of all of Aleppo, east as well as west, was complete before the month was out.',
      consequence: 'When that departure was finished, one authority again controlled the whole city. The enclave that had faced the government across a broken line no longer stood as a separate hold. Russia’s part in the offensive ended, for this battle, with Aleppo back in the hands of the government that had lost its eastern half. The close of the fight is that restoration in December 2016.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Aleppo_(2012%E2%80%932016)', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-38294488', publisher: 'BBC' },
  ],
  story: {
    cause: "Rebel gunmen gripped eastern Aleppo. Syria’s government intended to win that half again.",
    what: "That December, government columns with Russian help retook Aleppo’s east. The rebel half was the prize.",
    consequence: "Rebels who had clung to those districts quit them. The government was master of the city.",
  },
};


export const cyprus1974: EraEvent = {
  id: 'cyprus_1974',
  date: '1974-07-20',
  precision: 'day',
  title: 'Turkey invades Cyprus',
  kind: 'invasion',
  fronts: ['mediterranean'],
  countries: ['Turkey', 'Cyprus', 'Greece'],
  figures: [],
  note: 'Wikipedia dates a ceasefire to 22 July and says Turkish forces then held a narrow path between Kyrenia and Nicosia. The BBC page also dates a ceasefire to 22 July, and it says Nicosia saw most of the fighting on the day of the landing, including a battle for the airport. That airport fight and the path between the towns are not the same statement, so no march is drawn. Shares of the island taken in August are printed differently and are not used above. Nikos Sampson is the man the coup installed. He is not given a life, because he is not the commander of the defence that day. Archbishop Makarios is the president who was removed, not a commander of the landing.',
  mapNote: 'Kyrenia, on the northern coast of Cyprus, where Turkish troops landed on 20 July 1974.',
  levels: {
    primary: {
      cause: 'A coup backed by Greece had removed President Makarios in Cyprus, and Turkey treated that seizure as a danger to Turkish Cypriots.',
      what: 'On 20 July 1974 Turkish troops landed at Kyrenia on the northern coast and opened the invasion of the island.',
      consequence: 'The landing left Turkish forces in the north, and a ceasefire was declared within days of the first troops coming ashore.',
    },
    secondary: {
      cause: 'Archbishop Makarios lost the presidency only days before the ships sailed. Officers who took his place had support from Greece, and the Turkish Cypriot community feared a drive towards union with the Greek state. That fear sent an army across the water to the northern shore. The quarrel was a fresh overthrow, not a routine scrap between patrols.',
      what: 'Shortly before sunrise the invaders came onto the beach beside the northern port. Local soldiers were already defending that coastline and met the incoming parties with resistance. The morning was 20 July 1974, and the port was Kyrenia. A foreign army stood on Cypriot soil before the day was old.',
      consequence: 'On 22 July a ceasefire halted the shooting, yet the soldiers who had arrived by sea were not removed from the island. Diplomats then tried to mend the political damage. The July operation left Turkey with a military foothold that the pause in fire did not cancel.',
    },
    university: {
      cause: 'Strain between the two communities was already long-standing when the head of the republic was forced out. A seizure sponsored in Greece pushed Archbishop Makarios aside and put Nikos Sampson in the presidential office. Residents of the Turkish Cypriot community read the installation as a step to union with Greece and a slight to their own standing. Turkey described the dispatch of soldiers as protection for that community after the overthrow. The chain is the coup, the alarm, and then an armed reply five days after Makarios fell.',
      what: 'The assault opened on a Saturday morning. Heavily armed parties came ashore at the northern harbour town before daylight and at once met Greek and Greek Cypriot resistance. A flotilla had carried the men and their vehicles to that coast. Kyrenia is the town where the beach landing is fixed, and 20 July 1974 is the date. The action was an invasion of the island, not a police measure inside a single neighbourhood.',
      consequence: 'Fighting paused on 22 July, when a ceasefire was obtained, and the men who had landed still held ground in the north. Later conversations among the governments did not restore the position that existed before the flotilla sailed. The figure installed by the coup did not become a lasting settlement. What remained after the pause was a Turkish military presence on Cyprus, begun by the July landing.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Turkish_invasion_of_Cyprus', publisher: 'Wikipedia' },
    { url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/july/20/newsid_3866000/3866521.stm', publisher: 'BBC' },
  ],
  story: {
    cause: "A takeover with Greek support ousted President Makarios on Cyprus. Turkey treated that grab as a threat to Turkish Cypriots.",
    what: "Turkish fighters waded in at Kyrenia. That splash began the assault on the island.",
    consequence: "Turkish fighters kept a foothold there. A truce arrived soon after the opening wave.",
  },
};

export const berlinAirlift1948: EraEvent = {
  id: 'berlin_airlift_1948',
  date: '1948-06-26',
  precision: 'day',
  title: 'Allies begin the Berlin Airlift',
  kind: 'siege',
  fronts: ['german_lands'],
  countries: ['Soviet Union', 'United States', 'United Kingdom'],
  figures: [],
  note: 'The Office of the Historian dates Operation Vittles to 26 June 1948 and Britain’s Operation Plainfare to two days later, and it ends the blockade on 12 May 1949. Wikipedia dates the airlift from 26 June 1948 to 30 September 1949 and the blockade from 24 June 1948 to 12 May 1949. The September date is the end of the extra flights, so the card stops when the roads reopened. The currency is called the Deutschmark on one history and the Deutsche Mark on the other, so the card says only a new currency. Tonnage is not the same and is not used above. General Lucius D. Clay is named on both pages, once as the officer who reported that the western powers must stay, and once in a list of commanders. Those are not the same act, so no life is added. Tempelhof is an airfield inside Berlin, not a second town.',
  mapNote: 'Berlin, where Allied aircraft supplied the western sectors after the Soviet Union closed the land routes in June 1948.',
  levels: {
    primary: {
      cause: 'Western authorities introduced a new currency in their German zones, and the Soviet Union then closed the roads and railways into Berlin.',
      what: 'On 26 June 1948 the United States began flying food and fuel into the western sectors, and Britain joined the supply flights.',
      consequence: 'Those flights kept the western sectors supplied, and on 12 May 1949 the Soviet Union lifted the blockade of the land routes.',
    },
    secondary: {
      cause: 'A new currency was put into circulation in the western occupation zones, including the western part of the old capital. The Soviet government treated that money as a challenge and shut the roads, the rail lines, and the water links that fed the city. The closure was meant to make the western presence impossible to maintain. The quarrel was over currency and control, not over a single checkpoint.',
      what: 'American crews opened an air bridge on 26 June 1948 under the name Operation Vittles, carrying food and fuel to the cut-off districts. British crews followed within two days under their own operation. Aircraft, not lorries, became the means of supply. The cargo was everyday provision for the people inside the western sectors.',
      consequence: 'Through the winter the planes continued, and the districts did not starve. On 12 May 1949 Soviet authorities reopened the land approaches and the blockade ended. The western presence in the city survived the attempt to squeeze it out. The air bridge had done what the closed roads could not.',
    },
    university: {
      cause: 'Postwar Berlin sat deep inside the Soviet occupation zone, while three western powers held sectors of the city itself. In June 1948 those powers extended a new currency into their zones and into West Berlin without Soviet consent. The reply was a stop on rail, road, and canal traffic into the western sectors, begun on 24 June. Electricity and regular coal deliveries were also put at risk by that closure. The blockade was a test of whether the western sectors could be supplied at all once the surface routes were shut.',
      what: 'Two days after the routes closed, the United States started flying provisions in. The first American flights, called Operation Vittles, left on 26 June 1948 with food and fuel. The United Kingdom began its own flights, Operation Plainfare, two days after that. Over the months that followed, the airlift grew into a continuous service to the isolated sectors. The method was aerial supply, organised to replace the trains and barges the blockade had stopped.',
      consequence: 'The aerial service lasted through the cold months and kept the western sectors stocked. Soviet forces ended the land blockade on 12 May 1949 and surface traffic could move again. The flights themselves went on after that date in order to build a reserve, but the crisis of the closed city ended when the roads reopened. Western administration of its sectors had not been abandoned.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Berlin_Blockade', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/milestones/1945-1952/berlin-airlift', publisher: 'Office of the Historian' },
  ],
  story: {
    cause: "Western officials issued fresh money in their German zones. The Soviet Union then blocked roads and rails into Berlin.",
    what: "The United States started cargo runs of food and fuel. Britain joined those cargo runs into the western sectors.",
    consequence: "Those cargo runs kept the western sectors stocked. The following May the Soviet Union reopened overland travel.",
  },
};

export const mogadishu1993: EraEvent = {
  id: 'mogadishu_1993',
  date: '1993-10-03',
  precision: 'day',
  title: 'American raid in Mogadishu',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['United States', 'Somalia'],
  figures: [],
  note: 'Wikipedia dates the battle 3 to 4 October 1993 and spells the Somali leader Mohamed Farrah Aidid. The BBC spells him Mohamed Farah Aideed, dates the fighting from 3 October 1993, and says the operation ran for 17 hours, with the helicopters down at 16:20 and 16:40. The second calendar day, the clock times, and the two spellings are not used above. Eighteen American dead appear in both histories and are stated above. William F. Garrison is in the Wikipedia list of commanders and not in the BBC narrative, so no life is added. Michael Durant is named as a pilot on one page and as a captive on the other, which is not the same command.',
  mapNote: 'Mogadishu, where a United States raid on 3 October 1993 ended with two helicopters shot down and eighteen Americans killed.',
  levels: {
    primary: {
      cause: 'United States troops in Somalia set out to seize associates of a Mogadishu faction leader after United Nations peacekeepers had been killed.',
      what: 'On 3 October 1993 the raid in Mogadishu went wrong, Somali fighters shot down two helicopters, and eighteen American soldiers were killed.',
      consequence: 'The fighting lasted far longer than a quick arrest, and those American deaths became the cost of the battle.',
    },
    secondary: {
      cause: 'A Somali faction in the capital had been blamed for the deaths of peacekeepers earlier that summer, and American special units were sent to catch men close to its leader. The target of the October raid was that circle, inside a hostile quarter of the city. The mission sat inside a wider United Nations effort that had already turned from famine relief towards armed pursuit.',
      what: 'The airborne strike opened on 3 October 1993 and was expected to finish in about an hour and a half. It ran on for many hours instead. Fighters on the ground brought down two Black Hawk helicopters, and the soldiers around the wrecks were pinned in the streets. Eighteen Americans died in the fighting before a relief column reached the survivors.',
      consequence: 'What had been planned as a short grab became an urban battle watched around the world. The losses in the capital damaged support for keeping American forces in Somalia. In the months that followed, those forces were withdrawn. The October raid is the event that broke the mission.',
    },
    university: {
      cause: 'The Somali capital was already a battlefield of clan militias when foreign troops shifted from feeding the hungry to hunting a faction chief. After Pakistani soldiers were killed at a weapons site in June, the United Nations blamed the Somali National Alliance and its leader. American rangers were then committed to seize people around that leader. The October plan grew from that hunt, and from a belief that a small daylight raid could lift the wanted men out of a crowded neighbourhood.',
      what: 'On 3 October 1993 helicopters put the assault teams onto their targets in Mogadishu. The arrest itself was not the whole story. Ground fire knocked down two of the Black Hawks, one after the other, and the crash sites became the fight. A rescue force had to fight through the city into the next morning. Eighteen American soldiers were dead by the time the survivors were taken out of the streets.',
      consequence: 'The episode ended the confidence that elite units could police Mogadishu at small cost. Political support in Washington for staying in Somalia weakened once the dead were known. American forces left the country in the months after the raid, and the United Nations mission they had backed also drew down. The battle of 3 October 1993 is remembered for the helicopters lost over the city and for that departure.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mogadishu_(1993)', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/articles/c4gx0jw5v1lo', publisher: 'BBC' },
  ],
  story: {
    cause: "American fighters in Somalia went to grab a Mogadishu chief’s aides. United Nations peacekeepers had been slain.",
    what: "The Mogadishu raid turned sour. Somali gunmen downed two helicopters. Eighteen American fighters died.",
    consequence: "The clash dragged on well past any swift snatch. Those American deaths were the price paid.",
  },
};

export const dili1975: EraEvent = {
  id: 'dili_1975',
  date: '1975-12-07',
  precision: 'day',
  title: 'Indonesia invades East Timor',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Indonesia', 'East Timor'],
  figures: [],
  note: 'History.com says the Portuguese left in August 1975, that a republic was proclaimed on 28 November, and that more than 100,000 East Timorese died in the early occupation. Wikipedia dates the operation from 7 December 1975 and prints a wider death range, plus later landings at Liquisa and Maubara on Christmas Day. Those earlier days, the death figures, and Liquisa and Maubara are not used above. Suharto is the man History.com says ordered the invasion. On the Wikipedia page he is listed among commanders and is the president who spoke with American leaders on 6 December about possible action. Those are not the same act, so no life is added.',
  mapNote: 'Dili, where Indonesian forces landed on 7 December 1975, and Baucau, which a second force captured on 10 December.',
  levels: {
    primary: {
      cause: 'A local government held East Timor, and Indonesia decided that government would be removed by an armed invasion.',
      what: 'On 7 December 1975 Indonesian forces bombarded Dili and landed troops in the city, and on 10 December they captured Baucau.',
      consequence: 'Indonesian troops held Dili and Baucau, and those landings opened an occupation of East Timor that lasted years.',
    },
    secondary: {
      cause: 'Authorities formed inside East Timor were the rulers Indonesia meant to overthrow. The instrument was a prepared assault, with warships, parachute soldiers, and men sent onto the beaches, rather than talks left to run. What produced the December operation was that choice to end their rule by force. The territory’s government was the target of the landing.',
      what: 'Naval gunfire hit Dili on 7 December 1975. Indonesian soldiers came into the city from the water, and paratroopers dropped on it from aircraft. That city was where the invasion began. On 10 December another body of troops captured Baucau, the next large town. The order is Dili on the first date and Baucau on the second.',
      consequence: 'Soldiers of Indonesia stayed after Baucau fell. Resistance in the territory did not finish during that December week, and the occupation begun by the landings continued for many years. Capturing the two towns opened Indonesian rule. It was not a raid that packed up and left.',
    },
    university: {
      cause: 'The assault belongs to a decision in Indonesia that the authorities then standing in East Timor had to be destroyed. Those authorities were the obstacle. Clearing them required a seaborne and airborne attack in strength, because anything smaller would have left them governing the territory. The shared cause is that decision to overthrow them by direct military force in December 1975, carried out as an invasion rather than as a police measure.',
      what: 'Hostilities at the city opened on 7 December 1975 with shells fired into Dili from the sea. Airborne parties descended while other units came off the water, so the blow arrived by two routes together. Dili is the first city of the operation. On 10 December the next prize was Baucau, taken by a further formation. From Dili to Baucau is the order of the invasion across those dates.',
      consequence: 'Once Baucau was in Indonesian hands, garrisons sat in both towns and the landing had turned into foreign rule. Armed opposition continued past that week, and Indonesian control of East Timor ran on for years after December 1975. The coastal captures did not close the conflict. They began the period in which an outside army held the towns and local fighters kept up the struggle beyond them.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Indonesian_invasion_of_East_Timor', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/december-7/indonesia-invades-east-timor', publisher: 'History.com' },
  ],
  story: {
    cause: "A home government ruled East Timor. Indonesia chose to remove it by armed invasion.",
    what: "Indonesian fighters shelled Dili and came ashore there. Days later they seized Baucau.",
    consequence: "Indonesian fighters gripped Dili and Baucau. Those assaults began years of occupation in East Timor.",
  },
};

export const havana1959: EraEvent = {
  id: 'havana_1959',
  date: '1959-01-01',
  precision: 'day',
  title: 'Batista flees Cuba',
  kind: 'rising',
  fronts: ['americas'],
  countries: ['Cuba'],
  figures: [],
  note: 'History.com dates Castro’s entry into Havana to 7 January 1959. Wikipedia dates Guevara and Cienfuegos entering Havana to about 2 January, and Castro’s own arrival to 8 January, after a march from Santiago de Cuba. Those days, and Santiago, are not used above. Che Guevara is named for the 1956 landing on the History.com page and for Santa Clara on the Wikipedia page, which is not the same act, so no life is added. Fidel Castro already has a life for the Bay of Pigs. Manuel Urrutia is the new president on both pages. He is not a commander of the fighting, so no life is added.',
  mapNote: 'Havana, the Cuban capital rebel forces entered after Fulgencio Batista fled the country on 1 January 1959.',
  levels: {
    primary: {
      cause: 'Fidel Castro’s rebels had been fighting to end Fulgencio Batista’s hold on power in Cuba.',
      what: 'On 1 January 1959 Batista fled Cuba for the Dominican Republic as that rebellion prevailed.',
      consequence: 'Rebel forces entered Havana after the flight, and a new president took office in Cuba.',
    },
    secondary: {
      cause: 'A guerrilla challenge associated with Fidel Castro had been wearing down Fulgencio Batista’s government. By the time of the flight that challenge was strong enough to make the ruler’s position impossible. The New Year departure follows from the rebellion’s success against the government he headed. Batista left because the insurgents were winning the country.',
      what: 'The day of the exit was 1 January 1959. Fulgencio Batista departed Cuba by aircraft, and the state that received him was the Dominican Republic. The rebellion identified with Fidel Castro was the force that had made the island untenable for him. His going is the event the date marks.',
      consequence: 'With the dictator gone, rebel units moved into Havana, the capital. Manuel Urrutia became president in the place Batista had left. The old government did not come back. Cuba passed to the revolutionary side that had driven him out, and the capital was in rebel hands after the flight.',
    },
    university: {
      cause: 'The flight sits at the end of an insurgency, not at the start of one. Armed opposition linked to Fidel Castro had spent years against Fulgencio Batista, and by the eve of the flight that opposition had the upper hand. The rebellion’s success made the ruler’s continuance impossible. The cause of 1 January is the rebellion’s victory over the government he headed. No foreign expedition is required to explain why he went.',
      what: 'Departure came on 1 January 1959. Fulgencio Batista left the island for the Dominican Republic, quitting the office the rebellion had been raised to destroy. The movement around Fidel Castro was the challenge that produced the exit. The act dated that day is the flight from Cuba. The Dominican Republic is the refuge he reached, and staying had become impossible once the rebellion had the upper hand.',
      consequence: 'After the ruler had gone, fighters of the rebellion came into Havana and a successor president, Manuel Urrutia, was put in office. The dictatorship did not survive the departure. What the day opened was revolutionary government in Cuba, with the capital entered by the side that had won and the man who had ruled already out of the country. The presidency changed hands in the wake of the flight.',
    },
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/january-1/batista-forced-out-by-castro-led-revolution', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/Cuban_Revolution', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "Fidel Castro’s rebels were struggling to finish Batista’s grip on Cuba. Ending his power was their aim.",
    what: "That January day Batista bolted from Cuba. He made for the Dominican Republic as the revolt succeeded.",
    consequence: "Rebel fighters walked into Havana once he had gone. A fresh president began to govern Cuba.",
  },
};

export const sinoVietnamese1979: EraEvent = {
  id: 'sino_vietnamese_1979',
  date: '1979-02-17',
  precision: 'day',
  title: 'China invades Vietnam',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['China', 'Vietnam'],
  figures: [],
  note: 'Wikipedia dates the fighting from 17 February to 16 March 1979, gives a Chinese force of about 200,000, and names Lạng Sơn, Cao Bằng, Đồng Đăng, and Lào Cai. History.com says the invaders were repulsed in nine days and names no town. HistoryNet says Chinese 55th Army attacked to seize Dong Dang and was to continue toward Lang Son. EBSCO names Dong Dang just north on the road from Lang Son to China, and says Chinese troops entered Lang Son. The length, the troop figure, and Cao Bằng and Lào Cai are not used above. Deng Xiaoping is named only on the Wikipedia page, so no life is added.',
  mapNote: 'Đồng Đăng and Lạng Sơn, the Vietnamese towns on the Chinese line of attack in February and March 1979.',
  levels: {
    primary: {
      cause: 'Vietnam had invaded Cambodia and brought down the government there, and China treated that campaign as a reason to strike.',
      what: 'On 17 February 1979 China sent troops into Vietnam and opened the invasion.',
      consequence: 'Chinese forces did not stay in possession of Vietnam after the fighting of that invasion ended.',
    },
    secondary: {
      cause: 'The attack grew out of Vietnam’s war in Cambodia. Vietnamese soldiers had entered that country and ended the rule they found there, and China regarded the Cambodian campaign as an injury that required a military reply. Invading Vietnam was the reply. The cause is that prior war, not a dispute that began on the morning the columns moved.',
      what: 'Fighting opened on 17 February 1979, when Chinese soldiers went into Vietnam in force. The stroke was an invasion by a national army, aimed at Vietnam, in the period after the Cambodian campaign. It was a committed offensive, not a patrol stepped across a fence and called back the same hour.',
      consequence: 'China did not keep the country it had entered. The formations that crossed into Vietnam were not left there as a standing army of occupation. When the attack had run its course, Chinese possession of Vietnamese ground did not remain. Vietnam was still a separate state at the end.',
    },
    university: {
      cause: 'Cambodia is the earlier conflict placed before China’s blow. Vietnam had marched into that country and destroyed the administration in power, and China treated that overthrow as a provocation. The answer was soldiers rather than a protest alone. The February invasion of Vietnam follows from the Cambodian campaign. The grievance that explains the offensive is Vietnam’s war in the neighbouring country, and the instrument was a Chinese army.',
      what: 'The offensive began on 17 February 1979. Chinese formations entered Vietnam, and the scale was a national army committed against a neighbouring state. The ground of the attack was Vietnamese territory. This was the military expression of the anger over Cambodia, carried by troops in the field. The calendar day is the opening of that invasion, and the deed is the entry of those formations.',
      consequence: 'No lasting Chinese administration of Vietnam came out of the attack. Units that had gone in did not remain to govern the country, and the invasion closed without a permanent hold on its soil. Vietnam was independent of China when the guns stopped. The invasion ended without Chinese rulers left in charge of the state they had struck. Possession of Vietnam was not the outcome.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sino-Vietnamese_War', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/february-17/china-invades-vietnam', publisher: 'History.com' },
    { url: 'https://historynet.com/sino-vietnamese-war-1979/', publisher: 'HistoryNet' },
    { url: 'https://www.ebsco.com/research-starters/history/china-invades-vietnam/', publisher: 'EBSCO' },
  ],
  story: {
    cause: "Vietnam had invaded Cambodia and toppled its government. China took that campaign as cause to hit back.",
    what: "China hurled fighters into Vietnam. The invasion was under way.",
    consequence: "Chinese fighters did not remain masters of Vietnam. Once the invasion’s fighting ended, they were gone.",
  },
};

export const pusan1950: EraEvent = {
  id: 'pusan_1950',
  date: '1950-08',
  precision: 'month',
  title: 'United Nations forces hold the Pusan Perimeter',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['North Korea', 'South Korea', 'United States'],
  figures: [],
  note: 'Wikipedia dates the battle from 4 August to 18 September 1950 and gives strengths of about 140,000 United Nations troops and 98,000 North Korean troops. It also names Taegu, Masan, Pohang, and the Naktong River. The History.com account says the allies had been pushed to the Pusan Perimeter by early August and that they held through August and into September, and it does not print those days, strengths, or towns. Walton Walker is named on the Wikipedia page only, so no life is added. Douglas MacArthur already has a life. Wikipedia says the port is Busan, then spelled Pusan. History.com prints Pusan and does not print Busan.',
  mapNote: 'Pusan, the south-eastern Korean city around which United Nations forces held a defensive line in August and September 1950.',
  levels: {
    primary: {
      cause: 'North Korean columns had driven United Nations troops down the Korean peninsula in the weeks after the invasion of June 1950.',
      what: 'In August 1950 the retreat ended on the Pusan Perimeter, a defence in the south-eastern corner of Korea around Pusan.',
      consequence: 'Further attacks through August and into September failed to break that line, which held until the landing at Inchon on 15 September.',
    },
    secondary: {
      cause: 'The summer drive from the north had pushed the allied army into a corner of the peninsula, the sea close behind it and little open ground left to trade for time. Reinforcement was still arriving, but the front itself had run out of room to fall back without giving up the last large foothold in the south.',
      what: 'August 1950 is when that corner became the Pusan Perimeter, a defensive belt around Pusan. American, South Korean, and other United Nations units met repeated North Korean blows along it and stopped the advance from going any farther. The northern columns did not pass the belt.',
      consequence: 'September did not bring a collapse of the belt. Northern attacks continued and still failed to punch through. The line stayed intact until a landing at Inchon on 15 September changed the campaign, after which the force inside the belt was no longer shut in.',
    },
    university: {
      cause: 'By the opening of August the northern army’s long drive down the peninsula had crowded United Nations formations into the south-east. That was the ground on which they turned from retreat to a stand, with the campaign’s remaining room measured in a small corner of Korea rather than in the width of the country they had crossed since June. The June invasion had driven them into that corner.',
      what: 'The stand is known as the Pusan Perimeter. Through the rest of August, and on into the following month, northern assaults struck that belt again and again. They did not break it, and they did not reach past Pusan. The defensive fight in that corner is the battle’s substance, a refusal to be pushed off the last ground. Pusan itself stayed in United Nations hands.',
      consequence: 'Relief came from a landing elsewhere, not from a slow march back up the roads already lost. On 15 September forces came ashore at Inchon, and the shape of the campaign changed. The troops who had held the south-eastern belt were no longer contained by it, and the northern advance that had made the belt necessary was at an end. The belt had served its purpose.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Pusan_Perimeter', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/inchon', publisher: 'History.com' },
  ],
  story: {
    cause: "Northern spearheads shoved United Nations fighters toward Korea’s toe. The drive followed that summer’s opening strike.",
    what: "By late summer the backward rush halted at the Pusan Perimeter. A shield hugged the southeastern tip beside Pusan.",
    consequence: "Fresh blows into early autumn could not crack that cordon. It lasted up to the seaborne blow at Inchon.",
  },
};

export const vukovar1991: EraEvent = {
  id: 'vukovar_1991',
  date: '1991-11-18',
  precision: 'day',
  title: 'Vukovar falls',
  kind: 'siege',
  fronts: ['balkans'],
  countries: ['Croatia', 'Yugoslavia'],
  figures: [],
  note: 'Wikipedia dates the siege from 25 August to 18 November 1991 and calls the length 87 days. The encyclopedia page says the army had surrounded the town by late August and that the artillery assault lasted eighty-six days before the fall on 18 November. Those lengths are not used above. Wikipedia gives about 1,800 defenders and as many as 36,000 attackers, and it names Slobodan Milošević and Franjo Tuđman. The encyclopedia page does not give those strengths or those two presidents, so no life is added. People taken from the hospital and killed at a farm appear in both, but the counts of the dead are not the same, so no figure is used above. Osijek is the city police had come from on 2 May, not a stage of the assault.',
  mapNote: 'Vukovar, the Danube town in eastern Croatia that fell on 18 November 1991 after the Yugoslav army and Serb paramilitaries took it.',
  levels: {
    primary: {
      cause: 'As Yugoslavia split in 1991, the Yugoslav army and Serb paramilitary units pressed into eastern Slavonia, where Vukovar stood.',
      what: 'On 18 November 1991 the siege ended. Vukovar fell, and the Croatian soldiers holding the town centre surrendered.',
      consequence: 'Bombardment had ruined the town. People removed from the hospital were afterwards killed at a farm outside it.',
    },
    secondary: {
      cause: 'Croatia’s separation from the federation had already turned the Danube frontier into a theatre of war by the late summer. Federal regulars ringed the river city and opened a long cannonade, with Serb paramilitary forces beside them. What had begun as a border crisis was now a full siege of a living municipality, and the guns did not lift.',
      what: 'Local defenders kept the inner streets through the autumn weeks. On 18 November that resistance in the central quarter stopped. Croatian combatants there gave up their arms, and the attacking columns came in and occupied the city before the day was out.',
      consequence: 'Little of the older streetscape was left standing after the cannonade. Captives who had sheltered in the medical wards were led away once the occupation began, and they were shot at a rural site just beyond the last buildings of the town.',
    },
    university: {
      cause: 'Dissolution of the wider federation supplied the quarrel, yet this particular community on the Danube had a clock of its own. Federal troops, helped by armed parties raised in Serbia, invested the municipality in the late summer and kept artillery upon it week after week. Holding the eastern river bank mattered to the campaign they were running through Slavonia, so the place was not bypassed or left for later.',
      what: 'The investment closed on 18 November 1991. Fighting inside the municipal centre ceased on that day. The Croatian combatants who were still there laid down their weapons, and the attackers stood in possession of Vukovar rather than halted on its outskirts. Occupation of the municipality, completed before nightfall, was the result, not a truce short of the houses. The surrender itself happened inside the town that day.',
      consequence: 'A shattered municipality was what the bombardment left behind, with whole blocks reduced to wreckage. In the days after the capitulation, persons who had been inside the clinic were carried off and put to death on farmland past the houses. The killing belongs to the aftermath of the fall, once possession of the city had already passed to the attacking force. The clinic killings followed that change of possession.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Vukovar', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/vukovar', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Yugoslavia was breaking apart in 1991. Yugoslav troops and Serb irregulars pushed into eastern Slavonia toward Vukovar.",
    what: "The siege closed. Vukovar fell, and Croatian fighters in the town centre gave up.",
    consequence: "Shelling had wrecked the town. People taken from hospital were later slain at a farm.",
  },
};

export const romania1989: EraEvent = {
  id: 'romania_1989',
  date: '1989-12-22',
  precision: 'day',
  title: 'Ceaușescu’s government falls',
  kind: 'rising',
  fronts: ['eastern_europe'],
  countries: ['Romania'],
  figures: ['nicolae_ceausescu'],
  note: 'History.com dates the Timișoara shooting as three days before 22 December, which would be 19 December. Wikipedia places the army in Timișoara’s streets on 17 December, with gunfire that night. Neither day is used above. History.com says the couple were executed by a firing squad after a conviction for mass murder. Wikipedia says they were tried on charges of genocide and executed on Christmas Day 1989, and it names Târgoviște as the place of capture. The squad, the charges, and that town are not used above. Elena is named on the Wikipedia page. History.com says his wife, so the life does not depend on her given name. Victor Stănculescu is on the Wikipedia page only.',
  mapNote: 'Timișoara, where the rising opened, and Bucharest, which Nicolae Ceaușescu fled on 22 December 1989.',
  levels: {
    primary: {
      cause: 'The rising began in Timișoara, where the authorities fired on crowds, and the trouble then ran on towards Bucharest.',
      what: 'On 22 December 1989 the army took the demonstrators’ side. Nicolae Ceaușescu’s government collapsed, and he left Bucharest by helicopter with his wife.',
      consequence: 'The pair were captured and tried, then executed on 25 December 1989, closing 42 years of communist rule in Romania.',
    },
    secondary: {
      cause: 'Unrest in the western city had been met with gunfire from the forces of order, and the deaths there did not stay a local story. Word of the shooting travelled across the country. The capital soon filled with people who had decided the regime must go, and the crisis moved from the provinces to the seat of power.',
      what: 'The decisive day was 22 December 1989. Rank and file soldiers abandoned the dictator instead of dispersing the crowds. Demonstrators took the party headquarters in the capital, Nicolae Ceaușescu’s administration came apart, and he left Bucharest by helicopter with his wife.',
      consequence: 'Flight from the capital did not save the couple. They were caught and brought before a court. After that swift trial they were put to death on Christmas Day 1989, and Romania’s communist government, in place for forty-two years, was finished.',
    },
    university: {
      cause: 'What opened the December crisis was a provincial confrontation, armed authority against street protests in Timișoara. Shooting there produced casualties and did not exhaust the anger. Within a few days the same revolt had reached the city from which the country was governed, so that a local clash became a national rising against the man at the top. Bucharest, not the western city alone, decided the outcome.',
      what: 'On 22 December 1989 the military in the capital changed sides and stood with the demonstrators. Crowds occupied the party building. The administration disintegrated on that day, and the ruler left with his wife aboard a helicopter from Bucharest. The government that had met the morning did not survive it. By nightfall the ruler was already gone from the party headquarters in the capital city.',
      consequence: 'Capture followed the departure from the capital. A tribunal condemned the couple, and the sentence was carried out on 25 December 1989. Those deaths closed communist rule in Romania, a system that had lasted 42 years. The rising that had started in the west of the country ended, for the ruler and his wife, before that Christmas Day was over. His wife died with him.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Romanian_revolution', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/december-22/romanian-government-falls', publisher: 'History.com' },
  ],
  story: {
    cause: "The rising started in Timisoara, where officials shot at crowds. Trouble then raced on to Bucharest.",
    what: "The army switched to the demonstrators’ side. Nicolae Ceausescu’s rule fell. He fled Bucharest by helicopter with his wife.",
    consequence: "The pair were caught and tried. They died by sentence days later. That closed 42 years of communist rule in Romania.",
  },
};

export const nicolaeCeausescu: EraFigure = {
  id: 'nicolae_ceausescu',
  name: 'Nicolae Ceaușescu',
  role: 'ruler',
  country: 'Romania',
  allegiance: 'Romania',
  note: 'History.com calls him ruler of Romania since 1965 and says he and his wife fled Bucharest by helicopter, were captured, and were executed by a firing squad on 25 December. Wikipedia says he became the country’s leader in 1965, that he fled the party headquarters in Bucharest by helicopter on 22 December, and that the couple were executed on Christmas Day 1989. The firing squad, the charges, and Târgoviște are not used above.',
  bio: {
    primary: 'Nicolae Ceaușescu had ruled Romania since 1965. On 22 December 1989 his government fell. He fled Bucharest by helicopter with his wife and was executed on 25 December.',
    secondary: 'Nicolae Ceaușescu is the Romanian ruler the December collapse names. He had held power since 1965, through the last years of communist government. On 22 December 1989 the army abandoned him, his administration in Bucharest fell, and he left the capital by helicopter with his wife. A court then had the couple put to death on Christmas Day 1989.',
    university: 'Ceaușescu’s role in this record is the leadership that ended in December 1989. He had been Romania’s ruler since 1965. On 22 December his administration in the capital disintegrated, he and his wife left Bucharest aboard a helicopter, and on 25 December 1989 they were executed. That flight and that death are the acts attached to his name. The rising removed the man who had governed the country, and communist rule of forty-two years ended with him.',
  },
  sources: romania1989.sources,
};


export const phnomPenh1979: EraEvent = {
  id: 'phnom_penh_1979',
  date: '1979-01-07',
  precision: 'day',
  title: 'Vietnamese forces take Phnom Penh',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['Vietnam', 'Cambodia'],
  figures: [],
  note: 'History.com says Vietnamese troops invaded in 1978 and gives an estimated two million Cambodian deaths between 1975 and 1978. Wikipedia dates a full-scale invasion from 23 December 1978 and says the country was occupied in two weeks. Those earlier days, the death figure, and the two-week length are not used above. History.com names Pol Pot as the ruler toppled on 7 January 1979. Wikipedia names the Khmer Rouge government. Pol Pot is not given a life. Svay Rieng appears on the Wikipedia page only, so the line stays at Phnom Penh.',
  mapNote: 'Phnom Penh, the Cambodian capital Vietnamese troops entered on 7 January 1979, bringing down the Khmer Rouge government.',
  levels: {
    primary: {
      cause: 'Vietnam went to war with the Khmer Rouge government that held Cambodia, and sent its army to overthrow that rule.',
      what: 'On 7 January 1979 Vietnamese troops entered the capital, Phnom Penh, and brought that government down.',
      consequence: 'Khmer Rouge rule in the capital ended with the entry, and that government did not keep the city.',
    },
    secondary: {
      cause: 'The regime in Cambodia and the state next door had already fallen into open hostilities before the new year. Vietnam chose to finish the rulers in Phnom Penh by committing formations, not by a protest or a border skirmish that could be recalled.',
      what: 'Soldiers from Vietnam came into the city on that January day in 1979. With the columns inside the capital, the administration the Khmer Rouge had built there lost its hold. The capture of the city is the act the date marks.',
      consequence: 'Once the capital was in Vietnamese hands, the former rulers no longer governed from it. Their authority in Phnom Penh was finished by the seizure, and a different administration was put in place afterwards. The occupation of the capital had begun.',
    },
    university: {
      cause: 'What produced the January blow was Vietnam’s choice to destroy the government then ruling Cambodia. That government was the obstacle. Removing it required an invasion in strength, because a smaller blow would have left the Khmer Rouge in possession of the country. The reason for the attack is that choice, carried out by the Vietnamese army as an invasion rather than as a raid across a frontier.',
      what: 'Hostilities at the city reached their decisive hour on 7 January 1979, when Vietnamese units entered Phnom Penh. The capital is the prize of the operation. From the arrival of those units, the Khmer Rouge administration ceased to be the government of the city. The calendar day is the entry, and the deed is the loss of the capital to the army that had invaded.',
      consequence: 'No Khmer Rouge administration of the capital survived the entry. The people who had ruled from Phnom Penh did not remain in possession of it. A successor authority was set up after the city changed hands. The invasion turned a hostile government out of its own capital and left Vietnamese forces holding the seat of power. Cambodia’s capital was no longer theirs after that January day.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Cambodian–Vietnamese_War', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/january-7/pol-pot-overthrown', publisher: 'History.com' },
  ],
  story: {
    cause: "Fighting broke out between two neighbours. Soldiers crossed the border to remove Cambodia’s harsh rulers.",
    what: "In January 1979, advancing troops reached Phnom Penh. They pushed the old leaders out of power.",
    consequence: "Those rulers lost control of Phnom Penh. A new chapter began across the emptied streets.",
  },
};

export const moscow1991: EraEvent = {
  id: 'moscow_1991',
  date: '1991-08-18',
  precision: 'day',
  title: 'Hard-liners detain Gorbachev',
  kind: 'rising',
  fronts: ['eastern_europe'],
  countries: ['Soviet Union'],
  figures: ['boris_yeltsin'],
  note: 'History.com dates the house arrest to 18 August 1991 at a vacation villa in the Crimea and says the coup collapsed after three days. Wikipedia records that communications to the dacha were cut on the afternoon of 18 August, that a state of emergency was to begin on 19 August, and that the committee capitulated within two days. The emergency day, the three-day and two-day lengths, and Foros, which History.com does not name, are not used above. Gennady Yanayev is named on the History.com page as the man who headed the coup leaders. He is not given a life. Mikhail Gorbachev is the president who was detained. He is not a commander of the resistance, so no life is added for him.',
  mapNote: 'Moscow, the city Mikhail Gorbachev was flown to after his release, when the August 1991 coup had failed.',
  levels: {
    primary: {
      cause: 'Hard-line figures in the Soviet government set out to stop Mikhail Gorbachev and to hold him.',
      what: 'On 18 August 1991 they detained Gorbachev in the Crimea, while Boris Yeltsin climbed onto a tank and addressed a crowd.',
      consequence: 'The coup failed. Gorbachev was released from detention and flown back to Moscow.',
    },
    secondary: {
      cause: 'Reform inside the Soviet state had angered senior men in the ministry, the armed services, and the security police. They meant to halt the man at the top and to take the machinery of state for themselves. The plot was an attempt from inside the government, not an invasion by a foreign army.',
      what: 'The day the detention began was 18 August 1991. Mikhail Gorbachev was held at a holiday villa on the Crimean peninsula and pressed to resign. Boris Yeltsin got up on a tank and spoke to the crowd that had gathered against the plot.',
      consequence: 'The committee that had seized the initiative could not make the seizure stick. Gorbachev was let go, put on an aircraft, and brought to Moscow. The putsch was over, and the president they had confined was back in the capital.',
    },
    university: {
      cause: 'The quarrel that explains the August crisis sat inside one state. Mikhail Gorbachev’s changes had split the leadership. Men in the cabinet and the high command judged that those changes were wrecking the union, and they answered by confining their own president. No outside power is required to explain why he was held. The plot was domestic, aimed at the man who had been steering the reforms.',
      what: 'Confinement opened on 18 August 1991 at the holiday house in Crimea, where the president was held and pressed to step down. Boris Yeltsin mounted a tank and spoke to the people around it, defying the committee that had tried to take power. The crowd heard him defy that committee. The public act and the detention belong to the same crisis. He refused the men who had confined the president.',
      consequence: 'Release followed the collapse of the plot. The president was flown to the capital he had been kept from, and that capital was Moscow. The committee lost its claim, and the man it had confined was back in the city. What the crisis destroyed was the authority of the men who had locked him up, not the person they had seized. Crimea was where the detention had been.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/1991_Soviet_coup_d%27%C3%A9tat_attempt', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/august-19/soviet-hard-liners-launch-coup-against-gorbachev', publisher: 'History.com' },
  ],
  story: {
    cause: "Hard-line figures in the Soviet government meant to block Mikhail Gorbachev. They also meant to seize him.",
    what: "They locked Gorbachev in the Crimea. Boris Yeltsin stood on a tank and spoke to the crowd.",
    consequence: "The coup collapsed. Gorbachev was freed and flown home to Moscow.",
  },
};

export const borisYeltsin: EraFigure = {
  id: 'boris_yeltsin',
  name: 'Boris Yeltsin',
  role: 'ruler',
  country: 'Russia',
  allegiance: 'Russia',
  note: 'History.com calls him president of Russia and says he climbed aboard a tank, spoke through a megaphone, and urged the troops not to turn against the people. Wikipedia says he climbed one of the tanks and addressed the crowd, and that protesters in Moscow resisted the coup. The megaphone, the office of president, and the placing of the speech inside Moscow are not all printed twice, so the life keeps the climb onto the tank and the address to the crowd.',
  bio: {
    primary: 'Boris Yeltsin led the resistance to the August 1991 coup. He climbed onto a tank, addressed the crowd, and the attempt to remove Mikhail Gorbachev failed.',
    secondary: 'Boris Yeltsin is the Russian leader the August crisis names. While Mikhail Gorbachev was held in the Crimea, Yeltsin climbed onto a tank and spoke to the crowd. The committee’s seizure failed, and the president they had detained was released and flown to Moscow.',
    university: 'Yeltsin’s part in this record is the public defiance that met the August plot. He mounted a tank and addressed the people while the Soviet president was confined in Crimea. That stand is the act attached to his name. The coup did not hold. Mikhail Gorbachev was released from detention and flown to Moscow, the city the crisis returned him to. The committee that had confined him did not remain in power.',
  },
  sources: moscow1991.sources,
};

export const damascus2024: EraEvent = {
  id: 'damascus_2024',
  date: '2024-12-08',
  precision: 'day',
  title: 'Opposition forces enter Damascus',
  kind: 'invasion',
  fronts: ['anatolia_and_levant'],
  countries: ['Syria'],
  figures: [],
  note: 'The Council on Foreign Relations dates Aleppo’s capture, then Hama on 5 December, Daraa on 6 December, Homs on 7 December, and Damascus on 8 December. Wikipedia dates Homs to 7 December and the end of the Assad government to 8 December, and it describes the entry into Damascus, but it does not give those earlier days for Aleppo, Hama, or Daraa. Those three towns are not on the line. Wikipedia says Bashar al-Assad left from Latakia for Moscow. The Council page does not name that flight, so it is not used above. Ahmed al-Sharaa is the later transitional leader on the Council page. On the Wikipedia page the same name appears in a 6 December interview. Those are not one command of the advance, so no life is added.',
  mapNote: 'Homs, taken by opposition forces on 7 December 2024, and Damascus, which they entered as Bashar al-Assad’s government ended on 8 December.',
  levels: {
    primary: {
      cause: 'Opposition forces were already advancing through Syria against the army of Bashar al-Assad.',
      what: 'On 7 December 2024 they took Homs. They entered Damascus, and on 8 December his government ceased to exist.',
      consequence: 'The administration that had ruled from the capital was gone, and opposition forces held Damascus.',
    },
    secondary: {
      cause: 'A rebel offensive had been breaking the Syrian army’s remaining cities one after another. Homs still stood between that drive and the capital. Taking the city opened the way to Damascus, where Bashar al-Assad’s government still claimed to rule. The drive was already under way.',
      what: 'Control of Homs passed to the opposition on 7 December 2024, after a day of fighting. The columns then came into Damascus. On 8 December Bashar al-Assad’s government came to an end in the capital those columns had entered. That end came in Damascus.',
      consequence: 'With the capital entered and the old administration dissolved, Bashar al-Assad no longer governed Syria from Damascus. The seat of power had changed hands across those two December days. Opposition forces held the city the government had just lost. Holding it completed the advance.',
    },
    university: {
      cause: 'The December advance belongs to a campaign that had already been taking cities before it reached the capital. Homs was the last great city before Damascus. Opposition forces treated that city as the place they had to take before the final move on the seat of government. The cause of the week’s last blows is that drive to finish Bashar al-Assad’s rule by taking the cities in that order.',
      what: 'On 7 December 2024 the opposition secured Homs. From that city they turned toward the capital and entered Damascus. On 8 December Bashar al-Assad’s government ceased to exist. Homs on the seventh and Damascus on the eighth are the two stages of the advance. The capital’s fall is the end of the move that began when Homs was taken the day before. Nothing in that sequence is a siege still open.',
      consequence: 'Possession of Damascus, and the end of the administration that had issued orders from it, closed the offensive. What remained was a capital in opposition hands and a ruler whose government had stopped. The long war that had kept Bashar al-Assad in the capital did not survive that week of December 2024. The city he had governed was no longer his. December closed his rule in the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_the_Assad_regime', publisher: 'Wikipedia' },
    { url: 'https://www.cfr.org/global-conflict-tracker/conflict/conflict-syria', publisher: 'Council on Foreign Relations' },
  ],
  story: {
    cause: "Opposition columns were by then sweeping through Syria. They moved facing Bashar al-Assad’s army.",
    what: "They seized Homs. They walked into Damascus, and his government vanished.",
    consequence: "The rulers who had governed from the capital were finished. Opposition columns were inside Damascus.",
  },
};

export const imjin1951: EraEvent = {
  id: 'imjin_1951',
  date: '1951-04-22',
  precision: 'day',
  title: 'Chinese forces cross the Imjin',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United Kingdom', 'China'],
  figures: ['james_carne'],
  note: 'Wikipedia dates the battle 22–25 April 1951, calls it the Battle of Solma-ri, and says Lieutenant-Colonel James P. Carne ordered the Gloucestershire companies towards the British lines on the morning of 25 April, after which the rest of the battalion surrendered and were taken prisoner, including Carne. The National Army Museum gives the same span of dates, says Chinese infantry waded the Imjin on the night of 22 April, and says that after the other battalions withdrew the Glosters, still encircled, received permission to break out and that most were captured. The U.S. Army Center of Military History places the isolated Gloster battalion at Solma-ri. The morning order, Carne’s own capture, and the Korean place-name are not in the museum prose, so the life keeps the command of the battalion. Hill 235 is a hill, not a town. Seoul is the city the offensive was meant to reach.',
  mapNote: 'Solma-ri, the Korean village of the Gloucestershire stand after Chinese infantry crossed the Imjin on the night of 22 April 1951.',
  levels: {
    primary: {
      cause: 'A Chinese spring offensive in Korea was meant to break the United Nations line and push the front back towards Seoul.',
      what: 'On the night of 22 April 1951 Chinese infantry crossed the Imjin River, and the fighting continued until 25 April.',
      consequence: 'The Gloucestershire battalion was surrounded and most of its soldiers were captured, and the offensive aimed at Seoul was checked.',
    },
    secondary: {
      cause: 'United Nations columns had carried the front northwards in the first months of 1951, close enough that a further enemy success could threaten the South Korean capital. Chinese commanders answered with a broad counter-stroke, meant to smash that front and open a road to the city. A British brigade, with a Belgian battalion attached, held the hills beside the river where the blow would fall. The attack was a set-piece offensive by a large Chinese force.',
      what: 'Infantry struck the south bank on the night of 22 April 1951. The Gloucestershire battalion on the left took the heaviest pressure and was forced onto one hill, while fusiliers and riflemen fought along the same stretch. A Belgian battalion in the brigade was also in the fight and had to shift its ground. Guns and tanks, including the Hussars’ Centurions, tried to keep a path open behind the infantry. The engagement ran on through 25 April.',
      consequence: 'Neighbouring battalions left the forward hills and got clear under the cover of armour. The Gloucestershire soldiers were still ringed in. They were allowed to try to break out, and most of them were taken prisoner. The drive on the capital failed. Holding that river sector had given the wider front time to steady itself.',
    },
    university: {
      cause: 'The operational problem in April 1951 was a front that had climbed back up the peninsula after the winter disasters and now sat within a short march of the South Korean capital. A Chinese army was committed to crack that line in a spring attack and to recover the initiative lost in the earlier United Nations advances. One wing of the blow fell on a British brigade whose battalions, with a Belgian unit among them, held hilltops beside the Imjin. That river sector lay on the approach the attackers needed if they were to rupture the line and reach Seoul. The offensive was prepared as a massed assault.',
      what: 'The action opened at night on 22 April 1951. Chinese infantry closed on the British companies along the Imjin. On the left the Gloucestershire battalion was compressed onto a single feature and then surrounded, while the fusiliers and the riflemen fought to keep a withdrawal road. The Belgian detachment changed position under pressure as the brigade’s line bent. Centurion tanks of the Hussars and the brigade’s guns spent the following days trying to cover the infantry. It was not a clash that ended before dawn. The fighting continued until 25 April, with repeated assaults on the encircled battalion.',
      consequence: 'When the order to leave came, the battalions that could still move marched off under tank cover, carrying wounded with them. The Gloucestershire battalion remained inside the ring. A breakout was then permitted, and most of those men were captured. The larger aim, a rupture of the United Nations line and a path to the capital, was not achieved on this sector. The price was a brigade badly hurt, and a battalion largely in enemy hands, in exchange for time on a front that reformed behind the river.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_the_Imjin_River', publisher: 'Wikipedia' },
    { url: 'https://www.nam.ac.uk/explore/battle-imjin', publisher: 'National Army Museum' },
    { url: 'https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/korea/ebb/ch23.htm', publisher: 'U.S. Army Center of Military History' },
  ],
  story: {
    cause: "China’s spring push aimed to crack the United Nations line. Commanders hoped to shove the front back toward Seoul.",
    what: "That April night Chinese foot soldiers crossed the Imjin. The clash ran on for several nights.",
    consequence: "The Gloucestershire battalion was encircled. The bulk of its fighters were taken. The drive toward Seoul was halted.",
  },
};

export const jamesCarne: EraFigure = {
  id: 'james_carne',
  name: 'James Carne',
  role: 'colonel',
  country: 'United Kingdom',
  allegiance: 'United Kingdom',
  note: 'Wikipedia gives his name as James P. Carne and James Power Carne, says he ordered the companies to make for the British lines on the morning of 25 April, and says he was among those taken prisoner. The National Army Museum calls him Lieutenant-Colonel James Carne and says he commanded the 1st Battalion The Gloucestershire Regiment. The morning order, the Victoria Cross, and his own capture are not stated in the museum’s prose, so the life keeps the command.',
  bio: {
    primary: 'James Carne commanded the 1st Battalion of the Gloucestershire Regiment when Chinese infantry crossed the Imjin on the night of 22 April 1951.',
    secondary: 'Lieutenant-Colonel James Carne led the Gloucestershire battalion in the British brigade posted along the Imjin. Chinese infantry waded that river on the night of 22 April 1951, and the engagement continued until 25 April. His battalion was pressed onto a hill and then surrounded, while other units of the same brigade eventually left the forward ground. He is the officer named in command of those soldiers through the days of the crossing.',
    university: 'Carne’s part in the battle is command of the Gloucestershire battalion on the Imjin. He led the 1st Battalion inside the British brigade that held the hills south of the river. Chinese infantry opened the attack on the night of 22 April 1951, and the fighting ran through 25 April. Other battalions of the brigade eventually left the forward hills. The Gloucestershire soldiers stayed encircled, and most of them were taken prisoner. Carne is the lieutenant-colonel named at the head of that battalion for the length of the battle, from the night of the crossing to the last day on the hill.',
  },
  sources: imjin1951.sources,
};

export const georgia2008: EraEvent = {
  id: 'georgia_2008',
  date: '2008-08-08',
  precision: 'day',
  title: 'Russia and Georgia fight over South Ossetia',
  kind: 'invasion',
  fronts: ['black_sea'],
  countries: ['Russia', 'Georgia'],
  figures: [],
  note: 'Wikipedia says Georgian army units entered the South Ossetian conflict zone on 7 August and took most of Tskhinvali within hours, and that Russia began a full-scale invasion on 8 August. History.com dates the shooting war to 8 August 2008, places the Georgian attack on Tskhinvali just before midnight after a ceasefire declared on 7 August, and dates a ceasefire to the early hours of 13 August. Wikipedia dates a ceasefire negotiated on 12 August. Those clocks and ceasefire days are not used above. Gori, Zugdidi, Senaki, and Poti are named only on the Wikipedia page, so the point stays at Tskhinvali. Mikheil Saakashvili is named on both pages, but the order to strike Tskhinvali is not given to him in the same words, so no life is added.',
  mapNote: 'Tskhinvali, the South Ossetian city Georgian forces struck as the fighting of August 2008 became a war between Russia and Georgia.',
  levels: {
    primary: {
      cause: 'Georgia and the separatist region of South Ossetia were already exchanging fire when Russian troops joined the fighting.',
      what: 'On 8 August 2008 the clash became a war between Russia and Georgia, after Georgian forces had attacked Tskhinvali.',
      consequence: 'Russian forces pushed beyond the disputed region into Georgia, and a ceasefire followed within days.',
    },
    secondary: {
      cause: 'South Ossetia had been outside Tbilisi’s practical control since the wars that followed Georgian independence, with Russian backing for the separatist authorities. Shelling between Georgian troops and South Ossetian fighters rose through the first days of August. Georgia then sent soldiers into the conflict zone and struck the regional capital. Moscow treated that blow as the occasion for a military intervention.',
      what: 'The day the confrontation became a war between the two states was 8 August 2008. Georgian units had already gone into Tskhinvali, the main town of South Ossetia. Russian troops answered, and the fighting spread out of the disputed territory into Georgia itself. Violence also opened in Abkhazia. The campaign was a short invasion, measured in days rather than months.',
      consequence: 'Russian columns moved through South Ossetia and on into undisputed Georgian ground. The shooting did not run on for weeks. A ceasefire was agreed within a few days. Russia afterwards recognised South Ossetia and Abkhazia, and it kept forces in the territories it had entered. Georgia did not recover the region whose capital had been fought over.',
    },
    university: {
      cause: 'The August crisis grew out of a frozen territorial quarrel, not out of a sudden border incident with no past. After Georgia left the Soviet Union, South Ossetia and Abkhazia slipped from Tbilisi’s hold, and Moscow sustained the separatist administrations. In 2008 Georgian leaders still spoke of bringing those regions back, while Russian leaders treated Western talk of Georgian membership in the Atlantic alliance as a threat on their frontier. Artillery duels in the first days of August broke a brittle truce. The decision to send Georgian troops against the South Ossetian stronghold turned that local fire into a war with Russia.',
      what: 'Georgian soldiers entered the South Ossetian conflict zone and took most of Tskhinvali, the separatist capital. On 8 August 2008 Russia answered by invading Georgia. The fighting around that town was only the opening. The war spread to Abkhazia as well, and Russian forces advanced beyond the disputed region into the rest of the country. What had been a clash over one provincial capital became a war between a great power and its smaller neighbour, fought on Georgian territory as well as inside South Ossetia.',
      consequence: 'The campaign was over within days. A ceasefire stopped the advance, yet Russian recognition of South Ossetia and Abkhazia followed, and Russian troops remained in the lands they had occupied. Georgia’s hope of restoring control over the region was not realised. The war displaced large numbers of people and left the 1990s separation in place, now under open Russian protection. Tskhinvali, the town where the Georgian attack had fallen, stayed outside Tbilisi’s rule when the shooting ended.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Russo-Georgian_War', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/august-8/5-day-long-russo-georgian-war-begins', publisher: 'History.com' },
  ],
  story: {
    cause: "Georgia and breakaway South Ossetia were by then trading shots. Russian fighters then joined the clash.",
    what: "The clash widened into war pitting Russia against Georgia. Georgian fighters had already hit Tskhinvali.",
    consequence: "Russian fighters drove past the disputed region into Georgia. A truce came only days afterward.",
  },
};

export const kashmir1965: EraEvent = {
  id: 'kashmir_1965',
  date: '1965-08',
  precision: 'month',
  title: 'Pakistan and India fight over Kashmir',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['India', 'Pakistan'],
  figures: [],
  note: 'Wikipedia dates Pakistani soldiers crossing the Line of Control on 5 August 1965 and the Tashkent Declaration on 10 January 1966, and it names Lal Bahadur Shastri and Muhammad Ayub Khan at that signing. The Office of the Historian says hostilities intensified in August when the Pakistani Army tried to take Kashmir by force, that India accepted a ceasefire on 21 September and Pakistan on 22 September, and that negotiations in Tashkent concluded in January 1966. The day in August, the September days, the January day, and those two names are not used above. Lahore and other Punjab towns are on the Wikipedia page only. Wikipedia records the Indian capture of Haji Pir pass, and the Office of the Historian captions a patrol in the Haji Pir pass sector of Kashmir, so the map point is that pass. Tashkent is the later conference, not a stage of the August advance.',
  mapNote: 'Kashmir, which Pakistani forces entered in August 1965 when the dispute with India became open war.',
  levels: {
    primary: {
      cause: 'Pakistan and India still disputed Kashmir, and the Pakistani army set out to take the territory by force.',
      what: 'In August 1965 Pakistani soldiers went into Kashmir, and the clash grew into open war with India.',
      consequence: 'The Security Council called for a halt in Resolution 211, and the two sides later negotiated a withdrawal at Tashkent.',
    },
    secondary: {
      cause: 'The quarrel over Jammu and Kashmir had already produced a war at the partition of the subcontinent, and it had never been closed. Pakistan held that the Muslim-majority territory ought to belong to it. India held the portion it administered. In the summer of 1965 troops of the two states were again fighting along the disputed border, and Pakistan chose to press the issue with soldiers.',
      what: 'August 1965 is the month the fighting intensified. Pakistani forces attempted to seize Kashmir. Indian troops met them, and the encounter widened into a war between the two countries, fought in Kashmir and along their frontier. A single raid did not contain it. Armies were engaged, and the Security Council took up the danger of a longer conflict in South Asia.',
      consequence: 'Resolution 211 demanded that the shooting stop and that the Kashmir question be negotiated. The appeal, backed by a cut in arms supplies from Washington and London, was followed by a ceasefire. The status of the territory was still unsettled. In January 1966 the two governments negotiated at Tashkent and agreed that their armies would withdraw. The conference ended the campaign. It did not award Kashmir to either capital.',
    },
    university: {
      cause: 'Kashmir remained the undecided prize of the 1947 partition, a Muslim-majority princely state whose ruler had acceded to India while Pakistan refused to accept that outcome. A first war, closed by United Nations mediation, left the territory divided and the claim alive. By 1965 Pakistan’s leaders judged that force could reopen the question. Indian governments treated the land they held as settled. The summer clashes along the ceasefire line were the spark. The decision to send Pakistani troops to take the state converted a chronic dispute into the second India–Pakistan war.',
      what: 'The escalation belongs to August 1965. Pakistani soldiers crossed into Kashmir in an attempt to seize it, and India fought back. What began as infiltration and border combat became a war of regular armies, with fighting in the mountains and, as the weeks passed, along the international frontier. The Security Council took up the war. Outside governments that had been drawn into the quarrel pressed for the shooting to stop. The weeks were decided by national armies engaged across the disputed territory and the frontier beside it.',
      consequence: 'The Council’s Resolution 211 called for an end to the fighting and for talks on Kashmir. An embargo on weapons from the United States and Britain gave that call weight, and a ceasefire followed. The territorial argument survived the silence. In January 1966 Soviet mediation produced negotiations at Tashkent, where the two governments agreed to pull their armies back. Withdrawal was a military settlement. It left the political status of Kashmir where the war had found it, still disputed, and still divided.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Indo-Pakistani_War_of_1965', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/milestones/1961-1968/india-pakistan-war', publisher: 'Office of the Historian' },
  ],
  story: {
    cause: "Pakistan and India yet argued over Kashmir. Pakistan’s soldiers marched out to grab that land by force.",
    what: "That August Pakistani soldiers slipped into Kashmir. The fight widened into open war with India.",
    consequence: "The Security Council demanded a stop in Resolution 211. Afterwards both sides bargained a pull-out at Tashkent.",
  },
};

export const amman1970: EraEvent = {
  id: 'amman_1970',
  date: '1970-09-17',
  precision: 'day',
  title: 'Jordan’s army attacks the Palestinian guerrillas',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Jordan'],
  figures: ['king_hussein'],
  note: 'Wikipedia says Hussein ordered the Jordanian Army and that on 17 September 1970 it surrounded Amman and Irbid. Encyclopedia.com says he appointed a military cabinet to confront the guerrillas, that the army’s assault on PLO targets began on 17 September, and that a Cairo accord of 27 September called for Palestinian forces to leave Amman. Irbid, the cabinet, the Syrian tanks of 19 September, and the Cairo day are not used above. Yasser Arafat is the PLO chairman on the Wikipedia page. Encyclopedia.com calls him Yasir Arafat and places him at the later Cairo signing after he had left Jordan, which is not the same act, so no life is added for him.',
  mapNote: 'Amman, the Jordanian capital where the army and Palestinian guerrillas fought, and where the assault of 17 September 1970 fell.',
  levels: {
    primary: {
      cause: 'Palestinian guerrillas in Jordan had become a rival to the monarchy, and hijackings in early September pushed King Hussein to confront them.',
      what: 'On 17 September 1970 the Jordanian army began a major assault on Palestine Liberation Organization forces, and Amman was a centre of that fight.',
      consequence: 'The guerrillas were defeated, and the Palestine Liberation Organization did not remain in Jordan.',
    },
    secondary: {
      cause: 'Armed Palestinians tied to the Palestine Liberation Organization had built a force inside the kingdom that could defy the palace. Raids and street power made them more than guests. When airliners were seized in the first days of September and destroyed where cameras could watch, the humiliation was public. King Hussein stopped treating the guerrillas as a faction he could bargain past. The danger to his throne, not a quarrel on a distant frontier, is what sent the soldiers in.',
      what: 'Jordanian troops opened their attack on 17 September 1970. The targets were the guerrillas’ strongholds, and the capital stood in the middle of the struggle. Amman had already seen the army and the fighters trade blows, and the September assault pressed the fight in that city. This was a prepared blow by the national army, running for days rather than a single morning’s riot.',
      consequence: 'The palace survived the attack. Jordan’s soldiers defeated the guerrillas in the September fighting, and the liberation movement was afterwards driven out of the kingdom. It was not left in place as a second government beside the throne. The king who had sent the army against them was still the ruler when those fighters were gone from Jordan.',
    },
    university: {
      cause: 'The September decision grew out of a state that had lost its monopoly of force. Palestinian fighters, organised under the liberation movement, used Jordanian ground for their own war and answered the government as if it were optional. Their weight in the towns, and the spectacle of seized airliners blown apart before the press, turned a chronic rivalry into a choice the crown would not postpone. What Hussein faced was not a protest that police could disperse. It was an armed body inside the realm, and the hijacking week convinced him that coexistence had run out.',
      what: 'The offensive itself is dated 17 September 1970. Formations of the Jordanian army struck the guerrillas’ posts and put the cities where those fighters were thick under military pressure. The capital, Amman, belonged to that battle: soldiers and guerrillas had already fought there, and the assault put the city under the army’s hand. The day opened a set-piece effort to break the guerrillas’ hold, not a scuffle at a single checkpoint.',
      consequence: 'Victory in that phase stayed with the throne. The fighters did not install their own rule, and the liberation movement was afterwards expelled from the kingdom. Amman did not pass to a Palestinian government. Hussein’s state was still the authority when the guerrillas were gone. The armed challenge inside Jordan was what the September campaign had been raised to end, and defeat followed by departure is how that challenge closed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Black_September', publisher: 'Wikipedia' },
    { url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/jordanian-civil-war-1970-1971', publisher: 'Encyclopedia.com' },
  ],
  story: {
    cause: "Palestinian guerrillas in Jordan rivalled the crown. Early September hijackings drove King Hussein to face them.",
    what: "Jordan’s army opened a huge onslaught on the Palestine Liberation Organization. Amman was the heart of that struggle.",
    consequence: "The guerrillas were beaten. The Palestine Liberation Organization quit Jordan.",
  },
};

export const kingHussein: EraFigure = {
  id: 'king_hussein',
  name: 'King Hussein',
  role: 'king',
  country: 'Jordan',
  allegiance: 'Jordan',
  note: 'Wikipedia says he ordered the Jordanian Army to take action. Encyclopedia.com says the hijacking spectacle drove him to appoint a military cabinet, signalling his intent to confront the guerrillas, and that the assault began on 17 September. The life keeps the king, the day, and the army’s attack. It does not choose between an order and a cabinet.',
  bio: {
    primary: 'King Hussein ruled Jordan when its army attacked Palestine Liberation Organization forces on 17 September 1970, and the fighting took in the capital, Amman.',
    secondary: 'Hussein was the king who faced an armed Palestinian movement inside his own kingdom. Hijackings in early September 1970, carried out in public, pushed him from bargaining to confrontation. On 17 September the army opened a major assault on the guerrillas. Amman was the capital at the centre of that struggle, a city where soldiers and fighters had already clashed. His part is the decision that turned the rivalry into an attack by the national army, and the defeat that followed drove the movement out of Jordan.',
    university: 'The life is the crown’s choice of war, not a tale of a monarch in a rifle pit. Palestinian guerrillas had become a power Jordan’s government could not ignore, and the seizure of airliners at the start of September, staged for the press, was the episode that ended delay. Hussein answered by sending the army against them. On 17 September 1970 that assault began. The capital, Amman, lay in the path of the struggle, and the fighters were later driven from the kingdom they had tried to dominate. He remains the king who committed the army, and the September attack is the act that commitment produced.',
  },
  sources: amman1970.sources,
};

export const sinoIndian1962: EraEvent = {
  id: 'sino_indian_1962',
  date: '1962-10',
  precision: 'month',
  title: 'China attacks India in the eastern Himalayas',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['China', 'India'],
  figures: [],
  note: 'Wikipedia dates the opening offensive to 20 October 1962 and a ceasefire to 20 November, and it names Namka Chu, Se La, and Aksai Chin. The BBC dates Chinese entry into the North-East Frontier Agency to 23 October 1962 and a ceasefire to 21 November. Those days, and the towns named on only one page, are not used above. Jawaharlal Nehru already has a life. The line runs from Tawang to Bomdila, the order both pages give.',
  mapNote: 'Tawang and Bomdila, the eastern Himalayan towns Chinese forces took in that order in October and November 1962.',
  levels: {
    primary: {
      cause: 'India and China disputed their Himalayan border, and Chinese commanders chose to settle the quarrel with an offensive.',
      what: 'In October 1962 Chinese forces took Tawang in the eastern mountains, and by mid-November they had reached Bomdila.',
      consequence: 'China afterwards declared a ceasefire and drew its troops back from ground it had crossed, and the border stayed disputed.',
    },
    secondary: {
      cause: 'India and China did not share one accepted line through the high mountains. In the east, Indian forces held posts in the North-East Frontier Agency, the Himalayan tract in the east, and Chinese troops stood against that claim. The quarrel was about who owned the crest. In October 1962 China turned the dispute into an invasion and sent soldiers onto ground India was holding.',
      what: 'Chinese soldiers entered the eastern sector in October 1962 and seized Tawang, a monastery town in a valley of those hills. They then marched south. By the middle of November the same advance had reached Bomdila, another town on that road towards the plains. Tawang fell first and Bomdila afterwards, in a campaign that opened in October and was still moving in November.',
      consequence: 'The offensive did not become a lasting occupation of the ground just crossed. China announced a ceasefire and withdrew. India had been driven from Tawang and from Bomdila during the advance, yet the political quarrel over the mountains was not closed when the soldiers pulled back. The frontier the two states still argued over outlived the shooting.',
    },
    university: {
      cause: 'Nothing sudden in a single valley explains why two large armies met in these mountains. Each government kept its own map of the Himalayas, and the eastern sector, administered by India as the North-East Frontier Agency, was a stretch China refused to treat as settled. Outposts on the ridges showed that the paper claims were backed by soldiers. The decision of autumn 1962 was to let infantry decide who stood on the ground. An unresolved boundary is the cause, and an invasion of the sector India held is what that decision became.',
      what: 'Chinese troops took Tawang and then Bomdila. They overran Indian positions at the monastery town and pressed south through the hills. Mid-November found them at Bomdila, farther down the same eastern approach. October is the month the offensive opened, and November is the month the second town was reached. The campaign is that advance, from the first town to the second, along the eastern road.',
      consequence: 'Possession of those towns did not outlast the campaign. A ceasefire followed, and the invading formations withdrew. The eastern road from Tawang down to Bomdila had been taken by a Chinese army during the offensive. The argument over the high frontier outlived the shooting. Two states still claimed the same mountains after a war that had shown how quickly towns in that sector could fall.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sino-Indian_War', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-asia-india-63969040', publisher: 'BBC' },
  ],
  story: {
    cause: "India and China argued over their Himalayan border. Chinese leaders chose to settle it by attacking.",
    what: "That October Chinese fighters seized Tawang in the eastern hills. Before November closed they had got to Bomdila.",
    consequence: "China later called a ceasefire. It pulled back off ground just crossed. The border stayed a matter of quarrel.",
  },
};

export const dominican1965: EraEvent = {
  id: 'dominican_1965',
  date: '1965-04-28',
  precision: 'day',
  title: 'United States marines land in Santo Domingo',
  kind: 'invasion',
  fronts: ['americas'],
  countries: ['United States', 'Dominican Republic'],
  figures: [],
  note: 'Wikipedia dates the civil war from 24 April to 3 September 1965 and says a Marine battalion landed at Haina on 28 April. The Office of the Historian dates the insurrection in Santo Domingo to 24 April and says marines were sent ashore on 28 April after the ambassador asked for them to protect an evacuation. Haina, the figure of 400, and later troop totals are not used above. Lyndon B. Johnson appears in a list of leaders on the Wikipedia page. The memorandum is addressed to him and does not give him the landing in the same words, so no life is added.',
  mapNote: 'Santo Domingo, where a civil war was being fought in April 1965 and where United States marines landed on 28 April.',
  levels: {
    primary: {
      cause: 'A civil war had started in Santo Domingo, and the United States sent troops into that fighting.',
      what: 'On 28 April 1965 United States marines landed while the civil war in Santo Domingo was under way.',
      consequence: 'American forces were ashore in the Dominican Republic after that landing, and the battle for the capital went on.',
    },
    secondary: {
      cause: 'The capital of the Dominican Republic was already at war with itself before any foreign battalion stepped onto the beach. An insurrection against the government had broken out in the streets of Santo Domingo. The rising opened on 24 April 1965. Four days of that urban fight passed before the United States put its own men into the city.',
      what: 'Marines of the United States came ashore on 28 April 1965. Santo Domingo was the city of the crisis. The insurrection against the sitting government had begun there on 24 April, and the landing came four days later while Dominicans were still fighting in the streets. Foreign troops were now inside a capital that had already taken up arms against itself.',
      consequence: 'The landing did not freeze the city into quiet. United States forces remained in the Dominican Republic as the civil war in Santo Domingo continued, and more troops followed the first marines in the days after 28 April. The April rising was not settled on the afternoon the boats touched land. Foreign soldiers were now inside a capital whose factions had already taken up arms.',
    },
    university: {
      cause: 'The intervention sits on a war that Dominicans had already started. In Santo Domingo an insurrection against the government opened on 24 April 1965, and loyalist force was used inside the same city. The capital was the battlefield before any foreign ship put men on the beach. The United States then chose to enter that civil war. The landing is the foreign step, taken after the rising was already under way in the streets.',
      what: 'The calendar day of the landing is 28 April 1965. Marines were sent ashore while the fight for the Dominican capital was in progress. Santo Domingo is the city of the insurrection and of the American arrival. The rising against the government had started there, and the first foreign troops came in during that same month of street battle. The act dated the 28th is the marine landing in the middle of the civil war.',
      consequence: 'The Dominican crisis did not end on the evening of the first landing. United States strength in the republic grew in the days that followed, and the factions in Santo Domingo kept fighting after the marines were ashore. The capital remained the stage. What the 28 April landing changed was the presence of a foreign army inside a civil war, not the instant victory of either Dominican side. The struggle for the city outlasted the day the marines came ashore.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Dominican_Civil_War', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/historicaldocuments/frus1964-68v32/d99', publisher: 'Office of the Historian' },
  ],
  story: {
    cause: "A civil war had broken out in Santo Domingo. The United States pushed fighters into that clash.",
    what: "United States marines came ashore in Santo Domingo. The civil war there was already raging.",
    consequence: "American fighters stood on Dominican soil. The struggle for the capital continued.",
  },
};

export const wagner2023: EraEvent = {
  id: 'wagner_2023',
  date: '2023-06-24',
  precision: 'day',
  title: 'Wagner fighters seize Rostov-on-Don',
  kind: 'rising',
  fronts: ['eastern_europe'],
  countries: ['Russia'],
  figures: ['yevgeny_prigozhin'],
  note: 'Wikipedia dates the uprising’s start to 23 June 2023 and the stand-down to a day later, and it says fighters drove past Voronezh without entering important cities while also recording fighting in Voronezh proper. The BBC page is dated 24 June 2023, says the convoy went via Voronezh, and has Prigozhin claim the city was taken without a shot. The line keeps the shared order, Rostov-on-Don then Voronezh, and does not say Voronezh was held. Both say the push towards Moscow was called off before the capital was entered, so Moscow is not a third point. A figure of 25,000 men and a distance of 200 kilometres are on the BBC page only. Vladimir Putin already has a life, so his denunciation that morning adds none.',
  mapNote: 'Rostov-on-Don, seized by Wagner fighters on 24 June 2023, and Voronezh, the city they drove past while heading towards Moscow.',
  levels: {
    primary: {
      cause: 'Yevgeny Prigozhin led Wagner’s mercenaries in the Ukraine war, and a quarrel with Russia’s generals pushed him to turn those fighters against the military command.',
      what: 'On 24 June 2023 his fighters seized Rostov-on-Don and drove on past Voronezh, heading towards Moscow.',
      consequence: 'Before that day ended he halted the column, and Moscow was not entered.',
    },
    secondary: {
      cause: 'Prigozhin had spent months attacking the generals who ran the Ukraine campaign and supplied his private army. He would not accept a plan to fold Wagner into the regular forces. Late on 23 June he broke with them in public and sent his men out of occupied Ukraine across the Russian border.',
      what: 'On 24 June 2023 those men took Rostov-on-Don, the southern city that houses the headquarters running the war. An armoured convoy then rolled north along the motorway. It went by Voronezh and kept on in the direction of the capital. This was a rebellion on Russian roads, opened and still moving that day.',
      consequence: 'The capital stayed out of their hands. Prigozhin ordered the fighters back before the evening was over, and the men who had remained in Rostov-on-Don started to pull out. A bargain ended the armed show of defiance on the same day it had filled those streets. Moscow was never reached.',
    },
    university: {
      cause: 'The break came from inside a war Russia was already fighting, not from a barrack mutiny with no past. Wagner had been Moscow’s hired spear in Ukraine, and its chief had made a public enemy of the defence minister and the general staff, blaming them for shortages and for a design to swallow his company into the army by July. When that pressure peaked he rejected the official reason for the invasion itself. The night of 23 June is when the hired force stopped arguing and started to move.',
      what: 'Daylight on 24 June found the mercenaries inside Rostov-on-Don, where the headquarters running the southern war sits. From that city an armoured line took the highway north, passed Voronezh, and pointed itself at Moscow. The journey was inside Russia, from a command city towards the seat of government, and it was still under way while the date was 24 June. Seizure of the southern city came first. The drive past Voronezh came after.',
      consequence: 'Possession of the capital was never achieved, and the chief who had launched the column was the man who stopped it. By the late hours of 24 June the drive on Moscow was abandoned, a Belarusian mediation having given him a way to call his soldiers off, and the detachment still in Rostov-on-Don began to leave. The rebellion’s armed phase closed where it had been most visible, in the south, with the northern objective untouched.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Wagner_Group_mutiny', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-europe-66006880', publisher: 'BBC' },
  ],
  story: {
    cause: "Yevgeny Prigozhin headed Wagner hired guns in Ukraine’s war. That row made him swing Wagner onto the high command.",
    what: "His gunmen grabbed Rostov-on-Don. They rolled beyond Voronezh, bound for Moscow.",
    consequence: "By nightfall he stopped the column. Moscow was never entered.",
  },
};

export const yevgenyPrigozhin: EraFigure = {
  id: 'yevgeny_prigozhin',
  name: 'Yevgeny Prigozhin',
  role: 'commander',
  country: 'Russia',
  allegiance: 'Wagner Group',
  note: 'Wikipedia calls him a Russian oligarch who had been leading Wagner in Ukraine and says he stood down a day after the uprising began on 23 June. The BBC calls him the mercenary leader who sent an armoured convoy towards Moscow and, by the end of Saturday, ordered his men back. The life keeps the chief, the 24 June seizure of Rostov-on-Don, the drive past Voronezh, and the order to stop. It does not use oligarch, a troop total, or the later flight to Belarus.',
  bio: {
    primary: 'Yevgeny Prigozhin led the Wagner fighters who seized Rostov-on-Don on 24 June 2023, drove past Voronezh, and then halted short of Moscow.',
    secondary: 'Prigozhin was the Wagner chief who broke with Russia’s generals and put his own men on Russian roads. On 24 June 2023 they took Rostov-on-Don. A column went north past Voronezh towards the capital. He then ordered them to stop, and the day ended with Moscow unentered and the armed challenge called off.',
    university: 'His act in this record is the hired commander turning his company against the ministry that had employed it. The quarrel was already public before the Saturday of the march. On 24 June 2023 the soldiers who answered to Yevgeny Prigozhin occupied Rostov-on-Don and sent an armoured force north past Voronezh. He did not carry that force into the capital. The same day he accepted a halt, and the rebellion he had started on the road was over before Moscow saw it.',
  },
  sources: wagner2023.sources,
};

export const crimea2014: EraEvent = {
  id: 'crimea_2014',
  date: '2014-03-18',
  precision: 'day',
  title: 'Russia incorporates Crimea',
  kind: 'treaty',
  fronts: ['black_sea'],
  countries: ['Russia', 'Ukraine'],
  figures: [],
  note: 'Wikipedia says Putin signed the treaty of accession in Moscow and gave a speech that day to mark the annexation, and it dates a military takeover of buildings in Simferopol to 27 February. Jamestown says that on March 18 he addressed parliament, announced the incorporation, and that the founding documents were signed the same day. It calls Moscow the Russian state, not the hall of the ceremony. Both pages name Simferopol as the Crimean capital of that seizure. Putin already has a life for 2022, so none is added here. A referendum percentage is not used.',
  mapNote: 'Crimea, incorporated into Russia on 18 March 2014, when Vladimir Putin presented that step and the documents were signed.',
  levels: {
    primary: {
      cause: 'Russian force had already taken hold of Crimea, and Moscow moved to turn that seizure into a formal incorporation.',
      what: 'On 18 March 2014 President Vladimir Putin publicly presented Crimea’s entry into Russia, and the documents were signed that day.',
      consequence: 'Russia then treated the peninsula as its own, and the March signing was the paper form of that claim.',
    },
    secondary: {
      cause: 'The peninsula was not empty of soldiers when the documents appeared. Russian armed force had seized Crimea from Ukraine, and the Kremlin wanted a legal costume for a hold it had already taken. Neighbours were meant to see a treaty, not only men with guns in the streets.',
      what: 'The day of the ceremony was 18 March 2014. Vladimir Putin, Russia’s president, announced Crimea’s incorporation into the Russian state and stood as the figure of that act. The founding papers were signed before the day closed. Annexation and signature belong to the same date.',
      consequence: 'After those signatures Crimea was counted, on Russia’s terms, as part of the federation. The seizure by soldiers was no longer left as a fact without a document. What the day produced was an official claim of ownership, tied to the president who presented it and to papers signed in the same sitting.',
    },
    university: {
      cause: 'Nothing in a single morning’s speech explains the loss of the peninsula. Armed Russian power had already displaced Ukrainian authority in Crimea, and the March ceremony was the attempt to dress that displacement as admission to another state. A referendum days earlier, recognised by Russia alone, was offered as popular cover. The cause of the signing is the prior seizure, and the wish to make it look like law.',
      what: 'On 18 March 2014 Vladimir Putin put Crimea’s incorporation into words for Russia and for anyone listening. He announced that the peninsula was entering the federation. The founding documents of that admission were signed on the same day, with Putin the Russian principal of the act. The date covers both the announcement and the signature. Nothing in that wording left the peninsula outside the state he was describing.',
      consequence: 'From that day Russia treated Crimea, including the naval city of Sevastopol, as its own territory. The paper changed the claim from a hold by soldiers into an open assertion of sovereignty. Ukrainian agreement was not what the instrument recorded. The men who had opened the crisis were already on the peninsula when the signatures were made. Ownership, as Moscow stated it, now rested on a signed admission rather than on silence.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Annexation_of_Crimea_by_the_Russian_Federation', publisher: 'Wikipedia' },
    { url: 'https://jamestown.org/russia-completes-the-annexation-of-crimea/', publisher: 'Jamestown' },
  ],
  story: {
    cause: "Russian fighters had already gripped Crimea. Moscow stepped in to make that grab a formal joining.",
    what: "President Vladimir Putin openly set out Crimea’s entry into Russia. Papers were signed that day.",
    consequence: "Russia then called the peninsula Russian soil. The March signing was the written shape of that claim.",
  },
};

export const hue1968: EraEvent = {
  id: 'hue_1968',
  date: '1968-01-31',
  precision: 'day',
  title: 'The battle for Huế begins',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['North Vietnam', 'South Vietnam', 'United States'],
  figures: [],
  note: 'Wikipedia dates the battle from 31 January to 2 March 1968 and says the city was recaptured after a little over one month. History.com says forces burst in on January 31, that the fight lasted more than three weeks, and that the city was regained on February 26. The closing day is not shared, so it is not used above. The battle inside Huế stands apart from the Tet offensive, which records the coordinated attacks and does not follow the fight in this city. No commander is given the same act on both pages, so no life is added.',
  mapNote: 'Huế, the city on the Perfume River where North Vietnamese and Viet Cong forces opened a battle on 31 January 1968.',
  levels: {
    primary: {
      cause: 'North Vietnamese and Viet Cong forces used the Tet holiday to strike Huế, the old imperial city on the Perfume River.',
      what: 'On 31 January 1968 they burst into the city, overwhelmed its defenders, and took the ancient citadel.',
      consequence: 'Weeks of close fighting followed, and American and South Vietnamese troops later won the city back.',
    },
    secondary: {
      cause: 'Huế was a revered city, not a jungle camp, and it stood on the river road south of the border between the two Vietnams. The lunar new year was the moment chosen for a blow across the south. Here that blow was aimed at the imperial enclosure and at the troops meant to hold it.',
      what: 'The attack opened on 31 January 1968. Northern regulars and Viet Cong fighters entered Huế, swept aside the government garrison, and planted themselves in the citadel. The battle then ran for weeks of street and wall fighting, among the longest urban struggles of the war, with marines and southern troops pushing back block by block.',
      consequence: 'The occupiers did not keep Huế. After weeks of that grinding fight, United States and South Vietnamese forces retook the city. Much of it was ruined, and the shock of the battle deepened American doubt about the war. The citadel, once seized, was not the end of the story.',
    },
    university: {
      cause: 'The choice of target says what kind of offensive this was. Huế carried the old imperial compound, a walled square on the north bank of the Perfume River, and a population that treated the place as a cultural capital. Striking it during Tết put conventional northern regiments into a city the Saigon government was supposed to hold in safety. The holiday timing was meant to catch that garrison unready, and the city itself was the prize, not a hamlet on the way to somewhere else.',
      what: 'Combat inside Huế began on 31 January 1968, when northern troops and Viet Cong cadres flooded the streets, broke the first resistance, and occupied the citadel. What followed was not a raid that left at dawn. House-to-house fighting, artillery, and slow advances by marines and Army of the Republic of Vietnam units filled the weeks after the entry. The walled city and the newer quarters south of the river were both battlefields.',
      consequence: 'Recovery of Huế took those weeks and left the place shattered. Southern and American units did drive the attackers out, so the opening seizure was reversed, yet the pictures of the ruins and of the bodies found afterwards weighed on opinion in the United States. A city taken and then retaken at that cost could not be filed as a minor incident of a wider holiday assault. The battle’s length is the fact that outlasts the morning of the entry.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hu%E1%BA%BF', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/tet-offensive', publisher: 'History.com' },
  ],
  story: {
    cause: "North Vietnamese and Viet Cong chose Tet for a blow. Hue, on the Perfume River, was the old royal target.",
    what: "They poured into Hue. Its defenders were swamped, and the ancient citadel fell.",
    consequence: "Weeks of street clashes followed. American and South Vietnamese fighters later retook Hue.",
  },
};

export const managua1979: EraEvent = {
  id: 'managua_1979',
  date: '1979-07-19',
  precision: 'day',
  title: 'Sandinista forces enter Managua',
  kind: 'rising',
  fronts: ['americas'],
  countries: ['Nicaragua'],
  figures: ['anastasio_somoza'],
  note: 'Wikipedia dates Somoza Debayle’s resignation to 17 July and the FSLN entry into Managua to 19 July, and says he fled to Miami. The Office of the Historian dates his departure for the United States to 17 July and the Sandinista entry into Managua to 19 July. Miami is not used above. A provisional government is named on both pages. Francisco Urcuyo is on the Office page only. Daniel Ortega is not given the 19 July entry on both pages, so no life is added for him.',
  mapNote: 'Managua, the Nicaraguan capital Sandinista forces entered on 19 July 1979 after Anastasio Somoza had resigned and left.',
  levels: {
    primary: {
      cause: 'Anastasio Somoza was president of Nicaragua, and the Sandinista movement was fighting to bring his government down.',
      what: 'On 17 July 1979 he resigned and left the country, and on 19 July Sandinista forces entered Managua.',
      consequence: 'Somoza’s presidency ended, and the Sandinistas held the capital they had entered.',
    },
    secondary: {
      cause: 'The man at the head of Nicaragua was Anastasio Somoza, and an armed Sandinista campaign had set itself against his rule. July 1979 is the month that campaign prevailed. Managua, where the presidency was seated, stood at the centre of the crisis. What had been a revolt against his government was about to be settled inside the capital itself, not in a communiqué issued from abroad.',
      what: 'The exit and the entry are two dated steps. On 17 July 1979 Somoza resigned and departed Nicaragua. On 19 July fighters of the Sandinista front came into Managua. The city his administration had been governing passed to the movement that opposed him. Those two July dates, and that change of possession, are the course of the fall.',
      consequence: 'His presidency did not outlast the rebels’ arrival in the capital. A provisional government was put in to replace the administration he had run, and the Sandinista movement was the force now inside Managua. The old ruler was out of the country. The city belonged to the people who had entered it on 19 July.',
    },
    university: {
      cause: 'A presidency and an insurgent front had been on a collision course long before the July crisis in the capital. Anastasio Somoza still claimed Nicaragua, while the Sandinista National Liberation Front treated his continuance in office as the obstacle to be removed. The summer of 1979 is when that opposition stopped being a running fight and became the overthrow of the man in power. The setting is the capital, because that is where a government either stands or ceases.',
      what: 'Seventeen July is the day the president’s own tenure snapped. He resigned, and he left Nicaragua. Nineteen July is the day the opposing force entered Managua. Between the resignation and the entry lay a capital without the man who had ruled it, and then a capital with Sandinista soldiers in its streets. No third date is required to see the sequence: departure first, entry second.',
      consequence: 'Occupation of Managua finished the Somoza presidency. The administration that had answered to him was replaced by a provisional government, and the revolutionary movement held the city it had just taken. What changed across those two July days was who commanded Nicaragua’s capital. The entry, coming after his resignation and departure, is the act that made the change. His rule in the city was over once that force had come in.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nicaraguan_Revolution', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/milestones/1977-1980/central-america-carter', publisher: 'Office of the Historian' },
  ],
  story: {
    cause: "Anastasio Somoza was Nicaragua’s president. Sandinistas were struggling to topple his government.",
    what: "He quit and left Nicaragua. Two days on, Sandinista fighters marched into Managua.",
    consequence: "Somoza’s presidency was over. Sandinistas were masters of the capital they had reached.",
  },
};

export const anastasioSomoza: EraFigure = {
  id: 'anastasio_somoza',
  name: 'Anastasio Somoza Debayle',
  role: 'president',
  country: 'Nicaragua',
  allegiance: 'Nicaragua',
  note: 'Wikipedia says that on 17 July Somoza Debayle resigned, that on 19 July the FSLN entered Managua, and that he fled to Miami. The Office of the Historian says Somoza departed for the United States on July 17 and that Sandinista forces entered Managua on July 19. The life uses the resignation and the departure as the shared exit on 17 July, and it does not name Miami.',
  bio: {
    primary: 'Anastasio Somoza resigned and left Nicaragua on 17 July 1979, and Sandinista forces entered Managua two days later.',
    secondary: 'Somoza was the president the Sandinista revolt was determined to remove. On 17 July 1979 he resigned and departed the country. On 19 July the movement he had been fighting entered Managua, and the presidency he had held did not continue. This life is that exit, and the capital’s change of hands that followed it, not a history of his years in office.',
    university: 'His part in the record is the ruler who did not keep Nicaragua once the revolt reached the capital. Anastasio Somoza resigned on 17 July 1979 and left the country. Two days later Sandinista forces entered Managua. The provisional government that replaced his administration belonged to the victory of that movement, not to any further act of his. The life stops at the July departure and at the entry that made the departure final.',
  },
  sources: managua1979.sources,
};

export const kabul1996: EraEvent = {
  id: 'kabul_1996',
  date: '1996-09-27',
  precision: 'day',
  title: 'Taliban seize Kabul',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Afghanistan'],
  figures: [],
  note: 'Encyclopedia.com dates the seizure of Kabul to 27 September 1996 and names President Burhan al-Din Rabbani as the man ousted. The Wikipedia civil-war page ends on 27 September 1996 with the Taliban taking control of Kabul, and it also places Kandahar, then Herat, then Jalalabad, then Kabul. Jalalabad is not on the encyclopedia page, so it is not a waypoint. Both pages place Kandahar, then Herat, then Kabul, and that is the march. Rabbani is not named in the account above. Mullah Omar’s April proclamation is not the September seizure, so no life is added.',
  mapNote: 'The Taliban took Kandahar, then Herat, and on 27 September 1996 they seized Kabul.',
  levels: {
    primary: {
      cause: 'The Taliban had already taken Kandahar and then Herat, and their campaign was closing on Afghanistan’s capital.',
      what: 'On 27 September 1996 Taliban forces seized Kabul and took control of the city.',
      consequence: 'Kabul was in Taliban hands, and the capital of Afghanistan had changed rulers.',
    },
    secondary: {
      cause: 'Before the autumn of 1996 the Taliban were already a conquering militia, not a faction confined to one valley. They had captured Kandahar, and afterwards Herat. Those earlier seizures left the road of their rise pointed at the principal city. The unfinished business of that rise was Kabul.',
      what: 'The day is 27 September 1996. On that day the Taliban seized Kabul. Control of the capital passed to them, and the government that had been sitting there was no longer the authority in the city. The act is the capture itself, dated to that September day, in the place that had been Afghanistan’s seat of government.',
      consequence: 'Possession of Kabul made the Taliban masters of the capital. The capture was not a raid that withdrew at dawn. It was the moment their forces took charge of the city and kept it. Afghanistan’s political centre had a new holder, and the September day is the date of that change.',
    },
    university: {
      cause: 'The militia’s path to the principal city can be read from the towns it had already won. Kandahar fell to the Taliban first, and the city of Herat fell after that. Each of those gains enlarged the ground they governed and shortened the distance to the capital. By the time September 1996 opened, the remaining prize of that sequence was Kabul, still under another government.',
      what: 'Twenty-seven September 1996 is the day the sequence reached its capital. Taliban fighters took Kabul. The seizure put their men in control of the city, and the authority that had governed from there did not survive the day as the master of the streets. Capture, not a parley, is the verb the day will bear. The place is the Afghan capital, and the date is that September day.',
      consequence: 'Once Kabul had been taken, the Taliban were no longer a militia waiting outside the seat of government. They held the capital. The September capture turned a run of earlier city seizures into command of Kabul itself. Whatever remained outside the city does not erase the capture. From 27 September 1996 the Afghan capital was in Taliban hands.',
    },
  },
  sources: [
    { url: 'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/taliban', publisher: 'Encyclopedia.com' },
    { url: 'https://en.wikipedia.org/wiki/Afghan_Civil_War_(1992%E2%80%931996)', publisher: 'Wikipedia' },
  ],
  story: {
    cause: "The Taliban had by then won Kandahar, then Herat. Their drive was nearing Afghanistan’s capital.",
    what: "Taliban fighters grabbed Kabul. They gained mastery of the city.",
    consequence: "Kabul lay in the Taliban grip. Afghanistan’s capital had new rulers.",
  },
};

export const khartoum2023: EraEvent = {
  id: 'khartoum_2023',
  date: '2023-04-15',
  precision: 'day',
  title: 'Fighting begins in Khartoum',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Sudan'],
  figures: [],
  note: 'Wikipedia dates an attack by the Rapid Support Forces on army bases, including in Khartoum, to 15 April 2023. The BBC page is dated 24 April 2023 and says the shooting began on 15 April, with fighting in the Sudanese capital, Khartoum, between the army and the Rapid Support Forces. A civilian toll and a figure for the size of that force are on the BBC page only. Gen Abdel Fattah al-Burhan and Gen Mohamed Hamdan Dagalo are named there as the two leaders. The Wikipedia sentence that dates the outbreak names the forces, not an order each man gave, so neither is given a life.',
  mapNote: 'Khartoum, the Sudanese capital where the army and the Rapid Support Forces began fighting on 15 April 2023.',
  levels: {
    primary: {
      cause: 'Sudan’s army and the Rapid Support Forces were rivals inside the country’s military leadership, and that rivalry broke into open fighting.',
      what: 'On 15 April 2023 the two forces fought in Khartoum, and the capital was a battlefield.',
      consequence: 'The fighting in Khartoum did not stop on the day it began, and the rivals kept up the battle for the city.',
    },
    secondary: {
      cause: 'A quarrel inside the armed leadership of Sudan had been building before any shot was fired in the streets. The regular army and a paramilitary body, the Rapid Support Forces, were the two sides of that quarrel. Each wanted a different settlement of who would command the soldiers. The quarrel was about power at the top, and it was about to be argued with guns.',
      what: 'The morning is 15 April 2023. Shooting then began, and Khartoum, the Sudanese capital, was one of the places it consumed. Army units and Rapid Support Forces fighters were the opponents. The capital’s streets, not a remote desert post, were part of the first day’s battle. A power struggle had become urban combat.',
      consequence: 'Nightfall on 15 April did not restore quiet. The clash escalated, and the army and the paramilitary force went on contesting the capital. Khartoum remained a city at war with itself. What the opening day started was a fight for control of the seat of government, and that fight outran the afternoon on which it started.',
    },
    university: {
      cause: 'Sudan was being steered by soldiers, and those soldiers were not one chain of command. The standing army and the Rapid Support Forces had fallen out over how the state would be run and over who would give orders to the men with weapons. That split is the cause. It sat inside the leadership, among generals and formations that had shared a government, until it could no longer be contained by talks.',
      what: 'Combat opened on 15 April 2023, and the Sudanese capital was in it from the start. Khartoum heard the gunfire of a contest between the army and the Rapid Support Forces. The city was drawn into the eruption that began that morning. This was not a frontier skirmish reported from far away. It was a battle inside the capital, dated to that April day, between the two forces that had shared the state and then divided it.',
      consequence: 'The first day did not decide the city. Fighting grew, and the contest for Khartoum ran on past 15 April, with the army and the paramilitary force still opposed. The capital stayed the stage. A leadership split had produced a war in the streets of Khartoum, and the date of the outbreak is not the date of any settlement. The afternoon the guns opened was only the beginning of the battle for the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Sudanese_civil_war_(2023%E2%80%93present)', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-africa-65284948', publisher: 'BBC' },
  ],
  story: {
    cause: "Sudan’s army and Rapid Support Forces jostled inside the military leadership. That friction burst into public battle.",
    what: "The two services clashed in Khartoum. The capital turned into a battleground.",
    consequence: "Khartoum’s clash did not halt on its opening day. The foes kept waging war for the city.",
  },
};

export const gao2013: EraEvent = {
  id: 'gao_2013',
  date: '2013-01-26',
  precision: 'day',
  title: 'French and Malian forces take Gao',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['France', 'Mali'],
  figures: [],
  note: 'Wikipedia says that on the morning of 26 January French forces captured the airport at Gao and the bridge into the town, and that a Malian spokesman dated control of the city to 27 January. The VOA report is dated 26 January 2013 and says French-backed Malian forces had recaptured the city after regaining the airport and a bridge earlier that day. The 27 January wording is not in the VOA report, so the day used is 26 January. Timbuktu is not named as a town taken in that report, so no second place is drawn. Jean-Yves Le Drian is named in the VOA report and not for that morning on the Wikipedia page, so no life is added.',
  mapNote: 'Gao, the northern Malian city that French and Malian forces recaptured on 26 January 2013.',
  levels: {
    primary: {
      cause: 'Islamist fighters had held Gao, the main city of northern Mali, and French troops had been sent to stop their hold on the north.',
      what: 'On 26 January 2013 French and Malian forces recaptured Gao, after taking the airport and a bridge into the town.',
      consequence: 'Gao was no longer an Islamist stronghold, and the largest city of northern Mali was back with the government side.',
    },
    secondary: {
      cause: 'Armed Islamist groups had spent the previous year in possession of Mali’s desert towns, and Gao was the most populous of them. France had opened a military operation that January because the same groups were pushing towards the south. The northern city was the prize that operation had still to take. Leaving it in their hands would have left the largest population centre of the occupied region untouched.',
      what: 'The day of the recapture is 26 January 2013. French and Malian soldiers took Gao. Before they held the streets they had the airport and a bridge that carried the road into the town. The assault was a ground operation backed from the air, and by the end of that day the city the Islamists had used as a stronghold was in the hands of the force that had come to retake it.',
      consequence: 'Possession of Gao changed who controlled northern Mali’s principal city. The Islamist movement lost the town it had treated as a capital of its own. Malian authorities, with French troops beside them, were the side inside the city. The January recapture did not finish every fight in the desert, but it ended Islamist rule in Gao itself.',
    },
    university: {
      cause: 'The expedition belongs to a wider collapse of state control across Mali’s north, where several armed factions had planted themselves in the river towns and imposed their own order. Gao, sitting on the Niger and larger than the other occupied centres, had become the practical seat of that order. Paris committed soldiers once those factions began to move out of the desert towards the populated south. Recovering the river city was therefore not a side action. It was the blow aimed at the place from which the occupation of the north had been most visible.',
      what: 'Hostilities at Gao reached their turn on 26 January 2013. A French and Malian column took the airfield and a crossing into the built-up area, then carried the assault into the town. Aircraft supported the men on the ground. What the day produced was a change of possession: the city that had served the Islamist factions was entered and held by the force sent to remove them. The calendar day is that January date, and the deed is the recapture of Gao rather than a raid that withdrew at dusk.',
      consequence: 'Once the river city had changed hands, the occupation of northern Mali no longer included its largest town. Islamist fighters did not keep Gao. The authority that returned was the Malian one, present with French troops who had made the assault possible. Further desert towns remained to be contested, and the war did not close on that day. The result that belongs to the day is narrower and firm: Gao itself was no longer theirs.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Operation_Serval', publisher: 'Wikipedia' },
    { url: 'https://www.voanews.com/a/french-backed-malian-forces-advance-on-gao/1591355.html', publisher: 'Voice of America' },
  ],
  story: {
    cause: "Islamist gunmen had gripped Gao, chief city of northern Mali. French soldiers rushed north to break that grip.",
    what: "French and Malian fighters won Gao back. First they took the airfield and a bridge into town.",
    consequence: "Gao ceased to be an Islamist fortress. Northern Mali’s biggest city was back with the government.",
  },
};

export const tripoli2011: EraEvent = {
  id: 'tripoli_2011',
  date: '2011-08-20',
  precision: 'day',
  title: 'Rebels open the battle for Tripoli',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Libya'],
  figures: [],
  note: 'The History.com timeline dates a rebel battle for control of Tripoli to 20 August 2011. Wikipedia dates the start of the battle to the same day and describes an uprising inside the city, and it places an advance from Zawiya on the following night. Zawiya and 21 August are not in the timeline line, so no march is drawn. Colonel Muammar Qaddafi is named for his capture and death on 20 October 2011, which is not this battle, so no life is added.',
  mapNote: 'Tripoli, the Libyan capital where rebels launched a battle for control on 20 August 2011.',
  levels: {
    primary: {
      cause: 'A revolt against Libya’s rulers had already split the country, and the rebels still needed the capital if that revolt was to reach the seat of power.',
      what: 'On 20 August 2011 those rebels launched a battle to take control of Tripoli.',
      consequence: 'The fight for the Libyan capital had opened, and Tripoli was the city that battle was meant to decide.',
    },
    secondary: {
      cause: 'Months of civil war had left Libya divided, with a rebel movement holding ground away from the capital and the government still seated in Tripoli. Taking the city where that government sat was the step the revolt had not yet completed. August 2011 is when the rebels chose to open that step by force rather than leave the capital unassailed. The quarrel was about who would hold Tripoli, not about a frontier post.',
      what: 'The date is 20 August 2011. On that day rebels in Libya launched a battle to take control of Tripoli. The action was an assault on the capital, begun inside the war that had already been running, and aimed at the city itself. What the day marks is the opening of that battle, not a later claim that every district had already fallen.',
      consequence: 'From 20 August the capital was a battlefield of the revolt. The rebels had carried the war into Tripoli, and the struggle for control of the city had started. Nothing in the shared account treats that morning as the hour the whole capital changed hands. The result of the day is the battle begun, with Tripoli the place it was launched to take.',
    },
    university: {
      cause: 'Libya’s 2011 revolt had begun far from a finished victory. Armed opponents of the government held stretches of the country, yet the administration they meant to overturn still had its seat in the capital on the coast. A war that never reached that seat would have left the old authority in possession of the city that embodied it. The August decision was to stop waiting. The rebels moved to contest Tripoli directly, which is why the battle belongs to the capital and not to a distant front that could be reported and forgotten.',
      what: 'Twenty August 2011 is the day the contest for the capital opened. Rebels in Libya launched a battle to take control of Tripoli. The verb the day will bear is the launching of that battle, an uprising and an assault directed at the city, rather than a communiqué issued from another town. Tripoli is the place named for the operation. The calendar date is that August day, and the deed is the start of the fight for the capital.',
      consequence: 'Opening the battle did not, by itself, have to be narrated as the hour the city was fully secured. What changed on 20 August is that Tripoli was no longer outside the fighting. The revolt had a battle for the capital on its hands, and the government that had ruled from there faced that battle in its own city. Later gains, and the fate of the man who had ruled Libya, belong to other days. This day is the start of the fight for Tripoli.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Tripoli_(2011)', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/articles/arab-spring', publisher: 'History.com' },
  ],
  story: {
    cause: "Fighters against Libya’s rulers had by then split the land. Tripoli, the seat of power, was the city they lacked.",
    what: "Those fighters opened a struggle to win Tripoli. The capital was their goal.",
    consequence: "The struggle for Libya’s capital had begun. Tripoli was the prize that clash would settle.",
  },
};

export const raqqa2017: EraEvent = {
  id: 'raqqa_2017',
  date: '2017-10-17',
  precision: 'day',
  title: 'Syrian Democratic Forces take Raqqa',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Syria'],
  figures: [],
  note: 'Wikipedia says the battle concluded on 17 October 2017 with the Syrian Democratic Forces fully capturing Raqqa. The BBC report of that day says those forces declared full control, and it also records a United States spokesman who would confirm only that about 90 percent of the city had been cleared. That percentage is not used above. Talal Sello is the spokesman named on the BBC report. He is not given that declaration on the Wikipedia page, so no life is added.',
  mapNote: 'Raqqa, the Syrian city the Syrian Democratic Forces captured on 17 October 2017.',
  levels: {
    primary: {
      cause: 'The Islamic State had held Raqqa as a capital, and the Syrian Democratic Forces had been fighting to take the city from them.',
      what: 'On 17 October 2017 those forces captured Raqqa and brought the battle for the city to an end.',
      consequence: 'Islamic State rule in Raqqa ended with the capture, and the group no longer held the city.',
    },
    secondary: {
      cause: 'Since 2014 the Islamic State had made Raqqa the seat of the authority it claimed, a city on the Euphrates where its rule was concentrated. A Syrian alliance, the Syrian Democratic Forces, took on the work of seizing that seat, with air support from a coalition led by the United States. By the autumn of 2017 the battle for the city was the fight that would decide whether that seat survived. The cause is the decision to take Raqqa away from the group that had ruled it.',
      what: 'The day is 17 October 2017. On that day the Syrian Democratic Forces captured Raqqa. The battle that had been fought through the city’s streets concluded with their men in control of it. The act is the capture of the city the Islamic State had treated as its capital, dated to that October day, and carried out by the Syrian force that had besieged it.',
      consequence: 'Raqqa did not remain an Islamic State capital after the capture. The group that had ruled the city lost it. The Syrian Democratic Forces held what they had taken, and the October day is the date that loss became the end of the battle. Whatever clearing still waited in the ruins does not restore the rule that the capture had finished.',
    },
    university: {
      cause: 'Raqqa’s importance was political as well as military. From 2014 the Islamic State had presented the Euphrates city as the headquarters of a realm it said it governed, so that losing a desert outpost would not have equalled losing Raqqa. The Syrian Democratic Forces, an alliance raised inside Syria, accepted the task of taking that headquarters, and aircraft of a United States-led coalition struck in support of the ground fight. The reason for pressing the battle to a conclusion was that the city was still the symbol and the seat of the claim. A force that stopped short of Raqqa would have left that claim standing in its own capital.',
      what: 'Seventeen October 2017 is the day the siege reached its end. The Syrian Democratic Forces captured Raqqa, and the battle for the city concluded. Fighters of that alliance were the ones who took the streets the Islamic State had been holding. The operation was the last phase of a campaign aimed at this one city, not a general advance across the whole country told in the same breath. The place is Raqqa. The date is that October day. The deed is the capture that closed the battle.',
      consequence: 'With the city taken, the Islamic State no longer possessed the capital it had advertised. Rule from Raqqa was over. The Syrian Democratic Forces stood in the place the group had lost, and the date of the capture is the date that chapter closed. Later arguments about how much of the rubble had been searched do not put the group back in possession. From 17 October 2017 Raqqa was no longer the city they held, and the battle that had been fought to take it was finished.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Raqqa_(2017)', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-41646802', publisher: 'BBC' },
  ],
  story: {
    cause: "Islamic State had gripped Raqqa as its capital. Syrian Democratic Forces were battling to wrest the city away.",
    what: "Those columns seized Raqqa. The struggle for the city was finished.",
    consequence: "Islamic State rule in Raqqa died with that seizure. The group lost the city for good.",
  },
};

export const beirut1983: EraEvent = {
  id: 'beirut_1983',
  date: '1983-10-23',
  precision: 'day',
  title: 'A truck bomb destroys the Marine headquarters in Beirut',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['United States', 'France', 'Lebanon'],
  figures: [],
  note: 'History.com says a suicide bomber drove a truck into the Marine barracks and that 58 French soldiers died the same morning in a separate attack two miles away. Wikipedia says two truck bombs hit buildings housing American and French service members and counts 241 American and 58 French dead, plus six civilians and the two bombers. The civilian count and the bombers are not used above. History.com says the bombers’ identities were not determined and that they were suspected of being Shiite terrorists associated with Iran. Wikipedia’s infobox names other organisations. Those names are not used above. Both date the main American departure to 26 February 1984. Ronald Reagan already has a life, so none is added.',
  mapNote: 'Beirut, where a truck bomb destroyed the United States Marine headquarters on 23 October 1983.',
  levels: {
    primary: {
      cause: 'United States Marines were in Beirut as peacekeepers in Lebanon’s civil war, quartered in a headquarters beside the airport.',
      what: 'On 23 October 1983 a truck bomb destroyed that headquarters and killed 241 American service members.',
      consequence: 'That same morning a second bomb killed 58 French soldiers in Beirut, and the main American force left Lebanon on 26 February 1984.',
    },
    secondary: {
      cause: 'Foreign contingents had remained in the Lebanese capital after Palestinian fighters were escorted out, and the American compound sat on open ground beside the airfield. A vehicle blast had already ruined the diplomatic mission in that city during the spring. The contingent’s quarters were still standing in that exposed district when autumn arrived.',
      what: 'A lorry full of explosives was driven into the American building and detonated, collapsing it onto the men inside. Two hundred and forty-one of them died. A matching explosion at the French contingent’s quarters, still inside the capital, killed fifty-eight soldiers there before the morning was over.',
      consequence: 'The deployment did not last through the following winter. On 26 February 1984 the principal body of American troops departed the country, and only a small guard was left at the diplomatic mission. The autumn blast had removed the case for keeping a large contingent on that shore.',
    },
    university: {
      cause: 'The contingent belonged to a multinational watch that had outlasted the guerrillas’ evacuation and had been drawn into Lebanon’s factional struggle. Marines occupied a low building near the runways, under orders that left the fence line thin. The spring embassy blast had already shown what a vehicle could do in that city, and the autumn posture did not move the headquarters off that same open ground by the airfield.',
      what: 'Before dawn a vehicle passed the sentry line and exploded in the lobby. The structure came down. Dead from the three services numbered 241. At the paratroops’ quarters, still inside Beirut, another vehicle explosion killed 58 soldiers the same morning. The two blasts were separate attacks inside one city, not a column moving from one place to another. The city of both blasts was Beirut.',
      consequence: 'Keeping the contingent in the capital did not survive the political reaction. Withdrawal of the main American party was completed on 26 February 1984. A handful stayed only to watch the embassy. The October destruction of the headquarters, and of the French quarters, is what the departure followed. The peacekeeping role in the city was over once that party had gone. American troops did not stay on in force.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/1983_Beirut_barracks_bombings', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/october-23/beirut-barracks-blown-up', publisher: 'History.com' },
  ],
  story: {
    cause: "United States Marines were minding Beirut’s peace during Lebanon’s strife. Their base sat next to the airfield.",
    what: "A lorry blast tore that base apart. It slew 241 Americans in uniform.",
    consequence: "Before noon another blast slew 58 French fighters in Beirut. The chief American body quit Lebanon early the next year.",
  },
};

export const libya1986: EraEvent = {
  id: 'libya_1986',
  date: '1986-04-15',
  precision: 'day',
  title: 'United States aircraft strike Tripoli and Benghazi',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['United States', 'Libya'],
  figures: [],
  note: 'History.com files the launch on the American evening of 14 April 1986 and states that the hour in Libya was 2 a.m. on 15 April. Wikipedia dates the raid to 15 April 1986 and says it began in the early hours of that day. The day used above is 15 April, the hour both place in Libya. History.com spells one target city Banghazi and also Benghazi. Wikipedia spells it Benghazi. The strikes on Tripoli and that second city were simultaneous, so no line joins them. One F-111 is described as shot down on the Wikipedia page and as lost in unknown circumstances on the History.com page, so the cause of that loss is not used above. History.com reports 15 civilians killed. That toll is not used above. Ronald Reagan already has a life. Muammar al-Qaddafi is the leader whose headquarters was struck, not a commander given the same order in both records, so no life is added.',
  mapNote: 'Tripoli, which United States aircraft struck on 15 April 1986, in a raid that also hit Benghazi the same hour.',
  levels: {
    primary: {
      cause: 'The United States held Libya responsible for terrorist attacks on Americans and answered with aircraft.',
      what: 'In the early hours of 15 April 1986 those aircraft struck Tripoli and Benghazi.',
      consequence: 'Military targets in both cities were hit, among them the headquarters of Libya’s leader in Tripoli.',
    },
    secondary: {
      cause: 'Years of quarrel with the government in the Libyan capital had reached a decision to strike from the air. A discotheque bombing on 5 April 1986, which Washington tied to that government, was the grievance named when the order went out. The means were jets from the sea and from distant bases, not soldiers landed on a beach.',
      what: 'The blow came before dawn on 15 April 1986. Barracks, the capital’s airport, and an airfield inland of the eastern city were all on the list, and they were struck in the same hour. The capital and that eastern city were one operation, not a force that took the first and then advanced on the second.',
      consequence: 'Installations linked to the regime’s armed arm were damaged in the capital and at the eastern airfield. The man who ruled the country was not removed. The night’s result was the damage to those installations, and the raids did not become an occupation of either city.',
    },
    university: {
      cause: 'Relations with the regime in Tripoli had worsened through clashes at sea and through the charge that the same regime paid for bombs abroad. A discotheque was bombed on 5 April 1986, and the United States held Libya responsible for that attack. The reply was a single night of bombing, timed so that clocks in Libya stood in the early hours of 15 April, and flown by air force bombers and naval jets. No landing of troops was part of what the raid was sent to do.',
      what: 'The capital’s list included the leader’s barracks at Tripoli and the city’s main airport. Benghazi’s list included the guard barracks and the Benina airfield. Crews struck those places in one pass on 15 April 1986. The operation did not send a column out of Tripoli toward Benghazi. Both cities were bombed because both held installations the raid had been ordered to hit, and the aircraft did not stay to hold either of them.',
      consequence: 'When the aircraft turned away, barracks and airfields in Tripoli and Benghazi had been bombed, and one American jet had been lost with its crew. Civilian buildings in Tripoli were hit as well. Libya’s leader was not overthrown, and no foreign army remained to occupy either city. The raid of 15 April 1986 ended when the aircraft left. The government that had been bombed was still in place.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/1986_United_States_bombing_of_Libya', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/april-15/u-s-bombs-libya', publisher: 'History.com' },
  ],
  story: {
    cause: "American leaders blamed Libya for terror blows on their people. Warplanes carried the reply.",
    what: "Before dawn, warplanes pounded Tripoli and Benghazi. Each place shook under the blows.",
    consequence: "Chosen sites in each place were pounded. One was the Tripoli command post of Libya’s ruler.",
  },
};

export const afghanistan1989: EraEvent = {
  id: 'afghanistan_1989',
  date: '1989-02-15',
  precision: 'day',
  title: 'The last Soviet troops leave Afghanistan',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['Soviet Union', 'Afghanistan'],
  figures: [],
  note: 'Wikipedia dates the finish to 15 February 1989 and says General Boris Gromov walked last across the Bridge of Friendship, which a caption also calls the Hairatan Bridge. The BBC On This Day page for 15 February 1989 says a convoy travelled to the USSR border, that snow delayed an airlift from the Afghan capital Kabul, and that the road ran by the Salang Pass. Wikipedia also names Kabul as the seat of Najibullah’s government. Both pages name Kabul. Hairatan, Termez, and Gromov are not shared, so the point is the capital both accounts name.',
  mapNote: 'Afghanistan, which the last Soviet troops left on 15 February 1989.',
  levels: {
    primary: {
      cause: 'The Soviet army had been at war in Afghanistan, and its soldiers were being brought home.',
      what: 'On 15 February 1989 the last Soviet troops left Afghanistan and the withdrawal was finished.',
      consequence: 'That army was no longer in the country once the last of its soldiers had gone.',
    },
    secondary: {
      cause: 'Moscow had already begun taking its formations out of the country where they had been fighting, and February found only the final party still to move. The government announced that the remaining soldiers were leaving. What remained was to complete an exit that had been under way, not to open a new campaign on Afghan ground.',
      what: 'On 15 February 1989 the last Soviet soldiers left Afghanistan. Their going finished the withdrawal. The men who had been at war there crossed back out of the country, and the day is the day that exit was completed rather than the day it had started.',
      consequence: 'No Soviet garrison remained once those soldiers had gone. The war that army had been fighting in Afghanistan closed with their exit. What followed inside the country was no longer a campaign conducted by that army. The day records a completed departure.',
    },
    university: {
      cause: 'The pull-out was the last act of a commitment that had put a foreign army into Afghanistan and kept it there through a long insurgency. By February 1989 the decision to finish had already been carried almost to its end, and only the tail of the force remained to move. The day in question is not the day the first soldiers had entered, and it is not a battle for a named city. It is the day the remaining soldiers completed their leaving, after years in the country.',
      what: 'Completion of the exit fell on 15 February 1989. The soldiers still in Afghanistan left on that day. Their destination was their own country, across the frontier they had come from years before. The movement was the last of a withdrawal, not the opening of a fresh offensive, and it ended the presence of that army on Afghan ground. No later garrison of the same force is part of this day. The calendar point is that February date, and the deed is the finished departure.',
      consequence: 'With the last soldiers gone, the Soviet Union no longer had an army in Afghanistan. The intervention that had lasted for years was over as a military presence. The Afghan government those soldiers had been supporting was still in place when they left, and fighting among Afghans went on after them. Those later struggles are not the act of the day. The result of 15 February 1989 is the completed departure of the foreign army.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Soviet_withdrawal_from_Afghanistan', publisher: 'Wikipedia' },
    { url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/february/15/newsid_4160000/4160827.stm', publisher: 'BBC' },
  ],
  story: {
    cause: "Soviet fighters had been waging war in Afghanistan. Leaders were bringing those men home.",
    what: "The final Soviet fighters departed Afghanistan. Their going home was complete.",
    consequence: "No Soviet column remained in the land. The final man had departed.",
  },
};

export const algeria1962: EraEvent = {
  id: 'algeria_1962',
  date: '1962-07-03',
  precision: 'day',
  title: 'France recognises Algerian independence',
  kind: 'diplomacy',
  fronts: ['maghreb'],
  countries: ['Algeria', 'France'],
  figures: [],
  note: 'Wikipedia says a referendum on 1 July 1962 produced a vote for independence, that de Gaulle pronounced Algeria independent on 3 July, and that a provisional executive proclaimed 5 July as a day of celebration. The Office of the Historian says Algeria opted for independence in a referendum on 1 July 1962 and that France recognised Algeria as an independent state on 3 July 1962. CVCE titles the declaration “Declaration recognising Algeria’s independence (Paris, 3 July 1962)”. 24H Algérie prints the closing formula “Fait à Paris, le 3 juillet 1962.” The ballot totals, the 5 July anniversary, and President Kennedy’s message are not used above. De Gaulle is named only on the Wikipedia page, so no life is added.',
  mapNote: 'Paris, where France recognised Algerian independence on 3 July 1962 after a referendum on 1 July.',
  levels: {
    primary: {
      cause: 'Algeria was still under French rule when its people were called to vote on independence.',
      what: 'On 1 July 1962 the referendum chose independence, and on 3 July Algeria became independent of France.',
      consequence: 'French rule over Algeria ended, and the country stood as an independent state.',
    },
    secondary: {
      cause: 'France had governed Algeria, and the summer of 1962 was the moment that rule was put to a vote. Electors across the territory were asked to accept or refuse a separate future. The question was independence. French administration was what the ballot was meant to end, and the poll was the instrument chosen for the answer, rather than another season of government from abroad.',
      what: 'Ballots were cast on 1 July 1962, and the choice was independence. Two days later, on 3 July, Algeria became independent of France. The July acts are a vote and then a separation. The electorate’s answer came first. The formal independence followed on the third.',
      consequence: 'What those two July days produced was a state of Algeria standing outside French rule. The referendum had already selected independence, and the third of the month made that selection the country’s new condition. No further season of French administration is the result these dates carry. The separation was complete as a matter of status.',
    },
    university: {
      cause: 'The ballot sat at the end of a long subordination, not at the start of one. Algeria had remained under French rule into 1962, and the instrument for leaving that rule was a referendum of the people who lived there. Voters were asked whether the territory should be independent. The question was national, not the charter of a single municipality. The act dated here is the consultation itself, a poll on separation from France, rather than a ceremony whose hall is fixed in one coastal town.',
      what: 'The poll took place on 1 July 1962 and returned a decision for independence. On 3 July Algeria was then treated as a country independent of France, the formal counterpart of the vote just held. Sequence matters: the electorate spoke, and the status followed within two days. July is the month of both acts, and the third is the day independence was in force. The referendum is the popular choice. The later day is the independence that choice produced.',
      consequence: 'Status, not a march of armies, is what the week changed. Algeria ceased to be a land under French rule and stood as an independent state. The referendum of 1 July had supplied the popular mandate for that change, and 3 July was the day the new standing took effect. The change was national in scale. It was not the capture of one harbour or the fall of a single fortress. The result is a vote for separation, and then independence from France, inside the first week of July 1962.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Algerian_War', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/countries/algeria', publisher: 'Office of the Historian' },
    { url: 'https://www.cvce.eu/en/obj/declaration_recognising_algeria_s_independence_paris_3_july_1962-en-05d4d86f-da65-4c7e-b4d7-e09999516f68.html', publisher: 'CVCE' },
    { url: 'https://www.24hdz.dz/de-gaulle-le-3-juillet-1962-la-france-reconnait-solennellement-lindependance-de-lalgerie/', publisher: '24H Algérie' },
  ],
  story: {
    cause: "Algeria lived under French sway. Its people were asked to vote on breaking free.",
    what: "The ballot picked independence. Two days on, Algeria stood free of France.",
    consequence: "French sway over Algeria finished. The land rose as its own state.",
  },
};

export const mandela1990: EraEvent = {
  id: 'mandela_1990',
  date: '1990-02-11',
  precision: 'day',
  title: 'Mandela walks free from Paarl to Cape Town',
  kind: 'diplomacy',
  fronts: ['africa'],
  countries: ['South Africa'],
  figures: ['nelson_mandela'],
  note: 'Wikipedia says he left Victor Verster Prison on 11 February after an unconditional release announced in February 1990, and that he was driven to Cape Town’s City Hall. It places the prison near Paarl in the sentence on his move there in December 1988. The BBC On This Day page for 11 February 1990 says he appeared at the gates of Victor-Verster Prison in Paarl and then took a car to Cape Town. The hour, the suit, the forty miles, and a count of the crowd are not used above. The BBC calls him deputy-president of the ANC. That office is not in the Wikipedia sentence on the exit, so it is not used above.',
  mapNote: 'Paarl, where Nelson Mandela left Victor Verster Prison on 11 February 1990, and Cape Town, where he was driven that day.',
  levels: {
    primary: {
      cause: 'Nelson Mandela had served 27 years in prison, and President F. W. de Klerk freed him.',
      what: 'On 11 February 1990 he left Victor Verster Prison at Paarl and was driven to Cape Town.',
      consequence: 'He spoke in Cape Town that day, after the African National Congress had been legalised.',
    },
    secondary: {
      cause: 'The man who walked out had been a prisoner for 27 years, held first on Robben Island and later at Victor Verster. Apartheid was still the law of the land. F. W. de Klerk, the president, had moved to legalise the political movement Mandela belonged to and to let him go. What preceded the prison entrance was that decision, not a raid on the walls.',
      what: 'At Paarl, on 11 February 1990, Mandela came out of Victor Verster Prison with his wife beside him. A car then carried the couple on to Cape Town. The journey was the day’s movement, from the prison town to the city. He was free when he left, and the drive was how he reached the coast.',
      consequence: 'In Cape Town he addressed the people who had come to hear him. The African National Congress, long forbidden, had been made legal again as part of the same opening. The speech did not return him to a cell. South Africa’s most famous prisoner was at liberty, and the ban on his organisation had been lifted before he spoke.',
    },
    university: {
      cause: 'Incarceration, not a battlefield command, is what the morning ended. Nelson Mandela had been a captive for 27 years, beginning on Robben Island, off Cape Town, and finishing at Victor Verster Prison near Paarl. Apartheid remained the system he had opposed. President F. W. de Klerk had already chosen to legalise the parties that system had banned, and to release Mandela. The decision to open the prison was the government’s, taken before the prisoner appeared. Nothing in the day was a storming of the walls. It was an official release of a man who had grown old in custody.',
      what: 'The exit itself was on 11 February 1990. Mandela appeared outside the prison in Paarl, Victor Verster behind him, and then travelled by car to Cape Town. His wife was with him at the departure. The order of the places is the prison town first and the coastal city second, a drive rather than a second ceremony in another country. Freedom began when he came out. Cape Town was where that day’s public journey ended, at the civic building where a crowd waited.',
      consequence: 'From a balcony in Cape Town he spoke to the assembly outside, a free man addressing the city he had been driven to. The African National Congress was no longer a banned body. That change and the open door belong to the same political turn: a president had unbanned the movement and let its famous prisoner out. The speech confirmed he was at large. What the date produced was liberty after 27 years, a journey from Paarl to the coast, and a public address in the city, not a return to the island prison.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Nelson_Mandela', publisher: 'Wikipedia' },
    { url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/february/11/newsid_2539000/2539947.stm', publisher: 'BBC' },
  ],
  story: {
    cause: "Nelson Mandela left a twenty-seven-year lockup behind. De Klerk, heading the country, opened the door.",
    what: "He strolled from the Paarl gaol known as Victor Verster. A motor carried him onward into Cape Town.",
    consequence: "He addressed a crowd there on that date. The once-banned ANC was already lawful again.",
  },
};

export const nelsonMandela: EraFigure = {
  id: 'nelson_mandela',
  name: 'Nelson Mandela',
  role: 'campaigner',
  country: 'South Africa',
  allegiance: 'African National Congress',
  note: 'Wikipedia and the BBC both say he was freed on 11 February 1990 after 27 years, that he left Victor Verster Prison at Paarl, and that he went on to Cape Town. The BBC calls him deputy-president of the ANC on the balcony. That office is not in the Wikipedia sentence on the exit, so the life does not use it.',
  story: 'Release ended more than two decades behind bars. A car then carried him onward to the coast.',
  bio: {
    primary: 'Nelson Mandela left Victor Verster Prison at Paarl on 11 February 1990, after 27 years in prison, and was driven to Cape Town.',
    secondary: 'Nelson Mandela was freed on 11 February 1990 after 27 years as a prisoner. He walked out of Victor Verster Prison at Paarl, and a car took him to Cape Town, where he spoke. F. W. de Klerk had released him, and the African National Congress had been legalised. The life is that exit, the two towns, and the years just ended.',
    university: 'Mandela’s act on 11 February 1990 was to leave custody and appear in public as a free man. He had been imprisoned for 27 years, latterly at Victor Verster near Paarl, and he had earlier been held on Robben Island. President F. W. de Klerk’s release of him put him at liberty. From the prison he was driven to Cape Town and spoke there. The African National Congress was legal again. The life that the day will bear is the prisoner who came out, the drive from Paarl to the city, and the speech of a man no longer locked up.',
  },
  sources: mandela1990.sources,
};

export const cairo2011: EraEvent = {
  id: 'cairo_2011',
  date: '2011-02-11',
  precision: 'day',
  title: 'Mubarak resigns in Cairo',
  kind: 'rising',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['hosni_mubarak'],
  note: 'Wikipedia dates the resignation to 11 February 2011 and says the military council was chaired by Muhammad Hussein Tantawy, who on 13 February suspended the constitution. Al Jazeera prints 11 Feb 2011, says Mubarak resigned and handed power to the armed forces, and names Cairo’s Tahrir Square. The 13 February decrees, the chair’s name, and a count of the crowd are not used above. No life is added for the officer heading that council, because the pages do not give him one shared name and one shared act.',
  mapNote: 'Cairo, where Hosni Mubarak resigned as president on 11 February 2011 after protests in Tahrir Square.',
  levels: {
    primary: {
      cause: 'Hosni Mubarak was president of Egypt, and protesters had filled Cairo’s Tahrir Square.',
      what: 'On 11 February 2011 he resigned, and Omar Suleiman announced that power passed to the armed forces.',
      consequence: 'Mubarak was no longer president, and the armed forces held authority in Egypt.',
    },
    secondary: {
      cause: 'Egypt’s presidency was still Hosni Mubarak’s when demonstrators made the capital their arena. They gathered in Tahrir Square, the broad plaza at the heart of Cairo, and they stayed in the open rather than sending a quiet petition. The person they wanted out was the president. The city was the scene. No column of foreign troops had come to remove him, and the pressure was the crowd in that square.',
      what: 'The announcement fell on 11 February 2011. Vice-president Omar Suleiman told the country that Mubarak had given up the presidency and that authority now lay with the supreme council of the armed forces. Those words were the resignation itself. In the square the crowd received them at once. Cairo heard that the president had left office and that the military council would hold power.',
      consequence: 'From that night the office was no longer his. Authority sat with the armed forces’ council, not with a civilian successor chosen the same hour. The gathering in the capital had its result: the president was out. What the day settled was his departure and the military council’s receipt of power. The square in Cairo had been the public place of that change.',
    },
    university: {
      cause: 'What ended was a presidency confronted in its own capital, not a garrison taken by an invading army. Hosni Mubarak still occupied the office when people assembled in Cairo and made Tahrir Square the ground of their protest. The plaza was open, central, and full. Those who stood there were demonstrators, not a visiting delegation, and the rule they opposed was his. No expeditionary force had been called in to topple him. The instrument of pressure was the crowd itself, visible in the middle of the city, and it remained there until the announcement of his departure. The challenge was public, urban, and aimed at the man in the presidency.',
      what: 'Suleiman’s statement on 11 February 2011 was the act that closed the presidency. He told Egypt that Mubarak had resigned and that power had been turned over to the supreme council of the armed forces. The council, not a newly elected cabinet, received that authority. The scene of the reception was Tahrir Square in Cairo, where the crowd had been waiting. Resignation and transfer happened together: the president left office, and the armed forces’ leadership was what remained in charge. The day is that February date, and the deed is the handover announced in the capital.',
      consequence: 'Once the announcement had been made, Mubarak’s presidency was finished and the armed forces held the authority he had given up. Cairo’s square had heard the news as the result the demonstrators had sought. No elected replacement took the oath in the same hour. The military council was the body left to administer the country. That is the whole of the day’s political result: a president out of office, and the military leadership in possession of the power he surrendered. The crowd in the square had wanted him gone, and the announcement said he was. What remained in charge was the armed forces.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Egyptian_revolution_of_2011', publisher: 'Wikipedia' },
    { url: 'https://www.aljazeera.com/news/2011/2/11/hosni-mubarak-resigns-as-president', publisher: 'Al Jazeera' },
  ],
  story: {
    cause: "Hosni Mubarak led Egypt from the top. Crowds had packed Cairo’s Tahrir plaza.",
    what: "He stepped down. Omar Suleiman told the nation that control passed to the generals.",
    consequence: "Mubarak’s years at the top were finished. Egypt’s generals now wielded command.",
  },
};

export const hosniMubarak: EraFigure = {
  id: 'hosni_mubarak',
  name: 'Hosni Mubarak',
  role: 'president',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Both pages say he resigned the presidency on 11 February 2011 and that power passed to the armed forces. Al Jazeera names Omar Suleiman as the vice-president who announced it. Wikipedia names the same announcement. A chair of the military council is named only in forms the two pages do not share, so no second life is added.',
  bio: {
    primary: 'Hosni Mubarak resigned the Egyptian presidency on 11 February 2011, and power in Cairo passed to the armed forces.',
    secondary: 'Hosni Mubarak was the president who left office on 11 February 2011. Omar Suleiman announced the resignation, and authority went to the supreme council of the armed forces. The scene of the public response was Tahrir Square in Cairo. The life is that president, that February day, and the handover to the military council in the capital.',
    university: 'Mubarak’s part on 11 February 2011 is the resignation itself. He had been president of Egypt, and the announcement said he had given the office up. Power passed to the armed forces. Cairo, and the square where protesters had gathered, was where that news landed. The life is the man who quit and the day he quit, together with the military council that received what he surrendered. The public place of the news was Tahrir Square. No later courtroom, and no tally of his years in the palace, is folded into the act.',
  },
  sources: cairo2011.sources,
};

export const lisbon1974: EraEvent = {
  id: 'lisbon_1974',
  date: '1974-04-25',
  precision: 'day',
  title: 'The Carnation Revolution in Lisbon',
  kind: 'rising',
  fronts: ['iberia'],
  countries: ['Portugal'],
  figures: ['antonio_de_spinola'],
  note: 'Wikipedia says Caetano took refuge at the headquarters of the Lisbon military police in the Largo do Carmo and was pressed to cede power to Spínola. The BBC says tanks entered the centre of Lisbon and that General Spinola, spelled Antoniio de Spinola on that page, received the prime minister’s surrender. Wikipedia places his earlier dismissal in the Guinea command. The BBC says he was sacked as deputy armed forces minister. A civilian death count is on the BBC page only, so it is not used above. The Salazar Bridge, the airport, and the broadcast stations are on the BBC page and are not a second town.',
  mapNote: 'Lisbon, where rebel troops entered on 25 April 1974 and Marcelo Caetano surrendered power to António de Spínola.',
  levels: {
    primary: {
      cause: 'Portugal had lived nearly fifty years under the Estado Novo, and officers opposed to that dictatorship prepared a coup.',
      what: 'On 25 April 1974 their troops took Lisbon, and Prime Minister Marcelo Caetano surrendered power to António de Spínola.',
      consequence: 'The dictatorship ended, and crowds in Lisbon put carnations on the soldiers who had carried out the coup.',
    },
    secondary: {
      cause: 'The Estado Novo still governed Portugal in 1974, nearly fifty years after dictatorship had shut ordinary politics. Colonial wars in Africa had dragged on, and many officers no longer believed those campaigns could be won by force alone. Marcelo Caetano was prime minister. The Armed Forces Movement prepared to remove his cabinet. The motive was that long authoritarian rule and the African wars, not a street quarrel that began at dawn.',
      what: 'Before sunrise on 25 April 1974 the Movement of the Armed Forces sent troops into Lisbon and took hold of the capital. Marcelo Caetano had sheltered with ministers at a military-police barracks, and there he gave up his office. António de Spínola received that surrender. By morning the rebels, not the old cabinet, controlled the city.',
      consequence: 'The Estado Novo was finished. People came into the streets of Lisbon and pressed carnations onto uniforms. The day became known as the Carnation Revolution. A junta under Spínola was to manage the passage toward elections. The closed regime that had lasted nearly fifty years did not survive the morning.',
    },
    university: {
      cause: 'What fell was a political order older than Caetano’s own premiership. Portugal had been a dictatorship for nearly fifty years, under the name Estado Novo, and Marcelo Caetano was the prime minister who still headed it. The country’s soldiers were tied down in African wars that senior officers had come to call unwinnable by arms alone. António de Spínola had said as much, and he had been dismissed from his post before the rising. Officers who shared that view built the Armed Forces Movement and aimed it at the government in the capital. They were not a foreign column crossing a border, and they were not answering one neighbourhood riot. The pressure behind the date was internal: a closed regime, and colonial campaigns the officer corps would no longer carry.',
      what: 'The stroke came on 25 April 1974. Units of the Armed Forces Movement entered Lisbon after midnight and made themselves masters of the capital. Marcelo Caetano did not bargain from his desk. He had gone to a barracks of the military police inside the city, and the insurgents surrounded him until he yielded the government. António de Spínola accepted the surrender. When daylight arrived, the rebels held Lisbon, and the prime minister of the old regime no longer ruled.',
      consequence: 'That submission was the end of the Estado Novo. A dictatorship measured in decades closed on a single morning. In Lisbon civilians met the soldiers with carnations, the flowers that named the revolution, and they set the blooms on uniforms while the city rejoiced. Spínola headed a junta meant to steer Portugal toward an elected government. The African wars were not concluded on the pavement that day, yet the ministry that had fought them was gone, and the capital belonged to the officers who had demanded another course.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Carnation_Revolution', publisher: 'Wikipedia' },
    { url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/april/25/newsid_4754000/4754581.stm', publisher: 'BBC' },
  ],
  story: {
    cause: "Portugal had endured almost fifty years under Estado Novo. Officers who hated that dictatorship prepared a coup.",
    what: "Their fighters seized Lisbon. Prime minister Marcelo Caetano handed power to Spinola.",
    consequence: "The dictatorship collapsed. Lisbon people tucked carnations onto the fighters of the coup.",
  },
};

export const antonioDeSpinola: EraFigure = {
  id: 'antonio_de_spinola',
  name: 'António de Spínola',
  role: 'general',
  country: 'Portugal',
  allegiance: 'Portugal',
  note: 'Both pages say he received Marcelo Caetano’s surrender in Lisbon on 25 April 1974. The BBC spells him Antoniio de Spinola. Wikipedia places the earlier dismissal in the Guinea command, and the BBC says he was sacked as deputy armed forces minister, so the life does not name the post he lost.',
  bio: {
    primary: 'António de Spínola received Marcelo Caetano’s surrender in Lisbon on 25 April 1974, and the Estado Novo fell that morning.',
    secondary: 'António de Spínola was the general who took Marcelo Caetano’s surrender in Lisbon on 25 April 1974. He had been dismissed from office after arguing that Portugal’s African wars could not be won by arms alone. On the morning of the coup he stood at the head of the junta that was to carry the country out of the Estado Novo. The life is that reception of the surrender, in the capital, on the day the dictatorship ended.',
    university: 'Spínola’s act on 25 April 1974 was to receive the prime minister’s surrender and to front the junta that replaced the Estado Novo. Marcelo Caetano yielded in Lisbon, and António de Spínola was the officer who accepted that yielding. He had already lost his post for saying the African campaigns were beyond a purely military solution, and the coup then placed him over the transition. The life that the morning will bear is the dismissed general returned as the man to whom the old government handed power, in the capital, while carnations appeared on the soldiers’ uniforms. Later months of the junta are not folded into the act of that day.',
  },
  sources: lisbon1974.sources,
};

export const myanmar2021: EraEvent = {
  id: 'myanmar_2021',
  date: '2021-02-01',
  precision: 'day',
  title: 'The army seizes power in Naypyidaw',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Myanmar'],
  figures: ['min_aung_hlaing'],
  note: 'Wikipedia says Acting President Myint Swe transferred legislation, administration, and the judiciary to Min Aung Hlaing, and that parliament was to be sworn in the next day. The BBC does not name Myint Swe and does not list those three functions. Both place the seizure on 1 February 2021, name the capital Naypyidaw or Nay Pyi Taw, and say power went to Min Aung Hlaing while Aung San Suu Kyi and Win Myint were detained. The BBC also says soldiers blocked roads in Yangon the same morning. That is not an ordered movement out of the capital, so Yangon is not a second point.',
  mapNote: 'Naypyidaw, where the army seized power on 1 February 2021 and gave it to Min Aung Hlaing.',
  levels: {
    primary: {
      cause: 'Aung San Suu Kyi’s party had won the recent election, and the army rejected that result.',
      what: 'On 1 February 2021 the military seized power in Naypyidaw and handed it to Min Aung Hlaing.',
      consequence: 'Suu Kyi and President Win Myint were detained, and a one-year state of emergency was declared.',
    },
    secondary: {
      cause: 'Myanmar had held a general election, and the National League for Democracy, the party of Aung San Suu Kyi, won it by a wide margin. The armed forces would not accept that outcome. They treated the vote as unfit to stand. Civilian government, restored only in the previous decade, was the arrangement they now moved to end.',
      what: 'In the early hours of 1 February 2021 soldiers took the capital, Naypyidaw. The army’s television said that power had passed to the commander-in-chief, Min Aung Hlaing. A one-year state of emergency was declared as that handover was announced. The takeover was a coup in the capital, carried out by the armed forces against the elected government.',
      consequence: 'Aung San Suu Kyi and President Win Myint were arrested in the raids, along with other leaders of their party. Roads in Naypyidaw were blocked. The civilian presidency did not continue. Authority sat with Min Aung Hlaing under the emergency declared that morning.',
    },
    university: {
      cause: 'The morning’s target was a civilian government that had just been returned at the ballot box. In the November 2020 election the National League for Democracy, led by Aung San Suu Kyi, won by a wide margin, and the armed forces’ own party was left far behind. The generals would not let that result stand. What they ended was the limited civilian rule begun after 2011, when the long military government had started to give way. The coup was not an invasion from abroad. It was the army closing a political opening it was unwilling to leave in the winners’ hands.',
      what: 'Before dawn on 1 February 2021 the army struck in Naypyidaw, the capital. Detachments detained the elected leadership. A state of emergency lasting a year was declared, and power was handed to Senior General Min Aung Hlaing, the commander-in-chief. The army’s broadcast told the country of that transfer. The capital woke under military control, and the general named on the broadcast held the emergency authority. No foreign force had entered. The deed was an internal seizure of the state.',
      consequence: 'Aung San Suu Kyi and Win Myint, the president, were in custody, with other party leaders taken in the same raids. Soldiers blocked roads in Naypyidaw. Phones toward the capital failed, and broadcasts were interrupted. No large battle was reported in the streets that morning. The political result was nonetheless complete: the election was set aside, the armed forces stood in place of the civilian cabinet, and Min Aung Hlaing held the emergency power announced in the capital.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/2021_Myanmar_coup_d%27%C3%A9tat', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-asia-55882489', publisher: 'BBC' },
  ],
  story: {
    cause: "The ballot had just favoured Aung San Suu Kyi’s grouping. Uniformed chiefs threw that verdict away.",
    what: "In Naypyidaw those chiefs grabbed the reins. They handed the reins to Min Aung Hlaing.",
    consequence: "Suu Kyi and Win Myint were locked away. A twelve-month crisis rule was proclaimed.",
  },
};

export const minAungHlaing: EraFigure = {
  id: 'min_aung_hlaing',
  name: 'Min Aung Hlaing',
  role: 'general',
  country: 'Myanmar',
  allegiance: 'Myanmar',
  note: 'Both pages say power was handed to him on 1 February 2021 and that Aung San Suu Kyi and Win Myint were detained. Wikipedia alone names Myint Swe as the acting president who transferred legislation, administration, and the judiciary, so those three functions are not in the life.',
  bio: {
    primary: 'Min Aung Hlaing received emergency power in Naypyidaw on 1 February 2021, when the army removed Myanmar’s elected leaders.',
    secondary: 'Min Aung Hlaing was the commander-in-chief to whom Myanmar’s army handed power on 1 February 2021. The transfer was announced in Naypyidaw, and a one-year state of emergency accompanied it. Aung San Suu Kyi and President Win Myint were detained as that authority passed. The life is the general who took the emergency, in the capital, on the morning of the coup.',
    university: 'What belongs to this officer on the opening day of February 2021 is acceptance of the authority the armed forces had just seized. Senior General Min Aung Hlaing already commanded the defence services when the broadcast named him as the man now in charge. A twelve-month emergency was proclaimed in the capital, Naypyidaw, and troops shut roads there. The elected figures Aung San Suu Kyi and Win Myint were under arrest while that announcement went out. Biography here stops at the handover. Campaigns fought in later months stay outside this portrait of the morning.',
  },
  sources: myanmar2021.sources,
};

export const tunis2011: EraEvent = {
  id: 'tunis_2011',
  date: '2011-01-14',
  precision: 'day',
  title: 'Ben Ali flees Tunis',
  kind: 'rising',
  fronts: ['maghreb'],
  countries: ['Tunisia'],
  figures: ['zine_el_abidine_ben_ali'],
  note: 'Wikipedia dates an official resignation to 14 January 2011, after he fled to Saudi Arabia. Al Jazeera’s report of 15 January 2011 says the flight was a day earlier and that he had ruled since a coup in 1987. It records demands that he resign and describes the departure, so the shared act above is the flight, not a form of words for a signed resignation. Both name Tunis and Saudi Arabia. Wikipedia hands the presidency to parliamentary speaker Fouad Mebazaa. Al Jazeera has the Constitutional Court announce that appointment. Mohamed Bouazizi’s death is on the Wikipedia page and is not in the Al Jazeera report of the flight, so it is not used above.',
  mapNote: 'Tunis, the capital Zine El Abidine Ben Ali fled on 14 January 2011, when he left Tunisia for Saudi Arabia.',
  levels: {
    primary: {
      cause: 'Zine El Abidine Ben Ali had ruled Tunisia for more than two decades, and protests had filled the streets.',
      what: 'On 14 January 2011 he fled the country for Saudi Arabia, and the unrest was in the capital, Tunis.',
      consequence: 'His long presidency ended, and power in Tunisia no longer rested with Ben Ali.',
    },
    secondary: {
      cause: 'For more than two decades Zine El Abidine Ben Ali had been president of Tunisia, in office since 1987. By the winter of 2010–2011 demonstrations against his rule had spread through the country and into Tunis. The crowds wanted him gone. The pressure was civil resistance in the capital, not an army marching in from a neighbouring state.',
      what: 'On 14 January 2011 Ben Ali left Tunisia. He and his family went to Saudi Arabia. The departure followed weeks of violent protest. In Tunis, the capital, the army was dealing with groups in the streets as the presidency collapsed. The office he had held since 1987 was no longer his once he had gone.',
      consequence: 'The flight closed a presidency of more than two decades. Saudi Arabia received Ben Ali and his family. Fouad Mebazaa, speaker of parliament, was named to the vacant presidency. The man who had ruled Tunisia was out of the country, and the capital had seen the uprising that drove him there.',
    },
    university: {
      cause: 'Ben Ali’s presidency was already old when the streets turned against it. He had governed Tunisia since 1987, more than two decades, and the political order around him left little room for open opposition. Late in 2010 protests grew into a national campaign of demonstrations. The movement reached Tunis, where a curfew followed clashes. No foreign expedition arrived to topple him. The force at work was the uprising inside the country, concentrated at the end in the capital.',
      what: 'The break came on 14 January 2011. Zine El Abidine Ben Ali fled, ending the hold he had kept on the presidency since 1987. Saudi Arabia took him and his family in. Violent demonstrations had climaxed in Tunis, with groups in the streets and the army struggling to contain the disorder. The capital, not a distant garrison, was the city of that climax. Exile was the act that closed the office: he left power by leaving the country.',
      consequence: 'Once he was gone, the presidency he had occupied since 1987 was vacant. Fouad Mebazaa, speaker of parliament, was the figure named to fill it. Saudi Arabia’s welcome confirmed that the former president was outside the country he had ruled. The uprising in Tunis had its result. What the date settled was his flight and the end of that long personal rule, not a treaty and not a change of frontier. The capital remained the place where the crowds had made his departure unavoidable.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Tunisian_revolution', publisher: 'Wikipedia' },
    { url: 'https://www.aljazeera.com/news/2011/1/14/tunisias-ben-ali-flees-amid-unrest', publisher: 'Al Jazeera' },
  ],
  story: {
    cause: "Zine El Abidine Ben Ali had governed Tunisia for twenty-plus years. Protests had packed the streets.",
    what: "He bolted to Saudi Arabia. Unrest shook the capital, Tunis.",
    consequence: "His lengthy presidency was finished. Power in Tunisia passed from Ben Ali.",
  },
};

export const zineElAbidineBenAli: EraFigure = {
  id: 'zine_el_abidine_ben_ali',
  name: 'Zine El Abidine Ben Ali',
  role: 'president',
  country: 'Tunisia',
  allegiance: 'Tunisia',
  note: 'Both pages say he fled to Saudi Arabia after ruling since 1987, and both place the unrest in Tunis. Wikipedia adds that he officially resigned on 14 January 2011. Al Jazeera’s 15 January report calls the flight a day earlier and records demands that he resign, so the life uses the flight rather than a signed resignation.',
  bio: {
    primary: 'Zine El Abidine Ben Ali fled Tunisia for Saudi Arabia on 14 January 2011, ending a presidency of more than two decades.',
    secondary: 'The man who left was Tunisia’s long-serving president. On 14 January 2011 Zine El Abidine Ben Ali departed for Saudi Arabia, closing a tenure that had begun in 1987 and had run more than two decades. Demonstrators had packed Tunis. Troops stood in the capital while his authority broke up. The life is the exit itself, the city abandoned, and the office that shut when he went abroad.',
    university: 'Ben Ali’s act on 14 January 2011 was to leave the country he governed. He had held Tunisia’s presidency since 1987, more than two decades. Saudi Arabia received him and his family after violent demonstrations climaxed in Tunis. The office did not survive his departure. The life is the ruler who fled, the capital he abandoned, and the day that long personal rule closed. What others did with the vacant chair afterwards is not part of his own act.',
  },
  sources: tunis2011.sources,
};

export const shusha2020: EraEvent = {
  id: 'shusha_2020',
  date: '2020-11-08',
  precision: 'day',
  title: 'Aliyev announces the capture of Shusha',
  kind: 'battle',
  fronts: ['black_sea'],
  countries: ['Azerbaijan', 'Armenia'],
  figures: ['ilham_aliyev'],
  note: 'Wikipedia says Azerbaijani special forces entered Shusha on 6 November, that Armenian forces were driven out after two days, and that on 8 November Ilham Aliyev stated his forces had taken control, with Armenia issuing a denial. It also says that on 9 November a defence-ministry video and an Artsakh statement confirmed the loss. The BBC report of 8 November 2020 quotes Aliyev’s televised announcement that forces had gained control of Shusha, known as Shushi in Armenian, and says Armenia denied the loss and said fighting was still going on. The 6 November entry, the 9 November confirmation, and the name Shushi are not used above. Stepanakert is the capital the town overlooks on the BBC page, not a second stage of a march.',
  mapNote: 'Shusha, the town Ilham Aliyev said Azerbaijani forces had taken on 8 November 2020, a claim Armenia denied.',
  levels: {
    primary: {
      cause: 'Fighting over Nagorno-Karabakh had resumed in September, and by November it had reached the town of Shusha.',
      what: 'On 8 November 2020 President Ilham Aliyev stated that Azerbaijani forces had taken control of Shusha.',
      consequence: 'Armenia denied the statement, and rejected the claim that Shusha had been taken.',
    },
    secondary: {
      cause: 'September had already reopened combat in Nagorno-Karabakh, a disputed region where the guns had been quiet and were quiet no longer. Weeks of fighting followed that reopening. Azerbaijani troops spent those weeks advancing. Armenian troops stayed in the field against them. The town named when a gain was claimed was Shusha.',
      what: 'The claim was made on 8 November 2020. Ilham Aliyev, president of Azerbaijan, told the country that his soldiers had gained Shusha. He presented the town as already in their hands, a capture he said had happened, not an objective still to be attempted later in the war.',
      consequence: 'Armenia refused the claim on the same day. Its denial rejected the story that Shusha had changed hands. The date therefore holds a presidential declaration of control and an Armenian refusal of that declaration. The public record of 8 November is the pair of those statements.',
    },
    university: {
      cause: 'The quarrel did not begin with a speech. Nagorno-Karabakh was disputed ground, and September had brought fighting back into it after a pause. From that month Azerbaijani units pressed forward through the territory while Armenian units remained to resist them. By the time a president spoke about one town, the campaign had already been running for weeks. Shusha is the place that speech concerned. Understanding the day means seeing a war already under way, and one town inside it, rather than an isolated announcement with no battlefield behind it.',
      what: 'Ilham Aliyev used 8 November 2020 to tell Azerbaijan that its forces possessed Shusha. The sentence he offered was a report of control, delivered by the president while the war continued, and it identified that town as taken. He was not outlining a plan for a later assault. He was declaring a result. The words put Shusha, and the army he said had entered into possession of it, at the centre of the day’s news from the Azerbaijani side.',
      consequence: 'The Armenian answer was a denial, given the same day, and it withheld agreement that the town had been lost. Listeners were left with two incompatible public positions: possession asserted by Azerbaijan’s president, and possession rejected by Armenia. No joint communiqué closed the gap between them. What 8 November leaves standing is Aliyev’s announcement and Armenia’s refusal of it. The streets themselves were not described in one agreed picture that afternoon.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Shusha_(2020)', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-europe-54862180', publisher: 'BBC' },
  ],
  story: {
    cause: "Clashes over Nagorno-Karabakh had flared again in September. By November they had got to the town of Shusha.",
    what: "President Ilham Aliyev said Azerbaijani fighters had won Shusha. He announced it as a fact.",
    consequence: "Armenia denied those words. It refused the report that Shusha had fallen.",
  },
};

export const ilhamAliyev: EraFigure = {
  id: 'ilham_aliyev',
  name: 'Ilham Aliyev',
  role: 'president',
  country: 'Azerbaijan',
  allegiance: 'Azerbaijan',
  note: 'Both pages say that on 8 November 2020 he announced Azerbaijani forces had taken Shusha, and that Armenia denied it. The BBC calls the announcement a televised address and gives the Armenian name Shushi. Wikipedia dates an entry into the town to 6 November and a confirmation to 9 November. Those extras are not part of the life.',
  bio: {
    primary: 'On 8 November 2020 Ilham Aliyev announced that Azerbaijani forces had taken Shusha, and Armenia denied the claim.',
    secondary: 'Ilham Aliyev was the president who, on 8 November 2020, told Azerbaijan that its forces had gained the town of Shusha. The announcement presented the capture as accomplished. Armenia denied the loss the same day. The life is that declaration, the town it named, and the refusal that met it. Later confirmation of the streets is not folded into the act.',
    university: 'Aliyev’s act on 8 November 2020 was to declare that Azerbaijani forces held Shusha. He spoke as president, in the midst of the war over Nagorno-Karabakh, and he offered the town as taken. Armenia’s denial arrived the same day and would not grant the claim. The life that the date will bear is the president who made the announcement and the refusal he received. What film or a further statement showed on the following day is outside that act.',
  },
  sources: shusha2020.sources,
};

export const sirte2011: EraEvent = {
  id: 'sirte_2011',
  date: '2011-10-20',
  precision: 'day',
  title: 'Gaddafi is killed at Sirte',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Libya'],
  figures: ['muammar_gaddafi'],
  note: 'Wikipedia says he was killed on 20 October 2011 after the Battle of Sirte, captured by National Transitional Council forces and killed shortly afterwards, and that he had been in Sirte as those forces took the city. History.com prints the name Muammar al-Qaddafi and says that on 20 October 2011 he was captured and killed by rebel forces near his hometown of Sirte. A later sentence on that page says he was captured and shot. The drainage pipe, the crossfire, his age, and the 1969 coup are not in both pages, so they are not used above. The spelling in the text follows Wikipedia.',
  mapNote: 'Sirte, the Libyan town where Muammar Gaddafi was captured and killed on 20 October 2011.',
  levels: {
    primary: {
      cause: 'Rebel forces were fighting Muammar Gaddafi’s men for his hometown, the Libyan town of Sirte.',
      what: 'On 20 October 2011 those forces captured him at Sirte and killed him.',
      consequence: 'The capture and killing at Sirte ended Muammar Gaddafi’s rule of Libya.',
    },
    secondary: {
      cause: 'Sirte was the last town that still mattered to the man who had ruled Libya. Rebel forces had closed in on it, and Gaddafi was there as they fought for the place. The struggle was not a parade in a capital already quiet. It was a fight for the hometown where his remaining loyalists still stood.',
      what: 'The end came on 20 October 2011. Fighters opposed to him took Muammar Gaddafi at Sirte. They killed him after that capture. The day is the capture and the death together, at Sirte, not a rumour of a flight that ended in some other country.',
      consequence: 'Libya’s leader did not survive Sirte. Once he had been captured and killed, the rule he had exercised was finished. The rebels who took him were the force in the town. His death is the result the date carries, and Sirte is the place where that result was made.',
    },
    university: {
      cause: 'By October the revolt against Muammar Gaddafi had been under way for months, and the fighting had narrowed to towns that still held for him. Sirte, his hometown, was the place where he remained while hostile fighters pressed in. Loyalists were with him there. The background to the day is that shrinking fight, a leader facing rebel forces in the town of his last stand, and a capture that would happen inside it. The soldiers who mattered were already engaged against him at Sirte.',
      what: 'On 20 October 2011 the fighters captured him at Sirte and killed him. Capture came first, and death followed, on that date and in that town. He did not leave Sirte alive. Rebel forces are the people who took him. The act is that Libya’s leader was seized and that he died at Sirte, while the fight for his hometown was still the war’s last crisis. No later argument about the weapon changes the capture or the death.',
      consequence: 'Gaddafi’s death closed his leadership of Libya. The man captured at Sirte on 20 October 2011 did not return to govern. Rebel forces held the advantage in the town where he fell. The consequence that belongs to this date is the end of his rule, produced by capture and killing at the hometown he had not escaped. Libya was no longer a state he could command once that day had closed.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Killing_of_Muammar_Gaddafi', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/october-20/libyan-dictator-moammar-gadhafi-is-killed', publisher: 'History.com' },
  ],
  story: {
    cause: "Rebel fighters were battling Muammar Gaddafi’s band for Sirte. Sirte was his hometown in Libya.",
    what: "Those fighters caught him at Sirte and slew him. The day was 20 October.",
    consequence: "Catching and slaying him at Sirte finished Gaddafi’s rule of Libya.",
  },
};

export const muammarGaddafi: EraFigure = {
  id: 'muammar_gaddafi',
  name: 'Muammar Gaddafi',
  role: 'leader',
  country: 'Libya',
  allegiance: 'Libya',
  note: 'History.com spells him Muammar al-Qaddafi and says he was captured and killed near Sirte. Wikipedia spells him Muammar Gaddafi and says he was captured in the battle of Sirte and killed shortly afterwards. Both date the death to 20 October 2011. The life uses the capture and the killing, not a disputed account of the weapon.',
  bio: {
    primary: 'Muammar Gaddafi was captured and killed at Sirte on 20 October 2011, and his rule of Libya ended there.',
    secondary: 'Muammar Gaddafi had been Libya’s leader. On 20 October 2011 rebel forces captured him at Sirte, his hometown, and killed him. The life is that capture and that death, in the town where the last fighting around him was decided. A spelling used elsewhere, and the minutes between capture and death, do not change the act.',
    university: 'Gaddafi’s last act in power was to be taken and killed at Sirte on 20 October 2011. He was the Libyan leader the rebels seized that day, in the hometown the fight had come down to, and he did not leave it alive. The life stops at the capture and the killing. He was the ruler who died at Sirte, and 20 October 2011 is the date on which that rule ended. The hometown, the seizure, and the death are the whole of the act the day will bear.',
  },
  sources: sirte2011.sources,
};

export const haiti1994: EraEvent = {
  id: 'haiti_1994',
  date: '1994-09-19',
  precision: 'day',
  title: 'United States-led forces enter Haiti',
  kind: 'invasion',
  fronts: ['americas'],
  countries: ['United States', 'Haiti'],
  figures: [],
  note: 'Wikipedia dates Operation Uphold Democracy from 19 September 1994 and says the first United States troops began landing at an airfield in Port-au-Prince that morning. The Washington Post, filed from Port-au-Prince on 19 September 1994, says thousands of United States troops landed unopposed in Haiti and occupied the capital, and that the first troops hit the ground at Mais Gate International Airport. The Office of the Historian dates the operation to 19 September and does not name the landing city. Cédras is the junta leader on the Wikipedia page. The meeting with General Shelton on 20 September is on the State Department page only, so no life is added. Bill Clinton is not given a life.',
  mapNote: 'Port-au-Prince, where United States-led forces landed on 19 September 1994 and occupied the Haitian capital.',
  levels: {
    primary: {
      cause: 'Raoul Cédras led the military regime that had held Haiti since a coup in 1991.',
      what: 'On 19 September 1994 United States-led forces entered Haiti under a planned operation.',
      consequence: 'The aim of that entry was to restore Jean-Bertrand Aristide, the elected president the coup had removed.',
    },
    secondary: {
      cause: 'Haiti’s elected government had been thrown out in 1991, and a military regime under Raoul Cédras had held the country since that coup. Jean-Bertrand Aristide was the president the coup had displaced. Pressure and talks had not put him back. By September 1994 an armed entry was the course that had been prepared.',
      what: 'The entry came on 19 September 1994. Forces led by the United States went into Haiti as the operation that had been set for that day went forward. They were not a naval demonstration offshore that never landed. They came onto Haitian soil, and the landing was the act of the date.',
      consequence: 'The political purpose of the landing was Aristide’s restoration. The military regime Cédras led was the order the operation had been sent to end. Haitian leaders gave way rather than turn the arrival into a battle, and the path back to the elected president was the result the intervention sought.',
    },
    university: {
      cause: 'What produced the September landing was a coup that had already lasted three years. In 1991 officers led by Raoul Cédras had overthrown Jean-Bertrand Aristide, Haiti’s elected president, and a military regime had governed in his place. Diplomacy and embargoes had not reversed that seizure. The United States, with a mandate to restore the displaced government, prepared an operation and fixed a day for it. The cause is that unfinished overthrow, and the decision to answer it with troops rather than with another note of protest.',
      what: 'On 19 September 1994 the force went in. United States-led troops entered Haiti on the day the operation had been scheduled to begin, and the launch was not called off. They made their entry while the last talks were still in motion, without knowing whether the shore would be fought for. The deed of the date is that arrival on Haitian ground. Soldiers came ashore to confront the military regime, and the country they entered was Haiti.',
      consequence: 'The landing’s purpose was to bring Aristide back and to remove the military regime that had kept him out. Haitian leaders capitulated in time to spare the entry a bloodbath, so the first day did not become a sack of the capital. Restoration of the elected president remained the political end. Cédras’s junta was the order that entry had been built to finish, and the intervention turned Haiti from a coup regime towards the return of the man the coup had expelled.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Operation_Uphold_Democracy', publisher: 'Wikipedia' },
    { url: 'https://www.washingtonpost.com/archive/politics/1994/09/20/us-troops-find-haiti-calm-military-cooperative/8132e941-84c8-463b-bcb6-bf46681f0000/', publisher: 'The Washington Post' },
    { url: 'https://history.state.gov/milestones/1993-2000/haiti', publisher: 'Office of the Historian' },
  ],
  story: {
    cause: "Raoul Cedras headed the junta gripping Haiti from the 1991 coup. Military rule had lasted since then.",
    what: "Columns under United States lead went into Haiti. The move was a planned operation.",
    consequence: "The goal was restoring Jean-Bertrand Aristide. He was the elected president the coup had ousted.",
  },
};

export const kampala1979: EraEvent = {
  id: 'kampala_1979',
  date: '1979-04',
  precision: 'month',
  title: 'Tanzanian forces capture Kampala',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Uganda', 'Tanzania'],
  figures: ['idi_amin'],
  note: 'History.com dates Idi Amin’s flight from Kampala to 11 April 1979 and says the city fell two days later. Wikipedia dates the cutting of the roads out of Kampala to dawn on 11 April, and it says the hour of his flight to Jinja is not agreed. The day is therefore kept to the month. Troop counts and the Libyan role are on the Wikipedia page only. A death toll printed on the History.com page is not used above.',
  mapNote: 'Kampala, the Ugandan capital that Tanzanian troops and Ugandan forces opposed to Idi Amin captured in April 1979.',
  levels: {
    primary: {
      cause: 'Idi Amin had held Uganda since seizing power in 1971, and in October 1978 his soldiers crossed into Tanzania.',
      what: 'In April 1979 Tanzanian troops and Ugandan forces opposed to him captured Kampala, the capital.',
      consequence: 'That capture ended Amin’s dictatorship, and the ruler who had dominated Uganda ceased to govern the country.',
    },
    secondary: {
      cause: 'Brutal misgovernment had already left the Ugandan state brittle when its president picked a quarrel with the southern neighbour. The raid was thrown back. The reply was a return invasion, and Ugandans who had broken with the regime marched beside the foreign army toward the city where he sat.',
      what: 'During that April the columns fought their way into the city and took possession of its streets. The presidency exercised from there was stripped away before the month ended, and the capital stood in the hands of the invaders and their local partners.',
      consequence: 'Once the municipality was lost, the personal tyranny could not be patched up from inside the country. Opponents formed a replacement administration, and the fallen president left rather than remain to command what he had lost. The seat of power he forfeited did not come back to him.',
    },
    university: {
      cause: 'The later overthrow is unintelligible without the earlier seizure and the failed southern raid. From 1971 a military president presided over Uganda. Near the end of 1978 he ordered an incursion onto Tanzanian soil, and that incursion collapsed. The state he had struck then carried the war back onto Ugandan ground, local adversaries of the president marching with the foreign force. The city he governed from was the prize of that return.',
      what: 'April 1979 is the month in which the prize was taken. Combined formations entered the capital and overcame its defence. Control of the city passed to the invaders and to the Ugandans who had come with them. Street fighting inside the municipality ended with those formations in possession, and no counter-stroke that month put the old presidency back into the government buildings. The defenders who remained could not drive the columns back out.',
      consequence: 'Losing the capital was fatal to the order he had imposed. A government raised by his enemies replaced it, and Uganda was no longer a country under his command. The struggle that opened with his southern raid closed, for him, in the city he could not retain. His presidency ended with that loss, and the authorities who followed were the people who had taken the city.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Kampala', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/april-11/idi-amin-overthrown', publisher: 'History.com' },
  ],
  story: {
    cause: "Idi Amin had ruled Uganda since grabbing power in 1971. During October 1978 his fighters marched into Tanzania.",
    what: "That April, Tanzanian fighters and Ugandan foes seized Kampala. It was the capital.",
    consequence: "Taking the capital finished Amin’s dictatorship. The man who had dominated Uganda no longer governed it.",
  },
};

export const idiAmin: EraFigure = {
  id: 'idi_amin',
  name: 'Idi Amin',
  role: 'president',
  country: 'Uganda',
  allegiance: 'Uganda',
  note: 'Both pages place the end of his rule in April 1979, when Tanzanian forces and Ugandans opposed to him took Kampala. History.com dates his flight to 11 April and the fall of the city to two days later. Wikipedia dates the roads out of the city being cut to dawn on 11 April. The life keeps the month.',
  bio: {
    primary: 'Idi Amin lost the Ugandan presidency in April 1979, when Tanzanian troops and Ugandan opponents captured Kampala, the capital he had held since 1971.',
    secondary: 'Amin was the dictator whose southern raid on Tanzania in October 1978 brought a foreign army back upon Uganda. In April 1979 that army, with local forces that had broken from him, took Kampala. The life is the ruler who lost his capital and his power in that month, after eight years in which he had governed by force.',
    university: 'The act that ends Amin’s presidency is the loss of Kampala in April 1979. He had seized Uganda in 1971 and, in October 1978, sent soldiers into Tanzania. The repulse became an invasion of his own country. When the capital fell, the dictatorship fell with it, and he did not remain to govern. The life is that overthrow: the president whose city was taken, and whose rule ended there.',
  },
  sources: kampala1979.sources,
};

export const munich1972: EraEvent = {
  id: 'munich_1972',
  date: '1972-09-05',
  precision: 'day',
  title: 'Black September attacks the Israeli team in Munich',
  kind: 'battle',
  fronts: ['german_lands'],
  countries: ['West Germany', 'Israel'],
  figures: [],
  note: 'History.com calls the later shooting a shootout at the Munich airport. Wikipedia names Fürstenfeldbruck for the failed rescue. Those names are not one shared town, so the line stays at Munich. The count of eight attackers is on the Wikipedia page. History.com says a group. Five attackers and a West German police officer are named as dead on both pages and appear only in the longest account.',
  mapNote: 'Munich, where Black September militants attacked the Israeli team in the Olympic Village on 5 September 1972.',
  levels: {
    primary: {
      cause: 'The 1972 Summer Olympics were being held in Munich, and Palestinian militants of Black September singled out the Israeli team.',
      what: 'On 5 September 1972 those militants entered the Olympic Village, killed two members of the Israeli team, and took nine others hostage.',
      consequence: 'The nine hostages were later killed when police failed to free them, so the attack did not stop at the first deaths in the village.',
    },
    secondary: {
      cause: 'A festival of sport in Munich in 1972 was supposed to be a peaceful gathering of national teams. Instead a Palestinian faction used the competitors’ housing as the scene of an armed abduction, choosing Israelis who had come to take part.',
      what: 'On the morning of 5 September the gunmen were inside the Olympic Village. Two of the Israeli delegation were shot dead at the outset, and nine more were held under guard while demands were issued for prisoners to be freed. The compound remained the stage of that standoff.',
      consequence: 'Talks did not buy the captives’ safety. A police attempt to free them miscarried, and the nine who had been seized died in that failure. The sporting gathering had been interrupted by a killing that outran the first shots in the village.',
    },
    university: {
      cause: 'What began as an Olympic gathering in Munich became a hostage crisis because a Palestinian organisation called Black September decided to strike the Israeli delegation there. The village built for competitors was the ground they entered. They came armed against athletes who had arrived to compete, and they wanted prisoners released in exchange for the people they seized. A sporting event was turned into an abduction inside the competitors’ own housing.',
      what: 'The assault opened on 5 September 1972. Militants of Black September got into the Olympic Village, killed two members of the Israeli team, and held nine others. The hours that followed left those captives still in the attackers’ hands while demands for the release of prisoners framed the standoff. The village, not a distant camp, was where the seizure happened. Black September held the nine there while the talks went on outside.',
      consequence: 'The crisis did not end in a bargain. A police attempt to free the captives failed, and the nine hostages were killed. Five of the attackers died in the same clash, and so did a West German police officer. Two Israelis had already been killed when the village was entered. The nine deaths, not a completed exchange of prisoners, closed the seizure. The Olympic gathering had been turned into a massacre.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Munich_massacre', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/september-5/massacre-begins-at-munich-olympics', publisher: 'History.com' },
  ],
  story: {
    cause: "The Summer Olympics were under way in Munich. Palestinian militants of Black September picked the Israeli team.",
    what: "Those militants got into the Olympic Village. They slew two teammates and seized nine hostages.",
    consequence: "A police rescue went wrong, and all nine captives died. The toll did not end with the opening killings.",
  },
};

export const gdansk1980: EraEvent = {
  id: 'gdansk_1980',
  date: '1980-08-31',
  precision: 'day',
  title: 'Shipyard strikers sign the Gdańsk agreement',
  kind: 'rising',
  fronts: ['eastern_europe'],
  countries: ['Poland'],
  figures: ['lech_walesa'],
  note: 'History.com spells the city Gdansk, the strike leader Lech Walesa, and the signatory Mieczyslaw Jagielski, and it calls him deputy premier. Wikipedia uses Gdańsk, Lech Wałęsa, and Mieczysław Jagielski, and it calls him the government representative. The reader text uses the Wikipedia spellings. History.com’s claim that Solidarity was the first independent union in the Soviet bloc is not on the Wikipedia page, so it is not stated above.',
  mapNote: 'Gdańsk, where Lech Wałęsa and Mieczysław Jagielski signed the agreement of 31 August 1980.',
  levels: {
    primary: {
      cause: 'In 1980 a rise in food prices set off strikes across Poland, and workers at the Lenin Shipyard in Gdańsk stopped work after Anna Walentynowicz was dismissed.',
      what: 'On 31 August 1980 Lech Wałęsa, who led the strike, and Mieczysław Jagielski, signing for the government, concluded an agreement in Gdańsk.',
      consequence: 'The accord accepted independent trade unions and the right to strike, and the strikers then formed the union Solidarity.',
    },
    secondary: {
      cause: 'An economic squeeze, felt when food became dearer, pushed shipyard crews and factory hands into a stoppage that the authorities could not confine to one workplace. The dismissal of a known worker at the Gdańsk yard became the spark, and other plants joined the protest.',
      what: 'After days of bargaining inside the occupied yard, the strike chairman and the man sent to speak for the government put their names to a settlement on the last day of August. The text was signed in the shipbuilding city, with the workforce there to hear that the stoppage would end.',
      consequence: 'What the settlement granted was a union free of party control, together with a legal right to down tools. Out of that grant the strikers built Solidarity, and a communist government had been forced to concede a workers’ organisation it did not appoint.',
    },
    university: {
      cause: 'Poland’s communist government met 1980 already short of money and public patience. Raising the price of food lit stoppages in many plants. At the Lenin Shipyard the sacking of Anna Walentynowicz turned a pay quarrel into an occupation, and a committee of many factories carried demands that went beyond wages. The yard in Gdańsk became the focus of a national confrontation between the crews and the state.',
      what: 'The confrontation closed, on paper, on 31 August 1980. Lech Wałęsa signed for the striking yards. Mieczysław Jagielski signed for the government. The place of the signature was Gdańsk. The document accepted the workers’ call for trade unions independent of the party and for the right to strike, rather than a quiet return to the benches with only a wage rise. Pens on that paper ended the occupation.',
      consequence: 'From that signature Solidarity emerged as a union the party did not own. The stoppage at the shipyard ended because the government had yielded on organisation, not because the crews had been driven back to work by force. Poland still had a communist state, but it had just licensed a workers’ body that could stand apart from it. The August crisis produced a union, not a cabinet.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gda%C5%84sk_Agreement', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/august-31/polish-government-signs-accord-with-gdansk-shipyard-workers', publisher: 'History.com' },
  ],
  story: {
    cause: "Higher food prices sparked walkouts across Poland. Gdansk’s Lenin yard stopped when Anna Walentynowicz was sacked.",
    what: "Lech Walesa and Mieczyslaw Jagielski signed a deal in Gdansk. One led the walkout, and the other signed for the government.",
    consequence: "The deal allowed free trade unions and strikes. Walkout leaders then built the union Solidarity.",
  },
};

export const lechWalesa: EraFigure = {
  id: 'lech_walesa',
  name: 'Lech Wałęsa',
  role: 'strike leader',
  country: 'Poland',
  allegiance: 'Poland',
  note: 'History.com spells him Lech Walesa. Wikipedia spells him Lech Wałęsa. Both say he led the Gdańsk shipyard strikers and that the agreement of 31 August 1980 produced Solidarity. Jagielski signed for the government. He is not given a life.',
  bio: {
    primary: 'On 31 August 1980 Lech Wałęsa led the Gdańsk shipyard strike into an agreement that accepted independent trade unions and produced Solidarity.',
    secondary: 'Wałęsa was the electrician who headed the strike at the Lenin Shipyard after food prices rose and Anna Walentynowicz was dismissed. On 31 August 1980 he signed, with the government’s Mieczysław Jagielski, the Gdańsk accord. The life is that signature, and the independent union Solidarity that the strikers formed from it.',
    university: 'Wałęsa’s act on 31 August 1980 was to sign for the striking workers of Gdańsk. He had led the occupation of the Lenin Shipyard through the weeks after Walentynowicz’s dismissal and the wider stoppages over food prices. The agreement he signed with Jagielski accepted unions free of the party and the right to strike. Solidarity, the union built from that text, is the result attached to his name. The life stops at the man who signed, the yard he led, and the union the signature allowed.',
  },
  sources: gdansk1980.sources,
};

export const parisPeace1973: EraEvent = {
  id: 'paris_peace_1973',
  date: '1973-01-27',
  precision: 'day',
  title: 'Paris accords end the American war in Vietnam',
  kind: 'diplomacy',
  fronts: ['asia'],
  countries: ['United States', 'North Vietnam', 'South Vietnam'],
  figures: [],
  note: 'Wikipedia dates the signature to 27 January 1973 and places it in Paris, France. History.com places the signature in Paris on a page dated 27 January 1973, and it does not print France. Henry Kissinger and Lê Đức Thọ are named as negotiators on the Wikipedia page only. History.com prints a troop total of about 23,700, which is not used above. Both pages give United States forces 60 days to leave, and both include a ceasefire throughout Vietnam.',
  mapNote: 'Paris, where the United States, North Vietnam, South Vietnam, and the Viet Cong signed the peace agreement of 27 January 1973.',
  levels: {
    primary: {
      cause: 'The Vietnam War had not ended, and negotiators in Paris were trying to turn that long fight into a written settlement.',
      what: 'On 27 January 1973 the United States, North Vietnam, South Vietnam, and the Viet Cong signed a peace agreement in Paris.',
      consequence: 'The agreement imposed a ceasefire throughout Vietnam and required United States forces to withdraw within 60 days.',
    },
    secondary: {
      cause: 'Combat in Vietnam had already run for years when the winter of 1973 arrived, and earlier bargaining had not stopped it. Armies were still in the field. What remained of the American contingent was one of the problems a paper settlement had to unwind. The city chosen for that paper was Paris, because a truce shouted across a battlefield had not closed the war.',
      what: 'The text was signed on 27 January 1973. The United States, North Vietnam, South Vietnam, and the Viet Cong put their names to a peace agreement in Paris. Its stated purpose was to establish peace in Vietnam and to end the war, rather than to announce another pause between offensives. The act of that day is the signature in that city.',
      consequence: 'With the agreement in force, firing was to stop across Vietnam. United States forces had 60 days to depart. Prisoners of war were to be returned as that departure went forward. The American war, which the talks had been convened to finish, was given a written end in that city.',
    },
    university: {
      cause: 'Nothing about the January signature makes sense unless the fighting is treated as unfinished business. Vietnam had been at war long enough that several seasons of talks had already failed to halt it. Men were still under arms, and an American contingent was still part of the problem the diplomats had been sent to solve. Paris was the meeting place because the governments wanted a document, not another clash that left the same armies where they stood. The cause is that unfinished war, carried into a conference city.',
      what: 'On 27 January 1973 the document was signed. The United States, North Vietnam, South Vietnam, and the Viet Cong were the parties. The place was Paris. What they accepted was an agreement to establish peace in Vietnam and to end the war, with a ceasefire written into it. This was not a communiqué that left the armies free to resume at dawn. It was the settlement itself, executed in the city where the negotiators had been meeting, and the calendar day is the day of that signature.',
      consequence: 'The settlement’s military content was a ceasefire throughout Vietnam and a timetable for the Americans to leave. United States forces were to withdraw within 60 days. Prisoners were to come home alongside that withdrawal. The war the agreement named was the Vietnam War, and the signature was meant to close the American part of it. Whether every gun in the country actually fell silent is a later question. The result attached to 27 January is the signed peace, the ceasefire, and the order for those forces to go.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Paris_Peace_Accords', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/january-27/paris-peace-accords-signed', publisher: 'History.com' },
  ],
  story: {
    cause: "The Vietnam War was still unfinished. Paris talks tried to forge a written deal.",
    what: "North and South Vietnam signed with the Viet Cong. The United States signed the same Paris peace pact.",
    consequence: "The pact set a ceasefire across all Vietnam. American fighters had to leave inside 60 days.",
  },
};

export const kentState1970: EraEvent = {
  id: 'kent_state_1970',
  date: '1970-05-04',
  precision: 'day',
  title: 'National Guard fires on students at Kent State',
  kind: 'rising',
  fronts: ['americas'],
  countries: ['United States'],
  figures: [],
  note: 'History.com says 28 National Guardsmen fired. Wikipedia says the Ohio National Guard and, in a later sentence, that twenty-eight soldiers fired about 67 rounds. The round count is not used above. Governor James Rhodes is named on the Wikipedia page only, so no life is added. Both pages place the shooting on 4 May 1970 at Kent State University in Kent, Ohio, with four students killed and nine wounded, after protests against the Vietnam War and the invasion of Cambodia.',
  mapNote: 'Kent, Ohio, where the Ohio National Guard fired on student demonstrators at Kent State University on 4 May 1970, killing four and wounding nine.',
  levels: {
    primary: {
      cause: 'Students at Kent State University had gathered to protest the Vietnam War and the invasion of Cambodia.',
      what: 'On 4 May 1970 the Ohio National Guard opened fire on demonstrators on the campus in Kent, Ohio.',
      consequence: 'Four students were killed and nine were wounded when the Guard fired on that campus rally.',
    },
    secondary: {
      cause: 'Anger over the war in Vietnam, and over the move into Cambodia, had already spilled onto the grounds of a public university in Ohio. A rally went ahead in spite of orders against it. The crowd was made up of students, and the troops facing them belonged to the Ohio National Guard, called in after earlier unrest in the town.',
      what: 'The shooting came on 4 May 1970 at Kent State University in Kent. Guardsmen fired into the demonstrators. The place was the campus, and the people under the rifles were students who had come to protest the war and the move into Cambodia.',
      consequence: 'Four of the students died. Nine more were wounded. A protest against the war and the Cambodian invasion had become a killing on a college green, and the day is remembered for those deaths rather than for a petition handed to a governor.',
    },
    university: {
      cause: 'The volley of 4 May sits at the end of a protest, not at the start of a battle between armies. Students at Kent State University were opposing the Vietnam War and the extension of that war into Cambodia, and they were also objecting to soldiers on their campus. Days of unrest had already brought the Ohio National Guard into Kent. A rally assembled on the university grounds. The cause is that anti-war protest, and the decision to meet it with armed troops.',
      what: 'At the university in Kent, Ohio, the Guard fired on the demonstrators. The date was 4 May 1970. The ground was the campus of Kent State University. Students who had gathered against the war were the people shot at. This was not a skirmish between two field armies. It was rifle fire from the Ohio National Guard into a crowd of students on their own college grounds, and the volley is the act the day names.',
      consequence: 'Four students were killed. Nine were wounded. The rally did not end in a negotiated dispersal. It ended in those casualties, on the campus, in the middle of a national argument about Vietnam and Cambodia. The Ohio National Guard was the force that fired. The dead and the wounded were students of the university. That is the result the morning of 4 May produced, and the protest did not outlast the volley.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Kent_State_shootings', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/may-4/national-guard-kills-four-at-kent-state', publisher: 'History.com' },
  ],
  story: {
    cause: "Kent State students had massed to protest the Vietnam War. They also denounced the push into Cambodia.",
    what: "Ohio’s National Guard shot at the campus crowd. The place was Kent in Ohio.",
    consequence: "Four students died and nine were hurt. The Guard had shot into that campus rally.",
  },
};

export const pueblo1968: EraEvent = {
  id: 'pueblo_1968',
  date: '1968-01-23',
  precision: 'day',
  title: 'North Korea seizes the USS Pueblo',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'North Korea'],
  figures: ['lloyd_bucher'],
  note: 'Wikipedia names Wonsan as the harbour where the captured ship was held. History.com writes that the Pueblo was boarded and taken to Wonson, a spelling of that same North Korean port. Wikipedia gives a crew of 83 and says one man was killed. History.com says the commander and two others were wounded, then several more. Those counts are not used above. The distance of 16 miles is on the History.com page only. Lloyd Bucher is Captain Bucher on the Wikipedia page and Pueblo commander Bucher on the History.com page.',
  mapNote: 'The coast of North Korea, where patrol boats seized the USS Pueblo on 23 January 1968.',
  levels: {
    primary: {
      cause: 'The USS Pueblo, a United States Navy intelligence ship, was watching the coast of North Korea.',
      what: 'On 23 January 1968 North Korean patrol boats attacked the ship and captured it.',
      consequence: 'North Korea held the Pueblo and its crew after the capture, and the ship did not get away.',
    },
    secondary: {
      cause: 'The United States kept an intelligence ship on the waters off North Korea, listening rather than fighting. The Pueblo was that ship, a Navy vessel on a surveillance cruise along the coast. It was not a battleship sent to bombard a port. Its work was to watch, and that watch is what put it within reach of the other side’s boats.',
      what: 'On 23 January 1968 the cruise ended in a seizure. North Korean patrol boats intercepted the Pueblo and took the vessel. Classified papers were being destroyed even as the attack continued. The capture, not a diplomatic note, is the event of that day.',
      consequence: 'The crew passed into North Korean hands, and so did the ship. A confession was later forced from the commander. The intelligence cruise was over. What remained was captivity, and a United States naval vessel in the custody of the state that had boarded it.',
    },
    university: {
      cause: 'The seizure grew out of a habit of sending a small intelligence ship to listen along a hostile coast. The USS Pueblo belonged to the United States Navy. Its task was surveillance of North Korea, not a landing and not a bombardment. The cause is that cruise: an intelligence vessel on the North Korean coast, close enough to be intercepted. Nothing in the assignment required troops to go ashore.',
      what: 'Interception came on 23 January 1968. North Korean patrol boats challenged the Pueblo and then attacked it. The crew worked to destroy the secret papers they carried while the attack went on. Capture followed. The ship was taken. This was a seizure at sea by the navy of North Korea, and the date is the day the intelligence vessel stopped being free. Patrol boats were the force that took the ship.',
      consequence: 'After the capture, the crew was in North Korean custody and the Pueblo was no longer an American ship under way. The commander was compelled to sign a confession. Men who had been on a surveillance cruise were prisoners. The incident did not end with the last shot on deck. It continued as captivity, and as the loss of the vessel to the state that had taken it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/USS_Pueblo_incident', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/january-23/uss-pueblo-captured', publisher: 'History.com' },
  ],
  story: {
    cause: "The USS Pueblo was a United States Navy spy vessel. It was eyeing North Korea’s shore.",
    what: "North Korean patrol boats struck the vessel. They seized it that January day.",
    consequence: "North Korea kept the Pueblo and the sailors aboard. The vessel never escaped.",
  },
};

export const lloydBucher: EraFigure = {
  id: 'lloyd_bucher',
  name: 'Lloyd Bucher',
  role: 'captain',
  country: 'United States',
  allegiance: 'United States',
  note: 'Wikipedia calls him Captain Bucher and Lloyd M. Bucher, and it says he was wounded by shrapnel during the attack. History.com calls him Pueblo commander Bucher and says a confession was coerced from him after the capture. The life keeps the captain of the ship that was seized on 23 January 1968.',
  bio: {
    primary: 'Lloyd Bucher commanded the USS Pueblo on 23 January 1968, when North Korean forces attacked the ship and captured it off the North Korean coast.',
    secondary: 'Bucher was the captain of a United States Navy intelligence ship sent to watch North Korea. On 23 January 1968 patrol boats attacked the Pueblo and took it. He was wounded in that attack, and a confession was later forced from him. The life is the commander who lost his ship that day and was held with the crew.',
    university: 'Bucher’s act, as far as these pages walk together, is command of the Pueblo on the day North Korea seized it. He was captain of a Navy intelligence vessel on surveillance along that coast. On 23 January 1968 the ship was attacked and captured. He was hit by shrapnel during the fight, and afterwards his captors compelled him to sign a confession. The life stops at that command: the officer who had the ship when it was taken, and who remained a prisoner after the capture.',
  },
  sources: pueblo1968.sources,
};

export const bloodySunday1972: EraEvent = {
  id: 'bloody_sunday_1972',
  date: '1972-01-30',
  precision: 'day',
  title: 'Paratroopers shoot marchers in Derry',
  kind: 'rising',
  fronts: ['british_isles'],
  countries: ['United Kingdom'],
  figures: [],
  note: 'Wikipedia dates the shooting to 30 January 1972 in the Bogside area of Derry and says British soldiers shot 26 unarmed civilians, of whom thirteen were killed outright, with a further death months later. History.com places the same day in Londonderry and says paratroopers killed 13 and wounded 17. The wounded totals and the later death are not used above. Wikipedia’s note treats Derry as the city in the Derry/Londonderry name dispute. History.com uses Londonderry in the opening sentence and Derry when it describes the late-1960s violence. Derek Wilford and the Widgery report’s detail are on the Wikipedia page. History.com says an April 1972 report exonerated the troops, which is not the same finding written out above, so no officer is given a life.',
  mapNote: 'Derry, also called Londonderry, where British paratroopers shot thirteen unarmed civil-rights marchers dead on 30 January 1972.',
  story: {
    cause: 'Marchers defied a ban on protests against internment in Derry.',
    what: 'On 30 January 1972 British paratroopers shot dead thirteen unarmed marchers there.',
    consequence: 'Thirteen of those marchers died. The shootings are called Bloody Sunday.',
  },
  levels: {
    primary: {
      cause: 'Northern Ireland’s authorities had forbidden public processions, yet a civil-rights column still walked against detention without trial.',
      what: 'Army paratroopers opened fire on the unarmed demonstrators in Londonderry, killing thirteen of them.',
      consequence: 'Those deaths fixed the date in memory under the name Bloody Sunday.',
    },
    secondary: {
      cause: 'Detention without a hearing had already become the grievance that filled streets across Northern Ireland. A procession meant to denounce that practice was prohibited before it stepped off. The organisers sent people out in spite of the order. Waiting for them was a parachute battalion of the British Army, posted in the north-western city where the column was heading.',
      what: 'The date was 30 January 1972. In the city called Derry and Londonderry, those paratroopers fired into marchers who were not carrying arms. Thirteen of the demonstrators were shot dead. The procession had been a civil-rights protest. It ended as a killing on a city street.',
      consequence: 'The dead were unarmed people who had come to oppose internment. The day took the name Bloody Sunday. What had been a banned procession became the shooting by which that winter in Northern Ireland is remembered. British paratroopers had fired the shots.',
    },
    university: {
      cause: 'The march belonged to a quarrel about imprisonment without trial, not to a battle between two field armies. Authorities in Northern Ireland had already stopped parades. Civil-rights organisers still called people onto the road against that policy of internment, and the column formed in the north-western city. A parachute unit of the British Army was the force placed in its path. The cause is that prohibited procession, and the decision to meet it with soldiers.',
      what: 'On 30 January 1972 the soldiers fired. The place was Derry, which is also called Londonderry, in Northern Ireland. The people under the rifles were unarmed demonstrators. Thirteen of them were killed. This was not a clash of battalions on a hillside. It was rifle fire from British paratroopers into a civil-rights march, and that volley is the act the day names. The column was still in the street.',
      consequence: 'Thirteen marchers were dead when the firing stopped. The procession did not end in a dispersal and a petition. It ended in those killings, in the city, in the middle of the argument about internment. The name that attached to the day is Bloody Sunday. The parachute unit was the formation that fired. The dead were the unarmed people who had been walking. No battle of armies produced that toll.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Bloody_Sunday_(1972)', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/january-30/bloody-sunday-in-northern-ireland', publisher: 'History.com' },
  ],
};

export const mumbai2008: EraEvent = {
  id: 'mumbai_2008',
  date: '2008-11-26',
  precision: 'day',
  title: 'Militants attack Mumbai from the sea',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['India', 'Pakistan'],
  figures: [],
  note: 'Wikipedia dates the attacks from 26 to 29 November 2008 and says ten members of Lashkar-e-Taiba killed 175 people, including 166 civilians and nine attackers. The BBC page says ten Pakistani militants arrived by sea on 26 November 2008 and that 166 people died in a 60-hour siege. Those death totals are not the same claim, so neither figure is used above. Karachi, Nariman House, and the name Lashkar-e-Taiba are on the Wikipedia page. The BBC names the main railway station, a hospital, a Jewish cultural centre, and the Taj Mahal Palace, and it does not print Karachi. Ajmal Kasab is named on the Wikipedia page and as Qasab on the BBC page, as the gunman caught alive, not as the commander of the raid, so no life is added.',
  mapNote: 'Mumbai, where ten armed militants who had come by sea opened a coordinated attack on 26 November 2008, including at the Taj Mahal Palace.',
  story: {
    cause: 'Ten armed militants came by sea to strike inside Mumbai.',
    what: 'On 26 November 2008 they opened a coordinated attack on the city.',
    consequence: 'The assault continued for many hours. People in Mumbai were killed.',
  },
  levels: {
    primary: {
      cause: 'A party of ten Pakistani gunmen had sailed to India’s west coast in order to hit several places in the great port.',
      what: 'On the evening of 26 November 2008 they split up and attacked hotels and other buildings in Mumbai, among them the Taj Mahal Palace.',
      consequence: 'The siege outlasted that first night, and the city counted its dead when the shooting finally ended.',
    },
    secondary: {
      cause: 'The men who struck Mumbai were Pakistani, and they reached the shore from the sea rather than by road. There were ten of them, heavily armed, and they had picked more than one building. A financial capital on the Arabian shore was the target. The design was a raid in several places at once, not a shot fired at a single checkpoint.',
      what: 'Evening on 26 November 2008 is when the shooting started. The ten came ashore, broke into groups, and hit hotels, a hospital, and the railway station in the south of the city. The landmark Taj Mahal Palace was one of the hotels they entered. What began as boats at the waterfront became gunfire in the streets of Mumbai.',
      consequence: 'The city was not quiet again that night. A siege ran on for many hours after the first shots, and people were killed before it closed. Ties between India and Pakistan were left worse than they had been. The port that had been attacked was still counting the harm when the gunmen were no longer moving.',
    },
    university: {
      cause: 'Nothing in a single street corner explains a raid planned across a whole waterfront. Ten militants, Pakistani nationals, travelled by sea to Mumbai with the intention of striking several sites together. They were armed for a long fight, not for a brief scuffle at a pier. The city they chose is India’s western metropolis. The decision these histories share is that sea landing, and the choice to open fire in more than one quarter of the port.',
      what: 'The calendar day is 26 November 2008. After the landing, the ten divided and attacked. Hotels were among the targets, and the Taj Mahal Palace, a landmark on the water, was one of them. A hospital and the main railway station were struck as well. The operation’s first hours were a coordinated terrorist assault inside Mumbai, carried from inflatable boats into the southern districts of the city.',
      consequence: 'The shooting did not finish on the evening it began. Hours of siege followed in the buildings the gunmen had entered, and people died in Mumbai before the attack was over. India and Pakistan were left in a sharper quarrel than the one they had carried into that November. What closed later was the siege. The political damage the landing had opened stayed in place.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/2008_Mumbai_attacks', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-asia-india-46314555', publisher: 'BBC' },
  ],
};

export const hamburgerHill1969: EraEvent = {
  id: 'hamburger_hill_1969',
  date: '1969-05-20',
  precision: 'day',
  title: 'United States troops take Hamburger Hill',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'South Vietnam', 'North Vietnam'],
  figures: ['melvin_zais'],
  note: 'Wikipedia dates the battle 13–20 May 1969. History.com’s heading says the battle begins on 11 May 1969, and its narrative says paratroopers engaged on 10 May. The opening day is not shared, so the card uses 20 May, the day both pages give for the capture. History.com gives about 630 North Vietnamese killed and 72 Americans killed. Those figures are not on the Wikipedia sentences used here, so they are not used above. Hue and Da Nang appear on the History.com page as cities the operation was meant to protect. They are not the hill. The A Shau Valley, also spelled A Sầu, is a valley, and Ap Bia is a mountain, so no town point is drawn. Melvin Zais commanded the 101st Airborne Division in both accounts.',
  mapNote: 'Hamburger Hill, also called Hill 937 and Ap Bia, in the A Shau Valley of Vietnam. United States troops took it on 20 May 1969 and soon left it.',
  story: {
    cause: 'Paratroopers were sent against a North Vietnamese hill in the A Shau.',
    what: 'On 20 May 1969 they took Hamburger Hill, also called Ap Bia.',
    consequence: 'The hill had little military value. The troops soon left it.',
  },
  levels: {
    primary: {
      cause: 'Operation Apache Snow put the 101st Airborne, under Major General Melvin Zais, onto a peak the soldiers called Hamburger Hill.',
      what: 'On 20 May 1969 United States and South Vietnamese troops captured that peak, Hill 937, in the A Shau Valley near Laos.',
      consequence: 'The position offered little advantage, and the force that had taken it abandoned the summit soon afterwards.',
    },
    secondary: {
      cause: 'The peak stood in jungle in the A Shau Valley, close to the border with Laos, and North Vietnamese soldiers held it. American planners knew the feature as Hill 937. Vietnamese names for it include Ap Bia. The 101st Airborne Division, commanded by Melvin Zais, was committed there during Operation Apache Snow. The work was to clear that valley, not to seize a city.',
      what: 'Fighting for the slopes ran through May 1969. On 20 May a reinforced attack carried United States paratroopers and South Vietnamese soldiers onto the crest. The stronghold was captured that day. Journalists were already calling the mountain Hamburger Hill. The calendar day of the capture is the day the summit changed hands.',
      consequence: 'Possession did not last. The hill had little tactical value, and American troops left it within days of the costly ascent. A peak taken on 20 May was empty of the force that had climbed it. The battle is remembered for that abandoned summit, not for a town occupied and held.',
    },
    university: {
      cause: 'The May fighting grew out of a sweep, not out of a siege of a provincial capital. Operation Apache Snow sent airmobile infantry into the A Shau Valley, a jungle corridor near Laos that northern troops had been using. The feature in their path was a solitary massif, Hill 937, which local speech calls Ap Bia and which the soldiers dubbed Hamburger Hill. Major General Melvin Zais commanded the 101st Airborne Division assigned to that sweep. The cause is the decision to take the peak by infantry assault.',
      what: 'The day both records mark for the fall of the stronghold is 20 May 1969. United States troops and South Vietnamese soldiers fought their way to the top. Zais’s division supplied the American battalions. The mountain, not a market town, was the ground. Air strikes and artillery had already been poured onto the slopes. What the 20 May attack decided was the crest of Ap Bia, also called Hamburger Hill.',
      consequence: 'The summit was not kept. Commanders treated the hill as having little strategic value, and United States forces abandoned it soon after the capture. Northern soldiers were then free to return to ground that had been taken at heavy cost. The result attached to 20 May is a captured peak that the attacking division did not stay to hold. No city changed hands in that valley fight.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hamburger_Hill', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/may-11/paratroopers-battle-for-hamburger-hill', publisher: 'History.com' },
  ],
};

export const melvinZais: EraFigure = {
  id: 'melvin_zais',
  name: 'Melvin Zais',
  role: 'general',
  country: 'United States',
  allegiance: 'United States',
  note: 'Wikipedia calls him Major General Melvin Zais and says he commanded the 101st Airborne Division’s airmobile battalions assigned to Operation Apache Snow. History.com calls him General Melvin Zais, commanding general of the 101st Airborne Division, and says that on 20 May he sent further airborne battalions into the fight. The count of those battalions is not the same, so it is not used. Casualty totals on the History.com page are not used.',
  bio: {
    primary: 'Melvin Zais commanded the 101st Airborne Division in the May 1969 fight for Hamburger Hill, and that peak was taken on 20 May.',
    secondary: 'Zais was the general at the head of the 101st Airborne when Operation Apache Snow put paratroopers onto Ap Bia, the peak soldiers called Hamburger Hill, in the A Shau Valley. The assault that carried the crest came on 20 May 1969, with South Vietnamese troops in the same attack. He is the commander named over that division for the battle. The hill was then left, because it offered little advantage.',
    university: 'His part in this record is command of the 101st Airborne Division during the fight for a jungle massif, not a later career and not a casualty table. The peak was Hill 937, called Ap Bia and Hamburger Hill, in the A Shau Valley near Laos. On 20 May 1969 troops of his division, with South Vietnamese soldiers, took the crest from the North Vietnamese who had held the slopes. The position had little strategic value, and the force abandoned it soon afterwards. Zais remains the general named over the American battalions that made that ascent and did not stay to garrison the summit.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Hamburger_Hill', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/may-11/paratroopers-battle-for-hamburger-hill', publisher: 'History.com' },
  ],
};

export const sadat1981: EraEvent = {
  id: 'sadat_1981',
  date: '1981-10-06',
  precision: 'day',
  title: 'Islamist gunmen kill Anwar Sadat in Cairo',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['Egypt'],
  figures: ['khalid_islambouli'],
  note: 'History.com writes Khaled el Islambouli and does not name Cairo. Wikipedia writes Khalid Al-Islambuli and places the victory parade in Cairo on 6 October 1981. The BBC page places the shooting at a military parade in Cairo on that day and does not name the lieutenant. Asyut is on the Wikipedia page only, so no second town is drawn. Hosni Mubarak survived the attack and already has a life, so none is added. Counts of the other dead are not the same, so none is used.',
  mapNote: 'Cairo, where gunmen killed President Anwar Sadat at a military parade on 6 October 1981.',
  story: {
    cause: 'Sadat had made peace with Israel. Islamist extremists wanted him dead.',
    what: 'On 6 October 1981 gunmen killed him at a parade in Cairo.',
    consequence: 'The president was dead. A lieutenant had led the squad that shot him.',
  },
  levels: {
    primary: {
      cause: 'President Anwar Sadat had made peace with Israel, and Islamist extremists treated that settlement as a cause for killing him.',
      what: 'On 6 October 1981 gunmen opened fire at a military parade in Cairo and killed him. Khalid al-Islambuli, an army lieutenant, led the squad.',
      consequence: 'Sadat died of the wounds he received in the capital, and the presidency he had held ended that day.',
    },
    secondary: {
      cause: 'Egypt’s ruler had chosen a public settlement with the neighbouring state that his own militants would not forgive. The anger was not a rumour from a distant capital. It sat among men who could wear the uniform of the army he reviewed. A ceremony he meant to attend became the hour they had been waiting for, because the grievance was the peace itself and the man who had signed it.',
      what: 'The date of the shooting is 6 October 1981, and the ground was a troop review in Cairo. Gunmen in the procession halted before the stand, fired, and threw grenades into the officials gathered there. The lieutenant at their head was Khalid al-Islambuli. President Sadat was among those hit. The parade that was meant to mark an older war became the scene of his murder.',
      consequence: 'He did not survive the attack. The office of president, which he still held when the procession began, was vacant once his wounds proved fatal. No second city was part of that morning’s assault. The killing was finished in Cairo, and the lieutenant’s squad was the instrument. What the day removed was the man who had made the peace, not a garrison on a frontier.',
    },
    university: {
      cause: 'The quarrel that produced the murder was political, and it had a name: the peace Egypt’s president had concluded with Israel. Islamist militants regarded that bargain as a betrayal, and they did not intend to leave the author of it in office. Anwar Sadat kept appearing before his troops. The men who resolved to kill him were not a crowd in the street. They were soldiers, able to enter a formal review because the army was the institution they already belonged to. By October 1981 the decision to strike during a ceremony was set. The motive is that peace, and the extremists’ choice to answer it with gunfire rather than with another speech.',
      what: 'Sixth October 1981 is the morning the review in Cairo turned into an assassination. A military parade was under way when the killers, dressed as troops, stopped in front of the officials and opened fire. Grenades were thrown into the stand. Khalid al-Islambuli, a lieutenant, led them. Anwar Sadat, president of Egypt, was shot and did not live through the day. The place of the crime was the capital, at the ceremony held to remember the 1973 war. What the hour contains is that attack, that lieutenant, and the death of the president on the stand.',
      consequence: 'Survival was not the result. Sadat died of the shooting, and the presidency he occupied ended with him. The assault did not travel on to a second town that morning. Cairo was the whole of the ground. The squad the lieutenant had led was broken up after the firing, but the political fact of the day was already complete: the man who had made peace with Israel was dead, killed at his own parade. Later holders of the office are another chapter. This day closes on the murder in the capital.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assassination_of_Anwar_Sadat', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-57672706', publisher: 'BBC' },
    { url: 'https://www.history.com/this-day-in-history/october-6/the-president-of-egypt-is-assassinated', publisher: 'History.com' },
  ],
};

export const khalidIslambouli: EraFigure = {
  id: 'khalid_islambouli',
  name: 'Khalid al-Islambuli',
  role: 'lieutenant',
  country: 'Egypt',
  allegiance: 'Egypt',
  note: 'Wikipedia writes Khalid Al-Islambuli and calls him the leader of the assassination squad, a lieutenant whose cell the September roundup missed. History.com writes Khaled el Islambouli, a lieutenant in the Egyptian army who led the terrorists at the reviewing stand. The spellings differ. The life keeps the lieutenant, the leadership of the squad, and the killing of Anwar Sadat on 6 October 1981. Cairo is not named on the History.com page, so the life does not place him in that city by that page alone.',
  bio: {
    primary: 'Khalid al-Islambuli, a lieutenant in the Egyptian army, led the squad that shot President Anwar Sadat dead on 6 October 1981.',
    secondary: 'Islambuli was the army lieutenant at the head of the men who killed Anwar Sadat. On 6 October 1981 they struck during a review of troops, firing and throwing grenades from a vehicle that had joined the procession. He is the officer named as their leader. The president died of the attack. The life is that command of the squad, on that October day, and the murder it carried out.',
    university: 'His part is the leadership of the assassination squad, not a courtroom that came afterwards. Khalid al-Islambuli was a lieutenant in the Egyptian army. On 6 October 1981 he led the men who halted before the reviewing stand, fired into the officials, and threw grenades. Anwar Sadat, the president, was killed by that attack. The rank, the leadership of the squad, and the October day are the facts the life will keep. What it bears is the officer who commanded those gunmen when the president was shot dead at the review.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assassination_of_Anwar_Sadat', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/october-6/the-president-of-egypt-is-assassinated', publisher: 'History.com' },
  ],
};

export const manila1986: EraEvent = {
  id: 'manila_1986',
  date: '1986-02-25',
  precision: 'day',
  title: 'Ferdinand Marcos flees Manila',
  kind: 'rising',
  fronts: ['asia'],
  countries: ['Philippines'],
  figures: ['ferdinand_marcos'],
  note: 'History.com says United States helicopters lifted Marcos, his wife, and their entourage from the presidential palace in Manila on 25 February, in the paragraph that dates the election to 7 February 1986, and that they fled to Hawaii. The BBC page of 25 February 2011 says that on 25 February he fled the country, and that the protests had blocked Manila’s main avenue. It does not describe the aircraft. Wikipedia’s helicopters on 24 February are a defecting Philippine squadron flying toward Camp Crame, not the departure. Hawaii as the place of exile is in the Wikipedia account and in the History.com sentence. EDSA is an avenue inside Manila, not a second town.',
  mapNote: 'Manila, where Ferdinand Marcos fled the presidential palace on 25 February 1986 and went into exile in Hawaii.',
  story: {
    cause: 'A disputed election had brought huge crowds into the streets of Manila.',
    what: 'On 25 February 1986 Ferdinand Marcos fled the presidential palace.',
    consequence: 'His long rule ended. He left the Philippines for exile.',
  },
  levels: {
    primary: {
      cause: 'Ferdinand Marcos had claimed victory in a snap election that observers called fraudulent, and vast demonstrations filled Manila against him.',
      what: 'On 25 February 1986 he fled the presidential palace in Manila and went into exile in Hawaii.',
      consequence: 'The dictatorship that had lasted two decades was over, and Marcos did not return to the palace he had left.',
    },
    secondary: {
      cause: 'Years of authoritarian rule, and a vote that independent observers refused to trust, had already emptied the regime of consent. Soldiers were defecting. Cardinals and ordinary families stood in the avenue that runs through the capital. The pressure on the president was a multitude in his own city, not an army invading from abroad. Manila was where that multitude had gathered, and it would not go home.',
      what: 'The departure came on 25 February 1986. Ferdinand Marcos and his family left the presidential palace in Manila and passed into exile in Hawaii. The avenue the crowds had blocked is inside that same capital, and the palace they later entered is there as well. What the day records is the flight of the president. Hawaii received him afterwards. It was not a town the multitude marched toward.',
      consequence: 'Once he had gone, the dictatorship was finished. Corazon Aquino, widow of the murdered opposition leader, was the figure his opponents had already proclaimed. Marcos did not resume the office. The capital he left remained the scene of the revolt, and the years of personal rule closed on that February day. Exile, not a counter-attack, was how his hold on the Philippines ended.',
    },
    university: {
      cause: 'What collapsed in the capital was a presidency that had already lost the belief of the streets. Ferdinand Marcos had governed the Philippines for twenty years, much of that time under martial law, and a snap poll in February 1986 did not restore his authority. Observers charged the count with fraud. His opponent’s supporters hailed her instead, and large parts of the armed forces crossed over. The demonstrations that followed were enormous, and they sat down in Manila rather than in a provincial camp. Nuns faced tanks. The cause of the flight is that urban rising, joined by soldiers who would no longer fire on it.',
      what: 'Twenty-five February 1986 is the day the president left. Ferdinand Marcos quit the palace in Manila and went out of the country into exile in Hawaii. The rising that produced the flight had filled the capital’s main avenue for days. It was a departure under the pressure of that crowd, not a campaign that captured a chain of garrisons. The palace stood in Manila. He left from there. No second Philippine city is required to tell the act, and the exile that received him lay across the ocean rather than in the next town of a march.',
      consequence: 'Personal rule did not survive the departure. The woman the opposition had proclaimed, Corazon Aquino, stood as the successor the crowds had wanted, and Marcos did not come back to reclaim the rooms he had quit. Twenty years of concentrating power in one household ended in a flight from the capital. The avenue in Manila, which the multitude had held, became the memory of how a dictatorship was pushed out without a pitched battle between armies. Exile was the president’s last act in office. The Philippines he left were no longer his to command.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/People_Power_Revolution', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-asia-pacific-12567320', publisher: 'BBC' },
    { url: 'https://www.history.com/this-day-in-history/december-30/marcos-inaugurated', publisher: 'History.com' },
  ],
};

export const ferdinandMarcos: EraFigure = {
  id: 'ferdinand_marcos',
  name: 'Ferdinand Marcos',
  role: 'president',
  country: 'Philippines',
  allegiance: 'Philippines',
  note: 'The life uses the flight of 25 February 1986. History.com names the palace in Manila and Hawaii. The BBC names the day he fled and the protests in Manila. Wikipedia places the demonstrations mostly in Metro Manila through 25 February 1986 and says he fled to exile in Hawaii. The helicopter that carried him is on the History.com page and is not the departure in the BBC account, so the life does not treat that aircraft as agreed.',
  bio: {
    primary: 'Ferdinand Marcos was president of the Philippines when, on 25 February 1986, he fled the palace in Manila and left the country.',
    secondary: 'Marcos had ruled the Philippines for twenty years when crowds and defecting soldiers made Manila impossible to hold. On 25 February 1986 he left the presidential palace in Manila with his family and passed into exile in Hawaii. The avenue the multitude had occupied is in that capital. He is the president whose departure ended the dictatorship. Exile, not a return to the palace, is how the day closed for him.',
    university: 'The life is the flight from the capital, not the fortune he was later said to have taken and not a courtroom after his death. Ferdinand Marcos had been president since the middle of the 1960s, and by February 1986 a disputed election and a rising in Manila had stripped his rule of support inside the armed forces. On 25 February he left the palace and went into exile in Hawaii. The city of that departure is Manila. He did not resume the office. Twenty years of personal government ended when the president quit the capital rather than face the crowd that had refused to leave its avenue.',
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/december-30/marcos-inaugurated', publisher: 'History.com' },
    { url: 'https://www.bbc.com/news/world-asia-pacific-12567320', publisher: 'BBC' },
    { url: 'https://en.wikipedia.org/wiki/People_Power_Revolution', publisher: 'Wikipedia' },
  ],
};

export const aden2000: EraEvent = {
  id: 'aden_2000',
  date: '2000-10-12',
  precision: 'day',
  title: 'Suicide bombers strike USS Cole at Aden',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'Yemen'],
  figures: [],
  note: 'Wikipedia’s prose says seventeen sailors were killed and thirty-seven injured, and its summary line says 19 deaths including the two attackers. History.com says seventeen sailors were killed and 38 wounded. Seventeen dead is the figure used. The wounded totals are not. Kirk Lippold is named only on the Wikipedia page, so no life is added. Osama bin Laden already has a life. History.com calls the bombers alleged members of his network and says the FBI did not conclusively link the attack to him, so the card does not say he ordered it.',
  mapNote: 'Aden, the Yemeni port where suicide bombers struck the destroyer USS Cole on 12 October 2000 and killed seventeen sailors.',
  story: {
    cause: 'A small craft could reach a warship lying still beside the quay.',
    what: 'An explosion opened the hull during that morning alongside.',
    consequence: 'Men of the crew were dead. Al-Qaeda stood behind the bombing.',
  },
  levels: {
    primary: {
      cause: 'USS Cole, a United States Navy destroyer, had stopped at the Yemeni port of Aden to take on fuel.',
      what: 'On 12 October 2000 two suicide bombers in a small boat exploded against the ship’s side in that harbour.',
      consequence: 'Seventeen sailors died in the blast, and the bombing was an al-Qaeda attack on an American warship.',
    },
    secondary: {
      cause: 'The destroyer was not in a battle line. It had come into a southern Arabian harbour for a short refuelling stop, on the way to other duty, and the visit was brief. A craft small enough to look like harbour traffic could close the hull if no one turned it away. Aden was the port. The opportunity was the ship lying still beside the fuel quay, with only a few hours planned on the berth.',
      what: 'Local time on 12 October 2000 is when the blast came. A motorised dinghy packed with explosives reached the port side of USS Cole and detonated. The United States warship was holed. Two suicide attackers died in their own craft. Seventeen sailors of the ship’s company were killed. The harbour was Aden, in Yemen. What had been a routine fuel stop became a bombing in the roads of that port.',
      consequence: 'Seventeen sailors were dead, and the destroyer, though holed, remained afloat. Al-Qaeda is the network named for the bombing in the harbour. No column of fighters marched inland from the port after the blast. The harm of the day was done at the berth, against the crew of an American warship that had come only to fill its tanks. Aden stayed the place of the attack.',
    },
    university: {
      cause: 'Nothing in a desert march explains a hole blown in a destroyer at a fuel berth. USS Cole had entered Aden, at the southern tip of the Arabian peninsula, to refill its tanks on a passage toward other American ships. The stop was meant to be short. A boat that could mingle with the small craft already helping a warship to moor was enough of a disguise. The attackers knew the harbour and the hour. The cause is that exposed refuelling call in a Yemeni port, and the decision to turn a dinghy into a bomb against a hull that was not under way.',
      what: 'The calendar day is 12 October 2000. While the destroyer lay at Aden, two suicide bombers brought a small explosive-laden boat alongside and set it off. The blast tore the port side. Seventeen members of the crew were killed. Al-Qaeda is the organisation named behind the bombing. The harbour of a Yemeni port was the ground, and the warship was the target. What the hour decided was a hole in USS Cole and the deaths of those sailors, not the capture of a town.',
      consequence: 'The destroyer did not sink, yet seventeen sailors were dead when the flooding was checked. The bombing in Aden harbour was an al-Qaeda suicide attack on a United States warship that had come to refuel. No town inland was taken afterwards. The port was the whole of the ground. Families of the dead later pursued compensation, and investigators kept working, but those later steps are not the result of the morning itself. The day’s result is the crew killed at their berth.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/USS_Cole_bombing', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/october-12/uss-cole-attacked-by-terrorists', publisher: 'History.com' },
  ],
};

export const prague1989: EraEvent = {
  id: 'prague_1989',
  date: '1989-11-17',
  precision: 'day',
  title: 'The Velvet Revolution begins in Prague',
  kind: 'rising',
  fronts: ['eastern_europe'],
  countries: ['Czechoslovakia'],
  figures: ['vaclav_havel'],
  note: 'Wikipedia says riot police suppressed a student demonstration in Prague on 17 November 1989, International Students’ Day. History.com says students gathered in Prague that day to protest the communist regime, and that police met students in Prague and Bratislava with violence. Bratislava is a parallel student demonstration, not the next town of a march, so the point is Prague. History.com’s count of 500,000 in Wenceslas Square on 20 November is not used. Wikipedia calls Havel a rebel playwright. History.com calls him a writer and the nation’s most famous dissident. Both elect him president on 29 December 1989. A party resignation is dated 24 November in the Wikipedia summary and 28 November on History.com, so neither day is used.',
  mapNote: 'Prague, where students marched on 17 November 1989, police answered with violence, and the Velvet Revolution began.',
  story: {
    cause: 'Communist rule had shut open politics in Czechoslovakia for years. Students chose a march the state itself allowed.',
    what: 'On 17 November 1989 students filled streets in Prague. Police met that march with violence.',
    consequence: 'The communist government did not outlast the year. Václav Havel became president on 29 December.',
  },
  levels: {
    primary: {
      cause: 'A single communist party governed Czechoslovakia and left citizens almost no lawful way to oppose it in public.',
      what: 'On 17 November 1989 students marched through Prague, and the police met the demonstration with violence.',
      consequence: 'The rising brought down communist rule, and on 29 December the dissident Václav Havel was elected president.',
    },
    secondary: {
      cause: 'Czechoslovakia had lived for years under a communist party that treated public opposition as a danger to be contained. The students’ date was already printed on the official calendar, the anniversary of a Nazi attack on the university in Prague in 1939. Authorities expected a permitted procession, not a crowd that would turn the anniversary against the party itself. The grievance was that monopoly of power.',
      what: 'The procession became a confrontation on 17 November 1989. Students took to the avenues of Prague and denounced the government in the open. Police answered with violence rather than let the march pass as a ceremony. That clash in the capital is the opening of the rising later called the Velvet Revolution. The crowd was local, and the city was Prague.',
      consequence: 'The party that had sent police against the students did not keep its monopoly. Before December closed, communist government in Czechoslovakia had fallen. On 29 December 1989 Václav Havel, the dissident whom the regime had long treated as an enemy, was elected president. An anniversary march had finished as a change of who ruled the country.',
    },
    university: {
      cause: 'What broke in Prague that autumn was a political order, not a line of trenches. A communist party had monopolised authority in Czechoslovakia and had trained citizens to expect punishment for open dissent. The day the students selected was International Students’ Day, fifty years after Nazi forces had attacked the university in the same city. Because the anniversary stood on the permitted calendar, the party could hardly ban the gathering in advance. The risk it misjudged was political: a licensed commemoration could become an indictment of the people who licensed it.',
      what: 'On 17 November 1989 the commemoration left the script. Students moved through Prague denouncing communist rule, and police met them with violence in the streets of the capital. The force used against a march the state had allowed is what marks the day, more than any slogan shouted at a later rally. From that collision the wider rising took its start. Those weeks are the Velvet Revolution. The ground of the first collision was Prague.',
      consequence: 'Repression did not restore quiet. The communist hold on Czechoslovakia failed in the weeks after the march, and the government that had depended on it did not survive the year. On 29 December 1989 the dissident Václav Havel was elected president, closing the rising with a change at the head of the state. The anniversary procession had begun as something the party thought it could supervise. It ended with that party out of power and a former opponent in the presidency.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Velvet_Revolution', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/november-17/velvet-revolution-begins-in-czechoslovakia', publisher: 'History.com' },
  ],
};

export const vaclavHavel: EraFigure = {
  id: 'vaclav_havel',
  name: 'Václav Havel',
  role: 'president',
  country: 'Czechoslovakia',
  allegiance: 'Czechoslovakia',
  note: 'The life uses the election of 29 December 1989. Wikipedia calls him a rebel playwright and human rights activist, and a dissident leader, elected president of Czechoslovakia that day. History.com calls him a writer and the nation’s most famous dissident, elected president on December 29. The literary job is playwright on one page and writer on the other, so the life says dissident. The 17 November march in Prague is the rising both pages open on.',
  bio: {
    primary: 'Václav Havel, a dissident, was elected president of Czechoslovakia on 29 December 1989, after the student rising in Prague.',
    secondary: 'Havel was the dissident the old regime had treated as an opponent, and the Velvet Revolution made him head of state. On 29 December 1989 he was elected president of Czechoslovakia. The rising that carried him there had opened on 17 November, when students in Prague met police violence. The election placed that long-standing opponent at the head of the state.',
    university: 'The life is the presidency the rising produced, not a later term in a divided country. Václav Havel had been a dissident under communist rule in Czechoslovakia. When students marched in Prague on 17 November 1989 and police answered with violence, the regime’s hold began to fail. On 29 December he was elected president. The office was the political end of the weeks that began with that march. He is the opponent the revolution placed at the head of the state the party had lost.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Velvet_Revolution', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/november-17/velvet-revolution-begins-in-czechoslovakia', publisher: 'History.com' },
  ],
};

export const rabin1995: EraEvent = {
  id: 'rabin_1995',
  date: '1995-11-04',
  precision: 'day',
  title: 'Yitzhak Rabin is assassinated in Tel Aviv',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel'],
  figures: ['yitzhak_rabin'],
  note: 'Wikipedia says Yitzhak Rabin, prime minister of Israel, was assassinated on 4 November 1995 at 21:30, at the end of a rally for the Oslo Accords at Kings of Israel Square in Tel Aviv, and names Yigal Amir as the assailant. History.com’s page for 4 November 1995 says he was fatally shot after a peace rally at Tel Aviv’s Kings Square and died in surgery at Ichilov Hospital, shot by Yigal Amir. The hour and the longer square name are Wikipedia’s. Kings Square and the hospital are History.com’s. The city both name is Tel Aviv. Oslo is Wikipedia’s name for the accords. History.com records the 1993 Israeli-Palestinian Declaration of Principles and a 1994 peace with the Palestinians. Amir’s ages and Rabin’s age of 73 are History.com’s and are not used. Amir was a law student, not the commander of a force, so he is not given a life.',
  mapNote: 'Tel Aviv, where Yigal Amir shot Prime Minister Yitzhak Rabin on 4 November 1995 after a peace rally.',
  story: {
    cause: 'Rabin had tied his premiership to peace with the Palestinians. Foes of that peace wanted him gone.',
    what: 'On 4 November 1995 Yigal Amir shot him in Tel Aviv. The shots came after a peace rally.',
    consequence: 'Yitzhak Rabin died of the wounds. Israel lost the prime minister at that rally.',
  },
  levels: {
    primary: {
      cause: 'Yitzhak Rabin, prime minister of Israel, had pursued peace with the Palestinians, and far-right opponents treated that course as a betrayal.',
      what: 'On 4 November 1995, after a peace rally in Tel Aviv, the law student Yigal Amir shot Rabin, who later died.',
      consequence: 'The prime minister was dead, killed in Tel Aviv at the end of a rally held for the peace he had championed.',
    },
    secondary: {
      cause: 'The quarrel that ended in gunfire was about land and peace, not about a parade reviewed for its own sake. Rabin had committed Israel to agreements with the Palestinians, and the far right treated those concessions as a surrender. He still appeared in public. A rally called to support the peace put the prime minister where an opponent could reach him on foot.',
      what: 'The date is 4 November 1995. A peace rally in Tel Aviv had just ended when Yigal Amir, a law student of the far right, shot Yitzhak Rabin. The prime minister was hit as he walked from the rally. He died of those wounds. The city of the murder was Tel Aviv, and the occasion was the gathering held for the peace.',
      consequence: 'Israel’s prime minister died of the shooting. The peace he had just defended lost the leader who had spoken for it. The killing was finished in Tel Aviv, carried out by one gunman against the minister who had come to stand with the peace. The night stayed in that city.',
    },
    university: {
      cause: 'Rabin’s danger grew inside Israel, among people who rejected the peace he had made with the Palestinians and who were prepared to treat the prime minister as an enemy of the land. Far-right opposition had already framed territorial concession as betrayal. He did not hide. He went to a rally in his country’s main coastal city to stand with the settlement’s supporters. That public hour was the opening his killer used.',
      what: 'Fourth November 1995 is the night the rally in Tel Aviv turned into an assassination. Yitzhak Rabin, still prime minister, had attended the peace gathering. As it ended, Yigal Amir, a law student linked to the far right, shot him. Rabin died of the wounds. The square where the crowd had cheered the settlement was the scene. What the hour contains is that gunman, that city, and the death of the man who had come to speak.',
      consequence: 'The office did not protect him. Rabin was dead, and the premiership he had used to pursue peace with the Palestinians was vacant because of a shooting in Tel Aviv. The rally’s purpose died with its principal speaker. Amir’s act was a murder at the close of a political gathering, and the attack did not move on to another town. Later arguments about the settlement belong to other days. This night closes on the killing of the prime minister.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assassination_of_Yitzhak_Rabin', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/november-4/yitzhak-rabin-assassinated', publisher: 'History.com' },
  ],
};

export const yitzhakRabin: EraFigure = {
  id: 'yitzhak_rabin',
  name: 'Yitzhak Rabin',
  role: 'prime minister',
  country: 'Israel',
  allegiance: 'Israel',
  note: 'Both pages name him prime minister of Israel, shot by Yigal Amir in Tel Aviv on 4 November 1995 after a peace rally, and dead of that shooting. Wikipedia places the rally at Kings of Israel Square and calls the accords Oslo. History.com places it at Kings Square and records his 1993 and 1994 agreements with the Palestinians. The life keeps the premiership, the peace, the city, and the death. Earlier wartime commands are not the act both pages give him for this day.',
  bio: {
    primary: 'Yitzhak Rabin was prime minister of Israel when Yigal Amir shot him in Tel Aviv on 4 November 1995, and he died of the wounds.',
    secondary: 'Rabin had led Israel into peace agreements with the Palestinians, and he was still prime minister when he attended a rally for that peace. On 4 November 1995, in Tel Aviv, the law student Yigal Amir shot him. Rabin died. The life is the prime minister who was killed at the close of his own rally, not the earlier wars in which he had commanded troops.',
    university: 'What this life keeps is the killing, and the office he held when it came. Yitzhak Rabin was prime minister of Israel and the author of a peace with the Palestinians that the far right called a betrayal. On 4 November 1995 he stood at a rally in Tel Aviv for that settlement. Yigal Amir shot him there, and Rabin died of the wounds. The premiership, the peace, and the night in Tel Aviv are the facts the life will carry. Earlier commands in Israel’s wars are another chapter.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Assassination_of_Yitzhak_Rabin', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/november-4/yitzhak-rabin-assassinated', publisher: 'History.com' },
  ],
};

export const tonkin1964: EraEvent = {
  id: 'tonkin_1964',
  date: '1964-08-02',
  precision: 'day',
  title: 'Reported attacks in the Gulf of Tonkin',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'North Vietnam'],
  figures: ['lyndon_johnson'],
  note: 'Wikipedia dates a clash on 2 August 1964 between a United States destroyer and three North Vietnamese naval vessels, and says that on the night of 4 August two destroyers reported an attack that later investigation found had not happened. The Office of the Historian says Maddox and Turner Joy reported an attack on 2 August and a second on 4 August, and that doubts later emerged about the attack on Turner Joy. The flat denial is Wikipedia’s. The shared point is the doubt, so the second report is not told as a proven fight. Neither page names a coastal town, so no coordinate is copied. The Office of the Historian dates the Gulf of Tonkin Resolution to 7 August. Wikipedia’s caption dates Johnson’s signature to 10 August. Those days are not used. Nixon appears only on the Office of the Historian page.',
  mapNote: 'The Gulf of Tonkin, where United States destroyers reported North Vietnamese attacks in August 1964.',
  story: {
    cause: 'American destroyers were stationed in the Gulf of Tonkin. They sailed close to North Vietnam.',
    what: 'On 2 August 1964 a clash was reported at sea. A second report followed on 4 August.',
    consequence: 'Congress then gave President Johnson wide military authority. The reports became his case.',
  },
  levels: {
    primary: {
      cause: 'United States destroyers, including Maddox and Turner Joy, were on duty in the Gulf of Tonkin off North Vietnam.',
      what: 'On 2 August 1964 a clash was reported, and on 4 August the ships reported a second attack that was later doubted.',
      consequence: 'Congress passed the Gulf of Tonkin Resolution, authorising President Lyndon B. Johnson to use force in Southeast Asia.',
    },
    secondary: {
      cause: 'Washington already had warships in the waters off North Vietnam. Two destroyers, Maddox and Turner Joy, were stationed in the Gulf of Tonkin while the United States was deepening its part in the Vietnamese conflict. Their presence was close enough to the coast that a brush with local patrol boats could be read in Washington as an attack on the American flag.',
      what: 'The first report belongs to 2 August 1964, when a clash was recorded between an American destroyer and North Vietnamese naval craft. On 4 August the destroyers reported a further attack. Doubts about that second report arose afterwards. The two dates belong to the Gulf of Tonkin, and to the claim, sent from the ships, that North Vietnamese forces had fired.',
      consequence: 'President Lyndon B. Johnson asked Congress for authority, and Congress passed the Gulf of Tonkin Resolution. The measure let him take military steps in Southeast Asia in answer to the reported attacks. Those votes opened the legal door to a larger American war. The ships had not taken a harbour. They had supplied the incident the resolution was built upon.',
    },
    university: {
      cause: 'The crisis grew out of patrols, not out of a declared campaign with a mapped objective. In August 1964 the United States Navy had destroyers in the Gulf of Tonkin, among them Maddox and Turner Joy, operating off North Vietnam while American involvement in the Vietnamese war was still short of a full commitment of ground armies. A hostile meeting at sea, or a report of one, could be carried to Washington as evidence that the other side had fired first. The ships’ station was the cause. The coast they watched was North Vietnam’s.',
      what: 'Two dates structure the incident. On 2 August 1964 American and North Vietnamese vessels clashed in the gulf. On the night of 4 August the destroyers reported another attack. Later inquiry put that second report in doubt, and the night is remembered as a report rather than as a settled battle. The water both dates name is the gulf. Maddox is the destroyer named for the first encounter, and Turner Joy is named with her for the disputed night.',
      consequence: 'The political result outgrew the spray of the engagements. Lyndon B. Johnson, president of the United States, sought authority from Congress, and Congress passed the Gulf of Tonkin Resolution, giving him leave to use military measures in Southeast Asia. That vote became the warrant for a wider war. The doubt that later clung to the 4 August report did not stop the resolution. August produced a congressional licence for force, and the gulf remained the water of the reports.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gulf_of_Tonkin_incident', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/milestones/1961-1968/gulf-of-tonkin', publisher: 'Office of the Historian' },
  ],
};

export const lyndonJohnson: EraFigure = {
  id: 'lyndon_johnson',
  name: 'Lyndon B. Johnson',
  role: 'president',
  country: 'United States',
  allegiance: 'United States',
  note: 'Wikipedia says Congress passed the Gulf of Tonkin Resolution and thereby granted President Lyndon B. Johnson authority to assist any Southeast Asian country considered jeopardised by communist aggression. The Office of the Historian says he requested permission to increase the American military presence, and that on 7 August 1964 Congress passed the resolution authorising him to take measures he believed necessary. The 7 August day is on that page only, so the life does not date the vote. The life keeps the president, the resolution, and the authority it gave him after the August reports.',
  bio: {
    primary: 'Lyndon B. Johnson was president when Congress, after the Gulf of Tonkin reports in August 1964, gave him authority to use force in Southeast Asia.',
    secondary: 'Johnson was president of the United States during the August 1964 reports from the Gulf of Tonkin. Destroyers had reported fire from North Vietnamese forces, including a second report that was later doubted. He asked Congress for authority, and Congress passed the Gulf of Tonkin Resolution in his name. The life is that request and the authority the resolution gave him.',
    university: 'The life is the authority he drew from Congress, after reports whose second night was later doubted. Lyndon B. Johnson was president in August 1964, when American destroyers in the Gulf of Tonkin reported attacks by North Vietnamese forces. A further report, on 4 August, later drew doubt. He still sought a free hand, and Congress answered with the Gulf of Tonkin Resolution, authorising military measures in Southeast Asia. That resolution is the act attached to his name. The ships’ patrol is the occasion. The vote is the deed.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Gulf_of_Tonkin_incident', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/milestones/1961-1968/gulf-of-tonkin', publisher: 'Office of the Historian' },
  ],
};

export const mariupol2022: EraEvent = {
  id: 'mariupol_2022',
  date: '2022-05-20',
  precision: 'day',
  title: 'The siege of Mariupol ends',
  kind: 'siege',
  fronts: ['eastern_europe'],
  countries: ['Russia', 'Ukraine'],
  figures: [],
  note: 'Wikipedia dates the surrender of the remaining Ukrainian troops at the Azovstal Iron and Steel Works to 20 May 2022 and says Ukraine then lost control of Mariupol. The BBC page of 20 May 2022 says Russia declared victory in the port and that the last fighters at the Azovstal plant had surrendered. A figure of 531 troops is printed on the BBC page only and is not used above. Volodymyr Zelenskyy speaks on the BBC page about letting the defenders leave. He did not command the force that took the city, so no life is added. Putin already has a life for 2022. Azovstal is a plant inside Mariupol, so the point is the city.',
  mapNote: 'Mariupol, the Ukrainian port where the last fighters at Azovstal surrendered on 20 May 2022.',
  story: {
    cause: 'Russian forces had besieged Mariupol, a port in Ukraine, for months.',
    what: 'On 20 May 2022 the last fighters at Azovstal surrendered.',
    consequence: 'The siege ended, and Russian forces held the city.',
  },
  levels: {
    primary: {
      cause: 'Russia had shut a Ukrainian port inside a siege that ran for months before the last stronghold gave way.',
      what: 'On 20 May 2022 the last Ukrainian troops at Azovstal surrendered, and Russia claimed victory in Mariupol.',
      consequence: 'With those defenders gone, the siege of the port was over and the city was in Russian hands.',
    },
    secondary: {
      cause: 'Mariupol lay on the Ukrainian shore, and Russian columns had cut the port off during the war. Shelling went on for months while food, water, and aid failed. Soldiers kept a final foothold at the Azovstal works, a vast industrial site beside the harbour. The port could not be called fully taken while that foothold remained. May’s surrender is the close of that encirclement, rather than the opening of a fresh assault.',
      what: 'The calendar day is 20 May 2022. Ukrainian fighters who still held the Azovstal steel works gave themselves up. Russia announced that the battle for the port was won and that the city had passed under its control. The works had been the final pocket still outside the ring. Their departure finished the hold-out. What the day records is a capitulation inside a besieged harbour, after a long blockade.',
      consequence: 'Once the Azovstal garrison had left, Mariupol was no longer a city with a defended corner. Russian troops possessed the port they had surrounded for months. The harbour did not return to Ukrainian control after that surrender. The blockade closed, and the industrial refuge ceased to shelter the last soldiers. Possession of the shore town changed on that May day.',
    },
    university: {
      cause: 'Mariupol’s loss was produced by encirclement. Russian forces drew a ring around the Ukrainian port and kept it shut for months. Bombardment ground down the districts inside that ring, and food, water, and humanitarian relief failed. Civilians and the garrison were trapped together. The steel complex called Azovstal became the garrison’s last refuge beside the harbour. While those soldiers held the works, the port was not wholly subdued. Shortage of food and water, and aid kept out of the city, brought the siege to its May capitulation.',
      what: 'Capitulation came on 20 May 2022. The Ukrainian soldiers who remained inside Azovstal laid down their arms and left the complex. Russian authorities declared the struggle for Mariupol finished and the port secured. Until that hour the works had been the sole district the attackers had not mastered. The garrison’s surrender is the deed the date names. It closed resistance in an industrial stronghold, after months in which the city had been bombarded and cut off.',
      consequence: 'After the garrison walked out, no Ukrainian force still denied Russia the port. The siege, measured in months of isolation, bombardment, and want of food and water, was over. Mariupol lay in ruins, and the steel works no longer hid the last defenders. The harbour was in Russian possession. What ended on 20 May was the fall of that coastal city, whose final strongpoint had given up. Ukraine did not hold Mariupol once the surrender was complete.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Mariupol', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-europe-61529877', publisher: 'BBC' },
  ],
};


export const oslo1993: EraEvent = {
  id: 'oslo_1993',
  date: '1993-09-13',
  precision: 'day',
  title: 'Israel and the PLO sign at the White House',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Israel'],
  figures: ['mahmoud_abbas'],
  note: 'Wikipedia dates the Oslo I Accord to 13 September 1993 and places the signature in Washington, D.C., after secret negotiations in Oslo. History.com’s Oslo Accords article says the accords were ratified in Washington, D.C., in 1993. The History.com day page dates the ceremony to 13 September 1993 at the White House and names Shimon Peres and Mahmoud Abbas as the men who signed the Declaration of Principles. The Office of the Historian names Yitzhak Rabin and Mahmoud Abbas as the signers at the White House that day. Peres and Rabin are not the same signer, so the account above does not treat either of them as the sole pen. Rabin already has a life. Abbas is the signer named on the History.com page and on the Office page. The White House query was mixed, so the point is the city Washington, which Wikipedia and History.com both name.',
  mapNote: 'The White House, where Israel and the PLO signed a Declaration of Principles on 13 September 1993.',
  story: {
    cause: 'Secret talks ran in Oslo. They gave Israel and the PLO a draft.',
    what: 'On 13 September 1993 they signed it at the White House.',
    consequence: 'Israel and the PLO then recognised one another.',
  },
    levels: {
      primary: {
        cause: 'Armed enmity between Israel and the Palestine Liberation Organization had lasted decades, and no open compact existed until quiet diplomacy in Norway produced a text.',
        what: 'The public signing came on 13 September 1993, when representatives met at the White House and signed a Declaration of Principles.',
        consequence: 'Acceptance ran both ways. Israel took the PLO as the Palestinians’ representative, and the PLO accepted Israel.',
      },
      secondary: {
        cause: 'Hostility between the two leaderships was already old when anyone thought of a lawn ceremony. The Palestine Liberation Organization had stayed outside any formal compact with Israel, and public bargaining had been refused for years. Early in 1993 a concealed channel in Norway produced a paper both leaderships would own. That hidden draft, rather than a victory in the field, is why a September signing could be staged at all.',
        what: 'Disclosure came on 13 September 1993. Delegates gathered at the White House and set their names to a Declaration of Principles on interim self-government. It was the first open compact between Israel and the Palestine Liberation Organization. The legal act was that signature, on that day, at the White House. A final map of the land was not what the paper drew.',
        consequence: 'Once the names were on the paper, acknowledgement ran in both directions. Israel accepted the organization as speaking for the Palestinian people. The organization accepted Israel. Interim self-government became a project with a date behind it, while a finished settlement of the conflict remained for later negotiation. The day ended a mutual refusal of standing. It did not end the fighting.',
      },
      university: {
        cause: 'The ceremony published a decision that had been taken out of sight. Israel and the Palestine Liberation Organization had spent years treating each other as an enemy with no right to a seat at the table. Armed struggle and reprisal filled that interval, and no minister on either side would be filmed bargaining with the other. In 1993 negotiators used a Norwegian channel that stayed quiet until a text existed. Leaderships that had denied one another any formal standing then chose to own that text. The cause of the September day is that choice, made in concealment and only afterwards shown to the world.',
        what: 'On 13 September 1993 the text became a signed Declaration of Principles at the White House. The declaration opened an interim period of self-government and left a final settlement to later talks. It was not a peace treaty and not a capitulation in a fallen city. Representatives of the two parties put their names to a framework by which each agreed to deal with the other as a party that existed. The White House supplied the stage. The deed the calendar records is the signature of that declaration.',
        consequence: 'What the signature changed was standing, not the map. Israel recognised the organization as the representative of the Palestinian people, and the organization recognised Israel. From that exchange, interim self-government could be discussed as a commitment with a date, while any final settlement of the land stayed unwritten. Later violence would show how little a paper can halt. The September result is narrower and still real: two leaderships that had refused each other any official place had, on that day, granted it.',
      },
    },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Oslo_Accords', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/september-13/israel-palestine-peace-accord-signed', publisher: 'History.com' },
    { url: 'https://www.history.com/articles/oslo-accords', publisher: 'History.com' },
    { url: 'https://history.state.gov/milestones/1993-2000/oslo', publisher: 'Office of the Historian' },
  ],
};

export const mahmoudAbbas: EraFigure = {
  id: 'mahmoud_abbas',
  name: 'Mahmoud Abbas',
  role: 'negotiator',
  country: 'Palestine',
  allegiance: 'PLO',
  note: 'History.com calls him a PLO foreign policy official and says that on 13 September 1993 he and Shimon Peres signed the Declaration of Principles at the White House. The Office of the Historian calls him the PLO negotiator and says he and Yitzhak Rabin signed that declaration at the White House the same day. The co-signer is not the same man, so the life keeps Abbas and the signature. Wikipedia does not give him that pen, so it is not a source of the life. A later presidency is not the act.',
  bio: {
    primary: 'Mahmoud Abbas of the PLO signed the Declaration of Principles at the White House on 13 September 1993.',
    secondary: 'Mahmoud Abbas signed for the Palestine Liberation Organization on 13 September 1993. The place was the White House, and the paper was the Declaration of Principles on interim self-government. He is the PLO figure named as a signer that day. The life is that signature. It is not a later presidency, and it is not a handshake beside him. What he did was put the organization’s name on the declaration.',
    university: 'Abbas enters this day as a signer, not as a head of government. On 13 September 1993 he signed the Declaration of Principles at the White House for the Palestine Liberation Organization. The life keeps that organization and that pen, and it does not treat him as a president. Later office is another chapter. What the date will bear is a PLO representative putting his name to an interim compact, in the White House, on the day the compact was shown in public. He is the Palestinian signer named for the declaration.',
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/september-13/israel-palestine-peace-accord-signed', publisher: 'History.com' },
    { url: 'https://history.state.gov/milestones/1993-2000/oslo', publisher: 'Office of the Historian' },
  ],
};

export const campDavid1978: EraEvent = {
  id: 'camp_david_1978',
  date: '1978-09',
  precision: 'month',
  title: 'Sadat and Begin sign the Camp David Accords',
  kind: 'diplomacy',
  fronts: ['anatolia_and_levant'],
  countries: ['Egypt', 'Israel'],
  figures: ['menachem_begin'],
  note: 'Wikipedia dates the signature by Anwar Sadat and Menachem Begin to 17 September 1978, after twelve days of talks at Camp David in Maryland, and says the frameworks were signed at the White House. The Office of the Historian dates the signature by Jimmy Carter, Sadat, and Begin to September 1978, and dates the Camp David summit to 5–17 September. The day of the signature is not shared, so the account uses the month. Carter is a witness on the Wikipedia page and a signer on the Office page, so no life is added for him. Sadat already has a life. Begin is the Israeli prime minister who signed on both pages. A query for Camp David, Maryland returned one row for a military site, not a town, so no coordinate is copied.',
  mapNote: 'Camp David in Maryland, where Anwar Sadat and Menachem Begin negotiated the accords they signed in September 1978.',
  story: {
    cause: 'Two states that had fought still lacked a written peace.',
    what: 'In September 1978 their leaders signed a pair of frameworks.',
    consequence: 'A formal treaty between those states followed the next year.',
  },
    levels: {
      primary: {
        cause: 'Egypt and Israel had fought repeated wars, and no treaty yet bound the two states to peace.',
        what: 'In September 1978 President Anwar Sadat and Prime Minister Menachem Begin signed the Camp David Accords, after talks at Camp David in Maryland.',
        consequence: 'The frameworks they signed led to a peace treaty between Egypt and Israel in 1979.',
      },
      secondary: {
        cause: 'Peace had failed through a run of wars, and no instrument yet obliged the two governments to end them. Public conferences had not produced a text either leader would sign. The summer of 1978 offered a different method: a closed summit, held long enough for the Egyptian president and the Israeli prime minister to argue a framework into being. Unfinished belligerency is the cause. Seclusion is how they chose to draft a way out.',
        what: 'The month of the signature is September 1978. Anwar Sadat, president of Egypt, and Menachem Begin, prime minister of Israel, signed the agreements known as the Camp David Accords. The talks that produced them were held at Camp David in Maryland. The papers were frameworks for a settlement, not the treaty itself. Two hostile governments put a structure of peace into writing while the summit was still the whole of the news.',
        consequence: 'The frameworks did not stay on the table at the retreat. In 1979 Egypt and Israel concluded a peace treaty, the sequel of the September work. The month of the accords did not itself end every dispute. What September created was the scaffold. What the next year added was a treaty the two states signed.',
      },
      university: {
        cause: 'A treaty was missing, and the wars that made it missing were recent enough to dominate politics. Egypt and Israel had met in arms more than once, and battlefield results had not by themselves produced a settlement. No instrument yet obliged the two governments to peace. Open conferences had not closed the gap. The 1978 answer was to take the Egyptian president and the Israeli prime minister out of their capitals and hold them to a long, private argument. The cause is the absence of a treaty after those wars, and the bet that seclusion could draft what public meetings had not.',
        what: 'September 1978 is when that argument produced signatures. Anwar Sadat and Menachem Begin signed the Camp David Accords, a pair of frameworks negotiated at Camp David in Maryland. The documents sketched how Egypt and Israel might leave a state of war, and they left the detailed peace for a later instrument. They were not the treaty, and they were not a ceasefire scribbled at the front. They were political agreements, dated to that September, by which the two leaders accepted a written path out of belligerency. The retreat is the place of the talks. The month is the date of the signature.',
        consequence: 'The path did not stop at the frameworks. In 1979 Egypt and Israel concluded a peace treaty, the sequel of the September accords. Difficult questions outlived the month. What September 1978 itself achieved was the written framework. What 1979 achieved, on the strength of that framework, was a treaty between the two states that had been at war.',
      },
    },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Camp_David_Accords', publisher: 'Wikipedia' },
    { url: 'https://history.state.gov/milestones/1977-1980/camp-david', publisher: 'Office of the Historian' },
  ],
};

export const menachemBegin: EraFigure = {
  id: 'menachem_begin',
  name: 'Menachem Begin',
  role: 'prime minister',
  country: 'Israel',
  allegiance: 'Israel',
  note: 'Both pages name Menachem Begin as prime minister of Israel and as a signer of the Camp David Accords in September 1978, with Anwar Sadat. Wikipedia dates that signature to 17 September. The Office of the Historian dates it to September 1978. The life uses the month. Sadat already has a life, so none is added here.',
  bio: {
    primary: 'Menachem Begin, prime minister of Israel, signed the Camp David Accords with Anwar Sadat in September 1978.',
    secondary: 'Menachem Begin was prime minister of Israel when the Camp David summit met in September 1978. He signed the Camp David Accords with Anwar Sadat, the president of Egypt, after the talks at Camp David in Maryland. The life is that signature. He is the Israeli head of government named on the documents. The frameworks he signed were the September act. The treaty of the following year is the sequel, not a second office.',
    university: 'Begin’s part in the accords is the signature of an Israeli prime minister. In September 1978 he and Anwar Sadat signed the Camp David Accords, the frameworks negotiated at Camp David in Maryland. He led the Israeli government that accepted a written path out of war with Egypt. The life keeps the man, the office, and the September signature with the Egyptian president. What followed in 1979 was a treaty built on that signature. The act dated to the summit month is Begin’s name on the accords.',
  },
  sources: campDavid1978.sources,
};

export const kherson2022: EraEvent = {
  id: 'kherson_2022',
  date: '2022-11',
  precision: 'month',
  title: 'Ukrainian forces enter Kherson',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Ukraine', 'Russia'],
  figures: [],
  note: 'The Wikipedia page on the liberation dates the recapture of the city of Kherson to 11 November 2022. The Voice of America report of 12 November 2022 says Ukrainian forces entered the city on Friday as Russian forces retreated, and it prints 11 November 2022 on a photograph from the Kherson region. The BBC report of 12 November 2022 says soldiers were welcomed into Kherson after Russia said it had withdrawn. The day numeral is not in the Voice of America sentence about the entry and is not on the BBC page, so the account uses November 2022. Zelenskyy is quoted hailing the day. He did not command the entry, so no life is added. Putin already has a life.',
  mapNote: 'Kherson, the southern Ukrainian city Ukrainian forces entered in November 2022 after Russian troops withdrew.',
  story: {
    cause: 'Russian forces had held the southern city of Kherson.',
    what: 'In November 2022 Ukrainian troops entered that city.',
    consequence: 'The Russian force had left, and Ukraine held Kherson.',
  },
    levels: {
      primary: {
        cause: 'Russia had taken Kherson in its invasion of Ukraine, and Ukrainian forces were trying to recover the city.',
        what: 'In November 2022 Ukrainian forces entered Kherson as the Russian troops withdrew.',
        consequence: 'The city returned to Ukrainian control, and the Russian hold on Kherson ended.',
      },
      secondary: {
        cause: 'Kherson was a southern city the Russian army had seized during the invasion and then had to give up. Ukrainian forces had been pressing that occupation before the garrison left. The November entry follows a hold that Moscow abandoned, not a raid planned as a spectacle. The cause is the failing occupation of the city, closed when Ukrainian soldiers came in after the other army had gone.',
        what: 'The month is November 2022. Ukrainian soldiers entered Kherson, and people met them in the streets. Russia had announced a withdrawal, and the troops who had held the city left. The arrival was not a strike that ended before night. It was the return of Ukrainian forces to a city the Russian army had been occupying.',
        consequence: 'With that garrison gone, Kherson was again in Ukrainian hands. Russia no longer held the city it had seized. The wider war did not stop because this one city changed hands. What November changed was possession of Kherson itself, from an occupied city to a place Ukrainian troops had entered and kept.',
      },
      university: {
        cause: 'The entry grew out of an occupation that Ukraine refused to treat as permanent. Russian forces had taken Kherson in the invasion and had kept a southern city that became harder to maintain. Ukrainian pressure continued until the army in possession left. A withdrawal of that kind is a decision that the city can be given up. The November scenes follow that decision. The cause is a hold that failed, not a festival arranged for cameras.',
        what: 'November 2022 is when the withdrawal became an entry other people could see. Ukrainian forces came into Kherson. Crowds in the streets welcomed the soldiers. Russian troops departed, and the army that had held the city was no longer the force inside it. The month, the city, and the change of who stood there are the common facts. The deed is the arrival of Ukrainian units after the Russian force had gone.',
        consequence: 'Possession of Kherson passed back to Ukraine. Russia no longer held the city, and losing it was a serious reverse because a city taken in the invasion had been abandoned. Fighting elsewhere in the country went on. Nothing in the November entry ended the war. The result that belongs to the month is local and firm: Kherson, held by Russian forces since the invasion, was again a city under Ukrainian troops.',
      },
    },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Liberation_of_Kherson', publisher: 'Wikipedia' },
    { url: 'https://www.voanews.com/a/us-lauds-ukraine-s-extraordinary-victory-in-kherson/6831775.html', publisher: 'Voice of America' },
    { url: 'https://www.bbc.com/news/world-europe-63601312', publisher: 'BBC' },
  ],
};

export const u2Incident1960: EraEvent = {
  id: 'u2_1960',
  date: '1960-05-01',
  precision: 'day',
  title: 'An American U-2 is shot down',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['United States', 'Soviet Union'],
  figures: ['francis_gary_powers'],
  note: 'History.com dates the loss to 1 May 1960 and says Francis Gary Powers was shot down and captured over the Soviet Union, and that a summit with Khrushchev later that month collapsed in Paris. The Office of the Historian dates the same day and says the pilot was shot down in Soviet airspace, then names a place as near the city of Sverdlovsk Oblast. Wikipedia’s opening says the aircraft was shot down in Sverdlovsk, and elsewhere on that page the place is near Aramil and near Kosulino. Those place-names are not one town, and History.com names none, so no coordinate is copied. Eisenhower and Khrushchev already have lives. A release in 1962 is on the History.com page only.',
  mapNote: 'The Soviet Union, where an American U-2 flown by Francis Gary Powers was shot down on 1 May 1960.',
  story: {
    cause: 'Secret American aircraft were photographing sites inside the Soviet Union.',
    what: 'On 1 May 1960 Soviet forces shot down Powers’s U-2.',
    consequence: 'Powers was captured, and the Paris summit then collapsed.',
  },
  levels: {
    primary: {
      cause: 'For years Washington had sent lone reconnaissance jets across Soviet territory, hoping cameras would reveal bases Moscow kept hidden.',
      what: 'On 1 May 1960 Francis Gary Powers was in one of those jets when it was hit, and he came down alive inside the Soviet Union.',
      consequence: 'Soviet leaders then produced the pilot, and the Paris gathering of Eisenhower and Khrushchev broke up.',
    },
    secondary: {
      cause: 'Spying from above had already become a standing practice between the nuclear rivals. Special aircraft, able to cruise where ordinary guns could not reach, crossed the frontier to photograph airfields and rocket grounds. The state being photographed had detected earlier passes and was hunting a way to bring one machine down. What that hunt still lacked was a living crewman and wreckage clear enough to show the world.',
      what: 'The proof arrived on the opening day of May 1960. Francis Gary Powers was steering the intruder when a missile struck it. He left by parachute and was taken alive. Enough of the machine remained that officials could not pass the loss off as a harmless weather flight that had simply strayed.',
      consequence: 'Once the prisoner and the pieces were public, a conference arranged in Paris could not go on. Eisenhower was to have met Khrushchev there. The Soviet chairman denounced the intrusion, and the session ended. The airman remained in custody after the meeting failed.',
    },
    university: {
      cause: 'No sudden quarrel is required to explain why an American pilot was still crossing that frontier in the spring of 1960. The habit was years old, fed by worry that the other nuclear arsenal was being concealed. Craft able to fly beyond the reach of early guns had made each pass look inexpensive. The danger, always, was that one man would live and that the debris would be recognisable. The May flight is the pass on which that danger arrived.',
      what: 'Francis Gary Powers was the man in the cockpit on 1 May 1960. A weapon from the ground destroyed the aircraft while it was over Soviet territory. He came out by parachute, landed alive, and was seized. Because both the man and identifiable pieces survived, a story that the missing flight had been gathering weather could not be kept. The date is that May day. The deed is the destruction of the aircraft and the seizure of its pilot.',
      consequence: 'Displaying the survivor turned a secret programme into a public humiliation. A meeting already fixed in Paris, meant to ease the argument between Washington and Moscow, did not survive the exposure. The chairman who held the pilot attacked the intrusions. Talks stopped. The airman stayed a prisoner. The political price of the shoot-down was a conference that failed.',
    },
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/may-1/american-u-2-spy-plane-shot-down', publisher: 'History.com' },
    { url: 'https://history.state.gov/milestones/1953-1960/u2-incident', publisher: 'Office of the Historian' },
    { url: 'https://en.wikipedia.org/wiki/1960_U-2_incident', publisher: 'Wikipedia' },
  ],
};

export const francisGaryPowers: EraFigure = {
  id: 'francis_gary_powers',
  name: 'Francis Gary Powers',
  role: 'pilot',
  country: 'United States',
  allegiance: 'United States',
  note: 'History.com calls him Francis Gary Powers, the pilot shot down and captured on a spying mission over the Soviet Union on 1 May 1960. The Office of the Historian titles the episode as his capture and says he ejected, parachuted, and was held. A release in 1962 is on the History.com page only, so the life stops at the shoot-down and the capture.',
  bio: {
    primary: 'Francis Gary Powers was the American pilot shot down over the Soviet Union on 1 May 1960, and he was captured after leaving the aircraft.',
    secondary: 'Powers was at the controls of a U-2 on a photographic run when Soviet forces destroyed that aircraft on 1 May 1960. He parachuted and was taken prisoner, so the flight could not be hidden. His capture, together with the wreck, gave Moscow proof that the United States had been spying from the air. The day ends with him a prisoner.',
    university: 'The man named here is the pilot, not the presidents who later quarrelled about his aircraft. On 1 May 1960 Francis Gary Powers was flying a U-2 on a secret photographic mission when the plane was shot down inside the Soviet Union. He survived the descent and was taken prisoner. Because he lived, and because pieces of the machine were recovered, Washington could not keep a claim that a weather flight had simply gone missing. His name belongs to the shoot-down and to the capture that followed it. He was the pilot in the aircraft, and he was a prisoner when that day ended.',
  },
  sources: u2Incident1960.sources,
};

export const eagleClaw1980: EraEvent = {
  id: 'eagle_claw_1980',
  date: '1980-04-24',
  precision: 'day',
  title: 'The Tehran rescue mission fails',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'Iran'],
  figures: ['jimmy_carter'],
  note: 'History.com dates the attempt to 24 April 1980, says 52 hostages were held in Tehran, and says eight servicemen died and none of the hostages were freed. It says three of eight helicopters failed and that a helicopter then hit a transport aircraft at a staging area in Iran. Wikipedia dates the attempt to 24 April 1980, says 52 embassy staff were held, and places the first staging ground at Desert One near Tabas, where eight helicopters were sent and five arrived fit to fly. Its summary line counts eight American servicemen killed. Both pages name Tehran as the city where the hostages were held. Tabas, Desert One, and the collision are not shared as one sentence, so those names are not used for the point. The next day’s press conference is on the History.com page only.',
  mapNote: 'Tehran, where the American hostages were held when a United States rescue attempt failed on 24 April 1980.',
  story: {
    cause: 'Fifty-two American hostages were still held in Tehran.',
    what: 'On 24 April 1980 a rescue mission there was abandoned.',
    consequence: 'Eight servicemen died, and no captive was freed.',
  },
  levels: {
    primary: {
      cause: 'Months of talks had failed to free the Americans seized at the embassy in the Iranian capital.',
      what: 'President Jimmy Carter sent a military party to bring them out, and on 24 April 1980 that party was halted inside Iran.',
      consequence: 'Eight Americans were killed in Iran, and the captives remained in Tehran.',
    },
    secondary: {
      cause: 'Half a year had passed since militants took the embassy, and diplomacy had not brought the captives home. Fifty-two of them were still in the capital. The president who had tried appeals now turned to soldiers. A raid was the instrument he chose for getting those people out.',
      what: 'The raid went forward on 24 April 1980. Helicopters bound for the capital failed before an assault on the embassy could begin, and the effort was called off at a staging ground inside Iran. Eight servicemen were killed. The embassy itself was never reached.',
      consequence: 'No hostage left Tehran because of that night. The men who had been sent to fetch them did not bring anyone out, and the captives stayed where they were. The failure sat with the president who had ordered the attempt. Release of the embassy staff did not come from this raid.',
    },
    university: {
      cause: 'The people this operation was built to recover had already spent months as prisoners in the Iranian capital. Appeals to the government holding them had produced nothing. Fifty-two remained. Jimmy Carter, who had exhausted those appeals, authorised a military rescue as a final throw. The cause is that stalled captivity, and the decision to answer it with troops rather than with another round of messages.',
      what: 'On 24 April 1980 the rescue force tried to reach the capital and did not. Aircraft that were supposed to carry the soldiers failed, and the plan was stopped at a staging ground inside Iran before anyone reached the embassy. Eight servicemen were killed. The city where the prisoners sat was never entered by the rescue party.',
      consequence: 'The night changed nothing about who held the embassy staff. They were still prisoners when the attempt ended. Eight Americans were dead, and the president who had ordered the mission bore that failure. A later freedom for the captives belongs to another date. What 24 April produced was a rescue that stopped short, with graves and with no one brought home.',
    },
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/april-24/hostage-rescue-mission-ends-in-disaster', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/Operation_Eagle_Claw', publisher: 'Wikipedia' },
  ],
};

export const jimmyCarter: EraFigure = {
  id: 'jimmy_carter',
  name: 'Jimmy Carter',
  role: 'president',
  country: 'United States',
  allegiance: 'United States',
  note: 'History.com says President Jimmy Carter ordered the 24 April 1980 mission after diplomacy failed, and that eight servicemen died with no hostages rescued. Wikipedia says the attempt was ordered by President Jimmy Carter to rescue 52 embassy staff seized in Tehran. The life keeps the order, the day, and the failure. A press conference the next day is on the History.com page only.',
  bio: {
    primary: 'Jimmy Carter, president of the United States, ordered the 24 April 1980 attempt to rescue hostages held in Tehran, and that attempt failed.',
    secondary: 'Carter was the president who, after months of failed appeals, sent soldiers to free fifty-two Americans still held in the Iranian capital. On 24 April 1980 the attempt was halted before it reached them. Eight servicemen died, and no captive was brought out. His part is the order that launched the raid, and the failure of that night.',
    university: 'Carter’s place on this day is the decision to try a rescue. He was president while fifty-two embassy staff remained prisoners in Tehran, and talks had not freed them. He ordered a military mission to bring them out. On 24 April 1980 that mission stopped inside Iran, eight Americans were killed, and the prisoners stayed in the capital. The order and the unsuccessful night attach his name to 24 April. He had chosen soldiers after messages had failed, and the soldiers did not bring the captives home.',
  },
  sources: eagleClaw1980.sources,
};

export const nairobi1998: EraEvent = {
  id: 'nairobi_1998',
  date: '1998-08-07',
  precision: 'day',
  title: 'Truck bombs strike two American embassies',
  kind: 'battle',
  fronts: ['africa'],
  countries: ['United States', 'Kenya', 'Tanzania'],
  figures: [],
  note: 'History.com times the Nairobi blast at 10:30 a.m. on 7 August 1998 and says a second truck bomb followed minutes later in Dar es Salaam, killing 224 people, including 12 Americans, and wounding more than 4,500. It says the United States accused Osama bin Laden of masterminding the attacks, and that on 20 August Bill Clinton ordered cruise missiles against camps in Afghanistan and a plant in Sudan. Wikipedia dates the attacks to 7 August 1998, says more than 220 people were killed in nearly simultaneous truck bombs at the embassies in Dar es Salaam and Nairobi, and says Clinton ordered Operation Infinite Reach on 20 August. The toll, the wounded, the camps, the plant, and the operation’s name are not worded alike, so the account keeps the two embassies, the day, and a military reply ordered on 20 August. Bin Laden already has a life. The two blasts were separate and simultaneous, so no line joins the cities.',
  mapNote: 'Nairobi, where a truck bomb exploded outside the United States embassy on 7 August 1998, minutes before another bomb in Dar es Salaam.',
  story: {
    cause: 'The United States kept embassies in two East African capitals.',
    what: 'On 7 August 1998 truck bombs exploded at both of them.',
    consequence: 'Nairobi and Dar es Salaam were both struck that morning.',
  },
  levels: {
    primary: {
      cause: 'American diplomatic posts in Kenya and Tanzania stood in crowded cities, close to streets any lorry could enter.',
      what: 'On 7 August 1998 a bomb wrecked the embassy in Nairobi, and minutes later another wrecked the embassy in Dar es Salaam.',
      consequence: 'Large numbers of people died in the two blasts, and on 20 August Bill Clinton ordered a military reply.',
    },
    secondary: {
      cause: 'The missions were not forts on a hill. They were embassies set among ordinary streets in Nairobi and in Dar es Salaam, where traffic came up to the walls. That exposure is what a truck full of explosives could use. Each building could be hit where it stood, without an army marching from one capital to the other.',
      what: 'The morning was 7 August 1998. A lorry bomb went off outside the American embassy in the Kenyan capital. Within minutes a second lorry bomb went off outside the American embassy in the Tanzanian capital. The two explosions belonged to one plan, carried out in two cities at the same hour.',
      consequence: 'Both compounds were shattered, and the dead were many. On 20 August President Bill Clinton ordered armed force used in reply. The morning of 7 August had already done its work. The two embassies lay in ruins, in Nairobi and in Dar es Salaam.',
    },
    university: {
      cause: 'An embassy in a busy capital is a political target that does not require a battlefield. The United States kept such posts in Kenya and in Tanzania, each of them beside public roads. Anyone who could drive a loaded lorry up to the wall could strike the mission without first seizing a town. That is the opening the August attacks used. No siege and no landing were needed, because the buildings were already inside the cities.',
      what: 'On 7 August 1998 those lorries arrived. One detonated at the embassy in Nairobi. Minutes afterwards another detonated at the embassy in Dar es Salaam. The interval was minutes. Residents and staff in both capitals were caught by blasts aimed at the American compounds. The operation was two bombs in two countries on one morning, and neither city was occupied afterwards.',
      consequence: 'The political answer came later in the same month. On 20 August President Bill Clinton ordered a military strike in return. The result attached to 7 August is the ruin of the two embassies and the deaths in Nairobi and in Dar es Salaam. Those were bombs in two capitals on one morning. No army stayed behind to hold either city after the blasts.',
    },
  },
  sources: [
    { url: 'https://www.history.com/this-day-in-history/august-7/u-s-embassies-in-east-africa-bombed', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/1998_United_States_embassy_bombings', publisher: 'Wikipedia' },
  ],
};

export const mullaitivu2009: EraEvent = {
  id: 'mullaitivu_2009',
  date: '2009-01-25',
  precision: 'day',
  title: 'Sri Lankan troops take Mullaitivu',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Sri Lanka'],
  figures: [],
  note: 'Wikipedia dates the entry into Kilinochchi to 2 January 2009 and says that on 25 January troops entered Mullaittivu and, after several hours, captured the last Tamil Tiger stronghold. The BBC page of 2 January 2009 says the military seized Kilinochchi, which it calls the rebels’ de facto capital, and that President Mahinda Rajapaksa announced it. The BBC page of 3 January says troops were moving towards Mullaitivu. The BBC page of 25 January says troops had captured Mullaitivu and spells the army chief Sarath Fonsek. Wikipedia’s prose does not give that officer the announcement, so no life is added. Elephant Pass is on the Wikipedia page only. Rajapaksa’s May declaration of victory is a later day, so he is not given a life for the January announcement.',
  mapNote: 'Kilinochchi, which the army entered on 2 January 2009, and Mullaitivu, which it captured on 25 January.',
  story: {
    cause: 'Tamil Tiger rebels still held towns in the north of Sri Lanka.',
    what: 'On 2 January 2009 the army entered Kilinochchi.',
    consequence: 'On 25 January the same army captured Mullaitivu.',
  },
  levels: {
    primary: {
      cause: 'Months of pressure in the north had brought government soldiers up to towns the Tamil Tigers still treated as their own.',
      what: 'Those soldiers went into Kilinochchi on 2 January 2009, and on 25 January they took Mullaitivu on the north-east coast.',
      consequence: 'The fighters no longer held either place, and the coastal town had been the last large one of that kind still theirs.',
    },
    secondary: {
      cause: 'By the opening of 2009 the northern campaign had already been running for months. Government columns were closing on the last towns the Tamil Tigers still administered, and Kilinochchi was the inland seat of that administration. An offensive that never reached the seat, or the coast that lay beyond it, would have left the fighters both a capital and a harbour.',
      what: 'The inland town fell first. On 2 January 2009 government troops entered Kilinochchi, meeting little organised resistance because the defenders had already pulled back. They then moved on. On 25 January the columns crossed into Mullaitivu, fought for several hours, and took the coastal town the rebels had been holding as their last large stronghold.',
      consequence: 'After that January day the rebels did not keep either town. Kilinochchi was no longer a seat they administered, and Mullaitivu was no longer a coastal base in their hands. The offensive had reached the two places it had been pressing towards, and the fighters who withdrew did not return to hold them.',
    },
    university: {
      cause: 'Nothing in a single morning explains why government troops were at the gates of these towns. The northern war had been grinding forward through the previous year, and the Tamil Tigers had spent that time holding a shrinking patch of ground they governed as if it were a state. Kilinochchi, inland, was the town they had made the centre of that claim. Mullaitivu, on the north-east shore, was the coastal place still tied to it. The January blows belong to that longer push, not to a raid invented on the day the first street was entered.',
      what: 'The first of the two towns was entered on 2 January 2009. Government soldiers came into Kilinochchi from more than one side. The defenders did not stand in strength inside the streets; they had slipped away, and the troops found the place thinly held. The advance did not stop there. On 25 January the same force crossed a lagoon and went into Mullaitivu. Hours of fighting followed, and at the end of those hours the military held the coastal town.',
      consequence: 'Possession of the two towns changed what the rebels could still call their own in the north. The inland seat was gone on 2 January, and the last large coastal stronghold was gone on 25 January. Withdrawal did not put either place back in their hands. What remained of the war was no longer a fight for these two towns. The January captures are the fact the month leaves standing: Kilinochchi entered, then Mullaitivu taken.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/2008%E2%80%932009_SLA_Northern_offensive', publisher: 'Wikipedia' },
    { url: 'https://news.bbc.co.uk/2/hi/south_asia/7807908.stm', publisher: 'BBC' },
    { url: 'https://news.bbc.co.uk/2/hi/south_asia/7809239.stm', publisher: 'BBC' },
    { url: 'https://news.bbc.co.uk/2/hi/south_asia/7849684.stm', publisher: 'BBC' },
  ],
};

export const lamSon1971: EraEvent = {
  id: 'lam_son_1971',
  date: '1971-02-08',
  precision: 'day',
  title: 'South Vietnamese troops enter Laos',
  kind: 'invasion',
  fronts: ['asia'],
  countries: ['South Vietnam', 'Laos', 'North Vietnam'],
  figures: ['hoang_xuan_lam'],
  note: 'HistoryNet dates the crossing into Laos to 8 February 1971 and says Lieutenant General Hoang Xuan Lam led the South Vietnamese force whose objective was Tchepone. It says a helicopter lift left Khe Sanh and that the force took Tchepone, with the assault on the town beginning on 7 March. Wikipedia dates the incursion to 8 February, names Lieutenant General Hoàng Xuân Lãm as the officer who was to command it, and says that on 6 March helicopters lifted battalions from Khe Sanh to Tchepone, after which the regiment entered the town. The day in March is not the same numeral, so the card keeps March. Nominatim returned no row for Tchepone, and the qualified query Tchepone, Laos was empty. The only Khe Sanh row, including Khe Sanh, Vietnam, was a suburb commune, not a town, so no coordinate is copied.',
  mapNote: 'Laos, which South Vietnamese troops entered on 8 February 1971, with Tchepone the town the operation was sent to take.',
  story: {
    cause: 'North Vietnamese supplies moved through Laos on the Ho Chi Minh Trail.',
    what: 'On 8 February 1971 South Vietnamese troops crossed into Laos.',
    consequence: 'In March they entered Tchepone after flying from Khe Sanh.',
  },
  levels: {
    primary: {
      cause: 'Saigon and Washington wanted to strike the supply road that ran through eastern Laos towards the fighting farther south.',
      what: 'On 8 February 1971 a South Vietnamese column crossed the Laotian border, and in March men flown from Khe Sanh went into Tchepone.',
      consequence: 'The town named as the operation’s objective had been entered, and the February crossing was what opened the campaign.',
    },
    secondary: {
      cause: 'The war in Vietnam was being supplied along roads that ran through eastern Laos, a network known as the Ho Chi Minh Trail. South Vietnamese commanders, with American aircraft in support, chose the dry season of 1971 to strike that network rather than leave the traffic untouched. Tchepone was the town they named as the point where the blow should fall.',
      what: 'The crossing came on 8 February 1971, when a South Vietnamese armoured column went west into Laos along Route 9. The push did not finish on that day. In March helicopters carried battalions from Khe Sanh, and those soldiers then went into Tchepone itself. The general named at the head of the corps was Hoàng Xuân Lãm.',
      consequence: 'Tchepone, the town the operation had been built to reach, was entered in March. The February border crossing had opened the campaign, and the later flight from Khe Sanh put soldiers inside the objective. The supply road through Laos had been struck at the place the plan had named.',
    },
    university: {
      cause: 'A campaign inside Laos in 1971 is unintelligible without the road that fed the war farther south. North Vietnamese supplies moved along the Ho Chi Minh Trail through the eastern part of that country, and South Vietnamese leaders judged that a dry-season blow could damage the traffic. American helicopters were to help, but the ground column that crossed the frontier was South Vietnamese. Tchepone, a small town on the routes, was the place the plan treated as the objective. The cause is that supply road, and the decision to hit it on the Laotian side of the border.',
      what: 'Daylight on 8 February 1971 found a South Vietnamese armoured and infantry force moving west into Laos along Route 9. Hoàng Xuân Lãm was the lieutenant general in command of the corps that carried the operation. The column’s first days did not put it inside the objective town. In March the effort changed shape: helicopters lifted battalions from the base at Khe Sanh, and the soldiers who landed then entered Tchepone. The February crossing and the March entry are one operation, told in that order.',
      consequence: 'The town the plan had named was entered, which is the result the March flights produced. Soldiers who had left Khe Sanh by helicopter were inside Tchepone, and the February march across the border was the opening that made the later move possible. The trail through eastern Laos had been the reason for the whole effort. What the dates hold is a crossing on 8 February and an entry into Tchepone in March, under the general who commanded the corps.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Operation_Lam_Son_719', publisher: 'Wikipedia' },
    { url: 'https://historynet.com/south-vietnam-invades-laos-1971/', publisher: 'HistoryNet' },
  ],
};

export const hoangXuanLam: EraFigure = {
  id: 'hoang_xuan_lam',
  name: 'Hoàng Xuân Lãm',
  role: 'commander',
  country: 'South Vietnam',
  allegiance: 'South Vietnam',
  note: 'HistoryNet calls him Lieutenant General Hoang Xuan Lam, the ARVN I Corps commander who led the force sent to seize ground west and south of Tchepone. Wikipedia spells him Hoàng Xuân Lãm and says he was to command the operation, and that the column later waited on orders from General Lãm. The life keeps the command, the 8 February crossing, and the March entry into Tchepone. It does not use a troop total.',
  bio: {
    primary: 'Hoàng Xuân Lãm commanded the South Vietnamese corps that entered Laos on 8 February 1971 and later reached Tchepone.',
    secondary: 'Lãm was the lieutenant general at the head of the South Vietnamese corps sent into Laos. On 8 February 1971 that corps crossed the border along Route 9. In March, soldiers of the same operation were flown from Khe Sanh and entered Tchepone. His part is command of the force that opened the crossing and of the later entry into the town.',
    university: 'The name attached to this operation is the corps commander, not a president speaking from a capital. Hoàng Xuân Lãm was the lieutenant general who commanded the South Vietnamese force in Lam Son 719. On 8 February 1971 the column he commanded crossed into Laos. The objective town was not entered that day. In March, battalions flown from Khe Sanh went into Tchepone, still under the operation he commanded. His life here is that command: the general whose corps crossed the border in February and whose soldiers entered Tchepone in March.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Operation_Lam_Son_719', publisher: 'Wikipedia' },
    { url: 'https://historynet.com/south-vietnam-invades-laos-1971/', publisher: 'HistoryNet' },
  ],
};

export const marawi2017: EraEvent = {
  id: 'marawi_2017',
  date: '2017-05-23',
  precision: 'day',
  title: 'Fighting breaks out in Marawi',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Philippines'],
  figures: ['isnilon_hapilon', 'rodrigo_duterte'],
  note: 'Wikipedia says the fighting in Marawi started on 23 May 2017 during an attempt to capture Isnilon Hapilon, and that Rodrigo Duterte declared martial law in Mindanao at 10:00 that evening. The hour is not on the Al Jazeera page, which says that on 23 May government forces clashed with Abu Sayyaf and Maute fighters after trying to arrest Hapilon, and that Duterte declared martial law across Mindanao that evening. A death toll above one thousand, a beheading, and a claim that the city was declared a caliphate are on the Al Jazeera page and are not used above. Hapilon’s death in October is a later day, so the life stops at the opening of the battle.',
  mapNote: 'Marawi, the Philippine city where fighting began on 23 May 2017 after troops tried to arrest Isnilon Hapilon.',
  story: {
    cause: 'Troops went into Marawi to arrest a militant leader.',
    what: 'On 23 May 2017 fighting then broke out in the city.',
    consequence: 'Militants held parts of Marawi, and martial law followed.',
  },
  levels: {
    primary: {
      cause: 'Government soldiers had entered the southern Philippine city to seize Isnilon Hapilon of Abu Sayyaf.',
      what: 'On 23 May 2017 the attempt became a battle, and armed men took hold of streets and buildings in Marawi.',
      consequence: 'That evening the president placed Mindanao under martial law, and the city stayed a battlefield.',
    },
    secondary: {
      cause: 'Marawi is a Muslim city on Mindanao, and the government had word that a wanted militant leader was there. Isnilon Hapilon, tied to Abu Sayyaf, was the man the soldiers meant to arrest. A raid of that kind, inside a city already known as a militant stronghold, was the step that put troops in the streets before any wider fight had been declared.',
      what: 'The date is 23 May 2017. Government forces clashed in Marawi with fighters of Abu Sayyaf and of the Maute group after the attempt to take Hapilon failed to end quietly. Armed men then occupied buildings and stretches of the city, including a hospital and a jail. What began as an arrest became a battle for parts of Marawi itself.',
      consequence: 'The city did not return to ordinary life that day. Militants remained in possession of streets and buildings they had seized. On the evening of the attacks the president, Rodrigo Duterte, declared martial law across Mindanao. The battle that opened on 23 May was still the condition of Marawi when that declaration was made.',
    },
    university: {
      cause: 'The clash did not begin as an invasion from outside the island. It began as a search inside one city. Philippine troops went into Marawi, on Mindanao, because they believed Isnilon Hapilon, a leader of Abu Sayyaf, was there to be arrested. The Maute group, another armed faction that had pledged itself to the same militant banner, was already rooted in that province. Sending soldiers to seize one man inside a city of that kind carried the risk that his companions would fight. That risk is the cause of the day.',
      what: 'On 23 May 2017 the arrest attempt became a firefight. Hapilon’s companions and Maute fighters met the troops inside Marawi, and the quiet seizure the soldiers had planned did not happen. Armed men occupied a hospital, a jail, and other buildings, and they held stretches of the city. The calendar day is that May date. The deed is the change from a raid into a battle fought in the streets of Marawi, with Hapilon the man the raid had been meant to take.',
      consequence: 'By evening the fight had a political answer as well as a military one. Rodrigo Duterte, the president, declared martial law over the whole of Mindanao. Marawi itself was not cleared. Militants still held parts of the city they had occupied during the day, and the battle that started with the failed arrest continued. The result of 23 May is a city partly in militant hands, and an island placed under martial law because of that fight.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marawi', publisher: 'Wikipedia' },
    { url: 'https://www.aljazeera.com/features/2017/10/29/what-happened-in-marawi', publisher: 'Al Jazeera' },
  ],
};

export const isnilonHapilon: EraFigure = {
  id: 'isnilon_hapilon',
  name: 'Isnilon Hapilon',
  role: 'commander',
  country: 'Philippines',
  allegiance: 'Abu Sayyaf',
  note: 'Wikipedia calls him the leader of the Islamic State’s Abu Sayyaf affiliate and says the clashes began during an offensive in Marawi to capture him. Al Jazeera calls him the top ISIL leader whose attempted arrest triggered the siege on 23 May 2017. The life keeps that attempt and the battle it opened. His death in October is a later day and is not part of the life.',
  bio: {
    primary: 'Isnilon Hapilon was the Abu Sayyaf leader troops tried to arrest in Marawi on 23 May 2017, and the attempt opened a battle.',
    secondary: 'Hapilon was the militant leader the government went into Marawi to seize. On 23 May 2017 the arrest did not end quietly. Fighters with him and with the Maute group met the troops, and parts of the city were occupied. His part in the day is the man whose capture was attempted, and the battle that began when that capture failed.',
    university: 'Hapilon’s act on 23 May 2017 is the presence that drew the raid, and the fighting that followed when the raid failed. He was a leader of Abu Sayyaf, and Philippine troops entered Marawi to arrest him. The arrest became a battle. Armed companions held buildings in the city after the troops failed to take him quietly. The life is that day: the leader the soldiers had come for, and the street fight that opened because they did not take him. A later death in October is not this act.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marawi', publisher: 'Wikipedia' },
    { url: 'https://www.aljazeera.com/features/2017/10/29/what-happened-in-marawi', publisher: 'Al Jazeera' },
  ],
};

export const rodrigoDuterte: EraFigure = {
  id: 'rodrigo_duterte',
  name: 'Rodrigo Duterte',
  role: 'president',
  country: 'Philippines',
  allegiance: 'Philippines',
  note: 'Wikipedia says that following the clash he declared martial law in Mindanao at 10:00 in the evening of 23 May 2017. Al Jazeera says that on the evening of the attacks he declared martial law across Mindanao. The hour is not shared, so the life keeps the evening and the island. A prediction that the battle would end within weeks is on the Al Jazeera page only.',
  bio: {
    primary: 'On the evening of 23 May 2017 Rodrigo Duterte declared martial law on Mindanao after fighting had broken out in Marawi.',
    secondary: 'Duterte was the president who answered the Marawi clash with martial law. The fighting had opened that day, 23 May 2017, when an attempt to arrest a militant leader turned into a battle in the city. That evening he declared martial law across Mindanao. The life is the declaration, made while militants still held parts of Marawi.',
    university: 'Duterte’s act on 23 May 2017 is a presidential order, not a command of a platoon in a street. He was president of the Philippines when troops in Marawi failed to arrest Isnilon Hapilon and the city became a battlefield. On the evening of that day he declared martial law over Mindanao, the island on which Marawi stands. The declaration did not clear the city. It placed the island under military rule while the battle that had started in the morning was still going on. The life is that evening order, tied to the fight in Marawi.',
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Marawi', publisher: 'Wikipedia' },
    { url: 'https://www.aljazeera.com/features/2017/10/29/what-happened-in-marawi', publisher: 'Al Jazeera' },
  ],
};

export const halabja1988: EraEvent = {
  id: 'halabja_1988',
  date: '1988-03-16',
  precision: 'day',
  title: 'Iraq gases Halabja',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Iraq'],
  figures: ['ali_hassan_al_majid'],
  note: 'Wikipedia says the city had been captured by Iran two days before the attack, and that Ali Hassan al-Majid led the Anfal campaign during which the gas was used. The BBC anniversary page says Kurdish rebels had taken the town and calls al-Majid directly responsible. The On This Day page says Iranian forces had occupied Halabja. Who held the town, and whether he led the campaign or was directly responsible, are not collapsed into one verb above. Wikipedia’s prose says thousands were killed. The anniversary page says an estimated 5,000. That numeral is not used above. Saddam Hussein already has a life.',
  mapNote: 'Halabja, the Kurdish town in northern Iraq where Iraqi aircraft dropped poison gas on 16 March 1988.',
  story: {
    cause: 'The Iran–Iraq war had reached the Kurdish town of Halabja.',
    what: 'On 16 March 1988 Iraqi aircraft gassed the town.',
    consequence: 'Thousands of people in the town were killed.',
  },
  levels: {
    primary: {
      cause: 'Halabja, a Kurdish town near the Iranian border, had passed out of Baghdad’s hold during the war with Iran.',
      what: 'On 16 March 1988 Iraqi aircraft dropped poison gas on Halabja and on the people still in its streets.',
      consequence: 'Thousands of people in the town were killed by that gas, and the raid did not make Halabja quiet.',
    },
    secondary: {
      cause: 'March 1988 brought the long contest between Iraq and Iran to a Kurdish municipality beside the frontier. The place was no longer a district Baghdad administered in peace. Kurdish opponents of the government were inside it, and men from the Iranian army had entered too. Poison, released from aeroplanes, was the reply Iraq chose.',
      what: 'The raid came on 16 March 1988. Iraqi aeroplanes crossed Halabja and let chemical bombs fall on the houses and the roads. Mustard gas and nerve agents were among the chemicals used in the strike. Civilians who had stayed indoors met the cloud with no shelter that could keep it out.',
      consequence: 'Deaths in the municipality ran into the thousands. The gas did not hand the streets back as a settled garrison. People who lived through the cloud were left injured, and Halabja remained the place of a chemical assault rather than of a rifle fight alone.',
    },
    university: {
      cause: 'Nothing about a single afternoon explains why bombs of gas fell on this particular municipality. Iraq and Iran had been at war for years, and the front had worked its way to a Kurdish community close to the frontier. Local fighters hostile to the government in Baghdad were there. So were troops who had come across from Iran. The town’s change of hands is the grievance. Chemical weapons were the instrument chosen once that grievance was in place.',
      what: 'Sixteen March 1988 is the day the instrument was used. Aircraft sent by Iraq passed over the municipality and released chemical munitions onto it. Ordinary rockets and shells had already hit the place before the gas came down. People in the lanes and inside rooms were the ones the cloud reached. The deed is that aerial chemical strike, dated to that March day, and aimed at Halabja itself.',
      consequence: 'Thousands of people died in Halabja from the gas that fell on them. The raid did not put a calm administration back into the streets, and the wider war continued after the aircraft had gone. What that March day leaves is a Kurdish community struck by poison, and the deaths the cloud caused there. Later arguments about a courtroom do not change the day of the bombing or the town that received it.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Halabja_massacre', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-21814734', publisher: 'BBC' },
    {
      url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/march/16/newsid_4304000/4304853.stm',
      publisher: 'BBC',
    },
  ],
};

export const aliHassanAlMajid: EraFigure = {
  id: 'ali_hassan_al_majid',
  name: 'Ali Hassan al-Majid',
  role: 'commander',
  country: 'Iraq',
  allegiance: 'Iraq',
  note: 'Wikipedia says the attack was carried out during the Anfal campaign, which Ali Hassan al-Majid led. The BBC anniversary page calls him directly responsible and says the attack was part of Anfal. The life uses the shared naming. It does not use the verb led, the hanging, or the nickname Chemical Ali.',
  bio: {
    primary: 'Ali Hassan al-Majid is the Iraqi officer named with the chemical attack on Halabja on 16 March 1988.',
    secondary:
      'Al-Majid was an Iraqi military officer named with the Anfal campaign against Kurdish communities. The poison dropped on Halabja on 16 March 1988 belonged to that campaign. His name is the one set beside the atrocity, as the officer the campaign is identified with. The life stops at that March day in Halabja. It does not follow a later courtroom.',
    university:
      'The officer the Halabja record will bear is Ali Hassan al-Majid. The gas attack of 16 March 1988 is placed inside the Anfal campaign, and he is the soldier named for that campaign. The life is his connection to the poisoning of the town. A nickname used in later years, and any trial after the war, sit outside the day the aircraft came. What remains is the man identified with the effort that included Halabja.',
  },
  sources: halabja1988.sources,
};

export const knin1995: EraEvent = {
  id: 'knin_1995',
  date: '1995-08-05',
  precision: 'day',
  title: 'Croatian troops capture Knin',
  kind: 'battle',
  fronts: ['balkans'],
  countries: ['Croatia'],
  figures: [],
  note: 'Wikipedia dates the capture of Knin to 5 August 1995, calls the offensive Operation Storm, and says it was declared complete on the evening of 7 August. The Washington Post, filed from Zagreb on 5 August 1995, says Croatian army troops captured Knin that day. The Clinton Library finding aid says the capital fell on 5 August and that the operation ran from 4 to 7 August. Wikipedia and the Clinton Library both place the capture of Bosansko Grahovo just before that fall of Knin. The Post does not name Bosansko Grahovo. A flag on the citadel is in the Post and is not in Wikipedia’s capture sentence, so it is not used above. Ante Gotovina is named as a commander on the Wikipedia page. The Post does not give him the capture, so no life is added. Refugee counts are not the same.',
  mapNote: 'Knin, the Croatian town that the army captured on 5 August 1995, taking it from a breakaway Serb state.',
  story: {
    cause: 'Rebel forces had kept a separate polity seated at Knin.',
    what: 'Croatia’s army took that seat on 5 August 1995.',
    consequence: 'The polity no longer possessed its old seat.',
  },
  levels: {
    primary: {
      cause: 'Serb rebels had made Knin the capital of a breakaway state they held inside Croatia.',
      what: 'On 5 August 1995 Croatian army troops captured Knin in Operation Storm.',
      consequence: 'The town was no longer a rebel capital, and Croatian soldiers stood in Knin.',
    },
    secondary: {
      cause: 'After Yugoslavia broke apart, Serb fighters carved a republic out of Croatian land and seated it at Knin. That inland town was the place the breakaway administration treated as its centre. Zagreb’s army spent the summer of 1995 preparing to take the centre back rather than leave the republic in possession of its seat.',
      what: 'Operation Storm opened at the beginning of August. On 5 August 1995 Croatian soldiers captured Knin, the stronghold the rebels had used as their capital. The stroke was a ground assault on that town, carried out by the national army, not a negotiation conducted from the Croatian capital.',
      consequence: 'Once the soldiers held Knin, the breakaway state had lost the town it had used as a capital. Croatian forces were in possession of it. The wider operation ran on until 7 August, but the loss of Knin on the fifth is the change this date records.',
    },
    university: {
      cause: 'The quarrel was territorial and already years old when the August offensive began. A Serb polity had been standing on ground Zagreb called Croatian, and its leaders had put their seat at Knin, in the Krajina. Leaving that seat untouched would have left the polity its capital and a claim that the split could last. The offensive was the decision to strike the seat with the national army rather than wait on talks.',
      what: 'The offensive is called Operation Storm, and the town that mattered most fell on 5 August 1995. Croatian troops took Knin that day, after the move had begun at the start of August. They were regular soldiers, and the place they entered was the rebel capital. What the day contains is that capture, accomplished on the ground, inside a campaign that the commanders measured in days rather than in a season of siege.',
      consequence: 'Possession of Knin passed to Croatia on that August day. The polity which had called the town its capital did not keep the seat. Fighting attached to the same offensive continued until 7 August, yet the capital itself had already changed hands. The result dated to 5 August is the fall of Knin, and the end of its use as the centre of the breakaway state.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Operation_Storm', publisher: 'Wikipedia' },
    {
      url: 'https://www.washingtonpost.com/archive/politics/1995/08/06/croatia-reclaims-rebel-stronghold/cf0890e1-5f91-4cc1-9124-837f1767bb60/',
      publisher: 'Washington Post',
    },
    {
      url: 'https://www.clintonlibrary.gov/research/archives/finding-aids/operation-storm',
      publisher: 'Clinton Library',
    },
  ],
};

export const mosul2017: EraEvent = {
  id: 'mosul_2017',
  date: '2017-07-10',
  precision: 'day',
  title: 'Iraq declares victory in Mosul',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['Iraq'],
  figures: ['haider_al_abadi'],
  note: 'Wikipedia says an official declaration of victory was proclaimed on 10 July 2017, and that heavy clashes continued in the Old City afterwards. The BBC report of that day says Haider al-Abadi formally declared victory, and that clashes were still reported in a small part of the Old City. The later continuation is not given the same length on the BBC page, so the card keeps the declaration and the pocket reported that day. Wikipedia writes ISIL as well as Islamic State. The BBC writes Islamic State. East Mosul and the Old City are districts of the one city, so no second town is drawn.',
  mapNote: 'Mosul, the Iraqi city where the prime minister declared victory over the Islamic State on 10 July 2017.',
  story: {
    cause: 'The Islamic State had held Mosul since June 2014.',
    what: 'Iraqi forces spent months fighting to retake the city.',
    consequence: 'On 10 July 2017 the prime minister declared victory.',
  },
  levels: {
    primary: {
      cause: 'The Islamic State had seized Mosul in June 2014 and still ruled the city when Iraq opened a campaign to recover it.',
      what: 'On 10 July 2017 Iraq’s prime minister declared victory in Mosul after months of fighting in the streets.',
      consequence: 'He announced the collapse of that hold, while clashes were still reported in a pocket of the Old City.',
    },
    secondary: {
      cause: 'Mosul, Iraq’s second city, had been in the hands of the Islamic State since the summer of 2014. A government offensive to recover it began in October 2016, with Kurdish fighters and a foreign air coalition beside the army. The city the militants had used when they proclaimed their realm was the prize the offensive was built to take.',
      what: 'The fighting ran through the winter and the spring, east of the river first and then in the older lanes to the west. On 10 July 2017 the prime minister, Haider al-Abadi, stood in Mosul and declared the group beaten there. The words were a formal announcement of victory, made in the city itself.',
      consequence: 'Control of Mosul was what the announcement claimed. A last knot of militants was still being reported in the Old City that same day, so the speech was not a promise that every alley was already empty. The Islamic State’s rule of the city, as a capital it had advertised, was the thing the day was meant to close.',
    },
    university: {
      cause: 'Recovering Mosul mattered because of what the group had made of it. In June 2014 the Islamic State had taken Iraq’s second city, and from its Great Mosque a leader had announced a realm. By the autumn of 2016 Baghdad was ready to send a large force against that claim, with Kurdish units on the approaches and coalition aircraft overhead. The reason for the battle was the city the militants still held.',
      what: 'Combat inside Mosul lasted many months and moved from the eastern districts to the older western lanes. Special units entered the city in November 2016, and the eastern half was reported clear the following January. The political end of that sequence is 10 July 2017, when Prime Minister Haider al-Abadi proclaimed victory on the spot. He described the defeat of the state the militants had announced from Mosul.',
      consequence: 'The proclamation did not pretend the rubble held no one. Reports the same day still placed fighters in a short stretch of the Old City, and clearing explosives remained to be done. What changed on 10 July was the public claim: Iraq’s government said the Islamic State no longer possessed Mosul. The long urban battle had a declared finish, even while the last rooms were not all silent.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Mosul_(2016%E2%80%932017)', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-37702442', publisher: 'BBC' },
    { url: 'https://www.bbc.com/news/world-middle-east-40558836', publisher: 'BBC' },
  ],
};

export const haiderAlAbadi: EraFigure = {
  id: 'haider_al_abadi',
  name: 'Haider al-Abadi',
  role: 'prime minister',
  country: 'Iraq',
  allegiance: 'Iraq',
  note: 'Wikipedia’s 10 July sentence says the Iraqi prime minister announced the victory, and the same page names Haider al-Abadi as that prime minister. The BBC names him in the sentence that dates the declaration to 10 July. The life is the declaration.',
  bio: {
    primary: 'On 10 July 2017 Haider al-Abadi, Iraq’s prime minister, declared victory over the Islamic State in Mosul.',
    secondary:
      'Haider al-Abadi was the prime minister who closed the battle for Mosul with a public declaration. On 10 July 2017 he announced victory over the Islamic State in the city his forces had been fighting to recover since the previous autumn. The life is that announcement, made in Mosul, not a history of the whole campaign or of the air coalition that flew above it.',
    university:
      'Abadi’s act on 10 July 2017 was to proclaim that the battle for Mosul had been won. He was Iraq’s prime minister, and he delivered the declaration in the city, after months in which government troops had pushed the Islamic State back through its streets. The words announced the collapse of the militants’ hold. They did not erase a last reported pocket in the Old City. The life is the man who made the proclamation, and the city in which he made it.',
  },
  sources: mosul2017.sources,
};

export const soleimani2020: EraEvent = {
  id: 'soleimani_2020',
  date: '2020-01-03',
  precision: 'day',
  title: 'A US strike kills Qasem Soleimani',
  kind: 'battle',
  fronts: ['asia'],
  countries: ['United States', 'Iran', 'Iraq'],
  figures: ['qasem_soleimani', 'donald_trump'],
  note: 'Wikipedia calls him an Iranian major general and commander of the Quds Force, and dates the drone strike to 3 January 2020 near Baghdad International Airport, ordered by President Donald Trump. The BBC, dated 3 January 2020, says he was head of the Quds Force and was killed at Baghdad airport early that Friday in a strike ordered by the same president. Abu Mahdi al-Muhandis is named among the dead on both pages, but the counts of the dead are not the same, so no figure is used and no life is added for him.',
  mapNote: 'Baghdad, where a United States drone strike killed Qasem Soleimani at the airport on 3 January 2020.',
  story: {
    cause: 'Soleimani commanded Iran’s Quds Force outside the country.',
    what: 'A US drone killed him at Baghdad airport on 3 January 2020.',
    consequence: 'Iran lost the general who had led that force.',
  },
  levels: {
    primary: {
      cause: 'Qasem Soleimani was an Iranian major general who directed the Quds Force and its operations across the Middle East.',
      what: 'On 3 January 2020 President Donald Trump ordered an American strike that killed him near Baghdad International Airport.',
      consequence: 'With Soleimani dead, the Quds Force no longer had the commander who had directed it.',
    },
    secondary: {
      cause: 'The killing belongs to a post he already held and to a clash in the Iraqi capital a few days earlier. Soleimani ran the Quds Force, the formation through which Tehran managed fighters and partners beyond Iran. Protesters had just assaulted the United States embassy in Baghdad. American officials said he had approved that assault and was arranging further attacks on diplomats and troops.',
      what: 'The calendar day is 3 January 2020. A drone sent by the United States hit him as he left Baghdad airport, early in the morning. Donald Trump, the president, had given the order. The weapon was an air strike, and the place was the airport of the Iraqi capital, not a battlefield inland. The man the strike was built to reach was Soleimani.',
      consequence: 'The general who had led the Quds Force was dead on the airport road. Iran no longer had that officer to direct its wars beyond the frontier. The presidency in Washington had ordered the blow, and the body was in Iraq. No successor was named in the same hour. The morning’s change was the loss of Soleimani, not a treaty and not a captured city.',
    },
    university: {
      cause: 'Nothing in a single dawn explains the aircraft over Baghdad. Soleimani was a major general of Iran and the head of the Quds Force, the Revolutionary Guards’ arm for work beyond the frontier. In the days before he died, armed protesters attacked the United States embassy in the Iraqi capital. Officials in Washington said he had approved that attack and was preparing more against American diplomats and soldiers. The embassy fight, and the command he held, are why a president moved from argument to a killing.',
      what: 'On 3 January 2020 the order became a drone strike. President Donald Trump sent it, and the weapon found Soleimani near Baghdad International Airport while he was at the airport. The United States called the act a defensive blow against a man it said was planning further attacks. Iran received it as the killing of the general who had run the Quds Force. The hour was early. The ground was the airport road, inside Iraq, and the person dead at the centre of the report was Soleimani.',
      consequence: 'The Quds Force did not keep its commander. Soleimani’s death removed the officer who had personified Iran’s expeditions in the region, and it did so by an American weapon ordered from the presidency. Later argument about how firm the warning of another attack had been does not restore him. No ceasefire and no exchange of prisoners belongs to that morning. The result of 3 January 2020 is that the general was dead, and that the president of the United States had ordered the strike that killed him.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Assassination_of_Qasem_Soleimani',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.bbc.com/news/world-middle-east-50979463',
      publisher: 'BBC',
    },
  ],
};

export const qasemSoleimani: EraFigure = {
  id: 'qasem_soleimani',
  name: 'Qasem Soleimani',
  role: 'general',
  country: 'Iran',
  allegiance: 'Iran',
  note: 'Both pages say he commanded the Quds Force and was killed at Baghdad airport on 3 January 2020 by a United States strike ordered by President Donald Trump. The BBC calls him head of that force. Wikipedia calls him its commander and an Iranian major general. The life is that command and that death.',
  bio: {
    primary: 'Qasem Soleimani commanded Iran’s Quds Force until a United States drone strike killed him at Baghdad airport on 3 January 2020.',
    secondary: 'Qasem Soleimani was the Iranian general who led the Quds Force, the formation that carried Tehran’s military work beyond Iran. On 3 January 2020 a drone strike ordered by the American president killed him at Baghdad airport. Officials in Washington said he had approved an attack on their embassy there. The biography of that morning is the commander who died, not a history of every earlier campaign he had run.',
    university: 'Soleimani’s part in the Baghdad morning is the command he held and the death that closed it. He was an Iranian major general, head of the Quds Force in the Revolutionary Guards, and the officer through whom Iran conducted operations outside its borders. On 3 January 2020 a United States drone, ordered by President Donald Trump, killed him near Baghdad International Airport. American officials had said he approved the assault on their embassy in the Iraqi capital and was preparing further attacks. The life dated to that day is the general who led the Quds Force, and who died at the airport because the president had ordered the strike.',
  },
  sources: soleimani2020.sources,
};

export const donaldTrump: EraFigure = {
  id: 'donald_trump',
  name: 'Donald Trump',
  role: 'president',
  country: 'United States',
  allegiance: 'United States',
  note: 'Both pages say that on 3 January 2020 he ordered the strike that killed Qasem Soleimani at Baghdad airport. The life is that order. A remark that the general was responsible for the deaths of millions of people is on the BBC page only and is not used.',
  bio: {
    primary: 'On 3 January 2020 Donald Trump, president of the United States, ordered the drone strike that killed Qasem Soleimani at Baghdad airport.',
    secondary: 'Donald Trump was the American president who gave the order for the January killing. On 3 January 2020 he directed the armed forces to strike Qasem Soleimani, the Iranian general who commanded the Quds Force, as that general left Baghdad airport. Officials presented the blow as protection for American personnel after the embassy in the Iraqi capital had been attacked, and they said Soleimani had approved that attack. The act that belongs to Trump on this date is the order.',
    university: 'Trump’s part in the killing at Baghdad is the presidential order, not a plan he drew on the airport road. He was president of the United States, and on 3 January 2020 he directed a drone strike against Qasem Soleimani, commander of Iran’s Quds Force, near the airport of the Iraqi capital. The justification offered in Washington was that the general had approved an assault on the American embassy in Baghdad and was preparing further attacks on diplomats and soldiers. Whatever later argument surrounded the evidence, the act dated to that morning is the order itself. Soleimani died because the president had authorised the strike.',
  },
  sources: soleimani2020.sources,
};

export const madrid2004: EraEvent = {
  id: 'madrid_2004',
  date: '2004-03-11',
  precision: 'day',
  title: 'Bombs explode on Madrid trains',
  kind: 'battle',
  fronts: ['iberia'],
  countries: ['Spain'],
  figures: [],
  note: 'Wikipedia gives 193 dead and about 2,500 injured. The BBC report of the morning says at least 170 dead and 500 injured, and a later note on the same page says the final figure was 191 dead and at least 1,800 injured. Those figures are not used. The BBC report of the day blames ETA. Wikipedia attributes the bombs to radical Islamists. No commander is agreed for the morning, so no life is added. Santa Eugenia and El Pozo are named on the BBC page. The blasts were near-simultaneous, so the pin is Madrid rather than a route from station to station.',
  mapNote: 'Madrid, where bombs exploded on commuter trains during the morning rush on 11 March 2004, including at Atocha station.',
  story: {
    cause: 'Morning trains were carrying commuters into the city of Madrid.',
    what: 'On 11 March 2004 bombs exploded on those trains.',
    consequence: 'Passengers were killed, and many more were hurt.',
  },
  levels: {
    primary: {
      cause: 'Commuters filled Madrid’s trains as the morning rush carried them towards the Spanish capital.',
      what: 'On 11 March 2004 near-simultaneous bombs tore through trains in Madrid, including a train at Atocha station.',
      consequence: 'People aboard were killed and many more were injured, three days before Spain’s general election.',
    },
    secondary: {
      cause: 'The explosions belong to a weekday journey, not to a march on the capital. Madrid’s commuter trains were already busy, taking people in for the working morning. A general election stood three days ahead, so the same carriages held an electorate as well as a crowd of workers. The devices were put among those passengers. No fortress was the object. The rail network of the Spanish capital was.',
      what: '11 March 2004 is the morning. Blasts came within a few minutes of one another and ripped open trains in Madrid. Atocha station, in the centre of the city, was hit, and the attack was aimed at the commuter system rather than at one parcel in a siding. Crews then worked among the wrecked carriages while the city tried to learn how many people had been caught. It was a coordinated bombing of the rush hour.',
      consequence: 'Death and injury were immediate. Passengers who had boarded for an ordinary day were killed, and many more were wounded. The election, three days off, now followed a morning of bombs in the capital’s stations. Madrid had not been seized by an army. Its trains had been struck, and the people in them were the loss that day produced.',
    },
    university: {
      cause: 'Choosing the commuter railway made the city’s ordinary timetable into a target. On a March morning the trains that feed Madrid were full of people bound for work, and the national vote was only three days away. The public on those carriages was therefore both a workforce and an electorate. Nothing in the plan required a ministry or a barracks. The bombs were for civilians on the move, inside the Spanish capital, in the week when Spain was about to choose a government.',
      what: 'What the morning of 11 March 2004 contains is a cluster of explosions, almost together, on trains in Madrid. Atocha, the central station, was among the places struck, and other trains on the same commuter approach were struck in that same short span. There was no siege and no duel of armies. Several devices, set to go off nearly at once, turned the rush hour into a massacre of passengers. The shape of the attack is that cluster, falling on people who were only travelling to work.',
      consequence: 'The stations were left with the dead and the injured, and with a capital that had to stop and count them. The political clock did not stop being an election clock: the vote remained three days away, now shadowed by the bombs. Madrid’s commuter system had been the setting. The result is a city struck in its trains, and a poll that had to be faced after that morning of explosions.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/2004_Madrid_train_bombings',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/march/11/newsid_4273000/4273817.stm',
      publisher: 'BBC',
    },
  ],
};

export const karabakh2023: EraEvent = {
  id: 'karabakh_2023',
  date: '2023-09',
  precision: 'month',
  title: 'Azerbaijan attacks Nagorno-Karabakh',
  kind: 'invasion',
  fronts: ['black_sea'],
  countries: ['Azerbaijan', 'Armenia'],
  figures: [],
  note: 'Wikipedia dates the offensive to 19 and 20 September 2023. The BBC report dated 21 September 2023 says the military launched the operation on Tuesday. The numeral 19 is not printed on that BBC page, so the card uses September 2023. Casualty counts differ and are not used. The length of the blockade is ten months on the Wikipedia page and nine months on the BBC page, so no length is used. Ilham Aliyev already has a life for 2020. The BBC calls the regional capital Khankendi, known as Stepanakert by Armenians. Al Jazeera writes Khankendi, known to Armenians as Stepanakert. The pin is the town row for Khankendi.',
  mapNote: 'Nagorno-Karabakh, where Azerbaijan opened an offensive in September 2023 and the ethnic Armenian forces then surrendered.',
  story: {
    cause: 'Ethnic Armenian forces still held the land of Nagorno-Karabakh.',
    what: 'In September 2023 Azerbaijan launched an offensive there.',
    consequence: 'Those forces were told to surrender, and later they did.',
  },
  levels: {
    primary: {
      cause: 'Nagorno-Karabakh was recognised as part of Azerbaijan, yet ethnic Armenian authorities still held it after the war of 2020.',
      what: 'In September 2023 Azerbaijan opened a military offensive against those forces and shelled the regional capital.',
      consequence: 'Baku demanded disarmament and surrender, and the ethnic Armenian forces then agreed to surrender.',
    },
    secondary: {
      cause: 'The enclave had not been quiet. A war in 2020 had left ethnic Armenian authorities in possession, while other governments treated the land as Azerbaijan’s. A blockade had already pinched the roads in. Azerbaijan’s army was the instrument chosen to finish that separation, rather than another round of talks alone. The people in the mountains were the population the offensive would fall on.',
      what: 'September 2023 is the month the guns opened. Azerbaijan sent its forces against the ethnic Armenian hold on Nagorno-Karabakh and called the move an anti-terror operation. Shells hit the regional capital. The demand that travelled with the troops was blunt: disarm, give up, and dissolve the authority that had governed the enclave. The fighting was a short offensive, not a season-long siege.',
      consequence: 'The ethnic Armenian forces did not keep the enclave. They agreed to surrender, and a ceasefire recorded that giving up. The blockade and the guns had done what talks had not: the breakaway authority was no longer the power on the ground. What September changed was possession of Nagorno-Karabakh.',
    },
    university: {
      cause: 'The quarrel was older than the September guns. Nagorno-Karabakh was internationally Azerbaijan’s, and it was also a district ethnic Armenians had governed for themselves since the wars that followed the Soviet collapse, including the war of 2020. A blockade had cut the enclave’s ordinary link with Armenia before the new offensive began. Baku’s choice was soldiers, presented as a local operation against an authority it called illegal. The cause is that unfinished separation, and the decision to end it by force.',
      what: 'In September 2023 the Azerbaijani army attacked. The offensive ran against ethnic Armenian forces in the enclave, and the regional capital was shelled while the troops moved. Baku’s ministry told those forces to disarm and to dissolve. It was not a raid on a border post. It was an operation aimed at the whole breakaway hold, brief rather than a long campaign. The capital’s streets were part of the ground that came under fire.',
      consequence: 'Surrender followed the offensive. The ethnic Armenian forces agreed to give up, and a ceasefire put that agreement in writing. Civilians began to leave the enclave once that surrender was known. What remains is the political result: the breakaway authority surrendered after the guns of September, and the enclave was no longer in its hands. That was the close of the breakaway government in the mountains.',
    },
  },
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/2023_Azerbaijani_offensive_in_Nagorno-Karabakh',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.bbc.com/news/world-europe-66863702',
      publisher: 'BBC',
    },
    {
      url: 'https://www.bbc.com/news/world-europe-66851975',
      publisher: 'BBC',
    },
  ],
};

export const beslan2004: EraEvent = {
  id: 'beslan_2004',
  date: '2004-09-01',
  precision: 'day',
  title: 'Gunmen seize a school in Beslan',
  kind: 'siege',
  fronts: ['eastern_europe'],
  countries: ['Russia'],
  figures: [],
  note: 'Wikipedia dates the occupation of School Number One in Beslan to 1 September 2004 and says Shamil Basayev sent the hostage-takers. The BBC On This Day page dates the storming to the morning of 1 September and says it was still not clear who the hostage-takers were. A BBC timeline reports a claim, made to the New York Times, that the group was led by Basayev. Those are not the same act, so no life is added. Death counts are not the same, so none is used. Putin already has a life. The fight stayed inside Beslan, so no second town is drawn.',
  mapNote: 'Beslan, the North Ossetian town where gunmen seized a school on 1 September 2004.',
  story: {
    cause: 'A war in Chechnya was still being fought.',
    what: 'Gunmen seized a school in Beslan on 1 September 2004.',
    consequence: 'Pupils and adults were held inside the building.',
  },
  levels: {
    primary: {
      cause: 'Russia’s war in Chechnya had not ended, and armed men picked a school in the North Ossetian town of Beslan.',
      what: 'On 1 September 2004 they seized School Number One as the new school year began, and they shut people in the gym.',
      consequence: 'A siege had opened inside the school, and the captives included children who had come for the first day.',
    },
    secondary: {
      cause: 'Separatist violence in the North Caucasus had already turned to hostage raids, and the men who carried them wanted Russian soldiers pulled out of Chechnya. An assembly on the opening morning of lessons packed parents and pupils into one courtyard. That gathering, rather than a barracks or a ministry, was the place they chose to occupy. The town was Beslan.',
      what: 'Masked attackers wearing explosive belts burst into the courtyard while a welcome ceremony was finishing, and shots were fired over the crowd. Families were then driven into the gymnasium, and the building was mined against any rescue. The date of that seizure is 1 September 2004, the first morning of the school year in School Number One.',
      consequence: 'What began that morning was a captivity inside a school, not a fight for the streets of the town. Children, mothers, and teachers were the people shut in. Security forces did not finish the standoff on the opening day, and the hostages remained in the gymnasium.',
    },
    university: {
      cause: 'The Caucasus conflict had a method before this morning: take a crowd, and bargain with it. Fighters who opposed Moscow’s hold on Chechnya had already used that method in other places. A republic next door, North Ossetia, offered a school whose yard would be full because lessons were starting. The link with the Chechen war is the reason a classroom, and not a fort, became the target.',
      what: 'Wednesday 1 September 2004 is the morning the yard was taken. A party of masked men and women, some of them belted with bombs, entered School Number One in Beslan while pupils stood in lines for the year’s opening. Gunfire broke up the ceremony. The captives were pushed into the sports hall, and explosives were set so that a rush by troops would be answered with a blast. Demands were sent out. The deed of the date is that occupation.',
      consequence: 'From that hour the town had a school full of hostages and a cordon around it. The people inside were not soldiers. On the third day Russian security forces did storm the building, after blasts and shooting. What 1 September fixed is the start: a school in Beslan was seized, and a siege had begun. Families who had come only for the opening remained the captives of that morning.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Beslan_school_siege', publisher: 'Wikipedia' },
    { url: 'https://news.bbc.co.uk/onthisday/hi/dates/stories/september/3/newsid_4652000/4652213.stm', publisher: 'BBC' }
  ],
};

export const izium2022: EraEvent = {
  id: 'izium_2022',
  date: '2022-09-10',
  precision: 'day',
  title: 'Ukraine retakes Izium',
  kind: 'battle',
  fronts: ['eastern_europe'],
  countries: ['Ukraine', 'Russia'],
  figures: [],
  note: 'Wikipedia says that on 10 September 2022 Ukraine retook Izium and Kupiansk, and it dates the fall of Izium to that day. The BBC report dated 10 September 2022 says Ukrainian troops entered Kupiansk that Saturday and that Russia’s defence ministry said its troops had retreated from Izyum. The two towns are named, and the pages do not share one order of advance from one to the other, so the line stays at Izium. The BBC spells the town Izyum. Area figures are not the same and are not used. Zelenskyy’s claim of ground taken is on the BBC page. He is not given command of the entry on the Wikipedia page, so no life is added. Putin already has a life.',
  mapNote: 'Izium, the eastern Ukrainian town that Ukrainian forces retook on 10 September 2022.',
  story: {
    cause: 'Russian forces were holding the eastern town of Izium.',
    what: 'Ukraine’s soldiers retook Izium on 10 September 2022.',
    consequence: 'The town was no longer in Russian hands.',
  },
  levels: {
    primary: {
      cause: 'Russian forces held Izium, in eastern Ukraine, and Ukraine had opened a counteroffensive to take back ground in the east.',
      what: 'On 10 September 2022 Ukrainian troops retook Izium, and they were also reported in Kupiansk the same day.',
      consequence: 'Russian forces left Izium, and Ukraine held the town again after that day’s advance.',
    },
    secondary: {
      cause: 'Izium lay east of Kharkiv, and Russian troops were in possession of it when September opened. A Ukrainian counteroffensive was already under way in that part of Ukraine. The town was one of the holdings the advance was built to recover. Leaving it in Russian hands would have left a strongpoint on ground the new move was meant to clear.',
      what: 'The dated turn is 10 September 2022. Ukrainian formations took Izium back that day. The same Saturday they were reported inside Kupiansk, another town farther east. Russia’s defence ministry said its men had pulled away from Izyum so that they could regroup. The act this date carries is the loss of Izium as a Russian-held town.',
      consequence: 'Possession of Izium changed on that Saturday. The soldiers who had held it were no longer there, and Ukraine’s forces were. Moscow’s ministry admitted the withdrawal. A wider movement through nearby towns continued after that day. The result fixed to 10 September is the recovery of Izium.',
    },
    university: {
      cause: 'The September blow in the east was aimed at towns Russian forces still held. Izium was one of them, east of Kharkiv, and it was a place those forces had been using. The blow fell in the Kharkiv region, and Izium was on its path. Recovering the town was part of breaking the hold Russian forces still had in the east, a place with troops in it rather than an empty hamlet.',
      what: 'By 10 September the advance had reached Izium. Ukraine retook the town that day, and Kupiansk as well. Moscow’s ministry described a retreat from Izyum so the force could regroup, and it spoke of moving the grouping away. What the day contains is that recapture, on the ground in eastern Ukraine, of a town Russian troops had been holding. Kupiansk fell with it, on the same Saturday, and the ministry in Moscow said the men had been moved off.',
      consequence: 'After 10 September, Izium was no longer a Russian possession. The counteroffensive did not stop on that Saturday, and other settlements changed hands afterwards, but the town’s fall is the change this date records. Russian troops had left. Ukrainian forces held Izium. The eastern line no longer had that town in Moscow’s hands. Kupiansk, recovered the same day, stood with it among the places Ukraine had taken back, and the Saturday is the date of Izium’s change of possession.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/2022_Kharkiv_counteroffensive', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-europe-62860774', publisher: 'BBC' }
  ],
};

export const baghuz2019: EraEvent = {
  id: 'baghuz_2019',
  date: '2019-03-23',
  precision: 'day',
  title: 'Syrian Democratic Forces take Baghuz',
  kind: 'battle',
  fronts: ['anatolia_and_levant'],
  countries: ['Syria'],
  figures: [],
  note: 'Wikipedia says the Syrian Democratic Forces declared final victory over the Islamic State in Baghuz Fawqani on 23 March, and the article dates that day in 2019. The BBC report of 23 March 2019 says those forces were raising victory flags in Baghuz, which it calls the last stronghold, and records a declaration of territorial defeat that Saturday. A Central Command reprint names the same last ground Baghuz Faqwani. Mazloum Kobani confirms the victory on the BBC page. The Wikipedia sentence of the declaration does not name him, so no life is added. Donald Trump already has a life. Fawqani, Faqwani, and Fouqani are spellings of the upper Baghuz town.',
  mapNote: 'Al-Baghuz Fouqani, the upper Baghuz town in eastern Syria, where Kurdish-led forces declared the end of Islamic State territory on 23 March 2019.',
  story: {
    cause: 'Islamic State fighters still held a last patch of land in Syria.',
    what: 'On 23 March 2019 Kurdish-led forces declared victory at Baghuz.',
    consequence: 'The group no longer held territory in Syria.',
  },
  levels: {
    primary: {
      cause: 'By early 2019 the Islamic State’s self-proclaimed realm in Syria had shrunk to a last hold in the east of the country.',
      what: 'On 23 March 2019 the Syrian Democratic Forces declared that they had taken Baghuz and ended that territorial hold.',
      consequence: 'The declaration marked the close of Islamic State rule over land in Syria, while the group itself was not gone.',
    },
    secondary: {
      cause: 'For five years a jihadist authority had ruled a wide belt of Syria and Iraq and had called that belt a caliphate. By the winter of 2019 local forces, backed from the air, had pushed the survivors into one last pocket. Baghuz, in the east of Syria, was the place where those survivors were making a last stand. Clearing it was the remaining territorial task.',
      what: 'The Syrian Democratic Forces pressed the last assault and slowed it while civilians left the pocket. Fighters who stayed used suicide bombs and car bombs. On 23 March 2019 the alliance said the so-called caliphate was finished and raised its flags in Baghuz. A spokesman tweeted a claim of total territorial defeat that Saturday.',
      consequence: 'Land the Islamic State had governed in Syria was gone after that announcement. The same reports warned that armed adherents remained in the region and in other countries. What the day changed was territory. It did not dissolve the movement.',
    },
    university: {
      cause: 'The pocket at Baghuz was what remained of a project that had, in 2014, seized cities across two countries and ruled millions. Years of fighting by Kurdish-led units, with coalition aircraft, had reduced that project to a strip of tents and broken houses in eastern Syria. Civilians were still inside, which is why the final push was delayed. The cause of the March assault is that last patch of ground.',
      what: 'The battle for the pocket ran into March, and on 23 March 2019 the Syrian Democratic Forces declared final victory over the Islamic State in Baghuz Fawqani. Their media office said the caliphate’s territory was wholly gone. Flags went up over buildings taken from the militants. The announcement and the flags belong to that Saturday at Baghuz. The deed is the announcement that the enclave had fallen.',
      consequence: 'Syria no longer contained a district the Islamic State could call its own. Leaders of the attacking force said they would keep hunting clandestine cells, and Washington said vigilance would continue. An audio message from the militants, issued as the pocket fell, insisted their cause was unfinished. The political result of 23 March is narrower: the territorial caliphate in Syria was declared over, and Baghuz was the place of that declaration.',
    },
  },
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Battle_of_Baghuz_Fawqani', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-47678157', publisher: 'BBC' },
    { url: 'https://www.globalsecurity.org/military/library/news/2019/03/mil-190325-centcom02.htm', publisher: 'U.S. Central Command' },
  ],
};

const baghuz2019Place: EraLine = {
  id: 'baghuz_2019_place',
  name: 'Al-Baghuz Fouqani',
  from: '2019-03-23',
  to: '2019-03-23',
  domain: 'land',
  routeKind: 'site',
  mover: 'Syrian Democratic Forces',
  summary: 'On 23 March 2019 the Syrian Democratic Forces declared victory over Islamic State at Al-Baghuz Fouqani, the last town the group held in Syria.',
  waypoints: [{ name: 'Al-Baghuz Fouqani', lat: 34.4645824, lng: 40.9450740 }],
  sources: baghuz2019.sources,
};

const baghuz2019PlaceLinks: EraLink[] = [
  { lineId: 'baghuz_2019_place', eventId: 'baghuz_2019', at: 0 },
];

const placed = [
  placePoint(
    'sarajevo_1992_place',
    'Sarajevo',
    'sarajevo_1992',
    '1992-04-05',
    'Bosnian Serb forces',
    'On 5 April 1992 Bosnian Serb forces began the siege of Sarajevo and surrounded the capital.',
    43.8570713,
    18.4126147,
    [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Siege-of-Sarajevo', publisher: 'Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Siege_of_Sarajevo', publisher: 'Wikipedia' },
  ],
  ),
  placePoint(
    'kigali_1994_place',
    'Kigali',
    'kigali_1994',
    '1994-04-06',
    'Rwanda',
    'On 6 April 1994 President Habyarimana’s aircraft was shot down at Kigali as it came in to land.',
    -1.9534357,
    30.1140089,
    [
    { url: 'https://www.bbc.com/news/world-africa-13431486', publisher: 'BBC' },
    { url: 'https://en.wikipedia.org/wiki/Rwandan_genocide', publisher: 'Wikipedia' },
  ],
  ),
  placePoint(
    'berlin_1989_place',
    'Berlin',
    'berlin_wall_1989',
    '1989-11-09',
    'East Germany',
    'On 9 November 1989 East Germany opened the Berlin Wall, and the border through Berlin was no longer closed.',
    52.5173885,
    13.3951309,
    [
    { url: 'https://www.history.com/this-day-in-history/november-9/east-germany-opens-the-berlin-wall', publisher: 'History.com' },
    { url: 'https://history.state.gov/milestones/1989-1992/fall-of-communism', publisher: 'Office of the Historian' },
  ],
  ),
  placePoint(
    'beijing_1989_place',
    'Beijing',
    'tiananmen_1989',
    '1989-06-04',
    'China',
    'On 4 June 1989 Chinese troops advanced into central Beijing and clashed with protesters at Tiananmen Square.',
    39.9057136,
    116.3912972,
    [
    { url: 'https://www.history.com/this-day-in-history/june-4/tiananmen-square-massacre-takes-place', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/1989_Tiananmen_Square_protests_and_massacre', publisher: 'Wikipedia' },
  ],
  ),
  placePoint(
    'dhaka_1971_place',
    'Dhaka',
    'dhaka_1971',
    '1971-12-16',
    'India',
    'On 16 December 1971 Pakistani forces surrendered at Dhaka, and East Pakistan’s capital was taken.',
    23.7643863,
    90.3890144,
    [
    { url: 'https://en.wikipedia.org/wiki/Indo-Pakistani_War_of_1971', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/1971-India-Pakistan-War', publisher: 'Britannica' },
  ],
  ),
  placePoint(
    'phnom_penh_1975_place',
    'Phnom Penh',
    'phnom_penh_1975',
    '1975-04-17',
    'Khmer Rouge',
    'On 17 April 1975 Khmer Rouge troops captured Phnom Penh, and government forces surrendered.',
    11.5682710,
    104.9224426,
    [
    {
      url: 'https://en.wikipedia.org/wiki/Fall_of_Phnom_Penh',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.history.com/this-day-in-history/april-17/cambodia-falls-to-the-khmer-rouge',
      publisher: 'History.com',
    },
  ],
  ),
  placePoint(
    'santiago_1973_place',
    'Santiago',
    'chile_1973',
    '1973-09-11',
    'Chile',
    'On 11 September 1973 Chile’s armed forces attacked La Moneda, the presidential palace in Santiago.',
    -33.4376995,
    -70.6510671,
    [
    {
      url: 'https://en.wikipedia.org/wiki/1973_Chilean_coup_d%27%C3%A9tat',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.history.com/this-day-in-history/september-11/allende-dies-in-coup',
      publisher: 'History.com',
    },
  ],
  ),
  placePoint(
    'chosin_1950_place',
    'Hagaru-ri',
    'chosin_1950',
    '1950-11',
    'China',
    'In November and December 1950 Chinese forces attacked the 1st Marine Division near the Chosin Reservoir, and the marines fought their way out from Hagaru-ri towards the sea.',
    40.3952567,
    127.2605046,
    chosin1950.sources,
  ),
  placePoint(
    'kabul_2021_place',
    'Kabul',
    'kabul_2021',
    '2021-08-15',
    'Taliban',
    'On 15 August 2021 Taliban fighters entered Kabul, President Ashraf Ghani fled, and the Afghan government collapsed.',
    34.5269503,
    69.1850584,
    kabul2021.sources,
  ),
  placePoint(
    'september_11_2001_place',
    'New York',
    'september_11_2001',
    '2001-09-11',
    'al-Qaeda',
    'On 11 September 2001 hijacked airliners struck the World Trade Center in New York.',
    40.7127281,
    -74.0060152,
    [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/September-11-attacks', publisher: 'Britannica' },
    { url: 'https://www.history.com/this-day-in-history/september-11/attack-on-america', publisher: 'History.com' },
  ],
  ),

  placePoint(
    'entebbe_1976_place',
    'Entebbe',
    'entebbe_1976',
    '1976-07-04',
    'Israel',
    'On 4 July 1976 Israeli commandos stormed Entebbe airport and freed the hostages held in its terminal, as both accounts relate.',
    0.0611715,
    32.4698564,
    entebbe1976.sources,
  ),
  placePoint(
    'prague_1968_place',
    'Prague',
    'czechoslovakia_1968',
    '1968-08-20',
    'Warsaw Pact',
    'On the night of 20 August 1968 Warsaw Pact armies entered Czechoslovakia, and both accounts place troops in Prague.',
    50.0874654,
    14.4212535,
    [
      { url: 'https://www.history.com/this-day-in-history/august-20/soviets-invade-czechoslovakia', publisher: 'History.com' },
      { url: 'https://en.wikipedia.org/wiki/Warsaw_Pact_invasion_of_Czechoslovakia', publisher: 'Wikipedia' },
    ]
  ),
  placePoint(
    'panmunjom_1953_place',
    'Panmunjom',
    'korean_armistice_1953',
    '1953-07-27',
    'United Nations Command',
    'On 27 July 1953 the Korean armistice was signed at Panmunjom.',
    37.955869,
    126.6770072,
    [
      { url: 'https://www.archives.gov/milestone-documents/armistice-agreement-restoration-south-korean-state', publisher: 'National Archives' },
      { url: 'https://history.state.gov/historicaldocuments/frus1952-54v15p2/d723', publisher: 'Office of the Historian' },
    ]
  ),
  placePoint(
    'sharpeville_1960_place',
    'Sharpeville',
    'sharpeville_1960',
    '1960-03-21',
    'South Africa',
    'On 21 March 1960 unarmed protesters were shot dead at Sharpeville.',
    -26.685,
    27.8758333,
    [
      { url: 'https://sahistory.org.za/article/sharpeville-massacre-21-march-1960', publisher: 'South African History Online' },
      { url: 'https://www.nelsonmandela.org/on-this-day/entry/69-unarmed-protesters-shot-dead-in-anti-pass-demonstration-at-sharpeville', publisher: 'Nelson Mandela Foundation' },
    ]
  ),
  placePoint(
    'cuba_1962_place',
    'Cuba',
    'cuba_quarantine_1962',
    '1962-10-22',
    'United States',
    'On 22 October 1962 the United States ordered a naval quarantine of Cuba.',
    23.0131338,
    -80.8328748,
    [
      { url: 'https://www.history.com/this-day-in-history/october-22/cuban-missile-crisis', publisher: 'History.com' },
      { url: 'https://history.state.gov/milestones/1961-1968/cuban-missile-crisis', publisher: 'Office of the Historian' },
    ]
  ),
  placePoint(
    'bay_of_pigs_1961_place',
    'Bay of Pigs',
    'bay_of_pigs_1961',
    '1961-04-17',
    'Cuba',
    'On 17 April 1961 exiles landed at the Bay of Pigs.',
    22.1856421,
    -81.1693885,
    [
      { url: 'https://www.history.com/this-day-in-history/april-17/the-bay-of-pigs-invasion-begins', publisher: 'History.com' },
      { url: 'https://history.state.gov/milestones/1961-1968/bay-of-pigs', publisher: 'Office of the Historian' },
    ]
  ),
  placePoint(
    'soweto_1976_place',
    'Soweto',
    'soweto_1976',
    '1976-06-16',
    'South Africa',
    'On 16 June 1976 students marched in Soweto.',
    -26.2227778,
    27.89,
    [
      { url: 'https://sahistory.org.za/article/june-16-soweto-youth-uprising', publisher: 'South African History Online' },
      { url: 'https://en.wikipedia.org/wiki/Soweto_uprising', publisher: 'Wikipedia' },
    ]
  ),
  placePoint(
    'india_1947_place',
    'India',
    'india_1947',
    '1947-08-15',
    'India',
    'On 15 August 1947 India became independent.',
    22.3511148,
    78.6677428,
    [
      { url: 'https://www.history.com/articles/jawaharlal-nehru', publisher: 'History.com' },
      { url: 'https://www.bbc.com/history/historic_figures/nehru_jawaharlal.shtml', publisher: 'BBC' },
    ]
  ),
  placePoint(
    'berlin_1961_place',
    'Berlin',
    'berlin_wall_1961',
    '1961-08-13',
    'East Germany',
    'On 13 August 1961 the Berlin Wall went up and divided the city.',
    52.5173885,
    13.3951309,
    [
      { url: 'https://www.history.com/articles/berlin-wall-construction', publisher: 'History.com' },
      { url: 'https://history.state.gov/milestones/1953-1960/berlin-crises', publisher: 'Office of the Historian' },
    ]
  ),
  placePoint(
    'china_1949_place',
    'China',
    'prc_1949',
    '1949-10-01',
    'China',
    'On 1 October 1949 Mao Zedong proclaimed the People’s Republic of China.',
    34.5412252,
    108.9237067,
    [
      { url: 'https://www.history.com/this-day-in-history/october-1/mao-zedong-proclaims-peoples-republic-of-china', publisher: 'History.com' },
      { url: 'https://history.state.gov/milestones/1945-1952/chinese-rev', publisher: 'Office of the Historian' },
    ]
  ),
  placePoint(
    'seoul_1950_place',
    'Seoul',
    'korean_war_1950',
    '1950-06-25',
    'North Korea',
    'On 25 June 1950 North Korea invaded South Korea, and both accounts name Seoul.',
    37.5666791,
    126.9782914,
    [
      { url: 'https://www.history.com/this-day-in-history/june-25/korean-war-begins', publisher: 'History.com' },
      { url: 'https://en.wikipedia.org/wiki/Korean_War', publisher: 'Wikipedia' },
    ]
  ),
  placePoint(
    'kuwait_city_1990_place',
    'Kuwait City',
    'kuwait_1990',
    '1990-08-02',
    'Iraq',
    'On 2 August 1990 Iraqi forces invaded Kuwait, and both accounts name Kuwait City.',
    29.3796532,
    47.9734174,
    [
      { url: 'https://www.history.com/this-day-in-history/august-2/iraq-invades-kuwait', publisher: 'History.com' },
      { url: 'https://history.state.gov/milestones/1989-1992/gulf-war', publisher: 'Office of the Historian' },
    ]
  ),
  placePoint(
    'dien_bien_phu_1954_place',
    'Dien Bien Phu',
    'dien_bien_phu_1954',
    '1954-05-07',
    'Vietnam',
    'On 7 May 1954 the Viet Minh defeated the French at Dien Bien Phu, and the siege ended.',
    21.3923593,
    103.0159895,
    dienBienPhu1954.sources
  ),
  placePoint(
    'suez_canal_1956_place',
    'Suez Canal',
    'suez_1956',
    '1956-07-26',
    'Egypt',
    'On 26 July 1956 Gamal Abdel Nasser nationalised the Suez Canal.',
    30.6052767,
    32.3331003,
    suez1956.sources
  ),
  placePoint(
    'israel_1948_place',
    'Israel',
    'israel_1948',
    '1948-05-14',
    'Israel',
    'On 14 May 1948 David Ben-Gurion proclaimed the State of Israel.',
    30.8124247,
    34.8594762,
    israel1948.sources
  ),
  placePoint(
    'afghanistan_1979_place',
    'Kabul',
    'afghanistan_1979',
    '1979-12-24',
    'Soviet Union',
    'On 24 December 1979 the Soviet Union invaded Afghanistan and took control of Kabul.',
    34.5269503,
    69.1850584,
    afghanistan1979.sources
  ),
  placePoint(
    'yom_kippur_1973_place',
    'Suez Canal',
    'yom_kippur_1973',
    '1973-10-06',
    'Egypt and Syria',
    'Egypt and Syria attacked Israel on 6 October 1973, Egyptian forces crossing the Suez Canal against the fortifications along it and Syrian forces moving into the Golan Heights.',
    30.6052767,
    32.3331003,
    [
      { url: 'https://en.wikipedia.org/wiki/Yom_Kippur_War', publisher: 'Wikipedia' },
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Yom-Kippur-War', publisher: 'Britannica' },
  ]
  ),
  placePoint(
    'baghdad_2003_place',
    'Baghdad',
    'baghdad_2003',
    '2003-04-09',
    'Coalition forces',
    'Coalition forces entered Baghdad on 9 April 2003 and resistance collapsed, ending the government’s rule of the capital.',
    33.3061701,
    44.3872213,
    [
      { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Iraq-War', publisher: 'Britannica' },
      { url: 'https://en.wikipedia.org/wiki/2003_invasion_of_Iraq', publisher: 'Wikipedia' },
  ]
  ),
  placePoint(
    'kabul_1989_place',
    'Kabul',
    'afghanistan_1989',
    '1989-02-15',
    'Soviet Union',
    'On 15 February 1989 the last Soviet troops left Afghanistan, after an airlift from Kabul and a convoy to the frontier.',
    34.5269503,
    69.1850584,
    afghanistan1989.sources,
  ),
  placePoint(
    'wonsan_1968_place',
    'Wonsan',
    'pueblo_1968',
    '1968-01-23',
    'North Korea',
    'On 23 January 1968 North Korean patrol boats seized the USS Pueblo and took the ship to Wonsan.',
    39.1725946,
    127.4284243,
    pueblo1968.sources,
  ),
  placePoint(
    'washington_1993_place',
    'Washington',
    'oslo_1993',
    '1993-09-13',
    'United States',
    'On 13 September 1993 Israel and the PLO signed a Declaration of Principles at the White House in Washington.',
    38.8950982,
    -77.0363849,
    oslo1993.sources,
  ),
  placePoint(
    'iran_1979_place',
    'Tehran',
    'iran_1979',
    '1979-02-01',
    'Iran',
    'On 1 February 1979 Khomeini ended his exile and landed at Tehran, where very large crowds greeted him.',
    35.6892523,
    51.3896004,
    iran1979.sources
  ),
  placePoint(
    'baghdad_1991_place',
    'Baghdad',
    'desert_storm_1991',
    '1991-01',
    'United States-led coalition',
    'In January 1991 aircraft of a United States-led coalition bombed Iraq, and Baghdad was among the cities they struck.',
    33.3061701,
    44.3872213,
    [
    { url: 'https://en.wikipedia.org/wiki/Gulf_War', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/january-17/the-persian-gulf-war-begins', publisher: 'History.com' },
  ],
  ),
  placePoint(
    'panama_city_1989_place',
    'Panama City',
    'panama_1989',
    '1989-12-20',
    'United States',
    'On 20 December 1989 United States forces invaded Panama, and Noriega’s defence forces were rapidly overcome.',
    8.9714493,
    -79.5341802,
    [
    { url: 'https://en.wikipedia.org/wiki/United_States_invasion_of_Panama', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/december-20/the-u-s-invades-panama', publisher: 'History.com' },
  ],
  ),
  placePoint(
    'hong_kong_1997_place',
    'Hong Kong',
    'hong_kong_1997',
    '1997-07-01',
    'China',
    'At midnight on 1 July 1997 a handover ceremony transferred Hong Kong from British rule to China.',
    22.2818333,
    114.1582831,
    [
    { url: 'https://en.wikipedia.org/wiki/Handover_of_Hong_Kong', publisher: 'Wikipedia' },
    { url: 'https://www.history.com/this-day-in-history/july-1/hong-kong-returned-to-china', publisher: 'History.com' },
  ],
  ),
  placePoint(
    'abbottabad_2011_place',
    'Abbottabad',
    'abbottabad_2011',
    '2011-05-02',
    'United States',
    'On 2 May 2011 United States forces raided a compound in Abbottabad and killed Osama bin Laden.',
    34.1436136,
    73.2132747,
    [
    { url: 'https://www.history.com/this-day-in-history/may-2/osama-bin-laden-killed-by-u-s-forces', publisher: 'History.com' },
    { url: 'https://en.wikipedia.org/wiki/Killing_of_Osama_bin_Laden', publisher: 'Wikipedia' },
  ],
  ),
  placePoint(
    'srebrenica_1995_place',
    'Srebrenica',
    'srebrenica_1995',
    '1995-07-11',
    'Bosnian Serb forces',
    'On 11 July 1995 Ratko Mladić’s Bosnian Serb forces entered Srebrenica.',
    44.1063188,
    19.2952783,
    [
    { url: 'https://en.wikipedia.org/wiki/Srebrenica_massacre', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Srebrenica-genocide', publisher: 'Britannica' },
  ],
  ),
  placePoint(
    'fallujah_2004_place',
    'Fallujah',
    'fallujah_2004',
    '2004-11-07',
    'United States',
    'On 7 November 2004 a United States-led force opened an assault on Fallujah that ran until 23 December.',
    33.3532137,
    43.7875674,
    [
    { url: 'https://en.wikipedia.org/wiki/Second_Battle_of_Fallujah', publisher: 'Wikipedia' },
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Second-Battle-of-Fallujah', publisher: 'Britannica' },
  ],
  ),
  placePoint(
    'mosul_2014_place',
    'Mosul',
    'mosul_2014',
    '2014-06-10',
    'Islamic State',
    'On 10 June 2014 Islamist fighters overran Mosul, and Iraqi troops fled the city.',
    36.3415843,
    43.1291386,
    [
    { url: 'https://en.wikipedia.org/wiki/Fall_of_Mosul', publisher: 'Wikipedia' },
    { url: 'https://www.bbc.com/news/world-middle-east-27778112', publisher: 'BBC' },
  ],
  ),
  placePoint(
    'yekaterinburg_1960_place',
    'Yekaterinburg',
    'u2_1960',
    '1960-05-01',
    'Soviet Union',
    'On 1 May 1960 Soviet forces shot down Francis Gary Powers’s U-2 over Sverdlovsk, the city now called Yekaterinburg.',
    56.8382071,
    60.6007886,
    u2Incident1960.sources,
  ),
  placePoint(
    'grenada_1983_place',
    'St. George’s',
    'grenada_1983',
    '1983-10-25',
    'United States',
    'On 25 October 1983 United States forces invaded Grenada, and the fighting reached the capital, St. George’s.',
    12.0535331,
    -61.7518050,
    grenada1983.sources,
  ),
  placePoint(
    'haiti_1994_place',
    'Port-au-Prince',
    'haiti_1994',
    '1994-09-19',
    'United States',
    'On 19 September 1994 United States-led forces landed at Port-au-Prince and occupied the Haitian capital.',
    18.5473270,
    -72.3395928,
    haiti1994.sources,
  ),
];


const saigon1975March: EraLine = {
  id: 'hue_danang_saigon_1975_march',
  name: 'Huế to Saigon',
  from: '1975-03',
  to: '1975-04-30',
  domain: 'land',
  mover: 'North Vietnam',
  summary:
    'In March 1975 North Vietnamese forces took Huế and Da Nang, and on 30 April they took Saigon.',
  waypoints: [
    { name: 'Huế', lat: 16.4639321, lng: 107.5863388 },
    { name: 'Đà Nẵng', lat: 16.0685010, lng: 108.2240242 },
    { name: 'Saigon', lat: 10.7737261, lng: 106.7166008 },
  ],
  sources: saigon1975.sources,
};

const saigon1975MarchLinks: EraLink[] = [
  { lineId: 'hue_danang_saigon_1975_march', eventId: 'saigon_1975', at: 0 },
  { lineId: 'hue_danang_saigon_1975_march', eventId: 'saigon_1975', at: 1 },
  { lineId: 'hue_danang_saigon_1975_march', eventId: 'saigon_1975', at: 2 },
];

const falklands1982March: EraLine = {
  id: 'falklands_1982_march',
  name: 'San Carlos to Stanley',
  from: '1982-04-02',
  to: '1982-06-14',
  domain: 'land',
  mover: 'Britain',
  summary: 'British forces landed at San Carlos, fought at Goose Green, took Fitzroy, and then captured Stanley.',
  waypoints: [
    { name: 'San Carlos', lat: -51.5747284, lng: -59.0324012 },
    { name: 'Goose Green', lat: -51.8276788, lng: -58.9728075 },
    { name: 'Fitzroy', lat: -51.7867390, lng: -58.2306992 },
    { name: 'Stanley', lat: -51.6930616, lng: -57.8565250 },
  ],
  sources: [
    { url: 'https://www.nam.ac.uk/explore/british-army-and-falklands-war', publisher: 'National Army Museum' },
    { url: 'https://en.wikipedia.org/wiki/Falklands_War', publisher: 'Wikipedia' },
  ],
};

const falklands1982MarchLinks: EraLink[] = [
  { lineId: 'falklands_1982_march', eventId: 'falklands_1982', at: 0 },
  { lineId: 'falklands_1982_march', eventId: 'falklands_1982', at: 1 },
  { lineId: 'falklands_1982_march', eventId: 'falklands_1982', at: 2 },
  { lineId: 'falklands_1982_march', eventId: 'falklands_1982', at: 3 },
];

const inchonSeoul1950March: EraLine = {
  id: 'inchon_seoul_1950_march',
  name: 'Inchon to Seoul',
  from: '1950-09-15',
  to: '1950-09',
  domain: 'land',
  mover: 'United Nations Command',
  summary:
    'The marines landed at Inchon, also called Incheon, on 15 September 1950, and the United Nations force then pushed inland to retake Seoul.',
  waypoints: [
    { name: 'Inchon', lat: 37.456, lng: 126.7052 },
    { name: 'Seoul', lat: 37.5666791, lng: 126.9782914 },
  ],
  sources: inchon1950.sources,
};

const inchonSeoul1950MarchLinks: EraLink[] = [
  { lineId: 'inchon_seoul_1950_march', eventId: 'inchon_1950', at: 0 },
];

const mazarKabul2001March: EraLine = {
  id: 'mazar_kabul_2001_march',
  name: 'Mazar-e-Sharif to Kabul',
  from: '2001-11-09',
  to: '2001-11-13',
  domain: 'land',
  mover: 'Northern Alliance',
  summary:
    'On 9 November 2001 the Northern Alliance took Mazar-e-Sharif, and on 13 November Kabul fell.',
  waypoints: [
    { name: 'Mazar-e-Sharif', lat: 36.7090366, lng: 67.1114085 },
    { name: 'Kabul', lat: 34.5269503, lng: 69.1850584 },
  ],
  sources: [
    { url: 'https://www.history.com/articles/war-on-terror-timeline', publisher: 'History.com' },
    { url: 'https://www.cfr.org/articles/us-war-afghanistan', publisher: 'Council on Foreign Relations' },
  ],
};

const mazarKabul2001MarchLinks: EraLink[] = [
  { lineId: 'mazar_kabul_2001_march', eventId: 'mazar_kabul_2001', at: 0 },
  { lineId: 'mazar_kabul_2001_march', eventId: 'mazar_kabul_2001', at: 1 },
];


const portSaid1956March: EraLine = {
  id: 'port_said_fuad_1956_march',
  name: 'Port Said to Port Fuad',
  from: '1956-11-05',
  to: '1956-11-06',
  domain: 'land',
  mover: 'Britain and France',
  summary: 'On 5 and 6 November 1956 British and French forces landed at Port Said and at Port Fuad.',
  waypoints: [
    { name: 'Port Said', lat: 31.2632350, lng: 32.3055050 },
    { name: 'Port Fuad', lat: 31.2466570, lng: 32.3199019 },
  ],
  sources: [
    { url: 'https://web.archive.org/web/2026/https://www.britannica.com/event/Suez-Crisis', publisher: 'Britannica' },
    { url: 'https://en.wikipedia.org/wiki/Suez_Crisis', publisher: 'Wikipedia' },
  ],
};

const portSaid1956MarchLinks: EraLink[] = [
  { lineId: 'port_said_fuad_1956_march', eventId: 'port_said_1956', at: 0 },
  { lineId: 'port_said_fuad_1956_march', eventId: 'port_said_1956', at: 1 },
];

const khorramshahr1980Place: EraLine = {
  id: 'khorramshahr_1980_place',
  name: 'Khorramshahr and Abadan',
  from: '1980-09-22',
  to: '1980-09-22',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Iraq',
  summary: 'On 22 September 1980 Iraq invaded Iran, and Iraqi forces fought at Khorramshahr while also pressing the neighbouring port of Abadan.',
  waypoints: [
    { name: 'Khorramshahr', lat: 30.4748457, lng: 48.2428548 },
    { name: 'Abadan', lat: 30.3636097, lng: 48.2591475 },
  ],
  sources: iranIraq1980.sources,
};

const khorramshahr1980PlaceLinks: EraLink[] = [
  { lineId: 'khorramshahr_1980_place', eventId: 'iran_iraq_1980', at: 0 },
  { lineId: 'khorramshahr_1980_place', eventId: 'iran_iraq_1980', at: 1 },
];

const belgrade1999Place: EraLine = {
  id: 'belgrade_1999_place',
  name: 'Belgrade',
  from: '1999-03-24',
  to: '1999-03-24',
  domain: 'land',
  routeKind: 'site',
  mover: 'NATO',
  summary: 'On 24 March 1999 NATO began air strikes on Serbian targets, and the bombing struck Belgrade.',
  waypoints: [{ name: 'Belgrade', lat: 44.8178131, lng: 20.4568974 }],
  sources: belgrade1999.sources,
};

const belgrade1999PlaceLinks: EraLink[] = [
  { lineId: 'belgrade_1999_place', eventId: 'belgrade_1999', at: 0 },
];

const beirut1982Place: EraLine = {
  id: 'tyre_sidon_beirut_1982_march',
  name: 'Tyre to Beirut',
  from: '1982-06-06',
  to: '1982-06',
  domain: 'land',
  routeKind: 'march',
  mover: 'Israel',
  summary:
    'In June 1982 Israeli forces advanced along the coast from Tyre to Sidon, and then reached the outskirts of Beirut.',
  waypoints: [
    { name: 'Tyre', lat: 33.2721211, lng: 35.1964023 },
    { name: 'Sidon', lat: 33.5642272, lng: 35.3753211 },
    { name: 'Beirut', lat: 33.8959203, lng: 35.47843 },
  ],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/1982_Lebanon_War', publisher: 'Wikipedia' },
    { url: 'https://www.merip.org/1982/09/the-war-in-lebanon/', publisher: 'MERIP' },
  ],
};

const beirut1982PlaceLinks: EraLink[] = [
  { lineId: 'tyre_sidon_beirut_1982_march', eventId: 'beirut_1982', at: 0 },
  { lineId: 'tyre_sidon_beirut_1982_march', eventId: 'beirut_1982', at: 1 },
  { lineId: 'tyre_sidon_beirut_1982_march', eventId: 'beirut_1982', at: 2 },
];

const kargil1999Place: EraLine = {
  id: 'kargil_1999_place',
  name: 'Srinagar to Kargil',
  from: '1999-05',
  to: '1999-07',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'India',
  summary: 'From May to July 1999 Indian and Pakistani forces fought around Kargil, on the highway that runs from Srinagar toward Leh.',
  waypoints: [
    { name: 'Srinagar', lat: 34.0747444, lng: 74.8204443 },
    { name: 'Kargil', lat: 34.5593048, lng: 76.1255767 },
  ],
  sources: kargil1999.sources,
};

const kargil1999PlaceLinks: EraLink[] = [
  { lineId: 'kargil_1999_place', eventId: 'kargil_1999', at: 0 },
  { lineId: 'kargil_1999_place', eventId: 'kargil_1999', at: 1 },
];

const iranHostage1979Place: EraLine = {
  id: 'iran_hostage_1979_place',
  name: 'Tehran',
  from: '1979-11-04',
  to: '1981-01-20',
  domain: 'land',
  routeKind: 'site',
  mover: 'Iran',
  summary: 'On 4 November 1979 militants seized the United States embassy in Tehran and held Americans there until 20 January 1981.',
  waypoints: [{ name: 'Tehran', lat: 35.6892523, lng: 51.3896004 }],
  sources: iranHostage1979.sources,
};

const iranHostage1979PlaceLinks: EraLink[] = [
  { lineId: 'iran_hostage_1979_place', eventId: 'iran_hostage_1979', at: 0 },
];

const beirut2006Place: EraLine = {
  id: 'beirut_2006_place',
  name: 'Beirut',
  from: '2006-07-12',
  to: '2006-08-14',
  domain: 'land',
  routeKind: 'site',
  mover: 'Israel',
  summary: 'On 12 July 2006 Israeli aircraft struck Hezbollah’s headquarters in Beirut, and the war ran until 14 August.',
  waypoints: [{ name: 'Beirut', lat: 33.8959203, lng: 35.47843 }],
  sources: lebanon2006.sources,
};

const beirut2006PlaceLinks: EraLink[] = [
  { lineId: 'beirut_2006_place', eventId: 'lebanon_2006', at: 0 },
];

const grozny1995Place: EraLine = {
  id: 'grozny_1995_place',
  name: 'Grozny',
  from: '1994-12',
  to: '1995-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'Russia',
  summary: 'From December 1994 to March 1995 Russian forces fought for Grozny and occupied the Chechen capital.',
  waypoints: [{ name: 'Grozny', lat: 43.3197031, lng: 45.6934308 }],
  sources: grozny1995.sources,
};

const grozny1995PlaceLinks: EraLink[] = [
  { lineId: 'grozny_1995_place', eventId: 'grozny_1995', at: 0 },
];

const aleppo2016Place: EraLine = {
  id: 'aleppo_2016_place',
  name: 'Aleppo',
  from: '2016-12',
  to: '2016-12',
  domain: 'land',
  routeKind: 'site',
  mover: 'Syria',
  summary: 'In December 2016 Syrian government forces, with Russian support, retook rebel-held Aleppo.',
  waypoints: [{ name: 'Aleppo', lat: 36.19924, lng: 37.1637253 }],
  sources: aleppo2016.sources,
};

const aleppo2016PlaceLinks: EraLink[] = [
  { lineId: 'aleppo_2016_place', eventId: 'aleppo_2016', at: 0 },
];


const kyrenia1974Place: EraLine = {
  id: 'kyrenia_1974_place',
  name: 'Kyrenia and Nicosia',
  from: '1974-07-20',
  to: '1974-07-20',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Turkey',
  summary: 'On 20 July 1974 Turkish troops landed at Kyrenia, and the fighting of that invasion also ran into Nicosia.',
  waypoints: [
    { name: 'Kyrenia', lat: 35.3396291, lng: 33.3205287 },
    { name: 'Nicosia', lat: 35.1746503, lng: 33.3638783 },
  ],
  sources: cyprus1974.sources,
};

const kyrenia1974PlaceLinks: EraLink[] = [
  { lineId: 'kyrenia_1974_place', eventId: 'cyprus_1974', at: 0 },
  { lineId: 'kyrenia_1974_place', eventId: 'cyprus_1974', at: 1 },
];

const berlinAirlift1948Place: EraLine = {
  id: 'berlin_airlift_1948_place',
  name: 'Berlin',
  from: '1948-06-26',
  to: '1949-05-12',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 26 June 1948 the United States began an airlift of food and fuel into Berlin, and the Soviet blockade ended on 12 May 1949.',
  waypoints: [{ name: 'Berlin', lat: 52.5173885, lng: 13.3951309 }],
  sources: berlinAirlift1948.sources,
};

const berlinAirlift1948PlaceLinks: EraLink[] = [
  { lineId: 'berlin_airlift_1948_place', eventId: 'berlin_airlift_1948', at: 0 },
];

const mogadishu1993Place: EraLine = {
  id: 'mogadishu_1993_place',
  name: 'Mogadishu',
  from: '1993-10-03',
  to: '1993-10-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 3 October 1993 American troops raided Mogadishu, two helicopters were shot down, and eighteen American soldiers were killed.',
  waypoints: [{ name: 'Mogadishu', lat: 2.0349312, lng: 45.3419183 }],
  sources: mogadishu1993.sources,
};

const mogadishu1993PlaceLinks: EraLink[] = [
  { lineId: 'mogadishu_1993_place', eventId: 'mogadishu_1993', at: 0 },
];

const diliBaucau1975March: EraLine = {
  id: 'dili_baucau_1975_march',
  name: 'Dili to Baucau',
  from: '1975-12-07',
  to: '1975-12-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Indonesia',
  summary: 'On 7 December 1975 Indonesian forces landed at Dili, and on 10 December they captured Baucau.',
  waypoints: [
    { name: 'Dili', lat: -8.5536809, lng: 125.5784093 },
    { name: 'Baucau', lat: -8.4789378, lng: 126.4526942 },
  ],
  sources: dili1975.sources,
};

const diliBaucau1975MarchLinks: EraLink[] = [
  { lineId: 'dili_baucau_1975_march', eventId: 'dili_1975', at: 0 },
  { lineId: 'dili_baucau_1975_march', eventId: 'dili_1975', at: 1 },
];

const havana1959Place: EraLine = {
  id: 'havana_1959_place',
  name: 'Havana',
  from: '1959-01-01',
  to: '1959-01-01',
  domain: 'land',
  routeKind: 'site',
  mover: 'Cuba',
  summary: 'On 1 January 1959 Fulgencio Batista fled Cuba, and rebel forces afterwards entered Havana.',
  waypoints: [{ name: 'Havana', lat: 23.1353050, lng: -82.3589631 }],
  sources: havana1959.sources,
};

const havana1959PlaceLinks: EraLink[] = [
  { lineId: 'havana_1959_place', eventId: 'havana_1959', at: 0 },
];

const pusan1950Place: EraLine = {
  id: 'pusan_1950_place',
  name: 'Pusan to Inchon',
  from: '1950-08',
  to: '1950-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'United Nations',
  summary: 'In August 1950 United Nations forces held the line at Pusan, until the landing at Inchon on 15 September broke the North Korean attack.',
  waypoints: [
    { name: 'Pusan', lat: 35.1799528, lng: 129.0752365 },
    { name: 'Inchon', lat: 37.456, lng: 126.7052 },
  ],
  sources: pusan1950.sources,
};

const pusan1950PlaceLinks: EraLink[] = [
  { lineId: 'pusan_1950_place', eventId: 'pusan_1950', at: 0 },
  { lineId: 'pusan_1950_place', eventId: 'pusan_1950', at: 1 },
];

const vukovar1991Place: EraLine = {
  id: 'vukovar_1991_place',
  name: 'Vukovar',
  from: '1991-11-18',
  to: '1991-11-18',
  domain: 'land',
  routeKind: 'site',
  mover: 'Yugoslavia',
  summary: 'On 18 November 1991 the Yugoslav army and Serb paramilitaries took Vukovar, and the Croatian soldiers in the town surrendered.',
  waypoints: [{ name: 'Vukovar', lat: 45.3444094, lng: 19.0023760 }],
  sources: vukovar1991.sources,
};

const vukovar1991PlaceLinks: EraLink[] = [
  { lineId: 'vukovar_1991_place', eventId: 'vukovar_1991', at: 0 },
];

const bucharest1989Place: EraLine = {
  id: 'bucharest_1989_place',
  name: 'Timișoara to Bucharest',
  from: '1989-12-22',
  to: '1989-12-22',
  domain: 'land',
  routeKind: 'march',
  mover: 'Romania',
  summary: 'The rising began at Timișoara, and on 22 December 1989 Nicolae Ceaușescu’s government fell in Bucharest, which he then fled by helicopter.',
  waypoints: [
    { name: 'Timișoara', lat: 45.7538355, lng: 21.2257474 },
    { name: 'Bucharest', lat: 44.4361414, lng: 26.1026840 },
  ],
  sources: romania1989.sources,
};

const bucharest1989PlaceLinks: EraLink[] = [
  { lineId: 'bucharest_1989_place', eventId: 'romania_1989', at: 0 },
  { lineId: 'bucharest_1989_place', eventId: 'romania_1989', at: 1 },
];


const phnomPenh1979Place: EraLine = {
  id: 'phnom_penh_1979_place',
  name: 'Phnom Penh',
  from: '1979-01-07',
  to: '1979-01-07',
  domain: 'land',
  routeKind: 'site',
  mover: 'Vietnam',
  summary: 'On 7 January 1979 Vietnamese troops entered Phnom Penh and the Khmer Rouge government fell.',
  waypoints: [{ name: 'Phnom Penh', lat: 11.5682710, lng: 104.9224426 }],
  sources: phnomPenh1979.sources,
};

const phnomPenh1979PlaceLinks: EraLink[] = [
  { lineId: 'phnom_penh_1979_place', eventId: 'phnom_penh_1979', at: 0 },
];

const moscow1991Place: EraLine = {
  id: 'moscow_1991_place',
  name: 'Moscow',
  from: '1991-08-18',
  to: '1991-08-18',
  domain: 'land',
  routeKind: 'site',
  mover: 'Soviet Union',
  summary: 'On 18 August 1991 Mikhail Gorbachev was detained in the Crimea, and after the coup failed he was flown to Moscow.',
  waypoints: [{ name: 'Moscow', lat: 55.7505412, lng: 37.6174782 }],
  sources: moscow1991.sources,
};

const moscow1991PlaceLinks: EraLink[] = [
  { lineId: 'moscow_1991_place', eventId: 'moscow_1991', at: 0 },
];

const homsDamascus2024March: EraLine = {
  id: 'homs_damascus_2024_march',
  name: 'Homs to Damascus',
  from: '2024-12-07',
  to: '2024-12-08',
  domain: 'land',
  routeKind: 'march',
  mover: 'Syrian opposition',
  summary: 'On 7 December 2024 opposition forces took Homs, then entered Damascus, where Bashar al-Assad’s government ended on 8 December.',
  waypoints: [
    { name: 'Homs', lat: 34.7333334, lng: 36.7166667 },
    { name: 'Damascus', lat: 33.5130695, lng: 36.3095814 },
  ],
  sources: damascus2024.sources,
};

const homsDamascus2024MarchLinks: EraLink[] = [
  { lineId: 'homs_damascus_2024_march', eventId: 'damascus_2024', at: 0 },
  { lineId: 'homs_damascus_2024_march', eventId: 'damascus_2024', at: 1 },
];

const tskhinvali2008Place: EraLine = {
  id: 'tskhinvali_2008_place',
  name: 'Tskhinvali',
  from: '2008-08-08',
  to: '2008-08-08',
  domain: 'land',
  routeKind: 'site',
  mover: 'Georgia',
  summary: 'On 8 August 2008 Georgian forces had struck Tskhinvali, and the fighting was a war between Russia and Georgia.',
  waypoints: [{ name: 'Tskhinvali', lat: 42.2256645, lng: 43.9700211 }],
  sources: georgia2008.sources,
};

const tskhinvali2008PlaceLinks: EraLink[] = [
  { lineId: 'tskhinvali_2008_place', eventId: 'georgia_2008', at: 0 },
];


const amman1970Place: EraLine = {
  id: 'amman_1970_place',
  name: 'Amman',
  from: '1970-09-17',
  to: '1970-09-17',
  domain: 'land',
  routeKind: 'site',
  mover: 'Jordan',
  summary: 'On 17 September 1970 the Jordanian army assaulted Palestine Liberation Organization forces, and Amman was a centre of that fight.',
  waypoints: [{ name: 'Amman', lat: 31.9515694, lng: 35.9239625 }],
  sources: amman1970.sources,
};

const amman1970PlaceLinks: EraLink[] = [
  { lineId: 'amman_1970_place', eventId: 'amman_1970', at: 0 },
];

const tawangBomdila1962March: EraLine = {
  id: 'tawang_bomdila_1962_march',
  name: 'Tawang to Bomdila',
  from: '1962-10',
  to: '1962-11',
  domain: 'land',
  routeKind: 'march',
  mover: 'China',
  summary: 'In October 1962 Chinese forces took Tawang, and by mid-November they had reached Bomdila.',
  waypoints: [
    { name: 'Tawang', lat: 27.5949170, lng: 91.8717153 },
    { name: 'Bomdila', lat: 27.2644450, lng: 92.4206519 },
  ],
  sources: sinoIndian1962.sources,
};

const tawangBomdila1962MarchLinks: EraLink[] = [
  { lineId: 'tawang_bomdila_1962_march', eventId: 'sino_indian_1962', at: 0 },
  { lineId: 'tawang_bomdila_1962_march', eventId: 'sino_indian_1962', at: 1 },
];

const santoDomingo1965Place: EraLine = {
  id: 'santo_domingo_1965_place',
  name: 'Santo Domingo',
  from: '1965-04-28',
  to: '1965-04-28',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 28 April 1965 United States marines landed during the civil war in Santo Domingo.',
  waypoints: [{ name: 'Santo Domingo', lat: 18.4713858, lng: -69.8918436 }],
  sources: dominican1965.sources,
};

const santoDomingo1965PlaceLinks: EraLink[] = [
  { lineId: 'santo_domingo_1965_place', eventId: 'dominican_1965', at: 0 },
];

const rostovVoronezh2023March: EraLine = {
  id: 'rostov_voronezh_2023_march',
  name: 'Rostov-on-Don to Voronezh',
  from: '2023-06-24',
  to: '2023-06-24',
  domain: 'land',
  routeKind: 'march',
  mover: 'Wagner Group',
  summary: 'On 24 June 2023 Wagner fighters seized Rostov-on-Don and drove past Voronezh on the way towards Moscow.',
  waypoints: [
    { name: 'Rostov-on-Don', lat: 47.2222596, lng: 39.7198736 },
    { name: 'Voronezh', lat: 51.6605982, lng: 39.2005858 },
  ],
  sources: wagner2023.sources,
};

const rostovVoronezh2023MarchLinks: EraLink[] = [
  { lineId: 'rostov_voronezh_2023_march', eventId: 'wagner_2023', at: 0 },
  { lineId: 'rostov_voronezh_2023_march', eventId: 'wagner_2023', at: 1 },
];

const hue1968Place: EraLine = {
  id: 'hue_1968_place',
  name: 'Huế',
  from: '1968-01-31',
  to: '1968-01-31',
  domain: 'land',
  routeKind: 'site',
  mover: 'North Vietnam',
  summary: 'On 31 January 1968 North Vietnamese and Viet Cong forces entered Huế, and the battle for the city then lasted for weeks.',
  waypoints: [{ name: 'Huế', lat: 16.4639321, lng: 107.5863388 }],
  sources: hue1968.sources,
};

const hue1968PlaceLinks: EraLink[] = [
  { lineId: 'hue_1968_place', eventId: 'hue_1968', at: 0 },
];

export const managua1979Place: EraLine = {
  id: 'managua_1979_place',
  name: 'Managua',
  from: '1979-07-19',
  to: '1979-07-19',
  domain: 'land',
  routeKind: 'site',
  mover: 'Sandinista National Liberation Front',
  summary: 'On 19 July 1979 Sandinista forces entered Managua, two days after Anastasio Somoza resigned and left Nicaragua.',
  waypoints: [{ name: 'Managua', lat: 12.1100000, lng: -86.2500000 }],
  sources: managua1979.sources,
};

const managua1979PlaceLinks: EraLink[] = [
  { lineId: 'managua_1979_place', eventId: 'managua_1979', at: 0 },
];

export const kabul1996Place: EraLine = {
  id: 'kandahar_herat_kabul_1996_march',
  name: 'Kandahar to Kabul',
  from: '1994-11-05',
  to: '1996-09-27',
  domain: 'land',
  routeKind: 'march',
  mover: 'Taliban',
  summary:
    'The Taliban captured Kandahar on 5 November 1994, took Herat in September 1995, and seized Kabul on 27 September 1996.',
  waypoints: [
    { name: 'Kandahar', lat: 31.6205738, lng: 65.7157573 },
    { name: 'Herat', lat: 34.3491443, lng: 62.2163252 },
    { name: 'Kabul', lat: 34.5269503, lng: 69.1850584 },
  ],
  sources: kabul1996.sources,
};

const kabul1996PlaceLinks: EraLink[] = [
  { lineId: 'kandahar_herat_kabul_1996_march', eventId: 'kabul_1996', at: 0 },
  { lineId: 'kandahar_herat_kabul_1996_march', eventId: 'kabul_1996', at: 1 },
  { lineId: 'kandahar_herat_kabul_1996_march', eventId: 'kabul_1996', at: 2 },
];

export const khartoum2023Place: EraLine = {
  id: 'khartoum_2023_place',
  name: 'Khartoum',
  from: '2023-04-15',
  to: '2023-04-15',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rapid Support Forces',
  summary: 'On 15 April 2023 the army and the Rapid Support Forces began fighting in Khartoum.',
  waypoints: [{ name: 'Khartoum', lat: 15.5635972, lng: 32.5349123 }],
  sources: khartoum2023.sources,
};

const khartoum2023PlaceLinks: EraLink[] = [
  { lineId: 'khartoum_2023_place', eventId: 'khartoum_2023', at: 0 },
];

const gao2013Place: EraLine = {
  id: 'gao_2013_place',
  name: 'Konna to Gao',
  from: '2013-01-26',
  to: '2013-01-26',
  domain: 'land',
  routeKind: 'march',
  mover: 'France',
  summary: 'After Konna was retaken in January 2013, French and Malian forces recaptured Gao on 26 January.',
  waypoints: [
    { name: 'Konna', lat: 14.9441399, lng: -3.8903866 },
    { name: 'Gao', lat: 16.2788129, lng: -0.0412392 },
  ],
  sources: gao2013.sources,
};

const gao2013PlaceLinks: EraLink[] = [
  { lineId: 'gao_2013_place', eventId: 'gao_2013', at: 0 },
  { lineId: 'gao_2013_place', eventId: 'gao_2013', at: 1 },
];

const tripoli2011Place: EraLine = {
  id: 'tripoli_2011_place',
  name: 'Tripoli',
  from: '2011-08-20',
  to: '2011-08-20',
  domain: 'land',
  routeKind: 'site',
  mover: 'Libyan rebels',
  summary: 'On 20 August 2011 rebels in Libya launched a battle to take control of Tripoli.',
  waypoints: [{ name: 'Tripoli', lat: 32.8966720, lng: 13.1777923 }],
  sources: tripoli2011.sources,
};

const tripoli2011PlaceLinks: EraLink[] = [
  { lineId: 'tripoli_2011_place', eventId: 'tripoli_2011', at: 0 },
];

const raqqa2017Place: EraLine = {
  id: 'raqqa_2017_place',
  name: 'Raqqa',
  from: '2017-10-17',
  to: '2017-10-17',
  domain: 'land',
  routeKind: 'site',
  mover: 'Syrian Democratic Forces',
  summary: 'On 17 October 2017 the Syrian Democratic Forces captured Raqqa and ended the battle for the city.',
  waypoints: [{ name: 'Raqqa', lat: 35.9496780, lng: 39.0089212 }],
  sources: raqqa2017.sources,
};

const raqqa2017PlaceLinks: EraLink[] = [
  { lineId: 'raqqa_2017_place', eventId: 'raqqa_2017', at: 0 },
];

const beirut1983Place: EraLine = {
  id: 'beirut_1983_place',
  name: 'Beirut',
  from: '1983-10-23',
  to: '1983-10-23',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 23 October 1983 a truck bomb destroyed the United States Marine headquarters in Beirut and killed 241 American service members.',
  waypoints: [{ name: 'Beirut', lat: 33.8959203, lng: 35.47843 }],
  sources: beirut1983.sources,
};

const beirut1983PlaceLinks: EraLink[] = [
  { lineId: 'beirut_1983_place', eventId: 'beirut_1983', at: 0 },
];

const libya1986Place: EraLine = {
  id: 'libya_1986_place',
  name: 'Tripoli',
  from: '1986-04-15',
  to: '1986-04-15',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 15 April 1986 United States aircraft struck Tripoli, and the same raid hit Benghazi.',
  waypoints: [{ name: 'Tripoli', lat: 32.8966720, lng: 13.1777923 }],
  sources: libya1986.sources,
};

const libya1986PlaceLinks: EraLink[] = [
  { lineId: 'libya_1986_place', eventId: 'libya_1986', at: 0 },
];


const cairo2011Place: EraLine = {
  id: 'cairo_2011_place',
  name: 'Cairo and Alexandria',
  from: '2011-02-11',
  to: '2011-02-11',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Egypt',
  summary: 'On 11 February 2011 Hosni Mubarak resigned as president, and the news was received in Cairo and Alexandria.',
  waypoints: [
    { name: 'Cairo', lat: 30.0443879, lng: 31.2357257 },
    { name: 'Alexandria', lat: 31.1991806, lng: 29.8951716 },
  ],
  sources: cairo2011.sources,
};

const cairo2011PlaceLinks: EraLink[] = [
  { lineId: 'cairo_2011_place', eventId: 'cairo_2011', at: 0 },
  { lineId: 'cairo_2011_place', eventId: 'cairo_2011', at: 1 },
];

const lisbon1974Place: EraLine = {
  id: 'lisbon_1974_place',
  name: 'Lisbon',
  from: '1974-04-25',
  to: '1974-04-25',
  domain: 'land',
  routeKind: 'site',
  mover: 'Portugal',
  summary: 'On 25 April 1974 rebel troops took Lisbon, and Marcelo Caetano surrendered power to António de Spínola.',
  waypoints: [{ name: 'Lisbon', lat: 38.7077507, lng: -9.1365919 }],
  sources: lisbon1974.sources,
};

const lisbon1974PlaceLinks: EraLink[] = [
  { lineId: 'lisbon_1974_place', eventId: 'lisbon_1974', at: 0 },
];

const naypyidaw2021Place: EraLine = {
  id: 'naypyidaw_2021_place',
  name: 'Nay Pyi Taw',
  from: '2021-02-01',
  to: '2021-02-01',
  domain: 'land',
  routeKind: 'site',
  mover: 'Myanmar',
  summary: 'On 1 February 2021 the army seized power in Naypyidaw and gave it to Min Aung Hlaing.',
  waypoints: [{ name: 'Nay Pyi Taw', lat: 19.7753289, lng: 96.1032552 }],
  sources: myanmar2021.sources,
};

const naypyidaw2021PlaceLinks: EraLink[] = [
  { lineId: 'naypyidaw_2021_place', eventId: 'myanmar_2021', at: 0 },
];

const tunis2011Place: EraLine = {
  id: 'tunis_2011_place',
  name: 'Tunis',
  from: '2011-01-14',
  to: '2011-01-14',
  domain: 'land',
  routeKind: 'site',
  mover: 'Tunisia',
  summary: 'On 14 January 2011 Zine El Abidine Ben Ali fled Tunisia for Saudi Arabia, and the uprising was in Tunis.',
  waypoints: [{ name: 'Tunis', lat: 36.8002068, lng: 10.1857757 }],
  sources: tunis2011.sources,
};

const tunis2011PlaceLinks: EraLink[] = [
  { lineId: 'tunis_2011_place', eventId: 'tunis_2011', at: 0 },
];


const shusha2020Place: EraLine = {
  id: 'shusha_2020_place',
  name: 'Shusha and Khankendi',
  from: '2020-11-08',
  to: '2020-11-08',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Azerbaijan',
  summary: 'On 8 November 2020 Ilham Aliyev announced that Azerbaijani forces had taken Shusha, on the hills above Stepanakert, the city also called Khankendi.',
  waypoints: [
    { name: 'Shusha', lat: 39.7632567, lng: 46.7511501 },
    { name: 'Khankendi', lat: 39.8182184, lng: 46.7510630 },
  ],
  sources: shusha2020.sources,
};

const shusha2020PlaceLinks: EraLink[] = [
  { lineId: 'shusha_2020_place', eventId: 'shusha_2020', at: 0 },
  { lineId: 'shusha_2020_place', eventId: 'shusha_2020', at: 1 },
];

const sirte2011Place: EraLine = {
  id: 'sirte_2011_place',
  name: 'Tripoli to Sirte',
  from: '2011-08',
  to: '2011-10-20',
  domain: 'land',
  routeKind: 'march',
  mover: 'Libya',
  summary: 'In August 2011 opposition forces took Tripoli, and on 20 October Muammar Gaddafi was captured and killed at Sirte.',
  waypoints: [
    { name: 'Tripoli', lat: 32.8966720, lng: 13.1777923 },
    { name: 'Sirte', lat: 31.2059625, lng: 16.5836206 },
  ],
  sources: sirte2011.sources,
};

const sirte2011PlaceLinks: EraLink[] = [
  { lineId: 'sirte_2011_place', eventId: 'sirte_2011', at: 0 },
  { lineId: 'sirte_2011_place', eventId: 'sirte_2011', at: 1 },
];

const paarlCapeTown1990March: EraLine = {
  id: 'paarl_cape_town_1990_march',
  name: 'Paarl to Cape Town',
  from: '1990-02-11',
  to: '1990-02-11',
  domain: 'land',
  routeKind: 'march',
  mover: 'Nelson Mandela',
  summary: 'On 11 February 1990 Nelson Mandela left Victor Verster Prison at Paarl and was driven to Cape Town.',
  waypoints: [
    { name: 'Paarl', lat: -33.7310282, lng: 18.9642117 },
    { name: 'Cape Town', lat: -33.9288301, lng: 18.4172197 },
  ],
  sources: mandela1990.sources,
};

const paarlCapeTown1990MarchLinks: EraLink[] = [
  { lineId: 'paarl_cape_town_1990_march', eventId: 'mandela_1990', at: 0 },
  { lineId: 'paarl_cape_town_1990_march', eventId: 'mandela_1990', at: 1 },
];

const kampala1979Place: EraLine = {
  id: 'kampala_1979_place',
  name: 'Kampala',
  from: '1979-04',
  to: '1979-04',
  domain: 'land',
  routeKind: 'site',
  mover: 'Tanzania',
  summary: 'In April 1979 Tanzanian troops and Ugandan forces opposed to Idi Amin captured Kampala.',
  waypoints: [{ name: 'Kampala', lat: 0.3177137, lng: 32.5813539 }],
  sources: kampala1979.sources,
};

const kampala1979PlaceLinks: EraLink[] = [
  { lineId: 'kampala_1979_place', eventId: 'kampala_1979', at: 0 },
];

const munich1972Place: EraLine = {
  id: 'munich_1972_place',
  name: 'Munich',
  from: '1972-09-05',
  to: '1972-09-05',
  domain: 'land',
  routeKind: 'site',
  mover: 'Black September',
  summary: 'On 5 September 1972 Black September militants attacked the Israeli team in the Olympic Village at Munich.',
  waypoints: [{ name: 'Munich', lat: 48.1371079, lng: 11.5753822 }],
  sources: munich1972.sources,
};

const munich1972PlaceLinks: EraLink[] = [
  { lineId: 'munich_1972_place', eventId: 'munich_1972', at: 0 },
];

const gdansk1980Place: EraLine = {
  id: 'gdansk_1980_place',
  name: 'Gdańsk',
  from: '1980-08-31',
  to: '1980-08-31',
  domain: 'land',
  routeKind: 'site',
  mover: 'Poland',
  summary: 'On 31 August 1980 Lech Wałęsa and Mieczysław Jagielski signed an agreement in Gdańsk.',
  waypoints: [{ name: 'Gdańsk', lat: 54.3482907, lng: 18.6540233 }],
  sources: gdansk1980.sources,
};

const gdansk1980PlaceLinks: EraLink[] = [
  { lineId: 'gdansk_1980_place', eventId: 'gdansk_1980', at: 0 },
];


const parisPeace1973Place: EraLine = {
  id: 'paris_peace_1973_place',
  name: 'Paris',
  from: '1973-01-27',
  to: '1973-01-27',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 27 January 1973 the United States, North Vietnam, South Vietnam, and the Viet Cong signed a peace agreement in Paris.',
  waypoints: [{ name: 'Paris', lat: 48.8534951, lng: 2.3483915 }],
  sources: parisPeace1973.sources,
};

const parisPeace1973PlaceLinks: EraLink[] = [
  { lineId: 'paris_peace_1973_place', eventId: 'paris_peace_1973', at: 0 },
];

const kentState1970Place: EraLine = {
  id: 'kent_state_1970_place',
  name: 'Kent',
  from: '1970-05-04',
  to: '1970-05-04',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ohio National Guard',
  summary: 'On 4 May 1970 the Ohio National Guard fired on student demonstrators at Kent State University in Kent, Ohio.',
  waypoints: [{ name: 'Kent', lat: 41.1513108, lng: -81.3578047 }],
  sources: kentState1970.sources,
};

const kentState1970PlaceLinks: EraLink[] = [
  { lineId: 'kent_state_1970_place', eventId: 'kent_state_1970', at: 0 },
];


const derry1972Place: EraLine = {
  id: 'derry_1972_place',
  name: 'Derry',
  from: '1972-01-30',
  to: '1972-01-30',
  domain: 'land',
  routeKind: 'site',
  mover: 'British Army',
  summary: 'On 30 January 1972 British paratroopers shot dead thirteen unarmed civil-rights marchers in Derry, also called Londonderry.',
  waypoints: [{ name: 'Derry', lat: 54.9978678, lng: -7.3213056 }],
  sources: bloodySunday1972.sources,
};

const derry1972PlaceLinks: EraLink[] = [
  { lineId: 'derry_1972_place', eventId: 'bloody_sunday_1972', at: 0 },
];

const mumbai2008Place: EraLine = {
  id: 'mumbai_2008_place',
  name: 'Mumbai',
  from: '2008-11-26',
  to: '2008-11-26',
  domain: 'land',
  routeKind: 'site',
  mover: 'Pakistani militants',
  summary: 'On 26 November 2008 ten Pakistani militants who had come by sea opened a coordinated attack in Mumbai, including at the Taj Mahal Palace.',
  waypoints: [{ name: 'Mumbai', lat: 19.0549990, lng: 72.8692035 }],
  sources: mumbai2008.sources,
};

const mumbai2008PlaceLinks: EraLink[] = [
  { lineId: 'mumbai_2008_place', eventId: 'mumbai_2008', at: 0 },
];

const cairo1981Place: EraLine = {
  id: 'cairo_1981_place',
  name: 'Cairo',
  from: '1981-10-06',
  to: '1981-10-06',
  domain: 'land',
  routeKind: 'site',
  mover: 'Islamist gunmen',
  summary: 'On 6 October 1981 gunmen killed President Anwar Sadat at a military parade in Cairo.',
  waypoints: [{ name: 'Cairo', lat: 30.0443879, lng: 31.2357257 }],
  sources: sadat1981.sources,
};

const cairo1981PlaceLinks: EraLink[] = [
  { lineId: 'cairo_1981_place', eventId: 'sadat_1981', at: 0 },
];

const manila1986Place: EraLine = {
  id: 'manila_1986_place',
  name: 'Manila',
  from: '1986-02-25',
  to: '1986-02-25',
  domain: 'land',
  routeKind: 'site',
  mover: 'Philippines',
  summary: 'On 25 February 1986 Ferdinand Marcos fled the presidential palace in Manila and went into exile in Hawaii.',
  waypoints: [{ name: 'Manila', lat: 14.5904492, lng: 120.9803621 }],
  sources: manila1986.sources,
};

const manila1986PlaceLinks: EraLink[] = [
  { lineId: 'manila_1986_place', eventId: 'manila_1986', at: 0 },
];

const aden2000Place: EraLine = {
  id: 'aden_2000_place',
  name: 'Aden',
  from: '2000-10-12',
  to: '2000-10-12',
  domain: 'sea',
  routeKind: 'site',
  mover: 'al-Qaeda',
  summary: 'On 12 October 2000 suicide bombers struck USS Cole in Aden harbour and killed seventeen sailors.',
  waypoints: [{ name: 'Aden', lat: 12.7895850, lng: 45.0285040 }],
  sources: aden2000.sources,
};

const aden2000PlaceLinks: EraLink[] = [
  { lineId: 'aden_2000_place', eventId: 'aden_2000', at: 0 },
];

const prague1989Place: EraLine = {
  id: 'prague_1989_place',
  name: 'Prague',
  from: '1989-11-17',
  to: '1989-11-17',
  domain: 'land',
  routeKind: 'site',
  mover: 'Czechoslovak students',
  summary: 'On 17 November 1989 students marched in Prague, police met them with violence, and the Velvet Revolution began.',
  waypoints: [{ name: 'Prague', lat: 50.0874654, lng: 14.4212535 }],
  sources: prague1989.sources,
};

const prague1989PlaceLinks: EraLink[] = [
  { lineId: 'prague_1989_place', eventId: 'prague_1989', at: 0 },
];

const telAviv1995Place: EraLine = {
  id: 'tel_aviv_1995_place',
  name: 'Tel Aviv',
  from: '1995-11-04',
  to: '1995-11-04',
  domain: 'land',
  routeKind: 'site',
  mover: 'Yigal Amir',
  summary: 'On 4 November 1995 Yigal Amir shot Prime Minister Yitzhak Rabin in Tel Aviv after a peace rally, and Rabin died.',
  waypoints: [{ name: 'Tel Aviv', lat: 32.0878132, lng: 34.7849936 }],
  sources: rabin1995.sources,
};

const telAviv1995PlaceLinks: EraLink[] = [
  { lineId: 'tel_aviv_1995_place', eventId: 'rabin_1995', at: 0 },
];

const mariupol2022Place: EraLine = {
  id: 'mariupol_2022_place',
  name: 'Mariupol',
  from: '2022-05-20',
  to: '2022-05-20',
  domain: 'land',
  routeKind: 'site',
  mover: 'Russia',
  summary:
    'On 20 May 2022 the last Ukrainian fighters at Azovstal surrendered, and Russia claimed Mariupol.',
  waypoints: [{ name: 'Mariupol', lat: 47.0957648, lng: 37.5499621 }],
  sources: mariupol2022.sources,
};

const mariupol2022PlaceLinks: EraLink[] = [
  { lineId: 'mariupol_2022_place', eventId: 'mariupol_2022', at: 0 },
];


const kherson2022Place: EraLine = {
  id: 'kherson_2022_place',
  name: 'Kherson',
  from: '2022-11',
  to: '2022-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'Ukraine',
  summary: 'In November 2022 Ukrainian forces entered Kherson after Russian troops withdrew from the city.',
  waypoints: [{ name: 'Kherson', lat: 46.6401295, lng: 32.6143922 }],
  sources: kherson2022.sources,
};

const kherson2022PlaceLinks: EraLink[] = [
  { lineId: 'kherson_2022_place', eventId: 'kherson_2022', at: 0 },
];


const nairobi1998Place: EraLine = {
  id: 'nairobi_1998_place',
  name: 'Nairobi',
  from: '1998-08-07',
  to: '1998-08-07',
  domain: 'land',
  routeKind: 'site',
  mover: 'Bombers',
  summary: 'On 7 August 1998 a truck bomb exploded outside the United States embassy in Nairobi.',
  waypoints: [{ name: 'Nairobi', lat: -1.2890006, lng: 36.8172812 }],
  sources: nairobi1998.sources,
};

const nairobi1998PlaceLinks: EraLink[] = [
  { lineId: 'nairobi_1998_place', eventId: 'nairobi_1998', at: 0 },
];


const kilinochchiMullaitivu2009March: EraLine = {
  id: 'kilinochchi_mullaitivu_2009_march',
  name: 'Kilinochchi to Mullaitivu',
  from: '2009-01-02',
  to: '2009-01-25',
  domain: 'land',
  routeKind: 'march',
  mover: 'Sri Lanka',
  summary: 'On 2 January 2009 the army entered Kilinochchi, and on 25 January it captured Mullaitivu.',
  waypoints: [
    { name: 'Kilinochchi', lat: 9.3840068, lng: 80.4087224 },
    { name: 'Mullaitivu', lat: 9.2698532, lng: 80.8145347 },
  ],
  sources: mullaitivu2009.sources,
};

const kilinochchiMullaitivu2009MarchLinks: EraLink[] = [
  { lineId: 'kilinochchi_mullaitivu_2009_march', eventId: 'mullaitivu_2009', at: 0 },
  { lineId: 'kilinochchi_mullaitivu_2009_march', eventId: 'mullaitivu_2009', at: 1 },
];

const marawi2017Place: EraLine = {
  id: 'marawi_2017_place',
  name: 'Marawi',
  from: '2017-05-23',
  to: '2017-05-23',
  domain: 'land',
  routeKind: 'site',
  mover: 'Philippines',
  summary: 'On 23 May 2017 fighting broke out in Marawi after troops tried to arrest Isnilon Hapilon.',
  waypoints: [{ name: 'Marawi', lat: 8.0047262, lng: 124.2854351 }],
  sources: marawi2017.sources,
};

const marawi2017PlaceLinks: EraLink[] = [
  { lineId: 'marawi_2017_place', eventId: 'marawi_2017', at: 0 },
];

const halabja1988Place: EraLine = {
  id: 'halabja_1988_place',
  name: 'Halabja',
  from: '1988-03-16',
  to: '1988-03-16',
  domain: 'land',
  routeKind: 'site',
  mover: 'Iraq',
  summary: 'On 16 March 1988 Iraqi aircraft dropped poison gas on the Kurdish town of Halabja.',
  waypoints: [{ name: 'Halabja', lat: 35.1792062, lng: 45.9873683 }],
  sources: halabja1988.sources,
};

const halabja1988PlaceLinks: EraLink[] = [
  { lineId: 'halabja_1988_place', eventId: 'halabja_1988', at: 0 },
];

const knin1995Place: EraLine = {
  id: 'knin_1995_place',
  name: 'Bosansko Grahovo to Knin',
  from: '1995-08-05',
  to: '1995-08-05',
  domain: 'land',
  routeKind: 'march',
  mover: 'Croatia',
  summary: 'Croatian forces took Bosansko Grahovo just before Operation Storm, and on 5 August 1995 they captured Knin.',
  waypoints: [
    { name: 'Bosansko Grahovo', lat: 44.1794878, lng: 16.3639977 },
    { name: 'Knin', lat: 44.0408500, lng: 16.1994330 },
  ],
  sources: knin1995.sources,
};

const knin1995PlaceLinks: EraLink[] = [
  { lineId: 'knin_1995_place', eventId: 'knin_1995', at: 0 },
  { lineId: 'knin_1995_place', eventId: 'knin_1995', at: 1 },
];

const mosul2017Place: EraLine = {
  id: 'mosul_2017_place',
  name: 'Mosul',
  from: '2017-07-10',
  to: '2017-07-10',
  domain: 'land',
  routeKind: 'site',
  mover: 'Iraq',
  summary: 'On 10 July 2017 Iraq’s prime minister declared victory over the Islamic State in Mosul.',
  waypoints: [{ name: 'Mosul', lat: 36.3415843, lng: 43.1291386 }],
  sources: mosul2017.sources,
};

const mosul2017PlaceLinks: EraLink[] = [
  { lineId: 'mosul_2017_place', eventId: 'mosul_2017', at: 0 },
];

const baghdad2020Place: EraLine = {
  id: 'baghdad_2020_place',
  name: 'Baghdad',
  from: '2020-01-03',
  to: '2020-01-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 3 January 2020 a United States drone strike killed Qasem Soleimani at Baghdad airport.',
  waypoints: [{ name: 'Baghdad', lat: 33.3061701, lng: 44.3872213 }],
  sources: soleimani2020.sources,
};

const baghdad2020PlaceLinks: EraLink[] = [
  { lineId: 'baghdad_2020_place', eventId: 'soleimani_2020', at: 0 },
];

const madrid2004Place: EraLine = {
  id: 'madrid_2004_place',
  name: 'Madrid',
  from: '2004-03-11',
  to: '2004-03-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'Bombers',
  summary: 'On 11 March 2004 bombs exploded on commuter trains in Madrid, including at Atocha station.',
  waypoints: [{ name: 'Madrid', lat: 40.4167820, lng: -3.7035070 }],
  sources: madrid2004.sources,
};

const madrid2004PlaceLinks: EraLink[] = [
  { lineId: 'madrid_2004_place', eventId: 'madrid_2004', at: 0 },
];


const beslan2004Place: EraLine = {
  id: 'beslan_2004_place',
  name: 'Beslan',
  from: '2004-09-01',
  to: '2004-09-01',
  domain: 'land',
  routeKind: 'site',
  mover: 'Gunmen',
  summary: 'On 1 September 2004 gunmen seized School Number One in the town of Beslan.',
  waypoints: [{ name: 'Beslan', lat: 43.1917969, lng: 44.5439633 }],
  sources: beslan2004.sources,
};

const beslan2004PlaceLinks: EraLink[] = [
  { lineId: 'beslan_2004_place', eventId: 'beslan_2004', at: 0 },
];

const izium2022Place: EraLine = {
  id: 'izium_2022_place',
  name: 'Izium to Kupiansk',
  from: '2022-09-10',
  to: '2022-09-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Ukraine',
  summary: 'On 10 September 2022 Ukrainian forces retook Izium, and the same counter-offensive entered Kupiansk.',
  waypoints: [
    { name: 'Izium', lat: 49.1913202, lng: 37.2784093 },
    { name: 'Kupiansk', lat: 49.7132963, lng: 37.6141992 },
  ],
  sources: izium2022.sources,
};

const izium2022PlaceLinks: EraLink[] = [
  { lineId: 'izium_2022_place', eventId: 'izium_2022', at: 0 },
  { lineId: 'izium_2022_place', eventId: 'izium_2022', at: 1 },
];

const lamSon1971Place: EraLine = {
  id: 'lam_son_1971_place',
  name: 'Tchepone',
  from: '1971-02-08',
  to: '1971-02-08',
  domain: 'land',
  routeKind: 'site',
  mover: 'South Vietnam',
  summary: 'In March 1971 South Vietnamese troops flown from Khe Sanh entered Tchepone, the Laotian town the February crossing had been sent to take.',
  waypoints: [{ name: 'Tchepone', lat: 16.6997449, lng: 106.2082439 }],
  sources: lamSon1971.sources,
};

const lamSon1971PlaceLinks: EraLink[] = [
  { lineId: 'lam_son_1971_place', eventId: 'lam_son_1971', at: 0 },
];

const tehran1979Place: EraLine = {
  id: 'tehran_1979_place',
  name: 'Tehran',
  from: '1979-02-01',
  to: '1979-02-01',
  domain: 'land',
  routeKind: 'site',
  mover: 'Iran',
  summary: 'On 1 February 1979 Ruhollah Khomeini landed in Tehran, where very large crowds met his return from exile.',
  waypoints: [{ name: 'Tehran', lat: 35.6892523, lng: 51.3896004 }],
  sources: iran1979.sources,
};

const tehran1979PlaceLinks: EraLink[] = [
  { lineId: 'tehran_1979_place', eventId: 'iran_1979', at: 0 },
];

const tehran1980Place: EraLine = {
  id: 'tehran_1980_place',
  name: 'Tehran',
  from: '1980-04-24',
  to: '1980-04-24',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 24 April 1980 a United States attempt to rescue hostages held in Tehran failed, and no captive was freed.',
  waypoints: [{ name: 'Tehran', lat: 35.6892523, lng: 51.3896004 }],
  sources: eagleClaw1980.sources,
};

const tehran1980PlaceLinks: EraLink[] = [
  { lineId: 'tehran_1980_place', eventId: 'eagle_claw_1980', at: 0 },
];

const entebbe1976Place: EraLine = {
  id: 'entebbe_1976_place',
  name: 'Entebbe',
  from: '1976-07-04',
  to: '1976-07-04',
  domain: 'land',
  routeKind: 'site',
  mover: 'Israel',
  summary: 'On 4 July 1976 Israeli commandos landed at Entebbe and freed hostages held in the old airport terminal.',
  waypoints: [{ name: 'Entebbe', lat: 0.0611715, lng: 32.4698564 }],
  sources: entebbe1976.sources,
};

const entebbe1976PlaceLinks: EraLink[] = [
  { lineId: 'entebbe_1976_place', eventId: 'entebbe_1976', at: 0 },
];

const baghdad2003Place: EraLine = {
  id: 'baghdad_2003_place',
  name: 'Basra to Baghdad',
  from: '2003-04-09',
  to: '2003-04-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'United States',
  summary: 'In March and April 2003 British forces secured Basra while American forces advanced on Baghdad, and the capital fell.',
  waypoints: [
    { name: 'Basra', lat: 30.4952371, lng: 47.8090981 },
    { name: 'Baghdad', lat: 33.3061701, lng: 44.3872213 },
  ],
  sources: baghdad2003.sources,
};

const baghdad2003PlaceLinks: EraLink[] = [
  { lineId: 'baghdad_2003_place', eventId: 'baghdad_2003', at: 0 },
  { lineId: 'baghdad_2003_place', eventId: 'baghdad_2003', at: 1 },
];

const hagaru1950Place: EraLine = {
  id: 'hagaru_1950_place',
  name: 'Hagaru-ri',
  from: '1950-11',
  to: '1950-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'In November 1950 United States marines at Hagaru-ri, beside the Chosin Reservoir, held a camp and an airfield there.',
  waypoints: [{ name: 'Hagaru-ri', lat: 40.3952567, lng: 127.2605046 }],
  sources: chosin1950.sources,
};

const hagaru1950PlaceLinks: EraLink[] = [
  { lineId: 'hagaru_1950_place', eventId: 'chosin_1950', at: 0 },
];

const hamburgerHill1969Place: EraLine = {
  id: 'hamburger_hill_1969_place',
  name: 'A Bia Mountain',
  from: '1969-05-20',
  to: '1969-05-20',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 20 May 1969 United States and South Vietnamese troops took Hamburger Hill, the peak also called Ap Bia, in the A Shau Valley.',
  waypoints: [{ name: 'A Bia Mountain', lat: 16.2524426, lng: 107.1743013 }],
  sources: hamburgerHill1969.sources,
};

const hamburgerHill1969PlaceLinks: EraLink[] = [
  { lineId: 'hamburger_hill_1969_place', eventId: 'hamburger_hill_1969', at: 0 },
];

const iaDrang1965Place: EraLine = {
  id: 'ia_drang_1965_place',
  name: 'Landing Zone X-Ray',
  from: '1965-11-14',
  to: '1965-11-14',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 14 November 1965 Harold Moore’s battalion landed at Landing Zone X-Ray, near the Chu Pong hills, and was attacked there.',
  waypoints: [{ name: 'Landing Zone X-Ray', lat: 13.5679567, lng: 107.7141296 }],
  sources: iaDrang1965.sources,
};

const iaDrang1965PlaceLinks: EraLink[] = [
  { lineId: 'ia_drang_1965_place', eventId: 'ia_drang_1965', at: 0 },
];

const paris1962Place: EraLine = {
  id: 'paris_1962_place',
  name: 'Paris',
  from: '1962-07-03',
  to: '1962-07-03',
  domain: 'land',
  routeKind: 'site',
  mover: 'France',
  summary: 'On 3 July 1962 France recognised Algerian independence in a declaration made at Paris.',
  waypoints: [{ name: 'Paris', lat: 48.8534951, lng: 2.3483915 }],
  sources: algeria1962.sources,
};

const paris1962PlaceLinks: EraLink[] = [
  { lineId: 'paris_1962_place', eventId: 'algeria_1962', at: 0 },
];

const kabul2021Place: EraLine = {
  id: 'kabul_2021_place',
  name: 'Kabul',
  from: '2021-08-15',
  to: '2021-08-15',
  domain: 'land',
  routeKind: 'site',
  mover: 'Taliban',
  summary: 'On 15 August 2021 Taliban fighters entered Kabul, and President Ashraf Ghani fled the country.',
  waypoints: [{ name: 'Kabul', lat: 34.5269503, lng: 69.1850584 }],
  sources: kabul2021.sources,
};

const kabul2021PlaceLinks: EraLink[] = [
  { lineId: 'kabul_2021_place', eventId: 'kabul_2021', at: 0 },
];

const simferopol2014Place: EraLine = {
  id: 'simferopol_2014_place',
  name: 'Sevastopol to Simferopol',
  from: '2014-03-18',
  to: '2014-03-18',
  domain: 'land',
  routeKind: 'march',
  mover: 'Russia',
  summary: 'In 2014 Russian troops moved from their base at Sevastopol to the Crimean capital Simferopol, and Russia then incorporated Crimea.',
  waypoints: [
    { name: 'Sevastopol', lat: 44.6054434, lng: 33.5220842 },
    { name: 'Simferopol', lat: 44.9521459, lng: 34.1024858 },
  ],
  sources: crimea2014.sources,
};

const simferopol2014PlaceLinks: EraLink[] = [
  { lineId: 'simferopol_2014_place', eventId: 'crimea_2014', at: 0 },
  { lineId: 'simferopol_2014_place', eventId: 'crimea_2014', at: 1 },
];

const newYork2001Place: EraLine = {
  id: 'new_york_2001_place',
  name: 'New York',
  from: '2001-09-11',
  to: '2001-09-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'al-Qaeda',
  summary: 'On 11 September 2001 hijacked aircraft struck New York, where people were trapped in the World Trade Center.',
  waypoints: [{ name: 'New York', lat: 40.7127281, lng: -74.0060152 }],
  sources: september112001.sources,
};

const newYork2001PlaceLinks: EraLink[] = [
  { lineId: 'new_york_2001_place', eventId: 'september_11_2001', at: 0 },
];

const phnomPenh1975Place: EraLine = {
  id: 'phnom_penh_1975_place',
  name: 'Phnom Penh',
  from: '1975-04-17',
  to: '1975-04-17',
  domain: 'land',
  routeKind: 'site',
  mover: 'Khmer Rouge',
  summary: 'On 17 April 1975 Khmer Rouge troops captured Phnom Penh, and the government’s forces surrendered.',
  waypoints: [{ name: 'Phnom Penh', lat: 11.5682710, lng: 104.9224426 }],
  sources: phnomPenh1975.sources,
};

const phnomPenh1975PlaceLinks: EraLink[] = [
  { lineId: 'phnom_penh_1975_place', eventId: 'phnom_penh_1975', at: 0 },
];

const santiago1973Place: EraLine = {
  id: 'santiago_1973_place',
  name: 'Santiago',
  from: '1973-09-11',
  to: '1973-09-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'Chile',
  summary: 'On 11 September 1973 the armed forces attacked La Moneda, the presidential palace in Santiago.',
  waypoints: [{ name: 'Santiago', lat: -33.4376995, lng: -70.6510671 }],
  sources: chile1973.sources,
};

const santiago1973PlaceLinks: EraLink[] = [
  { lineId: 'santiago_1973_place', eventId: 'chile_1973', at: 0 },
];

const berlin1989Place: EraLine = {
  id: 'berlin_1989_place',
  name: 'Berlin',
  from: '1989-11-09',
  to: '1989-11-09',
  domain: 'land',
  routeKind: 'site',
  mover: 'East Germany',
  summary: 'On 9 November 1989 East German officials opened the Berlin Wall and allowed travel from the east of the city.',
  waypoints: [{ name: 'Berlin', lat: 52.5173885, lng: 13.3951309 }],
  sources: berlinWall1989.sources,
};

const berlin1989PlaceLinks: EraLink[] = [
  { lineId: 'berlin_1989_place', eventId: 'berlin_wall_1989', at: 0 },
];

const beijing1989Place: EraLine = {
  id: 'beijing_1989_place',
  name: 'Beijing',
  from: '1989-06-04',
  to: '1989-06-04',
  domain: 'land',
  routeKind: 'site',
  mover: 'China',
  summary: 'On 4 June 1989 soldiers moved against demonstrators around Tiananmen Square in Beijing.',
  waypoints: [{ name: 'Beijing', lat: 39.9057136, lng: 116.3912972 }],
  sources: tiananmen1989.sources,
};

const beijing1989PlaceLinks: EraLink[] = [
  { lineId: 'beijing_1989_place', eventId: 'tiananmen_1989', at: 0 },
];

const dhaka1971Place: EraLine = {
  id: 'dhaka_1971_place',
  name: 'Dhaka',
  from: '1971-12-16',
  to: '1971-12-16',
  domain: 'land',
  routeKind: 'site',
  mover: 'Pakistan',
  summary: 'On 16 December 1971 Pakistani forces surrendered at Dhaka after Indian troops had encircled them.',
  waypoints: [{ name: 'Dhaka', lat: 23.7643863, lng: 90.3890144 }],
  sources: dhaka1971.sources,
};

const dhaka1971PlaceLinks: EraLink[] = [
  { lineId: 'dhaka_1971_place', eventId: 'dhaka_1971', at: 0 },
];

const baghdad1991Place: EraLine = {
  id: 'baghdad_1991_place',
  name: 'Baghdad',
  from: '1991-01',
  to: '1991-01',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'In January 1991 aircraft of a United States-led coalition bombed Iraq, and Baghdad was among the cities they hit.',
  waypoints: [{ name: 'Baghdad', lat: 33.3061701, lng: 44.3872213 }],
  sources: desertStorm1991.sources,
};

const baghdad1991PlaceLinks: EraLink[] = [
  { lineId: 'baghdad_1991_place', eventId: 'desert_storm_1991', at: 0 },
];

const hongKong1997Place: EraLine = {
  id: 'hong_kong_1997_place',
  name: 'Hong Kong',
  from: '1997-07-01',
  to: '1997-07-01',
  domain: 'land',
  routeKind: 'site',
  mover: 'China',
  summary: 'At midnight on 1 July 1997 a ceremony transferred Hong Kong from British rule to China.',
  waypoints: [{ name: 'Hong Kong', lat: 22.2818333, lng: 114.1582831 }],
  sources: hongKong1997.sources,
};

const hongKong1997PlaceLinks: EraLink[] = [
  { lineId: 'hong_kong_1997_place', eventId: 'hong_kong_1997', at: 0 },
];

const abbottabad2011Place: EraLine = {
  id: 'abbottabad_2011_place',
  name: 'Abbottabad',
  from: '2011-05-02',
  to: '2011-05-02',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 2 May 2011 United States forces raided a compound in Abbottabad and killed Osama bin Laden there.',
  waypoints: [{ name: 'Abbottabad', lat: 34.1436136, lng: 73.2132747 }],
  sources: abbottabad2011.sources,
};

const abbottabad2011PlaceLinks: EraLink[] = [
  { lineId: 'abbottabad_2011_place', eventId: 'abbottabad_2011', at: 0 },
];

const srebrenica1995Place: EraLine = {
  id: 'srebrenica_1995_place',
  name: 'Srebrenica',
  from: '1995-07-11',
  to: '1995-07-11',
  domain: 'land',
  routeKind: 'site',
  mover: 'Bosnian Serbs',
  summary: 'In July 1995 Bosnian Serb forces took Srebrenica after an offensive that opened in the first week of the month.',
  waypoints: [{ name: 'Srebrenica', lat: 44.1063188, lng: 19.2952783 }],
  sources: srebrenica1995.sources,
};

const srebrenica1995PlaceLinks: EraLink[] = [
  { lineId: 'srebrenica_1995_place', eventId: 'srebrenica_1995', at: 0 },
];

const fallujah2004Place: EraLine = {
  id: 'fallujah_2004_place',
  name: 'Fallujah',
  from: '2004-11-07',
  to: '2004-11-07',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 7 November 2004 American, Iraqi, and British forces opened an assault on Fallujah.',
  waypoints: [{ name: 'Fallujah', lat: 33.3532137, lng: 43.7875674 }],
  sources: fallujah2004.sources,
};

const fallujah2004PlaceLinks: EraLink[] = [
  { lineId: 'fallujah_2004_place', eventId: 'fallujah_2004', at: 0 },
];

export const tonkin1964Place: EraLine = {
  id: 'tonkin_1964_place',
  name: 'Gulf of Tonkin',
  from: '1964-08-02',
  to: '1964-08-02',
  domain: 'sea',
  routeKind: 'site',
  mover: 'United States',
  summary: 'On 2 August 1964 United States destroyers in the Gulf of Tonkin reported a clash with North Vietnamese naval vessels.',
  waypoints: [{ name: 'Gulf of Tonkin', lat: 19.5001053, lng: 107.3644802 }],
  sources: tonkin1964.sources,
};

const tonkin1964PlaceLinks: EraLink[] = [
  { lineId: 'tonkin_1964_place', eventId: 'tonkin_1964', at: 0 },
];

const campDavid1978Place: EraLine = {
  id: 'camp_david_1978_place',
  name: 'Camp David',
  from: '1978-09',
  to: '1978-09',
  domain: 'land',
  routeKind: 'site',
  mover: 'United States',
  summary: 'In September 1978 Anwar Sadat and Menachem Begin negotiated the Camp David Accords at Camp David in Maryland.',
  waypoints: [{ name: 'Camp David', lat: 39.6487471, lng: -77.4650948 }],
  sources: campDavid1978.sources,
};

const campDavid1978PlaceLinks: EraLink[] = [
  { lineId: 'camp_david_1978_place', eventId: 'camp_david_1978', at: 0 },
];

const saigonHue1968Place: EraLine = {
  id: 'saigon_1968_place',
  name: 'Saigon and Huế',
  from: '1968-01-31',
  to: '1968-01-31',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'North Vietnam',
  summary: 'On 30 and 31 January 1968 communist forces struck across South Vietnam, including Saigon and Huế.',
  waypoints: [
    { name: 'Saigon', lat: 10.7737261, lng: 106.7166008 },
    { name: 'Huế', lat: 16.4639321, lng: 107.5863388 },
  ],
  sources: tetOffensive1968.sources,
};

const saigonHue1968PlaceLinks: EraLink[] = [
  { lineId: 'saigon_1968_place', eventId: 'tet_offensive_1968', at: 0 },
  { lineId: 'saigon_1968_place', eventId: 'tet_offensive_1968', at: 1 },
];

const mosul2014Place: EraLine = {
  id: 'mosul_2014_place',
  name: 'Fallujah to Mosul',
  from: '2014-06-10',
  to: '2014-06-10',
  domain: 'land',
  routeKind: 'march',
  mover: 'Islamic State',
  summary: 'Islamic State fighters took Fallujah in January 2014, and on 10 June 2014 they overran Mosul.',
  waypoints: [
    { name: 'Fallujah', lat: 33.3532137, lng: 43.7875674 },
    { name: 'Mosul', lat: 36.3415843, lng: 43.1291386 },
  ],
  sources: mosul2014.sources,
};

const mosul2014PlaceLinks: EraLink[] = [
  { lineId: 'mosul_2014_place', eventId: 'mosul_2014', at: 0 },
  { lineId: 'mosul_2014_place', eventId: 'mosul_2014', at: 1 },
];

const sarajevo1992Place: EraLine = {
  id: 'sarajevo_1992_place',
  name: 'Sarajevo',
  from: '1992-04-05',
  to: '1992-04-05',
  domain: 'land',
  routeKind: 'site',
  mover: 'Bosnian Serbs',
  summary: 'On 5 April 1992 Bosnian Serb forces began the siege of Sarajevo and surrounded the capital.',
  waypoints: [{ name: 'Sarajevo', lat: 43.8570713, lng: 18.4126147 }],
  sources: sarajevo1992.sources,
};

const sarajevo1992PlaceLinks: EraLink[] = [
  { lineId: 'sarajevo_1992_place', eventId: 'sarajevo_1992', at: 0 },
];

const kigali1994Place: EraLine = {
  id: 'kigali_1994_place',
  name: 'Kigali',
  from: '1994-04-06',
  to: '1994-04-06',
  domain: 'land',
  routeKind: 'site',
  mover: 'Rwanda',
  summary: 'On 6 April 1994 the president’s aircraft was shot down above Kigali as it came in to land.',
  waypoints: [{ name: 'Kigali', lat: -1.9534357, lng: 30.1140089 }],
  sources: kigali1994.sources,
};

const kigali1994PlaceLinks: EraLink[] = [
  { lineId: 'kigali_1994_place', eventId: 'kigali_1994', at: 0 },
];

const jerusalem1967Place: EraLine = {
  id: 'jerusalem_1967_place',
  name: 'Jerusalem and Gaza',
  from: '1967-06-05',
  to: '1967-06-05',
  domain: 'land',
  routeKind: 'corridor',
  mover: 'Israel',
  summary: 'On 5 June 1967 Israel opened the Six-Day War, and the fighting ran through East Jerusalem and the Gaza Strip.',
  waypoints: [
    { name: 'Jerusalem', lat: 31.7788472, lng: 35.2257856 },
    { name: 'Gaza', lat: 31.512868, lng: 34.458136 },
  ],
  sources: sixDayWar1967.sources,
};

const jerusalem1967PlaceLinks: EraLink[] = [
  { lineId: 'jerusalem_1967_place', eventId: 'six_day_war_1967', at: 0 },
  { lineId: 'jerusalem_1967_place', eventId: 'six_day_war_1967', at: 1 },
];

const khankendi2023Place: EraLine = {
  id: 'khankendi_2023_place',
  name: 'Khankendi',
  from: '2023-09',
  to: '2023-09',
  domain: 'land',
  routeKind: 'site',
  mover: 'Azerbaijan',
  summary: 'In September 2023 Azerbaijan attacked Nagorno-Karabakh and shelled the regional capital, Khankendi, known to Armenians as Stepanakert.',
  waypoints: [{ name: 'Khankendi', lat: 39.8182184, lng: 46.7510630 }],
  sources: [
    { url: 'https://www.bbc.com/news/world-europe-66863702', publisher: 'BBC' },
    { url: 'https://www.aljazeera.com/features/2023/10/4/khankendi-deserted-after-azerbaijan-defeats-armenian-separatists', publisher: 'Al Jazeera' },
  ],
};

const khankendi2023PlaceLinks: EraLink[] = [
  { lineId: 'khankendi_2023_place', eventId: 'karabakh_2023', at: 0 },
];

const october72023Place: EraLine = {
  id: 'october_7_2023_place',
  name: 'Be’eri',
  from: '2023-10-07',
  to: '2023-10-07',
  domain: 'land',
  routeKind: 'site',
  mover: 'Hamas',
  summary: 'On 7 October 2023 Hamas fighters attacked Kibbutz Be’eri, close to the Gaza Strip.',
  waypoints: [{ name: 'Be’eri', lat: 31.4241619, lng: 34.4911156 }],
  sources: october72023.sources,
};

const october72023PlaceLinks: EraLink[] = [
  { lineId: 'october_7_2023_place', eventId: 'october_7_2023', at: 0 },
];

const imjin1951Place: EraLine = {
  id: 'imjin_1951_place',
  name: 'Solma-ri',
  from: '1951-04-22',
  to: '1951-04-25',
  domain: 'land',
  routeKind: 'site',
  mover: 'China',
  summary: 'From 22 to 25 April 1951 Chinese infantry crossed the Imjin and surrounded the Gloucestershire battalion at Solma-ri.',
  waypoints: [{ name: 'Solma-ri', lat: 37.9392313, lng: 126.9452540 }],
  sources: imjin1951.sources,
};

const imjin1951PlaceLinks: EraLink[] = [
  { lineId: 'imjin_1951_place', eventId: 'imjin_1951', at: 0 },
];

const kashmir1965Place: EraLine = {
  id: 'kashmir_1965_place',
  name: 'Haji Pir Pass',
  from: '1965-08',
  to: '1965-08',
  domain: 'land',
  routeKind: 'site',
  mover: 'Pakistan',
  summary: 'In August 1965 Pakistani forces entered Kashmir, and Indian troops later took Haji Pir pass in the fighting that followed.',
  waypoints: [{ name: 'Haji Pir Pass', lat: 33.9637899, lng: 74.0695271 }],
  sources: kashmir1965.sources,
};

const kashmir1965PlaceLinks: EraLink[] = [
  { lineId: 'kashmir_1965_place', eventId: 'kashmir_1965', at: 0 },
];

const sinoVietnamese1979March: EraLine = {
  id: 'dong_dang_lang_son_1979_march',
  name: 'Đồng Đăng to Lạng Sơn',
  from: '1979-02-17',
  to: '1979-03',
  domain: 'land',
  routeKind: 'march',
  mover: 'China',
  summary: 'In February 1979 Chinese troops attacked Đồng Đăng and then pressed on to Lạng Sơn.',
  waypoints: [
    { name: 'Đồng Đăng', lat: 21.9500877, lng: 106.6982344 },
    { name: 'Lạng Sơn', lat: 21.8510536, lng: 106.7621812 },
  ],
  sources: sinoVietnamese1979.sources,
};

const sinoVietnamese1979MarchLinks: EraLink[] = [
  { lineId: 'dong_dang_lang_son_1979_march', eventId: 'sino_vietnamese_1979', at: 0 },
  { lineId: 'dong_dang_lang_son_1979_march', eventId: 'sino_vietnamese_1979', at: 1 },
];

export const SINCE_1945_PLACE_LINES: EraLine[] = [
  ...placed.map((item) => item.line),
  falklands1982March,
  inchonSeoul1950March,
  kirkukMosul2003March,
  saigon1975March,
  mazarKabul2001March,
  portSaid1956March,
  khorramshahr1980Place,
  belgrade1999Place,
  beirut1982Place,
  kargil1999Place,
  iranHostage1979Place,
  beirut2006Place,
  grozny1995Place,
  aleppo2016Place,
  kyrenia1974Place,
  berlinAirlift1948Place,
  mogadishu1993Place,
  diliBaucau1975March,
  havana1959Place,
  pusan1950Place,
  vukovar1991Place,
  bucharest1989Place,
  phnomPenh1979Place,
  moscow1991Place,
  homsDamascus2024March,
  tskhinvali2008Place,
  amman1970Place,
  tawangBomdila1962March,
  santoDomingo1965Place,
  rostovVoronezh2023March,
  hue1968Place,
  managua1979Place,
  kabul1996Place,
  khartoum2023Place,
  gao2013Place,
  tripoli2011Place,
  raqqa2017Place,
  beirut1983Place,
  libya1986Place,
  cairo2011Place,
  paarlCapeTown1990March,
  lisbon1974Place,
  naypyidaw2021Place,
  tunis2011Place,
  shusha2020Place,
  sirte2011Place,
  kampala1979Place,
  munich1972Place,
  gdansk1980Place,
  parisPeace1973Place,
  kentState1970Place,
  derry1972Place,
  mumbai2008Place,
  cairo1981Place,
  manila1986Place,
  aden2000Place,
  prague1989Place,
  telAviv1995Place,
  mariupol2022Place,
  kherson2022Place,
  nairobi1998Place,
  kilinochchiMullaitivu2009March,
  marawi2017Place,
  halabja1988Place,
  knin1995Place,
  mosul2017Place,
  baghdad2020Place,
  madrid2004Place,
  beslan2004Place,
  izium2022Place,
  lamSon1971Place,
  tehran1979Place,
  entebbe1976Place,
  baghdad2003Place,
  hagaru1950Place,
  kabul2021Place,
  simferopol2014Place,
  newYork2001Place,
  phnomPenh1975Place,
  santiago1973Place,
  berlin1989Place,
  beijing1989Place,
  dhaka1971Place,
  baghdad1991Place,
  hongKong1997Place,
  abbottabad2011Place,
  srebrenica1995Place,
  fallujah2004Place,
  mosul2014Place,
  tonkin1964Place,
  campDavid1978Place,
  saigonHue1968Place,
  sarajevo1992Place,
  kigali1994Place,
  jerusalem1967Place,
  khankendi2023Place,
  october72023Place,
  sinoVietnamese1979March,
  tehran1980Place,
  imjin1951Place,
  kashmir1965Place,
  baghuz2019Place,
  paris1962Place,
  hamburgerHill1969Place,
  iaDrang1965Place,
];
export const SINCE_1945_PLACE_LINKS: EraLink[] = [
  ...placed.map((item) => item.link),
  ...falklands1982MarchLinks,
  ...inchonSeoul1950MarchLinks,
  ...kirkukMosul2003MarchLinks,
  ...mazarKabul2001MarchLinks,
  ...saigon1975MarchLinks,
  ...portSaid1956MarchLinks,
  ...khorramshahr1980PlaceLinks,
  ...belgrade1999PlaceLinks,
  ...beirut1982PlaceLinks,
  ...kargil1999PlaceLinks,
  ...iranHostage1979PlaceLinks,
  ...beirut2006PlaceLinks,
  ...grozny1995PlaceLinks,
  ...aleppo2016PlaceLinks,
  ...kyrenia1974PlaceLinks,
  ...berlinAirlift1948PlaceLinks,
  ...mogadishu1993PlaceLinks,
  ...diliBaucau1975MarchLinks,
  ...havana1959PlaceLinks,
  ...pusan1950PlaceLinks,
  ...vukovar1991PlaceLinks,
  ...bucharest1989PlaceLinks,
  ...phnomPenh1979PlaceLinks,
  ...moscow1991PlaceLinks,
  ...homsDamascus2024MarchLinks,
  ...tskhinvali2008PlaceLinks,
  ...amman1970PlaceLinks,
  ...tawangBomdila1962MarchLinks,
  ...santoDomingo1965PlaceLinks,
  ...rostovVoronezh2023MarchLinks,
  ...hue1968PlaceLinks,
  ...managua1979PlaceLinks,
  ...kabul1996PlaceLinks,
  ...khartoum2023PlaceLinks,
  ...gao2013PlaceLinks,
  ...tripoli2011PlaceLinks,
  ...raqqa2017PlaceLinks,
  ...beirut1983PlaceLinks,
  ...libya1986PlaceLinks,
  ...cairo2011PlaceLinks,
  ...paarlCapeTown1990MarchLinks,
  ...lisbon1974PlaceLinks,
  ...naypyidaw2021PlaceLinks,
  ...tunis2011PlaceLinks,
  ...shusha2020PlaceLinks,
  ...sirte2011PlaceLinks,
  ...kampala1979PlaceLinks,
  ...munich1972PlaceLinks,
  ...gdansk1980PlaceLinks,
  ...parisPeace1973PlaceLinks,
  ...kentState1970PlaceLinks,
  ...derry1972PlaceLinks,
  ...mumbai2008PlaceLinks,
  ...cairo1981PlaceLinks,
  ...manila1986PlaceLinks,
  ...aden2000PlaceLinks,
  ...prague1989PlaceLinks,
  ...telAviv1995PlaceLinks,
  ...mariupol2022PlaceLinks,
  ...kherson2022PlaceLinks,
  ...nairobi1998PlaceLinks,
  ...kilinochchiMullaitivu2009MarchLinks,
  ...marawi2017PlaceLinks,
  ...halabja1988PlaceLinks,
  ...knin1995PlaceLinks,
  ...mosul2017PlaceLinks,
  ...baghdad2020PlaceLinks,
  ...madrid2004PlaceLinks,
  ...beslan2004PlaceLinks,
  ...izium2022PlaceLinks,
  ...lamSon1971PlaceLinks,
  ...tehran1979PlaceLinks,
  ...entebbe1976PlaceLinks,
  ...baghdad2003PlaceLinks,
  ...hagaru1950PlaceLinks,
  ...kabul2021PlaceLinks,
  ...simferopol2014PlaceLinks,
  ...newYork2001PlaceLinks,
  ...phnomPenh1975PlaceLinks,
  ...santiago1973PlaceLinks,
  ...berlin1989PlaceLinks,
  ...beijing1989PlaceLinks,
  ...dhaka1971PlaceLinks,
  ...baghdad1991PlaceLinks,
  ...hongKong1997PlaceLinks,
  ...abbottabad2011PlaceLinks,
  ...srebrenica1995PlaceLinks,
  ...fallujah2004PlaceLinks,
  ...mosul2014PlaceLinks,
  ...tonkin1964PlaceLinks,
  ...campDavid1978PlaceLinks,
  ...saigonHue1968PlaceLinks,
  ...sarajevo1992PlaceLinks,
  ...kigali1994PlaceLinks,
  ...jerusalem1967PlaceLinks,
  ...khankendi2023PlaceLinks,
  ...october72023PlaceLinks,
  ...sinoVietnamese1979MarchLinks,
  ...tehran1980PlaceLinks,
  ...imjin1951PlaceLinks,
  ...kashmir1965PlaceLinks,
  ...baghuz2019PlaceLinks,
  ...paris1962PlaceLinks,
  ...hamburgerHill1969PlaceLinks,
  ...iaDrang1965PlaceLinks,
];

export function since1945PlacesFor(eventIds: readonly string[]): { lines: EraLine[]; links: EraLink[] } {
  const wanted = new Set(eventIds);
  const links = SINCE_1945_PLACE_LINKS.filter((link) => wanted.has(link.eventId));
  const lineIds = new Set(links.map((link) => link.lineId));
  return {
    lines: SINCE_1945_PLACE_LINES.filter((line) => lineIds.has(line.id)),
    links,
  };
}
