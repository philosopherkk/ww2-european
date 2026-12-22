import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The First World War in Europe, month by month',
  description:
    'An interactive map and timeline of the First World War, July 1914 to November 1918: alliances, fronts, causes and consequences, people, and figures, at three reading levels.',
};

export default function Ww1Layout({ children }: { children: React.ReactNode }) {
  return children;
}
