'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const features = [
  {
    icon: 'PaperAirplaneIcon',
    title: "Envoyer de l'argent",
    desc: "Transférez de l'argent instantanément à n'importe quel numéro Airtel au Congo.",
    ussd: '*555*1#',
    color: 'text-primary',
    bg: 'bg-primary/8',
  },
  {
    icon: 'ArrowDownTrayIcon',
    title: "Recevoir de l'argent",
    desc: "Recevez des transferts d'argent directement sur votre compte Airtel Money.",
    ussd: '*555*2#',
    color: 'text-accent',
    bg: 'bg-accent/8',
  },
  {
    icon: 'DocumentTextIcon',
    title: 'Payer vos factures',
    desc: "Payez l'eau, l'électricité (SNE), la télévision et bien plus depuis votre mobile.",
    ussd: '*555*3#',
    color: 'text-primary',
    bg: 'bg-primary/8',
  },
  {
    icon: 'BoltIcon',
    title: 'Recharger du crédit',
    desc: 'Rechargez votre crédit Airtel ou celui de vos proches en quelques secondes.',
    ussd: '*555*4#',
    color: 'text-accent',
    bg: 'bg-accent/8',
  },
  {
    icon: 'ShoppingBagIcon',
    title: 'Paiement marchand',
    desc: 'Payez dans les commerces partenaires avec votre téléphone. Sans espèces.',
    ussd: '*555*5#',
    color: 'text-primary',
    bg: 'bg-primary/8',
  },
  {
    icon: 'BanknotesIcon',
    title: 'Dépôt & Retrait',
    desc: "Déposez et retirez de l'argent chez nos milliers d'agents partout au Congo.",
    ussd: '*555*6#',
    color: 'text-accent',
    bg: 'bg-accent/8',
  },
];

export default function MoneyFeatures() {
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
    <section id="features" ref={ref} className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 section-reveal">
          <span className="inline-flex items-center gap-2 bg-primary/8 text-primary rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-3">
            <Icon name="CreditCardIcon" size={12} />
            Nos services
          </span>
          <h2 className="text-section-title font-extrabold text-foreground">
            Tout ce que vous pouvez faire avec Airtel Money
          </h2>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            Un portefeuille mobile complet pour gérer votre argent au quotidien, partout au Congo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`section-reveal stagger-${Math.min(i + 1, 6)} bg-white border border-border rounded-2xl p-6 card-hover flex flex-col`}
            >
              <div
                className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4 flex-shrink-0`}
              >
                <Icon name={f.icon as any} size={22} className={f.color} />
              </div>
              <h3 className="font-bold text-foreground text-base mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{f.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-mono font-semibold bg-secondary px-2.5 py-1 rounded-lg text-foreground">
                  {f.ussd}
                </span>
                <a
                  href="#"
                  className={`text-xs font-semibold ${f.color} hover:opacity-70 transition-opacity flex items-center gap-1 group`}
                >
                  En savoir plus
                  <Icon
                    name="ArrowRightIcon"
                    size={12}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
