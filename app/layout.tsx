import type { Metadata } from 'next';
import './globals.css';
import { EB_Garamond } from 'next/font/google';

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-eb-garamond'
});

export const metadata: Metadata = {
  title: 'Digital Letter Vault',
  description:
    'A warm, cozy digital keepsake box for letters to your loved ones.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={ebGaramond.variable}>
      <body className="bg-cream-50 text-cocoa-600">
        <main className="min-h-screen flex items-center justify-center px-4 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}

