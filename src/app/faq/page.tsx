import type { Metadata } from 'next';
import FAQContent from './components/FAQContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'FAQ Airtel Congo — Questions fréquentes sur nos services',
  description:
    'Trouvez les réponses à vos questions sur les forfaits Airtel Congo, Airtel Money, solutions entreprise et services data.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/faq`,
  },
  openGraph: {
    title: 'FAQ Airtel Congo — Questions fréquentes',
    description:
      'Réponses aux questions sur forfaits mobiles, Airtel Money, data et solutions entreprise Airtel Congo.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/faq`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'FAQ Airtel Congo - Questions fréquentes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ Airtel Congo — Questions fréquentes',
    description:
      'Réponses aux questions sur forfaits mobiles, Airtel Money, data et solutions entreprise Airtel Congo.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function FAQPage() {
  return <FAQContent />;
}
