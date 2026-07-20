'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    num: '01',
    title: 'Inscrivez-vous',
    desc: 'Composez *555# et suivez les instructions pour créer votre compte Airtel Money gratuitement.',
    icon: 'UserPlusIcon',
  },
  {
    num: '02',
    title: "Déposez de l'argent",
    desc: 'Rendez-vous chez un agent Airtel Money près de chez vous pour alimenter votre compte.',
    icon: 'BanknotesIcon',
  },
  {
    num: '03',
    title: 'Utilisez vos services',
    desc: 'Envoyez, payez, rechargez — tout depuis votre téléphone en quelques secondes.',
    icon: 'CheckCircleIcon',
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed');
        }),
      { threshold: 0.1 }
    );
    ref?.current?.querySelectorAll('.section-reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-12 px-4 sm:px-6 lg:px-8 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="section-reveal relative">
            <div className="relative rounded-3xl overflow-hidden">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1dbaa86a2-1784071337378.png"
                alt="Congolese person using Airtel Money on mobile phone in bright outdoor market setting"
                width={600}
                height={500}
                className="object-cover w-full rounded-3xl"
              />

              {/* Overlay stat card */}
              <div className="absolute bottom-5 left-5 right-5 glass-card rounded-2xl p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { val: '3M+', label: 'Utilisateurs' },
                    { val: '10K+', label: 'Agents' },
                    { val: '24/7', label: 'Disponible' },
                  ]?.map((s) => (
                    <div key={s?.label}>
                      <p className="font-extrabold text-foreground text-lg">{s?.val}</p>
                      <p className="text-xs text-muted-foreground">{s?.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Steps */}
          <div className="section-reveal stagger-2">
            <span className="inline-flex items-center gap-2 bg-primary/8 text-primary rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-4">
              <Icon name="ListBulletIcon" size={12} />
              Comment ça marche
            </span>
            <h2 className="text-section-title font-extrabold text-foreground mb-6">
              Démarrez en 3 étapes simples
            </h2>

            <div className="space-y-5">
              {steps?.map((step, i) => (
                <div
                  key={step?.num}
                  className={`flex gap-4 p-5 rounded-2xl bg-white border border-border card-hover section-reveal stagger-${i + 3}`}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 gradient-red-purple rounded-xl flex items-center justify-center text-white font-extrabold text-sm">
                      {step?.num}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{step?.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step?.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-extrabold text-sm">*555#</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Composez *555# maintenant</p>
                <p className="text-xs text-muted-foreground">
                  Inscription gratuite, disponible 24h/24
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
