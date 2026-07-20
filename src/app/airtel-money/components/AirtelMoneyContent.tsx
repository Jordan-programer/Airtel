'use client';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AirtelMoneyHero from './AirtelMoneyHero';
import MoneyFeatures from './MoneyFeatures';
import HowItWorks from './HowItWorks';
import AgentNetwork from './AgentNetwork';
import MoneyAppCTA from './MoneyAppCTA';

export default function AirtelMoneyContent() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AirtelMoneyHero />
      <MoneyFeatures />
      <HowItWorks />
      <AgentNetwork />
      <MoneyAppCTA />
      <Footer />
    </main>
  );
}
