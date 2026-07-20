'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const cities = [
  { name: 'Brazzaville', agents: '4 200+', icon: 'BuildingOfficeIcon' },
  { name: 'Pointe-Noire', agents: '2 800+', icon: 'BuildingOfficeIcon' },
  { name: 'Dolisie', agents: '650+', icon: 'BuildingOfficeIcon' },
  { name: 'Nkayi', agents: '380+', icon: 'BuildingOfficeIcon' },
  { name: 'Ouesso', agents: '290+', icon: 'BuildingOfficeIcon' },
  { name: 'Autres villes', agents: '2 000+', icon: 'MapPinIcon' },
];

export default function AgentNetwork() {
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
    <section id="agents" ref={ref} className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="section-reveal">
            <span className="inline-flex items-center gap-2 bg-accent/10 text-accent rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-4">
              <Icon name="MapPinIcon" size={12} />
              Réseau d'agents
            </span>
            <h2 className="text-section-title font-extrabold text-foreground mb-4">
              Plus de 10 000 agents à votre service
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Trouvez un agent Airtel Money près de chez vous pour déposer ou retirer de l'argent,
              partout en République du Congo.
            </p>

            <div className="space-y-2.5 mb-6">
              {[
                { icon: 'ClockIcon', text: 'Disponibles 7j/7, de 7h à 22h' },
                { icon: 'ShieldCheckIcon', text: 'Transactions sécurisées et tracées' },
                { icon: 'ReceiptPercentIcon', text: 'Frais transparents affichés' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon as any} size={16} className="text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            <a href="#" className="btn-primary">
              <Icon name="MapPinIcon" size={16} />
              Trouver un agent
            </a>
          </div>

          {/* Right: City grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 section-reveal stagger-2">
            {cities.map((city, i) => (
              <div
                key={city.name}
                className={`section-reveal stagger-${i + 1} p-4 rounded-2xl border border-border bg-white card-hover text-center`}
              >
                <div className="w-9 h-9 bg-primary/8 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Icon name={city.icon as any} size={18} className="text-primary" />
                </div>
                <p className="font-extrabold text-foreground text-lg">{city.agents}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{city.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
