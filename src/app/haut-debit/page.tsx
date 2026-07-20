import type { Metadata } from 'next';
import HautDebitContent from './components/HautDebitContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Haut Débit Airtel Congo — Forfaits 5G Smart Connect et WiFi Maison',
  description:
    'Découvrez les offres Haut Débit Airtel Congo avec 5G Smart Connect, internet illimité, installation offerte et des forfaits adaptés à votre usage.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/haut-debit`,
  },
  openGraph: {
    title: 'Haut Débit Airtel Congo — 5G Smart Connect',
    description:
      'Profitez d’un internet haut débit sécurisé à la maison avec Airtel Congo et ses forfaits 5G Smart Connect.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/haut-debit`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Haut Débit Airtel Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haut Débit Airtel Congo — 5G Smart Connect',
    description:
      'Profitez d’un internet haut débit sécurisé à la maison avec Airtel Congo et ses forfaits 5G Smart Connect.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function HautDebitPage() {
  return <HautDebitContent />;
}
