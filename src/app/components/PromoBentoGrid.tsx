'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const cards = [
  {
    id: 'airtel-money',
    colSpan: 'lg:col-span-2',
    rowSpan: '',
    bg: 'promo-card-red',
    icon: 'CreditCardIcon',
    tag: 'Airtel Money',
    title: "Bonus jusqu'à 20% sur vos transferts",
    text: "Envoyez de l'argent, payez vos factures. Composez *555# pour démarrer.",
    cta: 'Savoir plus',
    href: '/airtel-money',
    image: 'https://images.unsplash.com/photo-1539066230237-4d79fc7e44c8',
    imageAlt:
      'Person using mobile payment on smartphone, dark moody background with soft ambient light',
    dark: true,
  },
  {
    id: 'sim-swap',
    colSpan: 'lg:col-span-1',
    rowSpan: '',
    bg: 'bg-white border border-border',
    icon: 'ArrowPathIcon',
    tag: 'Promo 4G',
    title: 'Échangez votre SIM 3G → 4G',
    text: '1 Go de data offert lors de votre échange. Disponible dans toutes nos agences.',
    cta: 'Savoir plus',
    href: '#',
    image: null,
    imageAlt: '',
    dark: false,
  },
  {
    id: '4g-speed',
    colSpan: 'lg:col-span-1',
    rowSpan: '',
    bg: 'promo-card-dark',
    icon: 'BoltIcon',
    tag: 'Réseau 4G',
    title: 'Téléchargement express en 4G',
    text: 'Le réseau le plus rapide et le plus stable de la République du Congo.',
    cta: 'Savoir plus',
    href: '#',
    image: null,
    imageAlt: '',
    dark: true,
  },
  {
    id: 'faq',
    colSpan: 'lg:col-span-1',
    rowSpan: '',
    bg: 'bg-secondary border border-border',
    icon: 'QuestionMarkCircleIcon',
    tag: 'Aide',
    title: 'FAQ Airtel Money',
    text: 'Toutes vos questions sur Airtel Money répondues en un clic.',
    cta: 'Voir la FAQ',
    href: '/airtel-money',
    image: null,
    imageAlt: '',
    dark: false,
  },
  {
    id: 'enterprise',
    colSpan: 'lg:col-span-1',
    rowSpan: '',
    bg: 'promo-card-purple',
    icon: 'BuildingOffice2Icon',
    tag: 'Entreprise',
    title: 'Solutions B2B pour votre entreprise',
    text: 'Internet dédié, SMS Pro, Car Tracking. La plateforme B2B leader en Afrique.',
    cta: 'Découvrir',
    href: '/enterprise',
    image: null,
    imageAlt: '',
    dark: true,
  },
  {
    id: 'suggestion',
    colSpan: 'lg:col-span-3',
    rowSpan: '',
    bg: 'bg-white border border-border',
    icon: 'ChatBubbleLeftEllipsisIcon',
    tag: 'Service Client',
    title: 'Votre avis compte pour nous',
    text: 'Partagez vos suggestions et aidez-nous à améliorer nos services. Notre équipe vous répond sous 24h.',
    cta: 'Donner mon avis',
    href: '#',
    image: null,
    imageAlt: '',
    dark: false,
    horizontal: true,
  },
];

export default function PromoBentoGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.section-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-8 section-reveal">
          <span className="inline-flex items-center gap-2 bg-primary/8 text-primary rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-3">
            <Icon name="SparklesIcon" size={12} />
            Nos offres
          </span>
          <h2 className="text-section-title font-extrabold text-foreground">
            Tout ce dont vous avez besoin
          </h2>
        </div>

        {/* Bento grid */}
        {/* 
             BENTO GRID MAP (lg, grid-cols-3):
             Row 1: [col-1-2: airtel-money cs-2] [col-3: sim-swap cs-1]
             Row 2: [col-1: 4g-speed cs-1] [col-2: faq cs-1] [col-3: enterprise cs-1]
             Row 3: [col-1-2-3: suggestion cs-3]
             Placed 6/6 cards ✓
            */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {cards.map((card, i) => (
            <div
              key={card.id}
              className={`${card.colSpan} section-reveal stagger-${Math.min(i + 1, 6)}`}
            >
              <div
                className={`${card.bg} rounded-2xl overflow-hidden card-hover h-full ${
                  card.horizontal
                    ? 'flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6'
                    : 'flex flex-col p-6'
                } ${!card.horizontal ? 'min-h-[200px]' : ''}`}
              >
                {/* Image for large card */}
                {card.image && (
                  <div className="relative w-full h-36 -mx-6 -mt-6 mb-5 overflow-hidden">
                    <AppImage
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  </div>
                )}

                <div className={card.horizontal ? 'flex-1' : 'flex flex-col flex-1'}>
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        card.dark ? 'bg-white/20' : 'bg-primary/10'
                      }`}
                    >
                      <Icon
                        name={card.icon as any}
                        size={16}
                        className={card.dark ? 'text-white' : 'text-primary'}
                      />
                    </span>
                    <span
                      className={`text-xs font-semibold uppercase tracking-widest ${
                        card.dark ? 'text-white/70' : 'text-muted-foreground'
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>

                  <h3
                    className={`font-bold text-base sm:text-lg leading-snug mb-2 ${
                      card.dark ? 'text-white' : 'text-foreground'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      card.dark ? 'text-white/75' : 'text-muted-foreground'
                    } ${!card.horizontal ? 'flex-1 mb-4' : 'mb-0'}`}
                  >
                    {card.text}
                  </p>
                </div>

                <div className={card.horizontal ? 'flex-shrink-0' : 'mt-auto'}>
                  <Link
                    href={card.href}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold group ${
                      card.dark
                        ? 'text-white/90 hover:text-white'
                        : 'text-primary hover:text-primary/80'
                    } transition-colors`}
                  >
                    {card.cta}
                    <Icon
                      name="ArrowRightIcon"
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
