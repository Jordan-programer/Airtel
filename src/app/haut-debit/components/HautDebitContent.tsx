'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';

const planRows = [
  {
    forfait: '15Mbps',
    avantages: '15.0 MBPS',
    validite: '30 jours',
    prix: 'CFA 15000',
  },
  {
    forfait: '50Mbps',
    avantages: '50.0 MBPS',
    validite: '30 jours',
    prix: 'CFA 25000',
  },
  {
    forfait: 'SmartConnect 15Mbps',
    avantages: '15.0 MBPS',
    validite: '90 DAYS',
    prix: 'CFA 40500',
  },
  {
    forfait: 'SmartConnect 50Mbps',
    avantages: '50.0 MBPS',
    validite: '90 DAYS',
    prix: 'CFA 67500',
  },
  {
    forfait: 'SmartConnect 15Mbps',
    avantages: '15.0 MBPS',
    validite: '180 DAYS',
    prix: 'CFA 75000',
  },
  {
    forfait: 'SmartConnect 50Mbps',
    avantages: '50.0 MBPS',
    validite: '180 DAYS',
    prix: 'CFA 125000',
  },
];

const faqItems = [
  {
    question: 'Comment souscrire aux forfaits de données illimitées 5G Smart Connect ?',
    answer:
      'Rendez-vous dans une boutique Airtel ou chez un partenaire agréé, contactez le représentant commercial indiqué sur le flyer, ou commandez via le site web Airtel.',
  },
  {
    question: 'Quel est le prix du routeur 5G Smart Connect ?',
    answer: 'L’appareil est gratuit.',
  },
  {
    question: 'Quels sont les forfaits de données disponibles ?',
    answer: '5G Smart Connect 15 Mbps à 15 000 XAF et 50 Mbps à 25 000 XAF, valables 30 jours.',
  },
  {
    question: 'Comment acheter ou renouveler les forfaits de données ?',
    answer:
      'Via l’application MyAirtel, le code *121*4#, ou le site web d’Airtel.',
  },
  {
    question: 'Puis-je renouveler mon forfait avant son expiration ?',
    answer: 'Oui, mais le nouveau forfait ne devient actif qu’après l’expiration de l’ancien.',
  },
  {
    question: 'Puis-je changer de forfait pendant la validité du contrat ?',
    answer: 'Oui, vous pouvez modifier votre forfait pendant sa période de validité. Le nouveau forfait devient actif après l’expiration de l’ancien.',
  },
  {
    question: 'Comment saurai-je que mon forfait arrive à expiration ?',
    answer: 'Vous recevrez une notification SMS sur votre numéro mobile alternatif à l’expiration du forfait.',
  },
  {
    question: 'Le routeur 5G Smart Connect fonctionne-t-il en dehors des zones 5G ?',
    answer: 'Oui, il fonctionne également en 4G.',
  },
  {
    question: 'Puis-je utiliser les forfaits sur mon téléphone ?',
    answer: 'Non, ces forfaits sont réservés au routeur 5G Smart Connect.',
  },
  {
    question: 'Comment obtenir de l’aide ?',
    answer: 'Composez le 05 500 2100, rendez-vous en boutique ou écrivez à Homebroadband@cg.airtel.com.',
  },
];

