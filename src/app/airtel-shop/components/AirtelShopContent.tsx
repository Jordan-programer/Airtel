'use client';

import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const shops = [
  {
    name: 'TIE TIE',
    location: 'Av de l’indépendance en diagonale marché Savon',
    hours: 'Lundi à Vendredi, 8H00 à 18H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'AEROPORT PNR',
    location: 'Dans l’enceinte Aéroport Aghostino Neto PNR',
    hours: 'Lundi à Samedi, 7H30 à 19H00, Dimanche, 9H30 à 19H00',
    phone: '55810081',
  },
  {
    name: 'HQ BRAZZAVILLE',
    location: 'Av Orsi ex Mono prix-Rondpoint la Gare',
    hours: 'Lundi à Vendredi, 8H00 à 18H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'LÉMINA',
    location: 'Av de l’OUA du centre Sportif de Makelekele',
    hours: 'Lundi à Vendredi, 8H00 à 18H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'AEROPORT BZV',
    location: 'Dans l’enceinte Aéroport Maya Maya BZV',
    hours: 'Lundi à Samedi, 7H30 à 19H00, Dimanche, 9H30 à 19H00',
    phone: '55810081',
  },
  {
    name: 'LOANDJILI',
    location: 'Route Nation num 1 En face hôpital de Loandjili',
    hours: 'Lundi à Vendredi, 8H00 à 18H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'DOLISIE CV',
    location: 'Av de la République en face de la station PUMA',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'HQ POINTE NOIRE',
    location: 'Av Charles de gaulles, en face de la pharmacie croix du Sud',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'NKAYI',
    location: 'Av de la Révolution',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'DOLISIE GM',
    location: 'Dolisie marché central',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 9H00 à 14H00',
    phone: '55810081',
  },
  {
    name: 'OUESSO',
    location: 'Av Marien NGOUABI',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 9H00 à 14H00',
    phone: '55810081',
  },
  {
    name: 'IMPFONDO',
    location: 'Quartier Angola libre, en face de la pharmacie MOKA',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 9H00 à 14H00',
    phone: '55810081',
  },
  {
    name: 'OYO',
    location: 'Route Nationale num 2 en face de l’hôpital Maman MWE EBARA',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 9H00 à 14H00',
    phone: '55810081',
  },
  {
    name: 'Petit Chose',
    location: 'Sis au 135 Rue Ndolo Quartier Petit chose à Talangaï',
    hours: 'Lundi à Vendredi, 8H00 à 17H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
  {
    name: 'MBIEMO de Bacongo',
    location: 'En diagonal du restaurent Lampadaire à Bacongo, rue Mère Marie',
    hours: 'Lundi à Vendredi, 8H00 à 18H00, Samedi, 8H30 à 17H00',
    phone: '55810081',
  },
];

export default function AirtelShopContent() {
  return (
    <>
      <Header />
      <main className="bg-white text-foreground">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#ED1C24]">
                Airtel Shop
              </p>
              <h1 className="text-4xl font-bold leading-tight text-[#ED1C24] sm:text-5xl">
                Visitez nos boutiques pour tout besoin
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Retrouvez ici la liste de toutes nos boutiques sur toute l’étendue du territoire
                congolais.
              </p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-border bg-[#fff7f7] p-3 shadow-sm">
              <Image
                src="/assets/images/Airtel Shop.png"
                alt="Boutique Airtel Shop"
                width={800}
                height={650}
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <div className="border-b border-border bg-[#fef4f4] px-6 py-6 lg:px-8">
              <h2 className="text-2xl font-bold text-[#ED1C24]">Nos boutiques Airtel</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Trouvez la boutique la plus proche de chez vous.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-[#ED1C24] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Boutique</th>
                    <th className="px-4 py-3 font-semibold">Localisation</th>
                    <th className="px-4 py-3 font-semibold">Heures de Service</th>
                    <th className="px-4 py-3 font-semibold">Numéro de Téléphone</th>
                  </tr>
                </thead>
                <tbody>
                  {shops.map((shop) => (
                    <tr key={shop.name} className="border-t border-border">
                      <td className="px-4 py-4 font-semibold text-foreground">{shop.name}</td>
                      <td className="px-4 py-4 text-muted-foreground">{shop.location}</td>
                      <td className="px-4 py-4 text-muted-foreground">{shop.hours}</td>
                      <td className="px-4 py-4 font-medium text-[#ED1C24]">{shop.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="rounded-[2rem] border border-border bg-[#fafafa] p-8 text-center">
            <a
              href="https://www.airtel.cg/store_finder/airtel_shop"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-[#ED1C24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c61117]"
            >
              View Airtel Shop Locations
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
