import type { Metadata } from 'next';
import AboutContent from './components/AboutContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'À propos d’Airtel Congo — Nous connaître',
  description:
    'Découvrez Airtel Congo, ses services, sa couverture réseau, ses engagements sociaux et son leadership au Congo-Brazzaville.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/about`,
  },
  openGraph: {
    title: 'À propos d’Airtel Congo — Nous connaître',
    description:
      'Découvrez l’histoire, la couverture réseau et les engagements d’Airtel Congo.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/about`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'À propos d’Airtel Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'À propos d’Airtel Congo — Nous connaître',
    description:
      'Découvrez l’histoire, la couverture réseau et les engagements d’Airtel Congo.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
