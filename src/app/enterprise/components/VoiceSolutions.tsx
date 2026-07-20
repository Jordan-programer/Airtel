'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const plans = [
  {
    name: 'Business Contrôle',
    icon: 'ChartBarIcon',
    color: 'border-primary/30 bg-primary/3',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    badge: null,
    price: 'Sur devis',
    features: [
      'Appels illimités intra-réseau',
      'Facturation détaillée mensuelle',
      'Plafond de consommation',
      'Tableau de bord en ligne',
      'Support prioritaire',
    ],
  },
  {
    name: 'Business Groupe',
    icon: 'UsersIcon',
    color: 'border-accent/40 bg-accent/5 shadow-lg',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    badge: 'Populaire',
    price: 'Sur devis',
    features: [
      'Appels illimités entre membres',
      'Numéro court interne',
      'Gestion centralisée des lignes',
      "Rapports d'utilisation",
      'Conférence téléphonique',
      'Support 24/7 dédié',
    ],
  },
  {
    name: 'Business Plus',
    icon: 'RocketLaunchIcon',
    color: 'border-foreground/20 bg-foreground text-white',
    iconBg: 'bg-white/15',
    iconColor: 'text-white',
    badge: null,
    price: 'Sur devis',
    features: [
      'Toutes les fonctionnalités Groupe',
      'Roaming international inclus',
      'SVI personnalisé',
      "API d'intégration",
      'Account manager dédié',
      'SLA premium 99.9%',
    ],
  },
];

export default function VoiceSolutions() {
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
    <section ref={ref} className="py-12 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 section-reveal">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-3">
            <Icon name="PhoneIcon" size={12} />
            Voix
          </span>
          <h2 className="text-section-title font-extrabold text-foreground">Nos solutions Voix</h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Choisissez le plan adapté à la taille et aux besoins de communication de votre
            entreprise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`section-reveal stagger-${i + 1} rounded-2xl border-2 p-6 flex flex-col card-hover ${plan.color}`}
            >
              {plan.badge && (
                <span className="inline-flex self-start mb-3 bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${plan.iconBg}`}
              >
                <Icon name={plan.icon as any} size={22} className={plan.iconColor} />
              </div>
              <h3
                className={`font-bold text-lg mb-1 ${plan.color.includes('bg-foreground') ? 'text-white' : 'text-foreground'}`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm font-semibold mb-4 ${plan.color.includes('bg-foreground') ? 'text-white/60' : 'text-muted-foreground'}`}
              >
                {plan.price}
              </p>
              <ul className="space-y-2 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2 text-sm ${plan.color.includes('bg-foreground') ? 'text-white/80' : 'text-muted-foreground'}`}
                  >
                    <Icon
                      name="CheckIcon"
                      size={14}
                      className={`flex-shrink-0 mt-0.5 ${plan.iconColor}`}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-6 btn-outline justify-center text-sm py-2.5 ${
                  plan.color.includes('bg-foreground')
                    ? 'border-white/30 text-white hover:bg-white hover:text-foreground'
                    : ''
                }`}
              >
                Demander un devis
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
