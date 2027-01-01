'use client';

import { useState } from 'react';
import { EMPTY_QUOTE_FORM } from '@/lib/quote';
import TopBar from './TopBar';
import Header from './Header';
import Hero from './Hero';
import WhySection from './WhySection';
import ServicesSection from './ServicesSection';
import ReviewsSection from './ReviewsSection';
import ProcessSection from './ProcessSection';
import TeamSection from './TeamSection';
import RepairReplaceSection from './RepairReplaceSection';
import ComfortClubSection from './ComfortClubSection';
import ServiceAreasSection from './ServiceAreasSection';
import OffersSection from './OffersSection';
import ResourcesSection from './ResourcesSection';
import MapsQuotaGuard from '@/components/maps/MapsQuotaGuard';
import FaqSection from './FaqSection';
import BookingAndFooter from './BookingAndFooter';

interface BrisaReplicaPageProps {
  googleMapsApiKey?: string;
}

export default function BrisaReplicaPage({
  googleMapsApiKey = '',
}: BrisaReplicaPageProps) {
  const [selectedService, setSelectedService] = useState<string>(
    EMPTY_QUOTE_FORM.service
  );
  const [selectedOffer, setSelectedOffer] = useState<string>(
    EMPTY_QUOTE_FORM.offer
  );

  function handleSelectService(serviceName: string) {
    setSelectedService(serviceName);
  }

  function handleSelectOffer(offerLabel: string, bookingValue: string) {
    setSelectedOffer(offerLabel);
    setSelectedService(bookingValue);
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-bone text-ink">
      <MapsQuotaGuard />
      <TopBar />
      <Header />
      <main>
        <Hero onSelectService={handleSelectService} />
        <WhySection />
        <ServicesSection onSelectService={handleSelectService} />
        <ReviewsSection />
        <ProcessSection />
        <TeamSection />
        <RepairReplaceSection onSelectService={handleSelectService} />
        <ComfortClubSection onSelectService={handleSelectService} />
        <ServiceAreasSection googleMapsApiKey={googleMapsApiKey} />
        <OffersSection onSelectOffer={handleSelectOffer} />
        <ResourcesSection />
        <FaqSection />
      </main>
      <BookingAndFooter
        selectedService={selectedService}
        selectedOffer={selectedOffer}
        onServiceChange={setSelectedService}
        onOfferChange={setSelectedOffer}
      />
    </div>
  );
}
