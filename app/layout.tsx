import type { Metadata } from 'next';
import { Manrope, Inter } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Blue Ridge Septic & Well | Septic Pumping, Repair & Well Drilling in Western NC',
  description:
    'Local septic pumping, repair, installation, home-sale inspections, well drilling, and pump service across Asheville, Hendersonville, Waynesville, and Western North Carolina.',
  openGraph: {
    title: 'Blue Ridge Septic & Well | Western NC Septic & Well Service',
    description:
      'Flat-rate septic pumping, tank repair, drainfield service, well drilling, and pump replacement across six Western NC counties.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blue Ridge Septic & Well | Western NC Septic & Well Service',
    description:
      'Flat-rate septic pumping, tank repair, drainfield service, well drilling, and pump replacement across six Western NC counties.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} scroll-smooth`}
    >
      <body
        className="bg-bone text-ink font-sans antialiased overflow-x-clip selection:bg-accent-soft selection:text-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