export default function HautDebitContent() {
  const [showPlans, setShowPlans] = useState(false);

  return (
    <>
      <Header />
      <main className="pt-20 bg-white text-foreground">
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] lg:flex">
            <div className="relative min-h-[320px] lg:w-[70%]">
              <Image
                src="/assets/images/haut-debit/hero-family.png"
                alt="Famille dans un salon utilisant une tablette Airtel"
                fill
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex items-center justify-center bg-[#ED1C24] p-8 text-white lg:w-[30%] lg:min-h-[420px]">
              <div className="sr-only max-w-xs space-y-4">
                <h2 className="text-2xl font-semibold leading-tight">
                  Achetez des forfaits, gérez votre compte Internet haut débit et profitez de
                  nombreuses fonctionnalités
                </h2>
                <a
                  href="https://airtelafrica.onelink.me/cGyr/z27ihcrc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#ED1C24] transition hover:bg-gray-100 lg:mt-3"
                >
                  Téléchargez l'application My Airtel
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-16">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[0_15px_45px_rgba(0,0,0,0.06)] lg:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ED1C24]/10 text-[#ED1C24]">
                    <Icon name="SparklesIcon" size={18} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#ED1C24]">
                    Frais d'installation offerts + 15,000 FCFA du premier abonnement
                  </h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Un routeur prêt à l’emploi pour votre maison, votre bureau ou votre espace de
                  travail connecté.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:min-w-[320px]">
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-gray-50 px-4 py-3">
                  <span className="text-sm font-medium text-foreground">PARCOURIR LES OFFRES</span>
                  <button
                    type="button"
                    onClick={() => setShowPlans(true)}
                    className="text-sm font-semibold text-[#ED1C24]"
                  >
                    Voir les forfaits
                  </button>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-[#ED1C24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c61117]"
                >
                  Acheter
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-border bg-gray-50 p-4">
              <Image
                src="/assets/images/haut-debit/smart-connect.png"
                alt="Routeur 5G Smart Connect"
                width={800}
                height={520}
                className="h-64 w-full rounded-xl object-contain"
              />
            </div>

              <div className="grid gap-3 rounded-2xl border border-border bg-[#fafafa] p-4 text-sm text-foreground md:grid-cols-2 lg:grid-cols-1">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Icon name="CheckCircleIcon" size={16} className="mt-0.5 text-[#ED1C24]" />
                    <span>Connecte jusqu’à 32 utilisateurs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="CheckCircleIcon" size={16} className="mt-0.5 text-[#ED1C24]" />
                    <span>Jusqu’à 6 heures d’autonomie</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Icon name="CheckCircleIcon" size={16} className="mt-0.5 text-[#ED1C24]" />
                    <span>Connexion LAN/Ethernet pour les ordinateurs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="CheckCircleIcon" size={16} className="mt-0.5 text-[#ED1C24]" />
                    <span>Équipement fixe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {showPlans && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4 py-6">
            <div className="w-full max-w-4xl rounded-[2rem] border border-border bg-white p-4 shadow-2xl sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#ED1C24]">
                    Forfaits
                  </p>
                  <h2 className="text-xl font-bold text-foreground">Offres Smart Connect</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPlans(false)}
                  className="rounded-full border border-border p-2 text-muted-foreground transition hover:text-[#ED1C24]"
                  aria-label="Fermer le popup"
                >
                  <Icon name="XMarkIcon" size={18} />
                </button>
              </div>
              <div className="overflow-hidden rounded-2xl border border-border bg-white">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-[#ED1C24] text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Forfaits</th>
                      <th className="px-4 py-3 font-semibold">Avantages</th>
                      <th className="px-4 py-3 font-semibold">Validité</th>
                      <th className="px-4 py-3 font-semibold">Prix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planRows.map((row, index) => (
                      <tr key={`${row.forfait}-${row.validite}-${index}`} className="border-t border-border">
                        <td className="px-4 py-4 font-semibold text-foreground">{row.forfait}</td>
                        <td className="px-4 py-4 text-muted-foreground">{row.avantages}</td>
                        <td className="px-4 py-4 text-muted-foreground">{row.validite}</td>
                        <td className="px-4 py-4 font-semibold text-[#ED1C24]">{row.prix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-20">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.05)] lg:p-8">
            <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#ED1C24]">
                  FAQ
                </p>
                <h2 className="text-2xl font-bold text-foreground">
                  Questions fréquentes sur le WiFi Maison & Bureau
                </h2>
              </div>
              <div className="rounded-full border border-[#ED1C24]/20 bg-[#ED1C24]/5 px-4 py-2 text-sm text-[#ED1C24]">
                SMART CONNECT • DONNÉES ILLIMITÉES • VITESSES RAPIDES
              </div>
            </div>

            <div className="space-y-4">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-2xl border border-border bg-gray-50 p-4">
                  <h3 className="text-base font-semibold text-foreground">{item.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-dashed border-[#ED1C24]/40 bg-[#fef4f4] p-5 text-sm text-foreground">
              <p className="font-semibold text-[#ED1C24]">Contact & support</p>
              <p className="mt-2">Composez le 05 500 2100, visitez notre site web, ou connectez-vous dès aujourd’hui.</p>
              <p className="mt-2">Conditions générales s’appliquent.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
