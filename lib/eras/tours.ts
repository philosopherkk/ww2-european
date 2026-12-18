import type { EraPeriodId } from '@/lib/eras/types';

/** An era chapter, or the Second World War map, which is not one of the twelve periods. */
export type TourScope = EraPeriodId | 'ww2';

/**
 * One stop on a guided tour. `eventId` and `lineId` must already exist, and the
 * line must be linked to that event in the tour’s scope. This file adds no places.
 */
export interface TourStop {
  eventId: string;
  lineId: string;
}

export interface EraTour {
  id: string;
  scope: TourScope;
  title: string;
  /** Short reader line. It only names stops already filed in that scope. */
  blurb: string;
  stops: readonly TourStop[];
}

export const ERA_TOURS: readonly EraTour[] = [
  {
    id: 'akkad-to-ur',
    scope: 'first-cities',
    title: 'From Akkad to the fall of Ur',
    blurb:
      'Sargon captures Lugalzagesi, Ur-Nammu founds a dynasty at Ur, Thebes reunites Egypt, and Elam overthrows Ur.',
    stops: [
      { eventId: 'sargon_lugalzagesi', lineId: 'sargon_lugalzagesi_place' },
      { eventId: 'ur_nammu_dynasty', lineId: 'ur_nammu_dynasty_place' },
      { eventId: 'heracleopolis_2040', lineId: 'heracleopolis_2040_march' },
      { eventId: 'ur_elam_2004', lineId: 'ur_elam_place' },
    ],
  },
  {
    id: 'mari-larsa-babylon',
    scope: 'bronze-kingdoms',
    title: 'Mari, Larsa, and Babylon',
    blurb: 'Mari falls to Shamshi-Adad, then the siege of Larsa and the capture of Mari.',
    stops: [
      { eventId: 'shamshi_adad_mari', lineId: 'shamshi_adad_mari_place' },
      { eventId: 'hammurabi_larsa', lineId: 'hammurabi_larsa_place' },
      { eventId: 'hammurabi_mari', lineId: 'hammurabi_mari_place' },
    ],
  },
  {
    id: 'avaris-to-kadesh',
    scope: 'bronze-kingdoms',
    title: 'From Avaris to Kadesh',
    blurb: 'Ahmose takes Avaris, Megiddo and Kadesh are fought, and the treaty of Kadesh is made.',
    stops: [
      { eventId: 'ahmose_hyksos', lineId: 'ahmose_hyksos_march' },
      { eventId: 'megiddo_thutmose', lineId: 'gaza_megiddo_thutmose' },
      { eventId: 'kadesh_1274', lineId: 'per_ramesses_kadesh_1274' },
      { eventId: 'kadesh_treaty_1258', lineId: 'kadesh_treaty_1258_place' },
    ],
  },
  {
    id: 'fall-of-assyria',
    scope: 'iron-empires',
    title: 'The fall of Assyria',
    blurb: 'Ashur and Nineveh fall, Carchemish is fought, and Jerusalem falls to Babylon.',
    stops: [
      { eventId: 'ashur_614', lineId: 'ashur_nineveh_612' },
      { eventId: 'nineveh_612', lineId: 'nineveh_612_place' },
      { eventId: 'carchemish_605', lineId: 'carchemish_605_place' },
      { eventId: 'jerusalem_587', lineId: 'jerusalem_587_place' },
    ],
  },
  {
    id: 'cyrus-takes-the-empires',
    scope: 'iron-empires',
    title: 'Cyrus takes the empires',
    blurb: 'Cyrus takes Ecbatana, Sardis falls to Cyrus, and Cyrus takes Babylon.',
    stops: [
      { eventId: 'ecbatana_550', lineId: 'ecbatana_550_place' },
      { eventId: 'sardis_546', lineId: 'sardis_546_place' },
      { eventId: 'babylon_539', lineId: 'babylon_539_place' },
    ],
  },
  {
    id: 'persian-wars',
    scope: 'persia-greece',
    title: 'The Persian wars',
    blurb: 'The fighting runs through Marathon, Thermopylae, Salamis, Plataea, and Mycale.',
    stops: [
      { eventId: 'marathon_490', lineId: 'eretria_marathon_490' },
      { eventId: 'thermopylae_480', lineId: 'thermopylae_480_place' },
      { eventId: 'salamis_480', lineId: 'salamis_480_place' },
      { eventId: 'plataea_479', lineId: 'plataea_479_place' },
      { eventId: 'mycale_479', lineId: 'mycale_479_march' },
    ],
  },
  {
    id: 'aegospotami-to-chaeronea',
    scope: 'persia-greece',
    title: 'From Aegospotami to Chaeronea',
    blurb: 'Aegospotami is fought and Athens starves into surrender, then Leuctra and Chaeronea are fought.',
    stops: [
      { eventId: 'aegospotami_405', lineId: 'aegospotami_405_place' },
      { eventId: 'athens_404', lineId: 'athens_404_place' },
      { eventId: 'leuctra_371', lineId: 'leuctra_371_place' },
      { eventId: 'chaeronea_338', lineId: 'chaeronea_338_place' },
    ],
  },
  {
    id: 'alexanders-march',
    scope: 'alexanders-world',
    title: 'Alexander’s march',
    blurb:
      'From the Granicus and Issus through Tyre, Gaza, and Gaugamela to the Hydaspes, ending with the death of Alexander.',
    stops: [
      { eventId: 'granicus_334', lineId: 'granicus_334_march' },
      { eventId: 'issus_333', lineId: 'issus_333_place' },
      { eventId: 'tyre_332', lineId: 'tyre_332_place' },
      { eventId: 'gaza_332', lineId: 'gaza_332_march' },
      { eventId: 'gaugamela_331', lineId: 'gaugamela_331_place' },
      { eventId: 'hydaspes_326', lineId: 'hydaspes_326_place' },
      { eventId: 'alexander_death_323', lineId: 'alexander_death_323_place' },
    ],
  },
  {
    id: 'pyrrhus-in-italy',
    scope: 'alexanders-world',
    title: 'Pyrrhus in Italy',
    blurb: 'Pyrrhus breaks the Romans at Heraclea, beats Rome at Asculum, and loses Italy at Beneventum.',
    stops: [
      { eventId: 'heraclea_280', lineId: 'tarentum_heraclea_280' },
      { eventId: 'asculum_279', lineId: 'asculum_279_place' },
      { eventId: 'beneventum_275', lineId: 'beneventum_275_place' },
    ],
  },
  {
    id: 'hannibals-war',
    scope: 'romes-rise',
    title: 'Hannibal’s war',
    blurb: 'From the Trebia and Lake Trasimene to Cannae, then Carthago Nova, the Metaurus, and Zama.',
    stops: [
      { eventId: 'trebia_218', lineId: 'trebia_218_place' },
      { eventId: 'trasimene_217', lineId: 'trasimene_217_march' },
      { eventId: 'cannae_216', lineId: 'cannae_216_place' },
      { eventId: 'carthago_nova_209', lineId: 'carthago_nova_baecula208' },
      { eventId: 'metaurus_207', lineId: 'metaurus_207_place' },
      { eventId: 'zama_202', lineId: 'zama_202_march' },
    ],
  },
  {
    id: 'alesia-to-actium',
    scope: 'romes-rise',
    title: 'From Alesia to Actium',
    blurb: 'The route takes in the siege of Alesia, the Battle of Pharsalus, and the Battle of Actium.',
    stops: [
      { eventId: 'alesia_52', lineId: 'alesia_52_march' },
      { eventId: 'pharsalus_48', lineId: 'pharsalus_48_place' },
      { eventId: 'actium_31', lineId: 'actium_31_place' },
    ],
  },
  {
    id: 'third-century-crisis',
    scope: 'roman-empire',
    title: 'The third-century crisis',
    blurb: 'The crisis runs through Edessa, Naissus, the taking of Palmyra, and the Milvian Bridge.',
    stops: [
      { eventId: 'edessa_260', lineId: 'edessa_260_place' },
      { eventId: 'naissus_269', lineId: 'naissus_269_place' },
      { eventId: 'palmyra_272', lineId: 'palmyra_272_march' },
      { eventId: 'milvian_bridge_312', lineId: 'milvian_bridge_312_place' },
    ],
  },
  {
    id: 'fall-of-the-west',
    scope: 'roman-empire',
    title: 'The fall of the West',
    blurb:
      'Adrianople, Alaric’s sack of Rome, the Vandals take Carthage, the Catalaunian Plains, and Gaiseric’s sack of Rome.',
    stops: [
      { eventId: 'adrianople_378', lineId: 'adrianople_378_point' },
      { eventId: 'rome_410', lineId: 'rome_410_place' },
      { eventId: 'carthage_439', lineId: 'carthage_439_place' },
      { eventId: 'catalaunian_plains_451', lineId: 'catalaunian_plains_451_place' },
      { eventId: 'rome_455', lineId: 'rome_455_place' },
    ],
  },
  {
    id: 'arab-conquests',
    scope: 'kingdoms-after-rome',
    title: 'The Arab conquests',
    blurb: 'The conquests run through Yarmouk, the siege of Jerusalem, Nahavand, Guadalete, and Tours.',
    stops: [
      { eventId: 'battle_of_yarmouk_636', lineId: 'yarmouk_636_place' },
      { eventId: 'siege_of_jerusalem_637', lineId: 'jerusalem_637_place' },
      { eventId: 'battle_of_nahavand_642', lineId: 'nahavand_642_place' },
      { eventId: 'battle_of_guadalete_711', lineId: 'guadalete_711_place' },
      { eventId: 'battle_of_tours', lineId: 'tours_poitiers_732' },
    ],
  },
  {
    id: 'lindisfarne-to-saint-clair',
    scope: 'kingdoms-after-rome',
    title: 'From Lindisfarne to Saint-Clair',
    blurb:
      'Lindisfarne is raided, Edington is fought, Paris is besieged, and terms are made at Saint-Clair-sur-Epte.',
    stops: [
      { eventId: 'lindisfarne_793', lineId: 'lindisfarne_793_place' },
      { eventId: 'edington_878', lineId: 'edington_878_place' },
      { eventId: 'siege_of_paris_885_886', lineId: 'paris_885_886_place' },
      { eventId: 'saint_clair_911', lineId: 'saint_clair_911_place' },
    ],
  },
  {
    id: 'first-crusade',
    scope: 'crusades-kingdoms',
    title: 'The First Crusade',
    blurb: 'The council at Clermont, the taking of Antioch and Jerusalem, and the destruction outside Ascalon.',
    stops: [
      { eventId: 'clermont_1095', lineId: 'clermont_1095_place' },
      { eventId: 'antioch_1098', lineId: 'antioch_1098_place' },
      { eventId: 'jerusalem_1099', lineId: 'jerusalem_1099_place' },
      { eventId: 'askalon_1099', lineId: 'askalon_1099_place' },
    ],
  },
  {
    id: 'stamford-bridge-and-hastings',
    scope: 'crusades-kingdoms',
    title: 'Stamford Bridge and Hastings',
    blurb: 'The campaign fights at Stamford Bridge and then at Hastings.',
    stops: [
      { eventId: 'stamford_bridge_1066', lineId: 'stamford_hastings_1066' },
      { eventId: 'hastings_1066', lineId: 'pevensey_hastings_1066' },
    ],
  },
  {
    id: 'diu-to-cajamarca',
    scope: 'oceans-empires',
    title: 'From Diu to Cajamarca',
    blurb:
      'The route visits Diu, the conquest of Goa, the capture of Malacca, the fall of Tenochtitlan, and Cajamarca.',
    stops: [
      { eventId: 'diu_1509', lineId: 'diu_1509_place' },
      { eventId: 'goa_1510', lineId: 'goa_1510_place' },
      { eventId: 'malacca_1511', lineId: 'malacca_1511_place' },
      { eventId: 'tenochtitlan_1521', lineId: 'tenochtitlan_1521_place' },
      { eventId: 'cajamarca_1532', lineId: 'cajamarca_1532_place' },
    ],
  },
  {
    id: 'blenheim-to-yorktown',
    scope: 'oceans-empires',
    title: 'From Blenheim to Yorktown',
    blurb: 'The century runs through Blenheim, Poltava, Plassey, the Battle of Quebec, and the siege of Yorktown.',
    stops: [
      { eventId: 'blenheim_1704', lineId: 'donauworth_blenheim_1704' },
      { eventId: 'poltava_1709', lineId: 'poltava_1709_place' },
      { eventId: 'plassey_1757', lineId: 'plassey_1757_place' },
      { eventId: 'quebec_1759', lineId: 'quebec_1759_place' },
      { eventId: 'yorktown_1781', lineId: 'yorktown_1781_place' },
    ],
  },
  {
    id: 'napoleon-1805-1815',
    scope: 'revolutions-industry',
    title: 'Napoleon, 1805–1815',
    blurb: 'The years 1805 to 1815 run through Ulm, Trafalgar, Austerlitz, Jena, Borodino, Leipzig, and Waterloo.',
    stops: [
      { eventId: 'ulm_1805', lineId: 'ulm_1805_place' },
      { eventId: 'trafalgar_1805', lineId: 'trafalgar_cadiz_1805' },
      { eventId: 'austerlitz_1805', lineId: 'austerlitz_1805_place' },
      { eventId: 'jena_1806', lineId: 'jena_auerstedt_1806' },
      { eventId: 'borodino_1812', lineId: 'borodino_moscow_1812' },
      { eventId: 'leipzig_1813', lineId: 'leipzig_1813_place' },
      { eventId: 'battle_of_waterloo', lineId: 'french_advance_charleroi_waterloo' },
    ],
  },
  {
    id: 'sumter-to-appomattox',
    scope: 'revolutions-industry',
    title: 'From Fort Sumter to Appomattox',
    blurb: 'The war runs from Fort Sumter through Gettysburg to the surrender at Appomattox Court House.',
    stops: [
      { eventId: 'fort_sumter_1861', lineId: 'fort_sumter_1861_place' },
      { eventId: 'gettysburg_1863', lineId: 'gettysburg_1863_place' },
      { eventId: 'appomattox_1865', lineId: 'appomattox_1865_place' },
    ],
  },
  {
    id: 'korea-1950-1953',
    scope: 'world-wars-modern',
    title: 'Korea, 1950–1953',
    blurb:
      'North Korea invades, the Pusan Perimeter holds, forces land at Inchon, Marines fight at the Chosin Reservoir, and an armistice is signed at Panmunjom.',
    stops: [
      { eventId: 'korean_war_1950', lineId: 'seoul_1950_place' },
      { eventId: 'pusan_1950', lineId: 'pusan_1950_place' },
      { eventId: 'inchon_1950', lineId: 'inchon_seoul_1950_march' },
      { eventId: 'chosin_1950', lineId: 'chosin_1950_place' },
      { eventId: 'korean_armistice_1953', lineId: 'panmunjom_1953_place' },
    ],
  },
  {
    id: 'openings-1989',
    scope: 'world-wars-modern',
    title: 'Openings, 1989–1990',
    blurb:
      'The Berlin Wall opens, the Velvet Revolution begins in Prague, Ceaușescu’s government falls, and Mandela walks free.',
    stops: [
      { eventId: 'berlin_wall_1989', lineId: 'berlin_1989_place' },
      { eventId: 'prague_1989', lineId: 'prague_1989_place' },
      { eventId: 'romania_1989', lineId: 'bucharest_1989_place' },
      { eventId: 'mandela_1990', lineId: 'paarl_cape_town_1990_march' },
    ],
  },
  {
    id: 'road-to-ww2',
    scope: 'ww2',
    title: 'From the Marco Polo Bridge to Barbarossa',
    blurb:
      'From the Marco Polo Bridge and the fall of Nanjing through the invasion of Poland and the attack on France and the Low Countries to Dunkirk and Barbarossa.',
    stops: [
      { eventId: 'marco_polo_bridge_1937', lineId: 'beiping_jinan_1937' },
      { eventId: 'nanjing_falls_1937', lineId: 'shanghai_nanjing_1937' },
      { eventId: 'invasion_poland', lineId: 'poland_1939' },
      { eventId: 'fall_gelb', lineId: 'fall_gelb' },
      { eventId: 'dunkirk', lineId: 'dunkirk_evac' },
      { eventId: 'barbarossa', lineId: 'barbarossa_centre' },
    ],
  },
  {
    id: 'stalingrad-to-berlin',
    scope: 'ww2',
    title: 'From Stalingrad to the Seelow Heights',
    blurb:
      'The path runs from the German surrender at Stalingrad through Kursk, the Normandy landings, Bagration, and the Ardennes to the Seelow Heights.',
    stops: [
      { eventId: 'stalingrad_surrender', lineId: 'koltso_1943' },
      { eventId: 'kursk', lineId: 'kursk_south_1943' },
      { eventId: 'd_day', lineId: 'dday_breakout' },
      { eventId: 'bagration', lineId: 'bagration' },
      { eventId: 'bulge', lineId: 'bulge' },
      { eventId: 'seelow_berlin', lineId: 'berlin_1945' },
    ],
  },
];

export function tourById(id: string): EraTour | undefined {
  return ERA_TOURS.find((tour) => tour.id === id);
}

export function toursForScope(scope: TourScope): readonly EraTour[] {
  return ERA_TOURS.filter((tour) => tour.scope === scope);
}
