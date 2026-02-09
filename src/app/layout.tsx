import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Copaflat Studios',
  description: 'A creative publishing house based in Brazil',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
