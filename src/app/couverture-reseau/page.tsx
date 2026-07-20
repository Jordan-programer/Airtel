import type { Metadata } from 'next';
import CouvertureReseauContent from './components/CouvertureReseauContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Couverture Réseau Airtel Congo',
  description:
    'Découvrez la couverture réseau Airtel au Congo et vérifiez si votre zone est couverte.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/couverture-reseau`,
  },
  openGraph: {
    title: 'Couverture Réseau Airtel Congo',
    description:
      'Consultez la couverture réseau Airtel au Congo et vérifiez votre zone de service.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/couverture-reseau`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Couverture réseau Airtel Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Couverture Réseau Airtel Congo',
    description:
      'Consultez la couverture réseau Airtel au Congo et vérifiez votre zone de service.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function CouvertureReseauPage() {
  return <CouvertureReseauContent />;
}
