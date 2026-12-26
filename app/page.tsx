import HomeClient from '@/components/HomeClient';
import { detailsForMonth, homeSummaries } from '@/lib/data/ww2-event-catalogue';

/** September 1939 is the month the timeline opens on. Its prose ships with the page. */
const OPENING_MONTH = '1939-09';

export default function Home() {
  return <HomeClient summaries={homeSummaries()} initialDetails={detailsForMonth(OPENING_MONTH)} />;
}
