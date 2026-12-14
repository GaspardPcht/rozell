import './globals.css';
import Footer from './footer';
import type { Metadata } from 'next';
import { base } from './seo';
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: 'Rozell | Crêperie restaurant vue mer à Trégastel',
    template: '%s | Rozell',
  },
  description:
    'Galettes bretonnes, crêpes et cuisine de saison au Coz-Pors à Trégastel, sur la Côte de Granit Rose.',
  icons: { icon: '/logoIcon.svg' },
  twitter: { card: 'summary_large_image' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
