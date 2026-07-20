import type { Metadata } from 'next';
import ContactContent from './components/ContactContent';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Contactez Airtel Congo — Support client 24h/24',
  description:
    'Contactez le support client Airtel Congo. Service disponible 24h/24, 7j/7 par téléphone, WhatsApp, email ou nos boutiques.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/contact`,
  },
  openGraph: {
    title: 'Contactez Airtel Congo — Support client',
    description:
      'Support client disponible 24h/24, 7j/7. Téléphone, WhatsApp, email et boutiques Airtel Congo.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/contact`,
    type: 'website',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Contactez Airtel Congo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contactez Airtel Congo — Support client',
    description:
      'Support client disponible 24h/24, 7j/7. Téléphone, WhatsApp, email et boutiques Airtel Congo.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
