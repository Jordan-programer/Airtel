'use client';
import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function AirtelMoneyHero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center">
      {/* Gradient background */}
      <div className="absolute inset-0 gradient-red-purple" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-20 w-80 h-80 blob-purple opacity-50 rounded-full animate-blob-float" />
      <div
        className="absolute bottom-20 left-10 w-60 h-60 blob-red opacity-40 rounded-full animate-blob-float"
        style={{ animationDelay: '3s' }}
      />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Header spacer */}
      <div className="absolute top-0 left-0 right-0 h-16 lg:h-18" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <div
              className="inline-flex items-center gap-2 bg-white/20 border border-white/30 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
            >
              <Icon name="CreditCardIcon" size={14} className="text-white" />
              <span className="text-white text-xs font-semibold uppercase tracking-widest">
                Airtel Money
              </span>
            </div>

            <h1
              className="text-hero-xl font-extrabold text-white leading-tight mb-5 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
            >
              Votre argent, partout au Congo
            </h1>

            <p
              className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}
            >
              Envoyez de l'argent, payez vos factures, rechargez votre crédit mobile. Tout depuis
              votre téléphone avec Airtel Money.
            </p>

            {/* USSD widget */}
            <div
              className="glass-card rounded-2xl p-5 mb-6 max-w-sm opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
            >
              <p className="text-sm font-semibold text-foreground mb-2">Démarrer maintenant</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-foreground rounded-xl px-4 py-3 text-center">
                  <span className="text-2xl font-extrabold text-white tracking-widest">*555#</span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Composez ce code</p>
                  <p className="text-xs text-muted-foreground">depuis votre mobile</p>
                </div>
              </div>
            </div>

            <div
              className="flex flex-wrap gap-3 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
            >
              <a href="#features" className="btn-white text-base">
                Découvrir les services
                <Icon name="ArrowRightIcon" size={16} />
              </a>
              <a
                href="#agents"
                className="inline-flex items-center gap-2 text-white border border-white/30 rounded-full px-6 py-3 text-base font-semibold hover:bg-white/15 transition-all"
              >
                <Icon name="MapPinIcon" size={16} />
                Nos agents
              </a>
            </div>
          </div>

          {/* Right: Phone mockup visual */}
          <div
            className="relative flex justify-center opacity-0 animate-fade-in-scale"
            style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl blur-2xl bg-white/20 scale-90" />
              <div className="relative w-64 sm:w-72 overflow-hidden rounded-3xl border-4 border-white/30 shadow-2xl">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1d8b8926f-1772879366850.png"
                  alt="Person using Airtel Money mobile payment app on smartphone, bright interface visible on screen"
                  width={288}
                  height={480}
                  className="object-cover w-full"
                  priority
                />

                {/* UI overlay on phone */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white text-xs font-semibold">Solde Airtel Money</p>
                  <p className="text-white text-xl font-extrabold">45 000 XAF</p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -left-6 top-1/4 glass-card rounded-xl px-3 py-2 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Icon name="ArrowUpIcon" size={14} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">+15 000 XAF</p>
                    <p className="text-xs text-muted-foreground">Reçu</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-6 bottom-1/4 glass-card rounded-xl px-3 py-2 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon
                      name="CheckCircleIcon"
                      size={14}
                      className="text-primary"
                      variant="solid"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Facture payée</p>
                    <p className="text-xs text-muted-foreground">SNE Congo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
