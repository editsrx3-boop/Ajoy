import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700']
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: 'Hayagriva Interior Designers | Luxury 3D Interior Studio in Visakhapatnam',
  description:
    'Premium interior design studio in Visakhapatnam delivering bedroom, kitchen, living room, restaurant, commercial, and full home interior solutions.',
  keywords: [
    'Hayagriva Interior Designers',
    'Interior designers Visakhapatnam',
    'Luxury interiors',
    '3D interior design',
    'Home interiors'
  ],
  openGraph: {
    title: 'Hayagriva Interior Designers',
    description: 'World-class modern luxury interiors with 3D previews and smooth project execution.',
    type: 'website',
    locale: 'en_IN'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
