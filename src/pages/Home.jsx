import React, { useState } from 'react';
import { Header } from '../components/Header';
import { HeroSection } from '../sections/HeroSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ProductsSection } from '../sections/ProductsSection';
import { ProcurementSection } from '../sections/ProcurementSection';
import { ProcurementNetworkSection } from '../sections/ProcurementNetworkSection';
import { DocumentationSection } from '../sections/DocumentationSection';
import { ComplianceSection } from '../sections/ComplianceSection';
import { QualityAssuranceSection } from '../sections/QualityAssuranceSection';
import { SupplyChainSection } from '../sections/SupplyChainSection';
import { TradeProcessSection } from '../sections/TradeProcessSection';
import { WarehousingSection } from '../sections/WarehousingSection';
import { GlobalNetworkSection } from '../sections/GlobalNetworkSection';
import { WhyChooseNeonSection } from '../sections/WhyChooseNeonSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { GlobalEnquirySection } from '../sections/GlobalEnquirySection';
import { Footer } from '../components/Footer';

export function Home() {
  const [enquiryType, setEnquiryType] = useState('Request a Business Quote');

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
        <ProcurementSection />
        <ProcurementNetworkSection />
        <DocumentationSection />
        <ComplianceSection />
        <QualityAssuranceSection />
        <SupplyChainSection />
        <TradeProcessSection />
        <WarehousingSection />
        <GlobalNetworkSection onSelectEnquiryType={setEnquiryType} />
        <WhyChooseNeonSection />
        <TestimonialsSection />
        <GlobalEnquirySection preselectedType={enquiryType} />
      </main>
      <Footer />
    </div>
  );
}
