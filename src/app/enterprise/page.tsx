import React from 'react';
import type { Metadata } from 'next';
import EnterpriseContent from './components/EnterpriseContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Solutions Entreprise Airtel Congo — Data, Voix et Services B2B',
  description:
    'Solutions entreprises Airtel Congo : internet fixe, liaisons dédiées, solutions voix, SMS Pro et Car Tracking pour optimiser votre activité B2B.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/enterprise`,
  },
  openGraph: {
    title: 'Solutions Entreprise Airtel Congo — Services B2B',
    description:
      'Internet fixe, liaisons dédiées, solutions voix et services à valeur ajoutée pour les entreprises au Congo.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/enterprise`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Solutions Entreprise Airtel Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solutions Entreprise Airtel Congo — Services B2B',
    description:
      'Internet fixe, liaisons dédiées, solutions voix et services à valeur ajoutée pour les entreprises au Congo.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function EnterprisePage() {
  return <EnterpriseContent />;
}
