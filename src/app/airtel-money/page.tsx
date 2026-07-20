import React from 'react';
import type { Metadata } from 'next';
import AirtelMoneyContent from './components/AirtelMoneyContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: "Airtel Money Congo — Transferts d'argent et paiements mobiles",
  description:
    "Airtel Money : transferts d'argent, paiements de factures, retraits et dépôts. Service de portefeuille mobile sécurisé au Congo.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/airtel-money`,
  },
  openGraph: {
    title: "Airtel Money Congo — Transferts d'argent et paiements",
    description:
      "Transferts d'argent, paiements de factures et retraits avec Airtel Money. Service sécurisé et accessible.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/airtel-money`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Airtel Money Congo - Transferts et paiements mobiles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Airtel Money Congo — Transferts d'argent et paiements",
    description:
      "Transferts d'argent, paiements de factures et retraits avec Airtel Money. Service sécurisé et accessible.",
    images: ['/assets/images/app_logo.png'],
  },
};

export default function AirtelMoneyPage() {
  return <AirtelMoneyContent />;
}
