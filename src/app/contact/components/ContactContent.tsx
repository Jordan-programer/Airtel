'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';

const contactChannels = [
  {
    icon: 'PhoneIcon',
    title: 'Service client',
    description: 'Disponible 24h/24, 7j/7',
    value: '121',
    note: 'Appel gratuit depuis Airtel',
    color: 'bg-red-50 text-primary',
  },
  {
    icon: 'ChatBubbleLeftEllipsisIcon',
    title: 'WhatsApp',
    description: 'Réponse rapide en ligne',
    value: '+242 05 00 00 121',
    note: 'Lun–Ven, 8h–20h',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: 'EnvelopeIcon',
    title: 'E-mail',
    description: 'Pour toute demande écrite',
    value: 'serviceclients@cg.airtel.com',
    note: 'Réponse sous 48h',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: 'MapPinIcon',
    title: 'Nos boutiques',
    description: "Trouvez l\'agence la plus proche",
    value: 'Brazzaville & Pointe-Noire',
    note: 'Lun–Sam, 8h–18h',
    color: 'bg-orange-50 text-orange-500',
  },
];

const inquiryTypes = [
  'Assistance technique',
  'Facturation & paiement',
  'Offres & forfaits',
  'Airtel Money',
  'Entreprise & B2B',
  'Suggestion / Réclamation',
  'Autre',
];

export default function ContactContent() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    type: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      {/* Hero */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-primary/5 via-white to-purple-50 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-60 h-60 rounded-full bg-purple-400/8 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full mb-4">
                <Icon name="ChatBubbleLeftRightIcon" size={13} />
                Nous contacter
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
                Pour toute information sur nos produits et services,
                <br />
                <span className="text-primary">contactez-nous</span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
                En appelant notre service client 7j/7 et 24h/24. Composez le 121, 128 et 116 à
                partir de votre numéro Airtel ou appelez le{' '}
                <a href="tel:+242050000121" className="font-semibold text-primary hover:underline">
                  (+242) 05 00 00 121
                </a>{' '}
                et{' '}
                <a href="tel:+242055530111" className="font-semibold text-primary hover:underline">
                  (+242) 05 55 30 111
                </a>{' '}
                depuis un téléphone fixe ou depuis l’étranger.
              </p>
              <p className="mt-5 text-base text-muted-foreground leading-relaxed">
                Ou envoyez-nous un e-mail à{' '}
                <a href="mailto:serviceclients@cg.airtel.com" className="font-semibold text-primary hover:underline">
                  serviceclients@cg.airtel.com
                </a>{' '}
                et{' '}
                <a href="mailto:Serviceclients.Business@cg.airtel.com" className="font-semibold text-primary hover:underline">
                  Serviceclients.Business@cg.airtel.com
                </a>
                .
              </p>

              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground mb-3">
                  Vous pouvez également nous suivre sur :
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="https://www.facebook.com/airtelcongob/" target="_blank" rel="noreferrer" className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">
                    Facebook
                  </a>
                  <a href="https://twitter.com/airtel_congob" target="_blank" rel="noreferrer" className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">
                    Twitter
                  </a>
                  <a href="https://www.youtube.com/user/airtelcongob" target="_blank" rel="noreferrer" className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">
                    Youtube
                  </a>
                  <a href="http://instagram.com/airtel_congob" target="_blank" rel="noreferrer" className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-white p-3 shadow-sm">
              <img
                src="https://cdn-webportal.airtelstream.net/website/congob/assets/images/CONTACT-US.png"
                alt="Nous contacter Airtel Congo"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact channels */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactChannels.map((ch) => (
              <div
                key={ch.title}
                className="group flex items-start gap-4 p-5 rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200 bg-white"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${ch.color}`}
                >
                  <Icon name={ch.icon as any} size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-0.5">
                    {ch.title}
                  </p>
                  <p className="font-bold text-foreground text-sm leading-snug">{ch.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{ch.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content: form + info */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            {/* Left: form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-border shadow-sm p-8 sm:p-10">
                {!submitted ? (
                  <>
                    <h2 className="text-2xl font-bold text-foreground mb-1">
                      Envoyez-nous un message
                    </h2>
                    <p className="text-sm text-muted-foreground mb-8">
                      Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus
                      brefs délais.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            className="block text-sm font-medium text-foreground mb-1.5"
                            htmlFor="name"
                          >
                            Nom complet <span className="text-primary">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Jean Mbemba"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-150"
                          />
                        </div>
                        <div>
                          <label
                            className="block text-sm font-medium text-foreground mb-1.5"
                            htmlFor="phone"
                          >
                            Numéro de téléphone <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground select-none">
                              +242
                            </span>
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              value={form.phone}
                              onChange={handleChange}
                              placeholder="06 XXX XXXX"
                              className="w-full pl-14 pr-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-150"
                            />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium text-foreground mb-1.5"
                          htmlFor="email"
                        >
                          Adresse e-mail
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jean@exemple.com"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-150"
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium text-foreground mb-1.5"
                          htmlFor="type"
                        >
                          Type de demande <span className="text-primary">*</span>
                        </label>
                        <select
                          id="type"
                          name="type"
                          required
                          value={form.type}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-150 appearance-none cursor-pointer"
                        >
                          <option value="" disabled>
                            Sélectionnez un type…
                          </option>
                          {inquiryTypes.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium text-foreground mb-1.5"
                          htmlFor="message"
                        >
                          Votre message <span className="text-primary">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Décrivez votre demande en détail…"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-150 resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-3.5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8v8H4z"
                              />
                            </svg>
                            Envoi en cours…
                          </>
                        ) : (
                          <>
                            <Icon name="PaperAirplaneIcon" size={16} />
                            Envoyer le message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                      <Icon name="CheckCircleIcon" size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Message envoyé avec succès !
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs
                      délais.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', phone: '', email: '', type: '', message: '' });
                      }}
                      className="btn-primary text-sm py-2.5 px-6"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right: info */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-border shadow-sm p-8 sticky top-24">
                <h2 className="text-xl font-bold text-foreground mb-6">Informations utiles</h2>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                      {"Horaires d'ouverture"}
                    </p>
                    <p className="text-sm text-foreground leading-relaxed">
                      {'Lun–Ven : 8h–18h'}
                      <br />
                      {'Sam : 8h–14h'}
                      <br />
                      {'Dim : Fermé'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                      Localisation
                    </p>
                    <p className="text-sm text-foreground leading-relaxed">
                      {'Brazzaville & Pointe-Noire'}
                      <br />
                      {'République du Congo'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                      Temps de réponse
                    </p>
                    <p className="text-sm text-foreground leading-relaxed">
                      {'Téléphone : Immédiat'}
                      <br />
                      {'Email : 48h maximum'}
                      <br />
                      {'WhatsApp : 2h maximum'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
