import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const footerLinks = {
  "À propos d'Airtel": [
    { label: 'Qui sommes-nous', href: '#' },
    { label: 'Carrières', href: '#' },
    { label: 'Médias', href: '#' },
    { label: 'RSE & Touching Lives', href: '#' },
  ],
  'Accès rapide': [
    { label: 'Actualités', href: '#' },
    { label: 'Programmes sociaux', href: '#' },
    { label: 'Airtel Money', href: '/airtel-money' },
    { label: 'Numéros utiles', href: '#' },
  ],
  Aide: [
    { label: 'Couverture réseau', href: '#' },
    { label: 'Nos boutiques', href: '#' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Suggestions', href: '/contact' },
    { label: 'Catalogue interconnexion', href: '#' },
  ],
  Confidentialité: [
    { label: 'Online Safety', href: '#' },
    { label: 'Avis de confidentialité', href: '#' },
    { label: 'Termes & Conditions', href: '#' },
  ],
};

const socialLinks = [
  { icon: 'GlobeAltIcon', label: 'Facebook', href: '#' },
  { icon: 'CameraIcon', label: 'Instagram', href: '#' },
  { icon: 'ChatBubbleLeftRightIcon', label: 'X (Twitter)', href: '#' },
  { icon: 'PlayCircleIcon', label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand col */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <AppLogo size={36} />
              <span className="font-bold text-xl tracking-tight text-white">
                Airtel<span className="text-primary">Congo</span>
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Le plus grand et le plus stable réseau 4G au Congo. BP 1038 Brazzaville, Congo.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-primary hover:bg-primary/20 transition-all duration-200"
                >
                  <Icon name={s.icon as any} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">© 2025 Airtel Congo SA. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-4 justify-center">
            <Link
              href="/contact"
              className="text-xs text-white/50 hover:text-white transition-colors"
            >
              Nous contacter
            </Link>
            <span className="w-px h-3 bg-white/20" />
            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">
              Termes & Conditions
            </a>
            <span className="w-px h-3 bg-white/20" />
            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">
              Avis de confidentialité
            </a>
            <span className="w-px h-3 bg-white/20" />
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-xs text-white/50 hover:text-primary transition-colors flex items-center gap-1"
            >
              <Icon name="ArrowUpIcon" size={12} />
              Haut de page
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
