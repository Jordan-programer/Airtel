'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

export default function MoneyAppCTA() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="gradient-red-purple rounded-3xl overflow-hidden relative">
          {/* Blobs */}
          <div className="absolute top-0 right-0 w-72 h-72 blob-purple opacity-30 rounded-full -translate-y-1/4 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-56 h-56 blob-red opacity-20 rounded-full translate-y-1/4 -translate-x-1/4" />
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 sm:p-12">
            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-5">
                <Icon name="DevicePhoneMobileIcon" size={14} className="text-white" />
                <span className="text-white text-xs font-semibold uppercase tracking-widest">
                  MyAirtel App
                </span>
              </div>
              <h2 className="text-section-title font-extrabold text-white mb-4">
                Gérez Airtel Money depuis l'app MyAirtel
              </h2>
              <p className="text-white/80 leading-relaxed mb-6">
                Accédez à tous vos services Airtel Money, consultez votre solde, et effectuez des
                transactions en toute sécurité depuis l'application MyAirtel.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2.5 bg-black text-white rounded-2xl px-5 py-3 hover:bg-black/80 transition-colors"
                >
                  <Icon name="DevicePhoneMobileIcon" size={22} className="text-white" />
                  <div className="text-left">
                    <p className="text-xs text-white/60 leading-none mb-0.5">Télécharger sur</p>
                    <p className="text-sm font-bold leading-none">App Store</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2.5 bg-black text-white rounded-2xl px-5 py-3 hover:bg-black/80 transition-colors"
                >
                  <Icon name="DevicePhoneMobileIcon" size={22} className="text-white" />
                  <div className="text-left">
                    <p className="text-xs text-white/60 leading-none mb-0.5">Disponible sur</p>
                    <p className="text-sm font-bold leading-none">Google Play</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Phone visual */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl blur-xl bg-white/20 scale-90" />
                <div className="relative w-48 sm:w-56 rounded-3xl overflow-hidden border-4 border-white/30 shadow-2xl">
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_1e05dfb71-1782264900509.png"
                    alt="Smartphone showing mobile app interface with bright colorful UI on screen"
                    width={224}
                    height={380}
                    className="object-cover w-full"
                  />

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <p className="text-white text-xs font-bold">MyAirtel</p>
                    <div className="flex gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5]?.map((s) => (
                        <Icon
                          key={s}
                          name="StarIcon"
                          size={10}
                          className="text-amber-400"
                          variant="solid"
                        />
                      ))}
                    </div>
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
