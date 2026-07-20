import type { Metadata } from 'next';
import AirtelShopContent from './components/AirtelShopContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Airtel Shop — Boutiques Airtel Congo',
  description:
    'Découvrez les boutiques Airtel Shop au Congo avec leurs localisations, horaires et contacts.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/airtel-shop`,
  },
  openGraph: {
    title: 'Airtel Shop — Boutiques Airtel Congo',
    description:
      'Consultez les boutiques Airtel Shop au Congo et trouvez facilement la boutique la plus proche.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/airtel-shop`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Airtel Shop Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Airtel Shop — Boutiques Airtel Congo',
    description:
      'Consultez les boutiques Airtel Shop au Congo et trouvez facilement la boutique la plus proche.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function AirtelShopPage() {
  return <AirtelShopContent />;
}
