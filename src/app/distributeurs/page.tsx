import type { Metadata } from 'next';
import DistributeursContent from './components/DistributeursContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Distributeurs Airtel Congo',
  description:
    'Découvrez les distributeurs Airtel présents à l’échelle nationale avec leurs coordonnées et zones d’intervention.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/distributeurs`,
  },
  openGraph: {
    title: 'Distributeurs Airtel Congo',
    description:
      'Trouvez facilement un distributeur Airtel près de chez vous sur tout le territoire congolais.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/distributeurs`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Distributeurs Airtel Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Distributeurs Airtel Congo',
    description:
      'Trouvez facilement un distributeur Airtel près de chez vous sur tout le territoire congolais.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function DistributeursPage() {
  return <DistributeursContent />;
}
