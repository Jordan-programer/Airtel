'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const stats = [
  { value: '+5M', label: 'Abonnés actifs' },
  { value: '99.2%', label: 'Disponibilité réseau' },
  { value: '4G+', label: 'Couverture nationale' },
  { value: '#1', label: 'Réseau 4G au Congo' },
];

export default function TestimonialSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    ref?.current?.querySelectorAll('.section-reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Testimonial */}
          <div className="section-reveal">
            <div className="relative">
              {/* Decorative blob */}
              <div className="absolute -top-8 -left-8 w-32 h-32 blob-red opacity-60 rounded-full" />
              <div className="relative">
                <Icon
                  name="ChatBubbleBottomCenterTextIcon"
                  size={48}
                  className="text-primary/20 mb-4"
                />
                <blockquote className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed mb-6">
                  "Airtel Congo a complètement changé ma façon de travailler. La 4G est disponible
                  même dans les zones reculées — je peux gérer mon commerce depuis n'importe où."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 flex-shrink-0">
                    <AppImage
                      src="https://img.rocket.new/generatedImages/rocket_gen_img_1ce7c97a0-1763299091149.png"
                      alt="Portrait of Congolese businesswoman smiling, warm natural lighting"
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Nadège Moutou</p>
                    <p className="text-xs text-muted-foreground">Commerçante, Pointe-Noire</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[1, 2, 3, 4, 5]?.map((s) => (
                      <Icon
                        key={s}
                        name="StarIcon"
                        size={14}
                        className="text-amber-400"
                        variant="solid"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="section-reveal stagger-2">
            <div className="grid grid-cols-2 gap-4">
              {stats?.map((stat, i) => (
                <div
                  key={stat?.label}
                  className={`p-6 rounded-2xl card-hover ${
                    i === 0 ? 'gradient-red-purple text-white' : 'bg-white border border-border'
                  }`}
                >
                  <p
                    className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-1 ${
                      i === 0 ? 'text-white' : 'text-gradient-red'
                    }`}
                  >
                    {stat?.value}
                  </p>
                  <p
                    className={`text-sm font-medium ${
                      i === 0 ? 'text-white/80' : 'text-muted-foreground'
                    }`}
                  >
                    {stat?.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-6 p-5 bg-white rounded-2xl border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-foreground text-sm">Téléchargez MyAirtel</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Gérez vos services depuis votre mobile
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <a
                  href="#"
                  className="flex items-center gap-1.5 bg-foreground text-white rounded-xl px-3 py-2 text-xs font-semibold hover:bg-foreground/80 transition-colors"
                >
                  <Icon name="DevicePhoneMobileIcon" size={14} />
                  App Store
                </a>
                <a
                  href="#"
                  className="flex items-center gap-1.5 bg-foreground text-white rounded-xl px-3 py-2 text-xs font-semibold hover:bg-foreground/80 transition-colors"
                >
                  <Icon name="DevicePhoneMobileIcon" size={14} />
                  Google Play
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
