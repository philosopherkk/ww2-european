export type { Level, Front, Kind, LevelText, WW2Event } from './events-1938-1940';
export type { Bloc, HistoricalFigure, FigureBio } from './figures-axis';
export type { CountryStat, YearStat } from './stats';
export type { CampaignLine, Side } from './campaigns';
export type { TerritoryStatus, StatusMeta } from './status';

export { BLOCS, COUNTRY_STATS } from './stats';
export { CAMPAIGN_LINES } from './campaigns';
export { STATUS_META, STATUS_ORDER, statusFor, SNAPSHOT_NOTES } from './status';
export {
  WORLD_KEY_NOTES,
  WORLD_NOTES,
  worldNameFor,
  worldNoteFor,
  worldStatusFor,
} from './world-status';
export { SOURCES, UNCERTAINTIES } from './sources';
export { EVENTS, EVENT_BY_ID, EVENT_COUNTRIES } from './events';
export { FIGURES, FIGURE_BY_ID } from './figures';
