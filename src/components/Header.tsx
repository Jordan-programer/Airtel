'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const menuTabs = ['Particuliers', 'Entreprise', 'Haut débit', 'Airtel Money', 'À propos'];

const menuData: Record<
  string,
  { label: string; children?: { label: string; href?: string; children?: string[] }[] }[]
> = {
  Particuliers: [
    {
      label: 'Payer et recharger',
      children: [{ label: 'Postpayé' }, { label: 'Prépayé' }, { label: 'Recharge Broadband' }],
    },
    {
      label: 'Services',
      children: [
        { label: 'Appels & SMS' },
        { label: 'Forfaits Internet' },
        { label: 'Roaming' },
        { label: 'Services à valeur ajoutée' },
        { label: 'Taxi Connect' },
      ],
    },
    {
      label: 'Nos agences',
      children: [
        { label: 'Airtel shop', href: '/airtel-shop' },
        { label: 'Distributeurs', href: '/distributeurs' },
        { label: 'Couverture Reseau', href: '/couverture-reseau' },
      ],
    },
    { label: 'Airtel Money' },
    { label: 'E-SIM' },
    { label: 'Promo Kelasi' },
    { label: "Besoin d'aide" },
  ],
  Entreprise: [
    { label: 'Solutions Data' },
    { label: 'Solutions Voix' },
    { label: 'Services à valeur ajoutée' },
    { label: 'Service client B2B' },
    { label: 'Commander' },
  ],
  'Haut débit': [
    { label: 'Internet Fixe & Wimax' },
    { label: 'Liaisons dédiées' },
    { label: 'MPLS Data' },
    { label: 'APN dédié' },
  ],
  'Airtel Money': [
    { label: "Envoyer de l'argent" },
    { label: 'Payer des factures' },
    { label: 'Recharger du crédit' },
    { label: 'Paiement marchand' },
    { label: 'FAQ Airtel Money' },
  ],
  'À propos': [
    { label: 'Qui sommes-nous' },
    { label: 'Carrières' },
    { label: 'Médias' },
    { label: 'RSE & Programmes sociaux' },
    { label: 'Nous contacter' },
  ],
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Particuliers');
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [rechargeNum, setRechargeNum] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setOpenAccordion(null);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [closeMenu]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-22">
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <AppLogo size={80} />
              <span className="sr-only">Airtel Congo</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/" className="nav-link text-sm font-medium">
                Particuliers
              </Link>
              <Link href="/enterprise" className="nav-link text-sm font-medium">
                Entreprise
              </Link>
              <Link href="/airtel-money" className="nav-link text-sm font-medium">
                Airtel Money
              </Link>
              <Link href="/haut-debit" className="nav-link text-sm font-medium">
                Haut débit
              </Link>
              <Link href="/about" className="nav-link text-sm font-medium">
                À propos
              </Link>
              <Link href="/faq" className="nav-link text-sm font-medium">
                FAQ
              </Link>
              <Link href="/contact" className="nav-link text-sm font-medium">
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <a href="#recharge" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4">
                Recharger
              </a>
              <button
                onClick={() => setMenuOpen(true)}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200"
                aria-label="Ouvrir le menu"
              >
                <Icon name="Bars3Icon" size={20} className="text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-white menu-overlay ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col h-full">
          {/* Menu header */}
          <div className="flex items-center justify-between px-4 sm:px-6 h-20 border-b border-border flex-shrink-0">
            <Link href="/" className="flex items-center gap-2.5" onClick={closeMenu}>
              <AppLogo size={80} />
              <span className="sr-only">Airtel Congo</span>
            </Link>
            <button
              onClick={closeMenu}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200"
              aria-label="Fermer le menu"
            >
              <Icon name="XMarkIcon" size={20} className="text-foreground" />
            </button>
          </div>

          {/* Tab navigation */}
          <div className="flex overflow-x-auto no-scrollbar border-b border-border flex-shrink-0 px-4 sm:px-6">
            {menuTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 py-3 px-3 sm:px-4 text-sm font-medium transition-all duration-200 border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Menu content */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
              {/* Accordion items */}
              <div className="space-y-1">
                {menuData[activeTab]?.map((item) => (
                  <div key={item.label} className="border-b border-border last:border-0">
                    {item.children ? (
                      <>
                        <button
                          onClick={() =>
                            setOpenAccordion(openAccordion === item.label ? null : item.label)
                          }
                          className="flex items-center justify-between w-full py-4 text-left"
                        >
                          <span className="font-semibold text-foreground text-base">
                            {item.label}
                          </span>
                          <Icon
                            name={
                              openAccordion === item.label ? 'ChevronUpIcon' : 'ChevronDownIcon'
                            }
                            size={18}
                            className={`text-muted-foreground transition-transform duration-200 ${
                              openAccordion === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <div
                          className={`accordion-content ${openAccordion === item.label ? 'open' : ''}`}
                        >
                          <div className="pb-3 space-y-1">
                            {item.children.map((child) => (
                              child.href ? (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  onClick={closeMenu}
                                  className="flex items-center gap-2 py-2.5 px-4 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-150"
                                >
                                  <Icon
                                    name="ChevronRightIcon"
                                    size={14}
                                    className="text-primary/60 flex-shrink-0"
                                  />
                                  {child.label}
                                </Link>
                              ) : (
                                <a
                                  key={child.label}
                                  href="#"
                                  onClick={closeMenu}
                                  className="flex items-center gap-2 py-2.5 px-4 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-150"
                                >
                                  <Icon
                                    name="ChevronRightIcon"
                                    size={14}
                                    className="text-primary/60 flex-shrink-0"
                                  />
                                  {child.label}
                                </a>
                              )
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <a
                        href="#"
                        onClick={closeMenu}
                        className="flex items-center justify-between py-4 text-foreground hover:text-primary transition-colors duration-150"
                      >
                        <span className="font-semibold text-base">{item.label}</span>
                        <Icon name="ArrowRightIcon" size={16} className="text-muted-foreground" />
                      </a>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick recharge widget in menu */}
              <div className="mt-6 p-5 bg-secondary rounded-2xl border border-border">
                <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Icon name="BoltIcon" size={16} className="text-primary" />
                  Recharge rapide
                </p>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                      +242
                    </span>
                    <input
                      type="tel"
                      value={rechargeNum}
                      onChange={(e) => setRechargeNum(e.target.value)}
                      placeholder="06 XXX XXXX"
                      className="input-phone pl-14 text-sm py-2.5"
                    />
                  </div>
                  <button className="btn-primary text-sm py-2.5 px-4 flex-shrink-0">
                    Recharger
                  </button>
                </div>
              </div>

              {/* Nav links to pages */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href="/enterprise"
                  onClick={closeMenu}
                  className="flex items-center gap-2 p-3 rounded-xl bg-accent/5 border border-accent/20 text-sm font-medium text-accent hover:bg-accent/10 transition-colors"
                >
                  <Icon name="BuildingOffice2Icon" size={16} />
                  Entreprise
                </Link>
                <Link
                  href="/airtel-money"
                  onClick={closeMenu}
                  className="flex items-center gap-2 p-3 rounded-xl bg-primary/5 border border-primary/20 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                >
                  <Icon name="CreditCardIcon" size={16} />
                  Airtel Money
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
