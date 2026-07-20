'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const services = [
  {
    icon: 'TruckIcon',
    title: 'Car Tracking',
    desc: 'Localisez et gérez votre flotte de véhicules en temps réel. Réduisez vos coûts de carburant et améliorez la sécurité.',
    color: 'text-primary',
    bg: 'bg-primary/8',
  },
  {
    icon: 'ChatBubbleLeftEllipsisIcon',
    title: 'SMS Pro',
    desc: 'Envoyez des SMS personnalisés à vos clients. Idéal pour les notifications, alertes et campagnes marketing.',
    color: 'text-accent',
    bg: 'bg-accent/8',
  },
  {
    icon: 'MegaphoneIcon',
    title: 'Bulk SMS / SMS Banking',
    desc: 'Envoi massif de SMS pour les banques, institutions financières et grandes entreprises.',
    color: 'text-primary',
    bg: 'bg-primary/8',
  },
  {
    icon: 'VideoCameraIcon',
    title: 'Avaya Spaces',
    desc: 'Plateforme de collaboration unifiée : visioconférence, messagerie, partage de fichiers pour vos équipes.',
    color: 'text-accent',
    bg: 'bg-accent/8',
  },
];

export default function VASServices() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed');
        }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.section-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left col */}
          <div className="section-reveal">
            <span className="inline-flex items-center gap-2 bg-primary/8 text-primary rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-4">
              <Icon name="SparklesIcon" size={12} />
              Services à valeur ajoutée
            </span>
            <h2 className="text-section-title font-extrabold text-foreground mb-4">
              Boostez votre productivité
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Des services complémentaires conçus pour optimiser vos opérations, renforcer votre
              relation client et sécuriser vos actifs.
            </p>

            {/* Service client block */}
            <div className="p-6 bg-foreground rounded-2xl text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <Icon name="HeadphonesIcon" size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold">Notre service client B2B</p>
                  <p className="text-xs text-white/60">Disponible 24h/24, 7j/7</p>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed mb-4">
                Une équipe dédiée aux entreprises pour répondre à toutes vos demandes techniques et
                commerciales.
              </p>
              <div className="flex flex-wrap gap-2">
                <a href="tel:+24206060" className="btn-white text-sm py-2 px-4">
                  <Icon name="PhoneIcon" size={14} />
                  060 60 60
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors py-2 px-4 border border-white/20 rounded-full"
                >
                  <Icon name="EnvelopeIcon" size={14} />
                  Email B2B
                </a>
              </div>
            </div>
          </div>

          {/* Right col — VAS cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`section-reveal stagger-${i + 1} bg-white border border-border rounded-2xl p-5 card-hover flex flex-col`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3 flex-shrink-0`}
                >
                  <Icon name={s.icon as any} size={20} className={s.color} />
                </div>
                <h3 className="font-bold text-foreground text-sm mb-1.5">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                <a
                  href="#"
                  className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${s.color} hover:opacity-70 transition-opacity group`}
                >
                  Savoir plus
                  <Icon
                    name="ArrowRightIcon"
                    size={12}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
