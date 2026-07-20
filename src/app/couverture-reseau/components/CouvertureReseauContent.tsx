'use client';

import { FormEvent, useMemo, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

type CoverageMode = '2G' | '3G' | '4G';

const allMarkers = [
  { x: 58, y: 42, label: 'Brazzaville centre' },
  { x: 66, y: 54, label: 'Pointe-Noire' },
  { x: 46, y: 76, label: 'Dolisie' },
  { x: 40, y: 28, label: 'Kinkala' },
  { x: 72, y: 34, label: 'Ouesso' },
  { x: 63, y: 22, label: 'Gamboma' },
  { x: 80, y: 24, label: 'Impfondo' },
  { x: 52, y: 58, label: 'Owando' },
  { x: 44, y: 46, label: 'Loutété' },
  { x: 57, y: 36, label: 'Nyanga' },
];

const markersByMode: Record<CoverageMode, Array<{ x: number; y: number; label: string }>> = {
  '2G': [
    { x: 58, y: 42, label: 'Brazzaville centre' },
    { x: 66, y: 54, label: 'Pointe-Noire' },
    { x: 46, y: 76, label: 'Dolisie' },
  ],
  '3G': [
    { x: 58, y: 42, label: 'Brazzaville centre' },
    { x: 66, y: 54, label: 'Pointe-Noire' },
    { x: 46, y: 76, label: 'Dolisie' },
    { x: 40, y: 28, label: 'Kinkala' },
    { x: 72, y: 34, label: 'Ouesso' },
  ],
  '4G': [
    { x: 58, y: 42, label: 'Brazzaville centre' },
    { x: 66, y: 54, label: 'Pointe-Noire' },
    { x: 46, y: 76, label: 'Dolisie' },
    { x: 40, y: 28, label: 'Kinkala' },
    { x: 72, y: 34, label: 'Ouesso' },
    { x: 63, y: 22, label: 'Gamboma' },
    { x: 80, y: 24, label: 'Impfondo' },
    { x: 52, y: 58, label: 'Owando' },
    { x: 44, y: 46, label: 'Loutété' },
    { x: 57, y: 36, label: 'Nyanga' },
  ],
};

const coverageOptions: Array<{ value: CoverageMode; label: string }> = [
  { value: '2G', label: '2G coverage' },
  { value: '3G', label: '3G coverage' },
  { value: '4G', label: '4G coverage' },
];

export default function CouvertureReseauContent() {
  const [mode, setMode] = useState<CoverageMode | null>(null);
  const [location, setLocation] = useState('Brazzaville, République du Congo');
  const [mapQuery, setMapQuery] = useState('Brazzaville, République du Congo');

  const mapSrc = useMemo(() => {
    const query = encodeURIComponent(mapQuery || 'Brazzaville, République du Congo');
    return `https://www.google.com/maps?q=${query}&z=7&output=embed`;
  }, [mapQuery]);

  const markers = mode ? markersByMode[mode] : allMarkers;

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMapQuery(location.trim() || 'Brazzaville, République du Congo');
  };

  return (
    <>
      <Header />
      <main className="bg-white text-foreground">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#ED1C24]">
                Couverture Réseau
              </p>
              <h1 className="text-4xl font-bold leading-tight text-[#ED1C24] sm:text-5xl">
                Le réseau le plus grand et le plus stable au Congo.
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Le réseau Airtel au Congo est étendu et continue de grandir pour vous atteindre
                partout. Nous ajoutons toujours de nouvelles villes et régions à notre couverture afin
                que vous puissiez profiter d’un service qui ne cesse de s’améliorer.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#verification"
                  className="inline-flex items-center rounded-full bg-[#ED1C24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c61117]"
                >
                  Vérifier la couverture réseau
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-border bg-[#fff7f7] p-3 shadow-sm">
              <Image
                src="/assets/images/Network-coverage-5.png"
                alt="Couverture réseau Airtel"
                width={700}
                height={520}
                className="h-auto w-full max-w-[560px] rounded-[1.5rem] object-contain mx-auto"
              />
            </div>
          </div>
        </section>

        <section id="verification" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] sm:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-[#ED1C24]">Vérifier la couverture réseau</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Sélectionnez la technologie souhaitée et localisez rapidement votre zone.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Type de couverture">
                  {coverageOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium transition ${
                        mode === option.value
                          ? 'border-[#ED1C24] bg-[#fef4f4] text-[#ED1C24]'
                          : 'border-border bg-white text-foreground hover:border-[#ED1C24]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="coverage-mode"
                        value={option.value}
                        checked={mode === option.value}
                        onChange={() => setMode(option.value)}
                        className="h-4 w-4 border-gray-300 text-[#ED1C24] focus:ring-[#ED1C24]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSearch} className="mx-auto w-full max-w-2xl">
                <label htmlFor="location-search" className="sr-only">
                  Rechercher un lieu
                </label>
                <div className="flex items-center gap-2 rounded-full border border-border bg-[#fafafa] px-4 py-3 shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5 text-[#ED1C24]"
                  >
                    <path d="M12 21s-6-5.5-6-11a6 6 0 1 1 12 0c0 5.5-6 11-6 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <input
                    id="location-search"
                    type="text"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    placeholder="Enter a Location"
                    className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#ED1C24] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c61117]"
                  >
                    Search
                  </button>
                </div>
              </form>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-[#f7f7f7]">
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-white/90 px-4 py-3 backdrop-blur">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Carte de couverture Airtel</p>
                    <p className="text-xs text-muted-foreground">Sites réseau et zones de service</p>
                  </div>
                  <div className="rounded-full bg-[#ED1C24] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    {mode ? `${mode} active` : 'Tous réseaux'}
                  </div>
                </div>

                <div className="relative h-[560px] w-full">
                  <iframe
                    src={mapSrc}
                    title="Carte de couverture Airtel"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full"
                    allowFullScreen
                  />
                  <div className="pointer-events-none absolute inset-0">
                    {markers.map((marker) => (
                      <div
                        key={`${marker.label}-${marker.x}-${marker.y}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                      >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#ED1C24] shadow-lg">
                          <div className="h-2.5 w-2.5 rounded-full bg-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
