'use client';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroCarousel from './HeroCarousel';
import RechargeWidget from './RechargeWidget';
import QuickNavBar from './QuickNavBar';
import PromoBentoGrid from './PromoBentoGrid';
import TestimonialSection from './TestimonialSection';

export default function HomeContent() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroCarousel />
      <RechargeWidget />
      <QuickNavBar />
      <PromoBentoGrid />
      <TestimonialSection />
      <Footer />
    </main>
  );
}
