import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kurt Mulder Hotel | Escape Into Modern Luxury',
  description:
    'A premium cinematic hotel experience blending modern architecture, curated hospitality, and elevated comfort.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
