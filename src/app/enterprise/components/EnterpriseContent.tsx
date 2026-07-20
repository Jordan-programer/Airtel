'use client';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EnterpriseHero from './EnterpriseHero';
import DataSolutions from './DataSolutions';
import VoiceSolutions from './VoiceSolutions';
import VASServices from './VASServices';
import EnterpriseCTA from './EnterpriseCTA';

export default function EnterpriseContent() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <EnterpriseHero />
      <DataSolutions />
      <VoiceSolutions />
      <VASServices />
      <EnterpriseCTA />
      <Footer />
    </main>
  );
}
