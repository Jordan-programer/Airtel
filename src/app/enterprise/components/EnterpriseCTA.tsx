'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function EnterpriseCTA() {
  return (
    <section id="contact" className="py-12 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="gradient-red-purple rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 blob-red opacity-30 rounded-full -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 blob-purple opacity-20 rounded-full translate-y-1/3 -translate-x-1/3" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-5">
              <Icon name="RocketLaunchIcon" size={14} />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Passez à l'action
              </span>
            </div>
            <h2 className="text-section-title font-extrabold mb-4">
              Prêt à transformer votre entreprise ?
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              Nos experts B2B vous accompagnent pour trouver la solution adaptée à vos besoins.
              Demandez un devis personnalisé.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="#" className="btn-white text-base">
                <Icon name="DocumentTextIcon" size={16} />
                Demander un devis
              </a>
              <a
                href="tel:+24206060"
                className="inline-flex items-center gap-2 text-white border border-white/30 rounded-full px-6 py-3 text-base font-semibold hover:bg-white/15 transition-all"
              >
                <Icon name="PhoneIcon" size={16} />
                Nous appeler
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
