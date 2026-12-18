import type { WW2Event } from './events-1938-1940';

export const EVENTS_1941_1942: WW2Event[] = [
  {
    id: 'afrikakorps_lands',
    date: '1941-02-11',
    precision: 'day',
    title: 'The Afrika Korps lands at Tripoli',
    kind: 'alliance',
    fronts: ['mediterranean'],
    countries: ['Germany', 'Italy', 'United Kingdom'],
    figures: ['hitler', 'mussolini', 'rommel'],
    note: 'The Deutsches Afrikakorps was formed on 11 January 1941 and Erwin Rommel was named to command it on 11 February, the day the first troops reached Tripoli; he arrived himself on the 12th with orders to hold Tripolitania by aggressive tactics. Aufklärungsbataillon 3 and Panzerjägerabteilung 39 landed on 14 February and were sent straight forward to the line east of Sirte. The 5th Light Division detrained in Naples between 10 February and 12 March and the 15th Panzer Division followed in the spring, while British intelligence at first underestimated the force that was arriving. General Italo Gariboldi replaced Marshal Graziani as Governor-General of Libya on 25 March.',
    levels: {
      primary: {
        cause: 'Italy’s army in North Africa had been wiped out, and Britain was free to take over all of Libya. Hitler did not want to lose Italy’s colony, because it would have brought the war to Italy sooner.',
        what: 'In February 1941 German soldiers and tanks began landing at the port of Tripoli. Their commander was Erwin Rommel, who was told to hold the ground he had and to attack as soon as he could.',
        consequence: 'Instead of one short victorious campaign, the desert war went on for two more years, and German soldiers had to be fed and fuelled across the sea for all of that time.',
      },
      secondary: {
        cause: 'Operation Compass had destroyed the Italian Tenth Army, and Hitler feared that if Libya fell, Britain and Turkey might join hands and the Balkans would be exposed. A “blocking force” was authorised in January.',
        what: 'The first German troops landed at Tripoli on 11 February 1941, followed over the next weeks by the reconnaissance battalion and anti-tank battalion of the 5th Light Division. Rommel arrived on 12 February with a thin force and wide orders. He used the delay caused by the slow unloading at Tripoli to move what he had forward to Sirte, and then, as soon as he had any armour at all, attacked.',
        consequence: 'A diversion intended to hold a front became a famous armoured war of manoeuvre, and one that tied down Axis shipping that was needed elsewhere. It also began the quarrel over priorities between the desert and the Russian front.',
      },
      university: {
        cause: 'Italian defeat exposed the Regio Esercito’s structural weakness — insufficient motor transport, anti-tank guns and signals — to a British force that had just demonstrated what combined-arms manoeuvre could do. OKW’s remedy was a limited, politically framed force under a commander chosen for audacity rather than logistics training, with the sea crossing to Libya unguarded in daylight.',
        what: 'Operation Sonnenblume put a cadre ashore at Tripoli from 11 February and a division piecemeal over the following month, in the teeth of an intelligence picture that credited the Germans with far less than was coming. Rommel’s decision to push to Sirte, and then to attack with incomplete formations, exploited British relief and redeployment to Cyrenaica, and established the pattern of the desert war — manoeuvre decisive at corps scale, and logistics decisive at operational scale.',
        consequence: 'The German presence in the Mediterranean turned a peripheral campaign into a permanent strategic commitment, deepened the air-and-submarine battle for the sea routes to Malta and Alexandria, and made the fall of Tobruk in June 1942 a matter of allied strategic consequence rather than of theatre importance.',
      },
    },
  },
  {
    id: 'operation_marita',
    date: '1941-04-06',
    precision: 'day',
    title: 'Germany invades Yugoslavia and Greece',
    kind: 'invasion',
    fronts: ['balkans'],
    countries: ['Germany', 'Yugoslavia', 'Greece', 'Italy', 'Bulgaria', 'Hungary'],
    figures: ['hitler', 'list'],
    note: 'Yugoslavia was defeated in eleven days; Tsolakoglou offered to surrender on 20 April; the armistice signed on 23 April 1941 took effect the next day, while the British evacuation (about 58,000 men) was still running and ended only on 30 April, with some 7,800 troops left behind. Crete fell in the first large-scale airborne assault, 20 May-1 June, at a cost of about 6,000 German paratrooper casualties.',
    levels: {
      primary: {
        cause: 'A coup in Yugoslavia overthrew the government that had joined the Axis, which made Hitler furious.',
        what: 'Germany attacked Yugoslavia and Greece in April 1941, with Italian forces and Bulgarian bases.',
        consequence: 'Both countries were carved up and occupied very brutally for the rest of the war.',
      },
      secondary: {
        cause: 'Yugoslavia acceded to the Tripartite Pact on 25 March 1941; the coup came two days later, on 27 March. Hitler saw this as an insult and ordered the destruction of Yugoslavia as a power.',
        what: 'Luftwaffe bombing devastated Belgrade (“Operation Punishment”) while armies advanced from Bulgaria, Romania and Austria. Greek forces, already fighting the Italians, were outflanked through Yugoslavia and British troops were evacuated.',
        consequence: 'Germany and its allies split the country; Serbia came under direct military administration while the Independent State of Croatia was proclaimed on 10 April, beginning a savage ethnic war. Crete fell at the beginning of June, giving Germany its southern flank before the attack on the USSR.',
      },
      university: {
        cause: 'The Balkan campaigns were strategically defensive in German terms — securing oilfields, airfields and lines of communication — but they consumed mobile forces and air fleets needed for Barbarossa, and they created the conditions for four years of anti-partisan warfare that tied down Axis divisions.',
        what: 'The occupation regime combined German military administration with Italian, Bulgarian, Hungarian and Albanian annexation, plus local collaborationist governments, producing overlapping jurisdictions and extreme repression from the outset.',
        consequence: 'Yugoslav and Greek resistance movements, communist-led in both cases but competing with royalist forces, grew because occupation policy was fiscally predatory and terror-based; this is why the Balkans remained a permanent drain on the Wehrmacht until 1944-45.',
      },
    },
  },
  {
    id: 'barbarossa',
    date: '1941-06-22',
    precision: 'day',
    title: 'Operation Barbarossa: Germany invades the Soviet Union',
    kind: 'invasion',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union', 'Romania', 'Finland', 'Hungary', 'Italy'],
    figures: ['hitler', 'stalin', 'zhukov', 'brauchitsch'],
    note: 'Germany and its allies committed about 3.8 million men, 3,350 tanks, 7,200 guns and 2,700 aircraft ' +
      'along a 2,900 km front. The western Soviet military districts had about 2.68 million men engaged; ' +
      'Soviet prisoners taken in 1941 alone exceeded 3 million.',
    levels: {
      primary: {
        cause: 'Hitler had always wanted land in the east for Germans and hated the communist Soviet Union.',
        what: 'In the early morning of 22 June 1941, German armies attacked the Soviet Union along a huge front, and the Luftwaffe destroyed Soviet planes on the ground.',
        consequence: 'The most terrible fighting of the whole war began in the east, and millions of prisoners and civilians died.',
      },
      secondary: {
        cause: 'Hitler believed the Soviet Union would collapse in weeks, freeing land and resources for a German empire, and he wanted to end the war before Britain could rearm with American help.',
        what: 'Three army groups pushed into the Baltic region, Belarus and Ukraine, encircling millions of Soviet soldiers at Minsk, Smolensk and Kiev. Stalin, who had ignored warnings, was paralysed for days.',
        consequence: 'Despite enormous losses, the Red Army did not collapse. By December the Germans were at the gates of Moscow, exhausted, and a Soviet counter-offensive pushed them back.',
      },
      university: {
        cause: 'Barbarossa was a war of annihilation from the planning stage: the Commissar Order, the Economic Guidelines for occupation, and the Hunger Plan envisaged the deliberate starvation of cities to feed the Wehrmacht and the Reich.',
        what: 'The encirclement battles of 1941 produced about 3.3 million Soviet prisoners, of whom roughly 2.8 million died in German custody by spring 1942. Mobile killing units (Einsatzgruppen) began mass shootings of Jews and communists from the first days.',
        consequence: 'Failure before Moscow in December 1941 ended any prospect of a quick victory and turned the eastern front into a war of attrition that absorbed over 70% of Wehrmacht losses for the rest of the conflict.',
      },
    },
  },
  {
    id: 'siege_leningrad',
    date: '1941-09-08',
    precision: 'day',
    title: 'Leningrad is cut off: the siege begins',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Soviet Union', 'Germany', 'Finland'],
    figures: ['zhukov', 'leeb', 'hitler'],
    note: 'The blockade lasted 872 days. Civilian deaths are estimated at about 630,000-1 million, the overwhelming majority from starvation; the daily bread ration fell to 125 grams in November-December 1941.',
    levels: {
      primary: {
        cause: 'German armies reached the outskirts of Leningrad and surrounded the city.',
        what: 'For nearly three years the city was cut off and bombarded, and people starved on tiny rations.',
        consequence: 'Around a million people died, mostly of hunger, but the city never surrendered.',
      },
      secondary: {
        cause: 'Hitler decided not to assault the city but to blockade it and starve it into submission, while Finnish armies advanced from the north.',
        what: 'From 8 September 1941 only Lake Ladoga remained open — the “Road of Life” across the frozen lake in winter. Food, fuel and raw materials ran out and people ate glue, leather and sawdust.',
        consequence: 'The Soviet counter-offensive of January 1943 opened a narrow land corridor, and the blockade was fully broken in January 1944. Leningrad became the great symbol of Soviet endurance.',
      },
      university: {
        cause: 'The decision to besiege rather than storm reflected both the perceived strength of the city’s defences and Hitler’s strategic priority of taking Ukraine and the Baltic economic zone; it also fitted the wider intention of depopulating the north-west of Russia.',
        what: 'Soviet counter-offensives in January 1942, 1942-43 (Iskra) and January 1944 (Leningrad-Novgorod) failed to clear the pocket quickly, so the civilian cost continued long after the front moved on.',
        consequence: 'The siege is central to Soviet war memory and to the postwar cult of the Great Patriotic War; historians continue to debate the responsibility of the Soviet command for the failure to evacuate enough of the population in 1941.',
      },
    },
  },
  {
    id: 'babi_yar',
    date: '1941-09-29',
    precision: 'day',
    title: 'Babi Yar: mass shooting at Kiev',
    kind: 'war_crime',
    fronts: ['eastern'],
    countries: ['Soviet Union', 'Germany'],
    figures: ['hitler', 'himmler'],
    note: 'Sonderkommando 4a of Einsatzgruppe C, with Order Police battalions and Ukrainian auxiliaries, shot 33,771 Jews over 29-30 September 1941. Total deaths at the ravine to 1943 are estimated at 100,000-150,000, including Roma, Soviet POWs and psychiatric patients.',
    levels: {
      primary: {
        cause: 'The Germans had taken the city of Kiev and wanted to kill all the Jewish people living there.',
        what: 'Over two days, tens of thousands of Jewish men, women and children were taken to a ravine called Babi Yar and shot.',
        consequence: 'It was one of the largest single mass shootings of the war, and for a long time the Soviet Union did not tell people what had really happened.',
      },
      secondary: {
        cause: 'After the capture of Kiev, the occupation authorities ordered the remaining Jewish population to assemble for “resettlement”, using a rumour of pogroms to make people come.',
        what: 'At Babi Yar, victims were ordered to give up their belongings, lie down in the ravine and were shot by machine-gun teams firing into the backs of those already dead.',
        consequence: 'Babi Yar became the symbol of the “holocaust by bullets” in the Soviet Union, and of the postwar suppression of the specifically Jewish character of the crime.',
      },
      university: {
        cause: 'The mass shooting followed a decision-making process in which Einsatzgruppe reports, the August 1941 instruction to kill Jewish commissars and partisans, and local collaboration converged into generalised murder of the Jewish population.',
        what: 'The killing at Babi Yar on 29-30 September was the largest single action of the Einsatzgruppen period, and was followed by systematic use of gas vans at Kiev in January 1942.',
        consequence: 'Babi Yar is a key case in the functionalist-intentionalist debate and in the historiography of collaboration; the Soviet extraordinary commission’s evidence on the site was suppressed at Nuremberg in favour of documents.',
      },
    },
  },
  {
    id: 'odessa_siege',
    date: '1941-08-08',
    precision: 'day',
    title: 'Romanian and German forces besiege Odessa',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Romania', 'Soviet Union', 'Germany'],
    figures: ['antonescu'],
    note: 'Romanian and German forces invested Odessa with about 340,000 men, the bulk of them Romanian; Romanian casualties to the fall of the city on 16 October were roughly 93,000. After the siege, Romanian troops shot between 19,000 and 25,000 Jews in and around the city.',
    levels: {
      primary: {
        cause: 'Romania had joined Germany’s attack on the Soviet Union to win back land it had lost the year before.',
        what: 'Romanian armies surrounded the Black Sea port of Odessa for two and a half months before taking it.',
        consequence: 'The defenders were evacuated by sea, and the Romanian army massacred thousands of Jewish residents after the city fell.',
      },
      secondary: {
        cause: 'Romania entered the war as Germany’s most important ally, hoping to recover Bessarabia and northern Bukovina, annexed by the USSR in June 1940.',
        what: 'Romanian forces attacked repeatedly with heavy losses; Soviet Coastal Army defended the city until it was evacuated to the Crimea in mid-October.',
        consequence: 'Odessa became a Soviet hero-city. The massacre that followed, and the deportations into Transnistria, showed that Romania carried out its own, locally initiated violence against Jews.',
      },
      university: {
        cause: 'Historians debate the extent of German direction versus Romanian initiative; the Odessa massacre of 22-24 October, ordered as reprisal for a Soviet mine explosion in the Romanian headquarters building in the city, is usually read as autonomous Romanian policy.',
        what: 'Transnistria became a Romanian-administered killing zone where an estimated 145,000-280,000 Jews died of shooting, starvation and typhus.',
        consequence: 'Romania is thus a central case for the study of secondary-axis agency and for postwar memory politics, since postwar communist Romania minimised the Romanian role in the Holocaust.',
      },
    },
  },
  {
    id: 'anglo_soviet_alliance',
    date: '1941-07-12',
    precision: 'day',
    title: 'Britain and the USSR ally against Germany',
    kind: 'alliance',
    fronts: ['politics'],
    countries: ['United Kingdom', 'Soviet Union'],
    figures: ['churchill', 'stalin', 'cripps'],
    note:
      'Two dates and no interval. The German invasion began on 22 June 1941 and the agreement was signed on 12 July, days several publishers print; any interval between them is arithmetic, so none is given here; two weeks is the arithmetic for neither count of the days between them. The agreement’s two clauses are printed alike by the document published by the Avalon Project and by the encyclopaedia, and the Avalon copy is signed “Moscow, the twelfth of July. nineteen hundred and forty-one”, while TheSecondWar.pl has Cripps and Molotov signing in the Kremlin. The encyclopaedia has the agreement valid until the end of the war against Nazi Germany; the document itself states no term, and the twenty years belong to the treaty that replaced it. The recognition of the Soviet frontiers so often attached to this agreement belongs to a secret protocol, and no copy of that protocol was reached here, so nothing is said about the Baltic frontier beyond that it was left unresolved. The supply protocol that followed came out of the conference which met in Moscow from 28 September to 1 October 1941 and was signed on 1 October by Beaverbrook, Harriman and Molotov, a day four publishers print; the monthly figures it promised are printed by two of them. The treaty that replaced the agreement, and the twenty-year clause in it, are dated 26 May 1942 on the document itself and by a university collection of the period’s documents, both writing it in the American order. The later conferences named above, and the postwar frontier settlement, are the atlas’s own summary, and no source read here gives their dates.',
    levels: {
      primary: {
        cause: 'Britain and the Soviet Union had distrusted each other, but both were now fighting Germany.',
        what:
          'Britain and the Soviet Union agreed to give each other aid of every kind and to make no separate peace; the agreement was signed at Moscow on 12 July 1941, after the German invasion of the Soviet Union.',
        consequence: 'The two very different countries became allies for the rest of the war.',
      },
      secondary: {
        cause:
          'Germany invaded the Soviet Union on 22 June 1941, and Britain had been at war with Germany since 3 September 1939. Each wanted what the other had: for Britain a partner that held the German army down in the east, for the Soviet Union a partner that would make no separate peace and could send supplies.',
        what: 'The Anglo-Soviet agreement of 12 July 1941, signed after Sir Stafford Cripps had arrived in Moscow as ambassador, bound neither side to make a separate peace.',
        consequence: 'It opened the way for Arctic convoys and, on 1 October 1941, for the First Protocol under Lend-Lease, the first agreed schedule of aid to the USSR, though the division of Poland and the Baltic frontiers remained unresolved.',
      },
      university: {
        cause: 'The alliance rested on a calculated asymmetry: Britain needed a continental ally to relieve pressure in 1941-42 and Stalin needed industrial supplies, while both sides deferred every political question.',
        what:
          'The agreement of 12 July 1941 is two clauses long: the two governments undertake to render each other “assistance and support of all kinds in the present war against Hitlerite Germany”, and to negotiate no armistice or peace “except by mutual agreement”. It was signed at Moscow by Cripps and Molotov. A treaty signed in London on 26 May 1942 replaced it and provides that, failing a postwar agreement, it “shall remain in force for a period of twenty years”.',
        consequence: 'The deferral set the agenda for Moscow (1942), Tehran (1943), Yalta (February 1945) and Potsdam, and it explains why the postwar frontier of Poland was settled by population transfer rather than negotiation.',
      },
    },
  },
  {
    id: 'moscow_counteroffensive',
    date: '1941-12-05',
    precision: 'day',
    title: 'Soviet counter-offensive before Moscow',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Soviet Union', 'Germany'],
    figures: ['zhukov', 'hitler', 'von_bock', 'guderian'],
    note: 'The Soviet counter-stroke on 5-6 December committed about 1.1 million men and 1,000 tanks against Army Group Centre, which was down to roughly 40-50% of its effective strength. German losses in the crisis exceeded 140,000, and on 19 December Hitler dismissed Brauchitsch and took personal command of the army.',
    levels: {
      primary: {
        cause: 'The German armies were exhausted, cold and over-extended just outside Moscow.',
        what: 'On 5 December 1941 fresh Soviet divisions, brought from Siberia, attacked and pushed the Germans back.',
        consequence: 'For the first time a German army was driven a long way back, and the quick victory was gone.',
      },
      secondary: {
        cause: 'German supply lines were stretched, autumn mud and then severe cold broke down vehicles, and Soviet intelligence from Richard Sorge in Tokyo showed that Japan would attack south, not north.',
        what: 'Zhukov’s counter-offensive struck the overstretched German flanks north and south of Moscow, driving the enemy back 100-250 km.',
        consequence: 'Hitler refused withdrawals and dismissed several senior commanders, including Brauchitsch, taking command of the army himself. Germany now faced a long war on two fronts.',
      },
      university: {
        cause: 'The failure of Taifun rests on the operational logic of 1941: the pause to encircle Kiev, the absence of winter equipment, the transport crisis caused by the difference in rail gauges, and the growth of Soviet partisan activity behind Army Group Centre.',
        what: 'Soviet losses were catastrophic (well over 500,000 casualties to April 1942) and several offensives were encircled themselves, yet the strategic result was decisive.',
        consequence: 'Moscow marked the end of the possibility of a negotiated peace based on fait accompli in the east, and it is conventionally treated alongside Stalingrad and El Alamein as one of the turning points of the war.',
      },
    },
  },
  {
    id: 'wannsee',
    date: '1942-01-20',
    precision: 'day',
    title: 'Wannsee Conference coordinates the “Final Solution”',
    kind: 'war_crime',
    fronts: ['politics', 'home'],
    countries: ['Germany'],
    figures: ['heydrich', 'himmler', 'hitler'],
    note: 'The surviving copy of the minutes (copy No. 16 of the thirty circulated) lists about 11 million Jews in Europe and the Soviet Union as targets for “evacuation to the East”. By January 1942 mass shootings in the occupied East had already killed more than half a million Jews, and the Chełmno gas-van site had been running since December 1941; the conference regulated the bureaucratic co-ordination of deportation across the rest of Europe.',
    levels: {
      primary: {
        cause: 'By 1942 the Nazi leaders had decided to murder all the Jewish people in Europe.',
        what: 'Senior officials met at a villa at Wannsee, near Berlin, to organise how the deportations would be run across Europe.',
        consequence: 'It made the killing a planned, office-managed programme covering the whole continent.',
      },
      secondary: {
        cause: 'Mass shootings by Einsatzgruppen in the east had begun in 1941, and the regime wanted a Europe-wide plan for deportation and murder under SS direction.',
        what: 'Reinhard Heydrich chaired fifteen senior officials and secretaries of state at a villa near Berlin. The minutes used euphemisms such as “labour in the East” and “natural reduction”.',
        consequence: 'Within months the extermination camps of Operation Reinhard were killing hundreds of thousands a week, and deportations began from France, the Netherlands and elsewhere.',
      },
      university: {
        cause: 'The conference illustrates the “polycratic” character of the Nazi state and the role of bureaucratic competition; whether it decided or merely recorded an existing decision remains a central historiographical question, with most scholars holding that the gassing programme had already begun.',
        what: 'The protocols reveal the extent of inter-departmental co-operation, including the judiciary and the foreign office, and the unresolved disputes over Mischlinge and over Jews in the General Government and the protectorates.',
        consequence: 'Wannsee has become the iconic documentary evidence for the systematic, administrative character of the Holocaust, and the villa itself the principal German memorial and education site.',
      },
    },
  },
  {
    id: 'battle_atlantic',
    date: '1942-01-13',
    precision: 'day',
    title: 'Operation Paukenschlag: U-boats attack the American Atlantic coast',
    kind: 'battle',
    fronts: ['atlantic', 'home'],
    countries: ['Germany', 'United Kingdom', 'United States'],
    figures: ['donitz', 'churchill'],
    note:
      'The date on this card, 13 January 1942, is the first night of Operation Paukenschlag: the Wikipedia article on the battle says the first U-boats reached United States waters on 13 January 1942, and Codenames.info gives the same day for the arrival off the American coast, though that page’s own summary table dates the operation from 11 January 1942. The 609 ships of 3.1 million tons for the loss of 22 U-boats is the Axis submarine total for the Second Happy Time of January to August 1942, printed both by the Wikipedia article on that period and by Codenames.info; it is not the figure for the whole Battle of the Atlantic. Total U-boat losses for May 1943 are disputed: 43 boats, said to be 25 per cent of the operational force, appear in the Wikipedia article on the battle and again in Wikipedia’s Black May article, which is one encyclopedia speaking twice; 40 boats, also given as 25 per cent, on uboat.net; and 42 on the same uboat.net page’s own roll of losses for the month, with 1,832 men killed. The lifting of the wolfpacks is dated 24 May 1943 by Wikipedia’s Black May article, and no second account has been found for that day. Figures of 41 U-boats lost in May 1943 and about 640,000 tons a month for the sinkings of July to September 1942 are in circulation; no source used here prints either figure.',
    levels: {
      primary: {
        cause: 'German submarines tried to starve Britain by sinking the ships that brought it food and weapons.',
        what: 'In 1942 U-boats sank huge numbers of merchant ships, especially off the American coast, where there was little defence.',
        consequence: 'Britain nearly ran out of supplies, but escort convoys, radar and code-breaking eventually beat the U-boats.',
      },
      secondary: {
        cause:
          'Dönitz sent wolfpacks to the thinly protected American coast after the United States entered the war without a blackout or coastal convoys.',
        what:
          'In the Second Happy Time of January to August 1942 the U-boats off the American coast sank 609 ships of 3.1 million tons for the loss of 22 U-boats, until convoys, a blackout and air patrols cut the toll.',
        consequence: 'Allied shipbuilding, escort carriers, hedgehog mortars, centimetric radar and the capture of Enigma materials reversed the balance by mid-1943, allowing the invasion build-up in Britain.',
      },
      university: {
        cause: 'The campaign is the central case study in industrial attrition and signals intelligence: B-DIU traffic analysis and Ultra intercepts shaped routing, while German U-boat strength was diverted by the Mediterranean and the Russian campaign.',
        what:
          'The crisis of March 1943 and the defeat of the North Atlantic wolfpacks in May 1943 forced tactical dispersal and the withdrawal of the wolves from the main routes.',
        consequence: 'The outcome of the battle decided whether Britain could be used as a base at all; it also established the convoy system and mass-produced escort vessels as the model of later maritime air-subsurface warfare.',
      },
    },
  },
  {
    id: 'siege_sevastopol',
    date: '1942-07-04',
    precision: 'day',
    title: 'German and Romanian forces take Sevastopol',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Romania', 'Soviet Union'],
    figures: ['manstein'],
    note: 'Operation Störfang used some 150,000 Axis troops and enormous artillery, including the 80 cm Gustav gun. Soviet losses in the Crimea in 1941-42 exceeded 450,000, of whom about 95,000 were captured in July 1942.',
    levels: {
      primary: {
        cause: 'Sevastopol was the main naval base of the Soviet Black Sea Fleet, so Hitler wanted to destroy it.',
        what: 'After 250 days of siege and heavy bombing, the city fell to German and Romanian troops.',
        consequence: 'Germany gained control of the Crimean coast and could push deeper into the Caucasus for oil.',
      },
      secondary: {
        cause: 'Hitler insisted on taking the whole Crimea, partly to protect Romanian oil and partly for prestige.',
        what: 'Manstein’s Eleventh Army used super-heavy artillery and constant air attack before storming the city on 29-30 June 1942.',
        consequence: 'The fall of Sevastopol freed Manstein’s Eleventh Army, which Hitler at once switched north to the assault on Leningrad, and opened the way for the 1942 drive towards Stalingrad and the Caucasus oilfields.',
      },
      university: {
        cause: 'The siege demonstrates the operational cost of Hitler’s simultaneous-objective strategy and the Luftwaffe’s role as decisive siege artillery, with Luftflotte 4 concentrated on a single fortified port.',
        what: 'The Soviet evacuation of the Kuban bridgehead and the loss of the separate Primorsky Army deprived the Stavka of seasoned formations before Operation Blue.',
        consequence: 'Hitler awarded Manstein a field marshal’s baton; the success proved strategically hollow, since the subsequent drive on the Volga outran its supply lines.',
      },
    },
  },
  {
    id: 'operation_blue',
    date: '1942-06-28',
    precision: 'day',
    title: 'German summer offensive towards the Volga and the Caucasus',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union', 'Romania', 'Hungary', 'Italy'],
    figures: ['hitler', 'stalin', 'paulus', 'chuykov'],
    note: 'Case Blue split Army Group South into armies advancing to the Volga and to the Caucasus. By July Germany had committed 15 allied divisions — Italian, Romanian and Hungarian — to hold a flank 400 km long, a critical vulnerability exploited in November.',
    levels: {
      primary: {
        cause: 'Germany needed oil, and the oilfields of the Caucasus were Hitler’s main goal for 1942.',
        what: 'In the summer of 1942 the Germans attacked south-east, reaching the river Don and the city of Stalingrad.',
        consequence: 'The advance stretched German lines so far that they could not hold them when the Soviets counter-attacked.',
      },
      secondary: {
        cause: 'After Moscow, Hitler accepted his generals’ view that a southern blow towards the oil of Maikop, Grozny and Baku was more feasible than another attack on Moscow.',
        what: 'The offensive broke through in Ukraine, drove to the Don and reached the Volga at Stalingrad by August, while another army group pushed into the Caucasus mountains.',
        consequence: 'German supply lines became impossibly long, and Romanian, Italian and Hungarian units were left to hold the flanks — exactly the weak points the Soviets would attack in November.',
      },
      university: {
        cause: 'The 1942 campaign reflected the economic logic of the German war effort after the failure of Barbarossa, and Hitler’s Directive 41 explicitly linked the eastern objective to oil and to disrupting Soviet transport along the Volga.',
        what: 'The diversion of Fourth Panzer Army eastwards to help Paulus in September slowed the advance in the Caucasus, illustrating the operational incoherence of splitting Army Group South.',
        consequence: 'The over-extension of the allied contingents — Romanian Third and Fourth Armies, Italian Eighth, Hungarian Second — was the decisive weakness exploited by Uranus and Little Saturn.',
      },
    },
  },
  {
    id: 'grossaktion_warschau',
    date: '1942-07-22',
    precision: 'day',
    title: 'The “Great Action”: the Warsaw Ghetto deported to Treblinka',
    kind: 'war_crime',
    fronts: ['eastern'],
    countries: ['Germany', 'Poland'],
    figures: ['himmler'],
    note:
      'How many people were taken is the disputed figure: the United States Holocaust Memorial Museum’s chronology of Treblinka says around 265,000 Jews were deported from the Warsaw ghetto to Treblinka II from July until 5 September 1942; Encyclopædia Britannica says about 265,000 between July and September; POLIN says nearly 300,000 within two months of 22 July; and the Wikipedia article on the action gives 254,000 to 265,000 sent to Treblinka, or at least 300,000 by different accounts. This card prints about 265,000, the figure three publishers give. On the dates: POLIN and Encyclopædia Britannica give 22 July 1942 as the day the deportations began; the Wikipedia article on the action says the camp received most of its victims between 23 July and 21 September 1942; and the museum’s chronology runs the deportations from July until 5 September 1942, so this card gives the beginning as 22 July and prints no end date. The museum’s chronology dates the killings at Treblinka from 23 July 1942. On how many were in the ghetto first, Wikipedia gives an initial 450,000 confined to 307 hectares (760 acres) and between 375,000 and 400,000 before the mass killings began, POLIN says the Germans squeezed over 400,000 Jews into the walled area, and Britannica says nearly 500,000 were living within its 840 acres (340 hectares) by the summer of 1942; this card prints none of these. The daily quota is 5,000 to 6,000 in the Wikipedia article, which says the shipments went on for eight weeks at 100 people to a cattle truck, while Britannica gives more than 5,000 Jews per day, so this card says only thousands. For those left behind, Britannica has only some 55,000 remaining in the ghetto and POLIN a mere 60,000 in the so-called residual ghetto in the autumn of 1942. Treblinka is put 80 km (50 mi) north-east of Warsaw by the Wikipedia article on the camp; the museum’s chronology gives about 50 miles from Warsaw for the rail junction of Malkinia rather than for Treblinka itself, and the two are not the same place. Himmler’s order to the Higher SS and Police Leader is dated 19 July 1942 by Wikipedia and by the museum’s chronology. Adam Czerniaków, chairman of the Jewish Council, took his own life on 23 July, the day after he was told to prepare a transport of 6,000 people a day, on Wikipedia’s timeline of the action. The figures 11,000 and 20,000 that appear in the Treblinka accounts are foreign Jews and Jews from Thrace and Macedonia deported to Treblinka, not people shot in Warsaw. Figures of 254,000 deported, a distance of 100 km, an order dated 16 July, and 11,000 to 20,000 people shot in the ghetto are in circulation; no source used here prints any of them.',
    levels: {
      primary: {
        cause: 'Germany had shut the Jews of Warsaw into a crowded district of the city, and in the summer of 1942 decided to send them all away.',
        what:
          'From 22 July, German police and their helpers forced thousands of Jewish men, women and children each day to march to a railway loading yard and put them in goods wagons bound for Treblinka, a killing site north-east of Warsaw.',
        consequence:
          'Almost nobody came back. The ghetto was emptied, and the people kept alive in what was left of it were the ones used for work.',
      },
      secondary: {
        cause:
          'By mid-1942 the SS had built extermination camps in the Lublin district and wanted them used. The Warsaw Ghetto, the largest of the Nazi ghettos, was chosen first, on an order Himmler gave on 19 July.',
        what:
          'The Jewish Council was told to supply a daily quota of names for “resettlement in the east”. Its chairman Adam Czerniaków took his own life the next day. For weeks trains left the Umschlagplatz loading yard; Jewish police were forced to help round people up, and smugglers risked death to bring food back in.',
        consequence:
          'About 265,000 people were deported, most of them in the first weeks of Treblinka’s operation. The workers kept alive founded the Jewish Combat Organisation on 28 July, while the trains were still running, and began storing the pistols and homemade bombs they used in the uprising of April 1943.',
      },
      university: {
        cause:
          'The Grossaktion was the largest single operation of Operation Reinhard, whose killing centres had been built for that purpose alone. Its timing in Warsaw is tied to Himmler’s order of 19 July to the SS and police leader of the General Government; the release of housing and of registered labour for the German administration was an argument used by the participants themselves.',
        what:
          'The mechanics depended on German direction and on Jewish compulsion: the Jewish Order Service did the street-level roundups under the threat that the Council itself would be deported, and the process was described to its victims as resettlement. That deception is the empirical core of the postwar debate about the Jewish Councils, which cannot be reduced to “collaboration” without attending to it.',
        consequence:
          'Warsaw became both the model and the argument. Armed resistance became possible only after the majority of the ghetto’s population had already been murdered, which is the chronology of the Holocaust in Poland, and the postwar debates over the Councils are still conducted in those terms.',
      },
    },
  },
  {
    id: 'el_alamein_1',
    date: '1942-07-01',
    precision: 'day',
    title: 'First Battle of El Alamein: Rommel is stopped in Egypt',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['Germany', 'Italy', 'United Kingdom', 'South Africa', 'Australia'],
    figures: ['rommel', 'auchinleck'],
    note: 'El Alamein lies between the sea and the impassable Qattara Depression, a 64 km front that made outflanking impossible. Rommel’s advance reached within 65 km of Alexandria before exhausting its fuel.',
    levels: {
      primary: {
        cause: 'The German-Italian army in North Africa was pushing towards the Suez Canal and the oil of the Middle East.',
        what: 'At El Alamein in Egypt, the British Eighth Army stopped Rommel’s advance in a place where he could not go around.',
        consequence: 'The Axis was prevented from reaching the Suez Canal and the Middle East oilfields.',
      },
      secondary: {
        cause: 'Rommel had driven the Eighth Army back to Egypt after the fall of Tobruk in June 1942, which had cost the British over 30,000 prisoners.',
        what: 'Auchinleck fought a defensive battle in the Alamein line in early July and again in late August, using minefields and the Qattara Depression to protect the flanks.',
        consequence: 'The Axis advance ran out of fuel and men. The battle bought time for the arrival of Montgomery and American aid, and it ended any realistic hope of a junction between Rommel and the Germans at the Caucasus.',
      },
      university: {
        cause: 'The battle is a study in logistics: Axis tonnage through the Mediterranean was being destroyed by RAF and submarine attacks from Malta, so Panzerarmee Afrika could never accumulate the reserves for a decisive stroke.',
        what: 'Auchinleck’s generalship has been rehabilitated by recent scholarship, which stresses the operational strain on him of simultaneously commanding the defence of the Nile Delta.',
        consequence: 'The two battles of Alamein became the centre of British public memory of the war, a narrative that has obscured the material and manpower contribution of the Dominions and colonies to Eighth Army.',
      },
    },
  },
  {
    id: 'second_el_alamein',
    date: '1942-10-23',
    precision: 'day',
    title: 'Second El Alamein: the desert war turns',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'Germany', 'Italy', 'Egypt'],
    figures: ['montgomery', 'rommel'],
    note: 'The attack opened at 21:40 on 23 October with a barrage from about 1,000 guns, the first twenty minutes a general bombardment before precision targets. Eighth Army had some 195,000 effectives and 1,046 tanks; Panzerarmee Afrika ~116,000 men (Playfair: 54,000 Italian + 50,000 German — roughly half), and under 300 serviceable tanks. The Axis minefields held some half a million mines. Axis losses were about 20,000 killed and wounded and some 30,000 prisoners; some 20,000-30,000 Axis troops were evacuated from Tunisia in January-May 1943 to fight again in Italy. The Commonwealth War Graves Commission records 7,240 Commonwealth burials at Alamein, about 6,480 of them identified.',
    levels: {
      primary: {
        cause: 'German and Italian armies had pushed across the desert to El Alamein, about 100 km west of Alexandria and the last place to stop them before Cairo and the Suez Canal, and Britain had to stop them there.',
        what: 'In October and November 1942 the British and Empire army attacked with far more guns, tanks and aircraft, and drove the Axis army back across the desert.',
        consequence: 'The Axis armies were pushed into Tunisia and surrendered there in May 1943. For people in Britain it was the first clear victory they had heard about in a long time.',
      },
      secondary: {
        cause: 'Rommel’s advance had been halted at the First Battle of El Alamein in July 1942, and the front settled on a 60 km neck of desert between the Qattara Depression and the sea, which could not be turned. Eighth Army was rebuilt under Alexander and Montgomery from British and American shipments stockpiled in Egypt, while Axis convoys across the Mediterranean were being sunk — in October the Axis lost about a third of the tonnage that sailed.',
        what: 'Operation Lightfoot began on 23 October: engineers under fire cleared lanes through the minefields so that armour could pass at night. Ten days of “crumbling” attacks followed, and the break came on 2 November, when Operation Supercharge on the coastal strip broke through the Italian divisions of Trento, Trieste, Brescia and Pistoia. Rommel began a withdrawal west that he had to justify to Hitler afterwards.',
        consequence: 'Tobruk was retaken on 13 November, Benghazi on the 20th, Tripoli on 23 January, and Operation Torch landed behind the Axis on 8 November, so the enemy was squeezed between two armies and defeated in Tunisia in May 1943. El Alamein was presented in Britain as the turning point of the war; the tide had in fact already turned at Midway and at Stalingrad, but this was the victory in an open field that the British public and the armed forces had waited two years for.',
      },
      university: {
        cause: 'Alamein is the classic material battle, and the statistics make the point better than the legend: roughly 2:1 in men, better than 3:1 in serviceable armour, and complete air superiority with Coningham’s Desert Air Force flying some 1,500 sorties in the opening days. Planning rested on deception (Operation Bertram, with dummies photographed from the air), on flail tanks and mine rollers, and on Montgomery’s insistence on a set-piece “break-in” battle fought in a fixed order — deliberately not the mobile raiding the desert war had been.',
        what: 'The operational truth is that the northern breakthrough came when the Italian infantry divisions were destroyed in three days, not when the armour was engaged, and that the corps exploitation of 5-7 November was defeated by rain, mines and the absence of ports rather than by German resistance. Rommel’s armour survived because the pursuit was slow, which is the standard criticism of Montgomery and remains contested in the British staff-college literature.',
        consequence: 'Alamein opened North Africa, and with it the Mediterranean, which is why the Italian campaign followed in 1943; the campaign’s end in May also freed some 300,000 tons of Allied shipping for Overlord. Its memory needs two correctives. British propaganda smoothed over the arithmetic of material — Montgomery himself was unpopular with his corps commanders for that reason — and the battle was fought on a colonised coast, by an army containing Indian, South African, New Zealand, Polish, Free French, Greek and Moroccan formations, for an imperial line of communication, while Egyptian civilians were requisitioned and confined.',
      },
    },
  },
  {
    id: 'operation_uranus',
    date: '1942-11-19',
    precision: 'day',
    title: 'Operation Uranus: the encirclement of Stalingrad',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Soviet Union', 'Germany', 'Romania'],
    figures: ['zhukov', 'vasilevsky', 'paulus', 'hitler'],
    note: 'The encirclement trapped about 265,000 men of the Sixth Army and part of the Fourth Panzer Army. The Luftwaffe could deliver perhaps 100 tons of supplies a day against a requirement of 500. Of the roughly 91,000 who surrendered in January-February 1943, only about 5,000-6,000 ever returned home.',
    levels: {
      primary: {
        cause: 'The Germans were locked in a street battle in Stalingrad, and their weaker allies guarded the sides of their line.',
        what: 'On 19 November 1942 Soviet armies attacked the Romanian troops on the German flanks and closed a ring round the whole German Sixth Army.',
        consequence: 'The Germans inside were surrounded, starved and defeated — the biggest German disaster of the war so far.',
      },
      secondary: {
        cause: 'Soviet planners studied the vulnerable Romanian-held flanks north and south of Stalingrad during the autumn fighting and massed forces in secret.',
        what: 'The double pincer met at Kalach on 23 November, encircling Paulus’s army. Hitler refused a breakout and promised a Luftwaffe supply bridge that the Luftwaffe could not deliver.',
        consequence: 'The defeat at Stalingrad, followed by the surrender on 2 February 1943, transformed morale across Europe and made the German officer corps doubt final victory.',
      },
      university: {
        cause: 'Uranus is the first fully successful execution of deep operations doctrine by the Red Army since 1937, with maskirovka, artillery concentration and a deliberate choice of the weakest sector of the enemy front.',
        what: 'The success depended on the Stavka’s willingness to accept very high casualty rates in the holding battles inside Stalingrad while building up on the wings.',
        consequence: 'The disaster caused a political crisis in Germany — total mobilisation speech, Goebbels’s propaganda of “total war” — and it established Soviet operational ascendancy for the rest of the war even after the German recovery at Kharkov.',
      },
    },
  },
  {
    id: 'little_saturn_1942',
    date: '1942-12-16',
    precision: 'day',
    title: 'Little Saturn: the Italian Eighth Army is destroyed on the Don',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Soviet Union', 'Italy', 'Germany', 'Hungary', 'Romania'],
    figures: [],
    note: 'Stavka had planned a much larger “Saturn” whose ultimate objective was Rostov-on-Don; Stalin cut it down to Little Saturn, still aimed at the Don and Chir line, at Millerovo as a communications centre and at the Tatsinskaya airfield from which the Luftwaffe flew the Stalingrad pocket’s supplies. The operation ran from 16 to 30 December 1942. The Italian Eighth Army under General Gariboldi had been deployed in open steppe positions without the anti-tank equipment to deal with armour, and was outnumbered nine to one in some sectors; of about 130,000 men encircled, roughly 45,000 reached the 6th Panzer Division at Chertkovo. On 24 December the 24th Tank Corps reached Tatsinskaya and destroyed transport aircraft there. The relief attempt, Winter Storm, ended on 23 December; Koltso, the destruction of the Sixth Army, began on 10 January.',
    mapNote: 'The eastern front on this map is drawn as operation lines, not borders: every snapshot colours this ground Soviet. Find the line drawn for the Stalingrad encirclement of November 1942 and the December relief attempt; this fighting happened west of both, on the Don and the Chir, and has no line of its own.',
    levels: {
      primary: {
        cause: 'In November the Red Army had surrounded the German Sixth Army at Stalingrad. Germany tried to break in from outside, and the Red Army now attacked the armies that were guarding the flanks of the pocket — Italian, Romanian and Hungarian troops in the open steppe.',
        what: 'On 16 December 1942 Soviet guards armies attacked south from the Don and the Chir rivers. They cut through the Italian Eighth Army, surrounded about 130,000 men, took the rail centre of Millerovo and raided the airfield the Germans used to supply Stalingrad.',
        consequence: 'The attempt to relieve Stalingrad was given up. Italy lost the army it had sent to the Don, and the other allies of Germany began to see that the war in the east could be lost — three years before their own regimes did.',
      },
      secondary: {
        cause: 'After the encirclement of 23 November 1942, Stavka planned a much larger offensive called Saturn, whose prize was Rostov-on-Don; Stalin cut it to Little Saturn, keeping the Don and Chir front, the rail junction of Millerovo and the Tatsinskaya airfield as objectives. The Axis flanks were held by Italian, Romanian and Hungarian armies in steppe positions without the anti-tank weapons to fight armour, because the German effort had gone into the city.',
        what: 'Little Saturn began on 16 December 1942. The 1st and 3rd Guards Armies attacked from the north, encircling some 130,000 troops of the Italian Eighth Army on the Don against an odds of nine to one in places, and pushing to Millerovo; to the south the 28th Army threatened to enclose the German 1st Panzer Army. Manstein sent the 6th Panzer Division to the Italians; about 45,000 of the encircled men got out at Chertkovo. On 24 December Soviet tanks raided the Tatsinskaya airfield and destroyed transport aircraft there.',
        consequence: 'The German relief attempt ended on 23 December with the pocket’s fate settled, and Operation Koltso began on 10 January. The destruction of an entire Italian army, and damage to the Hungarian and Romanian formations beside it, made the eastern front a place where Germany’s allies now had to be defended — and where their governments began looking for a way out of the war.',
      },
      university: {
        cause: 'Little Saturn is the operation that turns the Stalingrad story from a German defeat into an Axis one, and the argument is about how far Stavka could have gone. Saturn proper aimed at Rostov; Stalin reduced it because the relief attempt of 12 December still had to be answered and because the Mars offensive outside Moscow had to be supported. That choice is the standard evidence for the argument that Soviet planning in the winter of 1942-43 was cautious; the operational record on the Italian front suggests the caution was about supply, not about nerve.',
        what: 'The campaign is worth reading for the way it was coordinated: the 1st and 3rd Guards Armies and the 5th Tank Army struck towards Morozovsk and Millerovo while the 28th and 51st Armies turned against the relief column, so that Winter Storm was met by the same offensive that broke the flank. The raid on Tatsinskaya on 24 December by the 24th Tank Corps destroyed the airlift’s infrastructure rather than the pocket’s defenders, which is what made the German decision of late December about aircraft as much as about tanks. The Italian units, outnumbered nine to one in places and short of anti-tank guns, resisted; the survivors counted 45,000 out of 130,000.',
        consequence: 'The political consequences outrun the operational ones. Italy lost the army it had committed to the eastern front, and the Hungarian and Romanian formations alongside it were mauled; from this month the German command had to hold a front with allies whose regimes were beginning to negotiate, which is why the campaigns of 1943-44 in this site are also about Romania, Hungary and Italy leaving the war. In Soviet memory the operation established the deep-battle template of attacking the flanks rather than the centre — the same pattern as at Berlin in 1945.',
      },
    },
  },
  {
    id: 'wintergewitter',
    date: '1942-12-12',
    precision: 'day',
    title: 'Wintergewitter: the failed relief of Stalingrad',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union'],
    figures: ['hoth', 'hitler', 'paulus'],
    note: 'Hoth’s Fourth Panzer Army advanced about 48 km to the Myshkova river before being stopped, roughly 50 km short of the pocket. The Soviet Operation Little Saturn of 16 December, aimed at the same flank armies, smashed the Italian Eighth Army and put a second relief attempt out of the question.',
    levels: {
      primary: {
        cause: 'The trapped German army at Stalingrad desperately needed help from outside.',
        what: 'A German relief force attacked towards the city in December but was stopped short of the ring.',
        consequence: 'The Sixth Army was left to its fate, and Paulus surrendered in January.',
      },
      secondary: {
        cause: 'Manstein argued that Paulus must at least be ready to break out westwards while a relief force attacked from the south-west.',
        what: 'On 12 December Hoth’s panzers pushed forward through snow and Soviet resistance, but Paulus, under standing orders from Hitler and lacking fuel, did not move.',
        consequence: 'The failure closed the last realistic chance to save the Sixth Army and showed how Hitler’s strategic direction and the army’s fuel shortage interacted.',
      },
      university: {
        cause: 'The debate over whether a breakout was feasible is contested: Manstein’s postwar account has been criticised for overstating the fuel problem and for deflecting responsibility from his own delays.',
        what: 'The Soviet Middle Don offensive by Vatutin’s Southwestern Front against the Italian Eighth Army forced Manstein to divert armour to hold the line.',
        consequence: 'Stalingrad produced the operational template for 1943-45 Soviet encirclements, and it destroyed the myth of the Wehrmacht’s invincibility among Germany’s allies, accelerating Italy’s and Romania’s search for exits from the war.',
      },
    },
  },
  {
    id: 'operation_torch',
    date: '1942-11-08',
    precision: 'day',
    title: 'Operation Torch: Anglo-American landings in North Africa',
    kind: 'invasion',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'United States', 'France', 'Germany', 'Italy'],
    figures: ['eisenhower', 'rommel', 'darlan'],
    note: 'Some 107,000 troops landed at three points on 8 November 1942. Vichy forces resisted for three days in North Africa before Admiral Darlan ordered a ceasefire; in Tunisia, German air superiority and rapid reinforcement produced a Kesselring bridgehead before the Allies could close it.',
    levels: {
      primary: {
        cause: 'The Western Allies wanted to attack Germany’s weaker partners and open a route to Italy, and Stalin kept demanding a second front.',
        what: 'American and British troops landed in French North Africa in November 1942.',
        consequence: 'Axis forces were eventually pushed out of Africa, giving the Allies bases for the invasion of Italy.',
      },
      secondary: {
        cause: 'Britain and the United States agreed to land in French Morocco and Algeria rather than France itself, since a cross-Channel invasion was impossible in 1942.',
        what: 'Vichy French forces initially resisted, and the Germans then occupied unoccupied France (Operation Anton, 11 November) and built up a bridgehead in Tunisia.',
        consequence: 'The campaign ended in May 1943 with 250,000 Axis prisoners — a second defeat on the scale of Stalingrad — and it gave the Western Allies their first experience of joint operations and combined amphibious logistics.',
      },
      university: {
        cause: 'Torch has been read both as strategic good sense and as a peripheral operation that delayed Overlord; the compromise reflected British preference for the Mediterranean and American fear of an unsupported Balkan adventure.',
        what: 'The Darlan bargain, followed by Darlan’s assassination on 24 December, and Giraud’s resulting quarrel with de Gaulle, determined the political shape of Free France and alienated de Gaulle.',
        consequence: 'Torch also brought the French army of Africa back into the war on the Allied side, some 300,000 men, which mattered more for the liberation of France in 1944 than the Anglo-American political quarrels suggest.',
      },
    },
  },

  /* ---- Months the timeline would otherwise show empty ---- */
  {
    id: 'compass_tobruk',
    date: '1941-01-22',
    precision: 'day',
    title: 'Tobruk falls: the Italian army in Cyrenaica is destroyed',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'Italy', 'Egypt', 'Australia', 'Germany'],
    figures: [],
    note: 'Operation Compass, planned as a five-day raid by 36,000 men under O’Connor, took Bardia on 5 ' +
      'January and Tobruk on 22 January with 25,000 prisoners; by 7 February, when Benghazi fell, the ' +
      'British official history counts 130,000 Italian prisoners and Wikipedia counts over 138,000, so no single total is given here. British losses in both accounts are 500 killed, 1,373 wounded and 55 missing. The advance was stopped in ' +
      'February because Greece had priority, and Rommel’s first counter-attack in March took most of the ' +
      'ground back.',
    levels: {
      primary: {
        cause: 'Italy had attacked Egypt from Libya, and the much smaller British army in Egypt decided to attack back rather than wait.',
        what: 'In January 1941 British, Indian and Australian troops stormed the fortified port of Tobruk and took 25,000 Italian soldiers prisoner in two days.',
        consequence: 'In six weeks Italy lost the army it had in Cyrenaica - and then had to be rescued by Germany, ' +
          'which sent Rommel and his tanks in February.',
      },
      secondary: {
        cause: 'The Italian Tenth Army had advanced into Egypt in September 1940 and then dug in around Sollum and Tobruk, holding a fortified camp rather than a defensive line, with poor transport and obsolete tanks.',
        what: 'Wavell and O’Connor attacked at night with the 7th Armoured Division and Indian infantry, by-passing strong points and fighting them from the rear; the Italian command lost control within two days.',
        consequence: 'Compass is the most complete victory Britain achieved in the war, and the reason it led nowhere is the reason the war went badly elsewhere: Churchill diverted the troops to Greece, and Hitler decided he had to bail Italy out in the Balkans and in Africa.',
      },
      university: {
        cause: 'The campaign is the standard case for quality over quantity in inter-arm combined-arms practice, and also for the limits of pursuit: O’Connor had no organic transport, so the Italian retreat was not cut off, and 25,000 prisoners at Tobruk could not be exploited into strategic decision.',
        what: 'The strategic consequence is the real subject. Compass produced the German decision to intervene - Hitler’s remarks of 11 January show he had already decided before the scale of the victory was known - and with it the Balkans campaign that delayed Barbarossa.',
        consequence: 'There is a serious historiographical argument, associated with Victorian writers on the “Mediterranean strategy” and revived after 1945, that the North African front was the war’s cheap victory; against it stands the fact that the desert absorbed German armour and air strength that could not be replaced and that it never threatened the Reich.',
      },
    },
  },
  {
    id: 'channel_dash',
    date: '1942-02-12',
    precision: 'day',
    title: 'The Channel Dash: three German capital ships escape from Brest',
    kind: 'battle',
    fronts: ['atlantic', 'air_war'],
    countries: ['Germany', 'United Kingdom'],
    figures: ['raeder'],
    note: 'Scharnhorst, Gneisenau and Prinz Eugen ran up Channel at 27 knots in daylight under an air umbrella, the Germans chose the best route to avoid British minefields; minesweepers cleared channels through British mines, in a degree of inter-service co-operation the German armed forces rarely managed. Fighter Command failed to intercept the capital ships in time - Bomber Command’s raids on the harbour had been planned as cover for a departure expected on 11 February. Scharnhorst and Gneisenau struck mines on 12 February, off the Dutch and Frisian coast — Scharnhorst twice and Gneisenau once. Churchill criticised the service chiefs in the Commons on 13 February.',
    levels: {
      primary: {
        cause: 'Three large German warships had been lying in the French port of Brest, where the Royal Navy could not easily reach them, and Germany wanted them home.',
        what: 'In February 1942 the three ships sailed straight through the English Channel in daylight, with fighter cover overhead, and got back to Germany.',
        consequence: 'The British public was shocked, because the Royal Navy had seemed to control these waters; the German ships were then damaged by mines and air attack and became much less useful.',
      },
      secondary: {
        cause: 'Based in Brest since March 1941, the battlecruisers and the heavy cruiser were a threat to Atlantic convoys and to the Home Fleet’s anchorage, but they were also within reach of Bomber Command and of mines.',
        what: 'The German operation combined air, naval and mine warfare planning, with a dense fighter umbrella flown the length of the route and destroyers meeting the ships off the Netherlands. British warning was late and the interception was uncoordinated.',
        consequence: 'The propaganda effect was real and short-lived: both battleships were damaged by mines during the dash, the three ships spent the rest of 1942 in repair yards or in Norwegian fjords, Gneisenau was crippled by a bomb in Brest harbour before she could sail again, and Scharnhorst was sunk off North Cape in December 1943.',
      },
      university: {
        cause: 'The action is usually treated as an embarrassment, but its significance for the air-land-sea argument is larger: it demonstrated that a determined air umbrella could neutralise surface superiority in coastal waters, which is the argument that made the Royal Navy so anxious about air power in 1942 when it was sent to the Far East.',
        what: 'British counter-measures - bombing the harbour, minelaying, and Coastal Command’s attack on the shipping channel - are the beginning of the long air campaign against the U-boat bases on the French coast.',
        consequence: 'The episode also matters for civil-military relations: the Commons debate of 13 February 1942, in which Churchill criticised the service chiefs in front of the House, is a documented case of a prime minister publicly disciplining his service chiefs, which is a useful counterweight to the image of wartime unanimity.',
      },
    },
  },
  {
    id: 'uboat_aces_1941',
    date: '1941-03-07',
    precision: 'day',
    title: 'March 1941: the escorts sink the U-boat aces, and Dönitz moves west',
    kind: 'battle',
    fronts: ['atlantic'],
    countries: ['United Kingdom', 'Germany'],
    figures: ['donitz'],
    note: 'The winter of 1940-41 was the high point of the U-boat campaign in the western approaches, and March 1941 was the month the Royal Navy began to take the battle back. The escort system had been rebuilt: permanent escort groups of destroyers and corvettes trained as formations at Tobermory in the Hebrides under Vice-Admiral Gilbert Stephenson; Western Approaches Command moved from Plymouth to Liverpool in February 1941 so that convoy control sat closer to the sea; work with Coastal Command aircraft improved, and in April the Admiralty took over operational control of them; and new short-wave radar, small enough for corvettes and aircraft and able to see a surfaced submarine in the dark, began to arrive. In early March, Günther Prien’s U-47 - the boat that had forced Scapa Flow in October 1940, credited with 31 ships sunk - failed to return from patrol; she was assessed as lost with all 45 crew to HMS Wolverine and Verity west of Ireland. In the battle of Convoy HX 112 the newly formed 3rd Escort Group, four destroyers and two corvettes, held off the U-boat pack. U-100 was detected by the primitive radar fitted to the destroyer HMS Vanoc, rammed and sunk; U-99 was caught shortly afterwards and her crew taken prisoner. Dönitz had lost his three leading aces - Prien, Schepke and Kretschmer - in a fortnight, and moved his wolf packs further west to catch convoys before their anti-submarine escort joined. The new strategy paid at first: in early April the pack found Convoy SC 26 before its escort arrived and sank ten ships, although another U-boat was lost.',
    mapNote: 'Look at the open water west of the British bases and of the aircraft that could cover a convoy. This fighting had no town or ridge in front of it; the ground was the ocean between the escorts’ fuel limits and the German Bight.',
    levels: {
      primary: {
        cause: 'German submarines were sinking more merchant ships than Britain could build, so the navy trained ships to guard the convoys.',
        what: 'In March 1941 the new escort groups sank the boats of Germany’s three most famous submarine commanders, and the U-boat leader moved his attacks further out to sea.',
        consequence: 'For a while the submarines found convoys before their guards arrived and sank many ships. Radar, more escorts and covering aircraft later turned the fight the other way.',
      },
      secondary: {
        cause: 'In 1940-41 the U-boats concentrated in packs against single convoys and sank shipping faster than Britain could replace it, while the escort force was still improvised. The answer was to form permanent escort groups of destroyers and the new corvettes, trained together at Tobermory; to move Western Approaches Command from Plymouth to Liverpool in February 1941, so that the officers who ran the convoys sat next to the convoy room; to work far more closely with the aircraft that covered them; and to fit short-wave radar that could detect a surfaced submarine in darkness.',
        what: 'In early March 1941 U-47, the Scapa Flow boat, did not return from patrol and all 45 of her crew were lost. Two weeks later, in the battle of Convoy HX 112, the new 3rd Escort Group of four destroyers and two corvettes held off a U-boat pack. The destroyer Vanoc detected U-100 by radar in the dark and rammed her, and U-99 was caught soon afterwards with her crew captured. Dönitz lost his three leading aces - Prien, Schepke and Kretschmer - and shifted the packs west to find convoys before their escorts joined.',
        consequence: 'The U-boat war did not end in March 1941, because Dönitz’s move west brought immediate success: Convoy SC 26 was found in early April before its escort arrived and ten ships went down. What had changed was the basis of the contest. Radar that could see a submarine on the surface, escorts that fought as trained units and air cover extending westward turned the Atlantic into an industrial and technical struggle over tonnage, range, sonar and codes, in which the celebrated individual commanders were replaceable and expendable.',
      },
      university: {
        cause: 'March 1941 is the hinge in the technological argument about the Battle of the Atlantic. The popular account credits Ultra intelligence, but in this period the decisive changes were tactical and sensor-based: centimetric radar small enough for corvettes and aircraft, escort groups trained as units rather than assembled ad hoc, and a single command headquarters for the Western Approaches. Dönitz’s own problem was the reverse - he had no sensor that could find a convoy and hold contact in poor weather, so he depended on air reconnaissance and on the weakness of the escorts’ range.',
        what: 'The loss of the three aces is also a biographical fallacy that the sources invite. Their boats were typical Type VIIs of the 7th Flotilla, and their deaths reflected the arrival of radar contact at night, when a U-boat on the surface - the only posture in which an attack could be made - could be seen and closed at speed. Escort losses and the arrival of new short-wave sets in 1941 mattered more to the campaign than the personalities, and the replacement crews had far fewer hours at sea than the men they succeeded.',
        consequence: 'The strategic consequence is contested. Dönitz moved the packs west to attack in the air and escort gap, and tonnage rose again in the spring, which shows that a tactical defeat in one month did not alter the arithmetic of the Atlantic; the gap, not the aces, was the exploitable weakness. The British response - extending escort to the full crossing in June 1941 and basing aircraft in Iceland - was a slow answer to a fast problem, and the campaign’s decision came only in 1943, after the sensors, support groups, very-long-range aircraft and codebreaking had all accumulated.',
      },
    },
  },
  {
    id: 'lend_lease',
    date: '1941-03-11',
    precision: 'day',
    title: 'Lend-Lease is signed',
    kind: 'alliance',
    fronts: ['politics', 'atlantic'],
    countries: ['United States', 'United Kingdom', 'Soviet Union', 'Canada'],
    figures: ['roosevelt', 'churchill'],
    note: 'The Act of 11 March 1941 authorised the transfer of defence articles to any country whose defence the President judged vital to the United States; $50.1 billion was eventually transferred, about $31.4 billion to Britain and the Commonwealth and $11.3 billion to the Soviet Union, the last mostly after Stalingrad. American shipments arrived at a cost: Atlantic shipping losses ran at about half a million tons a month through the spring of 1941.',
    levels: {
      primary: {
        cause: 'Britain had run out of money to buy American ships, planes and food, and the United States wanted to help without sending soldiers.',
        what: 'In March 1941 the American president Roosevelt signed a law letting America send war supplies to Britain and, after June, to the Soviet Union, to be paid for after the war.',
        consequence: 'The flow of lorries, aeroplanes, food, fuel and telephones kept the Soviet Union moving and the British economy fighting - and it ended American neutrality in everything but name.',
      },
      secondary: {
        cause: 'The 1939 Neutrality Act had to be revised after fall France; Roosevelt needed a way to arm Britain that could pass a Congress where isolationism was strong. The analogy he used was lending a garden hose to a neighbour whose house was on fire.',
        what: 'The Act allowed transfers on “lend-lease” terms with settlement deferred. After 22 June 1941 the Soviet Union was included, and the first Arctic convoys sailed in September 1941.',
        consequence: 'Lend-lease ended the possibility of an American-brokered peace, and it created a debt structure the United States deliberately refused to settle in a way that left Britain dependent after 1945 - a serious subject in British postwar economic history.',
      },
      university: {
        cause: 'The argument about how decisive Lend-Lease was for the USSR divides quantitatively: Soviet transport and industrial output were enormous in their own right, but The Studebaker US6 was a 2½-ton 6×6 carried the majority of Red Army logistics by 1944-45, and without tinned food, explosives, aviation fuel and railway equipment the 1944 offensive calendar is not reproducible.',
        what: 'The historiography also has to handle the fact that most aid arrived after the outcome had been decided, which is precisely the Soviet argument, and the counter-argument that the First and Second Protocols sustained the 1941-42 crisis when it was still open.',
        consequence: 'In a European-theatre reading, Lend-Lease belongs with the Battle of the Atlantic as one half of a single system: the aid was only real to the extent that ships got through, and the shipping battle of 1941-43 decided how much of the Act became hardware.',
      },
    },
  },
  {
    id: 'matapan_1941',
    date: '1941-03-28',
    precision: 'day',
    title: 'Cape Matapan: radar in a night action sinks three Italian cruisers',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'Australia', 'Italy'],
    figures: [],
    note: 'Admiral Iachino took Vittorio Veneto and most of the Italian heavy cruiser force to sea believing German intelligence that the Mediterranean Fleet had one operational battleship and no aircraft carrier; in fact Formidable and the three Queen Elizabeths were at sea. Albacores from Formidable torpedoed Vittorio Veneto on the morning of 28 March, and a second attack that evening crippled the cruiser Pola. Shortly after 22.00 the battleships and the 10th and 14th Destroyer Flotillas found the Italian squadron by radar and closed undetected; Fiume sank at 23.30, Zara was finished off by a torpedo from Jervis at 02.40 on 29 March, and the destroyers Vittorio Alfieri and Giosuè Carducci went down in the first five minutes. Italian ships had no radar, had not envisaged a night action, and their main batteries were not prepared. Up to 2,303 sailors were lost, most of them with Zara and Fiume; the sole British loss was one Albacore and its three-man crew. Cunningham had the survivors’ position broadcast on the merchant marine emergency band so that the hospital ship Gradisca could pick them up, and regretted, in his own words, that the battleship had escaped.',
    mapNote: 'The battle was fought on the water south-east of Cape Matapan, between the Greek mainland, Crete and the convoy route to Alexandria. The map draws frontiers on land, so look at the water between Greece, Crete and Alexandria: the sea lanes were the terrain here.',
    levels: {
      primary: {
        cause: 'The Italian fleet went out to attack ships carrying supplies to Greece, believing the British had too few big ships to answer.',
        what: 'British planes first hit an Italian battleship, then British ships found the Italians in the dark by radar and sank three cruisers and two destroyers in one night.',
        consequence: 'Italy lost many sailors and its fleet stayed in harbour for months. The British were safer in the Mediterranean.',
      },
      secondary: {
        cause: 'Italy wanted to cut the convoy route to Greece, where British forces were helping against the Italian invasion of October 1940. German intelligence had told the Italian naval command that the Mediterranean Fleet had only one battleship and no carrier, so Admiral Iachino believed a fleet action was safe. The British had the opposite: three battleships and the carrier Formidable, and warnings from signals intelligence that the Italian fleet was coming.',
        what: 'Air attacks from Formidable crippled the battleship Vittorio Veneto on 28 March and then the heavy cruiser Pola. Iachino kept Pola and two sister cruisers, Zara and Fiume, with a destroyer screen waiting for a tug that never arrived. At about 22.00 the British battle line caught them by radar at short range in a night action the Italians had not prepared for. Zara, Fiume and Pola and two destroyers were sunk; up to 2,303 Italians died.',
        consequence: 'The Italian surface fleet refused major sorties for nearly a year, which made the sea lane to Malta and Egypt easier to use. It also showed that radar and night-fighting practice could decide a fleet action before gunnery counted, and that a fleet which trains for daylight only loses when it is surprised after dark.',
      },
      university: {
        cause: 'Matapan is a case study in intelligence asymmetry rather than in material inferiority. Italian naval planning depended on German assessments of British strength that were wrong, while British decryption of Italian signals gave Cunningham warning of the sortie and the Italian fleet’s own radio traffic, monitored from Vittorio Veneto, told Iachino that Formidable was at sea - information that arrived too late to change the plan. Italian fuel shortages after the Taranto raid of November 1940 had already restricted battleship training, so the service could not drill night action or fighter cooperation.',
        what: 'The action is usually read backwards from its technology: the radar sets aboard Orion and the battleships produced an accurate picture at the critical moment, while Italian optical gunnery, however fast, could not. But the operational decision was made earlier, when Iachino detached the slow cruisers and left Zara, Fiume and Pola zig-zagging without escort to await a tug. Force B under Pridham-Wippell, with the Australian cruiser Perth and the destroyer Stuart, fixed the enemy at long range in daylight, and the carrier attacks, not the battleships, did the crippling work.',
        consequence: 'Strategically the battle settled the balance of the Mediterranean for 1941 in Britain’s favour and encouraged the risky convoy and air policy that followed in the Greek campaign, which was lost on land anyway. Its cultural effect was larger in Italy, where the loss of the crews of Zara and Fiume, and the survival of Vittorio Veneto, became an argument about naval command and about the regime’s competence, while Cunningham’s order to broadcast the survivors’ position on an emergency band was widely reported and shaped how the war at sea was written about afterwards.',
      },
    },
  },
  {
    id: 'crete_1941',
    date: '1941-05-20',
    precision: 'day',
    title: 'Crete: the first great airborne assault',
    kind: 'invasion',
    fronts: ['mediterranean', 'air_war'],
    countries: ['Germany', 'United Kingdom', 'Greece', 'New Zealand', 'Australia'],
    figures: [],
    note: 'About 22,000 Fallschirmjäger and glider troops were dropped on 20 May 1941 against some 40,000 British, Dominion and Greek troops, and the island fell on 1 June after fierce fighting around Maleme airfield. German airborne losses were about 6,000 killed and wounded, of which some 4,000 fell in the first two days; the Allies lost some 1,750 killed, about 10,000 taken prisoner - many of them troops evacuated from the Greek mainland - and eleven warships sunk by air attack, including the cruisers Gloucester, Fiji, Calcutta and the destroyers Kelly, Greyhound, Kashmir, Juno, Kipling. Hitler forbade further large-scale airborne operations after the island was taken.',
    levels: {
      primary: {
        cause: 'Germany had taken Greece, and the island of Crete was the base from which British ships and planes could attack the routes Germany needed in the eastern Mediterranean.',
        what: 'In May 1941 Germany dropped thousands of paratroopers from aeroplanes and gliders onto Crete. After twelve days of hard fighting the island fell.',
        consequence: 'Germany lost so many paratroopers that Hitler never attempted a big airborne landing again. The British navy lost eleven warships to bombing in these waters.',
      },
      secondary: {
        cause: 'Crete shortened the range of British bombers attacking the Ploiesti oil fields and lay across the sea route to Libya. German air transport had to be used because the Royal Navy controlled the sea approach, and the island’s small number of airfields meant the attack had to be vertical.',
        what: 'The assault went in on 20 May. By the afternoon of the 21st the airfield at Maleme was in German hands. Cruising warships within range of dive-bombers, and without fighter cover from Egypt, were sunk in daylight.',
        consequence: 'Crete is the reason the Allies built airfields rather than trusted navies in the Mediterranean, and the reason Germany’s airborne force became a ground formation. Churchill called it “a black day for the British navy”; the reality was the navy’s evacuation of 16,500 men under air attack.',
      },
      university: {
        cause: 'Crete lay across the sea route to Libya and shortened the range of bombers aimed at the Ploiesti oil fields. Ultra decrypts gave Wavell and Freyberg the German order of battle and the dates, and the failure was in the force sent and in communications, not in the warning.',
        what: 'Its consequences were doctrinal on both sides: Germany concluded that mass airborne assault was no longer viable, while the Allies drew the opposite lesson and built large airborne armies, which were then used - and lost - in Operation Market Garden in 1944.',
        consequence: 'Crete also has a distinctive place in social memory: the Cretan civilian resistance of 1941-44, the Kidnapping of General Kreipe in 1944, and the German reprisals made the island a lasting site of commemoration, and the German memorial at Maleme was a diplomatic issue for decades.',
      },
    },
  },
  {
    id: 'bismarck',
    date: '1941-05-27',
    precision: 'day',
    title: 'The Bismarck is sunk in the North Atlantic',
    kind: 'battle',
    fronts: ['atlantic'],
    countries: ['Germany', 'United Kingdom'],
    figures: ['raeder'],
    note: 'After sinking Hood with 1,415 of her crew lost on 24 May, Bismarck was shadowed, torpedoed in the ' +
      'stern by a Swordfish from Ark Royal on 26 May, and brought to action by Rodney and King George V ' +
      'on the morning of 27 May; of her complement of about 2,200 only some 110 men were rescued. The ' +
      'loss of Hood produced the order to “sink the Bismarck”, and the operation involved some 42 ' +
      'warships. After this the German surface fleet’s capital ships were used for commerce raiding in ' +
      'the Arctic or stayed in home waters.',
    levels: {
      primary: {
        cause: 'Germany’s biggest new battleship had just sunk a famous British battlecruiser, so the Royal Navy was determined to find and destroy her.',
        what: 'In May 1941 British ships and aircraft tracked the Bismarck into the Atlantic, torpedoed her rudder so she could not escape, and sank her next morning.',
        consequence: 'Almost all of her crew drowned. Germany’s big warships never again tried to break out into the Atlantic in force, and the U-boats became the real naval threat.',
      },
      secondary: {
        cause: 'The Bismarck and Prinz Eugen left Bergen at 19:30 on 21 May, entered the Denmark Strait on 23 May and fought the Hood action on 24 May to attack the North Atlantic convoys, the route on which Britain depended for food, oil and munitions.',
        what: 'The sinking of Hood on 24 May made pursuit a matter of prestige; a Catalina found her, and a torpedo from Ark Royal jammed her steering on the evening of 26 May, so that she had to be fought going in circles at 10 knots.',
        consequence: 'The Battle of the Atlantic was decided by the U-boat and the air, not by capital ships, and ' +
          'after 27 May 1941 Raeder’s surface strategy was effectively dead — which is the context for ' +
          'the Channel Dash of February 1942 and the Norwegian fjords of 1942-44.',
      },
      university: {
        cause: 'The engagement is a clean test of the role of reconnaissance and communications in naval war: the Royal Navy won because it had the air, the decrypts - Bismarck’s own radio traffic and the Enigma keys used by the supply network - and the interior lines.',
        what: 'The wreck has a contested historiography. James Cameron’s Expedition: Bismarck, shown in December 2002, joined other divers in arguing that her crew scuttled her and that British torpedoes did not sink her. British researchers answered that Royal Navy gunfire had already finished her, or that scuttling only hastened that end.',
        consequence: 'For the wider war the sinking still marks the end of the surface breakout, and the later argument has not moved that. What the wreck reopened is only the finish: whether charges set by the crew, or the shells and torpedoes already in her, put her under. Both readings remain in print.',
      },
    },
  },
  {
    id: 'first_deportations',
    date: '1941-10-16',
    precision: 'day',
    title: 'The first Jews are deported from Germany to the east',
    kind: 'war_crime',
    fronts: ['eastern', 'politics'],
    countries: ['Germany', 'Poland', 'Czechoslovakia'],
    figures: ['himmler'],
    note: 'From 15-18 October 1941 transports left Berlin, Frankfurt, Vienna and Prague for the Lodz ghetto, about 5,000 people in the first five trains; by the summer of 1942 about 100,000 Jews had been deported from the Reich, the Protectorate and Austria into ghettos in occupied Poland, where most were murdered - Chełmno was situated about 50 km north of Łódź. Theresienstadt, opened as a “model ghetto” for Jews over 65 and decorated veterans in November 1941, took another 55,000; 33,000 died there.',
    levels: {
      primary: {
        cause: 'For years the Nazis had tried to force Jewish people to leave Germany. By the autumn of 1941 they decided to send them away to the east instead.',
        what: 'In October 1941 the first trains left German and Austrian cities carrying Jewish families to ghettos in Poland. Neighbours watched them be marched to the goods station with a label saying what they owned.',
        consequence: 'Almost none of these people survived. The deportations from the Reich were the beginning of the killing of the Jews of central Europe.',
      },
      secondary: {
        cause: 'The decision was taken by Hitler in mid-September 1941, for several reasons at once: the war in the east was producing claims on housing and jobs in the Reich, Gauleiter had demanded that Berlin be made “judenfrei”, and Himmler needed a place to send Jews from the annexed east before killing sites were ready.',
        what: 'The transports were organised by the RSHA under Adolf Eichmann. Local officials, railwaymen and ordinary Germans took part; the Reich Association of Jews was forced to compile the lists and to provide the money for the cost of the operation.',
        consequence: 'Since the ghettos in Poland were already dying of hunger and shooting, deportation from the Reich meant death, and Theresienstadt was a deception. In 1942 the transports went straight to the extermination camps instead.',
      },
      university: {
        cause: 'The October 1941 transports sit at the centre of the debate about the date and structure of the decision: the lack of a single written order has produced two decades of argument between those who date the decision to the summer and those who read the autumn deportations as the step that radicalised the policy into systematic gassing.',
        what: 'The evidence is cumulative rather than documentary - Himmler’s notes of 18 December 1941 (“Jewish question - to be solved in Europe”), the gas-van trials, the Chełmno opening on 8 December, and Goebbels’ diary entries of December 1941 which state the Führer’s decision to make a clean sweep.',
        consequence: 'It is also the strongest case against the “ordinary Germans did not know” position: the deportations were public, organised through the Reichsbahn, announced in the newspapers, and the property of the deported was auctioned locally.',
      },
    },
  },
  {
    id: 'rumbula',
    date: '1941-11-30',
    precision: 'day',
    title: 'Rumbula: 25,000 Jews of Riga shot in two days',
    kind: 'war_crime',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union', 'Latvia'],
    figures: ['himmler'],
    note: 'On 30 November and 8 December 1941 some 25,000 Jews from the Riga ghetto and 1,000 from Berlin were shot in the pine forest at Rumbula by Arajs Kommando and Latvian auxiliaries under German command, with Friedrich Jeckeln personally organising the shooting lines after the first day had descended into confusion. It was the largest single mass shooting on Soviet territory after Babi Yar. Jeckeln was tried at the Riga Trial and hanged on 3 February 1946.',
    levels: {
      primary: {
        cause: 'Germany had occupied Latvia, and its leaders decided to kill the Jewish people of Riga, telling them they were being moved to another camp.',
        what: 'On two days at the end of 1941, columns of Jewish men, women and children from the Riga ghetto were marched to a forest at Rumbula and shot into pits dug beforehand.',
        consequence: 'About 25,000 people were killed in two days. Latvia’s Jewish community, 70,000 strong before the war, was almost entirely destroyed.',
      },
      secondary: {
        cause: 'Hitler had decided in October 1941 to deport Reich Jews into the Riga ghetto, which meant the Latvian Jews already there had to be removed first. Himmler and Jeckeln therefore cleared Riga to make room for Berlin’s deportees.',
        what: 'The massacre was botched: the first day’s shooting was chaotic and hundreds were killed in the ghetto itself, so Jeckeln came to supervise the second. Latvian auxiliary police did much of the shooting, and the ghetto had been sealed and its inhabitants registered with Lithuanian and Latvian help.',
        consequence: 'The connection between the Reich deportations and the clearing of the eastern ghettos is one of the strongest arguments that the murder of European Jewry was a single programme rather than a series of local actions.',
      },
      university: {
        cause: 'Rumbula is the empirical hinge of Christopher Browning’s argument about the extermination camps: the shooting of 25,000 people over two weekends was judged inefficient and psychologically damaging to the shooters by Himmler and Jeckeln themselves, and the camp system was in part a technical answer to that complaint.',
        what: 'The site also sits inside the historiography of Baltic collaboration - the Arajs Kommando, the question of how far local participation was spontaneous or German-organised, and the Latvian and Estonian units that later served in the Waffen-SS.',
        consequence: 'Rumbula has become a contested memory site in Latvia since 1991, and one of the very few photographs that shows the shooting itself, taken at the Dünamünde Action on 15 and 26 March 1942, in Biķernieki forest (3,740 victims), is held in the archives at Yad Vashem.',
      },
    },
  },
  {
    id: 'germany_declares_war_on_usa',
    date: '1941-12-11',
    precision: 'day',
    title: 'Germany and Italy declare war on the United States',
    kind: 'politics',
    fronts: ['politics', 'atlantic'],
    countries: ['Germany', 'Italy', 'United States', 'United Kingdom'],
    figures: ['hitler', 'roosevelt'],
    note: 'Nothing compelled the declaration. The Tripartite Pact of 27 September 1940 obliged Germany, Italy and Japan to assist only if one of the three was attacked — and Japan had struck first, without warning, despite German requests for one. Hitler made the choice himself in a Reichstag speech on 11 December 1941; Congress approved declarations of war against Germany and Italy the same day. American neutrality had already ended in practice: Lend-Lease had been signed on 11 March 1941, and the Atlantic had been an undeclared naval war since the “shoot at sight” and convoy orders of September 1941.',
    levels: {
      primary: {
        cause: 'Japan attacked the American fleet at Pearl Harbor on 7 December 1941, and four days later Germany declared war on America even though nothing made it do so.',
        what: 'On 11 December 1941 Germany and Italy declared war on the United States, and the American Congress answered with declarations of war of its own the same day.',
        consequence: 'The United States was now in the European war as well as the Pacific war, and its huge factories began to work for Britain and the Soviet Union too.',
      },
      secondary: {
        cause: 'The Tripartite Pact required help only if one of the three partners was attacked; because Japan had attacked first, Hitler was not obliged to declare war, and the Japanese strike had in fact surprised him.',
        what: 'Hitler announced the declaration in a speech to the Reichstag on 11 December 1941; Italy declared war the same day, and the US Congress approved war resolutions that afternoon without serious debate.',
        consequence: 'The strongest industrial power in the world joined the war in Europe, not only the Pacific. The weight came in 1942-45, not at once: no significant US ground forces fought in Europe until late 1942 (see Operation Torch).',
      },
      university: {
        cause: 'The declaration is explained by Hitler’s judgement that war with the United States was unavoidable and should not be entered at America’s choosing, by his reading of Japan as a partner that would fight on regardless, and by open underestimation of American mobilisation — not by the letter of the pact, which Japan’s own requests had already narrowed.',
        what: 'Congress responded the same day; the “Germany first” priority had already been settled in the ABC-1 staff conversations of March 1941 and was confirmed at the Arcadia conference within the fortnight, so the strategic direction of US participation preceded the declarations.',
        consequence: 'The European war became an attritional contest among the largest economies, with American strength figures to be read as 1942-45 rather than December 1941. Whether the declaration was a blunder or merely the earliest unavoidable date is a live argument; that US entry was coming in 1942 is not.',
      },
    },
  },
  {
    id: 'chelmno',
    date: '1941-12-08',
    precision: 'day',
    title: 'Chełmno opens: the first killing centre begins gassing',
    kind: 'war_crime',
    fronts: ['eastern'],
    countries: ['Germany', 'Poland'],
    figures: [],
    note: 'Chełmno, in the Wartheland annexed from Poland, began killing on 8 December 1941, six weeks before the Wannsee conference met, using three gas vans in which victims were asphyxiated by exhaust fumes. The toll is disputed - Polish postwar investigations put it near 300,000 and the German trials at about 152,000 - and almost all the victims were Jews from the Lodz region and from the Reich transports. Chełmno was not part of Operation Reinhard, and its commandant Herbert Lange had already run gassing operations in the “euthanasia” programme.',
    levels: {
      primary: {
        cause: 'The Germans who ran the area around Lodz wanted to kill the Jews in it, and shooting them one by one was too slow.',
        what: 'In December 1941 the Germans began using sealed vans with exhaust pipes led into the back, so that people died of the fumes while the van drove to a wood where the bodies were buried.',
        consequence: 'More than 150,000 people were killed at Chełmno. It was the first place built for killing people with gas, and it was not far from a big city - which is why local people knew.',
      },
      secondary: {
        cause: 'The Lodz ghetto was the last major ghetto in the annexed east still functioning, and the German civilian administration wanted it cleared for German settlers and for labour. Gas vans had already been used in the “euthanasia” programme against disabled people in 1940.',
        what: 'Victims were told they were being resettled and taken to a labour camp, then herded into the vans in the reception building at Chełmno; bodies were buried in mass graves in the forest, later dug up and burned.',
        consequence: 'Chełmno established the method - deception, a fixed killing site, killing by gas, and the use of Jewish prisoners to sort property and burn bodies - that was then applied on an industrial scale at Belzec, Sobibor and Treblinka in 1942.',
      },
      university: {
        cause: 'Chełmno’s place in the chronology is a key argument in the debate about the origins of the “Final Solution”: its opening in December 1941 preceded the construction of Reinhard, and its technology came from T4, which links the murder of disabled people to the extermination of the Jews institutionally rather than only ideologically.',
        what: 'The camp also produced the earliest survivor testimony and the earliest documentation - the Chełmno Chronicle, and the 1942 report by the Polish courier Jan Karski, which is the moment when the Western Allies first learned of the extermination.',
        consequence: 'The postwar trials in Germany produced small sentences and no recognition of the camp’s significance until the 1980s, which makes Chełmno a useful case study in the failure of West German justice as well as in the killing itself.',
      },
    },
  },
  {
    id: 'home_army',
    date: '1942-02-14',
    precision: 'day',
    title: 'The Polish Home Army is formed',
    kind: 'resistance',
    fronts: ['eastern', 'politics'],
    countries: ['Poland', 'Germany', 'Soviet Union'],
    figures: ['bor_komorowski'],
    note: 'The ZWZ was renamed Armia Krajowa on 14 February 1942 under General Stefan “Grot” Rowecki, who was arrested by the Gestapo in June 1943 and died in Sachsenhausen in August 1944. By mid-1944 the AK had some 380,000 sworn members and was the largest resistance army in occupied Europe; its underground state ran courts, schools, universities, theatres, printing presses and a weapons industry, and Jan Karski met Roosevelt on 28 July 1943; in December 1942 the report reached the Allies via Raczyński’s Note (10 Dec 1942).',
    levels: {
      primary: {
        cause: 'Poland had been conquered and was being ruled very brutally, and Poles organised secretly to fight back and to keep their country’s government alive.',
        what: 'In February 1942 the different Polish fighting groups in occupied Poland were joined into one army, called the Home Army, loyal to the Polish government that had escaped to London.',
        consequence: 'It became the largest resistance army in Europe, with its own courts, schools and secret factories - and it paid an enormous price in 1944.',
      },
      secondary: {
        cause: 'Two rival organisations existed in 1940-41: the conservative, pro-government ZWZ and the left-wing, Soviet-aligned People’s Army. Unification under the government-in-exile gave the AK its size, but the conflict between London and Moscow was already inside the Polish movement.',
        what: 'The AK fought sabotage actions against German transport, blew up trains, executed the most feared occupation officials, gathered intelligence - including the information that allowed Peenemunde to be bombed - and prepared a rising to seize Warsaw before the Soviets arrived.',
        consequence: 'The AK’s loyalty to London rather than Moscow is the reason it was destroyed twice, first by the Germans in the Warsaw Uprising of August 1944 and then by the Soviets, who arrested its leaders in 1945 and denied its role in the official history of the People’s Republic until 1989.',
      },
      university: {
        cause: 'The AK is the central case in the debate about the political rationality of resistance risings: the decision to rise in Warsaw in 1944 has been defended as the only way to establish Polish sovereignty before a Soviet occupation and attacked as the sacrifice of a city for a symbolic end.',
        what: 'The movement’s social composition, and the relationship between the AK and the far-right National Forces (NSZ), which refused to merge and carried out its own attacks on Jews and left-wing partisans, are documented in Polish scholarship from the 1990s onward and complicate the national story.',
        consequence: 'The AK also raises the hardest question of the occupation: the Polish underground’s own records show both rescue work for Jews and a failure, in much of the officer corps, to see the Holocaust as a Polish problem - a judgement now accepted by the Polish Academy of Sciences study of the “Zegota” case and still politically contested.',
      },
    },
  },
  {
    id: 'sauckel_forced_labour',
    date: '1942-03-21',
    precision: 'day',
    title: 'Sauckel is made dictator of labour: Europe pressed into German industry',
    kind: 'home_front',
    fronts: ['home', 'eastern', 'politics'],
    countries: ['Germany', 'Poland', 'Soviet Union', 'France'],
    figures: [],
    note: 'Fritz Sauckel was appointed General Plenipotentiary for the Deployment of Labour on 21 March 1942 and by September 1944 had delivered about 7.7 million foreign civilians and prisoners of war to work inside the Reich and its occupied territories - something like a quarter of the German labour force. In 1946 he was sentenced to death at Nuremberg and hanged, and his case at the trial turned almost entirely on the deportation of civilians for forced labour.',
    levels: {
      primary: {
        cause: 'German men had been taken into the army, so German factories, farms and railways needed workers - and Germany’s leaders took them from the countries they had conquered.',
        what: 'From 1942 a Nazi official named Sauckel organised the roundup of millions of people in Poland, the Ukraine, France and elsewhere and sent them to work in Germany, many of them by force.',
        consequence: 'By 1944 about one worker in three in Germany was from another country. Most of the people from the east were treated terribly, and hundreds of thousands died.',
      },
      secondary: {
        cause: 'After the failure of the 1941 campaign, Speer’s armaments effort needed labour more than anything else. The alternatives were conscripting German women, which the regime resisted for ideological reasons, or importing foreigners, which required a Europe-wide system of coercion.',
        what: 'Sauckel’s “Action” of spring 1942 imposed quotas on each occupied region; in the east the recruiting was mostly raid and fraud, in France the Service du Travail Obligatoire of February 1943 was legal conscription, and both produced evasion, flight to the partisans and enormous friction.',
        consequence: 'The system kept German output rising until late 1944 while creating the slave-based economy that the Allies then had to feed and repatriate in 1945 - some seven million displaced persons in the Western zones, which was a larger crisis than the German refugees in the east.',
      },
      university: {
        cause: 'Forced labour is the strongest evidence for reading the German war economy as a colonial slave economy rather than a modern industrial one; the scholarship of Herbert, Spoerer and Plamper on the “Ostarbeiter” and the 2000 compensation fund made it possible to argue about the numbers publicly in Germany.',
        what: 'It also changes the bombing argument: dispersal and the use of foreign workers, not Speer’s genius, are what kept output climbing through 1943-44, and the labour draft is the mechanism by which the war came into the villages of Ukraine and France.',
        consequence: 'The Nuremberg judgement on the count of deportation for slave labour established something the Allies had not wanted to accept about their own conduct - the Soviet POWs were starved deliberately - and the 1946 verdict has been re-examined by both sides since.',
      },
    },
  },
  {
    id: 'malta_siege',
    date: '1942-04-15',
    precision: 'day',
    title: 'Malta is bombed almost into surrender',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'Germany', 'Italy'],
    figures: ['kesselring'],
    note: 'Some 6,000 tons of bombs fell on Malta in April 1942, more than in the whole of the previous year, and the island’s fighter strength fell to a couple of dozen serviceable Hurricanes by mid-April against several hundred Axis aircraft based in Sicily. By 21 April only 27 Spitfires were airworthy (Operation Calendar delivered 47 on 20 April); Spitfires had to be flown off carriers to replenish them, some of them lost on the way, and Operation Harpoon: 6 merchants (4 sunk, 2 reached); Operation Vigorous: 11, turned back — 17 total, 2 got through. The George Cross was awarded to the island in April 1942.',
    levels: {
      primary: {
        cause: 'Malta is a small island in the middle of the Mediterranean, and from it British planes and ships could attack the supply boats taking German and Italian supplies to the desert war.',
        what: 'In 1942 Germany and Italy bombed Malta almost every day, trying to make the island useless and starving it by sea.',
        consequence: 'The island held on. Supplies reaching Rommel kept being sunk, which is one of the main reasons he lost at El Alamein in October.',
      },
      secondary: {
        cause: 'Hitler refused to approve a joint airborne-amphibious assault on Malta (Operation Herkules) because he needed the airborne forces in Crete and the Mediterranean air force for North Africa, so the island was attacked by air and blockaded instead of invaded.',
        what: 'The bombing of April 1942 aimed at the airfields and the Grand Harbour; the fighters were kept on the ground until they were destroyed, fuel was rationed to a few gallons a day, and the relief convoys from Alexandria and Gibraltar were beaten off with heavy losses.',
        consequence: 'Malta stayed in Allied hands, at enormous cost, and the Axis never achieved air superiority over the central Mediterranean. By November 1942 the supply line to Rommel was being cut at the rate of about a third of all tonnage.',
      },
      university: {
        cause: 'The Maltese case is the best-documented test of whether air power alone can reduce a defended position, and the answer is a careful no: the garrison could be neutralised tactically, but the Axis lacked the amphibial lift for the coup de main and the strategic will to prioritise it.',
        what: 'The island also exposes the imperial politics of the Mediterranean: the Admiralty and the Air Ministry disagreed over whether to supply it by convoy or by air, and the “Malta first” argument against the North African landings in 1942 was rejected by the Americans as irrelevant to the main object.',
        consequence: 'Postwar German-Italian argument about who lost North Africa generally ends on the Mediterranean, and in the Italian case it is bound up with the Regio Marina’s refusal to risk a fleet action - a subject reopened by Italian naval historiography in the 1970s.',
      },
    },
  },
  {
    id: 'kharkov_second_1942',
    date: '1942-05-12',
    precision: 'day',
    title: 'Second Kharkov: a Red Army offensive ends with 250,000 men in a pocket',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Soviet Union', 'Germany', 'Hungary', 'Italy'],
    figures: [],
    note: 'The offensive came out of the Barvenkovo salient and the Izium bridgehead over the Donets, won in the winter counter-offensive, and was meant to take Kharkov and hold the initiative into the summer. Friedrich Paulus, commanding the Sixth Army, submitted the final draft of his own attack, Operation Fredericus, on 10 May and expected a Soviet blow; the ground offensive began at 07.30 on 12 May with a double pincer from the Volchansk and Barvenkovo salients. Timoshenko attacked on a broad front without choosing a point of main effort, and the 150th Rifle Division’s mistakes spoiled the one success of the southern shock group. On 17 May Kleist’s 3rd Panzer Corps counterattacked the Barvenkovo bridgehead from the south at Aleksandrovka, supported by Fliegerkorps IV, which claimed 130 tanks and 500 vehicles destroyed on 18 May. When the German force at Kramatorsk threatened the Soviet rear, Timoshenko and Khrushchev reported the danger as exaggerated, and Stalin refused withdrawal until the ring was closing; the pocket then held about 250,000 men under armour, artillery and some 7,700 tonnes of air-dropped bombs. Soviet casualties were about 280,000 against roughly 20,000 German and allied. Army Group South exploited at leisure: Operation Wilhelm encircled the 28th Army on 13 June, Fredericus II pushed the 38th and 9th Armies back on 22 June, and Case Blue began on 28 June.',
    levels: {
      primary: {
        cause: 'After winning in winter, the Red Army attacked again near Kharkov in May 1942 instead of waiting.',
        what: 'The German army counter-attacked into the side of the Soviet advance and shut about 250,000 soldiers inside a ring of enclosed ground, then destroyed it with tanks, guns and bombers.',
        consequence: 'The loss was enormous, and the German army began its big summer drive towards the Don and the Volga three weeks later.',
      },
      secondary: {
        cause: 'The winter campaign of 1941-42 had saved Moscow but used up the reserves Stalin needed for a defensive year, and in the spring the Stavka authorised local offensives at Kharkov, Smolensk, Lyanovo and the Crimea. The Kharkov attack, planned by Marshal Timoshenko from the Barvenkovo salient, was to be a limited encirclement; the Germans had already decided to remove the salient themselves, so both sides attacked at nearly the same moment, and German signals intelligence had warned Sixth Army of the build-up.',
        what: 'The Soviet offensive began on 12 May and made progress for four days, so Stalin kept the troops moving forward instead of consolidating. On 17 May General Kleist’s panzer corps attacked northwards against the southern flank of the salient, and the Luftwaffe dominated the battlefield, destroying armour and transport in the open. The Soviet command underplayed the German threat in its rear and was refused permission to withdraw; the ring closed around some 250,000 men, broken up by air and artillery attack. About 280,000 Soviet casualties were suffered against about 20,000 German.',
        consequence: 'The defeat removed the Red Army’s best shock troops and its tanks a month before the main German summer offensive, so Case Blue met weaker opposition in the south than the Germans had expected. It also made the Stavka far more careful: it kept a large reserve of its own, withheld approval for local offensives, and in the summer of 1942 was willing to trade space rather than spend divisions it could not replace. Soviet generals later blamed Stalin for not believing that the German army had recovered in the spring.',
      },
      university: {
        cause: 'Kharkov is the standard case for the argument that the Red Army of 1942 was still tactically incompetent rather than merely outnumbered. The Stavka and the General Staff had read the German disposition as a general retreat, and German deception, including the deliberate concealment of Kleist’s panzer corps, confirmed it. Timoshenko’s broad-front method, the failure of the 150th Rifle Division to exploit, and the absence of a mobile exploitation group are all in the Soviet sources; Bagramyan’s staff report of the Kupiansk conference in March already left out intelligence that pointed the other way.',
        what: 'The battle is also a study in command relations. Timoshenko and Khrushchev, the member of the Military Council, reported the German force at Kramatorsk as an exaggerated danger; Timoshenko asked for reinforcements and for permission to withdraw, and was refused, and the evacuation came only while the ring was closing. The German account is not more dispassionate: Paulus and Bock refused to attack without air support, and Hitler had to order Kleist to take the initiative on 14 May before the counterattack began.',
        consequence: 'The result is usually measured in two ways, and they pull in different directions. Operationally, 280,000 casualties left the Southwestern Direction weak enough that Case Blue reached the Volga in four months. Politically, the disaster changed how the Stavka fought: offensives were centralised, the tank corps were rebuilt as smaller and more usable formations, and the lesson that a salient is an invitation was applied at Kursk in 1943, where the same ground was deliberately traded for time.',
      },
    },
  },
  {
    id: 'anthropoid',
    date: '1942-05-27',
    precision: 'day',
    title: 'Operation Anthropoid: Heydrich is assassinated in Prague',
    kind: 'resistance',
    fronts: ['eastern', 'politics'],
    countries: ['Germany', 'Czechoslovakia', 'United Kingdom'],
    figures: ['heydrich', 'hitler'],
    note: 'Two paratroopers of the Czechoslovak government-in-exile: Jozef Gabčík (Slovak) and Jan Kubiš (Czech), ambushed Reinhard Heydrich’s open car in the Prague suburbs on 27 May 1942; he died of septicaemia on 4 June. The murderers and their helpers were surrounded in the Orthodox cathedral of Saints Cyril and Methodius and died fighting on 18 June. Reprisals included the destruction of the villages of Lidice on 10 June - the men shot, the women sent to Ravensbrück, the children either killed or sent for Germanisation - and Ležáky, and an estimated 5,000 executed and 13,000 arrested and interrogated.',
    levels: {
      primary: {
        cause: 'Heydrich was one of the most powerful and cruel men in the Nazi regime, and he had been sent to rule the Czech lands. Two Czechoslovak soldiers, trained in Britain, were parachuted in to stop him.',
        what: 'In May 1942 they attacked his car in Prague, and he died of his wounds a week later. The Germans took terrible revenge on ordinary Czechs.',
        consequence: 'Two villages were destroyed and their inhabitants killed. The Czech underground was badly damaged - but the killing of Heydrich became the most famous act of resistance in the occupied lands.',
      },
      secondary: {
        cause: 'Heydrich, as Reich Protector of Bohemia and Moravia, had combined concessions to Czech workers with brutal repression, and the Czech government-in-exile under Beneš wanted an operation that would prove Czechoslovakia was not a collaborator and would undo the Munich settlement.',
        what: 'The SOE-trained paratroopers attacked with a machine gun that jammed and an anti-tank grenade whose firing mechanism had been modified. The Gestapo then destroyed the resistance network it had been tolerating, and the betrayal by a single informant, Karel Curda, led to the cathedral siege.',
        consequence: 'In 1942 the Allies formally repudiated Munich. But the price was severe: the Czech resistance inside the Protectorate was effectively finished for the war, and Lidice became one of the defining images of occupation policy.',
      },
      university: {
        cause: 'Anthropoid is the sharpest case in the argument about the cost of spectacular resistance: the operation succeeded tactically and destroyed the indigenous network in the process, and Beneš’s willingness to spend lives on a diplomatic result has been re-assessed by Czech historians since 1989.',
        what: 'It also has an important place in the history of the Protectorate’s economy: Heydrich’s “carrot and stick” line was a deliberate attempt to make Czech heavy industry, which was a fifth of German output, work willingly, and his successors continued it without him.',
        consequence: 'The postwar politics of the paratroopers is its own story - the communist regime used them and then suppressed the accounts of the SOE connection, and the British SOE records on the operation were closed until 2007.',
      },
    },
  },
  {
    id: 'pedestal_1942',
    date: '1942-08-15',
    precision: 'day',
    title: 'Operation Pedestal: five ships out of fourteen reach Malta, and the island stays in the war',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'Malta', 'Italy', 'Germany'],
    figures: ['park'],
    note: 'The convoy’s most valuable ship was the tanker Ohio, American-owned with a British crew, torpedoed on the last day of the running fight and towed into Grand Harbour. About 29,000 long tons of general cargo, together with petrol, oil fuel, kerosene and diesel, came ashore — enough to give the island roughly ten weeks beyond its existing stocks. The Royal Navy and the Merchant Navy had saved Malta, but the Allies would not risk such losses again: no large convoy was attempted until November 1942, and through September and October the island was revictualled by submarine “Magic Carpet” runs. The siege itself was broken on land, by the reconquest of Egypt and Libya after El Alamein and by Torch, which put land-based aircraft over the convoy route.',
    mapNote: 'Malta is drawn as a polity in its own right, a small filled island south of Italian Sicily. The rest of the convoy’s path is water the map never colours; Pantelleria and Lampedusa are too small to appear, and the North African shore the attacks came from is never coloured at all.',
    levels: {
      primary: {
        cause: 'Malta is an island in the middle of the Mediterranean, and everything sent to it had to sail past Italian ports and German air bases. In the spring of 1942 the island’s food, fuel and aircraft were running out.',
        what: 'In August 1942 Britain sent a large convoy from Gibraltar, with aircraft carriers, battleships and cruisers. Air, submarine and motor-boat attacks went on for five days. Nine of the fourteen merchant ships were sunk, but five reached Grand Harbour, among them the tanker Ohio.',
        consequence: 'The fuel in Ohio let Malta’s fighters and submarines work again, and Italian ships had to sail further from the island. The blockade did not finish the job: Malta stayed a base until the North African shore was taken in 1943.',
      },
      secondary: {
        cause: 'Malta’s garrison had been supplied through 1941 and 1942 at heavy cost: from January 1941 to August 1942, 46 ships delivered 320,000 long tons of cargo and 25 were sunk, and 31 supply runs were made by submarine. The island had also lived under sustained bombing in the spring, which used up its fighters and its fuel. The Allies still needed it as an air and submarine base against the convoys carrying Rommel to Tripoli and Benghazi, so a serious relief attempt had to be made before the desert campaign reopened in autumn.',
        what: 'The convoy sailed from Britain on 3 August and entered the Mediterranean in the night of 9-10 August: fourteen merchant ships, covered by three carriers and two battleships, while a separate carrier run flew Spitfires into the island. Axis air, submarine and motor-boat attacks went on from 11 to 15 August. The merchant Waimarama blew up; the carrier Eagle and two cruisers were sunk; the tanker Ohio, torpedoed, was towed into Grand Harbour on the 15th. Nine merchant ships were lost and more than 500 seamen killed, against two Axis submarines and about 50 aircraft.',
        consequence: 'Five ships out of fourteen got through, and the arrival of Ohio’s aviation fuel is what made the losses worth taking: Malta’s air offensive against Axis shipping revived, submarines came back to the Grand Harbour, and Italian convoys had to detour further from the island. The attack on the convoy was the last sizeable Axis success in the Mediterranean. Malta was still not safe — supply runs went on until the North African ports fell in 1943 — but the island had been kept in the war.',
      },
      university: {
        cause: 'The campaign sits in the argument about whether interdiction at sea can be decisive. Malta was a base, not a territory, so its defence was a question of tonnage, fuel and aircraft rather than of ground, and the British had already paid for it through 1941 and 1942 with 46 merchant ships, 31 submarine runs and 19 carrier ferry operations. The strategic case for the convoy rests on what the island was for: air and submarine attacks on the sea route to Tripoli and Benghazi, which in 1942 carried the fuel that decided whether Rommel could manoeuvre. That is why the tanker mattered more than the battleships.',
        what: 'The battle is worth reading as an air-sea problem rather than a fleet action. The British massed three carriers, two battleships and a cruiser screen because the convoy had to cross open water under air attack from Sicily, Sardinia and Crete, and the carrier aircraft were needed twice: once to strike Axis airfields as the convoy ran, once to fly the Spitfires that replaced the island’s fighters. The Axis did not have to sink the convoy, only to make the loss rate intolerable, and it came close; its failure was coordination rather than effort, since Italian ships in different squadrons never trained together and Supermarina constantly over-ruled its subordinate commanders.',
        consequence: 'Two conclusions follow. First, the logistics of interdiction: an island base lives on fuel, and the one tanker that got in changed the campaign more than the nine ships that went down, because the cargo landed was enough for about ten weeks. Second, the limits of a victory at sea: the Axis lost boats and aircraft it could ill afford, and yet no further large convoy could be risked until November. The siege of Malta was ended not by the fleet but by the reconquest of Egypt and Libya after El Alamein and by Torch, which put land-based aircraft over the water. Sea power kept the island alive; only the land campaign opened the route.',
      },
    },
  },
  {
    id: 'dieppe',
    date: '1942-08-19',
    precision: 'day',
    title: 'The Dieppe raid: 6,086 landed, 3,623 Allied casualties in ten hours',
    kind: 'battle',
    fronts: ['western', 'air_war'],
    countries: ['United Kingdom', 'Canada', 'Germany', 'United States'],
    figures: [],
    note: 'Operation Jubilee landed 6,086 troops, mostly the Canadian 2nd Division, at Dieppe on 19 August 1942; 3,623 Allied casualties within ten hours (3,367 is the Canadian contingent), including 1,874 captured, and 28 of the 58 Churchill tanks that landed were destroyed or abandoned. The RAF committed 1,700 aircraft and lost 106 against 48 Luftwaffe losses. Lord Mountbatten was the overall commander; the United States sent 50 Rangers.',
    levels: {
      primary: {
        cause: 'The Allies wanted to find out whether they could land an army on a coast held by Germany, and they also wanted to test new landing craft and gather information.',
        what: 'In August 1942 Canadian troops raided the French port of Dieppe, supported by ships and aeroplanes. They were soon trapped on the beach and had to withdraw.',
        consequence: 'Nearly 3,400 men were killed, wounded or captured. What was learned helped the Allies plan the much bigger landing in Normandy in 1944, where they built their own harbours instead of trying to take one.',
      },
      secondary: {
        cause: 'Three pressures produced the raid: Stalin’s demand for a second front in 1942, Combined Operations’ need to test a method for seizing a port, and Churchill’s wish to keep the army busy while North Africa was prepared.',
        what: 'The plan depended on surprise and on taking the cliffs and battery positions before the assault on the town; the elements of the plan failed almost simultaneously - the naval bombardment was cancelled, the German convoy sighted the fleet, and the tanks were too late.',
        consequence: 'The “lessons of Dieppe” were real and are visible in Overlord: no frontal assault on a port, the Mulberry artificial harbours, overwhelming fire support, and a landing at dawn on open beaches rather than at a town.',
      },
      university: {
        cause: 'The raid’s justification has been argued for eighty years. The orthodox case is that Dieppe bought information that could not be obtained on paper; the critical case, advanced in the Canadian official history and after, is that the intelligence it produced was negligible and that its real function was political - to show Stalin an effort.',
        what: 'What is documented is the operational failure of joint planning: no rehearsal, three services with incompatible timetables, an intelligence estimate about German strength that was wrong by a factor of four, and a decision by the naval commander to cancel the bombardment without consulting the army.',
        consequence: 'Dieppe is the standard teaching case in British and Canadian staff colleges on coalition command, and a reason why the 1944 planning staffs refused to accept any plan that depended on taking a port intact.',
      },
    },
  },
  {
    id: 'stalingrad_street_fighting',
    date: '1942-09-13',
    precision: 'day',
    title: 'Stalingrad: the fight for the factory districts',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union', 'Romania', 'Hungary', 'Italy'],
    figures: ['chuykov', 'zhukov', 'paulus', 'hitler'],
    note: 'German aircraft bombed the city on 23 August 1942, Soviet reports give 955 killed and 1,181 wounded between 23 and 26 August (Luftflotte 4 dropped ~1,000 tons on 23 August) and destroying most of the centre; by mid-September Sixth Army held 90 per cent of the built-up area and reached the Volga north and south of the city. Chuikov’s 62nd Army fought for the Barrikady ordnance works, the Tractor Factory and the Red October steelworks, where the life expectancy of a newly-arrived man was popularly quoted as a day. On 28 July Stalin had issued Order No. 227, “Not one step back”, and penal companies and blocking measures were used against troops who withdrew without orders.',
    levels: {
      primary: {
        cause: 'Hitler wanted the city on the Volga that carried oil and grain from the south, and it also had his rival’s name, so he would not give up trying to take it.',
        what: 'In the autumn of 1942 German and Soviet soldiers fought for single floors, staircases and machine-shop halls in the ruins of Stalingrad, with snipers and hand grenades instead of manoeuvre.',
        consequence: 'The German army was stuck in the city, and its flanks were held by Romanian, Italian and Hungarian troops with worse weapons - which is exactly where the Soviet attack came in November.',
      },
      secondary: {
        cause: 'The German drive to the Volga in July-August 1942 was the second half of the summer offensive; Hitler split Army Group South between the Caucasus oil fields and Stalingrad, and then threw Sixth Army into the city to break Soviet resistance on the river.',
        what: 'Chuikov fought “hugging” tactics, keeping the front lines so close that German air and artillery support risked hitting their own men. Pavlov’s House and the three factories were fought over for weeks; the Soviets held a strip of the west bank 200 metres deep in places.',
        consequence: 'German losses in the city, and the exposure of the flanks to Axis satellite armies, made Operation Uranus on 19 November possible. Stalingrad cost Germany the strategic initiative it never recovered.',
      },
      university: {
        cause: 'The city is the pivot of the argument about whether the German defeat in 1942 was strategic or operational: Anthony Beevor and the German official history both stress that Sixth Army was already immovable before Uranus, while the “lost because of Hitler” reading of Paulus’s conduct rests on the 24 July and later directives.',
        what: 'The social history of the battle - Soviet soldiers’ letters, the Order 227 blocking detachments, the German letters home about the cold and the corpses - has largely displaced the older purely operational account.',
        consequence: 'Stalingrad’s memorial politics is another matter: Soviet and Russian commemoration systematically suppressed the extent of the 1942 catastrophe in the city and the penal battalions’ share, and the Mamayev Kurgan complex of 1967 is a monument to a version of the battle that Khrushchev had to write.',
      },
    },
  },

  {
    id: 'bardia_1941',
    date: '1941-01-03',
    precision: 'day',
    title: 'The Battle of Bardia opens the exploitation of Compass',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['Australia', 'United Kingdom', 'Italy'],
    note: 'Bardia was attacked on 3 January 1941 by Australian troops supported by British armour, and fell on 5 January; the Italian garrison commander had begun evacuating but the port was closed by the attack. Italian and British prisoner totals differ, so no exact number is given.',
    levels: {
      primary: {
        cause: 'The Italian army had retreated into its fortified port of Bardia on the Libyan coast.',
        what: 'Australian soldiers, with British tanks, attacked the stronghold on 3 January and captured it within two days.',
        consequence: 'Thousands of Italian soldiers were taken prisoner, and the British advance into Libya continued.',
      },
      secondary: {
        cause: 'Operation Compass had driven the Italians out of Egypt, but Bardia was a fortified position that had to be cleared before the advance could continue along the coast.',
        what: 'The assault combined infantry, artillery and tanks against the perimeter; the defenders had prepared minefields and wire but little effective mobile response.',
        consequence: 'The fall of Bardia opened the road to Tobruk, which fell later in January, and left the Italian army in Cyrenaica collapsing.',
      },
      university: {
        cause: 'The battle is a study in the limits of static defence: the Italian fortifications were substantial, but the garrison lacked the training and command cohesion to use them under a coordinated armoured attack.',
        what: 'Australian accounts stress the infantry assault; British accounts emphasise the armour and artillery that made the breach possible, and the two are complementary rather than competing explanations.',
        consequence: 'The speed of the victory encouraged planners to expect a general Italian collapse, which contributed to the decision to send forces from North Africa to Greece just as Germany was preparing to intervene there.',
      },
    },
  },
  {
    id: 'siege_of_tobruk',
    date: '1941-04-10',
    precision: 'day',
    title: 'The siege of Tobruk begins',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['United Kingdom', 'Australia', 'Germany', 'Italy'],
    note: 'Axis forces invested the port on 10 April 1941 after the British retreat from Cyrenaica; the garrison, including the Australian 9th Division, held until its relief in October. The siege was supplied by sea from Egypt, and its endurance mattered as much as the front line held inside Libya.',
    levels: {
      primary: {
        cause: 'German and Italian forces had pushed the British back, and the port of Tobruk was left behind their advance.',
        what: 'The Axis army surrounded Tobruk on 10 April, but the soldiers inside refused to surrender and held the port.',
        consequence: 'The siege lasted for months, and the supply ships that reached the harbour became as important as the fighting on land.',
      },
      secondary: {
        cause: 'The British withdrawal from Cyrenaica left a garrison in Tobruk that could threaten the Axis supply line towards Egypt.',
        what: 'Repeated German and Italian attacks failed to break the perimeter, while a sea link from Egypt kept the garrison supplied despite air attack.',
        consequence: 'Tobruk became a symbol of resistance and a strategic obstacle: Rommel could not advance on Egypt while a hostile port lay behind him.',
      },
      university: {
        cause: 'The defence rested on a combination of fixed fortifications, aggressive patrolling and sea supply, all of which the Axis underestimated; the port also absorbed Italian and German divisions that might otherwise have been available elsewhere.',
        what: 'Relief attempts in June and August 1941 failed at the frontier, and the garrison was eventually withdrawn by sea and replaced, ending a siege that had lasted more than six months.',
        consequence: 'The history of the siege is contested between accounts that celebrate the endurance of the garrison and those that ask whether holding the port was worth the losses imposed on the wider position in Libya.',
      },
    },
  },
  {
    id: 'minsk_encirclement',
    date: '1941-06-28',
    precision: 'day',
    title: 'German armies close the pocket at Minsk',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union'],
    figures: ['hitler'],
    note: 'The encirclement around Minsk was closed on 28 June 1941 by the 2nd and 3rd Panzer Groups of Army Group Centre. The number of Soviet soldiers trapped is estimated in the hundreds of thousands, but German and Soviet counts differ substantially; no single figure is asserted.',
    levels: {
      primary: {
        cause: 'The German attack had driven deep into Belarus faster than the Soviet command expected.',
        what: 'Two German pincers met near Minsk and surrounded large Soviet forces west of the city.',
        consequence: 'Soviet armies were cut off and destroyed, and the German advance continued towards Smolensk.',
      },
      secondary: {
        cause: 'Soviet forces in Belarus were still deploying when the invasion began, and orders to counter-attack exposed them to German armoured thrusts that closed behind them.',
        what: 'The pincers met east of Minsk, cutting off several Soviet armies; organised resistance continued in the pocket for days after the ring closed.',
        consequence: 'The scale of the encirclement stunned both sides, but it did not destroy the Red Army: fresh formations were already moving from the interior.',
      },
      university: {
        cause: 'Minsk is one of the largest encirclements in military history and shows both the effectiveness of German operational art in 1941 and the catastrophic effect of Soviet deployment too far forward with inadequate transport and command control.',
        what: 'Soviet accounts treat the pocket as a series of separate armies failing mutually to support each other rather than one uniform collapse; German after-action reports exaggerate the completeness of the victory.',
        consequence: 'The huge prisoner counts shaped German expectations of a short campaign, which in turn made the failure to plan for winter and prolonged logistics more likely.',
      },
    },
  },
  {
    id: 'smolensk_1941',
    date: '1941-07-10',
    precision: 'day',
    title: 'The Battle of Smolensk begins',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union'],
    figures: ['zhukov'],
    note: 'The fighting around Smolensk lasted from 10 July to early September 1941, comprising a German encirclement and repeated Soviet counter-attacks. It delayed the German advance on Moscow for weeks; both sides claimed success, and loss estimates vary widely.',
    levels: {
      primary: {
        cause: 'The German army was advancing towards Moscow and had to break the Soviet line at Smolensk.',
        what: 'German forces encircled Soviet armies near the city, but the fighting went on for weeks as Soviet units counter-attacked.',
        consequence: 'The advance was delayed, and the war clearly was not going to be over in a few weeks.',
      },
      secondary: {
        cause: 'Stalin committed fresh armies to hold the Smolensk line and launched counter-attacks before they were fully prepared.',
        what: 'German armoured pincers closed around parts of the Soviet front, yet Soviet attacks continued against the German flanks and made the pocket expensive to reduce.',
        consequence: 'The delay gave the Soviet Union time to prepare the defences of Moscow, and it forced German planners to reconsider the timetable for the campaign.',
      },
      university: {
        cause: 'Smolensk is where the German blitzkrieg first met an opponent able to keep feeding new formations into the battle, even at terrible cost.',
        what: 'German reports describe a series of encirclements; Soviet history describes a defensive operation with counter-strokes that fixed German forces, and both framings describe real aspects of the fighting.',
        consequence: 'The argument matters because the delay is one of the reasons the German army reached Moscow in December with exhausted troops — a point that later commanders and historians used to explain the failure of Barbarossa.',
      },
    },
  },
  {
    id: 'uman_pocket',
    date: '1941-08-15',
    precision: 'day',
    title: 'The Uman pocket closes in Ukraine',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union'],
    note: 'In the second half of August 1941 German and Romanian forces encircled Soviet armies near Uman in central Ukraine, taking a large number of prisoners. Figures for the pocket are estimates and differ between German and Soviet records.',
    levels: {
      primary: {
        cause: 'German forces were sweeping across Ukraine, and two Soviet armies were trying to withdraw eastwards.',
        what: 'German pincers met near Uman on 15 August and surrounded the retreating armies.',
        consequence: 'Many Soviet soldiers were captured, and the German army pressed on towards Kiev and the lower Dnieper.',
      },
      secondary: {
        cause: 'The Soviet South-western Front had been ordered to hold positions that German armour had already turned, leaving its armies exposed as they withdrew.',
        what: 'The pocket closed within days, and although some units broke out, most of the encircled force was lost; the fighting continued eastwards through late August.',
        consequence: 'The loss weakened Soviet defences in Ukraine and encouraged the German command to turn south towards Kiev before resuming the drive on Moscow.',
      },
      university: {
        cause: 'Uman is best read as part of the same pattern as Minsk: an army ordered to stand where it had no operational depth, then caught while attempting to move.',
        what: 'The Soviet high command issued counter-attacking orders late and through communications that were repeatedly cut, and German air superiority made daylight movement costly.',
        consequence: 'The decision to turn south towards Kiev remains one of the debated choices of the 1941 campaign: it brought a large victory but consumed the weeks before the autumn mud and winter.',
      },
    },
  },
  {
    id: 'operation_typhoon',
    date: '1941-10-02',
    precision: 'day',
    title: 'Operation Typhoon: the German drive on Moscow begins',
    kind: 'battle',
    fronts: ['eastern'],
    countries: ['Germany', 'Soviet Union'],
    figures: ['hitler', 'zhukov'],
    note: 'The offensive opened on 2 October 1941, promising a final push before winter. It bogged down in the autumn mud, then met the Soviet counter-offensive of 5 December, the outcome carried by the card “Soviet counter-offensive before Moscow”. German strength estimates for Typhoon are order-of-battle approximations, not exact counts.',
    levels: {
      primary: {
        cause: 'Germany believed the Soviet army was nearly beaten and wanted to take Moscow before winter.',
        what: 'On 2 October the German armies attacked towards the capital from three directions.',
        consequence: 'They came close to Moscow, but the mud slowed them and the winter counter-attack drove them back.',
      },
      secondary: {
        cause: 'After the victories at Minsk, Smolensk and Kiev, the German command expected one more encirclement to decide the campaign.',
        what: 'Typhoon encircled large Soviet forces at Vyazma and Bryansk and reached within sight of Moscow, but the roads turned to mud and the leading divisions ran out of fuel and winter equipment.',
        consequence: 'The offensive stalled, and the Soviet counter-offensive of 5 December ended any chance of taking the capital in 1941.',
      },
      university: {
        cause: 'Typhoon was planned on the assumption that Soviet reserves were exhausted, which was wrong: Stavka was forming fresh formations in the interior and transferring divisions from the Far East after Sorge’s intelligence that Japan would strike south.',
        what: 'German operational planning also assumed the campaign would end before winter, so no adequate provision was made for cold-weather clothing, lubricants or road maintenance.',
        consequence: 'The failure is the central example of the argument between historians who emphasise German logistics and those who emphasise Soviet operational resilience; both are needed, and neither alone explains December.',
      },
    },
  },
  {
    id: 'moscow_november_parade',
    date: '1941-11-07',
    precision: 'day',
    title: 'The 7 November parade in Moscow',
    kind: 'home_front',
    fronts: ['eastern', 'home'],
    countries: ['Soviet Union'],
    figures: ['stalin'],
    note: 'The annual October Revolution parade was held on Red Square on 7 November 1941 while German forces were within reach of Moscow; troops marched from the square towards the front. Stalin’s speech invoked earlier Russian defenders of the country. It was a political act of defiance rather than a map change.',
    levels: {
      primary: {
        cause: 'German armies were close to Moscow, and people were afraid the city would fall.',
        what: 'On 7 November the Soviet government held its usual parade in Red Square, and soldiers marched straight from it to the battlefield.',
        consequence: 'The parade showed that the government had not given up, and it became a symbol of the defence of Moscow.',
      },
      secondary: {
        cause: 'Stalin wanted to demonstrate that the capital was not evacuated and to raise morale at a moment when the German advance seemed unstoppable.',
        what: 'Troops from the guards formations paraded in snow on Red Square, with the leadership watching from the Kremlin wall; some units went directly to the front afterwards.',
        consequence: 'The spectacle mattered for Soviet morale and for foreign observers, but it did not change the military situation, which worsened before the December counter-offensive.',
      },
      university: {
        cause: 'The parade belongs to the history of wartime legitimacy: the regime deliberately staged continuity with the revolution and with earlier Russian military heroes even as it relied on a patriotic, rather than purely ideological, appeal.',
        what: 'German radio reported the event as evidence of Soviet desperation; Soviet accounts turned it into a founding legend of the Great Patriotic War, and both readings are political rather than operational.',
        consequence: 'The parade should not be confused with a turning point: within days the German front was closer to the city, and the military change came in December, not on 7 November.',
      },
    },
  },


  {
    id: 'case_anton',
    date: '1942-11-11',
    precision: 'day',
    title: 'Case Anton: Germany occupies Vichy France',
    kind: 'invasion',
    fronts: ['home', 'mediterranean'],
    countries: ['Germany', 'Italy', 'France'],
    note: 'After the Allied landings in French North Africa on 8 November, German and Italian forces occupied the unoccupied zone of France on 11 November 1942, ending Vichy’s nominal independence while leaving Pétain as head of state. The French fleet at Toulon was scuttled on 27 November; see the separate card. This map has no November 1942 border state, so the change is carried by the events, not by the border fills.',
    levels: {
      primary: {
        cause: 'The Allies had landed in French North Africa, and Germany no longer trusted Vichy to stay neutral.',
        what: 'On 11 November German troops marched into the part of France that had not been occupied since 1940, and Italian troops occupied the south-east.',
        consequence: 'Vichy lost the last of its independence, though Pétain officially stayed in office.',
      },
      secondary: {
        cause: 'Operation Torch had made France a battlefield; Germany needed to secure the Mediterranean coast and prevent the French army in North Africa from being reinforced from the homeland.',
        what: 'German forces crossed the demarcation line on 11 November and occupied the whole country, while the French army offered no organised resistance and the fleet at Toulon prepared to deny it to the Germans.',
        consequence: 'The occupation ended the fiction of an independent Vichy state and made collaboration an open military occupation; it also drove many French officials and officers towards the Resistance.',
      },
      university: {
        cause: 'Case Anton shows the limit of Paxton’s argument about Vichy’s room for manoeuvre: the regime had pursued its own policy while Germany was otherwise engaged, but that autonomy lasted only as long as German strategic interests allowed.',
        what: 'Vichy ordered the army not to resist and ordered the fleet to scuttle; both orders were carried out within days, which tells us as much about the delegation of authority in the French state as about German military strength.',
        consequence: 'The occupation radicalised the Resistance and changed the political question in France from how to preserve sovereignty to how to end the war and punish collaboration.',
      },
    },
  },
  {
    id: 'toulon_fleet_scuttled',
    date: '1942-11-27',
    precision: 'day',
    title: 'The French fleet is scuttled at Toulon',
    kind: 'battle',
    fronts: ['mediterranean'],
    countries: ['France', 'Germany'],
    note: 'On 27 November 1942, German troops moved to seize the French fleet at Toulon; French commanders opened sea valves and set charges, sinking or disabling the greater part of the force before it could be captured. Some small vessels were later salvaged and used by Germany, but the main surface ships did not enter German service.',
    levels: {
      primary: {
        cause: 'German troops had occupied the whole of France and were trying to take the French warships at Toulon.',
        what: 'The French sailors sank their own ships and opened the sea valves so the Germans could not use them.',
        consequence: 'Germany failed to seize the fleet, and the French navy ceased to be a fighting force.',
      },
      secondary: {
        cause: 'The fleet had been demobilised in port under the 1940 armistice, and after Case Anton the Germans intended to take it intact for use in the Mediterranean.',
        what: 'When German forces entered the naval base on 27 November, the French commanders carried out a prearranged scuttling order; most battleships, cruisers and destroyers sank at their moorings.',
        consequence: 'The action denied Germany a significant naval reinforcement, but it also removed the last independent instrument of French state power.',
      },
      university: {
        cause: 'The scuttling is often narrated as a final act of national honour, and it was that for the officers concerned; it is also a case of a state destroying its own assets because it lacked the means either to fight or to hand them over.',
        what: 'The order came from Vichy and was executed with remarkable discipline, though a few vessels were salvaged and commissioned by Germany, so the phrase “the whole fleet” is too broad.',
        consequence: 'The episode settled the question raised by Mers-el-Kébir in 1940: the French fleet would neither join Germany nor return to the Allied side as an intact force.',
      },
    },
  },


  {
    id: 'quisling_government',
    date: '1942-02-01',
    precision: 'day',
    title: 'Quisling is appointed minister-president in Norway',
    kind: 'politics',
    fronts: ['home', 'politics'],
    countries: ['Norway', 'Germany'],
    note: 'On 1 February 1942 the Reichskommissar Josef Terboven installed Vidkun Quisling, leader of the Nasjonal Samling party, as minister-president of Norway. The country had been occupied since April 1940 and the king and government were in exile in London; the appointment made collaboration explicit, although real power remained with the German occupation authorities. Quisling’s name became the English word for a collaborator.',
    levels: {
      primary: {
        cause: 'Germany had occupied Norway and wanted a Norwegian government that would do what it said.',
        what: 'The German governor made Vidkun Quisling, the head of a small pro-Nazi party, the leader of the Norwegian government.',
        consequence: 'Norwegians who opposed the occupation now had a clear collaborationist regime to resist, while the real king and government were in London.',
      },
      secondary: {
        cause: 'Terboven had ruled through a German-controlled council and wanted a more legitimate-looking administration as the occupation settled in.',
        what: 'Quisling’s Nasjonal Samling was given control of ministries and propaganda, but the German Reichskommissar retained authority over security and the economy.',
        consequence: 'The appointment sharpened domestic opposition and helped unify the resistance, while the government in exile gained legitimacy by contrast.',
      },
      university: {
        cause: 'Norway is a useful test of the idea of collaborationist autonomy: the regime had a Norwegian face and its own ideology, but no freedom to end the occupation or moderate German demands.',
        what: 'Quisling had tried a similar coup in 1940 and failed; the 1942 appointment came from the occupier, not from an election, which is why his government never gained broad acceptance.',
        consequence: 'The postwar legal settlement in Norway treated his followers as traitors, establishing a boundary between legitimate political change and serving a foreign occupation that remains a reference point in debates about collaboration.',
      },
    },
  },

  {
    "id": "pearl_harbor_1941",
    "date": "1941-12-07",
    "precision": "day",
    "title": "Attack on Pearl Harbor",
    "kind": "battle",
    "fronts": [
      "pacific"
    ],
    "countries": [
      "United States",
      "Japan"
    ],
    "figures": [
      "roosevelt"
    ],
    "mapNote": "Pin on Ford Island in the roadstead at Pearl Harbor, where the battleships lay. On the Pacific layer, dashed arrows run west from the Japanese carriers to Oahu, and red arrows fan south from Palau toward Malaya, the Philippines and Wake Island.",
    "note": "Two debates run through the literature. The first is whether the blow was a strategic success: junior officers urged a third wave against the dockyards, maintenance shops and oil tank farm, Yamamoto later called the withdrawal ‘a great mistake’, and in retrospect the survival of those facilities let the United States keep operating in the Pacific — while the battleships raised in the shallow roadstead went back into service too. The second debate is about warning, and how much the Hawaiian commanders were told or could have read of the Japanese intentions; official inquiries and the later literature still differ. Dates also shift with longitude: the strike on Oahu fell on 7 December, while the landings in Malaya and the attacks in the Philippines belong to 8 December local time. The ‘third wave’ discussion itself rests on Fuchida’s postwar accounts, which some historians question.",
    "levels": {
      "primary": {
        "cause": "Japan had fought in China since 1937. When the United States and its allies froze Japanese assets and stopped selling Japan oil in 1941, its leaders chose to seize the raw materials of Southeast Asia. Only the American fleet at Hawaii stood in the way.",
        "what": "On the morning of 7 December 1941 carrier aircraft hit Pearl Harbor in two waves. Battleships were sunk or grounded, over 180 aircraft were destroyed, and 2,403 Americans died. The three carriers were away, and the oil tanks and repair yards kept working.",
        "consequence": "The next day the US and Britain declared war on Japan; Germany and Italy declared war on the US on 11 December. Japan also hit the Philippines, Malaya, Guam and Wake Island, and within six months held an empire from Burma to the Pacific."
      },
      "secondary": {
        "cause": "Japan had been fighting in China since 1937, and in July 1941 its move into southern French Indochina led the United States, Britain and the Netherlands to freeze Japanese assets and stop selling Japan oil. Japanese leaders would not give up what they had taken, so they planned to seize the oil, rubber and tin of Malaya and the Netherlands East Indies in one rapid blow. The American Pacific Fleet at Hawaii was the only force that could interrupt that plan, so the Navy proposed a carrier strike to destroy or neutralise it before the troopships sailed.",
        "what": "At 7:48 a.m. Hawaiian time on 7 December 1941, 353 Japanese carrier aircraft struck Oahu in two waves. Torpedo and level bombers hit the battleships moored in the roadstead and the airfields beside them, while midget submarines tried to enter the harbour. Of eight battleships present all were damaged and four were sunk; over 180 US aircraft were destroyed; 2,403 Americans were killed and 1,178 wounded. Japan lost 29 aircraft, five midget submarines and 130 men. Japanese strokes also hit the Philippines, Guam and Wake Island, while forces landed in Malaya.",
        "consequence": "Roosevelt asked Congress for a declaration of war the next day in his ‘day of infamy’ message, and Britain, Canada and Australia followed; on 11 December Germany and Italy declared war on the United States, though the Tripartite Pact did not require them to. Japan took the Philippines, Malaya, Singapore and the Netherlands East Indies within four months. The battleships grounded in the shallow harbour were raised, six returned to service, and the survival of the carriers and the shore facilities meant the base kept operating as a fleet depot."
      },
      "university": {
        "cause": "The attack grew from a strategic dilemma, not a single decision. Japan had been fighting in China since 1937, and its occupation of southern Indochina in July 1941 brought an American asset freeze, followed by the British and Dutch measures, that cut most of Japan’s imported petroleum. Japanese leaders would not surrender the positions they had won, and the requirement they set was plain: American striking power, the Pacific Fleet at Pearl Harbor and the Far East Air Force in the Philippines, had to be destroyed or neutralised before the move south and east against Malaya, the Netherlands Indies, the Philippines, Wake, Guam, the Gilberts, Thailand and Burma. The carrier strike was the naval means to that end, and it also answered the army’s demand that the southern landings be covered at their start.",
        "what": "The strike force of six fleet carriers under Chuichi Nagumo crossed the North Pacific and opened the attack at 7:48 a.m. Hawaiian time with a torpedo-bomber and level-bomber wave against the battleships and the airfields; a second wave followed. Eight battleships were damaged and four sunk, and over 180 US aircraft were destroyed; 2,403 Americans were killed. Some junior officers urged a third strike against the maintenance shops, the dry docks and the oil tanks, but Nagumo, unsure whether enough American aircraft survived on Oahu to be launched against his carriers, withdrew — a decision later judged more consequential than anything sunk, since the yard, the fuel and the three absent carriers kept the base working as a fleet depot. Strokes the same day also hit the US-held Philippines, Guam and Wake Island, and British Malaya, Singapore and Hong Kong.",
        "consequence": "Militarily the blow failed on its own terms: it did not find the carriers, and it left the oil storage and repair facilities untouched, so five battleships and two cruisers were patched or refloated within six months and the base stayed open. Politically it succeeded far beyond planning, uniting American opinion for war and bringing the United States in as a full belligerent alongside Britain. Japan’s rapid conquest then stretched a perimeter from the Aleutians to Burma that the same scarce merchant shipping had to supply. Japan’s decisive defeat at Midway in June 1942 scuttled the plan for a follow-up stroke, and the salvaged battleships survived only to fight their single fleet action at Surigao Strait in October 1944."
      }
    }
  },
  {
    "id": "singapore_falls_1942",
    "date": "1942-02-15",
    "precision": "day",
    "title": "The fall of Singapore",
    "kind": "battle",
    "fronts": [
      "pacific"
    ],
    "countries": [
      "United Kingdom",
      "Australia",
      "India",
      "Japan",
      "Malaya",
      "Singapore"
    ],
    "figures": [
      "churchill"
    ],
    "mapNote": "Singapore lies at the foot of the Malay peninsula, far outside the Europe-centred frame the border layers fill. A pin for the island, and for the Malayan crossings the campaign before it moved through, would be needed.",
    "note": "The prisoner total is reported two ways: Wikipedia gives about 80,000 captured on Singapore itself plus 50,000 taken in Malaya, while the Australian War Memorial essay counts 130,000 prisoners of the Japanese, 15,000 Australian. The Indian National Army numbers also differ inside Wikipedia — the lead says about 40,000 Indian soldiers joined the INA, the text that of roughly 40,000 Indian personnel about 30,000 enlisted and only about 7,000 fought Commonwealth forces. Civilian deaths are given as a range, 31,000 to 57,000, explicitly excluding people killed by Japanese bombing and the 20,000 killed in Malaya. The AWM essay calls Singapore ‘a focus of major historical contention’: the debate concerns Percival’s conduct, the seaward-facing fortress doctrine, and whether the garrison could have held out.",
    "levels": {
      "primary": {
        "cause": "Britain had built its great naval base and trading port at Singapore, the key to defending its empire in South-East Asia. Japanese armies came down the Malay peninsula, country the British had believed no army could cross.",
        "what": "The Japanese attacked the weakest part of the island defences and landed on 8 February 1942. By 15 February supplies were nearly empty and parts of the city were in chaos; that afternoon the British commander surrendered, and about 80,000 troops became prisoners.",
        "consequence": "Churchill called it the worst disaster in British military history. British prestige in Asia never recovered, and Singapore stayed in Japanese hands until the end of the war, while many prisoners died of neglect, abuse or forced labour."
      },
      "secondary": {
        "cause": "Singapore was the foremost British military base and commercial port in South-East Asia and central to interwar defence planning, but its heavy guns faced seaward and the Malay jungle was wrongly thought impassable. Yamashita brought just over 30,000 men of three divisions down the peninsula, and their outflanking marches swept Percival’s larger but partly untrained force back onto the island.",
        "what": "The defenders, about 85,000 men of whom 15,000 were administrative and many newly arrived or half-trained, were spread in a thin perimeter along the whole coastline with no proper reserve. The Japanese struck the weakest sector and established a beachhead on 8 February; Percival had expected the main crossing in the north and could not reinforce in time. By 15 February supplies were nearly empty and sections of the city were in chaos. Yamashita, short of supplies and eager to avoid costly house-to-house fighting, demanded unconditional surrender, and Percival capitulated that afternoon.",
        "consequence": "About 80,000 prisoners were taken on the island, joining 50,000 captured in Malaya; the Australian War Memorial counts 130,000 prisoners of the Japanese in all, 15,000 of them Australians. Civilian deaths during the battle and the Sook Ching killings that followed are given as 31,000 to 57,000. Most of the Indian prisoners were later recruited into the Indian National Army, which fought for Japan in Burma. The surrender, alongside the fall of Hong Kong and the sinking of Prince of Wales and Repulse, severely undermined British prestige in Asia."
      },
      "university": {
        "cause": "Britain built the naval base at Singapore after the Anglo-Japanese alliance lapsed in 1923, and the Singapore strategy rested on a fleet able to defend it. The demands of the European war left Malaya with a small garrison, and after the loss of Prince of Wales and Repulse in December 1941 there were no capital ships to intervene. Assumptions did the rest: the fortress was designed for defence against seaborne attack, the Malay jungle was treated as an obstacle, and the Johore Strait was thought a secondary sector. Yamashita’s Imperial Guards, 5th and 18th Divisions — just over 30,000 men with light tanks, bicycle mobility and air superiority — exploited each of these errors during the Malayan campaign.",
        "what": "Two Australian brigades held an 11-mile frontage separated by the Kranji River, and Percival’s 85,000 men, 15,000 of them administrative, were distributed along the entire coastline without an adequate reserve. Churchill ordered Percival to fight to the last man. The main assault on 8 February fell on the weakest sector and established a beachhead before the defenders could be reinforced; communication and leadership failures compounded the breach, and the perimeter shrank to the city. Yamashita, whose own divisions were exhausted and short of ammunition, also wished to avoid street fighting; he summoned Percival to the Ford Motor Factory, and the capitulation was signed on the afternoon of 15 February.",
        "consequence": "The largest surrender in British history cost the empire its symbolic fortress and, with Hong Kong and the loss of Prince of Wales and Repulse, destroyed the credibility of British protection in Asia and pushed the region towards the end of colonial rule after the war. Sook Ching murdered thousands of Chinese residents; other communities suffered too, and hardship under Japanese occupation lasted three and a half years. Prisoner policy radicalised the garrison: most of the roughly 40,000 Indian prisoners were recruited into the Indian National Army that the Japanese raised from the captured Indian ranks, while Australian and British prisoners went to the Siam–Burma railway and to Sandakan. The fall therefore shaped both the military history of the war and the decolonisation of South-East Asia."
      }
    }
  },
  {
    id: 'anglo_iraqi_war_1941',
    date: '1941-05-02',
    precision: 'day',
    title: 'Iraq 1941: the coup in Baghdad that brought Britain back in',
    kind: 'battle',
    fronts: ['middle_east'],
    countries: ['United Kingdom', 'India', 'Germany', 'Italy', 'Australia'],
    note: 'Wikipedia puts the coup on 1 April 1941, the day after the Regent fled Baghdad for Habbaniya, and gives 18 April for the arrival of the first convoy at Basra; the official history gives 3 April for the coup and brings the convoy’s ships in on the morning after the first flights on 17 April. Wikipedia has the mayor of Baghdad sign an armistice at four in the morning on 31 May on a bridge over the Washash Canal. The two accounts count the Golden Square differently too: four senior military commanders in Wikipedia, four prominent army and air force officers in the official history.',
    mapNote: 'Baghdad sits at the far end of the line drawn from Basra. The column that relieved Habbaniya ' +
      'crossed the desert from Palestine.',
    levels: {
      primary: {
        cause: 'A new government in Baghdad led by Rashid Ali al-Gaylani turned against Britain in April 1941 and let German and Italian aircraft land in Iraq.',
        what: 'Iraqi troops surrounded the airbase at Habbaniya. British and Indian columns came from Basra and from Palestine, broke the siege, took Mosul and reached Baghdad by the end of May.',
        consequence: 'Britain occupied Iraq again and put back a government that would cooperate. The oil, the pipelines and the route to India were safe for the rest of the war.',
      },
      secondary: {
        cause: 'The 1937 treaty let Britain keep bases at Basra and Habbaniya, which Iraqi nationalists hated. Rashid Ali took power in early April 1941 with the backing of senior officers known as the Golden Square, after the Regent fled the capital.',
        what: 'Habbaniya, held mostly by training-school aircraft and levies, survived from 2 May while a ' +
          'column under Brigadier Kingstone crossed the desert from Palestine. German aircraft flew into ' +
          'Mosul, which fell on 30 May. Rashid Ali fled to Iran that night and an armistice was signed ' +
          'the next morning.',
        consequence: 'Iraq became a British base again, and the victory made an invasion of Vichy-held Syria possible from the east. A British-backed government later declared war on Germany.',
      },
      university: {
        cause: 'Iraq had been mandated to Britain and granted independence in 1932, but the 1937 treaty left ' +
          'the Royal Air Force its bases at Shaibah, by Basra, and at Habbaniya on the Euphrates, on the ' +
          'air route from Egypt to India, and the right to move forces through the country in wartime. ' +
          'Rashid Ali, backed by nationalist officers, used the Anglo-Egyptian crisis and Rommel’s threat ' +
          'to the Delta to argue that the British position was collapsing.',
        what: 'The fighting was decided by airfields and by time. Habbaniya’s Air Training School aircraft ' +
          'flew on improvised armament until relief arrived, while Kingcol, assembled in Palestine, ' +
          'crossed the desert to the Mujara bridge rather than risk Ramadi. German air support arrived ' +
          'too late to help, through Syrian airfields that Vichy France had opened to the Axis after the ' +
          'Fall of France. Mosul was taken on 30 May, and Rashid Ali and his supporters crossed into Iran ' +
          'the same evening.',
        consequence: 'The campaign cost Britain little and gave it a flank for Operation Exporter, the Iraqi oil for ' +
          'the Mediterranean theatre and a land route to Iran that mattered once Germany attacked the ' +
          'Soviet Union. Historians have treated the affair as a colonial episode that turned into a ' +
          'strategic asset; the nationalist movement it left behind was not destroyed but only postponed.',
      },
    },
  },
  {
    id: 'syria_lebanon_1941',
    date: '1941-06-08',
    precision: 'day',
    title: 'Syria and Lebanon 1941: Britain fights Free France’s enemies, and Frenchmen',
    kind: 'battle',
    fronts: ['middle_east'],
    countries: ['United Kingdom', 'India', 'Australia', 'France', 'Germany', 'Italy'],
    figures: ['de_gaulle'],
    note: 'Wikipedia puts the request for an armistice on 10 July, with the convention signed at Acre on 14 July; Playfair gives the same date for the signature at Acre by General Wilson and General de Verdilhac, and notes that General Catroux could not sign because Vichy would have nothing to do with the Free French, so he signed a separate document. Casualties, which the accounts do not agree on, are not given here. Wikipedia counts 5,668 men of the Vichy force who went over to the Free French, and 37,563 military and civilian personnel sent back to France in eight convoys after the convention.',
    mapNote: 'The invasion was given three objectives: the airfields at Beirut, Damascus and Rayak. The line ' +
      'drawn here runs to Beirut and inland to Damascus.',
    levels: {
      primary: {
        cause: 'Syria and Lebanon were held by French troops loyal to Vichy, the government that had made ' +
          'peace with Germany, and German and Italian aircraft used the airfields there on their way to ' +
          'attack Iraq.',
        what: 'In June and July 1941 British, Indian, Australian, Free French and other troops invaded from Palestine and Jordan, fighting Vichy French forces along the coast road to Beirut and inland to Damascus.',
        consequence: 'Syria and Lebanon passed to the Free French, the Axis lost its airfields, and the northern flank of the British position in the Middle East was secure for the campaigns to come.',
      },
      secondary: {
        cause: 'After the Fall of France the Mandate had been obeyed by the Vichy government, which allowed Axis aircraft into Syria. Once the revolt in Iraq was crushed, Britain could not leave a base for the Luftwaffe so close to Palestine, Egypt and the oil route.',
        what: 'The invasion began on 8 June along three lines towards Beirut, Damascus and Rayak. Vichy troops defended stubbornly, counterattacked at Merdjayoun and held the Litani, but by 10 July Australian troops were on the edge of Beirut and the French asked for terms. The convention was signed at Acre on 14 July.',
        consequence: 'The convention let the Vichy garrison go home, and part of the force went over to the Free French instead. Syria and Lebanon were left in the hands of de Gaulle’s supporters, with independence promised to the states of the Mandate.',
      },
      university: {
        cause: 'The campaign rested on a strategic fear rather than on evidence of an Axis build-up: that Syria, administered by the High Commissioner under the Vichy regime, would become a base for German air power over Palestine, the Iraqi oilfields and the routes to Egypt and India. Admiral Darlan’s agreement to let Axis aircraft refuel in Syria after the Iraq fighting supplied the immediate provocation, while de Gaulle pressed for an operation that would give the Free French their first territory.',
        what: 'Operation Exporter was mounted in haste with inadequate transport, and its first phase was held up on all three axes. The defence of the Litani, the counterattack at Merdjayoun and the fighting for Damour and Kissoué showed that the Vichy force was neither small nor willing to surrender, and the advance on Beirut along the coast road only succeeded after air and sea bombardment. The Armistice of Saint-Jean-d’Acre, signed on 14 July, ended the fighting.',
        consequence: 'The occupation cost Britain a division it badly needed in the Western Desert and left the Levant states to their independence in 1943, which de Gaulle had promised and Britain distrusted. Post-war French historiography has treated the campaign as a civil war between Frenchmen, and British accounts as a strategic necessity; both agree the estimates of Vichy strength and intention were wrong when the plan was made.',
      },
    },
  },
  {
    id: 'persia_1941',
    date: '1941-08-25',
    precision: 'day',
    title: 'Anglo-Soviet invasion of Iran: the Gulf ports, the oilfields and the railway are occupied',
    kind: 'invasion',
    fronts: ['middle_east'],
    countries: ['United Kingdom', 'India', 'Soviet Union', 'Iran', 'Iraq'],
    note: 'The date given is 25 August 1941, the day the invasion began. The account followed here dates the fall of the government and the Shah’s abdication to 28 August; Wikipedia dates the abdication to 16 September, after the Allies refused to withdraw and put terms to his son. No casualties are given for this operation, because no account here gives any.',
    mapNote: 'The line runs inland from Basra, the base the attack moved from, to Khorramshahr on the waterway and on to Ahvaz and its oilfields. Ahvaz is where the card is pinned. The sea crossing to the Caspian is drawn as a separate line.',
    levels: {
      primary: {
        cause: 'Iran kept German engineers and technicians after becoming neutral, and the Allies feared its oil would fall into German hands. Both also wanted a secure route for supplies to the Soviet Union, at war with Germany since June 1941.',
        what: 'British forces from Iraq crossed the border on 25 August 1941 and Soviet columns came in from the north. The division from Basra took Khorramshahr on the waterway and pushed on towards Ahvaz and its oilfields, meeting little opposition.',
        consequence: 'Iran was occupied for the rest of the war. Its Gulf ports and its railway became the route by which American and British supplies reached the Soviet Union, and Reza Shah went into exile in favour of his son.',
      },
      secondary: {
        cause: 'Two diplomatic notes had been delivered to the Iranian government before the invasion, and the demands in them had not been met; pressure on Iran and on the Shah had led to increased tensions and to anti-British rallies in Tehran. The aim behind the operation was the route: the vital supply line from the Persian Gulf to the Caspian, by which it was hoped to send material aid to the Russians, was in danger of being interrupted and might well be closed altogether.',
        what: 'The operation was launched by Quinan, commanding the troops in Iraq, and began on 25th August, and he was first to occupy the oilfields at Ahwaz, near the head of the Persian Gulf. The division that advanced from Basra took Qasr Sheikh and carried Khorramshahr next to Abadan on the same day, and reached Ahvaz by the early morning of 27 August, where an attack on the defences around the city was at first repelled. On 28th August all resistance ceased; the Persian Government fell; the Shah abdicated in favour of his son.',
        consequence: 'Iran was occupied for the rest of the war, and its ports and railway carried supplies to the Soviet Union. The base the attack had moved from was no afterthought: the security of Basra and of its sea communications was held to be essential, and India was preparing the area as a base. Traffic grew until the Mediterranean route opened in 1943, after which the crossing was less needed.',
      },
      university: {
        cause: 'The objects were chosen narrowly: the oil and the railway, not the country. The British hoped to capture Ahvaz and then drive north into Zagros Mountains passes to reach Qazvin, where they would link up with British troops in central Iran and Soviet troops from the north, and the British and Soviet forces met at Sanandaj on 30 August and at Qazvin on 31 August. Basra had been developed as a base because the security of Basra and of its sea communications was held to be essential, and India was preparing the area as a base; the Gulf end of the railway was where that base and that route met.',
        what: 'The invasion was a surprise attack described by Allied forces as rapid and conducted with ease, and the fighting that mattered was short. At Khorramshahr the sloop Yarra surprised the Iranian sloop Babr and sank it at its dock; ashore the division from Basra carried the town and Abadan on 25 August, and at Ahvaz the entrenched defence General Mohammad Shahbakhti had prepared halted the Indian Army advance until 29 August, when word reached the Iranian commanders that their government had accepted a ceasefire. The dates the two accounts give for that fall differ, and both are recorded here rather than resolved: the official history puts the end of resistance, the fall of the government and the abdication together on 28 August, and Wikipedia puts the abdication on 16 September.',
        consequence: 'The occupation made the corridor, and the corridor, not the fighting that produced it, is why the operation is remembered. The official history’s judgement is that the supply line from the Gulf to the Caspian was the object that the operations in the area were built around: it was thought to be in danger of being closed as early as 1941, it was threatened again by the German advance into the Caucasus in 1942, and it was eased by the opening of the Mediterranean in 1943. What the occupation and the blockade did to Iran and to its people is outside the two accounts followed here.',
      },
    },
  },
  {
    id: 'east_africa_1941',
    date: '1941-01-19',
    precision: 'day',
    title: 'East Africa 1941: the offensive delivered from Sudan and from Kenya',
    kind: 'battle',
    fronts: ['east_africa'],
    countries: ['United Kingdom', 'India', 'South Africa', 'Italy', 'Ethiopia'],
    note: 'No casualties are given for this campaign, because the only account that gives any counts the whole war in East Africa rather than the offensive of these two lines, and keeps its totals in a table. The dates given are the two accounts’ own.',
    mapNote: 'Two lines are drawn for the campaign: one from Gallabat to Massawa by Kassala, Agordat, Keren and Asmara, and one north from Kismayu. The two are never joined.',
    levels: {
      primary: {
        cause: 'Italy had taken Ethiopia before the war began, and from there its armies threatened Sudan, Kenya and the Red Sea. After the Italian advances of 1940 were held, British, Indian, African and South African troops counterattacked from the Sudan and from Kenya in January 1941.',
        what: 'From Sudan they took Agordat, then Keren, Asmara and the port of Massawa. From Kenya they took Kismayu and Mogadishu in February and pressed north to Addis Ababa, which fell in early April.',
        consequence: 'Italian East Africa collapsed in the spring of 1941, the threat to shipping in the Red Sea was ended, and Emperor Haile Selassie entered his capital again in May 1941, after an exile that had begun in May 1936.',
      },
      secondary: {
        cause: 'The conquest of Ethiopia had left a large Italian army in East Africa, but it had outrun its supply, and in November 1940 the order came to evacuate Kassala, Gallabat and Maiurno. Wavell planned an attack into Eritrea from Sudan and into Italian Somaliland from Kenya, on two separate lines of communication.',
        what: 'The advance north from Sudan took Agordat on 1 February 1941, and from Agordat there was no practicable way to Asmara save by the main road through Keren. Keren was attacked in February and taken on 27 March; the port of Massawa fell on 8 April. In the south Kismayu was taken on 14 February and Mogadishu on 25 February, and Addis Ababa fell on 6 April.',
        consequence: 'The Italian surrender in Eritrea ended organised resistance there and fulfilled the British objective of ending the threat to Red Sea shipping. On 11 April 1941 Roosevelt rescinded the status of the Red Sea as a combat zone under the Neutrality Acts, which freed American ships to carry supplies by that route.',
      },
      university: {
        cause: 'East Africa was the one theatre where Britain could attack in 1941 with a smaller force, because the Italian position was a logistical fiction: a conquered empire held by a railway with no through capacity, cut off once Aden and the Red Sea were closed to its traffic. The two British axes therefore ran on their own lines of communication, the northern one resolving as a series of set-piece battles and the southern one as a long pursuit across Italian Somaliland.',
        what: 'The northern axis was decided at Keren, where the road to Asmara passes between hills: two direct assaults by 4th and 5th Indian Divisions in February were held, and the attack was delivered again on 15 March after an air bombardment by squadrons 14, 47, 223 and 237 and the guns of both divisions. Keren fell on 27 March and Massawa on 8 April. In the south the Italian Somaliland garrison gave way so quickly that Mogadishu was occupied unopposed; no line is drawn here between the two axes, because the country between them had neither roads nor fighting.',
        consequence: 'The campaign is usually read as proof that the Italian armies could be beaten, and more recently as a question of logistics and air power rather than numbers. It was also the only theatre where a conquered state was restored, and the Emperor’s entry into Addis Ababa on 5 May gave the war a public symbol no other campaign supplied. What the liberation left unsettled — who governed Ethiopia afterwards — proved harder than the campaign.',
      },
    },
  },
  {
    id: 'keren_1941',
    date: '1941-03-15',
    precision: 'day',
    title: 'Keren: the battle that opened the road to Asmara',
    kind: 'battle',
    fronts: ['east_africa'],
    countries: ['United Kingdom', 'India', 'Italy'],
    note: 'The official history gives the cost as 536 British killed and 3,229 wounded, and 3,000 Italians killed on General Frusci’s own reckoning. The second account counts the fighting as a battle of 53 days, from 3 February. The same chapter gives the troops in Eritrea at the end of December 1940 as three colonial divisions and three colonial brigades.',
    mapNote: 'Keren is on the line between Agordat and Asmara, where the only good road north passes through the hills. That is why the battle of the campaign was fought here.',
    levels: {
      primary: {
        cause: 'The road from Sudan to Asmara runs through Keren, where it passes between hills. The Italian army dug in there to stop the British advance coming up from Agordat.',
        what: 'Two attacks in February were thrown back with heavy loss. The attackers brought in another brigade and more guns, and the assault came on 15 March after an air bombardment of the gun areas; the Italians were driven out of Keren on 27 March.',
        consequence: 'Asmara fell within a week and the port of Massawa surrendered on 8 April. That ended the Italian threat to shipping in the Red Sea, which was what the campaign was fought for.',
      },
      secondary: {
        cause: 'Two roads joined at Agordat and went on through Keren, the only route to Asmara, and General Frusci held that route with colonial divisions and brigades. Platt disliked a head-on attack but there was no other practicable way of reaching Asmara.',
        what: '4th and 5th Indian Divisions attacked from 3 February and were held: one position was taken and lost twice, an attempt on another just failed, and the attack was not renewed. The first half of February went to patrols, reconnaissance and bombing the railway between Asmara and Keren. The assault came again on 15 March, with an air bombardment by Nos. 14, 47, 223 and 237 Squadrons and the guns of both divisions, and by 7 a.m. on 27 March the air reported the enemy clearing Keren.',
        consequence: 'The battle was not the last of the campaign but it was decisive, because the Italians withdrew much of their artillery yet never fought with the same determination again. Asmara and Massawa followed in quick succession, and the Indian formations were soon claimed by Syria and the Western Desert.',
      },
      university: {
        cause: 'Keren was won by artillery and air power against an army that could replace nothing it lost. Platt was under pressure to finish in Eritrea so that formations could go back to the Western Desert, which is why a frontal attack was repeated rather than turned: the road to Arresa was examined as an alternative and judged fit only to support a small force.',
        what: 'The fighting is usually described as a single battle, beginning with the first clash in February. The February assaults cost enough that the commander refused to renew them; the preparation that followed was a matter of guns, air photographs and bringing up the 9th Indian Infantry Brigade and the 51st (Middle East) Commando in secret. When the attack came on 15 March it was delivered by 4th Indian Division after an intense bombardment of the gun areas, and the tanks entered Keren on the morning of 27 March.',
        consequence: 'Keren settled the Red Sea in British hands at the moment the convoy route to Egypt mattered most, before the German attack on the Soviet Union opened a second route through Iran. The battle has entered Indian and South African military memory as well as British, and the fighting in Eritrea is one of the few parts of the war in Africa where the outcome was never in doubt after the second month.',
      },
    },
  },
  {
    id: 'addis_ababa_1941',
    date: '1941-04-06',
    precision: 'day',
    title: 'Addis Ababa: the pursuit from Kenya ends at the Ethiopian capital',
    kind: 'liberation',
    fronts: ['east_africa'],
    countries: ['United Kingdom', 'India', 'South Africa', 'Ethiopia', 'Italy'],
    note: 'The day given is the day the capital was captured, 6 April 1941, which both accounts give; the Emperor’s entry is dated 5 May. Wikipedia runs this campaign to 27 November 1941 and records guerrilla warfare in Ethiopia after that, and its casualty totals are for the whole theatre, so none of them is given here. The official history puts the length of the pursuit at over 1,000 miles, and Wikipedia dates the Emperor’s flight from the capital to 5 May 1936 and adds that 5 May has been kept in Ethiopia as Liberation Day since 1951; no second account here gives any of those three.',
    mapNote: 'Addis Ababa is the far end of the line drawn up from Kismayu and Mogadishu, where the pursuit from Kenya ended. The road north to Asmara is not drawn, because that is the other axis of the campaign and is drawn separately.',
    levels: {
      primary: {
        cause: 'The attack north from Kenya had taken Kismayu and Mogadishu in February and kept going. Addis Ababa was the Ethiopian capital and the place the roads and the railway ran through, on which the Italian armies in East Africa depended.',
        what: 'The pursuit came all the way from Kenya and reached the capital at the beginning of April. The city was captured on 6 April 1941, and the Italian troops cut off to the west surrendered a few days later.',
        consequence: 'The Emperor entered his capital again on 5 May, the day the official history gives. The roads that had carried Italian reinforcements now carried troops and transport back towards Egypt.',
      },
      secondary: {
        cause: 'The advance from Kenya began later than the one from Sudan. Wavell doubted whether the capture of the capital would achieve any great strategical purpose, and agreed to press on only when General Cunningham asked to be allowed to go forward because he thought it could be taken easily and that, with the success in Eritrea, it might move the Italians to leave East Africa altogether.',
        what: 'By 30 March Cunningham felt certain he would soon take the city, and a message from Wavell for the Duke of Aosta was dropped on Addis Ababa from the air. The capital fell on 6 April, the same day the Emperor entered Debra Markos to the north after a small force cleared the way; Keren had fallen on 27 March and Massawa followed on 8 April, just after the capital was entered.',
        consequence: 'The road network now ran the other way: Cunningham was ordered north to secure the main road to Asmara, along which reinforcements and transport could pass on their way to Egypt. One country at least had been liberated from Fascist domination and had had its rightful ruler restored, and that is the outcome the official history singles out from the whole campaign.',
      },
      university: {
        cause: 'The capital was worth taking as a communications centre rather than as a fortress. The Italian garrisons that held western Ethiopia were spaced along the main Gojjam road in a wide arc from the southern end of Lake Tana through Dangila and Debra Markos to Addis Ababa, and the Patriot rising that the British had tried to foster depended on the same arc; penning those garrisons in was the object the plans were built around.',
        what: 'The capture rests on a decision taken at the second moment. The commander-in-chief had judged the capital strategically unimportant and allowed the pursuit to continue on his subordinate’s assurance that it was easy and might end the campaign, which is what it did. The air war moved in behind the advancing troops: enemy fighters worked from the Addis Ababa area, refuelling at intermediate landing grounds to reach the forward airfields, while bombers attacked traffic on the roads through Dessie and the brigades with no passable road to the west were cut off and surrendered.',
        consequence: 'East Africa is usually treated as a side show that produced a useful example, and the official history’s judgement is that one country at least had been liberated from Fascist domination and had had its rightful ruler restored. What the restored state was to become was settled elsewhere and later. The Emperor came back at the head of an armed movement, whose men gathered in the capital heavily armed with captured Italian weapons to hear the proclamation of his return; the years after 1941 turned on that, and no line on a map of campaigns shows it.',
      },
    },
  },];
