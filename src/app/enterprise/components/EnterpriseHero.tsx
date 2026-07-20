'use client';
import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function EnterpriseHero() {
  return (
    <section className="relative w-full min-h-[90vh] overflow-hidden bg-black flex items-end">
      {/* Background */}
      <div className="absolute inset-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_12a3a9b0f-1775580254494.png"
          alt="Professional call center team in modern office, dark atmospheric lighting with deep shadows and moody ambiance"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Scrim for white text */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </div>
      {/* Header spacer */}
      <div className="absolute top-0 left-0 right-0 h-16 lg:h-18" />
      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-accent/30 border border-accent/40 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <Icon name="BuildingOffice2Icon" size={14} className="text-white" />
            <span className="text-white text-xs font-semibold uppercase tracking-widest">
              Solutions Entreprise
            </span>
          </div>

          <h1 className="text-hero-xl font-extrabold text-white leading-tight mb-5">
            La plus grande plateforme B2B pour les entreprises en Afrique
          </h1>

          <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
            Connectivité dédiée, solutions voix, services à valeur ajoutée. Airtel Congo accompagne
            votre entreprise dans sa transformation digitale.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#solutions" className="btn-primary text-base">
              Nos solutions
              <Icon name="ArrowRightIcon" size={16} />
            </a>
            <a href="#contact" className="btn-white text-base">
              <Icon name="UserCircleIcon" size={16} />
              Espace professionnel
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-12 flex flex-wrap gap-6">
          {[
            { val: '500+', label: 'Entreprises clientes' },
            { val: '99.9%', label: 'SLA garanti' },
            { val: '24/7', label: 'Support dédié' },
          ]?.map((s) => (
            <div key={s?.label} className="flex flex-col">
              <span className="text-2xl font-extrabold text-white">{s?.val}</span>
              <span className="text-xs text-white/60 mt-0.5">{s?.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
