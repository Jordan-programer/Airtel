import React from 'react';
import type { Metadata } from 'next';
import HomeContent from './components/HomeContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'AIRTEL CONGO — Forfaits mobiles, internet 4G et Airtel Money',
  description:
    'Découvrez les forfaits mobiles, internet 4G et services Airtel Money de Airtel Congo. Restez connecté avec le plus grand réseau du Congo.',
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
  openGraph: {
    title: 'AIRTEL CONGO — Forfaits mobiles, internet 4G et Airtel Money',
    description:
      'Forfaits mobiles, internet 4G, Airtel Money et solutions entreprise. Le réseau de télécommunications leader au Congo.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'AIRTEL CONGO - Forfaits mobiles et internet 4G',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIRTEL CONGO — Forfaits mobiles, internet 4G et Airtel Money',
    description:
      'Forfaits mobiles, internet 4G, Airtel Money et solutions entreprise. Le réseau de télécommunications leader au Congo.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function HomePage() {
  return <HomeContent />;
}
