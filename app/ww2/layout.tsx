import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Second World War, month by month',
  description:
    'An interactive map and timeline of the Second World War, 1937 to 1945: borders, army movements, causes and consequences, people, and figures, at three reading levels.',
};

export default function Ww2Layout({ children }: { children: React.ReactNode }) {
  return children;
}
