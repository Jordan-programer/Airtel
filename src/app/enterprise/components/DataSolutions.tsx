'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const solutions = [
  {
    icon: 'DevicePhoneMobileIcon',
    title: 'Internet Mobile Prépayé',
    desc: 'Connexion mobile flexible avec forfaits data adaptés aux besoins de vos équipes terrain.',
    features: [
      'Forfaits journaliers, hebdomadaires, mensuels',
      'Couverture 4G+ nationale',
      'Gestion centralisée',
    ],
  },
  {
    icon: 'HomeIcon',
    title: 'Internet Fixe & Wimax',
    desc: 'Connexion fixe haut débit pour vos bureaux. Disponible en fibre et Wimax selon votre zone.',
    features: ["Débit jusqu'à 100 Mbps", 'IP fixe disponible', 'Installation rapide'],
  },
  {
    icon: 'ServerStackIcon',
    title: 'Liaisons Dédiées',
    desc: 'Bande passante garantie et symétrique pour vos applications critiques.',
    features: ['SLA 99.9% garanti', 'Bande passante dédiée', 'Monitoring 24/7'],
  },
  {
    icon: 'CircleStackIcon',
    title: 'MPLS Data',
    desc: 'Réseau privé virtuel pour interconnecter vos sites en toute sécurité.',
    features: ['QoS prioritaire', 'Multi-sites', 'Sécurité renforcée'],
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'APN Dédié',
    desc: "Point d'accès réseau privé pour vos objets connectés et applications M2M.",
    features: ['IP privée', 'Isolation réseau', 'IoT & M2M'],
  },
];

export default function DataSolutions() {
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
    <section id="solutions" ref={ref} className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 section-reveal">
          <span className="inline-flex items-center gap-2 bg-primary/8 text-primary rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-3">
            <Icon name="WifiIcon" size={12} />
            Connectivité
          </span>
          <h2 className="text-section-title font-extrabold text-foreground">Nos solutions Data</h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Des solutions de connectivité adaptées à chaque taille d'entreprise, de la PME à la
            grande entreprise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((s, i) => (
            <div
              key={s.title}
              className={`section-reveal stagger-${Math.min(i + 1, 6)} bg-white border border-border rounded-2xl p-6 card-hover flex flex-col`}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center mb-4 flex-shrink-0">
                <Icon name={s.icon as any} size={22} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground text-base mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{s.desc}</p>
              <ul className="space-y-1.5">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon
                      name="CheckCircleIcon"
                      size={14}
                      className="text-primary flex-shrink-0"
                      variant="solid"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/70 transition-colors group"
              >
                En savoir plus
                <Icon
                  name="ArrowRightIcon"
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
