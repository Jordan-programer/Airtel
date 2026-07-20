'use client';
import React, { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    tag: 'Forfait Mobile',
    title: 'Restez connecté\nsans limites',
    subtitle: 'Forfaits data à partir de 500 XAF/jour. Appels illimités vers tous les réseaux.',
    cta: 'Voir les forfaits',
    ctaHref: '#recharge',
    ussd: '*123#',
    ussdLabel: 'Composer',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1f44f4439-1763293731587.png',
    imageAlt:
      'Young Congolese professional smiling with smartphone in bright modern office, warm natural lighting',
    accent: 'from-red-700 via-red-900 to-black',
  },
  {
    id: 2,
    tag: 'Internet 4G',
    title: 'La 4G la plus\nstable du Congo',
    subtitle: 'Téléchargement express. Streaming HD sans interruption. Couverture nationale.',
    cta: 'Découvrir la 4G',
    ctaHref: '#',
    ussd: '*100#',
    ussdLabel: 'Mon solde',
    image: 'https://images.unsplash.com/photo-1616394098934-fb3bc0cd68be',
    imageAlt:
      'Person using laptop in modern cafe with fast internet, deep shadows and moody ambient light',
    accent: 'from-purple-900 via-purple-950 to-black',
  },
  {
    id: 3,
    tag: 'Airtel Money',
    title: 'Votre argent,\npartout au Congo',
    subtitle: 'Envoyez, recevez, payez vos factures. Composez le *555# pour commencer.',
    cta: 'Airtel Money',
    ctaHref: '/airtel-money',
    ussd: '*555#',
    ussdLabel: 'Airtel Money',
    image: 'https://images.unsplash.com/photo-1543859184-17ac017dde53',
    imageAlt:
      'Person using mobile payment app in market, dark atmospheric surroundings with dim street lighting',
    accent: 'from-rose-900 via-fuchsia-950 to-black',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(idx);
      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(
    () => goTo((current - 1 + slides.length) % slides.length),
    [current, goTo]
  );

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-black"
      aria-label="Carrousel Airtel Congo"
    >
      {/* Background images */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <AppImage
            src={s.image}
            alt={s.imageAlt}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />

          {/* Scrim — dark overlay for white text */}
          <div className={`absolute inset-0 bg-gradient-to-r ${s.accent} opacity-80`} />
          <div className="absolute inset-0 scrim-dark" />
        </div>
      ))}

      {/* Header spacer */}
      <div className="relative z-10 pt-16 lg:pt-18" />

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-4rem)] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-2xl">
            {/* Tag */}
            <div
              key={`tag-${current}`}
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-red" />
              <span className="text-white text-xs font-semibold uppercase tracking-widest">
                {slide.tag}
              </span>
            </div>

            {/* Headline */}
            <h1
              key={`h1-${current}`}
              className="text-hero-xl font-extrabold text-white leading-tight mb-5 whitespace-pre-line opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
            >
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p
              key={`sub-${current}`}
              className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}
            >
              {slide.subtitle}
            </p>

            {/* CTAs */}
            <div
              key={`cta-${current}`}
              className="flex flex-wrap items-center gap-3 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
            >
              <Link href={slide.ctaHref} className="btn-primary text-base">
                {slide.cta}
                <Icon name="ArrowRightIcon" size={16} />
              </Link>
              <button className="btn-white text-base">
                {slide.ussd}
                <span className="text-muted-foreground text-xs ml-1">{slide.ussdLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-400 rounded-full ${
              i === current ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Prev/Next arrows */}
      <button
        onClick={prev}
        aria-label="Slide précédent"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/25 transition-all duration-200 hidden sm:flex"
      >
        <Icon name="ChevronLeftIcon" size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Slide suivant"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/25 transition-all duration-200 hidden sm:flex"
      >
        <Icon name="ChevronRightIcon" size={20} />
      </button>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-6 z-20 text-white/50 text-xs font-mono">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  );
}
