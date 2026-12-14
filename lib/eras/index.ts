import { applyEraPatches } from '@/lib/eras/apply-patches';
import { isEraPeriodId } from '@/lib/eras/catalogue';
import { TWELVE_CHAPTER_PERIODS } from '@/lib/eras/twelve-periods';
import type { EraPeriod } from '@/lib/eras/types';

export {
  ERA_PERIOD_CATALOGUE,
  eraMenuLinks,
  eraPlainName,
  isEraPeriodId,
} from '@/lib/eras/catalogue';
export type { EraMenuLink } from '@/lib/eras/catalogue';

/** Periods a reader can open. An empty episode list means the research is not filed yet. */
export const ERA_PERIODS: EraPeriod[] = applyEraPatches(TWELVE_CHAPTER_PERIODS);

export function eraPeriodById(id: string): EraPeriod | undefined {
  if (!isEraPeriodId(id)) return undefined;
  return ERA_PERIODS.find((period) => period.id === id);
}
