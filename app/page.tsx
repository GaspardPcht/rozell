import Home from './home';
import { seo, base } from './seo';
export const metadata = seo(
  'Crêperie restaurant vue mer à Trégastel',
  'Découvrez Rozell au Coz-Pors : galettes bretonnes, crêpes gourmandes, terrasse face à la mer et réservation en ligne sur la Côte de Granit Rose.',
  '/',
);
const restaurant = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': base + '/#restaurant',
  name: 'Rozell',
  url: base,
  image: [base + '/terrasse.webp', base + '/crepe.webp', base + '/facade.webp'],
  telephone: '+33608774785',
  email: 'gestion@creperie-rozell.fr',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4 Place du Coz-Pors',
    postalCode: '22730',
    addressLocality: 'Trégastel',
    addressRegion: 'Bretagne',
    addressCountry: 'FR',
  },
  servesCuisine: ['Bretonne', 'Crêperie'],
  hasMenu: base + '/la-carte',
  acceptsReservations: true,
};
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(restaurant).replace(/</g, '\\u003c'),
        }}
      />
      <Home />
    </>
  );
}
