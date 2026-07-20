'use client';

import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const distributors = [
  {
    name: 'ELENGA PUMBA ROCK',
    address: '154, Rue Itoumbi (Ouenze)',
    phone: '242055180095',
    zone: 'BRZ NORD',
    locality: 'BRAZZAVILLE',
  },
  {
    name: 'MOHAMED KHYAR',
    address: '51, Rue Likouala (Potot-Poto)',
    phone: '242056521389',
    zone: 'BRZ SUD',
    locality: 'BRAZZAVILLE',
  },
  {
    name: 'LEMINE HAMED',
    address: 'Avenue 15 Août Vers grand marché Cascador (Arro. 1 Lumuba)',
    phone: '242055506666 / 242055181559',
    zone: 'POINTE NOIRE',
    locality: 'POINTE-NOIRE',
  },
  {
    name: 'DIAKABANA BERNARDIN',
    address: "Avenue de l'indépendance après contre raille fond tetie (Arro 3. Tietie)",
    phone: '242055638824 / 242053205353',
    zone: 'POINTE NOIRE',
    locality: 'POINTE-NOIRE',
  },
  {
    name: 'OULD ABOURAMANE MINE',
    address: 'Dolisie (Grand marché en face station total)',
    phone: '242055181702',
    zone: 'RURAL SUD',
    locality: 'DOLISIE',
  },
  {
    name: 'TSIKA ALAIN',
    address: 'Dolisie (En face de la morgue municipale)',
    phone: '242057448897',
    zone: 'RURAL SUD',
    locality: 'DOLISIE',
  },
  {
    name: 'MOULOUNGUI JEAN THEODORE',
    address: 'Nianga Village',
    phone: '242055462115',
    zone: 'RURAL SUD',
    locality: 'NYANGA',
  },
  {
    name: 'DINGA NUALASSAMI',
    address: 'Loutété (Shop Modèle gare de loutété)',
    phone: '242055186263',
    zone: 'RURAL SUD',
    locality: 'LOUTETE',
  },
  {
    name: 'IKIA DESTIN',
    address: 'Ouesso (Quartier Aeroport)',
    phone: '242057463241',
    zone: 'RURAL NORD',
    locality: 'OUESSO',
  },
  {
    name: 'MOPOKO RACHEL',
    address: 'Gamboma (vers le grand marché de Gamboma)',
    phone: '242053707900',
    zone: 'RURAL NORD',
    locality: 'GAMBOMA',
  },
  {
    name: 'YOUSOUF DIAHOU',
    address: 'Oyo',
    phone: '242056528001',
    zone: 'RURAL NORD',
    locality: 'OWANDO',
  },
  {
    name: 'EDJO',
    address: 'Etoumbi (En face de la station total)',
    phone: '242055194977',
    zone: 'RURAL NORD',
    locality: 'OWANDO',
  },
  {
    name: 'LOUNIANGA',
    address: 'Impfondo',
    phone: '242056518595',
    zone: 'RURAL NORD',
    locality: 'IMPFONDO',
  },
  {
    name: 'NKODIA PÉLAGIE',
    address: 'Kinkala',
    phone: '242055139375',
    zone: 'RURAL NORD',
    locality: 'KINKALA',
  },
  {
    name: 'IKIA DESTIN',
    address: 'Quarier Nkouikou PNR',
    phone: '242040728472',
    zone: 'POINTE NOIRE',
    locality: 'POINTE-NOIRE',
  },
  {
    name: 'BEIHIM YAFDOU',
    address: 'Oyo',
    phone: '242044170707 / 242053170707',
    zone: 'RURAL NORD',
    locality: 'OYO',
  },
  {
    name: 'AMADOU ABDOULAYE',
    address: 'Oyo',
    phone: '242056420739',
    zone: 'RURAL NORD',
    locality: 'OUESSO',
  },
  {
    name: 'DJOUGUELA YVES CARLOS',
    address: 'Oyo',
    phone: '242055495529',
    zone: 'RURAL NORD',
    locality: 'OYO',
  },
];

export default function DistributeursContent() {
  return (
    <>
      <Header />
      <main className="bg-white text-foreground">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#ED1C24]">
                Distributeurs Airtel
              </p>
              <h1 className="text-4xl font-bold leading-tight text-[#ED1C24] sm:text-5xl">
                Visitez nos agences
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                À l’échelle national pour un service accueillant et chaleureux.
              </p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-border bg-[#fff7f7] p-3 shadow-sm">
              <Image
                src="/assets/images/Airtel Shop.png"
                alt="Agence Airtel"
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
              <h2 className="text-2xl font-bold text-[#ED1C24]">Distributeurs Airtel</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Retrouvez les partenaires Airtel dans les principales localités du pays.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-[#ED1C24] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Nom du partenaire</th>
                    <th className="px-4 py-3 font-semibold">Adresse</th>
                    <th className="px-4 py-3 font-semibold">Numéro de téléphone</th>
                    <th className="px-4 py-3 font-semibold">Zone</th>
                    <th className="px-4 py-3 font-semibold">Localité</th>
                  </tr>
                </thead>
                <tbody>
                  {distributors.map((distributor) => (
                    <tr key={`${distributor.name}-${distributor.address}`} className="border-t border-border">
                      <td className="px-4 py-4 font-semibold text-foreground">{distributor.name}</td>
                      <td className="px-4 py-4 text-muted-foreground">{distributor.address}</td>
                      <td className="px-4 py-4 text-muted-foreground">{distributor.phone}</td>
                      <td className="px-4 py-4 text-muted-foreground">{distributor.zone}</td>
                      <td className="px-4 py-4 text-muted-foreground">{distributor.locality}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
